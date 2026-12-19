import { describe, expect, it } from 'vitest'
import { FALLBACK_STATUS, formatStatus } from './formatStatus'

describe('formatStatus', () => {
  it.each([
    ['Alive', 'Живий'],
    ['Dead', 'Мертвий'],
    ['unknown', 'Невідомо'],
  ])('перекладає %s → %s', (input, expected) => {
    expect(formatStatus(input)).toBe(expected)
  })

  it('не залежить від регістру та пробілів', () => {
    expect(formatStatus('  ALIVE ')).toBe('Живий')
  })

  it('повертає запасний варіант для невідомого значення', () => {
    expect(formatStatus('zombie')).toBe(FALLBACK_STATUS)
    expect(formatStatus(undefined)).toBe(FALLBACK_STATUS)
    expect(formatStatus(42)).toBe(FALLBACK_STATUS)
  })
})
