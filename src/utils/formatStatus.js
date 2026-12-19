export const STATUS_LABELS = {
  alive: 'Живий',
  dead: 'Мертвий',
  unknown: 'Невідомо',
}

export const FALLBACK_STATUS = 'Невідомо'

/** Повертає українську назву статусу персонажа. */
export function formatStatus(status) {
  if (typeof status !== 'string') return FALLBACK_STATUS
  return STATUS_LABELS[status.trim().toLowerCase()] ?? FALLBACK_STATUS
}
