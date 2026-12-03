import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

export default function Privacy() {
  usePageMeta(
    'Kebijakan Privasi — Pet Care Community',
    'Data yang dikumpulkan dashboard vet Pet Care Community, cookie analitik, dan pihak ketiga yang dipakai.',
    '/privasi',
  );
  return (
    <main className="legal">
      <Link to="/" className="legal-back">
        &larr; Kembali
      </Link>
      <h1>Kebijakan Privasi</h1>
      <p className="subtitle">Terakhir diperbarui: 3 Desember 2026</p>
      <p>
        Pet Care Community adalah dashboard untuk dokter hewan (vet). Halaman ini menjelaskan data apa
        yang diproses saat kamu memakainya.
      </p>
      <h2>Data yang dikumpulkan</h2>
      <ul>
        <li>
          <strong>Akun vet.</strong> Email dan password dipakai untuk masuk lewat Firebase
          Authentication (Google). Password tidak kami simpan sendiri.
        </li>
        <li>
          <strong>Data dashboard.</strong> Booking, catatan kesehatan hewan, dan ulasan klien
          diambil dari server Pet Care lewat API setelah kamu masuk. Data ini hanya tampil untuk vet
          yang bersangkutan.
        </li>
        <li>
          <strong>Analitik.</strong> Google Tag Manager / Google Analytics mencatat halaman yang
          dibuka, jenis perangkat dan browser, serta perkiraan lokasi dari alamat IP, dan memasang
          cookie atau pengenal di browser. Vercel Web Analytics mencatat statistik kunjungan
          agregat. Kamu bisa menolaknya lewat pengaturan cookie browser atau ekstensi pemblokir
          pelacak.
        </li>
      </ul>
      <h2>Penyimpanan di perangkatmu</h2>
      <p>
        Sesi login dikelola Firebase di browser. Kode juga menyimpan antrean kejadian analitik
        aplikasi (<code>analytics_queue</code>) dan, jika kamu mengizinkan notifikasi, token
        notifikasi (<code>fcm_token</code>) di <code>localStorage</code>. Mode demo memakai{' '}
        <code>sessionStorage</code> dan hanya berisi data contoh.
      </p>
      <h2>Pihak ketiga</h2>
      <ul>
        <li>Google Firebase (login dan notifikasi push lewat Firebase Cloud Messaging).</li>
        <li>Google Tag Manager dan Analytics.</li>
        <li>Vercel (hosting dan analitik).</li>
      </ul>
      <h2>Kontak</h2>
      <p>
        Pertanyaan soal kebijakan ini: <a href="mailto:ganoolmovie5th@gmail.com">ganoolmovie5th@gmail.com</a>.
      </p>
      <h2>Perubahan</h2>
      <p>Jika cara kerja situs berubah, halaman ini dan tanggal di atas ikut diperbarui.</p>
    </main>
  );
}
