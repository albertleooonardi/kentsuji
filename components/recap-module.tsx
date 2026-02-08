interface RecapModuleProps {
    totalWords: number
    totalContent: number
}

export function RecapModule({ totalWords, totalContent }: RecapModuleProps) {
    // Calculate estimated time saved (assume 3 minutes per piece of content)
    const timeSavedMinutes = totalContent * 3
    const timeSavedHours = Math.floor(timeSavedMinutes / 60)
    const remainingMinutes = timeSavedMinutes % 60

    return (
        <div className="border-2 border-black p-8">
            <h2 className="text-2xl font-bold mb-6 uppercase">Recap</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Total Words Processed */}
                <div className="space-y-2">
                    <p className="mono text-xs uppercase opacity-60">Words Processed</p>
                    <p className="text-5xl font-bold mono">{totalWords.toLocaleString()}</p>
                </div>

                {/* Total Content Generated */}
                <div className="space-y-2">
                    <p className="mono text-xs uppercase opacity-60">Content Generated</p>
                    <p className="text-5xl font-bold mono">{totalContent}</p>
                </div>

                {/* Time Saved */}
                <div className="space-y-2">
                    <p className="mono text-xs uppercase opacity-60">Time Saved</p>
                    <p className="text-5xl font-bold mono">
                        {timeSavedHours > 0 ? (
                            <span>{timeSavedHours}<span className="text-2xl">h</span> {remainingMinutes}<span className="text-2xl">m</span></span>
                        ) : (
                            <span>{remainingMinutes}<span className="text-2xl">m</span></span>
                        )}
                    </p>
                </div>
            </div>
        </div>
    )
}
