import { useState } from 'react'
import { formatDateForInput, formatDateForAPI } from '../utils/format'

function getInitialForm(initialData, isEditMode) {
  if (initialData && isEditMode) {
    const [day, month, year] = initialData.Tanggal.split('/')
    return {
      tanggal: `${year}-${month}-${day}`,
      jenis: initialData.Jenis,
      kategori: initialData.Kategori,
      nominal: String(initialData.Nominal),
      keterangan: initialData.Keterangan || '',
    }
  }
  
  return {
    tanggal: formatDateForInput(new Date()),
    jenis: 'Pengeluaran',
    kategori: '',
    nominal: '',
    keterangan: '',
  }
}

export default function TransactionForm({ onSubmit, loading, initialData, isEditMode }) {
  const [form, setForm] = useState(() => getInitialForm(initialData, isEditMode))
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!form.tanggal) newErrors.tanggal = 'Tanggal wajib diisi'
    if (!form.kategori.trim()) newErrors.kategori = 'Kategori wajib diisi'
    if (!form.nominal || Number(form.nominal) <= 0) newErrors.nominal = 'Nominal harus lebih dari 0'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    await onSubmit({
      tanggal: formatDateForAPI(form.tanggal),
      jenis: form.jenis,
      kategori: form.kategori.trim(),
      nominal: Number(form.nominal),
      keterangan: form.keterangan.trim(),
    })

    setForm(getInitialForm(null, false))
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-text-primary mb-1">
            Tanggal
          </label>
          <input
            type="date"
            name="tanggal"
            value={form.tanggal}
            onChange={handleChange}
            className={`w-full px-3 py-2 bg-background border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary text-text-primary ${
              errors.tanggal ? 'border-danger' : 'border-border'
            }`}
          />
          {errors.tanggal && <p className="text-danger text-xs mt-1">{errors.tanggal}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-1">
            Jenis
          </label>
          <select
            name="jenis"
            value={form.jenis}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary text-text-primary"
          >
            <option value="Pemasukan">Pemasukan</option>
            <option value="Pengeluaran">Pengeluaran</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-1">
            Kategori
          </label>
          <input
            type="text"
            name="kategori"
            value={form.kategori}
            onChange={handleChange}
            placeholder="e.g., Makanan, Gaji"
            className={`w-full px-3 py-2 bg-background border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary text-text-primary placeholder:text-text-secondary ${
              errors.kategori ? 'border-danger' : 'border-border'
            }`}
          />
          {errors.kategori && <p className="text-danger text-xs mt-1">{errors.kategori}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-1">
            Nominal (IDR)
          </label>
          <input
            type="number"
            name="nominal"
            value={form.nominal}
            onChange={handleChange}
            placeholder="0"
            min="0"
            className={`w-full px-3 py-2 bg-background border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary text-text-primary placeholder:text-text-secondary ${
              errors.nominal ? 'border-danger' : 'border-border'
            }`}
          />
          {errors.nominal && <p className="text-danger text-xs mt-1">{errors.nominal}</p>}
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-text-primary mb-1">
            Keterangan
          </label>
          <input
            type="text"
            name="keterangan"
            value={form.keterangan}
            onChange={handleChange}
            placeholder="Deskripsi singkat"
            className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary text-text-primary placeholder:text-text-secondary"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-6 w-full px-6 py-2.5 bg-primary hover:bg-primary-hover disabled:opacity-50 text-white font-medium rounded-lg transition-colors"
      >
        {loading ? 'Menyimpan...' : isEditMode ? 'Simpan Perubahan' : 'Simpan Transaksi'}
      </button>
    </form>
  )
}
