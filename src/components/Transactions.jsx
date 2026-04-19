import React from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { FiPlus } from 'react-icons/fi'
import { useTransactions } from '../hooks/useTransactions'
import { useFinance } from '../context/FinanceContext'
import TransactionCard from './TransactionCard'
import SearchBar from './SearchBar'
import Filters from './Filters'
import { useDebounce } from '../hooks/useDebounce'
import { toast } from 'react-toastify'

export default function Transactions() {
  const { deleteTransaction } = useFinance()
  const {
    transactions,
    search, setSearch,
    filterCategory, setFilterCategory,
    filterType, setFilterType,
    filterDateFrom, setFilterDateFrom,
    filterDateTo, setFilterDateTo,
    sortBy, setSortBy,
    sortOrder, setSortOrder,
  } = useTransactions()

  const debouncedSearch = useDebounce(search, 300)

  function handleDelete(id) {
    deleteTransaction(id)
    toast.success('Transaction deleted')
  }

  const displayedTransactions = React.useMemo(() => {
    if (!debouncedSearch.trim()) return transactions
    const q = debouncedSearch.toLowerCase()
    return transactions.filter(tx =>
      tx.title.toLowerCase().includes(q) ||
      (tx.notes && tx.notes.toLowerCase().includes(q))
    )
  }, [transactions, debouncedSearch])

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Transactions</h1>
          <p className="page-subtitle">{transactions.length} records found</p>
        </div>
        <Link to="/transactions/new" className="btn-primary">
          <FiPlus /> Add New
        </Link>
      </div>

      <SearchBar value={search} onChange={setSearch} />
      <Filters
        filterCategory={filterCategory} setFilterCategory={setFilterCategory}
        filterType={filterType} setFilterType={setFilterType}
        filterDateFrom={filterDateFrom} setFilterDateFrom={setFilterDateFrom}
        filterDateTo={filterDateTo} setFilterDateTo={setFilterDateTo}
        sortBy={sortBy} setSortBy={setSortBy}
        sortOrder={sortOrder} setSortOrder={setSortOrder}
      />

      <div className="tx-list">
        <AnimatePresence>
          {displayedTransactions.length === 0 ? (
            <div className="empty-state">
              <p>No transactions match your search or filters.</p>
            </div>
          ) : (
            displayedTransactions.map(tx => (
              <TransactionCard key={tx.id} tx={tx} onDelete={handleDelete} />
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
