import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type KentsujiGeneration = {
    id: string
    user_id: string
    original_content: string
    transformed_content: string | null
    content_type: 'thread' | 'script' | 'summary'
    status: 'queued' | 'processing' | 'completed' | 'failed'
    created_at: string
}

export type SparkContent = {
    icon: string
    title: string
    message: string
    generated_at: string
}

export type Profile = {
    id: string
    email: string
    full_name: string | null
    interests_tags: string[]
    daily_spark_content: SparkContent | null
    total_words_processed: number
    total_content_generated: number
    gemini_api_key: string | null
    created_at: string
    updated_at: string
}
