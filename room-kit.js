/* Room Kit 3.1.0 */
var __rk = (() => {
  "use strict";
  // src/core.js
/* ROOM KIT / core.js : settings, tokens, clock text, text fitting */
const VERSION = '3.1.0';
let PJ = {}, TKN = {}, CFG = {}, BASE = '';

/* Safe text. Names and settings are written into HTML, so anything that could break it is removed. */
const clean = v => String(v == null ? '' : v).replace(/[<>`]/g, '').replace(/"/g, '\u201d').replace(/\s+/g, ' ').trim();

/* First name: trims, drops merge tags that never filled ({{first_name}}, %NAME%), emails, numbers and links,
   keeps the first word, fixes ALL CAPS and all lower case, caps the length. Anything doubtful becomes ''. */
function cleanName(v) {
  let n = clean(v).replace(/[\u200b-\u200f\u202a-\u202e\ufeff]/g, '');
  if (!n || /[{}%[\]@\\/]|https?:|www\.|\d/i.test(n)) return '';
  n = n.split(' ')[0].replace(/[^\p{L}\p{M}'\u2019.-]/gu, '').replace(/^[.'\u2019-]+|[.'\u2019-]+$/g, '');
  if (!/\p{L}/u.test(n) || /^(null|undefined|none|test|guest|attendee|name|firstname|n\.?a)$/i.test(n)) return '';
  if (n.length > 1 && (n === n.toUpperCase() || n === n.toLowerCase())) n = n.toLowerCase().replace(/(^|[-'\u2019])(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
  const g = [...n]; return g.length > 16 ? g.slice(0, 16).join('') : n;
}

const title = s => s.toLowerCase().replace(/(^|[\s-])\p{L}/gu, c => c.toUpperCase());
const AMT = f => { const n = +((PJ.discount.match(/[\d,.]+/) || ['0'])[0].replace(/,/g, '')); return PJ.discount.replace(/[\d,.]+/, () => Math.round(n * f).toLocaleString('en-US')).replace(/\s*OFF\s*$/i, ''); };
function applySettings(cfg, base) {
  CFG = cfg; BASE = base;
  const o = cfg.offer || {}, h = cfg.host || {}, g = o.gift || {}, names = Array.isArray(o.bonuses) ? o.bonuses.map(clean) : [];
  const count = names.length || Math.max(0, parseInt(o.bonuses, 10) || 0), one = count === 1;
  const bonusWord = clean(o.bonusLabel || 'Fast-Action Bonuses'), ticket = /ticket/i.test(g.type || g.name || '');
  PJ = {
    program: clean(cfg.program), brand: clean(cfg.brand && cfg.brand.name), workshop: clean(cfg.workshop), host: clean(h.name),
    discount: clean(o.discount), days: parseInt(o.guaranteeDays, 10) || 0, bonuses: count, bonusNames: names, bonusName: one ? bonusWord.replace(/es$/i, '') : bonusWord,
    gift: clean(g.name || (ticket ? 'Golden Ticket' : 'Mystery Box')), ticket, spots: parseInt(o.spots, 10) || 0, spotsLeft: parseInt(o.spotsLeft, 10) || 0,
    priceNow: clean(o.priceNow), priceFull: clean(o.priceFull), priceWords: clean(o.priceWords || 'just'), price: !!(o.priceNow && o.priceFull),
    bonusValue: clean(o.bonusValue), goneLater: clean(o.goneLater),
    codes: (Array.isArray(o.codes) ? o.codes : []).map(c => ({ what: clean(c.what || c), code: clean(c.code) })).filter(c => c.what).slice(0, 3),
    accent: (cfg.brand && cfg.brand.accent) || '#ff8a1f'
  };
  TKN = {
    disc: PJ.discount, amt: AMT(1), days: PJ.days, GUAR: PJ.days + '-DAY GUARANTEE', Guar: PJ.days + '-Day Guarantee', GD: PJ.days + '-DAY', n: PJ.bonuses,
    BONS: PJ.bonuses + ' ' + PJ.bonusName.toUpperCase(), Bons: PJ.bonuses + ' ' + PJ.bonusName, BonW: one ? 'Bonus' : 'Bonuses', BONW: one ? 'BONUS' : 'BONUSES',
    GIFT: PJ.gift.toUpperCase(), gift: PJ.gift, program: PJ.program, workshop: PJ.workshop, host: PJ.host, name: cleanName(cfg.attendee && cfg.attendee.firstName)
  };
}
/* Words in {braces} become the setting. {NAME} disappears cleanly, comma included, when there is no name. */
const tk = s => {
  if (typeof s !== 'string' || !s.includes('{')) return s;
  if (!TKN.name) s = s.replace(/\s*,?\s*\{NAME\}\s*([,:!?.]?)\s*/gi, (m, p, i) => (i === 0 ? '' : /[,:]/.test(p) || !p ? ' ' : p + ' ')).trim().replace(/^\p{Ll}/u, c => c.toUpperCase());
  return s.replace(/\{(\w+)\}/g, (m, k) => /^name$/i.test(k) ? TKN.name : k in TKN ? TKN[k] : m);
};

/* The buy link. Read fresh on every render so tracking parameters added late still count. */
const LINK = () => { const l = CFG.link, u = String((typeof l === 'function' ? l() : l) || ''); return /^https?:\/\//i.test(u) ? u.replace(/"/g, '%22') : '#'; };

/* The link as people read it: no https, no www, no tracking */
const LINKTEXT = () => { const o = CFG.offer || {}; return clean(o.linkText) || LINK().replace(/^https?:\/\/(www\.)?/, '').replace(/[?#].*$/, '').replace(/\/$/, ''); };
const asset = p => /^(https?:|data:|blob:|\/)/.test(p) ? p : BASE + p;
const A = n => asset('assets/img/' + n + '.webp');
const ms = s => { s = Math.max(0, s | 0); const p = n => String(n).padStart(2, '0'); return p(s / 60 | 0) + ':' + p(s % 60); };
const RD = (i, k) => { const v = Math.sin((i + 1) * k) * 1e4; return v - Math.floor(v); };

/* Biggest size that fits w x h. Tries narrow to wide letter shapes, so a line fills its width without going over. */
const FIT = (el, w, h) => {
  let best = null;
  for (const s of [62, 68, 75, 82, 90, 100, 112, 125]) {
    el.style.fontStretch = s + '%'; el.style.fontSize = '200px';
    const z = 200 * w / Math.max(1, el.offsetWidth - 16);
    if (z <= h) { best = [s, z]; break; }
    best = [s, z];
  }
  el.style.fontStretch = best[0] + '%'; const z = Math.min(best[1], h); el.style.fontSize = z + 'px'; return z;
};
/* Fill {tokens} left in text */
const WALK = root => {
  const w = document.createTreeWalker(root, 4); let t;
  while ((t = w.nextNode())) if (t.data.includes('{')) t.data = tk(t.data);
  root.querySelectorAll('[data-k]').forEach(e => { e.dataset.k = tk(e.dataset.k); });
};


  // src/assets.js
/* Files each piece uses. The loader reads this so a piece is ready before its time. Built by looking at the drawn pieces. */
const LIST = {
  'TOP-TAG-STAY-1': ["t2p", "", 0, 0],
  'TOP-TAG-STAY-2': ["t2t", "", 0, 0],
  'TOP-TAG-DEADLINE-1': ["", "", 0, 0],
  'TOP-TAG-DEADLINE-2': ["", "", 0, 0],
  'TOP-BUTTON-1': ["", "", 0, 0],
  'TOP-BANNER-OPEN-1': ["", "", 1, 0],
  'TOP-BANNER-DEADLINE-1': ["", "", 0, 0],
  'TOP-BANNER-DEADLINE-2': ["", "", 0, 0],
  'BELOW-BANNER-DEADLINE-1': ["alarm", "", 0, 0],
  'RIGHT-PANEL-WELCOME-1': ["bgb2 hand", "", 0, 0],
  'RIGHT-PANEL-STAY-1': ["e_v2 q_v2", "v2", 0, 0],
  'RIGHT-PANEL-STAY-2': ["bgt2 ticket", "", 0, 0],
  'RIGHT-PANEL-GUARANTEE-1': ["e_n8 q_n8", "n8", 0, 0],
  'RIGHT-PANEL-BONUS-1': ["e_n1 q_n1", "n1", 0, 0],
  'RIGHT-PANEL-BONUS-2': ["e_n2 q_n2", "n2", 0, 0],
  'RIGHT-PANEL-BONUS-3': ["e_n3 q_n3", "n3", 0, 0],
  'RIGHT-PANEL-BONUS-4': ["e_n4 q_n4", "n4", 0, 0],
  'RIGHT-PANEL-BONUS-5': ["e_n5 q_n5", "n5", 0, 0],
  'RIGHT-PANEL-BONUS-6': ["e_v9 q_v9", "v9", 0, 0],
  'RIGHT-PANEL-OPEN-1': ["k_box k_shield k_six k_tag k_tkt oc_a", "", 1, 0],
  'RIGHT-PANEL-DISCOUNT-1': ["e_n12 q_n12", "n12", 0, 0],
  'RIGHT-PANEL-SPOTS-1': ["e_n10 q_n10", "n10", 0, 0],
  'RIGHT-PANEL-SPOTS-2': ["e_n11 q_n11", "n11", 0, 0],
  'RIGHT-PANEL-NEW-MEMBERS-1': ["e_v10 q_v10", "v10", 0, 0],
  'RIGHT-PANEL-NEW-MEMBERS-2': ["e_n6 q_n6", "n6", 0, 0],
  'RIGHT-PANEL-JOIN-1': ["e_n13 q_n13", "n13", 0, 0],
  'RIGHT-PANEL-DEADLINE-1': ["bgv nbell", "", 0, 0],
  'RIGHT-PANEL-DEADLINE-2': ["bgb", "", 0, 0],
  'RIGHT-PANEL-DEADLINE-3': ["e_v11 q_v11", "v11", 0, 0],
  'RIGHT-PANEL-DEADLINE-4': ["alarm bgr", "", 0, 0],
  'OFFER-CARD-1': ["oc_f", "", 1, 0],
  'OFFER-CARD-DEADLINE-1': ["alarm", "", 1, 0],
  'TOP-RIGHT-MESSAGE-1': ["", "", 0, 0],
  'TOP-RIGHT-DEADLINE-1': ["alarm bgv", "", 0, 0],
  'TOP-RIGHT-DEADLINE-2': ["", "", 1, 0],
  'TOP-RIGHT-DEADLINE-3': ["", "", 0, 1],
  'BOTTOM-RIGHT-DM-HELLO-1': ["", "", 0, 1],
  'BOTTOM-RIGHT-DM-LINK-1': ["", "", 1, 1],
  'BOTTOM-RIGHT-DM-LINK-2': ["", "", 0, 1],
  'BOTTOM-RIGHT-DM-JOIN-1': ["", "", 1, 1],
  'BOTTOM-RIGHT-DM-DEADLINE-1': ["", "", 0, 1],
  'BOTTOM-RIGHT-DM-DEADLINE-2': ["", "", 1, 1],
  'BOTTOM-RIGHT-DM-DEADLINE-3': ["", "", 0, 1],
  'RIGHT-PANEL-DEADLINE-5': ["n_bell", "", 0, 0],
  'RIGHT-PANEL-SEAT-1': ["n_badge", "", 0, 0],
  'TOP-RIGHT-PRICE-1': ["", "", 0, 0],
  'TOP-RIGHT-NOTICE-1': ["", "", 0, 1],
  'TOP-RIGHT-NOTES-1': ["", "", 0, 0],
  'TOP-RIGHT-SPOTS-1': ["", "", 0, 0],
  'BOTTOM-RIGHT-DM-WAIT-1': ["", "", 0, 1],
  'BOTTOM-RIGHT-DM-PRICE-1': ["", "", 0, 1],
  'BOTTOM-RIGHT-DM-LINK-3': ["", "", 1, 1],
  'OFFER-CARD-2': ["n_tight", "", 1, 0],
  'TOP-BANNER-MESSAGE-1': ["", "", 0, 1],
  'TOP-BANNER-LINK-1': ["", "", 0, 0],
  'TOP-BANNER-CODES-1': ["", "", 0, 0],
  'EXIT-POP-1': ["xc1 xc2 xc2b xc3 xc4 xc5 xr", "", 0, 0],
};
const TICKET = ['t2t', 'k_tkt', 'xc5'], BOX = ['t2p', 'k_box', 'xc4'];
const NEEDS = (code, PJ) => {
  const l = LIST[code] || ['', '', 0, 0], skip = code.includes('STAY') ? [] : [...(PJ.ticket ? BOX : TICKET)];
  if (code === 'EXIT-POP-1') skip.push(PJ.bonuses === 5 ? 'xc2' : 'xc2b');
  return { img: l[0].split(' ').filter(x => x && !skip.includes(x)), video: l[1].split(' ').filter(Boolean), stack: l[2], host: l[3] };
};
const FILES = LIST;


  // src/pieces.js
/* ROOM KIT / pieces.js
   Every piece, each registered under its code. A piece is a function that gets `a` and fills its own spot only.
   a.mobile  phone layout or not              a.name()   attendee first name, or ''
   a.slot(n) the box to fill                  a.side     the right column box, for panels
   a.after(ms,fn) a.every(ms,fn)              timers that end with the piece
   a.left()  seconds until the close          a.min() a.under()  whole minutes left, rounded / rounded up
   a.stay    how long a panel stays, in ms    a.done()   take the piece down
   Words in {braces} are filled from the settings (core.js, TKN). */
const PIECES = {};
const piece = (code, spot, name, run, more = {}) => {
  PIECES[code] = { code, spot, name, run, ...more };
};
const MIN = (a) => `<var data-mn>${a.min()}</var>`,
  MINS = (a) => `<var data-mp>MINUTE${a.min() === 1 ? '' : 'S'}</var>`;
const FC = ['#ffd576', '#fff2cf', '#ff7eb6', '#8b5cff', '#5cc8ff', '#4be0a0'];
const CI = () =>
  `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#22c777"/><path d="M7 12.400l3.300 3.300L17 9" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const AR = '<svg viewBox="0 0 24 24"><path d="M4 12h15M13 5.500l6.500 6.500-6.500 6.500"/></svg>';
const GOLD = 'linear-gradient(180deg,#fffdf0 14%,#ffe690 38%,#ffbe32 58%,#ffd768 72%,#fff0b8 88%)';
const B9 = (u, t, c = '') => `<a class="B ${c}" href="${u}" target="_blank"><span>${t}</span>${AR}</a>`;
const AR9 = '<i><svg viewBox="0 0 24 24"><path d="M4 12h15M13 5.500l6.500 6.500-6.500 6.500"/></svg></i>';
const CK9 = (c = '#12b866', k = '#fff') =>
  `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11.500" fill="${c}"/><path d="M6.800 12.400l3.500 3.500 7-7.400" fill="none" stroke="${k}" stroke-width="2.900" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const CLK9 = '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8.500"/><path d="M12 8.500V13l3 2M9.500 2h5"/></svg>';
const STR9 =
  '<svg viewBox="0 0 24 24" width="24" height="24"><path fill="#fff" d="M12 2.600l2.850 6.050 6.550.85-4.800 4.550 1.200 6.550L12 17.400l-5.800 3.200 1.200-6.550-4.800-4.550 6.550-.85z"/></svg>';
const UP = (s) => s.toUpperCase();
const COL9 = ['#ffd84a', '#ff5fa8', '#4db8ff', '#45e08a', '#ffffff', '#ff8a3d', '#a78bff'];
const PHOTO = (a) => `<img src="${a.img.host}" alt="">`;
const STK = (a, s) => `<img src="${a.img.stack}" alt="" style="${s}">`;
const PO = (ls, cap, c = '', d = 0.9) =>
  `<div class="po ${c}">${ls.map((t, i) => `<span data-pf="${cap}" style="animation-delay:${d + i * 0.12}s">${t}</span>`).join('')}</div>`;
const SPL = (s) => {
  const w = s.toUpperCase().split(' ');
  if (w.length < 2) return w;
  let b = [1e9, 1];
  for (let i = 1; i < w.length; i++) {
    const q = Math.abs(w.slice(0, i).join(' ').length - w.slice(i).join(' ').length);
    if (q < b[0]) b = [q, i];
  }
  return [w.slice(0, b[1]).join(' '), w.slice(b[1]).join(' ')];
};
const BB = (a, t, s = '', { h = 60, c = '', f = 0.36, sm = 17 } = {}) =>
  s
    ? `<a class="fb bb14 two ${c}" href="${LINK()}" target="_blank" style="--h:${h}px;--fs:${(h * f).toFixed(1)}px;--ss:${sm}px"><span class="tx14"><b>${t}</b><small>${s}</small></span>${AR9}</a>`
    : `<a class="fb bb14 ${c}" href="${LINK()}" target="_blank" style="--h:${h}px;--fs:${(h * f).toFixed(1)}px"><span class="r1"><b>${t}</b>${AR9}</span></a>`;
const C8 = '<em class="ck" data-clk>00:00</em>';
const FB = (t = 'GET STARTED NOW', { s = '', h = 0, c = '', clk = 0, ar = 1, st = '' } = {}) =>
  `<a class="fb ${c}" href="${LINK()}" target="_blank" style="${h ? `--h:${h}px;` : ''}${st}"><span><b data-fb>${t}</b>${s ? `<small data-fb>${s}</small>` : ''}</span>${clk ? C8 : ''}${ar ? AR9 : ''}</a>`;
const DM = (a, body, { btn = '', timer = 0, tag = '(Direct Message)' } = {}) => {
  const n = a.name();
  return `<div class="fk9 dm"><div class="wh">${PHOTO(a)}<div class="a"><b>${PJ.host}</b><span>${n && !timer ? 'to ' + n + ' ' : ''}<em>${tag}</em></span></div>${timer ? `<div class="clkb" style="background:linear-gradient(180deg,#f23a42,#c30d18);padding:8px 12px"><b class="ck" data-clk style="font-size:25px">00:00</b></div>` : ''}</div>${body}${btn}</div>`;
};
const PR14 = (a) => {
  const w = PJ.program.toUpperCase().split(/\s+/),
    l = w.length > 1 ? w.pop() : '';
  return `<div class="pr14"><b data-pf="34">${w.join(' ')}</b>${l ? `<b class="r" data-pf="${w.length > 1 || l.length > 6 ? 46 : 40}">${l}</b>` : ''}</div>`;
};
const SPLIT = (a, l, { t = 'WORKSHOP<br>CLOSES IN', c = '' } = {}) =>
  `<a class="spl ${c}" href="${LINK()}" target="_blank"><span class="s1"><small>${t}</small><b class="ck" data-clk>00:00</b></span><span class="s2"><span class="fx6"><b data-pf="${a.mobile ? 27 : 29}">${l}</b></span>${AR9}</span></a>`;
const PN16 = '<svg viewBox="0 0 24 24"><path d="M14 2l8 8-3 1-4 4 1 5-2 2-5-5-6 6v-2l5-5-5-5 2-2 5 1 4-4z"/></svg>';
const BC9 = [
  ['n1', '#04123f', '#1f6bff', '#0a2f9a', '#bcd6ff'],
  ['n2', '#02210f', '#12a354', '#04552b', '#b9ffd6'],
  ['n3', '#17052e', '#8a2be2', '#4a0d8a', '#e6c8ff'],
  ['n4', '#2a0306', '#e01b2c', '#7a0410', '#ffc6c6'],
  ['n5', '#02201f', '#0fa79c', '#045a55', '#b4fff5'],
  ['9', '#2b1003', '#f0801a', '#8a3a04', '#ffe0bd'],
];
const SC10 = {
  b: ['n10', '#031a52', '#1e7bff', '#0a2f9a', '#bfe0ff'],
  r: ['n11', '#2a0205', '#e01b2c', '#7a0410', '#ffcdc6'],
  g: ['n12', '#012a17', '#12a354', '#04552b', '#bfffd8'],
  p: ['n13', '#1b0538', '#9a3cf0', '#4a0d8a', '#ecd2ff'],
};
const CT10 = (a, t) => {
  const n = a.name(),
    m = a.mobile;
  return BB(a, t, n ? 'LINK FOR ' + UP(n) : "HERE'S YOUR LINK", { h: m ? 70 : 92, f: m ? 0.43 : 0.37, sm: m ? 18.5 : 20 });
};
const FLIP10 = (a, from, to) => {
  const len = Math.max(2, String(from).length),
    pad = (v) => String(v).padStart(len, '0'),
    D = from - to,
    K = Math.min(D, 17),
    V = [from];
  for (let i = 1; i <= K; i++) V.push(Math.round(from - (D * i) / K));
  const t0 = 2.05,
    T = (i) => t0 + 0.085 * i + 0.007 * Math.max(0, i - K + 7) ** 2;
  return `<div class="fl10 w${len}">${Array.from({ length: len }, (_, c) => {
    let h = '',
      z = 1,
      pv = pad(from)[c];
    const H = (cl, ch, st) => `<i class="${cl}" style="${st}"><b>${ch}</b></i>`;
    h += H('t', pv, 'z-index:0') + H('u', pv, 'z-index:0');
    for (let i = 1; i <= K; i++) {
      const v = pad(V[i])[c];
      if (v == pv) continue;
      const t = T(i);
      z += 3;
      h +=
        H('t s', v, `z-index:${z};animation-delay:${t.toFixed(3)}s`) +
        H('t fa', pv, `z-index:${z + 1};animation-delay:${t.toFixed(3)}s`) +
        H('u fb1', v, `z-index:${z + 2};animation-delay:${(t + 0.07).toFixed(3)}s`);
      pv = v;
    }
    return `<span>${h}<em></em><em class="r"></em></span>`;
  }).join('')}</div>`;
};
const XPOP = (a, c, h) => {
  const e = a.el(`<div class="fk9 xp ${c}"><div class="bx"><div class="sn"></div>${h}</div></div>`);
  a.stage.appendChild(e);
  return e;
};
const SBG = (k, y, c) => `url(${A('bg' + k)}) 50% ${y} / ${/%/.test(y) ? 'cover' : 'auto 113%'} no-repeat,${c}`;
const BARS = (a, where, h) => {
  a.slot(where).innerHTML = h;
};
/* Videos. Every one plays once, muted, over its still picture. If it can't play, the still picture shows. */
const VID = {
  2: 'v2',
  9: 'v9',
  10: 'v10',
  11: 'v11',
  n1: 'n1',
  n2: 'n2',
  n3: 'n3',
  n4: 'n4',
  n5: 'n5',
  n6: 'n6',
  n8: 'n8',
  n10: 'n10',
  n11: 'n11',
  n12: 'n12',
  n13: 'n13',
};
const CONF = (api, cols, n = 110, IN, LF) => {
  const m = api.mobile,
    S = { x: 0, y: 0, w: api.side.clientWidth, h: api.side.clientHeight },
    d = api.el(`<div class="cfx" style="left:${LF ? S.x - S.w - 4 : S.x}px;top:${S.y}px;width:${S.w}px;height:${S.h}px"></div>`);
  d.innerHTML = Array.from({ length: m ? Math.min(70, n) : n }, (_, i) => {
    const L = i % 2,
      r = RD(i, 7.3),
      u = -(S.h * (0.35 + RD(i, 5.1) * 0.62)),
      w = 5 + RD(i, 9.1) * 6,
      k = i % 5;
    return `<i style="left:${L ? -6 : S.w + 2}px;top:${S.h * 0.93}px;--x:${((L ? 1 : -1) * (20 + RD(i, 3.7) * S.w * 0.98)) | 0}px;--u:${u | 0}px;--e:${(40 + RD(i, 2.3) * 120) | 0}px;--d:${(3 + RD(i, 4.4) * 2.2).toFixed(2)}s;--dl:${(1.15 + r * 0.45).toFixed(2)}s"><b style="--w:${k == 4 ? w * 0.55 : w}px;--h:${k == 4 ? w * 2.6 : k == 3 ? w : w * 1.5}px;--br:${k == 3 ? '50%' : '1.5px'};--c:${cols[i % cols.length]};--f:${(0.7 + RD(i, 6.6) * 1.3).toFixed(2)}s;--rx:${RD(i, 1.9).toFixed(2)};--ry:${RD(i, 8.8).toFixed(2)}"></b></i>`;
  }).join('');
  if (IN) {
    d.style.cssText = 'left:0;top:0;width:100%;height:100%;z-index:2';
    IN.appendChild(d);
  } else api.stage.appendChild(d);
};
const BURST = (a, { n = 70, x = 50, y = 30, w = 300, g = 500, d = 300, mode = 'burst', to, cols = COL9 } = {}) => {
  if (a.still) return;
  const o = to ? 0 : a.origin(),
    T = to || a.sky();
  if (o) {
    x = o.x;
    y = o.y;
  }
  T.insertAdjacentHTML(
    'beforeend',
    Array.from({ length: n }, (_, i) => {
      const r = RD(i, 7.7),
        q = RD(i, 3.1),
        z = RD(i, 11.3),
        an = mode == 'rain' ? 0 : mode == 'up' ? -Math.PI * (0.12 + 0.76 * r) : r * 6.283,
        k = 0.35 + 0.65 * q,
        X = mode == 'rain' ? (r - 0.5) * 90 : Math.cos(an) * w * k,
        Y = mode == 'rain' ? 30 : Math.sin(an) * w * 0.8 * k,
        s = 4 + z * 5;
      return `<i class="cf9" style="left:${mode == 'rain' ? r * 100 : x}%;top:${mode == 'rain' ? -3 : y}%;width:${s.toFixed(1)}px;height:${(s * (0.5 + q)).toFixed(1)}px;background:${cols[i % cols.length]};--x:${X.toFixed(0)}px;--y:${Y.toFixed(0)}px;--g:${(g * (0.6 + 0.6 * z)).toFixed(0)}px;--r:${((400 + 900 * q) * (i % 2 ? 1 : -1)) | 0}deg;--t:${(2.4 + 2.2 * z).toFixed(2)}s;--dl:${(d + (mode == 'rain' ? q * 1600 : q * 160)) | 0}ms"></i>`;
    }).join(''),
  );
};
const RP = (a, h, { bg = '', ray = 1, cls = '', st = '', stage = '' } = {}) => {
  const e = a.el(
    `<div class="fk9 rp ${cls}" style="${st}"><div class="bg ${stage ? 'st' : ''}" style="${bg ? `background:${bg};` : ''}--stg:url(${stage ? A(stage) : ''})"></div>${ray ? '<div class="ray"></div>' : ''}${h}</div>`,
  );
  a.side.appendChild(e);
  a.after(a.stay, () => {
    e.classList.add('lv14');
    a.after(520, a.done);
  });
  return e;
};
/* Full-column panel with a picture or video in the middle. The picture gets the space the words leave free. */
const SHOWQ = (api, p0) => {
  const p = { ...p0 };
  for (const k in p) if (typeof p[k] == 'string') p[k] = tk(p[k]);
  const tl = (q) => (typeof q == 'function' ? (n) => tl(q(n)) : q && q.map((l) => [l[0], tk(l[1])]));
  p.lines = tl(p.lines);
  p.ml = tl(p.ml);
  if (typeof p0.s == 'function') p.s = (n) => tk(p0.s(n));
  const D = api.side,
    m = api.mobile,
    n = api.name(),
    W = D.clientWidth,
    H = D.clientHeight,
    LL = (m && p.ml) || p.lines,
    L = typeof LL == 'function' ? LL(n.toUpperCase()) : LL,
    S = typeof p.s == 'function' ? p.s(n) : p.s;
  const phone = m && p.ph,
    AS = phone ? 0.75 : 0.5625;
  let iw = 100,
    ih = 100 / AS,
    top = 0;
  const px = (y) => top + ih * y;
  const P =
    api.el(`<div class="q q${p.a} ${p.big ? 'big' : ''}" style="--b:${p.b};--m:${p.m};--e:${p.e};--fd:${p.fd || 0.28}s;--ga:${p.ga};--gw:${p.gw};--p1:${p.p1 || ''};--p2:${p.p2 || ''}"><div class="artz"><div class="bl Q-${phone ? p.ph : p.a}"></div><div class="bl rr Q-${phone ? p.ph : p.a}"></div><div class="art Q-${phone ? p.ph : p.a}"></div></div><div class="shade"></div><div class="flash"></div>
<div class="hd">${L.map((l, i) => `<span class="L ${l[0]}" style="animation-delay:${(p.ld && p.ld[i]) || 0.3 + i * 0.13}s,${((p.ld && p.ld[i]) || 0.3 + i * 0.13) + 1}s">${l[1]}</span>`).join('')}${p.clkTop ? '<span class="ck" data-tx data-w>00:00</span>' : ''}${S ? `<p class="S">${S}</p>` : ''}</div>
<div class="ft">${p.clk ? '<span class="ck" data-tx data-w>00:00</span>' : ''}${p.fts ? `<p class="S" style="text-align:center;margin:0 auto">${p.fts}</p>` : ''}${p.ft || ''}${p.cta ? B9(LINK(), p.cta, (p.wh ? 'wh ' : '') + (p.cta.length > 18 ? 'lg' : '')) : ''}</div></div>`);
  D.appendChild(P);
  /* motion */
  const Ar = P.querySelector('.art');
  if (p.v && !phone && VID[p.a] && api.video) {
    {
      api.video(Ar, VID[p.a]);
    }
  }
  /* type */
  const hd = P.querySelector('.hd'),
    tw = p.nx ? W - (m ? 32 : 36) : m ? W - 100 : W - 44,
    [hx, hmx] = p.hh || [104, 60];
  const lay = () => {
    const cap = m ? (L.length > 2 ? 50 : hmx) : L.length > 2 ? 92 : hx;
    let w = tw;
    if (L.length) {
      const E = [...hd.querySelectorAll('.L')];
      E.forEach((e) => FIT(e, w, cap));
      /* keep every line the same width */ const mn = Math.min(...E.map((e) => e.offsetWidth - e.offsetWidth * 0.0));
      if (mn < w * 0.97 && (!p.nx || mn > w * 0.72)) E.forEach((e) => FIT(e, mn - 4, cap));
    }
    P.querySelectorAll('.ck[data-w]').forEach((e) => {
      const t = e.textContent;
      e.textContent = '00:00';
      FIT(e, m ? (p.clkTop ? W - 110 : W * 0.62) : W - (p.clkTop ? 44 : 64), p.clkTop ? (m ? 104 : 150) : m ? 84 : 118);
      e.textContent = t;
      e.style.marginBottom = '.0em';
    });
    const ft = P.querySelector('.ft'),
      fT = ft.children.length ? ft.offsetTop : H,
      hH = hd.offsetHeight;
    /* the picture gets exactly the space the words leave free */
    let hT = p.nx ? (m ? 15 : 34) : m ? 22 : 64,
      z0,
      z1;
    if (p.bot) {
      hT = H - hH - (m ? 20 : 46);
      z0 = m ? 12 : 26;
      z1 = hT - (m ? 8 : 22);
    } else if (p.clkTop) {
      z0 = m ? 14 : 54;
      z1 = 0;
    } else {
      z0 = hT + hH + (m ? 7 : 20);
      z1 = fT - (m ? 6 : 16);
    }
    const O9 = phone ? p.po : p.o,
      mw = (W - (m ? 28 : 20)) / O9[2];
    let k9 = p.clkTop ? mw : Math.min(mw, ((z1 - z0) * AS) / (O9[1] - O9[0]));
    if (p.clkTop && m) k9 = Math.min(k9, (H * 0.29 * AS) / (O9[1] - O9[0]));
    k9 = Math.min(k9, m ? W * 1.12 : W / 0.62);
    if (p.stack || p.full) k9 = Math.max(k9, W);
    iw = k9;
    ih = iw / AS;
    const oh = (O9[1] - O9[0]) * ih;
    top = (p.clkTop ? z0 : z0 + (z1 - z0 - oh) / 2) - O9[0] * ih;
    if (p.clkTop) {
      z1 = z0 + oh;
      hT = z1 + (fT - z1 - hH) / 2;
    }
    if (p.stack) top = Math.max(fT - (m ? 26 : 40) - ih * 0.72, 0 - ih * 0.12);
    hd.style.top = hT + 'px';
    const A9 = P.querySelector('.art');
    A9.style.cssText = `width:${iw}px;height:${ih}px;top:${top}px`;
    A9.classList.toggle('sd', iw < W + 2);
    A9.classList.toggle('vt', top > -2);
    A9.classList.toggle('vb', top + ih < H + 2);
    P.querySelectorAll('.bl').forEach((e) => {
      const t0 = Math.min(top, 0),
        b0 = Math.max(top + ih, H);
      e.style.cssText = `display:${iw < W + 2 ? 'block' : 'none'};top:${t0}px;height:${b0 - t0}px;background-size:${iw * 14}px 100%`;
    });
    P.style.setProperty('--s1', hT + hH + 10 + 'px');
    P.style.setProperty('--s2', fT - 34 + 'px');
    P.style.setProperty('--s3', fT + 30 + 'px');
    P.querySelectorAll('[data-p]').forEach((e) => {
      const [y, w, h] = e.dataset.p.split(',').map(Number);
      e.style.top = px(y) + 'px';
      e.style.width = w * iw + 'px';
      e.style.height = h * ih + 'px';
      e.style.setProperty('--u', iw + 'px');
    });
    if (p.stack) {
      const s = P.querySelector('.stq'),
        bt = hT + hH + (m ? 6 : 26),
        sy = px(0.625),
        r = s.naturalWidth / s.naturalHeight || 1.45,
        w = Math.min(W - (m ? 90 : 22), (sy - bt) * r);
      s.style.width = w + 'px';
      s.style.top = sy - w / r + 'px';
    }
    const cx = P.querySelector('.cfx');
    if (cx) {
      const a = hT - 10,
        b = hT + hH + 8,
        g = `linear-gradient(#000 ${a - 24}px,transparent ${a}px,transparent ${b}px,#000 ${b + 26}px)`;
      cx.style.maskImage = cx.style.webkitMaskImage = g;
      const o = P.querySelector('.ov');
      if (o) {
        const w = O9[2] * iw * 0.94,
          x = (W - w) / 2,
          y = px(O9[0] + (p.tag ? 0.075 : 0.13)),
          h = px(O9[1]) - y;
        cx.style.clipPath = `path(evenodd,"M0 0H${W}V${H}H0Z M${x} ${y}h${w}v${h}h${-w}z")`;
      }
    }
    P.querySelectorAll('[data-f]').forEach((e) => {
      const [w, h] = e.dataset.f.split(',').map(Number);
      const t = e.textContent;
      if (e.dataset.k) e.textContent = e.dataset.k;
      FIT(e, w * iw, h * iw);
      e.textContent = t;
    });
  };
  if (p.stack) P.insertBefore(api.el(`<img class="stq" src="${api.img.stack}" alt="">`), hd);
  if (p.badge)
    P.insertBefore(
      api.el(
        `<div class="ov" data-p=".462,.38,.3" style="left:50%;transform:translateX(-50%);align-content:center;gap:calc(var(--u)*.05)"><span style="font:700 calc(var(--u)*.034)/1.2 RKArchivo;letter-spacing:-.005em;color:#cfd8ff">${PJ.workshop}</span><span class="L g" data-f=".355,.12" style="animation-delay:.6s,1.8s">${(n || 'Welcome').toUpperCase()}</span><span style="font:700 calc(var(--u)*.036)/1 RKArchivo;color:#fff">${n ? 'Workshop guest' : 'Workshop guest'}</span></div>`,
      ),
      hd,
    );
  if (p.tag)
    P.insertBefore(
      api.el(
        `<div class="ov" data-p=".475,.44,.32" style="left:50%;transform:translateX(-50%);align-content:center;--ga:linear-gradient(180deg,#fff 30%,#ffe3c4);--e:#6d0008"><span class="L g" data-f=".40,.2" data-k="{amt}" data-cnt style="animation-delay:.5s,3.4s;font-variant-numeric:tabular-nums">{amt}</span><span class="L g" data-f=".40,.2" style="--gp:calc(var(--u)*.034);animation-delay:.62s,3.5s">OFF</span></div>`,
      ),
      hd,
    );
  if (p.ring)
    P.insertBefore(
      api.el(
        `<div class="ov" data-p=".5,.6,.3375" style="left:50%;transform:translate(-50%,-50%)"><span class="ck" data-sec data-f=".4,.42" data-k="60">60</span></div>`,
      ),
      hd,
    );
  if (p.cf && !api.still) {
    CONF(api, p.cf, 110, P);
    api.mobile || p.nr || CONF(api, p.cf, 36, 0, 1);
  }
  lay();
  api.relay = lay;
  const si = P.querySelector('.stq');
  si && !si.complete && (si.onload = lay);
  if (p.cd)
    api.room.querySelectorAll('.cfx i').forEach((e) => e.style.setProperty('--dl', parseFloat(e.style.getPropertyValue('--dl')) + p.cd + 's'));
  let o = '';
  const tick = () => {
    const l = api.left(),
      s = api.ms(l);
    if (s == o) return;
    o = s;
    P.querySelectorAll('[data-tx]').forEach((e) => (e.textContent = s));
    P.querySelectorAll('[data-sec]').forEach((e) => (e.textContent = Math.ceil(l)));
  };
  tick();
  api.every(200, tick);
  const ct = P.querySelector('[data-cnt]');
  if (ct) {
    ct.textContent = AMT(0);
    for (let i = 1; i <= 20; i++) api.after(900 + i * 95, () => (ct.textContent = AMT(i / 20)));
  }
  const back = () => {
    if (P.classList.contains('out')) return;
    P.classList.add('out');
    api.after(480, api.done);
  };
  api.after(api.stay, back);
};
const LOOK = {
  1: {
    a: 2,
    o: [0.315, 0.8, 0.63],
    v: 'loop',
    b: '#17052e',
    m: '#8a1fc4',
    e: '#5a0a7a',
    ga: GOLD,
    gw: 'linear-gradient(180deg,#fff 26%,#ffc4f6 88%)',
    lines: [
      ['w', 'STAY TO'],
      ['g', 'THE END'],
    ],
    s: 'Your {gift} opens when the workshop ends.',
  },
  6: {
    a: 7,
    o: [0.332, 0.77, 0.65],
    b: '#01191d',
    m: '#0b8c96',
    e: '#00484f',
    ga: GOLD,
    gw: 'linear-gradient(180deg,#fff 26%,#a8fff2 90%)',
    lines: [
      ['g', '{GD}'],
      ['w', 'GUARANTEE'],
    ],
    s: 'You are covered for {days} days.',
    cta: 'GET STARTED NOW',
    cf: ['#74ebe3', '#fff', '#ffd576', '#2aa7ff'],
  },
  8: {
    a: 9,
    fd: 0.62,
    ld: [0.75, 0.92],
    o: [0.392, 0.78, 0.6],
    v: 'once',
    b: '#23051f',
    m: '#e0318a',
    e: '#7a0a4a',
    ga: GOLD,
    gw: 'linear-gradient(180deg,#fff 26%,#ffc6e2 90%)',
    lines: [
      ['g', 'BONUS 3'],
      ['w', 'JUST LANDED'],
    ],
    s: 'Three down. Three more to come.',
    ft: '',
    cta: 'GET STARTED NOW',
    cf: ['#ffb27a', '#fff', '#ffd576', '#ff5fa8'],
  },
  9: {
    a: 10,
    fd: 1.25,
    cd: 0.25,
    o: [0.345, 0.86, 0.69],
    v: 'once',
    b: '#2a0714',
    m: '#c4566a',
    e: '#8a2440',
    ga: GOLD,
    gw: 'linear-gradient(180deg,#fff 26%,#ffdcd8 90%)',
    lines: [
      ['w', '{JOIN}'],
      ['g', 'JUST'],
      ['g', 'JOINED!'],
    ],
    ml: [
      ['w', '{JOIN}'],
      ['g', 'JUST JOINED!'],
    ],
    s: 'Say welcome in the chat.',
    cta: 'JOIN US INSIDE',
    cf: FC,
  },
  10: {
    a: 11,
    o: [0.33, 0.79, 0.44],
    v: 'loop',
    b: '#1d0602',
    m: '#d1420a',
    e: '#7a1c00',
    ga: 'linear-gradient(180deg,#fffbe0 14%,#ffd968 40%,#ff9a1f 64%,#ffc04a 80%,#ffe9a8 90%)',
    gw: 'linear-gradient(180deg,#fff 26%,#ffd9b8 90%)',
    hh: [90, 54],
    lines: [
      ['w', 'TIME IS'],
      ['g', 'RUNNING OUT'],
    ],
    s: '',
    clk: 1,
    cta: 'CLAIM MY {disc}',
    wh: 1,
  },
};
const Vp = (i, o) => ({ ...LOOK[i], ...o });
const SW14 = (a, l, s2, c = '') => {
  const o = a.side.querySelector('.q .B');
  if (o) o.outerHTML = BB(a, l, s2, { h: a.mobile ? 72 : 86, c: c + ' big14', f: a.mobile ? 0.49 : 0.38, sm: a.mobile ? 20 : 19 });
};
const SWAP = (a, l, s, c) => {
  const o = a.side.querySelector('.q .B');
  if (o) {
    o.outerHTML = FB(l, { s: '', c: c, h: a.mobile ? 54 : 82 });
  }
};
const STG = (a, hd, obj, { bg, y, col, cls = '', c = '' }) => {
  const m = a.mobile;
  return RP(
    a,
    `<div class="hd6">${hd}</div><div class="ob6 ${cls}">${obj}</div><div class="tm6"><small>WORKSHOP CLOSES IN</small><b class="ck" data-clk>00:00</b></div><p class="ln6"><span data-fit="${m ? 15 : 17}">Claim your discount, bonuses, guarantee and more.</span></p>${FB('GET STARTED NOW', { h: m ? 56 : 90, c })}`,
    { cls: 'pn6', ray: 0, bg: SBG(bg, y, col) },
  );
};
const SCN10 = (a, k, o, lines, ft, x = '', ex = {}) => {
  const c = SC10[k];
  SHOWQ(
    a,
    Vp(8, {
      v: 'once',
      nx: 1,
      a: c[0],
      b: c[1],
      m: c[2],
      e: c[3],
      gw: `linear-gradient(180deg,#fff 30%,${c[4]} 92%)`,
      cta: '',
      s: '',
      f: '',
      ph: null,
      cf: null,
      ld: [0.15, 0.28, 0.41, 0.54],
      lines,
      ml: lines,
      o,
      ft,
      ...ex,
    }),
  );
  const P = a.side.querySelector('.q');
  P.classList.add('n10', 'k' + k);
  if (x) P.insertAdjacentHTML('beforeend', x);
  const V = P.querySelector('video');
  if (x && V) {
    /* numbers wait for the picture */ P.classList.add('wt');
    const go = () => P.classList.remove('wt');
    V.addEventListener('playing', go, { once: true });
    V.addEventListener('error', go, { once: true });
    a.after(1800, go);
  }
  return P;
};
const BONUS = (k) => (a) => {
  const c = BC9[k - 1],
    nm = PJ.bonusNames[k - 1] || '';
  SHOWQ(
    a,
    Vp(8, {
      nr: 1,
      a: c[0],
      b: c[1],
      m: c[2],
      e: c[3],
      gw: `linear-gradient(180deg,#fff 26%,${c[4]} 90%)`,
      cta: '',
      s: '',
      f: '',
      ld: [0.25, 0.92],
      lines: [
        ['w', 'FAST-ACTION'],
        ['g', 'BONUS #' + k],
      ],
      ft: nm ? PO(SPL(nm), a.mobile ? 40 : 66, 'ctr nm') : '<div style="height:10px"></div>',
    }),
  );
};
const OCB17 = (a, o = {}) => {
  const m = a.mobile,
    n = a.name();
  return BB(a, n ? 'LINK FOR ' + UP(n) : "HERE'S YOUR LINK", 'CLICK HERE TO GET STARTED', {
    h: m ? 62 : 78,
    f: m ? 0.4 : 0.335,
    sm: m ? 16 : 15.5,
    ...o,
  });
};
const OCT17 = (a, z = [40, 56]) => {
  const w = PJ.program.toUpperCase().split(/\s+/),
    l = w.length > 1 ? w.pop() : '';
  return `<div class="ot"><b data-pf="${z[0]}">${w.join(' ')}</b>${l ? `<b class="o_g" data-pf="${z[1]}">${l}</b>` : ''}</div>`;
};
const TAG = (a, t) => {
  return a.tag(
    `<div class="fk9 tg21 ${t ? 'zF t' : 'zC g'}"><img class="ob" src="${A(t ? 't2t' : 't2p')}" alt=""><span class="x"><b>STAY TO THE END</b><small>${t ? 'Activate' : 'Unlock'} Your ${a.gift}</small></span></div>`,
  );
};
const OCARD = (a) => {
  const m = a.mobile,
    S = `<img class="o_sk" src="${a.img.stack}" alt="">`,
    Z = [27, 36],
    W = (c, h) => `<div class="fk9 cd oc oc${c} ${m ? 'om' : 'od'}">${h}</div>`,
    rw = (t) => `<div class="o_mw"><div class="o_mi">${S}</div><div class="o_mt">${t}</div></div>`,
    OFFB = (z) => `<b class="o_off" data-pf="${z}">{disc}</b>`;
  return W(
    'B',
    m
      ? rw(OCT17(a, Z) + `<div class="o_rd">${OFFB(32)}</div><p class="o_pp">+ {n} {BonW} + Guarantee</p>`) + OCB17(a, { c: 'gn11' })
      : `<div class="o_hh">${OCT17(a, [40, 60])}<div class="o_rd">${OFFB(42)}</div><p class="o_pp">+ {n} {BonW} + {Guar}</p></div>${S}${OCB17(a, { c: 'gn11', h: 82 })}`,
  );
};

/* A client can bring its own artwork for this tag: offer.gift.tagImage = { desktop, phone } */
const giftTag = (a) => {
  const g = ((CFG.offer || {}).gift || {}).tagImage, u = g && (a.mobile ? g.phone || g.desktop : g.desktop);
  return u && `<img class="gtag" src="${asset(u)}" alt="Stay to the end to unlock your ${PJ.gift}" loading="eager" decoding="sync" style="display:block;height:${a.mobile ? 32 : 36}px;width:auto">`;
};
/* TOP-TAG-STAY-1 : Stay to the end tag, Mystery Box (canvas 1) */
piece('TOP-TAG-STAY-1', 'tag', 'Stay to the end tag, Mystery Box', (a) => (giftTag(a) ? a.tag(giftTag(a)) : TAG(a, false)), { num: 1, swap: 1 });
/* TOP-TAG-STAY-2 : Stay to the end tag, Golden Ticket (canvas 2) */
piece('TOP-TAG-STAY-2', 'tag', 'Stay to the end tag, Golden Ticket', (a) => TAG(a, true), { num: 2, swap: 1 });
/* TOP-TAG-DEADLINE-1 : Minutes left tag, counts down (canvas 24) */
piece(
  'TOP-TAG-DEADLINE-1',
  'tag',
  'Minutes left tag, counts down',
  (a) =>
    a.tag(
      `<div class="fk9 ts a">${CLK9}<span>${+a.under() > 60 ? "" : "ONLY "}<span data-min>${a.under()}</span> <var data-mq>${a.mobile ? 'MIN' : 'MINUTES'}</var> LEFT</span></div>`,
    ),
  { num: 24 },
);
/* TOP-TAG-DEADLINE-2 : Less than so many minutes tag (canvas 25) */
piece(
  'TOP-TAG-DEADLINE-2',
  'tag',
  'Less than so many minutes tag',
  (a) => a.tag(`<div class="fk9 ts b">${CLK9}<span>LESS THAN <span data-less>${a.less()}</span> ${a.mobile ? 'MIN' : 'MINUTES'} LEFT</span></div>`),
  { num: 25 },
);
/* TOP-BUTTON-1 : Get Started button in the top row (canvas 15) */
piece(
  'TOP-BUTTON-1',
  'button',
  'Get Started button in the top row',
  (a) => {
    a.slot('button').innerHTML =
      `<a class="fb tb2" href="${LINK()}" target="_blank"><span><b>${a.short ? 'JOIN NOW' : 'GET STARTED NOW'}</b></span>${AR9}</a>`;
  },
  { num: 15 },
);
/* TOP-BANNER-OPEN-1 : Enrollment is open banner (canvas 16) */
piece(
  'TOP-BANNER-OPEN-1',
  'above',
  'Enrollment is open banner',
  (a) => {
    const n = a.name(),
      m = a.mobile,
      T = (n ? UP(n) + ', ' : '') + 'ENROLLMENT IS OPEN';
    BARS(
      a,
      'above',
      `<div class="fk9 bar gn"><img class="im" src="${a.img.stack}" alt=""><div class="tx9"><h3 data-fit="${m ? 23 : 38}">${T}</h3><p>{disc} + {Guar} + {Bons}</p></div>${FB('GET STARTED NOW', { h: 62, st: m ? '' : 'width:272px' })}<div class="shn"></div></div>`,
    );
    BURST(a, { n: 80, mode: 'burst', x: m ? 50 : 36, y: 12, w: m ? 200 : 480, g: 420, d: 600 });
  },
  { num: 16 },
);
/* TOP-BANNER-DEADLINE-1 : Time is running out banner, red with timer (canvas 26) */
piece(
  'TOP-BANNER-DEADLINE-1',
  'above',
  'Time is running out banner, red with timer',
  (a) => {
    const n = a.name(),
      m = a.mobile;
    const ck = `<div class="clkb" style="background:linear-gradient(180deg,var(--k1),var(--k2));color:#1a0a00"><b class="ck" data-clk style="font-size:${m ? 28 : 44}px">00:00</b></div>`;
    BARS(
      a,
      'above',
      `<div class="fk9 bar rd">${ck}<div class="tx9"><h3 data-fit="${m ? 23 : 39}">TIME IS RUNNING OUT!</h3>${m ? '' : `<p>${n ? `<b style="color:var(--k1)">${n}</b>, claim` : 'Claim'} your discount + bonuses + guarantee + more</p>`}</div>${FB('GET STARTED NOW', { h: 64, st: m ? '' : 'width:270px' })}<div class="shn"></div></div>`,
    );
  },
  { num: 26 },
);
/* TOP-BANNER-DEADLINE-2 : Claim your discount banner, purple with timer (canvas 28) */
piece(
  'TOP-BANNER-DEADLINE-2',
  'above',
  'Claim your discount banner, purple with timer',
  (a) => {
    const m = a.mobile,
      dg = `<span class="dg4">${[0, 1, ':', 2, 3].map((i) => (i == ':' ? '<i>:</i>' : `<b data-dg="${i}">0</b>`)).join('')}</span>`;
    BARS(
      a,
      'above',
      `<div class="fk9 bar clm"><div class="tx9"><h3 data-fit="${m ? 22 : 37}">CLAIM YOUR <span style="color:#ffd84a">{disc}</span></h3><p>${m ? 'Before the clock hits zero' : 'Plus {Bons} and the {Guar}'}</p></div>${dg}${BB(a, 'CLAIM NOW', '', { h: 60, c: 'cl19', f: 0.42 })}<div class="shn"></div></div>`,
    );
  },
  { num: 28 },
);
/* BELOW-BANNER-DEADLINE-1 : Final minutes banner, red with timer (canvas 35) */
piece(
  'BELOW-BANNER-DEADLINE-1',
  'below',
  'Final minutes banner, red with timer',
  (a) => {
    const n = a.name(),
      m = a.mobile;
    BARS(
      a,
      'below',
      `<div class="fk9 bar rd fm4"><img src="${A('alarm')}" alt="">${m ? `<div class="tx9"><h3 data-fit="29">FINAL MINUTES</h3><p>{n} {BonW} END at 00:00</p></div><b class="ck" data-clk>00:00</b>` : `<div class="tx9"><h3 data-fit="35">FINAL MINUTES${n ? ', ' + UP(n) : ''}</h3><p data-fit="17">Special Workshop and {Bons} END at 00:00</p></div><b class="ck" data-clk>00:00</b>`}${FB('GET STARTED NOW', { h: 62, st: m ? '' : 'width:262px' })}<div class="shn"></div></div>`,
    );
  },
  { num: 35 },
);
/* RIGHT-PANEL-WELCOME-1 : Welcome panel (canvas 3) */
piece(
  'RIGHT-PANEL-WELCOME-1',
  'panel',
  'Welcome panel',
  (a) => {
    const m = a.mobile,
      n = a.name(),
      p = RP(
        a,
        `<div class="hd6">${PO(['WELCOME' + (n ? ',' : '')], m ? 66 : 104, 'ctr', 0.2)}${PO([n ? UP(n) + '!' : 'IN!'], m ? 66 : 92, 'ctr gld', 0.32)}</div><div class="hn6"><img src="${A('hand')}" alt=""></div><div class="ft6">${PO(['THANK YOU', 'FOR JOINING US'], m ? 40 : 74, 'ctr', 0.8)}<p class="wl9">You are in the right place.</p></div>`,
        { cls: 'wc6', ray: 0, bg: `url(${A('bgb2')}) 50% 0 / 100% 100% no-repeat,#241a86` },
      );
    BURST(a, { n: 60, mode: 'rain', to: p, d: 700, g: m ? 560 : 900 });
  },
  { num: 3 },
);
/* RIGHT-PANEL-STAY-1 : Stay to the end panel, Mystery Box (canvas 4) */
piece(
  'RIGHT-PANEL-STAY-1',
  'panel',
  'Stay to the end panel, Mystery Box',
  (a) =>
    SHOWQ(
      a,
      Vp(1, {
        nx: 1,
        v: 'once',
        s: '',
        lines: [['w', 'YOU HAVE A'], ...SPL(a.gift).map((t) => ['g', t])],
        ml: [
          ['w', 'YOU HAVE A'],
          ['g', UP(a.gift)],
        ],
        ft: PO(['STAY UNTIL THE END'], a.mobile ? 34 : 60, 'ctr', 0.7) + PO(['TO UNLOCK YOURS'], a.mobile ? 38 : 60, 'ctr gld', 0.82),
      }),
    ),
  { num: 4, swap: 1 },
);
/* RIGHT-PANEL-STAY-2 : Stay to the end panel, Golden Ticket (canvas 5) */
piece(
  'RIGHT-PANEL-STAY-2',
  'panel',
  'Stay to the end panel, Golden Ticket',
  (a) => {
    const m = a.mobile;
    const p = RP(
      a,
      `<div class="hd6">${m ? PO(['YOU HAVE A'], 44, 'ctr', 0.2) + PO([UP(a.gift)], 62, 'ctr gld', 0.32) : PO(['YOU HAVE A'], 70, 'ctr', 0.2) + PO(SPL(a.gift), 108, 'ctr gld', 0.32)}</div><div class="tk6"><div style="transform:rotate(${m ? 0 : 70}deg)"><img src="${A('ticket')}" alt="" style="width:${m ? 318 : 352}px"></div></div><p class="wl9 gft6">Stay until the end to <b>activate</b> your ${a.gift}.</p>`,
      { cls: 'tc6', ray: 0, bg: `url(${A('bgt2')}) 50% 0 / 100% 100% no-repeat,#0a1c5c` },
    );
    BURST(a, { n: 80, x: 50, y: 55, w: m ? 210 : 300, to: p, d: 2000, g: 380, cols: ['#ffe27a', '#fff6d0', '#ffb52a', '#ffffff'] });
  },
  { num: 5, swap: 1 },
);
/* RIGHT-PANEL-GUARANTEE-1 : Guarantee panel (canvas 8) */
piece(
  'RIGHT-PANEL-GUARANTEE-1',
  'panel',
  'Guarantee panel',
  (a) => {
    SHOWQ(
      a,
      Vp(6, {
        nr: 1,
        a: 'n8',
        v: 'once',
        cta: '',
        f: '',
        s: '',
        hh: [118, 64],
        o: [0.322, 0.772, 0.69],
        ft: PO(['YOU ARE COVERED', 'FOR {days} DAYS'], a.mobile ? 34 : 56, 'ctr tl'),
      }),
    );
  },
  { num: 8, needs: 'days' },
);
/* RIGHT-PANEL-BONUS-1 : Fast-Action Bonus #1 panel (canvas 9) */
piece('RIGHT-PANEL-BONUS-1', 'panel', 'Fast-Action Bonus #1 panel', BONUS(1), { num: 9, needs: 'bonus1' });
/* RIGHT-PANEL-BONUS-2 : Fast-Action Bonus #2 panel (canvas 10) */
piece('RIGHT-PANEL-BONUS-2', 'panel', 'Fast-Action Bonus #2 panel', BONUS(2), { num: 10, needs: 'bonus2' });
/* RIGHT-PANEL-BONUS-3 : Fast-Action Bonus #3 panel (canvas 11) */
piece('RIGHT-PANEL-BONUS-3', 'panel', 'Fast-Action Bonus #3 panel', BONUS(3), { num: 11, needs: 'bonus3' });
/* RIGHT-PANEL-BONUS-4 : Fast-Action Bonus #4 panel (canvas 12) */
piece('RIGHT-PANEL-BONUS-4', 'panel', 'Fast-Action Bonus #4 panel', BONUS(4), { num: 12, needs: 'bonus4' });
/* RIGHT-PANEL-BONUS-5 : Fast-Action Bonus #5 panel (canvas 13) */
piece('RIGHT-PANEL-BONUS-5', 'panel', 'Fast-Action Bonus #5 panel', BONUS(5), { num: 13, needs: 'bonus5' });
/* RIGHT-PANEL-BONUS-6 : Fast-Action Bonus #6 panel (canvas 14) */
piece('RIGHT-PANEL-BONUS-6', 'panel', 'Fast-Action Bonus #6 panel', BONUS(6), { num: 14, needs: 'bonus6' });
/* RIGHT-PANEL-OPEN-1 : Enrollment is now open panel (canvas 17) */
piece(
  'RIGHT-PANEL-OPEN-1',
  'panel',
  'Enrollment is now open panel',
  (a) => {
    const n = a.name(),
      m = a.mobile;
    const IC = [
      ['k_tag', '{disc}', 'Already on your link'],
      ['k_shield', '{Guar}', 'You are covered for {days} days'],
      ['k_six', '{n} {BonW}', 'All {Bons}'],
      [PJ.ticket ? 'k_tkt' : 'k_box', '{gift}', 'Your upgrade is included'],
    ];
    const p = RP(
      a,
      `<div class="hd6">${n ? PO([UP(n) + ','], m ? 44 : 66, 'ctr', 0.2) : ''}${PO(['ENROLLMENT'], m ? 56 : 80, 'ctr gld', 0.32)}${PO(['IS NOW OPEN'], m ? 52 : 74, 'ctr', 0.44)}</div><div class="st6 e18">${STK(a, '')}</div><div class="of6 of11">${IC.map(([i, t, s], q) => `<div style="animation-delay:${0.8 + q * 0.12}s"><span><img src="${A(i)}" alt=""></span><div><b class="u19">${t}</b>${m ? '' : `<small>${s}</small>`}</div></div>`).join('')}</div>${BB(a, 'GET STARTED NOW', '', { h: m ? 56 : 84, f: m ? 0.42 : 0.34, c: 'xl9 e17' })}`,
      {
        cls: 'en6',
        ray: 0,
        bg: m
          ? `linear-gradient(180deg,rgba(5,16,70,.55),rgba(6,20,84,0) 45%),url(${A('oc_a')}) 50% -150px/max(410px,106%) auto no-repeat,#050c2c`
          : `linear-gradient(180deg,rgba(4,12,58,.9),rgba(6,24,100,.55) 24%,rgba(6,24,100,0) 40%),linear-gradient(180deg,transparent 60%,#040a26 71%),url(${A('oc_a')}) 50% -66px/max(474px,106%) auto no-repeat,#040a26`,
      },
    );
    BURST(a, { n: 110, x: 50, y: 30, w: m ? 220 : 320, to: p, d: 700, g: 700 });
  },
  { num: 17 },
);
/* RIGHT-PANEL-DISCOUNT-1 : Discount applied panel (canvas 44) */
piece(
  'RIGHT-PANEL-DISCOUNT-1',
  'panel',
  'Discount applied panel',
  (a) => {
    const m = a.mobile,
      n = UP(a.name()),
      d = PJ.discount.toUpperCase().trim(),
      k = d.match(/^(\S+)\s+(.+)$/),
      L = k ? [k[1], k[2]] : [d];
    const P = SCN10(
      a,
      'g',
      [0.236, 0.785, 0.6],
      m ? [...(n ? [['w', n + ',']] : []), ['g', 'DISCOUNT APPLIED']] : [...(n ? [['w', n + ',']] : []), ['g', 'DISCOUNT'], ['g', 'APPLIED']],
      `<p class="su10"><span data-fit="${m ? 16 : 18}">{Guar} + {Bons}</span></p>${CT10(a, 'CLAIM MY {disc}')}`,
      `<div class="ov tg10" data-p=".365,.46,.375" style="left:50%;transform:translateX(-50%)">${L.map((t, i) => `<span class="L ${i ? 'g' : 'w'}" data-f=".43,${i ? 0.24 : 0.2}" style="animation-delay:${1.25 + i * 0.13}s,${2.3 + i * 0.13}s">${t}</span>`).join('')}<div class="ck10">${CK9('#19c26b')}<b>ON YOUR LINK</b></div></div>`,
      { hh: [104, 58] },
    );
    BURST(a, {
      n: 50,
      x: 50,
      y: m ? 55 : 52,
      w: m ? 210 : 310,
      g: 460,
      to: P,
      d: 1900,
      cols: ['#ffd45a', '#fff3cf', '#ffffff', '#58e39a', '#e7a92a'],
    });
  },
  { num: 44, needs: 'discount' },
);
/* RIGHT-PANEL-SPOTS-1 : Spots available panel (canvas 42) */
piece(
  'RIGHT-PANEL-SPOTS-1',
  'panel',
  'Spots available panel',
  (a) => {
    const m = a.mobile,
      n = UP(a.name());
    const P = SCN10(
      a,
      'b',
      [0.3, 0.765, 0.8],
      [...(n ? [['w', n + ',']] : []), ['g', (a.count || PJ.spots) + ' SPOTS'], ['w', n && m ? 'AVAILABLE' : n ? 'AVAILABLE' : 'AVAILABLE']],
      `<div class="uc11"><div class="rs"><b data-pf="${m ? 27 : 44}">${m ? 'CLAIM YOURS BEFORE' : 'CLAIM YOURS'}</b><b data-pf="${m ? 27 : 30}">${m ? 'THE WORKSHOP CLOSES' : 'BEFORE THE WORKSHOP CLOSES'}</b></div>${CT10(a, 'CLAIM MY SPOT')}</div>`,
      '',
      { hh: [118, 64] },
    );
    BURST(a, {
      n: 44,
      x: 72,
      y: m ? 46 : 50,
      w: m ? 200 : 300,
      g: 420,
      to: P,
      d: 1750,
      cols: ['#ffd45a', '#fff3cf', '#ffffff', '#7cc4ff', '#e7a92a'],
    });
  },
  { num: 42, needs: 'spots' },
);
/* RIGHT-PANEL-SPOTS-2 : Only so many spots left panel (canvas 43) */
piece(
  'RIGHT-PANEL-SPOTS-2',
  'panel',
  'Only so many spots left panel',
  (a) => {
    const m = a.mobile,
      n = UP(a.name());
    SCN10(
      a,
      'r',
      [0.298, 0.842, 0.86],
      [...(n ? [['w', n + ',']] : []), ['g', 'ONLY']],
      `${m ? '<p class="su10 g16"><span data-fit="21">Grab yours while you still can</span></p>' : '<div class="gy18"><b data-pf="54">GRAB YOURS</b><b data-pf="30">WHILE YOU STILL CAN</b></div>'}${CT10(a, 'CLAIM MY SPOT')}`,
      `<div class="ov" data-p=".3403,.68,.3185" style="left:50%;transform:translateX(-50%)">${FLIP10(a, Math.max(PJ.spots, a.count), a.count || PJ.spotsLeft)}</div><div class="ov plt16" data-p=".69,.86,.15" style="left:50%;transform:translateX(-50%)"><div><b data-f=".76,.1">SPOTS LEFT</b></div></div>`,
      { hh: [150, 58] },
    );
  },
  { num: 43, needs: 'spotsLeft' },
);
/* RIGHT-PANEL-NEW-MEMBERS-1 : Congrats new members panel, champagne (canvas 19) */
piece(
  'RIGHT-PANEL-NEW-MEMBERS-1',
  'panel',
  'Congrats new members panel, champagne',
  (a) => {
    SHOWQ(
      a,
      Vp(9, {
        lines: [
          ['g', 'CONGRATS'],
          ['w', 'NEW'],
          ['w', 'MEMBERS!'],
        ],
        ml: [
          ['g', 'CONGRATS'],
          ['w', 'NEW MEMBERS!'],
        ],
        s: '',
        cta: 'x',
      }),
    );
    SW14(a, 'CLICK HERE', 'TO JOIN NOW');
  },
  { num: 19 },
);
/* RIGHT-PANEL-NEW-MEMBERS-2 : Welcome new members panel, party popper (canvas 20) */
piece(
  'RIGHT-PANEL-NEW-MEMBERS-2',
  'panel',
  'Welcome new members panel, party popper',
  (a) => {
    SHOWQ(
      a,
      Vp(9, {
        a: 'n6',
        b: '#021033',
        m: '#1f6bff',
        e: '#0a2f9a',
        o: [0.235, 0.785, 0.72],
        gw: 'linear-gradient(180deg,#fff 26%,#bcd6ff 90%)',
        fd: 0.3,
        cd: 0,
        lines: [
          ['g', 'WELCOME'],
          ['w', 'NEW'],
          ['w', 'MEMBERS!'],
        ],
        ml: [
          ['g', 'WELCOME'],
          ['w', 'NEW MEMBERS!'],
        ],
        s: '',
        cta: 'x',
        f: '',
      }),
    );
    SW14(a, 'CLICK HERE', 'TO JOIN NOW', 'or');
  },
  { num: 20 },
);
/* RIGHT-PANEL-JOIN-1 : Have you joined yet panel (canvas 45) */
piece(
  'RIGHT-PANEL-JOIN-1',
  'panel',
  'Have you joined yet panel',
  (a) => {
    const m = a.mobile,
      n = UP(a.name());
    SCN10(
      a,
      'p',
      [0.232, 0.845, 0.6],
      n
        ? m
          ? [
              ['w', 'HAVE YOU JOINED YET,'],
              ['g', n + '?'],
            ]
          : [
              ['w', 'HAVE YOU'],
              ['w', 'JOINED YET,'],
              ['g', n + '?'],
            ]
        : [
            ['w', 'HAVE YOU'],
            ['g', 'JOINED YET?'],
          ],
      BB(a, 'JOIN NOW', '', { h: m ? 70 : 98, f: m ? 0.52 : 0.47, c: 'xl9 jn18' }),
      '',
      { hh: [104, 58], s: 'Claim your discount, bonuses, guarantee and more before the workshop closes.' },
    );
  },
  { num: 45 },
);
/* RIGHT-PANEL-DEADLINE-1 : Deadline panel, bell (canvas 30) */
piece(
  'RIGHT-PANEL-DEADLINE-1',
  'panel',
  'Deadline panel, bell',
  (a) => {
    const m = a.mobile;
    STG(
      a,
      PO(['SPECIAL OFFER'], m ? 62 : 92, 'ctr', 0.2) + PO(['CLOSING SOON'], m ? 62 : 92, 'ctr gld', 0.32),
      `<img class="g6" src="${A('nbell')}" alt="">`,
      { bg: 'v', y: m ? '80%' : '-40px', col: '#1a0540', cls: 'bl6 wd7' },
    );
  },
  { num: 30 },
);
/* RIGHT-PANEL-DEADLINE-2 : Deadline panel, stopwatch (canvas 29) */
piece(
  'RIGHT-PANEL-DEADLINE-2',
  'panel',
  'Deadline panel, stopwatch',
  (a) => {
    const m = a.mobile,
      M = Math.min(60, a.min());
    const tick =
      Array.from(
        { length: 60 },
        (_, i) => `<path d="M100 ${i % 5 ? 20 : 16}V26" stroke="#1a2233" stroke-width="${i % 5 ? 1.1 : 2.6}" transform="rotate(${i * 6} 100 100)"/>`,
      ).join('') +
      [60, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]
        .map((n, i) => {
          const r = 62,
            q = ((i * 30 - 90) * Math.PI) / 180;
          return `<text x="${(100 + r * Math.cos(q)).toFixed(1)}" y="${(100 + r * Math.sin(q) + 4.8).toFixed(1)}" text-anchor="middle" font-family="RKArchivo" font-weight="800" font-size="13.500" fill="#1a2233">${n}</text>`;
        })
        .join('');
    const an = Math.min(359.9, M * 6),
      q = ((an - 90) * Math.PI) / 180;
    STG(
      a,
      PO([MIN(a) + ' ' + MINS(a)], m ? 62 : 92, 'ctr gld', 0.2) + PO(['LEFT TO JOIN'], m ? 54 : 84, 'ctr', 0.32),
      `<svg class="g6" viewBox="0 -34 200 236"><defs><linearGradient id="rk-chr" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".35" stop-color="#aab4c6"/><stop offset=".6" stop-color="#f4f7fc"/><stop offset="1" stop-color="#6e7a90"/></linearGradient></defs><rect x="88" y="-22" width="24" height="22" rx="5" fill="url(#rk-chr)"/><rect x="82" y="-32" width="36" height="14" rx="6" fill="url(#rk-chr)"/><rect x="150" y="6" width="18" height="20" rx="5" fill="url(#rk-chr)" transform="rotate(42 159 16)"/><circle cx="100" cy="100" r="98" fill="url(#rk-chr)"/><circle cx="100" cy="100" r="87" fill="#fff"/><path d="M100 100L100 24A76 76 0 ${an > 180 ? 1 : 0} 1 ${(100 + 76 * Math.cos(q)).toFixed(2)} ${(100 + 76 * Math.sin(q)).toFixed(2)}Z" fill="#6a5bff" opacity=".3"/>${tick}<g transform="rotate(${an} 100 100)"><path d="M100 108L100 62" stroke="#11151f" stroke-width="6" stroke-linecap="round"/></g><circle cx="100" cy="100" r="7" fill="#11151f"/></svg>`,
      { bg: 'b', y: m ? '85%' : '-66px', col: '#120d52', cls: 'wd7' },
    );
  },
  { num: 29 },
);
/* RIGHT-PANEL-DEADLINE-3 : Deadline panel, time is running out (canvas 33) */
piece(
  'RIGHT-PANEL-DEADLINE-3',
  'panel',
  'Deadline panel, time is running out',
  (a) => {
    SHOWQ(a, Vp(10, { v: 'once' }));
    SWAP(a, 'GET STARTED NOW', '', 'xl9');
  },
  { num: 33 },
);
/* RIGHT-PANEL-DEADLINE-4 : Deadline panel, red alarm clock (canvas 34) */
piece(
  'RIGHT-PANEL-DEADLINE-4',
  'panel',
  'Deadline panel, red alarm clock',
  (a) => {
    const m = a.mobile,
      n = a.name();
    if (m) {
      RP(
        a,
        `<div class="hd6">${n ? PO([UP(n) + ','], 58, 'ctr', 0.2) : ''}${PO([MIN(a) + ' ' + MINS(a) + ' LEFT'], 70, 'ctr gld', 0.32)}</div><div class="md16"><img src="${A('alarm')}" alt=""><div><small>WORKSHOP<br>CLOSES IN</small><b class="ck" data-clk>00:00</b></div></div><p class="ln16">Claim your discount, bonuses,<br>guarantee and more.</p>${BB(a, 'GET STARTED NOW', '', { h: 72, f: 0.4, c: 'xl9' })}`,
        { cls: 'pn6 p34', ray: 0, bg: SBG('r', '80%', '#1c0305') },
      );
      return;
    }
    STG(
      a,
      (n ? PO([UP(n) + ','], m ? 54 : 78, 'ctr', 0.2) : '') + PO([MIN(a) + ' ' + MINS(a) + ' LEFT'], m ? 62 : 92, 'ctr gld', 0.32),
      `<img class="g6" src="${A('alarm')}" alt="">`,
      { bg: 'r', y: m ? '80%' : '-60px', col: '#1c0305', cls: 'al6', c: 'xl9' },
    );
  },
  { num: 34 },
);
/* OFFER-CARD-1 : Offer card (canvas 18) */
piece(
  'OFFER-CARD-1',
  'offer',
  'Offer card',
  (a) => {
    a.slot('offer').innerHTML = OCARD(a);
  },
  { num: 18 },
);
/* The slim offer card, about a third of the height. It stays up for the long stretches, so the chat and the messages keep their room. */
/* OFFER-CARD-DEADLINE-1 : Offer card with timer (canvas 32) */
piece(
  'OFFER-CARD-DEADLINE-1',
  'offer',
  'Offer card with timer',
  (a) => {
    const m = a.mobile,
      n = a.name();
    a.slot('offer').innerHTML =
      `<div class="fk9 cd dl11"><div class="t1"><img src="${A('alarm')}" alt=""><div class="w"><b data-pf="${m ? 24 : 28}">WORKSHOP</b><b data-pf="${m ? 24 : 28}">CLOSES IN</b></div><b class="ck" data-clk>00:00</b></div><div class="t2">${m ? `<div class="rw">${STK(a, '')}<div class="tx"><b data-pf="21">SPECIAL OFFER</b><b class="d" data-pf="48">{disc}</b><p>+ {n} {BonW}</p><p>+ {Guar}</p></div></div>` : `${PR14()}${STK(a, '')}<div class="of"><span>SPECIAL<br>OFFER</span><div><b data-pf="44">{disc}</b></div></div>`}${BB(a, 'GET STARTED NOW', n ? 'LINK FOR ' + UP(n) : "HERE'S YOUR LINK", { h: m ? 70 : 82, f: m ? 0.4 : 0.34, sm: m ? 18.5 : 18, c: 'gn11' })}</div></div>`;
  },
  { num: 32 },
);
/* TOP-RIGHT-MESSAGE-1 : Pinned by host message (canvas 7) */
piece(
  'TOP-RIGHT-MESSAGE-1',
  'pin',
  'Pinned by host message',
  (a) => {
    a.slot('pin').style.paddingTop = '10px';
    a.slot('pin').innerHTML =
      `<div class="fk9 hv hD hG hH"><div class="s">${PN16}</div><div><b class="wt"><i>${STR9}</i>${a.text('from', 'Workshop Team')}</b><p class="hm">${a.text('text', 'Welcome! Ask your questions in the Q&A.')}</p></div></div>`;
  },
  { num: 7, message: 1 },
);
/* TOP-RIGHT-DEADLINE-1 : Deadline message, alarm clock (canvas 37) */
piece(
  'TOP-RIGHT-DEADLINE-1',
  'pin',
  'Deadline message, alarm clock',
  (a) => {
    const n = a.name(),
      m = a.mobile;
    a.slot('pin').style.paddingTop = '10px';
    a.slot('pin').innerHTML =
      `<div class="fk9 cd ot6"><div class="t2"><div>${n ? `<b class="nm" data-fit="${m ? 24 : 25}">${n},</b>` : ''}${PO([MIN(a) + ' ' + MINS(a), 'LEFT TO JOIN'], m ? 48 : 54, '', 0.3).replace('class="po ', 'class="po nm ')}</div><img src="${A('alarm')}" alt=""></div><div class="t3">${['{disc}', '{n} {BonW}', '{days}-Day'].map((t, i) => `<span><b data-fit="16">${t}</b><small>${['Discount', 'Fast-Action', 'Guarantee'][i]}</small></span>`).join('')}</div>${SPLIT(a, 'JOIN NOW')}</div>`;
  },
  { num: 37, message: 1 },
);
/* TOP-RIGHT-DEADLINE-2 : Deadline message, offer picture and timer (canvas 38) */
piece(
  'TOP-RIGHT-DEADLINE-2',
  'pin',
  'Deadline message, offer picture and timer',
  (a) => {
    const n = a.name(),
      m = a.mobile;
    a.slot('pin').style.paddingTop = (m ? 8 : 10) + 'px';
    a.slot('pin').innerHTML =
      `<div class="fk9 cd pl6 pl11"><div class="tp16"><b class="l">WORKSHOP<br>CLOSES IN</b><span class="dg4">${[0, 1, ':', 2, 3].map((i) => (i == ':' ? '<i>:</i>' : `<b data-dg="${i}">0</b>`)).join('')}</span></div><div class="bd6"><h3 data-fit="${m ? 27 : 30}">You can still join${n ? ', ' + n : ''}!</h3><div class="lk11 bl11"><div class="im">${STK(a, '')}</div><div class="tx"><div><b data-pf="${m ? 34 : 29}">{disc}</b></div><p><span>+ {n} {BonW}</span><span>+ {Guar}</span></p></div></div>${BB(a, 'JOIN NOW', '', { h: m ? 62 : 74, c: 'gn11 jn38', f: m ? 0.55 : 0.52 })}</div></div>`;
  },
  { num: 38, message: 1 },
);
/* TOP-RIGHT-DEADLINE-3 : Deadline message, notes page (canvas 39) */
piece(
  'TOP-RIGHT-DEADLINE-3',
  'pin',
  'Deadline message, notes page',
  (a) => {
    const n = a.name(),
      m = a.mobile,
      L = ['<b>{disc}</b> is on my link', '<b>{Bons}</b> included', 'I am <b>covered for {days} days</b>'];
    a.slot('pin').style.paddingTop = (m ? 8 : 10) + 'px';
    a.slot('pin').innerHTML =
      `<div class="fk9 cd nt9" style="background:#fffdf5;color:#17150c;border-radius:18px;animation-name:rk-dnin;box-shadow:0 14px 36px rgba(0,0,0,.45)"><div style="background:linear-gradient(180deg,#ffdc5c,#ffc21a);padding:${m ? '6px 12px' : '9px 14px'};display:flex;align-items:center;justify-content:space-between"><b style="font:800 ${m ? 16 : 18}px/1 RKInter">Notes</b><span style="display:flex;align-items:center;gap:9px;text-align:right"><span style="font:600 ${m ? 11 : 12}px/1.2 RKInter;color:#4c3b00"><b style="display:block;font-weight:800;font-size:${m ? 13 : 14.5}px;color:#17150c">${PJ.host}</b>shared this note</span><img src="${a.img.host}" alt="" style="width:${m ? 30 : 38}px;height:${m ? 30 : 38}px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px #fff"></span></div><div style="padding:${m ? '9px 12px 11px' : '14px 15px 15px'}"><h4 style="font:800 ${m ? 18 : 22}px/1.18 RKInter;letter-spacing:-.025em;margin-bottom:${m ? 5 : 6}px;text-wrap:balance">For ${n || 'you'}: before this workshop closes</h4>${L.map((t, i) => `<div style="display:flex;align-items:center;gap:11px;font:500 ${m ? 14.5 : 16.5}px/1.2 RKInter;padding:${m ? 5 : 9}px 0;${i < 2 ? 'border-bottom:1px solid #ece6cf' : ''}"><span style="width:${m ? 21 : 25}px;height:${m ? 21 : 25}px;flex:none;animation:rk-popin .45s ${0.7 + i * 0.45}s both">${CK9('#f5b400', '#fff')}</span><span>${t}</span></div>`).join('')}<p style="font:500 ${m ? 13.5 : 15}px/1.35 RKInter;background:#fff3c9;border-left:4px solid #f5b400;border-radius:4px 10px 10px 4px;padding:${m ? '6px 10px' : '9px 12px'};margin:${m ? '4px 0 9px' : '7px 0 13px'}"><b>Under <var data-up>${a.under()}</var> <var data-uw>${a.under() === 1 ? 'minute' : 'minutes'}</var> now.</b> Join before the workshop closes.</p><a class="nb14" href="${LINK()}" target="_blank"><span class="g"><b>GET STARTED NOW</b>${AR9}</span><span class="t"><b class="ck" data-clk>00:00</b></span></a></div></div>`;
  },
  { num: 39, message: 1 },
);
/* BOTTOM-RIGHT-DM-HELLO-1 : Hello DM (canvas 6) */
piece(
  'BOTTOM-RIGHT-DM-HELLO-1',
  'dm',
  'Hello DM',
  (a) => {
    const n = a.name();
    a.slot('dock').innerHTML = DM(a, `<p class="m">${a.text('text', `${n ? `<b>${n}</b>, so` : 'So'} glad you're here. Any questions? Type them in the Q&A.`)}</p>`);
  },
  { num: 6, message: 1 },
);
/* BOTTOM-RIGHT-DM-LINK-1 : Link DM, arrives in steps (canvas 21) */
piece(
  'BOTTOM-RIGHT-DM-LINK-1',
  'dm',
  'Link DM, arrives in steps',
  (a) => {
    const n = a.name(),
      m = a.mobile;
    a.slot('dock').innerHTML = DM(a, '<div class="rk-ld"></div>');
    const L = a.slot('dock').querySelector('.rk-ld'),
      ty = '<div class="bub typ"><i></i><i></i><i></i></div>',
      B = [`${n ? `<b>${n}</b>, your` : 'Your'} link just opened.`, `It has <b>{disc}</b>, all <b>{Bons}</b> and the <b>{Guar}</b> on it.`];
    L.innerHTML = ty;
    a.after(800, () => {
      L.innerHTML = `<div class="bub">${tk(B[0])}</div>${ty}`;
    });
    a.after(1900, () => {
      L.innerHTML = `<div class="bub" style="animation:none">${tk(B[0])}</div><div class="bub">${tk(B[1])}</div>`;
    });
    a.after(2700, () => {
      L.insertAdjacentHTML(
        'beforeend',
        `<div style="display:flex;align-items:center;gap:12px;margin-top:9px;border-radius:16px;padding:8px 12px;background:linear-gradient(110deg,#0a2796,#2f74ff);color:#fff;animation:rk-upin .5s both">${STK(a, `width:${m ? 92 : 112}px;height:${m ? 54 : 68}px;object-fit:contain;flex:none`)}<div style="min-width:0;flex:1;font-family:RKArchivo"><div data-fit="30" style="font-weight:900;color:#ffe36a">${PJ.discount}</div><div data-fit="15" style="font-weight:760;margin-top:3px">${n ? 'Link for ' + n : 'Your link'}</div></div></div>${FB('GET STARTED NOW', { h: m ? 48 : 56 })}`,
      );
      WALK(L);
      a.refit();
    });
  },
  { num: 21, message: 1 },
);
/* BOTTOM-RIGHT-DM-LINK-2 : Link DM, personal invitation (canvas 23) */
piece(
  'BOTTOM-RIGHT-DM-LINK-2',
  'dm',
  'Link DM, personal invitation',
  (a) => {
    const n = a.name();
    a.slot('dock').innerHTML = DM(
      a,
      `<p class="m">${a.text('text', `${n ? `<b>${n}</b>, this` : 'This'} is your personal invitation to join us. Here's your link.`)}</p>`,
      { btn: FB() },
    );
  },
  { num: 23, message: 1 },
);
/* BOTTOM-RIGHT-DM-JOIN-1 : Have you joined yet DM (canvas 46) */
piece(
  'BOTTOM-RIGHT-DM-JOIN-1',
  'dm',
  'Have you joined yet DM',
  (a) => {
    const n = a.name(),
      m = a.mobile;
    a.slot('dock').innerHTML = DM(
      a,
      `<h3 class="h4" data-fit="${m ? 26 : 27}">Have you joined yet${n ? ', ' + n : ''}?</h3><p class="m" style="margin-top:5px">${a.text('text', "Claim your discount, bonuses and guarantee before the workshop closes. Here's your link:")}</p><a class="lk11" href="${LINK()}" target="_blank"><div class="im">${STK(a, '')}</div><div class="tx"><div><b data-pf="${m ? 35 : 31}">{disc}</b></div><p><span>+ {n} {BonW}</span><span>+ {Guar}</span></p></div></a>${BB(a, 'JOIN NOW', '', { h: m ? 64 : 70, f: 0.52, c: 'jn18' })}`,
    );
  },
  { num: 46, message: 1 },
);
/* BOTTOM-RIGHT-DM-DEADLINE-1 : Deadline DM, checklist and timer (canvas 36) */
piece(
  'BOTTOM-RIGHT-DM-DEADLINE-1',
  'dm',
  'Deadline DM, checklist and timer',
  (a) => {
    const n = a.name(),
      m = a.mobile;
    a.slot('dock').innerHTML = DM(
      a,
      `<h3 class="h4" data-fit="25">Before this closes${n ? ', ' + n : ''}</h3><p class="m" style="margin-top:5px">Your link is open. All of this is on it:</p><div class="ck4">${['{disc}', '{Bons}', 'Covered for {days} days'].map((t) => `<div>${CK9('#12b866')}<span>${t}</span></div>`).join('')}</div>`,
      { btn: BB(a, 'GET STARTED NOW', '', { c: 'rd11', h: m ? 50 : 56, f: 0.4 }), timer: 1 },
    ).replace('class="fk9 dm"', 'class="fk9 dm d36"');
  },
  { num: 36, message: 1 },
);
/* BOTTOM-RIGHT-DM-DEADLINE-2 : Deadline DM, offer picture and timer button (canvas 40) */
piece(
  'BOTTOM-RIGHT-DM-DEADLINE-2',
  'dm',
  'Deadline DM, offer picture and timer button',
  (a) => {
    const n = a.name(),
      m = a.mobile;
    a.slot('dock').innerHTML = DM(
      a,
      `<p class="m">${n ? `<b>${n}</b>, under` : 'Under'} <var data-up>${a.under()}</var> <var data-uw>${a.under() === 1 ? 'minute' : 'minutes'}</var> now. Your link still has this on it:</p><div class="sk4">${STK(a, '')}<div><div data-fit="${m ? 28 : 28}" style="font-weight:900;color:#ffe04a">{disc}</div><div data-fit="15" style="font-weight:780;margin-top:4px">+ {Bons}</div></div></div>`,
      {
        btn: `<a class="nb14 y16" href="${LINK()}" target="_blank"><span class="g"><b>JOIN NOW</b>${AR9}</span><span class="t"><b class="ck" data-clk>00:00</b></span></a>`,
      },
    );
  },
  { num: 40, message: 1 },
);
/* BOTTOM-RIGHT-DM-DEADLINE-3 : Deadline DM, short note and timer (canvas 41) */
piece(
  'BOTTOM-RIGHT-DM-DEADLINE-3',
  'dm',
  'Deadline DM, short note and timer',
  (a) => {
    const n = a.name(),
      m = a.mobile;
    a.slot('dock').innerHTML = DM(
      a,
      `<h3 class="h4" style="font-size:${m ? 21 : 24}px">${n ? n + ', ' : ''}${MIN(a)} <var data-ml>${a.min() === 1 ? 'minute' : 'minutes'}</var> left</h3><p class="m" style="margin-top:5px">${a.text('text', "Your <b>discount, guarantee and bonuses</b> are still here. Here's your link.")}</p>`,
      { btn: FB(), timer: 1 },
    ).replace('class="fk9 dm"', 'class="fk9 dm d41"');
  },
  { num: 41, message: 1 },
);
/* =====================================================================================================
   THE FAVORITES. Every size runs through z(), which scales the 372 wide design to the real column.
   data-nf="w,max": the line is one row, never wider than w (0 to 1 = share of its box) and never bigger than max px.
   ===================================================================================================== */
const Z3 = (a, d = 372) => { const k = Math.min(0.92, (a.w / d) * 0.84); return (n) => (n * k).toFixed(2) + 'px'; };
const X3 = (t, z, st = '', nf = '') => `<div class="x" ${nf ? `data-nf="${nf}"` : ''} style="font-size:${z};${st}">${t}</div>`;
const L3 = (t, z, w = 100, st = '', nf = '') => `<span class="l" ${nf ? `data-nf="${nf}"` : ''} style="--w:${w}%;font-size:${z};${st}">${t}</span>`;
const SVG3 = (v, b, s, st = '') => `<svg aria-hidden="true" viewBox="0 0 ${v} ${v}" style="width:${s};height:${s};flex:none;display:block;${st}">${b}</svg>`;
const AC3 = (s, c = '#ffd21f', bg = '#170f00', up = 0) => `<span class="ar" style="width:${s};height:${s};background:${bg}"><svg aria-hidden="true" viewBox="0 0 14 14" style="stroke:${c}"><path d="${up ? 'M3 11l8-8M5 3h6v6' : 'M2 7h10M8 3l4 4-4 4'}"/></svg></span>`;
/* Buttons. ar 0 = words only, dead center. ar 1 = words and arrow, centered together. ar 2 = arrow up and to the right */
const BT3 = (t, h, z, { c = '', ar = 0, w = 100, st = '', nf = '.88' } = {}) => `<a class="bp ${c}" href="${LINK()}" target="_blank" style="height:${h};${st}"><span class="in">${L3(t, z, w, ar ? 'word-spacing:.04em' : 'word-spacing:.13em', `${ar ? +nf - 0.14 : nf},${parseFloat(z)}`)}${ar ? AC3(`calc(${z}*1.45)`, c === 'g' ? '#079a49' : '#ffd21f', c === 'g' ? '#fff' : '#170f00', ar === 2) : ''}</span></a>`;
const DOL = (s) => s.replace(/\s*off\s*$/i, '');
const NX = (s) => SVG3(24, '<circle cx="12" cy="12" r="12" fill="#e3202c"/><path d="M8 8l8 8M16 8l-8 8" stroke="#fff" stroke-width="3" stroke-linecap="round"/>', s);
const CB3 = (a, z) => (a.clock ? `<div class="cb3" style="height:${z(46)};border-radius:${z(13)}">${L3('Workshop closes in', z(17), 88, 'color:#fff')}${L3('00:00', z(27), 96, 'color:#ffe04a;font-variant-numeric:tabular-nums').replace('<span', '<span data-clk')}</div>` : '');
const DM3 = (a, z, body) => `<div class="n3 dm3" style="border-radius:${z(26)};padding:${z(16)} ${z(16)} ${z(18)}"><div style="display:flex;align-items:center;gap:${z(13)}"><img class="ph3" src="${a.img.host}" alt="" style="width:${z(54)};height:${z(54)}"><div style="flex:1;min-width:0">${X3(PJ.host, z(20), 'font-weight:820;letter-spacing:-.015em', '1,' + parseFloat(z(20)))}<div class="x" data-nf="1,${parseFloat(z(15))}" style="font-size:${z(15)};margin-top:${z(13)};letter-spacing:0;color:#5a6072">${a.name() ? `to ${a.name()} ` : ''}<b style="color:#c40d1a;font-weight:750">(Direct Message)</b></div></div></div>${body}</div>`;
const nm3 = (a, before, after = '') => (a.name() ? before + a.name() + after : '');
const top3 = (a) => { a.slot('pin').style.paddingTop = '10px'; };

/* RIGHT-PANEL-DEADLINE-5 : We're closing panel, gold bell (favorite 144) */
piece('RIGHT-PANEL-DEADLINE-5', 'panel', "We're closing panel, gold bell", (a) => {
  const m = a.mobile, n = a.name(), H = (t, x, w, c) => `<div class="l ${c}" data-nf=".9,${x}" style="--w:${w}%;font-size:${x}px">${t}</div>`;
  RP(a, m
    ? `<div class="n3 pn3 m"><div class="hd">${n ? H(n + ',', 42, 66, 'pw') : ''}${H("we're closing", 52, 82, 'pg')}</div><div class="bl3"><img src="${A('n_bell_m')}" alt=""><span class="l dot" style="left:167px;top:53px;font-size:33px">1</span></div><div class="ck3">${a.clock ? `${L3('Workshop closes in', '16px', 112, 'color:#ffe36b;letter-spacing:.05em')}<span class="l pw" data-clk style="font-size:66px;--w:100%;font-variant-numeric:tabular-nums">00:00</span>` : ''}</div>${BT3('Join now', '62px', '30px')}</div>`
    : `<div class="n3 pn3"><img class="full" src="${A('n_bell')}" alt=""><div class="hd" style="top:6.5%">${n ? H(n + ',', 74, 66, 'pw') : ''}${H("we're", 104, 82, 'pg')}${H('closing', 84, 76, 'pg')}</div><span class="l dot" data-at=".6685,.4131" style="font-size:42px">1</span><div class="ck3" style="top:66.4%">${a.clock ? `${L3('Workshop closes in', '21px', 112, 'color:#ffe36b;letter-spacing:.06em;font-weight:760')}<span class="l pw" data-clk data-nf=".9,112" style="font-size:112px;--w:100%;letter-spacing:-.03em;font-variant-numeric:tabular-nums">00:00</span>` : ''}</div><div class="ft" style="bottom:54px">${BT3('Join now', '92px', '42px')}</div></div>`,
    { ray: 0, bg: '#04144f' });
}, { num: 144, mh: 512 });
/* RIGHT-PANEL-SEAT-1 : Your seat is ready panel, name badge (favorite 120) */
piece('RIGHT-PANEL-SEAT-1', 'panel', 'Your seat is ready panel, name badge', (a) => {
  const m = a.mobile, n = a.name() || 'Your name here', k = m ? 0.84 : 1;
  const badge = `<div class="bdg" ${m ? 'style="left:calc(50% - 114px);top:107px;width:228px;height:148px"' : 'data-at=".5,.482"'}>${X3(PJ.program, 15 * k + 'px', 'font-weight:740;color:#5a6072;letter-spacing:0', '.86,' + 15 * k)}${X3(n, 49 * k + 'px', 'font-weight:860;letter-spacing:-.035em;color:#0c1534', '.86,' + 49 * k)}<div class="nw">${L3('New member', 15 * k + 'px', 100, 'color:#fff')}</div></div>`;
  const hd = `<div class="l pw" data-nf=".86,${m ? 38 : 56}" style="--w:66%;font-size:${m ? 38 : 56}px">Your seat</div><div class="l pg" data-nf=".86,${m ? 46 : 68}" style="--w:82%;font-size:${m ? 46 : 68}px">is ready</div>`;
  RP(a, m
    ? `<div class="n3 pn3 m seat3"><img class="sa3" src="${A('n_badge_m')}" alt="">${badge}<div class="hd">${hd}</div>${BT3('Join now', '62px', '27px', { ar: 1 })}</div>`
    : `<div class="n3 pn3"><img class="full" src="${A('n_badge')}" alt="">${badge}<div class="ck3" style="top:68.6%;gap:15px">${hd}</div><div class="ft" style="bottom:24px">${BT3('Join now', '84px', '30px', { ar: 1 })}</div></div>`,
    { ray: 0, bg: '#071f3f' });
}, { num: 120, mh: 512 });
/* TOP-RIGHT-PRICE-1 : Price forecast (favorite 185) */
piece('TOP-RIGHT-PRICE-1', 'pin', 'Price forecast', (a) => {
  const z = Z3(a), sun = (s) => SVG3(48, '<g stroke="#ffd43a" stroke-width="4" stroke-linecap="round"><path d="M24 3v6M24 39v6M3 24h6M39 24h6M9.200 9.200l4.200 4.200M34.600 34.600l4.200 4.200M38.800 9.200l-4.200 4.200M13.400 34.600l-4.200 4.200"/></g><circle cx="24" cy="24" r="10.500" fill="#ffd43a"/>', s);
  const row = (i, t, p, bg, c, d) => `<div class="up3" style="animation-delay:${d}s;display:flex;align-items:center;gap:${z(11)};height:${z(64)};border-radius:${z(17)};background:${bg};padding:0 ${z(15)}"><div style="width:${z(40)};flex:none;display:grid;place-items:center">${i}</div><div style="flex:1;min-width:0">${X3(t, z(18), 'font-weight:680;color:#fff;letter-spacing:-.025em')}</div>${L3(p, z(30), 86, 'color:' + c)}</div>`;
  top3(a);
  a.slot('pin').innerHTML = `<div class="n3 nc3" style="background:linear-gradient(180deg,#1c74e8,#58aefc 62%,#8fcbff);border-radius:${z(28)};padding:${z(24)} ${z(17)} ${z(18)};color:#fff"><div class="cc">${X3(a.name() ? 'Forecast for ' + a.name() : 'Your price forecast', z(21), 'font-weight:640', '1,' + parseFloat(z(21)))}</div><div class="cc" style="margin-top:${z(22)}">${X3('Today, ' + PJ.priceWords, z(18), 'font-weight:560;color:#e4f1ff;letter-spacing:0')}</div><div class="cc pop3" style="margin-top:${z(18)};display:flex;justify-content:center;gap:${z(15)};align-items:center">${sun(z(74))}${L3(PJ.priceNow, z(98), 86, 'text-shadow:0 4px 10px rgba(0,40,110,.4)', '.73,' + parseFloat(z(98)))}</div><div style="display:grid;gap:${z(8)};margin:${z(25)} 0 ${z(16)}">${row(sun(z(36)), 'Right now', PJ.priceNow, 'rgba(255,255,255,.2)', '#fff', 0.9)}${row(SVG3(48, '<path d="M14 30a9 9 0 0 1 1-18 12 12 0 0 1 22 3 8 8 0 0 1-1 15z" fill="#dfe6f3"/><path d="M26 25l-8 11h6l-3 9 11-13h-6l4-7z" fill="#ffd43a"/>', z(42)), 'When offer ends', PJ.priceFull, 'rgba(8,22,60,.62)', '#ffd43a', 1.5)}</div>${BT3('Claim your discount', z(74), z(27.5), { w: 80, nf: '.9' })}</div>`;
}, { num: 185, message: 1, needs: 'price' });
/* BOTTOM-RIGHT-DM-WAIT-1 : Zero good reasons to wait (favorite 201) */
piece('BOTTOM-RIGHT-DM-WAIT-1', 'dm', 'Zero good reasons to wait', (a) => {
  const z = Z3(a), ln = (t, d) => `<div class="up3" style="animation-delay:${d}s;height:${z(50)};border-radius:${z(14)};background:#fdeaeb;display:flex;align-items:center;justify-content:center;gap:${z(11)}">${NX(z(24))}${X3(t, z(20), 'font-weight:760;letter-spacing:-.025em;color:#8f0a14', '.84,' + parseFloat(z(20)))}</div>`;
  const R = [`The price goes to ${PJ.priceFull}`, `The ${PJ.bonuses} bonuses are gone`, ...(PJ.goneLater ? [PJ.goneLater] : [])];
  a.slot('dock').innerHTML = DM3(a, z, `<div class="cc" style="margin-top:${z(26)}">${X3('Good reasons to wait', z(33), 'font-weight:850;letter-spacing:-.035em', '1,' + parseFloat(z(33)))}</div><div class="cc pop3" style="margin-top:${z(24)}">${L3('0', z(a.mobile ? 120 : 168), 104, 'color:#cf1420')}</div><div class="cc" style="margin-top:${z(27)}">${X3(nm3(a, 'If you wait, ', ':') || 'If you wait:', z(18), 'font-weight:680;color:#343a4d', '1,' + parseFloat(z(18)))}</div><div style="display:grid;gap:${z(8)};margin:${z(19)} 0 ${z(14)}">${R.map((t, i) => ln(t, 1.2 + i * 0.5)).join('')}</div>${CB3(a, z)}<div style="height:${a.clock ? z(10) : 0}"></div>${BT3('Join today', z(70), z(29), { ar: 1 })}`);
}, { num: 201, message: 1, needs: 'price' });
/* TOP-RIGHT-NOTICE-1 : Three phone notifications (favorite 21) */
piece('TOP-RIGHT-NOTICE-1', 'pin', 'Three phone notifications', (a) => {
  const z = Z3(a), c0 = PJ.codes[0] || {}, ic = (g, b) => `<div style="width:${z(48)};height:${z(48)};border-radius:${z(12)};background:${g};display:grid;place-items:center;flex:none">${SVG3(24, b, z(28))}</div>`;
  const N = (i, w, t, s, d) => `<div class="nt3 up3" style="animation-delay:${d}s;border-radius:${z(22)};padding:${z(17)} ${z(15)};gap:${z(14)}">${i}<div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px">${X3(w, z(14.5), 'font-weight:640;color:#4b5164;letter-spacing:-.005em', '.8,' + parseFloat(z(14.5)))}${X3('now', z(14), 'color:#6b7080')}</div>${X3(t, z(20.5), `font-weight:820;letter-spacing:-.035em;margin-top:${z(17)}`, '1,' + parseFloat(z(20.5)))}${X3(s, z(16), `font-weight:540;margin-top:${z(15)};color:#343a4d;letter-spacing:-.012em`, '1,' + parseFloat(z(16)))}</div></div>`;
  top3(a);
  a.slot('pin').innerHTML = `<div class="n3 wall3" style="border-radius:${z(30)};padding:${z(13)} ${z(13)} ${z(20)}"><div style="display:grid;gap:${z(10)}">${N(`<img class="ph4" src="${a.img.host}" alt="" style="width:${z(48)};height:${z(48)}">`, PJ.host, "We'd love to work with you", nm3(a, '', ', come join us.') || 'Come join us.', 0.1)}${N(ic('linear-gradient(180deg,#ff4a55,#d3101c)', '<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z" fill="#fff"/><circle cx="7.500" cy="7.500" r="1.800" fill="#e02631"/>'), PJ.program, `Your ${TKN.amt} off is on`, c0.code ? c0.code + ' is applied.' : "It's already on your link.", 0.7)}${N(ic('linear-gradient(180deg,#a457f2,#6a21bd)', '<path d="M3 8h18v4H3zM4.500 13.500h6.500V21H4.500zM13 13.500h6.500V21H13zM12 7C9 7 6.500 6 7 4s4-1 5 3c1-4 4.500-5 5-3s-2 3-5 3z" fill="#fff"/>'), PJ.program, `Your ${PJ.bonuses} bonuses are in`, PJ.bonusValue ? `Worth ${PJ.bonusValue}. Yours free.` : 'Yours free when you join.', 1.3)}</div><div style="margin-top:${z(13)};position:relative;z-index:3">${BT3('Open my link', z(68), z(32), { c: 'g' })}</div></div>`;
}, { num: 21, message: 1 });
/* BOTTOM-RIGHT-DM-PRICE-1 : Same program, two prices (favorite 224) */
piece('BOTTOM-RIGHT-DM-PRICE-1', 'dm', 'Same program, two prices', (a) => {
  const z = Z3(a), v = (s) => +String(s).replace(/[^\d.]/g, '') || 1, H = a.mobile ? 96 : 144, lo = Math.max(38, Math.round((H * v(PJ.priceNow)) / v(PJ.priceFull)));
  const bar = (h, c, p, cc, d) => `<div style="display:grid;justify-items:center;align-content:end;gap:${z(15)}"><div class="up3" style="animation-delay:${d + 0.6}s">${L3(p, z(34), 84, 'color:' + cc)}</div><div class="ris3" style="animation-delay:${d}s;width:${z(138)};height:${z(h)};border-radius:${z(14)} ${z(14)} 0 0;background:${c}"></div></div>`;
  a.slot('dock').innerHTML = DM3(a, z, `<div class="cc" style="margin-top:${z(23)}">${X3('Same program. Two prices.', z(29), 'font-weight:830;letter-spacing:-.035em', '1,' + parseFloat(z(29)))}</div><div class="cc" style="margin-top:${z(18)}">${X3('Which price do you want?', z(29), 'font-weight:850;letter-spacing:-.035em;color:#c40d1a', '1,' + parseFloat(z(29)))}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:${z(10)};margin-top:${z(24)};border-bottom:3px solid #12141d;height:${z(H + 52)};align-items:end">${bar(lo, 'linear-gradient(180deg,#2fd873,#00a04a)', PJ.priceNow, '#0a8f41', 0.3)}${bar(H, 'linear-gradient(180deg,#f8434d,#b80814)', PJ.priceFull, '#c40d1a', 1)}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:${z(10)};margin:${z(16)} 0 ${z(20)};justify-items:center">${X3('Now, ' + PJ.priceWords, z(16.5), 'font-weight:700')}${X3('After we close', z(16.5), 'font-weight:700')}</div>${CB3(a, z)}<div style="height:${a.clock ? z(10) : 0}"></div>${BT3('Claim discount', z(70), z(24), { c: 'g', ar: 1 })}`);
}, { num: 224, message: 1, needs: 'price' });
/* TOP-RIGHT-NOTES-1 : Why join today, notes page (favorite 91) */
piece('TOP-RIGHT-NOTES-1', 'pin', 'Why join today, notes page', (a) => {
  const z = Z3(a), R = [`${TKN.amt} off`, `${PJ.bonuses} bonuses, free`, `${PJ.days}-day guarantee`, 'Our team in your corner'];
  top3(a);
  a.slot('pin').innerHTML = `<div class="n3 nc3" style="background:linear-gradient(180deg,#fffdf5,#fff8dc);border-radius:${z(28)};padding:${z(22)} ${z(17)} ${z(20)};color:#1c1a12"><div style="display:flex;justify-content:space-between;color:#e39a00">${X3('Notes', z(21), 'font-weight:700')}${X3('Done', z(21), 'font-weight:700')}</div><div class="cc" style="margin-top:${z(26)}">${X3('Why join today', z(46), 'font-weight:850;letter-spacing:-.035em', '1,' + parseFloat(z(46)))}</div><div class="cc" style="margin:${z(31)} 0 ${z(30)}"><div style="display:grid;gap:${z(22)}">${R.map((t, i) => `<div class="up3" style="animation-delay:${0.4 + i * 0.4}s;display:grid;grid-template-columns:${z(28)} max-content;gap:${z(9)};align-items:baseline"><div class="x" style="font-size:${z(25)};font-weight:820;color:#e39a00;text-align:right">${i + 1}.</div>${X3(t, z(24.5), 'font-weight:660;letter-spacing:-.03em')}</div>`).join('')}</div></div>${BT3('Get all 4 now', z(72), z(32), { c: 'y' })}</div>`;
}, { num: 91, message: 1 });
/* BOTTOM-RIGHT-DM-LINK-3 : The link itself, with a preview (favorite 158) */
piece('BOTTOM-RIGHT-DM-LINK-3', 'dm', 'The link itself, with a preview', (a) => {
  const z = Z3(a);
  a.slot('dock').innerHTML = DM3(a, z, `<div style="margin-top:${z(20)}">${X3(a.clock ? "Closing soon. Here's your link:" : nm3(a, '', ", here's your link:") || "Here's your link:", z(20.5), 'font-weight:600;letter-spacing:-.006em', '1,' + parseFloat(z(20.5)))}</div><a href="${LINK()}" target="_blank" style="display:block;margin:${z(16)} 0 ${z(17)};border-radius:${z(18)};overflow:hidden;background:#eef1f8;color:#12141d"><div style="height:${z(a.mobile ? 120 : 158)};background:radial-gradient(260px 180px at 50% 40%,#4a9bff,#0a3f9e);display:flex;align-items:center;justify-content:center">${STK(a, `width:${z(a.mobile ? 176 : 232)};display:block`)}</div><div style="padding:${z(16)} ${z(15)} ${z(17)}">${X3(PJ.program, z(19), 'font-weight:820;letter-spacing:-.025em', '1,' + parseFloat(z(19)))}${X3(LINKTEXT(), z(15.5), `font-weight:560;margin-top:${z(12)};color:#2359d6;letter-spacing:0`, '1,' + parseFloat(z(15.5)))}</div></a>${a.clock ? `<a class="spl3" href="${LINK()}" target="_blank" style="height:${z(68)};border-radius:${z(17)}"><span class="g">${L3('Open it', z(32), 100, 'word-spacing:.13em')}</span><span class="t">${L3('00:00', z(31), 96, 'color:#fff;font-variant-numeric:tabular-nums').replace('<span', '<span data-clk')}</span></a>` : BT3('Open it', z(68), z(33), { c: 'y' })}`);
}, { num: 158, message: 1 });
/* TOP-RIGHT-SPOTS-1 : Only so many spots left, card (favorite 84). The number is offer.spotsLeft, or the number typed in the tag */
piece('TOP-RIGHT-SPOTS-1', 'pin', 'Only so many spots left, card', (a) => {
  const z = Z3(a), c = (CFG.offer && CFG.offer.spotsColors) || ['#3a3d4a', '#12141d', '#000000'], v = a.count || PJ.spotsLeft;
  top3(a);
  a.slot('pin').innerHTML = `<div class="n3 red3" style="border-radius:${z(22)};padding:${z(24)} ${z(16)} ${z(18)}"><div class="cc">${X3('Only', z(34), 'font-weight:800')}</div><div class="cc pop3" style="margin-top:${z(20)}"><span class="l num3" style="--w:100%;font-size:${z(a.mobile ? 140 : 190)};background-image:linear-gradient(180deg,${c[0]} 6%,${c[1]} 46%,${c[2]} 94%)">${v}</span></div><div class="cc" style="margin:${z(20)} 0 ${z(24)}">${X3(v === 1 ? 'spot left' : 'spots left', z(58), 'font-weight:840;letter-spacing:-.035em', '1,' + parseFloat(z(58)))}</div><a class="gz3" href="${LINK()}" target="_blank" style="height:${z(58)};border-radius:${z(15)}">${L3('Grab my spot', z(23), 100, 'word-spacing:.1em')}${a.name() ? L3('Link for ' + a.name(), z(12.5), 100, 'font-weight:780;letter-spacing:.04em', '.7,' + parseFloat(z(12.5))) : ''}${AC3(z(30), '#ffe566', '#1a1200')}</a></div>`;
}, { num: 84, message: 1, needs: 'spotsLeft' });
/* OFFER-CARD-2 : The tight offer card (favorite 1). About a third of the height of the big card */
piece('OFFER-CARD-2', 'offer', 'Tight offer card', (a) => {
  const z = Z3(a), w = PJ.program.split(/\s+/), l = w.length > 1 ? w.pop() : '';
  a.slot('offer').innerHTML = `<div class="n3 tg3" style="height:${z(186)};border-radius:${z(20)};background-image:linear-gradient(90deg,rgba(244,248,255,0) 34%,rgba(244,248,255,.93) 52%),url(${A('n_tight')})"><div style="position:absolute;left:${z(8)};top:${z(16)};width:${z(162)};height:${z(98)};display:grid;place-items:center"><img class="im3" src="${a.img.stack}" alt="" style="width:100%;max-height:${z(106)}"></div><div style="position:absolute;right:${z(16)};top:${z(19)};width:${z(172)};display:grid;grid-template-columns:minmax(0,1fr);gap:${z(12)}"><div style="display:grid;grid-template-columns:minmax(0,1fr);gap:${z(6)};justify-items:center">${L3(w.join(' '), z(22), 110, 'color:#0f1b3d', '1,' + parseFloat(z(22)))}${l ? L3(l, z(26), 78, 'color:#0b4be0', '1,' + parseFloat(z(26))) : ''}</div><div class="pl3" style="height:${z(42)};border-radius:${z(13)}">${L3(PJ.discount, z(25), 92, 'color:#fff', '.88,' + parseFloat(z(25)))}</div></div><div style="position:absolute;left:${z(14)};right:${z(14)};bottom:${z(9)}">${BT3(a.name() ? 'Link for ' + a.name() : 'Open my link', z(54), z(20.5), { c: 'g', ar: 1, nf: '.94' })}</div></div>`;
}, { num: 1 });
/* TOP-BANNER-MESSAGE-1 : A message from the host (favorite 14). Your words: the big line | the small line */
const HALF = (s) => { const w = s.split(' '); let b = 1, m = 1e9; for (let i = 1; i < w.length; i++) { const d = Math.abs(w.slice(0, i).join(' ').length - w.slice(i).join(' ').length); if (d <= m) { m = d; b = i; } } return w.length < 2 ? [s] : [w.slice(0, b).join(' '), w.slice(b).join(' ')]; };
const BUB3 = '<u><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 4c5 0 9 3 9 7s-4 7-9 7c-1 0-2 0-3-.4L5 20l.8-3.4C4 15.300 3 13.300 3 11c0-4 4-7 9-7Z" fill="#fff"/></svg></u>';
piece('TOP-BANNER-MESSAGE-1', 'above', 'Message from the host banner', (a) => {
  const m = a.mobile, n = a.name(), T = String(a.text('text', `${n ? n + ', we' : 'We'}'d love to work with you. | Your ${TKN.amt} off is on. Come join us.`)).split(/\s*\|\s*/).map(tk), b = T[0], s = T[1] || '', H = HALF(b);
  BARS(a, 'above', m
    ? `<div class="n3 mb3 m"><div style="display:flex;align-items:center;gap:14px"><div class="av3"><img src="${a.img.host}" alt="" style="width:72px;height:72px">${BUB3}</div><div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between;align-items:center">${X3(PJ.host, '18px', 'font-weight:760')}${X3('now', '16px', 'font-weight:520;color:#6b7080')}</div>${X3(H[0], '26px', 'font-weight:840;letter-spacing:-.035em;margin-top:12px', '1,26')}${H[1] ? X3(H[1], '26px', 'font-weight:840;letter-spacing:-.035em;margin-top:8px', '1,26') : ''}</div></div><div style="margin-top:17px">${BT3('Join now', '66px', '27px', { c: 'g', ar: 1 })}</div></div>`
    : `<div class="n3 mb3"><div class="av3" style="margin-left:17px"><img src="${a.img.host}" alt="" style="width:74px;height:74px">${BUB3}</div><div style="flex:1;min-width:0;margin-left:24px;position:relative;top:-2px"><div style="display:flex;align-items:center;gap:9px">${X3(PJ.host, '17px', 'font-weight:780;letter-spacing:-.01em')}${X3('now', '15.5px', 'font-weight:520;color:#6b7080;letter-spacing:0')}</div>${X3(b, '33px', 'font-weight:850;letter-spacing:-.035em;margin-top:9px', '1,33')}${s ? X3(s, '17.5px', 'font-weight:600;margin-top:9px;letter-spacing:-.012em;color:#343a4d', '1,17.5') : ''}</div><div style="flex:none;width:250px;margin:0 16px 0 18px">${BT3('Join now', '68px', '25px', { c: 'g', ar: 1 })}</div></div>`);
}, { num: 14 });
/* TOP-BANNER-LINK-1 : The link in an address bar (favorite 36) */
piece('TOP-BANNER-LINK-1', 'above', 'The link in an address bar', (a) => {
  const m = a.mobile, n = a.name(), url = (h, f, s, l) => `<a class="url3" href="${LINK()}" target="_blank" style="height:${h}px;border-radius:${h / 2}px"><i style="left:${l}px">${SVG3(24, '<g fill="none" stroke="#1a8f45" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2.500" fill="#1a8f45"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></g>', s + 'px')}</i>${X3(LINKTEXT(), f + 'px', 'font-weight:820;letter-spacing:-.025em;color:#10142a', `${m ? 0.77 : 0.81},${f}`)}</a>`;
  BARS(a, 'above', m
    ? `<div class="n3 lb3 m">${n ? X3(n + ',', '50px', 'font-weight:860;letter-spacing:-.035em', '.94,50') : ''}${X3(n ? 'your link is open.' : 'Your link is open.', '35px', 'font-weight:780;letter-spacing:-.035em;color:#343a4d;margin-top:' + (n ? 21 : 0) + 'px')}<div style="width:calc(100% - 6px);margin:28px 0 19px">${url(62, 21.5, 22, 12)}</div>${BT3('Open now', '70px', '28px', { c: 'g', ar: 2 })}</div>`
    : `<div class="n3 lb3"><div style="flex:none;width:196px;margin-left:14px;display:grid;justify-items:center;gap:14px;position:relative;top:-3px">${X3(n ? n + ',' : 'Your link', '32px', 'font-weight:850;letter-spacing:-.035em', '.92,32')}${X3(n ? 'your link is open' : 'is open now', '22.5px', 'font-weight:780;letter-spacing:-.025em', '.92,22.5')}</div><div style="flex:1;margin-left:14px">${url(68, 38, 30, 19)}</div><div style="flex:none;width:216px;margin:0 14px 0 18px">${BT3('Open now', '68px', '22px', { c: 'g', ar: 2, nf: '.92' })}</div></div>`);
}, { num: 36 });
/* TOP-BANNER-CODES-1 : The codes that are already applied (favorite 5) */
piece('TOP-BANNER-CODES-1', 'above', 'Your codes are applied', (a) => {
  const m = a.mobile, C = PJ.codes, K = `Your ${C.length} code${C.length === 1 ? '' : 's'}`, are = C.length === 1 ? 'is applied' : 'are applied';
  const ok = '<svg aria-hidden="true" viewBox="-1 -1 26 26" style="width:1.1em;height:1.1em;flex:none;display:block;overflow:visible"><circle cx="12" cy="12" r="12" fill="#12b155"/><path d="M6.500 12.500l3.600 3.600 7.400-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const cd = (c, f) => (c.code && CFG.offer && CFG.offer.showCodeNames ? X3(c.code, f + 'px', 'font-weight:850;letter-spacing:-.015em;color:#0c1020', '.92,' + f) : `<div style="display:flex;align-items:center;gap:7px;font-size:${f}px">${ok}${X3('Applied', f + 'px', 'font-weight:800;color:#0a7a38')}</div>`);
  BARS(a, 'above', m
    ? `<div class="n3 cb4 m"><div class="cc" style="display:grid;gap:9px">${L3(K, '54px', 74, '', '1,54').replace('class="l"', 'class="l wh3"')}${L3(are, '59.5px', 74, '', '1,59.5').replace('class="l"', 'class="l gd3"')}</div><div style="display:grid;gap:9px;margin:20px 0 14px">${C.map((c) => `<div class="tk4"><div>${L3(c.what, '21.5px', 70, 'color:#0b4be0', '.82,21.5')}</div><div>${cd(c, 19)}</div></div>`).join('')}</div>${BT3('Join now', '74px', '30px', { ar: 1 })}</div>`
    : `<div class="n3 cb4"><div style="flex:none;width:166px;margin-left:13px;display:grid;gap:10px;justify-items:center">${L3(K, '27.6px', 70, '', '1,27.6').replace('class="l"', 'class="l wh3"')}${L3(are, '30.4px', 70, '', '1,30.4').replace('class="l"', 'class="l gd3"')}</div><div style="flex:1;display:flex;gap:7px;margin-left:11px">${C.map((c) => `<div class="tk3">${L3(c.what, '25.5px', 78, 'color:#0b4be0', '.92,25.5')}${cd(c, 20)}</div>`).join('')}</div><div style="flex:none;width:203px;margin:0 11px 0 12px">${BT3('Join now', '78px', '28px')}</div></div>`);
}, { num: 5, needs: 'codes' });
/* CHAT-POP-1 : Joined pop on a chat row (canvas 22) */
piece(
  'CHAT-POP-1',
  'chat',
  'Joined pop on a chat row',
  (a, row) => {
    const d = row || {};
    a.slot('chat').innerHTML =
      `<div class="fk9 jn" style="position:relative;display:flex;gap:11px;align-items:center;padding:11px 12px;border-radius:15px;animation:rk-upin .45s both,jng 2.6s both"><span style="width:36px;height:36px;border-radius:10px;background:${d.color || '#c2570c'};display:grid;place-items:center;font:800 13px RKInter;flex:none">${d.initials || ''}</span><div style="min-width:0"><p style="font:700 14.500px/1.2 RKInter">${d.name || ''} <span style="font-weight:400;opacity:.8">to Everyone</span> <span style="background:#7df5ae;color:#04391d;border-radius:20px;padding:2px 9px;font:800 11.500px RKInter;margin-left:3px;white-space:nowrap">\u2713 JOINED</span></p><p style="font:500 15.500px/1.3 RKInter;margin-top:3px;overflow-wrap:anywhere">${d.text || ''}</p></div></div>`;
    BURST(a, { n: 34, w: 110, g: 90, d: 0, mode: 'up' });
  },
  { num: 22 },
);
/* EXIT-POP-1 : Exit pop, keep watching or leave (canvas 47) */
piece(
  'EXIT-POP-1',
  'exit',
  'Exit pop, keep watching or leave',
  (a) => {
    const m = a.mobile,
      n = a.name(),
      tk9 = PJ.ticket;
    const C = [
      ['xc1', '{disc}', 'YOUR DISCOUNT'],
      [PJ.bonuses === 5 ? 'xc2b' : 'xc2', '{n} {BONW}', 'FAST-ACTION'],
      ['xc3', '{days}-DAY', 'GUARANTEE'],
      [tk9 ? 'xc5' : 'xc4', UP(PJ.gift), 'YOURS AT THE END'],
    ];
    const e = XPOP(
      a,
      'x3',
      `<div class="hd">${PO([n ? 'WAIT, ' + UP(n) + '!' : "WAIT! DON'T LEAVE!"], m ? 48 : 92, 'ctr', 0.12)}<div class="gb16"><span class="ok"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#19c26b"/><path d="M6.500 12.500l3.800 3.800 7.200-8" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>Keep watching</span><span class="or">or</span><span class="no"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#ff2f3c"/><path d="M7.500 7.500l9 9M16.500 7.500l-9 9" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>Leave and forfeit all of this</span></div></div><div class="c14">${C.map((c, i) => `<div style="animation-delay:${(0.35 + i * 0.14).toFixed(2)}s"><div class="pic p19 ${c[0]}" style="background-image:url(${A(c[0])})"></div><div class="tt"><b data-pf="${m ? 30 : 42}">${c[1]}</b><small>${c[2]}</small></div><i style="animation-delay:${(1.25 + i * 0.16).toFixed(2)}s"><svg viewBox="0 0 24 24"><path d="M6.500 6.500l11 11M17.500 6.500l-11 11"/></svg></i></div>`).join('')}</div><div class="bt">${BB(
        a,
        'KEEP WATCHING',
        '',
        { h: m ? 84 : 112, c: 'gn11 kw19', f: m ? 0.58 : 0.62 },
      )
        .replace(AR9 + '</span>', '</span>' + AR9)
        .replace(
          /href="[^"]*" target="_blank"/,
          'role="button" tabindex="0"',
        )}<a class="xlv" role="button" tabindex="0">Leave and forfeit everything</a></div>`,
    );
    e.querySelector('.kw19').onclick = (v) => {
      v.preventDefault();
      a.answer('keep');
    };
    e.querySelector('.xlv').onclick = (v) => {
      v.preventDefault();
      a.answer('leave');
    };
  },
  { num: 47 },
);


  // src/engine.js
/* ROOM KIT / engine.js : finds the room, sizes each spot, runs the schedule, loads assets just in time. */



const D = document, W = window, NOOP = () => {};
let cfg, ad, css, booted = false, dead = false, clockFn, videoEl, native = {}, tickId = 0, base = '';
let T = null, prevT = null, bought = false, slow = false, still = false;
const live = {}, queue = [], log = [], warned = new Set();
const say = (m, x) => { log.push(m); if (log.length > 200) log.shift(); if (cfg && cfg.debug) console.info('[RoomKit]', m, x || ''); };
const once = m => { if (!warned.has(m)) { warned.add(m); say(m); } };
const guard = (fn, what) => { try { return fn(); } catch (e) { once(what + ' failed: ' + (e && e.message)); } };
const emit = (n, d) => { guard(() => D.dispatchEvent(new CustomEvent('rk:' + n, { detail: d })), 'event'); const f = cfg && cfg.onEvent; f && guard(() => f(n, d), 'onEvent'); };
const store = { get: k => { try { return sessionStorage.getItem('rk:' + (cfg.id || '') + ':' + k); } catch (e) { return null; } }, set: (k, v) => { try { sessionStorage.setItem('rk:' + (cfg.id || '') + ':' + k, v); } catch (e) {} } };

/* ---------- time ---------- */
/* '1:22:47', '82:47', 4967, 'open+0:20', 'open-10:00', 'close-15:00' */
function secs(v, c = cfg) {
  if (typeof v === 'number') return v;
  if (v == null || v === '') return null;
  const m = String(v).trim().match(/^(open|close)?\s*([+-])?\s*([\d:]+)?$/i); if (!m) return null;
  const n = m[3] ? m[3].split(':').reduce((a, b) => a * 60 + (+b || 0), 0) : 0;
  if (!m[1]) return m[3] ? n : null;
  const b = secs(c.clock[m[1].toLowerCase()], { clock: {} }); return b == null ? null : b + (m[2] === '-' ? -n : n);
}
const CLOSE = () => secs(cfg.clock.close), OPEN = () => secs(cfg.clock.open);
let syncAt = null;
function clock() {
  if (syncAt) return syncAt[0] + (Date.now() - syncAt[1]) / 1000;
  const r = cfg.clock.read;
  if (typeof r === 'function') { const v = guard(r, 'clock.read'); return typeof v === 'number' && isFinite(v) ? v : null; }
  const v = video(); if (v && isFinite(v.currentTime) && (v.readyState > 0 || v.currentTime > 0)) return v.currentTime + (secs(cfg.clock.offset) || 0);
  return null;
}
/* No countdown shows while there is more time left than this. '97 minutes left' moves nobody. The same piece shows without its clock. */
const clockOn = () => { const u = cfg.clock.showUnder === 0 ? 1e9 : secs(cfg.clock.showUnder == null ? '60:00' : cfg.clock.showUnder); return left() <= u + 2; };
const left = () => { const c = CLOSE(); return c == null || T == null ? 0 : Math.max(0, c - (clock() ?? T)); };

/* ---------- finding the room ---------- */
const vis = e => { if (!e || !e.isConnected) return false; const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2; };
const find = s => { if (!s) return null; if (s.nodeType) return s; if (typeof s === 'function') return guard(s, 'selector'); for (const q of [].concat(s)) { const l = guard(() => [...D.querySelectorAll(q)], 'selector ' + q) || []; const e = l.find(vis) || l[0]; if (e) return e; } return null; };
function video() {
  if (videoEl && videoEl.isConnected) return videoEl;
  const s = cfg.room.video, e = s ? find(s) : [...D.querySelectorAll('video')].filter(v => !v.closest('.rk')).sort((a, b) => b.clientWidth * b.clientHeight - a.clientWidth * a.clientHeight)[0];
  return (videoEl = e && e.tagName === 'VIDEO' ? e : null);
}
const stageEl = () => find(cfg.room.video) || video();
const ANCHOR = { top: () => find(cfg.room.top), main: () => find(cfg.room.main), stage: stageEl, side: () => find(cfg.room.side), list: () => find(cfg.room.chat), leave: () => find(cfg.room.leave) };
const phone = () => { const f = cfg.phone; return typeof f === 'function' ? !!f() : W.innerWidth < (cfg.phoneBelow || 700); };

/* ---------- boxes ---------- */
/* Every spot is drawn at a fixed design size and scaled to the real box, so nothing can overflow or go off centre. */
const SPOT = {
  tag: { host: 'top' }, button: { host: 'top' },
  above: { host: 'above' }, below: { host: 'below' }, panel: { host: 'panel' },
  offer: { host: 'offer' }, pin: { host: 'pin' }, dm: { host: 'dm' }, chat: { host: 'chat' }, exit: { host: 'exit' }
};
const hosts = {};
const el = h => { const d = D.createElement('div'); d.innerHTML = h.trim(); return d.firstElementChild; };
function paint(h) { const c = (cfg.brand && cfg.brand.colors) || {}, b = (cfg.brand && cfg.brand.button) || {}; [['--b', c.main, '#2f6bff'], ['--d', c.dark, '#0b1f73'], ['--l', c.light, '#b4ceff'], ['--k1', b.light, '#ffe566'], ['--k2', b.main, '#ffb400'], ['--k3', b.dark, '#9a5f00'], ['--k4', b.text, '#1a1200']].forEach(([k, v, z]) => h.style.setProperty(k, v || z, 'important')); }
function host(n) {
  let h = hosts[n];
  if (!h) {
    h = hosts[n] = D.createElement('div'); h.className = 'rk rk-' + n + (/^(offer|pin|dm)$/.test(n) ? ' rk-col' : ''); h.setAttribute('data-rk', n);
    const inner = n === 'top' ? '<div class="rk-hdr" data-s="tag"></div><div class="rk-hdr" data-s="button"></div>' : n === 'above' || n === 'below' ? `<div class="rk-slot ${n}" data-s="${n}"></div>` : n === 'panel' ? '' : n === 'exit' ? '' : `<div class="${{ offer: 'rk-oslot', pin: 'rk-pslot', dm: 'rk-dock' }[n] || 'rk-cslot'}" data-s="${{ dm: 'dock' }[n] || n}"></div>`;
    h.innerHTML = `<div class="rk-stage${n === 'panel' ? ' rk-side' : ''}">${inner}</div>`; paint(h);
  }
  return h;
}
const stage = n => host(n).firstElementChild;
const slotOf = n => ({ hp: 'tag', dock: 'dm', pin: 'pin', offer: 'offer', above: 'above', below: 'below', chat: 'chat', tag: 'tag', button: 'button' })[n];
const css1 = (h, o) => { for (const k in o) h.style.setProperty(k, o[k], 'important'); };

/* Put a host in the room. Returns false when the room has no place for it. */
function place(n) {
  const h = host(n);
  if (n === 'exit') { if (h.parentNode !== D.body) D.body.appendChild(h); return true; }
  if (n === 'top') { const a = ANCHOR.top(); if (!a) return false; if (h.parentNode !== a) { const b = cfg.room.topBefore && find(cfg.room.topBefore); b && b.parentNode === a ? a.insertBefore(h, b) : a.appendChild(h); } return true; }
  if (n === 'panel') { const a = ANCHOR.side(); if (!a) return false; if (h.parentNode !== a) { if (getComputedStyle(a).position === 'static') { a.style.position = 'relative'; h._rel = a; } a.appendChild(h); } return true; }
  if (n === 'above' || n === 'below') {
    const v = stageEl(); if (!v) return false; const box = find(cfg.room.videoBox) || v;
    if (phone()) { h.classList.remove('rk-band'); css1(h, { position: 'relative', left: '0px', top: '0px' }); const p = box.parentNode, ref = n === 'above' ? box : box.nextSibling; if (h.parentNode !== p || (n === 'above' ? h.nextSibling !== box : h.previousSibling !== box)) p.insertBefore(h, ref === h ? h.nextSibling : ref); return true; }
    const m = ANCHOR.main() || box.parentElement; if (!m) return false; if (getComputedStyle(m).position === 'static') m.style.position = 'relative';
    h.classList.add('rk-band'); css1(h, { position: 'absolute' }); if (h.parentNode !== m) m.appendChild(h); return true;
  }
  const L = ANCHOR.list(); if (!L || !L.parentNode) return false; const p = L.parentNode;
  if (n === 'dm') { if (h.previousElementSibling !== L) p.insertBefore(h, L.nextSibling); }
  else if (n === 'pin') { if (h.nextElementSibling !== L) p.insertBefore(h, L); }
  else if (n === 'offer') { const b = hosts.pin && hosts.pin.parentNode === p ? hosts.pin : L; if (h.nextElementSibling !== b) p.insertBefore(h, b); }
  return true;
}
/* Free room above or below the video on a wide screen, in real pixels, never over the video. */
function band(n) {
  const v = find(cfg.room.videoBox) || stageEl(), m = hosts[n].parentNode; if (!v || !m) return null;
  const a = v.getBoundingClientRect(), b = m.getBoundingClientRect(), g = cfg.room.gap || {}, x = Math.max(a.left, b.left), w = Math.min(a.right, b.right) - x;
  const foot = n === 'below' && find(cfg.room.footer), end = foot && vis(foot) ? foot.getBoundingClientRect().top : b.bottom;
  const free = n === 'above' ? a.top - b.top - (g.top || 0) : end - a.bottom - (g.bottom || 0);
  return { x: x - b.left - m.clientLeft + m.scrollLeft, w, free, y: n === 'above' ? a.top - b.top - m.clientTop + m.scrollTop : a.bottom - b.top - m.clientTop + m.scrollTop };
}
function size(n) {
  const h = hosts[n]; if (!h || !h.isConnected) return null;
  const s = h.firstElementChild, ph = phone(); let m = ph, w = 0, k = 1, H = 0;
  if (n === 'top') {
    const r = h.parentNode.getBoundingClientRect(), room = Math.min(r.height || 48, 64), ts = cfg.room.topScale || .85; k = Math.min(ts, Math.max(.66, (room / (ph ? 44 : 48)) * ts));
    h.toggleAttribute('data-m', ph); css1(h, { height: (ph ? 44 : 48) * k + 'px', width: 'auto' }); css1(s, { transform: 'none', width: 'max-content', height: (ph ? 44 : 48) + 'px' });
    const nat = s.scrollWidth, P = h.parentNode, cs = getComputedStyle(P), near = [...P.children].filter(e => e !== h); near.forEach(e => { if (e._rkHid) { e.style.display = e._rkHid === 1 ? '' : e._rkHid; e._rkHid = 0; } });
    const pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight), gap = parseFloat(cs.columnGap) || 0, sum = () => near.filter(vis).reduce((q, e) => q + e.getBoundingClientRect().width + gap, 0); let free = r.width - pad - sum();
    /* phones: when the tag and the button do not fit beside the room's title, the title steps out until there is space again */
    if (ph && nat && free < nat * k * .92 && cfg.room.keepTitle !== true) { const big = near.filter(vis).sort((x, y) => y.getBoundingClientRect().width - x.getBoundingClientRect().width)[0]; if (big) { big._rkHid = big.style.display || 1; big.style.display = 'none'; free = r.width - pad - sum(); } }
    else if (!ph) free = Math.max(free, r.width * .4);
    if (nat) k = Math.min(k, Math.max(.55, free / nat)); const wide = !ph && free > nat * k ? free : nat * k; css1(h, { width: wide + 'px', height: (ph ? 44 : 48) * k + 'px' }); css1(s, { width: wide / k + 'px', transform: `scale(${k})` }); return { m: ph, k, w: nat, h: 48 };
  }
  if (n === 'panel') {
    const a = h.parentNode, aw = a.clientWidth, ah = a.clientHeight; if (aw < 40 || ah < 40) return null; m = ph || ah / (aw / 363) < 610;
    const dw = m ? 390 : 363, mh = Math.max(m ? 470 : 640, (live.panel && live.panel.need) || 0); k = Math.min(aw / dw, ah / mh); w = Math.min(aw / k, m ? 540 : 460); H = ah / k; k = Math.max(k, .3);
    css1(s, { width: w + 'px', height: H + 'px', left: (aw - w * k) / 2 + 'px', transform: `scale(${k})` }); css1(h, { background: aw - w * k > 2 ? 'var(--d)' : 'transparent' });
    css1(h, { top: a.scrollTop + 'px', bottom: 'auto', height: ah + 'px' });
  } else if (n === 'exit') {
    const vw = W.innerWidth, vh = (W.visualViewport && W.visualViewport.height) || W.innerHeight; m = vw < 700 && vh > vw * .9; const bx = s.querySelector('.bx'), dw = m ? 390 : 1050, dh = bx ? bx.offsetHeight + (m ? 20 : 40) : m ? 710 : 860;
    const exMax = cfg.room.maxExit || (m ? .9 : .8); k = Math.min((vw * (m ? .92 : .8)) / dw, (vh * (m ? .88 : .82)) / dh, exMax); w = vw / k; H = vh / k; css1(s, { width: w + 'px', height: H + 'px', transform: `scale(${k})` });
    h.classList.toggle('rk-tiny', k < .62);
  } else {
    if (n === 'above' || n === 'below') {
      if (ph) { const padW = parseFloat(getComputedStyle(h.parentNode).paddingLeft) + parseFloat(getComputedStyle(h.parentNode).paddingRight), fullW = h.parentNode.clientWidth - padW; w = fullW; css1(h, { width: w + 'px', margin: '0 auto' }); k = Math.min(.88, Math.max(.56, w / 435)); /* a tall banner never takes the room the video and chat need */ if (s.querySelector('.n3')) for (let i = 0; i < 5; i++) { css1(s, { width: w / k + 'px' }); h.toggleAttribute('data-m', true); const t = s.offsetHeight * k, x = W.innerHeight * .29; if (t <= x + 1) break; k = Math.max(.52, k * x / t); const cw = Math.min(fullW, Math.round(415 * k)); w = cw; css1(h, { width: cw + 'px', margin: '0 auto' }); } w = w / k; }
      else { const b = band(n); if (!b) return null; m = b.w < 600; k = Math.min(b.w / (m ? 390 : 1040), cfg.room.maxBar || .78); if (!m && b.free > 20) k = Math.min(k, Math.max(b.free / (s.querySelector('.n3') ? 104 : 92), .56)); h._free = b.w < 320 ? 0 : b.free; const bw = m ? b.w : Math.min(b.w, Math.round(1040 * k * 1.02)); w = bw / k; css1(h, { left: (b.x + (b.w - bw) / 2) + 'px', width: bw + 'px' }); h._b = b; }
    } else { const p = h.parentNode, cs = getComputedStyle(p); w = p.clientWidth - (n === 'chat' ? 0 : parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight)); if (w < 40) return null; const cMax = cfg.room.cardScale || .85; k = Math.min(cMax, Math.max(.62, w / (ph ? 446 : 424))); css1(h, { width: w + 'px' }); if (n !== 'chat') { const S = ANCHOR.side(); m = ph || (S && S.clientHeight < 560) || (n === 'offer' && !!(live.dm && S && S.clientHeight < 820)); const max = roomFor(n); if (max > 60) for (let i = 0; i < 3; i++) { css1(s, { width: w / k + 'px', transform: `scale(${k})` }); h.toggleAttribute('data-m', m); const t = s.offsetHeight * k; if (t <= max + 1) break; k = Math.max(.5, k * Math.sqrt(max / t) * (i ? .985 : 1)); } } w = w / k; }
    css1(s, { width: w + 'px', transform: `scale(${k})` }); h.toggleAttribute('data-m', m); H = s.offsetHeight;
    css1(h, { height: H * k + 'px' });
    if (h._b && !ph) { const gp = Math.max(0, Math.min(8, (h._b.free - H * k) / 2)); css1(h, { top: (n === 'above' ? h._b.y - H * k - gp : h._b.y + gp) + 'px' }); }
  }
  h.toggleAttribute('data-m', m); return { m, k, w, h: H };
}

/* Tallest a card may be: the column, less the room's own header and message box, less a little chat. */
function roomFor(n) {
  const S = ANCHOR.side(), L = ANCHOR.list(); if (!S || !L || !S.contains(L)) return 1e4; let q = L; while (q.parentNode !== S) q = q.parentNode;
  const own = [...S.children].filter(e => e !== q && !e.classList.contains('rk') && vis(e) && getComputedStyle(e).position !== 'absolute').reduce((x, e) => { const c = getComputedStyle(e); return x + e.offsetHeight + (parseFloat(c.marginTop) || 0) + (parseFloat(c.marginBottom) || 0); }, 0);
  const extra = q === L ? 0 : Math.max(0, q.clientHeight - L.offsetHeight - ['offer', 'pin', 'dm'].reduce((x, k) => x + (hosts[k] && hosts[k].isConnected ? hosts[k].offsetHeight : 0), 0));
  return S.clientHeight - own - extra - 26;
}

/* ---------- fitting text ---------- */
const inner = p => { const c = getComputedStyle(p); return p.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight); };
function fit(root, m) {
  const $$ = q => root.querySelectorAll(q);
  $$('.bb14').forEach(b => {
    const cs = getComputedStyle(b), pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight), w = b.clientWidth - pad, two = b.classList.contains('two'), ic = b.querySelector(':scope>i');
    const I = two && ic ? ic.offsetWidth + 12 + (m ? 36 : 40) - pad : 0;
    b.querySelectorAll(two ? '.tx14 b,.tx14 small' : '.r1').forEach(e => { e.style.setProperty('--z', 1); const z = e.offsetWidth, q = w - I; if (z > q && q > 0) e.style.setProperty('--z', (q / z * .99).toFixed(3)); });
    if (two && ic) { const t = b.querySelector('.tx14'), a = ic.offsetWidth, x = (b.clientWidth - t.offsetWidth - 12 - a) / 2; t.style.setProperty('margin-left', x.toFixed(2) + 'px', 'important'); ic.style.setProperty('right', 'auto', 'important'); ic.style.setProperty('left', (x + t.offsetWidth + 12).toFixed(2) + 'px', 'important'); }
  });
  $$('.spl .fx6').forEach(f => f.classList.remove('fzq19'));
  const U = [...$$('.u19')];
  if (U.length) { const z0 = m ? 19 : 42; U.forEach(e => e.style.fontSize = z0 + 'px'); const q = U.map(e => Math.min(1, e.parentElement.clientWidth / e.offsetWidth)), mn = Math.min(...q); U.forEach((e, i) => e.style.fontSize = (z0 * Math.min(m ? mn : Math.min(q[i], mn * 1.16), 1) * .995).toFixed(2) + 'px'); }
  $$('[data-pf]').forEach(e => { const w = inner(e.parentElement); if (w > 0) FIT(e, w, +e.dataset.pf); });
  $$('.spl .fx6').forEach(f => f.classList.add('fzq19'));
  $$('[data-fit]').forEach(e => { const mx = +e.dataset.fit, w = inner(e.parentElement); if (w <= 0) return; e.style.fontSize = mx + 'px'; const z = e.scrollWidth; if (z > w) e.style.fontSize = Math.max(9, Math.floor(mx * w / z * 10) / 10) + 'px'; });
  /* the favorites: one line, share of its box, biggest size in px */
  $$('[data-nf]').forEach(e => { const [q, mx] = e.dataset.nf.split(',').map(Number), w = inner(e.parentElement) * q; if (w <= 0) return; e.style.fontSize = mx + 'px'; const z = e.offsetWidth; if (z > w) e.style.fontSize = Math.max(8, Math.floor(mx * w / z * 100) / 100) + 'px'; });
  /* things that sit on a spot of a full size picture follow the picture */
  $$('[data-at]').forEach(e => { const b = e.parentElement, W0 = b.clientWidth, H0 = b.clientHeight, [x, y] = e.dataset.at.split(',').map(Number), s = Math.max(W0 / 724, H0 / 1796); if (!W0) return; e.style.left = x * 724 * s + (W0 - 724 * s) / 2 + 'px'; e.style.top = y * 1796 * s + (H0 - 1796 * s) / 2 + 'px'; e.style.setProperty('transform', `translate(-50%,-50%) scale(${(s * 2).toFixed(4)})`, 'important'); });
  $$('.o_pp').forEach(e => { e.style.fontSize = ''; e.style.whiteSpace = ''; const w = inner(e.parentElement), z = e.scrollWidth; if (z > w) { const f = parseFloat(getComputedStyle(e).fontSize) * w / z - .2; if (f > 10.5) e.style.fontSize = f + 'px'; else e.style.setProperty('white-space', 'normal', 'important'); } });
  $$('.fb').forEach(b => {
    const s = b.querySelector('span'); if (!s || b.classList.contains('tb2')) return;
    const cs = getComputedStyle(b), kids = [...b.children].filter(x => x !== s), gap = parseFloat(cs.columnGap) || 0, h = parseFloat(cs.height), av = inner(b) - kids.reduce((q, k) => q + k.offsetWidth + gap, 0);
    b.querySelectorAll('[data-fb]').forEach(t => { const sm = t.tagName === 'SMALL', two = !!b.querySelector('small'), mx = h * (sm ? .2 : two ? .31 : .39); t.style.fontSize = mx + 'px'; const r = D.createRange(); r.selectNodeContents(t); const z = r.getBoundingClientRect().width / (b.getBoundingClientRect().width / b.offsetWidth || 1); if (z > av) t.style.fontSize = Math.max(8, mx * av / z - .1) + 'px'; });
  });
}

