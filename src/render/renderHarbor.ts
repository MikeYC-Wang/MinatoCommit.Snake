import type { SolveSnakePathResult } from "../pathfinding/solveSnakePath.js";
import type { ContributionGrid } from "../types.js";
import { GRID_MARGIN_PX, svgDimensionsFor } from "./layout.js";
import { renderGrid } from "./renderGrid.js";
import { renderSnake } from "./renderSnake.js";
import { background } from "./harborScene.js";
import { frame, header, footer } from "./harborFrame.js";
import { font, inset, harborStyle } from "./harborStyle.js";

export function renderHarbor(grid: ContributionGrid, solution: SolveSnakePathResult,
  mode: "dark" | "light", mobile = false) {
  const s = harborStyle(mode, mobile);
  const { width, height } = svgDimensionsFor(grid);
  // Strip the legacy margin in local coordinates before scaling both layers.
  const scale = Math.min((s.width - 2 * inset) / (width - 2 * GRID_MARGIN_PX),
    (s.height - s.gridY - 72) / (height - 2 * GRID_MARGIN_PX));
  const x = (s.width - scale * (width - 2 * GRID_MARGIN_PX)) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
width="100%" viewBox="0 0 ${s.width} ${s.height}" preserveAspectRatio="xMidYMid meet"
font-family="${font}" fill="${s.theme.text.primary}" role="img" aria-labelledby="title">
<title id="title">港の軌跡 — Minato Contribution Snake</title>
${background(s)}
${header(s)}
<g transform="translate(${x} ${s.gridY}) scale(${scale}) translate(${-GRID_MARGIN_PX} ${-GRID_MARGIN_PX})">
${renderGrid(grid, solution.steps, { ...s.theme, grid: s.grid })}
${renderSnake(solution.steps, solution.bodyLength, s.theme)}
</g>
${footer(s)}
${frame(s)}
</svg>`;
}
