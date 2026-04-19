import { useMemo } from 'react'
import { useFinance } from '../context/FinanceContext'

export function useBudget() {
  const { transactions, budget, setBudget } = useFinance()

  const stats = useMemo(() => {
    const currentMonth = new Date().toISOString().slice(0, 7)
    const monthlyExpenses = transactions.filter(tx =>
      tx.type === 'expense' && tx.date.startsWith(currentMonth)
    )
    const totalSpent = monthlyExpenses.reduce((sum, tx) => sum + tx.amount, 0)
    const remaining = budget - totalSpent
    const percentUsed = budget > 0 ? Math.min((totalSpent / budget) * 100, 100) : 0

    const byCategory = {}
    monthlyExpenses.forEach(tx => {
      byCategory[tx.category] = (byCategory[tx.category] || 0) + tx.amount
    })

    return { totalSpent, remaining, percentUsed, byCategory, monthlyExpenses }
  }, [transactions, budget])

  return { budget, setBudget, ...stats }
}
