import { AppStoreBadge } from "@/components/AppStoreBadge";
import AppStoreLink from "@/components/AppStoreLink";
import { SurfGuide } from "@/components/SurfGuide";
import { boards } from "@/content/guides";
import { useState } from "react";

const sizes = ["All sizes", "Waist high", "Shoulder high"] as const;
const examples = [
  { name: "Fish", waist: [5, 4, 5], shoulder: [2, 3, 2] },
  { name: "Shortboard", waist: [2, 2, 3], shoulder: [5, 5, 4] },
];

function BoardExample() {
  const [size, setSize] = useState<(typeof sizes)[number]>("All sizes");
  return (
    <figure className="guide-example">
      <figcaption>One break, twelve surfs</figcaption>
      <div className="example-filters" role="group" aria-label="Filter sample sessions by wave size">
        {sizes.map((value) => (
          <button type="button" key={value} aria-pressed={value === size} onClick={() => setSize(value)}>
            {value}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        {examples.map((board) => {
          const ratings =
            size === "All sizes"
              ? [...board.waist, ...board.shoulder]
              : size === "Waist high"
                ? board.waist
                : board.shoulder;
          const mean = ratings.reduce((sum, value) => sum + value, 0) / ratings.length;
          return (
            <div className="board-result" key={board.name}>
              <strong>
                {board.name}
                <span>{mean.toFixed(1)} / 5</span>
              </strong>
              <span className="rating" aria-hidden="true">
                <span style={{ width: `${mean * 20}%` }} />
              </span>
              <small>
                {ratings.length} session ratings · {ratings.join(", ")}
              </small>
            </div>
          );
        })}
      </div>
      <p className="t-caption">
        Fictional ratings at North Point. Each board had three waist-high sessions and three shoulder-high sessions.
      </p>
    </figure>
  );
}

export default function BoardsPage() {
  return (
    <SurfGuide
      guide={boards}
      cta={<AppStoreLink location="boards_header" />}
      stickyBar={<AppStoreLink location="boards_sticky_bar" />}
      badge={
        <AppStoreLink location="boards_footer_cta" data-download-cta className="app-badge-link">
          <AppStoreBadge />
        </AppStoreLink>
      }
    >
      <BoardExample />
    </SurfGuide>
  );
}
