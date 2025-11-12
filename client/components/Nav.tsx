'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

export default function Nav() {
  const baseLink =
    "no-underline text-[#f5f5f5] font-semibold transition-all duration-300 hover:text-[#e10600]"

  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const session = supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
    })

    // Écoute les changements de session (connexion et déconnexion)
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => {
      listener.subscription.unsubscribe()
    }
  }, [])

  return (
    <nav
      className="flex justify-center gap-8 bg-gradient-to-r from-[#111] to-[#2c2c2c]
                 py-4 px-8 border-b-2 border-[#e10600]"
    >
      {!user ? (
        <>
          <Link href="/" className={baseLink}>
            Home
          </Link>
          <Link href="/drivers" className={baseLink}>
            Les pilotes
          </Link>
          <Link href="/results" className={baseLink}>
            Résultats des courses
          </Link>
        </>
      ) : (
        <>
          <Link href="/" className={baseLink}>
            Home
          </Link>
          <Link href="/drivers" className={baseLink}>
            Les pilotes
          </Link>
          <Link href="/results" className={baseLink}>
            Résultats des courses
          </Link>
          <Link href="/stats" className={baseLink}>
            Statistiques & Graphiques
          </Link>
          <Link href="/teams" className={baseLink}>
            Teams
          </Link>
          <Link href="/chat" className={baseLink}>
            Chat
          </Link>
        </>
      )}
    </nav>
  )
}
