#!/usr/bin/env node
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fetchContributions } from "./data/fetchContributions.js";
import { DEFAULT_SNAKE_BODY_LENGTH, solveSnakePath } from "./pathfinding/solveSnakePath.js";
import { svgDimensionsFor } from "./render/layout.js";
import { renderHarbor } from "./render/renderHarbor.js";
import { renderGrid } from "./render/renderGrid.js";
import { renderSnake } from "./render/renderSnake.js";
import { renderTitle } from "./render/renderTitle.js";
import { themes, type Theme } from "./render/theme.js";

const DEFAULT_OUTPUT_PATH = "dist/wolverine-snake.svg";

interface CliArgs {
  readonly username: string;
  readonly output: string;
  readonly bodyLength: number;
}

function parseArgs(argv: readonly string[]): CliArgs {
  let username: string | undefined;
  let output = DEFAULT_OUTPUT_PATH;
  let bodyLength = DEFAULT_SNAKE_BODY_LENGTH;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--username") {
      username = argv[i + 1];
      i += 1;
    } else if (arg === "--output") {
      output = argv[i + 1] ?? output;
      i += 1;
    } else if (arg === "--body-length") {
      const raw = argv[i + 1];
      bodyLength = raw ? Number(raw) : bodyLength;
      i += 1;
    }
  }

  username = username ?? process.env.GITHUB_REPOSITORY_OWNER;
  if (!username) {
    throw new Error(
      "Missing GitHub username: pass --username <login> or set GITHUB_REPOSITORY_OWNER.",
    );
  }
  if (!Number.isFinite(bodyLength) || bodyLength < 1) {
    throw new Error("--body-length must be a positive integer.");
  }

  return { username, output, bodyLength };
}

function renderSvgDocument(
  width: number,
  height: number,
  gridMarkup: string,
  snakeMarkup: string,
): string {
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`,
    gridMarkup,
    snakeMarkup,
    `</svg>`,
  ].join("\n");
}

async function main(): Promise<void> {
  const args = parseArgs(process.argv.slice(2));

  const githubToken = process.env.GITHUB_TOKEN;
  if (!githubToken) {
    throw new Error("GITHUB_TOKEN environment variable is required to query the GitHub GraphQL API.");
  }

  const grid = await fetchContributions({ username: args.username, githubToken });
  const solution = solveSnakePath(grid, { bodyLength: args.bodyLength });
  const { width, height } = svgDimensionsFor(grid);

  const render = (theme: Theme) => renderSvgDocument(
    width,
    height,
    renderGrid(grid, solution.steps, theme),
    renderSnake(solution.steps, solution.bodyLength, theme),
  );

  const directory = path.dirname(args.output);
  await mkdir(directory, { recursive: true });
  const dark = render(themes.dark);
  await writeFile(args.output, dark, "utf8");
  if (path.resolve(args.output) === path.resolve(DEFAULT_OUTPUT_PATH)) {
    for (const [mode, theme] of Object.entries(themes)) {
      for (const mobile of [false, true]) {
        const file = `contribution-harbor-${mode}${mobile ? "-mobile" : ""}.svg`;
        await writeFile(path.join(directory, file), renderHarbor(grid, solution, mode as keyof typeof themes, mobile), "utf8");
      }
      const snake = mode === "dark" ? dark : render(theme);
      await writeFile(path.join(directory, `contribution-snake-${mode}.svg`), snake, "utf8");
      await writeFile(path.join(directory, `contribution-title-${mode}.svg`), renderTitle(width, theme), "utf8");
    }
    console.log(`Wrote Minato light and dark harbors, titles and snakes to ${directory}.`);
  }

  console.log(
    `Wrote ${args.output} (${solution.eatenContributionCount}/${solution.totalContributedCells} ` +
      `contributed cells eaten, ${solution.steps.length} steps).`,
  );

  if (!solution.isFullyCovered) {
    const missed = solution.totalContributedCells - solution.eatenContributionCount;
    // The dead-end fallback's safety heuristic is empirically tuned, not
    // proven (see solveSnakePath.ts); on some board shapes the snake can
    // still box itself in before eating every contributed cell. Fail loudly
    // here rather than silently shipping an animation that quietly omits
    // some of the user's contributions.
    console.warn(
      `WARNING: solveSnakePath did not achieve full coverage: ${missed} of ` +
        `${solution.totalContributedCells} contributed cell(s) were never eaten ` +
        "(the snake became boxed in). The generated SVG is still usable but " +
        "understates this user's contributions. See docs/tech-stack.md section 3 " +
        "(\"risk and unverified items\") and solveSnakePath.test.ts's " +
        "\"known limitation\" cases.",
    );
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
