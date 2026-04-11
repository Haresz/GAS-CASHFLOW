import { Inbox, ArrowUpDown, ArrowUp, ArrowDown, Edit2, Trash2 } from 'lucide-react'
import { formatIDR, formatDateForDisplay } from '../utils/format'

export default function TransactionList({ 
  transactions, 
  loading, 
  sortBy, 
  sortOrder, 
  onSort,
  onEdit,
  onDelete 
}) {
  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (transactions.length === 0) {
    return (
      <div className="text-center py-12 text-text-secondary">
        <Inbox className="w-12 h-12 mx-auto mb-3 opacity-50" />
        <p>Tidak ada transaksi ditemukan</p>
      </div>
    )
  }

  const SortIcon = ({ columnKey }) => {
    if (sortBy !== columnKey) {
      return <ArrowUpDown className="w-4 h-4 text-text-secondary" />
    }
    return sortOrder === 'asc' 
      ? <ArrowUp className="w-4 h-4 text-primary" />
      : <ArrowDown className="w-4 h-4 text-primary" />
  }

  const columns = [
    { key: 'tanggal', label: 'Tanggal' },
    { key: 'jenis', label: 'Jenis' },
    { key: 'kategori', label: 'Kategori' },
    { key: 'nominal', label: 'Nominal', align: 'right' },
    { key: 'keterangan', label: 'Keterangan' },
    { key: 'actions', label: 'Aksi', align: 'center', sortable: false },
  ]

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            {columns.map((col) => (
              <th
                key={col.key}
                onClick={col.sortable !== false ? () => onSort(col.key) : undefined}
                className={`py-3 px-4 text-sm font-medium text-text-secondary ${
                  col.sortable !== false ? 'cursor-pointer hover:text-text-primary' : ''
                } transition-colors ${
                  col.align === 'right' ? 'text-right' : 
                  col.align === 'center' ? 'text-center' : 'text-left'
                }`}
              >
                <div className={`flex items-center gap-2 ${
                  col.align === 'right' ? 'justify-end' : 
                  col.align === 'center' ? 'justify-center' : 'justify-start'
                }`}>
                  <span>{col.label}</span>
                  {col.sortable !== false && <SortIcon columnKey={col.key} />}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => (
            <tr
              key={transaction.id}
              className="border-b border-border/50 hover:bg-background/50 transition-colors"
            >
              <td className="py-3 px-4 text-sm text-text-primary">
                {formatDateForDisplay(transaction.tanggal)}
              </td>
              <td className="py-3 px-4">
                <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                  transaction.jenis === 'Pemasukan'
                    ? 'bg-success-bg text-success'
                    : 'bg-danger-bg text-danger'
                }`}>
                  {transaction.jenis}
                </span>
              </td>
              <td className="py-3 px-4 text-sm text-text-primary">{transaction.kategori}</td>
              <td className={`py-3 px-4 text-sm text-right font-medium ${
                transaction.jenis === 'Pemasukan' ? 'text-success' : 'text-danger'
              }`}>
                {transaction.jenis === 'Pemasukan' ? '+' : '-'}{formatIDR(Number(transaction.nominal))}
              </td>
              <td className="py-3 px-4 text-sm text-text-secondary">{transaction.keterangan || '-'}</td>
              <td className="py-3 px-4 text-center">
                <div className="flex items-center gap-2 justify-center">
                  <button
                    onClick={() => onEdit(transaction)}
                    className="p-1.5 text-text-secondary hover:text-primary hover:bg-primary/10 rounded transition-colors"
                    title="Edit transaksi"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onDelete(transaction)}
                    className="p-1.5 text-text-secondary hover:text-danger hover:bg-danger/10 rounded transition-colors"
                    title="Hapus transaksi"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
