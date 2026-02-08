import { ReactNode } from 'react'
import Link from 'next/link'
import { KentsujiLogo } from '@/components/kentsuji-logo'
import { Button } from '@/components/ui/button'
import { LogoutButton } from '@/components/logout-button'
import { getUser } from '@/lib/auth'

export default async function AppLayout({ children }: { children: ReactNode }) {
    const user = await getUser()

    return (
        <div className="min-h-screen flex flex-col">
            {/* App Header */}
            <header className="border-b-2 border-black p-4 flex items-center justify-between">
                <Link href="/app">
                    <KentsujiLogo className="text-xl" />
                </Link>

                <div className="flex items-center gap-6">
                    <nav className="flex gap-4">
                        <Link href="/app">
                            <Button variant="ghost" size="sm">
                                Dashboard
                            </Button>
                        </Link>
                        <Link href="/app/create">
                            <Button variant="outline" size="sm">
                                Studio
                            </Button>
                        </Link>
                        <Link href="/app/settings">
                            <Button variant="ghost" size="sm">
                                Settings
                            </Button>
                        </Link>
                    </nav>

                    {/* User Profile & Logout */}
                    <div className="flex items-center gap-4 border-l-2 border-black pl-6">
                        {user && (
                            <div className="hidden md:block">
                                <p className="mono text-xs uppercase opacity-60">Logged in as</p>
                                <p className="text-sm font-bold">{user.email}</p>
                            </div>
                        )}
                        <LogoutButton />
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1">
                {children}
            </main>
        </div>
    )
}
