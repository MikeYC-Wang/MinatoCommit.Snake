import { themes } from "./theme.js";

export const layouts = {
  desktop: { width: 1400, height: 390, gridY: 144, anchor: 80, title: 138, size: 34, seal: 1260 },
  mobile: { width: 640, height: 285, gridY: 134, anchor: 55, title: 93, size: 27, seal: 578 },
};
export const inset = 40;
export const font = "Georgia, Noto Serif TC, Noto Serif JP, Yu Mincho, serif";

export function harborStyle(mode: keyof typeof themes, mobile: boolean) {
  const night = mode === "dark";
  const theme = themes[mode];
  return {
    ...layouts[mobile ? "mobile" : "desktop"], night, mobile, theme,
    bronze: night ? "#C99C5B" : "#A37B43", paper: night ? "#D6C4A0" : "#A37B43",
    wave: night ? "#6D9E9C" : "#527F7E", subtitle: night ? "#E6A35B" : "#A83E29",
    sealInk: night ? "#BD4933" : "#A83D29", sky: night ? "#F3E6CC" : "#D86B43",
    far: night ? "#578A97" : "#A2B9AD", near: night ? "#38677A" : "#416A67",
    ship: night ? "#58878A" : "#254D62", cabin: night ? "#C9B994" : "#F3E1BA",
    lights: night ? "#FFD58A" : "#D69A50",
    grid: night ? ["#203C4B","#36596A","#56848B","#D69A50","#FFD58A"] as const
                : ["#E1D3B8","#ADBFAD","#729896","#416E78","#1E475B"] as const,
  };
}
export type Style = ReturnType<typeof harborStyle>;
