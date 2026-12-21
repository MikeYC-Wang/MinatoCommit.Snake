import type { Style } from "./harborStyle.js";

function definitions(s: Style) {
  return `<defs>
<pattern id="paper" width="47" height="31" patternUnits="userSpaceOnUse">
<path stroke="${s.paper}" d="M2 4l8 -1m20 6l13 1M8 14l3 2m9 9l16 -2M1 29h6M26 3h2"/></pattern>
<pattern id="scales" width="44" height="22" patternUnits="userSpaceOnUse">
<path fill="none" stroke="${s.wave}" stroke-width="2" d="M0 22a22 22 0 0 1 44 0M5 22a17 17 0 0 1 34 0M10 22a12 12 0 0 1 24 0M15 22a7 7 0 0 1 14 0"/></pattern>
<clipPath id="scene"><rect x="25" y="25" width="${s.width-50}" height="${s.height-50}"/></clipPath>
<linearGradient id="mist"><stop stop-color="white" stop-opacity="0"/><stop offset=".24" stop-color="white"/>
<stop offset=".82" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>
<mask id="fade"><rect width="100%" height="100%" fill="url(#mist)"/></mask>
<symbol id="house" viewBox="0 0 16 12"><path fill="${s.ship}" opacity=".58" d="M0 4L8 0 16 4H14V12H2V4Z"/>
<path fill="${s.lights}" class="windows" d="M4 6h2v2H4zm5 0h2v2H9z"/></symbol>
<style>
@keyframes shimmer {from{opacity:.15}to{opacity:.45}}
${s.night?".windows{animation:shimmer 6s -3s ease-in-out infinite alternate}":""}
</style></defs>`;
}

function sky(s: Style) {
  if (s.night) return Array.from({length:19}, (_,i) =>
    `<path transform="translate(${44+i*34} ${16+i*37%44})" fill="${s.paper}" opacity=".3"
      style="animation:shimmer ${4+i%6}s -${i*.5}s ease-in-out infinite alternate"
      d="${i%4?"M-1 -1h2v2h-2z":"M0 -4L1 -1 4 0 1 1 0 4-1 1-4 0-1-1Z"}"/>`).join("");
  return `<path stroke="${s.theme.text.primary}" opacity=".54" fill="none" stroke-width="1.8"
 d="M0 42q7-4 12 3q3-8 11-8m10-9q5-2 8 2q4-6 9-5m-32 32q4-3 8 1q3-5 8-5">
<animateTransform attributeName="transform" type="translate" values="80 2;340 -8;340 -8" keyTimes="0;.55;1" dur="27s" begin="-8s" repeatCount="indefinite"/>
<animate attributeName="opacity" values="0;.6;.6;0;0" keyTimes="0;.1;.4;.55;1" dur="27s" begin="-8s" repeatCount="indefinite"/></path>
<path stroke="${s.theme.surface}" stroke-width="4" stroke-linecap="round" d="M336 45h58m-20 6h73m-24-17h40"/>`;
}

