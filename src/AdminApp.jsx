import React, { useCallback, useEffect, useMemo, useState } from 'react';
import heroImage from './assets/hero.webp';
import loginHeroBackground from './assets/login-hero-bg.png';
import museumLogo from './assets/museum-logo.png';
import { TopRightCloudOrnament, LoginCloudCornerWeb } from './Ornaments';
import { adminApi, tokenStorage } from './utils/api';
import QrCameraScanner from './components/QrCameraScanner';
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  EyeOff,
  Filter,
  Lock,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  MoreHorizontal,
  Pencil,
  Plus,
  RefreshCw,
  ScanLine,
  Search,
  Tag,
  Ticket,
  Trash2,
  User,
  Users,
  X,
  XCircle,
} from 'lucide-react';

/* ==========================================================================
   Panel Admin Museum Lawang Sewu
   - Login admin (akun default seeder: username "admin", password "admin123")
   - Dashboard, Kelola Tiket, Kelola Pemesanan, Scan QR Code, Kelola Informasi
   - Terhubung ke backend Laravel API
   ========================================================================== */

const SERIF = { fontFamily: "'Playfair Display', Georgia, serif" };

const formatRupiah = (n) => `Rp ${Number(n || 0).toLocaleString('id-ID')}`;

const MONTHS_LONG = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

function formatDate(iso, short = false) {
  if (!iso) return '-';
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return `${String(d).padStart(2, '0')} ${(short ? MONTHS_SHORT : MONTHS_LONG)[m - 1]} ${y}`;
}

function formatDateSlash(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'tiket', label: 'Kelola Tiket', icon: Ticket },
  { id: 'pemesanan', label: 'Kelola Pemesanan', icon: CalendarDays },
  { id: 'scan', label: 'Scan QR Code', icon: ScanLine },
  { id: 'informasi', label: 'Kelola Informasi', icon: AlertTriangle },
];

/* -------------------------------- Data contoh -------------------------------- */
const TICKETS_INIT = [
  { id: 'TP-1', name: 'Tiket Regular', desc: 'Akses masuk museum untuk pengunjung umum.', price: 20000, active: true, pos: '18% 62%' },
  { id: 'TP-2', name: 'Tiket VIP', desc: 'Akses prioritas & pemandu eksklusif.', price: 50000, active: true, pos: '58% 70%' },
  { id: 'TP-3', name: 'Tiket Pelajar / Mahasiswa', desc: 'Dengan menunjukkan kartu pelajar / kemahasiswaan.', price: 10000, active: true, pos: '82% 48%' },
  { id: 'TP-4', name: 'Tiket Rombongan', desc: 'Untuk rombongan minimal 20 orang.', price: 12000, active: true, pos: '40% 85%' },
];

const BOOKINGS_INIT = [
  { code: 'LW-20261127-001', name: 'Andi Pratama', date: '2026-11-27', qty: 2, status: 'Dikonfirmasi', ticket: 'Tiket Regular', time: '08.00 - 16.00 WIB', used: false },
  { code: 'LW-20261120-002', name: 'Siti Nurhaliza', date: '2026-11-20', qty: 1, status: 'Menunggu', ticket: 'Tiket Pelajar / Mahasiswa', time: '08.00 - 16.00 WIB', used: false },
  { code: 'LW-20261129-003', name: 'Budi Santoso', date: '2026-11-29', qty: 3, status: 'Dibatalkan', ticket: 'Tiket Regular', time: '08.00 - 16.00 WIB', used: false },
  { code: 'LW-20261201-001', name: 'Abdul Hakim', date: '2026-12-01', qty: 1, status: 'Dikonfirmasi', ticket: 'VIP Heritage Experience', time: '08.00 - 16.00 WIB', used: false },
  { code: 'LW-20261203-004', name: 'Rina Marlina', date: '2026-12-03', qty: 4, status: 'Dikonfirmasi', ticket: 'Tiket Rombongan', time: '08.00 - 16.00 WIB', used: false },
  { code: 'LW-20261205-005', name: 'Dewi Lestari', date: '2026-12-05', qty: 2, status: 'Menunggu', ticket: 'Tiket Regular', time: '08.00 - 16.00 WIB', used: false },
  { code: 'LW-20261108-006', name: 'Fajar Nugroho', date: '2026-11-08', qty: 1, status: 'Dikonfirmasi', ticket: 'Tiket Regular', time: '08.00 - 16.00 WIB', used: true },
];

const INFOS_INIT = [
  {
    id: 'IN-1',
    category: 'Perbaikan',
    title: 'Perbaikan Gedung B',
    body: 'Sebagian area Gedung B ditutup sementara untuk perbaikan atap, area lain tetap dapat dikunjungi.',
    start: '2025-12-01',
    end: '2025-12-14',
    active: true,
  },
  {
    id: 'IN-2',
    category: 'Perubahan Jadwal',
    title: 'Jadwal operasional berubah',
    body: 'Jadwal museum dapat berubah sewaktu-waktu. Periksa informasi terbaru sebelum memesan.',
    start: '',
    end: '',
    active: true,
  },
];

const TREND_DATA = {
  '7': { labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'], values: [210, 240, 390, 320, 480, 470, 560] },
  '30': { labels: ['Mgg 1', 'Mgg 2', 'Mgg 3', 'Mgg 4'], values: [1180, 1420, 1310, 1760] },
};

const BOOKING_STATUS_STYLE = {
  Dikonfirmasi: 'bg-[#CDEBD6] text-[#1E6B3A]',
  Menunggu: 'bg-[#F7DDB2] text-[#8A5A12]',
  Dibatalkan: 'bg-[#F6C9CF] text-[#A32840]',
};

/* -------------------------------- Komponen kecil -------------------------------- */

function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative w-10 h-[22px] rounded-full transition-colors cursor-pointer ${checked ? 'bg-[#2E8B57]' : 'bg-[#C9C4B6]'}`}
    >
      <span
        className={`absolute top-[2px] left-[2px] w-[18px] h-[18px] rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-[18px]' : ''}`}
      />
    </button>
  );
}

