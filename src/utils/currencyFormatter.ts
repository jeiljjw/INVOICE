// Currency formatter utility

import type { CurrencyCode } from '../types/invoice';
import { CURRENCIES } from '../types/invoice';

export const formatCurrency = (
  amount: number,
  currencyCode: CurrencyCode = 'KRW'
): string => {
  const currency = CURRENCIES.find((c) => c.code === currencyCode) || CURRENCIES[0];

  return new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency: currency.code,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatCurrencySimple = (
  amount: number,
  currencyCode: CurrencyCode = 'KRW'
): string => {
  const currency = CURRENCIES.find((c) => c.code === currencyCode) || CURRENCIES[0];
  return `${currency.symbol}${Math.round(amount).toLocaleString()}`;
};
