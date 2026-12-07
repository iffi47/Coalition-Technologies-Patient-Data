const monthNames = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]
export const readingDate = (entry) =>
  Date.UTC(entry.year, monthNames.indexOf(entry.month), 1)
export function formatBirthDate(value) {
  if (!value) return '—'
  const parts = value.includes('/') ? value.split('/') : value.split('-')
  const [year, month, day] = value.includes('/')
    ? [parts[2], parts[0], parts[1]]
    : parts
  const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)))
  return Number.isNaN(date.getTime())
    ? '—'
    : new Intl.DateTimeFormat('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(date)
}
export function mapPatient(patient) {
  if (!patient) return null
  return {
    name: patient.name,
    gender: patient.gender,
    age: patient.age,
    profilePicture: patient.profile_picture,
    dateOfBirth: formatBirthDate(patient.date_of_birth),
    phoneNumber: patient.phone_number,
    emergencyContact: patient.emergency_contact,
    insuranceType: patient.insurance_type,
  }
}
export function mapVitals(history) {
  if (!history) return []
  return [
    ['respiratory', 'Respiratory Rate', history.respiratory_rate, 'bpm'],
    ['temperature', 'Temperature', history.temperature, '°F'],
    ['heart', 'Heart Rate', history.heart_rate, 'bpm'],
  ].map(([key, label, reading, unit]) => ({
    key,
    label,
    value:
      reading?.value == null
        ? '—'
        : new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 }).format(
            reading.value,
          ),
    unit,
    levels: reading?.levels || 'Unavailable',
  }))
}
export function mapSeries(history, months = 6) {
  const entries = history.slice(0, months || history.length).reverse()
  return {
    labels: entries.map((e) =>
      new Intl.DateTimeFormat('en-US', {
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(readingDate(e)),
    ),
    systolic: entries.map((e) => e.blood_pressure?.systolic?.value ?? null),
    diastolic: entries.map((e) => e.blood_pressure?.diastolic?.value ?? null),
    latest: history[0]?.blood_pressure ?? null,
  }
}
