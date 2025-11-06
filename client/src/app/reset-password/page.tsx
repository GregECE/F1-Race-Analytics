'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function ResetPasswordPage() {
  const router = useRouter()
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [isValidSession, setIsValidSession] = useState(false)

  // Vérifie si l'utilisateur a un lien valide envoyé par Supabase
  useEffect(() => {
    const checkSession = async () => {
      const { data, error } = await supabase.auth.getSession()
      if (data.session) {
        setIsValidSession(true)
      } else {
        setError(
          "Lien de réinitialisation invalide ou expiré. Veuillez demander un nouveau lien."
        )
      }
    }
    checkSession()
  }, [])

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setMessage(null)

    if (newPassword.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères.')
      return
    }

    if (newPassword !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas.')
      return
    }

    setLoading(true)

    const { error } = await supabase.auth.updateUser({ password: newPassword })

    setLoading(false)

    if (error) {
      setError("Erreur lors de la mise à jour du mot de passe.")
    } else {
      setMessage('Votre mot de passe a été réinitialisé avec succès 🎉')
      setTimeout(() => router.push('/login'), 2500)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark text-white px-4">
      <div className="bg-gray-900 p-8 rounded-2xl shadow-lg w-full max-w-md border border-gray-800">
        <h1 className="text-2xl font-orbitron text-center mb-6 text-primary">
          Réinitialiser le mot de passe
        </h1>

        {!isValidSession ? (
          <p className="text-center text-red-400">{error}</p>
        ) : (
          <form onSubmit={handlePasswordReset} className="space-y-4">
            <div>
              <label className="block text-sm mb-1">Nouveau mot de passe</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full p-2 rounded bg-gray-800 text-white focus:ring-2 focus:ring-primary"
                required
              />
            </div>

            <div>
              <label className="block text-sm mb-1">
                Confirmer le mot de passe
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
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
              {loading ? 'Mise à jour...' : 'Réinitialiser mon mot de passe'}
            </button>
          </form>
        )}

        {error && (
          <p className="text-red-400 text-sm mt-4 text-center">{error}</p>
        )}
        {message && (
          <p className="text-green-400 text-sm mt-4 text-center">{message}</p>
        )}
      </div>
    </div>
  )
}
