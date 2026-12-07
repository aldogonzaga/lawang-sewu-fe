import React from 'react';
import { LogOut, Monitor, Smartphone } from 'lucide-react';
import { MuseumLawangSewuLogo } from './MuseumVisuals';

export function DashboardHeader({ activeTab, onSelectTab, onLogout, layoutMode, onToggleLayoutMode }) {
  const navItems = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'pesan', label: 'Pesan Tiket' },
    { id: 'riwayat', label: 'Riwayat' },
    { id: 'tentang', label: 'Tentang Museum' },
  ];

  const isDesktop = layoutMode === 'desktop';

  return (
    <header
      className={`sticky top-0 z-30 bg-[#FAF4E8]/95 backdrop-blur-xs border-b border-[#E7DAC0] py-3 ${
        isDesktop ? 'px-6 md:px-10' : 'px-4'
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onSelectTab('beranda')}
          className="text-left cursor-pointer shrink-0"
        >
          <MuseumLawangSewuLogo compact />
        </button>

        {/* Navigasi Tengah Khusus Web Desktop */}
        {isDesktop && (
          <nav className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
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
        )}

        <div className="flex items-center gap-1.5 shrink-0">
          {/* Pengalih Tampilan Web Desktop / Mobile */}
          <div className="inline-flex items-center rounded-xl bg-[#EFE4CE] p-0.5 border border-[#DFD0B3]">
            <button
              type="button"
              onClick={() => onToggleLayoutMode('desktop')}
              title="Tampilan Web Desktop"
              className={`px-2 py-1 rounded-lg text-[10.5px] font-bold inline-flex items-center gap-1 transition-all cursor-pointer ${
                isDesktop
                  ? 'bg-[#1B3B2B] text-[#FAF4E8] shadow-2xs'
                  : 'text-[#4B524E] hover:text-[#18211C]'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Web</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleLayoutMode('mobile')}
              title="Tampilan Mobile"
              className={`px-2 py-1 rounded-lg text-[10.5px] font-bold inline-flex items-center gap-1 transition-all cursor-pointer ${
                !isDesktop
                  ? 'bg-[#1B3B2B] text-[#FAF4E8] shadow-2xs'
                  : 'text-[#4B524E] hover:text-[#18211C]'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>HP</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onLogout}
            aria-label="Keluar dari akun"
            title="Keluar"
            className="w-9 h-9 rounded-xl hover:bg-[#EFE4CE] active:scale-95 text-[#18211C] flex items-center justify-center transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4 stroke-[2.2]" />
          </button>
        </div>
      </div>
    </header>
  );
}

// ============================================================================
// KOMPONEN FOOTER WEB DESKTOP
// ============================================================================
export function DesktopWebFooter({ visible }) {
  if (!visible) return null;

  return (
    <footer className="bg-[#1B3B2B] text-[#FAF4E8] mt-12 border-t border-[#132B1F]">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-9">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 pb-7 border-b border-[#FAF4E8]/15">
          <div className="md:col-span-5 space-y-1.5">
            <h3
              className="text-xl font-bold text-[#FAF4E8]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Museum Lawang Sewu
            </h3>
            <p className="text-xs text-[#FAF4E8]/75">
              Warisan berharga Kota Semarang sejak 1907.
            </p>
          </div>

          <div className="md:col-span-4 space-y-1 text-xs">
            <div className="font-bold text-[#FAF4E8]">Jam Operasional</div>
            <div className="text-[#FAF4E8]/80">Setiap hari, 08.00 - 16.00 WIB</div>
          </div>

          <div className="md:col-span-3 space-y-1 text-xs">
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
