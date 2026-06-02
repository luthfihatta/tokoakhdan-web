import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

const AuthLayout = lazy(() => import('./Layouts/AuthLayout'));
const MainLayout = lazy(() => import('./Layouts/MainLayout'));

const Login = lazy(() => import('./pages/Login/index'));
const Dashboard = lazy(() => import('./pages/Dashboard/index'));

// Komponen Loading sederhana saat Suspense sedang memuat halaman
const LoadingScreen = () => (
  <div style={{ display: 'flex', height: '100vh', justifyContent: 'center', alignItems: 'center' }}>
    <h2>Memuat halaman...</h2>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      {/* 2. Menerapkan Suspense untuk membungkus rute */}
      <Suspense fallback={<LoadingScreen />}>
        <Routes>
          
          {/* RUTE AUTH: Menggunakan AuthLayout (Tanpa Sidebar) */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<Login />} />
          </Route>

          {/* RUTE MAIN: Menggunakan MainLayout (Ada Sidebar & Navbar) */}
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            {/* Nanti route Barang, Laporan, dll ditambah di sini */}
          </Route>

          {/* Redirect otomatis: Kalau user asal ketik URL, kembalikan ke Login */}
          <Route path="*" element={<Navigate to="/login" replace />} />

        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;