import type { ContributionLevel } from "../types.js";

export interface Theme {
  readonly background: string;
  readonly surface: string;
  readonly grid: Readonly<Record<ContributionLevel, string>>;
  readonly snake: Readonly<Record<"head" | "body" | "inner" | "tail" | "direction", string>>;
  readonly text: Readonly<Record<"primary" | "secondary", string>>;
  readonly divider: string;
  readonly accentGold: string;
  readonly accentRed: string;
  readonly wavePattern: string;
}

export const themes = {
  light: {
    background: "#FFFFFF",
    surface: "#F5E8CD",
    grid: ["#E9E2D5", "#BDCFCA", "#70999B", "#38677A", "#153D52"],
    snake: { head: "#8F3024", body: "#C45132", inner: "#F5E8CD", tail: "#B47B32", direction: "#8F3024" },
    text: { primary: "#153348", secondary: "#846B50" },
    divider: "#D3C2A3",
    accentGold: "#B68B49",
    accentRed: "#B74732",
    wavePattern: "#7D9C9D",
  },
  dark: {
    background: "#0D1117",
    surface: "#102A3A",
    grid: ["#1B2E3B", "#365566", "#58878A", "#D69A50", "#FFD58A"],
    snake: { head: "#F4E7CB", body: "#E8B768", inner: "#172D3B", tail: "#B9573E", direction: "#F4E7CB" },
    text: { primary: "#F3E6CC", secondary: "#B8A88C" },
    divider: "#435561",
    accentGold: "#D9A65D",
    accentRed: "#B74732",
    wavePattern: "#547487",
  },
} as const satisfies Record<"light" | "dark", Theme>;

export const ANIMATION_TIMING = {
  stepDurationMs: 120,
  loopResetPauseMs: 1500,
  cellEatenFadeMs: 250,
} as const;
