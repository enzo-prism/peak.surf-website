// Optional artwork refresh on macOS (Helvetica Neue). Run from the repository
// after installing @napi-rs/canvas@1.2.1 with --no-save --package-lock=false.
// Commit the resulting JPEGs. Production builds do not need native dependencies.
import { mkdir, writeFile } from "node:fs/promises";
import { createCanvas, GlobalFonts, loadImage } from "@napi-rs/canvas";

import { cards } from "../client/src/seo/social.ts";
import { screens } from "../client/src/content/screens.ts";

if (!GlobalFonts.families.some(({ family }) => family === "Helvetica Neue")) {
  throw new Error("Use a Mac with Helvetica Neue to reproduce the cards.");
}

const cover = await loadImage("public/journal-swell.webp");
const mark = await loadImage("public/Transparent.png");
await mkdir("public/social", { recursive: true });
for (const [key, { screen, lines }] of Object.entries(cards)) {
  const canvas = createCanvas(1200, 630);
  const ctx = canvas.getContext("2d");
  const phone = await loadImage("public" + screens[screen].base + "-990.webp");
  ctx.drawImage(cover, 0, -85, 1200, 800);
  const tint = ctx.createLinearGradient(0, 0, 1200, 300);
  tint.addColorStop(0, "#031e20fa");
  tint.addColorStop(0.5, "#03282bdb");
  tint.addColorStop(1, "#05292e30");
  ctx.fillStyle = tint;
  ctx.fillRect(0, 0, 1200, 630);
  ctx.drawImage(mark, 65, 55, 84, 84);
  ctx.fillStyle = "white";
  ctx.font = 'bold 38px "Helvetica Neue"';
  ctx.fillText("Peak Surf", 160, 111);
  let size = 80;
  do {
    ctx.font = 'bold ' + size-- + 'px "Helvetica Neue"';
  } while (lines.some((line) => ctx.measureText(line).width > 665));
  lines.forEach((line, i) => ctx.fillText(line, 78, 304 + i * (size + 10)));
  ctx.fillStyle = "#b9f8e4";
  ctx.font = 'bold 29px "Helvetica Neue"';
  ctx.fillText("peaksurf.club", 80, 544);
  ctx.beginPath();
  ctx.roundRect(790, 65, 337, 732, 50);
  ctx.strokeStyle = "#8e9698";
  ctx.lineWidth = 24;
  ctx.stroke();
  ctx.strokeStyle = "#141819";
  ctx.lineWidth = 18;
  ctx.stroke();
  ctx.clip();
  ctx.drawImage(phone, 790, 65, 337, 732);
  await writeFile("public/social/" + key + ".jpg", canvas.toBuffer("image/jpeg", 90));
}
