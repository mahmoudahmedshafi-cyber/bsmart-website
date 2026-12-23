{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches, rtl = root.dir === 'rtl';
root.classList.add('js');
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { } } };

// إيقاف وتشغيل الحركة كلها، والاختيار بيتحفظ على جهاز الزائر
let calm = reduced || store.get('still') === '1';
const wake = [], onWake = f => wake.push(f), motion = $('#motion');
const setCalm = v => { calm = v; root.classList.toggle('still', v); motion.textContent = v ? motion.dataset.play : motion.dataset.pause; if (!v) wake.forEach(f => f()); };
if (!reduced) { motion.hidden = false; setCalm(calm); motion.onclick = () => { setCalm(!calm); store.set('still', calm ? '1' : '0'); }; }

// الرسومات اللي بره الشاشة بتنام عشان توفر البطارية
const naps = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('asleep', !e.isIntersecting)), { rootMargin: '120px' });
$$('.scene').forEach(s => naps.observe(s));

// الهيدر والقائمة
const top = $('.top'), menu = $('#menu'), nav = $('#nav');
const shade = () => top.classList.toggle('solid', scrollY > 24); shade(); addEventListener('scroll', shade, { passive: true });
const setNav = on => { nav.classList.toggle('on', on); menu.setAttribute('aria-expanded', on); };
menu.onclick = () => setNav(!nav.classList.contains('on'));
nav.onclick = () => setNav(false);
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('on')) { setNav(false); menu.focus(); } });
document.addEventListener('click', e => { if (!top.contains(e.target)) setNav(false); });
const links = new Map([...nav.children].filter(a => a.getAttribute('href')[0] === '#').map(a => [a.hash.slice(1), a]));
const spy = new IntersectionObserver(es => es.forEach(e => { const a = links.get(e.target.id); e.isIntersecting ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }), { rootMargin: '-45% 0px -54% 0px' });
links.forEach((_, id) => spy.observe(document.getElementById(id)));

