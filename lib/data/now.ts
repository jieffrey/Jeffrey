import type { Localized } from "./localized";

export interface BuildingItem {
  name: string;
  status: Localized;
  /** "active" renders the lime pill, "other" the violet one. */
  tone: "active" | "other";
}

/** "Currently building" list on the Now dashboard. */
export const BUILDING: BuildingItem[] = [
  {
    name: "Wavy",
    status: { en: "school final · active", id: "proyek UKK · aktif" },
    tone: "active",
  },
  {
    name: "Absensi",
    status: { en: "internship · active", id: "PKL · aktif" },
    tone: "active",
  },
  {
    name: "jeffreystudios v3",
    status: { en: "this site · building", id: "situs ini · dibangun" },
    tone: "other",
  },
];
