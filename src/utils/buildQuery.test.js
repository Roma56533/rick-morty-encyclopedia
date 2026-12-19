import { describe, expect, it } from 'vitest'
import { buildQuery } from './buildQuery'

describe('buildQuery', () => {
  it('формує рядок з усіма параметрами', () => {
    expect(buildQuery({ name: 'rick', status: 'alive', page: 2 })).toBe(
      '?name=rick&status=alive&page=2',
    )
  })

  it('повертає порожній рядок, якщо параметрів немає', () => {
    expect(buildQuery({})).toBe('')
    expect(buildQuery()).toBe('')
  })

  it('пропускає порожні, пробільні та null-значення', () => {
    expect(buildQuery({ name: '   ', status: null, page: 3 })).toBe('?page=3')
  })

  it('не додає status для значення "all"', () => {
    expect(buildQuery({ name: 'morty', status: 'all' })).toBe('?name=morty')
  })

  it('кодує спецсимволи та обрізає пробіли', () => {
    expect(buildQuery({ name: '  Mr. Poopy & Butthole ' })).toBe(
      '?name=Mr.%20Poopy%20%26%20Butthole',
    )
  })

  it('ігнорує некоректний номер сторінки', () => {
    expect(buildQuery({ name: 'rick', page: 0 })).toBe('?name=rick')
    expect(buildQuery({ name: 'rick', page: 'abc' })).toBe('?name=rick')
    expect(buildQuery({ name: 'rick', page: 1.5 })).toBe('?name=rick')
  })
})
