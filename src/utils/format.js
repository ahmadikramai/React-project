const pkrFormatter = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 0,
})

export const FREE_SHIPPING_THRESHOLD = 150000
export const STANDARD_SHIPPING_FEE = 5000

export function formatPrice(value) {
  const amount = Number(value)
  if (!Number.isFinite(amount)) return 'Rs. 0'
  return `Rs. ${pkrFormatter.format(amount)}`
}

export function formatNumber(value) {
  return pkrFormatter.format(Number(value) || 0)
}

export function discountPercent(price, originalPrice) {
  const current = Number(price)
  const original = Number(originalPrice)
  if (!original || original <= current) return 0
  return Math.round(((original - current) / original) * 100)
}

export function calculateShipping(subtotal) {
  if (!subtotal) return 0
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE
}

export function stockLabel(stock) {
  if (stock === 'out-of-stock') return 'Out of stock'
  if (stock === 'low-stock') return 'Low stock'
  return 'In stock'
}

export function stockTone(stock) {
  if (stock === 'out-of-stock') return 'text-[#a3432f]'
  if (stock === 'low-stock') return 'text-wood'
  return 'text-[#56745a]'
}

export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

export function formatDate(dateString) {
  if (!dateString) return ''
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(dateString))
}
