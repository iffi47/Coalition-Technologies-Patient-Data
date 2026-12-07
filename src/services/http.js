export async function getPatients() {
  const user = import.meta.env.VITE_API_USER
  const pass = import.meta.env.VITE_API_PASS
  if (!user || !pass)
    throw new Error(
      'API credentials are missing. Configure the local environment and restart the app.',
    )
  const response = await fetch(
    'https://fedskillstest.coalitiontechnologies.workers.dev',
    {
      headers: { Authorization: 'Basic ' + btoa(user + ':' + pass) },
      signal: AbortSignal.timeout(15000),
    },
  )
  if (!response.ok)
    throw new Error(
      'Patient information could not be retrieved. Please try again.',
    )
  const data = await response.json()
  if (!Array.isArray(data))
    throw new Error('The server returned an unexpected response.')
  return data
}
