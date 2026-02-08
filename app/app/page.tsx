'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { RecapModule } from '@/components/recap-module'
import { SparkCard } from '@/components/spark-card'
import { DataTable } from '@/components/data-table'
import type { Profile, KentsujiGeneration, SparkContent } from '@/lib/supabase'

export default function DashboardPage() {
    const router = useRouter()
    const [loading, setLoading] = useState(true)
    const [user, setUser] = useState<any>(null)
    const [profile, setProfile] = useState<Profile | null>(null)
    const [generations, setGenerations] = useState<KentsujiGeneration[]>([])

    useEffect(() => {
        async function loadData() {
            try {
                // Check auth
                const { data: { user: authUser } } = await supabase.auth.getUser()

                if (!authUser) {
                    router.push('/login')
                    return
                }

                setUser(authUser)

                // Fetch profile
                const { data: profileData } = await supabase
                    .from('profiles')
                    .select('*')
                    .eq('id', authUser.id)
                    .single()

                setProfile(profileData as Profile)

                // Fetch generations
                const { data: generationsData } = await supabase
                    .from('kentsuji_generations')
                    .select('*')
                    .eq('user_id', authUser.id)
                    .order('created_at', { ascending: false })
                    .limit(10)

                setGenerations((generationsData as KentsujiGeneration[]) || [])
            } catch (error) {
                console.error('Dashboard error:', error)
            } finally {
                setLoading(false)
            }
        }

        loadData()
    }, [router])

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="border-2 border-black p-12">
                    <p className="mono text-lg">LOADING DASHBOARD...</p>
                </div>
            </div>
        )
    }

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center p-8">
                <div className="border-2 border-black p-12 text-center max-w-md">
                    <h1 className="text-3xl font-bold mb-4">NOT AUTHENTICATED</h1>
                    <p className="mb-6">Please log in to access your dashboard.</p>
                    <a href="/login" className="inline-block border-2 border-black bg-black text-white px-8 py-3 font-bold hover:bg-white hover:text-black transition-colors">
                        GO TO LOGIN
                    </a>
                </div>
            </div>
        )
    }

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-8">
            {/* Page Header */}
            <div>
                <h1 className="text-4xl font-bold mb-2">DASHBOARD</h1>
                <p className="text-sm">Your creative command center.</p>
            </div>

            {/* Spark Card - Personalized Insight */}
            <SparkCard
                sparkContent={profile?.daily_spark_content || null}
                userName={profile?.full_name || undefined}
            />

            {/* Recap Stats Module */}
            <RecapModule
                totalWords={profile?.total_words_processed || 0}
                totalContent={profile?.total_content_generated || 0}
            />

            {/* Recent Works */}
            <div>
                <h2 className="text-2xl font-bold mb-4 uppercase">Recent Works</h2>
                <DataTable generations={generations} />
            </div>
        </div>
    )
}
