// اللوجو: حرف B مرسوم بخط واحد مفتوح من النص، والنقطة قمر جنبه
const mark = `<path d="M44 50H50a17 17 0 0 0 0-34H24V84H58a17 17 0 0 0 0-34"/><path d="M100 82h.01" stroke="#ff8a5c" stroke-width="19"/>`;
const word = `<path transform="translate(26)" d="M146 16H122a17 17 0 0 0 0 34h10a17 17 0 0 1 0 34H106M172 84V42M172 56a14 14 0 0 1 28 0V84M200 56a14 14 0 0 1 28 0V84M298 42V84M298 63a21 21 0 1 0-42 0 21 21 0 1 0 42 0M326 84V42M326 62a20 20 0 0 1 20-20M382 22V66a18 18 0 0 0 16 18M368 42h28"/>`;
const grad = id => `<linearGradient id="${id}" x1="10" y1="10" x2="80" y2="90" gradientUnits="userSpaceOnUse"><stop stop-color="#83f3c4"/><stop offset=".5" stop-color="#22b8ff"/><stop offset="1" stop-color="#4a5cff"/></linearGradient>`;
const g = (id, inner) => `<g fill="none" stroke="${id}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round">${inner}</g>`;
export const logo = (id, ink = 'currentColor') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="10 4 426 92" role="img" aria-label="B.Smart"><defs>${grad(id)}</defs>${g(`url(#${id})`, mark)}${g(ink, word)}</svg>`;
export const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs>${grad('g')}</defs><rect width="100" height="100" rx="24" fill="#1b1633"/><g transform="translate(10 16) scale(.67)">${g('url(#g)', mark)}</g></svg>`;
