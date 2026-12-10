export interface TechStackItem {
  name: string;
  category: string;
  description: string;
  badge: string;
  color: string;
}

export interface TimelineHighlightItem {
  label: string;
  detail: string;
  icon: "code" | "award" | "trophy";
}

export interface TimelineItem {
  id: string;
  type: "experience" | "education";
  period: string;
  title: string;
  organization: string;
  location: string;
  badge?: string;
  description: string;
  highlights: string[];
  structuredHighlights?: TimelineHighlightItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  thumbnail: string;
  overview: string;
  problemStatement: string;
  architecture: string;
  techStack: string[];
  keyFeatures: string[];
  liveUrl: string;
  githubUrl: string;
  featured?: boolean;
}

export interface CertificateItem {
  description?: string;
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  image: string;
  verifyUrl: string;
  skills: string[];
}

export interface AwardItem {
  id: string;
  title: string;
  event: string;
  date: string;
  rank: string;
  description: string;
  image: string;
}

export const PROFILE = {
  name: "Husni Mubarok",
  greeting: "WELCOME TO MY PORTFOLIO",
  role: "Information Systems Student",
  status: "Available for Internship & Collaboration",
  location: "Romokalisari, Benowo, Surabaya",
  university: "Universitas Internasional Semen Indonesia (UISI)",
  universityAddress:
    "Kompleks PT. Semen Indonesia (Persero) Tbk. Jl. Veteran, Gresik Jawa Timur, 61122",
  universityMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Universitas+Internasional+Semen+Indonesia+UISI+Jl.+Veteran+Gresik+Jawa+Timur+61122",
  email: "hm9762204@gmail.com",
  whatsapp: "https://wa.me/6287761709094",
  bio: "Saya adalah mahasiswa Sistem Informasi di Universitas Internasional Semen Indonesia (UISI) yang berfokus pada Web Development dan Data Visualization. Saya senang membangun aplikasi web modern yang bersih, interaktif, responsif, dan nyaman digunakan, serta mengolah data menjadi visualisasi yang informatif. Saat ini, saya juga sedang mendalami teknologi Web3 dan Blockchain, khususnya ekosistem NFT (Non-Fungible Token) dan DeFi (Decentralized Finance), untuk memperluas pemahaman saya mengenai perkembangan teknologi terdesentralisasi.",
  formalPortrait: "/images/Fotoku.png",
  creativePortrait: "/images/nikola-tesla.png",
  cvUrl: "/cv/CV_HusniMubarok_2026.pdf",
  socials: {
    github: "https://github.com/Husni1Mubarok",
    githubHandle: "Husni1Mubarok",
    linkedin: "https://www.linkedin.com/in/husni1mubarok",
    instagram: "https://www.instagram.com/husn1i?igsh=MXZuaHJ5c3NkeXFiMw==",
  },
};

