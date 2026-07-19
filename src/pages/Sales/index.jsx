import React, { useState, useEffect } from 'react';
import api from '../../utils/api';

const Sales = () => {
  const [supplierList, setSupplierList] = useState([]);
  const [barangList, setBarangList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // State untuk filter di kolom kanan
  const [selectedSupplier, setSelectedSupplier] = useState('Semua');

  // State untuk Modal CRUD
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [form, setForm] = useState({
    nama_perusahaan: '',
    nama_sales: '',
    no_telepon: '',
    tanggal_kedatangan: '' // <-- Sudah diubah
  });

  const fetchData = async () => {
    try {
      // Mengambil data supplier dan barang secara bersamaan
      const [resSupplier, resBarang] = await Promise.all([
        api.get('/supplier'),
        api.get('/barang')
      ]);
      setSupplierList(resSupplier.data.data);
      setBarangList(resBarang.data.data);
    } catch (error) {
      console.error('Gagal memuat data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // --- LOGIKA TANGGAL ---
  const formatKedatangan = (dateString) => {
    if (!dateString) return { text: 'Belum Terjadwal', isToday: false };
    
    const target = new Date(dateString);
    target.setHours(0, 0, 0, 0);
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const diffTime = target - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return { text: 'Hari Ini', isToday: true };
    if (diffDays === 1) return { text: 'Besok', isToday: false };
    if (diffDays === 2) return { text: 'Lusa', isToday: false };
    if (diffDays < 0) return { text: 'Telah Lewat', isToday: false };
    
    return { 
      text: target.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }), 
      isToday: false 
    };
  };

  // --- HANDLER CRUD ---
  const handleOpenAdd = () => {
    setIsEditMode(false);
    setForm({ nama_perusahaan: '', nama_sales: '', no_telepon: '', tanggal_kedatangan: '' }); // <-- Sudah diubah
    setIsModalOpen(true);
  };

  const handleOpenEdit = (sales) => {
    setIsEditMode(true);
    setCurrentId(sales.id);
    setForm({
      nama_perusahaan: sales.nama_perusahaan,
      nama_sales: sales.nama_sales,
      no_telepon: sales.no_telepon || '',
      tanggal_kedatangan: sales.tanggal_kedatangan || '' // <-- Sudah diubah
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditMode) {
        await api.put(`/supplier/${currentId}`, form);
        alert('Data Sales berhasil diperbarui!');
      } else {
        await api.post('/supplier', form);
        alert('Data Sales baru berhasil ditambahkan!');
      }
      setIsModalOpen(false);
      fetchData();
    } catch (error) {
      alert('Terjadi kesalahan saat menyimpan data.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Yakin ingin menghapus data sales ini?')) {
      try {
        await api.delete(`/supplier/${id}`);
        alert('Data berhasil dihapus.');
        fetchData();
      } catch (error) {
        alert('Gagal menghapus data.');
      }
    }
  };

  // Filter Barang berdasarkan dropdown
  const filteredBarang = selectedSupplier === 'Semua' 
    ? barangList 
    : barangList.filter(b => String(b.supplier_id) === String(selectedSupplier));

  if (isLoading) return <div className="text-center py-10 text-gray-500 text-sm">Memuat data...</div>;

  return (
    <div className="flex flex-col gap-6 max-w-7xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Data Sales</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* KOLOM KIRI: Jadwal Kalender (Sales) */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5">
          <div className="flex justify-between items-center mb-4 border-b pb-2">
            <h3 className="font-bold text-gray-800 text-sm">Jadwal Kalender</h3>
            <button onClick={handleOpenAdd} className="text-xs bg-[#283583] text-white px-3 py-1.5 rounded-lg hover:bg-opacity-90 font-semibold">
              + Tambah
            </button>
          </div>
          
          <div className="flex flex-col gap-3">
            {supplierList.length > 0 ? (
              supplierList.map((sales) => {
                const jadwal = formatKedatangan(sales.tanggal_kedatangan); // <-- Sudah diubah
                return (
                  <div key={sales.id} className="border border-gray-200 rounded-xl p-3 flex justify-between items-center hover:border-gray-300 transition group">
                    <div>
                      <p className="font-bold text-gray-800 text-sm">{sales.nama_sales} ({sales.nama_perusahaan})</p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        Kedatangan: <span className={jadwal.isToday ? 'text-gray-600 font-semibold' : ''}>{jadwal.text}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      {jadwal.isToday && <div className="w-2.5 h-2.5 rounded-full bg-pink-400"></div>}
                      
                      {/* Tombol Aksi (Muncul saat di hover / di layar kecil) */}
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => handleOpenEdit(sales)} className="text-blue-600 text-xs font-bold hover:underline">Edit</button>
                        <button onClick={() => handleDelete(sales.id)} className="text-red-500 text-xs font-bold hover:underline">Hapus</button>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-center text-xs text-gray-400 py-4">Belum ada data sales.</p>
            )}
          </div>
        </div>

        {/* KOLOM KANAN: Sortir Barang Per Supplier */}
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-2xl shadow-sm p-5">
          <div className="flex justify-between items-center mb-4 border-b pb-2">
            <h3 className="font-bold text-gray-800 text-sm">Sortir Barang Per Supplier</h3>
            <select 
              value={selectedSupplier} 
              onChange={(e) => setSelectedSupplier(e.target.value)}
              className="text-xs border border-gray-300 rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#283583]"
            >
              <option value="Semua">Semua</option>
              {supplierList.map(s => (
                <option key={s.id} value={s.id}>{s.nama_perusahaan}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col">
            {filteredBarang.length > 0 ? (
              filteredBarang.map((barang) => (
                <div key={barang.id} className="flex justify-between items-center py-3 border-b border-gray-100 last:border-0">
                  <div>
                    <p className="font-bold text-gray-700 text-sm">{barang.nama_barang}</p>
                    <p className="text-xs text-blue-400 mt-0.5">Supplier: {barang.supplier?.nama_perusahaan || '-'}</p>
                  </div>
                  <div>
                    <span className={`text-xs font-bold px-2 py-1 rounded-md ${barang.stok <= 5 ? 'text-red-500 bg-red-50' : 'text-gray-600 bg-gray-50'}`}>
                      Stok Toko: {barang.stok}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-xs text-gray-400 py-6">Tidak ada barang untuk supplier ini.</p>
            )}
          </div>
        </div>

      </div>

      {/* --- MODAL CRUD SALES --- */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md p-6 rounded-2xl shadow-xl">
            <h3 className="text-base font-bold text-gray-800 border-b pb-3 mb-4">
              {isEditMode ? 'Edit Data Sales' : 'Tambah Sales Baru'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-500 font-semibold mb-1 text-xs">Perusahaan Supplier</label>
                <input
                  type="text" required
                  value={form.nama_perusahaan}
                  onChange={(e) => setForm({ ...form, nama_perusahaan: e.target.value })}
                  className="w-full px-3 py-2 text-sm border rounded-xl focus:outline-none focus:border-[#283583]"
                  placeholder="Cth: PT Indofood"
                />
              </div>
              <div>
                <label className="block text-gray-500 font-semibold mb-1 text-xs">Nama Petugas Sales</label>
                <input
                  type="text" required
                  value={form.nama_sales}
                  onChange={(e) => setForm({ ...form, nama_sales: e.target.value })}
                  className="w-full px-3 py-2 text-sm border rounded-xl focus:outline-none focus:border-[#283583]"
                  placeholder="Cth: Budi Susanto"
                />
              </div>
              <div>
                <label className="block text-gray-500 font-semibold mb-1 text-xs">No. Telepon Kontak</label>
                <input
                  type="text"
                  value={form.no_telepon}
                  onChange={(e) => setForm({ ...form, no_telepon: e.target.value })}
                  className="w-full px-3 py-2 text-sm border rounded-xl focus:outline-none focus:border-[#283583]"
                  placeholder="Opsional"
                />
              </div>
              <div>
                <label className="block text-gray-500 font-semibold mb-1 text-xs">Rencana Kedatangan</label>
                <input
                  type="date"
                  value={form.tanggal_kedatangan} // <-- Sudah diubah
                  onChange={(e) => setForm({ ...form, tanggal_kedatangan: e.target.value })} // <-- Sudah diubah
                  className="w-full px-3 py-2 text-sm border rounded-xl focus:outline-none focus:border-[#283583]"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm text-gray-500 hover:bg-gray-100 rounded-xl font-bold">
                  Batal
                </button>
                <button type="submit" className="px-5 py-2 text-sm bg-[#283583] text-white rounded-xl font-bold hover:bg-opacity-95">
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sales;