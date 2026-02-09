import { SparkContent } from '@/lib/supabase'

interface SparkCardProps {
    sparkContent: SparkContent | null
    userName?: string
}

export function SparkCard({ sparkContent, userName }: SparkCardProps) {
    // Default content if no spark generated yet
    const defaultContent = {
        icon: '⚡',
        title: 'Welcome to KENTSUJI',
        message: `Start creating content to unlock personalized insights. Your AI companion will analyze your patterns and deliver strategic recommendations tailored to your creative flow.`,
        generated_at: new Date().toISOString(),
    }

    const content = sparkContent || defaultContent

    return (
        <div className="bg-black text-white border-2 border-black p-8">
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                    <span className="text-3xl">{content.icon}</span>
                    <h2 className="text-xl font-bold uppercase">Daily Spark</h2>
                </div>
                {sparkContent && (
                    <p className="mono text-xs opacity-60">
                        {new Date(content.generated_at).toLocaleDateString()}
                    </p>
                )}
            </div>

            <div className="space-y-4">
                <h3 className="text-2xl font-bold leading-tight">
                    {content.title}
                </h3>
                <p className="text-base leading-relaxed opacity-90">
                    {content.message}
                </p>
            </div>

            {!sparkContent && (
                <div className="mt-6 pt-6 border-t border-white/20">
                    <p className="mono text-xs opacity-60">
                        CREATE YOUR FIRST CONTENT TO ACTIVATE PERSONALIZATION ENGINE
                    </p>
                </div>
            )}
        </div>
    )
}
