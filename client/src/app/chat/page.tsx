'use client'

import { useEffect, useRef, useState, useMemo, type FormEvent } from 'react'
import { supabase } from '@/lib/supabase'
import ProtectedRoute from '../../../components/ProtectedRoute'

type Message = {
  id: number
  user_id: string
  username: string
  content: string
  created_at: string
  parent_id?: number | null
}

type Reaction = {
  message_id: number
  emoji: string
  count: number
}

const EMOJIS = ['👍', '👎', '❤️', '😂', '😢']

function timeSince(dateString: string): string {
  const now = new Date()
  const sent = new Date(dateString)
  const diffMs = now.getTime() - sent.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHrs = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHrs / 24)

  if (diffDays > 0) return `${diffDays}j`
  if (diffHrs > 0) return `${diffHrs}h${diffMins % 60}min`
  return `${diffMins}min`
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [reactions, setReactions] = useState<Reaction[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [user, setUser] = useState<any>(null)
  const [selectedMessage, setSelectedMessage] = useState<number | null>(null)
  const [editMessageId, setEditMessageId] = useState<number | null>(null)
  const [editContent, setEditContent] = useState('')
  const [replyTo, setReplyTo] = useState<Message | null>(null)
  const [openThreads, setOpenThreads] = useState<Record<number, boolean>>({})
  const messagesContainerRef = useRef<HTMLDivElement>(null)

  // Récupération de l'utilisateur connecté
  useEffect(() => {
    const fetchUser = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      setUser(session?.user || null)
    }
    fetchUser()
  }, [])

  // Chargement des messages enregistrés dans la BDD
  const fetchMessages = async () => {
    const { data: msgs, error } = await supabase
      .from('messages')
      .select('id, user_id, content, created_at, parent_id')
      .order('created_at', { ascending: true })
      .limit(100)

    if (error) return console.error('Erreur récupération messages:', error)

    const withUsernames = await Promise.all(
      (msgs || []).map(async (msg: any) => {
        const { data: profile } = await supabase
          .from('profiles')
          .select('username')
          .eq('id', msg.user_id)
          .single()
        return { ...msg, username: profile?.username || 'Anonyme' }
      })
    )

    setMessages(withUsernames)
  }

  // Chargement des réactions sur les messages
  const fetchReactions = async () => {
    const { data, error } = await supabase
      .from('reactions')
      .select('message_id, emoji')

    if (error) {
      console.error('Erreur récupération réactions:', error)
      return
    }

    const counts = data.reduce((acc: any, r: any) => {
      const key = `${r.message_id}-${r.emoji}`
      acc[key] = (acc[key] || 0) + 1
      return acc
    }, {})

    const grouped: Reaction[] = Object.entries(counts).map(([key, count]) => {
      const [message_id, emoji] = key.split('-')
      return { message_id: Number(message_id), emoji, count: Number(count) }
    })

    setReactions(grouped)
  }

  // initialisation realtime
  useEffect(() => {
    fetchMessages()
    fetchReactions()

    const channel = supabase
      .channel('chat-realtime')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'messages' }, fetchMessages)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'reactions' }, fetchReactions)
      .subscribe()

    const purgeOldMessages = async () => {
      const { data } = await supabase
        .from('messages')
        .select('id')
        .order('created_at', { ascending: false })
      if (data && data.length > 100) {
        const oldIds = data.slice(100).map((m) => m.id)
        await supabase.from('messages').delete().in('id', oldIds)
      }
    }

    purgeOldMessages()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  // scroll to bottom
  useEffect(() => {
    if (messagesContainerRef.current) {
      const container = messagesContainerRef.current
      container.scrollTop = container.scrollHeight
    }
  }, [messages])

  // Envoi d’un message (avec parent_id si en réponse)
  const sendMessage = async (e: FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim() || !user) return
    const payload: any = {
      user_id: user.id,
      content: newMessage.trim(),
    }
    if (replyTo?.id) payload.parent_id = replyTo.id
    await supabase.from('messages').insert(payload)
    setNewMessage('')
    setReplyTo(null)
  }

  // Suppression
  const deleteMessage = async (id: number) => {
    await supabase.from('messages').delete().eq('id', id)
    setSelectedMessage(null)
  }

  // Modification
  const updateMessage = async (id: number) => {
    if (!editContent.trim()) return
    await supabase.from('messages').update({ content: editContent }).eq('id', id)
    setEditMessageId(null)
    setEditContent('')
  }

  // Reactions toggle
  const addReaction = async (messageId: number, emoji: string) => {
    if (!user) return

    const { data: existingReaction } = await supabase
      .from('reactions')
      .select('*')
      .eq('message_id', messageId)
      .eq('user_id', user.id)
      .eq('emoji', emoji)
      .maybeSingle()

    if (existingReaction) {
      await supabase.from('reactions').delete().eq('id', existingReaction.id)
    } else {
      await supabase
        .from('reactions')
        .delete()
        .eq('message_id', messageId)
        .eq('user_id', user.id)

      await supabase.from('reactions').insert({
        message_id: messageId,
        user_id: user.id,
        emoji,
      })
    }

    fetchReactions()
  }

  // build parent -> children map (optimized)
  const childrenMap = useMemo(() => {
    const map: Record<number, Message[]> = {}
    for (const m of messages) {
      if (m.parent_id != null) {
        if (!map[m.parent_id]) map[m.parent_id] = []
        map[m.parent_id].push(m)
      }
    }
    Object.values(map).forEach(list =>
      list.sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
    )
    return map
  }, [messages])

  // recursive renderer
  const renderMessage = (msg: Message, depth = 0) => {
    const children = childrenMap[msg.id] || []
    const isOpen = !!openThreads[msg.id]
    const msgReactions = reactions.filter((r) => r.message_id === msg.id)

    return (
      <div key={msg.id} className="w-full">
        <div
          className={`p-3 rounded-xl relative transition-all duration-200 ${
            msg.user_id === user?.id
              ? 'bg-[#e10600]/20 border border-[#e10600]/60 text-right shadow-[0_0_10px_rgba(225,6,0,0.3)]'
              : 'bg-[#1a1a1a] border border-[#333] text-left hover:border-[#e10600]/40'
          }`}
          style={{ marginLeft: depth * 18 }}
          onClick={() => setSelectedMessage(selectedMessage === msg.id ? null : msg.id)}
        >
          {msgReactions.length > 0 && (
            <div className="absolute left-2 top-[-14px] flex gap-1 text-lg bg-[#0d0d0d]/80 px-2 py-0.5 rounded-full border border-[#222]">
              {msgReactions.map((r) => (
                <span key={r.emoji}>
                  {r.emoji}
                  <span className="text-xs ml-1 text-gray-400">{r.count}</span>
                </span>
              ))}
            </div>
          )}

          {editMessageId === msg.id ? (
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className="flex-1 bg-[#222] text-white p-2 rounded-md focus:ring-2 focus:ring-[#e10600] outline-none"
              />
              <button onClick={(e) => { e.stopPropagation(); updateMessage(msg.id) }} className="text-green-400 hover:text-green-600">✔️</button>
            </div>
          ) : (
            <>
              <p className="text-sm font-semibold text-[#e10600]">{msg.username}</p>
              <p className="mt-1 text-gray-200">{msg.content}</p>
              <p className="text-xs text-gray-500 mt-1">{timeSince(msg.created_at)}</p>
            </>
          )}

          {selectedMessage === msg.id && (
            <div className="flex justify-end items-center gap-3 mt-2">
              {msg.user_id === user?.id && (
                <>
                  <button onClick={(e) => { e.stopPropagation(); deleteMessage(msg.id) }} className="text-red-400 hover:text-red-600 text-sm">Supprimer</button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      setEditMessageId(msg.id)
                      setEditContent(msg.content)
                      setSelectedMessage(null)
                    }}
                    className="text-blue-400 hover:text-blue-600 text-sm"
                  >
                    Modifier
                  </button>
                </>
              )}
              <button onClick={(e) => { e.stopPropagation(); setReplyTo(msg); setSelectedMessage(null) }} className="text-yellow-400 hover:text-yellow-600 text-sm">Répondre</button>
              {EMOJIS.map((emoji) => (
                <button key={emoji} onClick={(e) => { e.stopPropagation(); addReaction(msg.id, emoji) }} className="text-lg hover:scale-125 transition-transform">{emoji}</button>
              ))}
            </div>
          )}

          {/* toggle replies button */}
          {children.length > 0 && (
            <div className="mt-2">
              <button
                onClick={(e) => { e.stopPropagation(); setOpenThreads(prev => ({ ...prev, [msg.id]: !prev[msg.id] })) }}
                className="text-sm text-gray-400 hover:text-white"
              >
                {isOpen ? `Masquer ${children.length} réponse${children.length > 1 ? 's' : ''}` : `Voir ${children.length} réponse${children.length > 1 ? 's' : ''}`}
              </button>
            </div>
          )}
        </div>

        {/* render children only when open */}
        {isOpen && children.map((c) => renderMessage(c, depth + 1))}
      </div>
    )
  }

  // Frontend de la page de chat
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-dark text-white flex flex-col items-center py-16 px-4">
        <h1
          className="text-[2.5rem] font-[Orbitron,sans-serif] text-[#e10600] font-bold uppercase tracking-[2px]
                     mb-8 -skew-x-[8deg]
                     [text-shadow:2px_2px_0_#000,0_0_15px_rgba(225,6,0,0.8)]"
        >
          Le Chat des fans de Formule 1
        </h1>

        <div className="w-full max-w-3xl bg-[#111] border border-[#222] rounded-2xl shadow-[0_0_20px_rgba(225,6,0,0.3)] flex flex-col">
          {/* Zone des messages*/}
          <div
            ref={messagesContainerRef}
            className="flex-1 overflow-y-auto p-5 space-y-3 max-h-[70vh]
                       scrollbar-thin scrollbar-thumb-[#e10600]/70 scrollbar-track-[#111]
                       scroll-smooth rounded-t-2xl"
          >
            {messages.length === 0 && (
              <p className="text-gray-400 text-center">Aucun message pour l'instant.</p>
            )}

            {messages
              .filter((m) => !m.parent_id)
              .map((m) => renderMessage(m, 0))}
          </div>

          {/* Zone d'envoi des messages */}
          {replyTo && (
            <div className="px-4 py-2 bg-[#0f0f0f] border-t border-b border-[#222] w-full flex justify-between items-center">
              <div className="text-sm text-gray-300">
                Répondre à <span className="text-[#e10600]">{replyTo.username}</span> : <span className="text-gray-200">{replyTo.content?.slice(0, 120)}</span>
              </div>
              <button onClick={() => setReplyTo(null)} className="text-sm text-gray-400 hover:text-white">Annuler</button>
            </div>
          )}

          <form
            onSubmit={sendMessage}
            className="flex border-t border-[#333] bg-[#111] rounded-b-2xl"
          >
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Votre message..."
              className="flex-1 p-3 bg-[#1a1a1a] text-white rounded-bl-2xl focus:ring-2 focus:ring-[#e10600] outline-none"
            />
            <button
              type="submit"
              className="px-6 bg-[#e10600] text-white font-bold rounded-br-2xl hover:bg-[#ff1a1a] transition-all duration-300 shadow-[0_0_10px_rgba(225,6,0,0.5)]"
            >
              Envoyer
            </button>
          </form>
        </div>
      </div>
    </ProtectedRoute>
  )
}