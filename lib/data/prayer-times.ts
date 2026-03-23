import type { PrayerSlot } from "@/lib/types";

/** Rows of prayer slots for grid layout (3 columns per row). */
export const prayerTimeRows: readonly (readonly PrayerSlot[])[] = [
  [
    { name: "Fajr", time: "06:01" },
    { name: "Sunrise", time: "07:20" },
    { name: "Dhuhr", time: "13:27" },
  ],
  [
    { name: "Asr", time: "16:52" },
    { name: "Maghrib", time: "19:35" },
    { name: "Isha", time: "20:54" },
  ],
];
