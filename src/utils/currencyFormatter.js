import { format, parseISO } from 'date-fns'

export function formatCurrency(amount, currency = 'INR', exchangeRate = null) {
  if (currency === 'USD' && exchangeRate) {
    const usd = amount * exchangeRate
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }).format(usd)
  }
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)
}

export function formatDate(dateStr) {
  try {
    return format(parseISO(dateStr), 'dd MMM yyyy')
  } catch {
    return dateStr
  }
}
