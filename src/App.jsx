import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { FinanceProvider, useFinance } from './context/FinanceContext'
import { fetchExchangeRates } from './services/api'
import Navbar from './components/Navbar'
import Dashboard from './components/Dashboard'
import Transactions from './components/Transactions'
import AddTransaction from './components/AddTransaction'
import Budget from './components/Budget'
import Analytics from './components/Analytics'

const PAGE_NAMES = {
  '/dashboard': 'Dashboard',
  '/transactions': 'Transactions',
  '/transactions/new': 'Add Transaction',
  '/budget': 'Budget',
  '/analytics': 'Analytics',
}

function TopHeader() {
  const location = useLocation()
  const { exchangeRate, currency, setCurrency } = useFinance()

  const title = PAGE_NAMES[location.pathname] ||
    (location.pathname.includes('/edit') ? 'Edit Transaction' : 'Finance Dash')

  const now = new Date()
  const dateStr = now.toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
  })

  const usdRate = exchangeRate ? (1 / exchangeRate).toFixed(2) : null

  return (
    <div className="top-header">
      <span className="top-header-title">{title}</span>
      <div className="top-header-right">
        <div className="currency-chip">
          <span className="currency-dot" />
          {usdRate
            ? `1 USD = ₹${usdRate}`
            : <span className="rate-loading">Loading…</span>}
        </div>
        <button
          className="currency-toggle"
          onClick={() => setCurrency(c => c === 'INR' ? 'USD' : 'INR')}
          title="Toggle INR / USD"
        >
          {currency === 'INR' ? '₹ INR' : '$ USD'}
        </button>
        <span className="header-date">{dateStr}</span>
      </div>
    </div>
  )
}

function AppContent() {
  const { setExchangeRate } = useFinance()

  useEffect(() => {
    fetchExchangeRates().then(rates => {
      if (rates && rates.USD) setExchangeRate(rates.USD)
    })
  }, [])

  return (
    <div className="app-layout">
      <Navbar />
      <div className="main-content">
        <TopHeader />
        <div className="page-viewport">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/transactions/new" element={<AddTransaction />} />
            <Route path="/transactions/:id/edit" element={<AddTransaction />} />
            <Route path="/budget" element={<Budget />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </div>
      </div>
      <ToastContainer
        position="bottom-right"
        autoClose={2500}
        hideProgressBar={false}
        theme="dark"
        style={{ zIndex: 9999 }}
      />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <FinanceProvider>
        <AppContent />
      </FinanceProvider>
    </BrowserRouter>
  )
}
