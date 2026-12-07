import gedungAImage from '../assets/gedung-a.png';
import gedungBImage from '../assets/gedung-b.png';
import gedungCDImage from '../assets/gedung-cd.png';
import gedungBTImage from '../assets/gedung-bt.png';

// Data aplikasi Museum Lawang Sewu
export const TICKET_OPTIONS = [
  {
    id: 'reguler',
    name: 'Tiket Reguler',
    ribbonLabel: 'REGULAR',
    subtitle: 'Untuk umum',
    price: 20000,
    shortDesc: 'Akses masuk reguler seluruh area museum umum.',
    fullDesc:
      'Tiket masuk standar untuk pengunjung umum. Berlaku untuk satu orang pada tanggal dan jam kunjungan yang dipilih (08.00 - 16.00 WIB). Tunjukkan QR Code kepada petugas di pintu masuk.',
  },
  {
    id: 'vip',
    name: 'Tiket VIP',
    ribbonLabel: 'VIP',
    subtitle: 'Akses prioritas & pemandu eksklusif',
    price: 50000,
    shortDesc: 'Jalur masuk prioritas dan pemandu sejarah eksklusif.',
    fullDesc:
      'Pengalaman kunjungan premium dengan jalur masuk prioritas dan pendampingan pemandu eksklusif. Berlaku untuk satu orang pada tanggal dan jam kunjungan yang dipilih. Tunjukkan QR Code kepada petugas di pintu masuk.',
  },
  {
    id: 'pelajar',
    name: 'Tiket Pelajar',
    ribbonLabel: 'PELAJAR',
    subtitle: 'Dengan kartu pelajar / mahasiswa',
    price: 10000,
    shortDesc: 'Tarif khusus pelajar & mahasiswa aktif dengan kartu identitas.',
    fullDesc:
      'Tiket khusus pelajar dan mahasiswa aktif. Wajib menunjukkan kartu pelajar atau KTM yang masih berlaku saat masuk, dengan nama yang sesuai data pemesanan. Jika tidak dapat menunjukkan kartu, pengunjung membayar selisih harga dengan tiket reguler. Satu tiket berlaku untuk satu orang.',
  },
];

export const INITIAL_TICKETS = [
  {
    id: 'TKT-101',
    code: 'LW-20251127-001',
    museum: 'Museum Lawang Sewu',
    date: '27 November 2026',
    time: '08.00 - 16.00 WIB',
    status: 'Unused',
    price: 25000,
    variant: 'reguler',
    qty: 1,
    paymentMethod: 'E-Wallet',
    locked: false,
  },
  {
    id: 'TKT-102',
    code: 'LW-20261120-002',
    museum: 'Museum Lawang Sewu',
    date: '20 November 2026',
    time: '07.00 - 16.00 WIB',
    status: 'Used',
    price: 25000,
    variant: 'reguler',
    qty: 1,
    paymentMethod: 'Transfer Bank',
    locked: true,
  },
  {
    id: 'TKT-103',
    code: 'LW-20251118-003',
    museum: 'Museum Lawang Sewu',
    date: '18 November 2025',
    time: '08.00 - 16.00 WIB',
    status: 'Expired',
    price: 25000,
    variant: 'vip',
    qty: 1,
    paymentMethod: 'QRIS',
    locked: true,
  },
  {
    id: 'TKT-104',
    code: 'LW-20251113-004',
    museum: 'Museum Lawang Sewu',
    date: '13 November 2025',
    time: '08.00 - 16.00 WIB',
    status: 'Expired',
    price: 25000,
    variant: 'pelajar',
    qty: 1,
    paymentMethod: 'E-Wallet',
    locked: true,
  },
];

export const ABOUT_BUILDINGS = {
  gedungA: {
    tabLabel: 'Gedung A',
    title: 'Gedung A',
    summary: 'Gedung utama dan paling megah.',
    detail:
      'Bangunan ikonik dengan menara kembar dan jendela kaca patri yang menggambarkan kemegahan arsitektur Lawang Sewu.',
    tags: ['Kaca patri', 'Tangga megah', 'Menara air'],
    image: gedungAImage,
  },
  gedungB: {
    tabLabel: 'Gedung B',
    title: 'Gedung B',
    summary: 'Ruang pameran sejarah',
    detail:
      'Memamerkan koleksi dan cerita tentang perkeretaapian serta perjalanan bangunan dari masa ke masa.',
    tags: ['Koleksi kereta api', 'Foto lama', 'Dokumen'],
    image: gedungBImage,
  },
  gedungCD: {
    tabLabel: 'Gedung C & D',
    title: 'Gedung C & D',
    summary: 'Lorong dan ruang terbuka',
    detail:
      'Lorong panjang dengan deretan pintu tinggi yang cocok untuk berfoto dan menikmati arsitektur kolonial.',
    tags: ['Lorong pintu', 'Spot foto', 'Halaman dalam'],
    image: gedungCDImage,
  },
  bawahTanah: {
    tabLabel: 'Ruang Bawah Tanah',
    title: 'Ruang bawah tanah',
    summary: 'Tur dengan pemandu',
    detail:
      'Area di bawah gedung yang punya kisah tersendiri. Dibuka sesuai jadwal dan kondisi, tanyakan petugas dulu.',
    tags: ['Dengan pemandu', 'Sesuai jadwal'],
    image: gedungBTImage,
  },
};
