import type { Localized } from "./localized";

export type AchievementKind =
  | "award"
  | "certificate"
  | "hackathon"
  | "medal"
  | "milestone";

export interface Achievement {
  slug: string;
  kind: AchievementKind;
  title: Localized;
  /** Who gave it, or where it happened. */
  issuer: Localized;
  /** When it was earned, e.g. "Mar 2025". */
  date: Localized;
  /** What it was. */
  about: Localized;
  /** What I built or did to earn it. */
  built: Localized;
  /** Photo or certificate under public/, e.g. "/images/achievements/x.webp". */
  image: { src: string; width: number; height: number } | null;
  /**
   * Drawing to hang on the line instead, where there is no image. "pending" is
   * an empty sheet that holds the place until the photo is there.
   */
  art?: "duolingo" | "pull-shark" | "pending";
  /** Color behind it. */
  tone: "violet" | "blue" | "teal" | "yellow" | "lime" | "pink";
  credentialUrl: string | null;
}

/** Cabinet objects, in order. The slug is the URL: /achievements/[slug]. */
export const ACHIEVEMENTS: Achievement[] = [
  {
    slug: "belajar-dasar-ai",
    kind: "certificate",
    title: { en: "AI Fundamentals", id: "Belajar Dasar AI" },
    issuer: { en: "Dicoding Indonesia", id: "Dicoding Indonesia" },
    date: { en: "Jul 2026", id: "Jul 2026" },
    about: {
      en: "A beginner class (Belajar Dasar AI) about what AI is, the data behind it, machine learning and deep learning. The certificate is valid until July 2029.",
      id: "Kelas tingkat dasar tentang apa itu AI, data di baliknya, machine learning, dan deep learning. Sertifikatnya berlaku sampai Juli 2029.",
    },
    built: {
      en: "Finished the modules and passed the final exam. A few months later I trained my first image classifier for SWMS.",
      id: "Menyelesaikan semua modul dan lulus ujian akhir. Beberapa bulan kemudian saya melatih pengklasifikasi gambar pertama saya untuk SWMS.",
    },
    image: { src: "/images/achievements/dicoding-ai.webp", width: 698, height: 481 },
    tone: "violet",
    credentialUrl: "https://www.dicoding.com/certificates/KEXLQO2NRPG2",
  },
  {
    slug: "memulai-pemrograman-python",
    kind: "certificate",
    title: {
      en: "Getting Started with Python",
      id: "Memulai Pemrograman dengan Python",
    },
    issuer: { en: "Dicoding Indonesia", id: "Dicoding Indonesia" },
    date: { en: "Jul 2026", id: "Jul 2026" },
    about: {
      en: "A 60-hour class (Memulai Pemrograman dengan Python), from data types and control flow to OOP, the PEP 8 style guide and unit testing. The certificate is valid until July 2029.",
      id: "Kelas 60 jam, dari tipe data dan control flow sampai OOP, style guide PEP 8, dan unit testing. Sertifikatnya berlaku sampai Juli 2029.",
    },
    built: {
      en: "Finished the modules and passed the final exam. I use Python for the model training and the FastAPI service in SWMS.",
      id: "Menyelesaikan semua modul dan lulus ujian akhir. Python saya pakai untuk melatih model dan membuat layanan FastAPI di SWMS.",
    },
    image: { src: "/images/achievements/dicoding-python.webp", width: 698, height: 481 },
    tone: "blue",
    credentialUrl: "https://www.dicoding.com/certificates/07Z67OMKMPQR",
  },
  {
    slug: "duolingo-english",
    kind: "medal",
    title: { en: "English, Duolingo 129", id: "Bahasa Inggris, Duolingo 129" },
    issuer: { en: "Duolingo", id: "Duolingo" },
    date: { en: "Jun 2026", id: "Jun 2026" },
    about: {
      en: "My Duolingo Score for English, synced to my LinkedIn profile in June 2026.",
      id: "Duolingo Score saya untuk bahasa Inggris, tersinkron ke profil LinkedIn saya pada Juni 2026.",
    },
    built: {
      en: "The score comes from Duolingo's English course. On LinkedIn I list my English as professional working proficiency.",
      id: "Skornya dari kursus bahasa Inggris di Duolingo. Di LinkedIn, bahasa Inggris saya tercatat di tingkat profesional.",
    },
    image: null,
    art: "duolingo",
    tone: "teal",
    credentialUrl: null,
  },
  {
    slug: "github-pull-shark",
    kind: "award",
    title: { en: "Pull Shark ×3", id: "Pull Shark ×3" },
    issuer: { en: "GitHub", id: "GitHub" },
    date: { en: "2026", id: "2026" },
    about: {
      en: "A GitHub achievement for opening pull requests that get merged. The third level comes at 128 of them.",
      id: "Pencapaian GitHub untuk pull request yang berhasil di-merge. Level ketiganya didapat di pull request ke-128.",
    },
    built: {
      en: "Every feature I work on gets its own branch and pull request, even in my own projects. The first ones were for this site, and number 128 landed in the Wavy backend.",
      id: "Setiap fitur yang saya kerjakan punya branch dan pull request sendiri, termasuk di proyek pribadi. Yang pertama untuk situs ini, dan yang ke-128 masuk ke backend Wavy.",
    },
    image: null,
    art: "pull-shark",
    tone: "yellow",
    credentialUrl: "https://github.com/jieffrey?achievement=pull-shark&tab=achievements",
  },
  {
    slug: "uji-kompetensi",
    kind: "certificate",
    title: { en: "Competency Exam", id: "Uji Kompetensi Keahlian" },
    issuer: { en: "SMK Taruna Bhakti, Depok", id: "SMK Taruna Bhakti, Depok" },
    // Replace with the date on the certificate.
    date: { en: "Coming soon", id: "Menyusul" },
    about: {
      en: "The certificate with my scores from the vocational competency exam (UKK) in software engineering. I'll hang it here as soon as I have it.",
      id: "Sertifikat berisi nilai uji kompetensi keahlian (UKK) saya di jurusan Rekayasa Perangkat Lunak. Saya pajang di sini begitu sudah saya terima.",
    },
    built: {
      en: "My exam project is Wavy, a concert ticketing platform I built with a teammate. I worked on the backend, plus parts of the web and the mobile app.",
      id: "Proyek ujian saya adalah Wavy, platform tiket konser yang saya buat bersama satu rekan. Saya mengerjakan backend, ditambah sebagian web dan aplikasi mobile.",
    },
    // When the photo is there: save it as .webp in public/images/achievements,
    // set `image` ({ src, width, height }), remove `art`, and move this to the top.
    image: null,
    credentialUrl: null,
    art: "pending",
    tone: "pink",
  },
];

export function getAchievement(slug: string): Achievement | undefined {
  return ACHIEVEMENTS.find((achievement) => achievement.slug === slug);
}
