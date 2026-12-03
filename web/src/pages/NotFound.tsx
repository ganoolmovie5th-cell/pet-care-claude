import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta('Halaman tidak ditemukan — Pet Care Community', 'Halaman yang kamu cari tidak ada.', '/404', false);
  return (
    <main className="login-page">
      <div className="card login-card">
        <img src="/logo.svg" alt="" width={56} height={56} />
        <h1>404</h1>
        <p className="subtitle">Halaman tidak ditemukan.</p>
        <Link className="btn" to="/" style={{ textAlign: 'center' }}>
          Kembali ke beranda
        </Link>
      </div>
    </main>
  );
}
