import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FiSave } from 'react-icons/fi'
import { toast } from 'react-toastify'
import { useBudget } from '../hooks/useBudget'
import { useCurrency } from '../hooks/useCurrency'
import BudgetCard from './BudgetCard'

export default function Budget() {
  const { budget, setBudget, totalSpent, remaining, percentUsed, byCategory } = useBudget()
  const { format } = useCurrency()
  const [inputBudget, setInputBudget] = useState(String(budget))

  function handleSave(e) {
    e.preventDefault()
    const val = parseFloat(inputBudget)
    if (isNaN(val) || val <= 0) {
      toast.error('Enter a valid budget amount')
      return
    }
    setBudget(val)
    toast.success('Budget updated!')
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Budget</h1>
          <p className="page-subtitle">Track your monthly spending limit</p>
        </div>
      </div>

      <div className="budget-page-grid">
        <motion.div
          className="form-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h3 className="section-title" style={{ marginBottom: '1.2rem' }}>Set Monthly Budget</h3>
          <form onSubmit={handleSave} className="budget-form">
            <div className="form-group">
              <label htmlFor="budget-amount">Monthly Budget (₹)</label>
              <input
                id="budget-amount"
                type="number"
                value={inputBudget}
                onChange={e => setInputBudget(e.target.value)}
                placeholder="e.g. 50000"
                min="1"
              />
            </div>
            <button id="budget-save-btn" type="submit" className="btn-primary">
              <FiSave /> Save Budget
            </button>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <BudgetCard
            budget={budget}
            totalSpent={totalSpent}
            remaining={remaining}
            percentUsed={percentUsed}
            byCategory={byCategory}
          />
        </motion.div>
      </div>
    </div>
  )
}
