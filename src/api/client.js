const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

function mapEntry(entry) {
  return {
    id: entry.id,
    name: entry.name,
    handle: entry.instagram_handle,
    level: entry.spoil_level,
    createdAt: new Date(entry.created_at).getTime(),
  }
}

function friendlyFetchError(fallback) {
  return (err) => {
    if (err instanceof TypeError || err.message === 'Failed to fetch') {
      return new Error(
        "Can't reach the Trick List server — make sure the Rails API is running.",
      )
    }
    return new Error(err.message || fallback)
  }
}

export async function fetchEntries() {
  try {
    const response = await fetch(`${API_URL}/api/v1/entries`)

    if (!response.ok) {
      throw new Error('Failed to load the trick list.')
    }

    const data = await response.json()
    return data.map(mapEntry)
  } catch (err) {
    throw friendlyFetchError('Failed to load the trick list.')(err)
  }
}

export async function createEntry({ name, handle, level }) {
  try {
    const response = await fetch(`${API_URL}/api/v1/entries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        entry: {
          name,
          instagram_handle: handle,
          spoil_level: level,
        },
      }),
    })

    if (!response.ok) {
      const data = await response.json().catch(() => ({}))
      const message = data.errors?.join(', ') ?? 'Failed to join the list.'
      throw new Error(message)
    }

    const data = await response.json()
    return mapEntry(data)
  } catch (err) {
    if (err.message.startsWith("Can't reach")) throw err
    throw friendlyFetchError('Failed to join the list.')(err)
  }
}
