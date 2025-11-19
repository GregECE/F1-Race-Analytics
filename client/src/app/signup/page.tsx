'use client'

import Link from 'next/link'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function SignupPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [username, setUsername] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState(false)
    const [loading, setLoading] = useState(false)

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)
        setSuccess(false)

        if (!email || !password || !username) {
            setError('Tous les champs sont obligatoires.')
            return
        }

        setLoading(true)

        const { data: existingUser, error: checkError } = await supabase
            .from('profiles')
            .select('username')
            .eq('username', username)
            .single()

        if (existingUser) {
            setError('Ce pseudo est déjà utilisé. Veuillez en choisir un autre.')
            setLoading(false)
            return
        }

        if (checkError && checkError.code !== 'PGRST116') {
            setError('Erreur lors de la vérification du pseudo.')
            setLoading(false)
            return
        }

        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: { data: { username } },
        })

        if (error) {
            setError(error.message)
            setLoading(false)
            return
        }

        const user = data.user
        if (user) {
            const { error: profileError } = await supabase
                .from('profiles')
                .update({ username })
                .eq('id', user.id)

            if (profileError) {
                setError("Erreur lors de l'enregistrement du pseudo.")
                setLoading(false)
                return
            }
        }

        setLoading(false)
        setSuccess(true)
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-dark text-white px-4">
            <div className="bg-gray-900 p-8 rounded-2xl shadow-lg w-full max-w-md border border-gray-800">
                <h1 className="text-2xl font-orbitron text-center mb-6 text-primary">
                    Créer un compte
                </h1>

                <form onSubmit={handleSignup} className="space-y-4">
                    <div>
                        <label className="block text-sm mb-1">Pseudo</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Votre pseudo"
                            className="w-full p-2 rounded bg-gray-800 text-white focus:ring-2 focus:ring-primary"
                            required
                        />
                    </div>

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
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-2/3 -translate-y-1/2 text-gray-300 hover:text-white"
                        >
                            {showPassword ? (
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

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary text-white py-2 rounded hover:bg-red-700 transition disabled:opacity-50"
                    >
                        {loading ? 'Création...' : 'Créer mon compte'}
                    </button>
                </form>

                <p className="text-sm text-center mt-4">
                    Déjà un compte ?{' '}
                    <Link href="/login" className="text-primary font-semibold hover:underline">
                        Se connecter
                    </Link>
                </p>

                {error && <p className="text-red-400 text-sm mt-4 text-center">{error}</p>}
                {success && <p className="text-green-400 text-sm mt-4 text-center">
                    Compte créé avec succès  <br />Vous pouvez maintenant vous connecter.
                </p>}
            </div>
        </div>
    )
}
