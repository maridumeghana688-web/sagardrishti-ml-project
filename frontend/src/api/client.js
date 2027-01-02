// Production builds default to same-origin `/api`, which the host proxies to the backend.
const API_BASE =
  import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? 'http://localhost:8000' : '')

export async function fetchHealth(signal) {
  const res = await fetch(`${API_BASE}/api/v1/health`, { signal })
  if (!res.ok) throw new Error(`API responded ${res.status}`)
  return res.json()
}

export { API_BASE }
