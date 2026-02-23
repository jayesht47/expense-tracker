import { getExpenses } from '@/app/actions'
import { CalendarView } from '@/components/expenses/calendar-view'

export default async function CalendarPage() {
    const expenses = await getExpenses()

    return (
        <main className="container mx-auto px-4 md:px-6 py-8 space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Calendar</h1>
                <p className="text-muted-foreground">View your expenses by date.</p>
            </div>
            <CalendarView expenses={expenses} />
        </main>
    )
}
