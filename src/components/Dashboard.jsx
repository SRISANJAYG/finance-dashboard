import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiTrendingUp, FiTrendingDown, FiDollarSign, FiTag, FiPlus, FiArrowRight } from 'react-icons/fi'
import { useFinance } from '../context/FinanceContext'
import { useCurrency } from '../hooks/useCurrency'
import { SpendingPieChart, IncomeExpenseBarChart } from './Charts'
import TransactionCard from './TransactionCard'
import { formatDate } from '../utils/currencyFormatter'

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.4 } }),
}

export default function Dashboard() {
  const { transactions, deleteTransaction } = useFinance()
  const { format } = useCurrency()

  const stats = useMemo(() => {
    const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
    const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
    const netBalance = totalIncome - totalExpense
    const catMap = {}
    transactions.filter(t => t.type === 'expense').forEach(t => {
      catMap[t.category] = (catMap[t.category] || 0) + t.amount
    })
    const topCategory = Object.entries(catMap).sort((a, b) => b[1] - a[1])[0]

    const pieData = Object.entries(catMap).map(([name, value]) => ({ name, value }))

    const monthMap = {}
    transactions.forEach(t => {
      const mo = t.date.slice(0, 7)
      if (!monthMap[mo]) monthMap[mo] = { month: mo, income: 0, expense: 0 }
      if (t.type === 'income') monthMap[mo].income += t.amount
      else monthMap[mo].expense += t.amount
    })
    const barData = Object.values(monthMap).sort((a, b) => a.month.localeCompare(b.month)).slice(-6).map(d => ({
      ...d,
      month: new Date(d.month + '-01').toLocaleString('en-IN', { month: 'short' }),
    }))

    return { totalIncome, totalExpense, netBalance, topCategory, pieData, barData }
  }, [transactions])

  const recent = transactions.slice(0, 5)

  const summaryCards = [
    { label: 'Total Income', value: format(stats.totalIncome), icon: <FiTrendingUp />, color: 'income', idx: 0 },
    { label: 'Total Expenses', value: format(stats.totalExpense), icon: <FiTrendingDown />, color: 'expense', idx: 1 },
    { label: 'Net Balance', value: format(Math.abs(stats.netBalance)), icon: <FiDollarSign />, color: stats.netBalance >= 0 ? 'income' : 'expense', idx: 2 },
    { label: 'Top Category', value: stats.topCategory ? stats.topCategory[0] : '—', icon: <FiTag />, color: 'neutral', idx: 3 },
  ]

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Your financial overview</p>
        </div>
        <Link to="/transactions/new" className="btn-primary">
          <FiPlus /> Add Transaction
        </Link>
      </div>

      <div className="summary-grid">
        {summaryCards.map((card) => (
          <motion.div
            key={card.label}
            className={`summary-card ${card.color}`}
            custom={card.idx}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="summary-card-icon">{card.icon}</div>
            <div>
              <p className="summary-card-label">{card.label}</p>
              <p className="summary-card-value">{card.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="chart-grid">
        <motion.div className="chart-card" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }}>
          <h3 className="chart-title">Spending by Category</h3>
          {stats.pieData.length > 0 ? <SpendingPieChart data={stats.pieData} /> : <p className="empty-msg">No expense data</p>}
        </motion.div>
        <motion.div className="chart-card" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 }}>
          <h3 className="chart-title">Income vs Expenses</h3>
          {stats.barData.length > 0 ? <IncomeExpenseBarChart data={stats.barData} /> : <p className="empty-msg">No data yet</p>}
        </motion.div>
      </div>

      <div className="section-header">
        <h2 className="section-title">Recent Transactions</h2>
        <Link to="/transactions" className="see-all-link">See all <FiArrowRight /></Link>
      </div>
      <div className="tx-list">
        {recent.length === 0 ? (
          <div className="empty-state">
            <p>No transactions yet.</p>
            <Link to="/transactions/new" className="btn-primary">Add your first transaction</Link>
          </div>
        ) : (
          recent.map(tx => <TransactionCard key={tx.id} tx={tx} onDelete={deleteTransaction} />)
        )}
      </div>
    </div>
  )
}
