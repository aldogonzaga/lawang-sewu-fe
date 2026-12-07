# Museum Lawang Sewu — Struktur React Terpisah

Kode React telah dipisahkan menjadi beberapa file agar lebih mudah dibaca dan dikelola.

## Struktur folder

```text
museum-lawang-sewu-separated/
└── src/
    ├── App.jsx
    ├── components/
    │   ├── MuseumVisuals.jsx
    │   └── DashboardLayout.jsx
    ├── data/
    │   └── museumData.js
    └── utils/
        └── format.js
```

## Fungsi setiap file

- `App.jsx`: komponen utama, state, handler login, pemesanan, pembayaran, riwayat, dan tampilan halaman.
- `components/MuseumVisuals.jsx`: logo, ilustrasi Lawang Sewu, ornamen, thumbnail, dan QR tiket.
- `components/DashboardLayout.jsx`: header navigasi dan footer desktop.
- `data/museumData.js`: data jenis tiket, tiket awal, dan informasi gedung.
- `utils/format.js`: helper untuk format Rupiah.

## Cara memasang

1. Salin folder `src` ke dalam project React kamu.
2. Pastikan dependensi berikut sudah tersedia:

```bash
npm install lucide-react
```

3. Kode menggunakan class Tailwind CSS. Pastikan Tailwind CSS sudah dipasang dan dikonfigurasi di project.
4. Pastikan `src/main.jsx` mengimpor `App.jsx`, contohnya:

```jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

Catatan: pemisahan ini mempertahankan logika aplikasi dan tampilan yang ada; ini bukan perubahan ke React Native.
