import { TopRightCloudOrnament } from '../Ornaments';
import { BottomMegamendungOrnament } from '../components/VisitorVisuals';

export default function DownloadedPage({ onBackHome }) {
  return (
    <div className="relative flex-1 min-h-[700px] md:min-h-[580px] bg-[#FAF4E8] px-6 pt-12 md:py-16 pb-0 flex flex-col items-center justify-between md:justify-center text-center overflow-hidden">
      <TopRightCloudOrnament className="hidden md:block absolute -top-3 -right-5 opacity-70 z-0" />
      <TopRightCloudOrnament className="md:hidden absolute -top-3 -right-5 opacity-85 z-0" />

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
            onClick={onBackHome}
            className="w-full h-[46px] rounded-xl bg-[#1B3B2B] hover:bg-[#132B1F] active:scale-[0.99] text-[#FAF4E8] font-semibold text-[13.5px] inline-flex items-center justify-center shadow-[0_6px_16px_rgba(27,59,43,0.2)] transition-all cursor-pointer"
          >
            <span>Kembali ke Beranda</span>
          </button>
        </div>
      </div>

      <div className="md:hidden pointer-events-none select-none w-full mt-auto relative z-0 leading-none">
        <BottomMegamendungOrnament className="w-full h-[116px] sm:h-[128px] block align-bottom" />
      </div>
    </div>
  );
}
