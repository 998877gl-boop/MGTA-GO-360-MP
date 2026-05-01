import { createContext, useContext, useEffect, useState } from 'react'

const CurrencyContext = createContext()

const RATES = {
  USD: 1,
  BRL: 5.15,
  VES: 45.5,
}

const SYMBOLS = {
  USD: '$',
  BRL: 'R$',
  VES: 'Bs.',
}

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState(() => localStorage.getItem('currency') || 'USD')

  useEffect(() => {
    localStorage.setItem('currency', currency)
  }, [currency])

  function convertPrice(priceString, targetCurrency) {
    const match = priceString.match(/[\d,]+\.?\d*/)
    if (!match) return priceString
    const basePrice = parseFloat(match[0].replace(',', ''))

    const rate = RATES[targetCurrency]
    const converted = basePrice * rate

    return `${SYMBOLS[targetCurrency]} ${converted.toFixed(2)}`
  }

  return <CurrencyContext.Provider value={{ currency, setCurrency, convertPrice }}>{children}</CurrencyContext.Provider>
}

export function useCurrency() {
  return useContext(CurrencyContext)
}

