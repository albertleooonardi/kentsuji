import { KentsujiGeneration } from '@/lib/supabase'

interface DataTableProps {
    generations: KentsujiGeneration[]
}

export function DataTable({ generations }: DataTableProps) {
    if (generations.length === 0) {
        return (
            <div className="border-2 border-black p-12 text-center">
                <p className="mono text-sm">NO GENERATIONS YET</p>
                <p className="mt-2 text-sm">Create your first transformation in the Studio.</p>
            </div>
        )
    }

    return (
        <div className="border-2 border-black overflow-hidden">
            <table className="w-full">
                <thead className="border-b-2 border-black bg-black text-white">
                    <tr>
                        <th className="text-left p-4 font-bold uppercase text-xs tracking-wider">Type</th>
                        <th className="text-left p-4 font-bold uppercase text-xs tracking-wider">Original</th>
                        <th className="text-left p-4 font-bold uppercase text-xs tracking-wider">Status</th>
                        <th className="text-left p-4 font-bold uppercase text-xs tracking-wider">Created</th>
                    </tr>
                </thead>
                <tbody>
                    {generations.map((gen, idx) => (
                        <tr key={gen.id} className={idx !== generations.length - 1 ? 'border-b border-black' : ''}>
                            <td className="p-4 mono text-sm uppercase">{gen.content_type}</td>
                            <td className="p-4 text-sm truncate max-w-md">
                                {gen.original_content.substring(0, 100)}...
                            </td>
                            <td className="p-4">
                                <span className={`mono text-xs px-2 py-1 border border-black ${gen.status === 'completed' ? 'bg-white' :
                                        gen.status === 'failed' ? 'bg-black text-white' :
                                            'bg-white'
                                    }`}>
                                    {gen.status.toUpperCase()}
                                </span>
                            </td>
                            <td className="p-4 mono text-sm">
                                {new Date(gen.created_at).toLocaleDateString()}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
