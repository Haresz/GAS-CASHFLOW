import { useState, useEffect, useCallback } from 'react'
import { getTransactions, addTransaction, editTransaction, deleteTransaction } from './api/sheets'
import Summary from './components/Summary'
import TransactionForm from './components/TransactionForm'
import TransactionList from './components/TransactionList'
import TransactionFilters from './components/TransactionFilters'
import ThemeToggle from './components/ThemeToggle'
import Modal from './components/Modal'
import ConfirmDialog from './components/ConfirmDialog'

function App() {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [editTransactionData, setEditTransactionData] = useState(null)
  const [deleteTransactionData, setDeleteTransactionData] = useState(null)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)

  const [searchTerm, setSearchTerm] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [activePreset, setActivePreset] = useState('all')
  const [sortBy, setSortBy] = useState('tanggal')
  const [sortOrder, setSortOrder] = useState('desc')
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(50)
  const [totalPages, setTotalPages] = useState(1)
  const [totalItems, setTotalItems] = useState(0)

  const fetchTransactions = useCallback(async () => {
    try {
      setError(null)
      setLoading(true)

      const result = await getTransactions({
        search: searchTerm,
        sortBy,
        sortOrder,
        dateFrom,
        dateTo,
        page: currentPage,
        limit: itemsPerPage
      })

      setTransactions(result.data.transactions)
      setTotalPages(result.data.pagination.totalPages)
      setTotalItems(result.data.pagination.total)
      setCurrentPage(result.data.pagination.page)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [searchTerm, sortBy, sortOrder, dateFrom, dateTo, currentPage, itemsPerPage])

  useEffect(() => {
    fetchTransactions()
  }, [fetchTransactions])

  const handleAddSubmit = async (data) => {
    setSubmitting(true)
    try {
      await addTransaction(data)
      await fetchTransactions()
      setIsModalOpen(false)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const handleEdit = (transaction) => {
    setEditTransactionData(transaction)
    setIsEditModalOpen(true)
  }

  const handleEditSubmit = async (data) => {
    setSubmitting(true)
    try {
      await editTransaction(editTransactionData.id, data)
      await fetchTransactions()
      setIsEditModalOpen(false)
      setEditTransactionData(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = (transaction) => {
    setDeleteTransactionData(transaction)
    setIsDeleteDialogOpen(true)
  }

  const handleDeleteConfirm = async () => {
    setSubmitting(true)
    try {
      await deleteTransaction(deleteTransactionData.id)
      await fetchTransactions()
      setIsDeleteDialogOpen(false)
      setDeleteTransactionData(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const handleRefresh = () => {
    fetchTransactions()
  }

  const handlePresetChange = (preset) => {
    setActivePreset(preset)
    setCurrentPage(1)

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const formatDate = (date) => {
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      return `${year}-${month}-${day}`
    }

    switch (preset) {
      case 'last7days': {
        const from = new Date(today)
        from.setDate(from.getDate() - 7)
        setDateFrom(formatDate(from))
        setDateTo(formatDate(today))
        break
      }
      case 'last30days': {
        const from = new Date(today)
        from.setDate(from.getDate() - 30)
        setDateFrom(formatDate(from))
        setDateTo(formatDate(today))
        break
      }
      case 'thisMonth': {
        const from = new Date(today.getFullYear(), today.getMonth(), 1)
        const to = new Date(today.getFullYear(), today.getMonth() + 1, 0)
        setDateFrom(formatDate(from))
        setDateTo(formatDate(to))
        break
      }
      case 'lastMonth': {
        const from = new Date(today.getFullYear(), today.getMonth() - 1, 1)
        const to = new Date(today.getFullYear(), today.getMonth(), 0)
        setDateFrom(formatDate(from))
        setDateTo(formatDate(to))
        break
      }
      case 'all':
      default:
        setDateFrom('')
        setDateTo('')
    }
  }

  const handleDateFromChange = (date) => {
    setDateFrom(date)
    setActivePreset('all')
    setCurrentPage(1)
  }

  const handleDateToChange = (date) => {
    setDateTo(date)
    setActivePreset('all')
    setCurrentPage(1)
  }

  const handleClearFilters = () => {
    setSearchTerm('')
    setDateFrom('')
    setDateTo('')
    setActivePreset('all')
    setCurrentPage(1)
  }

  const handleSort = (key) => {
    if (sortBy === key) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(key)
      setSortOrder('asc')
    }
    setCurrentPage(1)
  }

  const handleItemsPerPageChange = (limit) => {
    setItemsPerPage(limit)
    setCurrentPage(1)
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const getPageNumbers = () => {
    const pages = []
    const maxVisible = 5

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i)
        pages.push('...')
        pages.push(totalPages)
      } else if (currentPage >= totalPages - 2) {
        pages.push(1)
        pages.push('...')
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i)
      } else {
        pages.push(1)
        pages.push('...')
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i)
        pages.push('...')
        pages.push(totalPages)
      }
    }

    return pages
  }

  return (
    <div className="min-h-screen bg-background transition-colors">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-text-primary">Keuangan Pribadi</h1>
            <p className="text-sm text-text-secondary">Personal Finance Tracker</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleRefresh}
              disabled={loading}
              className="p-2 rounded-lg bg-card border border-border hover:border-primary transition-colors disabled:opacity-50"
              title="Refresh data"
            >
              <svg className={`w-5 h-5 text-text-secondary ${loading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.001 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
            <ThemeToggle />
          </div>
        </header>

        {error && (
          <div className="bg-danger-bg border border-danger/30 text-danger px-4 py-3 rounded-lg mb-6">
            <p className="font-medium">Error</p>
            <p className="text-sm">{error}</p>
          </div>
        )}

        <div className="mb-6">
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-hover text-white font-medium rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Tambahkan Transaksi
          </button>
        </div>

        <Summary transactions={transactions} />

        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-border">
            <h2 className="text-lg font-semibold text-text-primary">Riwayat Transaksi</h2>
          </div>

          <div className="px-6 py-4 border-b border-border">
            <TransactionFilters
              searchTerm={searchTerm}
              onSearchChange={(val) => { setSearchTerm(val); setCurrentPage(1); }}
              dateFrom={dateFrom}
              onDateFromChange={handleDateFromChange}
              dateTo={dateTo}
              onDateToChange={handleDateToChange}
              activePreset={activePreset}
              onPresetChange={handlePresetChange}
              onClearFilters={handleClearFilters}
              itemsPerPage={itemsPerPage}
              onItemsPerPageChange={handleItemsPerPageChange}
            />
          </div>

          <TransactionList
            transactions={transactions}
            loading={loading}
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSort={handleSort}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

          {totalPages > 1 && (
            <div className="px-6 py-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-sm text-text-secondary">
                Menampilkan {transactions.length} dari {totalItems} transaksi
              </div>
              <div className="flex items-center gap-2">
                {getPageNumbers().map((page, index) => (
                  page === '...' ? (
                    <span key={`ellipsis-${index}`} className="px-2 text-text-secondary">...</span>
                  ) : (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`px-3 py-1 rounded border transition-colors ${currentPage === page
                        ? 'bg-primary text-white border-primary'
                        : 'bg-card border-border text-text-primary hover:border-primary'
                        }`}
                    >
                      {page}
                    </button>
                  )
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Tambah Transaksi"
      >
        <TransactionForm onSubmit={handleAddSubmit} loading={submitting} />
      </Modal>

      <Modal
        isOpen={isEditModalOpen}
        onClose={() => { setIsEditModalOpen(false); setEditTransactionData(null); }}
        title="Edit Transaksi"
      >
        <TransactionForm
          onSubmit={handleEditSubmit}
          loading={submitting}
          initialData={editTransactionData}
          isEditMode={true}
        />
      </Modal>

      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => { setIsDeleteDialogOpen(false); setDeleteTransactionData(null); }}
        onConfirm={handleDeleteConfirm}
        loading={submitting}
        title="Hapus Transaksi"
        message={`Apakah Anda yakin ingin menghapus transaksi ini? Kategori: ${deleteTransactionData?.kategori}, Nominal: ${deleteTransactionData?.nominal}`}
      />
    </div>
  )
}

export default App
