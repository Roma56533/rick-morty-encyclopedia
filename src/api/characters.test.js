import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { API_URL, EMPTY_INFO, fetchCharacters } from './characters'

const jsonResponse = (body, status = 200) => ({
  ok: status >= 200 && status < 300,
  status,
  json: () => Promise.resolve(body),
})

const page = {
  info: { count: 2, pages: 1, next: null, prev: null },
  results: [
    { id: 1, name: 'Rick Sanchez', status: 'Alive', species: 'Human', image: 'rick.png' },
    { id: 2, name: 'Morty Smith', status: 'Alive', species: 'Human', image: 'morty.png' },
  ],
}

describe('fetchCharacters', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn())
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('повертає список персонажів при успішній відповіді', async () => {
    fetch.mockResolvedValue(jsonResponse(page))

    const result = await fetchCharacters({ page: 1 })

    expect(result.characters).toHaveLength(2)
    expect(result.characters[0].name).toBe('Rick Sanchez')
    expect(result.info.count).toBe(2)
  })

  it('викликає fetch з очікуваним URL', async () => {
    fetch.mockResolvedValue(jsonResponse(page))

    await fetchCharacters({ name: 'rick', status: 'alive', page: 2 })

    expect(fetch).toHaveBeenCalledTimes(1)
    expect(fetch).toHaveBeenCalledWith(
      `${API_URL}/?name=rick&status=alive&page=2`,
      expect.objectContaining({}),
    )
  })

  it('при 404 повертає порожній список, а не помилку', async () => {
    fetch.mockResolvedValue(jsonResponse({ error: 'There is nothing here' }, 404))

    await expect(fetchCharacters({ name: 'nobody' })).resolves.toEqual({
      info: EMPTY_INFO,
      characters: [],
    })
  })

  it('при 500 кидає помилку', async () => {
    fetch.mockResolvedValue(jsonResponse({}, 500))

    await expect(fetchCharacters()).rejects.toThrow('500')
  })

  it('при відхиленому fetch кидає помилку', async () => {
    fetch.mockRejectedValue(new TypeError('Failed to fetch'))

    await expect(fetchCharacters()).rejects.toThrow('Failed to fetch')
  })
})
