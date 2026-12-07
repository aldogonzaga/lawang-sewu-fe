import React, { useState, useMemo } from 'react';
import heroImage from './assets/hero.webp';
import museumCutout from './assets/museum-cutout.png';
import museumPhoto from './assets/museum-photo.jpg';
import loginHeroBackground from './assets/login-hero-bg.png';
import museumLogo from './assets/museum-logo.png';
import { TopRightCloudOrnament, LoginCloudCornerWeb } from './Ornaments';
import AdminApp from './AdminApp';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  ArrowLeft,
  ArrowRight,
  LogOut,
  Calendar,
  Clock,
  MapPin,
  Ticket,
  Home,
  ArrowDownCircle,
  Landmark,
  CheckCircle2,
  XCircle,
  Download,
  ChevronDown,
  ChevronUp,
  Minus,
  Plus,
  Crown,
  GraduationCap,
  QrCode,
  Sparkles,
  X,
  Info,
  Hourglass,
  RotateCw,
} from 'lucide-react';

// ============================================================================
// KONSTANTA DATA & HELPER
// ============================================================================
const formatRupiah = (amount) => {
  return `Rp ${Number(amount || 0).toLocaleString('id-ID')}`;
};

const TICKET_OPTIONS = [
  {
    id: 'reguler',
    name: 'Tiket Reguler',
    ribbonLabel: 'REGULAR',
    subtitle: 'Untuk umum',
    price: 20000,
    shortDesc: 'Akses masuk reguler seluruh area museum umum.',
    fullDesc:
      'Tiket masuk standar untuk pengunjung umum. Berlaku untuk satu orang pada tanggal dan jam kunjungan yang dipilih (08.00 - 16.00 WIB). Tunjukkan QR Code kepada petugas di pintu masuk.',
  },
  {
    id: 'vip',
    name: 'Tiket VIP',
    ribbonLabel: 'VIP',
    subtitle: 'Akses prioritas & pemandu eksklusif',
    price: 50000,
    shortDesc: 'Jalur masuk prioritas dan pemandu sejarah eksklusif.',
    fullDesc:
      'Pengalaman kunjungan premium dengan jalur masuk prioritas dan pendampingan pemandu eksklusif. Berlaku untuk satu orang pada tanggal dan jam kunjungan yang dipilih. Tunjukkan QR Code kepada petugas di pintu masuk.',
  },
  {
    id: 'pelajar',
    name: 'Tiket Pelajar',
    ribbonLabel: 'PELAJAR',
    subtitle: 'Dengan kartu pelajar / mahasiswa',
    price: 10000,
    shortDesc: 'Tarif khusus pelajar & mahasiswa aktif dengan kartu identitas.',
    fullDesc:
      'Tiket khusus pelajar dan mahasiswa aktif. Wajib menunjukkan kartu pelajar atau KTM yang masih berlaku saat masuk, dengan nama yang sesuai data pemesanan. Jika tidak dapat menunjukkan kartu, pengunjung membayar selisih harga dengan tiket reguler. Satu tiket berlaku untuk satu orang.',
  },
];

const INITIAL_TICKETS = [
  {
    id: 'TKT-101',
    code: 'LW-20251127-001',
    museum: 'Museum Lawang Sewu',
    date: '27 November 2026',
    time: '08.00 - 16.00 WIB',
    status: 'Unused',
    price: 25000,
    variant: 'reguler',
    qty: 1,
    paymentMethod: 'E-Wallet',
    locked: false,
  },
  {
    id: 'TKT-102',
    code: 'LW-20261120-002',
    museum: 'Museum Lawang Sewu',
    date: '20 November 2026',
    time: '07.00 - 16.00 WIB',
    status: 'Used',
    price: 25000,
    variant: 'reguler',
    qty: 1,
    paymentMethod: 'Transfer Bank',
    locked: true,
  },
  {
    id: 'TKT-103',
    code: 'LW-20251118-003',
    museum: 'Museum Lawang Sewu',
    date: '18 November 2025',
    time: '08.00 - 16.00 WIB',
    status: 'Expired',
    price: 25000,
    variant: 'vip',
    qty: 1,
    paymentMethod: 'QRIS',
    locked: true,
  },
  {
    id: 'TKT-104',
    code: 'LW-20251113-004',
    museum: 'Museum Lawang Sewu',
    date: '13 November 2025',
    time: '08.00 - 16.00 WIB',
    status: 'Expired',
    price: 25000,
    variant: 'pelajar',
    qty: 1,
    paymentMethod: 'E-Wallet',
    locked: true,
  },
];

const ABOUT_BUILDINGS = {
  gedungA: {
    tabLabel: 'Gedung A',
    title: 'Gedung A',
    summary: 'Gedung utama dan paling megah.',
    detail:
      'Bangunan ikonik dengan menara kembar dan jendela kaca patri yang menggambarkan kemegahan arsitektur Lawang Sewu.',
    tags: ['Kaca patri', 'Tangga megah', 'Menara air'],
    topBarColor: '#D6C499',
    bottomBarColor: '#818A6E',
    hasGalleryInterior: false,
  },
  gedungB: {
    tabLabel: 'Gedung B',
    title: 'Gedung B',
    summary: 'Ruang pameran sejarah',
    detail:
      'Memamerkan koleksi dan cerita tentang perkeretaapian serta perjalanan bangunan dari masa ke masa.',
    tags: ['Koleksi kereta api', 'Foto lama', 'Dokumen'],
    topBarColor: '#C9B79C',
    bottomBarColor: '#6D7A63',
    hasGalleryInterior: true,
  },
  gedungCD: {
    tabLabel: 'Gedung C & D',
    title: 'Gedung C & D',
    summary: 'Lorong dan ruang terbuka',
    detail:
      'Lorong panjang dengan deretan pintu tinggi yang cocok untuk berfoto dan menikmati arsitektur kolonial.',
    tags: ['Lorong pintu', 'Spot foto', 'Halaman dalam'],
    topBarColor: '#D6C499',
    bottomBarColor: '#818A6E',
    hasGalleryInterior: false,
  },
  bawahTanah: {
    tabLabel: 'Ruang Bawah Tanah',
    title: 'Ruang bawah tanah',
    summary: 'Tur dengan pemandu',
    detail:
      'Area di bawah gedung yang punya kisah tersendiri. Dibuka sesuai jadwal dan kondisi, tanyakan petugas dulu.',
    tags: ['Dengan pemandu', 'Sesuai jadwal'],
    topBarColor: '#D6C499',
    bottomBarColor: '#818A6E',
    hasGalleryInterior: false,
  },
};

// ============================================================================
// KOMPONEN LOGO, ILUSTRASI AWAN & THUMBNAIL PENDUKUNG
// ============================================================================
function MuseumLawangSewuLogo({ compact = false }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div className="w-9 h-9 rounded-xl bg-[#1B3B2B] text-[#FAF4E8] flex items-center justify-center shadow-2xs shrink-0">
        <Landmark className="w-5 h-5" />
      </div>
      <div className="leading-tight">
        <div
          className={`${compact ? 'text-sm sm:text-base' : 'text-base'} font-bold text-[#18211C]`}
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          Museum Lawang Sewu
        </div>
        <div className="inline-block mt-0.5 px-1.5 py-0.5 rounded bg-[#E7C66E] text-[#18211C] text-[8.5px] font-extrabold tracking-wider uppercase">
          TICKET RESERVATION
        </div>
      </div>
    </div>
  );
}

function MuseumHeaderLogoMobile() {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <img
        src={museumLogo}
        alt="Logo Museum Lawang Sewu"
        className="w-[64px] md:w-[74px] lg:w-[84px] h-auto object-contain shrink-0"
      />
      <div className="leading-tight">
        <div
          className="text-[14px] md:text-[15.5px] lg:text-[17px] font-bold text-[#3A2F18]"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          Museum
          <br />
          Lawang Sewu
        </div>
        <div className="inline-block mt-1 px-2 py-0.5 rounded bg-[#E6D3A0] text-[#5B4A2A] text-[8px] md:text-[9px] lg:text-[9.5px] font-semibold tracking-wide">
          Ticket Reservation
        </div>
      </div>
    </div>
  );
}

function WelcomeScreen({ onLogin, onRegister }) {
  return (
    <>
      {/* ===================== MOBILE (< 768px) ===================== */}
      <div className="md:hidden relative flex flex-col h-dvh w-full overflow-hidden bg-[#FFF5DC] text-[#18211C]">
        <div className="relative flex-1 min-h-0">
          <TopRightCloudOrnament className="absolute -top-2 -right-4 z-10" />
          <TopRightCloudOrnament className="absolute top-[22%] -left-12 -scale-x-100 opacity-80 z-0" />

          <div className="absolute inset-x-0 top-0 z-20 flex justify-center pt-8">
            <img
              src={museumLogo}
              alt="Museum Lawang Sewu — Ticket Reservation"
              className="w-[140px] sm:w-[170px] h-auto object-contain drop-shadow-sm"
            />
          </div>

          <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
            <svg viewBox="0 0 400 360" aria-hidden="true" className="absolute right-[-18%] bottom-[6%] w-[100%]">
              <g fill="#C3D8EE">
                <circle cx="260" cy="150" r="90" />
                <circle cx="180" cy="205" r="80" />
                <circle cx="330" cy="235" r="66" />
                <circle cx="110" cy="255" r="58" />
                <circle cx="235" cy="275" r="80" />
              </g>
              <g fill="#F4F8FC">
                <circle cx="262" cy="153" r="80" />
                <circle cx="182" cy="208" r="70" />
                <circle cx="332" cy="238" r="56" />
                <circle cx="112" cy="258" r="48" />
                <circle cx="237" cy="278" r="70" />
              </g>
            </svg>
            <div className="absolute left-[-30%] bottom-0 w-[70%] aspect-[2/1] rounded-[100%] bg-[#2E5340]" />
            <img
              src={museumCutout}
              alt="Museum Lawang Sewu"
              className="absolute bottom-0 right-[-6%] w-[104%] max-w-none h-auto select-none"
            />
          </div>
        </div>

        <div className="relative z-30 -mt-6 bg-white rounded-t-[32px] px-8 pt-7 pb-10 shadow-[0_-6px_20px_rgba(0,0,0,0.06)]">
          <div className="mx-auto w-full max-w-[320px] space-y-3">
            <button
              type="button"
              onClick={onLogin}
              className="w-full h-11 rounded-full bg-[#1B3B2B] hover:bg-[#132B1F] active:scale-[0.99] text-[#FAF4E8] font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <span>Masuk</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onRegister}
              className="w-full h-11 rounded-full bg-white hover:bg-[#FCF9F2] active:scale-[0.99] border border-[#B9B2A0] text-[#18211C] font-semibold text-sm inline-flex items-center justify-center transition-all cursor-pointer"
            >
              Daftar
            </button>
          </div>
        </div>
      </div>

      {/* ===================== IPAD & DESKTOP (>= 768px) ===================== */}
      <div className="hidden md:flex flex-col h-dvh w-full overflow-hidden bg-[#FFF5DC] text-[#18211C] relative">
        {/* Awan krem */}
        <TopRightCloudOrnament sizeClass="w-[22vw] max-w-[330px] h-auto" className="absolute -top-2 -right-4 z-10" />
        <TopRightCloudOrnament
          sizeClass="w-[24vw] max-w-[380px] h-auto"
          className="absolute top-[22%] -left-[3%] -scale-x-100 opacity-90 z-0"
        />

        {/* Logo */}
        <div className="relative z-20 shrink-0 flex justify-center pt-6 md:pt-7 lg:pt-8">
          <img
            src={museumLogo}
            alt="Museum Lawang Sewu — Ticket Reservation"
            className="w-[clamp(180px,22vw,300px)] h-auto object-contain drop-shadow-sm"
          />
        </div>

        {/* Panggung ilustrasi museum: gedung selalu di pojok kanan bawah di semua resolusi */}
        <div className="relative flex-1 min-h-0 w-full pointer-events-none overflow-hidden">
          <svg
            viewBox="0 0 400 360"
            aria-hidden="true"
            className="absolute z-0 right-[-2%] bottom-[4%] w-[52%] md:w-[44%] lg:w-[38%] max-w-[580px]"
          >
            <g fill="#C3D8EE">
              <circle cx="260" cy="150" r="90" />
              <circle cx="180" cy="205" r="80" />
              <circle cx="330" cy="235" r="66" />
              <circle cx="235" cy="275" r="80" />
            </g>
            <g fill="#F4F8FC">
              <circle cx="262" cy="153" r="80" />
              <circle cx="182" cy="208" r="70" />
              <circle cx="332" cy="238" r="56" />
              <circle cx="237" cy="278" r="70" />
            </g>
          </svg>
          <svg
            viewBox="0 0 400 360"
            aria-hidden="true"
            className="absolute z-0 left-[-4%] bottom-[2%] w-[28%] md:w-[24%] max-w-[380px]"
          >
            <g fill="#C3D8EE">
              <circle cx="130" cy="250" r="80" />
              <circle cx="230" cy="280" r="70" />
              <circle cx="60" cy="290" r="60" />
            </g>
            <g fill="#F4F8FC">
              <circle cx="132" cy="253" r="70" />
              <circle cx="232" cy="283" r="60" />
              <circle cx="62" cy="293" r="50" />
            </g>
          </svg>

          <img
            src={museumCutout}
            alt="Museum Lawang Sewu"
            className="absolute bottom-0 right-0 z-10 h-[92%] max-h-[720px] w-auto max-w-[90%] object-contain object-right-bottom select-none"
          />
        </div>

        {/* Lembar putih bawah + tombol aksi */}
        <div className="relative z-30 shrink-0 -mt-5 bg-white rounded-t-[32px] px-8 py-5 md:py-6 shadow-[0_-6px_20px_rgba(0,0,0,0.06)]">
          <div className="mx-auto w-full max-w-[440px] flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={onLogin}
              className="flex-1 h-12 rounded-full bg-[#1B3B2B] hover:bg-[#132B1F] active:scale-[0.99] text-[#FAF4E8] font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <span>Masuk</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onRegister}
              className="flex-1 h-12 rounded-full bg-white hover:bg-[#FCF9F2] active:scale-[0.99] border border-[#B9B2A0] text-[#18211C] font-semibold text-sm inline-flex items-center justify-center transition-all cursor-pointer"
            >
              Daftar
            </button>
          </div>
        </div>
      </div>
    </>
  );
}


function MegamendungTile({ svgClassName = '' }) {
  return (
    <svg
      viewBox="0 0 440 130"
      preserveAspectRatio="xMidYMax slice"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={svgClassName}
      aria-hidden="true"
    >
      <defs>
        <clipPath id="mm-hill">
          <path d="M0 46C26 38 56 34 86 38C136 44 188 64 232 88C262 104 284 108 300 108L440 108V130H0Z" />
        </clipPath>
        <clipPath id="mm-right-cloud">
          <path d="M268 100C286 94 300 90 312 78C324 64 348 56 372 58C392 36 428 36 440 52V112L296 114C284 110 274 106 268 100Z" />
        </clipPath>
      </defs>

      {/* Bukit hijau tua + gumpalan awan di kiri */}
      <path
        d="M0 46C26 38 56 34 86 38C136 44 188 64 232 88C262 104 284 108 300 108L440 108V130H0Z"
        fill="#16372A"
      />
      <g clipPath="url(#mm-hill)">
        <circle cx="64" cy="66" r="28" fill="#5F806D" />
        <circle cx="138" cy="74" r="27" fill="#587A66" />
        <circle cx="14" cy="92" r="20" fill="#4C705C" />
        <circle cx="190" cy="96" r="36" fill="#3F6450" />
        <circle cx="236" cy="112" r="30" fill="#5F806D" />
        <circle cx="92" cy="102" r="34" fill="#1E4533" />
        <g stroke="#3D5D49" strokeWidth="2" strokeLinecap="round">
          <path d="M104 118C108 104 98 94 86 96C74 98 70 112 78 120C84 126 94 122 94 114C94 108 86 108 85 113" />
          <path d="M60 126C60 118 54 114 48 116" />
        </g>
        <path d="M0 120H440V130H0Z" fill="#16372A" />
      </g>

      {/* Awan besar di kanan dengan pilinan krem */}
      <path
        d="M268 100C286 94 300 90 312 78C324 64 348 56 372 58C392 36 428 36 440 52V112L296 114C284 110 274 106 268 100Z"
        fill="#5F806D"
      />
      <g clipPath="url(#mm-right-cloud)">
        <circle cx="404" cy="78" r="38" fill="#4C6F5C" />
        <circle cx="330" cy="96" r="26" fill="#6D8A78" />
      </g>
      <path
        d="M268 100C286 94 300 90 312 78C324 64 348 56 372 58C392 36 428 36 440 52"
        stroke="#A9BCA7"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M276 100C292 95 304 91 316 80C328 68 350 62 372 64C392 44 424 44 440 58"
        stroke="#86A08F"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M408 104C416 88 404 72 388 76C374 80 372 98 384 102C394 106 402 98 398 92C395 88 388 90 389 94"
        stroke="#E4DDB8"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path d="M440 80C392 100 346 112 300 116V130H440Z" fill="#16372A" />
    </svg>
  );
}

function BottomMegamendungOrnament({ className = '' }) {
  return (
    <div className={className}>
      <div className="flex h-full w-full overflow-hidden">
        <MegamendungTile svgClassName="h-full w-full md:w-auto md:shrink-0" />
        {[1, 2, 3, 4, 5].map((n) => (
          <MegamendungTile
            key={n}
            svgClassName={`hidden md:block h-full w-auto shrink-0 ${n % 2 === 1 ? '-scale-x-100' : ''}`}
          />
        ))}
      </div>
    </div>
  );
}


/* ---------- Riwayat tiket: komponen bersama (mobile modal & web) ---------- */
function ticketStatusMeta(status) {
  switch (status) {
    case 'Unused':
    case 'Selesai':
      return { label: 'Unused', cls: 'bg-[#B2DB7C] text-white' };
    case 'Used':
      return { label: 'Used', cls: 'bg-[#DA5555] text-white' };
    case 'Batal':
      return { label: 'Batal', cls: 'bg-[#DA5555] text-white' };
    case 'Menunggu':
      return { label: 'Menunggu', cls: 'bg-[#F0AD4E] text-white' };
    default:
      return { label: status || 'Expired', cls: 'bg-[#858585] text-white' };
  }
}

