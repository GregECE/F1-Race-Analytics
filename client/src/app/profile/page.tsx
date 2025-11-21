'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import ProtectedRoute from '../../../components/ProtectedRoute'

type Profile = {
  id: string
  username: string
  email: string
  first_name: string
  last_name: string
  birth_date: string
  age: number | null
  address: string | null
}

export default function ProfilePage() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [sendingReset, setSendingReset] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [msg, setMsg] = useState<string | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)

  useEffect(() => {
    const loadProfile = async () => {
      setLoading(true)
      try {
        const { data: userRes } = await supabase.auth.getUser()
        const user = userRes?.user
        if (!user) {
          setError('Utilisateur non authentifié')
          setLoading(false)
          return
        }

        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single()

        if (error && error.code !== 'PGRST116') {
          setError('Impossible de charger le profil.')
        }

        setProfile({
          id: user.id,
          username: data?.username ?? '',
          email: data?.email ?? user.email ?? '',
          first_name: data?.first_name ?? '',
          last_name: data?.last_name ?? '',
          birth_date: data?.birth_date ?? '',
          age: data?.age ?? null,
          address: data?.address ?? null,
        })
      } catch {
        setError('Erreur inattendue lors du chargement.')
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [])

  const handleChange = (key: keyof Profile, value: any) => {
    if (!profile) return
    setProfile({ ...profile, [key]: value })
  }

  const handleSave = async () => {
    if (!profile) return
    setSaving(true)
    setError(null)
    setMsg(null)
    try {
      const { data: userRes } = await supabase.auth.getUser()
      const user = userRes?.user
      if (!user) throw new Error('Utilisateur non authentifié')

      if (profile.email !== user.email) {
        const { error: emailErr } = await supabase.auth.updateUser({ email: profile.email })
        if (emailErr) throw emailErr
      }

      const { error } = await supabase
        .from('profiles')
        .upsert(profile, { onConflict: 'id' })

      if (error) throw error
      setMsg('Profil enregistré.')

      window.location.reload()

    } catch (err: any) {
      setError(err.message || 'Erreur lors de la sauvegarde.')
    } finally {
      setSaving(false)
    }
  }

  const handleSendReset = async () => {
    if (!profile?.email) {
      setError('Email introuvable.')
      return
    }
    setSendingReset(true)
    setError(null)
    setMsg(null)
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(profile.email, {
        redirectTo: `${window.location.origin}/reset-password`,
      })
      if (error) throw error
      setMsg('Email de réinitialisation envoyé.')
    } catch (err: any) {
      setError(err.message || "Erreur lors de l'envoi de l'email.")
    } finally {
      setSendingReset(false)
    }
  }

  const handleDelete = async () => {
    if (!confirm('Voulez-vous vraiment supprimer votre compte ? Cette action est irréversible.')) return

    setDeleting(true)
    setError(null)
    setMsg(null)
    try {
      const userId = profile?.id
      if (!userId) throw new Error('Utilisateur introuvable')

      // Récupérer le token pour l'authentification
      const { data: sessionData } = await supabase.auth.getSession()
      const token = sessionData.session?.access_token
      if (!token) throw new Error('Token manquant. Veuillez vous reconnecter.')

      // Appel de la fonction Edge Supabase
      const response = await fetch('https://hjifaxsoqjcyhzfnqobd.supabase.co/functions/v1/delete-user', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ user_id: userId })
      })

      const result = await response.json()
      console.log('Delete response:', result, 'Status:', response.status)
      console.log('Token sent:', token)
      if (!response.ok || result.error) {
        throw new Error(result.error || 'Erreur lors de la suppression du compte')
      }

      // Déconnexion et redirection après suppression
      await supabase.auth.signOut()
      setMsg('Compte supprimé avec succès.')
      window.location.href = '/login'
    } catch (err: any) {
      console.error(err)
      setError(err.message || "Erreur lors de la suppression du compte.")
    } finally {
      setDeleting(false)
    }
  }


  if (loading) return <div className="p-6">Chargement du profil…</div>
  if (!profile) return <div className="p-6 text-red-500">Profil introuvable.</div>

  return (
    <ProtectedRoute>
      <div className="max-w-2xl mx-auto p-6 space-y-4">
        <h1 className="text-2xl mb-4">Mon profil</h1>

        <input value={profile.username} onChange={(e) => handleChange('username', e.target.value)} placeholder="Pseudo" className="w-full p-2 border rounded" />
        <input value={profile.email} onChange={(e) => handleChange('email', e.target.value)} placeholder="Email" className="w-full p-2 border rounded" />
        <input value={profile.first_name} onChange={(e) => handleChange('first_name', e.target.value)} placeholder="Prénom" className="w-full p-2 border rounded" />
        <input value={profile.last_name} onChange={(e) => handleChange('last_name', e.target.value)} placeholder="Nom" className="w-full p-2 border rounded" />
        <input type="date" value={profile.birth_date || ''} onChange={(e) => handleChange('birth_date', e.target.value)} className="w-full p-2 border rounded" />
        <input value={profile.address ?? ''} onChange={(e) => handleChange('address', e.target.value)} placeholder="Adresse" className="w-full p-2 border rounded" />

        <div className="flex gap-2 justify-between">
          <button onClick={handleSave} disabled={saving} className="px-4 py-2 bg-blue-600 text-white rounded">
            {saving ? 'Enregistrement…' : 'Enregistrer'}
          </button>

          <button onClick={handleSendReset} disabled={sendingReset} className="px-4 py-2 border rounded">
            {sendingReset ? 'Envoi…' : 'Réinitialiser mot de passe'}
          </button>

          <button onClick={handleDelete} disabled={deleting} className="px-4 py-2 bg-red-600 text-white rounded">
            {deleting ? 'Suppression…' : 'Supprimer le compte'}
          </button>
        </div>


        {error && <div className="text-red-600 mt-2">{error}</div>}
        {msg && <div className="text-green-600 mt-2">{msg}</div>}
      </div>
    </ProtectedRoute>
  )
}
