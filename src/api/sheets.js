const BASE_URL = 'https://script.google.com/macros/s/AKfycbw0areJKKSxiOuULKo7lBhHSGd9p_yeyzPXZxzQy3V9blpkd77JK3hLwVsm2laJ3IFz/exec'

export async function getTransactions() {
  const response = await fetch(BASE_URL)
  if (!response.ok) {
    throw new Error('Failed to fetch transactions')
  }
  return response.json()
}

export async function addTransaction(data) {
  const formData = new FormData()
  formData.append('tanggal', data.tanggal)
  formData.append('jenis', data.jenis)
  formData.append('kategori', data.kategori)
  formData.append('nominal', data.nominal)
  formData.append('keterangan', data.keterangan)

  await fetch(BASE_URL, {
    method: 'POST',
    mode: 'no-cors',
    body: formData,
  })
}
