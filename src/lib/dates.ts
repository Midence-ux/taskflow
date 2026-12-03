export function formatDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString('es-SV')
}

// Fecha de hoy en formato 'YYYY-MM-DD', usando la zona horaria local
export function todayString(): string {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}