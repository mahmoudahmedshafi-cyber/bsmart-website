{
const $ = s => document.querySelector(s), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const onScreen = (el, fn) => new IntersectionObserver(e => fn(e[0].isIntersecting)).observe(el);

// القائمة على الموبايل
const menu = $('#menu'), nav = $('#nav');
const setNav = on => { nav.classList.toggle('on', on); menu.setAttribute('aria-expanded', on); };
menu.onclick = () => setNav(!nav.classList.contains('on'));
nav.onclick = () => setNav(false);
addEventListener('keydown', e => e.key === 'Escape' && setNav(false));

// الطلب بيفتح واتساب برسالة جاهزة
const order = $('#order');
if (order) order.onsubmit = e => {
  e.preventDefault(); const d = new FormData(order);
  open('https://wa.me/201553687911?text=' + encodeURIComponent(`أهلًا B.Smart، أنا ${d.get('name').trim()}\nمحتاج: ${d.get('what')}\n${d.get('msg').trim()}`), '_blank', 'noopener');
};

// الكوكب: مرسوم بالكامل بالكود (WebGL)
const cv = $('#planet');
if (cv) {
  const hero = $('#hero'), sats = [...document.querySelectorAll('#orbit a')], gl = cv.getContext('webgl', { antialias: false });
  let W, H, cx, cy, R, u, live = true, raf = 0, slow = 0, q = 1, was = 0;
  const size = () => {
    W = hero.clientWidth; H = hero.clientHeight; const m = W <= 860;
    R = m ? Math.min(W * .36, 190) : Math.min(W * .19, H * .34); cx = m ? W * .5 : W * .26; cy = m ? H - R - 105 : H * .5;
    const d = Math.min(devicePixelRatio || 1, 1.5) * q; cv.width = W * d; cv.height = H * d; if (gl) gl.viewport(0, 0, cv.width, cv.height);
  };
  if (gl) {
    const fs = `precision highp float;uniform vec2 r;uniform vec3 p;uniform float t;uniform vec2 m;
float h(vec3 q){q=fract(q*.3183+.1);q*=17.;return fract(q.x*q.y*q.z*(q.x+q.y+q.z));}
float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float f(vec3 q){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(q);q=q*2.03+7.1;a*=.5;}return s;}
vec4 ring(vec2 q){q.y+=q.x*.32;float d=length(vec2(q.x,q.y*4.2));float b=smoothstep(1.38,1.42,d)*smoothstep(1.78,1.74,d);float g=.45+.55*n(vec3(d*26.,1.,1.));b*=mix(.35,.95,g)*(1.-.9*smoothstep(.02,.0,abs(d-1.6)-.02));return vec4(mix(vec3(.51,.95,.77),vec3(.29,.36,1.),smoothstep(1.4,1.75,d)),b);}
void main(){vec2 fc=gl_FragCoord.xy;vec2 q=(fc-p.xy)/p.z;float d=length(q);vec3 L=normalize(vec3(.75+m.x*.25,.55+m.y*.25,.42));
vec3 c=mix(vec3(.106,.086,.2),vec3(.13,.17,.42),exp(-d*.75));
vec2 g=fc/r.y*70.;vec2 id=floor(g);float s=h(vec3(id,3.));if(s>.93){vec2 o=fract(g)-.5;c+=smoothstep(.16,.0,length(o))*(.45+.55*sin(t*1.5+s*400.))*vec3(.8,.95,1.);}
float at=exp(-max(d-1.,0.)*9.);c+=at*vec3(.13,.72,1.)*(.25+.75*smoothstep(-.6,.9,dot(normalize(q),normalize(L.xy))));
vec4 rg=ring(q);bool front=q.y+q.x*.32<0.;
if(!front)c=mix(c,rg.rgb,rg.a);
if(d<1.){vec3 N=vec3(q,sqrt(1.-d*d));float a=t*.07,ca=cos(a),sa=sin(a);vec3 k=vec3(N.x,N.y*.95-N.z*.3,N.z*.95+N.y*.3);k=vec3(ca*k.x+sa*k.z,k.y,ca*k.z-sa*k.x);
float e=f(k*2.3+f(k*3.)*.8);float e2=f((k+L*.03)*2.3+f(k*3.)*.8);float df=dot(N,L);float day=smoothstep(-.12,.45,df);
vec3 land=mix(vec3(.1,.38,.86),vec3(.13,.72,1.),smoothstep(.35,.5,e));land=mix(land,vec3(.51,.95,.77),smoothstep(.5,.6,e));land=mix(land,vec3(1.,.54,.36),smoothstep(.62,.74,e));land*=1.+(e-e2)*5.*step(.5,e);
vec3 col=land*(.05+1.05*day)+vec3(.05,.045,.13)*(1.-day);
vec2 ll=vec2(atan(k.x,k.z)*14.,asin(clamp(k.y,-1.,1.))*16.);vec2 w=abs(fract(ll)-.5);float gr=smoothstep(.44,.5,max(w.x,w.y));float tw=step(.45,h(vec3(floor(ll),5.)));
float city=smoothstep(.12,.45,N.z)*(1.-smoothstep(-.3,.12,df))*smoothstep(.46,.54,e);col+=city*(gr*.35+tw*smoothstep(.22,.05,length(fract(ll)-.5)))*vec3(1.,.66,.42)*1.3;
float cl=smoothstep(.52,.72,f(k*3.6+vec3(t*.03,0.,4.)));col=mix(col,vec3(.93,1.,.98)*(.06+day),cl*.6);
col+=pow(1.-N.z,3.)*vec3(.13,.72,1.)*(.2+day);c=mix(c,col,smoothstep(1.,.99,d));}
if(front)c=mix(c,rg.rgb*.98,rg.a);gl_FragColor=vec4(c,1.);}`;
    const sh = (k, s) => { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); return x; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}')); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.bindAttribLocation(pr, 0, 'a'); gl.linkProgram(pr);
    // التجهيز في الخلفية عشان الصفحة ما تقفش، والكوكب يظهر أول ما يجهز
    const par = gl.getExtension('KHR_parallel_shader_compile');
    const ready = () => {
      if (par && !gl.isContextLost() && !gl.getProgramParameter(pr, par.COMPLETION_STATUS_KHR)) return setTimeout(ready, 60);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
      gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      u = Object.fromEntries(['r', 'p', 't', 'm'].map(k => [k, gl.getUniformLocation(pr, k)]));
      kick(); requestAnimationFrame(() => cv.classList.add('on'));
    };
    setTimeout(ready, 30);
  }
  let mx = 0, my = 0, tx = 0, ty = 0;
  size(); // لازم المقاس يتعرف قبل أول حركة ماوس
  hero.addEventListener('pointermove', e => { if (!W || !H) return; tx = e.clientX / W * 2 - 1; ty = 1 - e.clientY / H * 2; });
  const frame = ms => {
    raf = 0;
    // لو الجهاز ضعيف نقلل دقة الكوكب بدل ما الحركة تقطّع
    if (u && was && ms - was < 400) { slow = ms - was > 30 ? slow + 1 : Math.max(0, slow - 1); if (slow > 25 && q > .4) { q *= .7; slow = 0; size(); } } was = ms;
    const t = ms / 1000 + 20, z = 1 + Math.min(scrollY / (H || 1), 1) * .35; mx += (tx - mx) * .05; my += (ty - my) * .05;
    const px = cx + mx * 14, py = cy - my * 10, k = cv.width / W;
    if (u) { gl.uniform2f(u.r, cv.width, cv.height); gl.uniform3f(u.p, px * k, cv.height - py * k, R * z * k); gl.uniform1f(u.t, t); gl.uniform2f(u.m, mx * 2, my * 2); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    sats.forEach((a, i) => {
      const g = t * .16 + i * Math.PI / 2, ex = Math.cos(g) * R * 1.55 * z, ey = Math.sin(g) * R * .95 * z, w = a.offsetWidth, h = a.offsetHeight;
      const x = Math.max(8, Math.min((W <= 860 ? W - 8 : W * .5) - w, px + ex - w / 2)), y = py + ey - h / 2;
      a.style.transform = `translate(${x}px,${y}px)`; a.style.visibility = 'visible';
    });
    if (live && !calm) raf = requestAnimationFrame(frame);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  new ResizeObserver(() => { size(); kick(); }).observe(hero);
  onScreen(hero, v => { live = v; if (v) kick(); });
}

// الذراع: اسحب إيده، يسجل الحركة ويكررها
const svg = $('#arm');
if (svg) {
  const L1 = 190, L2 = 170, B = [460, 330], grip = $('#grip'), say = $('#armsay'), trail = $('#trail');
  let path = [], rec = null, i = 0, pos = [150, 330], live = true, raf = 0, last = 0;
  for (let k = 0; k < 160; k++) { const a = k / 160 * Math.PI * 2; path.push([205 + Math.cos(a) * 95, 235 + Math.sin(a * 2) * 62]); }
  const clamp = ([x, y]) => { y = Math.min(y, 350); let dx = x - B[0], dy = y - B[1], d = Math.hypot(dx, dy) || 1, k = Math.max(70, Math.min(L1 + L2 - 4, d)) / d; return [B[0] + dx * k, Math.min(B[1] + dy * k, 350)]; };
  const put = p => {
    pos = p; const dx = p[0] - B[0], dy = p[1] - B[1], d = Math.min(Math.hypot(dx, dy), L1 + L2 - .1);
    const a = Math.atan2(dy, dx) + Math.acos((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d)), ex = B[0] + L1 * Math.cos(a), ey = B[1] + L1 * Math.sin(a), b = Math.atan2(p[1] - ey, p[0] - ex), g = 180 / Math.PI;
    $('#l1').setAttribute('transform', `translate(${B}) rotate(${a * g})`); $('#l2').setAttribute('transform', `translate(${ex} ${ey}) rotate(${b * g})`);
    $('#elbow').setAttribute('transform', `translate(${ex} ${ey})`); grip.setAttribute('transform', `translate(${p})`);
  };
  const draw = a => trail.setAttribute('d', a.length ? 'M' + a.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L') : '');
  const at = e => { const m = svg.getScreenCTM().inverse(), p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m); return clamp([p.x, p.y]); };
  const start = () => { rec = [pos]; say.textContent = 'بيسجل… ارسم الحركة وسيبه.'; };
  const stop = () => { if (!rec) return; if (rec.length > 4) { path = [...rec, ...rec.slice().reverse()]; draw(rec); say.textContent = 'اتعلّمها، وبيكررها دلوقتي. تقدر تعلّمه حركة تانية.'; } else { draw(path); say.textContent = 'امسك الدايرة البرتقالي واسحبها عشان تعلّمه حركة.'; } i = 0; rec = null; kick(); };
  grip.onpointerdown = e => { grip.setPointerCapture(e.pointerId); start(); };
  grip.onpointermove = e => { if (rec) { const p = at(e), q = rec[rec.length - 1]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) > 2) { rec.push(p); put(p); draw(rec); } } };
  grip.onpointerup = grip.onpointercancel = stop;
  let key; grip.onkeydown = e => { const v = { ArrowUp: [0, -10], ArrowDown: [0, 10], ArrowLeft: [-10, 0], ArrowRight: [10, 0] }[e.key]; if (!v) return; e.preventDefault(); if (!rec) start(); const p = clamp([pos[0] + v[0], pos[1] + v[1]]); rec.push(p); put(p); draw(rec); clearTimeout(key); key = setTimeout(stop, 900); };
  const tick = ms => { raf = 0; if (!rec) { i = (i + Math.min(ms - last, 50) / 22) % path.length; put(path[Math.floor(i)]); } last = ms; if (live && !calm) raf = requestAnimationFrame(tick); };
  const kick = () => { if (!raf && !calm) raf = requestAnimationFrame(tick); };
  draw(path); put(path[20]); onScreen(svg, v => { live = v; if (v) kick(); });
}
}