function isTicketLocked(ticket) {
  return (
    Boolean(ticket?.locked) ||
    ['Used', 'Expired', 'Batal'].includes(ticket?.status)
  );
}

function TicketHistoryRow({ item, onOpen }) {
  const meta = ticketStatusMeta(item.status);
  const startTime = String(item.time || '').split(' - ')[0];
  const isVip = item.variant === 'vip';
  const TypeIcon = isVip ? Crown : item.variant === 'pelajar' ? GraduationCap : Ticket;
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onOpen(item)}
      onKeyDown={(ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          onOpen(item);
        }
      }}
      className={`relative rounded-xl border px-2.5 py-3 md:px-5 md:py-4 flex items-center gap-1.5 md:gap-4 lg:gap-5 shadow-[0_2px_5px_rgba(0,0,0,0.22)] hover:shadow-[0_3px_9px_rgba(0,0,0,0.28)] transition-shadow cursor-pointer ${
        isVip ? 'border-[#E0C25A] bg-[#FBF0C9]' : 'border-[#8C8C8C] bg-white'
      }`}
    >
      <img
        src={heroImage}
        alt="Museum Lawang Sewu"
        className="w-12 h-9 md:w-20 md:h-14 lg:w-24 lg:h-16 rounded-lg md:rounded-xl object-cover shrink-0"
      />
      <div className="flex-1 min-w-0 space-y-1">
        <div className="flex items-start gap-1.5 text-[10px] md:text-sm lg:text-base font-bold text-[#18211C] leading-tight">
          <TypeIcon
            className={`w-3 h-3 md:w-4 md:h-4 shrink-0 mt-px ${
              isVip ? 'text-[#D9A91F] fill-[#F3D36B]' : 'text-[#18211C]'
            }`}
            aria-label={isVip ? 'Tiket VIP' : item.variant === 'pelajar' ? 'Tiket Pelajar' : 'Tiket Reguler'}
          />
          <span>{item.museum}</span>
        </div>
        <div className="flex items-center gap-1.5 text-[9.5px] md:text-xs lg:text-sm text-[#3F3A2E]">
          <Calendar className="w-3 h-3 md:w-3.5 md:h-3.5 lg:w-4 lg:h-4 shrink-0" />
          <span>{item.date}</span>
        </div>
        <div className="flex items-center gap-1.5 text-[9.5px] md:text-xs lg:text-sm text-[#3F3A2E]">
          <Clock className="w-3 h-3 md:w-3.5 md:h-3.5 lg:w-4 lg:h-4 shrink-0" />
          <span>{startTime} WIB</span>
        </div>
      </div>
      <div className="flex flex-col items-center gap-1 shrink-0">
        <span
          className={`min-w-[52px] md:min-w-[78px] lg:min-w-[88px] text-center px-2 py-1 rounded-full text-[9px] md:text-[11px] lg:text-xs font-semibold ${meta.cls}`}
        >
          {meta.label}
        </span>
        <span className="text-[10.5px] md:text-sm lg:text-base font-extrabold text-[#18211C]">
          {formatRupiah(item.price)}
        </span>
      </div>
      <div className="shrink-0 inline-flex items-center gap-0.5 md:gap-1 text-[9px] md:text-xs lg:text-sm font-medium text-[#18211C]">
        <span>Lihat Detail</span>
        <ArrowRight className="w-3 h-3 md:w-4 md:h-4" />
      </div>
    </div>
  );
}

function HistoryPagination({ page, totalPages, onChange }) {
  const count = Math.max(3, totalPages);
  return (
    <div className="flex items-center gap-2">
      {Array.from({ length: count }, (_, idx) => idx + 1).map((pageNum) => (
        <button
          key={pageNum}
          type="button"
          onClick={() => onChange(Math.min(totalPages, Math.max(1, pageNum)))}
          className={`w-7 h-7 md:w-9 md:h-9 rounded-md md:rounded-lg text-xs md:text-sm font-semibold text-[#4B4B4B] border border-[#A39A84] shadow-[0_2px_3px_rgba(0,0,0,0.28)] cursor-pointer ${
            page === pageNum ? 'bg-[#D9CDAE]' : 'bg-[#F6EBCF]'
          }`}
        >
          {pageNum}
        </button>
      ))}
      <button
        type="button"
        onClick={() => onChange(page < totalPages ? page + 1 : 1)}
        aria-label="Halaman berikutnya"
        className="w-8 h-7 md:w-9 md:h-9 flex items-center justify-center text-[#666] hover:text-[#18211C] cursor-pointer"
      >
        <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
      </button>
    </div>
  );
}

