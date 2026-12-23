import type { Localized } from "./localized";

/** Projects with an illustrated print on The Line. */
export type LineProjectFace = "wavy" | "swms" | "mst" | "lapor" | "absensi" | "library";

/** Mockup scene used for a project in Work and on its case-study page. */
export type ProjectFace = LineProjectFace | "vidly" | "essence";

/** "completed": finished, but not running anywhere public. */
export type ProjectStatus = "active" | "shipped" | "completed";

export interface ProjectScreenshot {
  /** File under public/. */
  src: string;
  /** Native size in px. Taller than wide renders as a phone screenshot. */
  width: number;
  height: number;
  alt: Localized;
}

export interface ProjectLink {
  /** Label key in messages: workDetail.linkKinds. */
  kind: "live" | "github" | "apk";
  href: string;
  /** Tells links of the same kind apart, e.g. "Web" and "Mobile". */
  name?: string;
}

export interface Project {
  slug: string;
  /** Product name. Not translated. */
  title: string;
  /** Short name for tight spaces (print captions). */
  shortTitle: string;
  face: ProjectFace;
  /** Own project, client work or internship. Shown in the rank line. */
  type: "project" | "client" | "internship";
  /** One-line category, e.g. "Smart geo complaint system". */
  kind: Localized;
  summary: Localized;
  status: ProjectStatus;
  tags: string[];
  /* Case-study fields for /work/[slug]. */
  role: Localized;
  year: string;
  problem: Localized;
  built: Localized;
  /** How someone moves through the product, step by step. */
  steps?: Localized<{ title: string; text: string }[]>;
  highlights: Localized<string[]>;
  screenshots: ProjectScreenshot[];
  links: ProjectLink[];
}

const web = (src: string, en: string, id: string): ProjectScreenshot => ({
  src: `/images/projects/${src}.webp`,
  width: 1440,
  height: 900,
  alt: { en, id },
});

const phone = (
  src: string,
  width: number,
  height: number,
  en: string,
  id: string,
): ProjectScreenshot => ({
  src: `/images/projects/${src}.webp`,
  width,
  height,
  alt: { en, id },
});

/**
 * Projects in display order: the first is the primary card in Work, the next
 * two are secondary, then a row of three and a row of two. The old sample projects
 * stay in ./projects-archive.ts and are not shown.
 */
