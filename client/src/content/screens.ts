// Real Peak screenshots (1320 × 2868) with fictional sample surf data. Each has
// 660w and 990w WebP versions beside the PNG. The 3.7 screens are the current
// release; the dark Session and Year in Review screens are from an earlier
// build and show features that still ship.

export type ScreenKey = "log" | "history" | "stats" | "quiver" | "session" | "yearInReview";

export type Screen = {
  /** Path without extension or width suffix. */
  base: string;
  alt: string;
  dark?: boolean;
};

export const screens: Record<ScreenKey, Screen> = {
  log: {
    base: "/app-screens/3.7/log",
    alt: "Peak Log screen with Log a finished surf, Start a timer, and recent sessions at San Onofre, Trestles, and Ocean Beach",
  },
  history: {
    base: "/app-screens/3.7/history",
    alt: "Peak History screen listing dated surf sessions with spots, ratings, wave heights, gear, buddies, and notes",
  },
  stats: {
    base: "/app-screens/3.7/stats",
    alt: "Peak Stats screen showing surf days, sessions, current and longest streaks, a November recap, and a consistency heatmap",
  },
  quiver: {
    base: "/app-screens/3.7/quiver",
    alt: "Peak Quiver screen with Compare Boards and saved surfboards, wetsuits, and fins with times used",
  },
  session: {
    base: "/app-screens/session-detail",
    alt: "Peak Session screen for a surf at Trestles with photos, overhead waves, and wave count, top speed, and longest ride estimated from an Apple Watch route",
    dark: true,
  },
  yearInReview: {
    base: "/app-screens/year-in-review",
    alt: "Peak Year in Review screen: 59 sessions and 82 hours in the water, most days at Trestles, with a written recap and wave height totals",
    dark: true,
  },
};