function MiniLawangSewuThumb() {
  return (
    <div
      className="rounded-xl overflow-hidden border border-[#D4C7AF] shrink-0"
      style={{ width: 48, height: 48, minWidth: 48, minHeight: 48, padding: 0, lineHeight: 0 }}
    >
      <img
        src={heroImage}
        alt="Museum Lawang Sewu"
        className="block"
        style={{ width: '100%', height: '100%', minWidth: '100%', minHeight: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block', padding: 0, margin: 0, verticalAlign: 'top' }}
      />
    </div>
  );
}

function ResultTicketThumb() {
  return (
    <div className="w-[84px] h-[56px] rounded-lg overflow-hidden border border-[#D4C7AF] shrink-0 leading-none">
      <img
        src={heroImage}
        alt="Museum Lawang Sewu"
        className="block w-full h-full object-cover object-center"
      />
    </div>
  );
}

function LawangSewuFacadeScene({ variant = 'hero-desktop' }) {
  const isHero = variant === 'hero-desktop' || variant === 'hero-mobile';
  return (
    <svg
      viewBox="0 0 1120 420"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      className="w-full h-full"
    >
      <defs>
        <linearGradient id={`sky-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E74C9" />
          <stop offset="55%" stopColor="#5CA4E3" />
          <stop offset="100%" stopColor="#B9D9F4" />
        </linearGradient>
        <linearGradient id={`hero-shade-${variant}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1B3B2B" stopOpacity="0" />
          <stop offset="48%" stopColor="#1B3B2B" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#132D20" stopOpacity="0.93" />
        </linearGradient>
      </defs>

      {/* Langit Biru Cerah */}
      <rect width="1120" height="420" fill={`url(#sky-${variant})`} />

      {/* Awan Putih Lembut */}
      <g fill="#FFFFFF" fillOpacity="0.58">
        <ellipse cx="145" cy="72" rx="78" ry="22" />
        <ellipse cx="195" cy="64" rx="54" ry="20" />
        <ellipse cx="430" cy="54" rx="88" ry="20" />
        <ellipse cx="485" cy="48" rx="58" ry="18" />
        <ellipse cx="945" cy="86" rx="115" ry="28" />
        <ellipse cx="890" cy="96" rx="75" ry="22" />
      </g>

      {/* Sayap Kiri Jauh */}
      <g>
        <polygon points="185,252 285,212 315,252" fill="#A94B31" />
        <rect x="190" y="252" width="120" height="106" fill="#EDE6D8" stroke="#7A6D5D" strokeWidth="1.2" />
        {[204, 224, 244, 264, 284].map((wx) => (
          <g key={`lw-${wx}`}>
            <rect x={wx} y="264" width="11" height="22" rx="5" fill="#463E36" />
            <rect x={wx} y="302" width="11" height="32" rx="5" fill="#3D362F" />
          </g>
        ))}
      </g>

      {/* Sayap Kanan Panjang Bertingkat (Ciri Khas Foto Lawang Sewu) */}
      <g>
        {/* Atap Genteng Merah Bata Bertingkat */}
        <polygon points="688,184 958,214 1085,244 688,244" fill="#A3442A" stroke="#6D2B1A" strokeWidth="1.2" />
        <polygon points="712,174 845,192 845,204 712,190" fill="#8E3922" />
        {/* Dormer / Jendela Atap */}
        {[728, 760, 868, 900].map((dx) => (
          <g key={`dormer-${dx}`}>
            <rect x={dx} y="194" width="22" height="16" fill="#F5EFE3" stroke="#6E6152" strokeWidth="1" />
            <rect x={dx + 4} y="198" width="5" height="9" fill="#3B342D" />
            <rect x={dx + 13} y="198" width="5" height="9" fill="#3B342D" />
          </g>
        ))}
        {/* Dinding Lantai 2 & Lantai 1 Sayap Kanan */}
        <rect x="692" y="244" width="388" height="114" fill="#F4EDE0" stroke="#7A6D5D" strokeWidth="1.3" />
        <line x1="692" y1="298" x2="1080" y2="298" stroke="#8C7E6C" strokeWidth="2.5" />
        {/* Kolom & Lengkungan Lantai 2 */}
        {[706, 738, 770, 802, 834, 866, 898, 930, 962, 994, 1026, 1054].map((rx) => (
          <g key={`rw-${rx}`}>
            <rect x={rx} y="253" width="16" height="36" fill="#3F3830" />
            <rect x={rx + 18} y="250" width="10" height="46" fill="#FAF6EE" />
            <path d={`M${rx} 358V322C${rx} 312 ${rx + 18} 312 ${rx + 18} 322V358H${rx}Z`} fill="#362F28" />
          </g>
        ))}
        {/* Lis Kuning Bawah Bangunan */}
        <rect x="692" y="349" width="388" height="9" fill="#D5A638" />
      </g>

      {/* Menara Kembar Kiri */}
      <g>
        {/* Puncak Kubah Merah Bata & Salib Penunjuk Angin */}
        <line x1="352" y1="82" x2="352" y2="96" stroke="#5A4E41" strokeWidth="2" />
        <path d="M320 132C320 94 384 94 384 132H320Z" fill="#9A3F28" stroke="#5E2416" strokeWidth="1.3" />
        <path d="M342 132C342 96 362 96 362 132" stroke="#7A2F1C" strokeWidth="1.2" />
        {/* Lantern / Tingkat Atas Menara */}
        <rect x="318" y="132" width="68" height="44" fill="#F8F3E8" stroke="#756858" strokeWidth="1.3" />
        <rect x="328" y="140" width="9" height="28" rx="4" fill="#463E36" />
        <rect x="347" y="138" width="10" height="30" rx="4" fill="#463E36" />
        <rect x="367" y="140" width="9" height="28" rx="4" fill="#463E36" />
        {/* Badan Tengah Menara */}
        <rect x="312" y="176" width="80" height="58" fill="#EFE8DA" stroke="#756858" strokeWidth="1.3" />
        {[324, 336, 348, 360, 372].map((slit) => (
          <rect key={`ls-${slit}`} x={slit} y="192" width="5" height="22" fill="#4A423A" />
        ))}
        {/* Badan Bawah Menara */}
        <rect x="306" y="234" width="92" height="124" fill="#F7F1E5" stroke="#756858" strokeWidth="1.3" />
        <rect x="326" y="254" width="16" height="34" rx="7" fill="#3D362F" />
        <rect x="358" y="254" width="16" height="34" rx="7" fill="#3D362F" />
        <path d="M324 358V316C324 304 344 304 344 316V358H324Z" fill="#322C26" />
        <path d="M356 358V316C356 304 376 304 376 316V358H356Z" fill="#322C26" />
      </g>

      {/* Fasad Tengah & Gable Segitiga Lengkung */}
      <g>
        {/* Atap Piramida Belakang Gable */}
        <polygon points="462,196 512,152 572,196" fill="#A6462C" stroke="#6D2B1A" strokeWidth="1.2" />
        {/* Segitiga Gable Utama */}
        <polygon points="396,228 482,148 568,228" fill="#F6EFE2" stroke="#756858" strokeWidth="1.5" />
        <polygon points="410,228 482,162 554,228" fill="#EFE7D8" stroke="#9C8E7B" strokeWidth="1.2" />
        {/* Dinding Fasad Tengah */}
        <rect x="398" y="228" width="168" height="130" fill="#F7F1E5" stroke="#756858" strokeWidth="1.3" />
        {/* 3 Jendela Kaca Patri Besar */}
        <path d="M432 266V232C432 216 456 216 456 232V266H432Z" fill="#463E36" stroke="#8C7E6C" strokeWidth="2" />
        <path d="M468 266V228C468 212 496 212 496 228V266H468Z" fill="#463E36" stroke="#8C7E6C" strokeWidth="2" />
        <path d="M508 266V232C508 216 532 216 532 232V266H508Z" fill="#463E36" stroke="#8C7E6C" strokeWidth="2" />
        {/* Balkon Tengah */}
        <rect x="396" y="274" width="172" height="16" fill="#DDD4C3" stroke="#756858" strokeWidth="1.2" />
        {/* 3 Pintu Lengkungan Masuk Utama */}
        <path d="M418 358V312C418 296 448 296 448 312V358H418Z" fill="#2A241E" />
        <path d="M464 358V308C464 292 500 292 500 308V358H464Z" fill="#241E19" />
        <path d="M516 358V312C516 296 546 296 546 312V358H516Z" fill="#2A241E" />
        {/* Tiang Bendera Merah Putih */}
        <line x1="416" y1="176" x2="416" y2="274" stroke="#6E6152" strokeWidth="1.6" />
        <path d="M416 196C410 202 406 210 403 218L416 214V196Z" fill="#D93829" />
        <path d="M416 214L403 218C401 224 401 230 404 235L416 228V214Z" fill="#FFFFFF" />
      </g>

      {/* Menara Kembar Kanan (Lebih Tinggi & Dekat Perspektif Foto) */}
      <g>
        <line x1="640" y1="54" x2="640" y2="70" stroke="#5A4E41" strokeWidth="2.2" />
        <path d="M604 112C604 68 676 68 676 112H604Z" fill="#9A3F28" stroke="#5E2416" strokeWidth="1.4" />
        <path d="M628 112C628 70 652 70 652 112" stroke="#7A2F1C" strokeWidth="1.3" />
        {/* Lantern Atas */}
        <rect x="602" y="112" width="76" height="48" fill="#F8F3E8" stroke="#756858" strokeWidth="1.4" />
        <rect x="613" y="121" width="10" height="30" rx="4.5" fill="#463E36" />
        <rect x="634" y="119" width="12" height="32" rx="5" fill="#463E36" />
        <rect x="657" y="121" width="10" height="30" rx="4.5" fill="#463E36" />
        {/* Badan Tengah */}
        <rect x="595" y="160" width="90" height="64" fill="#EFE8DA" stroke="#756858" strokeWidth="1.4" />
        {[608, 622, 636, 650, 664].map((slit) => (
          <rect key={`rs-${slit}`} x={slit} y="178" width="6" height="24" fill="#4A423A" />
        ))}
        {/* Badan Bawah */}
        <rect x="588" y="224" width="104" height="134" fill="#F7F1E5" stroke="#756858" strokeWidth="1.4" />
        <rect x="608" y="246" width="18" height="38" rx="8" fill="#3D362F" />
        <rect x="646" y="246" width="18" height="38" rx="8" fill="#3D362F" />
        <path d="M606 358V312C606 298 630 298 630 312V358H606Z" fill="#322C26" />
        <path d="M644 358V312C644 298 668 298 668 312V358H644Z" fill="#322C26" />
      </g>

      {/* Pepohonan Rimbun Kiri, Tengah & Kanan */}
      <g>
        {/* Pohon Besar Kiri */}
        <rect x="74" y="278" width="14" height="82" fill="#4A3728" />
        <ellipse cx="82" cy="224" rx="74" ry="86" fill="#274E1E" />
        <ellipse cx="64" cy="212" rx="52" ry="62" fill="#366729" />
        <ellipse cx="105" cy="236" rx="46" ry="52" fill="#2D5A22" />
        {/* Semak & Pohon Halaman */}
        <ellipse cx="176" cy="336" rx="48" ry="28" fill="#2E5D23" />
        <ellipse cx="264" cy="326" rx="44" ry="34" fill="#346827" />
        <path d="M352 358C352 308 418 308 418 358H352Z" fill="#2A5820" />
        <circle cx="496" cy="332" r="28" fill="#4C7D2B" />
        <circle cx="576" cy="336" r="24" fill="#3F7026" />
        <circle cx="678" cy="330" r="30" fill="#5D8A2C" />
        <circle cx="748" cy="336" r="26" fill="#3E6E25" />
        <ellipse cx="975" cy="332" rx="64" ry="30" fill="#2C5821" />
        <ellipse cx="1088" cy="264" rx="58" ry="82" fill="#274E1E" />
      </g>

      {/* Pagar Besi & Pilar Putih */}
      <rect x="0" y="356" width="1120" height="22" fill="#2E4A26" />
      <line x1="0" y1="358" x2="1120" y2="358" stroke="#1E2420" strokeWidth="2.5" />
      {[84, 240, 466, 616, 754, 926, 1086].map((px) => (
        <rect key={`pillar-${px}`} x={px} y="350" width="14" height="32" fill="#E8E2D5" stroke="#8C8476" strokeWidth="1" />
      ))}

      {/* Trotoar Hitam Putih & Jalan Raya Depan */}
      <rect x="0" y="382" width="1120" height="7" fill="#EAE6DC" />
      {[0, 64, 128, 192, 256, 320, 384, 448, 512, 576, 640, 704, 768, 832, 896, 960, 1024, 1088].map(
        (kx) => (
          <rect key={`curb-${kx}`} x={kx} y="382" width="32" height="7" fill="#262927" />
        )
      )}
      <rect x="0" y="389" width="1120" height="31" fill="#68645E" />

      {/* Gradasi Gelap Hijau Tua Khusus Hero Banner agar Teks Putih Kontras */}
      {isHero && <rect width="1120" height="420" fill={`url(#hero-shade-${variant})`} />}
    </svg>
  );
}

function HeroLawangSewuArtwork({ onExplore }) {
  return (
    <div className="relative w-full h-44 rounded-2xl overflow-hidden border border-[#D4E2F0] shadow-xs select-none">
      <LawangSewuFacadeScene variant="hero-mobile" />

      <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-3">
        <div>
          <div className="text-[9.5px] font-bold tracking-[0.18em] text-[#E8D5A7] uppercase">
            SEMARANG, SEJAK 1907
          </div>
          <h2
            className="text-lg font-bold text-white leading-tight mt-0.5"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Jelajahi Sejarah di Museum Lawang Sewu
          </h2>
        </div>
        <button
          type="button"
          onClick={onExplore}
          aria-label="Jelajahi Sejarah"
          className="w-9 h-9 rounded-full bg-[#FAF4E8] text-[#1B3B2B] flex items-center justify-center shadow-md shrink-0 cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function buildQrMatrix(seedText, size = 25) {
  let seed = 0;
  for (let i = 0; i < seedText.length; i += 1) {
    seed = (seed * 31 + seedText.charCodeAt(i)) >>> 0;
  }
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const inFinder = (r, c) =>
    (r < 8 && c < 8) || (r < 8 && c >= size - 8) || (r >= size - 8 && c < 8);
  const cells = [];
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      if (!inFinder(r, c) && rand() > 0.52) cells.push([r, c]);
    }
  }
  return { size, cells };
}

function QrCodeGraphic({ locked = false, label = 'LW-TICKET' }) {
  const { size, cells } = useMemo(() => buildQrMatrix(label), [label]);
  const finders = [
    [0, 0],
    [0, size - 7],
    [size - 7, 0],
  ];
  return (
    <div className="relative mx-auto w-[168px] h-[168px] rounded-2xl bg-white border border-[#E4D7BE] p-3 shadow-[0_6px_18px_rgba(27,59,43,0.12)] overflow-hidden">
      <svg
        viewBox={`-1 -1 ${size + 2} ${size + 2}`}
        className={`w-full h-full transition-all ${locked ? 'blur-[4px] opacity-70' : ''}`}
        shapeRendering="crispEdges"
        role="img"
        aria-label={locked ? 'QR Code terkunci' : 'QR Code tiket'}
      >
        {cells.map(([r, c]) => (
          <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#111" />
        ))}
        {finders.map(([r, c]) => (
          <g key={`f-${r}-${c}`}>
            <rect x={c} y={r} width="7" height="7" fill="#111" />
            <rect x={c + 1} y={r + 1} width="5" height="5" fill="#fff" />
            <rect x={c + 2} y={r + 2} width="3" height="3" fill="#111" />
          </g>
        ))}
      </svg>

      {locked && (
        <div className="absolute inset-0 flex flex-col items-center justify-center px-2 text-center bg-white/20">
          <span className="text-[11px] font-bold text-[#18211C] mb-1.5">Tiket Sudah ke scan</span>
          <Lock className="w-12 h-12 text-[#111] stroke-[2.2]" />
        </div>
      )}
      <span className="sr-only">{label}</span>
    </div>
  );
}

// ============================================================================
// KOMPONEN HEADER DASHBOARD (RESPONSIF MOBILE, IPAD & WEB DESKTOP)
// ============================================================================
function DashboardHeader({ activeTab, onSelectTab, onLogout }) {
  const navItems = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'pesan', label: 'Pesan Tiket' },
    { id: 'riwayat', label: 'Riwayat' },
    { id: 'tentang', label: 'Tentang Museum' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-[#FBF1D9] md:bg-[#FAF4E8]/95 backdrop-blur-xs border-b border-[#E7DAC0] px-4 md:px-6 lg:px-10 py-3 rounded-b-3xl md:rounded-none shadow-[0_6px_14px_rgba(60,45,20,0.14)] md:shadow-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 md:gap-4">
        <button
          type="button"
          onClick={() => onSelectTab('beranda')}
          className="text-left cursor-pointer shrink-0"
        >
          <MuseumHeaderLogoMobile />
        </button>

        {/* Navigasi Tengah Khusus iPad & Web Desktop */}
        <nav className="hidden md:flex items-center gap-1.5 lg:gap-2">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`px-3.5 lg:px-4 py-2 rounded-full text-xs lg:text-[13px] font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#1B3B2B] text-[#FAF4E8] shadow-2xs'
                    : 'text-[#3F4541] hover:bg-[#EFE4CE] hover:text-[#18211C]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onLogout}
          aria-label="Keluar dari akun"
          title="Keluar"
          className="w-10 h-10 rounded-xl hover:bg-[#EFE4CE] active:scale-95 text-[#18211C] flex items-center justify-center transition-all cursor-pointer shrink-0"
        >
          <LogOut className="w-5 h-5 stroke-[2.2]" />
        </button>
      </div>
    </header>
  );
}

// ============================================================================
// KOMPONEN FOOTER WEB IPAD & DESKTOP
// ============================================================================
function DesktopWebFooter({ flush = false }) {
  return (
    <footer
      className={`hidden md:block bg-[#1B3B2B] text-[#FAF4E8] ${flush ? 'mt-0' : 'mt-12'} border-t border-[#132B1F]`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8 lg:py-9">
        <div className="grid grid-cols-12 gap-6 lg:gap-8 pb-7 border-b border-[#FAF4E8]/15">
          <div className="col-span-5 space-y-1.5">
            <h3
              className="text-lg lg:text-xl font-bold text-[#FAF4E8]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Museum Lawang Sewu
            </h3>
            <p className="text-xs text-[#FAF4E8]/75">
              Warisan berharga Kota Semarang sejak 1907.
            </p>
          </div>

          <div className="col-span-4 space-y-1 text-xs">
            <div className="font-bold text-[#FAF4E8]">Jam Operasional</div>
            <div className="text-[#FAF4E8]/80">Setiap hari, 08.00 - 16.00 WIB</div>
          </div>

          <div className="col-span-3 space-y-1 text-xs">
            <div className="font-bold text-[#FAF4E8]">Alamat</div>
            <div className="text-[#FAF4E8]/80">Jl. Pemuda No. 148, Semarang, Jawa Tengah</div>
          </div>
        </div>

        <div className="pt-5 text-center text-[11px] text-[#FAF4E8]/65">
          © 2026 Museum Lawang Sewu
        </div>
      </div>
    </footer>
  );
}

// ============================================================================
// KOMPONEN UTAMA APLIKASI
// ============================================================================
export default function App() {
  // Status autentikasi & navigasi halaman
  const [view, setView] = useState('welcome'); // 'welcome' | 'login' | 'register' | 'dashboard'
  const [activeUser, setActiveUser] = useState({
    name: 'Pengunjung Lawang Sewu',
    email: 'pengunjung@lawangsewu.id',
  });

  // Form Login & Register
  const [loginData, setLoginData] = useState({ identifier: '', password: '', remember: false });
  const [registerData, setRegisterData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successToast, setSuccessToast] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Modal Lupa Password
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotMessage, setForgotMessage] = useState('');

  // Navigasi tab utama dashboard
  // Mode admin: dibuka lewat tautan di halaman login atau alamat #admin
  const [adminMode, setAdminMode] = useState(
    () => typeof window !== 'undefined' && window.location.hash === '#admin'
  );
  const [activeTab, setActiveTab] = useState('beranda'); // 'beranda' | 'pesan' | 'riwayat' | 'tentang'
  const [aboutBuildingKey, setAboutBuildingKey] = useState('gedungA');
  const [showMaintenanceBanner, setShowMaintenanceBanner] = useState(true);
  const [showDescriptionAccordion, setShowDescriptionAccordion] = useState(true);

  // Form Pemesanan Tiket
  const [bookingForm, setBookingForm] = useState({
    date: '2026-11-27',
    paymentMethod: 'E-Wallet',
    ticketType: 'reguler',
    qty: 1,
  });

  // Alur Pembayaran, Hasil Pembayaran, E-Tiket & Unduhan
  const [showPaymentScreen, setShowPaymentScreen] = useState(false);
  const [simulatePaymentOutcome, setSimulatePaymentOutcome] = useState('success'); // 'success' | 'failed'
  const [paymentResult, setPaymentResult] = useState(null); // null | { status: 'success' | 'failed', ticket }
  const [showYourTicketScreen, setShowYourTicketScreen] = useState(false);
  const [yourTicketVariant, setYourTicketVariant] = useState('reguler'); // 'reguler' | 'vip' | 'pelajar'
  const [yourTicketLocked, setYourTicketLocked] = useState(false);
  const [activeTicketDisplay, setActiveTicketDisplay] = useState(INITIAL_TICKETS[0]);
  const [showDownloadedScreen, setShowDownloadedScreen] = useState(false);

  // Riwayat Tiket & Detail Tiket
  const [tickets, setTickets] = useState(INITIAL_TICKETS);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [historyPage, setHistoryPage] = useState(1);
  const [selectedTicketDetail, setSelectedTicketDetail] = useState(null);

  const selectedTicketOption = useMemo(
    () => TICKET_OPTIONS.find((item) => item.id === bookingForm.ticketType) || TICKET_OPTIONS[0],
    [bookingForm.ticketType]
  );

  const totalPrice = selectedTicketOption.price * bookingForm.qty;

  const formattedBookingDate = useMemo(() => {
    if (!bookingForm.date) return '27 November 2026';
    const parsed = new Date(`${bookingForm.date}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return '27 November 2026';
    return parsed.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }, [bookingForm.date]);

  const showToast = (message) => {
    setSuccessToast(message);
    setTimeout(() => {
      setSuccessToast('');
    }, 3000);
  };

  const resetBookingFlow = (targetTab = 'beranda') => {
    setShowPaymentScreen(false);
    setPaymentResult(null);
    setShowYourTicketScreen(false);
    setShowDownloadedScreen(false);
    setSelectedTicketDetail(null);
    setShowHistoryModal(false);
    setActiveTab(targetTab);
  };

  // ==========================================================================
  // HANDLER AUTENTIKASI
  // ==========================================================================
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');
    if (!loginData.identifier.trim() || !loginData.password.trim()) {
      setErrorMessage('Mohon lengkapi email/username dan password terlebih dahulu.');
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      const cleanName = loginData.identifier.includes('@')
        ? loginData.identifier.split('@')[0].replace(/[._-]/g, ' ')
        : loginData.identifier.trim();
      setActiveUser({
        name: cleanName.replace(/\b\w/g, (ch) => ch.toUpperCase()) || 'Pengunjung',
        email: loginData.identifier.includes('@')
          ? loginData.identifier.trim()
          : `${loginData.identifier.trim()}@lawangsewu.id`,
      });
      setIsLoading(false);
      resetBookingFlow('beranda');
      setView('dashboard');
      showToast('Selamat datang kembali di Museum Lawang Sewu!');
    }, 450);
  };

  const handleGoogleLogin = () => {
    setErrorMessage('');
    setIsLoading(true);
    setTimeout(() => {
      setActiveUser({
        name: 'Pengunjung Google',
        email: 'pengunjung.google@gmail.com',
      });
      setIsLoading(false);
      resetBookingFlow('beranda');
      setView('dashboard');
      showToast('Berhasil masuk menggunakan akun Google.');
    }, 400);
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');
    if (
      !registerData.name.trim() ||
      !registerData.email.trim() ||
      !registerData.password.trim() ||
      !registerData.confirmPassword.trim()
    ) {
      setErrorMessage('Semua kolom pendaftaran wajib diisi.');
      return;
    }
    if (registerData.password.length < 6) {
      setErrorMessage('Password minimal 6 karakter.');
      return;
    }
    if (registerData.password !== registerData.confirmPassword) {
      setErrorMessage('Konfirmasi password tidak cocok dengan password.');
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setActiveUser({
        name: registerData.name.trim(),
        email: registerData.email.trim(),
      });
      setIsLoading(false);
      resetBookingFlow('beranda');
      setView('dashboard');
      showToast(`Akun ${registerData.name.trim()} berhasil dibuat!`);
    }, 450);
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    if (!forgotEmail.trim()) {
      setForgotMessage('Masukkan email terdaftar Anda terlebih dahulu.');
      return;
    }
    setForgotMessage(`Tautan reset password telah dikirim ke ${forgotEmail.trim()}.`);
  };

  // ==========================================================================
  // HANDLER PEMESANAN, PEMBAYARAN, TIKET & UNDUHAN
  // ==========================================================================
  const handleProceedToPaymentScreen = (e) => {
    e.preventDefault();
    setPaymentResult(null);
    setShowYourTicketScreen(false);
    setShowDownloadedScreen(false);
    setShowPaymentScreen(true);
  };

  const handleExecutePayment = () => {
    const codeNumber = String(tickets.length + 1).padStart(3, '0');
    const createdTicket = {
      id: `TKT-${Date.now()}`,
      code: `LW-20261127-${codeNumber}`,
      museum: 'Museum Lawang Sewu',
      date: formattedBookingDate,
      time: '08.00 - 16.00 WIB',
      status: simulatePaymentOutcome === 'success' ? 'Unused' : 'Batal',
      price: totalPrice,
      variant: bookingForm.ticketType,
      qty: bookingForm.qty,
      paymentMethod: bookingForm.paymentMethod,
      locked: simulatePaymentOutcome !== 'success',
    };

    setTickets((prev) => [createdTicket, ...prev]);
    setActiveTicketDisplay(createdTicket);
    setYourTicketVariant(bookingForm.ticketType);
    setYourTicketLocked(simulatePaymentOutcome !== 'success');
    setShowPaymentScreen(false);
    setPaymentResult({
      status: simulatePaymentOutcome,
      ticket: createdTicket,
    });
  };

  const openYourTicketView = (ticketItem = null, forceLocked = null) => {
    const targetTicket = ticketItem || paymentResult?.ticket || activeTicketDisplay || INITIAL_TICKETS[0];
    const variantKey = targetTicket.variant || bookingForm.ticketType || 'reguler';
    const isLocked =
      typeof forceLocked === 'boolean'
        ? forceLocked
        : isTicketLocked(targetTicket);

    setActiveTicketDisplay(targetTicket);
    setYourTicketVariant(variantKey);
    setYourTicketLocked(isLocked);
    setShowHistoryModal(false);
    setSelectedTicketDetail(null);
    setShowDownloadedScreen(false);
    setShowYourTicketScreen(true);
  };

  const handleDownloadTicket = (targetTicket = null) => {
    const item = targetTicket || paymentResult?.ticket || activeTicketDisplay || INITIAL_TICKETS[0];
    const variantMeta = TICKET_OPTIONS.find((t) => t.id === item.variant) || TICKET_OPTIONS[0];

    try {
      const svgTicket = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="540" height="720" viewBox="0 0 540 720">
  <rect width="540" height="720" rx="28" fill="#FAF4E8"/>
  <rect x="26" y="26" width="488" height="668" rx="22" fill="#FFFDF9" stroke="#D8C7A8" stroke-width="2"/>
  <rect x="26" y="26" width="488" height="108" rx="22" fill="#1B3B2B"/>
  <text x="270" y="74" text-anchor="middle" fill="#FAF4E8" font-family="Georgia, serif" font-size="26" font-weight="bold">MUSEUM LAWANG SEWU</text>
  <text x="270" y="108" text-anchor="middle" fill="#E3C88B" font-family="sans-serif" font-size="14" letter-spacing="2">E-TICKET • ${variantMeta.ribbonLabel}</text>
  <text x="270" y="182" text-anchor="middle" fill="#5A625D" font-family="sans-serif" font-size="14">KODE BOOKING</text>
  <text x="270" y="218" text-anchor="middle" fill="#18211C" font-family="monospace" font-size="24" font-weight="bold">${item.code}</text>
  <rect x="170" y="242" width="200" height="200" rx="16" fill="#FFFFFF" stroke="#1B3B2B" stroke-width="3"/>
  <rect x="196" y="268" width="42" height="42" fill="#18211C"/>
  <rect x="302" y="268" width="42" height="42" fill="#18211C"/>
  <rect x="196" y="374" width="42" height="42" fill="#18211C"/>
  <rect x="250" y="322" width="40" height="40" fill="#1B3B2B"/>
  <text x="270" y="492" text-anchor="middle" fill="#18211C" font-family="sans-serif" font-size="16" font-weight="bold">Hari / Tanggal: ${item.date}</text>
  <text x="270" y="524" text-anchor="middle" fill="#333935" font-family="sans-serif" font-size="15">Waktu Kunjungan: ${item.time}</text>
  <text x="270" y="556" text-anchor="middle" fill="#333935" font-family="sans-serif" font-size="15">Berlaku Hingga: ${item.date}, 16.00 WIB</text>
  <text x="270" y="630" text-anchor="middle" fill="#1B3B2B" font-family="sans-serif" font-size="13">Tunjukkan QR Code ini saat memasuki area museum</text>
</svg>`;

      const blob = new Blob([svgTicket], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `E-Ticket-${variantMeta.ribbonLabel}-${item.code}.svg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch {
      // Tetap tampilkan layar unduhan jika lingkungan sandbox memblokir unduhan file
    }

    setActiveTicketDisplay(item);
    setShowYourTicketScreen(false);
    setShowHistoryModal(false);
    setSelectedTicketDetail(null);
    setShowDownloadedScreen(true);
  };

  // ==========================================================================
  // HALAMAN LOGIN & DAFTAR AKUN
  // ==========================================================================
  if (adminMode) {
    return (
      <AdminApp
        onExit={() => {
          if (typeof window !== 'undefined' && window.location.hash === '#admin') {
            window.history.replaceState(null, '', window.location.pathname + window.location.search);
          }
          setAdminMode(false);
        }}
      />
    );
  }

  if (view === 'welcome') {
    return (
      <WelcomeScreen
        onLogin={() => {
          setErrorMessage('');
          setView('login');
        }}
        onRegister={() => {
          setErrorMessage('');
          setView('register');
        }}
      />
    );
  }

  if (view === 'login' || view === 'register') {
    const isRegister = view === 'register';

    return (
      <div className="min-h-screen w-full bg-[#F6EFE0] text-[#18211C] relative overflow-x-hidden">
        {successToast && (
          <div className="fixed top-4 right-4 z-50 bg-[#1B3B2B] text-[#FAF4E8] px-4 py-2.5 rounded-xl shadow-lg text-xs font-medium">
            {successToast}
          </div>
        )}

        <div className="w-full min-h-screen grid grid-cols-1 md:grid-cols-12 items-stretch">
          {/* Panel ilustrasi Museum Lawang Sewu untuk iPad & Desktop */}
          <div
            className="relative hidden md:flex flex-col items-center bg-[#F8F0E7] overflow-hidden md:col-span-5 xl:col-span-4 md:h-screen md:min-h-[600px] md:sticky md:top-0"
            role="img"
            aria-label="Ilustrasi Museum Lawang Sewu"
          >
            <img
              src={loginHeroBackground}
              alt=""
              className="absolute inset-0 w-full h-full object-cover object-bottom md:object-center"
            />
            <div className="absolute inset-x-0 top-0 z-10 flex justify-center pt-6 md:pt-8">
              <img
                src={museumLogo}
                alt="Museum Lawang Sewu — Ticket Reservation"
                className="w-[62%] max-w-[260px] h-auto object-contain drop-shadow-sm"
              />
            </div>
          </div>

          {/* Panel Kanan / Tampilan Mobile */}
          <div className="md:col-span-7 xl:col-span-8 flex flex-col justify-between bg-[#FAF4E8] md:bg-[#FFF5DC] relative overflow-hidden min-h-screen">
            {/* Tombol Kembali di Mobile */}
            <div className="flex items-center justify-between px-5 pt-5 md:hidden z-20">
              {isRegister ? (
                <button
                  type="button"
                  onClick={() => {
                    setErrorMessage('');
                    setView('login');
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#18211C] hover:text-[#1B3B2B] cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setErrorMessage('');
                    setView('welcome');
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#18211C] hover:text-[#1B3B2B] cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              )}
              <span />
            </div>

            <div className="hidden md:flex justify-end px-8 pt-6 z-20">
              <button
                type="button"
                onClick={() => {
                  setErrorMessage('');
                  setView(isRegister ? 'login' : 'welcome');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#18211C] hover:text-[#1B3B2B] px-3 py-1.5 rounded-lg hover:bg-[#EFE4CE]/60 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Kembali</span>
              </button>
            </div>

            <TopRightCloudOrnament className="absolute -top-2 -right-4 z-10" />

            {/* Form Utama */}
            <div className="flex-1 flex flex-col items-center justify-center px-6 md:px-10 lg:px-16 py-8 md:py-10 relative z-20">
              <div className="w-full max-w-[360px] md:max-w-[460px] lg:max-w-[500px]">
                <div className="text-center md:text-left mb-6 md:mb-8">
                  <h1
                    className="text-[32px] sm:text-[36px] md:text-[38px] lg:text-[44px] font-bold text-[#1B3B2B] leading-tight"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {isRegister ? 'Daftar Akun' : 'Selamat Datang!'}
                  </h1>
                  <p className="mt-1.5 text-[12.5px] md:text-sm text-[#4B524E] leading-relaxed">
                    {isRegister
                      ? 'Buat akun baru untuk menikmati kemudahan pemesanan tiket.'
                      : 'Masuk ke akun Anda untuk melanjutkan pemesanan tiket.'}
                  </p>
                </div>

                {errorMessage && (
                  <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-700">
                    {errorMessage}
                  </div>
                )}

                {!isRegister ? (
                  <form onSubmit={handleLoginSubmit} className="space-y-3.5">
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#6C736F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Email atau Username"
                        value={loginData.identifier}
                        onChange={(e) => setLoginData({ ...loginData, identifier: e.target.value })}
                        className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-white border border-[#DED4C2] text-sm text-[#18211C] placeholder:text-[#8A918D] focus:outline-none focus:border-[#1B3B2B]"
                      />
                    </div>

                    <div className="relative">
                      <Lock className="w-4 h-4 text-[#6C736F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type={showLoginPassword ? 'text' : 'password'}
                        placeholder="Password"
                        value={loginData.password}
                        onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                        className="w-full h-11 pl-10 pr-10 rounded-xl bg-white border border-[#DED4C2] text-sm text-[#18211C] placeholder:text-[#8A918D] focus:outline-none focus:border-[#1B3B2B]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPassword((prev) => !prev)}
                        aria-label="Tampilkan atau sembunyikan password"
                        className="text-[#6C736F] hover:text-[#18211C] absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer"
                      >
                        {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>

                    <div className="flex items-center justify-between text-xs pt-0.5">
                      <label className="inline-flex items-center gap-2 text-[#4B524E] cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={loginData.remember}
                          onChange={(e) => setLoginData({ ...loginData, remember: e.target.checked })}
                          className="w-3.5 h-3.5 rounded border-[#C8BFA9] accent-[#1B3B2B]"
                        />
                        <span>Ingat saya</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setForgotEmail('');
                          setForgotMessage('');
                          setShowForgotModal(true);
                        }}
                        className="text-[#1B3B2B] font-medium hover:underline cursor-pointer"
                      >
                        Lupa password?
                      </button>
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full h-11 rounded-xl bg-[#1B3B2B] hover:bg-[#132B1F] active:scale-[0.99] text-[#FAF4E8] font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-60"
                    >
                      <span>{isLoading ? 'Memproses...' : 'Masuk'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <div className="text-center text-xs text-[#6C736F] py-0.5">atau</div>

                    <button
                      type="button"
                      onClick={handleGoogleLogin}
                      disabled={isLoading}
                      className="w-full h-11 rounded-xl bg-white hover:bg-[#FCF9F2] active:scale-[0.99] border border-[#DED4C2] text-[#18211C] font-medium text-xs sm:text-sm inline-flex items-center justify-center gap-2.5 shadow-2xs transition-all cursor-pointer"
                    >
                      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0">
                        <path
                          fill="#4285F4"
                          d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.5-1.14 2.76-2.4 3.6v3h3.88c2.27-2.09 3.54-5.17 3.54-8.84z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.26v3.1C3.23 21.31 7.31 24 12 24z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.28 14.29c-.24-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.61H1.26C.46 8.2 0 10.04 0 12s.46 3.8 1.26 5.39l4.02-3.1z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.23 2.69 1.26 6.61l4.02 3.1c.95-2.85 3.6-4.96 6.72-4.96z"
                        />
                      </svg>
                      <span>Masuk dengan Google</span>
                    </button>

                    <p className="text-center text-xs text-[#4B524E] pt-2">
                      Belum punya akun?{' '}
                      <button
                        type="button"
                        onClick={() => {
                          setErrorMessage('');
                          setView('register');
                        }}
                        className="font-bold text-[#1B3B2B] hover:underline cursor-pointer"
                      >
                        Daftar di sini
                      </button>
                    </p>
                    <p className="text-center text-[11px] text-[#6C736F]">
                      <button
                        type="button"
                        onClick={() => setAdminMode(true)}
                        className="hover:text-[#1B3B2B] hover:underline cursor-pointer"
                      >
                        admin
                      </button>
                    </p>
                  </form>
                ) : (
                  <form onSubmit={handleRegisterSubmit} className="space-y-3">
                    <div className="relative">
                      <User className="w-4 h-4 text-[#6C736F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Nama Lengkap"
                        value={registerData.name}
                        onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                        className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-white border border-[#DED4C2] text-sm text-[#18211C] placeholder:text-[#8A918D] focus:outline-none focus:border-[#1B3B2B]"
                      />
                    </div>

                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#6C736F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        placeholder="Email"
                        value={registerData.email}
                        onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                        className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-white border border-[#DED4C2] text-sm text-[#18211C] placeholder:text-[#8A918D] focus:outline-none focus:border-[#1B3B2B]"
                      />
                    </div>

                    <div className="relative">
                      <Lock className="w-4 h-4 text-[#6C736F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type={showRegisterPassword ? 'text' : 'password'}
                        placeholder="Password"
                        value={registerData.password}
                        onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                        className="w-full h-11 pl-10 pr-10 rounded-xl bg-white border border-[#DED4C2] text-sm text-[#18211C] placeholder:text-[#8A918D] focus:outline-none focus:border-[#1B3B2B]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowRegisterPassword((prev) => !prev)}
                        aria-label="Tampilkan atau sembunyikan password"
                        className="text-[#6C736F] hover:text-[#18211C] absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer"
                      >
                        {showRegisterPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>

                    <div className="relative">
                      <Lock className="w-4 h-4 text-[#6C736F] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        placeholder="Konfirmasi Password"
                        value={registerData.confirmPassword}
                        onChange={(e) =>
                          setRegisterData({ ...registerData, confirmPassword: e.target.value })
                        }
                        className="w-full h-11 pl-10 pr-10 rounded-xl bg-white border border-[#DED4C2] text-sm text-[#18211C] placeholder:text-[#8A918D] focus:outline-none focus:border-[#1B3B2B]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        aria-label="Tampilkan atau sembunyikan konfirmasi password"
                        className="text-[#6C736F] hover:text-[#18211C] absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer"
                      >
                        {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full h-11 rounded-xl bg-[#1B3B2B] hover:bg-[#132B1F] active:scale-[0.99] text-[#FAF4E8] font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer mt-1 disabled:opacity-60"
                    >
                      <span>{isLoading ? 'Mendaftarkan...' : 'Daftar'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <p className="text-center text-xs text-[#4B524E] pt-2">
                      Sudah punya akun?{' '}
                      <button
                        type="button"
                        onClick={() => {
                          setErrorMessage('');
                          setView('login');
                        }}
                        className="font-bold text-[#1B3B2B] hover:underline cursor-pointer"
                      >
                        Masuk di sini
                      </button>
                    </p>
                  </form>
                )}
              </div>
            </div>

            <BottomMegamendungOrnament className="md:hidden w-full h-28 sm:h-32 z-10 block align-bottom" />
            <LoginCloudCornerWeb className="hidden md:block pointer-events-none w-[48%] lg:w-[44%] max-w-[460px] ml-auto h-auto z-10 align-bottom" />
          </div>
        </div>

        {/* Modal Lupa Password */}
        {showForgotModal && (
          <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
            <div className="w-full max-w-sm rounded-2xl bg-[#FAF4E8] border border-[#DFD0B3] p-5 shadow-xl">
              <div className="flex items-center justify-between mb-3">
                <h3
                  className="text-xl font-bold text-[#1B3B2B]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Lupa Password
                </h3>
                <button
                  type="button"
                  onClick={() => setShowForgotModal(false)}
                  className="p-1 rounded-lg hover:bg-[#EFE4CE] text-[#18211C] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-[#4B524E] mb-3 leading-relaxed">
                Masukkan alamat email yang terdaftar untuk menerima instruksi reset password.
              </p>
              <form onSubmit={handleForgotSubmit} className="space-y-3">
                <input
                  type="email"
                  placeholder="nama@email.com"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  className="w-full h-10 px-3.5 rounded-xl bg-white border border-[#DED4C2] text-sm focus:outline-none focus:border-[#1B3B2B]"
                />
                {forgotMessage && (
                  <p className="text-xs text-[#1B3B2B] bg-[#E8F3EC] border border-[#B7D8C2] rounded-xl px-3 py-2">
                    {forgotMessage}
                  </p>
                )}
                <button
                  type="submit"
                  className="w-full h-10 rounded-xl bg-[#1B3B2B] text-[#FAF4E8] text-xs font-semibold hover:bg-[#132B1F] cursor-pointer"
                >
                  Kirim Instruksi Reset
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ==========================================================================
  // HALAMAN DASHBOARD UTAMA SETELAH LOGIN
  // ==========================================================================
  const itemsPerPage = 4;
  const totalPages = Math.max(1, Math.ceil(tickets.length / itemsPerPage));
  const paginatedTickets = tickets.slice(
    (historyPage - 1) * itemsPerPage,
    historyPage * itemsPerPage
  );

  const currentVariantMeta =
    TICKET_OPTIONS.find((item) => item.id === yourTicketVariant) || TICKET_OPTIONS[0];

  const handleLogout = () => {
    setShowHistoryModal(false);
    setSelectedTicketDetail(null);
    resetBookingFlow('beranda');
    setView('welcome');
  };

  return (
    <div className="min-h-screen w-full bg-[#EFE7D6] md:bg-[#FAF4E8] text-[#18211C] flex flex-col items-center md:items-stretch justify-center md:justify-start sm:p-6 md:p-0 relative overflow-x-hidden">
      {successToast && (
        <div className="fixed top-4 right-4 z-50 bg-[#1B3B2B] text-[#FAF4E8] px-4 py-2.5 rounded-xl shadow-lg text-xs font-medium">
          {successToast}
        </div>
      )}

      {/* Container Responsif: Mobile App Frame di layar HP & Full Web Layout di iPad/Desktop */}
      <div className="w-full max-w-[440px] md:max-w-none min-h-screen sm:min-h-[840px] md:min-h-screen bg-[#FAF4E8] sm:rounded-[28px] md:rounded-none sm:shadow-[0_20px_50px_rgba(27,59,43,0.14)] md:shadow-none sm:border sm:border-[#E4D7BE] md:border-none flex flex-col justify-between relative overflow-hidden md:overflow-visible">
        <DashboardHeader
          activeTab={activeTab}
          onSelectTab={(tabId) => resetBookingFlow(tabId)}
          onLogout={handleLogout}
        />

        {/* Konten Utama */}
        <div className="flex-1 flex flex-col overflow-y-auto md:overflow-visible">
          {/* ------------------------------------------------------------------
              LAYAR "BERHASIL DIUNDUH!"
             ------------------------------------------------------------------ */}
          {showDownloadedScreen && (
            <div className="relative flex-1 min-h-[700px] md:min-h-[580px] bg-[#FAF4E8] px-6 pt-12 md:py-16 pb-0 flex flex-col items-center justify-between md:justify-center text-center overflow-hidden">
              <TopRightCloudOrnament className="hidden md:block absolute -top-3 -right-5 opacity-70 z-0" />
              <TopRightCloudOrnament className="md:hidden absolute -top-3 -right-5 opacity-85 z-0" />

              {/* Awan Krem di Kiri Bawah */}
              <svg
                viewBox="0 0 360 210"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="pointer-events-none select-none absolute left-0 bottom-[104px] md:bottom-0 w-56 md:w-72 h-36 md:h-44 opacity-90 md:opacity-60 z-0"
              >
                <path
                  d="M-24 210V44C12 34 48 44 74 68C98 50 134 56 146 84C174 78 198 98 196 126C226 118 262 118 296 132C324 144 348 156 364 152C354 134 326 118 294 104C262 90 234 82 212 88C206 60 174 44 144 52C128 26 92 16 62 28C42 6 4 -4 -24 -4V210Z"
                  fill="#EFE0C2"
                  fillOpacity="0.65"
                />
                <path
                  d="M-18 14C14 12 42 22 60 42C90 30 124 38 142 64C170 56 202 70 208 98C238 92 272 102 308 118C338 132 356 144 358 150"
                  stroke="#D9BE91"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeOpacity="0.72"
                />
                <path
                  d="M42 96C42 74 62 58 84 60C108 62 124 82 122 105C120 125 102 138 83 135C68 133 58 120 60 106C62 95 72 88 82 90"
                  stroke="#D9BE91"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  strokeOpacity="0.68"
                />
              </svg>

              <div className="relative z-10 w-full max-w-[340px] md:max-w-lg md:rounded-3xl md:bg-[#FFFDF9] md:border md:border-[#E4D7BE] md:shadow-md md:px-10 md:py-10 flex flex-col items-center space-y-6 my-auto pb-8 md:pb-10">
                <svg
                  viewBox="0 0 220 180"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-44 h-36 select-none"
                >
                  <path
                    d="M44 74L47 82L55 85L47 88L44 96L41 88L33 85L41 82L44 74Z"
                    fill="#F7C948"
                    stroke="#1B3B2B"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M36 106L38 111L43 113L38 115L36 120L34 115L29 113L34 111L36 106Z"
                    fill="#F7C948"
                    stroke="#1B3B2B"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M178 92L180.5 98L186.5 100.5L180.5 103L178 109L175.5 103L169.5 100.5L175.5 98L178 92Z"
                    fill="#F7C948"
                    stroke="#1B3B2B"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <line x1="154" y1="28" x2="165" y2="18" stroke="#1B3B2B" strokeWidth="3" strokeLinecap="round" />
                  <line x1="164" y1="38" x2="177" y2="32" stroke="#1B3B2B" strokeWidth="3" strokeLinecap="round" />
                  <path
                    d="M84 34C84 26 92 22 100 22H144C154 22 162 30 162 40V132C162 140 154 146 144 146H74L84 34Z"
                    fill="#F7EEDB"
                    stroke="#1B3B2B"
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M86 34C86 27 92 24 98 24H136C130 28 128 36 128 46V138C128 144 122 148 114 148H74L86 34Z"
                    fill="#FFFDF9"
                    stroke="#1B3B2B"
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M128 44C128 32 138 22 150 22C157 22 162 27 162 34C162 41 156 46 149 46H128V44Z"
                    fill="#E8DEC8"
                    stroke="#1B3B2B"
                    strokeWidth="2.6"
                    strokeLinejoin="round"
                  />
                  <rect x="98" y="46" width="24" height="10" rx="3" fill="#B8E0D2" stroke="#1B3B2B" strokeWidth="2.2" />
                  <line x1="96" y1="68" x2="122" y2="68" stroke="#1B3B2B" strokeWidth="2.6" strokeLinecap="round" />
                  <line x1="95" y1="80" x2="120" y2="80" stroke="#1B3B2B" strokeWidth="2.6" strokeLinecap="round" />
                  <line x1="94" y1="92" x2="112" y2="92" stroke="#1B3B2B" strokeWidth="2.6" strokeLinecap="round" />
                  <circle cx="93" cy="108" r="1.8" fill="#1B3B2B" />
                  <line x1="100" y1="108" x2="114" y2="108" stroke="#1B3B2B" strokeWidth="2.6" strokeLinecap="round" />
                  <path
                    d="M74 148C78 144 82 144 86 148C90 152 94 152 98 148C102 144 106 144 110 148C114 152 118 152 122 148"
                    stroke="#1B3B2B"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="138" cy="118" r="27" fill="#55A65B" stroke="#1B3B2B" strokeWidth="2.8" />
                  <path
                    d="M126 118.5L134 126.5L150 110.5"
                    stroke="#FFFFFF"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <div className="space-y-2">
                  <h2
                    className="text-[30px] sm:text-[32px] font-bold text-[#1B3B2B] leading-tight"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    Berhasil Diunduh!
                  </h2>
                  <p className="text-[13px] md:text-sm text-[#333935] leading-relaxed max-w-[280px] md:max-w-sm mx-auto">
                    E-tiket Anda telah berhasil diunduh ke perangkat Anda
                  </p>
                </div>

                <div className="w-full max-w-[300px] pt-1">
                  <button
                    type="button"
                    onClick={() => resetBookingFlow('beranda')}
                    className="w-full h-[46px] rounded-xl bg-[#1B3B2B] hover:bg-[#132B1F] active:scale-[0.99] text-[#FAF4E8] font-semibold text-[13.5px] inline-flex items-center justify-center shadow-[0_6px_16px_rgba(27,59,43,0.2)] transition-all cursor-pointer"
                  >
                    <span>Kembali ke Beranda</span>
                  </button>
                </div>
              </div>

              {/* Awan Hijau Tua Ditempetkan Rapat ke Bawah (khusus Mobile) */}
              <div className="md:hidden pointer-events-none select-none w-full mt-auto relative z-0 leading-none">
                <BottomMegamendungOrnament
                  variant="mobile"
                  className="w-full h-[116px] sm:h-[128px] block align-bottom"
                />
              </div>
            </div>
          )}

          {/* ------------------------------------------------------------------
              LAYAR "TIKET ANDA" (MOBILE STACK & IPAD/DESKTOP 2 KOLOM)
             ------------------------------------------------------------------ */}
          {!showDownloadedScreen && showYourTicketScreen && (
            <div className="relative bg-[#F7EEDB] md:bg-[#FAF4E8] min-h-[760px] md:min-h-0 md:py-8 lg:py-12 md:px-6 lg:px-10 overflow-hidden">
              <div className="relative max-w-[440px] md:max-w-4xl mx-auto min-h-[760px] md:min-h-0 flex flex-col md:rounded-3xl md:overflow-hidden md:border md:border-[#E4D7BE] md:shadow-xl md:bg-[#FBF3E1]">
                {/* Header */}
                <div className="relative z-20 px-4 md:px-6 py-3 md:py-4 bg-[#F7EEDB] md:border-b md:border-[#E7DAC0] flex items-center justify-center md:justify-between">
                  <button
                    type="button"
                    onClick={() => setShowYourTicketScreen(false)}
                    aria-label="Kembali"
                    className="absolute left-4 md:static inline-flex items-center gap-1.5 p-1 md:px-2.5 md:py-1.5 rounded-lg md:hover:bg-[#EFE4CE] text-[#18211C] text-xs font-semibold cursor-pointer"
                  >
                    <ArrowLeft className="w-5 h-5 md:w-4 md:h-4" />
                    <span className="hidden md:inline">Kembali</span>
                  </button>
                  <h2
                    className="text-base md:text-xl font-semibold md:font-bold text-[#18211C]"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    Tiket Anda
                  </h2>
                  <span className="hidden md:inline-block w-16" />
                </div>

                {/* Banner foto + logo + pita varian */}
                <div className="relative h-52 md:h-60 lg:h-64 overflow-hidden bg-[#E8E0D2]">
                  <img
                    src={heroImage}
                    alt="Museum Lawang Sewu"
                    className="block w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-white/50 via-transparent to-transparent" />
                  <img
                    src={museumLogo}
                    alt="Logo Museum Lawang Sewu"
                    className="absolute top-3 left-3 md:top-5 md:left-6 w-[112px] md:w-[140px] h-auto object-contain drop-shadow-[0_0_6px_rgba(255,255,255,0.95)]"
                  />

                  <div
                    className={`absolute top-0 right-3 md:right-6 w-[74px] md:w-[88px] pt-2.5 md:pt-3.5 pb-5 md:pb-6 text-center shadow-md border-x border-t ${
                      yourTicketVariant === 'vip'
                        ? 'bg-[#173325] border-[#C9A24D] text-[#F3D384]'
                        : 'bg-[#1B4332] border-[#2E5843] text-[#FAF4E8]'
                    }`}
                    style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 88%, 0 100%)' }}
                  >
                    <Crown
                      className={`w-5 h-5 md:w-6 md:h-6 mx-auto mb-0.5 ${
                        yourTicketVariant === 'vip' ? 'text-[#F3C84B]' : 'text-[#E3E0D2]'
                      }`}
                    />
                    <div className="text-[11px] md:text-xs font-extrabold leading-none">
                      {currentVariantMeta.ribbonLabel}
                    </div>
                    <div className="text-[7.5px] md:text-[8.5px] leading-tight mt-0.5 opacity-90">
                      Heritage
                      <br />
                      Experience
                    </div>
                  </div>
                </div>

                {/* Kartu utama: 1 kolom di HP, 2 kolom di iPad & Desktop */}
                <div className="relative z-10 -mt-5 md:mt-0 flex-1 rounded-t-[28px] md:rounded-none bg-[#FBF3E1] px-6 md:px-8 lg:px-10 pt-4 md:py-8 pb-40 md:pb-8 overflow-hidden shadow-[0_-6px_16px_rgba(0,0,0,0.08)] md:shadow-none">
                  <img
                    src={museumCutout}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute right-[-14%] md:right-[-4%] bottom-24 md:bottom-0 h-[58%] md:h-[75%] w-auto max-w-none opacity-[0.22] md:opacity-[0.12] grayscale sepia"
                  />

                  <div className="relative md:grid md:grid-cols-12 md:gap-8 lg:gap-10 md:items-center">
                    {/* Kolom Kanan (di atas pada HP, kanan pada iPad/Desktop): Kode + QR */}
                    <div className="md:col-span-5 md:order-2 md:rounded-2xl md:bg-[#FFFDF9] md:border md:border-[#E4D7BE] md:p-6 md:shadow-xs">
                      <div className="flex items-center gap-3">
                        <span className="h-px flex-1 bg-[#B9A87F]" />
                        <span className="text-[10px] md:text-xs font-semibold text-[#18211C]">Kode Booking</span>
                        <span className="h-px flex-1 bg-[#B9A87F]" />
                      </div>
                      <div
                        className="mt-1 text-center text-xl md:text-2xl font-bold tracking-wide text-[#18211C]"
                        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                      >
                        {activeTicketDisplay?.code || 'LW-20251127-001'}
                      </div>

                      <div className="mt-3 md:mt-4">
                        <QrCodeGraphic
                          locked={yourTicketLocked}
                          label={`${yourTicketVariant}-${activeTicketDisplay?.code || '001'}`}
                        />
                      </div>

                      <div className="mt-3 text-center">
                        <span
                          className={`inline-flex items-center px-5 py-0.5 md:py-1 rounded-full text-[11px] md:text-xs font-bold ${
                            yourTicketLocked
                              ? 'bg-[#E0231B] text-white'
                              : 'bg-[#EADFC4] text-[#4A412B]'
                          }`}
                        >
                          {yourTicketLocked ? '5 / 5' : '1 / 5'}
                        </span>
                      </div>
                    </div>

                    {/* Kolom Kiri: Info Kunjungan + Tombol Simpan (Desktop/iPad) */}
                    <div className="md:col-span-7 md:order-1 mt-4 md:mt-0 space-y-4 md:space-y-6">
                      <div className="hidden md:block">
                        <div className="text-[11px] font-bold tracking-[0.16em] text-[#5A625D] uppercase">
                          E-TICKET RESMI
                        </div>
                        <h3
                          className="text-2xl lg:text-[28px] font-bold text-[#18211C] mt-0.5"
                          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                        >
                          Museum Lawang Sewu
                        </h3>
                        <p className="text-xs text-[#5A625D] mt-1">
                          Tunjukkan QR Code di samping kepada petugas saat memasuki area museum.
                        </p>
                      </div>

                      <div className="space-y-3 md:space-y-4">
                        {[
                          {
                            Icon: Calendar,
                            label: 'Hari / Tanggal',
                            value: activeTicketDisplay?.date || '27 November 2026',
                          },
                          {
                            Icon: Clock,
                            label: 'Waktu Kunjungan',
                            value: (activeTicketDisplay?.time || '08.00 - 16.00 WIB').replace(
                              ' - ',
                              ' – '
                            ),
                          },
                          {
                            Icon: Hourglass,
                            label: 'Berlaku Hingga',
                            value: `${activeTicketDisplay?.date || '27 November 2026'}, 16.00 WIB`,
                          },
                        ].map(({ Icon, label, value }) => (
                          <div key={label} className="flex items-center gap-3 md:gap-3.5">
                            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#1B4332] text-[#FAF4E8] flex items-center justify-center shrink-0">
                              <Icon className="w-4 h-4 md:w-5 md:h-5" />
                            </div>
                            <div className="leading-tight">
                              <div className="text-[9.5px] md:text-xs text-[#5A625D]">{label}</div>
                              <div className="text-[11.5px] md:text-sm font-bold text-[#18211C]">{value}</div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="hidden md:flex items-center gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => handleDownloadTicket(activeTicketDisplay)}
                          className="h-11 px-7 rounded-full bg-[#1F4A37] hover:bg-[#2A5C46] active:scale-[0.99] border border-[#4C7A63] text-[#FAF4E8] font-semibold text-xs lg:text-sm inline-flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                        >
                          <Download className="w-4 h-4" />
                          <span>Simpan Tiket</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Awan hijau + tombol (khusus Mobile) */}
                <div className="md:hidden pointer-events-none select-none absolute inset-x-0 bottom-0 z-20 leading-none">
                  <BottomMegamendungOrnament variant="mobile" className="w-full h-32 block align-bottom" />
                </div>
                <div className="md:hidden absolute inset-x-0 bottom-5 z-30 px-10">
                  <button
                    type="button"
                    onClick={() => handleDownloadTicket(activeTicketDisplay)}
                    className="w-full h-10 rounded-full bg-[#1F4A37] hover:bg-[#2A5C46] active:scale-[0.99] border border-[#4C7A63] text-[#FAF4E8] font-semibold text-xs inline-flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Simpan Tiket</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ------------------------------------------------------------------
              TAB 1: BERANDA (MOBILE, IPAD & WEB DESKTOP)
             ------------------------------------------------------------------ */}
          {!showDownloadedScreen && !showYourTicketScreen && activeTab === 'beranda' && (
              <div className="w-full max-w-7xl mx-auto px-4 md:px-6 lg:px-10 pt-2 pb-3 md:pt-6 md:pb-8 lg:pt-8 lg:pb-10 flex flex-col gap-3 md:block md:space-y-7 lg:space-y-8">
              <div className="relative w-full aspect-[26/25] md:aspect-auto md:h-[340px] lg:h-[430px] xl:h-[460px] rounded-2xl md:rounded-3xl overflow-hidden border border-[#D4E2F0] md:border-[#E4D7BE] shadow-sm md:shadow-md bg-[#E8E0D2]">
                {/* iPad & Desktop: foto museum terbaru + overlay judul lembut */}
                <img
                  src={museumPhoto}
                  alt="Museum Lawang Sewu"
                  className="hidden md:block w-full h-full object-cover object-[50%_38%]"
                />
                <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-[#12261C]/75 via-[#12261C]/15 to-transparent pointer-events-none" />
                <div className="hidden md:flex absolute inset-x-0 bottom-0 p-6 lg:p-8 items-end justify-between gap-4">
                  <div className="max-w-xl">
                    <div className="text-[10px] lg:text-[11px] font-bold tracking-[0.2em] text-[#F4E6C4] uppercase">
                      SEMARANG, SEJAK 1907
                    </div>
                    <h2
                      className="text-2xl lg:text-[34px] font-bold text-white leading-tight mt-1 drop-shadow-xs"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      Jelajahi Sejarah di Museum Lawang Sewu
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('tentang')}
                    aria-label="Lihat Tentang Museum"
                    title="Lihat Tentang Museum"
                    className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-white/95 hover:bg-white text-[#1B3B2B] flex items-center justify-center shadow-lg hover:scale-105 transition-transform shrink-0 cursor-pointer"
                  >
                    <ArrowRight className="w-5 h-5 lg:w-6 lg:h-6" />
                  </button>
                </div>

                {/* Mobile: langit berawan + gedung museum transparan */}
                <div className="md:hidden absolute inset-0 overflow-hidden bg-gradient-to-b from-[#C3D9EE] via-[#D6E5F3] to-[#EAF1F8]">
                  <svg
                    viewBox="0 0 440 420"
                    preserveAspectRatio="xMidYMid slice"
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full"
                  >
                    <g fill="#B6CEE6">
                    <circle cx="70" cy="190" r="55" />
                    <circle cx="125" cy="140" r="50" />
                    <circle cx="185" cy="165" r="48" />
                    <circle cx="95" cy="255" r="52" />
                    <circle cx="160" cy="250" r="48" />
                    <circle cx="215" cy="205" r="45" />
                    <circle cx="40" cy="300" r="45" />
                    <circle cx="250" cy="235" r="40" />
                    <circle cx="30" cy="120" r="35" />
                    </g>
                    <g fill="#F0F5FA">
                    <circle cx="71" cy="191" r="50" />
                    <circle cx="126" cy="141" r="45" />
                    <circle cx="186" cy="166" r="43" />
                    <circle cx="96" cy="256" r="47" />
                    <circle cx="161" cy="251" r="43" />
                    <circle cx="216" cy="206" r="40" />
                    <circle cx="41" cy="301" r="40" />
                    <circle cx="251" cy="236" r="35" />
                    <circle cx="31" cy="121" r="30" />
                    </g>
                  </svg>
                  <img
                    src={museumCutout}
                    alt="Museum Lawang Sewu"
                    className="absolute bottom-0 left-[-1%] w-[104%] max-w-none h-auto select-none"
                  />
                </div>

                {/* Gelombang hijau + judul (khusus mobile) */}
                <svg
                  viewBox="0 0 440 110"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="md:hidden pointer-events-none absolute inset-x-0 bottom-0 w-full h-[27%]"
                >
                  <path d="M0 22C60 4 140 8 220 34C300 60 380 56 440 38V110H0Z" fill="#6D8677" />
                  <path d="M0 40C60 24 150 32 230 58C310 84 390 78 440 62V110H0Z" fill="#2E5340" />
                  <path d="M0 48C60 33 150 41 230 66C310 91 390 86 440 70" stroke="#5E8470" strokeWidth="1.6" fill="none" opacity="0.7" />
                </svg>
                <div className="md:hidden absolute inset-x-0 bottom-0 px-4 pb-4 flex items-end justify-between gap-3">
                  <h2
                    className="text-[17px] font-bold text-white leading-tight drop-shadow-sm"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    Jelajahi Sejarah di
                    <br />
                    Museum Lawang Sewu
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('tentang')}
                    aria-label="Jelajahi Sejarah"
                    className="w-[38px] h-[38px] rounded-full bg-white text-[#1B3B2B] flex items-center justify-center shadow-md shrink-0 cursor-pointer"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {showMaintenanceBanner && (
                <div className="order-first md:order-none rounded-xl bg-[#F5ECCF] border border-[#E6D5A7] px-3 py-2.5 md:p-4 flex items-start gap-2.5 text-[10px] md:text-[13px] text-[#4C422B]">
                  <Info className="w-4 h-4 text-[#8B6F28] shrink-0 mt-0.5" />
                  <div className="flex-1 leading-relaxed">
                    <span className="font-bold block text-[#18211C] mb-0.5">
                      Sedang Ada Perbaikan.
                    </span>
                    Pastikan tanggal dan jadwal kunjungan Anda sudah sesuai. Jadwal operasional
                    museum dapat berubah sewaktu-waktu karena kondisi tertentu. Silakan periksa
                    informasi terbaru sebelum melakukan pemesanan.
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowMaintenanceBanner(false)}
                    aria-label="Tutup pemberitahuan"
                    className="text-[#6E6243] hover:text-[#18211C] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  </button>
                </div>
              )}

              {/* Grid 2 Kolom iPad & Desktop: Kiri (Jam, Lokasi, Pengantar) & Kanan (Apa itu Lawang Sewu?) */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-7 lg:gap-10 items-start">
                {/* Kolom Kiri */}
                <div className="md:col-span-6 space-y-4 md:space-y-5 lg:space-y-6">
                  {/* Kartu Jam Operasional & Lokasi */}
                  <div className="grid grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-2.5 md:gap-3 lg:gap-3.5">
                    <div className="rounded-2xl bg-[#FFFDF9] border border-[#8F887A] md:border-[#E4D7BE] p-3 md:p-4 flex items-start gap-2.5 shadow-sm md:shadow-2xs">
                      <div className="w-7 h-7 md:w-8 md:h-8 rounded-full border border-[#18211C]/25 flex items-center justify-center shrink-0 mt-0.5">
                        <Clock className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#18211C]" />
                      </div>
                      <div>
                        <div className="text-[11.5px] md:text-sm font-bold text-[#18211C] leading-tight">
                          Jam Operasional
                        </div>
                        <div className="text-[10.5px] md:text-sm text-[#5A625D] mt-0.5 leading-snug">
                          08.00 - 16.00 WIB
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-[#FFFDF9] border border-[#8F887A] md:border-[#E4D7BE] p-3 md:p-4 flex items-start gap-2.5 shadow-sm md:shadow-2xs">
                      <div className="w-7 h-7 md:w-8 md:h-8 rounded-full border border-[#18211C]/25 flex items-center justify-center shrink-0 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#18211C]" />
                      </div>
                      <div>
                        <div className="text-[11.5px] md:text-sm font-bold text-[#18211C] leading-tight">
                          Lokasi
                        </div>
                        <div className="text-[10.5px] md:text-sm text-[#5A625D] mt-0.5 leading-snug">
                          Jl. Pemuda No. 148, Semarang
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Pengantar & Tombol Pesan Tiket */}
                  <div className="space-y-3 md:space-y-4 lg:space-y-5 pt-1">
                    <div>
                      <h3 className="text-[13px] md:text-[26px] lg:text-[32px] font-bold text-[#18211C] leading-snug md:leading-tight md:[font-family:'Playfair_Display',Georgia,serif]">
                        Mengenal Jejak Masa Lalu di Lawang Sewu
                      </h3>
                      <p className="text-[10.5px] md:text-sm lg:text-base text-[#4B524E] leading-relaxed md:leading-7 mt-1 md:mt-2.5 lg:mt-3">
                        Selamat datang di Museum Lawang Sewu, tempat keindahan arsitektur bertemu
                        dengan kisah sejarah yang menjadi bagian dari perjalanan Kota Semarang.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setPaymentResult(null);
                        setShowPaymentScreen(false);
                        setActiveTab('pesan');
                      }}
                      className="w-[78%] md:w-auto md:px-8 h-11 md:h-12 rounded-xl bg-[#1B3B2B] hover:bg-[#132B1F] active:scale-[0.99] text-[#FAF4E8] font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                    >
                      <span>Pesan Tiket</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Kolom Kanan: Kartu Sejarah Krem Keemasan */}
                <div className="md:col-span-6 rounded-2xl md:rounded-3xl bg-[#F4E6C4] border border-[#E3CFA0] p-4 md:p-6 lg:p-8 space-y-3.5 md:space-y-4 lg:space-y-5 shadow-md md:shadow-2xs">
                  <div>
                    <h3
                      className="text-[17px] md:text-[22px] lg:text-[26px] font-bold text-[#18211C]"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      Apa itu Lawang Sewu?
                    </h3>
                    <p className="text-[11px] md:text-[13px] lg:text-sm text-[#3F3A2E] leading-relaxed md:leading-6 lg:leading-7 mt-1.5 md:mt-2">
                      Lawang Sewu berarti &ldquo;seribu pintu&rdquo; dalam bahasa Jawa. Bangunan
                      ini dulunya kantor perusahaan kereta api Hindia Belanda, dikenal dengan pintu
                      dan jendela yang tinggi serta berjajar rapat. Kini dikelola sebagai museum dan
                      salah satu ikon Kota Semarang.
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <h4
                      className="text-[14px] md:text-base lg:text-lg font-bold text-[#18211C]"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      Perjalanan sejarah
                    </h4>

                    <div className="space-y-2.5 md:space-y-3 lg:space-y-4 text-[11px] md:text-[13px] lg:text-sm text-[#3F3A2E]">
                      <div className="flex items-start gap-2.5">
                        <span className="w-2 h-2 rounded-full bg-[#1B3B2B] mt-1.5 shrink-0" />
                        <div>
                          <div className="font-bold text-[#18211C]">1904–1907</div>
                          <p className="leading-snug">
                            Dibangun sebagai kantor NIS, perusahaan kereta api swasta Hindia
                            Belanda.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <span className="w-2 h-2 rounded-full bg-[#1B3B2B] mt-1.5 shrink-0" />
                        <div>
                          <div className="font-bold text-[#18211C]">1942–1945</div>
                          <p className="leading-snug">
                            Masa pendudukan Jepang. Gedung dipakai untuk keperluan militer.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <span className="w-2 h-2 rounded-full bg-[#1B3B2B] mt-1.5 shrink-0" />
                        <div>
                          <div className="font-bold text-[#18211C]">Oktober 1945</div>
                          <p className="leading-snug">
                            Menjadi salah satu lokasi Pertempuran Lima Hari di Semarang.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <span className="w-2 h-2 rounded-full bg-[#1B3B2B] mt-1.5 shrink-0" />
                        <div>
                          <div className="font-bold text-[#18211C]">2009–2011</div>
                          <p className="leading-snug">
                            Dipugar oleh PT KAI dan dibuka kembali untuk umum sebagai museum.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveTab('tentang')}
                    className="h-8 md:h-11 pl-4 pr-1.5 md:px-6 rounded-full md:rounded-xl bg-[#1B3B2B] hover:bg-[#132B1F] text-[#FAF4E8] text-[11px] md:text-sm font-semibold inline-flex items-center gap-2 md:gap-1.5 cursor-pointer"
                  >
                    <span>Selengkapnya</span>
                    <span className="w-5 h-5 md:w-auto md:h-auto rounded-full bg-white md:bg-transparent text-[#1B3B2B] md:text-inherit flex items-center justify-center">
                      <ArrowRight className="w-3 h-3 md:w-3.5 md:h-3.5" />
                    </span>
                  </button>
                </div>
              </div>

              {/* Bagian Pilihan Tiket (iPad & Web Desktop) */}
              <div className="hidden md:block pt-8 lg:pt-10 border-t border-[#E4D7BE] space-y-5 lg:space-y-6">
                <h2
                  className="text-2xl lg:text-[28px] font-bold text-[#18211C]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Pilihan Tiket
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
                  {TICKET_OPTIONS.map((option) => (
                    <div
                      key={`web-card-${option.id}`}
                      className="rounded-2xl bg-[#FFFDF9] border border-[#E4D7BE] p-5 lg:p-7 flex flex-col justify-between space-y-5 lg:space-y-6 shadow-2xs hover:border-[#1B3B2B]/50 hover:shadow-md transition-all"
                    >
                      <div className="space-y-3">
                        <div className="w-9 h-9 rounded-xl bg-[#FAF4E8] border border-[#E4D7BE] flex items-center justify-center text-[#1B3B2B]">
                          {option.id === 'vip' ? (
                            <Crown className="w-5 h-5 text-[#B78920]" />
                          ) : option.id === 'pelajar' ? (
                            <GraduationCap className="w-5 h-5" />
                          ) : (
                            <Ticket className="w-5 h-5" />
                          )}
                        </div>
                        <div>
                          <h3 className="text-base lg:text-lg font-bold text-[#18211C]">{option.name}</h3>
                          <p className="text-xs text-[#5A625D] mt-0.5">{option.subtitle}</p>
                        </div>
                        <div className="text-xl lg:text-2xl font-extrabold text-[#18211C] pt-1">
                          {formatRupiah(option.price)}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setBookingForm((prev) => ({ ...prev, ticketType: option.id }));
                          setPaymentResult(null);
                          setShowPaymentScreen(false);
                          setActiveTab('pesan');
                        }}
                        className="w-full h-11 rounded-xl bg-[#FAF4E8] hover:bg-[#1B3B2B] text-[#18211C] hover:text-[#FAF4E8] border border-[#D8CEBC] hover:border-[#1B3B2B] text-xs font-semibold transition-all cursor-pointer"
                      >
                        Pilih Tiket
                      </button>
                    </div>
                  ))}
                </div>

                <div className="text-sm text-[#5A625D] pt-1">
                  Jl. Pemuda No. 148, Semarang, Jawa Tengah
                </div>
              </div>

              <div className="md:hidden text-[10px] text-[#5A625D] space-y-0.5 pb-2 pt-2 border-t border-[#DDD2BE]">
                <div>Butuh bantuan? Hubungi kami lewat Whatsapp.</div>
                <div>Jl. Pemuda No. 148, Semarang • 08.00 - 16.00 WIB</div>
                <div>© Museum Lawang Sewu</div>
              </div>
            </div>
          )}

          {/* ------------------------------------------------------------------
              TAB 2A: HASIL PEMBAYARAN (BERHASIL / GAGAL)
             ------------------------------------------------------------------ */}
          {!showDownloadedScreen &&
            !showYourTicketScreen &&
            activeTab === 'pesan' &&
            !showPaymentScreen &&
            paymentResult && (
              <div className="relative flex-1 min-h-[700px] md:min-h-[580px] bg-[#FAF4E8] pt-12 md:py-14 pb-0 flex flex-col items-center justify-between md:justify-center text-center overflow-hidden">
                <TopRightCloudOrnament className="absolute -top-3 -right-5 opacity-85 md:opacity-65 z-0" />

                <div className="relative z-10 w-full max-w-[440px] md:max-w-xl mx-auto px-6 md:px-10 md:py-10 md:rounded-3xl md:bg-[#FFFDF9] md:border md:border-[#E4D7BE] md:shadow-md flex flex-col items-center space-y-5 md:space-y-6 my-auto pb-8">
                  {paymentResult.status === 'success' ? (
                    <div className="w-[72px] h-[72px] md:w-20 md:h-20 rounded-full bg-[#6DBE2F] text-white flex items-center justify-center shadow-md">
                      <CheckCircle2 className="w-12 h-12 stroke-[2.6]" />
                    </div>
                  ) : (
                    <div className="w-[72px] h-[72px] md:w-20 md:h-20 rounded-full bg-[#DD4B4B] text-white flex items-center justify-center shadow-md">
                      <XCircle className="w-12 h-12 stroke-[2.6]" />
                    </div>
                  )}

                  <div className="space-y-2">
                    <h2
                      className="text-[26px] md:text-[32px] font-bold text-[#1B3B2B] leading-tight"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      {paymentResult.status === 'success'
                        ? 'Pemesanan Berhasil!'
                        : 'Pemesanan Gagal!'}
                    </h2>
                    <p className="text-xs md:text-sm text-[#3F3A2E] leading-relaxed max-w-[260px] md:max-w-md mx-auto">
                      {paymentResult.status === 'success'
                        ? 'Tiket Anda telah berhasil dipesan. Silakan unduh QR Code ini untuk masuk ke Museum Lawang Sewu'
                        : 'Terjadi kendala saat proses pembayaran. Silakan coba lagi atau pilih metode pembayaran lainnya.'}
                    </p>
                  </div>

                  {/* Ringkasan Tiket */}
                  <div
                    className={`w-full max-w-[290px] md:max-w-md rounded-xl px-3 md:px-4 py-2.5 md:py-3.5 flex items-center gap-3 md:gap-4 text-left border ${
                      paymentResult.status === 'success'
                        ? 'bg-[#FFFDF9] md:bg-[#FAF4E8] border-[#9AA89F] md:border-[#D8CEBC]'
                        : 'bg-[#E4E4E4] border-[#BDBDBD]'
                    }`}
                  >
                    <ResultTicketThumb />
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="text-[11px] md:text-sm font-bold text-[#18211C] truncate">
                        {paymentResult.ticket?.museum || 'Museum Lawang Sewu'}
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] md:text-xs text-[#3F3A2E]">
                        <Calendar className="w-3 h-3 md:w-3.5 md:h-3.5 shrink-0" />
                        <span>{paymentResult.ticket?.date || '27 November 2026'}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px] md:text-xs text-[#3F3A2E]">
                        <Clock className="w-3 h-3 md:w-3.5 md:h-3.5 shrink-0" />
                        <span>{paymentResult.ticket?.time || '08.00 - 16.00 WIB'}</span>
                      </div>
                    </div>
                  </div>

                  {paymentResult.status === 'success' ? (
                    <div className="w-full max-w-[250px] md:max-w-md flex flex-col md:flex-row gap-2.5 md:gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => handleDownloadTicket(paymentResult.ticket)}
                        className="w-full md:flex-1 h-10 md:h-11 rounded-full bg-[#173A2A] hover:bg-[#0F2A1E] text-[#FAF4E8] font-semibold text-xs md:text-sm inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5 md:w-4 md:h-4" />
                        <span>Unduh QR Code</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => openYourTicketView(paymentResult.ticket, false)}
                        className="w-full md:flex-1 h-10 md:h-11 rounded-full bg-[#FFFDF9] hover:bg-[#F5EFE2] border border-[#C9BEAA] text-[#18211C] font-semibold text-xs md:text-sm inline-flex items-center justify-center cursor-pointer"
                      >
                        <span>Lihat Detail Pesanan</span>
                      </button>
                    </div>
                  ) : (
                    <div className="w-full max-w-[250px] md:max-w-md flex flex-col md:flex-row gap-2.5 md:gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setPaymentResult(null);
                          setShowPaymentScreen(true);
                        }}
                        className="w-full md:flex-1 h-10 md:h-11 rounded-full bg-[#173A2A] hover:bg-[#0F2A1E] text-[#FAF4E8] font-semibold text-xs md:text-sm inline-flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                      >
                        <RotateCw className="w-3.5 h-3.5 md:w-4 md:h-4" />
                        <span>Coba Lagi</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => resetBookingFlow('beranda')}
                        className="w-full md:flex-1 h-10 md:h-11 rounded-full bg-[#FFFDF9] hover:bg-[#F5EFE2] border border-[#C9BEAA] text-[#18211C] font-semibold text-xs md:text-sm inline-flex items-center justify-center cursor-pointer"
                      >
                        <span>Kembali ke Beranda</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Awan Hijau Tua Ditempetkan Rapat ke Bawah (khusus Mobile) */}
                <div className="md:hidden pointer-events-none select-none w-full mt-auto relative z-0 leading-none">
                  <BottomMegamendungOrnament
                    variant="mobile"
                    className="w-full h-28 block align-bottom"
                  />
                </div>
              </div>
            )}

          {/* ------------------------------------------------------------------
              TAB 2B: PILIH METODE PEMBAYARAN & KONFIRMASI (MOBILE, IPAD & DESKTOP)
             ------------------------------------------------------------------ */}
          {!showDownloadedScreen &&
            !showYourTicketScreen &&
            activeTab === 'pesan' &&
            !paymentResult &&
            showPaymentScreen && (
              <div className="relative flex-1 min-h-[700px] md:min-h-0 bg-[#FAF4E8] pt-4 md:py-10 pb-0 md:px-6 lg:px-10 flex flex-col justify-between overflow-hidden">
                <div className="relative z-10 w-full max-w-[440px] md:max-w-3xl mx-auto px-5 md:p-8 lg:p-10 md:rounded-3xl md:bg-[#FFFDF9] md:border md:border-[#E4D7BE] md:shadow-md space-y-3.5 md:space-y-6 pb-6">
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setShowPaymentScreen(false)}
                      aria-label="Kembali ke Pesan Tiket"
                      className="p-1.5 md:px-2.5 md:py-1.5 rounded-xl hover:bg-[#EFE4CE] text-[#18211C] inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
                    >
                      <ArrowLeft className="w-5 h-5 md:w-4 md:h-4" />
                      <span className="hidden md:inline">Kembali</span>
                    </button>
                    <h2
                      className="text-[22px] md:text-[28px] font-bold text-[#18211C]"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      Metode Pembayaran
                    </h2>
                    <span className="w-8 md:w-16" />
                  </div>

                  <p className="text-center text-xs md:text-sm text-[#4B524E]">
                    Pilih metode pembayaran yang Anda inginkan.
                  </p>

                  {/* Ringkasan Pesanan (iPad & Desktop) */}
                  <div className="hidden md:grid md:grid-cols-3 gap-4 rounded-2xl bg-[#FAF4E8] border border-[#E4D7BE] p-4 text-xs">
                    <div>
                      <div className="text-[#5A625D]">Tanggal Kunjungan</div>
                      <div className="font-bold text-sm text-[#18211C] mt-0.5">{formattedBookingDate}</div>
                    </div>
                    <div>
                      <div className="text-[#5A625D]">Jenis & Jumlah</div>
                      <div className="font-bold text-sm text-[#18211C] mt-0.5">
                        {selectedTicketOption.name} × {bookingForm.qty}
                      </div>
                    </div>
                    <div className="md:text-right">
                      <div className="text-[#5A625D]">Total Pembayaran</div>
                      <div className="font-extrabold text-base text-[#1B3B2B] mt-0.5">{formatRupiah(totalPrice)}</div>
                    </div>
                  </div>

                  {/* 4 Kartu Metode Pembayaran: 1 kolom di HP, 2x2 Grid di iPad & Desktop */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 pt-1">
                    {/* 1. Midtrans */}
                    <button
                      type="button"
                      onClick={() =>
                        setBookingForm({ ...bookingForm, paymentMethod: 'Midtrans (VA, E-Wallet, Qris)' })
                      }
                      className={`w-full rounded-2xl bg-[#FFFDF9] p-4 flex items-center justify-between text-left transition-all cursor-pointer ${
                        bookingForm.paymentMethod === 'Midtrans (VA, E-Wallet, Qris)'
                          ? 'border-2 border-[#1B3B2B] shadow-xs'
                          : 'border border-[#DDD2BE]'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#18211C]">
                          <span className="text-[#1B3B2B]">⇄</span>
                          <span>Midtrans (VA, E-Wallet, Qris)</span>
                        </div>
                        <div className="flex items-center gap-2.5 pl-5 text-[11px] font-extrabold">
                          <span className="px-1.5 py-0.5 border border-[#18211C] rounded text-[#18211C] tracking-tighter">
                            QRIS
                          </span>
                          <span className="text-[#118EEA]">DANA</span>
                          <span className="text-[#4C2A86]">OVO</span>
                        </div>
                      </div>
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                          bookingForm.paymentMethod === 'Midtrans (VA, E-Wallet, Qris)'
                            ? 'bg-[#1B3B2B] border-[#1B3B2B] text-white'
                            : 'border-[#B8B0A0]'
                        }`}
                      >
                        {bookingForm.paymentMethod === 'Midtrans (VA, E-Wallet, Qris)' && (
                          <span className="text-xs font-bold">✓</span>
                        )}
                      </span>
                    </button>

                    {/* 2. Transfer Bank */}
                    <button
                      type="button"
                      onClick={() =>
                        setBookingForm({ ...bookingForm, paymentMethod: 'Transfer Bank' })
                      }
                      className={`w-full rounded-2xl bg-[#FFFDF9] p-4 flex items-center justify-between text-left transition-all cursor-pointer ${
                        bookingForm.paymentMethod === 'Transfer Bank'
                          ? 'border-2 border-[#1B3B2B] shadow-xs'
                          : 'border border-[#DDD2BE]'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#18211C]">
                          <Landmark className="w-4 h-4 text-[#1B3B2B]" />
                          <span>Transfer Bank</span>
                        </div>
                        <div className="flex items-center gap-3 pl-6 text-xs font-extrabold">
                          <span className="text-[#005CA8] tracking-tight">BCA</span>
                          <span className="text-[#E05A2B]">BNI</span>
                          <span className="text-[#003D79]">mandiri</span>
                        </div>
                      </div>
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                          bookingForm.paymentMethod === 'Transfer Bank'
                            ? 'bg-[#1B3B2B] border-[#1B3B2B] text-white'
                            : 'border-[#B8B0A0]'
                        }`}
                      >
                        {bookingForm.paymentMethod === 'Transfer Bank' && (
                          <span className="text-xs font-bold">✓</span>
                        )}
                      </span>
                    </button>

                    {/* 3. E-Wallet */}
                    <button
                      type="button"
                      onClick={() => setBookingForm({ ...bookingForm, paymentMethod: 'E-Wallet' })}
                      className={`w-full rounded-2xl bg-[#FFFDF9] p-4 flex items-center justify-between text-left transition-all cursor-pointer ${
                        bookingForm.paymentMethod === 'E-Wallet'
                          ? 'border-2 border-[#1B3B2B] shadow-xs'
                          : 'border border-[#DDD2BE]'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#18211C]">
                          <span className="w-4 h-4 rounded bg-[#18211C] text-[#FAF4E8] inline-flex items-center justify-center text-[9px]">
                            ■
                          </span>
                          <span>E-Wallet</span>
                        </div>
                        <div className="flex items-center gap-3 pl-6 text-xs font-bold">
                          <span className="text-[#EE4D2D]">ShopeePay</span>
                          <span className="text-[#118EEA]">DANA</span>
                        </div>
                      </div>
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                          bookingForm.paymentMethod === 'E-Wallet'
                            ? 'bg-[#1B3B2B] border-[#1B3B2B] text-white'
                            : 'border-[#B8B0A0]'
                        }`}
                      >
                        {bookingForm.paymentMethod === 'E-Wallet' && (
                          <span className="text-xs font-bold">✓</span>
                        )}
                      </span>
                    </button>

                    {/* 4. Kartu Kredit / Debit */}
                    <button
                      type="button"
                      onClick={() =>
                        setBookingForm({ ...bookingForm, paymentMethod: 'Kartu Kredit / Debit' })
                      }
                      className={`w-full rounded-2xl bg-[#FFFDF9] p-4 flex items-center justify-between text-left transition-all cursor-pointer ${
                        bookingForm.paymentMethod === 'Kartu Kredit / Debit'
                          ? 'border-2 border-[#1B3B2B] shadow-xs'
                          : 'border border-[#DDD2BE]'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#18211C]">
                          <span className="px-1.5 py-0.5 rounded bg-[#18211C] text-[#FAF4E8] text-[9px] font-bold">
                            CARD
                          </span>
                          <span>Kartu Kredit / Debit</span>
                        </div>
                        <div className="flex items-center gap-2.5 pl-6">
                          <span className="text-xs font-black italic text-[#1A1F71]">VISA</span>
                          <span className="inline-flex items-center">
                            <span className="w-4 h-4 rounded-full bg-[#EB001B] inline-block" />
                            <span className="w-4 h-4 rounded-full bg-[#F79E1B] -ml-1.5 inline-block opacity-90" />
                          </span>
                        </div>
                      </div>
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                          bookingForm.paymentMethod === 'Kartu Kredit / Debit'
                            ? 'bg-[#1B3B2B] border-[#1B3B2B] text-white'
                            : 'border-[#B8B0A0]'
                        }`}
                      >
                        {bookingForm.paymentMethod === 'Kartu Kredit / Debit' && (
                          <span className="text-xs font-bold">✓</span>
                        )}
                      </span>
                    </button>
                  </div>

                  {/* Toggle Simulasi Hasil Pembayaran */}
                  <div className="rounded-xl bg-[#FFFDF9] border border-[#E4D7BE] px-3.5 py-2.5 flex items-center justify-between text-xs">
                    <span className="text-[#4B524E] font-medium">Simulasi Status Bayar:</span>
                    <div className="inline-flex rounded-lg bg-[#EFE4CE] p-0.5">
                      <button
                        type="button"
                        onClick={() => setSimulatePaymentOutcome('success')}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer ${
                          simulatePaymentOutcome === 'success'
                            ? 'bg-[#1B3B2B] text-[#FAF4E8]'
                            : 'text-[#4B524E]'
                        }`}
                      >
                        Berhasil
                      </button>
                      <button
                        type="button"
                        onClick={() => setSimulatePaymentOutcome('failed')}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer ${
                          simulatePaymentOutcome === 'failed'
                            ? 'bg-[#1B3B2B] text-[#FAF4E8]'
                            : 'text-[#4B524E]'
                        }`}
                      >
                        Gagal
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleExecutePayment}
                    className="w-full h-11 rounded-xl bg-[#1B3B2B] hover:bg-[#132B1F] active:scale-[0.99] text-[#FAF4E8] font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                  >
                    <span>Bayar Sekarang</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Awan Hijau Tua Ditempetkan Rapat ke Bawah (khusus Mobile) */}
                <div className="md:hidden pointer-events-none select-none w-full mt-auto relative z-0 leading-none">
                  <BottomMegamendungOrnament
                    variant="mobile"
                    className="w-full h-36 sm:h-40 block align-bottom"
                  />
                </div>
              </div>
            )}

          {/* ------------------------------------------------------------------
              TAB 2C: FORM PESAN TIKET (MOBILE, IPAD & WEB DESKTOP 2 KOLOM)
             ------------------------------------------------------------------ */}
          {!showDownloadedScreen &&
            !showYourTicketScreen &&
            activeTab === 'pesan' &&
            !paymentResult &&
            !showPaymentScreen && (
              <div className="w-full max-w-7xl mx-auto px-4 md:px-6 lg:px-10 pt-4 md:pt-8 lg:pt-10 pb-6 md:pb-12 space-y-4 md:space-y-6 lg:space-y-8">
                <h1
                  className="hidden md:block text-[30px] lg:text-[36px] font-bold text-[#18211C]"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Pesan Tiket
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-7 lg:gap-12 items-start">
                  {/* Kolom Kiri: Form Pemesanan */}
                  <form
                    onSubmit={handleProceedToPaymentScreen}
                    className="md:col-span-7 space-y-4 md:space-y-5 lg:space-y-6 md:bg-[#FFFDF9] md:border md:border-[#E4D7BE] md:rounded-3xl md:p-6 lg:p-8 md:shadow-2xs"
                  >
                    {/* Pilih Tanggal Kunjungan */}
                    <div className="space-y-1.5">
                      <label className="flex items-center gap-2 text-xs md:text-sm font-bold text-[#18211C]">
                        <Calendar className="w-4 h-4 text-[#18211C]" />
                        <span>Pilih Tanggal Kunjungan</span>
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          value={bookingForm.date}
                          onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                          className="w-full h-11 md:h-12 px-3.5 rounded-xl bg-[#FFFDF9] md:bg-white border border-[#D8CEBC] text-xs sm:text-sm font-medium text-[#18211C] focus:outline-none focus:border-[#1B3B2B]"
                        />
                      </div>
                    </div>

                    {/* Pilih Metode Pembayaran (Mobile Ringkas) */}
                    <div className="space-y-1.5 md:hidden">
                      <label className="flex items-center gap-2 text-xs lg:text-sm font-bold text-[#18211C]">
                        <span className="w-4 h-4 rounded bg-[#18211C] text-[#FAF4E8] inline-flex items-center justify-center text-[9px]">
                          ■
                        </span>
                        <span>Pilih Metode Pembayaran</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowPaymentScreen(true)}
                        className="w-full rounded-xl bg-[#FFFDF9] hover:bg-[#FCF9F2] border border-[#C8C0AE] px-2.5 py-2 flex items-center justify-between gap-2 text-left transition-all cursor-pointer"
                      >
                        <div className="grid grid-cols-4 items-center flex-1 min-w-0 divide-x divide-[#E3DAC8] pr-1.5">
                          <div className="pr-1.5 min-w-0">
                            <div className="text-[9.5px] font-bold text-[#18211C] leading-tight truncate">
                              E-Wallet
                            </div>
                            <div className="mt-1 flex items-center gap-1 text-[7.5px] font-extrabold leading-none truncate">
                              <span className="text-[#EE4D2D]">ShopeePay</span>
                              <span className="text-[#118EEA]">DANA</span>
                            </div>
                          </div>

                          <div className="px-1.5 min-w-0">
                            <div className="text-[8.5px] font-bold text-[#18211C] leading-tight truncate">
                              Kartu Kredit / Debit
                            </div>
                            <div className="mt-1 flex items-center gap-1 leading-none">
                              <span className="text-[8.5px] font-black italic text-[#1A1F71] tracking-tighter">
                                VISA
                              </span>
                              <span className="inline-flex items-center shrink-0">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#EB001B] inline-block" />
                                <span className="w-2.5 h-2.5 rounded-full bg-[#F79E1B] -ml-1 inline-block opacity-90" />
                              </span>
                            </div>
                          </div>

                          <div className="px-1.5 min-w-0">
                            <div className="text-[9px] font-bold text-[#18211C] leading-tight truncate">
                              Transfer Bank
                            </div>
                            <div className="mt-1 flex flex-wrap items-center gap-x-1 gap-y-0.5 text-[7px] font-extrabold leading-none">
                              <span className="text-[#005CA8]">BCA</span>
                              <span className="text-[#003D79]">mandiri</span>
                              <span className="text-[#E05A2B]">BNI</span>
                            </div>
                          </div>

                          <div className="pl-1.5 min-w-0">
                            <div className="text-[9.5px] font-bold text-[#18211C] leading-tight truncate">
                              Qris
                            </div>
                            <div className="mt-1 inline-flex items-center px-1 py-0.5 border border-[#18211C] rounded-[2px] text-[7px] font-black tracking-tighter text-[#18211C] leading-none">
                              QRIS
                            </div>
                          </div>
                        </div>

                        <span className="px-4 py-1.5 rounded-lg border border-[#A8A08E] bg-white text-[11px] font-bold text-[#18211C] tracking-wide shrink-0">
                          PILIH
                        </span>
                      </button>
                    </div>

                    {/* Jenis Tiket */}
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-xs md:text-sm font-bold text-[#18211C]">
                        <Ticket className="w-4 h-4 text-[#18211C]" />
                        <span>Jenis Tiket</span>
                      </label>

                      <div className="space-y-2.5">
                        {TICKET_OPTIONS.map((option) => {
                          const isSelected = bookingForm.ticketType === option.id;
                          const isVip = option.id === 'vip';
                          return (
                            <button
                              key={option.id}
                              type="button"
                              onClick={() =>
                                setBookingForm({ ...bookingForm, ticketType: option.id })
                              }
                              className={`w-full rounded-xl p-3 md:px-4 md:py-3.5 lg:px-5 lg:py-4 flex items-center justify-between gap-3 text-left transition-all cursor-pointer ${
                                isSelected
                                  ? 'border-2 border-[#18211C] shadow-2xs'
                                  : 'border border-[#DDD2BE]'
                              } ${isVip ? 'bg-[#F5E9C8]' : 'bg-[#FFFDF9]'}`}
                            >
                              <div className="flex items-center gap-2.5">
                                <span
                                  className={`w-5 h-5 rounded-full flex items-center justify-center border shrink-0 ${
                                    isSelected
                                      ? 'bg-[#1B3B2B] border-[#1B3B2B] text-white'
                                      : 'border-[#B8B0A0] bg-white'
                                  }`}
                                >
                                  {isSelected && <span className="text-[11px] font-bold">✓</span>}
                                </span>
                                <div>
                                  <div className="text-xs sm:text-sm font-bold text-[#18211C] flex items-center gap-1.5">
                                    {option.id === 'vip' && (
                                      <Crown className="w-3.5 h-3.5 text-[#B78920]" />
                                    )}
                                    {option.id === 'pelajar' && (
                                      <GraduationCap className="w-4 h-4 text-[#18211C]" />
                                    )}
                                    <span>{option.name}</span>
                                  </div>
                                  <div className="text-[11px] md:text-xs text-[#4B524E]">{option.subtitle}</div>
                                </div>
                              </div>
                              <div className="text-xs sm:text-sm font-extrabold text-[#18211C] shrink-0">
                                {formatRupiah(option.price)}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Jumlah Pengunjung */}
                    <div className="space-y-1.5">
                      <label className="flex items-center gap-2 text-xs md:text-sm font-bold text-[#18211C]">
                        <User className="w-4 h-4 text-[#18211C]" />
                        <span>Jumlah Pengunjung</span>
                      </label>
                      <div className="inline-flex items-center gap-3 rounded-full bg-[#FFFDF9] border border-[#D8CEBC] px-2.5 py-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            setBookingForm((prev) => ({ ...prev, qty: Math.max(1, prev.qty - 1) }))
                          }
                          aria-label="Kurangi jumlah pengunjung"
                          className="w-8 h-8 rounded-full hover:bg-[#EFE4CE] flex items-center justify-center text-[#18211C] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-sm font-bold text-[#18211C] min-w-[24px] text-center">
                          {bookingForm.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setBookingForm((prev) => ({ ...prev, qty: Math.min(20, prev.qty + 1) }))
                          }
                          aria-label="Tambah jumlah pengunjung"
                          className="w-8 h-8 rounded-full hover:bg-[#EFE4CE] flex items-center justify-center text-[#18211C] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Pilih Metode Pembayaran (Khusus iPad & Web Desktop: 4 Kartu Langsung) */}
                    <div className="hidden md:block space-y-2.5 pt-1">
                      <label className="flex items-center gap-2 text-xs md:text-sm font-bold text-[#18211C]">
                        <span className="w-4 h-4 rounded bg-[#18211C] text-[#FAF4E8] inline-flex items-center justify-center text-[9px]">
                          ■
                        </span>
                        <span>Pilih Metode Pembayaran</span>
                      </label>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
                        {[
                          {
                            id: 'Midtrans (VA, E-Wallet, Qris)',
                            title: 'Midtrans',
                            desc: 'VA, E-Wallet, QRIS',
                          },
                          {
                            id: 'Transfer Bank',
                            title: 'Transfer Bank',
                            desc: 'BCA, BRI, BNI, Mandiri',
                          },
                          {
                            id: 'E-Wallet',
                            title: 'E-Wallet',
                            desc: 'DANA, ShopeePay, OVO',
                          },
                          {
                            id: 'Kartu Kredit / Debit',
                            title: 'Kartu Kredit / Debit',
                            desc: 'VISA, MasterCard',
                          },
                        ].map((method) => {
                          const active = bookingForm.paymentMethod === method.id;
                          return (
                            <button
                              key={method.id}
                              type="button"
                              onClick={() =>
                                setBookingForm({ ...bookingForm, paymentMethod: method.id })
                              }
                              className={`w-full rounded-xl bg-[#FFFDF9] px-4 py-3 flex items-center justify-between gap-2 text-left transition-all cursor-pointer ${
                                active
                                  ? 'border-2 border-[#1B3B2B] shadow-2xs'
                                  : 'border border-[#DDD2BE]'
                              }`}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <div className="w-8 h-8 rounded-lg bg-[#FAF4E8] border border-[#E4D7BE] flex items-center justify-center text-[#1B3B2B] text-xs font-bold shrink-0">
                                  ⇄
                                </div>
                                <div className="min-w-0">
                                  <div className="text-xs md:text-sm font-bold text-[#18211C] truncate">
                                    {method.title}
                                  </div>
                                  <div className="text-[11px] md:text-xs text-[#5A625D] truncate">{method.desc}</div>
                                </div>
                              </div>
                              <span
                                className={`w-5 h-5 rounded-full flex items-center justify-center border shrink-0 ${
                                  active
                                    ? 'bg-[#1B3B2B] border-[#1B3B2B] text-white'
                                    : 'border-[#B8B0A0]'
                                }`}
                              >
                                {active && <span className="text-[10px] font-bold">✓</span>}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {/* Bar Total Harga Web */}
                      <div className="rounded-xl bg-[#F4E6C4] border border-[#E3CFA0] px-5 py-4 flex items-center justify-between">
                        <span className="text-xs md:text-sm text-[#4B524E]">
                          Total ({bookingForm.qty} tiket)
                        </span>
                        <span className="text-lg md:text-xl font-extrabold text-[#18211C]">
                          {formatRupiah(totalPrice)}
                        </span>
                      </div>
                    </div>

                    {/* Tombol Lanjut ke Pembayaran */}
                    <button
                      type="submit"
                      className="w-full h-11 md:h-12 rounded-xl bg-[#1B3B2B] hover:bg-[#132B1F] active:scale-[0.99] text-[#FAF4E8] font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                    >
                      <span>Lanjut ke Pembayaran</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>

                  {/* Kolom Kanan: Section DESKRIPSI */}
                  <div className="md:col-span-5 space-y-2.5 md:space-y-4 pt-2 md:pt-0 md:sticky md:top-24">
                    <button
                      type="button"
                      onClick={() => setShowDescriptionAccordion((prev) => !prev)}
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#FFFDF9] border border-[#D8CEBC] text-xs font-extrabold tracking-wide text-[#18211C] cursor-pointer"
                    >
                      <span>DESKRIPSI</span>
                      {showDescriptionAccordion ? (
                        <ChevronDown className="w-4 h-4" />
                      ) : (
                        <ChevronUp className="w-4 h-4" />
                      )}
                    </button>

                    {showDescriptionAccordion && (
                      <div className="space-y-3 md:space-y-4">
                        {TICKET_OPTIONS.map((item) => (
                          <div
                            key={`desc-${item.id}`}
                            className="rounded-xl md:rounded-2xl bg-[#F4E6C4] border border-[#E3CFA0] p-4 md:p-5 space-y-1.5 md:space-y-2 text-[11.5px] md:text-[13px] text-[#2F2B21] leading-relaxed"
                          >
                            <div className="font-bold text-xs sm:text-sm text-[#18211C]">
                              {item.name} ({formatRupiah(item.price)})
                            </div>
                            <div>
                              <span className="font-semibold">Versi singkat:</span> {item.shortDesc}
                            </div>
                            <div>
                              <span className="font-semibold">Versi lengkap:</span> {item.fullDesc}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

          {/* ------------------------------------------------------------------
              TAB RIWAYAT TIKET (KHUSUS IPAD & WEB DESKTOP)
             ------------------------------------------------------------------ */}
          {!showDownloadedScreen && !showYourTicketScreen && activeTab === 'riwayat' && (
            <div className="w-full max-w-5xl mx-auto px-4 md:px-6 lg:px-10 pt-6 md:pt-8 lg:pt-10 pb-12">
              <div className="rounded-3xl overflow-hidden bg-white border border-[#E4D7BE] shadow-lg">
                <div className="relative z-10 flex items-center justify-between gap-4 bg-[#FFF1D6] px-6 md:px-8 py-5 md:py-6 shadow-[0_3px_6px_rgba(0,0,0,0.12)]">
                  <div className="flex items-center gap-3 md:gap-4">
                    <Clock className="w-7 h-7 md:w-9 md:h-9 text-[#18211C]" />
                    <h1
                      className="text-2xl md:text-[30px] lg:text-[32px] font-bold text-[#18211C]"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      Riwayat Tiket
                    </h1>
                  </div>
                  <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-[#1B3B2B]/10 text-[#1B3B2B] text-xs font-semibold">
                    {tickets.length} tiket
                  </span>
                </div>

                <div className="p-4 md:p-6 lg:p-8 space-y-4 md:space-y-5">
                  {paginatedTickets.map((item) => (
                    <TicketHistoryRow
                      key={`web-history-${item.id}`}
                      item={item}
                      onOpen={(ticket) => openYourTicketView(ticket)}
                    />
                  ))}
                  <div className="pt-2">
                    <HistoryPagination
                      page={historyPage}
                      totalPages={totalPages}
                      onChange={setHistoryPage}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ------------------------------------------------------------------
              TAB 3: TENTANG MUSEUM (MOBILE, IPAD & WEB DESKTOP 2 KOLOM)
             ------------------------------------------------------------------ */}
          {!showDownloadedScreen && !showYourTicketScreen && activeTab === 'tentang' && (
            <div className="bg-[#FAF4E8] pb-6 md:pb-14">
              {/* Foto Tentang Museum memakai ukuran dan jarak yang konsisten dengan gambar Beranda */}
              <div className="w-full max-w-7xl mx-auto px-4 md:px-6 lg:px-10 pt-3 md:pt-7">
                <div className="w-full h-[220px] sm:h-[280px] md:h-[340px] lg:h-[430px] xl:h-[460px] rounded-2xl md:rounded-3xl overflow-hidden border border-[#D4E2F0] md:border-[#E4D7BE] shadow-xs md:shadow-md bg-[#E8E0D2]">
                  <img
                    src={heroImage}
                    alt="Museum Lawang Sewu"
                    className="block md:hidden w-full h-full object-cover object-center"
                  />
                  <img
                    src={museumPhoto}
                    alt="Museum Lawang Sewu"
                    className="hidden md:block w-full h-full object-cover object-[50%_38%]"
                  />
                </div>
              </div>
              <div className="relative w-full h-14 md:h-0">
                <div className="md:hidden absolute top-2.5 left-3.5 right-3.5 flex items-center justify-between z-10">
                  <button
                    type="button"
                    onClick={() => resetBookingFlow('beranda')}
                    aria-label="Kembali ke Beranda"
                    className="w-9 h-9 rounded-full bg-[#F7EEDB]/95 hover:bg-white text-[#18211C] border border-[#DFD0B3] shadow-sm flex items-center justify-center transition-all cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>

                  <div className="px-4 py-1.5 rounded-full bg-[#F7EEDB]/95 border border-[#DFD0B3] shadow-sm text-xs font-bold text-[#18211C]">
                    Tentang Museum
                  </div>

                  <span className="w-9" />
                </div>
              </div>

              {/* Konten Utama Tentang Museum: 1 Kolom Mobile, 2 Kolom iPad & Web Desktop */}
              <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-10 -mt-3 md:mt-8 lg:mt-10 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-7 lg:gap-12 items-start">
                  {/* Kolom Kiri (7 Kolom iPad/Desktop): Narasi & Tab Gedung */}
                  <div className="md:col-span-7 space-y-5 md:space-y-6 lg:space-y-8">
                    <div className="rounded-3xl md:rounded-none bg-[#FFFDF9] md:bg-transparent border border-[#E6D9C0] md:border-none p-5 md:p-0 shadow-xs md:shadow-none space-y-3.5 md:space-y-4 lg:space-y-5 text-center md:text-left">
                      <div>
                        <div className="hidden md:block text-[11px] font-bold tracking-[0.18em] text-[#5A625D] uppercase mb-1">
                          TENTANG MUSEUM
                        </div>
                        <h1
                          className="text-[24px] md:text-[32px] lg:text-[40px] font-bold text-[#18211C] leading-tight"
                          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                        >
                          Museum Lawang Sewu
                        </h1>
                        <p
                          className="text-[13.5px] md:text-base lg:text-lg font-semibold text-[#2E3832] mt-0.5 md:mt-1"
                          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                        >
                          Warisan Berharga Kota Semarang
                        </p>
                      </div>

                      <div className="space-y-3 md:space-y-3.5 lg:space-y-4 text-left text-[11.5px] md:text-sm lg:text-[15px] text-[#3E4541] leading-[1.68] md:leading-[1.75] lg:leading-[1.8]">
                        <p>
                          Museum Lawang Sewu merupakan salah satu bangunan bersejarah yang menjadi
                          kebanggaan Kota Semarang. Dahulu, bangunan ini digunakan sebagai kantor
                          perusahaan kereta api Hindia Belanda, Nederlands-Indische Spoorweg
                          Maatschappij (NIS).
                        </p>
                        <p>
                          Dengan arsitektur kolonial yang khas, jendela-jendela besar, serta
                          lorong-lorong megah, Lawang Sewu menyimpan cerita panjang tentang
                          perkembangan perkeretaapian di Indonesia.
                        </p>
                        <p>
                          Kini, Lawang Sewu menjadi destinasi wisata sejarah yang menarik untuk
                          dikunjungi sekaligus tempat mengenal lebih dekat peninggalan masa lalu.
                        </p>
                        <p className="md:hidden font-medium text-[#2A302C]">
                          Yuk, jelajahi keindahan dan kisah sejarah Lawang Sewu secara langsung,
                          serta jadilah bagian dari perjalanan mengenal warisan budaya Indonesia!
                        </p>
                      </div>

                      {/* Kotak Alamat & Tombol Lihat Lokasi */}
                      <div className="rounded-2xl bg-[#FFFDF9] border border-[#E4D7BE] overflow-hidden text-left shadow-2xs md:flex md:items-center md:justify-between md:gap-3 md:p-4">
                        <div className="p-3 md:p-0 flex items-center gap-2.5 bg-[#FAF7F0] md:bg-transparent">
                          <MapPin className="w-4 h-4 text-[#2C5E3B] shrink-0" />
                          <div className="text-[11.5px] md:text-sm font-bold text-[#18211C] leading-snug">
                            Jl. Pemuda No. 148, Semarang, Jawa Tengah
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            showToast('Lokasi: Jl. Pemuda No. 148, Sekayu, Kota Semarang')
                          }
                          className="w-full md:w-auto shrink-0 py-2 px-4 bg-[#E6E8E5] md:bg-[#FAF4E8] hover:bg-[#DCE0DB] border-t md:border border-[#8E968E] md:border-[#D8CEBC] md:rounded-xl md:py-2.5 text-xs md:text-sm font-bold text-[#18211C] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                        >
                          <span>Lihat Lokasi</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Bagian: Apa saja yang bisa dilihat? */}
                    <div className="space-y-3">
                      <h2
                        className="text-[18px] md:text-[22px] lg:text-[26px] font-bold text-[#18211C]"
                        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                      >
                        Apa saja yang bisa dilihat?
                      </h2>

                      <div className="flex items-center gap-1.5 md:gap-2 overflow-x-auto pb-1">
                        {Object.entries(ABOUT_BUILDINGS).map(([key, item]) => {
                          const active = aboutBuildingKey === key;
                          return (
                            <button
                              key={key}
                              type="button"
                              onClick={() => setAboutBuildingKey(key)}
                              className={`px-3.5 md:px-4 lg:px-5 py-1.5 md:py-2 rounded-full text-[11px] md:text-xs lg:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                                active
                                  ? 'bg-[#1B3B2B] text-[#FAF4E8] shadow-2xs'
                                  : 'bg-[#FFFDF9] text-[#2B312E] border border-[#DDD2BE] hover:bg-[#F5EFE2]'
                              }`}
                            >
                              {item.tabLabel}
                            </button>
                          );
                        })}
                      </div>

                      {/* Kartu Detail Gedung Aktif */}
                      {(() => {
                        const currentBuilding =
                          ABOUT_BUILDINGS[aboutBuildingKey] || ABOUT_BUILDINGS.gedungA;
                        return (
                          <div className="rounded-2xl bg-[#FFFDF9] border border-[#E4D7BE] overflow-hidden shadow-2xs">
                            <div className="md:hidden">
                              {currentBuilding.hasGalleryInterior ? (
                                <div className="relative h-28 w-full overflow-hidden bg-[#ECE6DA] border-b border-[#DDD2BE]">
                                  <svg
                                    viewBox="0 0 380 120"
                                    preserveAspectRatio="xMidYMid slice"
                                    fill="none"
                                    className="w-full h-full"
                                  >
                                    <rect x="0" y="0" width="380" height="120" fill="#F3EFE6" />
                                    <rect x="132" y="26" width="26" height="54" fill="#5A4D41" />
                                    <rect x="176" y="26" width="26" height="54" fill="#5A4D41" />
                                    <rect x="220" y="26" width="26" height="54" fill="#5A4D41" />
                                    <rect x="0" y="92" width="380" height="28" fill="#D5CEC0" />
                                  </svg>
                                </div>
                              ) : (
                                <>
                                  <div
                                    className="h-14 w-full"
                                    style={{ backgroundColor: currentBuilding.topBarColor }}
                                  />
                                  <div
                                    className="h-11 w-full"
                                    style={{ backgroundColor: currentBuilding.bottomBarColor }}
                                  />
                                </>
                              )}
                            </div>

                            <div className="p-4 md:p-6 lg:p-7 space-y-2.5 md:space-y-3.5 text-left">
                              <h3
                                className="text-[19px] md:text-[22px] lg:text-2xl font-bold text-[#18211C]"
                                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                              >
                                {currentBuilding.title}
                              </h3>
                              <div className="flex items-start justify-between gap-3">
                                <div className="text-[11px] md:text-sm text-[#3E4541] leading-relaxed md:leading-7 space-y-0.5">
                                  <div className="font-semibold text-[#18211C]">
                                    {currentBuilding.summary}
                                  </div>
                                  <p>{currentBuilding.detail}</p>
                                </div>
                                <span className="md:hidden w-16 h-6 rounded-lg bg-[#EFE4CE] shrink-0 mt-1" />
                              </div>

                              <div className="pt-1 flex flex-wrap gap-2">
                                {currentBuilding.tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className="px-3 py-1 rounded-full bg-[#F4E6C4] text-[#2F2B21] text-[10.5px] md:text-xs md:px-4 font-medium"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </div>

                  {/* Kolom Kanan (5 Kolom iPad/Desktop): Fasilitas & Info Kunjungan */}
                  <div className="md:col-span-5 space-y-5 md:space-y-6 lg:space-y-8 md:sticky md:top-24">
                    {/* Bagian: Fasilitas */}
                    <div className="space-y-2.5">
                      <h2
                        className="text-[18px] md:text-[20px] lg:text-[22px] font-bold text-[#18211C]"
                        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                      >
                        Fasilitas
                      </h2>

                      <div className="grid grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-2.5 md:gap-3 lg:gap-4">
                        <div className="rounded-xl bg-[#FFFDF9] border border-[#E4D7BE] p-3.5 md:p-4 lg:p-5 space-y-1 text-left">
                          <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-[#2563EB] text-white text-[11px] font-bold">
                            P
                          </span>
                          <div className="text-xs md:text-sm font-bold text-[#18211C] pt-0.5">Area parkir</div>
                          <div className="text-[10.5px] md:text-xs text-[#5A625D]">Motor dan mobil</div>
                        </div>

                        <div className="rounded-xl bg-[#FFFDF9] border border-[#E4D7BE] p-3.5 md:p-4 lg:p-5 space-y-1 text-left">
                          <Landmark className="w-4 h-4 text-[#9C6B3A]" />
                          <div className="text-xs md:text-sm font-bold text-[#18211C] pt-0.5">Musala</div>
                          <div className="text-[10.5px] md:text-xs text-[#5A625D]">Di area museum</div>
                        </div>

                        <div className="rounded-xl bg-[#FFFDF9] border border-[#E4D7BE] p-3.5 md:p-4 lg:p-5 space-y-1 text-left">
                          <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-[#2563EB] text-white text-[10px] font-bold">
                            WC
                          </span>
                          <div className="text-xs md:text-sm font-bold text-[#18211C] pt-0.5">Toilet</div>
                          <div className="text-[10.5px] md:text-xs text-[#5A625D]">Di beberapa titik</div>
                        </div>

                        <div className="rounded-xl bg-[#FFFDF9] border border-[#E4D7BE] p-3.5 md:p-4 lg:p-5 space-y-1 text-left">
                          <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-[#7C5233] text-white text-[10px] font-bold">
                            ☕
                          </span>
                          <div className="text-xs md:text-sm font-bold text-[#18211C] pt-0.5">
                            Kafe dan suvenir
                          </div>
                          <div className="text-[10.5px] md:text-xs text-[#5A625D]">Dekat pintu keluar</div>
                        </div>
                      </div>
                    </div>

                    {/* Bagian: Info kunjungan */}
                    <div className="space-y-2.5">
                      <h2
                        className="text-[18px] md:text-[20px] lg:text-[22px] font-bold text-[#18211C]"
                        style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                      >
                        Info kunjungan
                      </h2>

                      <div className="rounded-2xl bg-[#FFFDF9] border border-[#E4D7BE] divide-y divide-[#EFE5D1] text-xs md:text-sm overflow-hidden">
                        <div className="px-4 md:px-5 py-3 md:py-3.5 lg:py-4 flex items-center justify-between gap-2">
                          <span className="text-[#5A625D]">Jam operasional</span>
                          <span className="font-bold text-[#18211C] text-right">08.00 - 16.00 WIB</span>
                        </div>
                        <div className="px-4 md:px-5 py-3 md:py-3.5 lg:py-4 flex items-center justify-between gap-2">
                          <span className="text-[#5A625D]">Alamat</span>
                          <span className="font-bold text-[#18211C] text-right">
                            Jl. Pemuda No. 148, Semarang
                          </span>
                        </div>
                        <div className="px-4 md:px-5 py-3 md:py-3.5 lg:py-4 flex items-center justify-between gap-2">
                          <span className="text-[#5A625D]">Harga mulai</span>
                          <span className="font-bold text-[#18211C]">Rp 10.000</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Web iPad & Desktop */}
        <DesktopWebFooter
          flush={
            showDownloadedScreen ||
            showYourTicketScreen ||
            (activeTab === 'pesan' && (Boolean(paymentResult) || showPaymentScreen))
          }
        />

        {/* Tombol Floating Riwayat Tiket (Khusus Mobile) */}
        {!showYourTicketScreen && !showDownloadedScreen && (
          <button
            type="button"
            onClick={() => {
              setHistoryPage(1);
              setSelectedTicketDetail(null);
              setShowHistoryModal(true);
            }}
            aria-label="Riwayat Tiket"
            className="md:hidden fixed sm:absolute right-5 bottom-20 z-30 w-13 h-13 rounded-full bg-[#E3CE9E] hover:bg-[#D9C08B] active:scale-95 text-[#1B3B2B] shadow-lg border border-[#CBB37F] flex items-center justify-center transition-all cursor-pointer"
          >
            <Ticket className="w-6 h-6 stroke-[2.2]" />
            <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-[#1B3B2B] text-[#FAF4E8] text-[10px] font-bold flex items-center justify-center">
              {tickets.length}
            </span>
          </button>
        )}

        {/* Navigasi Bawah 3 Tab (Khusus Mobile) */}
        {!showYourTicketScreen && !showDownloadedScreen && (
          <nav className="md:hidden sticky bottom-0 z-30 bg-[#FBF1D9] border-t border-[#E4D7BE] shadow-[0_-4px_14px_rgba(60,45,20,0.08)] px-4 py-2.5 grid grid-cols-3 items-center">
            <button
              type="button"
              onClick={() => resetBookingFlow('beranda')}
              className={`flex flex-col items-center gap-1 py-0.5 cursor-pointer transition-colors ${
                activeTab === 'beranda' ? 'text-[#1B3B2B] font-bold' : 'text-[#5A625D] font-medium'
              }`}
            >
              <Home className="w-5 h-5" fill={activeTab === 'beranda' ? 'currentColor' : 'none'} />
              <span className="text-[11px]">Beranda</span>
            </button>

            <button
              type="button"
              onClick={() => resetBookingFlow('pesan')}
              className={`flex flex-col items-center gap-1 py-0.5 cursor-pointer transition-colors ${
                activeTab === 'pesan' ? 'text-[#1B3B2B] font-bold' : 'text-[#5A625D] font-medium'
              }`}
            >
              <ArrowDownCircle className="w-5 h-5" />
              <span className="text-[11px]">Pesan Tiket</span>
            </button>

            <button
              type="button"
              onClick={() => resetBookingFlow('tentang')}
              className={`flex flex-col items-center gap-1 py-0.5 cursor-pointer transition-colors ${
                activeTab === 'tentang' ? 'text-[#1B3B2B] font-bold' : 'text-[#5A625D] font-medium'
              }`}
            >
              <Landmark className="w-5 h-5" />
              <span className="text-[11px]">Tentang Museum</span>
            </button>
          </nav>
        )}

        {/* Modal Riwayat Tiket */}
        {showHistoryModal && (
          <div
            className="fixed inset-0 z-[25] lg:z-50 bg-black/30 backdrop-blur-sm flex items-center justify-center px-2 pt-[76px] pb-[70px] lg:p-3"
            onClick={() => {
              setShowHistoryModal(false);
              setSelectedTicketDetail(null);
            }}
          >
            <div
              onClick={(ev) => ev.stopPropagation()}
              className="w-full max-w-[440px] rounded-3xl overflow-hidden bg-white shadow-2xl max-h-full overflow-y-auto"
            >
              <div className="relative z-10 flex items-center justify-between gap-3 bg-[#FFF1D6] px-5 py-5 shadow-[0_3px_6px_rgba(0,0,0,0.12)]">
                <div className="flex items-center gap-3">
                  <Clock className="w-8 h-8 text-[#18211C]" />
                  <h3 className="text-[22px] font-bold text-[#18211C]">Riwayat Tiket</h3>
                </div>
                <button
                  type="button"
                  aria-label="Tutup"
                  onClick={() => {
                    setShowHistoryModal(false);
                    setSelectedTicketDetail(null);
                  }}
                  className="p-1.5 rounded-full hover:bg-[#E7D3A6] text-[#18211C] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-3">
                {!selectedTicketDetail ? (
                  <div className="space-y-3.5">
                    {paginatedTickets.map((item) => (
                      <TicketHistoryRow
                        key={item.id}
                        item={item}
                        onOpen={setSelectedTicketDetail}
                      />
                    ))}
                    <div className="pt-2">
                      <HistoryPagination
                        page={historyPage}
                        totalPages={totalPages}
                        onChange={setHistoryPage}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="rounded-2xl bg-[#FFFDF9] border border-[#E4D7BE] p-4 space-y-3 text-center">
                    <div className="text-xs font-semibold text-[#5A625D]">
                      Kode Booking: <span className="font-mono text-[#18211C]">{selectedTicketDetail.code}</span>
                    </div>
                    <QrCodeGraphic
                      locked={isTicketLocked(selectedTicketDetail)}
                      label={selectedTicketDetail.code}
                    />
                    <div className="text-xs text-[#4B524E] space-y-1">
                      <div className="font-bold text-sm text-[#18211C]">
                        {selectedTicketDetail.museum}
                      </div>
                      <div>
                        {selectedTicketDetail.date} • {selectedTicketDetail.time}
                      </div>
                      <div>Total: {formatRupiah(selectedTicketDetail.price)}</div>
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setSelectedTicketDetail(null)}
                        className="flex-1 h-9 rounded-xl border border-[#D8CEBC] text-xs font-semibold text-[#18211C] cursor-pointer"
                      >
                        Kembali
                      </button>
                      <button
                        type="button"
                        onClick={() => openYourTicketView(selectedTicketDetail)}
                        className="flex-1 h-9 rounded-xl bg-[#1B3B2B] text-[#FAF4E8] text-xs font-semibold cursor-pointer"
                      >
                        Buka Kartu Tiket
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}