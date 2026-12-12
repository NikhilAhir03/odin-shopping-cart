import { useEffect, useState } from 'react'

const PRODUCTS_URL = 'https://fakestoreapi.com/products'

// Fetches the shop items once. `retry` asks for them again after a failure.
export function useProducts() {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState({ attempt: -1, items: [], error: null })

  useEffect(() => {
    const controller = new AbortController()

    fetch(PRODUCTS_URL, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`The shop answered with status ${response.status}.`)
        return response.json()
      })
      .then((items) => {
        if (!Array.isArray(items)) throw new Error('The shop sent back something unexpected.')
        setResult({ attempt, items, error: null })
      })
      .catch((error) => {
        if (error.name === 'AbortError') return
        const message = error instanceof TypeError ? 'Could not reach the shop. Check your connection.' : error.message
        setResult({ attempt, items: [], error: message })
      })

    return () => controller.abort()
  }, [attempt])

  const retry = () => setAttempt((current) => current + 1)

  if (result.attempt !== attempt) return { status: 'loading', items: [], error: null, retry }
  if (result.error) return { status: 'error', items: [], error: result.error, retry }
  return { status: 'ready', items: result.items, error: null, retry }
}
