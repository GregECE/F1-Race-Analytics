'use client'

import Link from 'next/link'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function SignupPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [username, setUsername] = useState('')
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
            options: {
                data: { username },
            },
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
                        {loading ? 'Création...' : 'Créer mon compte'}
                    </button>
                </form>

                <p className="text-sm text-center mt-4">
                    Déjà un compte ?{' '}
                    <Link href="/login" className="text-primary font-semibold hover:underline">
                        Se connecter
                    </Link>
                </p>


                {error && (
                    <p className="text-red-400 text-sm mt-4 text-center">{error}</p>
                )}
                {success && (
                    <p className="text-green-400 text-sm mt-4 text-center">
                        Compte créé avec succès  <br />
                        Vous pouvez maintenant vous connecter.
                    </p>
                )}
            </div>
        </div>
    )
}
