// node build.mjs            => النسخة المنشورة (عربي في الأصل، وإنجليزي في en)
// node build.mjs --preview  => بتوضح أماكن البيانات الناقصة
import { writeFileSync as w, copyFileSync as cp, mkdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { logo, icon } from './src/logo.mjs'; import * as Scene from './src/scenes.mjs';
import { contact as c, site, order } from './src/content.mjs'; import ar from './src/ar.mjs'; import en from './src/en.mjs';
const preview = process.argv.includes('--preview');
const ver = createHash('sha1').update(readFileSync('src/style.css')).update(readFileSync('src/site.js')).digest('hex').slice(0, 8);
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const wa = t => `https://wa.me/${c.wa}?text=${encodeURIComponent(t)}`;
const waIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.6 14c-.2.7-1.4 1.3-2 1.4-.5.1-1.1.1-1.8-.1a15 15 0 0 1-6.3-5.6c-.7-1-1.1-2.1-1.1-3.1 0-1.1.6-1.7.8-1.9.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.8 2c.1.2 0 .3 0 .5l-.8 1c-.2.2-.2.4 0 .7a8 8 0 0 0 3.6 3.1c.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z"/></svg>`;
const arrow = `<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const btn = (t, txt, cls = '') => `<a class="btn ${cls}" href="${wa(t)}" target="_blank" rel="noopener">${waIcon}<span>${txt}</span></a>`;
const ticks = a => `<ul class="ticks">${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const faqs = a => `<div class="faq">${a.map(([q, r], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${r}</p></details>`).join('')}</div>`;

function build(T) {
  const M = T.dir === 'ltr', root = M ? '../' : '', out = M ? 'docs/en/' : 'docs/', url = site + (M ? 'en/' : '');
  const S = order.map(o => ({ ...o, ...T.s[o.id] })), scene = s => Scene[s.scene](s.art, M);
  const slot = (k, html) => c[k] ? `<li><span>${T.contact[k]}</span>${html || c[k]}</li>` : preview ? `<li class="todo"><span>${T.contact[k]}</span>${T.contact.todo}</li>` : '';
  const contacts = `<ul class="contacts"><li><span>${T.contact.phone}</span><a href="tel:+${c.wa}" dir="ltr">${c.phone}</a></li>${slot('email', `<a href="mailto:${c.email}">${c.email}</a>`)}${slot('address')}${slot('social')}</ul>`;
  const hash = ['services', 'how', 'about', 'contact'];
  const page = (file, title, desc, body, { base = '', color = '#22b8ff', solo = false } = {}) => {
    const f = file === 'index.html' ? '' : file, home = file === 'index.html' ? '' : 'index.html';
    w(out + file, `<!doctype html>
<html lang="${T.lang}" dir="${T.dir}" style="--c:${color}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${esc(desc)}"><meta name="theme-color" content="#1b1633">${base}
${solo ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url + f}"><link rel="alternate" hreflang="ar" href="${site + f}"><link rel="alternate" hreflang="en" href="${site}en/${f}"><link rel="alternate" hreflang="x-default" href="${site + f}">`}
<meta property="og:type" content="website"><meta property="og:site_name" content="B.Smart"><meta property="og:locale" content="${M ? 'en_US' : 'ar_EG'}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${site}assets/og${M ? '-en' : ''}.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="640"><meta property="og:url" content="${url + f}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${root}assets/icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alexandria:wght@400;500;700;800&display=swap">
<link rel="stylesheet" href="${root}assets/style.css?v=${ver}"><script src="${root}assets/site.js?v=${ver}" defer></script></head><body${file === 'index.html' ? ' class="home"' : ''}>
<a class="skip" href="#main">${T.ui.skip}</a>
<header class="top" id="top"><a class="brand" href="index.html" aria-label="${T.ui.home}">${logo('lg1')}</a>
<nav id="nav" aria-label="${T.ui.menu}">${T.nav.map((t, i) => `<a href="${home}#${hash[i]}">${t}</a>`).join('')}</nav>
<a class="lang" href="${M ? '../' : 'en/'}${solo ? 'index.html' : file}" lang="${T.other.lang}" hreflang="${T.other.lang}" aria-label="${T.other.full}">${T.other.label}</a>
${btn(T.hello, T.ui.wa, 'small')}<button id="menu" aria-expanded="false" aria-controls="nav" aria-label="${T.ui.menu}"><i></i><i></i></button></header>
<main id="main" tabindex="-1">${body}</main>
<footer><div class="wrap foot"><div>${logo('lg2')}<p>${T.foot}</p></div>
<nav aria-label="${T.ui.links}">${S.map(s => `<a href="${s.id}.html">${s.name}</a>`).join('')}</nav>${contacts}</div>
<div class="wrap copy"><span>© ${new Date().getFullYear()} B.Smart</span><button id="motion" data-pause="${T.ui.pause}" data-play="${T.ui.play}" hidden>${T.ui.pause}</button><a href="#top">${T.ui.top}</a></div></footer></body></html>`);
  };
  const F = T.form;
  const form = `<form id="order" class="order" novalidate data-wa="${c.wa}" data-tpl="${esc(F.tpl)}"><h3>${F.h}</h3>
