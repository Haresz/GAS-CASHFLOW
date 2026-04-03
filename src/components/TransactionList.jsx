import { Inbox, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react'
import { formatIDR, formatDateForDisplay } from '../utils/format'

export default function TransactionList({ transactions, loading, sortBy, sortOrder, onSort }) {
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
    { key: 'Tanggal', label: 'Tanggal' },
    { key: 'Jenis', label: 'Jenis' },
    { key: 'Kategori', label: 'Kategori' },
    { key: 'Nominal', label: 'Nominal', align: 'right' },
    { key: 'Keterangan', label: 'Keterangan' },
  ]

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            {columns.map((col) => (
              <th
                key={col.key}
                onClick={() => onSort(col.key)}
                className={`py-3 px-4 text-sm font-medium text-text-secondary cursor-pointer hover:text-text-primary transition-colors ${
                  col.align === 'right' ? 'text-right' : 'text-left'
                }`}
              >
                <div className={`flex items-center gap-2 ${
                  col.align === 'right' ? 'justify-end' : 'justify-start'
                }`}>
                  <span>{col.label}</span>
                  <SortIcon columnKey={col.key} />
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction, index) => (
            <tr
              key={index}
              className="border-b border-border/50 hover:bg-background/50 transition-colors"
            >
              <td className="py-3 px-4 text-sm text-text-primary">
                {formatDateForDisplay(transaction.Tanggal)}
              </td>
              <td className="py-3 px-4">
                <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                  transaction.Jenis === 'Pemasukan'
                    ? 'bg-success-bg text-success'
                    : 'bg-danger-bg text-danger'
                }`}>
                  {transaction.Jenis}
                </span>
              </td>
              <td className="py-3 px-4 text-sm text-text-primary">{transaction.Kategori}</td>
              <td className={`py-3 px-4 text-sm text-right font-medium ${
                transaction.Jenis === 'Pemasukan' ? 'text-success' : 'text-danger'
              }`}>
                {transaction.Jenis === 'Pemasukan' ? '+' : '-'}{formatIDR(Number(transaction.Nominal))}
              </td>
              <td className="py-3 px-4 text-sm text-text-secondary">{transaction.Keterangan || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