function hills(s: Style) {
  const houses = Array.from({length:22}, (_,i) =>
    `<use xlink:href="#house" x="${438+i*10}" y="${71+i*13%16-Math.round(12*Math.sin(i/7))}" width="14" height="11"/>`);
  return `<g transform="${s.mobile?"translate(282 43) scale(.39 .68)":"translate(480 20)"}">
<ellipse cx="397" cy="41" rx="${s.mobile?32:22}" ry="${s.mobile?18.35:22}" fill="${s.sky}" opacity=".85"/>${sky(s)}
<g mask="url(#fade)">
<path fill="${s.far}" stroke="${s.near}" opacity=".25" d="M0 92L98 72 142 76 208 52 224 54 265 40 324 65 354 58 399 66 456 47 472 48 510 31 525 36 540 34 597 55 636 42 760 89V94H0Z"/>
<path fill="${s.near}" opacity=".22" d="M0 94L186 82 234 68 279 75 351 52 412 74 489 53 513 56 532 50 601 72 645 60 760 94Z"/>
<path fill="${s.ship}" opacity=".2" d="M375 94L451 78 498 70 557 59 605 66 653 79 760 89V94Z"/>
${houses.join("")}
<path stroke="${s.ship}" stroke-width="2" opacity=".8" fill="none" d="M262 92l8-26 8 26m-20-25h45l-33-11v27m25-16v12m6 13 7-19 7 19m-15-19h35l-27-9v19m21-10v9"/>
<path fill="${s.ship}" opacity=".55" d="M0 93l164-6 37 2 14-5h105l15 7h69l31-6 100-5 158 8 67 6H0Z"/>
</g>
<text x="518" y="55" text-anchor="middle" font-size="${s.mobile?22:14}" font-weight="700" letter-spacing="3" opacity=".76">KEELUNG</text>
</g>`;
}

function water(s: Style) {
  const reflection = Array.from({length:35}, (_,i) =>
    `M${i*43%770} ${i*17%36+3}h${9+i*23%47}`).join("");
  return `<g transform="translate(${s.width/2} ${s.height-(s.mobile?65:52)}) scale(${s.mobile ? 0.48 : 1}) translate(-410 0)">
<g mask="url(#fade)">
<path fill="url(#scales)" opacity=".13" d="M0 15h820v44H0z"/>
<path d="M0 9H820${reflection}" stroke="${s.wave}" opacity=".17">
<animateTransform attributeName="transform" type="translate" values="-3 0;3 0;-3 0" dur="11s" begin="-4s" repeatCount="indefinite"/></path>
<path d="M280 14h38m-29 4h18m-36 5h32m-16 4h18m-24 6h42M612 14h55m-48 6h23m-31 6h41" stroke="${s.night?s.lights:s.wave}" stroke-width="2">
<animate attributeName="opacity" values=".06;.18;.06" dur="9s" begin="-2s" repeatCount="indefinite"/></path>
</g>
<g transform="translate(270 12)" opacity=".77"><g>
<animateTransform attributeName="transform" type="translate" values="0 0;0 2;0 0" dur="6s" begin="-1s" repeatCount="indefinite"/>
<path stroke="${s.ship}" fill="${s.cabin}" d="M18 0v-9h17v9M26-9v-13l23 18M26-20L7-3"/>
<path fill="${s.ship}" d="M0-4Q32 1 65-6L54 3H6ZM15-11h23v3H15zm5 4h5v4h-5zm8 0h5v4h-5z"/></g></g>
<g transform="translate(632 9)">
${s.night?`<path fill="${s.lights}" opacity=".1" d="M0-22L-152-32V-7Z">
<animateTransform attributeName="transform" type="scale" values="1 1;0 1;-1 1;0 1;1 1" dur="21s" begin="-5s" repeatCount="indefinite"/></path>`:""}
<path fill="${s.near}" d="M-27 0l11-5h35l26 3h72v3H-27z"/>
<path fill="${s.sky}" d="M-7-4l3-16h8L7-4Z"/><path fill="${s.sealInk}" d="M-6-9l1-6H5l1 6ZM-7-19h14v2H-7zM-6-24l6-5 6 5Z"/>
<rect x="-4" y="-24" width="8" height="5" stroke="${s.ship}" fill="${s.lights}"/></g></g>`;
}

export function background(s: Style) {
  return `${definitions(s)}
<rect width="100%" height="100%" fill="${s.theme.surface}"/>
<rect width="100%" height="100%" fill="url(#paper)" opacity="${s.night ? 0.03 : 0.05}"/>
<g clip-path="url(#scene)">
<rect x="${s.width-230}" y="25" width="205" height="66" fill="url(#scales)" opacity="${s.night ? 0.1 : 0.08}"/>
${hills(s)}${water(s)}</g>`;
}