export const TECH_STACK: TechStackItem[] = [
  {
    name: "HTML & CSS",
    category: "Web Fundamentals",
    description: "Semantic markup, responsive layouts & modern CSS architecture",
    badge: "html",
    color: "#F97316",
  },
  {
    name: "JavaScript",
    category: "Programming",
    description: "Interactive DOM logic, ES6+ & asynchronous web workflows",
    badge: "js",
    color: "#EAB308",
  },
  {
    name: "TypeScript",
    category: "Programming",
    description: "Type-safe development across UI, API & data models",
    badge: "ts",
    color: "#3B82F6",
  },
  {
    name: "React & Next.js",
    category: "Frontend Development",
    description: "App Router, SSR, composable UI & interactive web apps",
    badge: "react",
    color: "#22D3EE",
  },
  {
    name: "Tailwind CSS",
    category: "Styling",
    description: "Utility-first styling, design tokens & fluid responsive UI",
    badge: "tailwind",
    color: "#06B6D4",
  },
  {
    name: "PHP",
    category: "Backend Programming",
    description: "Server-side logic, REST endpoints & web application backends",
    badge: "php",
    color: "#818CF8",
  },
  {
    name: "Supabase",
    category: "Backend Platform",
    description: "PostgreSQL, Auth, Realtime subscriptions & Storage",
    badge: "supabase",
    color: "#10B981",
  },
  {
    name: "MySQL & PostgreSQL",
    category: "Database",
    description: "Relational modeling, queries, normalization & data integrity",
    badge: "sql",
    color: "#38BDF8",
  },
  {
    name: "Python & Pandas",
    category: "Data Analytics",
    description: "Data cleaning, exploratory analysis & automation scripts",
    badge: "python",
    color: "#F59E0B",
  },
  {
    name: "Power BI",
    category: "Data Visualization",
    description: "Interactive business intelligence dashboards & DAX reporting",
    badge: "powerbi",
    color: "#FACC15",
  },
  {
    name: "Tableau",
    category: "Data Visualization",
    description: "Visual storytelling & multi-dimensional data dashboards",
    badge: "tableau",
    color: "#60A5FA",
  },
  {
    name: "Web3 & Blockchain",
    category: "Currently Exploring",
    description: "Decentralized ecosystems, NFTs & DeFi protocol fundamentals",
    badge: "web3",
    color: "#A855F7",
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: "exp-1",
    type: "experience",
    period: "Okt 2026 — Sekarang",
    title: "Staff Ahli",
    organization: "PSDM HIMASISFOR",
    location: "Gresik, East Java",
    description:
      "Staff Ahli PSDM HIMASISFOR Universitas Internasional Semen Indonesia.",
    highlights: [
      "Penanggung jawab Study Club Kabinet UDAYA Hima Sistem Informasi.",
    ],
  },
  {
    id: "exp-2",
    type: "experience",
    period: "Okt 2025 — Aug 2026",
    title: "Staff Ahli",
    organization: "RISTEK HIMASISFOR",
    location: "Gresik, East Java",
    description:
      "Staff Ahli RISTEK HIMASISFOR yang aktif dalam pengembangan riset, prestasi, dan pengabdian masyarakat.",
    highlights: [
      "Anggota Ksatria Prestasi UISI 2026 untuk menyelenggarakan klinik dan mentoring tim PKM UISI.",
      "Penanggung Jawab Study Club Web Development Kabinet REVIVE Study Club Hima Sistem Informasi.",
      "Tim pelaksana Program Penguatan Kapasitas Organisasi Kemahasiswaan (PPK Ormawa) HIMASISFOR.",
    ],
  },
  {
    id: "exp-3",
    type: "experience",
    period: "Nov 2024 — Mei 2025",
    title: "Staff Magang",
    organization: "LEARNING CENTER GIBEI UISI",
    location: "Gresik, East Java",
    description:
      "Staff Magang Divisi Learning Center Galeri Investasi BEI UISI.",
    highlights: [
      "Membuat Laporan Weekly Summary 17-21 February 2025.",
      "Membuat Laporan Investment Insight.",
    ],
  },
  {
    id: "edu-1",
    type: "education",
    period: "2024 — Sekarang",
    title: "S1 Sistem Informasi",
    organization: "Universitas Internasional Semen Indonesia (UISI)",
    location: "Gresik, East Java",
    badge: "IPK 3,92 / 4,00",
    description:
      "Mahasiswa Sistem Informasi dengan minat pada pengembangan sistem, teknologi informasi, riset, dan pemecahan masalah berbasis teknologi.",
    highlights: [],
    structuredHighlights: [
      {
        label: "Focus Areas",
        detail:
          "Web Development, Data Analytics & Visualization, serta Web3 & Blockchain.",
        icon: "code",
      },
      {
        label: "PPK Ormawa 2026",
        detail:
          "Lolos pendanaan Program Penguatan Kapasitas Organisasi Kemahasiswaan (PPK Ormawa) oleh Kemdiktisaintek bersama tim HIMASISFOR.",
        icon: "award",
      },
      {
        label: "ON-MIPA PT 2025",
        detail:
          "Delegasi bidang Matematika UISI tingkat LLDIKTI Wilayah VII.",
        icon: "trophy",
      },
    ],
  },
  {
    id: "edu-2",
    type: "education",
    period: "2021 — 2024",
    title: "SMA Semen Gresik",
    organization: "Sekolah Menengah Atas",
    location: "Gresik, East Java",
    description:
      "Mulai mendalami dunia teknologi dan aktif mengikuti berbagai lomba olimpiade matematika serta sains.",
    highlights: [
      "Delegasi OSN Matematika (2023) & OLN Nasional (2022, 2023).",
      "Penghargaan Siswa Berprestasi SMA Semen Gresik (2022).",
    ],
  },
  {
    id: "edu-3",
    type: "education",
    period: "2018 — 2021",
    title: "SMP Semen Gresik",
    organization: "Sekolah Menengah Pertama",
    location: "Gresik, East Java",
    description:
      "Mulai membangun ketertarikan besar pada matematika, sains, dan sejarah dunia.",
    highlights: [
      "Aktif dalam kegiatan akademik matematika dan literasi.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "rentvehicle-app",
    title: "RentVehicle App",
    tagline: "Platform sewa kendaraan & manajemen armada berbasis web (Project UAS)",
    category: "Full-Stack Web App — Project UAS",
    year: "2025",
    thumbnail: "/images/projects/rentvehicle.jpg",
    featured: true,
    overview:
      "RentVehicle adalah website penyewaan kendaraan (Project UAS) yang dirancang untuk memudahkan pelanggan mencari, membandingkan, dan memesan armada mobil—seperti Toyota Avanza, Honda Brio, Daihatsu Xenia, serta 50+ armada lainnya—secara online dengan tampilan modern dan responsif.",
    problemStatement:
      "Proses penyewaan kendaraan konvensional sering masih mengandalkan pencatatan manual dan pemesanan lewat chat, sehingga rentan terjadi bentrok jadwal, informasi harga yang kurang transparan, dan konfirmasi pelanggan yang lambat.",
    architecture:
      "Dibangun menggunakan Next.js App Router dengan TypeScript dan Tailwind CSS untuk antarmuka yang cepat dan responsif, serta terintegrasi dengan backend database untuk mengelola katalog armada dan data pemesanan secara terstruktur.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Vercel"],
    keyFeatures: [
      "Katalog 50+ armada kendaraan lengkap dengan informasi harga dan ketersediaan",
      "Alur pemesanan sewa kendaraan online yang praktis dan responsif di desktop maupun mobile",
      "Filter armada berdasarkan kategori kendaraan, transmisi, dan tarif harian",
      "Dashboard pengelolaan data armada dan pemesanan untuk admin maupun pelanggan",
    ],
    liveUrl: "https://rentvehicle.web.id/",
    githubUrl: "https://github.com/Husni1Mubarok",
  },
  {
    id: "unilife",
    title: "UniLife",
    tagline: "Aplikasi pengingat & manajemen keuangan mahasiswa berbasis Power Apps",
    category: "Low-Code Application / QA & Product",
    year: "2024",
    thumbnail: "/images/projects/Unilife.jpg",
    overview:
      "UniLife adalah aplikasi pengingat jadwal dan manajemen keuangan mahasiswa yang dibangun menggunakan Microsoft Power Apps dan Power Automate untuk membantu mahasiswa mengatur anggaran harian.",
    problemStatement:
      "Mahasiswa sering kesulitan memantau pengeluaran harian sekaligus tenggat tugas dalam satu aplikasi yang ringan dan terotomatisasi.",
    architecture:
      "Menggunakan Microsoft Power Apps untuk antarmuka lintas perangkat dan Power Automate untuk alur notifikasi pengingat otomatis.",
    techStack: ["Microsoft Power Apps", "Power Automate", "UI/UX Design"],
    keyFeatures: [
      "Pencatatan pemasukan dan pengeluaran mahasiswa secara terstruktur",
      "Pengingat otomatis untuk jadwal dan tagihan rutin",
      "Antarmuka bersih yang dirancang untuk penggunaan mobile sehari-hari",
    ],
    liveUrl: "https://husni1mubarok.github.io/cv-online/",
    githubUrl: "https://github.com/Husni1Mubarok",
  },
  {
    id: "adidas-sales-dashboard",
    title: "Adidas Sales Dashboard",
    tagline: "Dashboard analisis penjualan Adidas interaktif berbasis Streamlit",
    category: "Data Visualization / UI Design",
    year: "2025",
    thumbnail: "/images/projects/VAD_UAS.jpg",
    overview:
      "Dashboard analisis penjualan Adidas berbasis Streamlit yang menampilkan visualisasi data interaktif untuk membantu memahami tren penjualan, performa produk, dan insight bisnis.",
    problemStatement:
      "Data transaksi penjualan retail dalam jumlah besar sulit dibaca tanpa visualisasi interaktif per wilayah, metode penjualan, dan kategori produk.",
    architecture:
      "Dibangun dengan Python dan Streamlit untuk pengolahan dataset, agregasi metrik KPI, dan grafik interaktif yang responsif.",
    techStack: ["Streamlit", "Python", "Data Visualization"],
    keyFeatures: [
      "Filter dinamis berdasarkan wilayah, retailer, dan periode waktu",
      "Visualisasi tren penjualan, profit margin, dan unit terjual",
      "Ringkasan KPI untuk pengambilan keputusan bisnis cepat",
    ],
    liveUrl: "https://husni1mubarok.github.io/cv-online/",
    githubUrl: "https://github.com/Husni1Mubarok",
  },
  {
    id: "olimpiade-medals-dashboard",
    title: "Olimpiade Medals Dashboard",
    tagline: "Dashboard visualisasi perolehan medali Olimpiade (1900–sekarang)",
    category: "UI/UX Designer & BI",
    year: "2025",
    thumbnail: "/images/projects/VAD_UTS.jpg",
    overview:
      "Dashboard visualisasi data perolehan medali Olimpiade dari tahun 1900 hingga saat ini, menampilkan analisis distribusi medali antar negara melalui tampilan interaktif.",
    problemStatement:
      "Menganalisis sejarah perolehan medali lintas abad membutuhkan struktur visual yang mampu membandingkan negara, cabang olahraga, dan tren tahunan secara instan.",
    architecture:
      "Dirancang menggunakan Power BI dengan pemodelan data relasional dan hierarki filter multi-dimensi.",
    techStack: ["Power BI", "Data Visualization", "Data Analysis"],
    keyFeatures: [
      "Perbandingan distribusi medali Emas, Perak, dan Perunggu antar negara",
      "Navigasi historis dari tahun 1900 hingga edisi modern",
      "Layout dashboard yang terstruktur untuk eksplorasi cepat",
    ],
    liveUrl: "https://husni1mubarok.github.io/cv-online/",
    githubUrl: "https://github.com/Husni1Mubarok",
  },
  {
    id: "personal-cv-online",
    title: "Personal CV Online",
    tagline: "Halaman CV interaktif dengan animasi smooth & dark/light mode",
    category: "Web Development",
    year: "2025",
    thumbnail: "/images/projects/CV_online.jpg",
    overview:
      "Halaman CV interaktif berbasis HTML, CSS, dan JavaScript dengan desain modern, animasi smooth, preloader, dan fitur dark/light mode yang di-host di GitHub Pages.",
    problemStatement:
      "Menyajikan profil akademik, pengalaman organisasi, dan portofolio proyek secara interaktif di web agar mudah diakses oleh rekruter dan kolaborator.",
    architecture:
      "Static web architecture dengan HTML5 semantik, custom CSS glassmorphism, dan vanilla JavaScript untuk scroll reveal, counter, serta theme toggle.",
    techStack: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    keyFeatures: [
      "Dark / Light mode toggle dengan transisi halus",
      "Statistik animasi counter dan timeline perjalanan pendidikan",
      "Integrasi langsung dengan WhatsApp, email, dan media sosial",
    ],
    liveUrl: "https://husni1mubarok.github.io/cv-online/",
    githubUrl: "https://github.com/Husni1Mubarok/cv-online",
  },
  {
    id: "capy-quest",
    title: "Capy Quest",
    tagline: "Game edukasi 2D berbasis Java & Greenfoot",
    category: "Game Development",
    year: "2025",
    thumbnail: "/images/projects/CapyQuest.jpg",
    overview:
      "Game 2D berbasis Greenfoot menggunakan bahasa Java. Pemain mengendalikan karakter capybara melewati berbagai rintangan dan level yang menantang dengan menjawab soal.",
    problemStatement:
      "Membuat media latihan soal yang menyenangkan dengan menggabungkan mekanik platformer 2D dan tantangan kuis interaktif.",
    architecture:
      "Pemrograman berorientasi objek (OOP) menggunakan Java di lingkungan Greenfoot dengan manajemen state level, collision detection, dan skor.",
    techStack: ["Java", "Greenfoot", "OOP", "Game Development"],
    keyFeatures: [
      "Kontrol karakter capybara melewati rintangan multi-level",
      "Sistem pertanyaan kuis terintegrasi untuk membuka progres",
      "Implementasi konsep OOP Java untuk aktor, dunia, dan skor",
    ],
    liveUrl: "https://husni1mubarok.github.io/cv-online/",
    githubUrl: "https://github.com/Husni1Mubarok",
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "cert-ppk-ormawa-2026",
    title: "Tim Pelaksana PPK Ormawa 2026",
    issuer: "Kementerian Pendidikan Tinggi, Sains, dan Teknologi RI",
    date: "Oktober 2026",
    credentialId: "3847/DST/B2/DT.01.01/2026",
    description: "Berperan sebagai Tim Pelaksana dari Universitas Internasional Semen Indonesia dalam Program Penguatan Kapasitas Organisasi Kemahasiswaan (PPK Ormawa) 2026, yang dilaksanakan pada 2 Juni–2 Oktober 2026.",
    image: "/sertif/ppk-ormawa-2026.png",
    verifyUrl: "/sertif/ppk-ormawa-2026.pdf",
    skills: ["PPK Ormawa", "Tim Pelaksana", "Organisasi Kemahasiswaan"],
  },
  {
    id: "cert-study-club-web-dev",
    title: "Panitia Study Club: Web Development",
    issuer: "RISTEK HIMASISFOR UISI",
    date: "2026",
    credentialId: "2558/SRT/PNTA-STUDYCLUB/RISTEK-HIMASISFOR-UISI/IX/2026",
    image: "/sertif/study-club-web-dev-2026.jpg",
    verifyUrl: "/sertif/study-club-web-dev-2026.pdf",
    skills: ["Web Development", "Event Committee", "HTML/CSS/JS"],
  },
  {
    id: "cert-lkmm-td",
    title: "LKMM Tingkat Dasar (LKMM TD) UISI",
    issuer: "BEM & Kemahasiswaan UISI",
    date: "Juni 2025",
    credentialId: "007.169/02/SRTF-02/06.25",
    image: "/sertif/lkmm-td-2025.jpg",
    verifyUrl: "/sertif/lkmm-td-2025.pdf",
    skills: ["Student Management", "Leadership", "Organization"],
  },
  {
    id: "cert-workshop-bmc",
    title: "Workshop Kewirausahaan: Business Model Canvas",
    issuer: "HIMATEKLOG & HIMASISFOR UISI",
    date: "Juni 2025",
    credentialId: "004.057/02/SRTF-14/06.25",
    image: "/sertif/workshop-bmc-2025.jpg",
    verifyUrl: "/sertif/workshop-bmc-2025.pdf",
    skills: ["Business Model Canvas", "Entrepreneurship", "Strategy"],
  },
  {
    id: "cert-webinar-accounting",
    title: "International Webinar: Future-Proofing Accounting",
    issuer: "Accounting Club & PUMA Accounting",
    date: "April 2025",
    credentialId: "INT-WEBINAR-ACC-2025",
    image: "/sertif/international-webinar-accounting-2025.jpg",
    verifyUrl: "/sertif/international-webinar-accounting-2025.pdf",
    skills: ["Sustainability", "Tech-Driven Finance", "Leadership"],
  },
  {
    id: "cert-lkmm-pra-td",
    title: "LKMM Pra-Tingkat Dasar (Pra-TD) UISI",
    issuer: "BEM & Kemahasiswaan UISI",
    date: "Februari 2025",
    credentialId: "003.385/386/SRTF-386/02.25",
    image: "/sertif/lkmm-pra-td-2025.jpg",
    verifyUrl: "/sertif/lkmm-pra-td-2025.pdf",
    skills: ["Self Management", "Communication", "Teamwork"],
  },
  {
    id: "cert-vision-beyond-si",
    title: "Vision Beyond Sistem Informasi",
    issuer: "PSDM HIMASISFOR UISI",
    date: "2024 — 2025",
    credentialId: "2143/SRT/PSRT-VISION/PSDM-HIMASISFOR/VII/2024",
    image: "/sertif/vision-beyond-si-2025.jpg",
    verifyUrl: "/sertif/vision-beyond-si-2025.pdf",
    skills: ["Information Systems", "Career Vision", "Soft Skills"],
  },
  {
    id: "cert-teknik-persidangan",
    title: "Workshop Teknik Persidangan",
    issuer: "PSDM HIMASISFOR UISI",
    date: "Desember 2024",
    credentialId: "2056/SRT/PSRTA-WORKSHOPTEKNIKPERSIDANGAN/PSDM-HIMASISFOR/II/2025",
    image: "/sertif/workshop-teknik-persidangan-2024.jpg",
    verifyUrl: "/sertif/workshop-teknik-persidangan-2024.pdf",
    skills: ["Parliamentary Procedure", "Public Speaking", "Governance"],
  },
  {
    id: "cert-mentoring-ldk",
    title: "Mentoring Dasar LDK UISI (Predikat B+)",
    issuer: "Lembaga Dakwah Kampus UISI",
    date: "Desember 2024",
    credentialId: "03/SRTF/MendasLDK/XII/2024",
    image: "/sertif/mentoring-dasar-ldk-2024.jpg",
    verifyUrl: "/sertif/mentoring-dasar-ldk-2024.pdf",
    skills: ["Character Building", "Mentoring", "Ethics"],
  },
  {
    id: "cert-sekolah-pasar-modal",
    title: "Sekolah Pasar Modal Vol. 1",
    issuer: "Galeri Investasi BEI UISI",
    date: "November 2024",
    credentialId: "001.141/02/SRTF-30/11.24",
    image: "/sertif/sekolah-pasar-modal-2024.jpg",
    verifyUrl: "/sertif/sekolah-pasar-modal-2024.pdf",
    skills: ["Capital Market", "IDX Investment", "Financial Literacy"],
  },
  {
    id: "cert-pkkmb-lanexon",
    title: "PKKMB LANEXON UISI",
    issuer: "BEM & Kemahasiswaan UISI",
    date: "September 2024",
    credentialId: "004.568/02/SRTF-01/09.24",
    image: "/sertif/pkkmb-lanexon-2024.jpg",
    verifyUrl: "/sertif/pkkmb-lanexon-2024.pdf",
    skills: ["Campus Orientation", "Adaptation", "Collaboration"],
  },
  {
    id: "cert-matematika-finalis-2022",
    title: "Finalis Olimpiade Nasional Indonesia Hebat — Matematika",
    issuer: "Rumah Pintar",
    date: "11 September 2022",
    credentialId: "4081/MJHISMAI/ACC/2022",
    description: "Finalis mata pelajaran Matematika kelas XI SMA/MA pada babak final Olimpiade Nasional Indonesia Hebat SMA yang diselenggarakan oleh Rumah Pintar.",
    image: "/sertif/matematika-finalis-2022.png",
    verifyUrl: "/sertif/matematika-finalis-2022.png",
    skills: ["Matematika", "Olimpiade", "Problem Solving"],
  },
  {
    id: "cert-otomasi-perkantoran-2021",
    title: "Pelatihan Otomasi Perkantoran",
    issuer: "AKSI Gresik & SMA Semen Gresik",
    date: "Desember 2021",
    credentialId: "07/SER-AKSI/KI-05/03-02/12.21",
    description: "Peserta pelatihan Otomasi Perkantoran periode Juli–Desember 2021 dengan materi Microsoft Word, Excel, dan PowerPoint; meraih predikat Sangat Baik.",
    image: "/sertif/otomasi-perkantoran-2021.png",
    verifyUrl: "/sertif/otomasi-perkantoran-2021.png",
    skills: ["Microsoft Word", "Microsoft Excel", "PowerPoint"],
  },
  {
    id: "cert-listrik-rumah-tangga-2021",
    title: "Keahlian Listrik Rumah Tangga",
    issuer: "SMA Semen Gresik",
    date: "23 Desember 2021",
    credentialId: "",
    description: "Peserta Pengembangan Diri Program Keahlian Listrik Rumah Tangga semester gasal tahun pelajaran 2021/2022 di SMA Semen Gresik.",
    image: "/sertif/listrik-rumah-tangga-2021.png",
    verifyUrl: "/sertif/listrik-rumah-tangga-2021.png",
    skills: ["Kelistrikan Rumah Tangga", "Pengembangan Diri"],
  },
];

