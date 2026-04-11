const BASE_URL = 'https://begcashflow-5zh0380q.b4a.run'

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  })

  if (!response.ok) {
    const body = await response.json().catch(() => null)
    throw new Error(body?.error || `Request failed with status ${response.status}`)
  }

  return response.json()
}

export async function getTransactions(params = {}) {
  const {
    search = '',
    sortBy = 'tanggal',
    sortOrder = 'desc',
    dateFrom = '',
    dateTo = '',
    page = 1,
    limit = 50
  } = params

  const queryParams = new URLSearchParams()
  if (search) queryParams.append('search', search)
  if (sortBy) queryParams.append('sortColumn', sortBy)
  if (sortOrder) queryParams.append('sortOrder', sortOrder.toUpperCase())
  if (dateFrom) queryParams.append('startDate', dateFrom)
  if (dateTo) queryParams.append('endDate', dateTo)
  if (page) queryParams.append('page', page)
  if (limit) queryParams.append('limit', limit)

  return request(`${BASE_URL}/transactions?${queryParams.toString()}`)
}

export async function addTransaction(data) {
  return request(`${BASE_URL}/transactions`, {
    method: 'POST',
    body: JSON.stringify({
      tanggal: data.tanggal,
      jenis: data.jenis,
      kategori: data.kategori,
      nominal: data.nominal,
      keterangan: data.keterangan,
    }),
  })
}

export async function editTransaction(id, data) {
  return request(`${BASE_URL}/transactions/${id}`, {
    method: 'PUT',
    body: JSON.stringify({
      tanggal: data.tanggal,
      jenis: data.jenis,
      kategori: data.kategori,
      nominal: data.nominal,
      keterangan: data.keterangan,
    }),
  })
}

export async function deleteTransaction(id) {
  return request(`${BASE_URL}/transactions/${id}`, {
    method: 'DELETE',
  })
}
