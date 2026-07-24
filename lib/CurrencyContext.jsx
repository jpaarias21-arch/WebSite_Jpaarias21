import { createContext, useContext, useState, useMemo } from 'react';

const CurrencyContext = createContext();

const EXCHANGE_RATE = 520; // 1 USD = 520 CRC

export function CurrencyProvider({ children }) {
  const [currency, setCurrency] = useState('USD');

  const value = useMemo(() => ({
    currency,
    setCurrency,
    rate: EXCHANGE_RATE,
    formatPrice: (usdAmount) => {
      if (currency === 'CRC') {
        const crc = Math.round(usdAmount * EXCHANGE_RATE);
        return `₡${crc.toLocaleString('es-CR')} CRC`;
      }
      return `$${usdAmount.toLocaleString('en-US')} USD`;
    },
    formatUnit: (usdAmount) => {
      if (currency === 'CRC') {
        const crc = Math.round(usdAmount * EXCHANGE_RATE);
        return `₡${crc.toLocaleString('es-CR')}`;
      }
      return `$${usdAmount}`;
    },
  }), [currency]);

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

export function useCurrency() {
  return useContext(CurrencyContext);
}