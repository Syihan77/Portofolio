export type LinkItem = {
  label: string
  href: string
}

export type Fact = {
  label: string
  value: string
}

export type FeaturedProject = {
  id: string
  title: string
  context: string
  summary: string
  role: string
  period: string
  stack: string[]
  highlights: { title: string; detail: string }[]
  links: LinkItem[]
  note?: string
}

export type SkillGroup = {
  title: string
  items: string[]
  note?: string
}

export type Certificate = {
  src: string
  title: string
  detail: string
}

export type TimelineItem = {
  period: string
  title: string
  org: string
  detail: string
}

export const profile = {
  name: 'Ahmad Syihan Arijuddin',
  role: 'Web Developer',
  roleLine: 'Laravel, React, Go',
  location: 'Sidoarjo, Jawa Timur',
  status: 'Terbuka untuk magang',
  heroIntro:
    'Mahasiswa S1 Teknik Informatika UNESA. Fokus pada pengembangan web, basis data, dan keamanan jaringan. Terbiasa mengerjakan sisi front-end dan back-end, termasuk autentikasi, validasi, dan integrasi API. Berpengalaman dengan Laravel, Go, PostgreSQL, React, dan Tailwind CSS.',
  links: {
    github: 'https://github.com/Syihan77',
    email: 'ahmadsyihan775@gmail.com',
    linkedin: null as string | null,
  },
  facts: [
    { label: 'Studi', value: 'S1 Teknik Informatika, UNESA, 2024–2028' },
    { label: 'Fokus', value: 'Laravel, React, Go, Suricata' },
    { label: 'Domisili', value: 'Sidoarjo, Jawa Timur' },
    { label: 'Program', value: 'Studi Independen UnesaTechQuest 3' },
  ] satisfies Fact[],
  about: [
    'Saya mengerjakan sisi server: tabel dan relasi, aturan validasi, autentikasi, lalu endpoint yang dipakai tim front-end. Laravel jadi alat utama. Go saya pakai kalau butuh layanan kecil dengan sedikit dependensi.',
    'Proyek paling serius adalah sistem monitoring gizi anak bersama Sagasitas dan Nutra Desa Kediri. Saya membuat autentikasi token dengan Sanctum, modul pertumbuhan anak, perhitungan Z-score tiga indeks sesuai antropometri Kemenkes, dan seeding data rujukan dari TKPI 2020. Dua model rekomendasi berjalan di FastAPI dan dipanggil Laravel lewat HTTP. Di ShareKampus saya mengerjakan frontend React. Di proyek Big Data saya menyiapkan Docker, HDFS, dan Spark untuk kelompok.',
    'Di luar kelas saya membongkar PC, Dari situ saya terbiasa membaca dokumentasi dan mencari penyebab masalah sebelum mengubah kode.',
  ],
}

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'monitoring-gizi-anak',
    title: 'Monitoring & Rekomendasi Gizi Anak',
    context: 'Sistem pendukung keputusan, Unesa Tech Quest 11',
    summary:
      'Pemantauan pertumbuhan anak dan rekomendasi menu MPASI untuk membantu pencegahan stunting, dikerjakan bersama Sagasitas dan Nutra Desa Kediri.',
    role: 'Back-end developer',
    period: '2026',
    stack: ['Laravel', 'Laravel Sanctum', 'PostgreSQL', 'FastAPI', 'Python'],
    highlights: [
      {
        title: 'Autentikasi token dengan Sanctum',
        detail:
          'Endpoint kader dan tenaga gizi memakai token per perangkat. Akses bisa dicabut tanpa mengganggu pengguna lain.',
      },
      {
        title: 'Z-score tiga indeks',
        detail:
          'Berat badan/umur, tinggi badan/umur, dan berat badan/tinggi badan dihitung mengikuti antropometri Kemenkes (Permenkes No. 2 Tahun 2020).',
      },
      {
        title: 'Data rujukan dari sumber resmi',
        detail:
          'Komposisi gizi di-seed dari TKPI 2020. Ambang kebutuhan mengacu pada AKG (Permenkes No. 28 Tahun 2019).',
      },
      {
        title: 'Layanan ML terpisah',
        detail:
          'Dua model rekomendasi berjalan di FastAPI. Laravel memanggilnya lewat HTTP, jadi model bisa dilatih ulang tanpa deploy ulang API utama.',
      },
      {
        title: 'Dataset 93 resep MPASI',
        detail:
          'Setiap resep punya label usia minimal, tekstur, alergen, dan aturan modifikasi bahan.',
      },
    ],
    links: [
      {
        label: 'Repository GitHub',
        href: 'https://github.com/Syihan77/MonitoringGiziAnak',
      },
    ],
    note: 'Dokumen SKPL-SGA-01 v1.0 dan logbook proyek tersedia untuk verifikasi.',
  },
  {
    id: 'monitoring-keuangan',
    title: 'MonitoringKeuangan',
    context: 'Buku kas pribadi berbasis web',
    summary:
      'Buku kas pribadi untuk mencatat pemasukan dan pengeluaran, memantau saldo, dan melihat laporan keuangan, dibangun dengan Laravel 13 dan PostgreSQL.',
    role: 'Developer',
    period: '2026',
    stack: ['Laravel 13', 'PostgreSQL', 'Blade', 'Alpine.js', 'Tailwind CSS v4', 'DomPDF'],
    highlights: [
      {
        title: 'Autentikasi dengan throttle',
        detail:
          'Registrasi, login dengan remember me, dan reset password lewat email. Login dan lupa password dibatasi throttle:5,1, registrasi throttle:6,1.',
      },
      {
        title: 'Isolasi data antar pengguna',
        detail:
          'Semua query transaksi, dashboard, dan laporan ter-scope user_id. Update dan hapus milik pengguna lain ditolak 404, tanpa bisa dienumerasi.',
      },
      {
        title: 'Laporan dan export',
        detail:
          'Filter periode, breakdown pengeluaran per kategori, profit margin dan operating cost ratio, lalu export PDF dengan DomPDF serta Excel/CSV yang aman dari formula injection.',
      },
      {
        title: 'Antarmuka buku kas dual-theme',
        detail:
          'Saldo bersih bulan ini menjadi angka utama dengan nominal rata kanan tabular-nums. Tema terang dan gelap memakai token CSS semantik, tersimpan di localStorage, dan mengikuti preferensi sistem secara default.',
      },
      {
        title: 'Pengujian otomatis',
        detail:
          '23 feature test PHPUnit lulus (80 assertion) untuk auth, CRUD dan isolasi, laporan dan export, serta regresi keamanan. Alur pengguna juga diverifikasi Playwright E2E 13/13 langkah PASS.',
      },
    ],
    links: [
      {
        label: 'Repository GitHub',
        href: 'https://github.com/Syihan77/MonitoringKeuangan',
      },
    ],
    note: 'Screenshot desktop dan mobile tema terang/gelap tersedia di folder docs/screenshots repository.',
  },
  {
    id: 'sharekampus',
    title: 'ShareKampus',
    context: 'Platform akademik, SDG 4 dan SDG 12',
    summary:
      'Tempat mahasiswa meminjam, barter, dan jual-beli perlengkapan akademik.',
    role: 'Frontend developer',
    period: '2026',
    stack: [
      'React',
      'Vite',
      'Tailwind CSS v4',
      'TanStack Query',
      'React Router',
      'MSW',
      'Go / Gin',
      'Supabase',
    ],
    highlights: [
      {
        title: 'Integrasi ke API Go/Gin',
        detail:
          'TanStack Query menangani state server dan cache. MSW dipakai untuk mengembangkan UI sebelum endpoint siap.',
      },
      {
        title: 'CORS dan preflight',
        detail:
          'Saya memetakan origin dan preflight request supaya frontend bisa memanggil API dari environment pengembangan.',
      },
      {
        title: 'Blank screen saat load pertama',
        detail:
          'Penyebabnya urutan inisialisasi router. Setelah diperbaiki, rute pertama dirender konsisten termasuk saat dibuka lewat URL langsung.',
      },
      {
        title: 'Design system sebelum halaman',
        detail:
          'Manrope dengan palet ink-navy dan signal-blue dipakai konsisten di semua halaman.',
      },
    ],
    links: [
      {
        label: 'Repository GitHub',
        href: 'https://github.com/FathRq/ShareKampus',
      },
    ],
    note: 'Submission Gayatama 5 International Web Technology Competition, Universitas Negeri Surabaya.',
  },
  {
    id: 'kualitas-udara',
    title: 'Klasifikasi Kualitas Udara',
    context: 'Pipeline Big Data, kelompok 8',
    summary:
      'Klasifikasi kualitas udara dari dataset UCI Beijing Multi-Site di Hadoop dan Spark. Data diunggah ke HDFS, lalu Linear SVC dilatih dan dievaluasi.',
    role: 'Infrastruktur data',
    period: '2026',
    stack: [
      'Docker Compose',
      'Hadoop HDFS',
      'Apache Spark',
      'Spark MLlib',
      'Linear SVC',
      'Python',
    ],
    highlights: [
      {
        title: 'Cluster lokal dengan Docker Compose',
        detail:
          'HDFS dan Spark menyala lewat satu perintah, jadi semua anggota kelompok memakai environment yang sama.',
      },
      {
        title: 'Ingest ke HDFS',
        detail:
          'Skrip upload dan verifikasi file membuat jalur data bisa diulang dari nol.',
      },
      {
        title: 'Latih model di data terdistribusi',
        detail: 'Linear SVC dilatih langsung di atas DataFrame Spark.',
      },
    ],
    links: [],
    note: 'Repository kelompok bersifat privat, jadi tidak ada tautan publik.',
  },
  {
    id: 'jejak-digitalku',
    title: 'Jejak Digitalku',
    context: 'Proyek kolaborasi, simulasi literasi digital',
    summary:
      'Simulasi visual novel literasi digital untuk siswa: penipuan online, hoaks, dan privasi data. Peserta menjalani pre-test, membuat profil fiktif, memainkan tiga skenario, lalu melihat rapor digital dan post-test.',
    role: 'Pengembang (kolaborasi)',
    period: '2026',
    stack: ['React 19', 'Vite', 'Tailwind CSS 4', 'Supabase'],
    highlights: [
      {
        title: 'Alur sesi lengkap',
        detail:
          'Login, pre-test lima soal, profil fiktif, tiga skenario yang boleh dimainkan bebas urutan, rapor, post-test, dan kuesioner SUS.',
      },
      {
        title: 'Skor tiga indikator',
        detail:
          'Privasi, reputasi, dan keamanan berubah dari setiap pilihan keputusan, dengan gelar akhir Warga Digital Bijak, Pengguna Waspada, atau Pemula Digital.',
      },
      {
        title: 'Hasil sesi bisa dikirim',
        detail:
          'Progres tersimpan di localStorage dan payload hasil dapat dikirim ke server lokal JSON, Google Apps Script, atau diunduh manual tanpa data pribadi.',
      },
    ],
    links: [
      {
        label: 'Repository GitHub',
        href: 'https://github.com/FathRq/jejakDigitalku',
      },
    ],
    note: 'Proyek kolaborasi bersama FathRq. Repository milik FathRq.',
  },
  {
    id: 'rsa-python',
    title: 'Implementasi RSA Python',
    context: 'Latihan kriptografi kunci publik',
    summary:
      'Implementasi algoritma RSA dari nol dengan Python untuk mempelajari cara kerja kriptografi kunci publik.',
    role: 'Developer',
    period: '2026',
    stack: ['Python'],
    highlights: [
      {
        title: 'Dibangun dari nol',
        detail:
          'Algoritma RSA diimplementasikan sendiri di Python sebagai latihan memahami kriptografi kunci publik.',
      },
      {
        title: 'Kode sumber terbuka',
        detail: 'Kode sumber tersedia di GitHub dan bisa diperiksa langsung.',
      },
    ],
    links: [
      {
        label: 'Repository GitHub',
        href: 'https://github.com/Syihan77/RSA-Implementation-python',
      },
    ],
  },
  {
    id: 'keong-turbo',
    title: 'Keong Turbo',
    context: 'Website jual beli statis',
    summary:
      'Website jual beli sederhana untuk mendemonstrasikan katalog produk elektronik, slider gambar, dan form kontak, sepenuhnya statis tanpa backend atau database.',
    role: 'Developer',
    period: '2025',
    stack: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript'],
    highlights: [
      {
        title: 'Katalog dengan slider otomatis',
        detail:
          'Enam produk elektronik ditampilkan dengan slider gambar otomatis dan toggle detail per produk.',
      },
      {
        title: 'Form kontak tervalidasi',
        detail:
          'Halaman kontak dilengkapi validasi form JavaScript beserta informasi kontak toko.',
      },
    ],
    links: [
      {
        label: 'Repository GitHub',
        href: 'https://github.com/Syihan77/PBP-Poject-Website-Jual-Beli-Sederhana',
      },
    ],
    note: 'Website demonstrasi. Gambar produk berasal dari Canva sesuai catatan di repository.',
  },
  {
    id: 'pemesanan-makanan',
    title: 'Aplikasi Pemesanan Makanan',
    context: 'Aplikasi Python mandiri',
    summary:
      'Aplikasi pemesanan makanan dengan Python. Data pengguna dan pesanan disimpan sebagai file teks per berkas, dengan modul database_manager terpisah dari aplikasi utama.',
    role: 'Developer (solo)',
    period: '2025',
    stack: ['Python'],
    highlights: [
      {
        title: 'Penyimpanan berbasis file',
        detail:
          'Pengguna dan pesanan disimpan sebagai file teks per berkas UUID di folder database/users dan database/orders.',
      },
      {
        title: 'Modul database terpisah',
        detail:
          'database_manager.py mengelola akses data secara terpisah dari aplikasi utama pemesanan_makanan.py.',
      },
    ],
    links: [
      {
        label: 'Repository GitHub',
        href: 'https://github.com/Syihan77/project-pemesanan-makanan',
      },
    ],
    note: 'Repository tidak memiliki README, deskripsi di atas berdasarkan struktur file repository.',
  },
]

