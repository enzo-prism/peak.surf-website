import type { PageKey } from "../seo/routes";

export type Guide = {
  key: PageKey;
  module: string;
  published: string;
  label: string;
  title: string;
  heading: string;
  description: string;
  answer: string;
  updated: string;
  sections: { id: string; question: string; paragraphs: string[] }[];
  feature: string;
  featureLabel: string;
};

export const journal: Guide = {
  key: "journal",
  module: "/src/JournalPage.tsx",
  published: "2026-12-15",
  label: "Surf journal template",
  title: "Free Surf Journal Template & Example Session Log | Peak",
  heading: "How to keep a surf journal",
  description:
    "Download a free surf log template, see a filled-in example and learn what to record about your board, waves and tide after each session.",
  answer:
    "Start a surf journal with the date, break, board, wave size and a rating. Add one sentence about what you’d change next time. That sentence gives you a reason to reopen the entry before your next surf.",
  updated: "2026-12-15",
  feature: "logging",
  featureLabel: "See what you can log in Peak",
  sections: [
    {
      id: "first-entry",
      question: "What should I write after a surf?",
      paragraphs: [
        "Write down the choice you made and what happened. “Fish felt good” is hard to use a month later. “The fish caught the soft sets early. I kept missing the steeper inside waves on the same line” tells you what to try again.",
        "Use one scale for your whole log. For example, give one star to a session you’d skip, three to one you’d repeat if you were nearby and five to one you’d drive across town for. Rate the session even when you leave the board field blank.",
      ],
    },
    {
      id: "conditions",
      question: "Which conditions are worth recording?",
      paragraphs: [
        "Start with the size you saw breaking and whether the tide was rising or falling. If you have a forecast, add the swell period in seconds and wind direction. Keep the height you saw separate from the forecast swell height.",
        "Use a consistent name for each break. If you move from the point to the beach, say where you spent most of the session. Leave unknown values empty so you can distinguish missing information from calm wind or a zero reading.",
      ],
    },
    {
      id: "iphone",
      question: "How do I log a surf on iPhone without a Watch?",
      paragraphs: [
        "Open Peak, choose Log a finished surf and enter the spot name. That’s enough to save. Add a board, rating and note while the details are fresh. You can skip the location pin, Apple Health and gear setup.",
        "Before your next visit, open History and search for the spot. Read the notes on one great day and one ordinary day. If the same board felt different, compare the tide and wind before deciding what to pack.",
      ],
    },
    {
      id: "spreadsheet",
      question: "Can I keep my surf log in a spreadsheet?",
      paragraphs: [
        "Yes. Open the CSV template in Numbers, Excel or Google Sheets and add one row per session. Sort by break, then compare similar wave sizes. Keep a private copy if your notes include places you don’t want to share.",
        "The template is a standalone worksheet. Peak can export its own sessions as CSV or JSON. To preserve photos and videos for a restore, use a full backup in Files.",
      ],
    },
  ],
};

