import type { Localized } from "./localized";

export interface HandledWork {
  /** Kind of work, e.g. "Games". */
  area: Localized;
  items: Localized<string[]>;
}

export interface Experience {
  id: string;
  organization: Localized;
  role: Localized;
  /** Free text, e.g. "2024 – now". */
  period: Localized;
  summary: Localized;
  /** Client work by type. Clients are never named. */
  handled?: HandledWork[];
  /** Slug of the case study that belongs to this role. */
  project?: string;
}

/** Roles, newest first. */
export const EXPERIENCE: Experience[] = [
  {
    id: "bilcode",
    organization: { en: "Bilcode Technology", id: "Bilcode Technology" },
    role: { en: "Freelance developer", id: "Freelance developer" },
    period: { en: "Nov 2026 – now", id: "Nov 2026 – sekarang" },
    summary: {
      en: "I joined through their take-home test, which became SWMS. Since then I take client projects from their marketplace, settle the scope with the client, build it and hand it over. This is what I've handled so far.",
      id: "Saya masuk lewat tes mereka, yang kemudian jadi SWMS. Sejak itu saya mengambil proyek klien dari marketplace mereka, menyepakati lingkupnya dengan klien, mengerjakan, lalu menyerahkannya. Ini yang sudah saya tangani sejauh ini.",
    },
    handled: [
      {
        area: { en: "Games", id: "Game" },
        items: {
          en: [
            "Adventure RPG in GDevelop",
            "English-learning game in Scratch",
            "Snakes and ladders with quiz questions in Scratch",
            "Catch-the-stars game in PictoBlox and Python",
          ],
          id: [
            "RPG petualangan di GDevelop",
            "Game belajar bahasa Inggris di Scratch",
            "Ular tangga dengan soal kuis di Scratch",
            "Game tangkap bintang di PictoBlox dan Python",
          ],
        },
      },
      {
        area: { en: "Web", id: "Web" },
        items: {
          en: [
            "Login and dashboards for a school counseling site",
            "Publishing an AI Studio app that uses Gemini",
            "E-portfolio on Google Sites",
          ],
          id: [
            "Login dan dashboard untuk situs bimbingan konseling sekolah",
            "Publikasi aplikasi AI Studio yang memakai Gemini",
            "E-portofolio di Google Sites",
          ],
        },
      },
      {
        area: { en: "IoT and electronics", id: "IoT dan elektronika" },
        items: {
          en: [
            "Heart rate and body temperature monitor on Arduino",
            "Logic circuit on a GAL16V8 in Proteus",
            "Diagrams for a PLC air-leak trainer",
          ],
          id: [
            "Pemantau detak jantung dan suhu tubuh dengan Arduino",
            "Rangkaian logika GAL16V8 di Proteus",
            "Diagram trainer pendeteksi kebocoran udara berbasis PLC",
          ],
        },
      },
      {
        area: { en: "Machine learning", id: "Machine learning" },
        items: {
          en: ["YOLOv8 notebooks for BISINDO sign language detection"],
          id: ["Notebook YOLOv8 untuk deteksi bahasa isyarat BISINDO"],
        },
      },
      {
        area: { en: "Database", id: "Database" },
        items: {
          en: ["ERD and PostgreSQL queries for IT asset management"],
          id: ["ERD dan query PostgreSQL untuk manajemen aset IT"],
        },
      },
      {
        area: { en: "Desktop", id: "Desktop" },
        items: {
          en: ["Inventory app in VB6"],
          id: ["Aplikasi persediaan barang dengan VB6"],
        },
      },
    ],
    project: "swms",
  },
  {
    id: "internship",
    organization: { en: "Company internship (PKL)", id: "PKL di perusahaan" },
    role: { en: "Full-stack developer intern", id: "Full-stack developer magang" },
    period: { en: "2026 – now", id: "2026 – sekarang" },
    summary: {
      en: "I work on Absensi, the company's attendance system, mostly on the backend. I build features with the internship team and work through revision lists from our supervisor.",
      id: "Saya mengerjakan Absensi, sistem kehadiran perusahaan, paling banyak di backend. Saya membangun fitur bersama tim magang dan menyelesaikan daftar revisi dari pembimbing.",
    },
    project: "absensi",
  },
  {
    id: "treasurer",
    organization: { en: "SMK Taruna Bhakti", id: "SMK Taruna Bhakti" },
    role: { en: "Treasurer", id: "Bendahara" },
    period: { en: "2024 – now", id: "2024 – sekarang" },
    summary: {
      en: "I look after the organization's budget and financial records, write the reports, and coordinate with the committee and the school.",
      id: "Saya mengurus anggaran dan catatan keuangan organisasi, membuat laporannya, serta berkoordinasi dengan panitia dan pihak sekolah.",
    },
  },
];
