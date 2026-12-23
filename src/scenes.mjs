// المشاهد المتحركة (SVG) لكل خدمة
const box = i => `<g class="box b${i}"><rect x="-26" y="-44" width="52" height="44" rx="5" fill="#ff8a5c"/><path d="M-26-30h52" stroke="#d9623a" stroke-width="4"/><g class="ok"><circle cy="-22" r="15" fill="#83f3c4"/><path d="M-7-22l5 6 9-11" fill="none" stroke="#1b1633" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
const gear = (x, y, r, c, cls) => `<g transform="translate(${x} ${y})"><g class="${cls}">${[0,45,90,135].map(a => `<rect x="${-r*.18}" y="${-r}" width="${r*.36}" height="${2*r}" rx="4" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="${r*.76}" fill="${c}"/><circle r="${r*.3}" fill="#1b1633"/></g></g>`;
export const factory = `<svg class="scene s-factory" viewBox="0 0 640 440" role="img" aria-label="رسم متحرك: خط إنتاج بيعدي على بوابة فحص، وكل قطعة سليمة بتاخد علامة صح، والبيانات بتظهر على الشاشة">
<path d="M0 150 90 90v60l90-60v60l90-60v60l90-60v60H640V440H0Z" fill="#2b2452"/><path d="M430 150V30h34v120M490 150V60h34v90" fill="#2b2452"/>
<circle class="puff p1" cx="447" cy="24" r="12" fill="#4a4180"/><circle class="puff p2" cx="507" cy="52" r="10" fill="#4a4180"/>
<g><rect x="40" y="176" width="210" height="136" rx="12" fill="#120e26"/><rect x="52" y="188" width="186" height="112" rx="6" fill="#1f3fae"/>
${['التشغيل','الجودة','الصيانة'].map((t,i)=>`<text x="226" y="${214+i*32}" fill="#fff" font-size="15" text-anchor="start" direction="rtl">${t}</text><rect x="64" y="${204+i*32}" width="86" height="10" rx="5" fill="#3159f0"/><rect class="bar m${i}" x="64" y="${204+i*32}" width="86" height="10" rx="5" fill="${['#83f3c4','#22b8ff','#ff8a5c'][i]}"/>`).join('')}</g>
${gear(560,214,40,'#22b8ff','spin')}${gear(502,262,28,'#4a5cff','spin rev')}
<path d="M290 366V206q0-14 14-14h52q14 0 14 14v160h-22V214h-36v152Z" fill="#83f3c4"/><path class="beam" d="M314 214h32l10 146h-52Z" fill="#83f3c4"/>
${[0,1,2,3].map(box).join('')}
<rect y="366" width="640" height="26" fill="#120e26"/><path class="belt" d="M-40 372H680" stroke="#4a4180" stroke-width="5" stroke-dasharray="20 20"/>
${[60,190,320,450,580].map(x=>`<circle cx="${x}" cy="400" r="17" fill="#22b8ff"/><circle cx="${x}" cy="400" r="6" fill="#120e26"/>`).join('')}</svg>`;
export const arm = `<div class="teach"><svg class="scene" id="arm" viewBox="0 0 640 440" role="group" aria-label="ذراع روبوتي تفاعلي">
<path d="M0 392H640V440H0Z" fill="#120e26"/><rect x="60" y="372" width="190" height="20" rx="4" fill="#83f3c4"/>
<path id="trail" fill="none" stroke="#ff8a5c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M400 392l22-56h76l22 56Z" fill="#fff"/><path d="M460 336h38l22 56h-60Z" fill="#cfdcff"/>
<g id="l1"><path d="M0-24H190a18 18 0 0 1 0 36H0Z" fill="#fff"/><path d="M0 0H190v12H0Z" fill="#cfdcff"/></g>
<g id="l2"><path d="M0-17H170a11 11 0 0 1 0 24H0Z" fill="#83f3c4"/><path d="M0 0H170v7H0Z" fill="#4fd0a0"/></g>
<circle cx="460" cy="330" r="33" fill="#1b1633"/><circle cx="460" cy="330" r="12" fill="#22b8ff"/>
<g id="elbow"><circle r="25" fill="#1b1633"/><circle r="9" fill="#22b8ff"/></g>
<g id="grip" tabindex="0" role="button" aria-label="إيد الذراع: اسحبها بالماوس أو بصباعك، أو حرّكها بالأسهم"><circle class="halo" r="38" fill="#ff8a5c" opacity=".28"/><circle r="20" fill="#ff8a5c"/><circle r="7" fill="#1b1633"/></g></svg>
<p id="armsay" aria-live="polite">الذراع بيكرر حركة متسجلة. امسك الدايرة البرتقالي وارسم حركة جديدة.</p></div>`;
export const accounts = `<svg class="scene s-acc" viewBox="0 0 640 440" role="img" aria-label="رسم متحرك: فاتورة واحدة بتتسجل مرة، وبياناتها توصل لحساب العميل والمبيعات ولوحة المتابعة">
<g fill="none" stroke="#4a4180" stroke-width="5"><path d="M390 220C300 220 330 80 210 80"/><path d="M390 220H210"/><path d="M390 220C300 220 330 360 210 360"/></g>
${[0,1,2].map(i=>`<circle class="dot d${i}" r="10" fill="#ff8a5c"/><circle class="dot d${i} late" r="7" fill="#83f3c4"/>`).join('')}
<g class="float"><path d="M390 60H590V372l-20-14-20 14-20-14-20 14-20-14-20 14-20-14-20 14-20-14-20 14Z" fill="#fff"/><path d="M390 60H590v56H390Z" fill="#3159f0"/><text x="570" y="97" fill="#fff" font-size="24" font-weight="700" direction="rtl">فاتورة</text>
${[150,184,218].map((y,i)=>`<path class="ln n${i}" d="M570 ${y}H${[470,490,455][i]}" stroke="#1b1633" stroke-width="9" stroke-linecap="round"/><path class="ln n${i}" d="M440 ${y}H410" stroke="#22b8ff" stroke-width="9" stroke-linecap="round"/>`).join('')}
<path d="M410 252H570" stroke="#cfdcff" stroke-width="3"/><path class="ln n3" d="M570 290H500" stroke="#1b1633" stroke-width="14" stroke-linecap="round"/><g class="stamp"><circle cx="438" cy="292" r="27" fill="#83f3c4"/><path d="M425 292l9 11 17-20" fill="none" stroke="#1b1633" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g></g>
${[['العملاء',80],['المبيعات',220],['لوحة المتابعة',360]].map(([t,y],i)=>`<g class="dest t${i}"><rect x="40" y="${y-42}" width="172" height="84" rx="14" fill="${['#83f3c4','#22b8ff','#ff8a5c'][i]}"/><text x="126" y="${y+8}" text-anchor="middle" font-size="22" font-weight="700" fill="#1b1633">${t}</text></g>`).join('')}</svg>`;
export const consult = `<svg class="scene s-con" viewBox="0 0 640 440" role="img" aria-label="رسم متحرك: خط متلخبط بيتحول لطريق واضح بخطوات مرتبة">
<rect x="0" y="0" width="640" height="440" fill="#83f3c4" rx="0" opacity="0"/>
<path class="mess" pathLength="1" fill="none" stroke="#ff8a5c" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" d="M600 90C500 20 430 180 560 200S640 60 500 90 420 300 540 290 610 150 480 170 400 240 520 340 620 280 500 240 380 120 400 220 420 330 370 330"/>
<path class="clean" pathLength="1" fill="none" stroke="#22b8ff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" d="M370 330H280V230H180V130H70"/>
${[[325,330],[230,230],[125,130]].map(([x,y],i)=>`<g class="stop q${i}"><circle cx="${x}" cy="${y}" r="23" fill="#fff"/><path d="M${x-9} ${y}l7 8 12-15" fill="none" stroke="#3159f0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`).join('')}
<text x="510" y="410" text-anchor="middle" font-size="22" font-weight="600" fill="currentColor">قبل</text><text x="180" y="410" text-anchor="middle" font-size="22" font-weight="600" fill="currentColor">بعد</text></svg>`;
