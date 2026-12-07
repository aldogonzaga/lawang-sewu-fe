import React from 'react';
import { Landmark, ArrowRight, QrCode, Lock } from 'lucide-react';

export function MuseumLawangSewuLogo({ compact = false }) {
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

export function TopRightCloudOrnament({ className = '' }) {
  return (
    <svg
      viewBox="0 0 360 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none w-56 sm:w-64 h-32 ${className}`}
    >
      <path
        d="M368 6C328 4 294 18 274 44C244 30 206 42 192 72C158 64 126 80 112 108C76 104 42 118 14 142C36 146 64 140 94 132C122 146 156 144 178 124C202 144 238 148 266 130C294 152 336 154 368 134V6Z"
        fill="#EFE0C2"
        fillOpacity="0.68"
      />
      <path
        d="M362 18C326 16 294 30 276 54C246 42 212 52 198 80C166 72 134 86 122 114C86 110 52 122 22 142"
        stroke="#D8BC8E"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.78"
      />
      <path
        d="M308 92C308 70 288 54 266 56C242 58 226 78 228 101C230 121 248 134 267 131C282 129 292 116 290 102C288 91 278 84 268 86"
        stroke="#D8BC8E"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeOpacity="0.75"
      />
    </svg>
  );
}

export function BottomMegamendungOrnament({ variant = 'mobile', className = '' }) {
  return (
    <svg
      viewBox={variant === 'desktop' ? '0 0 600 130' : '0 0 440 120'}
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M-10 38C58 14 134 24 196 58C254 88 318 82 374 44C404 24 432 24 452 34V130H-10V38Z"
        fill="#6D8677"
      />
      <path
        d="M-10 52C52 30 120 42 178 72C242 104 316 94 380 54C406 38 430 38 452 46V130H-10V52Z"
        fill="#395746"
      />
      <path
        d="M-10 74C46 56 108 66 164 90C234 118 314 108 386 72C412 60 434 60 452 68V130H-10V74Z"
        fill="#1B3B2B"
      />
      <path
        d="M342 74C342 52 362 36 384 38C406 40 420 58 418 78C416 95 400 106 383 103C370 101 362 90 364 78C366 69 374 63 383 65"
        stroke="#BAC9B4"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M96 86C96 70 110 58 126 60C142 62 152 75 150 90C148 102 136 110 124 108"
        stroke="#5A7866"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MiniLawangSewuThumb() {
  return (
    <div className="w-12 h-12 rounded-xl overflow-hidden bg-gradient-to-b from-[#3B8AD9] via-[#7EB8EA] to-[#CBE3F7] border border-[#D4E2F0] shrink-0">
      <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
        <ellipse cx="48" cy="14" rx="12" ry="5" fill="#FFFFFF" fillOpacity="0.65" />
        {/* Sayap kanan bertingkat */}
        <rect x="34" y="28" width="26" height="24" fill="#F6F1E6" stroke="#6E5F4E" strokeWidth="0.9" />
        <polygon points="33,28 47,21 62,28" fill="#B55438" />
        {/* Menara Kiri */}
        <rect x="15" y="20" width="9" height="32" fill="#FAF6EE" stroke="#6E5F4E" strokeWidth="1" />
        <path d="M14.5 20C14.5 13.5 24.5 13.5 24.5 20H14.5Z" fill="#9E432C" />
        {/* Gable Tengah */}
        <polygon points="22,30 28.5,22 35,30" fill="#FAF6EE" stroke="#6E5F4E" strokeWidth="0.9" />
        <rect x="23" y="30" width="11" height="22" fill="#F7F2E7" />
        {/* Menara Kanan */}
        <rect x="32" y="16" width="10" height="36" fill="#FAF6EE" stroke="#6E5F4E" strokeWidth="1" />
        <path d="M31.5 16C31.5 9 42.5 9 42.5 16H31.5Z" fill="#9E432C" />
        {/* Pepohonan & Jalan */}
        <circle cx="9" cy="40" r="9" fill="#2E5B27" />
        <circle cx="24" cy="46" r="5" fill="#3B6E30" />
        <rect x="0" y="51" width="64" height="13" fill="#4B4C48" />
      </svg>
    </div>
  );
}

export function LawangSewuFacadeScene({ variant = 'hero-desktop' }) {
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

export function HeroLawangSewuArtwork({ onExplore }) {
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

export function QrCodeGraphic({ locked = false, label = 'LW-TICKET' }) {
  return (
    <div className="relative mx-auto w-44 h-44 rounded-2xl bg-white border border-[#D8CEBC] p-3 flex items-center justify-center shadow-2xs overflow-hidden">
      <div className={`transition-all ${locked ? 'blur-[5px] opacity-55 select-none' : ''}`}>
        <QrCode className="w-36 h-36 text-[#18211C] stroke-[1.75]" />
      </div>

      {locked && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/35 px-2 text-center">
          <span className="text-[11px] font-extrabold text-[#18211C] bg-white/90 px-2.5 py-0.5 rounded-full shadow-2xs mb-1.5">
            Tiket Sudah ke scan
          </span>
          <div className="w-11 h-11 rounded-xl bg-[#18211C]/10 border-2 border-[#18211C] flex items-center justify-center text-[#18211C]">
            <Lock className="w-6 h-6 stroke-[2.4]" />
          </div>
        </div>
      )}
      <span className="sr-only">{label}</span>
    </div>
  );
}
