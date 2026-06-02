import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';

// ==========================================
// 1. DATA JSON TIRUAN (MOCK DATA)
// ==========================================

// Data grafik pendapatan (angka disimulasikan dalam ribuan Rupiah)
const mockLineData = [
  { name: 'Sen', value: 450000 }, 
  { name: 'Sel', value: 600000 }, 
  { name: 'Rab', value: 550000 },
  { name: 'Kam', value: 800000 }, 
  { name: 'Jum', value: 750000 }, 
  { name: 'Sab', value: 1200000 }, 
  { name: 'Min', value: 1050000 }
];

// Data riwayat transaksi terakhir
const mockRecentTransactions = [
  { id: 1, noTransaksi: 'TRX-1001', waktu: '14:30 WIB', total: 45000, status: 'Berhasil' },
  { id: 2, noTransaksi: 'TRX-1002', waktu: '14:45 WIB', total: 125000, status: 'Berhasil' },
  { id: 3, noTransaksi: 'TRX-1003', waktu: '15:10 WIB', total: 15000, status: 'Berhasil' },
  { id: 4, noTransaksi: 'TRX-1004', waktu: '15:22 WIB', total: 80000, status: 'Berhasil' },
];

const mockLowStock = [
  { id: 1, name: 'Indomie Goreng', minimal: 10, percent: 30 },
  { id: 2, name: 'Minyak Bimoli 1L', minimal: 5, percent: 40 },
  { id: 3, name: 'Sabun Nuvo', minimal: 12, percent: 20 },
];

// ==========================================
// 2. KOMPONEN DASHBOARD
// ==========================================

const Dashboard = () => {
  return (
    <div className="flex flex-col gap-6 pb-10 max-w-7xl mx-auto">
      
      {/* HEADER */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Ringkasan Operasional</h2>
      </div>

      {/* --- KARTU ATAS (2 KOLOM) --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Kartu Laba Bersih */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <p className="text-sm font-medium text-gray-600 mb-4">Estimasi Laba Bersih</p>
          <h3 className="text-3xl font-bold text-emerald-500 mb-1">Rp 1.250.000</h3>
          <p className="text-xs text-gray-500">Keuntungan hari ini</p>
        </div>

        {/* Kartu Jadwal Supplier */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <p className="text-sm font-medium text-gray-600 mb-4">Jadwal Kedatangan Supplier</p>
          <h3 className="text-2xl font-bold text-orange-500 mb-1">Indofood - 27/05/2026</h3>
          <p className="text-xs text-gray-500">Cek stok dari Indofood</p>
        </div>
      </div>

      {/* --- KONTEN BAWAH (GRAFIK & STOK) --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* KIRI (Analisis & Transaksi Terakhir) */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Analisis Pendapatan */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm h-80 flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-base font-medium text-gray-800">Analisis Pendapatan</h3>
              <span className="bg-indigo-50 text-indigo-500 text-xs px-3 py-1.5 rounded-lg font-medium">Minggu ini</span>
            </div>
            <div className="flex-1 w-full mt-2">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockLineData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="name" axisLine={true} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} dy={10} stroke="#e5e7eb" />
                  {/* Menambahkan YAxis agar nilai Rupiah di sebelah kiri terlihat jelas */}
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#9ca3af' }} tickFormatter={(val) => `Rp${val/1000}k`} width={60} />
                  <Tooltip formatter={(value) => `Rp ${value.toLocaleString('id-ID')}`} />
                  {/* Warna garis grafik diubah menjadi biru indigo agar senada dengan tema */}
                  <Line type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={3} dot={{ r: 4, fill: '#6366f1', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Data Transaksi Terakhir */}
          {/* h-40 dihapus agar kotaknya bisa memanjang ke bawah mengikuti jumlah data */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-base font-medium text-gray-800">Data Transaksi Terakhir</h3>
              <span className="bg-indigo-50 text-indigo-500 text-xs px-3 py-1.5 rounded-lg font-medium cursor-pointer hover:bg-indigo-100 transition">Lihat Kalender</span>
            </div>
            
            {/* Daftar Transaksi (Mapping dari mockRecentTransactions) */}
            <div className="flex flex-col gap-3">
              {mockRecentTransactions.map((trx) => (
                <div key={trx.id} className="flex justify-between items-center p-3 rounded-xl border border-gray-100 hover:bg-gray-50 transition">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-gray-800">{trx.noTransaksi}</span>
                    <span className="text-xs text-gray-500">{trx.waktu}</span>
                  </div>
                  <div className="text-right flex flex-col items-end">
                    <span className="text-sm font-bold text-emerald-600">
                      + Rp {trx.total.toLocaleString('id-ID')}
                    </span>
                    <span className="text-[10px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded mt-1 font-medium">
                      {trx.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* KANAN (Stok Menipis) */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col h-full">
          <h3 className="text-lg font-bold text-rose-500 mb-6">! Stok Menipis</h3>
          <p className="text-xs text-gray-500 mb-4 border-b border-gray-100 pb-2">Segera restock barang</p>
          
          <div className="flex flex-col gap-4 flex-1">
            {mockLowStock.map((item) => (
              <div key={item.id} className="border border-gray-100 rounded-xl p-4">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs font-bold text-gray-800">{item.name}</span>
                  <span className="bg-rose-50 text-rose-500 text-[10px] px-2 py-0.5 rounded font-bold">Sisa</span>
                </div>
                {/* Progress Bar */}
                <div className="w-full bg-gray-100 h-1.5 rounded-full mb-2">
                  <div className="bg-rose-500 h-1.5 rounded-full" style={{ width: `${item.percent}%` }}></div>
                </div>
                <p className="text-[10px] text-gray-400">Batas minimal: {item.minimal} Item</p>
              </div>
            ))}
          </div>

          <button className="w-full bg-gray-200 text-rose-500 font-bold py-3 rounded-lg mt-4 text-sm hover:bg-gray-300 transition">
            Cek Stok Barang
          </button>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;