const BASE_URL = 'https://script.google.com/macros/s/AKfycbw0areJKKSxiOuULKo7lBhHSGd9p_yeyzPXZxzQy3V9blpkd77JK3hLwVsm2laJ3IFz/exec'

export async function getTransactions() {
  const response = await fetch(BASE_URL)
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
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error('Failed to add transaction')
  }

  return response.json()
}