/* ---------- putting a piece up ---------- */
const alive = p => live[p.spot] === p;
function clocks(root) {
  const l = left(), t = ms(Math.ceil(l)), d = t.replace(':', '').slice(-4), min = Math.max(1, Math.round(l / 60)), up = Math.max(1, Math.ceil(l / 60)), S = (q, v) => root.querySelectorAll(q).forEach(e => { if (e.textContent !== String(v)) e.textContent = v; });
  S('[data-clk],[data-tx]', t); S('[data-sec]', Math.ceil(l)); root.querySelectorAll('[data-dg]').forEach(e => { const c = d[+e.dataset.dg]; if (e.textContent !== c) e.textContent = c; });
  S('[data-mn]', min); S('[data-mp]', min === 1 ? 'MINUTE' : 'MINUTES'); S('[data-ml]', min === 1 ? 'minute' : 'minutes'); S('[data-min],[data-up]', up); S('[data-less]', Math.max(5, Math.ceil(l / 300) * 5)); S('[data-uw]', up === 1 ? 'minute' : 'minutes');
}
const missing = (def, item) => {
  const n = def.needs; if (!n) return '';
  if (/^bonus\d$/.test(n)) return +n[5] <= PJ.bonuses ? '' : 'there are only ' + PJ.bonuses + ' bonuses';
  if (/^spots/.test(n) && item && +item.count > 0) return '';
  if (n === 'spotsLeft') return PJ.spots && PJ.spotsLeft && PJ.spotsLeft < PJ.spots ? '' : 'offer.spots and offer.spotsLeft are not both set to your real counts';
  if (n === 'price') return PJ.price ? '' : 'offer.priceNow and offer.priceFull are not both set';
  if (n === 'codes') return PJ.codes.length ? '' : 'offer.codes is empty';
  return PJ[n] ? '' : 'offer.' + ({ days: 'guaranteeDays' }[n] || n) + ' is not set';
};
function build(p) {
  const h = host(p.hn), s = h.firstElementChild, def = PIECES[p.code]; p.timers.forEach(clearTimeout); p.ivs.forEach(clearInterval); p.timers = []; p.ivs = []; p.sky && p.sky.remove(); p.sky = null; p.relay = null;
  if (p.hn === 'panel' || p.hn === 'exit') s.innerHTML = ''; else p.box().innerHTML = '';
  h.hidden = false; p.need = 0; let z = size(p.hn); if (!z) return false; if (z.m && def.mh) { p.need = def.mh; z = size(p.hn) || z; } p.m = z.m;
  h.classList.toggle('rk-still', p.still); h.classList.remove('rk-gone');
  const a = {
    gift: /-2$/.test(p.code) ? (PJ.ticket ? PJ.gift : 'Golden Ticket') : (PJ.ticket ? 'Mystery Box' : PJ.gift),
    mobile: z.m, still: p.still, short: !!(live.tag || queueHas('tag')) && z.m, side: s, stage: s, img: { host: asset(cfg.host.photo), stack: asset(cfg.offer.stackImage) }, el, ms, left,
    name: () => TKN.name, min: () => Math.max(1, Math.round(left() / 60)), under: () => Math.max(1, Math.ceil(left() / 60)), less: () => Math.max(5, Math.ceil(left() / 300) * 5),
    clock: clockOn(), w: Math.max(200, z.w - (z.m ? 22 : 20)), count: (p.item && +p.item.count) || 0,
    get stay() { return p.stay * 1000; }, text: (k, d) => { const v = (p.item && p.item[k]) || (cfg.messages && cfg.messages[p.code] && cfg.messages[p.code][k]); return v ? String(v).replace(/https?:\/\/[^\s<"]+/g, u => `<a href="${u}" target="_blank" style="color:inherit;text-decoration:underline;overflow-wrap:anywhere">${u.replace(/^https?:\/\/(www\.)?/, '')}</a>`).replace(/\n/g, '<br>') : d; },
    slot: n => host(SPOT[slotOf(n)].host).querySelector(`[data-s="${n === 'hp' ? 'tag' : n}"]`),
    tag: x => { p.box().innerHTML = x; },
    after: (d, f) => { p.timers.push(setTimeout(() => alive(p) && guard(f, p.code), d)); }, every: (d, f) => { p.ivs.push(setInterval(() => guard(f, p.code), d)); },
    done: () => drop(p.spot, 'done'), refit: () => refit(p), answer: v => exitAnswer(v),
    origin: () => p.spot === 'chat' ? { x: 60, y: 10 } : { x: z.m ? 50 : 34, y: 45 },
    sky: () => { if (!p.sky) { const r = h.getBoundingClientRect(); p.sky = D.createElement('div'); p.sky.className = 'rk rk-sky'; css1(p.sky, { left: r.left + 'px', top: r.top + 'px', width: r.width / z.k + 'px', height: r.height / z.k + 'px', transform: `scale(${z.k})` }); D.body.appendChild(p.sky); } return p.sky; },
    video: (box, name) => play(p, box, name), set relay(f) { p.relay = f; }
  };
  /* confetti that starts left of the panel has to fly outside the panel's own box */
  a.stage = p.hn === 'panel' ? { appendChild: n => a.sky().appendChild(n) } : s;
  a.room = { querySelectorAll: q => s.querySelectorAll(q) };
  def.run(a, p.row); WALK(s); refit(p); clocks(s); s.querySelectorAll('img').forEach(i => { i.addEventListener('error', () => { i.style.visibility = 'hidden'; once('picture did not load: ' + i.src.slice(-60)); }, { once: true }); if (!i.complete) i.addEventListener('load', () => alive(p) && refit(p), { once: true }); });
  s.querySelectorAll('a[href]').forEach(x => { x.rel = 'noopener'; x.dataset.rkCode = p.code; if (x.getAttribute('href') === '#') x.addEventListener('click', e => e.preventDefault()); });
  p.sky && setTimeout(() => { p.sky && p.sky.remove(); p.sky = null; }, 7000);
  return true;
}
/* a card that is stepping aside is put back while it is measured, or it would measure as zero */
const unaside = p => { const h = hosts[p.hn]; if (h && h._aside) { h._aside = false; h.hidden = false; } };
function refit(p) {
  if (!alive(p)) return; unaside(p); const s = stage(p.hn); size(p.hn); if (p.relay) guard(p.relay, 'layout'); fit(s, p.m);
  if (p.hn === 'panel' && !p.need) { const c = s.querySelector('.rp'), b = c && Math.max(...[...c.children].filter(e => !/^(bg|ray|cf9|cfx)/.test(e.className) && getComputedStyle(e).position !== 'absolute').map(e => e.offsetTop + e.offsetHeight)) + 14; if (b > s.offsetHeight + 2) { p.need = Math.ceil(b); size(p.hn); fit(s, p.m); } }
  s.querySelectorAll('.dm .wh .a>b').forEach(e => { e.style.fontSize = ''; const q = inner(e.parentElement), z = e.scrollWidth; if (z > q && q > 20) e.style.setProperty('font-size', (parseFloat(getComputedStyle(e).fontSize) * q / z * .985).toFixed(2) + 'px', 'important'); });
  s.querySelectorAll('.dm .wh .a>span').forEach(e => { if (e.offsetWidth > inner(e.parentElement) + 1 && e.firstChild.nodeType === 3) e.firstChild.data = ''; });
  size(p.hn); crowd();
}
function show(code, { item = {}, stay, quiet = false, row = null, at = null } = {}) {
  const def = PIECES[code]; if (!def || dead) { once('unknown code ' + code); return false; }
  if (def.swap && item.auto !== false) { const want = PJ.ticket ? 2 : 1; if (+code.slice(-1) !== want) code = code.slice(0, -1) + want; }
  const why = missing(def, item); if (why) { once(code + ' skipped: ' + why); return false; }
  if (bought && SELLS(code)) return false;
  const spot = def.spot, hn = SPOT[spot].host, old = live[spot];
  if (!css.ready) { css.then(() => show(code, { item, stay, quiet, row, at })); return true; }
  if (spot === 'chat') return false;
  if ((spot === 'pin' || spot === 'dm') && live.panel) { waiting[spot] = { code, at: performance.now(), f: () => show(code, { item, stay, quiet, row, at }) }; return true; }
  if (spot === 'panel') ['pin', 'dm'].forEach(s => live[s] && drop(s, 'a panel came up'));
  if (!place(hn)) { once(code + ' skipped: the room has no place for "' + hn + '". Check room settings.'); return false; }
  if (old) drop(spot, 'replaced', true);
  const p = live[spot] = { code: PIECES[code] ? code : def.code, spot, hn, item, row, stay: stay || secs(item.stay) || cfg.panelStay || 30, still: still || quiet, timers: [], ivs: [], born: performance.now(), box: () => host(hn).querySelector(`[data-s="${{ dm: 'dock' }[spot] || spot}"]`) };
  const ok = guard(() => build(p), p.code); if (!ok) { drop(spot, 'error'); return false; }
  if ((hn === 'above' || hn === 'below') && !phone() && hosts[hn]._free < hosts[hn].offsetHeight * .92 && !cfg.room.allowOverlap) { once(p.code + ' skipped: only ' + Math.round(hosts[hn]._free) + 'px free ' + hn + ' the video'); drop(spot, 'no room'); return false; }
  if (spot === 'button' || spot === 'tag') { const o = live[spot === 'tag' ? 'button' : 'tag']; if (o && phone() && spot === 'tag') { o.still = true; guard(() => build(o), o.code); } }
  if (p.still && spot === 'panel') p.timers.push(setTimeout(() => alive(p) && drop(spot, 'done'), p.stay * 1000));
  if (RIGHT(spot)) rightAt = performance.now();
  /* nothing but the small tag, the join button and the offer card stays longer than 5 minutes, even if its end time was typed wrong */
  const cap = cfg.maxUp === 0 ? 0 : secs(cfg.maxUp == null ? '5:00' : cfg.maxUp); if (cap && /^(above|pin|dm)$/.test(spot)) p.timers.push(setTimeout(() => { if (alive(p)) { if (p.item) p.item._no = p.item.at; drop(spot, 'up long enough'); } }, cap * 1000));
  say('show ' + p.code); emit('show', { code: p.code, time: T }); return true;
}
function drop(spot, why, instant) {
  const p = live[spot]; if (!p) return; delete live[spot]; p.timers.forEach(clearTimeout); p.ivs.forEach(clearInterval); p.sky && p.sky.remove();
  const h = hosts[p.hn], clear = () => { if (live[spot]) return; const b = p.hn === 'panel' || p.hn === 'exit' ? stage(p.hn) : p.box(); if (b) b.innerHTML = ''; if (p.hn === 'top') size('top'); else { h.hidden = true; h.classList.remove('rk-gone'); css1(h, { height: '0px' }); } crowd(); };
  if (instant || still || why === 'done' || p.hn === 'top') clear(); else { h.classList.add('rk-gone'); setTimeout(clear, 300); }
  if (RIGHT(spot)) rightAt = performance.now();
  if (p.hn === 'panel') { h.querySelectorAll('video').forEach(v => { v.pause(); }); setTimeout(() => { nextPanel(); freed(); }, 700); }
  say('hide ' + p.code + ' (' + why + ')'); emit('hide', { code: p.code, why });
}
/* The chat always keeps some height. The offer card steps aside while a big message is up, then returns. */
function crowd() {
  const L = ANCHOR.list(); if (!L) return; const o = hosts.offer, n = hosts.pin; const min = cfg.room.minChat || (phone() ? 60 : 110);
  [o, n].forEach(h => { if (h && h._aside) { h._aside = false; h.hidden = !live[h.dataset.rk]; } });
  const tight = () => { const a = L.getBoundingClientRect(), c = ANCHOR.side(); const over = c ? Math.max(0, lowest(c) - c.getBoundingClientRect().bottom) : 0; return a.height - over < min; };
  /* the offer card is up whenever nothing else is. It steps out for any message, and comes back 2 seconds after the last one leaves */
  if (live.offer && o) {
    const now = performance.now(), wait = (cfg.room.cardWait == null ? 2 : cfg.room.cardWait) * 1000; if (live.dm || live.pin) o._busy = now; const rest = o._busy ? o._busy + wait - now : 0;
    if (rest > 0) { o._aside = true; o.hidden = true; if (!live.dm && !live.pin) { clearTimeout(o._t); o._t = setTimeout(() => { crowd(); if (live.offer && !o.hidden && !still && !slow && o.animate) o.animate([{ opacity: 0, transform: 'translateY(-10px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'ease-out' }); }, rest + 20); } }
  }
  /* one big thing on the right at a time: when a second message comes up, the older one leaves */
  if (live.dm && live.pin) { const old = live.dm.born < live.pin.born ? 'dm' : 'pin'; setTimeout(() => { if (live.dm && live.pin) drop(old, 'one at a time'); }, 0); if (old === 'pin' && n) n.hidden = true; }
  if (L._rkBottom !== false && L.scrollHeight > L.clientHeight) { L.scrollTop = L.scrollHeight; }
}
const lowest = c => [...c.children].filter(e => e !== hosts.panel && vis(e) && getComputedStyle(e).position !== 'absolute').reduce((q, e) => Math.max(q, e.getBoundingClientRect().bottom), 0);

/* ---------- video inside panels ---------- */
const vids = {};
function clip(name) { if (!vids[name]) { const v = D.createElement('video'); v.muted = true; v.defaultMuted = true; v.playsInline = true; v.preload = 'auto'; ['muted', 'playsinline', 'webkit-playsinline', 'disablepictureinpicture', 'disableremoteplayback'].forEach(x => v.setAttribute(x, '')); v.setAttribute('aria-hidden', 'true'); v.src = asset('assets/video/' + name + '.mp4'); vids[name] = v; } return vids[name]; }
function play(p, box, name) {
  if (p.still || slow || cfg.videos === false) return;
  const v = clip(name), giveUp = () => { box.classList.remove('E9'); v.remove(); };
  box.classList.add('E9'); v.loop = false; guard(() => { v.currentTime = 0; }, 'rewind'); box.appendChild(v);
  let on = false; v.addEventListener('playing', () => { on = true; }, { once: true }); v.addEventListener('error', giveUp, { once: true });
  const r = v.play(); r && r.catch && r.catch(giveUp); p.timers.push(setTimeout(() => { if (!on) { giveUp(); once('video too slow, still picture shown: ' + name); } }, 1500));
}

/* ---------- loading, a little at a time ---------- */
const got = new Set(); let busy = 0; const line = [];
function pull() {
  const cap = slow ? 1 : 2; if (D.hidden || starving()) { if (line.length) setTimeout(pull, 1500); return; }
  while (busy < cap && line.length) { const u = line.shift(); busy++; const fin = () => { busy--; pull(); }; if (/\.mp4$/.test(u)) { if (slow || cfg.videos === false) { fin(); continue; } const v = clip(u.match(/([^/]+)\.mp4$/)[1]); let d = 0; const f = () => { if (!d++) fin(); }; v.addEventListener('canplaythrough', f, { once: true }); v.addEventListener('error', f, { once: true }); setTimeout(f, 8000); v.load(); } else { const i = new Image(); i.fetchPriority = 'low'; i.decoding = 'async'; i.onload = i.onerror = fin; i.src = u; } }
}
/* the webinar video always comes first */
const starving = () => { const v = videoEl; if (!v || v.paused || v.readyState >= 3) return false; return true; };
function preload(code) {
  if (!PIECES[code]) return; const n = NEEDS(code, PJ, phone()), l = [...n.img.map(A), ...(n.stack ? [asset(cfg.offer.stackImage)] : []), ...(n.host ? [asset(cfg.host.photo)] : []), ...n.video.map(x => asset('assets/video/' + x + '.mp4'))];
  l.forEach(u => { if (!got.has(u)) { got.add(u); line.push(u); } }); pull();
}

/* ---------- the schedule ---------- */
let plan = [], tickN = 0;
const SELLS = c => !/^(TOP-TAG-STAY|RIGHT-PANEL-(WELCOME|STAY|GUARANTEE|BONUS)|TOP-RIGHT-MESSAGE|BOTTOM-RIGHT-DM-HELLO|CHAT-POP)/.test(c);
const TIMED = c => /DEADLINE|SPOTS|NEW-MEMBERS|JOIN-1|CHAT-POP|EXIT/.test(c);
function readPlan() {
  plan = []; (cfg.schedule || []).forEach((s, i) => {
    if (!s || s.off) return; const def = PIECES[s.code], at = secs(s.at); if (!def) return once('schedule line ' + (i + 1) + ': unknown code ' + s.code); if (at == null) return once('schedule line ' + (i + 1) + ': the time "' + s.at + '" could not be read');
    if (def.swap && s.auto !== false && +s.code.slice(-1) !== (PJ.ticket ? 2 : 1) && cfg.schedule.some(x => x !== s && !x.off && x.code.slice(0, -1) === s.code.slice(0, -1))) return;
    const shot = def.spot === 'panel' || def.spot === 'chat', to = shot ? null : s.until != null ? secs(s.until) : s.for != null ? at + secs(s.for) : CLOSE();
    const hold = def.spot === 'panel' && !s.stay && (s.until != null ? secs(s.until) - at : s.for != null ? secs(s.for) : 0);
    plan.push({ ...s, ...(hold > 0 ? { stay: hold } : {}), i, at, to: to == null ? Infinity : to, spot: def.spot, shot });
  }); plan.sort((a, b) => a.at - b.at || a.i - b.i);
}
/* Right side traffic. A message that arrives while a big panel is up waits for it, then shows. A panel sends any message away. */
const waiting = {}; let rightAt = 0;
const RIGHT = s => s === 'pin' || s === 'dm' || s === 'panel';
const freed = () => { for (const s of ['dm', 'pin']) { const w = waiting[s]; if (!w || live.panel) continue; delete waiting[s]; if (performance.now() - w.at < 60000) { w.f(); return; } } };
const def30 = s => s.spot === 'panel' && s.stay >= 60;
const queueHas = spot => plan.some(s => s.spot === spot && T != null && s.at <= T && T < s.to);
const replay = () => { const r = cfg.replay; return typeof r === 'function' ? !!guard(r, 'replay') : !!r; };
const allowed = c => !(bought && SELLS(c)) && !(replay() && TIMED(c));
function nextPanel() { if (live.panel || !queue.length || D.hidden) return; const q = queue.shift(); if (T - q.at > (cfg.panelWait || 25)) return nextPanel(); show(q.code, { item: q }); }
function step() {
  if (dead) return; const t = clock(); if (t == null) { if (tickN++ > 20) once('no video time found. Check room.video or set clock.read'); return; }
  const jump = prevT == null || t < prevT - 2 || t - prevT > 8; T = t; const c = CLOSE();
  if (c != null && t >= c) { Object.keys(live).forEach(s => drop(s, 'closed', s === 'panel')); queue.length = 0; prevT = t; if (!step.closed) { step.closed = 1; emit('close', {}); } return; } step.closed = 0;
  ['tag', 'button', 'above', 'below', 'offer', 'pin', 'dm'].forEach(spot => {
    const s = plan.filter(x => x.spot === spot && x.at <= t && t < x.to && allowed(x.code)).pop(), p = live[spot];
    if (p && p.manual) { if (t < p.manual) return; }
    if (!s) delete waiting[spot];
    /* the banner and the right side never change in the same moment */
    if (spot === 'above' && s && (!p || p.item !== s) && !jump && t - s.at < 20 && performance.now() - rightAt < 6000) return;
    if (s && (!p || p.item !== s)) { if (s._no === s.at && !jump) return; if (!show(s.code, { item: s, quiet: t - s.at > 8 })) s._no = s.at; } else if (!s && p) drop(spot, 'time');
  });
  plan.forEach(s => {
    if (!s.shot || !allowed(s.code)) return; const key = 'p' + s.code + '@' + s.at;
    if (s.at <= t && t - s.at < 8 && (prevT == null || jump || prevT < s.at) && !store.get(key)) { store.set(key, 1); if (D.hidden) { missed(s); return; } live.panel ? queue.push(s) : show(s.code, { item: s }); }
    else if (jump && def30(s) && t - s.at < s.stay - 10 && t >= s.at && !live.panel && !D.hidden) { store.set(key, 1); show(s.code, { item: s, stay: s.stay - (t - s.at) }); } // arrives, or refreshes, while a long panel is up
    else if (jump && s.at <= t && !store.get(key) && t - s.at < 600 && s.catchUp) { store.set(key, 1); const q = { ...s, stay: 30 }; live.panel ? queue.push(q) : show(q.code, { item: q }); }
  });
  plan.forEach(s => { const d = s.at - t; if (d > -5 && d < (cfg.loadAhead || 90)) preload(s.code); }); const ex = cfg.exitPop && secs(cfg.exitPop.from); if (ex != null && ex - t < 90) preload('EXIT-POP-1');
  Object.values(live).forEach(p => clocks(stage(p.hn))); if (exitOn() && !exitOn.was) { exitOn.was = true; exitState.next = 0; emit('exit-takeover', {}); }
  prevT = t;
}
const away = []; const missed = s => { if (s.catchUp) { away.length = 0; away.push({ ...s, stay: Math.min(s.stay || 30, 30) }); } };
function beat() { clearTimeout(tickId); if (dead) return; guard(step, 'schedule'); guard(watch, 'room watch'); tickId = setTimeout(beat, D.hidden ? 1000 : 1000 - (Date.now() % 1000) || 1000); }

/* ---------- the room changes under us ---------- */
let rz = 0; const sizes = {};
function watch() {
  Object.values(live).forEach(p => { const h = hosts[p.hn]; if (!h.isConnected) { if (place(p.hn)) { p.still = true; guard(() => build(p), p.code); } return; } if (p.hn !== 'exit') { place(p.hn); const a = h.parentNode, k = p.hn + ':' + a.clientWidth + 'x' + (p.hn === 'panel' ? a.clientHeight : 0) + (h._b && !phone() ? ':' + JSON.stringify(band(p.hn)) : '') + phone(); if (sizes[p.hn] && sizes[p.hn] !== k) relayout(p); sizes[p.hn] = k; } });
}
function relayout(p) { unaside(p); const was = p.m, z = size(p.hn); if (!z) return; if (z.m !== was) { p.still = true; const t0 = p.born; guard(() => build(p), p.code); if (p.spot === 'panel') { p.timers.push(setTimeout(() => alive(p) && drop('panel', 'done'), Math.max(1500, p.stay * 1000 - (performance.now() - t0)))); } } else refit(p); }
const onSize = () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => { Object.values(live).forEach(p => guard(() => { place(p.hn); relayout(p); }, 'resize')); Object.keys(sizes).forEach(k => delete sizes[k]); }); };

/* ---------- leaving ---------- */
const exitState = { next: 0, how: '', focus: null };
const exitOn = () => { const x = cfg.exitPop; if (!x || x.off || T == null) return false; const f = secs(x.from), u = x.until ? secs(x.until) : CLOSE(); return T >= f && (u == null || T < u) && !bought && !replay(); };
function tryExit(how) { if (!exitOn() || live.exit || Date.now() < exitState.next) return false; exitState.how = how; exitState.focus = D.activeElement; const ok = show('EXIT-POP-1'); if (ok) { const b = stage('exit').querySelector('.kw19'); b && guard(() => b.focus({ preventScroll: true }), 'focus'); emit('exit-open', { how }); } return ok; }
function exitAnswer(v) {
  drop('exit', v, true); exitState.next = Date.now() + (secs(cfg.exitPop.every) || 300) * 1000; emit('exit-' + v, {}); guard(() => exitState.focus && exitState.focus.focus && exitState.focus.focus({ preventScroll: true }), 'focus');
  if (v === 'leave') { const f = cfg.exitPop.onLeave; if (typeof f === 'function') return guard(f, 'onLeave'); if (exitState.how === 'button') { pass = true; const l = ANCHOR.leave(); l && l.click(); setTimeout(() => { pass = false; }, 50); } }
}
let pass = false;
function listen() {
  D.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY <= 4 && e.clientX > 0 && e.clientX < W.innerWidth) tryExit('mouse'); });
  D.addEventListener('click', e => { if (pass) return; const l = cfg.exitPop && ANCHOR.leave(); if (l && l.contains(e.target) && tryExit('button')) { e.preventDefault(); e.stopImmediatePropagation(); } const a = e.target.closest && e.target.closest('.rk a[data-rk-code]'); if (a && a.getAttribute('href') !== '#') { emit('click', { code: a.dataset.rkCode, url: a.href, time: T }); } }, true);
  D.addEventListener('keydown', e => { if (!live.exit) return; const s = stage('exit'); if (e.key === 'Escape') { e.preventDefault(); exitAnswer('keep'); } else if (e.key === 'Tab') { const f = [...s.querySelectorAll('.kw19,.xlv')], i = f.indexOf(D.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus(); } else if ((e.key === 'Enter' || e.key === ' ') && s.contains(D.activeElement)) { e.preventDefault(); D.activeElement.click(); } }, true);
  D.addEventListener('visibilitychange', () => { if (D.hidden) return; beat(); setTimeout(() => { const s = away.shift(); if (s && T != null && T - s.at < 600 && allowed(s.code)) live.panel ? queue.push(s) : show(s.code, { item: s }); else nextPanel(); }, 700); });
  W.addEventListener('resize', onSize); W.addEventListener('orientationchange', onSize); if (W.visualViewport) W.visualViewport.addEventListener('resize', onSize);
  if (W.ResizeObserver) { const r = new ResizeObserver(onSize), seen = new Set(); listen.obs = () => [ANCHOR.side(), ANCHOR.main(), ANCHOR.stage()].forEach(e => { if (e && !seen.has(e)) { seen.add(e); r.observe(e); } }); listen.obs(); }
}

/* ---------- chat: joined pops and codes typed as a tag ---------- */
let mo = null, moL = null;
function chatWatch() {
  const L = ANCHOR.list(); if (!L || L === moL || !W.MutationObserver) return; moL = L; mo && mo.disconnect(); L.addEventListener('scroll', () => { L._rkBottom = L.scrollHeight - L.scrollTop - L.clientHeight < 40; }, { passive: true });
  [...L.children].forEach(r => row(r, true)); mo = new MutationObserver(l => l.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && guard(() => row(n, false), 'chat row')))); mo.observe(L, { childList: true, subtree: true });
}
const strip = (r, re) => { const w = D.createTreeWalker(r, 4); let t; while ((t = w.nextNode())) if (re.test(t.data)) t.data = t.data.replace(re, '').replace(/\s{2,}/g, ' '); };
function row(r, old) {
  if (r.closest('.rk') || r._rk) return; const tx = r.textContent || '', m = tx.match(/\[\[([A-Z0-9-]+)\]\]/);
  if (m && cfg.chatCodes !== false) { r._rk = 1; if (PIECES[m[1]]) { r.style.display = 'none'; if (!old) RoomKit.fire(m[1]); } return; }
  const j = cfg.joins; if (!j || j.off || !j.tag || !tx.includes(j.tag)) return; r = j.row ? r.closest(j.row) || r.querySelector(j.row) || r : r; if (r._rk) return; r._rk = 1; strip(r, new RegExp('\\s*' + j.tag.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')); if (!old && !replay()) setTimeout(() => guard(() => join(r), 'joined pop'), (j.wait == null ? 3 : j.wait) * 1000);
}
function join(r, d) {
  if (!r || !r.isConnected) return false; const j = cfg.joins || {}, q = (s, f) => { const e = s && r.querySelector(s); return (e ? e.textContent : f || '').trim(); }; const esc = s => String(s).replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
  const lines = [...r.querySelectorAll('*')].filter(e => !e.children.length && e.textContent.trim()).map(e => e.textContent.trim()), name = (d && d.name) || q(j.name, lines[0]), text = (d && d.text) || q(j.text, lines[lines.length - 1]); if (!name || !text) { once('joined pop: the name or text was not found in the chat row. Set joins.name and joins.text.'); return false; }
  const h = D.createElement('div'); h.className = 'rk rk-chat' + (still ? ' rk-still' : ''); h.innerHTML = '<div class="rk-stage"><div data-s="chat"></div></div>'; paint(h); const L = ANCHOR.list(), atEnd = !L || L._rkBottom !== false; [...r.children].forEach(c => { c.style.display = 'none'; c.setAttribute('aria-hidden', 'true'); }); r.appendChild(h);
  const w = h.parentNode.clientWidth - (parseFloat(getComputedStyle(r).paddingLeft) + parseFloat(getComputedStyle(r).paddingRight) || 0), k = Math.min(.86, Math.max(.62, w / (phone() ? 420 : 395))), s = h.firstElementChild; css1(s, { width: w / k + 'px', transform: `scale(${k})` });
  let sky; const a = { mobile: phone(), still, slot: () => s.firstElementChild, origin: () => ({ x: 60, y: 10 }), sky: () => { const b = h.getBoundingClientRect(); sky = D.createElement('div'); sky.className = 'rk rk-sky'; css1(sky, { left: b.left + 'px', top: b.top + 'px', width: b.width / k + 'px', height: b.height / k + 'px', transform: `scale(${k})` }); D.body.appendChild(sky); setTimeout(() => sky.remove(), 6000); return sky; } };
  const colors = ['#c2570c', '#0284c7', '#0f9488', '#7c3aed', '#2563eb', '#db2777']; const box = a.slot; const run = PIECES['CHAT-POP-1'].run; let lateBurst = null;
  const real = a.sky; a.sky = () => { lateBurst = lateBurst || D.createElement('div'); return lateBurst; };
  run(a, { name: esc(name), text: esc(text), initials: esc(name.split(/\s+/).map(x => x[0]).join('').slice(0, 2).toUpperCase()), color: colors[name.length % 6] }); css1(h, { height: s.offsetHeight * k + 'px' }); if (L && atEnd) L.scrollTop = L.scrollHeight; if (lateBurst) { const z = real(); z.innerHTML = lateBurst.innerHTML; } emit('show', { code: 'CHAT-POP-1', time: T }); return true;
}

/* ---------- start ---------- */
function loadCss(u) { const ready = new Promise(ok => { const l = D.createElement('link'); l.rel = 'stylesheet'; l.href = u; const go = () => { fonts().then(() => { ready.ready = true; ok(); }); }; l.onload = go; l.onerror = () => { dead = true; once('style sheet did not load. The room is left as it was.'); }; D.head.appendChild(l); }); return ready; }
const fonts = () => D.fonts && D.fonts.load ? Promise.race([Promise.all(['900 40px RKArchivo', '700 16px RKInter'].map(f => D.fonts.load(f))), new Promise(r => setTimeout(r, 4000))]).catch(NOOP) : Promise.resolve();
const DEF = { room: {}, clock: {}, host: {}, offer: {}, brand: {}, attendee: {} };
const me = () => guard(() => { const m = W.localConfiguration && W.localConfiguration.me; return m && (m.first_name || m.firstName || m.name); }, 'name') || '';
const RoomKit = {
  version: VERSION, codes: () => Object.keys(PIECES), log,
  init(c) {
    if (booted) return RoomKit; if (/[?&]roomkit=off\b/.test(location.search) || !c || c.enabled === false) return RoomKit; booted = true;
    guard(() => {
      cfg = { ...DEF, ...c }; for (const k in DEF) cfg[k] = { ...DEF[k], ...(c[k] || {}) }; const a = cfg.attendee.firstName; cfg.attendee = { firstName: cleanName(typeof a === 'function' ? guard(a, 'attendee.firstName') : a) || cleanName(me()) }; base = cfg.assets || base || ''; if (base && !/\/$/.test(base)) base += '/';
      applySettings(cfg, base); still = !!(W.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches) || cfg.motion === false; const n = navigator.connection; slow = !!(n && (n.saveData || /2g/.test(n.effectiveType || '')));
      css = loadCss(base + 'room-kit.css?v=' + VERSION); readPlan(); listen(); const go = () => { chatWatch(); listen.obs && listen.obs(); }; go(); let q = 0; new MutationObserver(() => { if (!q) q = setTimeout(() => { q = 0; guard(go, 'room watch'); }, 500); }).observe(D.body, { childList: true, subtree: true }); css.then(beat);
    }, 'start'); return RoomKit;
  },
  /* Show a piece now, whatever the time is. seconds = how long it stays (panels 14, others 30 unless you say). */
  fire(code, o = {}) { if (typeof o === 'number') o = { stay: o }; const d = PIECES[code]; if (!d || !booted) return false; if (T == null) T = clock() ?? 0; const go = () => { if (d.spot === 'exit') return show(code); if (d.spot === 'panel') { if (live.panel && !o.now) { queue.push({ code, at: T, ...o }); return true; } return show(code, { item: o, stay: o.stay }); } if (d.spot === 'above' && performance.now() - rightAt < 5000 && !o.now) { setTimeout(go, 5200); return true; } const wasUp = live[d.spot], ok = show(code, { item: o }); if (ok && waiting[d.spot] && live.panel) { const f0 = waiting[d.spot].f; waiting[d.spot].f = () => { if (f0() && live[d.spot]) { const s = o.stay || 30, p = live[d.spot]; p.manual = T + s; p.timers.push(setTimeout(() => alive(p) && drop(p.spot, 'done'), Math.min(s, 2e6) * 1000)); } }; return ok; } if (ok && live[d.spot] && live[d.spot] !== wasUp) { const s = o.stay || 30; live[d.spot].manual = T + s; const p = live[d.spot]; if (clock() == null) p.timers.push(setTimeout(() => alive(p) && drop(p.spot, 'done'), s * 1000)); } return ok; }; if (!css.ready) { css.then(go); return true; } return go(); },
  hide(x) { const s = PIECES[x] ? PIECES[x].spot : x; if (s) { if (waiting[s] && (waiting[s].code === x || s === x)) delete waiting[s]; if (PIECES[x] && live[s] && live[s].code !== x) return; } else Object.keys(waiting).forEach(k => delete waiting[k]); if (s) drop(s, 'hidden'); else Object.keys(live).forEach(k => drop(k, 'hidden')); },
  sync(sec) { syncAt = sec == null ? null : [secs(sec), Date.now()]; guard(step, 'schedule'); }, join, preload,
  purchased(v = true) { bought = !!v; if (bought) Object.values(live).forEach(p => SELLS(p.code) && drop(p.spot, 'purchased')); },
  set(patch) { const m = (a, b) => { for (const k in b) a[k] = b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) ? m({ ...(a[k] || {}) }, b[k]) : b[k]; return a; }; m(cfg, patch); applySettings(cfg, base); readPlan(); Object.values(hosts).forEach(paint); Object.values(live).forEach(p => { p.still = true; guard(() => build(p), p.code); }); },
  now: () => ({ time: T, left: left(), showing: Object.fromEntries(Object.entries(live).map(([k, p]) => [k, p.code])) }),
  destroy() { Object.keys(live).forEach(s => drop(s, 'off', true)); dead = true; clearTimeout(tickId); mo && mo.disconnect(); Object.values(hosts).forEach(h => h.remove()); },
  /* Type RoomKit.check() in the browser console, inside the real room. */
  check() {
    const o = [], add = (what, ok, note) => o.push({ what, ok: ok ? 'OK' : 'FIX', note }); const V = { 'Top row (room.top)': ANCHOR.top(), 'Video (room.video)': stageEl(), 'Right column (room.side)': ANCHOR.side(), 'Chat list (room.chat)': ANCHOR.list(), 'Leave button (room.leave)': ANCHOR.leave() };
    for (const k in V) { const e = V[k], r = e && e.getBoundingClientRect(); add(k, vis(e), e ? `${e.tagName.toLowerCase()}${e.id ? '#' + e.id : ''}${typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : ''}, ${Math.round(r.width)} x ${Math.round(r.height)}` : 'not found, set the selector'); }
    if (!phone()) ['above', 'below'].forEach(n => { const had = hosts[n] && hosts[n].isConnected; if (place(n)) { const b = band(n); add('Space ' + n + ' the video', b && b.free >= 52, b ? Math.round(b.free) + 'px free, 52px is the least a banner needs' : ''); } if (!had && !live[n]) hosts[n] && (hosts[n].hidden = true); });
    const L = ANCHOR.list(), S = ANCHOR.side(); add('Chat list is inside the right column', L && S && S.contains(L), ''); const t = clock(); add('Webinar time', t != null, t != null ? ms3(t) + '. Compare with the real minute of the webinar' : 'no time found, use clock.read'); add('Open and close times', OPEN() != null && CLOSE() != null && CLOSE() > OPEN(), ms3(OPEN()) + ' to ' + ms3(CLOSE()));
    add('Buy link', LINK() !== '#', LINK()); add('First name', true, TKN.name || 'none. Every line still reads right without one'); add('Style sheet and fonts', css.ready && D.fonts.check('900 40px RKArchivo'), '');
    ['program', 'workshop', 'discount', 'days', 'bonuses', 'host'].forEach(k => add('Setting: ' + k, !!PJ[k], String(PJ[k]))); if (!PJ.spots) add('Spots panels', true, 'off until offer.spots is your real count');
    plan.forEach((a, i) => { const b = plan.find((x, j) => j > i && x.spot === a.spot && !x.shot && x.at < a.to && a.to !== CLOSE()); if (b && !a.shot) add('Schedule: ' + a.code, true, 'replaced early by ' + b.code + ' at ' + ms3(b.at)); }); const R = plan.filter(x => RIGHT(x.spot) && x.at >= (OPEN() || 0)).sort((a, b) => a.at - b.at); R.forEach((a, i) => { const b = R[i + 1]; if (!b) return; const e = a.to != null && a.to !== Infinity ? a.to : a.at + (a.stay || 30); if (b.at < e + 4) add('Two on the right: ' + a.code, false, 'still up when ' + b.code + ' comes at ' + ms3(b.at)); else if (a.spot === b.spot && a.spot !== 'panel' && b.at - e < 45) add('Same spot twice: ' + a.code, true, 'then ' + b.code + ' in the same place at ' + ms3(b.at) + '. Switch one to the other side'); }); plan.filter(x => x.spot === 'above').forEach(x => { if (x.to - x.at > 300) add('Banner too long: ' + x.code, false, 'over 5 minutes'); }); [...warned].forEach(w => add('Note', true, w)); console.table ? console.table(o) : 0; return o;
  }
};
const ms3 = s => s == null ? 'not set' : [s / 3600 | 0, s / 60 % 60 | 0, s % 60 | 0].map((x, i) => i ? String(x).padStart(2, '0') : x).join(':');
{ const s = D.currentScript; if (s && s.src) base = s.src.replace(/[^/]*$/, ''); }
W.RoomKit = RoomKit; if (W.ROOM_KIT_SETTINGS) RoomKit.init(W.ROOM_KIT_SETTINGS);

  return { RoomKit };
})();
