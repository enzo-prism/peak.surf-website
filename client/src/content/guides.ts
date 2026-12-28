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
  title: "Free Surf Journal Template for Sheets, Excel & Numbers",
  heading: "Free surf journal template",
  description:
    "Download a free CSV surf log for Google Sheets, Excel or Numbers. Copy a sample entry and use two formulas to calculate your surf hours and average session.",
  answer:
    "Start a surf journal with the date, break, board, wave size and a rating. Add one sentence about what you’d change next time. That sentence gives you a reason to reopen the entry before your next surf.",
  updated: "2026-12-28",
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
        "With the headings in row 1, enter each duration in minutes in column D. In two empty cells outside that column, use =SUM(D2:D1000)/60 for total hours and =AVERAGE(D2:D1000) for average minutes per timed surf. Extend the ranges as your log grows.",
        "Leave unknown durations blank. For example, 75 minutes, a blank and 45 minutes give you two hours in the water and a 60-minute average. Entering zero for the missing surf would lower the average to 40 minutes. Wait until you have a timed surf before using AVERAGE.",
        "Use the template as a standalone worksheet. Peak can’t import a CSV. Peak can export its own sessions as CSV or JSON. To preserve photos and videos for a restore, use a full backup in Files.",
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
  heading: "Which surfboard works best at your break?",
  description:
    "Compare two surfboards at the same break. Filter a sample log by wave size, see which sessions count and learn why a higher average can be misleading.",
  answer:
    "Compare surfboards using sessions at one break in similar waves. In Peak, each board needs at least three rated sessions with just that board at the selected spot. Wave size and swell period filters narrow which sessions count.",
  updated: "2026-12-19",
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
  title: "Best Time to Surf: Comparing Tide, Wind & Swell | Peak Surf",
  heading: "When is the best time to surf your break?",
  description:
    "Compare swell, wind and tide with past sessions at one break. See how Peak finds a personal surf window and why some forecasts show no suggested time.",
  answer:
    "To find your best time to surf, compare forecast hours with sessions you rated at the same break. Look for similar swell, wind and tide. In Peak, Best Window Today uses that history to suggest a time when the match is strong enough.",
  updated: "2026-12-28",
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
        "Peak needs at least two conditions it can compare between a past session and a forecast hour. Recording only swell height leaves too little to match. Identical ratings give Peak little evidence about what separates a good day from a poor one. Even with a long history, today’s forecast may look unlike any day you enjoyed here.",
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

export const stats: Guide = {
  key: "stats",
  module: "/src/StatsPage.tsx",
  published: "2026-12-19",
  updated: "2026-12-19",
  label: "Surf stats",
  title: "Surf Stats Calculator — Surf Days & Time in the Water | Peak",
  heading: "How much time did you spend surfing?",
  description:
    "Try a surf session calculator and see how Peak counts surf days, hours in the water and weekly streaks, even when a log entry has no duration.",
  answer:
    "Add the minutes you recorded for each surf. Divide by the number of timed sessions to find your average. Peak counts two surfs on the same date as two sessions and one surf day, even if you left a duration blank.",
  feature: "history",
  featureLabel: "Explore History and Stats in Peak",
  sections: [
    {
      id: "surf-days",
      question: "What’s the difference between a surf day and a session?",
      paragraphs: [
        "A surf day is a calendar date with at least one logged surf. A session is one entry in your log. Paddle out before work and again at sunset on Friday, then surf once on Saturday. That’s three sessions across two surf days.",
        "Use days to see how often you got to the beach. Use sessions to count separate outings, especially on a trip when you surf twice a day.",
      ],
    },
    {
      id: "missing-time",
      question: "How do missing times affect my average?",
      paragraphs: [
        "Peak leaves missing durations out of both the total and the average. In the sample log, 75 minutes on day one and 45 minutes on day two add up to two recorded hours. The average is 60 minutes across two timed sessions. Dividing by all three would give 40 minutes and treat the untimed surf as zero.",
        "Try adding 30 minutes for the second surf on day one. The total climbs to 2 hours 30 minutes while the average drops to 50 minutes. Check how many sessions have a duration before comparing two months.",
      ],
    },
    {
      id: "weekly-streak",
      question: "When does my weekly surf streak reset?",
      paragraphs: [
        "Peak counts consecutive calendar weeks with at least one logged surf. If you haven’t surfed yet this week, Peak counts back from last week. You have until the end of the current week to keep the run going.",
        "A full week without a session breaks the streak. A change of year doesn’t. Three surfs in a single week add one week to the run.",
      ],
    },
    {
      id: "ask-peak",
      question: "How do I find last week’s surfing hours on iPhone?",
      paragraphs: [
        "Open History in Peak, choose Ask Peak and enter “How many hours last week?” Open the matching sessions to see which outings have a duration. Try “How many sessions this month?” to count every entry in that period.",
        "Peak calculates these totals from your saved records on the device. You can enter time after a surf, use the phone timer or import a surfing workout from Apple Health. You don’t need a Watch to keep time.",
      ],
    },
  ],
};

