// The complete feature reference for /features and llms-full.txt.
// Mirrors the current App Store description; keep it to shipped features only.

import { hrefFor } from "../seo/routes";

export type FeatureGroup = {
  id: string;
  title: string;
  summary: string;
  items: string[];
  link?: { href: string; label: string };
};

export const featureGroups: FeatureGroup[] = [
  {
    id: "logging",
    link: { href: hrefFor("journal"), label: "Download a surf journal template" },
    title: "Log a surf session in seconds",
    summary:
      "A spot name is enough to save a finished surf. Add a rating, time in the water, and gear if you want to remember them.",
    items: [
      "Date and spot, with an optional location pin",
      "Time-in-water chips (1h, 1h 30m, 2h, 3h) that count back from now",
      "Gear used: boards, wetsuits, fins, leashes, and more",
      "Who you surfed with",
      "A star rating and optional notes",
      "Optional photos and videos",
      "Start an elapsed-time timer and review the session when you finish",
      "Review suggested gear from recent sessions before saving",
      "Resume a draft with its notes and media, or review an on-device voice transcript on supported devices",
    ],
  },
  {
    id: "history",
    link: { href: hrefFor("stats"), label: "Calculate time in the water and surf days" },
    title: "Your surf history at a glance",
    summary:
      "See how often you surf each break, how long you stay out and which boards you use most.",
    items: [
      "Timeline with search and filters by spot, gear, buddy, rating, and date",
      "Stats for time in the water, week streaks, a consistency heatmap, monthly charts, and top spots and gear",
      "Monthly goals in sessions or hours, with a progress ring",
      "Wave records: most waves in a session, fastest wave, longest ride",
      "Photo-led Surf Memories, On This Day, and Year in Review",
      "Ask Peak about session counts, board use, or recorded time and open the matching History records",
      "See which sessions have recorded durations and conditions",
      "A map of the breaks you have pinned",
    ],
  },
  {
    id: "conditions",
    link: { href: hrefFor("windows"), label: "How to read your surf window" },
    title: "Conditions and Best Window Today",
    summary:
      "Record what the ocean was doing, then let your own rated sessions tell you when your spot tends to work.",
    items: [
      "One-tap auto-fill for wind, waves, swell, water temperature, and tide",
      "Best Window Today compares forecast hours with rated sessions at the same break. It can look ahead to tomorrow when today is nearly over",
      "Peak shows a surf window only when your rated history supports it",
      "Save a plan and carry its spot and setup into a new log. Automatic forecast refresh is off by default",
      "Readings in your local units: ft, mph, and °F or m, km/h, and °C",
    ],
  },
  {
    id: "quiver",
    link: { href: hrefFor("boards"), label: "Compare two boards in a sample log" },
    title: "Quiver and board comparisons",
    summary: "Keep every board and wetsuit in one place and learn which one earns its keep.",
    items: [
      "Track boards, wetsuits, fins, leashes, and other gear",
      "See the session history for each piece of gear",
      "Compare at least three rated, single-board sessions per board at the same spot, optionally filtered by wave size or swell period",
      "See comparison progress, excluded surfs, and supporting records. Small or uncertain samples yield no suggested winner",
    ],
  },
  {
    id: "apple-health",
    title: "Apple Watch and Apple Health, entirely optional",
    summary:
      "Bring in surfs recorded on Apple Watch and let Peak estimate the numbers, with you keeping the final word.",
    items: [
      "Save your surf sessions to Apple Health as surfing workouts",
      "Import surfing workouts recorded elsewhere, including on Apple Watch",
      "Estimate wave count, top speed, longest ride, and paddle distance from a workout's GPS route, on your iPhone",
      "Every estimate is labelled and editable, and your correction always wins",
    ],
    link: { href: hrefFor("appleWatch"), label: "How Apple Watch surf tracking works" },
  },
  {
    id: "system",
    title: "Widgets, Siri, and the Lock Screen",
    summary: "Start and follow a session without digging through the app.",
    items: [
      "Home Screen and Lock Screen widgets for your week streak and last session",
      "A Control Center button to start a session without opening the app",
      "Siri and Shortcuts: log a session, start or end one, or ask when you last surfed",
      "A Live Activity that counts the session on the Lock Screen and in the Dynamic Island",
    ],
  },
  {
    id: "privacy",
    title: "Private by default",
    summary: "Your journal lives on your device. You choose when to export records or request conditions.",
    items: [
      "No accounts and no social features",
      "No analytics, no tracking, and no ads in the app",
      "Optional conditions requests send the pinned coordinates and time window to Open-Meteo",
      "Export records to JSON or CSV, or save a verified media backup to Files and preview it before restoring",
    ],
    link: { href: hrefFor("backup"), label: "Compare CSV, JSON and full backups" },
  },
  {
    id: "design",
    title: "Designed for iOS",
    summary: "A calm, surf-inspired app that follows the system settings you already use.",
    items: [
      "Light and Dark Mode, with wider History and Quiver views on iPad",
      "Dynamic Type, VoiceOver, and Reduce Motion support",
      "On iPhone models that support Apple Intelligence, the monthly recap is phrased on-device; Peak computes every number itself",
    ],
  },
];
