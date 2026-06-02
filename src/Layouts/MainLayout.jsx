import React, { useState } from 'react';
import { Outlet, useLocation, Link } from 'react-router-dom';
import { Home, Calendar, CreditCard, Bookmark, FileText, Bell, UserCircle, Store } from 'lucide-react';

const MainLayout = () => {
  const location = useLocation();
  // State untuk mengontrol apakah menu Transaksi terbuka atau tertutup
  const [isTransaksiOpen, setIsTransaksiOpen] = useState(true);

  return (
    <div className="flex h-screen bg-[#F8F9FA] font-sans">
      
      {/* ================= SIDEBAR KIRI ================= */}
      <div className="w-64 bg-[#283583] text-white flex flex-col justify-between shadow-xl z-10">
        
        <div>
          {/* Logo Brand */}
          <div className="flex items-center gap-3 px-6 py-8">
            <div className="bg-blue-500 p-1.5 rounded-full">
              <Store size={24} className="text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-wide text-emerald-500">TokoAkhdan</h1>
          </div>

          {/* Navigasi Menu */}
          <nav className="flex flex-col gap-2 px-4 mt-2">
            <Link to="/dashboard" className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 ${location.pathname.includes('/dashboard') ? 'font-bold text-cyan-400' : 'text-gray-200 hover:text-white'}`}>
              <Home size={20} />
              <span className="text-sm tracking-wide">Dashboard</span>
            </Link>

            <Link to="/barang" className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 ${location.pathname.includes('/barang') ? 'font-bold text-cyan-400' : 'text-gray-200 hover:text-white'}`}>
              <Calendar size={20} />
              <span className="text-sm tracking-wide">Barang</span>
            </Link>

            {/* Menu Transaksi dengan Sub-menu */}
            <div>
              <div 
                className="flex items-center gap-4 px-4 py-3 rounded-lg cursor-pointer text-gray-200 hover:text-white transition-all duration-200"
                onClick={() => setIsTransaksiOpen(!isTransaksiOpen)}
              >
                <CreditCard size={20} className={location.pathname.includes('/transaksi') ? 'text-cyan-400' : ''} />
                <span className={`text-sm tracking-wide ${location.pathname.includes('/transaksi') ? 'font-bold text-cyan-400' : ''}`}>Transaksi</span>
              </div>
              
              {/* Sub-menu Eceran & PoS */}
              {isTransaksiOpen && (
                <div className="flex flex-col gap-3 mt-1 mb-2 ml-12">
                  <Link to="/transaksi/eceran" className={`text-sm transition-all duration-200 ${location.pathname.includes('/eceran') ? 'font-bold text-cyan-400' : 'text-gray-300 hover:text-white'}`}>
                    Eceran
                  </Link>
                  <Link to="/transaksi/pos" className={`text-sm transition-all duration-200 ${location.pathname.includes('/pos') ? 'font-bold text-cyan-400' : 'text-gray-300 hover:text-white'}`}>
                    PoS
                  </Link>
                </div>
              )}
            </div>

            <Link to="/supplier" className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 ${location.pathname.includes('/supplier') ? 'font-bold text-cyan-400' : 'text-gray-200 hover:text-white'}`}>
              <Bookmark size={20} />
              <span className="text-sm tracking-wide">Supplier</span>
            </Link>

            <Link to="/laporan" className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 ${location.pathname.includes('/laporan') ? 'font-bold text-cyan-400' : 'text-gray-200 hover:text-white'}`}>
              <FileText size={20} />
              <span className="text-sm tracking-wide">Laporan</span>
            </Link>
          </nav>
        </div>

        <div className="px-6 py-6 text-xs text-gray-300 opacity-80">
          <p>TokoAkhdan © - 2026</p>
        </div>
      </div>

      {/* ================= AREA KONTEN KANAN ================= */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* NAVBAR ATAS */}
        <header className="h-20 bg-white flex items-center justify-end px-8 shadow-sm z-0">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <span className="font-bold text-gray-800 text-sm">Atmin</span>
              <div className="w-9 h-9 bg-gray-200 rounded-full flex items-center justify-center">
                <UserCircle size={24} className="text-gray-500" />
              </div>
            </div>
            <button className="relative p-2 text-gray-600 hover:text-[#2A388F] transition-colors">
              <Bell size={22} />
            </button>
          </div>
        </header>

        {/* OUTLET HALAMAN */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-[#F8F9FA] p-8">
          <Outlet /> 
        </main>

      </div>
    </div>
  );
};

export default MainLayout;