export const backup: Guide = {
  key: "backup",
  module: "/src/BackupPage.tsx",
  published: "2026-12-19",
  updated: "2026-12-19",
  label: "Backups and exports",
  title: "How to Back Up and Transfer Your Surf Log to a New iPhone",
  heading: "How to move your surf log to a new iPhone",
  description:
    "Move Peak sessions, photos and videos to a new iPhone. Compare CSV, JSON and full backups, verify the file and choose between Merge and Replace All Data.",
  answer:
    "On your old iPhone, save any draft and open More → Settings → Back Up Everything in Peak. Save the .peakbackup file somewhere you can reach from the new phone. On the new phone, choose Restore from Backup in Peak Settings and check the preview.",
  feature: "privacy",
  featureLabel: "How Peak stores your journal",
  sections: [
    {
      id: "save",
      question: "How do I know the backup is ready?",
      paragraphs: [
        "Under Full Backup in Settings, check the date and time of the last verified save to Files. It should be later than your most recent edit. Keep a copy outside the old device and make sure the new phone can open that location in Files.",
        "Peak keeps your journal on the device. Installing the app on another phone won’t fetch your log from a Peak account. If you save the backup to a cloud folder, that provider handles the file. Peak doesn’t encrypt exported files, so use a private destination.",
      ],
    },
    {
      id: "restore",
      question: "Should I merge or replace my sessions?",
      paragraphs: [
        "First back up any sessions already on the new phone to a separate file. Choose Restore from Backup, select the file from the old phone and check the counts of sessions, spots, gear, buddies, photos and videos. Cancel if the preview looks wrong.",
        "Merge keeps other sessions but replaces the media on matching sessions. For example, a photo added on the new phone to a matching surf could be lost. Keep both backups until you’ve checked the result.",
        "Replace All Data removes the current library and restores the selected one. Only choose it if you want the backup to take the place of everything in Peak on that device. Check a recent surf, an older photo and a video before retiring your old phone.",
      ],
    },
    {
      id: "csv",
      question: "Can I open my surf log in a spreadsheet?",
      paragraphs: [
        "Yes. In More → Settings, choose Export CSV and open the file in Numbers, Excel or Google Sheets. Sort by spot and compare the boards, ratings and conditions for that break. Check notes, buddy names and location columns before sharing a copy.",
        "A CSV is for analysis. Peak’s import options accept a Peak JSON export or a full backup. The free surf journal worksheet on this site is a separate template for keeping your own log.",
      ],
    },
    {
      id: "json",
      question: "What does a JSON export leave out?",
      paragraphs: [
        "Export JSON saves structured logbook records that Peak can read through Import JSON Backup. Both JSON and CSV leave out attached photos and videos. If you want to reopen a surf with its media, choose Back Up Everything instead.",
      ],
    },
  ],
};

export const wind: Guide = {
  key: "wind",
  module: "/src/WindPage.tsx",
  published: "2026-12-28",
  updated: "2026-12-28",
  label: "Surf wind calculator",
  title: "Surf Wind Calculator: Offshore, Onshore or Cross-Shore?",
  heading: "Is the wind offshore at your beach?",
  description:
    "Choose the direction your beach faces and where the wind comes from. See the wind angle and whether it blows offshore, onshore or along the beach.",
  answer:
    "Face the water. Offshore wind blows from behind you toward the sea. Onshore wind blows toward you from the water. Cross-shore wind travels along the beach. At a west-facing beach, an east wind is offshore.",
  feature: "conditions",
  featureLabel: "How to log wind and waves in Peak",
  sections: [
    {
      id: "beach-direction",
      question: "Which way does my beach face?",
      paragraphs: [
        "On a map with north at the top, find the stretch of sand beside your break. Draw an imaginary line straight out to sea at a right angle to the water’s edge. If it points down and left, choose southwest.",
        "Try the same exercise at the other end of a curved bay. An east wind blows straight offshore on a west-facing section and along the beach on a south-facing section.",
      ],
    },
    {
      id: "wind-arrow",
      question: "Do I follow the wind arrow or the compass letters?",
      paragraphs: [
        "Use the letters for the direction the wind comes from. NE means it blows from the northeast toward the southwest. If your forecast only shows an arrow, check its legend. An arrow showing travel points the opposite way from the source you enter here.",
        "With the beach facing west, try NE and then NW. Both winds blow partly south along the beach. The northeast wind also blows out to sea, while the northwest wind blows in toward land.",
      ],
    },
    {
      id: "wind-angle",
      question: "How does the wind calculator work?",
      paragraphs: [
        "The calculator compares the direction the air travels with the direction you face looking out to sea. It uses the smaller angle between them. At 0° the wind blows straight offshore, at 90° it runs along the beach and at 180° it blows straight onshore.",
        "For angles between those marks, the result shows whether the wind crosses the beach toward land or toward the sea. The 16 compass points are spaced 22.5° apart. Use a steady wind direction for this comparison. Calm or variable wind has no single direction to enter.",
      ],
    },
    {
      id: "surf-log",
      question: "What should I record in my surf log?",
      paragraphs: [
        "Write down the wind direction, speed and what the water looked like at the peak. For example, “NE at 6 mph, smooth at the point, ripples halfway down the beach.” Keep the spot name consistent so you can compare entries.",
        "A headland can shelter one part of a break. Check the actual surface against the forecast and note any difference. The calculator only describes direction. It has no live weather data and cannot assess water safety.",
      ],
    },
  ],
};

export const guides = [journal, boards, windows, wind, stats, backup];
