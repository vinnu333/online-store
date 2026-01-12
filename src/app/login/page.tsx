'use client'

import { createClient } from '@/lib/supabase/client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [view, setView] = useState<'sign-in' | 'sign-up'>('sign-in')
    const [loading, setLoading] = useState(false)
    const router = useRouter()
    const supabase = createClient()

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        if (view === 'sign-up') {
            const { error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    emailRedirectTo: `${location.origin}/auth/callback`,
                },
            })
            if (error) alert(error.message)
            else alert('Check your email for confirmation link!')
        } else {
            const { error } = await supabase.auth.signInWithPassword({
                email,
                password,
            })
            if (error) alert(error.message)
            else {
                router.refresh()
                router.push('/')
            }
        }
        setLoading(false)
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-deepBlack text-cream font-serif">
            <div className="w-full max-w-md p-8 border border-gold-600/30 rounded-sm bg-gray-900/50 backdrop-blur-sm shadow-2xl shadow-gold-900/10">
                <h2 className="text-3xl mb-8 text-center uppercase tracking-widest text-gold-500 border-b border-gold-600/20 pb-4">
                    {view === 'sign-in' ? 'Sign In' : 'Sign Up'}
                </h2>
                <form onSubmit={handleAuth} className="space-y-6 font-sans">
                    <div>
                        <label className="block text-sm uppercase tracking-wide mb-2 text-gold-500 opacity-80">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-transparent border-b border-gray-600 focus:border-gold-500 outline-none py-2 transition-colors placeholder-gray-700"
                            placeholder="YOUR@EMAIL.COM"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm uppercase tracking-wide mb-2 text-gold-500 opacity-80">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-transparent border-b border-gray-600 focus:border-gold-500 outline-none py-2 transition-colors placeholder-gray-700"
                            placeholder="••••••••"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 bg-gold-600 text-deepBlack font-bold uppercase tracking-wider hover:bg-gold-500 transition-colors mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Processing...' : (view === 'sign-in' ? 'Enter' : 'Register')}
                    </button>
                </form>
                <p className="mt-6 text-center text-sm font-sans text-gray-400">
                    {view === 'sign-in' ? "New to SUV?" : "Already a member?"}{' '}
                    <button
                        onClick={() => setView(view === 'sign-in' ? 'sign-up' : 'sign-in')}
                        className="text-gold-500 hover:text-gold-400 underline decoration-gold-500/50 underline-offset-4"
                    >
                        {view === 'sign-in' ? 'Create Account' : 'Sign In'}
                    </button>
                </p>
            </div>
        </div>
    )
}