export const skillGroups: SkillGroup[] = [
  {
    title: 'Bahasa',
    items: ['PHP', 'Go', 'JavaScript', 'TypeScript', 'Python', 'Java', 'Scala', 'SQL', 'R'],
  },
  {
    title: 'Back-end',
    items: ['Laravel', 'Laravel Sanctum', 'Gin', 'FastAPI', 'Flask', 'REST API'],
  },
  {
    title: 'Front-end',
    items: ['React', 'Vite', 'Tailwind CSS', 'TanStack Query', 'React Router', 'MSW', 'Blade', 'Alpine.js'],
  },
  {
    title: 'Data dan infrastruktur',
    items: [
      'PostgreSQL',
      'Supabase',
      'Spark SQL',
      'Spark MLlib',
      'Structured Streaming',
      'Hadoop HDFS',
      'MapReduce',
      'Kafka',
      'Docker',
      'Git',
      'Linux',
    ],
  },
  {
    title: 'Keamanan',
    items: ['Suricata', 'Zeek', 'Kali Linux', 'Metasploit', 'VMware'],
  },
  {
    title: 'Sedang dipelajari',
    items: ['AWS Cloud Practitioner'],
    note: 'Latihan soal, belum bersertifikat.',
  },
]

export const timeline: TimelineItem[] = [
  {
    period: '2024',
    title: 'Mulai S1 Teknik Informatika',
    org: 'Universitas Negeri Surabaya',
    detail:
      'Fokus pada rekayasa perangkat lunak, basis data, big data, dan keamanan jaringan. Estimasi lulus Juli 2028.',
  },
  {
    period: '2026',
    title: 'Studi Independen UnesaTechQuest Angkatan 3',
    org: 'Mobilitas Akademik UNESA',
    detail:
      'Target minimal 10 SKS. Konversi mata kuliah Analisis dan Desain Perangkat Lunak serta Pembelajaran Mesin (Skema 2, Peraturan Rektor UNESA No. 6 Tahun 2026).',
  },
]

