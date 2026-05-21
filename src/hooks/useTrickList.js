import { useState, useEffect, useCallback } from 'react'
import { fetchEntries, createEntry } from '../api/client'

export function useTrickList() {
  const [entries, setEntries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const loadEntries = useCallback(async () => {
    setError(null)
    setLoading(true)

    try {
      const data = await fetchEntries()
      setEntries(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadEntries()
  }, [loadEntries])

  async function addEntry(entry) {
    const created = await createEntry(entry)
    setEntries((prev) => [created, ...prev])
    return created
  }

  return { entries, loading, error, addEntry, reload: loadEntries }
}
