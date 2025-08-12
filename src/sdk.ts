export async function isEnabled(key: string, base = 'http://localhost:4001'){
  const res = await fetch(`${base}/flags/${encodeURIComponent(key)}`)
  const data = await res.json()
  return !!data.enabled
}
