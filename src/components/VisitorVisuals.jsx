import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Clock,
  Crown,
  GraduationCap,
  Lock,
  LogOut,
  Menu,
  Ticket,
  User,
  X,
} from 'lucide-react';
import heroImage from '../assets/hero.webp';
import museumLogo from '../assets/museum-logo.png';
import { formatRupiah } from '../utils/format';
import { isTicketLocked, ticketStatusMeta } from '../utils/ticketStatus';

export function MuseumHeaderLogoMobile() {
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

export function BottomMegamendungOrnament({ className = '' }) {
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

export function TicketHistoryRow({ item, onOpen }) {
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

export function HistoryPagination({ page, totalPages, onChange }) {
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

export function ResultTicketThumb() {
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

export function QrCodeGraphic({ locked = false, label = 'LW-TICKET' }) {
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

export function PesanTiketIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <g transform="rotate(-35 12 12)">
        <path d="M4 7a1.5 1.5 0 0 1 1.5-1.5h13A1.5 1.5 0 0 1 20 7v2.4a2.2 2.2 0 0 0 0 5.2V17a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17v-2.4a2.2 2.2 0 0 0 0-5.2V7Z" />
        <circle cx="12" cy="8.7" r="0.65" fill="currentColor" stroke="none" />
        <circle cx="12" cy="10.9" r="0.65" fill="currentColor" stroke="none" />
        <circle cx="12" cy="13.1" r="0.65" fill="currentColor" stroke="none" />
        <circle cx="12" cy="15.3" r="0.65" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

export function DashboardHeader({ activeTab, onSelectTab, onLogout, user }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'pesan', label: 'Pesan Tiket' },
    { id: 'riwayat', label: 'Riwayat' },
    { id: 'tentang', label: 'Tentang Museum' },
  ];

  const displayName = user?.name || user?.username || 'Pengunjung';
  const displayEmail = user?.email || 'pengunjung@lawangsewu.id';

  return (
    <header className="sticky top-0 z-30 bg-[#FBF1D9] md:bg-[#FAF4E8]/95 backdrop-blur-xs border-b border-[#E7DAC0] px-4 md:px-6 lg:px-10 py-3 rounded-b-3xl md:rounded-none shadow-[0_6px_14px_rgba(60,45,20,0.14)] md:shadow-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 md:gap-4">
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onSelectTab('beranda');
          }}
          className="text-left cursor-pointer shrink-0"
        >
          <MuseumHeaderLogoMobile />
        </button>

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

        {/* Tombol Keluar langsung di Desktop */}
        <button
          type="button"
          onClick={onLogout}
          aria-label="Keluar dari akun"
          title="Keluar"
          className="hidden md:flex w-10 h-10 rounded-xl hover:bg-[#EFE4CE] active:scale-95 text-[#18211C] items-center justify-center transition-all cursor-pointer shrink-0"
        >
          <LogOut className="w-5 h-5 stroke-[2.2]" />
        </button>

        {/* Menu 3 Baris Khusus Mobile */}
        <div className="relative md:hidden shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Menu akun"
            aria-expanded={mobileMenuOpen}
            className="w-10 h-10 rounded-xl hover:bg-[#EFE4CE] active:scale-95 text-[#18211C] flex items-center justify-center transition-all cursor-pointer"
          >
            <Menu className="w-5 h-5 stroke-[2.2]" />
          </button>

          {mobileMenuOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setMobileMenuOpen(false)}
                aria-hidden="true"
              />
              <div className="absolute right-0 mt-2.5 w-72 rounded-2xl bg-white border border-[#ECE4D4] shadow-[0_12px_30px_rgba(0,0,0,0.16)] p-3.5 z-50">
                <span
                  aria-hidden="true"
                  className="absolute -top-1.5 right-3.5 w-3 h-3 bg-white border-l border-t border-[#ECE4D4] rotate-45"
                />
                <div className="rounded-xl bg-[#17382A] px-3.5 py-3 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-[#DDD0AE] text-[#17382A] flex items-center justify-center shrink-0">
                    <User className="w-6 h-6 stroke-[2]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-white truncate">{displayName}</div>
                    <div className="text-xs text-[#D3DDD6] truncate">{displayEmail}</div>
                  </div>
                </div>

                <div className="my-3 border-t border-[#E6E1D6]" />

                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLogout();
                  }}
                  className="w-full py-2.5 rounded-xl bg-[#FDECEC] hover:bg-[#FADADA] active:scale-[0.99] text-[#C0392B] font-bold text-xs tracking-wide inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <LogOut className="w-4 h-4 stroke-[2.2]" />
                  <span>LOG OUT</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export function DesktopWebFooter({ flush = false }) {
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

export function TicketHistoryModal({
  open,
  onClose,
  selectedTicketDetail,
  onSelectTicketDetail,
  paginatedTickets,
  historyPage,
  totalPages,
  onPageChange,
  onOrderTicket,
  onOpenYourTicketView,
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[25] lg:z-50 bg-black/30 backdrop-blur-sm flex items-center justify-center px-2 pt-[76px] pb-[70px] lg:p-3"
      onClick={onClose}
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
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-[#E7D3A6] text-[#18211C] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3">
          {!selectedTicketDetail ? (
            paginatedTickets.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#D8CEBC] bg-[#FBF8EF] px-5 py-10 text-center space-y-2.5">
                <p className="text-xs font-semibold text-[#18211C]">Belum ada riwayat tiket.</p>
                <button
                  type="button"
                  onClick={onOrderTicket}
                  className="h-8 px-4 rounded-full bg-[#1B3B2B] text-[#FAF4E8] text-[11px] font-semibold cursor-pointer"
                >
                  Pesan Tiket
                </button>
              </div>
            ) : (
              <div className="space-y-3.5">
                {paginatedTickets.map((item) => (
                  <TicketHistoryRow
                    key={item.id}
                    item={item}
                    onOpen={onSelectTicketDetail}
                  />
                ))}
                <div className="pt-2">
                  <HistoryPagination
                    page={historyPage}
                    totalPages={totalPages}
                    onChange={onPageChange}
                  />
                </div>
              </div>
            )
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
                  onClick={() => onSelectTicketDetail(null)}
                  className="flex-1 h-9 rounded-xl border border-[#D8CEBC] text-xs font-semibold text-[#18211C] cursor-pointer"
                >
                  Kembali
                </button>
                <button
                  type="button"
                  onClick={() => onOpenYourTicketView(selectedTicketDetail)}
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
  );
}
