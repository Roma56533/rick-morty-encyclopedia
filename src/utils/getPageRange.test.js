import { describe, expect, it } from 'vitest'
import { getPageRange } from './getPageRange'

describe('getPageRange', () => {
  it('на першій сторінці блокує «Назад»', () => {
    expect(getPageRange(1, 42)).toEqual({ current: 1, total: 42, hasPrev: false, hasNext: true })
  })

  it('на останній сторінці блокує «Вперед»', () => {
    expect(getPageRange(42, 42)).toEqual({ current: 42, total: 42, hasPrev: true, hasNext: false })
  })

  it('на середній сторінці дозволяє обидва напрямки', () => {
    expect(getPageRange(5, 42)).toMatchObject({ hasPrev: true, hasNext: true })
  })

  it('для однієї сторінки блокує обидві кнопки', () => {
    expect(getPageRange(1, 1)).toMatchObject({ hasPrev: false, hasNext: false })
  })

  it('обмежує поточну сторінку діапазоном [1, total]', () => {
    expect(getPageRange(0, 10).current).toBe(1)
    expect(getPageRange(-3, 10).current).toBe(1)
    expect(getPageRange(99, 10).current).toBe(10)
  })

  it('коректно обробляє нульову або відсутню кількість сторінок', () => {
    expect(getPageRange(1, 0)).toEqual({ current: 1, total: 1, hasPrev: false, hasNext: false })
    expect(getPageRange(undefined, undefined)).toMatchObject({ current: 1, total: 1 })
  })
})
