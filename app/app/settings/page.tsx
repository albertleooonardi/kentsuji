'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'

export default function SettingsPage() {
    const router = useRouter()
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [user, setUser] = useState<any>(null)
    const [apiKey, setApiKey] = useState('')
    const [showApiKey, setShowApiKey] = useState(false)
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

    useEffect(() => {
        async function loadUser() {
            const { data: { user: authUser } } = await supabase.auth.getUser()

            if (!authUser) {
                router.push('/login')
                return
            }

            setUser(authUser)

            // Load existing API key
            const { data: profile } = await supabase
                .from('profiles')
                .select('gemini_api_key')
                .eq('id', authUser.id)
                .single()

            if (profile?.gemini_api_key) {
                setApiKey(profile.gemini_api_key)
            }

            setLoading(false)
        }

        loadUser()
    }, [router])

    const handleSave = async () => {
        try {
            setSaving(true)
            setMessage(null)

            const { error } = await supabase
                .from('profiles')
                .update({ gemini_api_key: apiKey || null })
                .eq('id', user.id)

            if (error) throw error

            setMessage({ type: 'success', text: 'API key saved successfully!' })
        } catch (error: any) {
            setMessage({ type: 'error', text: error.message || 'Failed to save API key' })
        } finally {
            setSaving(false)
        }
    }

    const handleClear = async () => {
        try {
            setSaving(true)
            setMessage(null)

            const { error } = await supabase
                .from('profiles')
                .update({ gemini_api_key: null })
                .eq('id', user.id)

            if (error) throw error

            setApiKey('')
            setMessage({ type: 'success', text: 'API key removed. Using default system key.' })
        } catch (error: any) {
            setMessage({ type: 'error', text: error.message || 'Failed to remove API key' })
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="border-2 border-black p-12">
                    <p className="mono text-lg">LOADING SETTINGS...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="p-8 max-w-4xl mx-auto space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-4xl font-bold mb-2">SETTINGS</h1>
                <p className="text-sm opacity-60">Manage your account preferences and API keys.</p>
            </div>

            {/* Account Info */}
            <div className="border-2 border-black p-8 space-y-4">
                <h2 className="text-2xl font-bold uppercase">Account Information</h2>
                <div className="space-y-2">
                    <div className="flex justify-between items-center py-2 border-b border-black/20">
                        <span className="mono text-xs uppercase opacity-60">Email</span>
                        <span className="font-medium">{user?.email}</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                        <span className="mono text-xs uppercase opacity-60">User ID</span>
                        <span className="mono text-xs opacity-60">{user?.id.slice(0, 8)}...</span>
                    </div>
                </div>
            </div>

            {/* API Key Settings */}
            <div className="border-2 border-black p-8 space-y-6">
                <div>
                    <h2 className="text-2xl font-bold uppercase mb-2">Gemini API Key</h2>
                    <p className="text-sm opacity-60">
                        Add your personal Google Gemini API key to use your own quota.
                        If not set, the system will use the default key.
                    </p>
                </div>

                {/* Message */}
                {message && (
                    <div className={`border-2 border-black p-4 ${message.type === 'success' ? 'bg-white' : 'bg-black text-white'
                        }`}>
                        <p className="mono text-sm">{message.text}</p>
                    </div>
                )}

                {/* API Key Input */}
                <div className="space-y-4">
                    <div className="space-y-2">
                        <label className="mono text-xs uppercase opacity-60">Your API Key</label>
                        <div className="flex gap-2">
                            <input
                                type={showApiKey ? 'text' : 'password'}
                                value={apiKey}
                                onChange={(e) => setApiKey(e.target.value)}
                                className="flex-1 border-2 border-black p-3 focus:outline-none focus:ring-2 focus:ring-black mono text-sm"
                                placeholder="AIzaSy..."
                            />
                            <Button
                                variant="outline"
                                onClick={() => setShowApiKey(!showApiKey)}
                                className="px-6"
                            >
                                {showApiKey ? 'HIDE' : 'SHOW'}
                            </Button>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <Button
                            onClick={handleSave}
                            disabled={saving || !apiKey}
                            className="flex-1"
                        >
                            {saving ? 'SAVING...' : 'SAVE API KEY'}
                        </Button>
                        <Button
                            onClick={handleClear}
                            disabled={saving || !apiKey}
                            variant="outline"
                            className="flex-1"
                        >
                            USE DEFAULT KEY
                        </Button>
                    </div>
                </div>

                {/* Info Box */}
                <div className="bg-black text-white p-6 space-y-3">
                    <h3 className="font-bold uppercase text-sm">How to Get Your API Key</h3>
                    <ol className="space-y-2 text-sm">
                        <li className="flex gap-3">
                            <span className="mono">1.</span>
                            <span>Visit <a href="https://makersuite.google.com/app/apikey" target="_blank" className="underline">Google AI Studio</a></span>
                        </li>
                        <li className="flex gap-3">
                            <span className="mono">2.</span>
                            <span>Click "Get API Key" or "Create API Key"</span>
                        </li>
                        <li className="flex gap-3">
                            <span className="mono">3.</span>
                            <span>Copy and paste the key above</span>
                        </li>
                    </ol>
                </div>
            </div>

            {/* Danger Zone */}
            <div className="border-2 border-black bg-black text-white p-8 space-y-4">
                <h2 className="text-2xl font-bold uppercase">Danger Zone</h2>
                <p className="text-sm opacity-80">
                    Irreversible actions. Proceed with caution.
                </p>
                <Button
                    variant="outline"
                    className="bg-white text-black border-2 border-white hover:bg-transparent hover:text-white"
                    onClick={async () => {
                        if (confirm('Are you sure you want to sign out?')) {
                            await supabase.auth.signOut()
                            router.push('/')
                        }
                    }}
                >
                    SIGN OUT
                </Button>
            </div>
        </div>
    )
}
