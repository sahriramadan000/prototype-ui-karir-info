(function () {
  'use strict';

  var SAVED_KEY = 'karirinfo_saved_ids_v1';
  var TRACKER_KEY = 'karirinfo_tracker_v1';
  var TRACKER_SEEDED_KEY = 'karirinfo_tracker_seeded_v1';
  var TRACKER_STAGES = ['Disimpan', 'Dilamar', 'Wawancara', 'Penawaran', 'Ditolak'];

  var PORTALS = [
    'Glints',
    'JobStreet',
    'Dealls',
    'Karirhub',
    'Kalibrr',
    'Foundit',
    'KitaLulus',
    'Pintarnya',
    'Tech in Asia'
  ];

  var PORTAL_URLS = {
    Glints: 'https://glints.com/id/opportunities/jobs/explore',
    JobStreet: 'https://id.jobstreet.com/id/jobs',
    Dealls: 'https://dealls.com/loker',
    Karirhub: 'https://karirhub.kemnaker.go.id/',
    Kalibrr: 'https://www.kalibrr.id/home',
    Foundit: 'https://www.foundit.id/',
    KitaLulus: 'https://www.kitalulus.com/lowongan',
    Pintarnya: 'https://pintarnya.com/lowongan-kerja',
    'Tech in Asia': 'https://www.techinasia.com/jobs'
  };

  var CAT_LABELS = {
    ops: 'Admin & Ops',
    marketing: 'Digital Marketing',
    design: 'UI/UX & Desain',
    tech: 'Tech & IT',
    finance: 'Finance',
    data: 'Data & Analytics',
    sales: 'Business & Sales'
  };

  var JOBS = [
    {
      id: 'j1',
      badge: 'urgent',
      badgeText: 'Butuh Cepat',
      postedLabel: 'Tayang Hari Ini',
      title: 'Finance, Accounting & Tax Staff',
      company: 'PT Indosaku Digital Teknologi',
      abbr: 'ID',
      color: '#16a34a',
      cat: 'finance',
      type: 'Penuh waktu',
      mode: 'On-site',
      city: 'Tangerang',
      cityLabel: 'Tangerang Selatan',
      exp: 'Min. 1–3 Thn Pengalaman',
      level: 'Junior',
      salary: 'Rp 7,5–10 jt',
      salaryFull: 'Rp 7.500.000 – 10.000.000',
      salaryMin: 7.5,
      hasSalary: true,
      portal: 'Glints',
      activeText: 'Aktif 2j lalu',
      isTopCompany: true,
      desc: 'Mengelola jurnal akuntansi harian, rekonsiliasi bank, pelaporan PPh/PPN bulanan, serta penyusunan laporan keuangan manajemen.',
      reqs: [
        'S1 Akuntansi / Perpajakan',
        'Pengalaman minimal 1 tahun di bidang finance & tax',
        'Menguasai Excel & sistem akuntansi modern',
        'Pelamaran langsung diarahkan ke halaman resmi portal Glints.'
      ],
      skillsMatched: ['Akuntansi Keuangan', 'PPh & PPN', 'Rekonsiliasi Bank', 'Excel'],
      skillsMissing: ['Brevet A/B'],
      aiMatch: { overall: 89, exp: 90, skill: 86, loc: 92 },
      tacticalTips: [
        'Cantumkan pencapaian tutup buku bulanan (closing) dan kepatuhan pelaporan pajak tepat waktu pada CV.',
        'Siapkan studi kasus rekonsiliasi selisih kas atau transaksi fintech saat sesi wawancara teknis.'
      ]
    },
    {
      id: 'j2',
      badge: 'urgent',
      badgeText: 'Butuh Cepat',
      postedLabel: 'Tayang Hari Ini',
      title: 'Product UI/UX Designer',
      company: 'GoTo Financial',
      abbr: 'GT',
      color: '#059669',
      cat: 'design',
      type: 'Penuh waktu',
      mode: 'Hybrid',
      city: 'Jakarta',
      cityLabel: 'Jakarta Selatan',
      exp: 'Min. 1–3 Thn Pengalaman',
      level: 'Junior',
      salary: 'Rp 10–15 jt',
      salaryFull: 'Rp 10.000.000 – 15.000.000',
      salaryMin: 10,
      hasSalary: true,
      portal: 'Dealls',
      activeText: 'Aktif 1j lalu',
      isTopCompany: true,
      desc: 'Merancang alur aplikasi pembayaran dan layanan finansial yang mudah dipakai jutaan pengguna di Indonesia.',
      reqs: [
        'Portofolio studi kasus desain produk mobile/web',
        'Mahir Figma & design system',
        'Terbiasa berkolaborasi dengan tim produk dan engineer',
        'Pelamaran langsung diarahkan ke halaman resmi portal Dealls.'
      ],
      skillsMatched: ['Figma', 'Design System', 'User Flow', 'Prototyping'],
      skillsMissing: ['Usability Testing Fintech'],
      aiMatch: { overall: 93, exp: 91, skill: 95, loc: 94 },
      tacticalTips: [
        'Tonjolkan 2 studi kasus portofolio yang menampilkan metrik konversi atau perbaikan drop-off pengguna.',
        'Tunjukkan kerapihan struktur komponen Figma dan kolaborasi handoff dengan tim engineer.'
      ]
    },
    {
      id: 'j3',
      badge: 'few',
      badgeText: 'Pelamar Sedikit',
      postedLabel: 'Tayang Kemarin',
      title: 'Sales Trainee Academy (Fresh Grad)',
      company: 'Ruangguru',
      abbr: 'RG',
      color: '#2563eb',
      cat: 'sales',
      type: 'Magang',
      mode: 'Hybrid',
      city: 'Jakarta',
      cityLabel: 'Jakarta Selatan',
      exp: 'Min. Fresh Grad',
      level: 'Fresh Grad',
      salary: 'Magang Berbayar',
      salaryFull: 'Magang Berbayar (Uang Saku)',
      salaryMin: 4.5,
      hasSalary: true,
      portal: 'Dealls',
      activeText: 'Aktif 1j lalu',
      isTopCompany: true,
      desc: 'Program pelatihan intensif bagi lulusan baru untuk belajar konsultasi pendidikan, komunikasi pelanggan, dan pencapaian target.',
      reqs: [
        'Lulusan baru D3/S1 semua jurusan',
        'Komunikatif & percaya diri presentasi',
        'Siap ditempatkan secara hybrid',
        'Pelamaran langsung diarahkan ke halaman resmi portal Dealls.'
      ],
      skillsMatched: ['Komunikasi Persuasif', 'Presentasi', 'Negosiasi'],
      skillsMissing: ['CRM HubSpot'],
      aiMatch: { overall: 87, exp: 84, skill: 86, loc: 92 },
      tacticalTips: [
        'Sertakan pengalaman organisasi kampus atau pencapaian target kepanitiaan/penjualan sebelumnya.',
        'Latih simulasi pitch 2 menit untuk menjelaskan manfaat produk secara jelas dan empatik.'
      ]
    },
    {
      id: 'j4',
      badge: 'urgent',
      badgeText: 'Butuh Cepat',
      postedLabel: 'Tayang Hari Ini',
      title: 'Staff Administrasi & Operasional',
      company: 'Bank Mandiri',
      abbr: 'BM',
      color: '#1d4ed8',
      cat: 'ops',
      type: 'Penuh waktu',
      mode: 'On-site',
      city: 'Bandung',
      cityLabel: 'Bandung',
      exp: 'Min. Fresh Grad',
      level: 'Fresh Grad',
      salary: 'Rp 5,5–7 jt',
      salaryFull: 'Rp 5.500.000 – 7.000.000',
      salaryMin: 5.5,
      hasSalary: true,
      portal: 'Karirhub',
      activeText: 'Aktif 4j lalu',
      isTopCompany: true,
      desc: 'Menangani verifikasi dokumen nasabah, penyusunan arsip transaksi, dan laporan operasional cabang harian.',
      reqs: [
        'Pendidikan minimal D3/S1',
        'Teliti dengan data & Excel',
        'Bersedia penempatan area Bandung',
        'Pelamaran langsung diarahkan ke halaman resmi portal Karirhub.'
      ],
      skillsMatched: ['Microsoft Excel', 'Administrasi Arsip', 'Verifikasi Dokumen'],
      skillsMissing: ['SOP Perbankan'],
      aiMatch: { overall: 88, exp: 85, skill: 90, loc: 89 },
      tacticalTips: [
        'Pastikan keahlian rumus Excel (VLOOKUP, Pivot Table) dan ketelitian input data tertulis jelas di bagian keahlian.',
        'Siapkan contoh pengalaman saat menangani tenggat laporan atau dokumen dalam volume tinggi.'
      ]
    },
    {
      id: 'j5',
      badge: 'few',
      badgeText: 'Pelamar Sedikit',
      postedLabel: 'Tayang Hari Ini',
      title: 'Frontend Developer (React / TypeScript)',
      company: 'Xendit Indonesia',
      abbr: 'XN',
      color: '#0ea5e9',
      cat: 'tech',
      type: 'Penuh waktu',
      mode: 'Remote',
      city: 'Remote',
      cityLabel: 'Full Remote',
      exp: 'Min. 1–3 Thn Pengalaman',
      level: 'Junior',
      salary: 'Rp 12–18 jt',
      salaryFull: 'Rp 12.000.000 – 18.000.000',
      salaryMin: 12,
      hasSalary: true,
      portal: 'Glints',
      activeText: 'Aktif 3j lalu',
      isTopCompany: true,
      desc: 'Membangun antarmuka dashboard merchant berkecepatan tinggi menggunakan React, TypeScript, dan REST API.',
      reqs: [
        'Menguasai React, TypeScript & CSS modern',
        'Paham aksesibilitas web & manajemen state',
        'Mandiri bekerja dalam tim remote',
        'Pelamaran langsung diarahkan ke halaman resmi portal Glints.'
      ],
      skillsMatched: ['React', 'TypeScript', 'REST API', 'CSS Modern'],
      skillsMissing: ['Unit Testing Jest'],
      aiMatch: { overall: 94, exp: 92, skill: 95, loc: 96 },
      tacticalTips: [
        'Tautkan repositori GitHub atau demo dashboard interaktif yang menonjolkan performa rendering dan ketikan TypeScript rapi.',
        'Siapkan penjelasan seputar state management, error boundary, dan optimasi Core Web Vitals.'
      ]
    },
    {
      id: 'j6',
      badge: 'few',
      badgeText: 'Pelamar Sedikit',
      postedLabel: 'Tayang Kemarin',
      title: 'Finance & Accounting Intern',
      company: 'Redwoods Digital',
      abbr: 'RW',
      color: '#141414',
      cat: 'finance',
      type: 'Magang',
      mode: 'Hybrid',
      city: 'Tangerang',
      cityLabel: 'Tangerang Selatan',
      exp: 'Mahasiswa / Fresh Grad',
      level: 'Magang',
      salary: 'Rp 2,2–3 jt',
      salaryFull: 'Rp 2.200.000 – 3.000.000',
      salaryMin: 2.2,
      hasSalary: true,
      portal: 'Kalibrr',
      activeText: 'Aktif 1j lalu',
      isTopCompany: false,
      desc: 'Mendukung tim finance dalam pencatatan invoice klien, pengecekan klaim operasional, dan arsip perpajakan.',
      reqs: [
        'Mahasiswa tingkat akhir / Fresh Graduate Akuntansi',
        'Rapi menggunakan spreadsheet',
        'Durasi magang 3–6 bulan',
        'Pelamaran langsung diarahkan ke halaman resmi portal Kalibrr.'
      ],
      skillsMatched: ['Google Sheets', 'Pembukuan Dasar', 'Invoice Tracking'],
      skillsMissing: ['e-Faktur'],
      aiMatch: { overall: 85, exp: 84, skill: 82, loc: 90 },
      tacticalTips: [
        'Cantumkan proyek mata kuliah akuntansi atau pengalaman bendahara organisasi di paragraf teratas CV.',
        'Jelaskan ketersediaan jadwal penuh selama 3 hingga 6 bulan ke depan secara eksplisit.'
      ]
    },
    {
      id: 'j7',
      badge: 'urgent',
      badgeText: 'Butuh Cepat',
      postedLabel: 'Tayang Hari Ini',
      title: 'Digital Performance Marketing Specialist',
      company: 'Tokopedia',
      abbr: 'TP',
      color: '#16a34a',
      cat: 'marketing',
      type: 'Penuh waktu',
      mode: 'Hybrid',
      city: 'Jakarta',
      cityLabel: 'Jakarta Pusat',
      exp: 'Min. 1–3 Thn Pengalaman',
      level: 'Junior',
      salary: 'Rp 8–11,5 jt',
      salaryFull: 'Rp 8.000.000 – 11.500.000',
      salaryMin: 8,
      hasSalary: true,
      portal: 'JobStreet',
      activeText: 'Aktif 5j lalu',
      isTopCompany: true,
      desc: 'Merancang dan mengoptimalkan kampanye iklan berbayar di Meta Ads, Google Ads, dan TikTok Ads untuk akuisisi pengguna.',
      reqs: [
        'Berpengalaman mengelola iklan digital & analisis ROAS',
        'Terbiasa A/B testing materi kreatif',
        'Analitis dengan Google Analytics / spreadsheet',
        'Pelamaran langsung diarahkan ke halaman resmi portal JobStreet.'
      ],
      skillsMatched: ['Meta Ads', 'Google Ads', 'Analisis ROAS', 'A/B Testing'],
      skillsMissing: ['TikTok Ads Manager'],
      aiMatch: { overall: 90, exp: 89, skill: 88, loc: 94 },
      tacticalTips: [
        'Tuliskan angka nyata ROAS, CTR, atau penurunan CAC pada kampanye yang pernah kamu jalankan.',
        'Siapkan penjelasan cara mengevaluasi materi iklan yang mulai mengalami ad fatigue.'
      ]
    },
    {
      id: 'j8',
      badge: 'few',
      badgeText: 'Pelamar Sedikit',
      postedLabel: 'Tayang Hari Ini',
      title: 'Junior Data Analyst',
      company: 'Shopee Indonesia',
      abbr: 'SP',
      color: '#ea580c',
      cat: 'data',
      type: 'Penuh waktu',
      mode: 'On-site',
      city: 'Jakarta',
      cityLabel: 'Jakarta Selatan',
      exp: 'Min. Fresh Grad',
      level: 'Fresh Grad',
      salary: 'Rp 8,5–12 jt',
      salaryFull: 'Rp 8.500.000 – 12.000.000',
      salaryMin: 8.5,
      hasSalary: true,
      portal: 'JobStreet',
      activeText: 'Aktif 2j lalu',
      isTopCompany: true,
      desc: 'Mengolah data transaksi harian dengan SQL & Python untuk menyusun insight bisnis dan dashboard kinerja tim operasional.',
      reqs: [
        'Kuat di SQL & visualisasi data (Looker / Tableau)',
        'Sarjana Statistik, Matematika, TI, atau relevan',
        'Mampu menjelaskan temuan data secara ringkas',
        'Pelamaran langsung diarahkan ke halaman resmi portal JobStreet.'
      ],
      skillsMatched: ['SQL', 'Python', 'Visualisasi Data', 'Statistik'],
      skillsMissing: ['Looker Studio'],
      aiMatch: { overall: 91, exp: 88, skill: 92, loc: 95 },
      tacticalTips: [
        'Tampilkan portofolio query SQL analisis cohort/funnel serta tangkapan layar dashboard yang mudah dibaca.',
        'Latih soal SQL join, window function, dan studi kasus penurunan metrik e-commerce.'
      ]
    },
    {
      id: 'j9',
      badge: 'urgent',
      badgeText: 'Butuh Cepat',
      postedLabel: 'Tayang Kemarin',
      title: 'Regional Operational Support',
      company: 'Anteraja',
      abbr: 'AJ',
      color: '#c50000',
      cat: 'ops',
      type: 'Kontrak',
      mode: 'On-site',
      city: 'Medan',
      cityLabel: 'Medan',
      exp: 'Min. SMA/SMK / D3',
      level: 'Fresh Grad',
      salary: 'Tidak Ditampilkan',
      salaryFull: 'Tidak Ditampilkan oleh Perusahaan',
      salaryMin: 0,
      hasSalary: false,
      portal: 'Pintarnya',
      activeText: 'Aktif 5j lalu',
      isTopCompany: false,
      desc: 'Memastikan kelancaran sortir pengiriman harian, koordinasi kurir area, serta pemantauan SLA pengiriman kota.',
      reqs: [
        'Terbiasa bekerja di lapangan & koordinasi tim',
        'Siap bekerja sistem shift',
        'Domisili Medan & sekitarnya',
        'Pelamaran langsung diarahkan ke halaman resmi portal Pintarnya.'
      ],
      skillsMatched: ['Koordinasi Lapangan', 'Pemantauan SLA', 'Spreadsheet'],
      skillsMissing: ['Manajemen Gudang'],
      aiMatch: { overall: 82, exp: 85, skill: 80, loc: 80 },
      tacticalTips: [
        'Tekankan kesiapan bekerja dengan sistem shift dan pengalaman koordinasi tim di lapangan.',
        'Cantumkan domisili aktif serta kepemilikan kendaraan/SIM bila relevan untuk mobilitas area.'
      ]
    },
    {
      id: 'j10',
      badge: 'few',
      badgeText: 'Pelamar Sedikit',
      postedLabel: 'Tayang Hari Ini',
      title: 'Social Media & Content Creator Intern',
      company: 'Blibli.com',
      abbr: 'BL',
      color: '#2563eb',
      cat: 'marketing',
      type: 'Magang',
      mode: 'Hybrid',
      city: 'Jakarta',
      cityLabel: 'Jakarta Barat',
      exp: 'Mahasiswa / Fresh Grad',
      level: 'Magang',
      salary: 'Rp 3–4 jt',
      salaryFull: 'Rp 3.000.000 – 4.000.000',
      salaryMin: 3,
      hasSalary: true,
      portal: 'KitaLulus',
      activeText: 'Aktif 3j lalu',
      isTopCompany: true,
      desc: 'Membuat ide konten video pendek Reels/TikTok, menulis caption menarik, dan menganalisis tren media sosial.',
      reqs: [
        'Kreatif mengikuti tren konten digital',
        'Bisa editing video dasar (CapCut/Premiere)',
        'Sertakan tautan portofolio karya',
        'Pelamaran langsung diarahkan ke halaman resmi portal KitaLulus.'
      ],
      skillsMatched: ['Copywriting', 'Reels & TikTok', 'CapCut', 'Riset Tren'],
      skillsMissing: ['Adobe Premiere'],
      aiMatch: { overall: 89, exp: 86, skill: 90, loc: 92 },
      tacticalTips: [
        'Lampirkan tautan langsung ke 3 video pendek terbaik beserta angka views atau engagement yang diraih.',
        'Tunjukkan pemahaman hook 3 detik pertama yang sesuai dengan audiens brand Blibli.'
      ]
    },
    {
      id: 'j11',
      badge: 'few',
      badgeText: 'Pelamar Sedikit',
      postedLabel: 'Tayang Kemarin',
      title: 'Field Education Consultant',
      company: 'Ruangguru',
      abbr: 'RG',
      color: '#2563eb',
      cat: 'sales',
      type: 'Kontrak',
      mode: 'On-site',
      city: 'Surabaya',
      cityLabel: 'Surabaya',
      exp: 'Min. 1–3 Thn Pengalaman',
      level: 'Junior',
      salary: 'Rp 5,2–7,5 jt',
      salaryFull: 'Rp 5.200.000 – 7.500.000',
      salaryMin: 5.2,
      hasSalary: true,
      portal: 'Foundit',
      activeText: 'Aktif 1j lalu',
      isTopCompany: true,
      desc: 'Memperkenalkan program belajar ke sekolah serta memberikan konsultasi solusi belajar kepada orang tua & siswa.',
      reqs: [
        'Memiliki kendaraan pribadi & SIM C/A',
        'Berorientasi target & ramah saat presentasi',
        'Penempatan area Surabaya',
        'Pelamaran langsung diarahkan ke halaman resmi portal Foundit.'
      ],
      skillsMatched: ['Public Speaking', 'Konsultasi Pelanggan', 'Target Penjualan'],
      skillsMissing: ['Partnership Sekolah'],
      aiMatch: { overall: 86, exp: 88, skill: 85, loc: 84 },
      tacticalTips: [
        'Soroti rekam jejak pencapaian target bulanan serta kemampuan membangun relasi dengan pihak sekolah.',
        'Pastikan informasi SIM aktif dan penguasaan wilayah Surabaya tertulis rapi di profil CV.'
      ]
    },
    {
      id: 'j12',
      badge: 'urgent',
      badgeText: 'Butuh Cepat',
      postedLabel: 'Tayang Hari Ini',
      title: 'Backend Engineer (Node.js / Go)',
      company: 'PT Esensi Solusi Buana',
      abbr: 'ES',
      color: '#0f766e',
      cat: 'tech',
      type: 'Penuh waktu',
      mode: 'Hybrid',
      city: 'Tangerang',
      cityLabel: 'Tangerang',
      exp: 'Min. 3–5 Thn Pengalaman',
      level: 'Menengah',
      salary: 'Tidak Ditampilkan',
      salaryFull: 'Tidak Ditampilkan oleh Perusahaan',
      salaryMin: 0,
      hasSalary: false,
      portal: 'Tech in Asia',
      activeText: 'Aktif 6j lalu',
      isTopCompany: false,
      desc: 'Merancang layanan API transaksi POS & integrasi cloud yang stabil untuk ribuan mitra restoran.',
      reqs: [
        'Pengalaman 3+ tahun dengan Node.js atau Go',
        'Menguasai PostgreSQL, Redis & arsitektur microservice',
        'Berpengalaman di sistem transaksi skala besar',
        'Pelamaran langsung diarahkan ke halaman resmi portal Tech in Asia.'
      ],
      skillsMatched: ['Golang', 'Node.js', 'PostgreSQL', 'Redis'],
      skillsMissing: ['Kubernetes'],
      aiMatch: { overall: 92, exp: 89, skill: 94, loc: 93 },
      tacticalTips: [
        'Tonjolkan pengalaman optimasi query PostgreSQL, caching Redis, serta penanganan concurrency transaksi.',
        'Siapkan studi kasus perancangan idempotency API agar aman dari duplikasi pembayaran.'
      ]
    },
    {
      id: 'j13',
      badge: 'few',
      badgeText: 'Pelamar Sedikit',
      postedLabel: 'Tayang Kemarin',
      title: 'Data Entry & Catalog Specialist',
      company: 'PT Trident Pro',
      abbr: 'TP',
      color: '#4e4e52',
      cat: 'ops',
      type: 'Penuh waktu',
      mode: 'Remote',
      city: 'Remote',
      cityLabel: 'Remote (Indonesia)',
      exp: 'Min. SMA/SMK / Fresh Grad',
      level: 'Fresh Grad',
      salary: 'Rp 5–6,2 jt',
      salaryFull: 'Rp 5.000.000 – 6.200.000',
      salaryMin: 5,
      hasSalary: true,
      portal: 'Glints',
      activeText: 'Aktif 4j lalu',
      isTopCompany: false,
      desc: 'Memperbarui katalog produk marketplace, mengecek kelengkapan deskripsi, serta merapikan sheet stok harian.',
      reqs: [
        'Teliti & cekatan mengetik dan menggunakan Excel',
        'Koneksi internet stabil di rumah',
        'Terbuka untuk lulusan baru',
        'Pelamaran langsung diarahkan ke halaman resmi portal Glints.'
      ],
      skillsMatched: ['Excel & Sheets', 'Manajemen Katalog', 'Ketelitian Data'],
      skillsMissing: ['Marketplace Seller Center'],
      aiMatch: { overall: 90, exp: 88, skill: 89, loc: 95 },
      tacticalTips: [
        'Cantumkan kecepatan mengetik atau pengalaman mengelola ribuan SKU/baris spreadsheet tanpa error.',
        'Tegaskan kesiapan perangkat kerja pribadi dan jadwal kerja remote yang disiplin.'
      ]
    },
    {
      id: 'j14',
      badge: 'few',
      badgeText: 'Pelamar Sedikit',
      postedLabel: 'Tayang 2 Hari Lalu',
      title: 'Graphic & Motion Designer',
      company: 'Studio Kreasi Nusantara',
      abbr: 'SK',
      color: '#c50000',
      cat: 'design',
      type: 'Kontrak',
      mode: 'Remote',
      city: 'Remote',
      cityLabel: 'Remote / Bandung',
      exp: 'Min. 1–3 Thn Pengalaman',
      level: 'Junior',
      salary: 'Rp 6,5–9 jt',
      salaryFull: 'Rp 6.500.000 – 9.000.000',
      salaryMin: 6.5,
      hasSalary: true,
      portal: 'Dealls',
      activeText: 'Aktif 8j lalu',
      isTopCompany: false,
      desc: 'Mendesain materi visual kampanye produk, micro-animation media sosial, dan aset UI pendukung brand.',
      reqs: [
        'Menguasai Figma, Illustrator & After Effects',
        'Melampirkan portofolio desain terbaru',
        'Komunikatif dalam revisi proyek jarak jauh',
        'Pelamaran langsung diarahkan ke halaman resmi portal Dealls.'
      ],
      skillsMatched: ['Figma', 'Illustrator', 'After Effects'],
      skillsMissing: ['Lottie / Rive'],
      aiMatch: { overall: 88, exp: 86, skill: 89, loc: 92 },
      tacticalTips: [
        'Kumpulkan showreel motion 30–45 detik di link portofolio teratas agar rekruter langsung melihat kualitas animasimu.',
        'Jelaskan alur kerja kolaborasi revisi asinkron saat menangani proyek remote.'
      ]
    },
    {
      id: 'j15',
      badge: 'urgent',
      badgeText: 'Butuh Cepat',
      postedLabel: 'Tayang Hari Ini',
      title: 'People & HR Recruitment Generalist',
      company: 'Foundit Partner Tech',
      abbr: 'FP',
      color: '#141414',
      cat: 'ops',
      type: 'Penuh waktu',
      mode: 'Hybrid',
      city: 'Jakarta',
      cityLabel: 'Jakarta Pusat',
      exp: 'Min. 1–3 Thn Pengalaman',
      level: 'Junior',
      salary: 'Rp 7–9,5 jt',
      salaryFull: 'Rp 7.000.000 – 9.500.000',
      salaryMin: 7,
      hasSalary: true,
      portal: 'Foundit',
      activeText: 'Aktif 3j lalu',
      isTopCompany: false,
      desc: 'Mengelola proses rekrutmen end-to-end dari screening CV hingga penjadwalan wawancara user dan onboarding karyawan baru.',
      reqs: [
        'S1 Psikologi / Manajemen SDM',
        'Berpengalaman menangani rekrutmen posisi digital/operasional',
        'Rapi dalam administrasi BPJS & kontrak',
        'Pelamaran langsung diarahkan ke halaman resmi portal Foundit.'
      ],
      skillsMatched: ['Screening Kandidat', 'Wawancara HR', 'Administrasi BPJS'],
      skillsMissing: ['Sourcing LinkedIn Recruiter'],
      aiMatch: { overall: 87, exp: 86, skill: 85, loc: 91 },
      tacticalTips: [
        'Tulis rata-rata time-to-hire atau jumlah posisi yang berhasil kamu tutup dalam satu kuartal.',
        'Tunjukkan ketelitian dalam menyusun kontrak kerja PKWT/PKWTT dan administrasi kepesertaan BPJS.'
      ]
    }
  ];

  function getSavedIds() {
    try {
      var raw = JSON.parse(localStorage.getItem(SAVED_KEY) || '[]');
      return new Set(Array.isArray(raw) ? raw : []);
    } catch (e) {
      return new Set();
    }
  }

  function setSavedIds(set) {
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(Array.from(set)));
    } catch (e) {}
  }

  function getTrackerItems() {
    try {
      var raw = JSON.parse(localStorage.getItem(TRACKER_KEY) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch (e) {
      return [];
    }
  }

  function setTrackerItems(list) {
    try {
      localStorage.setItem(TRACKER_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function syncTrackerWithSaved(jobId, isSaved) {
    var items = getTrackerItems();
    var idx = items.findIndex(function (it) { return it && it.jobId === jobId; });
    if (isSaved) {
      if (idx === -1) {
        var job = getJobById(jobId);
        items.unshift({
          jobId: jobId,
          stage: 'Disimpan',
          note: job && job.tacticalTips && job.tacticalTips[0] ? job.tacticalTips[0] : 'Siapkan CV & surat lamaran',
          hasDraft: true,
          updatedAt: Date.now()
        });
      }
    } else if (idx !== -1 && items[idx].stage === 'Disimpan') {
      items.splice(idx, 1);
    }
    setTrackerItems(items);
  }

  function ensureTrackerSeeded() {
    var items = getTrackerItems();
    var alreadySeeded = false;
    try {
      alreadySeeded = localStorage.getItem(TRACKER_SEEDED_KEY) === '1';
    } catch (e) {}

    if (!alreadySeeded && items.length === 0) {
      var now = Date.now();
      items = [
        {
          jobId: 'j2',
          stage: 'Disimpan',
          note: 'Siapkan studi kasus portofolio Figma & metrik konversi',
          hasDraft: true,
          updatedAt: now - 3600000
        },
        {
          jobId: 'j8',
          stage: 'Disimpan',
          note: 'Rapikan portofolio kueri SQL & dashboard Looker',
          hasDraft: true,
          updatedAt: now - 7200000
        },
        {
          jobId: 'j5',
          stage: 'Dilamar',
          note: 'Dikirim via portal Glints · menunggu kabar HR',
          hasDraft: true,
          updatedAt: now - 18000000
        },
        {
          jobId: 'j12',
          stage: 'Wawancara',
          note: 'Wawancara teknis Jumat 14.00 WIB',
          hasDraft: true,
          updatedAt: now - 28000000
        }
      ];
      try {
        localStorage.setItem(TRACKER_SEEDED_KEY, '1');
      } catch (e) {}
    }

    // Merge any saved job IDs not yet tracked into Disimpan
    var saved = getSavedIds();
    var existingMap = {};
    items.forEach(function (it) {
      if (it && it.jobId) existingMap[it.jobId] = true;
    });
    saved.forEach(function (jid) {
      if (!existingMap[jid]) {
        var job = getJobById(jid);
        items.unshift({
          jobId: jid,
          stage: 'Disimpan',
          note: job && job.tacticalTips && job.tacticalTips[0] ? job.tacticalTips[0] : 'Siapkan CV & surat lamaran',
          hasDraft: true,
          updatedAt: Date.now()
        });
        existingMap[jid] = true;
      }
    });

    setTrackerItems(items);
    return items;
  }

  function updateTrackerStage(jobId, stage) {
    if (TRACKER_STAGES.indexOf(stage) === -1) return getTrackerItems();
    var items = ensureTrackerSeeded();
    var found = false;
    items.forEach(function (it) {
      if (it && it.jobId === jobId) {
        it.stage = stage;
        it.updatedAt = Date.now();
        found = true;
      }
    });
    if (!found) {
      items.unshift({
        jobId: jobId,
        stage: stage,
        note: '',
        hasDraft: true,
        updatedAt: Date.now()
      });
    }
    setTrackerItems(items);
    return items;
  }

  function updateTrackerNote(jobId, note) {
    var items = ensureTrackerSeeded();
    items.forEach(function (it) {
      if (it && it.jobId === jobId) {
        it.note = String(note || '').trim();
        it.updatedAt = Date.now();
      }
    });
    setTrackerItems(items);
    return items;
  }

  function removeTrackerItem(jobId) {
    var items = ensureTrackerSeeded().filter(function (it) {
      return it && it.jobId !== jobId;
    });
    setTrackerItems(items);
    var saved = getSavedIds();
    if (saved.has(jobId)) {
      saved.delete(jobId);
      setSavedIds(saved);
    }
    try {
      localStorage.setItem(TRACKER_SEEDED_KEY, '1');
    } catch (e) {}
    return items;
  }

  function toggleSavedJob(jobId) {
    var saved = getSavedIds();
    var nextSaved;
    if (saved.has(jobId)) {
      saved.delete(jobId);
      nextSaved = false;
    } else {
      saved.add(jobId);
      nextSaved = true;
    }
    setSavedIds(saved);
    syncTrackerWithSaved(jobId, nextSaved);
    return { saved: nextSaved, count: saved.size };
  }

  function getJobById(id) {
    if (id) {
      for (var i = 0; i < JOBS.length; i++) {
        if (JOBS[i].id === id) return JOBS[i];
      }
    }
    return JOBS[0];
  }

  function getRelatedJobs(job, limit) {
    var max = typeof limit === 'number' ? limit : 3;
    var others = JOBS.filter(function (j) { return j.id !== job.id; });
    others.sort(function (a, b) {
      var scoreA = (a.cat === job.cat ? 3 : 0) + (a.mode === job.mode ? 1 : 0) + (a.level === job.level ? 1 : 0);
      var scoreB = (b.cat === job.cat ? 3 : 0) + (b.mode === job.mode ? 1 : 0) + (b.level === job.level ? 1 : 0);
      return scoreB - scoreA;
    });
    return others.slice(0, max);
  }

  function getPortalUrl(portal) {
    return PORTAL_URLS[portal] || 'https://glints.com/id/opportunities/jobs/explore';
  }

  function buildCoverLetter(job, opts) {
    var cfg = opts || {};
    var lang = cfg.lang === 'en' ? 'en' : 'id';
    var tone = cfg.tone === 'formal' ? 'formal' : 'semi';
    var variant = cfg.variant ? 1 : 0;
    var candidate = (cfg.userName && cfg.userName.trim()) ? cfg.userName.trim() : 'Budi Santoso';
    var topSkills = (job.skillsMatched || []).slice(0, 3).join(', ');
    var firstTip = (job.tacticalTips && job.tacticalTips[0]) ? job.tacticalTips[0] : '';

    if (lang === 'en') {
      if (tone === 'formal') {
        if (variant === 1) {
          return (
            'Dear Hiring Committee at ' + job.company + ',\n\n' +
            'I am writing to express my strong interest in the ' + job.title + ' position (' + job.mode + ' - ' + job.cityLabel + ') listed via ' + job.portal + '. ' +
            'With solid practical foundations in ' + topSkills + ', I am confident in my ability to deliver measurable contributions from day one.\n\n' +
            'In line with your requirements, I focus on structured execution and clear documentation. I would welcome the opportunity to discuss how my background aligns with ' + job.company + '.\n\n' +
            'Sincerely,\n' + candidate
          );
        }
        return (
          'Dear Recruitment Team at ' + job.company + ',\n\n' +
          'Please accept my application for the ' + job.title + ' role at ' + job.company + '. ' +
          'My experience working with ' + topSkills + ' directly prepares me to support your team in ' + job.desc.charAt(0).toLowerCase() + job.desc.slice(1) + '\n\n' +
          'Thank you for your time and consideration. I look forward to discussing my qualifications further.\n\n' +
          'Best regards,\n' + candidate
        );
      }
      if (variant === 1) {
        return (
          'Hi ' + job.company + ' Hiring Team,\n\n' +
          'Excited to apply for the ' + job.title + ' opening! I bring hands-on skills in ' + topSkills + ' and thrive in ' + job.mode.toLowerCase() + ' collaboration.\n\n' +
          'I have attached my updated CV and would love to chat about how I can help your team hit its goals faster.\n\n' +
          'Cheers,\n' + candidate
        );
      }
      return (
        'Hello ' + job.company + ' Team,\n\n' +
        'I am ' + candidate + ', and I would love to join as your next ' + job.title + '. Having worked closely with ' + topSkills + ', I am ready to jump in and contribute right away.\n\n' +
        'Looking forward to connecting!\n' + candidate
      );
    }

    if (tone === 'formal') {
      if (variant === 1) {
        return (
          'Yth. Tim Rekrutmen ' + job.company + ',\n\n' +
          'Dengan hormat, saya ' + candidate + ' bermaksud mengajukan lamaran untuk posisi ' + job.title + ' (' + job.mode + ' · ' + job.cityLabel + ') di ' + job.company + '. ' +
          'Bekal kompetensi saya di bidang ' + topSkills + ' selaras dengan kebutuhan tim dalam menjalankan tanggung jawab posisi ini.\n\n' +
          'Sebagai nilai tambah, saya terbiasa bekerja terstruktur dan berorientasi pada hasil nyata. Besar harapan saya untuk dapat berdiskusi lebih lanjut pada tahap wawancara.\n\n' +
          'Hormat saya,\n' + candidate
        );
      }
      return (
        'Yth. Bapak/Ibu HRD ' + job.company + ',\n\n' +
        'Melalui surat ini, saya menyampaikan ketertarikan untuk bergabung sebagai ' + job.title + ' di ' + job.company + '. ' +
        'Pengalaman serta penguasaan saya pada ' + topSkills + ' menjadi fondasi kuat untuk mendukung pencapaian target tim.\n\n' +
        'Terima kasih atas perhatian Bapak/Ibu. Saya siap mengikuti tahapan seleksi berikutnya.\n\n' +
        'Hormat saya,\n' + candidate
      );
    }

    if (variant === 1) {
      return (
        'Halo Tim Rekrutmen ' + job.company + ',\n\n' +
        'Saya ' + candidate + ', sangat tertarik melamar posisi ' + job.title + '. Saya terbiasa menggunakan ' + topSkills + ' dan siap beradaptasi cepat dengan ritme kerja ' + job.mode + '.\n\n' +
        'Catatan fokus yang saya bawa: ' + firstTip + ' Semoga kita dapat berdiskusi lebih lanjut!\n\n' +
        'Salam hangat,\n' + candidate
      );
    }

    return (
      'Halo Tim Rekrutmen ' + job.company + ',\n\n' +
      'Saya ' + candidate + ', memiliki ketertarikan dan pengalaman relevan pada ' + topSkills + ' untuk posisi ' + job.title + ' di ' + job.company + '. ' +
      'Saya siap berkontribusi secara aktif dan mempelajari alur kerja tim sejak hari pertama.\n\n' +
      'Terima kasih atas kesempatannya.\n' + candidate
    );
  }

  window.KarirJobs = {
    SAVED_KEY: SAVED_KEY,
    TRACKER_KEY: TRACKER_KEY,
    TRACKER_STAGES: TRACKER_STAGES,
    PORTALS: PORTALS,
    CAT_LABELS: CAT_LABELS,
    JOBS: JOBS,
    getSavedIds: getSavedIds,
    setSavedIds: setSavedIds,
    getTrackerItems: getTrackerItems,
    setTrackerItems: setTrackerItems,
    ensureTrackerSeeded: ensureTrackerSeeded,
    updateTrackerStage: updateTrackerStage,
    updateTrackerNote: updateTrackerNote,
    removeTrackerItem: removeTrackerItem,
    toggleSavedJob: toggleSavedJob,
    getJobById: getJobById,
    getRelatedJobs: getRelatedJobs,
    getPortalUrl: getPortalUrl,
    buildCoverLetter: buildCoverLetter
  };
})();