export const PROJECTS: Project[] = [
  {
    slug: "wavy",
    title: "Wavy",
    shortTitle: "Wavy",
    face: "wavy",
    type: "project",
    kind: {
      en: "Concert ticketing platform",
      id: "Platform tiket konser",
    },
    summary: {
      en: "Buy a concert ticket, pick your seat in a 3D venue, and walk in with a QR code. Built with a teammate for web and mobile.",
      id: "Beli tiket konser, pilih kursi di venue 3D, lalu masuk pakai QR. Dibangun bersama satu rekan tim untuk web dan mobile.",
    },
    status: "active",
    tags: ["Bun", "Hono", "PostgreSQL", "Next.js", "Three.js", "Expo"],
    role: {
      en: "Backend, plus parts of the web and mobile apps. Team of two.",
      id: "Backend, ditambah sebagian web dan aplikasi mobile. Tim dua orang.",
    },
    year: "2026",
    problem: {
      en: "A ticketing platform has four kinds of users who want different things: customers, event organizers, gate staff and the platform admin. Two buyers must never get the same seat, and the gate has to keep scanning when the venue has no signal.",
      id: "Platform tiket punya empat jenis pengguna dengan kebutuhan berbeda: pelanggan, event organizer, petugas gate, dan admin platform. Dua pembeli tidak boleh mendapat kursi yang sama, dan gate harus tetap bisa memindai saat venue tidak ada sinyal.",
    },
    built: {
      en: "One API in Bun and Hono with raw SQL on PostgreSQL. It serves the customer site, a Backstage portal for organizers and admins, and an Expo app for customers and gate staff. This is our project for the UKK, the final competency exam at vocational school.",
      id: "Satu API dengan Bun dan Hono, raw SQL di PostgreSQL. API ini melayani situs pelanggan, portal Backstage untuk organizer dan admin, serta aplikasi Expo untuk pelanggan dan petugas gate. Ini proyek kami untuk UKK (Uji Kompetensi Keahlian).",
    },
    highlights: {
      en: [
        "3D venue picker: choose a section or an exact seat and preview the view of the stage.",
        "Quota is checked and reserved in one transaction with row locks, so tickets can't be oversold.",
        "Ticket QR codes are signed with Ed25519, so the staff app can verify them offline.",
        "Offline scans sync later. The earliest scan wins and duplicates show up in Backstage.",
        "Customers sign in with an email code, no password. Payments run in simulation or in the Midtrans sandbox.",
      ],
      id: [
        "Pemilih venue 3D: pilih section atau kursi tertentu dan lihat dulu pandangan ke panggungnya.",
        "Kuota dicek dan dipesan dalam satu transaksi dengan row lock, jadi tiket tidak bisa terjual melebihi kuota.",
        "QR tiket ditandatangani dengan Ed25519, jadi aplikasi petugas bisa memverifikasinya tanpa internet.",
        "Scan offline disinkronkan belakangan. Scan paling awal yang berlaku, dan scan ganda tampil di Backstage.",
        "Pelanggan masuk dengan kode email tanpa kata sandi. Pembayaran berjalan dalam mode simulasi atau sandbox Midtrans.",
      ],
    },
    screenshots: [
      web(
        "wavy/venue-3d",
        "3D stadium with colored sections and a list of ticket categories",
        "Stadion 3D dengan section berwarna dan daftar kategori tiket",
      ),
      web(
        "wavy/events",
        "Event catalog with category filters",
        "Katalog event dengan filter kategori",
      ),
      web(
        "wavy/backstage",
        "Backstage dashboard with revenue, tickets sold and quota charts",
        "Dashboard Backstage dengan grafik pendapatan, tiket terjual, dan kuota",
      ),
      web(
        "wavy/check-in",
        "Check-in statistics with a duplicate scan flagged",
        "Statistik check-in dengan satu scan ganda yang ditandai",
      ),
      phone(
        "wavy/mobile-event",
        780,
        1688,
        "Event page with poster, date and venue in the mobile app",
        "Halaman event dengan poster, tanggal, dan venue di aplikasi mobile",
      ),
      phone(
        "wavy/mobile-ticket",
        780,
        1688,
        "E-ticket with a QR code for the gate",
        "E-tiket dengan QR untuk masuk gate",
      ),
      phone(
        "wavy/mobile-calendar",
        780,
        1688,
        "Event calendar in the mobile app",
        "Kalender event di aplikasi mobile",
      ),
    ],
    links: [
      { kind: "github", name: "Web", href: "https://github.com/jieglee/wavy-next" },
      { kind: "github", name: "Mobile", href: "https://github.com/jieffrey/wavy-mobile" },
    ],
  },
  {
    slug: "swms",
    title: "SWMS",
    shortTitle: "SWMS",
    face: "swms",
    type: "project",
    kind: {
      en: "Smart waste management system",
      id: "Sistem pengelolaan sampah pintar",
    },
    summary: {
      en: "Residents photograph waste, a model I trained sorts it into organic, paper or plastic, and admins dispatch it.",
      id: "Warga memotret sampah, model yang saya latih memilahnya jadi organik, kertas, atau plastik, lalu admin menindaklanjutinya.",
    },
    status: "shipped",
    tags: ["Next.js", "Expo", "Express", "PostgreSQL", "FastAPI", "MobileNetV2"],
    role: {
      en: "Solo: web, mobile, backend and machine learning",
      id: "Sendiri: web, mobile, backend, dan machine learning",
    },
    year: "2026",
    problem: {
      en: "Waste reports usually arrive unsorted and without a location, and the person who sent one never hears back. The brief, a take-home test from Bilcode, was to fix that with a web panel, a mobile app and an image classifier, in five days.",
      id: "Laporan sampah biasanya masuk tanpa dipilah dan tanpa lokasi, dan pelapornya tidak pernah mendapat kabar. Tugasnya, yang datang dari tes masuk Bilcode, adalah menyelesaikan itu dengan panel web, aplikasi mobile, dan pengklasifikasi gambar, dalam lima hari.",
    },
    built: {
      en: "An Android app where residents send a photo with its GPS location, an Express API, a FastAPI service that classifies the photo, and a web panel where admins check the category and move each report from pending to completed.",
      id: "Aplikasi Android tempat warga mengirim foto beserta lokasi GPS, API Express, layanan FastAPI yang mengklasifikasikan foto, dan panel web tempat admin memeriksa kategori lalu memproses laporan dari pending sampai selesai.",
    },
    highlights: {
      en: [
        "98.29% accuracy on 701 test images, using MobileNetV2 with class weights and fine-tuning.",
        "Exported the model to ONNX, which cut memory after startup from 595 MB to 118 MB.",
        "Photos the model is unsure about are flagged for an admin to review.",
        "A report within 50 m and 24 hours of a similar open one is linked as a possible duplicate.",
      ],
      id: [
        "Akurasi 98,29% pada 701 gambar uji, memakai MobileNetV2 dengan class weights dan fine-tuning.",
        "Model diekspor ke ONNX, sehingga memori setelah startup turun dari 595 MB ke 118 MB.",
        "Foto yang membuat model ragu ditandai supaya diperiksa admin.",
        "Laporan dalam radius 50 m dan 24 jam dari laporan serupa yang masih terbuka ditautkan sebagai kemungkinan duplikat.",
      ],
    },
    screenshots: [
      web(
        "swms/dashboard",
        "Admin dashboard with report totals and charts",
        "Dashboard admin dengan total laporan dan grafik",
      ),
      web(
        "swms/reports",
        "Admin report list with review and duplicate tags",
        "Daftar laporan admin dengan tanda perlu ditinjau dan duplikat",
      ),
      phone(
        "swms/mobile-onboarding",
        720,
        1640,
        "Mobile app onboarding",
        "Onboarding aplikasi mobile",
      ),
      phone(
        "swms/mobile-reports",
        702,
        1600,
        "My reports list in the mobile app",
        "Daftar laporan saya di aplikasi mobile",
      ),
      phone(
        "swms/mobile-detail",
        702,
        1600,
        "Report detail with status timeline in the mobile app",
        "Detail laporan dengan riwayat status di aplikasi mobile",
      ),
    ],
    links: [
      { kind: "live", href: "https://smart-waste-system-management.vercel.app" },
      {
        kind: "apk",
        href: "https://github.com/jieffrey/Smart-Waste-System-Management/releases/latest",
      },
      {
        kind: "github",
        href: "https://github.com/jieffrey/Smart-Waste-System-Management",
      },
    ],
  },
  {
    slug: "mountain-safety-tracker",
    title: "Mountain Safety Tracker",
    shortTitle: "Mountain Safety",
    face: "mst",
    type: "client",
    kind: {
      en: "Hiking safety app and dashboard",
      id: "Aplikasi dan dashboard keselamatan pendakian",
    },
    summary: {
      en: "A mobile app for hikers and a dashboard for the basecamp: live GPS tracking, offline sync when the signal drops, and geofencing alerts.",
      id: "Aplikasi mobile untuk pendaki dan dashboard untuk basecamp: pelacakan GPS langsung, sinkronisasi offline saat sinyal hilang, dan peringatan geofencing.",
    },
    status: "shipped",
    tags: ["Expo", "Mapbox", "Hono", "PostGIS", "Socket.IO", "Next.js"],
    role: {
      en: "Solo: mobile, dashboard and backend",
      id: "Sendiri: mobile, dashboard, dan backend",
    },
    year: "2026",
    problem: {
      en: "Once hikers leave the basecamp, the people there can't see where they are, and the trail often has no signal. The client needed to follow every group on a map and know early when someone leaves the route or needs help.",
      id: "Begitu pendaki berangkat, petugas basecamp tidak bisa melihat posisi mereka, dan di jalur sering tidak ada sinyal. Klien perlu memantau setiap rombongan di peta dan tahu lebih awal saat ada yang keluar jalur atau butuh bantuan.",
    },
    built: {
      en: "An Expo app that covers the whole hike, from registration and checklist to live tracking, checkpoints and SOS. A Next.js dashboard shows every hiker in real time, and a Hono API stores trails and danger zones in PostGIS.",
      id: "Aplikasi Expo yang mencakup seluruh pendakian, dari registrasi dan checklist sampai pelacakan langsung, checkpoint, dan SOS. Dashboard Next.js menampilkan semua pendaki secara real time, dan API Hono menyimpan jalur serta zona bahaya di PostGIS.",
    },
    steps: {
      en: [
        {
          title: "Register",
          text: "Pick a mountain, a trail and a date, then fill in the hiking permit. Friends join the group with a code.",
        },
        {
          title: "Prepare",
          text: "Go through the checklist before the hike can start.",
        },
        {
          title: "Hike",
          text: "The phone tracks the route and checks in at each post when the hiker gets close.",
        },
        {
          title: "Ask for help",
          text: "SOS sets off the siren and flashlight even offline. Plain messages go to the basecamp separately.",
        },
        {
          title: "Finish",
          text: "The session closes, and the whole route can be replayed from the history.",
        },
      ],
      id: [
        {
          title: "Daftar",
          text: "Pilih gunung, jalur, dan tanggal, lalu isi SIMAKSI. Teman bergabung ke rombongan pakai kode.",
        },
        {
          title: "Persiapan",
          text: "Selesaikan checklist sebelum pendakian bisa dimulai.",
        },
        {
          title: "Mendaki",
          text: "HP melacak rute dan otomatis check-in di setiap pos saat pendaki mendekat.",
        },
        {
          title: "Minta bantuan",
          text: "SOS menyalakan sirene dan senter meski offline. Pesan biasa ke basecamp lewat jalur terpisah.",
        },
        {
          title: "Selesai",
          text: "Sesi ditutup, dan seluruh rute bisa diputar ulang dari riwayat.",
        },
      ],
    },
    highlights: {
      en: [
        "GPS points, checkpoints and alerts queue on the phone without signal and sync when it returns.",
        "Off-route and danger-zone warnings, with a compass that points back to the trail.",
        "Positions and alerts reach the dashboard over WebSocket.",
        "Four mountains with their real trails, and each organization sees only its own data.",
        "Medical notes are encrypted and open only during an emergency.",
      ],
      id: [
        "Titik GPS, checkpoint, dan peringatan mengantre di HP saat tidak ada sinyal, lalu tersinkron begitu sinyal kembali.",
        "Peringatan keluar jalur dan zona bahaya, dengan kompas yang menunjuk kembali ke jalur.",
        "Posisi dan peringatan masuk ke dashboard lewat WebSocket.",
        "Empat gunung dengan jalur aslinya, dan setiap pengelola hanya melihat datanya sendiri.",
        "Catatan medis dienkripsi dan hanya bisa dibuka saat keadaan darurat.",
      ],
    },
    screenshots: [
      web(
        "mountain-safety-tracker/dashboard",
        "Basecamp dashboard with trails, danger zones and hikers on a map",
        "Dashboard basecamp dengan jalur, zona bahaya, dan pendaki di peta",
      ),
      web(
        "mountain-safety-tracker/hiker-detail",
        "Dashboard with the details of one hiker open",
        "Dashboard dengan detail satu pendaki terbuka",
      ),
      phone(
        "mountain-safety-tracker/mobile-home",
        780,
        1688,
        "Mobile home with the active hike",
        "Beranda mobile dengan pendakian yang sedang berjalan",
      ),
      phone(
        "mountain-safety-tracker/mobile-tracking",
        780,
        1688,
        "Live tracking with distance, elevation and the SOS button",
        "Pelacakan langsung dengan jarak, elevasi, dan tombol SOS",
      ),
      phone(
        "mountain-safety-tracker/mobile-sos",
        780,
        1688,
        "Emergency screen with a hold-to-send SOS button",
        "Layar darurat dengan tombol SOS yang ditahan",
      ),
    ],
    links: [],
  },
  {
    slug: "laporaja",
    title: "LaporAja",
    shortTitle: "LaporAja",
    face: "lapor",
    type: "project",
    kind: {
      en: "Smart geo complaint system",
      id: "Sistem pengaduan berbasis lokasi",
    },
    summary: {
      en: "Residents drop a pin on the map, report a problem, and follow it until it is fixed.",
      id: "Warga menandai lokasi di peta, melaporkan masalah, lalu memantaunya sampai beres.",
    },
    status: "completed",
    tags: ["Hono", "Bun", "PostgreSQL", "Next.js", "Expo", "Ollama"],
    role: {
      en: "Full-stack: API, web and mobile",
      id: "Full-stack: API, web, dan mobile",
    },
    year: "2026",
    problem: {
      en: "Broken roads and piled-up trash get complained about in group chats, where nobody tracks them. A report needs an exact place, a category, a priority and a status that the reporter can see.",
      id: "Jalan rusak dan sampah menumpuk biasanya dikeluhkan di grup chat, dan tidak ada yang melacaknya. Sebuah laporan butuh lokasi yang tepat, kategori, prioritas, dan status yang bisa dilihat pelapornya.",
    },
    built: {
      en: "One Hono API that serves a Next.js web app and an Expo mobile app. Residents report with photos and a map pin, admins work through the reports, and superadmins manage the accounts.",
      id: "Satu API Hono yang melayani aplikasi web Next.js dan aplikasi mobile Expo. Warga melapor dengan foto dan pin di peta, admin memproses laporannya, dan superadmin mengelola akun.",
    },
    highlights: {
      en: [
        "A local Llama 3.2 model (Ollama) suggests the category and priority from the report text.",
        "Public map of reports, with filters and comments.",
        "Points and a leaderboard for residents who report.",
        "Notifications when a report changes status or gets a comment.",
      ],
      id: [
        "Model Llama 3.2 lokal (Ollama) menyarankan kategori dan prioritas dari isi laporan.",
        "Peta laporan publik, lengkap dengan filter dan komentar.",
        "Poin dan leaderboard untuk warga yang melapor.",
        "Notifikasi saat status laporan berubah atau ada komentar baru.",
      ],
    },
    screenshots: [
      web(
        "laporaja/landing",
        "LaporAja landing page",
        "Halaman depan LaporAja",
      ),
      web(
        "laporaja/register",
        "LaporAja registration page",
        "Halaman pendaftaran LaporAja",
      ),
      phone(
        "laporaja/mobile-home",
        780,
        1688,
        "Mobile home with report totals, points and nearby reports",
        "Beranda mobile dengan total laporan, poin, dan laporan sekitar",
      ),
      phone(
        "laporaja/mobile-map",
        780,
        1688,
        "Report map with one report open",
        "Peta laporan dengan satu laporan terbuka",
      ),
      phone(
        "laporaja/mobile-profile",
        780,
        1688,
        "Profile with level and points",
        "Profil dengan level dan poin",
      ),
    ],
    links: [
      { kind: "github", name: "API", href: "https://github.com/jieffrey/lapor-aja-hono" },
      { kind: "github", name: "Web", href: "https://github.com/jieffrey/laporAja-nextjs" },
      { kind: "github", name: "Mobile", href: "https://github.com/jieffrey/lapor-aja-expo" },
    ],
  },
  {
    slug: "absensi",
    title: "Absensi",
    shortTitle: "Absensi",
    face: "absensi",
    type: "internship",
    kind: {
      en: "Employee attendance system",
      id: "Sistem absensi karyawan",
    },
    summary: {
      en: "Clock-in with face and location checks, plus shifts, leave, overtime and reimbursement in one web app.",
      id: "Absen masuk dengan verifikasi wajah dan lokasi, plus shift, izin, lembur, dan reimbursement dalam satu aplikasi web.",
    },
    status: "active",
    tags: ["Express", "TypeScript", "PostgreSQL", "Next.js", "Socket.IO", "Docker"],
    role: {
      en: "Full-stack developer in the internship team, mostly backend",
      id: "Full-stack developer di tim magang, paling banyak di backend",
    },
    year: "2026",
    problem: {
      en: "Attendance touches a lot of rules: shifts, late tolerance, leave quotas, overtime pay and holidays. Each company sets them differently, and HR needs a monthly recap it can trust.",
      id: "Absensi menyangkut banyak aturan: shift, toleransi telat, kuota cuti, upah lembur, dan hari libur. Setiap perusahaan mengaturnya berbeda, dan HRD butuh rekap bulanan yang bisa dipercaya.",
    },
    built: {
      en: "A web app for employees, supervisors, HR admins and superadmins, built during my internship (PKL). The backend is Express and TypeScript with raw SQL, and scheduled jobs handle reminders and absences. The code belongs to the company, so it isn't public.",
      id: "Aplikasi web untuk karyawan, atasan, admin HRD, dan superadmin, dibuat selama PKL. Backend-nya Express dan TypeScript dengan raw SQL, dan job terjadwal mengurus pengingat serta ketidakhadiran. Kodenya milik perusahaan, jadi tidak dipublikasikan.",
    },
    steps: {
      en: [
        {
          title: "Clock in",
          text: "The employee takes a photo. The system matches the face and checks the distance to the office.",
        },
        {
          title: "Get a status",
          text: "On time or late, based on the shift and the company's tolerance. Anyone who never clocks in is marked absent.",
        },
        {
          title: "Send requests",
          text: "Leave, overtime and reimbursement go to the supervisor, who approves them or rejects them with a reason.",
        },
        {
          title: "Follow up",
          text: "Three days of absence raise an alert, and warning letters are handled in the same app.",
        },
        {
          title: "Recap",
          text: "HR gets the monthly attendance recap and overtime per employee.",
        },
      ],
      id: [
        {
          title: "Absen masuk",
          text: "Karyawan mengambil foto. Sistem mencocokkan wajah dan mengecek jarak ke kantor.",
        },
        {
          title: "Dapat status",
          text: "Tepat waktu atau telat, sesuai shift dan toleransi perusahaan. Yang tidak absen otomatis tercatat alpha.",
        },
        {
          title: "Ajukan izin",
          text: "Izin, lembur, dan reimbursement masuk ke atasan, yang menyetujui atau menolak dengan alasan.",
        },
        {
          title: "Tindak lanjut",
          text: "Tiga hari tidak hadir memunculkan peringatan, dan surat peringatan diurus di aplikasi yang sama.",
        },
        {
          title: "Rekap",
          text: "HRD menerima rekap kehadiran bulanan dan lembur per karyawan.",
        },
      ],
    },
    highlights: {
      en: [
        "Face verification at clock-in, compared with the employee's reference photo.",
        "Several companies on one system, each with its own hours and rules.",
        "Leave and reimbursement requests go through supervisor approval, with quotas and deadlines enforced in the backend.",
        "Overtime pay counted in 30-minute blocks, with a recap per employee.",
      ],
      id: [
        "Verifikasi wajah saat absen masuk, dibandingkan dengan foto referensi karyawan.",
        "Beberapa perusahaan dalam satu sistem, masing-masing dengan jam dan aturannya sendiri.",
        "Pengajuan izin dan reimbursement lewat persetujuan atasan, dengan kuota dan tenggat yang ditegakkan di backend.",
        "Upah lembur dihitung per blok 30 menit, dengan rekap per karyawan.",
      ],
    },
    screenshots: [
      {
        src: "/images/projects/absensi/employee.webp",
        width: 1900,
        height: 927,
        alt: {
          en: "Employee dashboard with clock-in, leave balance and weekly hours",
          id: "Dashboard karyawan dengan absen masuk, sisa cuti, dan jam kerja mingguan",
        },
      },
      {
        src: "/images/projects/absensi/location.webp",
        width: 1900,
        height: 927,
        alt: {
          en: "Location check before the clock-out photo",
          id: "Cek lokasi sebelum foto absen pulang",
        },
      },
      {
        src: "/images/projects/absensi/leave-requests.webp",
        width: 1900,
        height: 927,
        alt: {
          en: "Leave requests with their status, for the HR admin",
          id: "Pengajuan izin beserta statusnya, untuk admin HRD",
        },
      },
      {
        src: "/images/projects/absensi/supervisor.webp",
        width: 1900,
        height: 927,
        alt: {
          en: "Supervisor dashboard with requests to approve or reject",
          id: "Dashboard atasan dengan pengajuan untuk disetujui atau ditolak",
        },
      },
      {
        src: "/images/projects/absensi/admin.webp",
        width: 1900,
        height: 927,
        alt: {
          en: "HR admin dashboard with today's totals",
          id: "Dashboard admin HRD dengan total hari ini",
        },
      },
    ],
    links: [],
  },
  {
    slug: "tb-smart-library",
    title: "TB Smart Library",
    shortTitle: "Smart Library",
    face: "library",
    type: "project",
    kind: {
      en: "School library system",
      id: "Sistem perpustakaan sekolah",
    },
    summary: {
      en: "Students borrow a book online and show a QR code. The librarian scans it to hand the book over.",
      id: "Siswa meminjam buku secara online lalu menunjukkan QR. Petugas memindainya untuk menyerahkan buku.",
    },
    status: "completed",
    tags: ["Next.js", "TypeScript", "Supabase", "Tailwind"],
    role: {
      en: "Full-stack developer",
      id: "Full-stack developer",
    },
    year: "2025",
    problem: {
      en: "Borrowing on paper makes it hard to see which books are available, who is late and which fines are still open.",
      id: "Peminjaman di kertas membuat sulit melihat buku mana yang tersedia, siapa yang terlambat, dan denda mana yang belum lunas.",
    },
    built: {
      en: "A Next.js app on Supabase with a student side (catalog, wishlist, loans, fines) and an admin side (books, users, loans, reports). The admin dashboard started from the open-source TailAdmin template.",
      id: "Aplikasi Next.js dengan Supabase yang punya sisi siswa (katalog, wishlist, pinjaman, denda) dan sisi admin (buku, pengguna, peminjaman, laporan). Dashboard adminnya berangkat dari template open source TailAdmin.",
    },
    highlights: {
      en: [
        "Loans are confirmed by scanning a QR code, which also updates the stock.",
        "Lists of active and overdue loans.",
        "Fines with a payment history for each student.",
      ],
      id: [
        "Peminjaman dikonfirmasi dengan memindai QR, sekaligus memperbarui stok.",
        "Daftar pinjaman aktif dan yang terlambat.",
        "Denda dengan riwayat pembayaran untuk setiap siswa.",
      ],
    },
    screenshots: [
      web(
        "tb-smart-library/landing",
        "TB Smart Library landing page",
        "Halaman depan TB Smart Library",
      ),
      web(
        "tb-smart-library/login",
        "TB Smart Library sign-in page",
        "Halaman masuk TB Smart Library",
      ),
    ],
    links: [{ kind: "github", href: "https://github.com/jieffrey/TbSmartLibrary" }],
  },
  {
    slug: "vidly",
    title: "Vidly",
    shortTitle: "Vidly",
    face: "vidly",
    type: "project",
    kind: {
      en: "Social media video downloader",
      id: "Pengunduh video media sosial",
    },
    summary: {
      en: "Paste a link from TikTok, YouTube, Instagram, Facebook or X, preview the video, and download it.",
      id: "Tempel link dari TikTok, YouTube, Instagram, Facebook, atau X, lihat pratinjaunya, lalu unduh.",
    },
    status: "completed",
    tags: ["Next.js", "TypeScript", "NextAuth", "Tailwind", "Motion", "Docker"],
    role: {
      en: "Frontend, in a team of two",
      id: "Frontend, tim dua orang",
    },
    year: "2026",
    problem: {
      en: "Every platform seems to need its own downloader site. People want one box that takes any link and remembers what they saved.",
      id: "Setiap platform seolah butuh situs pengunduhnya sendiri. Orang maunya satu kotak yang menerima link apa pun dan mengingat apa yang sudah disimpan.",
    },
    built: {
      en: "A Next.js web app on top of a separate download API. I worked on the landing page, the email code screen and the profile with its download history. My teammate led the project and connected the API.",
      id: "Aplikasi web Next.js di atas API pengunduh yang terpisah. Saya mengerjakan landing page, layar kode email, dan profil beserta riwayat unduhannya. Rekan saya memimpin proyek dan menyambungkan API-nya.",
    },
    highlights: {
      en: [
        "One input for five platforms; the app works out which one the link belongs to.",
        "Accounts are confirmed with a six-digit code sent by email.",
        "The free plan gets 20 downloads a day, the paid one has no limit.",
        "A profile with the download history and the platform used most.",
      ],
      id: [
        "Satu input untuk lima platform; aplikasinya mengenali sendiri asal link-nya.",
        "Akun dikonfirmasi dengan kode enam digit yang dikirim lewat email.",
        "Paket gratis dapat 20 unduhan per hari, yang berbayar tanpa batas.",
        "Profil dengan riwayat unduhan dan platform yang paling sering dipakai.",
      ],
    },
    screenshots: [
      web(
        "vidly/landing",
        "Vidly landing page with the link input",
        "Halaman depan Vidly dengan input link",
      ),
      web(
        "vidly/profile",
        "Profile with the download history",
        "Profil dengan riwayat unduhan",
      ),
      phone(
        "vidly/mobile-landing",
        780,
        1688,
        "Landing page on a phone",
        "Halaman depan di ponsel",
      ),
      phone(
        "vidly/mobile-code",
        780,
        1688,
        "Email code screen",
        "Layar kode email",
      ),
    ],
    links: [
      { kind: "github", href: "https://github.com/afganirw07/Social-Media-Downloader" },
    ],
  },
  {
    slug: "jieffrey-essence",
    title: "Jieffrey Essence",
    shortTitle: "Essence",
    face: "essence",
    type: "project",
    kind: {
      en: "Perfume store",
      id: "Toko parfum",
    },
    summary: {
      en: "An online perfume store from the flash sale to the checkout, with a cart, a wishlist and order history.",
      id: "Toko parfum online dari flash sale sampai checkout, dengan keranjang, wishlist, dan riwayat pesanan.",
    },
    status: "completed",
    tags: ["React", "Vite", "Tailwind", "DaisyUI", "Framer Motion"],
    role: {
      en: "Frontend developer, solo",
      id: "Frontend developer, dikerjakan sendiri",
    },
    year: "2026",
    problem: {
      en: "I wanted to practice a whole shopping flow, not just a product page: what happens between seeing a perfume and having an order.",
      id: "Saya ingin melatih alur belanja yang utuh, bukan cuma halaman produk: apa yang terjadi dari melihat parfum sampai jadi pesanan.",
    },
    built: {
      en: "A React single-page app. Products come from the public DummyJSON API; the cart, wishlist and orders are kept in the browser, so there is no backend and no real payment.",
      id: "Aplikasi satu halaman dengan React. Produknya dari API publik DummyJSON; keranjang, wishlist, dan pesanan disimpan di browser, jadi tidak ada backend maupun pembayaran sungguhan.",
    },
    highlights: {
      en: [
        "A flash sale with a countdown to midnight.",
        "Cart with quantities, and a checkout with address, courier and payment method.",
        "Wishlist and past orders on the profile page.",
        "Visitors can browse, but need to sign in before they add anything.",
      ],
      id: [
        "Flash sale dengan hitung mundur sampai tengah malam.",
        "Keranjang dengan jumlah barang, dan checkout dengan alamat, kurir, serta metode pembayaran.",
        "Wishlist dan pesanan sebelumnya di halaman profil.",
        "Pengunjung bisa melihat-lihat, tapi harus masuk dulu sebelum menambahkan barang.",
      ],
    },
    screenshots: [
      web(
        "jieffrey-essence/landing",
        "Landing page with a promo banner",
        "Halaman depan dengan banner promo",
      ),
      web(
        "jieffrey-essence/flash-sale",
        "Flash sale with a countdown and five perfumes",
        "Flash sale dengan hitung mundur dan lima parfum",
      ),
      web(
        "jieffrey-essence/cart",
        "Shopping cart",
        "Keranjang belanja",
      ),
      phone(
        "jieffrey-essence/mobile-landing",
        780,
        1688,
        "Landing page on a phone",
        "Halaman depan di ponsel",
      ),
      phone(
        "jieffrey-essence/mobile-flash-sale",
        780,
        1688,
        "Flash sale on a phone",
        "Flash sale di ponsel",
      ),
      phone(
        "jieffrey-essence/mobile-product",
        780,
        1688,
        "Product page on a phone",
        "Halaman produk di ponsel",
      ),
    ],
    links: [{ kind: "github", href: "https://github.com/jieffrey/e-commerce-fragrance" }],
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
