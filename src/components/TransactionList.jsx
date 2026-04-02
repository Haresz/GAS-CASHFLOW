import { formatIDR } from '../utils/format'

export default function TransactionList({ transactions, loading }) {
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
        Belum ada transaksi
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-3 px-4 text-sm font-medium text-text-secondary">Tanggal</th>
            <th className="text-left py-3 px-4 text-sm font-medium text-text-secondary">Jenis</th>
            <th className="text-left py-3 px-4 text-sm font-medium text-text-secondary">Kategori</th>
            <th className="text-right py-3 px-4 text-sm font-medium text-text-secondary">Nominal</th>
            <th className="text-left py-3 px-4 text-sm font-medium text-text-secondary">Keterangan</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction, index) => (
            <tr
              key={index}
              className="border-b border-border/50 hover:bg-background/50 transition-colors"
            >
              <td className="py-3 px-4 text-sm text-text-primary">{transaction.Tanggal}</td>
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
