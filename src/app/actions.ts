'use server'

import { prisma } from '@/lib/db'
import { revalidatePath } from 'next/cache'

export async function getCategories() {
    return prisma.category.findMany({
        orderBy: { name: 'asc' },
    })
}

export async function createCategory(data: { name: string; color: string; icon?: string }) {
    const category = await prisma.category.create({
        data: {
            ...data,
            isCustom: true,
            userId: 'default-user',
        },
    })
    revalidatePath('/')
    return category
}

export async function addExpense(data: {
    amount: number
    description: string
    date: Date
    categoryId: string
}) {
    const expense = await prisma.expense.create({
        data: {
            ...data,
            userId: 'default-user',
        },
    })
    revalidatePath('/')
    return expense
}

export async function getExpenses(params?: { startDate?: Date; endDate?: Date }) {
    const where = params ? {
        date: {
            gte: params.startDate,
            lte: params.endDate,
        },
    } : undefined

    return prisma.expense.findMany({
        where,
        include: {
            category: true,
        },
        orderBy: {
            date: 'desc',
        },
    })
}
