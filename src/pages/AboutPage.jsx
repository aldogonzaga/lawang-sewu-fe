import { ArrowLeft, ArrowRight, Landmark, MapPin } from 'lucide-react';
import heroImage from '../assets/hero.webp';
import museumPhoto from '../assets/museum-photo.jpg';
import { ABOUT_BUILDINGS } from '../data/museumData';
import { formatRupiah } from '../utils/format';

export default function AboutPage({
  aboutBuildingKey,
  setAboutBuildingKey,
  minTicketPrice,
  onBackHome,
  onShowLocationToast,
}) {
  const currentBuilding = ABOUT_BUILDINGS[aboutBuildingKey] || ABOUT_BUILDINGS.gedungA;

  return (
    <div className="bg-[#FAF4E8] pb-6 md:pb-14">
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
            onClick={onBackHome}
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

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-10 -mt-3 md:mt-8 lg:mt-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-7 lg:gap-12 items-start">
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

              <div className="rounded-2xl bg-[#FFFDF9] border border-[#E4D7BE] overflow-hidden text-left shadow-2xs md:flex md:items-center md:justify-between md:gap-3 md:p-4">
                <div className="p-3 md:p-0 flex items-center gap-2.5 bg-[#FAF7F0] md:bg-transparent">
                  <MapPin className="w-4 h-4 text-[#2C5E3B] shrink-0" />
                  <div className="text-[11.5px] md:text-sm font-bold text-[#18211C] leading-snug">
                    Jl. Pemuda No. 148, Semarang, Jawa Tengah
                  </div>
                </div>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Museum+Lawang+Sewu%2C+Jl.+Pemuda+No.+148%2C+Semarang%2C+Jawa+Tengah"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full md:w-auto shrink-0 py-2 px-4 bg-[#E6E8E5] md:bg-[#FAF4E8] hover:bg-[#DCE0DB] border-t md:border border-[#8E968E] md:border-[#D8CEBC] md:rounded-xl md:py-2.5 text-sm font-semibold text-[#18211C] inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Lihat Lokasi</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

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
                      className={`px-3.5 md:px-4 lg:px-5 py-1.5 md:py-2 rounded-full text-[11px] md:text-xs lg:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${active
                          ? 'bg-[#1B3B2B] text-[#FAF4E8] shadow-2xs'
                          : 'bg-[#FFFDF9] text-[#2B312E] border border-[#DDD2BE] hover:bg-[#F5EFE2]'
                        }`}
                    >
                      {item.tabLabel}
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-[#FFFDF9] border border-[#E4D7BE] overflow-hidden shadow-2xs">
                <div className="w-full h-36 sm:h-44 md:h-52 lg:h-60 overflow-hidden bg-[#ECE6DA] border-b border-[#EFE5D1]">
                  <img
                    src={currentBuilding.image}
                    alt={currentBuilding.title}
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <div className="p-4 md:p-6 lg:p-7 space-y-2.5 md:space-y-3.5 text-left">
                  <h3
                    className="text-[19px] md:text-[22px] lg:text-2xl font-bold text-[#18211C]"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                  >
                    {currentBuilding.title}
                  </h3>
                  <div className="text-[11px] md:text-sm text-[#3E4541] leading-relaxed md:leading-7 space-y-0.5">
                    <div className="font-semibold text-[#18211C]">
                      {currentBuilding.summary}
                    </div>
                    <p>{currentBuilding.detail}</p>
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
            </div>
          </div>

          <div className="md:col-span-5 space-y-5 md:space-y-6 lg:space-y-8 md:sticky md:top-24">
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
                  <span className="font-bold text-[#18211C]">{formatRupiah(minTicketPrice)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
