import { formatIDR } from '../utils/format'

export default function Summary({ transactions }) {
  const totalPemasukan = transactions
    .filter(t => t.jenis === 'Pemasukan')
    .reduce((sum, t) => sum + Number(t.nominal), 0)

  const totalPengeluaran = transactions
    .filter(t => t.jenis === 'Pengeluaran')
    .reduce((sum, t) => sum + Number(t.nominal), 0)

  const saldo = totalPemasukan - totalPengeluaran

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <div className="bg-success-bg border border-success/30 rounded-lg p-4">
        <p className="text-sm text-success font-medium">Total Pemasukan</p>
        <p className="text-2xl font-bold text-success">{formatIDR(totalPemasukan)}</p>
      </div>
      <div className="bg-danger-bg border border-danger/30 rounded-lg p-4">
        <p className="text-sm text-danger font-medium">Total Pengeluaran</p>
        <p className="text-2xl font-bold text-danger">{formatIDR(totalPengeluaran)}</p>
      </div>
      <div className={`border rounded-lg p-4 ${
        saldo >= 0
          ? 'bg-info-bg border-info/30'
          : 'bg-danger-bg border-danger/30'
      }`}>
        <p className={`text-sm font-medium ${
          saldo >= 0 ? 'text-info' : 'text-danger'
        }`}>Saldo</p>
        <p className={`text-2xl font-bold ${
          saldo >= 0 ? 'text-info' : 'text-danger'
        }`}>{formatIDR(saldo)}</p>
      </div>
    </div>
  )
}
