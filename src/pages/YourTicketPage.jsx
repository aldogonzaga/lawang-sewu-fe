import { ArrowLeft, Calendar, Clock, Crown, Download, Hourglass } from 'lucide-react';
import heroImage from '../assets/hero.webp';
import museumCutout from '../assets/museum-cutout.png';
import museumLogo from '../assets/museum-logo.png';
import { BottomMegamendungOrnament, QrCodeGraphic } from '../components/VisitorVisuals';

export default function YourTicketPage({
  activeTicketDisplay,
  yourTicketVariant,
  yourTicketLocked,
  currentVariantMeta,
  onBack,
  onDownload,
}) {
  
  const scannedQty = activeTicketDisplay?.scanned_qty ?? 0;
  const totalQty = activeTicketDisplay?.qty ?? 1;
  const displayScannedQty = scannedQty > 0 ? scannedQty : 0;
  return (
    <div className="relative bg-[#F7EEDB] md:bg-[#FAF4E8] min-h-[760px] md:min-h-0 md:py-8 lg:py-12 md:px-6 lg:px-10 overflow-hidden">
      <div className="relative max-w-[440px] md:max-w-4xl mx-auto min-h-[760px] md:min-h-0 flex flex-col md:rounded-3xl md:overflow-hidden md:border md:border-[#E4D7BE] md:shadow-xl md:bg-[#FBF3E1]">
        <div className="relative z-20 px-4 md:px-6 py-3 md:py-4 bg-[#F7EEDB] md:border-b md:border-[#E7DAC0] flex items-center justify-center md:justify-between">
          <button
            type="button"
            onClick={onBack}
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
            className={`absolute top-0 right-3 md:right-6 w-[74px] md:w-[88px] pt-2.5 md:pt-3.5 pb-5 md:pb-6 text-center shadow-md border-x border-t ${yourTicketVariant === 'vip'
              ? 'bg-[#173325] border-[#C9A24D] text-[#F3D384]'
              : 'bg-[#1B4332] border-[#2E5843] text-[#FAF4E8]'
              }`}
            style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 88%, 0 100%)' }}
          >
            <Crown
              className={`w-5 h-5 md:w-6 md:h-6 mx-auto mb-0.5 ${yourTicketVariant === 'vip' ? 'text-[#F3C84B]' : 'text-[#E3E0D2]'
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

        <div className="relative z-10 -mt-5 md:mt-0 flex-1 rounded-t-[28px] md:rounded-none bg-[#FBF3E1] px-6 md:px-8 lg:px-10 pt-4 md:py-8 pb-40 md:pb-8 overflow-hidden shadow-[0_-6px_16px_rgba(0,0,0,0.08)] md:shadow-none">
          <img
            src={museumCutout}
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute right-[-14%] md:right-[-4%] bottom-24 md:bottom-0 h-[58%] md:h-[75%] w-auto max-w-none opacity-[0.22] md:opacity-[0.12] grayscale sepia"
          />

          <div className="relative md:grid md:grid-cols-12 md:gap-8 lg:gap-10 md:items-center">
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
                  label={activeTicketDisplay?.code || ''}
                />
              </div>

              <div className="mt-3 text-center">
                <span
                  className={`inline-flex items-center px-5 py-0.5 md:py-1 rounded-full text-[11px] md:text-xs font-bold ${yourTicketLocked
                    ? 'bg-[#E0231B] text-white'
                    : 'bg-[#EADFC4] text-[#4A412B]'
                    }`}
                >
                  {`${displayScannedQty} / ${totalQty}`}
                </span>
              </div>
            </div>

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
                    value: (activeTicketDisplay?.time || '08.00 - 16.00 WIB').replace(' - ', ' – '),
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
                  onClick={() => onDownload(activeTicketDisplay)}
                  className="h-11 px-7 rounded-full bg-[#1F4A37] hover:bg-[#2A5C46] active:scale-[0.99] border border-[#4C7A63] text-[#FAF4E8] font-semibold text-xs lg:text-sm inline-flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Simpan Tiket</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="md:hidden pointer-events-none select-none absolute inset-x-0 bottom-0 z-20 leading-none">
          <BottomMegamendungOrnament className="w-full h-32 block align-bottom" />
        </div>
        <div className="md:hidden absolute inset-x-0 bottom-5 z-30 px-10">
          <button
            type="button"
            onClick={() => onDownload(activeTicketDisplay)}
            className="w-full h-10 rounded-full bg-[#1F4A37] hover:bg-[#2A5C46] active:scale-[0.99] border border-[#4C7A63] text-[#FAF4E8] font-semibold text-xs inline-flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Simpan Tiket</span>
          </button>
        </div>
      </div>
    </div>
  );
}
