import React from 'react'

const CATEGORIES = ['', 'Food', 'Travel', 'Rent', 'Shopping', 'Entertainment', 'Health', 'Utilities', 'Subscriptions']

export default function Filters({
  filterCategory, setFilterCategory,
  filterType, setFilterType,
  filterDateFrom, setFilterDateFrom,
  filterDateTo, setFilterDateTo,
  sortBy, setSortBy,
  sortOrder, setSortOrder,
}) {
  return (
    <div className="filters-bar">
      <select id="filter-category" className="filter-select" value={filterCategory} onChange={e => setFilterCategory(e.target.value)}>
        <option value="">All Categories</option>
        {CATEGORIES.filter(Boolean).map(c => <option key={c} value={c}>{c}</option>)}
      </select>

      <select id="filter-type" className="filter-select" value={filterType} onChange={e => setFilterType(e.target.value)}>
        <option value="">All Types</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <input
        id="filter-date-from"
        type="date"
        className="filter-select"
        value={filterDateFrom}
        onChange={e => setFilterDateFrom(e.target.value)}
        placeholder="From"
      />

      <input
        id="filter-date-to"
        type="date"
        className="filter-select"
        value={filterDateTo}
        onChange={e => setFilterDateTo(e.target.value)}
        placeholder="To"
      />

      <select id="sort-by" className="filter-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
        <option value="date">Sort: Date</option>
        <option value="amount">Sort: Amount</option>
        <option value="category">Sort: Category</option>
      </select>

      <button
        id="sort-order-btn"
        className="filter-select sort-order-btn"
        onClick={() => setSortOrder(o => o === 'asc' ? 'desc' : 'asc')}
      >
        {sortOrder === 'asc' ? '↑ Asc' : '↓ Desc'}
      </button>
    </div>
  )
}
