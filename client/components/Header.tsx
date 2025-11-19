'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

export default function Header() {
  const [user, setUser] = useState<any>(null)
  const [username, setUsername] = useState('')
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  // Fonction pour récupérer le pseudo depuis la table profiles
  const fetchUsername = async (userId: string) => {
    const { data: profile } = await supabase
      .from('profiles')
      .select('username')
      .eq('id', userId)
      .single()
    if (profile) setUsername(profile.username)
  }

  useEffect(() => {
    // Vérifie la session initiale
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user)
        fetchUsername(session.user.id)
      }
    })

    // Écoute les changements de session (connexion et déconnexion)
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser(session.user)
        fetchUsername(session.user.id) // Rafraîchir le pseudo à chaque login
      } else {
        setUser(null)
        setUsername('')
      }
    })

    return () => listener.subscription.unsubscribe()
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setUser(null)
    setUsername('')
    setIsDropdownOpen(false)
  }

  return (
    <header className="relative bg-[#111] text-[#ddd] py-4 px-6 border-b-2 border-[#e10600] flex justify-center">
      <h1 className="text-4xl font-extrabold uppercase tracking-[2px] font-[Orbitron,sans-serif]
                     text-[#e10600] -skew-x-[10deg] [text-shadow:2px_2px_0_#000,0_0_15px_rgba(225,6,0,0.8)]">
        F1 Race Analytics
      </h1>

      <div className="absolute right-6 top-1/2 -translate-y-1/2">
        {!user ? (
          <Link
            href="/login"
            className="bg-primary px-4 py-2 rounded font-semibold hover:bg-red-700 transition"
          >
            Se connecter
          </Link>
        ) : (
          <div className="relative inline-block">
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="bg-gray-800 px-4 py-2 rounded font-semibold hover:bg-gray-700 transition"
            >
              {username}
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-gray-900 border border-gray-700 rounded shadow-lg">
                <Link
                  href="/profile"
                  className="block px-4 py-2 text-sm hover:bg-gray-800"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  Profil
                </Link>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-800"
                >
                  Déconnexion
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  )
}
