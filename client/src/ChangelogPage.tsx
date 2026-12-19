import { useEffect, useState } from "react";

import AppStoreLink from "@/components/AppStoreLink";
import { ChevronLink, PageHero, PageShell } from "@/components/Kit";
import { releases } from "@/content/releases";
import { APP_FIRST_RELEASED, formatLongDate } from "@/site";

const repoUrl = "https://github.com/enzo-prism/peak-ios";
const commitsApiUrl =
  "https://api.github.com/repos/enzo-prism/peak-ios/commits?sha=main&per_page=20";

type CommitEntry = {
  sha: string;
  shortSha: string;
  message: string;
  details: string;
  author: string;
  date: string | null;
  htmlUrl: string;
};

const commitTrailerPattern =
  /^(co-authored-by|signed-off-by|reviewed-by|tested-by|changelog:|change-id:|refs:|relates-to:|fixes:|closes:|reviewed-on:|pull-request:)/i;
const maxDetailsLength = 180;

const formatCommitDetails = (rawMessage: string) => {
  if (!rawMessage) {
    return "";
  }

  const normalized = rawMessage.replace(/\r\n/g, "\n").trim();
  const lines = normalized.split("\n");
  lines.shift();

  const body = lines.join("\n").trim();
  if (!body) {
    return "";
  }

  const paragraphs = body
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  for (const paragraph of paragraphs) {
    const cleaned = paragraph
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .filter((line) => !commitTrailerPattern.test(line))
      .join(" ");

    if (cleaned) {
      return cleaned.length > maxDetailsLength
        ? `${cleaned.slice(0, maxDetailsLength - 1).trimEnd()}…`
        : cleaned;
    }
  }

  return "";
};

const formatDateTime = (dateString: string | null) => {
  if (!dateString) {
    return "Date unavailable";
  }

  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) {
    return "Date unavailable";
  }

  const datePart = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const timePart = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });

  return `${datePart} · ${timePart}`;
};

function ChangelogPage() {
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [commits, setCommits] = useState<CommitEntry[]>([]);

  useEffect(() => {
    let isMounted = true;

    const loadCommits = async () => {
      try {
        const response = await fetch(commitsApiUrl, {
          headers: {
            Accept: "application/vnd.github+json",
          },
        });

        if (!response.ok) {
          throw new Error(`GitHub API error: ${response.status}`);
        }

        const data = (await response.json()) as Array<Record<string, any>>;
        if (!Array.isArray(data)) {
          throw new Error("Unexpected response format");
        }

        const mapped = data.map((item) => {
          const rawMessage = (item?.commit?.message ?? "").trim();
          const message = rawMessage.split("\n")[0]?.trim();
          const details = formatCommitDetails(rawMessage);
          const author =
            item?.commit?.author?.name ??
            item?.commit?.committer?.name ??
            "Unknown";
          const date =
            item?.commit?.author?.date ??
            item?.commit?.committer?.date ??
            null;
          const sha = item?.sha ?? "";
          const shortSha = sha ? sha.slice(0, 7) : "";

          return {
            sha,
            shortSha,
            message: message || "Update",
            details,
            author,
            date,
            htmlUrl: item?.html_url ?? repoUrl,
          } satisfies CommitEntry;
        });

        if (isMounted) {
          setCommits(mapped);
          setStatus("success");
        }
      } catch (error) {
        if (isMounted) {
          setStatus("error");
        }
      }
    };

    loadCommits();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <PageShell
      current="changelog"
      cta={<AppStoreLink location="changelog_header" />}
      stickyBar={<AppStoreLink location="changelog_sticky_bar" />}
    >
      <PageHero
        eyebrow="What’s New"
        title="What’s new in Peak."
        intro="Release notes for recent App Store versions, followed by the latest development activity."
      />

      <section aria-labelledby="release-notes-title" className="wrap" style={{ paddingBottom: 72 }}>
        <h2 id="release-notes-title" className="sr-only">
          Release notes
        </h2>
        {releases.map((release, index) => (
          <article
            key={release.version}
            id={`peak-${release.version.replace(/\./g, "-")}`}
            className="release"
            data-reveal
          >
            <div>
              <h3 className="t-title release-version">Peak {release.version}</h3>
              <p className="t-caption release-date">
                Released <time dateTime={release.released}>{formatLongDate(release.released)}</time>
              </p>
              {index === 0 && <span className="release-latest">Latest</span>}
            </div>
            <div>
              <p className="t-intro release-summary">{release.summary}</p>
              <div className="release-sections">
                {release.sections.map((section) => (
                  <div key={section.title}>
                    <h4 className="t-eyebrow">{section.title}</h4>
                    <ul className="t-body">
                      {section.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
        <p className="t-caption text-ink-2" style={{ margin: 0, paddingTop: 24, borderTop: "1px solid var(--hairline)" }}>
          Peak first launched on the App Store on{" "}
          <time dateTime={APP_FIRST_RELEASED}>{formatLongDate(APP_FIRST_RELEASED)}</time>.
        </p>
      </section>

      <section data-nosnippet="" aria-labelledby="development-log-title" className="section bg-paper-2">
        <div className="wrap">
          <h2 id="development-log-title" className="t-headline" style={{ margin: 0 }} data-reveal>
            Development log.
          </h2>
          <p className="t-intro text-ink-2" style={{ margin: "16px 0 0", maxWidth: 680 }} data-reveal>
            These commits can include work still in testing. Check the release notes above for features available on the App Store.
          </p>
          <div style={{ marginTop: 12 }} data-reveal>
            <ChevronLink href={repoUrl} external>
              View on GitHub
            </ChevronLink>
          </div>

          <div aria-live="polite">
            {status === "loading" && <p className="t-body text-ink-2" style={{ marginTop: 36 }}>Loading latest updates…</p>}
            {status === "error" && (
              <p className="t-body text-ink-2" style={{ marginTop: 36 }}>
                Unable to load updates. Try again in a bit.
              </p>
            )}
            {status === "success" && commits.length === 0 && (
              <p className="t-body text-ink-2" style={{ marginTop: 36 }}>No updates yet.</p>
            )}
            {status === "success" && commits.length > 0 && (
              <ul className="commits">
                {commits.map((commit) => (
                  <li key={commit.sha}>
                    <div>
                      <p className="t-eyebrow commit-title">{commit.message}</p>
                      {commit.details && <p className="t-body commit-details">{commit.details}</p>}
                      <p className="t-caption commit-meta">
                        {commit.author} · {formatDateTime(commit.date)} ·{" "}
                        <span className="commit-sha">{commit.shortSha || "unknown"}</span>
                      </p>
                    </div>
                    <ChevronLink href={commit.htmlUrl} external className="commit-link">
                      View commit
                    </ChevronLink>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

export default ChangelogPage;
