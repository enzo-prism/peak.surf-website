import type { PageKey } from "./routes";
import type { ScreenKey } from "../content/screens";

// The two lines are also the alternative text for each generated card.
export const cards: Partial<Record<PageKey, { screen: ScreenKey; lines: [string, string] }>> = {
  home: { screen: "log", lines: ["A private surf journal", "for iPhone and iPad"] },
  features: { screen: "log", lines: ["Three ways to log", "your next surf"] },
  appleWatch: { screen: "session", lines: ["Track your surf", "with Apple Watch"] },
  journal: { screen: "history", lines: ["Free surf journal", "template"] },
  boards: { screen: "quiver", lines: ["Which board works", "best at your break?"] },
  windows: { screen: "session", lines: ["Find your best", "time to surf"] },
  stats: { screen: "stats", lines: ["Surf days and time", "in the water"] },
  backup: { screen: "history", lines: ["Move your surf log", "to a new iPhone"] },
  wind: { screen: "session", lines: ["Is the wind offshore", "at your beach?"] },
  about: { screen: "log", lines: ["The story behind", "Peak Surf"] },
  changelog: { screen: "stats", lines: ["What’s new", "in Peak Surf"] },
  privacy: { screen: "history", lines: ["Your surf log", "stays on your device"] },
  support: { screen: "log", lines: ["Help with your", "surf journal"] },
  faq: { screen: "log", lines: ["Questions about", "Peak Surf"] },
};