// الطلب بيفتح واتساب برسالة جاهزة
const order = $('#order');
if (order) {
  const check = f => { const bad = !f.value.trim(), er = document.getElementById('e-' + f.name); f.setAttribute('aria-invalid', bad); er.textContent = bad ? er.dataset.msg : ''; return !bad; };
  const need = [order.elements.name, order.elements.msg];
  need.forEach(f => f.oninput = () => f.hasAttribute('aria-invalid') && check(f));
  order.onsubmit = e => {
    e.preventDefault(); const bad = need.filter(f => !check(f)); if (bad.length) return bad[0].focus();
    const d = new FormData(order), text = order.dataset.tpl.replace(/\{(\w+)\}/g, (_, k) => d.get(k).trim());
    open(`https://wa.me/${order.dataset.wa}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };
}

// الكوكب: مرسوم بالكامل بالكود (WebGL)
const cv = $('#planet');
if (cv) {
  const hero = $('#hero'), sats = $$('#orbit a'), gl = cv.getContext('webgl', { antialias: false });
  let W, H, cx, cy, R, u, live = true, raf = 0, slow = 0, q = 1, was = 0, born = 0, clock = 20, held = false;
  const size = () => {
    W = hero.clientWidth; H = hero.clientHeight; const m = W <= 900;
    R = m ? Math.min(W * .36, 190) : Math.min(W * .205, H * .35); cx = m ? W * .5 : W * (rtl ? .27 : .73); cy = m ? H - R - 115 : H * .52;
    const d = Math.min(devicePixelRatio || 1, 1.5) * q; cv.width = W * d; cv.height = H * d; if (gl) gl.viewport(0, 0, cv.width, cv.height);
  };
  if (gl) {
    const fs = `precision highp float;uniform vec2 r;uniform vec3 p;uniform float t;uniform vec2 m;uniform float s;
float h(vec3 q){q=fract(q*.3183+.1);q*=17.;return fract(q.x*q.y*q.z*(q.x+q.y+q.z));}
float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float f(vec3 q){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(q);q=q*2.03+7.1;a*=.5;}return s;}
vec4 ring(vec2 q){q.y+=q.x*.32;float d=length(vec2(q.x,q.y*4.2));float b=smoothstep(1.38,1.42,d)*smoothstep(1.78,1.74,d);float g=.45+.55*n(vec3(d*26.,1.,1.));b*=mix(.35,.95,g)*(1.-.9*smoothstep(.02,.0,abs(d-1.6)-.02));return vec4(mix(vec3(.51,.95,.77),vec3(.29,.36,1.),smoothstep(1.4,1.75,d)),b);}
void main(){vec2 fc=gl_FragCoord.xy;vec2 q=(fc-p.xy)/p.z;float d=length(q);vec2 o=vec2(q.x*s,q.y);vec3 L=normalize(vec3(.75+m.x*.25,.55+m.y*.25,.42));
vec3 c=mix(vec3(.106,.086,.2),vec3(.13,.17,.42),exp(-d*.75));
for(int k=0;k<2;k++){float z=k==0?70.:31.;vec2 g=fc/r.y*z;vec2 id=floor(g);float e=h(vec3(id,3.+float(k)));if(e>.94){vec2 v=fract(g)-.25-.5*vec2(h(vec3(id,9.)),h(vec3(id,12.)));c+=smoothstep(k==0?.15:.09,.0,length(v))*(.45+.55*sin(t*1.5+e*400.))*mix(vec3(.75,.92,1.),vec3(1.,.8,.7),step(.985,e));}}
float at=exp(-max(d-1.,0.)*9.);c+=at*vec3(.13,.72,1.)*(.25+.75*smoothstep(-.6,.9,dot(normalize(q),normalize(L.xy))));
vec4 rg=ring(o);bool front=o.y+o.x*.32<0.;if(!front)c=mix(c,rg.rgb,rg.a);
if(d<1.){vec3 N=vec3(q,sqrt(1.-d*d));float a=t*.07,ca=cos(a),sa=sin(a);vec3 k=vec3(N.x,N.y*.95-N.z*.3,N.z*.95+N.y*.3);k=vec3(ca*k.x+sa*k.z,k.y,ca*k.z-sa*k.x);
float w0=f(k*3.)*.8;float e=f(k*2.3+w0),e2=f((k+L*.03)*2.3+w0);float df=dot(N,L);float day=smoothstep(-.12,.45,df);
vec3 land=mix(vec3(.1,.38,.86),vec3(.13,.72,1.),smoothstep(.35,.5,e));land=mix(land,vec3(.51,.95,.77),smoothstep(.5,.6,e));land=mix(land,vec3(1.,.54,.36),smoothstep(.62,.74,e));land*=1.+(e-e2)*5.*step(.5,e);
vec3 col=land*(.05+1.05*day)+vec3(.05,.045,.13)*(1.-day);
vec2 ll=vec2(atan(k.x,k.z)*14.,asin(clamp(k.y,-1.,1.))*16.);vec2 w=abs(fract(ll)-.5);float gr=smoothstep(.44,.5,max(w.x,w.y));float tw=step(.45,h(vec3(floor(ll),5.)));
float city=smoothstep(.12,.45,N.z)*(1.-smoothstep(-.3,.12,df))*smoothstep(.46,.54,e);col+=city*(gr*.35+tw*smoothstep(.22,.05,length(fract(ll)-.5)))*vec3(1.,.66,.42)*1.3;
float cl=smoothstep(.52,.72,f(k*3.6+vec3(t*.03,0.,4.)));col=mix(col,vec3(.93,1.,.98)*(.06+day),cl*.6);
float sh=ring(vec2(o.x*1.02+.1,o.y+.22)).a*step(o.y+.22+o.x*.32,0.);col*=1.-.35*sh*day;
col+=pow(1.-N.z,3.)*vec3(.13,.72,1.)*(.2+day);c=mix(c,col,smoothstep(1.,.99,d));}
if(front)c=mix(c,rg.rgb*.98,rg.a);gl_FragColor=vec4(c,1.);}`;
    const sh = (k, s) => { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); return x; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}')); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.bindAttribLocation(pr, 0, 'a'); gl.linkProgram(pr);
    // التجهيز في الخلفية عشان الصفحة ما تقفش، والكوكب يظهر أول ما يجهز
    const par = gl.getExtension('KHR_parallel_shader_compile');
    const ready = () => {
      if (par && !gl.isContextLost() && !gl.getProgramParameter(pr, par.COMPLETION_STATUS_KHR)) return setTimeout(ready, 60);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return console.error('planet', gl.getProgramInfoLog(pr));
      gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      u = Object.fromEntries(['r', 'p', 't', 'm', 's'].map(k => [k, gl.getUniformLocation(pr, k)]));
      born = performance.now(); kick(); requestAnimationFrame(() => cv.classList.add('on'));
    };
    setTimeout(ready, 30);
  }
  let mx = 0, my = 0, tx = 0, ty = 0;
  size(); // لازم المقاس يتعرف قبل أول حركة ماوس
  hero.addEventListener('pointermove', e => { if (!W || !H) return; tx = e.clientX / W * 2 - 1; ty = 1 - e.clientY / H * 2; });
  // المدار بيقف لما الزائر يقرب من لينك عشان يعرف يدوس عليه
  const orbit = $('#orbit'); for (const [e, v] of [['pointerover', true], ['pointerout', false], ['focusin', true], ['focusout', false]]) orbit.addEventListener(e, () => held = v);
  const frame = ms => {
    raf = 0; const dt = was ? ms - was : 16;
    // لو الجهاز ضعيف نقلل دقة الكوكب بدل ما الحركة تقطّع
    if (u && !calm && dt < 400) { slow = dt > 30 ? slow + 1 : Math.max(0, slow - 1); if (slow > 25 && q > .4) { q *= .7; slow = 0; size(); } }
    was = ms; if (!held) clock += Math.min(dt, 60) / 1000;
    const inn = calm || !born ? 1 : 1 - Math.pow(1 - Math.min((ms - born) / 1600, 1), 4), z = (.8 + .2 * inn) * (1 + Math.min(scrollY / (H || 1), 1) * .4), t = ms / 1000 + 20;
    mx += (tx - mx) * .05; my += (ty - my) * .05;
    const px = cx + mx * 14, py = cy - my * 10, k = cv.width / W;
    if (u) { gl.uniform2f(u.r, cv.width, cv.height); gl.uniform3f(u.p, px * k, cv.height - py * k, R * z * k); gl.uniform1f(u.t, calm ? 20 : t); gl.uniform1f(u.s, rtl ? 1 : -1); gl.uniform2f(u.m, mx * 2, my * 2); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    const m = W <= 900, rows = W <= 1280, lo = m || rtl ? 8 : W * .5, hi = m || !rtl ? W - 8 : W * .5;
    // على الشاشات الضيقة كل اسم ليه صف لوحده عشان ما يركبوش على بعض
    sats.forEach((a, i) => {
      const g = clock * .16 + i * Math.PI / 2, w = a.offsetWidth, h = a.offsetHeight;
      const x = Math.max(lo, Math.min(hi - w, px + Math.cos(g) * R * 1.55 * z - w / 2)), y = Math.max(76, py + (rows ? (i - 1.5) * R * .56 + Math.sin(g) * 6 : Math.sin(g) * R * .95 * z) - h / 2);
      a.style.transform = `translate(${x}px,${y}px)`; a.style.visibility = 'visible';
    });
    if (live && !calm) raf = requestAnimationFrame(frame); else was = 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  onWake(kick);
  new ResizeObserver(() => { size(); kick(); }).observe(hero);
  new IntersectionObserver(e => { live = e[0].isIntersecting; if (live) kick(); }).observe(hero);
}

// الذراع: اسحب إيده، يسجل الحركة ويكررها. الحسابات في مستوى رأسي: a المسافة، z الارتفاع
const svg = $('#arm');
if (svg) {
  const U = 32, C = .866, L1 = 3.5, L2 = 3.2, Z0 = 1.6, ox = +svg.dataset.ox, oy = +svg.dataset.oy, s = +svg.dataset.s;
  const grip = $('#grip'), say = $('#armsay'), trail = $('#trail');
  const S = (a, z) => [(ox + s * a * C * U).toFixed(1), (oy + a * .5 * U - z * U).toFixed(1)];
  let path = [], rec = null, i = 0, pos, live = true, raf = 0, last = 0;
  for (let k = 0; k < 160; k++) { const g = k / 160 * Math.PI * 2; path.push([4.5 + Math.cos(g) * 1.5, 2.6 + Math.sin(g * 2) * 1.05]); }
  const clamp = ([a, z]) => { a = Math.max(.6, Math.min(7.3, a)); z = Math.max(.75, z); const da = a, dz = z - Z0, d = Math.hypot(da, dz) || 1, k = Math.max(1.2, Math.min(L1 + L2 - .05, d)) / d; return [da * k, Math.max(.75, Z0 + dz * k)]; };
  const put = p => {
    pos = p; const da = p[0], dz = p[1] - Z0, d = Math.min(Math.hypot(da, dz), L1 + L2 - .01), g = Math.atan2(dz, da) + Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))));
    const e = [L1 * Math.cos(g), Z0 + L1 * Math.sin(g)], A = S(0, Z0), B = S(...e), G = S(...p), set = (q, d) => $(q).setAttribute('d', d), up = (q, o) => [q[0] - 2, q[1] - o];
    set('#l1', `M${A}L${B}`); set('#l1h', `M${up(A, 5)}L${up(B, 5)}`); set('#l2', `M${B}L${G}`); set('#l2h', `M${up(B, 4)}L${up(G, 4)}`); set('#shade', `M${S(0, 0)}L${S(e[0], 0)}L${S(p[0], 0)}`);
    for (const [q, v] of [['#shoulder', A], ['#elbow', B], ['#grip', G]]) $(q).setAttribute('transform', `translate(${v})`);
  };
  const draw = a => trail.setAttribute('d', a.length ? 'M' + a.map(p => S(...p).join(' ')).join('L') : '');
  const at = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()), a = (p.x - ox) / (s * C * U); return clamp([a, (oy + a * .5 * U - p.y) / U]); };
  const start = () => { rec = [pos]; say.textContent = say.dataset.rec; };
  const stop = () => { if (!rec) return; if (rec.length > 4) { path = [...rec, ...rec.slice().reverse()]; draw(rec); say.textContent = say.dataset.done; } else { draw(path); say.textContent = say.dataset.idle; } i = 0; rec = null; kick(); };
  grip.onpointerdown = e => { grip.setPointerCapture(e.pointerId); start(); };
  grip.onpointermove = e => { if (rec) { const p = at(e), q = rec[rec.length - 1]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) > .05) { rec.push(p); put(p); draw(rec); } } };
  grip.onpointerup = grip.onpointercancel = stop;
  let key; grip.onkeydown = e => { const v = { ArrowUp: [0, .25], ArrowDown: [0, -.25], ArrowLeft: [-.25 * s, 0], ArrowRight: [.25 * s, 0] }[e.key]; if (!v) return; e.preventDefault(); if (!rec) start(); const p = clamp([pos[0] + v[0], pos[1] + v[1]]); rec.push(p); put(p); draw(rec); clearTimeout(key); key = setTimeout(stop, 900); };
  const tick = ms => { raf = 0; if (!rec) { i = (i + Math.min(ms - last, 50) / 22) % path.length; put(path[Math.floor(i)]); } last = ms; if (live && !calm) raf = requestAnimationFrame(tick); };
  const kick = () => { if (!raf && !calm) raf = requestAnimationFrame(tick); };
  onWake(kick); draw(path); put(path[50]); new IntersectionObserver(e => { live = e[0].isIntersecting; if (live) kick(); }).observe(svg);
}
}
