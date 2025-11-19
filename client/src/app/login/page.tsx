'use client'

import Link from 'next/link'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    setLoading(false)

    if (error) {
      setError('Email ou mot de passe incorrect.')
    } else {
      router.push('/')
    }
  }

  const handleForgotPassword = async () => {
    if (!email) {
      setError('Veuillez saisir votre adresse e-mail pour réinitialiser le mot de passe.')
      return
    }
    setError(null)
    setMessage(null)

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    })

    if (error) {
      setError("Erreur lors de l'envoi de l'email de réinitialisation.")
    } else {
      setMessage('Un email de réinitialisation vous a été envoyé !')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark text-white px-4 py-10">
      <div className="bg-gray-900 p-6 sm:p-8 rounded-2xl shadow-lg w-full max-w-md border border-gray-800">
        <h1 className="text-2xl sm:text-3xl font-orbitron text-center mb-6 text-primary">
          Connexion
        </h1>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="exemple@mail.com"
              className="w-full p-2 rounded bg-gray-800 text-white focus:ring-2 focus:ring-primary"
              required
            />
          </div>

          <div className="relative">
            <label className="block text-sm mb-1">Mot de passe</label>
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full p-2 pr-10 rounded bg-gray-800 text-white focus:ring-2 focus:ring-primary"
              required
            />
            <button
              type="button"
              aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3 top-2/3 -translate-y-1/2 text-gray-300 hover:text-white"
            >
              {showPassword ? (
                // EyeSlash (Heroicons v2 officiel)
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18"/>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.477 10.477a3 3 0 104.243 4.243"/>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-0.85 3.02-3.39 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
              ) : (
                // Eye (Heroicons v2 officiel)
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-0.85 3.02-3.39 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                </svg>
              )}
            </button>
          </div>


          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-white py-2 rounded hover:bg-red-700 transition disabled:opacity-50"
          >
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>
        </form>

        <div className="text-center mt-4">
          <button
            onClick={handleForgotPassword}
            className="text-sm text-primary hover:underline"
          >
            Mot de passe oublié ?
          </button>
        </div>

        <p className="text-sm text-center mt-4">
          Pas de compte ?{' '}
          <Link href="/signup" className="text-primary font-semibold hover:underline">
            S'inscrire
          </Link>
        </p>

        {error && <p className="text-red-400 text-sm mt-4 text-center">{error}</p>}
        {message && <p className="text-green-400 text-sm mt-4 text-center">{message}</p>}
      </div>
    </div>
  )
}