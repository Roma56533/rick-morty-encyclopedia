import { useCallback, useEffect, useState } from 'react'
import { fetchCharacters } from '../api/characters'

/**
 * Завантажує персонажів за параметрами запиту.
 * status: 'loading' | 'success' | 'error'.
 *
 * Результат зберігається разом із ключем запиту, тому стан «завантаження»
 * обчислюється під час рендера, без синхронного setState в ефекті.
 * Застарілі запити скасовуються через AbortController.
 */
export function useCharacters({ name, status, page }) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState({ key: null })
  const requestKey = JSON.stringify([name, status, page, attempt])

  useEffect(() => {
    const controller = new AbortController()

    fetchCharacters({ name, status, page }, { signal: controller.signal })
      .then(({ characters, info }) => {
        setResult({ key: requestKey, status: 'success', characters, info, error: null })
      })
      .catch((error) => {
        if (error.name === 'AbortError') return
        setResult({ key: requestKey, status: 'error', characters: [], info: null, error })
      })

    return () => controller.abort()
  }, [name, status, page, requestKey])

  const retry = useCallback(() => setAttempt((n) => n + 1), [])

  if (result.key !== requestKey) {
    return { status: 'loading', characters: [], info: null, error: null, retry }
  }

  return { ...result, retry }
}
