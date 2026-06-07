export const formatPrice = (amount: number, currency = 'TRY'): string =>
  new Intl.NumberFormat('tr-TR', { style: 'currency', currency }).format(amount)
