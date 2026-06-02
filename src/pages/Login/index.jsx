import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // 1. MENGIMPOR FITUR NAVIGASI
import './Login.css';
import logoToko from '../../assets/logo.png'; 

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoginView, setIsLoginView] = useState(true);
  
  // 2. MENGAKTIFKAN FITUR NAVIGASI
  const navigate = useNavigate(); 

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (isLoginView) {
      // 3. LOGIKA FAKE LOGIN
      if (email === 'admin@gmail.com' && password === 'admin') {
        // Jika benar, langsung pindah ke halaman Dashboard
        navigate('/dashboard'); 
      } else {
        // Jika salah, munculkan peringatan
        alert('Data salah! Coba gunakan Email: admin@gmail.com dan Password: admin');
      }
    } else {
      alert(`Kode pemulihan telah dikirim ke: ${email}`);
    }
  };

  return (
    <div className="login-container">
        
      {/* --- KOLOM KIRI (BIRU) --- */}
      <div className="login-left">
        <div className="left-header">
          <img src={logoToko} alt="Logo Toko Akhdan" className="logo-img" />
          <h2>Manajemen<br/>Toko Akhdan</h2>
        </div>
        
        <div className="left-content">
          <p>Sistem Manajemen Kasir dan Inventaris UMKM. Kelola stok dan transaksi lebih mudah dan cepat!</p>
        </div>

        <div className="left-footer">
          <p>@2026 TokoAkhdan. All rights reserved.</p>
        </div>
      </div>

      {/* --- KOLOM KANAN (FORM PUTIH) --- */}
      <div className="login-right">
        
        <div className="form-wrapper">
          <div className="brand-title">Toko Akhdan</div>
          
          <div className="welcome-text">
            {isLoginView ? "Selamat Datang!" : "Lupa Password"}
          </div>

          <form onSubmit={handleSubmit}>
            <div className="input-container">
              <input 
                type="text" 
                className="custom-input"
                placeholder="admin@gmail.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              
              {isLoginView && (
                <input 
                  type="password" 
                  className="custom-input"
                  placeholder="Password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              )}
            </div>

            <button type="submit" className="btn-primary">
              {isLoginView ? "Masuk" : "Kirim Kode"}
            </button>
          </form>

          <div className="toggle-link">
            {isLoginView ? (
              <p>Lupa Password? <span onClick={() => setIsLoginView(false)}>Klik Disini</span></p>
            ) : (
              <p><span onClick={() => setIsLoginView(true)}>Kembali ke Halaman Login</span></p>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};

export default Login;