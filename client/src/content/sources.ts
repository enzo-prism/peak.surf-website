import type { PageKey } from "../seo/routes";

// Pin citations to the reviewed release. Never point a shipped claim at main.
export const reviewedVersion = "3.7";
const sourceRoot = "https://github.com/enzo-prism/peak-ios/blob/ffa47803d73339ea03810c33217588b3e78f6f9f/Peak/";
const sources: Partial<Record<PageKey, [string, string][]>> = {
  journal: [["Logging a surf", "Views/Log/LogView.swift"]],
  boards: [["Board comparison rules", "Supporting/QuiverAdvisor.swift"]],
  windows: [["Matching forecast hours", "Supporting/WindowScorer.swift"]],
  appleWatch: [["Ride detection", "Supporting/WaveAnalyzer.swift"], ["Workout privacy", "Resources/Privacy.md"]],
  stats: [["Time, days and streaks", "Supporting/StatsCalculator.swift"]],
  backup: [["Restore behavior", "Supporting/BackupManager.swift"], ["Export formats", "Supporting/ExportFormat.swift"]],
};

export function sourcesFor(key: PageKey) {
  if (key === "wind") {
    return [
      { label: "Met Office beach forecasts", url: "https://weather.metoffice.gov.uk/guides/coast-and-sea/beach-and-tide-times" },
      { label: "WMO guide to measuring surface wind (PDF)", url: "https://www.weather.gov/media/epz/mesonet/CWOP-WMO8.pdf" },
    ];
  }
  return (sources[key] ?? []).map(([label, file]) => ({ label, url: sourceRoot + file }));
}