<label for="o-name">${F.name}</label><input id="o-name" name="name" autocomplete="name" required aria-describedby="e-name"><p class="err" id="e-name" data-msg="${esc(F.needName)}"></p>
<label for="o-what">${F.what}</label><select id="o-what" name="what">${S.map(s => `<option>${s.name}</option>`).join('')}<option>${F.other}</option></select>
<label for="o-msg">${F.msg}</label><textarea id="o-msg" name="msg" rows="4" required aria-describedby="e-msg" placeholder="${esc(F.ph)}"></textarea><p class="err" id="e-msg" data-msg="${esc(F.needMsg)}"></p>
<button class="btn">${waIcon}<span>${F.send}</span></button><small>${F.note}</small></form>`;

  page('index.html', T.title, T.desc, `
<section class="hero" id="hero"><canvas id="planet" aria-hidden="true"></canvas>
<div class="herotext"><h1>${T.hero.h}</h1><p>${T.hero.p}</p><div class="row">${btn(T.hello, T.ui.order)}<a class="btn ghost" href="#services">${T.hero.see}</a></div></div>
<nav class="orbit" id="orbit" aria-label="${T.ui.links}">${S.map(s => `<a href="${s.id}.html" style="--c:${s.color}"><i></i><span>${s.name}</span></a>`).join('')}</nav></section>
<section class="worlds" id="services"><div class="wrap intro"><h2>${T.worlds.h}</h2><p class="big">${T.worlds.p}</p></div>
${S.map((s, i) => `<article class="world${i % 2 ? ' flip' : ''}" style="--c:${s.color}"><div class="wrap"><div class="stage">${scene(s)}</div><div class="say"><h3><a href="${s.id}.html">${s.name}</a></h3><p>${s.lead}</p>${ticks(s.points)}<div class="row"><a class="btn tint" href="${s.id}.html" aria-label="${T.ui.more}: ${s.name}"><span>${T.ui.more}</span>${arrow}</a>${btn(T.about1(s.ask), T.ui.ask, 'ghost')}</div></div></div></article>`).join('')}</section>
<section class="band ice how" id="how"><div class="wrap"><h2>${T.how.h}</h2><div class="route"><svg viewBox="0 0 1200 190" preserveAspectRatio="none" aria-hidden="true"><path class="rail" d="M12 150C132 150 132 40 252 40S372 150 492 150 612 40 732 40 852 150 972 150 1110 95 1190 50"/><path class="ride" pathLength="1" d="M12 150C132 150 132 40 252 40S372 150 492 150 612 40 732 40 852 150 972 150 1110 95 1190 50"/></svg><ol>${T.how.steps.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></div></div></section>
<section class="band about" id="about"><div class="wrap two"><div><h2>${T.about.h}</h2><p class="big">${T.about.p}</p></div><div class="stage">${Scene.stack(T.stack, M)}</div></div>
<div class="wrap beliefs">${T.about.beliefs.map(([h, p]) => `<div><h3>${h}</h3><p>${p}</p></div>`).join('')}</div></section>
<section class="band ice"><div class="wrap two"><div><h2>${T.faqH}</h2><p class="big">${T.faqP}</p>${btn(T.hello, T.ui.wa, 'dark')}</div>${faqs(T.faq)}</div></section>
<section class="band horizon" id="contact"><div class="wrap two"><div><h2>${T.contact.h}</h2><p class="big">${T.contact.p}</p>${contacts}</div>${form}</div></section>`);

  S.forEach((s, i) => { const nx = S[(i + 1) % S.length]; page(`${s.id}.html`, `${s.name} | B.Smart`, s.lead, `
<section class="phead"><div class="wrap"><div class="say"><p class="kind">${s.name}</p><h1>${s.title}</h1><p class="big">${s.lead}</p><div class="row">${btn(T.about1(s.ask), T.ui.order)}</div></div><div class="stage">${scene(s)}</div></div></section>
<section class="band ice"><div class="wrap"><h2>${s.detailH}</h2><dl class="detail">${s.detail.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></div></section>
<section class="band fit"><div class="wrap"><h2>${T.fitH}</h2><ul>${s.fit.map(x => `<li>${x}</li>`).join('')}</ul></div></section>
<section class="band ice"><div class="wrap two"><h2>${T.faq2}</h2>${faqs(s.faq)}</div></section>
<section class="band horizon end"><div class="wrap"><h2>${T.endH}</h2>${btn(T.fits(s.ask), T.endB)}<a class="next" href="${nx.id}.html" style="--c:${nx.color}"><span>${T.ui.next}</span><b>${nx.name}</b>${arrow}</a></div></section>`, { color: s.color }); });
  if (!M) page('404.html', 'الصفحة مش موجودة | B.Smart', 'الصفحة مش موجودة', `<section class="phead lost"><div class="wrap"><div class="say"><h1>الصفحة دي تاهت في الفضا</h1><p class="big">اللينك غلط أو الصفحة اتنقلت.</p><p class="big" lang="en" dir="ltr">This page is lost in space. The link is wrong or the page has moved.</p><div class="row"><a class="btn" href="index.html">ارجع للرئيسية</a><a class="btn ghost" href="en/index.html" lang="en">English home</a></div></div></div></section>`, { base: '<base href="/bsmart-website/">', solo: true });
}
mkdirSync('docs/en', { recursive: true }); mkdirSync('docs/assets', { recursive: true });
build(ar); build(en);
w('docs/assets/icon.svg', icon); w('docs/assets/logo-light.svg', logo('g', '#fff')); w('docs/assets/logo-dark.svg', logo('g', '#1b1633')); w('docs/.nojekyll', '');
cp('src/style.css', 'docs/assets/style.css'); cp('src/site.js', 'docs/assets/site.js');
w('docs/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['', 'en/'].flatMap(l => ['', ...order.map(o => o.id + '.html')].map(p => `<url><loc>${site + l + p}</loc></url>`)).join('')}</urlset>`);
