// node build.mjs            => النسخة المنشورة
// node build.mjs --preview  => بتوضح أماكن البيانات الناقصة
import { writeFileSync as w, copyFileSync as cp } from 'node:fs';
import { logo, icon } from './src/logo.mjs'; import * as S from './src/scenes.mjs';
import { contact as c, services, steps, faq } from './src/content.mjs';
const ver = Date.now().toString(36);
const preview = process.argv.includes('--preview'), site = 'https://mahmoudahmedshafi-cyber.github.io/bsmart-website/';
const wa = t => `https://wa.me/${c.wa}?text=${encodeURIComponent(t)}`;
const waIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.6 14c-.2.7-1.4 1.300-2 1.400-.5.1-1.100.1-1.800-.1a15 15 0 0 1-6.300-5.600c-.7-1-1.100-2.100-1.100-3.100 0-1.100.6-1.700.8-1.900.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.8 2c.1.200 0 .3 0 .5l-.8 1c-.2.2-.2.4 0 .7a8 8 0 0 0 3.600 3.100c.3.1.5.1.6-.1l.9-1.100c.2-.3.400-.2.700-.1l1.900.9c.3.1.5.200.5.300.1.2.1.700-.1 1.300Z"/></svg>`;
const btn = (t, txt, cls = '') => `<a class="btn ${cls}" href="${wa(t)}" target="_blank" rel="noopener">${waIcon}${txt}</a>`;
const list = a => `<ul class="ticks">${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const faqs = a => a.map(([q, r]) => `<details><summary>${q}</summary><p>${r}</p></details>`).join('');
const slot = (label, val, html) => val ? `<li><span>${label}</span>${html || val}</li>` : preview ? `<li class="todo"><span>${label}</span>ناقص: هيتضاف لما تبعته</li>` : '';
const contacts = `<ul class="contacts"><li><span>واتساب وموبايل</span><a href="tel:+${c.wa}" dir="ltr">${c.phone}</a></li>${slot('إيميل', c.email, `<a href="mailto:${c.email}">${c.email}</a>`)}${slot('العنوان', c.address)}${slot('السوشيال ميديا', c.social)}</ul>`;
const nav = [['index.html#services','الخدمات'],['index.html#how','بنشتغل إزاي'],['index.html#about','عن الشركة'],['index.html#contact','التواصل']];
const page = (file, title, desc, body, base = '') => w(`docs/${file}`, `<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}"><meta name="theme-color" content="#1b1633">${base}
<meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:image" content="${site}assets/og.png"><meta property="og:url" content="${site}${file === 'index.html' ? '' : file}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Alexandria:wght@400;500;700;800&display=swap">
<link rel="stylesheet" href="assets/style.css?v=${ver}"></head><body>
<a class="skip" href="#main">روح للمحتوى</a>
<header class="top"><a class="brand" href="index.html" aria-label="B.Smart، الصفحة الرئيسية">${logo('lg1')}</a>
<nav id="nav" aria-label="القائمة">${nav.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</nav>
${btn('أهلًا B.Smart، عندي استفسار', 'واتساب', 'small')}<button id="menu" aria-expanded="false" aria-controls="nav" aria-label="القائمة"><i></i><i></i></button></header>
<main id="main">${body}</main>
<footer class="band"><div class="wrap foot"><div>${logo('lg2')}<p>سوفت وير وأنظمة ذكية للمصانع والشركات.</p></div>
<nav aria-label="روابط الخدمات">${services.map(s => `<a href="${s.id}.html">${s.name}</a>`).join('')}</nav>${contacts}</div><p class="wrap copy">© ${new Date().getFullYear()} B.Smart</p></footer>
<script src="assets/site.js?v=${ver}" defer></script></body></html>`);

const form = `<form id="order" class="order"><h3>ابعت طلبك</h3>
<label for="o-name">اسمك</label><input id="o-name" name="name" autocomplete="name" required>
<label for="o-what">محتاج إيه؟</label><select id="o-what" name="what">${services.map(s => `<option>${s.name}</option>`).join('')}<option>حاجة تانية</option></select>
<label for="o-msg">احكي لنا باختصار</label><textarea id="o-msg" name="msg" rows="4" required placeholder="مثال: عندي مصنع فيه 6 ماكينات وعاوز أتابع التوقفات"></textarea>
<button class="btn">${waIcon}افتح واتساب بالرسالة</button><small>الرسالة هتتفتح جاهزة في واتساب، وإنت اللي بتدوس إرسال. الموقع مش بيحفظ أي بيانات.</small></form>`;

page('index.html', 'B.Smart | سوفت وير للمصانع والشركات', 'أنظمة إدارة مصانع، روبوتات صناعية، برامج محاسبة، واستشارات وتدريب. كلمنا على واتساب.', `
<section class="hero" id="hero"><canvas id="planet" aria-hidden="true"></canvas>
<div class="orbit" id="orbit">${services.map(s => `<a href="${s.id}.html"><i></i>${s.name}</a>`).join('')}</div>
<div class="wrap herotext"><h1>سوفت وير من كوكب تاني، لمصنعك وشركتك</h1><p>بنبني أنظمة إدارة مصانع، وروبوتات، وبرامج محاسبة، وندرّب فريقك عليها.</p>
<div class="row">${btn('أهلًا B.Smart، عاوز أعرف أكتر عن خدماتكم', 'اطلب على واتساب')}<a class="btn ghost" href="#services">شوف الخدمات</a></div></div>
<svg class="ground" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120V70C160 20 300 90 470 62S760 10 930 50s330 40 510-10V120Z" fill="#e8fbf5"/></svg></section>
<section class="band ice" id="services"><div class="wrap"><h2>أربع حاجات بنعملها</h2>
${services.map((s, i) => `<article class="svc ${i % 2 ? 'flip' : ''} ${s.id}"><div class="stage">${S[s.scene]}</div><div><h3><a href="${s.id}.html">${s.name}</a></h3><p>${s.lead}</p>${list(s.points)}<div class="row"><a class="btn dark" href="${s.id}.html">التفاصيل</a>${btn(`أهلًا B.Smart، مهتم بـ ${s.ask}`, 'اسأل عنها', 'line')}</div></div></article>`).join('')}</div></section>
<section class="band blue" id="how"><div class="wrap"><h2>من أول رسالة لحد ما النظام يشتغل</h2><ol class="path">${steps.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></div></section>
<section class="band night" id="about"><div class="wrap two"><div><h2>عن B.Smart</h2><p class="big">شركة سوفت وير بتربط الماكينة بالمكتب: اللي بيحصل في الورشة يوصل للإدارة والحسابات.</p></div>
<div class="belief"><h3>السهولة قبل الشكل</h3><p>العامل والمحاسب والمدير كل واحد يشوف اللي يخصه، بالعربي.</p><h3>البداية بحاجة صغيرة</h3><p>جزء واحد يشتغل ويثبت فايدته، وبعده نكمّل.</p><h3>الصراحة</h3><p>اللي لسه بيتطور بنقول إنه لسه بيتطور، واللي مش هيفيدك بنقولهولك.</p></div></div></section>
<section class="band ice"><div class="wrap two"><h2>أسئلة بتتسأل كتير</h2><div>${faqs(faq)}</div></div></section>
<section class="band sun" id="contact"><div class="wrap two"><div><h2>احكي لنا عن شغلك</h2><p class="big">أسرع طريقة هي واتساب.</p>${contacts}</div>${form}</div></section>`);

for (const s of services) page(`${s.id}.html`, `${s.name} | B.Smart`, s.lead, `
<section class="phead band night ${s.id}"><div class="wrap two"><div><h1>${s.title}</h1><p class="big">${s.lead}</p><div class="row">${btn(`أهلًا B.Smart، مهتم بـ ${s.ask}`, 'اطلب على واتساب')}</div></div><div class="stage">${S[s.scene]}</div></div></section>
<section class="band ice"><div class="wrap"><h2>${s.name}: بالتفصيل</h2><dl class="detail">${s.detail.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></div></section>
<section class="band blue"><div class="wrap two"><h2>مناسب لمين؟</h2>${list(s.fit)}</div></section>
<section class="band ice"><div class="wrap two"><h2>قبل ما تسأل</h2><div>${faqs(s.faq)}</div></div></section>
<section class="band sun"><div class="wrap end"><h2>عاوز تعرف ينفع لشغلك ولا لأ؟</h2>${btn(`أهلًا B.Smart، عاوز أعرف ${s.ask} ينفع لشغلي ولا لأ`, 'كلمنا على واتساب', 'dark')}</div></section>
<nav class="band night more" aria-label="باقي الخدمات"><div class="wrap">${services.filter(x => x !== s).map(x => `<a href="${x.id}.html">${x.name}</a>`).join('')}</div></nav>`);

page('404.html', 'الصفحة مش موجودة | B.Smart', 'الصفحة مش موجودة', `<section class="phead band night"><div class="wrap"><h1>الصفحة دي تاهت في الفضا</h1><p class="big">اللينك غلط أو الصفحة اتنقلت.</p><a class="btn" href="index.html">ارجع للرئيسية</a></div></section>`, '<base href="/bsmart-website/">');
w('docs/assets/icon.svg', icon); w('docs/assets/logo-light.svg', logo('g', '#fff')); w('docs/assets/logo-dark.svg', logo('g', '#1b1633')); w('docs/.nojekyll', '');
cp('src/style.css', 'docs/assets/style.css'); cp('src/site.js', 'docs/assets/site.js');
