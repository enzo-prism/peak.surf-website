import { useState } from "react";
import { AppStoreBadge } from "@/components/AppStoreBadge";
import AppStoreLink from "@/components/AppStoreLink";
import { SurfGuide } from "@/components/SurfGuide";
import { wind } from "@/content/guides";
import { compass, readWind } from "@/content/wind";

function Direction({ label, value, onChange }: {
  label: string;
  value: number;
  onChange: (index: number) => void;
}) {
  return (
    <label>
      {label}
      <select value={value} onChange={(event) => onChange(Number(event.target.value))}>
        {compass.map((point, index) => (
          <option key={point} value={index}>{point} · {index * 22.5}°</option>
        ))}
      </select>
    </label>
  );
}

function WindCalculator() {
  const [facing, setFacing] = useState(12);
  const [from, setFrom] = useState(4);
  const { toward, angle, label, direction } = readWind(facing, from);
  return (
    <figure className="guide-example">
      <figcaption>Surf wind calculator</figcaption>
      <div className="wind-fields">
        <Direction label="Beach faces" value={facing} onChange={setFacing} />
        <Direction label="Wind from" value={from} onChange={setFrom} />
      </div>
      <svg className="wind-map" aria-hidden="true" viewBox="-130 -106 260 212">
        <g transform={`rotate(${facing * 22.5})`}>
          <path d="M-77 0a77 77 0 0 1 154 0Z" fill="#b9e7ee" />
          <path d="M-77 0a77 77 0 0 0 154 0Z" fill="#f7e9ce" />
          <path d="M-77 0H77" stroke="white" strokeWidth="3" />
          {[-1, 1].map((side) => (
            <text key={side} y={side * 55} transform={`rotate(${-facing * 22.5} 0 ${side * 55})`}>
              {side === -1 ? "Sea" : "Land"}
            </text>
          ))}
        </g>
        <text y="-93">N</text><text x="94">E</text><text y="94">S</text><text x="-94">W</text>
        <path transform={`rotate(${toward * 22.5})`} d="M0 28V-28M-11-16L0-28L11-16"
          stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
      <div className="time-results" role="status" aria-atomic="true">
        <strong>{label}</strong>
        <p>Wind blows from {compass[from]} to {compass[toward]}, {direction}. The angle from straight offshore is {angle}°.</p>
      </div>
      <p className="t-caption">The arrow shows where the air goes. The example starts with an east wind at a west-facing beach.</p>
    </figure>
  );
}

export default function WindPage() {
  return (
    <SurfGuide
      guide={wind}
      cta={<AppStoreLink location="wind_header" />}
      stickyBar={<AppStoreLink location="wind_sticky_bar" />}
      badge={
        <AppStoreLink location="wind_footer_cta" data-download-cta className="app-badge-link">
          <AppStoreBadge />
        </AppStoreLink>
      }
    >
      <WindCalculator />
    </SurfGuide>
  );
}
