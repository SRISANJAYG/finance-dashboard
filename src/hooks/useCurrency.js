import { useFinance } from '../context/FinanceContext'
import { formatCurrency } from '../utils/currencyFormatter'

export function useCurrency() {
  const { currency, setCurrency, exchangeRate } = useFinance()

  function format(amount) {
    if (currency === 'USD' && exchangeRate) {
      return formatCurrency(amount, 'USD', exchangeRate)
    }
    return formatCurrency(amount, 'INR')
  }

  return { currency, setCurrency, format }
}
