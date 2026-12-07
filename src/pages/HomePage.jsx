import { ArrowRight, Clock, Crown, GraduationCap, Info, MapPin, Ticket, X } from 'lucide-react';
import museumCutout from '../assets/museum-cutout.png';
import museumPhoto from '../assets/museum-photo.jpg';
import { formatRupiah } from '../utils/format';

export default function HomePage({
  announcements,
  showMaintenanceBanner,
  onDismissBanner,
  ticketOptions,
  onOpenAbout,
  onStartBooking,
  onSelectTicketOption,
}) {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-6 lg:px-10 pt-2 pb-3 md:pt-6 md:pb-8 lg:pt-8 lg:pb-10 flex flex-col gap-3 md:block md:space-y-7 lg:space-y-8">
      <div className="relative w-full aspect-[26/25] md:aspect-auto md:h-[340px] lg:h-[430px] xl:h-[460px] rounded-2xl md:rounded-3xl overflow-hidden border border-[#D4E2F0] md:border-[#E4D7BE] shadow-sm md:shadow-md bg-[#E8E0D2]">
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
            onClick={onOpenAbout}
            aria-label="Lihat Tentang Museum"
            title="Lihat Tentang Museum"
            className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-white/95 hover:bg-white text-[#1B3B2B] flex items-center justify-center shadow-lg hover:scale-105 transition-transform shrink-0 cursor-pointer"
          >
            <ArrowRight className="w-5 h-5 lg:w-6 lg:h-6" />
          </button>
        </div>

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
            onClick={onOpenAbout}
            aria-label="Jelajahi Sejarah"
            className="w-[38px] h-[38px] rounded-full bg-white text-[#1B3B2B] flex items-center justify-center shadow-md shrink-0 cursor-pointer"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {showMaintenanceBanner && announcements.length > 0 && (
        <div className="order-first md:order-none space-y-2">
          {announcements.map((info) => (
            <div
              key={info.id}
              className="rounded-xl bg-[#F5ECCF] border border-[#E6D5A7] px-3 py-2.5 md:p-4 flex items-start gap-2.5 text-[10px] md:text-[13px] text-[#4C422B]"
            >
              <Info className="w-4 h-4 text-[#8B6F28] shrink-0 mt-0.5" />
              <div className="flex-1 leading-relaxed">
                <span className="font-bold block text-[#18211C] mb-0.5">
                  {info.title}
                </span>
                {info.body}
              </div>
              <button
                type="button"
                onClick={onDismissBanner}
                aria-label="Tutup pemberitahuan"
                className="text-[#6E6243] hover:text-[#18211C] cursor-pointer"
              >
                <X className="w-3.5 h-3.5 md:w-4 md:h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-7 lg:gap-10 items-start">
        <div className="md:col-span-6 space-y-4 md:space-y-5 lg:space-y-6">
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
              onClick={onStartBooking}
              className="w-[78%] md:w-auto md:px-8 h-11 md:h-12 rounded-xl bg-[#1B3B2B] hover:bg-[#132B1F] active:scale-[0.99] text-[#FAF4E8] font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
            >
              <span>Pesan Tiket</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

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
                    Dibangun sebagai kantor NIS, perusahaan kereta api swasta Hindia Belanda.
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
            onClick={onOpenAbout}
            className="h-8 md:h-11 pl-4 pr-1.5 md:px-6 rounded-full md:rounded-xl bg-[#1B3B2B] hover:bg-[#132B1F] text-[#FAF4E8] text-[11px] md:text-sm font-semibold inline-flex items-center gap-2 md:gap-1.5 cursor-pointer"
          >
            <span>Selengkapnya</span>
            <span className="w-5 h-5 md:w-auto md:h-auto rounded-full bg-white md:bg-transparent text-[#1B3B2B] md:text-inherit flex items-center justify-center">
              <ArrowRight className="w-3 h-3 md:w-3.5 md:h-3.5" />
            </span>
          </button>
        </div>
      </div>

      <div className="hidden md:block pt-8 lg:pt-10 border-t border-[#E4D7BE] space-y-5 lg:space-y-6">
        <h2
          className="text-2xl lg:text-[28px] font-bold text-[#18211C]"
          style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          Pilihan Tiket
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
          {ticketOptions.map((option) => (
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
                onClick={() => onSelectTicketOption(option.id)}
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
  );
}
