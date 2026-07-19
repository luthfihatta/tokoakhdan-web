import React, { useState, useEffect } from 'react';
import api from '../../utils/api';

const Laporan = () => {
  const [laporanData, setLaporanData] = useState(null);
  const [jumlahSetoran, setJumlahSetoran] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const fetchLaporan = async () => {
    try {
      const response = await api.get('/laporan');
      setLaporanData(response.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLaporan();
  }, []);

  const handleSetoran = async (e) => {
    e.preventDefault();
    if (parseInt(jumlahSetoran) > laporanData?.keuntungan_bersih) {
      return alert('Jumlah dana setoran melebihi sisa laba bersih aktif!');
    }

    try {
      await api.post('/laporan/setoran', { jumlah: parseInt(jumlahSetoran) });
      alert('Dana setoran berhasil dialokasikan ke brankas simpanan aman!');
      setJumlahSetoran('');
      fetchLaporan();
    } catch (error) {
      alert('Gagal mengamankan dana setoran harian.');
    }
  };

  if (isLoading) return <div className="text-center py-12 text-xs text-gray-400 font-medium">Menghitung pembukuan...</div>;

  return (
    <div className="flex flex-col gap-8 max-w-7xl mx-auto text-xs">
      <div>
        <p className="text-gray-500 mb-4 text-sm">Dashboard / <span className="text-gray-800">Laporan</span></p>
        <h2 className="text-3xl font-bold text-gray-900">Manajemen Laporan</h2>
      </div>
      
      {/* Kartu Finansial - Sejajar 4 Kolom */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-5 bg-white border border-gray-200 rounded-xl shadow-sm">
          <span className="font-bold text-[10px] text-gray-400 uppercase tracking-wide block mb-2">Total Pendapatan</span>
          <h2 className="text-xl font-bold text-gray-900">Rp {laporanData?.total_pendapatan?.toLocaleString('id-ID') || 0}</h2>
        </div>
        <div className="p-5 bg-white border border-gray-200 rounded-xl shadow-sm">
          <span className="font-bold text-[10px] text-gray-400 uppercase tracking-wide block mb-2">Estimasi Kas Re-stock (Modal)</span>
          <h2 className="text-xl font-bold text-orange-500">Rp {laporanData?.estimasi_kas_modal?.toLocaleString('id-ID') || 0}</h2>
        </div>
        <div className="p-5 bg-white border border-gray-200 rounded-xl shadow-sm">
          <span className="font-bold text-[10px] text-gray-400 uppercase tracking-wide block mb-2">Keuntungan Bersih Bersih</span>
          <h2 className="text-xl font-bold text-emerald-500">Rp {laporanData?.keuntungan_bersih?.toLocaleString('id-ID') || 0}</h2>
        </div>
        <div className="p-5 bg-white border border-gray-200 rounded-xl shadow-sm">
          <span className="font-bold text-[10px] text-[#5a48e6] uppercase tracking-wide block mb-2">Dana Tabungan / Setoran</span>
          <h2 className="text-xl font-bold text-[#5a48e6]">Rp {laporanData?.dana_tabungan_setoran?.toLocaleString('id-ID') || 0}</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Aksi Form Setoran */}
        <div className="bg-white p-6 border border-gray-200 rounded-xl shadow-sm md:col-span-2 max-w-[450px]">
          <h3 className="font-bold text-gray-800 text-sm mb-1.5">Sisihkan ke Setoran Aman</h3>
          <p className="text-[11px] text-gray-400 mb-5 leading-relaxed">
            Pindahkan sebagian laba bersih malam ini ke dalam pos simpanan/setoran tabungan kontrakan.
          </p>
          <form onSubmit={handleSetoran} className="space-y-4">
            <input 
              type="number" 
              required
              value={jumlahSetoran}
              onChange={(e) => setJumlahSetoran(e.target.value)}
              placeholder="Masukkan nominal rupiah" 
              className="w-full px-4 py-3 text-[13px] border border-gray-300 rounded-xl focus:outline-none focus:border-[#5a48e6] text-gray-700"
            />
            <button type="submit" className="w-full bg-[#5a48e6] text-white text-xs py-3 rounded-xl font-bold hover:bg-opacity-90 transition-colors">
              Konfirmasi Pisahkan Dana
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Laporan;