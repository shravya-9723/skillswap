import { useCallback, useRef, useState } from 'react'

interface UseLocalStorageOptions<T> {
  validate?: (parsed: unknown) => parsed is T
}

interface UseLocalStorageResult<T> {
  value: T
  setValue: (next: T | ((prev: T) => T)) => boolean
  storageError: string | null
}

/**
 * Persists React state in browser localStorage with graceful fallbacks
 * for blocked storage, invalid JSON, or quota errors.
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  options?: UseLocalStorageOptions<T>,
): UseLocalStorageResult<T> {
  const validate = options?.validate

  const [value, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') return initialValue

    try {
      const raw = window.localStorage.getItem(key)
      if (raw === null) return initialValue

      const parsed: unknown = JSON.parse(raw)
      if (validate && !validate(parsed)) return initialValue

      return parsed as T
    } catch {
      return initialValue
    }
  })

  const valueRef = useRef<T>(value)

  const [storageError, setStorageError] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null

    try {
      const probeKey = `${key}__probe`
      window.localStorage.setItem(probeKey, '1')
      window.localStorage.removeItem(probeKey)
      return null
    } catch {
      return 'Browser storage is unavailable. Exchanges will only remain for this session.'
    }
  })

  const setValue = useCallback(
    (next: T | ((prev: T) => T)): boolean => {
      const resolved =
        typeof next === 'function' ? (next as (prev: T) => T)(valueRef.current) : next

      valueRef.current = resolved
      setStoredValue(resolved)

      try {
        window.localStorage.setItem(key, JSON.stringify(resolved))
        setStorageError(null)
        return true
      } catch {
        setStorageError(
          'Could not save changes to browser localStorage. Your entries may not persist after refreshing.',
        )
        return false
      }
    },
    [key],
  )

  return { value, setValue, storageError }
}
