import React from 'react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/dashboard',        emoji: '🏠', label: 'Dashboard' },
  { to: '/transactions',     emoji: '💳', label: 'Transactions' },
  { to: '/transactions/new', emoji: '➕', label: 'Add' },
  { to: '/budget',           emoji: '🎯', label: 'Budget' },
  { to: '/analytics',        emoji: '📊', label: 'Analytics' },
]

export default function Navbar() {
  return (
    <>
      <nav className="sidebar">
        <div className="sidebar-logo">
          <span className="logo-icon">📊</span>
          <span className="logo-text">Finance <span>Dash</span></span>
        </div>
        <ul className="sidebar-nav">
          {navItems.map(item => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/transactions'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <span className="nav-icon">{item.emoji}</span>
                <span className="nav-label">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="sidebar-footer">
          <p>FinanceDash Pro v2.0</p>
        </div>
      </nav>

      <nav className="bottom-nav">
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}
          >
            <span className="bottom-nav-icon">{item.emoji}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  )
}
