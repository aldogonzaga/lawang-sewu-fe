import React from 'react';

/* Ornamen awan bersama (dipakai halaman login pengguna & admin) */
export function TopRightCloudOrnament({ className = '', sizeClass = 'w-56 sm:w-64 h-32' }) {
  return (
    <svg
      viewBox="0 0 360 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${sizeClass} ${className}`}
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

/* Awan sudut kanan bawah untuk halaman login versi web */
export function LoginCloudCornerWeb({ className = '' }) {
  return (
    <svg
      viewBox="0 0 300 100"
      preserveAspectRatio="xMaxYMax meet"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M7 100C12 90 22 83 34 83C50 83 60 90 72 88C84 70 96 62 108 62C122 62 130 66 136 72C142 52 154 40 168 40C186 40 196 48 202 56C206 34 218 23 232 23C250 23 258 32 262 38C266 22 278 15 290 17L300 20V100Z"
        fill="#B3C1AE"
      />
      <path
        d="M70 100C80 94 92 92 104 94C112 86 124 84 134 88C140 70 152 62 166 62C182 62 192 70 196 78C200 60 212 52 226 54C240 56 246 62 250 66C256 52 272 46 284 46L300 48V100Z"
        fill="#8CA48D"
      />
      <path
        d="M120 100C128 94 140 90 152 92C160 86 170 84 180 88C190 78 204 74 216 76C226 62 242 52 262 50C278 48 292 52 300 56V100Z"
        fill="#5B7B69"
      />
      <path
        d="M126 100C134 96 142 94 152 96C160 90 170 88 180 92C190 82 204 78 216 80C226 66 242 56 262 54C278 52 292 56 300 60"
        stroke="#9BB29F"
        strokeWidth="1.2"
        opacity="0.8"
      />
      <g stroke="#A69E6B" strokeWidth="2" strokeLinecap="round">
        <path d="M290 90C294 74 280 66 268 70C256 74 256 90 266 92C274 94 282 88 279 82C277 78 270 79 271 83" />
        <path d="M299 72C297 62 288 58 280 60" />
        <path d="M248 100C252 90 244 84 236 87C228 90 230 98 237 98" />
        <path d="M232 100C234 94 228 90 222 92" />
      </g>
    </svg>
  );
}