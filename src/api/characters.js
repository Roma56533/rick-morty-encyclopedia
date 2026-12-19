import { buildQuery } from '../utils/buildQuery'

export const API_URL = 'https://rickandmortyapi.com/api/character'

export const EMPTY_INFO = { count: 0, pages: 0, next: null, prev: null }

/**
 * Завантажує сторінку персонажів.
 * 404 означає «нічого не знайдено» і повертає порожній список.
 * Інші помилки HTTP і мережеві помилки кидаються далі.
 */
export async function fetchCharacters(params = {}, { signal } = {}) {
  const url = `${API_URL}/${buildQuery(params)}`
  const response = await fetch(url, { signal })

  if (response.status === 404) {
    return { info: EMPTY_INFO, characters: [] }
  }

  if (!response.ok) {
    throw new Error(`Помилка сервера: ${response.status}`)
  }

  const data = await response.json()
  return { info: data.info, characters: data.results ?? [] }
}
