import React from 'react'
import { FiAlertTriangle } from 'react-icons/fi'
import { useCurrency } from '../hooks/useCurrency'

export default function BudgetCard({ budget, totalSpent, remaining, percentUsed, byCategory }) {
  const { format } = useCurrency()

  const barColor = percentUsed >= 90
    ? 'linear-gradient(90deg, #ef4444, #f97316)'
    : percentUsed >= 70
    ? 'linear-gradient(90deg, #f97316, #eab308)'
    : 'linear-gradient(90deg, #10b981, #34d399)'

  return (
    <div className="budget-card">
      <div className="budget-card-header">
        <h3>Monthly Budget</h3>
        <span className="budget-month">
          {new Date().toLocaleString('en-IN', { month: 'long', year: 'numeric' })}
        </span>
      </div>

      <div className="budget-amounts">
        <div className="budget-stat">
          <span className="budget-stat-label">Budget</span>
          <span className="budget-stat-value">{format(budget)}</span>
        </div>
        <div className="budget-stat">
          <span className="budget-stat-label">Spent</span>
          <span className="budget-stat-value expense">{format(totalSpent)}</span>
        </div>
        <div className="budget-stat">
          <span className="budget-stat-label">Remaining</span>
          <span className={`budget-stat-value ${remaining < 0 ? 'expense' : 'income'}`}>
            {format(Math.abs(remaining))}
          </span>
        </div>
      </div>

      <div className="budget-bar-container">
        <div className="budget-bar-track">
          <div
            className="budget-bar-fill"
            style={{ width: `${percentUsed}%`, background: barColor }}
          />
        </div>
        <span className="budget-percent" style={{ color: percentUsed >= 90 ? '#ef4444' : undefined }}>
          {percentUsed >= 90 && <FiAlertTriangle style={{ marginRight: '4px', verticalAlign: 'middle' }} />}
          {percentUsed.toFixed(1)}% used
        </span>
      </div>

      {byCategory && Object.keys(byCategory).length > 0 && (
        <div className="budget-categories">
          <h4>Spending by Category</h4>
          {Object.entries(byCategory)
            .sort((a, b) => b[1] - a[1])
            .map(([cat, amt]) => {
              const pct = budget > 0 ? Math.min((amt / budget) * 100, 100) : 0
              return (
                <div key={cat} className="budget-cat-row">
                  <span className="budget-cat-name">{cat}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <div style={{
                      width: '60px', height: '4px', background: 'rgba(255,255,255,0.07)',
                      borderRadius: '100px', overflow: 'hidden'
                    }}>
                      <div style={{ width: `${pct}%`, height: '100%', background: '#8b5cf6', borderRadius: '100px' }} />
                    </div>
                    <span className="budget-cat-amount expense">{format(amt)}</span>
                  </div>
                </div>
              )
            })}
        </div>
      )}
    </div>
  )
}
