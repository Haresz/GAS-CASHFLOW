import { Search, X, Calendar } from 'lucide-react'

export default function TransactionFilters({
  searchTerm,
  onSearchChange,
  dateFrom,
  onDateFromChange,
  dateTo,
  onDateToChange,
  activePreset,
  onPresetChange,
  onClearFilters,
  itemsPerPage,
  onItemsPerPageChange,
}) {
  const presets = [
    { key: 'all', label: 'Semua' },
    { key: 'last7days', label: '7 Hari Terakhir' },
    { key: 'last30days', label: '30 Hari Terakhir' },
    { key: 'thisMonth', label: 'Bulan Ini' },
    { key: 'lastMonth', label: 'Bulan Lalu' },
  ]

  const hasActiveFilters = searchTerm || dateFrom || dateTo || activePreset !== 'all'

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Cari transaksi..."
          className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-text-primary placeholder:text-text-secondary focus:outline-none focus:border-primary"
        />
        {searchTerm && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {presets.map((preset) => (
          <button
            key={preset.key}
            onClick={() => onPresetChange(preset.key)}
            className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
              activePreset === preset.key
                ? 'bg-primary text-white'
                : 'bg-background border border-border text-text-primary hover:border-primary'
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <div className="flex-1">
          <label className="block text-xs text-text-secondary mb-1">Dari</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => onDateFromChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-text-primary focus:outline-none focus:border-primary"
            />
          </div>
        </div>
        <div className="flex-1">
          <label className="block text-xs text-text-secondary mb-1">Sampai</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="date"
              value={dateTo}
              onChange={(e) => onDateToChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-text-primary focus:outline-none focus:border-primary"
            />
          </div>
        </div>
        <div className="sm:w-32">
          <label className="block text-xs text-text-secondary mb-1">Per Halaman</label>
          <select
            value={itemsPerPage}
            onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
            className="w-full px-3 py-2 bg-background border border-border rounded-lg text-text-primary focus:outline-none focus:border-primary"
          >
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
        </div>
      </div>

      {hasActiveFilters && (
        <button
          onClick={onClearFilters}
          className="flex items-center gap-2 text-sm text-text-secondary hover:text-text-primary transition-colors"
        >
          <X className="w-4 h-4" />
          Hapus Filter
        </button>
      )}
    </div>
  )
}
