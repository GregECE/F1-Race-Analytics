'use client'

import Link from 'next/link'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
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
    <div className="min-h-screen flex items-center justify-center bg-dark text-white px-4">
      <div className="bg-gray-900 p-8 rounded-2xl shadow-lg w-full max-w-md border border-gray-800">
        <h1 className="text-2xl font-orbitron text-center mb-6 text-primary">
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

          <div>
            <label className="block text-sm mb-1">Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full p-2 rounded bg-gray-800 text-white focus:ring-2 focus:ring-primary"
              required
            />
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
