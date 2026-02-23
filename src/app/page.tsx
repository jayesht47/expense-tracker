import { Suspense } from 'react'
import { Wallet } from 'lucide-react'
import { getCategories, getExpenses } from './actions'
import { ExpenseForm } from '@/components/expenses/expense-form'
import { DashboardOverview } from '@/components/expenses/dashboard-overview'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default async function Home() {
  const categories = await getCategories()
  const expenses = await getExpenses()

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      <main className="container mx-auto px-4 md:px-6 py-8 space-y-8">
        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="col-span-full lg:col-span-2">
            <CardHeader>
              <CardTitle>Dashboard Overview</CardTitle>
              <CardDescription>Your recent spending activity</CardDescription>
            </CardHeader>
            <CardContent>
              <DashboardOverview expenses={expenses} />
            </CardContent>
          </Card>

          <Card className="col-span-full md:col-span-1 border-t-4 border-t-blue-600">
            <CardContent className="pt-6">
              <Suspense fallback={<div>Loading form...</div>}>
                <ExpenseForm categories={categories} />
              </Suspense>
            </CardContent>
          </Card>
        </section>

        <section>
          <Card>
            <CardHeader>
              <CardTitle>Recent Expenses</CardTitle>
              <CardDescription>A detailed list of your latest transactions.</CardDescription>
            </CardHeader>
            <CardContent>
              {expenses.length === 0 ? (
                <div className="text-center py-6 text-muted-foreground">
                  No expenses added yet. Add one above!
                </div>
              ) : (
                <div className="space-y-4">
                  {expenses.slice(0, 5).map((expense) => (
                    <div key={expense.id} className="flex items-center justify-between p-4 border rounded-lg bg-card">
                      <div className="flex items-center gap-4">
                        <div
                          className="h-10 w-10 flex items-center justify-center rounded-full text-white font-bold"
                          style={{ backgroundColor: expense.category.color }}
                        >
                          {expense.category.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-semibold">{expense.description}</p>
                          <p className="text-sm text-muted-foreground">
                            {expense.category.name} • {new Date(expense.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <div className="font-semibold text-lg">
                        ${expense.amount.toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  )
}
