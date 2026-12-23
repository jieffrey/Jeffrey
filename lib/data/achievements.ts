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
    credentialUrl: "https://www.dicoding.com/certificates/07Z67OMKMPQR",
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
    credentialUrl: "https://github.com/jieffrey?achievement=pull-shark&tab=achievements",
  },
  {
    slug: "internship",
    kind: "milestone",
    title: { en: "Software Internship", id: "PKL Software" },
    issuer: { en: "SMK Taruna Bhakti internship", id: "PKL SMK Taruna Bhakti" },
    date: { en: "2026, ongoing", id: "2026, masih berjalan" },
    about: {
      en: "My vocational school internship (PKL), working as a developer in a company team.",
      id: "Praktik Kerja Lapangan (PKL) dari sekolah, sebagai developer di tim perusahaan.",
    },
    built: {
      en: "Absensi, the company's attendance system, with shifts, leave, overtime and reimbursement. I work through revision rounds with my supervisor there.",
      id: "Absensi, sistem kehadiran perusahaan, dengan shift, izin, lembur, dan reimbursement. Di sana saya mengerjakan revisi demi revisi bersama pembimbing.",
    },
    image: null,
    credentialUrl: null,
  },
];

export function getAchievement(slug: string): Achievement | undefined {
  return ACHIEVEMENTS.find((achievement) => achievement.slug === slug);
}
