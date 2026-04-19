import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { FiSave, FiX } from 'react-icons/fi'
import { useFinance } from '../context/FinanceContext'

const CATEGORIES = ['Food', 'Travel', 'Rent', 'Shopping', 'Entertainment', 'Health', 'Utilities', 'Subscriptions']

const schema = yup.object({
  title: yup.string().required('Title is required').min(2, 'Min 2 characters'),
  amount: yup.number().typeError('Enter a valid amount').positive('Must be positive').required('Amount is required'),
  category: yup.string().required('Category is required'),
  type: yup.string().oneOf(['income', 'expense']).required('Type is required'),
  date: yup.string().required('Date is required'),
  notes: yup.string(),
  recurring: yup.boolean(),
})

export default function AddTransaction() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { transactions, addTransaction, updateTransaction } = useFinance()
  const isEditing = Boolean(id)
  const existing = isEditing ? transactions.find(t => t.id === id) : null

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: '',
      amount: '',
      category: 'Food',
      type: 'expense',
      date: new Date().toISOString().slice(0, 10),
      notes: '',
      recurring: false,
    },
  })

  useEffect(() => {
    if (existing) {
      reset({
        title: existing.title,
        amount: existing.amount,
        category: existing.category,
        type: existing.type,
        date: existing.date,
        notes: existing.notes || '',
        recurring: existing.recurring || false,
      })
    }
  }, [existing, reset])

  function onSubmit(data) {
    if (isEditing) {
      updateTransaction(id, data)
      toast.success('Transaction updated!')
    } else {
      addTransaction(data)
      toast.success('Transaction added!')
    }
    navigate('/transactions')
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">{isEditing ? 'Edit Transaction' : 'Add Transaction'}</h1>
          <p className="page-subtitle">{isEditing ? 'Update the details below' : 'Record a new income or expense'}</p>
        </div>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit(onSubmit)} className="tx-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="tx-title">Title</label>
              <input id="tx-title" type="text" placeholder="e.g. Netflix subscription" {...register('title')} className={errors.title ? 'error' : ''} />
              {errors.title && <span className="form-error">{errors.title.message}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="tx-amount">Amount (₹)</label>
              <input id="tx-amount" type="number" step="0.01" placeholder="0.00" {...register('amount')} className={errors.amount ? 'error' : ''} />
              {errors.amount && <span className="form-error">{errors.amount.message}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="tx-type">Type</label>
              <select id="tx-type" {...register('type')}>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="tx-category">Category</label>
              <select id="tx-category" {...register('category')} className={errors.category ? 'error' : ''}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              {errors.category && <span className="form-error">{errors.category.message}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="tx-date">Date</label>
              <input id="tx-date" type="date" {...register('date')} className={errors.date ? 'error' : ''} />
              {errors.date && <span className="form-error">{errors.date.message}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="tx-notes">Notes</label>
              <input id="tx-notes" type="text" placeholder="Optional notes..." {...register('notes')} />
            </div>
          </div>

          <div className="form-group form-checkbox">
            <label className="checkbox-label">
              <input id="tx-recurring" type="checkbox" {...register('recurring')} />
              <span>Mark as recurring</span>
            </label>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={() => navigate(-1)}>
              <FiX /> Cancel
            </button>
            <button type="submit" id="tx-submit" className="btn-primary" disabled={isSubmitting}>
              <FiSave /> {isEditing ? 'Update' : 'Save'} Transaction
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
