'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

type ContentType = 'thread' | 'script' | 'summary'

export default function StudioPage() {
    const [originalContent, setOriginalContent] = useState('')
    const [contentType, setContentType] = useState<ContentType>('thread')
    const [transformedContent, setTransformedContent] = useState('')
    const [isProcessing, setIsProcessing] = useState(false)

    const handleSubmit = async () => {
        if (!originalContent.trim()) return

        setIsProcessing(true)
        setTransformedContent('')

        try {
            // Send to n8n webhook
            const webhookUrl = process.env.NEXT_PUBLIC_N8N_WEBHOOK

            if (!webhookUrl) {
                throw new Error('N8N webhook URL not configured')
            }

            const response = await fetch(webhookUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    original_content: originalContent,
                    content_type: contentType,
                    // TODO: Add user_id when auth is implemented
                }),
            })

            if (!response.ok) {
                throw new Error('Failed to process content')
            }

            const data = await response.json()
            setTransformedContent(data.transformed_content || 'Processing...')
        } catch (error) {
            console.error('Error:', error)
            setTransformedContent('ERROR: Failed to process content. Check your webhook configuration.')
        } finally {
            setIsProcessing(false)
        }
    }

    return (
        <div className="h-[calc(100vh-73px)] flex">
            {/* Input Panel */}
            <div className="flex-1 border-r-2 border-black flex flex-col">
                <div className="border-b-2 border-black p-4">
                    <h2 className="font-bold uppercase tracking-wider">Input</h2>
                </div>

                <div className="flex-1 p-6 flex flex-col gap-4">
                    <div>
                        <label className="block text-xs font-bold uppercase tracking-wider mb-2">
                            Content Type
                        </label>
                        <div className="flex gap-2">
                            {(['thread', 'script', 'summary'] as ContentType[]).map((type) => (
                                <button
                                    key={type}
                                    onClick={() => setContentType(type)}
                                    className={`px-4 py-2 border-2 border-black font-bold uppercase text-xs tracking-wider transition-colors ${contentType === type
                                        ? 'bg-black text-white'
                                        : 'bg-white text-black hover:bg-black hover:text-white'
                                        }`}
                                >
                                    {type}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex-1 flex flex-col">
                        <label className="block text-xs font-bold uppercase tracking-wider mb-2">
                            Original Content
                        </label>
                        <textarea
                            value={originalContent}
                            onChange={(e) => setOriginalContent(e.target.value)}
                            placeholder="Paste your raw content here..."
                            className="flex-1 border-2 border-black p-4 resize-none focus:outline-none focus:outline-2 focus:outline-black focus:outline-offset-2 mono text-sm"
                        />
                    </div>

                    <Button
                        onClick={handleSubmit}
                        disabled={!originalContent.trim() || isProcessing}
                        size={"lg" as const}
                        className="w-full"
                    >
                        {isProcessing ? 'Processing...' : 'Transform'}
                    </Button>
                </div>
            </div>

            {/* Output Panel */}
            <div className="flex-1 flex flex-col">
                <div className="border-b-2 border-black p-4">
                    <h2 className="font-bold uppercase tracking-wider">Output</h2>
                </div>

                <div className="flex-1 p-6">
                    {transformedContent ? (
                        <div className="h-full border-2 border-black p-4 overflow-auto">
                            <pre className="mono text-sm whitespace-pre-wrap">
                                {transformedContent}
                            </pre>
                        </div>
                    ) : (
                        <div className="h-full border-2 border-black p-12 flex items-center justify-center">
                            <p className="mono text-sm text-center">
                                {isProcessing ? 'PROCESSING...' : 'Ready for transformation.'}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
