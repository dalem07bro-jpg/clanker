// Eigener Icon-Satz: dicke dunkle Kontur, zwei bis drei Lackfarben, ein Lichtstreifen.
// Gleicher Strich wie die Umrisse der 3D-Figuren. Raster 32 x 32.

const Y = '#f0b83a', R = '#cf4d30', S = '#aeb7ba', D = '#5b6468', B = '#4b8fb5', G = '#6fa544', W = '#f3e8cf', N = '#8c5f38', T = '#3fa79a';
const p = (d, f = 'none', x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
const c = (x, y, r, f = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const r = (x, y, w, h, f, rx = 1.5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}"/>`;
const hi = d => `<path d="${d}" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="2"/>`;
const sheep = wool => c(10, 14, 5.5, wool) + c(17, 11, 6, wool) + c(23, 15, 5.5, wool) + c(16, 18, 7, wool) + p('M11 24v4M20 24v4') + p('M5 14c0-3 2-4 4-4s4 2 4 5-1 6-4 6-4-4-4-7z', D);
const medal = (f, inner) => p('M9 3h5l3 8h-5zM23 3h-5l-3 8h5z', R) + c(16, 20, 9, f) + inner;

const I = {
  coin: c(16, 16, 12, Y) + c(16, 16, 7.5, '#d99a22') + p('M16 12.5v7M13.5 16h5') + hi('M8 12a9 9 0 0 1 5-4.5'),
  gem: p('M9 6h14l6 8-13 14L3 14z', T) + p('M3 14h26M11 14l5 14 5-14-3-8h-4z', '#66c9bb') + hi('M10 9l-2 3'),
  trophy: p('M9 7H4c0 6 2 8 6 9M23 7h5c0 6-2 8-6 9') + p('M9 4h14v9c0 5-3 8-7 8s-7-3-7-8z', Y) + p('M14 21h4v4h-4z', Y) + r(9, 25, 14, 4, N) + hi('M12.5 8v5'),
  star: p('M16 3l4 8.5 9 1.2-6.6 6.3 1.7 9.2L16 23.6l-8.1 4.6 1.7-9.2L3 12.7l9-1.2z', Y),
  chest: r(4, 14, 24, 14, N) + p('M4 14c0-6 3-9 7-9h10c4 0 7 3 7 9z', '#a8733f') + p('M10 5v23M22 5v23') + r(13, 12, 6, 7, Y),
  robot: p('M16 8V4') + c(16, 3.5, 1.8, R) + r(5, 8, 22, 18, B, 4) + r(8.5, 12, 15, 7, '#23282b', 3) + c(12.5, 15.5, 1.6, W) + c(19.5, 15.5, 1.6, W) + p('M11 23h10') + r(2, 13, 3, 7, Y) + r(27, 13, 3, 7, Y),
  list: r(6, 5, 20, 24, W, 2) + r(11, 2.5, 10, 5.5, S) + p('M10 14l2 2 3-4M10 22l2 2 3-4M18 14h4M18 22h4'),
  calendar: r(4, 6, 24, 22, W, 2) + p('M4 13h24V8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z', R) + p('M10 3v6M22 3v6') + r(13, 17, 6, 6, Y, 1),
  gear: p('M13.5 3h5l.8 3.6 2.6 1.1 3.2-2 3.4 3.5-2 3.1 1.1 2.7 3.4.8v4.6l-3.5.9-1.1 2.6 1.9 3.1-3.4 3.4-3.1-1.9-2.6 1-.8 3.5h-4.9l-.8-3.5-2.7-1.1-3 2-3.5-3.5 2-3-1.1-2.6L1.4 20v-4.8l3.4-.8 1.1-2.7-1.9-3 3.4-3.4 3 1.9 2.6-1.1z', S, 'transform="translate(1.2 .6) scale(.93)"') + c(16, 16.6, 4.5, '#23282b'),
  map: p('M3 7l8-3 10 3 8-3v21l-8 3-10-3-8 3z', W) + p('M11 4v21M21 7v21') + p('M6 20c4-6 6 0 9-5s4-3 6-5', 'none', 'stroke-dasharray="2.5 3"') + p('M23.5 10l3 3M26.5 10l-3 3', 'none', `style="stroke:${R}"`),
  storm: p('M4 5h24l-3 5H7z', S) + p('M8 12h17l-4 5H12z', S) + p('M12 19h11l-5 4h-5z', S) + p('M14 25h6l-6 5z', S) + hi('M9 7.5h9'),
  swords: p('M4 4l5 1 14 15-3 3L5 9z', S) + p('M28 4l-5 1L9 20l3 3L27 9z', S) + p('M5 19l8 8M27 19l-8 8', 'none', 'stroke-width="4"') + p('M8 24l-4 4M24 24l4 4', 'none', `style="stroke:${N};stroke-width:5"`),
  heart: p('M16 28C6 21 3 16 3 11.5 3 7.5 6 5 9.5 5c3 0 5 1.5 6.5 4 1.500-2.500 3.500-4 6.500-4C26 5 29 7.500 29 11.500 29 16 26 21 16 28z', R) + hi('M7 12c0-2 1-3 2.500-3'),
  power: p('M4 23c0-7 3-13 6-18l6 2-1 5-3-1-1 5c5-4 12-3 14 2 2 6-3 9-9 9H9c-3 0-5-1-5-4z', Y) + p('M11 16c2 0 4 1 5 3'),
  lock: p('M10 14v-4a6 6 0 0 1 12 0v4', 'none', `style="stroke:${S};stroke-width:4"`) + r(6, 14, 20, 15, D, 3) + c(16, 20, 2.2, '#23282b') + p('M16 21v4'),
  ram: p('M12 10C5 5 1 11 3 16s8 5 8 0-5-4-5-1M20 10c7-5 11 1 9 6s-8 5-8 0 5-4 5-1', Y) + p('M10 9h12l-1 12-5 8-5-8z', D) + p('M13 15l2 1M19 15l-2 1', 'none', `style="stroke:${W}"`),
  hammer: p('M14 12l4 0 0 18-4 0z', N) + r(4, 4, 21, 10, B, 2) + r(23, 3, 5, 12, Y, 1.5) + hi('M7.500 7h10'),
  shield: p('M16 3l11 4v8c0 7-5 11-11 14C10 26 5 22 5 15V7z', B) + p('M16 3v26C10 26 5 22 5 15V7z', '#76b2d1') + p('M16 10v10M12 14h8', 'none', `style="stroke:${Y};stroke-width:3.500"`),
  fist: r(2, 12, 7, 11, D) + p('M9 9c0-2 2-3 4-3h11c3 0 5 2 5 5v8c0 4-3 7-7 7h-9c-2 0-4-1-4-4z', R) + p('M15 6v7M20 6v7M25 7v6M15 13h14M9 17h9'),
  horn: p('M4 13h6l14-8v22L10 19H4z', Y) + p('M8 19l2 8h4l-2-7z', D) + p('M27 12c2 2 2 6 0 8'),
  prism: p('M16 4l11 21H5z', T) + p('M16 4v21H5z', '#7fd3c8') + p('M1 17l9-2M23 14l8-3M24 18h7'),
  wrench: p('M20 3c-5 1-8 6-6 11L3 25l4 4 11-11c5 2 10-1 11-6l-5 2-4-4z', S) + hi('M9 21l6-6'),
  bomb: c(14, 19, 10, '#3a4245') + p('M20 11l3-3c2-2 4-1 5 1') + p('M28 5v5M25.500 7.500h5', 'none', `style="stroke:${Y}"`) + hi('M8 17c0-2 1-4 3-5'),
  spikes: p('M16 2l3 7 7-3-3 7 7 3-7 3 3 7-7-3-3 7-3-7-7 3 3-7-7-3 7-3-3-7 7 3z', G) + c(16, 16, 4.500, D),
  target: c(16, 16, 13, W) + c(16, 16, 8.500, R) + c(16, 16, 3.500, W) + p('M16 0v6M16 26v6M0 16h6M26 16h6'),
  fog: p('M7 18c-4 0-5-7 1-8 1-6 10-7 12-1 6-1 8 9 2 9z', S) + p('M4 23h17M10 28h18'),
  fire: p('M17 2c1 6 9 9 9 17 0 6-4 10-10 10S6 25 6 19c0-4 2-6 4-9 1 2 2 3 3 4 2-3 4-7 4-12z', R) + p('M16 16c1 3 4 4 4 8 0 3-2 5-4 5s-4-2-4-5c0-3 3-4 4-8z', Y),
  bolt: p('M19 2L6 18h8l-3 12 15-18h-9z', Y),
  stun: c(16, 18, 10, W) + p('M11 15l4 4M15 15l-4 4M18 15l4 4M22 15l-4 4M12 24c2-2 6-2 8 0') + p('M5 6l3 3M16 3v3M27 6l-3 3', 'none', `style="stroke:${Y}"`),
  taunt: p('M4 5h24v17H16l-7 7v-7H4z', R) + p('M16 9v6M16 18v.500', 'none', `style="stroke:${W};stroke-width:3.500"`),
  up: p('M16 3l11 12h-6v13H11V15H5z', G),
  timer: r(13, 1.500, 6, 4, D) + c(16, 18, 11.500, W) + p('M16 18V10M16 18l5 3'),
  magnet: p('M5 4h8v13a3 3 0 0 0 6 0V4h8v13a11 11 0 0 1-22 0z', R) + p('M5 4h8v6H5zM19 4h8v6h-8z', W),
  blast: p('M16 1l3 8 8-4-4 8 8 3-8 3 4 8-8-4-3 8-3-8-8 4 4-8-8-3 8-3-4-8 8 4z', Y) + c(16, 16, 5, R),
  chain: r(2, 10, 14, 11, S, 5.500) + r(16, 10, 14, 11, S, 5.500) + r(6, 13.500, 6, 4, '#23282b', 2) + r(20, 13.500, 6, 4, '#23282b', 2) + r(11, 13.500, 10, 4, Y, 2),
  shears: p('M8 3l10 17-3 3L6 7zM24 3L14 20l3 3 9-16z', S) + c(10, 25, 4, R) + c(22, 25, 4, R),
  battery: r(12, 2, 8, 4, D) + r(7, 5, 18, 25, G, 3) + p('M17 10l-5 8h4l-1 7 6-9h-4z', Y),
  sheep: sheep(W), goldsheep: sheep(Y),
  bolthead: p('M10 4h12l6 12-6 12H10L4 16z', S) + c(16, 16, 5, D) + hi('M11 7h7'),
  bronze: medal('#c17f4a', p('M16 16v8')), silver: medal('#cfd6d8', p('M14 16v8M18 16v8')), goldmedal: medal(Y, p('M13 16v8M16 16v8M19 16v8')),
  platin: p('M16 2l12 7v14l-12 7-12-7V9z', '#9fc7cf') + c(16, 16, 5, W), diamond: p('M9 5h14l6 9-13 14L3 14z', B) + p('M3 14h26M11 14l5 14 5-14', '#7db7d6'),
  crown: p('M4 26L3 9l7 6 6-11 6 11 7-6-1 17z', Y) + c(16, 20, 2.500, R),
  check: p('M4 17l8 8L28 7', 'none', `style="stroke:#23282b;stroke-width:9"`) + p('M4 17l8 8L28 7', 'none', `style="stroke:${G};stroke-width:4.500"`),
  reload: p('M26 13A11 11 0 1 0 27 19', 'none', `style="stroke:#23282b;stroke-width:8"`) + p('M26 13A11 11 0 1 0 27 19', 'none', `style="stroke:${W};stroke-width:4"`) + p('M20 14h10V4z', W),
  duo: r(3, 7, 12, 14, B, 3) + r(17, 7, 12, 14, R, 3) + p('M7 12v2M11 12v2M21 12v2M25 12v2') + p('M5 27h8M19 27h8'),
  scrap: p('M8 10h16l-2 19H10z', D) + p('M5 9h22M12 9V5h8v4M13.500 14l.500 10M18.500 14l-.500 10'),
  hand: p('M12 30l-7-9c-2-3 1-5 3-3l3 3V5c0-3 5-3 5 0v9c1-2 4-2 5 0 1-1 4-1 4 1 2-1 4 0 4 2v6l-3 7z', W),
  phone: r(10, 3, 12, 22, D, 2) + r(12, 6, 8, 14, T, 1) + p('M5 22c2 5 6 7 11 7M16 26l3 3-3 3'),
  pause: r(7, 5, 6.500, 22, W) + r(18.500, 5, 6.500, 22, W),
};

export function ic(name) {
  return `<svg class="ico" viewBox="0 0 32 32" aria-hidden="true"><g stroke="#1d2123" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${I[name] || ''}</g></svg>`;
}
export const ICONS = Object.keys(I);
