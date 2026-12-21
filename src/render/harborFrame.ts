import { inset, type Style } from "./harborStyle.js";

export function frame({ width, height, bronze }: Style) {
  const lines = [14,19].map(d =>
    `<rect x="${d}" y="${d}" width="${width-2*d}" height="${height-2*d}" stroke-width="${d===14?1.4:0.7}"/>`);
  const corners = [22,width-22].flatMap(x => [14,height-30].map(y =>
    `<path d="M${x} ${y}l8 8-8 8-8-8z" fill="${bronze}"/>`));
  return `<g fill="none" stroke="${bronze}">${lines.join("")}${corners.join("")}</g>`;
}

export function header(s: Style) {
  return `<g transform="translate(${s.anchor} 69) scale(${s.mobile ? 0.72 : 1})" fill="none" stroke="${s.bronze}" stroke-width="2">
<circle r="33"/><circle r="29" stroke-dasharray="1 4"/>
<path stroke-width="3" d="M0 -14v35M-13 -8h26M-21 4Q0 36 21 4M-21 13V4l9 3M21 13V4l-9 3"/>
<circle cy="-19" r="5"/></g>
<text x="${s.title}" y="68" font-size="${s.size}" font-weight="700" letter-spacing="3">港の軌跡</text>
<text x="${s.title+(s.mobile?0:1)}" y="94" font-size="15" fill="${s.subtitle}" letter-spacing="${s.mobile?1:3}">CONTRIBUTION SNAKE</text>
<g transform="translate(${s.seal} 72) rotate(-5)" fill="${s.sealInk}">
<g fill="none" stroke="${s.sealInk}">
<rect x="-23" y="-23" width="46" height="46" stroke-width="1.8"/>
<rect x="-20" y="-20" width="40" height="40" stroke-width=".7"/></g>
<text y="6" font-size="17" text-anchor="middle" font-weight="700" textLength="38" lengthAdjust="spacingAndGlyphs">Mike</text></g>
<path stroke="${s.bronze}" d="M${inset} 115H${s.width-inset}m0 4H${inset}"/>`;
}

export function footer(s: Style) {
  const end = s.width-inset;
  const chips = s.grid.map((color,i) =>
    `<rect x="${end-153+i*19}" y="-11" width="14" height="14" rx="2" fill="${color}"/>`);
  return `<g transform="translate(0 ${s.height-40})" font-size="13" letter-spacing="2">
<text x="${inset}">KEELUNG, TAIWAN</text>
<text x="${end-166}" text-anchor="end">LESS</text>${chips.join("")}
<text x="${end}" text-anchor="end">MORE</text></g>`;
}
