// Questions and answers shown on /faq, in the home page FAQ, in the FAQPage
// structured data, and in llms-full.txt. Answers are plain strings so the
// structured data always matches the visible text word for word.
//
// Keep every answer true for the version currently on the App Store
// (APP_VERSION in site.ts). Do not describe unreleased features.

import { hrefFor } from "../seo/routes";
import { APP_DEVELOPER, APP_STORE_NAME, APP_VERSION, MIN_IOS, SUPPORT_EMAIL } from "../site";

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  link?: { href: string; label: string };
  /** Shown in the short FAQ on the home page. */
  featured?: boolean;
};

export type FaqGroup = {
  title: string;
  items: FaqItem[];
};

export const faqGroups: FaqGroup[] = [
  {
    title: "The basics",
    items: [
      {
        id: "what-is-peak",
        question: "What is Peak Surf?",
        answer:
          "Peak Surf is a free, private surf journal for iPhone and iPad, listed as peak.surf on the App Store. Start with a spot name. Add time, gear, a rating, notes, or photos whenever you like. Your saved surfs feed your stats, board comparisons, and Best Window Today. No account is required.",
        link: { href: hrefFor("features"), label: "See every feature" },
        featured: true,
      },
      {
        id: "is-peak-free",
        question: "Is Peak free?",
        answer:
          "Yes. Peak is free to download on the App Store, with no ads and no account to create.",
        featured: true,
      },
      {
        id: "download-peak-surf",
        question: "Where can I download the Peak Surf app?",
        answer: `Search the App Store for “${APP_STORE_NAME}” by ${APP_DEVELOPER} on your iPhone or iPad. Tap Get, then open Peak and choose Log a finished surf to save your first entry. You can start with just the spot name.`,
      },
      {
        id: "manual-log",
        question: "How do I log a surf without a watch or GPS?",
        answer: "In Peak, tap Log a finished surf, enter the spot name and save. You can add a duration, board, conditions and rating later. A GPS pin and Apple Health are optional.",
        link: { href: hrefFor("journal"), label: "See a sample entry and get the free CSV template" },
      },
      {
        id: "requirements",
        question: "What do I need to use Peak?",
        answer: `An iPhone running iOS ${MIN_IOS} or later, or an iPad running iPadOS ${MIN_IOS} or later. You can log your first surf with just a spot name. Apple Health and voice logging are optional.`,
      },
      {
        id: "android",
        question: "Is Peak available on Android?",
        answer:
          "No. Peak is available on the App Store for iPhone and iPad.",
      },
      {
        id: "latest-version",
        question: "What is the latest version of Peak?",
        answer: `Peak ${APP_VERSION} is the current App Store release. You can resume a draft, see which sessions qualify for a board comparison, ask about recorded time, and restore a verified backup with photos and videos.`,
        link: { href: hrefFor("changelog"), label: "Read the release notes" },
      },
    ],
  },
  {
    title: "Privacy and your data",
    items: [
      {
        id: "account",
        question: "Do I need an account to use Peak?",
        answer:
          "No. Peak has no accounts, no sign-up, and no social features. Open the app and start logging.",
      },
      {
        id: "where-data-lives",
        question: "Where is my surf data stored?",
        answer:
          "Peak stores your journal on your iPhone or iPad. There is no Peak server. You control backups and sharing. Optional features such as weather requests and Apple Health access use specific data described in the privacy policy.",
        link: { href: hrefFor("privacy"), label: "Read the privacy policy" },
        featured: true,
      },
      {
        id: "export",
        question: "Can I export my surf log?",
        answer:
          "Yes. You can export your sessions to JSON or CSV, or create a full backup that includes your photos and videos, whenever you want. Save a full backup to a Files destination you choose. Peak verifies it and lets you preview it before restoring. Save any unfinished draft first.",
        link: { href: hrefFor("backup") + "#csv", label: "Choose an export format" },
      },
      {
        id: "transfer",
        question: "How do I transfer Peak to a new iPhone?",
        answer: "On the old phone, save your draft, then choose Back Up Everything in Peak Settings. Keep the verified .peakbackup file somewhere the new phone can access. On the new phone, back up any existing log first, then choose Restore from Backup and review the preview before confirming.",
        link: { href: hrefFor("backup"), label: "Check what Merge and Replace All Data do" },
      },
      {
        id: "sync",
        question: "Does Peak automatically sync my iPhone and iPad?",
        answer: "No. Each device has its own local journal. You can move a snapshot of your library with a full backup in Files. Saving that file in a cloud folder does not keep the two journals in sync.",
        link: { href: hrefFor("backup") + "#save", label: "Verify a backup in Files" },
      },
      {
        id: "conditions-privacy",
        question: "What does Peak send when it fills in surf conditions?",
        answer:
          "Auto-fill Conditions sends the time window and pinned break coordinates to Open-Meteo. You can request a forecast for a pinned break or enable automatic forecast refresh in Settings. Automatic refresh is off by default. It never sends your name, notes, gear, buddies, or photos.",
      },
    ],
  },
  {
    title: "Apple Watch and Apple Health",
    items: [
      {
        id: "apple-watch",
        question: "Does Peak work with Apple Watch?",
        answer:
          "Yes, through Apple Health. Peak imports surfing workouts recorded on Apple Watch and, from the workout's GPS route, estimates your wave count, top speed, longest ride, and paddle distance on your iPhone. Record with a workout app on your Watch. Peak has no Watch companion, and its phone timer measures elapsed time.",
        link: { href: hrefFor("appleWatch"), label: "How Apple Watch surf tracking works" },
        featured: true,
      },
      {
        id: "wave-count",
        question: "How does Peak count waves?",
        answer:
          "Peak estimates waves from the GPS route of a surfing workout imported from Apple Health. Peak checks for sustained speed and a consistent direction on your iPhone. You can edit the estimate, and a later import preserves your correction.",
        link: { href: hrefFor("appleWatch") + "#wave-detection", label: "How gaps in GPS affect a wave count" },
      },
      {
        id: "missing-ride-estimates",
        question: "Why does my imported surfing workout have no wave count?",
        answer: "A workout can include a start time and duration without a usable GPS route. Peak needs route data to estimate waves. Check whether the recording app saved a route to Apple Health and whether Peak has permission to read it. You can still log the surf without estimates.",
        link: { href: hrefFor("appleWatch") + "#missing-route", label: "Troubleshoot a missing GPS route" },
      },
      {
        id: "health-write",
        question: "Can Peak save my surf sessions to Apple Health?",
        answer:
          "Yes, if you turn it on. Peak can save the sessions you log as surfing workouts in Apple Health. Apple Health is entirely optional, and access can be changed at any time in iPhone Settings.",
      },
    ],
  },
  {
    title: "Time and surf stats",
    items: [
      {
        id: "phone-timer",
        question: "Can my iPhone count waves with the Peak timer?",
        answer: "No. The timer measures elapsed time, including paddling and waiting. To estimate wave count and speed, Peak needs a surfing workout with a GPS route from Apple Health.",
        link: { href: hrefFor("features") + "#tracking", label: "Compare manual logs, timers and workouts" },
      },
      {
        id: "surf-days",
        question: "Why do I have more sessions than surf days?",
        answer: "Peak counts each surf as a session and each distinct calendar date as one surf day. Two surfs on Saturday and one on Sunday give you three sessions across two surf days.",
        link: { href: hrefFor("stats") + "#weekly-streak", label: "How weekly streaks work" },
      },
      {
        id: "average-duration",
        question: "Does a surf without a duration count as zero minutes?",
        answer: "No. Peak only averages sessions with recorded time. A 75-minute surf, a 45-minute surf and an untimed surf give you two recorded hours and a 60-minute average across the two timed sessions.",
        link: { href: hrefFor("stats"), label: "Try the surf stats calculator" },
      },
      {
        id: "ask-peak",
        question: "Does Ask Peak send my surf journal to an AI service?",
        answer: "No. Peak calculates session counts, board usage and recorded time from your saved records on the device. You can check the matching entries in History. Your journal stays out of cloud AI services.",
        link: { href: hrefFor("stats") + "#ask-peak", label: "See example questions for Ask Peak" },
      },
    ],
  },
  {
    title: "Surf conditions and gear",
    items: [
      {
        id: "forecast",
        question: "Does Peak include a surf forecast?",
        answer:
          "Peak can fetch a forecast for a pinned break. Best Window Today compares forecast hours with your rated surfs at that spot. It may look ahead to tomorrow or show conditions without a suggested time when there is too little evidence.",
        link: { href: hrefFor("windows"), label: "How Peak finds a surf window" },
        featured: true,
      },
      {
        id: "quiver",
        question: "Can I track my surfboards and wetsuits?",
        answer:
          "Yes. The Quiver keeps your boards, wetsuits, fins, leashes, and other gear, and Compare Boards uses rated, single-board surfs at the same spot. Filter by wave size or swell period and open the sessions behind each result. Peak withholds a recommendation when there is too little evidence.",
        featured: true,
      },
      {
        id: "board-minimum",
        question: "How many sessions do I need to compare two boards in Peak?",
        answer: "You need at least three rated, single-board surfs per board at the same spot. That means at least six sessions for two boards. Each session must also match your selected wave size and swell period filters. A close result may show no clear preference.",
        link: { href: hrefFor("boards"), label: "Try a comparison with sample sessions" },
      },
      {
        id: "widgets-siri",
        question: "Does Peak work with Siri, widgets, and the Lock Screen?",
        answer:
          "Yes. Peak has Home Screen and Lock Screen widgets for your week streak and last session, a Control Center button to start a session, Siri and Shortcuts actions to log, start, or end a session or ask when you last surfed, and a Live Activity on the Lock Screen and in the Dynamic Island.",
      },
    ],
  },
  {
    title: "About and support",
    items: [
      {
        id: "who-makes-peak",
        question: "Who makes Peak?",
        answer:
          `Enzo Sison started Peak as a senior project at Cal Poly San Luis Obispo in 2022. The app is made with Prism and listed on the App Store under ${APP_DEVELOPER}. It launched on iPhone in January 2026.`,
        link: { href: hrefFor("about"), label: "Read the story" },
      },
      {
        id: "support",
        question: "How do I get help with Peak?",
        answer: `Email ${SUPPORT_EMAIL}. Include your app version, iOS or iPadOS version, device model, and the steps that led to the issue so a real person can help quickly.`,
        link: { href: hrefFor("support"), label: "Visit support" },
      },
    ],
  },
];

export const allFaqItems: FaqItem[] = faqGroups.flatMap((group) => group.items);
export const featuredFaqItems: FaqItem[] = allFaqItems.filter((item) => item.featured);
