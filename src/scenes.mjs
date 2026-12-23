// محرك رسم أيزومتري صغير: كل المشاهد مبنية من نفس المكعبات ونفس اتجاه النور.
// M = true بيعكس المشهد كله عشان حركة النسخة الإنجليزي تمشي من الشمال لليمين.
const U = 32, C = .866, CX = 360, CY = 150;
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => '#' + hex(a).map((v, i) => Math.round(v + (hex(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');
const n = v => +v.toFixed(1);
const NIGHT = '#120e26', MINT = '#83f3c4', SKY = '#22b8ff', SUN = '#ff8a5c', VIO = '#8f9cff', WHITE = '#f4f7ff', DARK = '#2d2658';

function kit(M, id) {
  const P = (x, y, z = 0) => { if (M) [x, y] = [y, x]; return [n(CX + (x - y) * C * U), n(CY + (x + y) * .5 * U - z * U)]; };
  const poly = (pts, f, x = '') => `<path d="M${pts.map(p => p.join(' ')).join('L')}Z" fill="${f}" ${x}/>`;
  const line = (pts, s, w, x = '') => `<path d="M${pts.map(p => P(...p).join(' ')).join('L')}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const box = (x, y, z, w, d, h, c) => {
    const lit = mix(c, NIGHT, .16), dim = mix(c, NIGHT, .46), a = [P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)], b = [P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)];
    return poly(a, M ? dim : lit) + poly(b, M ? lit : dim) + poly([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], mix(c, '#ffffff', .22));
  };
  // محتوى مرسوم على وش: 'x' الوش اللي ناحية x، و'y' الوش اللي ناحية y، ونقطة الأصل في النص
  const face = (k, x, y, z, inner) => { const right = (k === 'x') !== M, [a, b] = P(x, y, z); return `<g transform="matrix(${C} ${right ? -.5 : .5} 0 1 ${a} ${b})">${inner}</g>`; };
  const flat = (x, y, z, r, c, o = 1) => { const [a, b] = P(x, y, z); return `<ellipse cx="${a}" cy="${b}" rx="${n(r * U * 1.22)}" ry="${n(r * U * .71)}" fill="${c}" opacity="${o}"/>`; };
  const cyl = (x, y, z, r, h, c) => { const [a, b] = P(x, y, z), rx = r * U * 1.22, ry = r * U * .71, H = h * U, g = `${id}c${c.slice(1)}`; defs.add(`<linearGradient id="${g}"><stop stop-color="${mix(c, NIGHT, .5)}"/><stop offset=".7" stop-color="${c}"/><stop offset="1" stop-color="${mix(c, NIGHT, .15)}"/></linearGradient>`); return `<path d="M${n(a - rx)} ${n(b - H)}V${b}a${n(rx)} ${n(ry)} 0 0 0 ${n(2 * rx)} 0V${n(b - H)}Z" fill="url(#${g})"/>` + flat(x, y, z + h, r, mix(c, '#ffffff', .25)); };
  const defs = new Set();
  const island = (c, N = 10) => {
    const gl = `${id}g`; defs.add(`<radialGradient id="${gl}"><stop stop-color="${c}" stop-opacity=".55"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`);
    const L = P(0, N), F = P(N, N), R = P(N, 0), up = M ? [R, L] : [L, R], rock = (p, dx, dy) => [n(p[0] + dx), n(p[1] + dy)], [l, r] = up, s = M ? -1 : 1;
    const c1 = '#3a3170', c2 = '#251e4b';
    let o = `<ellipse class="glow" cx="${CX}" cy="${CY + N * U * .5 + 60}" rx="350" ry="230" fill="url(#${gl})"/>`;
    // الصخر تحت الجزيرة
    o += poly([rock(l, 6, 14), rock(F, 0, 14), rock(F, -8, 128), rock(F, -52, 92), rock(F, -98, 112), rock(F, -150, 48), rock(F, -205, 34)].map(p => M ? p : p), M ? c2 : c2) + poly([rock(r, -6, 14), rock(F, 0, 14), rock(F, -8, 128), rock(F, 44, 84), rock(F, 84, 98), rock(F, 146, 36), rock(F, 200, 26)], c1);
    o += poly([rock(F, -8, 128), rock(F, -52, 92), rock(F, 0, 40)], '#1c1639') + poly([rock(F, -98, 112), rock(F, -150, 48), rock(F, -84, 40)], '#1c1639') + poly([rock(F, 84, 98), rock(F, 44, 84), rock(F, 92, 26)], '#4a4088');
    o += box(0, 0, -.45, N, N, .45, c) + poly([P(.18, .18), P(N - .18, .18), P(N - .18, N - .18), P(.18, N - .18)], DARK);
    for (let i = 1; i < N; i++) o += line([[i, .18], [i, N - .18]], '#40377a', 1) + line([[.18, i], [N - .18, i]], '#40377a', 1);
    return o;
  };
  const rocks = `<g class="bob r1">${poly([[70, 420], [104, 402], [128, 424], [112, 462], [82, 456]], '#3a3170') + poly([[70, 420], [104, 402], [98, 430], [82, 456]], '#4a4088')}</g><g class="bob r2">${poly([[610, 470], [640, 456], [662, 478], [640, 506]], '#3a3170') + poly([[610, 470], [640, 456], [636, 482], [640, 506]], '#4a4088')}</g>`;
  const wrap = (cls, label, inner, extra = '') => `<svg class="scene ${cls}" viewBox="20 0 680 630" role="img" aria-label="${label}"${extra}><defs>${[...defs].join('')}</defs>${rocks}<g class="hover">${inner}</g></svg>`;
  return { P, poly, line, box, face, flat, cyl, island, wrap };
}
const tick = (r, bg = MINT) => `<circle r="${r}" fill="${bg}"/><path d="M${-r * .45} 0l${r * .32} ${r * .38} ${r * .58}-${r * .74}" fill="none" stroke="${NIGHT}" stroke-width="${r * .26}" stroke-linecap="round" stroke-linejoin="round"/>`;
const txt = (t, x, y, s, f, a = 'middle', w = 700) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" fill="${f}" text-anchor="${a}">${t}</text>`;

export function factory(L, M) {
  const k = kit(M, 'fa'), { box, face, flat, line, poly, P } = k; let o = k.island(MINT);
  // شاشة المتابعة: السهم في اتجاه القراءة
  o += box(1.3, 3, 0, .5, .5, 1.2, '#4a4088') + box(1.3, 7.2, 0, .5, .5, 1.2, '#4a4088') + box(1.3, 2.1, 1.1, .35, 6.3, 3.7, '#1c1639');
  const W = 6.3 * U, H = 3.7 * U, ds = M ? -1 : 1;
  o += face('x', 1.65, 5.25, 2.95, `<rect x="${-W / 2 + 7}" y="${-H / 2 + 7}" width="${W - 14}" height="${H - 14}" rx="5" fill="#1d3fc4"/>${L.bars.map((t, i) => { const y = -30 + i * 31, x = M ? -4 : -88; return txt(t, ds * 88, y + 6, 17, '#fff', M ? 'start' : 'start', 500).replace('<text', `<text direction="${M ? 'ltr' : 'rtl'}"`) + `<rect x="${x}" y="${y - 6}" width="92" height="12" rx="6" fill="#4f6df5"/><rect class="bar m${i}" x="${x}" y="${y - 6}" width="92" height="12" rx="6" fill="${[MINT, SKY, SUN][i]}"/>`; }).join('')}`);
  // المكنة
  o += box(4.3, .3, 0, 3.4, 1.8, 3.1, SKY) + k.cyl(5.1, 1.1, 3.1, .38, 1.3, WHITE) + k.cyl(6.6, 1.1, 3.1, .38, .8, WHITE);
  for (const [x, z, c] of [[5.1, 4.7, 'p1'], [6.6, 4.2, 'p2']]) { const [a, b] = P(x, 1.1, z); o += `<circle class="puff ${c}" cx="${a}" cy="${b}" r="11" fill="#b9c4ff"/>`; }
  o += face('y', 6, 2.1, 1.35, `<rect x="-30" y="-24" width="60" height="38" rx="5" fill="${NIGHT}"/><rect x="-44" y="-42" width="88" height="8" rx="4" fill="${MINT}"/>`);
  o += face('x', 7.7, 1.2, 2, `<circle r="13" fill="${NIGHT}"/><circle class="lamp" r="7" fill="${SUN}"/>`);
  // السير
  o += box(5, 2.1, 0, 2, 7.6, .55, '#5a50a0') + poly([P(5.15, 2.1, .56), P(6.85, 2.1, .56), P(6.85, 9.7, .56), P(5.15, 9.7, .56)], NIGHT) + `<path class="belt" d="M${P(6, 2.3, .56).join(' ')}L${P(6, 9.6, .56).join(' ')}" stroke="#4a4088" stroke-width="38" stroke-dasharray="3 17" fill="none"/>`;
  // بوابة الفحص والقطع
  o += box(4.5, 4.7, 0, .45, .7, 2.7, MINT);
  for (let i = 0; i < 4; i++) o += `<g class="crate b${i}">${box(5.4, 1.9, .56, 1.2, 1.2, 1.1, SUN)}<g class="ok">${face('y', 6, 3.1, 1.1, tick(13))}</g></g>`;
  o += `<g class="beam">${poly([P(4.95, 5.05, 2.7), P(7.05, 5.05, 2.7), P(7.05, 5.05, .56), P(4.95, 5.05, .56)], MINT)}</g>` + box(7.05, 4.7, 0, .45, .7, 2.7, MINT) + box(4.5, 4.7, 2.7, 3, .7, .5, MINT);
  o += box(8, 7, 0, 1.5, 1.5, .2, WHITE) + box(8.1, 7.1, .2, 1.3, 1.3, 1.1, SUN) + face('y', 8.75, 8.4, .75, tick(12)) + box(8.2, 7.2, 1.3, 1.1, 1.1, .9, mix(SUN, '#ffffff', .15));
  o += face('x', 9.3, 7.75, 1.75, [[-9, -9], [3, -9], [-9, 3], [4, 4], [-1, -2]].map(([a, b]) => `<rect x="${a}" y="${b}" width="6" height="6" fill="${NIGHT}"/>`).join(''));
  return k.wrap('s-factory', L.aria, o);
}

export function arm(L, M) {
  const k = kit(M, 'ar'), { box, flat, line, poly, P } = k; let o = k.island(SKY);
  o += poly([P(5, 2, 0), P(5, 9.6, 0), P(5, 9.6, 5.8), P(5, 2, 5.8)], SKY, 'opacity=".09"');
  for (let i = 3; i < 10; i++) o += line([[5, i, 0], [5, i, 5.8]], SKY, 1, 'opacity=".3"'); for (let i = 1; i < 6; i++) o += line([[5, 2, i], [5, 9.6, i]], SKY, 1, 'opacity=".3"');
  o += box(1, 1, 0, 2, 1.2, 2.5, '#4a4088') + k.face('y', 2, 2.2, 1.6, `<rect x="-24" y="-20" width="48" height="34" rx="4" fill="#1d3fc4"/><path d="M-15 4l9-12 8 8 12-13" fill="none" stroke="${MINT}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`);
  o += box(4, 5.3, 0, 2, 3, .5, MINT) + `<path id="shade" fill="none" stroke="${NIGHT}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" opacity=".45"/>`;
  o += k.cyl(5, 2, 0, 1.05, .35, '#5a50a0') + k.cyl(5, 2, .35, .75, 1, WHITE);
  const [ox, oy] = P(5, 2, 0);
  o += `<path id="trail" fill="none" stroke="${SUN}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <g fill="none" stroke-linecap="round"><path id="l1" stroke="#b9c6f5" stroke-width="38"/><path id="l1h" stroke="${WHITE}" stroke-width="24"/><path id="l2" stroke="#4cc79a" stroke-width="28"/><path id="l2h" stroke="${MINT}" stroke-width="17"/></g>
  <g id="shoulder"><circle r="25" fill="${NIGHT}"/><circle r="11" fill="${SKY}"/></g><g id="elbow"><circle r="21" fill="${NIGHT}"/><circle r="9" fill="${SKY}"/></g>
  <g id="grip" tabindex="0" role="button" aria-label="${L.grip}"><circle r="46" fill="transparent"/><circle class="halo" r="36" fill="${SUN}" opacity=".3"/><circle r="19" fill="${SUN}"/><circle r="19" fill="none" stroke="#fff" stroke-width="3"/><path d="M-7 0H7M0-7V7" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`;
  return `<div class="teach">${k.wrap('s-arm', L.aria, o, ` id="arm" data-ox="${ox}" data-oy="${oy}" data-s="${M ? 1 : -1}"`).replace('role="img"', 'role="group"').replace('class="hover"', '')}<p id="armsay" role="status" data-idle="${L.idle}" data-rec="${L.rec}" data-done="${L.done}">${L.idle}</p></div>`;
}

export function accounts(L, M) {
  const k = kit(M, 'ac'), { box, face, line, P } = k; let o = k.island(SUN);
  const to = [[[7.1, 1.7], [7.1, 4], [2, 4], [2, 6]], [[7.1, 1.7], [7.1, 5], [5.1, 5], [5.1, 6]], [[7.1, 1.7], [7.1, 4.5], [8.2, 4.5], [8.2, 6]]];
  o += to.map((p, i) => line(p, '#5a50a0', 9) + line(p, [MINT, SKY, SUN][i], 5, `class="run u${i}"`)).join('');
  // الفاتورة
  o += `<g class="float">${box(5.2, 1.3, .5, 3.9, .22, 5.2, WHITE)}${face('y', 7.15, 1.52, 3.1, `<rect x="-62.4" y="-83.2" width="124.8" height="166.4" fill="#e9eeff"/><rect x="-62.4" y="-83.2" width="124.8" height="34" fill="#3159f0"/>${txt(L.invoice, 0, -59, 20, '#fff')}${[0, 1, 2].map(i => `<path class="ln n${i}" d="M${M ? -50 : 50} ${-28 + i * 23}h${(M ? 1 : -1) * [58, 44, 64][i]}" stroke="#1b1633" stroke-width="7" stroke-linecap="round"/><path d="M${M ? 50 : -50} ${-28 + i * 23}h${(M ? -1 : 1) * 16}" stroke="${SKY}" stroke-width="7" stroke-linecap="round"/>`).join('')}<path d="M-50 40H50" stroke="#c4cdf0" stroke-width="2"/><g transform="translate(${M ? 34 : -34} 61)"><g class="stamp">${tick(16)}</g></g><path d="M${M ? -50 : 50} 61h${M ? 46 : -46}" stroke="#1b1633" stroke-width="11" stroke-linecap="round"/>`)}</g>`;
  const pad = (x, c, t) => box(x, 6, 0, 2.9, 2.9, .95, c) + face('y', x + 1.45, 8.9, .47, txt(t, 0, 6, t.length > 8 ? 16 : 18, NIGHT));
  o += pad(.55, MINT, L.to[0]);
  for (const [x, y] of [[1.25, 6.9], [2.6, 6.9], [1.9, 7.9]]) { const [a, b] = P(x, y, 1.95); o += k.cyl(x, y, .95, .34, .75, '#3159f0') + `<circle cx="${a}" cy="${b - 3}" r="11" fill="${WHITE}"/>`; }
  o += pad(3.65, SKY, L.to[1]);
  for (let i = 0; i < 6; i++) o += `<g class="coin c${i}">${k.cyl(4.5, 7.5, .95 + i * .27, .5, .24, SUN)}</g>`; for (let i = 0; i < 3; i++) o += `<g class="coin c${i + 2}">${k.cyl(5.8, 7.5, .95 + i * .27, .5, .24, SUN)}</g>`;
  o += pad(6.75, VIO, L.to[2]) + box(7, 7.2, .95, 2.4, .2, 2, '#1c1639') + face('y', 8.2, 7.4, 1.95, `<rect x="-34" y="-28" width="68" height="55" rx="3" fill="#1d3fc4"/><path class="chart" pathLength="1" d="M${M ? '-26 12L-10 4 4 8 26-14' : '-26 18L-10 2 4 0 26-22'}" fill="none" stroke="${MINT}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`);
  return k.wrap('s-acc', L.aria, o);
}

export function consult(L, M) {
  const k = kit(M, 'co'), { box, face, P } = k; let o = k.island(VIO);
  const cs = ['#3159f0', SKY, '#5bd6e0', MINT, WHITE], order = [4, 3, 2, 1, 0];
  o += order.map(i => { const x = 7.3 - i * 1.55; return `<g class="blk k${i}">${box(x, 3.5, 0, 1.5, 3.2, .8 * (i + 1), cs[i])}<g class="stepok">${face('y', x + .75, 6.7, .8 * (i + 1) - .4, tick(8, '#fff'))}</g>${i === 4 ? (() => { const [a, b] = P(x + .75, 5.1, 4), [, t] = P(x + .75, 5.1, 6.6), s = M ? 1 : -1; return `<path d="M${a} ${b}V${t}" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path class="flag" d="M${a} ${t}q${s * 20}-10 ${s * 34} 0t${s * 26} 0v32q${s * -14} 8 ${s * -26} 0t${s * -34} 0Z" fill="${SUN}"/>`; })() : ''}</g>`; }).join('');
  o += [[1.2, 7.6, SUN], [3.1, 8.2, '#5a50a0'], [4.4, 7.7, SKY], [6.6, 8.3, '#5a50a0'], [8.3, 7.4, MINT]].map(([x, y, c]) => box(x, y, 0, .7, .7, .7, c)).join('');
  return k.wrap('s-con', L.aria, o);
}

export function stack(L, M) {
  const k = kit(M, 'st'), { box, face, P, line, poly } = k; let o = '';
  const plate = (z, c, t) => box(1, 1, z, 7, 7, .35, c) + poly([P(1.15, 1.15, z + .36), P(7.85, 1.15, z + .36), P(7.85, 7.85, z + .36), P(1.15, 7.85, z + .36)], DARK) + (() => { const q = M ? P(8, 1, z) : P(1, 8, z); return `<text direction="ltr" x="${q[0] - 18}" y="${q[1] + 8}" font-size="26" font-weight="700" fill="${c}" text-anchor="end">${t}</text>`; })();
  const beams = (a, b) => [[2, 7], [4.5, 7.2], [7, 7], [7, 2]].map(([x, y], i) => line([[x, y, a], [x, y, b]], '#6a7cff', 3, `class="rise u${i % 3}"`)).join('');
  o += plate(-4.5, SUN, L.t[0]) + box(2, 2, -4.14, 2, 2, 1.5, SKY) + box(4.8, 1.8, -4.14, 1.6, 4.6, .6, '#5a50a0') + box(5, 3, -3.54, 1.1, 1.1, .9, SUN) + box(5, 5, -3.54, 1.1, 1.1, .9, SUN) + box(2, 5.2, -4.14, 1.6, 1.6, .9, MINT) + beams(-4, -.6);
  o += plate(0, SKY, L.t[1]) + box(2, 1.7, .36, .3, 5, 2, '#1c1639') + face('x', 2.3, 4.2, 1.35, `<rect x="-72" y="-25" width="144" height="50" rx="4" fill="#1d3fc4"/>${[-54, -30, -6, 18, 42].map((x, i) => `<rect x="${x}" y="${[2, -8, -2, -14, -6][i]}" width="14" height="${[16, 26, 20, 32, 24][i]}" rx="2" fill="${[MINT, SKY, MINT, SUN, MINT][i]}"/>`).join('')}`) + box(4.3, 3, .36, 2.6, 2.6, .4, VIO) + beams(.4, 3.9);
  o += plate(4.5, MINT, L.t[2]) + box(2.2, 2.5, 4.86, 1.8, 4, .8, WHITE) + box(2.7, 3.4, 5.66, .2, 2.2, 1.3, '#1c1639') + face('x', 2.9, 4.5, 6.31, `<rect x="-31" y="-17" width="62" height="34" rx="2" fill="#3159f0"/><path d="M-20 8L-6-2 4 3 20-9" fill="none" stroke="${MINT}" stroke-width="4" stroke-linecap="round"/>`) + [0, 1, 2].map(i => box(5.5, 5.8 - i * 1.5, 4.86, .9, .9, .7 + i * .7, [SKY, VIO, SUN][i])).join('');
  return `<svg class="scene s-stack" viewBox="20 -75 590 690" role="img" aria-label="${L.aria}"><g class="hover">${o}</g></svg>`;
}
