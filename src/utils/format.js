export function formatIDR(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatDateForInput(date) {
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const year = date.getFullYear()
  return `${year}-${month}-${day}`
}

export function formatDateForAPI(dateString) {
  const [year, month, day] = dateString.split('-')
  return `${day}/${month}/${year}`
}

export function formatDateForDisplay(dateString) {
  if (!dateString) return '-'
  
  try {
    const parts = String(dateString).split('/')
    if (parts.length !== 3) return dateString
    
    const [day, month, year] = parts
    const date = new Date(year, month - 1, day)
    
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).format(date)
  } catch {
    return dateString
  }
}