function Modal({ title, onClose, children, maxWidth = 'max-w-lg' }) {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/35 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className={`w-full ${maxWidth} max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl p-6`}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <h3 className="text-lg font-bold text-[#18211C]" style={SERIF}>
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="p-1 rounded-full text-[#5A625D] hover:bg-[#F1EAD7] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function ConfirmDialog({ title, message, confirmLabel = 'Hapus', onConfirm, onCancel }) {
  return (
    <Modal title={title} onClose={onCancel} maxWidth="max-w-sm">
      <p className="text-sm text-[#4B524E] leading-relaxed">{message}</p>
      <div className="mt-5 flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="h-9 px-4 rounded-full border border-[#DED4C2] bg-white text-xs font-semibold text-[#18211C] cursor-pointer">
          Batal
        </button>
        <button type="button" onClick={onConfirm} className="h-9 px-4 rounded-full bg-[#C0392B] hover:bg-[#A93226] text-white text-xs font-semibold cursor-pointer">
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}

function FieldLabel({ children }) {
  return <label className="block text-[11px] font-semibold text-[#18211C] mb-1">{children}</label>;
}

const inputCls =
  'w-full h-10 px-3 rounded-lg bg-white border border-[#E3DAC6] text-sm text-[#18211C] placeholder:text-[#A09A8A] focus:outline-none focus:border-[#1B3B2B]';

function Pagination({ page, perPage, total, onPage }) {
  const pages = Math.max(1, Math.ceil(total / perPage));
  const from = total === 0 ? 0 : (page - 1) * perPage + 1;
  const to = Math.min(total, page * perPage);
  return (
    <div className="flex items-center justify-between gap-3 px-5 py-4 text-xs text-[#4B524E]">
      <span>
        Menampilkan {from}-{to} dari {total} data
      </span>
      <div className="flex items-center gap-1">
        <button
          type="button"
          aria-label="Halaman sebelumnya"
          disabled={page <= 1}
          onClick={() => onPage(page - 1)}
          className="w-7 h-7 rounded-md border border-[#E3DAC6] flex items-center justify-center disabled:opacity-40 cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>
        {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => onPage(n)}
            className={`w-7 h-7 rounded-md border text-xs font-semibold cursor-pointer ${
              n === page ? 'bg-[#1B3B2B] border-[#1B3B2B] text-white' : 'bg-white border-[#E3DAC6] text-[#18211C]'
            }`}
          >
            {n}
          </button>
        ))}
        <button
          type="button"
          aria-label="Halaman berikutnya"
          disabled={page >= pages}
          onClick={() => onPage(page + 1)}
          className="w-7 h-7 rounded-md border border-[#E3DAC6] flex items-center justify-center disabled:opacity-40 cursor-pointer"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

function PageHeader({ crumbs, icon: Icon, title, subtitle, action }) {
  return (
    <div className="bg-white px-5 md:px-6 lg:px-8 pt-4 pb-5 border-b border-[#F4EEDD]">
      <div className="max-w-7xl mx-auto w-full">
        <div className="text-[11px] text-[#6C736F] flex items-center gap-1.5">
          {crumbs.map((c, i) => (
            <React.Fragment key={c}>
              {i > 0 && <span>&gt;</span>}
              <span className={i === crumbs.length - 1 ? 'text-[#18211C]' : ''}>{c}</span>
            </React.Fragment>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              {Icon && <Icon className="w-7 h-7 text-[#1B3B2B]" />}
              <h1 className="text-2xl lg:text-[28px] font-bold text-[#1B3B2B] leading-tight" style={SERIF}>
                {title}
              </h1>
            </div>
            {subtitle && <p className="mt-1 text-sm text-[#3F3A2E]">{subtitle}</p>}
          </div>
          {action}
        </div>
      </div>
    </div>
  );
}

function PrimaryButton({ onClick, children, icon: Icon, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`h-10 px-5 rounded-full bg-[#1B3B2B] hover:bg-[#132B1F] text-[#FAF4E8] text-xs font-semibold inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer ${className}`}
    >
      {Icon && <Icon className="w-4 h-4" />}
      <span>{children}</span>
    </button>
  );
}

/* ================================ LOGIN ADMIN ================================ */
function AdminLogin({ onLogin, onBack }) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setNote('');
    if (!identifier.trim() || !password) {
      setError('Email/username dan password wajib diisi.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await adminApi.login(identifier.trim(), password);
      tokenStorage.setAdmin(res.token, remember);
      onLogin(res.token, res.user);
    } catch (err) {
      setError(err.message || 'Username atau password salah.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#F6EFE0] text-[#18211C] relative overflow-x-hidden">
      <div className="w-full min-h-screen grid grid-cols-1 md:grid-cols-12 items-stretch">
        <div
          className="relative hidden md:flex flex-col items-center bg-[#F8F0E7] overflow-hidden md:col-span-5 xl:col-span-4 md:h-screen md:min-h-[600px] md:sticky md:top-0"
          role="img"
          aria-label="Ilustrasi Museum Lawang Sewu"
        >
          <img src={loginHeroBackground} alt="" className="absolute inset-0 w-full h-full object-cover object-center" />
          <div className="absolute inset-x-0 top-0 z-10 flex justify-center pt-6 md:pt-8">
            <img
              src={museumLogo}
              alt="Museum Lawang Sewu — Ticket Reservation"
              className="w-[62%] max-w-[260px] h-auto object-contain drop-shadow-sm"
            />
          </div>
        </div>

        <div className="md:col-span-7 xl:col-span-8 flex flex-col justify-between bg-[#FFF5DC] relative overflow-hidden min-h-screen">
          <div className="flex justify-end px-6 md:px-8 pt-5 md:pt-6 z-20">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#18211C] hover:text-[#1B3B2B] px-3 py-1.5 rounded-lg hover:bg-[#EFE4CE]/60 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Situs pengunjung</span>
            </button>
          </div>

          <TopRightCloudOrnament className="absolute -top-2 -right-4 z-10" />

          <div className="flex-1 flex flex-col items-center justify-center px-6 md:px-10 lg:px-16 py-8 md:py-10 relative z-20">
            <div className="w-full max-w-[360px] md:max-w-[460px] lg:max-w-[500px]">
              <div className="text-center md:text-left mb-6 md:mb-8">
                <h1 className="text-[32px] sm:text-[36px] md:text-[38px] lg:text-[44px] font-bold text-[#1B3B2B] leading-tight" style={SERIF}>
                  Login admin
                </h1>
                <p className="mt-1.5 text-[12.5px] md:text-sm text-[#4B524E] leading-relaxed">
                  Masuk ke akun Anda untuk melanjutkan pengelolaan tiket.
                </p>
              </div>

              {error && (
                <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-700">{error}</div>
              )}
              {note && (
                <div className="mb-4 rounded-xl bg-[#F4E6C4] border border-[#E3CFA0] px-3.5 py-2.5 text-xs text-[#4C422B]">{note}</div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#6C736F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Email atau Username"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-white border border-[#DED4C2] text-sm text-[#18211C] placeholder:text-[#8A918D] focus:outline-none focus:border-[#1B3B2B]"
                  />
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#6C736F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full h-11 pl-10 pr-10 rounded-xl bg-white border border-[#DED4C2] text-sm text-[#18211C] placeholder:text-[#8A918D] focus:outline-none focus:border-[#1B3B2B]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    aria-label="Tampilkan atau sembunyikan password"
                    className="text-[#6C736F] hover:text-[#18211C] absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                <div className="flex items-center justify-between text-xs pt-0.5">
                  <label className="inline-flex items-center gap-2 text-[#4B524E] cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="w-3.5 h-3.5 rounded border-[#C8BFA9] accent-[#1B3B2B]"
                    />
                    <span>Ingat saya</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setError('');
                      setNote('Hubungi pengelola sistem untuk mengatur ulang password admin.');
                    }}
                    className="text-[#1B3B2B] font-medium hover:underline cursor-pointer"
                  >
                    Lupa password?
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-11 rounded-xl bg-[#1B3B2B] hover:bg-[#132B1F] active:scale-[0.99] text-[#FAF4E8] font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-60"
                >
                  <span>{loading ? 'Memproses...' : 'Masuk'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="text-center text-xs text-[#6C736F] py-0.5">atau</div>

                <button
                  type="button"
                  onClick={() => {
                    setError('');
                    setNote('Masuk dengan Google belum tersedia untuk akun admin.');
                  }}
                  className="w-full h-11 rounded-xl bg-white hover:bg-[#FCF9F2] border border-[#DED4C2] text-[#18211C] font-medium text-xs sm:text-sm inline-flex items-center justify-center gap-2.5 transition-all cursor-pointer"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0">
                    <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.5-1.14 2.76-2.4 3.6v3h3.88c2.27-2.09 3.54-5.17 3.54-8.84z" />
                    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.26v3.1C3.23 21.31 7.31 24 12 24z" />
                    <path fill="#FBBC05" d="M5.28 14.29c-.24-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.61H1.26C.46 8.2 0 10.04 0 12s.46 3.8 1.26 5.39l4.02-3.1z" />
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.23 2.69 1.26 6.61l4.02 3.1c.95-2.85 3.6-4.96 6.72-4.96z" />
                  </svg>
                  <span>Masuk dengan Google</span>
                </button>
              </form>
            </div>
          </div>

          <LoginCloudCornerWeb className="hidden md:block pointer-events-none w-[48%] lg:w-[44%] max-w-[460px] ml-auto h-auto z-10 align-bottom" />
        </div>
      </div>
    </div>
  );
}

/* ================================ KERANGKA ADMIN ================================ */
function AdminShell({ page, onNavigate, onLogout, children }) {
  const [open, setOpen] = useState(() => (typeof window === 'undefined' ? true : window.innerWidth >= 1024));
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (id) => {
    onNavigate(id);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) setOpen(false);
  };

  return (
    <div className="min-h-screen w-full flex bg-white text-[#18211C]">
      {open && (
        <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setOpen(false)} aria-hidden="true" />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 shrink-0 bg-[#17382A] text-[#F4EBD3] transition-all duration-200 lg:sticky lg:top-0 lg:h-screen ${
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:w-0 lg:overflow-hidden'
        }`}
      >
        <div className="w-64 h-full flex flex-col">
          <div className="px-5 pt-7 pb-5 flex justify-center">
            <img
              src={museumLogo}
              alt="Museum Lawang Sewu — Ticket Reservation"
              className="w-[170px] h-auto object-contain [filter:drop-shadow(0_0_1px_#fff)_drop-shadow(0_0_2px_rgba(255,255,255,0.9))]"
            />
          </div>

          <nav className="flex-1 px-4 space-y-1 mt-3">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const active = page === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => go(id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[13px] font-medium text-left transition-colors cursor-pointer ${
                    active ? 'bg-white/12 text-white font-semibold' : 'text-[#D9D2BC] hover:bg-white/6'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>

          <div className="border-t border-white/10 p-4">
            <button
              type="button"
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[13px] text-[#D9D2BC] hover:bg-white/6 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 h-16 px-4 md:px-6 flex items-center justify-between gap-3 bg-[#FFF3D6] border-b border-[#EFE2BF] shadow-[0_2px_6px_rgba(60,45,20,0.08)]">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label="Buka atau tutup menu"
              className="w-10 h-10 rounded-xl hover:bg-[#F3E4BC] text-[#18211C] flex items-center justify-center cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="lg:hidden text-sm font-bold text-[#1B3B2B]" style={SERIF}>
              {NAV_ITEMS.find((item) => item.id === page)?.label || 'Admin Panel'}
            </span>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Menu akun"
              className="w-10 h-10 rounded-full bg-[#1B3B2B] text-[#FAF4E8] text-sm font-bold flex items-center justify-center cursor-pointer ring-2 ring-white shadow"
            >
              A
            </button>
            {menuOpen && (
              <div className="absolute right-0 mt-2 w-44 rounded-xl bg-white border border-[#EADFC4] shadow-lg py-1.5 z-30">
                <div className="px-3.5 py-2 border-b border-[#F1EAD7]">
                  <div className="text-xs font-bold">Admin</div>
                  <div className="text-[11px] text-[#6C736F]">Museum Lawang Sewu</div>
                </div>
                <button
                  type="button"
                  onClick={onLogout}
                  className="w-full flex items-center gap-2 px-3.5 py-2 text-xs text-[#A32840] hover:bg-[#FBF3F3] cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Keluar</span>
                </button>
              </div>
            )}
          </div>
        </header>

        <main className="flex-1 flex flex-col">{children}</main>
      </div>
    </div>
  );
}

/* ================================ DASHBOARD ================================ */
function AreaChart({ labels, values }) {
  const W = 620;
  const H = 230;
  const pl = 40;
  const pr = 16;
  const pt = 14;
  const pb = 28;
  const max = Math.max(200, Math.ceil(Math.max(...values) / 200) * 200);
  const x = (i) => pl + (i * (W - pl - pr)) / Math.max(1, values.length - 1);
  const y = (v) => pt + (1 - v / max) * (H - pt - pb);
  let d = `M ${x(0)} ${y(values[0])}`;
  for (let i = 1; i < values.length; i += 1) {
    const cx = (x(i - 1) + x(i)) / 2;
    d += ` C ${cx} ${y(values[i - 1])}, ${cx} ${y(values[i])}, ${x(i)} ${y(values[i])}`;
  }
  const area = `${d} L ${x(values.length - 1)} ${H - pb} L ${x(0)} ${H - pb} Z`;
  const ticks = [0, 1, 2, 3, 4].map((i) => (max / 4) * i);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" role="img" aria-label="Grafik tren pengunjung">
      <defs>
        <linearGradient id="adminAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7F9D8A" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#7F9D8A" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={pl} x2={W - pr} y1={y(t)} y2={y(t)} stroke="#E4E1D6" strokeWidth="1" />
          <text x={pl - 8} y={y(t) + 3} textAnchor="end" fontSize="10" fill="#7A807C">
            {Math.round(t).toLocaleString('id-ID')}
          </text>
        </g>
      ))}
      <path d={area} fill="url(#adminAreaGrad)" />
      <path d={d} fill="none" stroke="#6F8F7C" strokeWidth="2" strokeLinecap="round" />
      {values.map((v, i) => (
        <circle key={labels[i]} cx={x(i)} cy={y(v)} r="3" fill="#fff" stroke="#6F8F7C" strokeWidth="1.5">
          <title>{`${labels[i]}: ${v.toLocaleString('id-ID')} pengunjung`}</title>
        </circle>
      ))}
      {labels.map((l, i) => (
        <text key={l} x={x(i)} y={H - 8} textAnchor="middle" fontSize="10" fill="#7A807C">
          {l}
        </text>
      ))}
    </svg>
  );
}

function DonutChart({ segments }) {
  const r = 42;
  const c = 2 * Math.PI * r;
  let acc = 0;
  return (
    <svg viewBox="0 0 120 120" className="w-40 h-40 -rotate-90" role="img" aria-label="Status pemesanan">
      <circle cx="60" cy="60" r={r} fill="none" stroke="#EFEBDD" strokeWidth="16" />
      {segments.map((s) => {
        const len = (s.value / 100) * c;
        const el = (
          <circle
            key={s.label}
            cx="60"
            cy="60"
            r={r}
            fill="none"
            stroke={s.color}
            strokeWidth="16"
            strokeDasharray={`${len} ${c - len}`}
            strokeDashoffset={-acc}
          />
        );
        acc += len;
        return el;
      })}
    </svg>
  );
}

function StatCard({ icon: Icon, label, value, delta }) {
  return (
    <div className="rounded-2xl bg-white shadow-sm border border-[#EFE6CF] px-4 py-3.5 lg:px-5 lg:py-4 flex items-center gap-3 lg:gap-4">
      <div className="w-10 h-10 lg:w-11 lg:h-11 rounded-xl bg-[#E8F0EA] text-[#1B3B2B] flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[11px] text-[#5A625D] truncate">{label}</div>
        <div className="text-xl lg:text-2xl font-extrabold text-[#18211C] leading-tight">{value}</div>
      </div>
      {delta && <div className="text-[11px] font-semibold text-[#2E8B57] shrink-0">↑ {delta}</div>}
    </div>
  );
}

function DashboardPage({ onNavigate, token, refreshTick }) {
  const [range, setRange] = useState('7');
  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    if (!token) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await adminApi.getDashboard(token, range);
        if (!cancelled) setDashboard(res);
      } catch {
        // Fallback ke data default jika gagal memuat
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [token, range, refreshTick]);

  const series = dashboard?.trend || TREND_DATA[range];
  const segments = dashboard?.statusBreakdown || [
    { label: 'Dikonfirmasi', value: 75, color: '#1B3B2B' },
    { label: 'Menunggu', value: 20, color: '#E8B923' },
    { label: 'Dibatalkan', value: 5, color: '#D9345B' },
  ];
  const stats = dashboard?.stats || { totalBookings: 0, todayVisitors: 0, confirmedRate: 0 };

  return (
    <>
      <PageHeader
        crumbs={['Dashboard']}
        title="Selamat Datang, Admin!"
        subtitle="Kelola tiket dan pantau aktivitas pengunjung Museum Lawang Sewu."
      />
      <div className="flex-1 bg-[#F5EDD9] px-5 md:px-6 lg:px-8 py-6">
        <div className="max-w-7xl mx-auto w-full space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 lg:gap-4">
            <StatCard icon={Ticket} label="Total Pemesanan" value={Number(stats.totalBookings).toLocaleString('id-ID')} />
            <StatCard icon={Users} label="Pengunjung Hari Ini" value={Number(stats.todayVisitors).toLocaleString('id-ID')} />
            <StatCard icon={CheckCircle2} label="Tiket Terkonfirmasi" value={`${stats.confirmedRate}%`} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-5">
            <div className="md:col-span-7 lg:col-span-8 rounded-2xl bg-white shadow-sm border border-[#EFE6CF] p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-bold text-[#18211C]">Tren Pengunjung</h2>
                <div className="relative">
                  <select
                    value={range}
                    onChange={(e) => setRange(e.target.value)}
                    className="appearance-none h-8 pl-3 pr-8 rounded-lg border border-[#DED4C2] bg-white text-xs text-[#18211C] focus:outline-none cursor-pointer"
                  >
                    <option value="7">7 Hari Terakhir</option>
                    <option value="30">30 Hari Terakhir</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#5A625D]" />
                </div>
              </div>
              <AreaChart labels={series.labels} values={series.values} />
            </div>

            <div className="md:col-span-5 lg:col-span-4 rounded-2xl bg-white shadow-sm border border-[#EFE6CF] p-5 flex flex-col justify-between">
              <h2 className="text-sm font-bold text-[#18211C] mb-3">Status Pemesanan</h2>
              <div className="flex justify-center">
                <DonutChart segments={segments} />
              </div>
              <ul className="mt-4 space-y-2 text-xs">
                {segments.map((s) => (
                  <li key={s.label} className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-[#4B524E]">
                      <span className="w-2 h-2 rounded-full" style={{ background: s.color }} />
                      {s.label}
                    </span>
                    <span className="font-bold text-[#18211C]">{s.value}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl bg-[#EDE3CC] border border-[#E2D5B5] px-4 py-3.5 flex items-center gap-4">
            <img src={heroImage} alt="Museum Lawang Sewu" className="w-12 h-12 rounded-lg object-cover shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-bold text-[#18211C]" style={SERIF}>
                Museum Lawang Sewu
              </div>
              <div className="text-[11px] text-[#5A625D]">Semarang, Jawa Tengah</div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('tiket')}
              className="h-9 px-4 rounded-lg border border-[#C9BEAA] bg-white hover:bg-[#FAF4E8] text-xs font-semibold text-[#18211C] inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <span>Lihat Detail</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

/* ================================ KELOLA TIKET ================================ */
function TicketsPage({ tickets, setTickets, token }) {
  const [editing, setEditing] = useState(null); // null | 'new' | ticket
  const [draft, setDraft] = useState({ name: '', desc: '', price: '', active: true });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [toDelete, setToDelete] = useState(null);

  const openNew = () => {
    setDraft({ name: '', desc: '', price: '', active: true });
    setError('');
    setEditing('new');
  };
  const openEdit = (t) => {
    setDraft({ name: t.name, desc: t.desc, price: String(t.price), active: t.active });
    setError('');
    setEditing(t);
  };

  const save = async (e) => {
    e.preventDefault();
    const price = Number(draft.price);
    if (!draft.name.trim()) return setError('Nama tiket wajib diisi.');
    if (!Number.isFinite(price) || price < 0 || draft.price === '') return setError('Harga harus berupa angka 0 atau lebih.');
    setSaving(true);
    setError('');
    try {
      const payload = {
        name: draft.name.trim(),
        desc: draft.desc.trim(),
        price,
        active: draft.active,
      };
      if (editing === 'new') {
        const res = await adminApi.createTicketType(token, payload);
        setTickets((prev) => [...prev, res.ticketType]);
      } else {
        const res = await adminApi.updateTicketType(token, editing.dbId || editing.id, payload);
        setTickets((prev) =>
          prev.map((t) => ((t.dbId || t.id) === (editing.dbId || editing.id) ? res.ticketType : t))
        );
      }
      setEditing(null);
    } catch (err) {
      setError(err.message || 'Gagal menyimpan tiket.');
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (t) => {
    try {
      const res = await adminApi.updateTicketType(token, t.dbId || t.id, { active: !t.active });
      setTickets((prev) =>
        prev.map((x) => ((x.dbId || x.id) === (t.dbId || t.id) ? res.ticketType : x))
      );
    } catch (err) {
      setError(err.message || 'Gagal mengubah status tiket.');
    }
  };

  return (
    <>
      <PageHeader
        crumbs={['Dashboard', 'Kelola Tiket']}
        icon={Ticket}
        title="Kelola Tiket"
        subtitle="Atur jenis tiket, harga, dan ketersediaannya."
        action={<PrimaryButton onClick={openNew} icon={Plus}>Tambah Tiket</PrimaryButton>}
      />
      <div className="flex-1 bg-white px-5 md:px-6 lg:px-8 py-6 pb-8">
        <div className="max-w-7xl mx-auto w-full rounded-2xl border border-[#EFE6CF] shadow-sm overflow-hidden bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] md:min-w-full text-sm">
              <thead>
                <tr className="bg-[#F7F0DF] text-[10px] uppercase tracking-wider text-[#4B4636]">
                  <th className="px-3.5 lg:px-5 py-3.5 text-left font-bold">Gambar</th>
                  <th className="px-3.5 lg:px-5 py-3.5 text-left font-bold">Nama Tiket</th>
                  <th className="px-3.5 lg:px-5 py-3.5 text-left font-bold">Harga</th>
                  <th className="px-3.5 lg:px-5 py-3.5 text-left font-bold">Status</th>
                  <th className="px-3.5 lg:px-5 py-3.5 text-left font-bold">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {tickets.map((t) => (
                  <tr key={t.id} className="border-t border-[#F1EAD7]">
                    <td className="px-3.5 lg:px-5 py-3.5">
                      <img
                        src={heroImage}
                        alt={t.name}
                        className="w-14 h-10 rounded-lg object-cover"
                        style={{ objectPosition: t.pos }}
                      />
                    </td>
                    <td className="px-3.5 lg:px-5 py-3.5">
                      <div className="text-[13px] font-bold text-[#18211C]">{t.name}</div>
                      <div className="text-[11px] text-[#6C736F]">{t.desc}</div>
                    </td>
                    <td className="px-3.5 lg:px-5 py-3.5 text-[13px] font-semibold whitespace-nowrap">{formatRupiah(t.price)}</td>
                    <td className="px-3.5 lg:px-5 py-3.5">
                      <button
                        type="button"
                        onClick={() => toggleActive(t)}
                        title="Klik untuk mengubah status"
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold cursor-pointer ${
                          t.active ? 'bg-[#CDEBD6] text-[#1E6B3A]' : 'bg-[#E6E2D6] text-[#6C736F]'
                        }`}
                      >
                        {t.active ? 'Aktif' : 'Nonaktif'}
                      </button>
                    </td>
                    <td className="px-3.5 lg:px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <button type="button" onClick={() => openEdit(t)} aria-label={`Ubah ${t.name}`} className="p-1.5 rounded-lg text-[#5A625D] hover:text-[#1B3B2B] hover:bg-[#FAF4E8] cursor-pointer">
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button type="button" onClick={() => setToDelete(t)} aria-label={`Hapus ${t.name}`} className="p-1.5 rounded-lg text-[#C0392B] hover:text-[#8E2A20] hover:bg-[#FBF3F3] cursor-pointer">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {tickets.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-5 py-10 text-center text-xs text-[#6C736F]">
                      Belum ada jenis tiket. Klik "Tambah Tiket" untuk membuat.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="border-t border-[#F1EAD7] text-xs text-[#4B524E] px-5 py-4">
            Menampilkan {tickets.length === 0 ? 0 : `1-${tickets.length}`} dari {tickets.length} data
          </div>
        </div>
      </div>

      {editing && (
        <Modal title={editing === 'new' ? 'Tambah Tiket' : 'Ubah Tiket'} onClose={() => setEditing(null)}>
          <form onSubmit={save} className="space-y-3">
            {error && <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">{error}</div>}
            <div>
              <FieldLabel>Nama tiket</FieldLabel>
              <input className={inputCls} value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="Contoh: Tiket Regular" />
            </div>
            <div>
              <FieldLabel>Deskripsi</FieldLabel>
              <textarea
                rows={2}
                className="w-full px-3 py-2 rounded-lg bg-white border border-[#E3DAC6] text-sm placeholder:text-[#A09A8A] focus:outline-none focus:border-[#1B3B2B]"
                value={draft.desc}
                onChange={(e) => setDraft({ ...draft, desc: e.target.value })}
                placeholder="Keterangan singkat tiket"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 items-end">
              <div>
                <FieldLabel>Harga (Rp)</FieldLabel>
                <input type="number" min="0" className={inputCls} value={draft.price} onChange={(e) => setDraft({ ...draft, price: e.target.value })} placeholder="20000" />
              </div>
              <div className="flex items-center gap-3 h-10">
                <Toggle checked={draft.active} onChange={(v) => setDraft({ ...draft, active: v })} label="Tiket aktif" />
                <span className="text-xs text-[#18211C]">{draft.active ? 'Aktif' : 'Nonaktif'}</span>
              </div>
            </div>
            <div className="pt-2 flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(null)} className="h-9 px-4 rounded-full border border-[#DED4C2] bg-white text-xs font-semibold cursor-pointer">
                Batal
              </button>
              <PrimaryButton onClick={save} className="h-9">
                {saving ? 'Menyimpan...' : 'Simpan Tiket'}
              </PrimaryButton>
            </div>
          </form>
        </Modal>
      )}

      {toDelete && (
        <ConfirmDialog
          title="Hapus tiket?"
          message={`Jenis tiket "${toDelete.name}" akan dihapus dari daftar. Tindakan ini tidak dapat dibatalkan.`}
          onCancel={() => setToDelete(null)}
          onConfirm={async () => {
            try {
              await adminApi.deleteTicketType(token, toDelete.dbId || toDelete.id);
              setTickets((prev) => prev.filter((t) => (t.dbId || t.id) !== (toDelete.dbId || toDelete.id)));
            } finally {
              setToDelete(null);
            }
          }}
        />
      )}
    </>
  );
}

/* ================================ KELOLA PEMESANAN ================================ */
function BookingsPage({ bookings, setBookings, token, onRefresh }) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua');
  const [filterOpen, setFilterOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [detail, setDetail] = useState(null);
  const [menuFor, setMenuFor] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const PER_PAGE = 5;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return bookings.filter(
      (b) =>
        (statusFilter === 'Semua' || b.status === statusFilter) &&
        (!q || b.name.toLowerCase().includes(q) || b.code.toLowerCase().includes(q))
    );
  }, [bookings, query, statusFilter]);

  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, pages);
  const rows = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  const setStatus = async (code, status) => {
    setMenuFor(null);
    try {
      const res = await adminApi.updateBookingStatus(token, code, status);
      setBookings((prev) => prev.map((b) => (b.code === code ? res.booking : b)));
      if (onRefresh) onRefresh();
    } catch {
      // Abaikan jika gagal update
    }
  };

  return (
    <>
      <PageHeader
        crumbs={['Dashboard', 'Kelola Pemesanan']}
        icon={CalendarDays}
        title="Kelola Pemesanan"
        subtitle="Lihat dan kelola data pemesanan tiket."
        action={
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-initial">
              <Search className="w-4 h-4 text-[#6C736F] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Cari nama, no. booking..."
                className="h-10 w-full sm:w-56 lg:w-64 pl-10 pr-3 rounded-full bg-[#F3EAD3] text-xs text-[#18211C] placeholder:text-[#6C736F] focus:outline-none focus:ring-2 focus:ring-[#1B3B2B]/30"
              />
            </div>
            <div className="relative">
              <button
                type="button"
                onClick={() => setFilterOpen((o) => !o)}
                className="h-10 px-5 rounded-full bg-[#F3EAD3] text-xs font-semibold text-[#18211C] inline-flex items-center gap-2 cursor-pointer"
              >
                <Filter className="w-4 h-4" />
                <span>{statusFilter === 'Semua' ? 'Filter' : statusFilter}</span>
              </button>
              {filterOpen && (
                <div className="absolute right-0 mt-2 w-44 rounded-xl bg-white border border-[#EADFC4] shadow-lg py-1.5 z-20">
                  {['Semua', 'Dikonfirmasi', 'Menunggu', 'Dibatalkan'].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setStatusFilter(s);
                        setFilterOpen(false);
                        setPage(1);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs hover:bg-[#F8F2E2] cursor-pointer ${statusFilter === s ? 'font-bold text-[#1B3B2B]' : 'text-[#18211C]'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        }
      />

      <div className="flex-1 bg-white px-5 md:px-6 lg:px-8 py-6 pb-8">
        <div className="max-w-7xl mx-auto w-full rounded-2xl border border-[#EFE6CF] shadow-sm bg-white">
          <div className="overflow-x-auto md:overflow-visible">
            <table className="w-full min-w-[620px] md:min-w-full text-sm">
              <thead>
                <tr className="bg-[#F7F0DF] text-[11px] text-[#4B4636]">
                  <th className="px-3.5 lg:px-5 py-3.5 text-left font-bold rounded-tl-2xl">No. Booking</th>
                  <th className="px-3.5 lg:px-5 py-3.5 text-left font-bold">Nama Pengunjung</th>
                  <th className="px-3.5 lg:px-5 py-3.5 text-left font-bold">Tanggal Kunjungan</th>
                  <th className="px-3.5 lg:px-5 py-3.5 text-left font-bold">Jumlah</th>
                  <th className="px-3.5 lg:px-5 py-3.5 text-left font-bold">Status</th>
                  <th className="px-3.5 lg:px-5 py-3.5 text-left font-bold rounded-tr-2xl">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((b) => (
                  <tr key={b.code} className="border-t border-[#F1EAD7]">
                    <td className="px-3.5 lg:px-5 py-4 text-[12px] font-bold font-mono whitespace-nowrap">{b.code}</td>
                    <td className="px-3.5 lg:px-5 py-4 text-[13px] font-bold">{b.name}</td>
                    <td className="px-3.5 lg:px-5 py-4 text-[13px] whitespace-nowrap">{formatDate(b.date, true)}</td>
                    <td className="px-3.5 lg:px-5 py-4 text-[13px] font-semibold">{b.qty}</td>
                    <td className="px-3.5 lg:px-5 py-4">
                      <span className={`px-3 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap ${BOOKING_STATUS_STYLE[b.status]}`}>{b.status}</span>
                    </td>
                    <td className="px-3.5 lg:px-5 py-4">
                      <div className="flex items-center gap-2 relative">
                        <button type="button" onClick={() => setDetail(b)} aria-label={`Lihat ${b.code}`} className="w-8 h-8 rounded-md border border-[#DED4C2] flex items-center justify-center text-[#18211C] hover:bg-[#F8F2E2] cursor-pointer">
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button type="button" onClick={() => setMenuFor(menuFor === b.code ? null : b.code)} aria-label={`Menu ${b.code}`} className="w-8 h-8 rounded-md border border-[#DED4C2] flex items-center justify-center text-[#18211C] hover:bg-[#F8F2E2] cursor-pointer">
                          <MoreHorizontal className="w-3.5 h-3.5" />
                        </button>
                        {menuFor === b.code && (
                          <div className="absolute right-0 top-9 w-40 rounded-xl bg-white border border-[#EADFC4] shadow-lg py-1.5 z-20">
                            {b.status !== 'Dikonfirmasi' && (
                              <button type="button" onClick={() => setStatus(b.code, 'Dikonfirmasi')} className="w-full text-left px-3.5 py-2 text-xs hover:bg-[#F8F2E2] cursor-pointer">
                                Konfirmasi
                              </button>
                            )}
                            {b.status !== 'Dibatalkan' && (
                              <button type="button" onClick={() => setStatus(b.code, 'Dibatalkan')} className="w-full text-left px-3.5 py-2 text-xs hover:bg-[#F8F2E2] cursor-pointer">
                                Batalkan
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                setToDelete(b);
                                setMenuFor(null);
                              }}
                              className="w-full text-left px-3.5 py-2 text-xs text-[#A32840] hover:bg-[#FBF3F3] cursor-pointer"
                            >
                              Hapus data
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-10 text-center text-xs text-[#6C736F]">
                      Tidak ada pemesanan yang cocok.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="border-t border-[#F1EAD7]">
            <Pagination page={current} perPage={PER_PAGE} total={filtered.length} onPage={setPage} />
          </div>
        </div>
      </div>

      {detail && (
        <Modal title="Detail Pemesanan" onClose={() => setDetail(null)} maxWidth="max-w-md">
          <dl className="space-y-2.5 text-sm">
            {[
              ['No. Booking', detail.code],
              ['Nama Pengunjung', detail.name],
              ['Jenis Tiket', detail.ticket],
              ['Tanggal Kunjungan', formatDate(detail.date)],
              ['Waktu Kunjungan', detail.time],
              ['Jumlah', `${detail.qty} orang`],
              ['Status', detail.status],
              ['Penggunaan QR', detail.used ? 'Sudah digunakan' : 'Belum digunakan'],
            ].map(([k, v]) => (
              <div key={k} className="flex items-start justify-between gap-4 border-b border-[#F4EEDD] pb-2">
                <dt className="text-xs text-[#6C736F]">{k}</dt>
                <dd className="text-[13px] font-semibold text-right">{v}</dd>
              </div>
            ))}
          </dl>
        </Modal>
      )}

      {toDelete && (
        <ConfirmDialog
          title="Hapus data pemesanan?"
          message={`Data pemesanan ${toDelete.code} atas nama ${toDelete.name} akan dihapus.`}
          onCancel={() => setToDelete(null)}
          onConfirm={async () => {
            try {
              await adminApi.deleteBooking(token, toDelete.code);
              setBookings((prev) => prev.filter((b) => b.code !== toDelete.code));
              if (onRefresh) onRefresh();
            } finally {
              setToDelete(null);
            }
          }}
        />
      )}
    </>
  );
}

/* ================================ SCAN QR CODE ================================ */
function PseudoQr({ seed = 'LW' }) {
  const size = 25;
  const cells = useMemo(() => {
    let s = 0;
    for (let i = 0; i < seed.length; i += 1) s = (s * 31 + seed.charCodeAt(i)) >>> 0;
    const rand = () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
    const out = [];
    for (let r = 0; r < size; r += 1) {
      for (let c = 0; c < size; c += 1) {
        const finder = (r < 8 && c < 8) || (r < 8 && c >= size - 8) || (r >= size - 8 && c < 8);
        if (!finder && rand() > 0.52) out.push([r, c]);
      }
    }
    return out;
  }, [seed]);
  const finders = [[0, 0], [0, size - 7], [size - 7, 0]];
  return (
    <svg viewBox={`-1 -1 ${size + 2} ${size + 2}`} className="w-full h-full" shapeRendering="crispEdges" aria-hidden="true">
      {cells.map(([r, c]) => (
        <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#111" />
      ))}
      {finders.map(([r, c]) => (
        <g key={`${r}-${c}`}>
          <rect x={c} y={r} width="7" height="7" fill="#111" />
          <rect x={c + 1} y={r + 1} width="5" height="5" fill="#fff" />
          <rect x={c + 2} y={r + 2} width="3" height="3" fill="#111" />
        </g>
      ))}
    </svg>
  );
}

function ScanPage({ bookings, setBookings, token, onRefresh }) {
  const [manual, setManual] = useState('');
  const [scannerSession, setScannerSession] = useState(0);
  const [result, setResult] = useState(null); // { ok, booking?, reason? }
  const [scanning, setScanning] = useState(false);

  const validate = async (rawCode) => {
    const code = rawCode.trim().toUpperCase();
    if (!code) {
      setResult({ ok: false, reason: 'Masukkan kode booking terlebih dahulu.' });
      return;
    }
    setScanning(true);
    try {
      const res = await adminApi.scanCode(token, code);
      setBookings((prev) => prev.map((x) => (x.code === res.booking.code ? res.booking : x)));
      setResult({ ok: true, booking: res.booking });
      if (onRefresh) onRefresh();
    } catch (err) {
      setResult({ ok: false, reason: err.message || 'QR Tidak Valid.' });
    } finally {
      setScanning(false);
    }
  };

  const simulate = () => {
    const next = bookings.find((b) => b.status === 'Dikonfirmasi' && !b.used);
    if (next) validate(next.code);
    else setResult({ ok: false, reason: 'Tidak ada tiket aktif yang siap dipindai.' });
  };

  const reset = () => {
    setResult(null);
    setManual('');
    setScannerSession((session) => session + 1);
  };

  const valid = result?.ok ? result.booking : null;

  return (
    <>
      <PageHeader
        crumbs={['Dashboard', 'Scan QR Code']}
        title="Scan QR Code"
        subtitle="Pindai kode QR pada tiket pengunjung untuk memvalidasi akses."
      />
      <div className="flex-1 bg-white px-5 md:px-6 lg:px-8 py-6 pb-8">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-8 items-start">
          <div className="space-y-4">
            <div className="rounded-2xl bg-[#17382A] p-6 shadow-sm">
              <div className="relative mx-auto w-full max-w-[320px] aspect-square flex items-center justify-center">
                <span className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-[#4E7160] rounded-tl-lg" />
                <span className="absolute top-0 right-0 w-10 h-10 border-t-2 border-r-2 border-[#4E7160] rounded-tr-lg" />
                <span className="absolute bottom-0 left-0 w-10 h-10 border-b-2 border-l-2 border-[#4E7160] rounded-bl-lg" />
                <span className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-[#4E7160] rounded-br-lg" />
                <div className="w-[46%] aspect-square bg-white rounded-md p-1.5">
                  <PseudoQr seed={valid?.code || 'LW-SCAN'} />
                </div>
              </div>
              <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-[#D9E5DC]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3DDC84]" />
                <span>Siap memindai</span>
              </div>
              <div className="mt-3 flex justify-center">
                <button
                  type="button"
                  onClick={simulate}
                  className="h-8 px-4 rounded-full border border-[#4E7160] text-[11px] font-semibold text-[#E8F0EA] hover:bg-white/10 cursor-pointer"
                >
                  Simulasikan scan
                </button>
              </div>
            </div>

            {result && !result.ok && (
              <div className="rounded-xl bg-[#FBDADC] border border-[#F0B9BE] px-4 py-3 flex items-center gap-3">
                <XCircle className="w-7 h-7 text-[#C0392B] shrink-0" />
                <div>
                  <div className="text-sm font-bold text-[#8E2A20]">QR Tidak Valid</div>
                  <div className="text-[11px] text-[#8E2A20]/80">{result.reason}</div>
                </div>
              </div>
            )}

            <div className="rounded-xl bg-[#F7F0DF] border border-[#EADFC4] p-4">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-[#4B4636] text-white text-[11px] font-bold flex items-center justify-center">?</span>
                <div>
                  <div className="text-xs font-bold">QR Tidak Berhasil?</div>
                  <div className="text-[11px] text-[#6C736F]">Masukkan kode booking secara manual untuk memvalidasi tiket.</div>
                </div>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  validate(manual);
                }}
                className="mt-3 space-y-2"
              >
                <input
                  value={manual}
                  onChange={(e) => setManual(e.target.value)}
                  placeholder="Contoh: LW-20261201-001"
                  className={inputCls}
                />
                <button type="submit" disabled={scanning} className="w-full h-10 rounded-lg bg-[#1B3B2B] hover:bg-[#132B1F] text-[#FAF4E8] text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60">
                  <Search className="w-3.5 h-3.5" />
                  <span>{scanning ? 'Memeriksa...' : 'Cari Tiket'}</span>
                </button>
              </form>
            </div>
          </div>

          <div>
            {valid ? (
              <div className="rounded-2xl bg-[#FBF5E4] border border-[#EADFC4] overflow-hidden shadow-sm">
                <div className="bg-[#D5EDDA] px-5 py-4 flex items-center gap-4">
                  <CheckCircle2 className="w-12 h-12 text-[#2E9E4F] shrink-0 fill-[#E8F7EC]" />
                  <div>
                    <div className="text-xl font-extrabold text-[#18211C]">Tiket Valid!</div>
                    <div className="text-[11px] text-[#2F5B3E]">Pengunjung dapat masuk ke area museum.</div>
                  </div>
                </div>
                <div className="p-5 space-y-4 text-sm">
                  {[
                    { icon: Ticket, label: 'Kode Booking', value: valid.code, pill: true },
                    { icon: Tag, label: 'Jenis Tiket', value: valid.ticket, pill: true },
                    { icon: User, label: 'Nama Pengunjung', value: valid.name },
                    { icon: Calendar, label: 'Tanggal Kunjungan', value: formatDate(valid.date) },
                    { icon: Clock, label: 'Waktu Kunjungan', value: valid.time },
                  ].map(({ icon: Icon, label, value, pill }) => (
                    <div key={label} className="flex items-start gap-3">
                      <Icon className="w-4 h-4 mt-1 text-[#4B4636] shrink-0" />
                      <div className="flex-1">
                        <div className="text-[10px] text-[#6C736F]">{label}</div>
                        {pill ? (
                          <div className="mt-0.5 inline-block px-3 py-1 rounded-md bg-[#D5EDDA] text-[13px] font-bold text-[#18211C]">{value}</div>
                        ) : (
                          <div className="text-[14px] font-bold text-[#18211C]">{value}</div>
                        )}
                      </div>
                    </div>
                  ))}
                  <button type="button" onClick={reset} className="w-full h-11 rounded-xl bg-[#1B3B2B] hover:bg-[#132B1F] text-[#FAF4E8] text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer">
                    <RefreshCw className="w-4 h-4" />
                    <span>Scan Lagi</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-[#D8CEBC] bg-[#FBF8EF] px-6 py-16 text-center">
                <ScanLine className="w-10 h-10 mx-auto text-[#A09A8A]" />
                <div className="mt-3 text-sm font-bold text-[#18211C]">Belum ada tiket yang dipindai</div>
                <p className="mt-1 text-xs text-[#6C736F]">Hasil validasi tiket akan tampil di sini setelah QR dipindai atau kode booking dicari.</p>
                {result && !result.ok && (
                  <button type="button" onClick={reset} className="mt-5 h-9 px-4 rounded-full border border-[#DED4C2] bg-white text-xs font-semibold cursor-pointer">
                    Scan Lagi
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

/* ================================ KELOLA INFORMASI ================================ */
const INFO_CATEGORIES = ['Perbaikan', 'Perubahan Jadwal', 'Pengumuman', 'Libur'];

function InfoBox({ title, body }) {
  return (
    <div className="rounded-xl bg-[#F6E9B8] px-4 py-3 flex items-start gap-3">
      <span className="w-5 h-5 rounded-full bg-[#4B3B0E] text-[#F6E9B8] text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">!</span>
      <div>
        <div className="text-[13px] font-bold text-[#3D2F08]">{title}</div>
        <div className="text-xs text-[#5A4813] leading-relaxed">{body}</div>
      </div>
    </div>
  );
}

function InfoPage({ infos, setInfos, token }) {
  const empty = { category: 'Perbaikan', title: '', body: '', start: '', end: '', active: true };
  const [editing, setEditing] = useState(null); // null | 'new' | info
  const [draft, setDraft] = useState(empty);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [toDelete, setToDelete] = useState(null);

  const openNew = () => {
    setDraft(empty);
    setError('');
    setEditing('new');
  };
  const openEdit = (i) => {
    setDraft({ category: i.category, title: i.title, body: i.body, start: i.start || '', end: i.end || '', active: i.active });
    setError('');
    setEditing(i);
  };

  const save = async (e) => {
    e.preventDefault();
    if (!draft.title.trim()) return setError('Judul wajib diisi.');
    if (!draft.body.trim()) return setError('Isi pengumuman wajib diisi.');
    if (draft.start && draft.end && draft.end < draft.start) return setError('Tanggal selesai tidak boleh sebelum tanggal mulai.');
    const payload = {
      ...draft,
      title: draft.title.trim(),
      body: draft.body.trim(),
      start: draft.start || null,
      end: draft.end || null,
    };
    setSaving(true);
    setError('');
    try {
      if (editing === 'new') {
        const res = await adminApi.createAnnouncement(token, payload);
        setInfos((prev) => [res.announcement, ...prev]);
      } else {
        const res = await adminApi.updateAnnouncement(token, editing.id, payload);
        setInfos((prev) => prev.map((x) => (x.id === editing.id ? res.announcement : x)));
      }
      setEditing(null);
    } catch (err) {
      setError(err.message || 'Gagal menyimpan informasi.');
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (i, v) => {
    try {
      const res = await adminApi.updateAnnouncement(token, i.id, { active: v });
      setInfos((prev) => prev.map((x) => (x.id === i.id ? res.announcement : x)));
    } catch {
      // Abaikan jika gagal
    }
  };

  const dateLine = (i) => {
    if (!i.start && !i.end) return 'Tampil: tanpa batas waktu';
    if (i.start && i.end) return `Tampil: ${formatDateSlash(i.start)} - ${formatDateSlash(i.end)}`;
    if (i.start) return `Tampil mulai: ${formatDateSlash(i.start)}`;
    return `Tampil sampai: ${formatDateSlash(i.end)}`;
  };

  return (
    <>
      <PageHeader
        crumbs={['Dashboard', 'Kelola Informasi']}
        title="Kelola Informasi"
        subtitle="Beri pengumuman yang tampil di halaman pemesanan, misalnya perbaikan atau perubahan jadwal."
        action={<PrimaryButton onClick={openNew} icon={Plus}>Tambah Informasi</PrimaryButton>}
      />
      <div className="flex-1 bg-white px-5 md:px-6 lg:px-8 py-6 pb-8">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 xl:grid-cols-2 gap-4 lg:gap-5">
          {infos.map((i) => (
            <div key={i.id} className="rounded-2xl border border-[#EFE6CF] shadow-sm p-4 md:p-5 bg-white flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-[#F6E9B8] text-[#6B5311] text-[10px] font-semibold">{i.category}</span>
                    <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-semibold ${i.active ? 'bg-[#CDEBD6] text-[#1E6B3A]' : 'bg-[#E6E2D6] text-[#6C736F]'}`}>
                      {i.active ? 'Tampil' : 'Disembunyikan'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Toggle checked={i.active} onChange={(v) => toggleActive(i, v)} label={`Tampilkan ${i.title}`} />
                    <button type="button" onClick={() => openEdit(i)} className="h-8 px-4 rounded-lg border border-[#DED4C2] bg-white text-[11px] font-semibold cursor-pointer">
                      Ubah
                    </button>
                    <button type="button" onClick={() => setToDelete(i)} className="h-8 px-4 rounded-lg border border-[#F0C9CD] bg-white text-[11px] font-semibold text-[#C0392B] cursor-pointer">
                      Hapus
                    </button>
                  </div>
                </div>
                <div className="mt-3">
                  <InfoBox title={i.title} body={i.body} />
                </div>
              </div>
              <div className="mt-3 text-[11px] text-[#6C736F]">{dateLine(i)}</div>
            </div>
          ))}
          {infos.length === 0 && (
            <div className="xl:col-span-2 rounded-2xl border border-dashed border-[#D8CEBC] bg-[#FBF8EF] px-6 py-14 text-center text-xs text-[#6C736F]">
              Belum ada informasi. Klik "Tambah Informasi" untuk membuat pengumuman.
            </div>
          )}
        </div>
      </div>

      {editing && (
        <Modal title={editing === 'new' ? 'Tambah Informasi' : 'Ubah Informasi'} onClose={() => setEditing(null)}>
          <form onSubmit={save} className="space-y-3">
            {error && <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700">{error}</div>}
            <div>
              <FieldLabel>Judul</FieldLabel>
              <input className={inputCls} value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} placeholder="Contoh: Perbaikan Gedung A" />
            </div>
            <div>
              <FieldLabel>Isi pengumuman</FieldLabel>
              <textarea
                rows={3}
                className="w-full px-3 py-2 rounded-lg bg-white border border-[#E3DAC6] text-sm placeholder:text-[#A09A8A] focus:outline-none focus:border-[#1B3B2B]"
                value={draft.body}
                onChange={(e) => setDraft({ ...draft, body: e.target.value })}
                placeholder="Tuliskan apa yang ingin dilihat di pemesanan"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <FieldLabel>Jenis</FieldLabel>
                <select className={inputCls} value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })}>
                  {INFO_CATEGORIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <FieldLabel>Status</FieldLabel>
                <select className={inputCls} value={draft.active ? 'Tampilkan' : 'Sembunyikan'} onChange={(e) => setDraft({ ...draft, active: e.target.value === 'Tampilkan' })}>
                  <option>Tampilkan</option>
                  <option>Sembunyikan</option>
                </select>
              </div>
              <div>
                <FieldLabel>Mulai tampil</FieldLabel>
                <input type="date" className={inputCls} value={draft.start} onChange={(e) => setDraft({ ...draft, start: e.target.value })} />
              </div>
              <div>
                <FieldLabel>Selesai tampil</FieldLabel>
                <input type="date" className={inputCls} value={draft.end} onChange={(e) => setDraft({ ...draft, end: e.target.value })} />
              </div>
            </div>
            <div>
              <FieldLabel>Tampilan di halaman pemesanan</FieldLabel>
              <InfoBox title={draft.title.trim() || 'Judul informasi'} body={draft.body.trim() || 'Isi pengumuman akan tampil di sini.'} />
            </div>
            <div className="pt-2 flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(null)} className="h-9 px-4 rounded-full border border-[#DED4C2] bg-white text-xs font-semibold cursor-pointer">
                Batal
              </button>
              <PrimaryButton onClick={save} className="h-9">
                {saving ? 'Menyimpan...' : 'Simpan Informasi'}
              </PrimaryButton>
            </div>
          </form>
        </Modal>
      )}

      {toDelete && (
        <ConfirmDialog
          title="Hapus informasi?"
          message={`Pengumuman "${toDelete.title}" akan dihapus dari daftar.`}
          onCancel={() => setToDelete(null)}
          onConfirm={async () => {
            try {
              await adminApi.deleteAnnouncement(token, toDelete.id);
              setInfos((prev) => prev.filter((x) => x.id !== toDelete.id));
            } finally {
              setToDelete(null);
            }
          }}
        />
      )}
    </>
  );
}

/* ================================ ROOT ================================ */
const ADMIN_PAGES = ['dashboard', 'tiket', 'pemesanan', 'scan', 'informasi'];

function getInitialAdminPage() {
  if (typeof window === 'undefined') return 'dashboard';
  const h = window.location.hash;
  if (h.startsWith('#admin/')) {
    const candidate = h.slice('#admin/'.length);
    if (ADMIN_PAGES.includes(candidate)) return candidate;
  }
  return 'dashboard';
}

export default function AdminApp({ onExit }) {
  const [token, setToken] = useState(() => tokenStorage.getAdmin());
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState(getInitialAdminPage);
  const [tickets, setTickets] = useState(TICKETS_INIT);
  const [bookings, setBookings] = useState(BOOKINGS_INIT);
  const [infos, setInfos] = useState(INFOS_INIT);
  const [refreshTick, setRefreshTick] = useState(0);

  const loadAdminData = useCallback(async (authToken) => {
    const activeToken = authToken || token;
    if (!activeToken) return;
    try {
      const [tRes, bRes, aRes] = await Promise.all([
        adminApi.getTicketTypes(activeToken),
        adminApi.getBookings(activeToken),
        adminApi.getAnnouncements(activeToken),
      ]);
      if (Array.isArray(tRes?.ticketTypes)) setTickets(tRes.ticketTypes);
      if (Array.isArray(bRes?.bookings)) setBookings(bRes.bookings);
      if (Array.isArray(aRes?.announcements)) setInfos(aRes.announcements);
    } catch {
      // Abaikan jika gagal memuat ulang
    }
  }, [token]);

  useEffect(() => {
    const stored = tokenStorage.getAdmin();
    if (!stored) return;
    let cancelled = false;
    (async () => {
      try {
        const me = await adminApi.me(stored);
        if (cancelled) return;
        if (me?.user?.role === 'admin') {
          setToken(stored);
          setLoggedIn(true);
          if (typeof window !== 'undefined') {
            const initialPage = getInitialAdminPage();
            const hash = initialPage === 'dashboard' ? '#admin' : `#admin/${initialPage}`;
            window.history.replaceState({ app: 'lawang-sewu-admin', page: initialPage }, '', hash);
          }
          await loadAdminData(stored);
        } else {
          tokenStorage.clearAdmin();
          setToken('');
        }
      } catch {
        if (!cancelled) {
          tokenStorage.clearAdmin();
          setToken('');
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [loadAdminData]);

  useEffect(() => {
    if (!loggedIn) return undefined;
    const onPopState = (ev) => {
      if (ev.state?.app === 'lawang-sewu-admin' && ADMIN_PAGES.includes(ev.state.page)) {
        setPage(ev.state.page);
        if (token) {
          loadAdminData(token);
          setRefreshTick((t) => t + 1);
        }
      } else if (ev.state?.app === 'lawang-sewu-visitor') {
        return;
      } else if (typeof window !== 'undefined' && window.location.hash.startsWith('#admin')) {
        setPage(getInitialAdminPage());
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [loggedIn, token, loadAdminData]);

  const handleLogin = async (newToken) => {
    setToken(newToken);
    setLoggedIn(true);
    setPage('dashboard');
    if (typeof window !== 'undefined') {
      window.history.replaceState({ app: 'lawang-sewu-admin', page: 'dashboard' }, '', '#admin');
    }
    await loadAdminData(newToken);
  };

  const handleNavigate = (nextPage) => {
    if (nextPage !== page && typeof window !== 'undefined') {
      const hash = nextPage === 'dashboard' ? '#admin' : `#admin/${nextPage}`;
      window.history.pushState({ app: 'lawang-sewu-admin', page: nextPage }, '', hash);
    }
    setPage(nextPage);
    if (token) {
      loadAdminData(token);
      setRefreshTick((t) => t + 1);
    }
  };

  if (!loggedIn) {
    return <AdminLogin onLogin={handleLogin} onBack={onExit} />;
  }

  const logout = async () => {
    if (token) {
      try {
        await adminApi.logout(token);
      } catch {
        // Abaikan error logout server
      }
    }
    tokenStorage.clearAdmin();
    setToken('');
    setLoggedIn(false);
    setPage('dashboard');
    if (typeof window !== 'undefined') {
      window.history.replaceState({ app: 'lawang-sewu-admin', page: 'dashboard' }, '', '#admin');
    }
  };

  return (
    <AdminShell page={page} onNavigate={handleNavigate} onLogout={logout}>
      {page === 'dashboard' && <DashboardPage onNavigate={handleNavigate} token={token} refreshTick={refreshTick} />}
      {page === 'tiket' && <TicketsPage tickets={tickets} setTickets={setTickets} token={token} />}
      {page === 'pemesanan' && (
        <BookingsPage
          bookings={bookings}
          setBookings={setBookings}
          token={token}
          onRefresh={() => setRefreshTick((t) => t + 1)}
        />
      )}
      {page === 'scan' && (
        <ScanPage
          bookings={bookings}
          setBookings={setBookings}
          token={token}
          onRefresh={() => setRefreshTick((t) => t + 1)}
        />
      )}
      {page === 'informasi' && <InfoPage infos={infos} setInfos={setInfos} token={token} />}
    </AdminShell>
  );
}