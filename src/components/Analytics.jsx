import React, { useMemo } from 'react'
import { motion } from 'framer-motion'
import { useFinance } from '../context/FinanceContext'
import { SpendingPieChart, MonthlyLineChart, IncomeExpenseBarChart } from './Charts'
import { useCurrency } from '../hooks/useCurrency'

export default function Analytics() {
  const { transactions } = useFinance()
  const { format } = useCurrency()

  const { pieData, lineData, barData, totalIncome, totalExpense, netBalance, topCategory } = useMemo(() => {
    const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
    const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
    const netBalance = totalIncome - totalExpense

    const catMap = {}
    transactions.filter(t => t.type === 'expense').forEach(t => {
      catMap[t.category] = (catMap[t.category] || 0) + t.amount
    })
    const pieData = Object.entries(catMap).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value)
    const topCategory = pieData[0]

    const monthMap = {}
    transactions.forEach(t => {
      const mo = t.date.slice(0, 7)
      if (!monthMap[mo]) monthMap[mo] = { month: mo, income: 0, expense: 0 }
      if (t.type === 'income') monthMap[mo].income += t.amount
      else monthMap[mo].expense += t.amount
    })
    const sorted = Object.values(monthMap).sort((a, b) => a.month.localeCompare(b.month)).slice(-6).map(d => ({
      ...d,
      month: new Date(d.month + '-01').toLocaleString('en-IN', { month: 'short', year: '2-digit' }),
    }))

    return { pieData, lineData: sorted, barData: sorted, totalIncome, totalExpense, netBalance, topCategory }
  }, [transactions])

  const charts = [
    { title: 'Spending by Category', component: <SpendingPieChart data={pieData} />, empty: pieData.length === 0 },
    { title: 'Monthly Trend', component: <MonthlyLineChart data={lineData} />, empty: lineData.length === 0 },
    { title: 'Income vs Expenses', component: <IncomeExpenseBarChart data={barData} />, empty: barData.length === 0 },
  ]

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Analytics</h1>
          <p className="page-subtitle">Deep dive into your financial data</p>
        </div>
      </div>

      <div className="analytics-summary">
        {[
          { label: 'Total Income', value: format(totalIncome), color: 'income' },
          { label: 'Total Expenses', value: format(totalExpense), color: 'expense' },
          { label: 'Net Balance', value: format(Math.abs(netBalance)), color: netBalance >= 0 ? 'income' : 'expense' },
          { label: 'Top Category', value: topCategory ? `${topCategory.name} (${format(topCategory.value)})` : '—', color: 'neutral' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            className={`summary-card ${s.color}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <p className="summary-card-label">{s.label}</p>
            <p className="summary-card-value">{s.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="analytics-charts">
        {charts.map((chart, i) => (
          <motion.div
            key={chart.title}
            className="chart-card"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + i * 0.12 }}
          >
            <h3 className="chart-title">{chart.title}</h3>
            {chart.empty ? <p className="empty-msg">No data to display</p> : chart.component}
          </motion.div>
        ))}
      </div>
    </div>
  )
}
