// اللوجو: حرف B بخط واحد مفتوح من النص، والنقطة قمر جنبه. الوصلات كلها ملساء من غير نتوءات.
const B = 'M43 50H50a17 17 0 0 0 0-34H33a9 9 0 0 0-9 9V75a9 9 0 0 0 9 9H58a17 17 0 0 0 0-34';
const smart = 'M148 16H122a17 17 0 0 0 0 34h10a17 17 0 0 1 0 34H105M173 84V57a14.5 14.5 0 0 1 29 0V84M202 57a14.5 14.5 0 0 1 29 0V84M301 84V63a20.7 20.7 0 1 0-20.7 20.700H301M327 84V63a20.5 20.5 0 0 1 20.5-20.500M383 22V68a16 16 0 0 0 16 16M368 42.500h31';
const grad = id => `<linearGradient id="${id}" x1="10" y1="10" x2="80" y2="90" gradientUnits="userSpaceOnUse"><stop stop-color="#83f3c4"/><stop offset=".5" stop-color="#22b8ff"/><stop offset="1" stop-color="#5a6cff"/></linearGradient>`;
const mark = id => `<path d="${B}" stroke="url(#${id})"/><circle class="moon" cx="100" cy="82" r="9.5" fill="#ff8a5c" stroke="none"/>`;
const wrap = x => `<g fill="none" stroke-width="14" stroke-linecap="round" stroke-linejoin="round">${x}</g>`;
export const logo = (id, ink = 'currentColor') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="14 6 422 88" aria-hidden="true"><defs>${grad(id)}</defs>${wrap(mark(id) + `<path transform="translate(26)" d="${smart}" stroke="${ink}"/>`)}</svg>`;
export const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs>${grad('g')}</defs><rect width="100" height="100" rx="24" fill="#1b1633"/><g transform="translate(8.5 16) scale(.67)">${wrap(mark('g'))}</g></svg>`;
