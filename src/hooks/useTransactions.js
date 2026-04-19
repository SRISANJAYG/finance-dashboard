import { useState, useMemo } from 'react'
import { useFinance } from '../context/FinanceContext'

export function useTransactions() {
  const { transactions, addTransaction, deleteTransaction, updateTransaction } = useFinance()

  const [search, setSearch] = useState('')
  const [filterCategory, setFilterCategory] = useState('')
  const [filterType, setFilterType] = useState('')
  const [filterDateFrom, setFilterDateFrom] = useState('')
  const [filterDateTo, setFilterDateTo] = useState('')
  const [sortBy, setSortBy] = useState('date')
  const [sortOrder, setSortOrder] = useState('desc')

  const filtered = useMemo(() => {
    let result = [...transactions]

    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(tx =>
        tx.title.toLowerCase().includes(q) ||
        (tx.notes && tx.notes.toLowerCase().includes(q))
      )
    }

    if (filterCategory) {
      result = result.filter(tx => tx.category === filterCategory)
    }

    if (filterType) {
      result = result.filter(tx => tx.type === filterType)
    }

    if (filterDateFrom) {
      result = result.filter(tx => tx.date >= filterDateFrom)
    }

    if (filterDateTo) {
      result = result.filter(tx => tx.date <= filterDateTo)
    }

    result.sort((a, b) => {
      let valA = a[sortBy]
      let valB = b[sortBy]
      if (sortBy === 'amount') {
        valA = parseFloat(valA)
        valB = parseFloat(valB)
      }
      if (valA < valB) return sortOrder === 'asc' ? -1 : 1
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1
      return 0
    })

    return result
  }, [transactions, search, filterCategory, filterType, filterDateFrom, filterDateTo, sortBy, sortOrder])

  return {
    transactions: filtered,
    allTransactions: transactions,
    addTransaction,
    deleteTransaction,
    updateTransaction,
    search, setSearch,
    filterCategory, setFilterCategory,
    filterType, setFilterType,
    filterDateFrom, setFilterDateFrom,
    filterDateTo, setFilterDateTo,
    sortBy, setSortBy,
    sortOrder, setSortOrder,
  }
}
