import Link from 'next/link'
import { PlusCircle, Wallet, CalendarDays, BarChart3 } from 'lucide-react'

export function NavBar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-14 items-center justify-between px-4 md:px-6">
                <Link href="/" className="flex items-center gap-2 font-semibold">
                    <Wallet className="h-5 w-5 text-blue-600" />
                    <span className="text-lg">ExpenseTracker</span>
                </Link>
                <nav className="flex items-center gap-6 text-sm font-medium">
                    <Link href="/" className="flex items-center gap-2 hover:text-blue-600 transition-colors">
                        <BarChart3 className="h-4 w-4" />
                        Dashboard
                    </Link>
                    <Link href="/calendar" className="flex items-center gap-2 hover:text-blue-600 transition-colors">
                        <CalendarDays className="h-4 w-4" />
                        Calendar
                    </Link>
                </nav>
            </div>
        </header>
    )
}
