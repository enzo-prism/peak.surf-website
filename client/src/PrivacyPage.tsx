import type { ReactNode } from "react";

import AppStoreLink from "@/components/AppStoreLink";
import { GradientLock } from "@/components/Icons";
import { PageShell } from "@/components/Kit";
import { SUPPORT_EMAIL } from "@/site";

const privacySections: { title: string; body: ReactNode }[] = [
  {
    title: "On-device data",
    body: (
      <p>
        Peak stores sessions, spots, gear, buddies, photos, videos, settings, your saved surf plan, and an unfinished
        draft locally using on-device storage. That data stays on your device unless you export a backup, share a
        session card, or choose an optional feature below.
      </p>
    ),
  },
  {
    title: "Auto-fill conditions",
    body: (
      <>
        <p>
          Auto-fill Conditions sends only the session time window and the surf break&apos;s pinned coordinates to the
          public Open-Meteo marine and weather APIs over HTTPS.
        </p>
        <p>
          Request conditions for a pinned break or enable automatic forecast refresh in Settings. Automatic refresh is
          off by default. These requests exclude notes, gear, photos, buddies, and Health data. Optional station tide
          predictions use NOAA station information, a confirmed station ID, and a date range.
        </p>
      </>
    ),
  },
  {
    title: "Location",
    body: (
      <p>
        Location is optional. If you use your location or pin a spot on the map, Peak uses it only to place that pin
        and enable conditions auto-fill for it. You can always log a name-only spot.
      </p>
    ),
  },
  {
    title: "Apple Health",
    body: (
      <>
        <p>
          If you enable Apple Health on iPhone, Peak can save logged surf sessions as surfing workouts. It can also read
          Apple Watch surf workouts, heart rate, active calories, and workout routes. Peak uses routes in memory for
          spot suggestions, ride estimates, and replay. Logbook records and backups store the workout ID. A separate
          setting enables local reminders for new workouts.
        </p>
        <p>
          Access is controlled by iOS and can be revoked in Settings. Peak does not upload Health data to a Peak server.
          There is no Peak server.
        </p>
      </>
    ),
  },
  {
    title: "Voice logging and search",
    body: (
      <p>
        If you choose to record a surf on a supported device, Peak transcribes it on-device. First use may download
        Apple’s speech assets. You review the transcript before saving it. Peak removes temporary audio after
        transcription or closing the review. Session search uses local records and, on supported systems, an on-device
        Spotlight index. Peak does not send journal entries or audio to an AI service.
      </p>
    ),
  },
  {
    title: "Photos and videos",
    body: (
      <p>
        Peak imports only the media you select in Photos or the supported Surf Memory picker. It stays on your device
        unless you export a full backup or share a session yourself.
      </p>
    ),
  },
  {
    title: "Backup and export",
    body: (
      <p>
        JSON and CSV contain records. Full backups include saved photos and videos. Save your draft first, then choose a
        destination in Files. Peak verifies the backup and lets you preview it before restoring. Peak does not encrypt
        exported files. A cloud storage provider you choose may sync the file.
      </p>
    ),
  },
  {
    title: "This website",
    body: (
      <>
        <p>
          The Peak app and this marketing website are separate. The app does not use analytics or tracking SDKs. This
          website uses anonymous, cookieless Vercel Web Analytics to understand aggregate page visits and App Store
          clicks. Analytics events do not include your journal data or other personal details.
        </p>
        <p>
          Website pages use system fonts and may request images from Cloudinary and public changelog data from GitHub.
          Those services receive standard web request information, but this website cannot access your Peak journal,
          Apple Health data, or saved media.
        </p>
      </>
    ),
  },
];

function PrivacyPage() {
  return (
    <PageShell
      current="privacy"
      cta={<AppStoreLink location="privacy_header" />}
      stickyBar={<AppStoreLink location="privacy_sticky_bar" />}
    >
      <header className="page-hero wrap is-center">
        <GradientLock className="privacy-glyph rise" />
        <h1 className="t-headline rise rise-1">Your surf history stays yours.</h1>
        <p className="t-intro rise rise-2">
          Peak is private by default. Your surf sessions live on your device. We do not require accounts, and the Peak
          app does not use analytics or tracking SDKs.
        </p>
        <p className="t-caption text-ink-2 rise rise-3" style={{ marginTop: 16 }}>
          Last updated November 30, 2026
        </p>
      </header>

      <div className="wrap" style={{ paddingBottom: 96 }}>
        <div className="prose t-body" style={{ marginInline: "auto" }}>
          {privacySections.map((section) => (
            <section key={section.title} aria-labelledby={slug(section.title)} data-reveal>
              <h2 id={slug(section.title)} className="t-card">
                {section.title}
              </h2>
              {section.body}
            </section>
          ))}
        </div>
      </div>

      <section className="section bg-paper-2" aria-labelledby="data-questions">
        <div className="wrap" style={{ textAlign: "center" }} data-reveal>
          <h2 id="data-questions" className="t-headline" style={{ margin: 0 }}>
            Questions about your data?
          </h2>
          <p className="t-intro text-ink-2" style={{ margin: "20px auto 0", maxWidth: 620 }}>
            If you email support, we use the device details or screenshots you choose to share only to respond. Policy
            changes will appear here and in the app.
          </p>
          <a className="button" style={{ marginTop: 32 }} href={`mailto:${SUPPORT_EMAIL}`}>
            Email support
          </a>
        </div>
      </section>
    </PageShell>
  );
}

function slug(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default PrivacyPage;
