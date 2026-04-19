import React, { createContext, useContext, useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'

const FinanceContext = createContext(null)

const SAMPLE_TRANSACTIONS = [
  { id: uuidv4(), title: 'Salary', amount: 75000, category: 'Income', type: 'income', date: '2026-03-01', notes: 'Monthly salary', recurring: true },
  { id: uuidv4(), title: 'Rent', amount: 15000, category: 'Rent', type: 'expense', date: '2026-03-02', notes: 'Monthly rent', recurring: true },
  { id: uuidv4(), title: 'Zomato', amount: 850, category: 'Food', type: 'expense', date: '2026-03-04', notes: 'Dinner order', recurring: false },
  { id: uuidv4(), title: 'Netflix', amount: 649, category: 'Subscriptions', type: 'expense', date: '2026-03-05', notes: 'Monthly subscription', recurring: true },
  { id: uuidv4(), title: 'Gym Membership', amount: 2000, category: 'Health', type: 'expense', date: '2026-03-06', notes: 'Monthly gym fee', recurring: true },
  { id: uuidv4(), title: 'Freelance Project', amount: 20000, category: 'Income', type: 'income', date: '2026-03-08', notes: 'Web design project', recurring: false },
  { id: uuidv4(), title: 'Electricity Bill', amount: 1200, category: 'Utilities', type: 'expense', date: '2026-03-10', notes: 'Monthly electricity', recurring: true },
  { id: uuidv4(), title: 'Amazon Shopping', amount: 3500, category: 'Shopping', type: 'expense', date: '2026-03-12', notes: 'Bought headphones', recurring: false },
  { id: uuidv4(), title: 'Swiggy', amount: 450, category: 'Food', type: 'expense', date: '2026-03-14', notes: 'Lunch', recurring: false },
  { id: uuidv4(), title: 'Uber', amount: 280, category: 'Travel', type: 'expense', date: '2026-03-15', notes: 'Office commute', recurring: false },
  { id: uuidv4(), title: 'Movie Tickets', amount: 750, category: 'Entertainment', type: 'expense', date: '2026-03-16', notes: 'Weekend movie', recurring: false },
  { id: uuidv4(), title: 'Dividend', amount: 5000, category: 'Income', type: 'income', date: '2026-03-18', notes: 'Stock dividend', recurring: false },
]

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState(() => {
    try {
      const stored = localStorage.getItem('fintrack_transactions')
      return stored ? JSON.parse(stored) : SAMPLE_TRANSACTIONS
    } catch {
      return SAMPLE_TRANSACTIONS
    }
  })

  const [budget, setBudget] = useState(() => {
    try {
      const stored = localStorage.getItem('fintrack_budget')
      return stored ? parseFloat(stored) : 50000
    } catch {
      return 50000
    }
  })

  const [exchangeRate, setExchangeRate] = useState(null)
  const [currency, setCurrency] = useState('INR')

  useEffect(() => {
    localStorage.setItem('fintrack_transactions', JSON.stringify(transactions))
  }, [transactions])

  useEffect(() => {
    localStorage.setItem('fintrack_budget', String(budget))
  }, [budget])

  function addTransaction(tx) {
    const newTx = { ...tx, id: uuidv4() }
    setTransactions(prev => [newTx, ...prev])
  }

  function deleteTransaction(id) {
    setTransactions(prev => prev.filter(tx => tx.id !== id))
  }

  function updateTransaction(id, updated) {
    setTransactions(prev => prev.map(tx => tx.id === id ? { ...tx, ...updated } : tx))
  }

  return (
    <FinanceContext.Provider value={{
      transactions,
      addTransaction,
      deleteTransaction,
      updateTransaction,
      budget,
      setBudget,
      exchangeRate,
      setExchangeRate,
      currency,
      setCurrency,
    }}>
      {children}
    </FinanceContext.Provider>
  )
}

export function useFinance() {
  const ctx = useContext(FinanceContext)
  if (!ctx) throw new Error('useFinance must be used inside FinanceProvider')
  return ctx
}
