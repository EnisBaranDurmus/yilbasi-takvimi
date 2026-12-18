(() => {
  'use strict';

  /* ================= settings & dates ================= */
  const CFG = window.ADVENT || {};
  const DAYS = CFG.days || {};
  const TOTAL = 25;
  // first day of the calendar (set startDay in content.js), it always runs until Christmas
  const START = Math.min(Math.max(parseInt(CFG.startDay, 10) || 1, 1), TOTAL);
  // houses in order, 1 → 25 (the acorn button shuffles them)
  const ORDER = Array.from({ length: TOTAL - START + 1 }, (_, i) => START + i);

  let now = new Date();
  const fake = new URLSearchParams(location.search).get('today');
  if (fake && CFG.allowDatePreview) {
    const d = new Date(fake + 'T12:00:00');
    if (!isNaN(d)) now = d;
  }
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const YEAR = CFG.year || (now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear());

  const $ = (s) => document.querySelector(s);
  const pad = (n) => String(n).padStart(2, '0');
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const dateOf = (d) => new Date(YEAR, 11, d).getTime();
  const status = (d) => {
    const t = dateOf(d);
    return t < todayStart ? 'past' : t === todayStart ? 'today' : 'future';
  };
  const sleepsUntil = (d) => Math.round((dateOf(d) - todayStart) / 864e5);
  const viewable = (d) => d >= START && d <= TOTAL && status(d) !== 'future';

  const KEY = 'cosy-advent-opened-' + YEAR;
  // some phone browsers block saved data (cookies off, strict privacy modes) — never let that stop the page
  const store = {
    get(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* not saved, page still works */ } },
  };
  const opened = new Set((() => {
    try { const a = JSON.parse(store.get(KEY) || '[]'); return Array.isArray(a) ? a.map(Number) : []; } catch (e) { return []; }
  })());
  const remember = (d) => { opened.add(d); store.set(KEY, JSON.stringify([...opened])); };
  // every house starts closed; once she opens one (today or an earlier day) it stays open
  const isOpen = (d) => status(d) !== 'future' && opened.has(d);

  function entry(d) {
    const e = DAYS[d] || {};
    return {
      photo: e.photo || `photos/day${pad(d)}.jpg`,
      title: e.title || '',
      song: /^https:\/\/(open\.spotify\.com|youtu\.be|(www\.|music\.)?youtube\.com)\//.test(e.song || '') ? e.song : '',
      note: e.note || 'Yeni bir gün, seni sevmek için yeni bir sebep. ❤',
    };
  }

  /* ================= the three friends ================= */
  const PENGUIN = `
  <svg viewBox="0 0 120 150" aria-hidden="true">
    <ellipse cx="60" cy="145" rx="40" ry="5" fill="rgba(0,0,0,.22)"/>
    <ellipse cx="44" cy="139" rx="13" ry="6" fill="#f2994a"/>
    <ellipse cx="76" cy="139" rx="13" ry="6" fill="#f2994a"/>
    <ellipse cx="20" cy="94" rx="10" ry="26" fill="#2a3040" transform="rotate(20 20 94)"/>
    <ellipse cx="100" cy="94" rx="10" ry="26" fill="#2a3040" transform="rotate(-20 100 94)"/>
    <ellipse cx="60" cy="88" rx="42" ry="51" fill="#353d52"/>
    <ellipse cx="60" cy="100" rx="29" ry="37" fill="#fff8ee"/>
    <ellipse cx="60" cy="64" rx="30" ry="21" fill="#fff8ee"/>
    <g class="eyes">
      <circle cx="49" cy="61" r="4.6" fill="#1d1d1d"/><circle cx="71" cy="61" r="4.6" fill="#1d1d1d"/>
      <circle cx="50.6" cy="59.4" r="1.6" fill="#fff"/><circle cx="72.6" cy="59.4" r="1.6" fill="#fff"/>
    </g>
    <ellipse cx="40" cy="71" rx="6" ry="3.5" fill="#f4a3a3" opacity=".85"/>
    <ellipse cx="80" cy="71" rx="6" ry="3.5" fill="#f4a3a3" opacity=".85"/>
    <path d="M54 67 L66 67 L60 75 Z" fill="#f2994a" stroke="#f2994a" stroke-width="2" stroke-linejoin="round"/>
    <path d="M22 82 Q60 95 98 82 L98 92 Q60 105 22 92 Z" fill="#b8323f"/>
    <path d="M77 90 L90 89 L93 118 L80 119 Z" fill="#b8323f"/>
    <path d="M79 100 L91 99 M80 109 L92 108" stroke="#f3d9a4" stroke-width="3"/>
    <path d="M29 46 Q60 2 91 46 Z" fill="#2f6b5a"/>
    <path d="M44 38 L46 20 M60 34 L60 12 M76 38 L74 20" stroke="#3d826e" stroke-width="3" stroke-linecap="round"/>
    <rect x="26" y="40" width="68" height="11" rx="5.5" fill="#f3e5c8"/>
    <circle cx="60" cy="13" r="8" fill="#f3e5c8"/>
  </svg>`;

  const DINO = `
  <svg viewBox="0 0 150 150" aria-hidden="true">
    <ellipse cx="72" cy="145" rx="46" ry="5" fill="rgba(0,0,0,.22)"/>
    <path d="M98 120 Q142 124 148 90 Q132 108 100 100 Z" fill="#6aa857"/>
    <polygon points="92,42 108,47 97,56" fill="#f2b25c"/>
    <polygon points="99,62 114,67 101,75" fill="#f2b25c"/>
    <polygon points="105,82 120,89 106,95" fill="#f2b25c"/>
    <polygon points="106,102 121,110 105,114" fill="#f2b25c"/>
    <ellipse cx="72" cy="105" rx="38" ry="36" fill="#7dbd66"/>
    <ellipse cx="68" cy="112" rx="24" ry="26" fill="#eaf2cb"/>
    <path d="M50 102 Q68 106 86 102 M48 114 Q68 118 88 114 M52 126 Q68 129 84 126" stroke="#d3e0a8" stroke-width="2" fill="none"/>
    <ellipse cx="50" cy="139" rx="14" ry="8" fill="#6aa857"/>
    <ellipse cx="92" cy="139" rx="14" ry="8" fill="#6aa857"/>
    <ellipse cx="40" cy="98" rx="6" ry="11" fill="#6aa857" transform="rotate(35 40 98)"/>
    <ellipse cx="100" cy="98" rx="6" ry="11" fill="#6aa857" transform="rotate(-35 100 98)"/>
    <ellipse cx="64" cy="60" rx="37" ry="31" fill="#7dbd66"/>
    <g class="eyes">
      <circle cx="51" cy="57" r="5" fill="#1d1d1d"/><circle cx="77" cy="57" r="5" fill="#1d1d1d"/>
      <circle cx="52.8" cy="55.2" r="1.8" fill="#fff"/><circle cx="78.8" cy="55.2" r="1.8" fill="#fff"/>
    </g>
    <ellipse cx="41" cy="68" rx="6.5" ry="3.8" fill="#f4a3a3" opacity=".85"/>
    <ellipse cx="87" cy="68" rx="6.5" ry="3.8" fill="#f4a3a3" opacity=".85"/>
    <path d="M56 71 Q64 78 72 71" stroke="#2d4a26" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <circle cx="60" cy="65" r="1.3" fill="#2d4a26"/><circle cx="68" cy="65" r="1.3" fill="#2d4a26"/>
    <path d="M30 40 C38 8 82 2 104 22 L90 36 Z" fill="#c23a3a"/>
    <rect x="26" y="33" width="68" height="11" rx="5.5" fill="#fff6e8" transform="rotate(-5 60 38)"/>
    <circle cx="105" cy="23" r="7.5" fill="#fff6e8"/>
  </svg>`;

  const LAMB = `
  <svg viewBox="0 0 140 150" aria-hidden="true">
    <ellipse cx="70" cy="145" rx="44" ry="5" fill="rgba(0,0,0,.22)"/>
    <rect x="44" y="114" width="11" height="28" rx="5.5" fill="#6b4f45"/>
    <rect x="85" y="114" width="11" height="28" rx="5.5" fill="#6b4f45"/>
    <g fill="#fffaf2" stroke="#eadccb" stroke-width="2">
      <circle cx="38" cy="98" r="20"/><circle cx="102" cy="98" r="20"/>
      <circle cx="58" cy="86" r="22"/><circle cx="82" cy="86" r="22"/>
      <circle cx="46" cy="116" r="19"/><circle cx="94" cy="116" r="19"/>
      <circle cx="70" cy="114" r="24"/>
    </g>
    <ellipse cx="38" cy="62" rx="15" ry="7" fill="#e8c3a8" transform="rotate(-25 38 62)"/>
    <ellipse cx="102" cy="62" rx="15" ry="7" fill="#e8c3a8" transform="rotate(25 102 62)"/>
    <ellipse cx="70" cy="66" rx="26" ry="28" fill="#f7dfcc"/>
    <g fill="#fffaf2" stroke="#eadccb" stroke-width="2">
      <circle cx="57" cy="42" r="10"/><circle cx="83" cy="42" r="10"/><circle cx="70" cy="37" r="11"/>
    </g>
    <g class="eyes">
      <circle cx="61" cy="65" r="4.2" fill="#1d1d1d"/><circle cx="79" cy="65" r="4.2" fill="#1d1d1d"/>
      <circle cx="62.4" cy="63.6" r="1.5" fill="#fff"/><circle cx="80.4" cy="63.6" r="1.5" fill="#fff"/>
    </g>
    <ellipse cx="53" cy="75" rx="5.5" ry="3.3" fill="#f4a3a3" opacity=".9"/>
    <ellipse cx="87" cy="75" rx="5.5" ry="3.3" fill="#f4a3a3" opacity=".9"/>
    <ellipse cx="70" cy="77" rx="5" ry="3.4" fill="#d9877f"/>
    <path d="M65 83 Q70 87 75 83" stroke="#a5625c" stroke-width="2" fill="none" stroke-linecap="round"/>
    <ellipse cx="90" cy="33" rx="7" ry="3.5" fill="#3f7a4f" transform="rotate(-30 90 33)"/>
    <ellipse cx="97" cy="39" rx="7" ry="3.5" fill="#3f7a4f" transform="rotate(20 97 39)"/>
    <circle cx="91" cy="38" r="3" fill="#c0303b"/><circle cx="95" cy="34" r="3" fill="#c0303b"/>
  </svg>`;

  const CHARS = {
    penguin: {
      name: 'Zülfü', svg: PENGUIN,
      lines: ['Paytak paytak… sarılalım mı? 🐧', 'Atkımı evde bile çıkarmıyorum 🧣', 'Sıcak çikolata molası? ☕', 'Siz ikiniz en sevdiğim insanlarsınız.', 'Kar, gökyüzünün bize sarılması ❄'],
    },
    dino: {
      name: 'Lütfü', svg: DINO,
      lines: ['RAAR! (yani seni seviyorum) 🦖', 'Minik kollar, KOCAMAN sarılmalar.', 'Koca bir zencefilli kurabiye evi yedim. Hoppala.', 'Gelmiş. Geçmiş. En iyi çift.', 'Noel Baba şapkam beni %10 daha korkutucu yapıyor.'],
    },
    lamb: {
      name: 'Kuzu', svg: LAMB,
      lines: ['Meee! Biraz daha sarılalım mı? 🐑', 'Kış için ekstra pofudukum.', 'Hadi birlikte karı izleyelim ❄', 'Sıcacıklık seviyesi: maksimum.', 'Bugün sıcak çikolatanı içtin mi?'],
    },
  };
  const CHAR_KEYS = Object.keys(CHARS);
  const bubbles = {};
  const timers = {};

  /* ---------- props for the daily scenes ---------- */
  const CABINET = `
  <svg viewBox="0 0 140 230" aria-hidden="true">
    <rect x="18" y="20" width="104" height="210" rx="4" fill="#4b2f7a"/>
    <rect x="18" y="20" width="10" height="210" fill="#5f3d99"/>
    <rect x="112" y="20" width="10" height="210" fill="#3c2563"/>
    <rect x="12" y="4" width="116" height="30" rx="7" fill="#ffd166"/>
    <text x="70" y="25" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="600" font-size="15" fill="#7a2e8c">ARCADE</text>
    <rect x="26" y="42" width="88" height="74" rx="7" fill="#1b1230"/>
    <rect x="32" y="48" width="76" height="62" rx="4" fill="#0c1b30"/>
    <text x="36" y="56" font-family="monospace" font-size="6" fill="#ffd166">1UP 0420</text>
    <g class="inv">
      <rect x="48" y="62" width="10" height="7" rx="1" fill="#7bd389"/><rect x="65" y="62" width="10" height="7" rx="1" fill="#ff6b6b"/>
      <rect x="82" y="62" width="10" height="7" rx="1" fill="#7bd389"/><rect x="56" y="73" width="10" height="7" rx="1" fill="#ff9ff3"/>
      <rect x="74" y="73" width="10" height="7" rx="1" fill="#ff9ff3"/>
    </g>
    <g class="ship">
      <rect class="bul" x="69" y="88" width="2" height="5" fill="#ffd166"/>
      <rect x="64" y="100" width="12" height="5" fill="#6ec5ff"/><rect x="68" y="96" width="4" height="4" fill="#6ec5ff"/>
    </g>
    <rect class="flash" x="32" y="48" width="76" height="62" rx="4" fill="#fff" opacity="0"/>
    <path d="M12 120 L128 120 L134 148 L6 148 Z" fill="#6a45a8"/>
    <g class="stick"><rect x="38" y="112" width="4" height="16" fill="#2b2b2b"/><circle cx="40" cy="112" r="6" fill="#ff6b6b"/></g>
    <circle cx="78" cy="134" r="5.5" fill="#ffd166"/><circle cx="94" cy="132" r="5.5" fill="#6ec5ff"/><circle cx="110" cy="134" r="5.5" fill="#7bd389"/>
    <path d="M30 162 L110 162 M30 212 L110 212" stroke="#ff9ff3" stroke-width="3" opacity=".6"/>
    <rect x="56" y="176" width="28" height="22" rx="4" fill="#2e1d4d"/><rect x="68" y="181" width="4" height="12" rx="2" fill="#ffd166"/>
  </svg>`;

  const TV = `
  <svg viewBox="0 0 140 170" aria-hidden="true">
    <path d="M70 40 L45 8 M70 40 L98 4" stroke="#5a3b2e" stroke-width="3" stroke-linecap="round"/>
    <circle cx="45" cy="8" r="4" fill="#d9a441"/><circle cx="98" cy="4" r="4" fill="#d9a441"/>
    <rect x="8" y="38" width="124" height="100" rx="16" fill="#8f5434"/>
    <rect x="14" y="44" width="112" height="88" rx="12" fill="#b06e45"/>
    <rect x="20" y="50" width="80" height="76" rx="14" fill="#2b1c18"/>
    <rect class="tvscr" x="25" y="55" width="70" height="66" rx="11" fill="#6ec5ff"/>
    <path class="tvheart" d="M60 104 C38 90 44 72 55 76 Q60 78 60 83 Q60 78 65 76 C76 72 82 90 60 104 Z" fill="#ff6b8a"/>
    <circle class="tvstar" cx="38" cy="66" r="3" fill="#fff"/>
    <rect x="25" y="55" width="70" height="66" rx="11" fill="url(#tvshine)"/>
    <defs><linearGradient id="tvshine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
    <circle cx="114" cy="64" r="6" fill="#ecc9a0"/><circle cx="114" cy="84" r="6" fill="#ecc9a0"/>
    <path d="M107 102 L121 102 M107 108 L121 108 M107 114 L121 114 M107 120 L121 120" stroke="#6b4433" stroke-width="2.5"/>
    <path d="M30 138 L22 166 M110 138 L118 166" stroke="#5a3b2e" stroke-width="6" stroke-linecap="round"/>
  </svg>`;

  const SOFA = `
  <svg viewBox="0 0 360 150" aria-hidden="true">
    <rect x="20" y="8" width="320" height="94" rx="30" fill="#a8323e"/>
    <rect x="40" y="20" width="92" height="74" rx="22" fill="#bb4250"/>
    <rect x="134" y="20" width="92" height="74" rx="22" fill="#bb4250"/>
    <rect x="228" y="20" width="92" height="74" rx="22" fill="#bb4250"/>
    <rect x="30" y="86" width="300" height="42" rx="14" fill="#c44d5b"/>
    <rect x="30" y="116" width="300" height="22" rx="8" fill="#8d2833"/>
    <rect x="0" y="48" width="50" height="92" rx="22" fill="#922b36"/>
    <rect x="310" y="48" width="50" height="92" rx="22" fill="#922b36"/>
    <rect x="44" y="138" width="10" height="12" rx="3" fill="#4a2b1f"/><rect x="306" y="138" width="10" height="12" rx="3" fill="#4a2b1f"/>
  </svg>`;

  const POPCORN = `
  <svg viewBox="0 0 60 46" aria-hidden="true">
    <circle class="kernel" cx="30" cy="8" r="5" fill="#fff8e1"/>
    <circle cx="20" cy="17" r="7" fill="#fff8e1"/><circle cx="32" cy="14" r="8" fill="#fffdf3"/><circle cx="43" cy="18" r="7" fill="#fff3c8"/>
    <path d="M8 19 L52 19 L46 44 L14 44 Z" fill="#fff"/>
    <path d="M17 19 L21 44 M30 19 L30 44 M43 19 L39 44" stroke="#d64545" stroke-width="5"/>
  </svg>`;

  const SNOWMAN = `
  <svg viewBox="0 0 120 190" aria-hidden="true">
    <g class="sm sm1"><circle cx="60" cy="150" r="38" fill="#fdfeff" stroke="#d8e4ef" stroke-width="2"/></g>
    <g class="sm sm2">
      <circle cx="60" cy="94" r="28" fill="#fdfeff" stroke="#d8e4ef" stroke-width="2"/>
      <circle cx="60" cy="86" r="3" fill="#3b2a24"/><circle cx="60" cy="98" r="3" fill="#3b2a24"/><circle cx="60" cy="110" r="3" fill="#3b2a24"/>
    </g>
    <g class="sm sm3">
      <circle cx="60" cy="50" r="22" fill="#fdfeff" stroke="#d8e4ef" stroke-width="2"/>
      <circle cx="52" cy="46" r="2.8" fill="#2b1c18"/><circle cx="68" cy="46" r="2.8" fill="#2b1c18"/>
      <path d="M60 52 L79 56 L60 58 Z" fill="#f2994a"/>
      <path d="M52 62 Q60 67 68 62" stroke="#2b1c18" stroke-width="2.2" fill="none" stroke-dasharray=".1 4" stroke-linecap="round"/>
    </g>
    <g class="sm sm4">
      <path d="M34 92 L8 74 M86 92 L112 74 M16 79 L10 70 M104 79 L110 70" stroke="#6b4433" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M38 70 Q60 80 82 70 L82 78 Q60 88 38 78 Z" fill="#b8323f"/>
      <path d="M70 78 L80 78 L82 98 L72 98 Z" fill="#b8323f"/>
      <rect x="40" y="26" width="40" height="6" rx="2" fill="#2b2b2b"/>
      <rect x="46" y="4" width="28" height="24" rx="3" fill="#2b2b2b"/>
      <rect x="46" y="20" width="28" height="5" fill="#a8323e"/>
    </g>
  </svg>`;

  /* ---------- one activity per day, they rotate ---------- */
  const SCENES = {
    snowball: {
      caption: 'kartopu oynuyor! ❄',
      ground: 'snowy',
      chars: {
        penguin: { x: 14, anim: 'throw', dir: 1, delay: 0 },
        dino: { x: 50, anim: 'throw', dir: -1, delay: 3 },
        lamb: { x: 86, anim: 'throw', dir: -1, delay: 1.5 },
      },
      props: [
        { cls: 'mound', x: 32, html: '<b></b><b></b><b></b>' },
        { cls: 'mound', x: 68, html: '<b></b><b></b><b></b>' },
        { cls: 'sb', style: '--from:20%;--to:82%', delay: 0, html: '<i></i>' },
        { cls: 'sb', style: '--from:80%;--to:54%', delay: 1.5, html: '<i></i>' },
        { cls: 'sb', style: '--from:46%;--to:18%', delay: 3, html: '<i></i>' },
      ],
      lines: { penguin: 'Al sana, Kuzu! ❄', dino: 'RAAR! Kartopu geliyor!', lamb: 'Mee-ha! Iskaladın!' },
    },
    arcade: {
      caption: 'atari oyunu oynuyor! 🕹️',
      ground: 'rug',
      chars: {
        penguin: { x: 13, anim: 'mash' },
        dino: { x: 50, anim: 'cheer' },
        lamb: { x: 87, anim: 'mash', delay: -0.15 },
      },
      props: [
        { cls: 'prop cab', x: 31, html: CABINET },
        { cls: 'prop cab cab2', x: 69, html: CABINET },
      ],
      lines: { penguin: 'Yeni rekor! 🏆', dino: 'HADİ HADİ HADİ! 🦖', lamb: 'Mee! Kombomu izle!' },
    },
    tv: {
      caption: 'birlikte televizyon izliyor 📺',
      ground: 'rug',
      seated: true,
      chars: {
        penguin: { x: 43, anim: 'sit', delay: 0 },
        dino: { x: 61, anim: 'sit', delay: -0.25 },
        lamb: { x: 79, anim: 'sit', delay: -0.5 },
      },
      props: [
        { cls: 'tv-glow' },
        { cls: 'prop tv', x: 12, html: TV },
        { cls: 'prop sofa', x: 61, html: SOFA },
        { cls: 'prop popcorn', x: 61, html: POPCORN },
      ],
      lines: { penguin: 'Şşş, en güzel yeri geliyor! 🍿', dino: 'Patlamış mısırı uzatır mısın? 🍿', lamb: 'Bir bölüm daha… meee, mecburen.' },
    },
    snowman: {
      caption: 'kardan adam yapıyor! ⛄',
      ground: 'snowy',
      chars: {
        penguin: { x: 14, anim: 'hop' },
        dino: { x: 66, anim: 'hop', delay: -0.4 },
        lamb: { x: 87, anim: 'hop', delay: -0.8 },
      },
      props: [{ cls: 'prop snowman', x: 40, html: SNOWMAN }],
      lines: { penguin: 'Ona havuçtan bir burun lazım! 🥕', dino: 'Ona benimki gibi bir atkı taktım!', lamb: 'Tıpkı bize benziyor! ⛄' },
    },
  };
  const SCENE_ORDER = ['snowball', 'arcade', 'tv', 'snowman'];
  let SCENE;

  function buildFriends() {
    let id = SCENE_ORDER[(now.getDate() - 1) % SCENE_ORDER.length];
    const forced = new URLSearchParams(location.search).get('scene');
    if (forced && CFG.allowDatePreview && SCENES[forced]) id = forced;
    SCENE = SCENES[id];

    const stage = $('#stage');
    stage.className = 'stage scene-' + id;
    $('#sceneCaption').textContent =
      `Bugün ${CHARS.penguin.name}, ${CHARS.dino.name} ve ${CHARS.lamb.name} ${SCENE.caption}`;

    const ground = document.createElement('div');
    ground.className = 'ground ' + SCENE.ground;
    stage.appendChild(ground);

    SCENE.props.forEach((p) => {
      const el = document.createElement('div');
      el.className = p.cls;
      if (p.style) el.style.cssText = p.style;
      if (p.x != null) el.style.setProperty('--x', p.x + '%');
      if (p.delay != null) el.style.animationDelay = p.delay + 's';
      el.innerHTML = p.html || '';
      stage.appendChild(el);
    });

    CHAR_KEYS.forEach((key, i) => {
      const c = CHARS[key], s = SCENE.chars[key];
      const el = document.createElement('div');
      el.className = 'char' + (s.x < 30 ? ' left' : s.x > 70 ? ' right' : '') + (SCENE.seated ? ' seated' : '');
      el.style.setProperty('--x', s.x + '%');
      el.innerHTML = `<div class="bubble" role="status"></div>
        <div class="char-inner a-${s.anim}">${c.svg}<div class="char-name">${c.name}</div></div>`;
      const inner = el.querySelector('.char-inner');
      inner.style.setProperty('--dir', s.dir || 1);
      inner.style.animationDelay = (s.delay != null ? s.delay : -i * 1.1) + 's';
      el.querySelector('.eyes').style.animationDelay = `${i * 1.7}s`;
      el.addEventListener('click', () => say(key, Math.random() < 0.5 ? SCENE.lines[key] : pick(c.lines)));
      stage.appendChild(el);
      bubbles[key] = el.querySelector('.bubble');
    });
  }

  function say(key, text) {
    CHAR_KEYS.forEach((k) => k !== key && bubbles[k].classList.remove('show'));
    const b = bubbles[key];
    b.textContent = text;
    b.classList.add('show');
    clearTimeout(timers[key]);
    timers[key] = setTimeout(() => b.classList.remove('show'), 3800);
  }

  /* ================= header ================= */
  function buildHeader() {
    const title = CFG.title || 'Sıcacık Yılbaşı Takvimimiz';
    $('#title').textContent = title;
    document.title = title;
    $('#subtitle').textContent = `${CFG.herName || 'Sen'} & ${CFG.myName || 'Ben'}`;
    const n = sleepsUntil(25);
    $('#countdown').textContent =
      n > 1 ? `Noel'e ${n} uyku kaldı ✨` :
      n === 1 ? 'Noel yarın! ✨' :
      n === 0 ? 'Mutlu Noeller, sevgilim! 🎄' :
      'Bu güzel Aralık için teşekkürler ❤';
  }

  /* ================= calendar ================= */
  const doors = {};

  function buildCalendar() {
    const cal = $('#calendar');
    ORDER.forEach((d) => {
      const st = status(d);
      const b = document.createElement('button');
      b.className = `door c${(d * 7) % 6} ${st}${d === 25 ? ' xmas' : ''}${isOpen(d) ? ' open' : ''}`;
      b.setAttribute('aria-label',
        st === 'future' ? `${d}. gün, kilitli` : st === 'today' ? `${d}. gün, bugün — aç beni!` : (isOpen(d) ? `${d}. gün, tekrar bak` : `${d}. gün, aç beni`));

      const back = document.createElement('div');
      back.className = 'door-back';
      back.innerHTML = '<span class="back-heart">❤</span>';
      back.style.setProperty('--beat-delay', `${-((d * 0.37) % 1.4).toFixed(2)}s`); // each house beats a little out of step
      if (st !== 'future') {            // never load future photos — no peeking!
        const img = document.createElement('img');
        img.alt = '';
        img.loading = 'lazy';
        img.onerror = () => img.remove();
        img.src = entry(d).photo;
        back.insertBefore(img, back.firstChild);
      }

      // roof with chimney, snow and the house number in the attic window
      const roof = document.createElement('div');
      roof.className = 'roof';
      roof.innerHTML = '<span class="chimney"></span><span class="roof-top"></span><span class="roof-snow"></span>' +
        `<span class="attic">${d}</span>` +
        (d === 25 ? '<span class="roof-star">★</span>' : '') +
        (st === 'today' ? '<span class="ribbon">bugün ✨</span>' : '');

      const body = document.createElement('div');
      body.className = 'house-body';
      body.appendChild(back);
      if (!isOpen(d)) {                 // opened houses have no front any more
        const front = document.createElement('div');
        front.className = 'door-front';
        front.innerHTML = '<span class="win"></span><span class="win"></span><span class="hdoor"></span>' +
          (st === 'future' ? '<span class="lock">🔒</span>' : '');
        body.appendChild(front);
      }

      b.append(roof, body);
      b.addEventListener('click', () => onDoor(d, b));
      cal.appendChild(b);
      doors[d] = b;
    });
  }

  /* ---- acorn button: shuffle the houses, gliding each one to its new spot ---- */
  function shuffleHouses() {
    const cal = $('#calendar');
    const houses = ORDER.map((d) => doors[d]);
    const before = new Map(houses.map((h) => [h, h.getBoundingClientRect()]));
    let order = houses.slice();
    do {                                    // make sure something actually moves
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
    } while (order.length > 1 && order.every((h, i) => h === cal.querySelectorAll('.door')[i]));
    order.forEach((h) => cal.appendChild(h));
    order.forEach((h, i) => {
      const a = before.get(h), b = h.getBoundingClientRect();
      const dx = a.left - b.left, dy = a.top - b.top;
      if (!dx && !dy) return;
      h.animate([
        { transform: `translate(${dx}px, ${dy}px)`, zIndex: 5 },
        { transform: `translate(${dx * .4}px, ${dy * .4 - 26}px) rotate(${i % 2 ? 6 : -6}deg)`, zIndex: 5, offset: .45 },
        { transform: 'none', zIndex: 5 },
      ], { duration: 750 + Math.random() * 250, easing: 'cubic-bezier(.45,.05,.3,1)' });
    });
    const btn = $('#shuffleBtn');
    btn.classList.remove('spin'); void btn.offsetWidth; btn.classList.add('spin');
    say(pick(CHAR_KEYS), pick(['Karıştır, karıştır! 🌰', 'Hangisi nerede şimdi? 🤭', 'Evler dans ediyor! 🏠✨', 'Fındık faresi gibi saklandılar! 🐿️']));
  }

  function onDoor(d, b) {
    const st = status(d);
    if (st === 'future') {
      b.classList.remove('shake');
      void b.offsetWidth;
      b.classList.add('shake');
      const n = sleepsUntil(d);
      const s = n === 1 ? '' : 's';
      say(pick(CHAR_KEYS), d === 25
        ? `Orası Noel! Sadece ${n} uyku kaldı 🎄`
        : pick([
          `Gizlice bakmak yok! ${n} uyku daha 🎁`,
          `${d}. gün hâlâ sımsıkı paketli 🎀`,
          `Sabır, tatlım — ${n} uyku daha!`,
          'Şşş… bu bir sürpriz! 🤫',
        ]));
      return;
    }
    if (!b.classList.contains('open')) {
      openHouse(b);
      remember(d);
      burst(b);
      say(pick(CHAR_KEYS), pick([`Yaşasın! ${d}. gün! 🎉`, 'Ooo, şu ikinize bakın! 💕', 'Ayyy, çok tatlı! ❤']));
      setTimeout(() => openModal(d), 800);
    } else {
      openModal(d);
    }
  }

  // swing the front away, then take it off completely
  function openHouse(b) {
    if (b.classList.contains('open')) return;
    b.classList.add('open', 'opening');
    setTimeout(() => {
      const f = b.querySelector('.door-front');
      if (f) f.remove();
      b.classList.remove('opening');
    }, 750);
  }

  function burst(el) {
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const icons = ['❤', '💕', '✨', '❄', '⭐'];
    for (let i = 0; i < 16; i++) {
      const s = document.createElement('span');
      s.className = 'burst';
      s.textContent = pick(icons);
      const a = Math.random() * Math.PI * 2, dist = 60 + Math.random() * 90;
      s.style.left = cx - 10 + 'px';
      s.style.top = cy - 10 + 'px';
      s.style.setProperty('--dx', Math.cos(a) * dist + 'px');
      s.style.setProperty('--dy', Math.sin(a) * dist + 'px');
      s.style.setProperty('--r', (Math.random() * 120 - 60) + 'deg');
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 1200);
    }
  }

  /* ================= modal ================= */
  const modal = $('#modal');
  let current = null;

  function openModal(d) {
    if (!viewable(d)) return;
    current = d;
    if (!opened.has(d)) {
      remember(d);
      openHouse(doors[d]);
    }
    const e = entry(d);
    $('#mDay').innerHTML = d === 25 ? 'Noel Günü 🎄' : `<b>${d}</b> Aralık`;

    const img = $('#mPhoto'), ph = $('#mPlaceholder');
    img.hidden = false; ph.hidden = true;
    img.onerror = () => { img.hidden = true; ph.hidden = false; $('#mPhName').textContent = e.photo; $('#mPolaroid').classList.add('no-photo'); };
    $('#mPolaroid').classList.remove('no-photo');
    img.removeAttribute('src');
    img.src = e.photo;
    img.alt = `${d} Aralık fotoğrafımız`;

    const titleText = e.title ||
      new Date(YEAR, 11, d).toLocaleDateString(CFG.locale || 'tr-TR', { weekday: 'long', day: 'numeric', month: 'long' });
    const cap = $('#mTitle');
    cap.textContent = '';
    if (e.song) {                      // the caption becomes a link to this day's song on Spotify
      const a = document.createElement('a');
      const yt = /youtu/.test(e.song);
      a.className = 'song-link' + (yt ? ' yt' : '');
      a.href = e.song;
      a.target = '_blank';
      a.rel = 'noopener';
      a.title = yt ? "Bugünün şarkısını YouTube'da dinle" : "Bugünün şarkısını Spotify'da dinle";
      a.textContent = titleText;
      a.addEventListener('click', (ev) => ev.stopPropagation());   // don't open the big photo
      cap.appendChild(a);
    } else {
      cap.textContent = titleText;
    }
    $('#mNote').textContent = e.note;
    $('#mSign').textContent = `— ${CFG.signature || 'sevgiyle'}${CFG.myName ? ', ' + CFG.myName : ''}`;
    $('#mPeek').innerHTML = CHARS[CHAR_KEYS[d % 3]].svg;

    $('#mPrev').disabled = !viewable(d - 1);
    $('#mNext').disabled = !viewable(d + 1);

    const card = modal.querySelector('.modal-card');
    card.style.animation = 'none'; void card.offsetWidth; card.style.animation = '';
    modal.hidden = false;
    document.body.classList.add('noscroll');
    $('#mClose').focus({ preventScroll: true });
  }

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove('noscroll');
    if (current && doors[current]) doors[current].focus({ preventScroll: true });
    current = null;
  }

  $('#mClose').addEventListener('click', closeModal);

  /* ---- polaroid: tilts toward the mouse, click opens the photo full-screen ---- */
  const pol = $('#mPolaroid');
  const shine = document.createElement('div');
  shine.className = 'shine';
  pol.appendChild(shine);
  const BASE = 'perspective(900px) rotate(-2deg)';
  pol.addEventListener('pointermove', (ev) => {
    if (ev.pointerType === 'touch') return;
    const r = pol.getBoundingClientRect();
    const x = (ev.clientX - r.left) / r.width - 0.5;   // -0.5 … 0.5
    const y = (ev.clientY - r.top) / r.height - 0.5;
    pol.classList.add('tilting');
    pol.style.transform = `perspective(900px) rotateX(${(-y * 16).toFixed(2)}deg) rotateY(${(x * 18).toFixed(2)}deg) rotate(${(-2 + x * 3).toFixed(2)}deg) translateY(-6px) scale(1.03)`;
    pol.style.setProperty('--sx', `${(x + 0.5) * 100}%`);
    pol.style.setProperty('--sy', `${(y + 0.5) * 100}%`);
  });
  pol.addEventListener('pointerleave', () => { pol.classList.remove('tilting'); pol.style.transform = BASE; });

  const lb = $('#lightbox');
  function openLightbox() {
    const img = $('#mPhoto');
    if (img.hidden || !img.src) return;              // no photo for this day yet
    $('#lbPhoto').src = img.src;
    $('#lbPhoto').alt = img.alt;
    $('#lbCaption').textContent = $('#mTitle').textContent;
    lb.hidden = false;
    $('#lbClose').focus({ preventScroll: true });
  }
  function closeLightbox() {
    lb.hidden = true;
    pol.focus({ preventScroll: true });
  }
  pol.addEventListener('click', openLightbox);
  pol.addEventListener('keydown', (ev) => { if (ev.target !== pol) return; if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openLightbox(); } });
  lb.addEventListener('click', closeLightbox);
  modal.addEventListener('click', (ev) => { if (ev.target === modal) closeModal(); });
  $('#mPrev').addEventListener('click', () => openModal(current - 1));
  $('#mNext').addEventListener('click', () => openModal(current + 1));
  document.addEventListener('keydown', (ev) => {
    if (modal.hidden) return;
    if (!lb.hidden) { if (ev.key === 'Escape') closeLightbox(); return; }
    if (ev.key === 'Escape') closeModal();
    if (ev.key === 'ArrowLeft' && viewable(current - 1)) openModal(current - 1);
    if (ev.key === 'ArrowRight' && viewable(current + 1)) openModal(current + 1);
  });

  /* ================= ambience ================= */
  function buildLights() {
    const ul = document.querySelector('.lights');
    const colors = ['#ff6b6b', '#ffd166', '#7bd389', '#6ec5ff', '#ff9ff3'];
    const n = Math.max(10, Math.floor(window.innerWidth / 42));
    for (let i = 0; i < n; i++) {
      const li = document.createElement('li');
      li.style.setProperty('--c', colors[i % colors.length]);
      li.style.animationDelay = `${(i % 5) * 0.45}s`;
      ul.appendChild(li);
    }
  }

  function buildSnow() {
    const small = window.innerWidth < 600;
    const make = (box, count, minSize, maxSize, minDur, maxDur, glyphRate) => {
      for (let n = 0; n < count; n++) {
        const f = document.createElement('span');
        const inner = document.createElement('i');
        f.className = 'flake';
        inner.textContent = Math.random() < glyphRate ? pick(['❄', '❅', '❆']) : '●';
        f.style.left = Math.random() * 100 + 'vw';
        f.style.fontSize = minSize + Math.random() * (maxSize - minSize) + 'px';
        f.style.opacity = 0.4 + Math.random() * 0.6;
        const dur = minDur + Math.random() * (maxDur - minDur);
        f.style.animationDuration = dur + 's';
        f.style.animationDelay = -Math.random() * dur + 's';
        inner.style.setProperty('--sway', 10 + Math.random() * 35 + 'px');
        inner.style.animationDuration = 2 + Math.random() * 3 + 's';
        f.appendChild(inner);
        box.appendChild(f);
      }
    };
    make(document.querySelector('.snow.back'), small ? 60 : 110, 4, 11, 9, 18, 0.25);
    make(document.querySelector('.snow.front'), small ? 10 : 20, 14, 26, 6, 11, 0.7);
  }

  function greet() {
    const td = Array.from({ length: TOTAL - START + 1 }, (_, i) => START + i).find((d) => status(d) === 'today');
    let line;
    if (td && !opened.has(td)) line = `Pssst… ${td} numaralı ev seni bekliyor! ✨`;
    else if (td) line = SCENE.lines.dino;
    else if (sleepsUntil(1) > 0) line = `Takvimin başlamasına ${sleepsUntil(1)} uyku kaldı! ❄`;
    else line = 'Tüm güzel günlerimize bir daha bak ❤';
    setTimeout(() => say('dino', line), 1200);
  }

  /* ================= squirrel & frog chase ================= */
  // The squirrel runs, sometimes stops to nibble its acorn and look back.
  // The frog leaps after it. When they meet, a heart pops up.
  function chase() {
    const cal = $('#calendar');
    const sqEl = document.querySelector('.runner.squirrel');
    const frEl = document.querySelector('.runner.frog');
    if (!sqEl || !frEl) return;
    const frSvg = frEl.querySelector('svg');
    const rand = (a, b) => a + Math.random() * (b - a);

    const RUN = 150;          // squirrel speed, px per second
    const JUMP = 64;          // frog leap length, px
    const JUMP_TIME = 0.45;   // seconds in the air
    const JUMP_H = 30;        // leap height, px
    const MEET = 26;          // how close counts as "meeting"

    let W = cal.clientWidth;
    const sq = { x: W * 0.3, dir: 1, face: 1, state: 'run', t: rand(1.5, 3) };
    const fr = { x: W * 0.02, dir: 1, phase: 'rest', t: 0.4, from: 0, to: 0, p: 0, landed: 1 };
    let last = performance.now(), lastPop = -9999;

    function pop() {
      const a = sqEl.getBoundingClientRect(), b = frEl.getBoundingClientRect(), c = cal.getBoundingClientRect();
      const h = document.createElement('span');
      h.className = 'meet-heart';
      h.textContent = '❤️';
      h.style.left = (a.left + a.width / 2 + b.left + b.width / 2) / 2 - c.left + 'px';
      h.style.top = Math.min(a.top, b.top) - c.top + 'px';
      cal.appendChild(h);
      setTimeout(() => h.remove(), 1700);
    }

    function frame(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      W = cal.clientWidth;
      const minX = -0.08 * W, maxX = 1.06 * W;

      /* squirrel */
      if (sq.state === 'run') {
        sq.x += sq.dir * RUN * dt;
        if (sq.x > maxX) { sq.x = maxX; sq.dir = -1; }
        if (sq.x < minX) { sq.x = minX; sq.dir = 1; }
        sq.face = sq.dir;
        sq.t -= dt;
        if (sq.t <= 0) { sq.state = 'stop'; sq.t = rand(1.4, 2.8); }
      } else {
        sq.t -= dt;
        sq.face = Math.sign(fr.x - sq.x) || sq.face;       // turns to peek at the frog
        if (sq.t <= 0) { sq.state = 'run'; sq.t = rand(1.5, 3.5); }
      }

      /* frog */
      if (fr.phase === 'rest') {
        fr.t -= dt;
        fr.landed += dt;
        if (fr.t <= 0) {
          const gap = sq.x - fr.x;
          fr.dir = Math.sign(gap) || fr.dir;
          fr.phase = 'jump'; fr.p = 0; fr.from = fr.x;
          fr.to = fr.x + fr.dir * Math.min(JUMP, Math.abs(gap) + 4);
        }
        const squash = fr.landed < 0.12 ? 'scale(1.1, .86)' : 'scale(1)';
        frSvg.style.transform = `translateY(0) ${squash}`;
      } else {
        fr.p = Math.min(fr.p + dt / JUMP_TIME, 1);
        fr.x = fr.from + (fr.to - fr.from) * fr.p;
        const y = -Math.sin(Math.PI * fr.p) * JUMP_H;
        const tilt = (fr.p < 0.5 ? -12 : 10);
        frSvg.style.transform = `translateY(${y}px) rotate(${tilt}deg) scale(.95, 1.06)`;
        if (fr.p >= 1) { fr.phase = 'rest'; fr.t = rand(0.1, 0.35); fr.landed = 0; }
      }

      /* meeting */
      if (Math.abs(sq.x - fr.x) < MEET && now - lastPop > 1600) {
        lastPop = now;
        pop();
        if (sq.state === 'stop') {                       // startled, off it goes
          sq.state = 'run';
          sq.dir = Math.sign(sq.x - fr.x) || -fr.dir;
          sq.t = rand(1.8, 3.5);
        }
        if (fr.phase === 'rest') fr.t = 0.9;             // frog enjoys the moment
      }

      /* draw */
      sqEl.style.left = sq.x - sqEl.offsetWidth / 2 + 'px';
      sqEl.style.transform = `scaleX(${sq.face})`;
      sqEl.classList.toggle('stopped', sq.state === 'stop');
      frEl.style.left = fr.x - frEl.offsetWidth / 2 + 'px';
      frEl.style.transform = `scaleX(${fr.dir})`;

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // build each part on its own, so one failing piece can't leave the whole page empty
  [buildLights, buildSnow, buildHeader, buildCalendar, buildFriends, greet, chase,
    () => $('#shuffleBtn').addEventListener('click', shuffleHouses)].forEach((step) => {
    try { step(); } catch (e) { showPageError(e); }
  });

  /* ---- love letter: shown on her first visit, the 💌 button brings it back ---- */
  const LETTER_KEY = 'cosy-advent-letter-read';
  const L = CFG.letter;
  function showLetter() {
    if (!L) return;
    const ov = $('#letterOverlay'), env = $('#envelope');
    $('#letterGreeting').textContent = L.greeting || `Sevgili ${CFG.herName || ''},`;
    $('#letterText').innerHTML = '';
    String(L.text || '').split(/\n\s*\n/).forEach((para) => {
      const p = document.createElement('p');
      p.textContent = para.trim();
      $('#letterText').appendChild(p);
    });
    $('#letterClosing').textContent = L.closing || 'Sonsuza dek seninim,';
    $('#letterName').textContent = CFG.myName || '';
    $('#letterGo').textContent = L.button || 'Takvimimizi aç ❤';
    const hearts = ov.querySelector('.letter-hearts');
    if (!hearts.children.length) {
      for (let i = 0; i < 22; i++) {
        const h = document.createElement('span');
        h.textContent = ['❤', '💕', '♥', '💗'][i % 4];
        h.style.left = Math.random() * 100 + '%';
        h.style.fontSize = (14 + Math.random() * 22) + 'px';
        h.style.animationDuration = (7 + Math.random() * 8) + 's';
        h.style.animationDelay = (-Math.random() * 12) + 's';
        hearts.appendChild(h);
      }
    }
    const letter = $('#letter');
    letter.classList.remove('full');
    env.insertBefore(letter, env.querySelector('.env-front'));   // back inside the envelope
    env.hidden = false;
    env.classList.remove('open', 'gone');
    ov.classList.remove('closing');
    ov.scrollTop = 0;
    ov.hidden = false;
    document.body.classList.add('noscroll');
    env.focus({ preventScroll: true });
  }
  function openEnvelope() {
    const env = $('#envelope');
    if (env.classList.contains('open')) return;
    env.classList.add('open');
    // flap opens, the letter rises out… then it floats to the middle of the screen
    setTimeout(() => env.classList.add('gone'), 1300);
    setTimeout(() => {
      const letter = $('#letter');
      env.hidden = true;
      letter.classList.add('full');
      $('#letterOverlay').appendChild(letter);
      $('#letterGo').focus({ preventScroll: true });
    }, 1800);
  }
  function closeLetter() {
    const ov = $('#letterOverlay');
    ov.classList.add('closing');
    store.set(LETTER_KEY, '1');
    setTimeout(() => { ov.hidden = true; document.body.classList.remove('noscroll'); }, 650);
  }
  $('#envelope').addEventListener('click', openEnvelope);
  $('#envelope').addEventListener('keydown', (ev) => {
    if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.id === 'envelope') { ev.preventDefault(); openEnvelope(); }
  });
  $('#letterGo').addEventListener('click', (ev) => { ev.stopPropagation(); closeLetter(); });
  $('#letterBtn').addEventListener('click', showLetter);
  let seen = false;
  seen = store.get(LETTER_KEY) === '1';
  if (!seen || (CFG.allowDatePreview && new URLSearchParams(location.search).has('letter'))) showLetter();
})();
