import { Fragment, useState } from "react";
import { AppStoreBadge } from "@/components/AppStoreBadge";
import AppStoreLink from "@/components/AppStoreLink";
import { SurfGuide } from "@/components/SurfGuide";
import { stats } from "@/content/guides";

const sample = [
  { id: 1, day: 1, minutes: "75" },
  { id: 2, day: 1, minutes: "" },
  { id: 3, day: 2, minutes: "45" },
];

function Calculator() {
  const [entries, setEntries] = useState(sample);
  const days = entries.map(({ day }) => day);
  const dayCount = new Set(days).size;
  const lastDay = Math.max(...days);
  const options = Array.from({ length: Math.max(lastDay, entries.length) }, (_, i) => i + 1);
  const invalid = entries.map(({ minutes }) =>
    minutes !== "" && (!/^\d+$/.test(minutes) || Number(minutes) < 1 || Number(minutes) > 1440),
  );
  const times = entries.map(({ minutes }) => Number(minutes)).filter((time, i) => !invalid[i] && time > 0);
  const total = times.reduce((sum, minutes) => sum + minutes, 0);
  const average = times.length ? Math.round(total / times.length) : null;
  const last = entries[entries.length - 1];

  return (
    <figure className="guide-example">
      <figcaption>Surf stats calculator</figcaption>
      <p className="t-caption" id="minutes-help">
        Try this fictional weekend or enter your own sessions. Use the same day for two surfs on one date.
        Leave unknown times blank. Nothing is saved.
      </p>
      <div className="duration-fields">
        <span>Surf day</span><span>Minutes</span><span />
        {entries.map(({ id, day, minutes }, i) => (
          <Fragment key={id}>
            <select
              aria-label={`Surf day for session ${i + 1}`}
              value={day}
              onChange={(event) => {
                const next = Number(event.target.value);
                setEntries(entries.map((entry) => entry.id === id ? { ...entry, day: next } : entry));
              }}
            >
              {options.map((number) => (
                <option key={number} value={number}>Day {number}</option>
              ))}
            </select>
            <input
              inputMode="numeric"
              aria-label={`Minutes for session ${i + 1}`}
              aria-describedby="minutes-help"
              placeholder="—"
              value={minutes}
              aria-invalid={invalid[i]}
              onChange={(event) => {
                const next = event.target.value;
                setEntries(entries.map((entry) => entry.id === id ? { ...entry, minutes: next } : entry));
              }}
            />
            <button
              type="button"
              aria-label={`Remove session ${i + 1}`}
              disabled={entries.length === 1}
              onClick={() => setEntries(entries.filter((entry) => entry.id !== id))}
            >
              ×
            </button>
          </Fragment>
        ))}
      </div>
      <div className="time-actions">
        <button type="button" className="link" onClick={() =>
          setEntries([...entries, { id: last.id + 1, day: lastDay + 1, minutes: "" }])
        }>+ Add session</button>
        <button type="button" className="link" onClick={() => setEntries(sample)}>Reset example</button>
      </div>
      <div className="time-results" role="status" aria-atomic="true">
        {invalid.includes(true) ? (
          <p>Use whole minutes from 1 to 1,440 or leave the field blank.</p>
        ) : (
          <>
            <strong>{times.length ? Math.floor(total / 60) + " h " + (total % 60) + " min" : "No time recorded"}</strong>
            <p>{entries.length} {entries.length === 1 ? "session" : "sessions"} · {dayCount} surf {dayCount === 1 ? "day" : "days"}</p>
            <p>{times.length} timed{average !== null && " · " + average + " min average"}</p>
          </>
        )}
      </div>
    </figure>
  );
}

export default function StatsPage() {
  return (
    <SurfGuide
      guide={stats}
      cta={<AppStoreLink location="stats_header" />}
      stickyBar={<AppStoreLink location="stats_sticky_bar" />}
      badge={
        <AppStoreLink location="stats_footer_cta" data-download-cta className="app-badge-link">
          <AppStoreBadge />
        </AppStoreLink>
      }
    >
      <Calculator />
    </SurfGuide>
  );
}