export const boards: Guide = {
  key: "boards",
  module: "/src/BoardsPage.tsx",
  published: "2026-12-15",
  label: "Compare surfboards",
  title: "How to Compare Surfboards Using Your Surf Log | Peak",
  heading: "Which board worked best at this break?",
  description:
    "Compare two surfboards at the same break. Filter a sample log by wave size, see which sessions count and learn why a higher average can be misleading.",
  answer:
    "Compare surfboards using sessions at one break in similar waves. In Peak, each board needs at least three rated sessions with just that board at the selected spot. Wave size and swell period filters narrow which sessions count.",
  updated: "2026-12-15",
  feature: "quiver",
  featureLabel: "Explore Quiver and gear tracking",
  sections: [
    {
      id: "comparison",
      question: "Why can two boards have the same average?",
      paragraphs: [
        "In the example, each board averages 3.5 stars across six sessions. Split the sessions by wave size and a pattern appears. On waist-high days the fish averages 4.7 and the shortboard 2.3. On shoulder-high days the order reverses.",
        "Open the individual sessions before drawing a conclusion. If the fish also got all the clean mornings, the wind could explain some of the difference. A session rating reflects the whole surf.",
      ],
    },
    {
      id: "qualifying-sessions",
      question: "Which sessions count in Compare Boards?",
      paragraphs: [
        "In Quiver, open Compare Boards and choose a spot. Peak compares active boards using sessions rated from one to five stars. Three qualifying surfs on each of two boards means six at a minimum. A session with two boards still belongs in History, but its single rating can’t be assigned to either one.",
        "If you filter by swell period, sessions missing that value drop out. Peak groups periods below 10 seconds, from 10 up to 13 seconds, and 13 seconds or longer. A 13-second reading belongs in the last group.",
      ],
    },
    {
      id: "no-preference",
      question: "Why does Peak show no clear board preference?",
      paragraphs: [
        "A visible average and a suggestion are separate decisions. Peak needs two qualifying boards. The gap between the top two averages must exceed half a star and be large enough to stand out from the variation in your ratings.",
        "Start with any wave size and period. Check how many sessions qualify for each board, then narrow one filter at a time. If a board disappears, open its supporting records and look for missing ratings, a second board or conditions outside the filter.",
      ],
    },
  ],
};

export const windows: Guide = {
  key: "windows",
  module: "/src/WindowsPage.tsx",
  published: "2026-12-15",
  label: "Find a surf window",
  title: "How to Find Your Best Time to Surf a Break | Peak",
  heading: "When does your break work best?",
  description:
    "Compare swell, wind and tide with past sessions at one break. See how Peak finds a personal surf window and why some forecasts show no suggested time.",
  answer:
    "To find your best time to surf, compare forecast hours with sessions you rated at the same break. Look for similar swell, wind and tide. In Peak, Best Window Today uses that history to suggest a time when the match is strong enough.",
  updated: "2026-12-15",
  feature: "conditions",
  featureLabel: "See how Peak records conditions",
  sections: [
    {
      id: "read-the-match",
      question: "How do I check a suggested surf window?",
      paragraphs: [
        "Read the day and time on the card, then open the past session it cites. Compare your note with the forecast. If that five-star day was special because you were surfing with an old friend, similar conditions may tell you less than the rating suggests.",
        "Peak compares recorded conditions with forecast hours at the same spot. It has no model of the shape of your reef or sandbar. A match describes your preferences and cannot predict exactly how the waves will break.",
      ],
    },
    {
      id: "missing-window",
      question: "Why can I see a forecast but no recommendation?",
      paragraphs: [
        "Check how many sessions here have both a rating and recorded conditions. A spot name alone saves a surf, but it gives Peak no weather or swell to compare. Fill in past conditions where available and rate sessions honestly, including ordinary days.",
        "Identical ratings give Peak little evidence about what separates a good day from a poor one. Even with a long history, today’s forecast may look unlike any day you enjoyed here.",
      ],
    },
    {
      id: "day",
      question: "Why is Peak showing tomorrow?",
      paragraphs: [
        "Peak plans by local calendar day. With fewer than three hours left in the day it checks tomorrow. It can also move on when no eligible forecast hours remain today. When sunrise and sunset are available, Peak limits the hours it considers to daylight and the time around dawn and dusk.",
        "Check the date on the time range and the time of the forecast reading. Saving the suggestion creates a surf plan. It leaves your session count unchanged until you log the surf.",
      ],
    },
    {
      id: "coordinates",
      question: "Do I need to share my spot?",
      paragraphs: [
        "You can keep a name-only log. To fetch conditions for a pinned spot, Peak sends its coordinates and the time window to Open-Meteo. Automatic forecast refresh starts off. Your journal notes, gear, friends and photos stay out of the request.",
      ],
    },
  ],
};

export const guides = [journal, boards, windows];
