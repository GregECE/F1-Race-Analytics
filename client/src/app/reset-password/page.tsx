'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function ResetPasswordPage() {
  const router = useRouter()
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [isValidSession, setIsValidSession] = useState(false)

  useEffect(() => {
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession()
      if (data.session) setIsValidSession(true)
      else setError("Lien de réinitialisation invalide ou expiré.")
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

    if (error) setError("Erreur lors de la mise à jour du mot de passe.")
    else {
      setMessage('Votre mot de passe a été réinitialisé avec succès 🎉')
      setTimeout(() => router.push('/login'), 2500)
    }
  }

  const passwordInput = (
    value: string,
    setValue: (s: string) => void,
    show: boolean,
    setShow: (b: boolean) => void,
    label: string
  ) => (
    <div className="relative">
      <label className="block text-sm mb-1">{label}</label>
      <input
        type={show ? 'text' : 'password'}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="••••••••"
        className="w-full p-2 pr-10 rounded bg-gray-800 text-white focus:ring-2 focus:ring-primary"
        required
      />
      <button
        type="button"
        aria-label={show ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
        onClick={() => setShow(!show)}
        className="absolute right-3 top-2/3 -translate-y-1/2 text-gray-300 hover:text-white"
      >
        {show ? (
          // EyeSlash
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18"/>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.477 10.477a3 3 0 104.243 4.243"/>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-0.85 3.02-3.39 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
          </svg>
        ) : (
          // Eye
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-0.85 3.02-3.39 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
          </svg>
        )}
      </button>
    </div>
  )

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
            {passwordInput(newPassword, setNewPassword, showNewPassword, setShowNewPassword, "Nouveau mot de passe")}
            {passwordInput(confirmPassword, setConfirmPassword, showConfirmPassword, setShowConfirmPassword, "Confirmer le mot de passe")}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white py-2 rounded hover:bg-red-700 transition disabled:opacity-50"
            >
              {loading ? 'Mise à jour...' : 'Réinitialiser mon mot de passe'}
            </button>
          </form>
        )}

        {error && <p className="text-red-400 text-sm mt-4 text-center">{error}</p>}
        {message && <p className="text-green-400 text-sm mt-4 text-center">{message}</p>}
      </div>
    </div>
  )
}
