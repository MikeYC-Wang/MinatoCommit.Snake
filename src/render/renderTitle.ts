import { GRID_MARGIN_PX } from "./layout.js";
import type { Theme } from "./theme.js";
import { SUBTITLE_PATH, TITLE_PATH } from "./titlePaths.js";

export function renderTitle(width: number, theme: Theme): string {
  const right = width - GRID_MARGIN_PX;
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="60" viewBox="0 0 ${width} 60">`,
    `<title>港の軌跡 — Contribution Snake</title>`,
    `<defs><pattern id="seigaiha" width="32" height="16" patternUnits="userSpaceOnUse">`,
    `<path d="M0 16a16 16 0 0 1 32 0M4 16a12 12 0 0 1 24 0M8 16a8 8 0 0 1 16 0M12 16a4 4 0 0 1 8 0" fill="none" stroke="${theme.wavePattern}" stroke-width="1.5"/>`,
    `</pattern></defs>`,
    `<g transform="translate(${GRID_MARGIN_PX} 10)" fill="none" stroke-linecap="round" stroke-linejoin="round">`,
    `<circle cx="20" cy="20" r="19" stroke="${theme.accentGold}"/>`,
    `<circle cx="28" cy="11" r="4" fill="${theme.accentRed}"/>`,
    `<g stroke="${theme.text.primary}" stroke-width="1.7">`,
    `<circle cx="18" cy="10" r="3"/>`,
    `<path d="M18 13v17M12 16h12M8 21q1 7 10 9 9-2 10-9M8 25v-4l4 2m12 0 4-2v4"/>`,
    `</g><path d="M11 33q4-2 8 0t9 0" stroke="${theme.accentGold}"/></g>`,
    `<path transform="translate(76 29)" fill="${theme.text.primary}" d="${TITLE_PATH}"/>`,
    `<path transform="translate(77 49)" fill="${theme.text.secondary}" d="${SUBTITLE_PATH}"/>`,
    `<path d="M273 32H${right}" stroke="${theme.divider}"/>`,
    `<path d="M273 32h42m${right - 315} 0h-32" stroke="${theme.accentGold}" stroke-width="2"/>`,
    `<rect x="${right - 96}" y="16" width="96" height="16" fill="url(#seigaiha)" opacity=".1"/>`,
    `</svg>`,
  ].join("\n");
}
