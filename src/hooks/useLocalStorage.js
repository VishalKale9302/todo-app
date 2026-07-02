import { useState, useEffect, useRef } from 'react'

/**
 * useLocalStorage
 * A drop-in replacement for useState that transparently persists
 * its value to Local Storage under `key`, and reads it back on mount.
 *
 * @param {string} key - Local Storage key
 * @param {*} initialValue - value (or lazy initializer) used the first time
 * @returns {[value, setValue]}
 */
export default function useLocalStorage(key, initialValue) {
  const isFirstRender = useRef(true)

  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      if (stored !== null) return JSON.parse(stored)
      return typeof initialValue === 'function' ? initialValue() : initialValue
    } catch (error) {
      // Corrupt data or Local Storage unavailable — fall back gracefully
      console.warn(`useLocalStorage: could not read key "${key}"`, error)
      return typeof initialValue === 'function' ? initialValue() : initialValue
    }
  })

  useEffect(() => {
    // Skip an unnecessary write on the very first mount
    if (isFirstRender.current) {
      isFirstRender.current = false
    }
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.warn(`useLocalStorage: could not write key "${key}"`, error)
    }
  }, [key, value])

  return [value, setValue]
}
