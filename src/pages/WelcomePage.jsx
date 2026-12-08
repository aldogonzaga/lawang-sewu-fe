import { ArrowRight } from 'lucide-react';
import museumCutout from '../assets/museum-cutout.png';
import museumLogo from '../assets/museum-logo.png';
import { TopRightCloudOrnament } from '../Ornaments';

export default function WelcomePage({ onLogin, onRegister }) {
  return (
    <>
      {/* ===================== MOBILE (< 768px) ===================== */}
      {/* 1. Ganti h-dvh overflow-hidden menjadi min-h-dvh overflow-x-hidden, dan ubah bg utama ke bg-white */}
      <div className="md:hidden relative flex flex-col min-h-dvh w-full overflow-x-hidden bg-white text-[#18211C]">
        
        {/* 2. Pindahkan bg-[#FFF5DC] ke bagian atas dan beri min-h-[68dvh] agar ilustrasi tetap proporsional */}
        <div className="relative flex-1 min-h-[68dvh] bg-[#FFF5DC] overflow-hidden">
          <TopRightCloudOrnament className="absolute -top-2 -right-4 z-10" />
          <TopRightCloudOrnament className="absolute top-[22%] -left-12 -scale-x-100 opacity-80 z-0" />

          <div className="absolute inset-x-0 top-0 z-20 flex justify-center pt-8">
            <img
              src={museumLogo}
              alt="Museum Lawang Sewu — Ticket Reservation"
              className="w-[140px] sm:w-[170px] h-auto object-contain drop-shadow-sm"
            />
          </div>

          <div className="absolute inset-0 z-10 pointer-events-none">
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

        {/* 3. Bagian putih bawah otomatis menyatu hingga ke dasar layar dan ikut memanjang saat di-scroll */}
        <div className="relative z-30 -mt-8 bg-white rounded-t-[32px] px-8 pt-7 pb-12 shadow-[0_-6px_20px_rgba(0,0,0,0.06)]">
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
        <TopRightCloudOrnament
          sizeClass="w-[27vw] min-w-[220px] max-w-[420px] h-auto"
          className="absolute -top-3 -right-4 z-10"
        />
        <TopRightCloudOrnament
          sizeClass="w-[30vw] min-w-[240px] max-w-[460px] h-auto"
          className="absolute top-[20%] -left-[3%] -scale-x-100 opacity-90 z-0"
        />

        <div className="pointer-events-none absolute inset-x-0 top-[0.5%] md:top-[1%] z-20 flex justify-center">
          <img
            src={museumLogo}
            alt="Museum Lawang Sewu — Ticket Reservation"
            className="w-[clamp(300px,34vw,520px)] h-auto object-contain drop-shadow-sm"
          />
        </div>

        <div className="relative flex-1 min-h-0 w-full pointer-events-none overflow-hidden">
          <svg
            viewBox="0 0 400 360"
            aria-hidden="true"
            className="absolute z-0 right-[-4%] bottom-[-4%] w-[62%] md:w-[56%] lg:w-[48%] max-w-[860px]"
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
            className="absolute z-0 left-[-4%] bottom-[0%] w-[34%] md:w-[29%] lg:w-[26%] max-w-[480px]"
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
            className="absolute bottom-0 right-0 z-10 h-[108%] md:h-[114%] lg:h-[126%] max-h-[1240px] w-auto max-w-[104%] lg:max-w-[88vw] object-contain object-right-bottom select-none"
          />
        </div>

        <div className="relative z-30 shrink-0 -mt-5 bg-white rounded-t-[32px] px-8 py-5 md:py-6 shadow-[0_-6px_20px_rgba(0,0,0,0.06)]">
          <div className="mx-auto w-full max-w-[420px] flex flex-col gap-3">
            <button
              type="button"
              onClick={onLogin}
              className="w-full h-11 rounded-full bg-[#1B3B2B] hover:bg-[#132B1F] active:scale-[0.99] text-[#FAF4E8] font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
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
    </>
  );
}
