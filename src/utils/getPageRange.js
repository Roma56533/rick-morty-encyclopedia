/**
 * Повертає межі пагінації.
 * Некоректні значення приводяться до допустимого діапазону [1, total].
 */
export function getPageRange(current, total) {
  const safeTotal = Math.max(1, Math.floor(Number(total)) || 1)
  const rawCurrent = Math.floor(Number(current)) || 1
  const safeCurrent = Math.min(Math.max(1, rawCurrent), safeTotal)

  return {
    current: safeCurrent,
    total: safeTotal,
    hasPrev: safeCurrent > 1,
    hasNext: safeCurrent < safeTotal,
  }
}
