'use client'

import { useMemo, useState } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts'
import { Expense, Category } from '@prisma/client'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { subDays, subMonths, isAfter } from 'date-fns'

type ExpenseWithCategory = Expense & { category: Category }

export function DashboardOverview({ expenses }: { expenses: ExpenseWithCategory[] }) {
    const [timeframe, setTimeframe] = useState('30d')

    const filteredExpenses = useMemo(() => {
        const now = new Date()
        let startDate = new Date(0) // beginning of time

        if (timeframe === '7d') startDate = subDays(now, 7)
        if (timeframe === '30d') startDate = subDays(now, 30)
        if (timeframe === '6m') startDate = subMonths(now, 6)
        if (timeframe === '1y') startDate = subMonths(now, 12)

        return expenses.filter(e => isAfter(new Date(e.date), startDate))
    }, [expenses, timeframe])

    const totalSpent = filteredExpenses.reduce((sum, e) => sum + e.amount, 0)

    const categoryTotals = useMemo(() => {
        const totals: Record<string, { name: string; value: number; color: string }> = {}
        filteredExpenses.forEach(e => {
            if (!totals[e.categoryId]) {
                totals[e.categoryId] = {
                    name: e.category.name,
                    value: 0,
                    color: e.category.color
                }
            }
            totals[e.categoryId].value += e.amount
        })
        return Object.values(totals).sort((a, b) => b.value - a.value)
    }, [filteredExpenses])

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">${totalSpent.toFixed(2)}</h2>
                    <p className="text-muted-foreground">Total spent in selected period</p>
                </div>
                <Select value={timeframe} onValueChange={setTimeframe}>
                    <SelectTrigger className="w-[150px]">
                        <SelectValue placeholder="Select timeframe" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="7d">Last 7 Days</SelectItem>
                        <SelectItem value="30d">Last 30 Days</SelectItem>
                        <SelectItem value="6m">Last 6 Months</SelectItem>
                        <SelectItem value="1y">Last Year</SelectItem>
                        <SelectItem value="all">All Time</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="h-[300px] w-full mt-4">
                {categoryTotals.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={categoryTotals}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={100}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {categoryTotals.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <RechartsTooltip
                                formatter={(value: number) => `$${value.toFixed(2)}`}
                            />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="flex h-full items-center justify-center text-muted-foreground border-2 border-dashed rounded-lg">
                        No expenses found for this period.
                    </div>
                )}
            </div>
        </div>
    )
}
