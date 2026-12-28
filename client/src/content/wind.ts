export const compass = [
  "N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE",
  "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW",
] as const;

// Inputs are compass indices, clockwise from north. Forecasts name the source.
export function readWind(facing: number, from: number) {
  const toward = (from + 8) % 16;
  const steps = Math.abs(toward - facing);
  const angle = Math.min(steps, 16 - steps) * 22.5;
  const label = angle === 0 ? "Offshore"
    : angle === 180 ? "Onshore"
    : angle === 90 ? "Cross-shore"
    : angle < 90 ? "Cross-offshore" : "Cross-onshore";
  const direction = angle === 90 ? "along the beach" : angle < 90 ? "out to sea" : "toward land";
  return { toward, angle, label, direction };
}
