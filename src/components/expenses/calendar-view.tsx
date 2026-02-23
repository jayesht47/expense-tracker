'use client'

import { useState } from 'react'
import { Calendar } from '@/components/ui/calendar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Expense, Category } from '@prisma/client'
import { format, isSameDay } from 'date-fns'

type ExpenseWithCategory = Expense & { category: Category }

export function CalendarView({ expenses }: { expenses: ExpenseWithCategory[] }) {
    const [date, setDate] = useState<Date | undefined>(new Date())

    // Find expenses for selected date
    const selectedExpenses = expenses.filter(e => date && isSameDay(new Date(e.date), date))

    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="col-span-full md:col-span-1">
                <CardHeader>
                    <CardTitle>Calendar</CardTitle>
                    <CardDescription>Select a date to view expenses</CardDescription>
                </CardHeader>
                <CardContent className="flex justify-center">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        className="rounded-md border shadow"
                        modifiers={{
                            hasExpense: (d) => expenses.some(e => isSameDay(new Date(e.date), d))
                        }}
                        modifiersStyles={{
                            hasExpense: { fontWeight: 'bold', textDecoration: 'underline' }
                        }}
                    />
                </CardContent>
            </Card>

            <Card className="col-span-full lg:col-span-2">
                <CardHeader>
                    <CardTitle>
                        Expenses for {date ? format(date, 'MMM do, yyyy') : 'Selected Date'}
                    </CardTitle>
                    <CardDescription>
                        {selectedExpenses.length} expense{selectedExpenses.length === 1 ? '' : 's'} recorded.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {selectedExpenses.length === 0 ? (
                        <div className="text-center py-6 text-muted-foreground border-2 border-dashed rounded-lg">
                            No expenses for this date.
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {selectedExpenses.map((expense) => (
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
        </div>
    )
}
