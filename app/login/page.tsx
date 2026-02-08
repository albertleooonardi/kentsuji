'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { KentsujiLogo } from '@/components/kentsuji-logo'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
    const router = useRouter()
    const [mode, setMode] = useState<'login' | 'signup'>('login')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    const handleGoogleLogin = async () => {
        try {
            setLoading(true)
            setError(null)

            const { error } = await supabase.auth.signInWithOAuth({
                provider: 'google',
                options: {
                    redirectTo: `${window.location.origin}/auth/callback`,
                },
            })

            if (error) throw error
        } catch (error: any) {
            setError(error.message || 'Failed to sign in with Google')
            setLoading(false)
        }
    }

    const handleEmailAuth = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)

        console.log('🔐 Login attempt started...')

        if (mode === 'signup' && password !== confirmPassword) {
            setError('Passwords do not match')
            return
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters')
            return
        }

        try {
            setLoading(true)

            if (mode === 'signup') {
                console.log('📝 Attempting signup...')
                const { data, error } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        emailRedirectTo: `${window.location.origin}/auth/callback`,
                    },
                })
                if (error) throw error

                console.log('✅ Signup response:', data)

                // Check if email confirmation is required
                if (data?.user && !data.session) {
                    setError('Check your email to confirm your account!')
                    setLoading(false)
                } else if (data?.session) {
                    // Auto-confirmed, redirect to app
                    console.log('🚀 Signup successful, redirecting...')
                    setTimeout(() => {
                        window.location.href = '/app'
                    }, 500)
                }
            } else {
                console.log('🔑 Attempting login with email:', email)
                const { data, error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                })

                if (error) {
                    console.error('❌ Login error:', error)
                    throw error
                }

                console.log('✅ Login response:', data)

                if (data?.session) {
                    // Successfully logged in, redirect after a short delay to ensure cookies are set
                    console.log('🎉 Login successful! User:', data.session.user.email)
                    console.log('⏳ Waiting 500ms for cookies to be set...')
                    setTimeout(() => {
                        console.log('🚀 Redirecting to /app now')
                        window.location.href = '/app'
                    }, 500)
                } else {
                    throw new Error('Login failed: No session created')
                }
            }
        } catch (error: any) {
            console.error('❌ Auth error:', error)
            setError(error.message || `Failed to ${mode === 'signup' ? 'sign up' : 'sign in'}`)
            setLoading(false)
        }
    }

    return (
        <main className="min-h-screen flex flex-col">
            {/* Header */}
            <header className="border-b-2 border-black p-6">
                <KentsujiLogo className="text-2xl" />
            </header>

            {/* Login Section */}
            <section className="flex-1 flex items-center justify-center px-8 py-16">
                <div className="max-w-md w-full space-y-8">
                    <div className="text-center space-y-4">
                        <h1 className="text-5xl md:text-6xl font-bold">
                            {mode === 'login' ? 'WELCOME BACK' : 'JOIN KENTSUJI'}
                        </h1>
                        <p className="text-lg">
                            {mode === 'login'
                                ? 'Sign in to transform your content with AI-powered precision.'
                                : 'Create your account and start transforming content.'}
                        </p>
                    </div>

                    {/* Error/Success Message */}
                    {error && (
                        <div className={`border-2 border-black p-4 ${error.includes('Check your email') ? 'bg-white' : 'bg-black text-white'}`}>
                            <p className="mono text-sm">{error}</p>
                        </div>
                    )}

                    {/* Email/Password Form */}
                    <form onSubmit={handleEmailAuth} className="border-2 border-black p-8 space-y-4">
                        <div className="space-y-2">
                            <label className="mono text-xs uppercase opacity-60">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full border-2 border-black p-3 focus:outline-none focus:ring-2 focus:ring-black"
                                placeholder="your@email.com"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="mono text-xs uppercase opacity-60">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full border-2 border-black p-3 focus:outline-none focus:ring-2 focus:ring-black"
                                placeholder="••••••••"
                                required
                                minLength={6}
                            />
                        </div>

                        {mode === 'signup' && (
                            <div className="space-y-2">
                                <label className="mono text-xs uppercase opacity-60">Confirm Password</label>
                                <input
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="w-full border-2 border-black p-3 focus:outline-none focus:ring-2 focus:ring-black"
                                    placeholder="••••••••"
                                    required
                                    minLength={6}
                                />
                            </div>
                        )}

                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full h-12 text-base"
                        >
                            {loading ? 'PROCESSING...' : mode === 'login' ? 'SIGN IN' : 'CREATE ACCOUNT'}
                        </Button>
                    </form>

                    {/* Divider */}
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t-2 border-black"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-4 bg-white mono">OR</span>
                        </div>
                    </div>

                    {/* Google Sign In */}
                    <Button
                        onClick={handleGoogleLogin}
                        disabled={loading}
                        variant="outline"
                        className="w-full h-12 text-base"
                    >
                        {loading ? 'CONNECTING...' : 'CONTINUE WITH GOOGLE'}
                    </Button>

                    {/* Toggle Mode */}
                    <div className="text-center">
                        <button
                            onClick={() => {
                                setMode(mode === 'login' ? 'signup' : 'login')
                                setError(null)
                                setEmail('')
                                setPassword('')
                                setConfirmPassword('')
                            }}
                            className="text-sm underline hover:no-underline"
                        >
                            {mode === 'login'
                                ? "Don't have an account? Sign up"
                                : 'Already have an account? Sign in'}
                        </button>
                    </div>

                    <p className="text-xs text-center mono opacity-60">
                        SESSION DURATION: 2 WEEKS
                    </p>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t-2 border-black p-6 text-center mono text-sm">
                <p>BRUTALIST ZEN • AI-POWERED CONTENT REPURPOSING</p>
            </footer>
        </main>
    )
}
