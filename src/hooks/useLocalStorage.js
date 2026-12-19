import { useEffect, useState } from 'react'

/** Safely read and parse a JSON value from localStorage. */
export function readStorage(key, initialValue, isValid) {
  try {
    const stored = window.localStorage.getItem(key)
    if (stored === null) return initialValue
    const parsed = JSON.parse(stored)
    return !isValid || isValid(parsed) ? parsed : initialValue
  } catch {
    // Private mode, quota errors or malformed JSON — fall back safely.
    return initialValue
  }
}

/** Safely save a value to localStorage as JSON. */
export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* Storage unavailable (e.g. private mode). The app still works for this session. */
  }
}

/**
 * Like useState, but the value is saved to localStorage and restored on reload.
 *
 * @param {string} key        localStorage key
 * @param {*} initialValue    used when nothing is stored yet (or stored data is invalid)
 * @param {(value:any)=>boolean} [isValid] optional guard against corrupted/old data
 */
export default function useLocalStorage(key, initialValue, isValid) {
  // Lazy initial state: read localStorage only once, on first render.
  const [value, setValue] = useState(() => readStorage(key, initialValue, isValid))

  useEffect(() => {
    writeStorage(key, value)
  }, [key, value])

  return [value, setValue]
}
