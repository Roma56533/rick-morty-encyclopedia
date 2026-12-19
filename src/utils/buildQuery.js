const isEmpty = (value) =>
  value === undefined || value === null || String(value).trim() === ''

/**
 * Формує рядок запиту для API.
 * Порожні параметри пропускаються, значення кодуються.
 *
 * buildQuery({ name: 'rick', status: 'alive', page: 2 })
 *   -> '?name=rick&status=alive&page=2'
 */
export function buildQuery({ name, status, page } = {}) {
  const params = []

  if (!isEmpty(name)) {
    params.push(['name', String(name).trim()])
  }

  if (!isEmpty(status) && status !== 'all') {
    params.push(['status', String(status).trim()])
  }

  const pageNumber = Number(page)
  if (Number.isInteger(pageNumber) && pageNumber > 0) {
    params.push(['page', String(pageNumber)])
  }

  if (params.length === 0) return ''

  return (
    '?' +
    params
      .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
      .join('&')
  )
}