export const AWARDS: AwardItem[] = [
  {
    id: "award-ppk-ormawa-2026",
    title: "PPK Ormawa 2026",
    event: "Kementerian Pendidikan Tinggi, Sains, dan Teknologi RI",
    date: "Oktober 2026",
    rank: "Tim Pelaksana",
    description:
      "Berperan sebagai Tim Pelaksana dari Universitas Internasional Semen Indonesia dalam Program Penguatan Kapasitas Organisasi Kemahasiswaan (PPK Ormawa) 2026, yang dilaksanakan pada 2 Juni–2 Oktober 2026.",
    image: "/sertif/ppk-ormawa-2026.png",
  },
  {
    id: "award-1",
    title: "Delegasi ON-MIPA PT Matematika",
    event: "Universitas Internasional Semen Indonesia (UISI)",
    date: "2025",
    rank: "Delegasi Universitas",
    description:
      "Delegasi ON-MIPA PT bidang Matematika mewakili Universitas Internasional Semen Indonesia.",
    image: "/images/award-hackathon.svg",
  },
  {
    id: "award-2",
    title: "Delegasi OSN Matematika",
    event: "SMA Semen Gresik",
    date: "2023",
    rank: "Delegasi Sekolah",
    description:
      "Delegasi Olimpiade Sains Nasional (OSN) bidang Matematika mewakili SMA Semen Gresik.",
    image: "/images/award-expo.svg",
  },
  {
    id: "award-3",
    title: "Delegasi OLN Nasional",
    event: "Olimpiade Literasi dan Numerisasi Nasional",
    date: "2022 & 2023",
    rank: "Delegasi Nasional",
    description:
      "Delegasi Olimpiade Literasi dan Numerisasi Nasional dari SMA Semen Gresik selama dua tahun berturut-turut.",
    image: "/images/award-hackathon.svg",
  },
  {
    id: "award-4",
    title: "Finalis Olimpiade Nasional Indonesia Hebat — Matematika",
    event: "Rumah Pintar",
    date: "2022",
    rank: "Finalis Matematika",
    description: "Finalis Matematika kelas XI SMA/MA dalam Olimpiade Nasional Indonesia Hebat SMA pada 11 September 2022.",
    image: "/sertif/matematika-finalis-2022.png",
  },];
