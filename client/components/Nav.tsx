'use client'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

export default function Nav() {
  const baseLink =
    "no-underline text-[#f5f5f5] font-semibold transition-all duration-300 hover:text-[#e10600]"

  const [user, setUser] = useState<any>(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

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
    <>
      {/* Desktop Nav */}
      <nav
        className="hidden md:flex justify-center gap-8 bg-gradient-to-r from-[#111] to-[#2c2c2c]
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

      {/* Mobile Nav */}
      <nav className="md:hidden bg-gradient-to-r from-[#111] to-[#2c2c2c] border-b-2 border-[#e10600]">
        <div className="flex justify-between items-center px-4 py-3">
          <span className="text-[#e10600] font-bold text-sm">Menu</span>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-[#f5f5f5] p-2 hover:text-[#e10600] transition"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <div className="bg-[#0a0a0a] border-t border-[#333] flex flex-col">
            {!user ? (
              <>
                <Link href="/" className={`${baseLink} block px-4 py-3`} onClick={() => setIsMenuOpen(false)}>
                  Home
                </Link>
                <Link href="/drivers" className={`${baseLink} block px-4 py-3`} onClick={() => setIsMenuOpen(false)}>
                  Les pilotes
                </Link>
                <Link href="/results" className={`${baseLink} block px-4 py-3`} onClick={() => setIsMenuOpen(false)}>
                  Résultats des courses
                </Link>
              </>
            ) : (
              <>
                <Link href="/" className={`${baseLink} block px-4 py-3`} onClick={() => setIsMenuOpen(false)}>
                  Home
                </Link>
                <Link href="/drivers" className={`${baseLink} block px-4 py-3`} onClick={() => setIsMenuOpen(false)}>
                  Les pilotes
                </Link>
                <Link href="/results" className={`${baseLink} block px-4 py-3`} onClick={() => setIsMenuOpen(false)}>
                  Résultats des courses
                </Link>
                <Link href="/stats" className={`${baseLink} block px-4 py-3`} onClick={() => setIsMenuOpen(false)}>
                  Statistiques & Graphiques
                </Link>
                <Link href="/teams" className={`${baseLink} block px-4 py-3`} onClick={() => setIsMenuOpen(false)}>
                  Teams
                </Link>
                <Link href="/chat" className={`${baseLink} block px-4 py-3`} onClick={() => setIsMenuOpen(false)}>
                  Chat
                </Link>
              </>
            )}
          </div>
        )}
      </nav>
    </>
  )
}