export const certificates: Certificate[] = [
  {
    src: '/certs/cert-01.jpg',
    title: 'AWS Certified AI Practitioner',
    detail: 'AWS, November 2026',
  },
  {
    src: '/certs/cert-02.jpg',
    title: 'AWS Cloud Practitioner Essentials',
    detail: 'AWS Training & Certification, Juli 2026',
  },
  {
    src: '/certs/cert-03.jpg',
    title: 'Siswa Tersertifikasi Gemini',
    detail: 'Google for Education, 2026',
  },
  {
    src: '/certs/cert-04.jpg',
    title: 'Red Hat Training: Getting Started with Linux Fundamentals (RH104)',
    detail: 'Red Hat, Maret 2026, 16 jam kredit',
  },
  {
    src: '/certs/cert-05.jpg',
    title: 'International Web Tech Competition Gayatama 5',
    detail: 'Universitas Negeri Surabaya, Oktober 2026',
  },
  {
    src: '/certs/cert-06.jpg',
    title: 'VisionCraft 2025',
    detail: 'Fakultas Ekonomika dan Bisnis UNESA, April 2025',
  },
]

export const navItems = [
  { id: 'tentang', label: 'Tentang' },
  { id: 'proyek', label: 'Proyek' },
  { id: 'keahlian', label: 'Keahlian' },
  { id: 'sertifikasi', label: 'Sertifikasi' },
  { id: 'perjalanan', label: 'Perjalanan' },
  { id: 'kontak', label: 'Kontak' },
]
