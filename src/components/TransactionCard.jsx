import React from 'react'
import { motion } from 'framer-motion'
import { FiEdit2, FiTrash2, FiRepeat } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import { useCurrency } from '../hooks/useCurrency'
import { formatDate } from '../utils/currencyFormatter'

const CATEGORY_COLORS = {
  Food: '#f97316',
  Travel: '#3b82f6',
  Rent: '#8b5cf6',
  Shopping: '#ec4899',
  Entertainment: '#14b8a6',
  Health: '#22c55e',
  Utilities: '#eab308',
  Subscriptions: '#f43f5e',
  Income: '#10b981',
}

export default function TransactionCard({ tx, onDelete }) {
  const navigate = useNavigate()
  const { format } = useCurrency()
  const color = CATEGORY_COLORS[tx.category] || '#6b7280'

  return (
    <motion.div
      className={`tx-card ${tx.recurring ? 'recurring' : ''}`}
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.22 }}
    >
      <div className="tx-card-left">
        <div className="tx-info">
          <div className="tx-title">
            {tx.title}
            {tx.recurring && <FiRepeat className="recurring-icon" title="Recurring" />}
          </div>
          <div className="tx-meta">
            <span
              className="tx-badge"
              style={{ color, borderColor: `${color}40`, background: `${color}18` }}
            >
              {tx.category}
            </span>
            <span className="tx-sep">·</span>
            <span className="tx-date">{formatDate(tx.date)}</span>
            {tx.notes && <><span className="tx-sep">·</span><span className="tx-notes">{tx.notes}</span></>}
          </div>
        </div>
      </div>
      <div className="tx-card-right">
        <span className={`tx-amount ${tx.type === 'income' ? 'income' : 'expense'}`}>
          {tx.type === 'income' ? '+' : '-'}{format(tx.amount)}
        </span>
        <div className="tx-actions">
          <button
            className="icon-btn edit-btn"
            id={`edit-${tx.id}`}
            onClick={() => navigate(`/transactions/${tx.id}/edit`)}
            title="Edit"
          >
            <FiEdit2 />
          </button>
          <button
            className="icon-btn delete-btn"
            id={`delete-${tx.id}`}
            onClick={() => onDelete(tx.id)}
            title="Delete"
          >
            <FiTrash2 />
          </button>
        </div>
      </div>
    </motion.div>
  )
}
