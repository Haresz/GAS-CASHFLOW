const BASE_URL = 'https://script.google.com/macros/s/AKfycbw0areJKKSxiOuULKo7lBhHSGd9p_yeyzPXZxzQy3V9blpkd77JK3hLwVsm2laJ3IFz/exec'

export async function getTransactions(params = {}) {
  const {
    search = '',
    sortBy = 'Tanggal',
    sortOrder = 'desc',
    dateFrom = '',
    dateTo = '',
    page = 1,
    limit = 50
  } = params

  const queryParams = new URLSearchParams()
  if (search) queryParams.append('search', search)
  if (sortBy) queryParams.append('sortBy', sortBy)
  if (sortOrder) queryParams.append('sortOrder', sortOrder)
  if (dateFrom) queryParams.append('dateFrom', dateFrom)
  if (dateTo) queryParams.append('dateTo', dateTo)
  queryParams.append('page', page)
  queryParams.append('limit', limit)

  const url = `${BASE_URL}?${queryParams.toString()}`
  
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error('Failed to fetch transactions')
  }
  
  return response.json()
}

export async function addTransaction(data) {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain',
    },
    body: JSON.stringify({
      action: 'create',
      tanggal: data.tanggal,
      jenis: data.jenis,
      kategori: data.kategori,
      nominal: data.nominal,
      keterangan: data.keterangan,
    }),
  })

  if (!response.ok) {
    throw new Error('Failed to add transaction')
  }

  return response.json()
}

export async function editTransaction(id, data) {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain',
    },
    body: JSON.stringify({
      action: 'edit',
      id,
      tanggal: data.tanggal,
      jenis: data.jenis,
      kategori: data.kategori,
      nominal: data.nominal,
      keterangan: data.keterangan,
    }),
  })

  if (!response.ok) {
    throw new Error('Failed to update transaction')
  }

  return response.json()
}

export async function deleteTransaction(id) {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain',
    },
    body: JSON.stringify({
      action: 'delete',
      id,
    }),
  })

  if (!response.ok) {
    throw new Error('Failed to delete transaction')
  }

  return response.json()
}
