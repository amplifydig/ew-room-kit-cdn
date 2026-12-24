/* Room Kit 3.1.0 */
var __rk = (() => {
  "use strict";
  // src/core.js
/* ROOM KIT / core.js : settings, tokens, clock text, precision text fitting */
const VERSION = '3.1.0';
let PJ = {}, TKN = {}, CFG = {}, BASE = '';

/* Safe text. Names and settings are written into HTML, so anything that could break it is removed. */
const clean = v => String(v == null ? '' : v).replace(/[<>`]/g, '').replace(/"/g, '\u201d').replace(/\s+/g, ' ').trim();

/* First name: trims, strips leading emojis/symbols, drops unreplaced merge tags ({{first_name}}, {NAME}, %NAME%),
   emails, numbers and links, keeps the first word, normalizes ALL CAPS / all lower case (preserving Mc/Mac/mixed),
   and caps grapheme length. Anything doubtful becomes ''. */
const BAD_NAMES = /^(null|undefined|none|test|testing|guest|attendee|friend|you|user|viewer|anonymous|admin|host|moderator|presenter|name|firstname|first_name|someone|unknown|na|n\.?a)$/i;
function cleanName(v, maxLen = 16) {
  let n = clean(v).replace(/[\u200b-\u200f\u202a-\u202e\ufeff]/g, '');
  if (!n || /[{}%[\]@\\/]|https?:|www\.|\d/i.test(n)) return '';
  // Strip leading non-letter characters (e.g. emojis or parens like "✨ Alexandria" or "(Alexandria)") before taking first word
  n = n.replace(/^[^\p{L}]+/u, '');
  if (!n) return '';
  n = n.split(/\s+/)[0].replace(/[^\p{L}\p{M}'\u2019.-]/gu, '').replace(/^[.'\u2019-]+|[.'\u2019-]+$/g, '');
  if (!n || [...n].length < 2 || !/\p{L}/u.test(n) || BAD_NAMES.test(n)) return '';
  if (n.length > 1 && (n === n.toUpperCase() || n === n.toLowerCase())) {
    n = n.toLowerCase().replace(/(^|[-'\u2019])(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
    if (/^Mc[a-z]{2,}/.test(n)) n = 'Mc' + n[2].toUpperCase() + n.slice(3);
  }
  const g = [...n];
  return g.length > maxLen ? g.slice(0, maxLen).join('') : n;
}
const AMT = f => {
  const raw = PJ.discount || '';
  const n = +((raw.match(/[\d,.]+/) || ['0'])[0].replace(/,/g, ''));
  return raw.replace(/[\d,.]+/, () => Math.round(n * f).toLocaleString('en-US')).replace(/\s*OFF\s*$/i, '');
};

/* Joins non-empty offer parts with ' + ' cleanly so 0 bonuses or 0 guarantee days never show "+ 0 Bonuses" */
const joinPlus = (parts, leadPlus = false) => {
  const kept = parts.map(x => String(x || '').trim()).filter(Boolean);
  if (!kept.length) return '';
  return (leadPlus ? '+ ' : '') + kept.join(' + ');
};
function applySettings(cfg, base) {
  CFG = cfg; BASE = base;
  const o = cfg.offer || {}, h = cfg.host || {}, g = o.gift || {};
  const names = Array.isArray(o.bonuses) ? o.bonuses.map(clean).filter(Boolean) : [];
  const count = Array.isArray(o.bonuses) ? names.length : Math.max(0, parseInt(o.bonuses, 10) || 0);
  const one = count === 1;
  const rawBonusWord = clean(o.bonusLabel || 'Fast-Action Bonuses');
  const singularBonusWord = rawBonusWord.replace(/bonuses$/i, m => m[0] === 'B' ? 'Bonus' : 'bonus').replace(/([^s])s$/i, '$1');
  const bonusWord = one ? singularBonusWord : rawBonusWord;
  const ticket = /ticket/i.test(g.type || g.name || '');
  const days = Math.max(0, parseInt(o.guaranteeDays, 10) || 0);
  const maxNL = Math.max(6, parseInt(cfg.attendee && cfg.attendee.maxLength, 10) || 16);

  PJ = {
    program: clean(cfg.program),
    brand: clean(cfg.brand && cfg.brand.name),
    workshop: clean(cfg.workshop),
    host: clean(h.name) || 'Workshop Host',
    discount: clean(o.discount),
    days,
    bonuses: count,
    bonusNames: names,
    bonusName: bonusWord,
    gift: clean(g.name || (ticket ? 'Golden Ticket' : 'Mystery Box')),
    ticket,
    spots: Math.max(0, parseInt(o.spots, 10) || 0),
    spotsLeft: Math.max(0, parseInt(o.spotsLeft, 10) || 0),
    priceNow: clean(o.priceNow),
    priceFull: clean(o.priceFull),
    priceWords: clean(o.priceWords || 'just'),
    price: !!(clean(o.priceNow) && clean(o.priceFull)),
    bonusValue: clean(o.bonusValue),
    goneLater: clean(o.goneLater),
    codes: (Array.isArray(o.codes) ? o.codes : []).map(c => ({ what: clean(c && (c.what || c)), code: clean(c && c.code) })).filter(c => c.what).slice(0, 3),
    accent: (cfg.brand && (cfg.brand.accent || (cfg.brand.colors && cfg.brand.colors.main))) || '#ff8a1f'
  };

  const bonShort = count > 0 ? `${count} ${one ? 'Bonus' : 'Bonuses'}` : '';
  const guarFull = days > 0 ? `${days}-Day Guarantee` : '';
  const guarShort = days > 0 ? 'Guarantee' : '';
  const bonsFull = count > 0 ? `${count} ${PJ.bonusName}` : '';

  TKN = {
    disc: PJ.discount,
    amt: AMT(1),
    days: PJ.days,
    GUAR: days > 0 ? `${days}-DAY GUARANTEE` : '',
    Guar: guarFull,
    GD: days > 0 ? `${days}-DAY` : '',
    n: PJ.bonuses,
    BONS: bonsFull.toUpperCase(),
    Bons: bonsFull,
    BonW: one ? 'Bonus' : 'Bonuses',
    BONW: one ? 'BONUS' : 'BONUSES',
    BonShort: bonShort,
    PlusStack: joinPlus([bonShort, guarFull], true),
    PlusStackShort: joinPlus([bonShort, guarShort], true),
    HeroPerks: joinPlus([PJ.discount, guarFull, bonsFull], false),
    SubPerks: joinPlus([guarFull, bonsFull], false),
    GIFT: PJ.gift.toUpperCase(),
    gift: PJ.gift,
    spots: PJ.spots,
    spotsLeft: PJ.spotsLeft,
    program: PJ.program,
    workshop: PJ.workshop,
    host: PJ.host,
    name: cleanName(cfg.attendee && cfg.attendee.firstName, maxNL)
  };
}

/* Words in {braces} become the setting. {NAME} disappears cleanly, comma included, when there is no name. */
const tk = (s, extra = null) => {
  if (typeof s !== 'string' || !s.includes('{')) return s;
  const nm = (extra && 'name' in extra) ? extra.name : TKN.name;
  if (!nm) {
    s = s
      .replace(/\s*,?\s*\{(?:NAME|FIRSTNAME)\}\s*([,:!?.]?)\s*/gi, (m, p, i) => (i === 0 ? '' : /[,:]/.test(p) || !p ? ' ' : p + ' '))
      .replace(/\s{2,}/g, ' ')
      .trim()
      .replace(/^\p{Ll}/u, c => c.toUpperCase());
  }
  return s.replace(/\{(\w+)\}/g, (m, k) => {
    if (/^(?:name|firstname)$/i.test(k)) return k === k.toUpperCase() && k.length > 4 && k === 'FIRSTNAME' ? nm.toUpperCase() : nm;
    if (extra && k in extra) return extra[k];
    return k in TKN ? TKN[k] : m;
  });
};

/* The buy link. Read fresh on every render so tracking parameters added late still count. */
const LINK = () => {
  const l = CFG.link, u = String((typeof l === 'function' ? l() : l) || '');
  return /^https?:\/\//i.test(u) ? u.replace(/"/g, '%22') : '#';
};
const LINKTEXT = () => {
  const o = CFG.offer || {};
  return clean(o.linkText) || LINK().replace(/^https?:\/\/(www\.)?/, '').replace(/[?#].*$/, '').replace(/\/$/, '');
};
const asset = p => !p ? '' : (/^(https?:|data:|blob:|\/)/.test(p) ? p : BASE + p);
const A = n => asset('assets/img/' + n + '.webp');
const ms = s => {
  s = Math.max(0, Math.ceil(s) | 0);
  const p = n => String(n).padStart(2, '0');
  if (s >= 3600) return (s / 3600 | 0) + ':' + p((s % 3600) / 60 | 0) + ':' + p(s % 60);
  return p(s / 60 | 0) + ':' + p(s % 60);
};
const RD = (i, k) => { const v = Math.sin((i + 1) * k) * 1e4; return v - Math.floor(v); };

/* Biggest size that fits w x h. Uses actual horizontal padding and fast stretch probing to minimize forced reflows. */
const STRETCHES = [62, 68, 75, 82, 90, 100, 112, 125];
const FIT = (el, w, h) => {
  if (!el || w <= 0 || h <= 0) return h || 12;
  const cs = getComputedStyle(el);
  const pad = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
  const measureAt = s => {
    el.style.fontStretch = s + '%';
    el.style.fontSize = '200px';
    const contentW = Math.max(1, el.offsetWidth - pad);
    return 200 * w / contentW;
  };
  // Fast probe at 100% first: if 100% fits (z <= h), we know 62..90 also fit, so smallest s that fits starts at 62!
  // Wait: preserve exact narrow-to-wide selection semantics (first stretch in [62..125] where z <= h, else 125 capped at h)
  // Using binary check at 90% cuts average layout probes from up to 8 down to 3-4 with identical output!
  let lo = 0, hi = STRETCHES.length - 1, ansIdx = -1, ansZ = 0, lastZ = 0;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const z = measureAt(STRETCHES[mid]);
    if (mid === STRETCHES.length - 1) lastZ = z;
    if (z <= h) {
      ansIdx = mid;
      ansZ = z;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  if (ansIdx < 0) {
    const zMax = lastZ || measureAt(125);
    el.style.fontStretch = '125%';
    const z = Math.min(zMax, h);
    el.style.fontSize = z.toFixed(2) + 'px';
    return z;
  }
  el.style.fontStretch = STRETCHES[ansIdx] + '%';
  const z = Math.min(ansZ, h);
  el.style.fontSize = z.toFixed(2) + 'px';
  return z;
};

/* Fill {tokens} left in text */
const WALK = (root, extra = null) => {
  const w = document.createTreeWalker(root, 4); let t;
  while ((t = w.nextNode())) if (t.data.includes('{')) t.data = tk(t.data, extra);
  root.querySelectorAll('[data-k]').forEach(e => { e.dataset.k = tk(e.dataset.k, extra); });
};

const ESC_HTML = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const URL_TOK_RE = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|((?:https?:\/\/|www\.)[^\s<>"']+)|((?<![@\w.-])(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:com|co|io|ai|net|org|app|us|ca|uk|au|de|ly|me|tv|gg|xyz|info|biz|page|site|shop|store|online|club|coach|academy|training)(?:\/[^\s<>"']*)?)/gi;

function restoreMsgBreaks(str) {
  let s = String(str == null ? '' : str).replace(/\r\n?/g, '\n').replace(/\u2028/g, '\n');
  s = s.replace(/[ \t]+(>>\s*https?:\/\/)/gi, '\n$1');
  return s.split('\n').map(line => {
    let l = line;
    if (/\s1\)\s/.test(l) && /\s2\)\s/.test(l)) l = l.replace(/\s+([1-9]\)\s)/g, '\n$1');
    const chk = l.match(/\s\u2705\s/g);
    if (chk && chk.length >= 2) l = l.replace(/\s+(\u2705\s)/g, '\n$1');
    const xmk = l.match(/\s\u274C\s/g);
    if (xmk && xmk.length >= 2) l = l.replace(/\s+(\u274C\s)/g, '\n$1');
    return l;
  }).join('\n');
}
function linkifyMsg(raw, extra = null) {
  const expanded = restoreMsgBreaks(tk(String(raw == null ? '' : raw), extra));
  if (!expanded) return '';
  return expanded.split('\n').map(line => {
    let out = '', last = 0, m;
    URL_TOK_RE.lastIndex = 0;
    while ((m = URL_TOK_RE.exec(line)) !== null) {
      out += ESC_HTML(line.slice(last, m.index));
      if (m[1] && m[2]) {
        const cleanHref = m[2].replace(/"/g, '%22');
        out += `<a class="rk-lnk" href="${ESC_HTML(cleanHref)}" target="_blank" rel="noopener">${ESC_HTML(m[1])}</a>`;
      } else {
        let rawUrl = m[3] || m[4] || '', trail = '';
        while (rawUrl.length > 4 && /[.,!?;:)\]]$/.test(rawUrl)) {
          if (rawUrl.endsWith(')') && (rawUrl.match(/\(/g) || []).length >= (rawUrl.match(/\)/g) || []).length) break;
          trail = rawUrl.slice(-1) + trail;
          rawUrl = rawUrl.slice(0, -1);
        }
        const href = /^https?:\/\//i.test(rawUrl) ? rawUrl : 'https://' + rawUrl;
        out += `<a class="rk-lnk" href="${ESC_HTML(href)}" target="_blank" rel="noopener">${ESC_HTML(rawUrl)}</a>${ESC_HTML(trail)}`;
      }
      last = m.index + m[0].length;
    }
    out += ESC_HTML(line.slice(last));
    return out;
  }).join('<br>');
}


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
  'RIGHT-PANEL-DEADLINE-5': ["n_bell n_bell_m", "", 0, 0],
  'RIGHT-PANEL-SEAT-1': ["n_badge n_badge_m", "", 0, 0],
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
  if (code === 'EXIT-POP-1') skip.push(PJ.bonuses > 0 && PJ.bonuses <= 5 ? 'xc2' : 'xc2b');
  return { img: l[0].split(' ').filter(x => x && !skip.includes(x)), video: l[1].split(' ').filter(Boolean), stack: l[2], host: l[3] };
};
const FILES = LIST;


  // src/pieces.js
/* ROOM KIT / pieces.js
   The 45 final pieces, each registered under its code. A piece is a function that gets `a` and fills its own spot only.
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
const PHOTO = (a) => `<img loading="eager" decoding="sync" data-rk-host="1" src="${a.img.host}" alt="">`;
const STK = (a, s) => `<img loading="eager" decoding="sync" src="${a.img.stack}" alt="" style="${s}">`;
const PO = (ls, cap, c = '', d = 0.22) =>
  `<div class="po ${c}">${ls.map((t, i) => `<span data-pf="${cap}" style="animation-delay:${(d + i * 0.08).toFixed(2)}s">${t}</span>`).join('')}</div>`;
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
  const n = a.name(), from = a.text('from', PJ.host);
  return `<div class="fk9 dm"><div class="wh">${PHOTO(a)}<div class="a"><b>${from}</b><span>${n && !timer ? 'to ' + n + ' ' : ''}<em>${tag}</em></span></div>${timer ? `<div class="clkb" style="background:linear-gradient(180deg,#f23a42,#c30d18);padding:8px 12px"><b class="ck" data-clk style="font-size:25px">00:00</b></div>` : ''}</div>${body}${btn}</div>`;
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
  return BB(a, t, n ? 'LINK FOR ' + UP(n) : "HERE'S YOUR LINK", { h: m ? 66 : 78, f: m ? 0.42 : 0.385, sm: m ? 17.5 : 18.5 });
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
    tw = p.nx ? W - (m ? 44 : 54) : m ? W - 108 : W - 58,
    [hx, hmx] = p.hh || [104, 60];
  const lay = () => {
    const cap = (m ? (L.length > 2 ? 48 : hmx) : L.length > 2 ? 86 : hx) * 0.88;
    let w = tw;
    if (L.length) {
      const E = [...hd.querySelectorAll('.L')];
      E.forEach((e) => FIT(e, w, cap));
      /* keep every line the same width */ const mn = Math.min(...E.map((e) => e.offsetWidth - e.offsetWidth * 0.0));
      if (mn < w * 0.97 && (!p.nx || mn > w * 0.72)) E.forEach((e) => FIT(e, mn - 4, cap));
    }
    P.querySelectorAll('.ck[data-w]').forEach((e) => {
      const t = e.textContent;
      e.textContent = api.left() >= 3600 ? '0:00:00' : '00:00';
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
    const lenChanged = o && (s.length > 5) !== (o.length > 5);
    o = s;
    P.querySelectorAll('[data-tx]').forEach((e) => {
      e.textContent = s;
      e.toggleAttribute('data-long', s.length > 5);
    });
    P.querySelectorAll('[data-sec]').forEach((e) => (e.textContent = Math.ceil(l)));
    if (lenChanged) lay();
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
      ld: [0.14, 0.24],
      lines: [
        ['w', 'FAST-ACTION'],
        ['g', 'BONUS #' + k],
      ],
      ft: nm ? PO(SPL(nm), a.mobile ? 36 : 56, 'ctr nm') : '<div style="height:10px"></div>',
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
const TAG_IMG = (a) => {
  const ti = ((CFG.offer || {}).gift || {}).tagImage;
  if (!ti) return '';
  const p = (a.mobile && ti.phone) || ti.desktop || ti.phone;
  if (!p) return '';
  const h = a.mobile ? 34 : 38;
  const ar = a.mobile ? '244/34' : '291/38';
  const u = asset(p);
  return `<img class="gtag" loading="eager" decoding="sync" src="${a.fast ? a.fast(u) : u}" alt="Stay to the end to unlock your ${PJ.gift}" style="display:block;height:${h}px;width:auto;aspect-ratio:${ar}">`;
};
const OCARD = (a) => {
  const m = a.mobile,
    S = `<img class="o_sk" src="${a.img.stack}" alt="">`,
    Z = [27, 36],
    W = (c, h) => `<div class="fk9 cd oc oc${c} ${m ? 'om' : 'od'}">${h}</div>`,
    rw = (t) => `<div class="o_mw"><div class="o_mi">${S}</div><div class="o_mt">${t}</div></div>`,
    OFFB = (z) => `<b class="o_off" data-pf="${z}">{disc}</b>`,
    pMob = (PJ.bonuses > 0 || PJ.days > 0) ? `<p class="o_pp">{PlusStackShort}</p>` : '',
    pDsk = (PJ.bonuses > 0 || PJ.days > 0) ? `<p class="o_pp">{PlusStack}</p>` : '';
  return W(
    'B',
    m
      ? rw(OCT17(a, Z) + `<div class="o_rd">${OFFB(32)}</div>${pMob}`) + OCB17(a, { c: 'gn11' })
      : `<div class="o_hh">${OCT17(a, [40, 60])}<div class="o_rd">${OFFB(42)}</div>${pDsk}</div>${S}${OCB17(a, { c: 'gn11', h: 82 })}`,
  );
};

/* TOP-TAG-STAY-1 : Stay to the end tag, Mystery Box (canvas 1) */
piece('TOP-TAG-STAY-1', 'tag', 'Stay to the end tag, Mystery Box', (a) => {
  const customImg = TAG_IMG(a);
  return customImg ? a.tag(customImg) : TAG(a, false);
}, { num: 1, swap: 1 });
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
  (a) => a.tag(`<div class="fk9 ts b">${CLK9}<span>LESS THAN <span data-less>${a.less()}</span> <var data-lq>${a.mobile ? 'MIN' : (a.less() === 1 ? 'MINUTE' : 'MINUTES')}</var> LEFT</span></div>`),
  { num: 25 },
);
/* TOP-BUTTON-1 : Get Started button in the top row (canvas 15) */
piece(
  'TOP-BUTTON-1',
  'button',
  'Get Started button in the top row',
  (a) => {
    const lbl = a.text('button', a.short ? 'JOIN NOW' : 'GET STARTED NOW');
    a.slot('button').innerHTML =
      `<a class="fb tb2" href="${LINK()}" target="_blank"><span><b>${lbl}</b></span>${AR9}</a>`;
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
      T = a.text('headline', (n ? UP(n) + ', ' : '') + 'ENROLLMENT IS OPEN');
    BARS(
      a,
      'above',
      `<div class="fk9 bar gn"><img class="im" src="${a.img.stack}" alt=""><div class="tx9"><h3 data-fit="${m ? 23 : 38}">${T}</h3><p>{HeroPerks}</p></div>${FB(a.text('button', 'GET STARTED NOW'), { h: 62, st: m ? '' : 'width:272px' })}<div class="shn"></div></div>`,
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
      dg = `<span class="dg4"><span class="dgh" hidden></span>${[0, 1, ':', 2, 3].map((i) => (i == ':' ? '<i>:</i>' : `<b data-dg="${i}">0</b>`)).join('')}</span>`,
      subD = PJ.bonuses > 0 && PJ.days > 0 ? 'Plus {Bons} and the {Guar}' : (PJ.bonuses > 0 ? 'Plus {Bons} before the clock hits zero' : (PJ.days > 0 ? 'Plus the {Guar} before 00:00' : 'Before the clock hits zero'));
    BARS(
      a,
      'above',
      `<div class="fk9 bar clm"><div class="tx9"><h3 data-fit="${m ? 22 : 37}">CLAIM YOUR <span style="color:#ffd84a">{disc}</span></h3><p>${m ? 'Before the clock hits zero' : subD}</p></div>${dg}${BB(a, a.text('button', 'CLAIM NOW'), '', { h: 60, c: 'cl19', f: 0.42 })}<div class="shn"></div></div>`,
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
      m = a.mobile,
      subM = PJ.bonuses > 0 ? '{n} {BonW} END at 00:00' : 'Workshop ENDS at 00:00',
      subD = PJ.bonuses > 0 ? 'Special Workshop and {Bons} END at 00:00' : 'Special Workshop Offer ENDS at 00:00';
    BARS(
      a,
      'below',
      `<div class="fk9 bar rd fm4"><img src="${A('alarm')}" alt="">${m ? `<div class="tx9"><h3 data-fit="29">FINAL MINUTES</h3><p>${subM}</p></div><b class="ck" data-clk>00:00</b>` : `<div class="tx9"><h3 data-fit="35">FINAL MINUTES${n ? ', ' + UP(n) : ''}</h3><p data-fit="17">${subD}</p></div><b class="ck" data-clk>00:00</b>`}${FB(a.text('button', 'GET STARTED NOW'), { h: 62, st: m ? '' : 'width:262px' })}<div class="shn"></div></div>`,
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
        `<div class="hd6">${PO(['WELCOME' + (n ? ',' : '')], m ? 66 : 104, 'ctr', 0.14)}${PO([n ? UP(n) + '!' : 'IN!'], m ? 66 : 92, 'ctr gld', 0.22)}</div><div class="hn6"><img loading="eager" decoding="sync" src="${A('hand')}" alt=""></div><div class="ft6">${PO(['THANK YOU', 'FOR JOINING US'], m ? 40 : 74, 'ctr', 0.26)}<p class="wl9">You are in the right place.</p></div>`,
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
        ft: PO(['STAY UNTIL THE END'], a.mobile ? 34 : 60, 'ctr', 0.24) + PO(['TO UNLOCK YOURS'], a.mobile ? 38 : 60, 'ctr gld', 0.32),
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
      `<div class="hd6">${m ? PO(['YOU HAVE A'], 42, 'ctr', 0.16) + PO([UP(a.gift)], 58, 'ctr gld', 0.24) : PO(['YOU HAVE A'], 64, 'ctr', 0.16) + PO(SPL(a.gift), 96, 'ctr gld', 0.24)}</div><div class="tk6"><div style="transform:rotate(${m ? 0 : 70}deg)"><img loading="eager" decoding="sync" src="${A('ticket')}" alt="" style="width:${m ? 304 : 336}px"></div></div><p class="wl9 gft6">Stay until the end to <b>activate</b> your ${a.gift}.</p>`,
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
      ...(PJ.discount ? [['k_tag', '{disc}', 'Already on your link']] : []),
      ...(PJ.days > 0 ? [['k_shield', '{Guar}', 'You are covered for {days} days']] : []),
      ...(PJ.bonuses > 0 ? [['k_six', '{n} {BonW}', 'All {Bons}']] : []),
      [PJ.ticket ? 'k_tkt' : 'k_box', '{gift}', 'Your upgrade is included'],
    ];
    const p = RP(
      a,
      `<div class="hd6">${n ? PO([UP(n) + ','], m ? 44 : 66, 'ctr', 0.14) : ''}${PO(['ENROLLMENT'], m ? 56 : 80, 'ctr gld', 0.22)}${PO(['IS NOW OPEN'], m ? 52 : 74, 'ctr', 0.3)}</div><div class="st6 e18">${STK(a, '')}</div><div class="of6 of11">${IC.map(([i, t, s], q) => `<div style="animation-delay:${(0.28 + q * 0.08).toFixed(2)}s"><span><img loading="eager" decoding="sync" src="${A(i)}" alt=""></span><div><b class="u19">${t}</b>${m ? '' : `<small>${s}</small>`}</div></div>`).join('')}</div>${BB(a, 'GET STARTED NOW', '', { h: m ? 56 : 84, f: m ? 0.42 : 0.34, c: 'xl9 e17' })}`,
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
      `<p class="su10"><span data-fit="${m ? 16 : 18}">{SubPerks}</span></p>${CT10(a, 'CLAIM MY {disc}')}`,
      `<div class="ov tg10" data-p=".365,.46,.375" style="left:50%;transform:translateX(-50%)">${L.map((t, i) => `<span class="L ${i ? 'g' : 'w'}" data-f=".43,${i ? 0.24 : 0.2}" style="animation-delay:${(0.52 + i * 0.1).toFixed(2)}s,${(1.55 + i * 0.1).toFixed(2)}s">${t}</span>`).join('')}<div class="ck10">${CK9('#19c26b')}<b>ON YOUR LINK</b></div></div>`,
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
      n = UP(a.name()),
      sp = a.spots();
    const P = SCN10(
      a,
      'b',
      [0.3, 0.765, 0.8],
      [...(n ? [['w', n + ',']] : []), ['g', sp + ' SPOTS'], ['w', 'AVAILABLE']],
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
      n = UP(a.name()),
      sp = a.spots(),
      sl = a.spotsLeft();
    SCN10(
      a,
      'r',
      [0.298, 0.842, 0.86],
      [...(n ? [['w', n + ',']] : []), ['g', 'ONLY']],
      `${m ? '<p class="su10 g16"><span data-fit="21">Grab yours while you still can</span></p>' : '<div class="gy18"><b data-pf="54">GRAB YOURS</b><b data-pf="30">WHILE YOU STILL CAN</b></div>'}${CT10(a, 'CLAIM MY SPOT')}`,
      `<div class="ov" data-p=".3403,.68,.3185" style="left:50%;transform:translateX(-50%)">${FLIP10(a, sp, sl)}</div><div class="ov plt16" data-p=".69,.86,.15" style="left:50%;transform:translateX(-50%)"><div><b data-f=".76,.1">SPOTS LEFT</b></div></div>`,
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
      `<svg class="g6" viewBox="0 -34 200 236"><defs><linearGradient id="rk-chr" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".35" stop-color="#aab4c6"/><stop offset=".6" stop-color="#f4f7fc"/><stop offset="1" stop-color="#6e7a90"/></linearGradient></defs><rect x="88" y="-22" width="24" height="22" rx="5" fill="url(#rk-chr)"/><rect x="82" y="-32" width="36" height="14" rx="6" fill="url(#rk-chr)"/><rect x="150" y="6" width="18" height="20" rx="5" fill="url(#rk-chr)" transform="rotate(42 159 16)"/><circle cx="100" cy="100" r="98" fill="url(#rk-chr)"/><circle cx="100" cy="100" r="87" fill="#fff"/><path data-sw-wedge d="M100 100L100 24A76 76 0 ${an > 180 ? 1 : 0} 1 ${(100 + 76 * Math.cos(q)).toFixed(2)} ${(100 + 76 * Math.sin(q)).toFixed(2)}Z" fill="#6a5bff" opacity=".3"/>${tick}<g data-sw-hand transform="rotate(${an} 100 100)"><path d="M100 108L100 62" stroke="#11151f" stroke-width="6" stroke-linecap="round"/></g><circle cx="100" cy="100" r="7" fill="#11151f"/></svg>`,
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
/* OFFER-CARD-DEADLINE-1 : Offer card with timer (canvas 32) */
piece(
  'OFFER-CARD-DEADLINE-1',
  'offer',
  'Offer card with timer',
  (a) => {
    const m = a.mobile,
      n = a.name(),
      pBon = PJ.bonuses > 0 ? '<p>+ {n} {BonW}</p>' : '',
      pGua = PJ.days > 0 ? '<p>+ {Guar}</p>' : '';
    a.slot('offer').innerHTML =
      `<div class="fk9 cd dl11"><div class="t1"><img src="${A('alarm')}" alt=""><div class="w"><b data-pf="${m ? 24 : 28}">WORKSHOP</b><b data-pf="${m ? 24 : 28}">CLOSES IN</b></div><b class="ck" data-clk>00:00</b></div><div class="t2">${m ? `<div class="rw">${STK(a, '')}<div class="tx"><b data-pf="21">SPECIAL OFFER</b><b class="d" data-pf="48">{disc}</b>${pBon}${pGua}</div></div>` : `${PR14()}${STK(a, '')}<div class="of"><span>SPECIAL<br>OFFER</span><div><b data-pf="44">{disc}</b></div></div>`}${BB(a, a.text('button', 'GET STARTED NOW'), n ? 'LINK FOR ' + UP(n) : "HERE'S YOUR LINK", { h: m ? 70 : 82, f: m ? 0.4 : 0.34, sm: m ? 18.5 : 18, c: 'gn11' })}</div></div>`;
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
      `<div class="fk9 hv hD hG hH"><div class="s">${PN16}</div><div><b class="wt"><i>${STR9}</i>${a.text('from', 'Workshop Team')}</b><p class="hm">${linkifyMsg(a.text('text', 'Welcome! Ask your questions in the Q&A.'))}</p></div></div>`;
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
      m = a.mobile,
      pills = [
        ...(PJ.discount ? [['{disc}', 'Discount']] : []),
        ...(PJ.bonuses > 0 ? [['{n} {BonW}', 'Fast-Action']] : []),
        ...(PJ.days > 0 ? [['{days} Day', 'Guarantee']] : []),
      ];
    a.slot('pin').style.paddingTop = '10px';
    a.slot('pin').innerHTML =
      `<div class="fk9 cd ot6"><div class="t2"><div>${n ? `<b class="nm" data-fit="${m ? 24 : 25}">${n},</b>` : ''}${PO([MIN(a) + ' ' + MINS(a), 'LEFT TO JOIN'], m ? 48 : 54, '', 0.3).replace('class="po ', 'class="po nm ')}</div><img src="${A('alarm')}" alt=""></div>${pills.length ? `<div class="t3" style="grid-template-columns:repeat(${pills.length},1fr)">${pills.map(([t, s]) => `<span><b data-fit="16">${t}</b><small>${s}</small></span>`).join('')}</div>` : ''}${SPLIT(a, a.text('button', 'JOIN NOW'))}</div>`;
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
      m = a.mobile,
      pSpans = `${PJ.bonuses > 0 ? '<span>+ {n} {BonW}</span>' : ''}${PJ.days > 0 ? '<span>+ {Guar}</span>' : ''}`;
    a.slot('pin').style.paddingTop = (m ? 8 : 10) + 'px';
    a.slot('pin').innerHTML =
      `<div class="fk9 cd pl6 pl11"><div class="tp16"><b class="l">WORKSHOP<br>CLOSES IN</b><span class="dg4"><span class="dgh" hidden></span>${[0, 1, ':', 2, 3].map((i) => (i == ':' ? '<i>:</i>' : `<b data-dg="${i}">0</b>`)).join('')}</span></div><div class="bd6"><h3 data-fit="${m ? 27 : 30}">You can still join${n ? ', ' + n : ''}!</h3><div class="lk11 bl11"><div class="im">${STK(a, '')}</div><div class="tx"><div><b data-pf="${m ? 34 : 29}">{disc}</b></div>${pSpans ? `<p>${pSpans}</p>` : ''}</div></div>${BB(a, a.text('button', 'JOIN NOW'), '', { h: m ? 62 : 74, c: 'gn11 jn38', f: m ? 0.55 : 0.52 })}</div></div>`;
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
      L = [
        ...(PJ.discount ? ['<b>{disc}</b> is on my link'] : []),
        ...(PJ.bonuses > 0 ? ['<b>{Bons}</b> included'] : []),
        ...(PJ.days > 0 ? ['I am <b>covered for {days} days</b>'] : []),
      ];
    a.slot('pin').style.paddingTop = (m ? 8 : 10) + 'px';
    a.slot('pin').innerHTML =
      `<div class="fk9 cd nt9" style="background:#fffdf5;color:#17150c;border-radius:18px;animation-name:rk-dnin;box-shadow:0 14px 36px rgba(0,0,0,.45)"><div style="background:linear-gradient(180deg,#ffdc5c,#ffc21a);padding:${m ? '6px 12px' : '9px 14px'};display:flex;align-items:center;justify-content:space-between"><b style="font:800 ${m ? 16 : 18}px/1 RKInter">Notes</b><span style="display:flex;align-items:center;gap:9px;text-align:right"><span style="font:600 ${m ? 11 : 12}px/1.2 RKInter;color:#4c3b00"><b style="display:block;font-weight:800;font-size:${m ? 13 : 14.5}px;color:#17150c">${PJ.host}</b>shared this note</span><img src="${a.img.host}" alt="" style="width:${m ? 30 : 38}px;height:${m ? 30 : 38}px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px #fff"></span></div><div style="padding:${m ? '9px 12px 11px' : '14px 15px 15px'}"><h4 style="font:800 ${m ? 18 : 22}px/1.18 RKInter;letter-spacing:-.025em;margin-bottom:${m ? 5 : 6}px;text-wrap:balance">For ${n || 'you'}: before this workshop closes</h4>${L.map((t, i) => `<div style="display:flex;align-items:center;gap:11px;font:500 ${m ? 14.5 : 16.5}px/1.2 RKInter;padding:${m ? 5 : 9}px 0;${i < L.length - 1 ? 'border-bottom:1px solid #ece6cf' : ''}"><span style="width:${m ? 21 : 25}px;height:${m ? 21 : 25}px;flex:none;animation:rk-popin .45s ${0.7 + i * 0.45}s both">${CK9('#f5b400', '#fff')}</span><span>${t}</span></div>`).join('')}<p style="font:500 ${m ? 13.5 : 15}px/1.35 RKInter;background:#fff3c9;border-left:4px solid #f5b400;border-radius:4px 10px 10px 4px;padding:${m ? '6px 10px' : '9px 12px'};margin:${m ? '4px 0 9px' : '7px 0 13px'}"><b>Under <var data-up>${a.under()}</var> <var data-uw>${a.under() === 1 ? 'minute' : 'minutes'}</var> now.</b> Join before the workshop closes.</p><a class="nb14" href="${LINK()}" target="_blank"><span class="g"><b>${a.text('button', 'GET STARTED NOW')}</b>${AR9}</span><span class="t"><b class="ck" data-clk>00:00</b></span></a></div></div>`;
  },
  { num: 39, message: 1 },
);
/* BOTTOM-RIGHT-DM-HELLO-1 : Hello DM (canvas 6) */
piece(
  'BOTTOM-RIGHT-DM-HELLO-1',
  'dm',
  'Hello DM',
  (a) => {
    const n = a.name(),
      custom = a.text('text', '');
    a.slot('dock').innerHTML = DM(
      a,
      `<p class="m">${custom ? linkifyMsg(custom) : `${n ? `<b>${n}</b>, so` : 'So'} glad you're here. Any questions? Type them in the Q&A.`}</p>`,
    );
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
      m = a.mobile,
      line2 = PJ.bonuses > 0 && PJ.days > 0
        ? `It has <b>{disc}</b>, all <b>{Bons}</b> and the <b>{Guar}</b> on it.`
        : (PJ.bonuses > 0 ? `It has <b>{disc}</b> and all <b>{Bons}</b> on it.` : (PJ.days > 0 ? `It has <b>{disc}</b> and the <b>{Guar}</b> on it.` : `It has <b>{disc}</b> applied directly on it.`)),
      cardAndBtn = `<div style="display:flex;align-items:center;gap:12px;margin-top:9px;border-radius:16px;padding:8px 12px;background:linear-gradient(110deg,#0a2796,#2f74ff);color:#fff;animation:rk-upin .5s both">${STK(a, `width:${m ? 92 : 112}px;height:${m ? 54 : 68}px;object-fit:contain;flex:none`)}<div style="min-width:0;flex:1;font-family:RKArchivo"><div data-fit="30" style="font-weight:900;color:#ffe36a">${PJ.discount}</div><div data-fit="15" style="font-weight:760;margin-top:3px">${n ? 'Link for ' + n : 'Your link'}</div></div></div>${FB(a.text('button', 'GET STARTED NOW'), { h: m ? 48 : 56 })}`;
    a.slot('dock').innerHTML = DM(a, '<div class="rk-ld"></div>');
    const L = a.slot('dock').querySelector('.rk-ld'),
      ty = '<div class="bub typ"><i></i><i></i><i></i></div>',
      B = [`${n ? `<b>${n}</b>, your` : 'Your'} link just opened.`, line2];
    if (a.still) {
      L.innerHTML = `<div class="bub" style="animation:none">${tk(B[0])}</div><div class="bub" style="animation:none">${tk(B[1])}</div>${cardAndBtn}`;
      return;
    }
    L.innerHTML = ty;
    a.after(800, () => {
      L.innerHTML = `<div class="bub">${tk(B[0])}</div>${ty}`;
    });
    a.after(1900, () => {
      L.innerHTML = `<div class="bub" style="animation:none">${tk(B[0])}</div><div class="bub">${tk(B[1])}</div>`;
    });
    a.after(2700, () => {
      L.insertAdjacentHTML('beforeend', cardAndBtn);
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
    const n = a.name(),
      custom = a.text('text', '');
    a.slot('dock').innerHTML = DM(
      a,
      `<p class="m">${custom ? linkifyMsg(custom) : `${n ? `<b>${n}</b>, this` : 'This'} is your personal invitation to join us. Here's your link.`}</p>`,
      { btn: FB(a.text('button', 'GET STARTED NOW')) },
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
      m = a.mobile,
      custom = a.text('text', ''),
      pSpans = `${PJ.bonuses > 0 ? '<span>+ {n} {BonW}</span>' : ''}${PJ.days > 0 ? '<span>+ {Guar}</span>' : ''}`;
    a.slot('dock').innerHTML = DM(
      a,
      `<h3 class="h4" data-fit="${m ? 26 : 27}">Have you joined yet${n ? ', ' + n : ''}?</h3><p class="m" style="margin-top:5px">${custom ? linkifyMsg(custom) : "Claim your discount, bonuses and guarantee before the workshop closes. Here's your link:"}</p><a class="lk11" href="${LINK()}" target="_blank"><div class="im">${STK(a, '')}</div><div class="tx"><div><b data-pf="${m ? 35 : 31}">{disc}</b></div>${pSpans ? `<p>${pSpans}</p>` : ''}</div></a>${BB(a, a.text('button', 'JOIN NOW'), '', { h: m ? 64 : 70, f: 0.52, c: 'jn18' })}`,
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
      m = a.mobile,
      custom = a.text('text', ''),
      cks = [
        ...(PJ.discount ? ['{disc}'] : []),
        ...(PJ.bonuses > 0 ? ['{Bons}'] : []),
        ...(PJ.days > 0 ? ['Covered for {days} days'] : []),
      ];
    a.slot('dock').innerHTML = DM(
      a,
      `<h3 class="h4" data-fit="25">Before this closes${n ? ', ' + n : ''}</h3><p class="m" style="margin-top:5px">${custom ? linkifyMsg(custom) : 'Your link is open. All of this is on it:'}</p><div class="ck4">${cks.map((t) => `<div>${CK9('#12b866')}<span>${t}</span></div>`).join('')}</div>`,
      { btn: BB(a, a.text('button', 'GET STARTED NOW'), '', { c: 'rd11', h: m ? 50 : 56, f: 0.4 }), timer: 1 },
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
      m = a.mobile,
      custom = a.text('text', ''),
      subLine = PJ.bonuses > 0 ? '<div data-fit="15" style="font-weight:780;margin-top:4px">+ {Bons}</div>' : (PJ.days > 0 ? '<div data-fit="15" style="font-weight:780;margin-top:4px">+ {Guar}</div>' : '');
    a.slot('dock').innerHTML = DM(
      a,
      `<p class="m">${custom ? linkifyMsg(custom) : `${n ? `<b>${n}</b>, under` : 'Under'} <var data-up>${a.under()}</var> <var data-uw>${a.under() === 1 ? 'minute' : 'minutes'}</var> now. Your link still has this on it:`}</p><div class="sk4">${STK(a, '')}<div><div data-fit="${m ? 28 : 28}" style="font-weight:900;color:#ffe04a">{disc}</div>${subLine}</div></div>`,
      {
        btn: `<a class="nb14 y16" href="${LINK()}" target="_blank"><span class="g"><b>${a.text('button', 'JOIN NOW')}</b>${AR9}</span><span class="t"><b class="ck" data-clk>00:00</b></span></a>`,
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
      m = a.mobile,
      custom = a.text('text', '');
    a.slot('dock').innerHTML = DM(
      a,
      `<h3 class="h4" style="font-size:${m ? 21 : 24}px">${n ? n + ', ' : ''}${MIN(a)} <var data-ml>${a.min() === 1 ? 'minute' : 'minutes'}</var> left</h3><p class="m" style="margin-top:5px">${custom ? linkifyMsg(custom) : "Your <b>discount, guarantee and bonuses</b> are still here. Here's your link."}</p>`,
      { btn: FB(a.text('button', 'GET STARTED NOW')), timer: 1 },
    ).replace('class="fk9 dm"', 'class="fk9 dm d41"');
  },
  { num: 41, message: 1 },
);
/* =====================================================================================================
   THE FAVORITES. Every size runs through z(), which scales the 372 wide design to the real column.
   data-nf="w,max": the line is one row, never wider than w (0 to 1 = share of its box) and never bigger than max px.
   ===================================================================================================== */
const Z3 = (a, d = 372) => { const k = a.w / d; return (n) => (n * k).toFixed(2) + 'px'; };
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
  const z = Z3(a), c = (CFG.offer && CFG.offer.spotsColors) || ['#3a3d4a', '#12141d', '#000000'], v = a.count || (a.spotsLeft ? a.spotsLeft() : PJ.spotsLeft);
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
      `<div class="fk9 jn"><span class="jn-av" style="background:${d.color || '#c2570c'}">${d.initials || ''}</span><div class="jn-bd"><div class="jn-hd"><span class="jn-nm">${d.name || ''}</span><span class="jn-to">to Everyone</span><span class="jn-tg"><svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.2 6.3l2.5 2.5 5.1-5.3"/></svg>JOINED</span></div><div class="jn-tx">${d.text || ''}</div></div></div>`;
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
      ...(PJ.discount ? [['xc1', '{disc}', 'YOUR DISCOUNT']] : []),
      ...(PJ.bonuses > 0 ? [[PJ.bonuses <= 5 ? 'xc2b' : 'xc2', '{n} {BONW}', 'FAST-ACTION']] : []),
      ...(PJ.days > 0 ? [['xc3', '{days}-DAY', 'GUARANTEE']] : []),
      [tk9 ? 'xc5' : 'xc4', UP(PJ.gift), 'YOURS AT THE END'],
    ];
    const gridSt = !m && C.length < 4 ? ` style="grid-template-columns:repeat(${C.length},1fr)"` : '';
    const e = XPOP(
      a,
      'x3',
      `<div class="hd">${PO([n ? 'WAIT, ' + UP(n) + '!' : "WAIT! DON'T LEAVE!"], m ? 48 : 92, 'ctr', 0.08)}<div class="gb16"><span class="ok"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#19c26b"/><path d="M6.500 12.500l3.800 3.800 7.200-8" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>Keep watching</span><span class="or">or</span><span class="no"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#ff2f3c"/><path d="M7.500 7.500l9 9M16.500 7.500l-9 9" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>Leave and forfeit all of this</span></div></div><div class="c14"${gridSt}>${C.map((c, i) => `<div style="animation-delay:${(0.10 + i * 0.06).toFixed(2)}s"><div class="pic p19 ${c[0]}" style="background-image:url(${A(c[0])})"></div><div class="tt"><b data-pf="${m ? 30 : 42}">${c[1]}</b><small>${c[2]}</small></div><i style="animation-delay:${(0.36 + i * 0.07).toFixed(2)}s"><svg viewBox="0 0 24 24"><path d="M6.500 6.500l11 11M17.500 6.500l-11 11"/></svg></i></div>`).join('')}</div><div class="bt">${BB(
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
    e.onclick = (v) => {
      if (!v.target.closest || !v.target.closest('.bx')) a.answer('keep');
    };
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
/* ROOM KIT / engine.js : finds the room (#zm-app or standalone EverWebinar), sizes each spot, runs the schedule & custom inline codes, loads assets & single-decoder videos just in time. */



const D = document, W = window, NOOP = () => {};
let cfg, css, booted = false, dead = false, videoEl, tickId = 0, base = '', backupBase = '';
const pinnedImgs = new Map();
const dataUriMap = new Map();
const fastImg = u => (u && dataUriMap.get(u)) || u;
let keeperEl = null;
function ensureKeeper() {
  if (!keeperEl && D.body) {
    keeperEl = D.createElement('div');
    keeperEl.className = 'rk-keep';
    keeperEl.setAttribute('aria-hidden', 'true');
    keeperEl.style.cssText = 'position:fixed;left:0;top:0;width:2px;height:2px;opacity:.004;pointer-events:none;overflow:hidden;z-index:-1';
    keeperEl.innerHTML = '<span style="font:900 12px RKArchivo">A</span><span style="font:700 12px RKInter">A</span>';
    D.body.appendChild(keeperEl);
  }
  return keeperEl;
}
function warmDataUri(u) {
  if (!u || /^data:/.test(u) || dataUriMap.has(u) || typeof W.fetch !== 'function' || typeof FileReader === 'undefined') return;
  dataUriMap.set(u, '');
  W.fetch(u, { mode: 'cors', cache: 'force-cache' })
    .then(r => (r && r.ok ? r.blob() : null))
    .then(b => {
      if (!b) { dataUriMap.delete(u); return; }
      const fr = new FileReader();
      fr.onload = () => {
        if (typeof fr.result === 'string' && fr.result.startsWith('data:')) {
          dataUriMap.set(u, fr.result);
          pinImage(fr.result, true);
          D.querySelectorAll('.rk img').forEach(el => { if (el.src === u) el.src = fr.result; });
        }
      };
      fr.readAsDataURL(b);
    })
    .catch(() => { dataUriMap.delete(u); });
}
function pinImage(u, hi = false) {
  if (!u) return null;
  let im = pinnedImgs.get(u);
  if (im) {
    if (hi && ensureKeeper() && !im.parentNode) keeperEl.appendChild(im);
    return im;
  }
  im = new Image();
  im.loading = 'eager';
  im.decoding = 'sync';
  im.width = 2;
  im.height = 2;
  if (hi) im.fetchPriority = 'high';
  im.onload = () => { if (im.decode) im.decode().catch(NOOP); };
  im.onerror = () => {
    if (backupBase && base && u.startsWith(base)) {
      const alt = backupBase + u.slice(base.length);
      if (!im._retried) { im._retried = 1; im.src = alt; pinnedImgs.set(alt, im); return; }
    }
  };
  im.src = u;
  if (im.decode) im.decode().catch(NOOP);
  if (hi && ensureKeeper()) keeperEl.appendChild(im);
  if (pinnedImgs.size < 80) pinnedImgs.set(u, im);
  return im;
}
function warmCoreImages() {
  if (!cfg) return;
  const ti = cfg.offer && cfg.offer.gift && cfg.offer.gift.tagImage;
  const tagImgs = ti ? [ti.desktop ? asset(ti.desktop) : '', ti.phone ? asset(ti.phone) : ''] : [];
  [
    cfg.host && cfg.host.photo ? asset(cfg.host.photo) : '',
    cfg.offer && cfg.offer.stackImage ? asset(cfg.offer.stackImage) : '',
    ...tagImgs,
    A('alarm'),
    A('hand'),
    A('bgb2'),
    A('bgv'),
    A('oc_f'),
    A('oc_white'),
    A('xc1'),
    A(PJ.bonuses > 0 && PJ.bonuses <= 5 ? 'xc2b' : 'xc2'),
    A('xc3'),
    ...(PJ.ticket ? [A('t2t'), A('ticket'), A('bgt2'), A('k_tkt'), A('xc5')] : [...(ti ? [] : [A('t2p')]), A('k_box'), A('xc4')])
  ].forEach(u => { if (u) { got.add(u); pinImage(u, true); warmDataUri(u); } });
}

/* ---------- Web Audio Sound Effects Engine (Ding w/ 10m cooldown, Subtle Ta-da on Join, Tab-Away Noise on Exit Pop) ---------- */
const SFX_FILES = { ding: 'assets/audio/ding.wav', tada: 'assets/audio/tada.wav', exit: 'assets/audio/exit.wav' };
const SFX_DEF_GAIN = { ding: 1.8, tada: 0.48, exit: 1.85 };
const sfxRaw = {}, sfxBufs = {}, sfxDecoding = {};
let rkActx = null, sfxWarmed = false;
const sfxStats = { dingCount: 0, tadaCount: 0, exitCount: 0, suppressedDings: 0, suppressedTadas: 0, lastDingAt: 0, lastTadaAt: 0, lastSfx: '' };

function getSfxCtx() {
  try {
    const zmSt = typeof W.__ZM_AUDIO_STATE === 'function' ? W.__ZM_AUDIO_STATE() : null;
    if (zmSt && zmSt.ctx) return zmSt.ctx;
    const C = W.AudioContext || W.webkitAudioContext;
    if (C && !rkActx) rkActx = new C();
    return rkActx;
  } catch (_) { return null; }
}

function decodeSfxBuffer(ctx, kind) {
  if (!ctx || sfxBufs[kind]) return Promise.resolve(sfxBufs[kind] || null);
  if (!sfxRaw[kind]) return Promise.resolve(null);
  if (sfxDecoding[kind]) return sfxDecoding[kind];
  sfxDecoding[kind] = new Promise(resolve => {
    try {
      const copy = sfxRaw[kind].slice(0);
      const p = ctx.decodeAudioData(copy, buf => { sfxBufs[kind] = buf; resolve(buf); }, () => resolve(null));
      if (p && p.then) p.then(buf => { if (buf) sfxBufs[kind] = buf; resolve(buf || null); }).catch(() => resolve(null));
    } catch (_) { resolve(null); }
  });
  return sfxDecoding[kind];
}

function warmSfx() {
  if (!cfg || (cfg.sounds && cfg.sounds.off) || typeof W.fetch !== 'function') return;
  if (!sfxWarmed) {
    sfxWarmed = true;
    ['pointerdown', 'keydown', 'touchend', 'click'].forEach(ev => {
      D.addEventListener(ev, () => {
        const ctx = getSfxCtx();
        if (ctx && ctx.state === 'suspended') try { ctx.resume().catch(NOOP); } catch (_) {}
        Object.keys(SFX_FILES).forEach(k => { if (sfxRaw[k] && !sfxBufs[k] && ctx) decodeSfxBuffer(ctx, k); });
      }, { capture: true, passive: true });
    });
  }
  Object.entries(SFX_FILES).forEach(([kind, rel]) => {
    if (sfxRaw[kind]) return;
    const u1 = asset(rel);
    const u2 = backupBase ? backupBase + rel : '';
    const loadFrom = u => !u ? Promise.resolve(null) : W.fetch(u, { mode: 'cors', cache: 'force-cache' }).then(r => r && r.ok ? r.arrayBuffer() : null).catch(() => null);
    loadFrom(u1).then(ab => ab || loadFrom(u2)).then(ab => {
      if (ab && ab.byteLength > 44) {
        sfxRaw[kind] = ab;
        const ctx = getSfxCtx();
        if (ctx) decodeSfxBuffer(ctx, kind);
      }
    });
  });
}

function playSfx(kind, opts = {}) {
  if (W.__ZM_SFX && !opts.direct) return false;
  try {
    const sc = (cfg && cfg.sounds) || {};
    if (sc.off || !SFX_FILES[kind]) return false;
    const zmSt = typeof W.__ZM_AUDIO_STATE === 'function' ? W.__ZM_AUDIO_STATE() : null;
    if (!opts.force && zmSt && (!zmSt.joined || zmSt.muted)) return false;
    const now = Date.now();
    if (kind === 'ding' && !opts.ignoreCooldown) {
      const coolMs = (sc.dingCooldownSec != null ? +sc.dingCooldownSec : 600) * 1000;
      if (sfxStats.lastDingAt > 0 && now - sfxStats.lastDingAt < coolMs) {
        sfxStats.suppressedDings++;
        return false;
      }
    }
    if (kind === 'tada' && !opts.ignoreCooldown) {
      const coolMs = sc.tadaCooldownSec != null
        ? (+sc.tadaCooldownSec * 1000)
        : (sc.tadaMinGapMs != null ? +sc.tadaMinGapMs : 180000);
      if (sfxStats.lastTadaAt > 0 && now - sfxStats.lastTadaAt < coolMs) {
        sfxStats.suppressedTadas++;
        return false;
      }
    }
    const baseGain = sc[kind + 'Gain'] != null ? +sc[kind + 'Gain'] : SFX_DEF_GAIN[kind];
    const roomVol = zmSt && typeof zmSt.vol === 'number' ? Math.max(0, Math.min(1, zmSt.vol)) : 1;
    const effGain = Math.max(0, Math.min(3, baseGain * roomVol));
    if (effGain <= 0.001) return false;

    const ctx = getSfxCtx();
    const fireWebAudio = buf => {
      if (!ctx || !buf) return false;
      if (ctx.state === 'suspended') try { ctx.resume().catch(NOOP); } catch (_) {}
      const src = ctx.createBufferSource();
      const g = ctx.createGain();
      src.buffer = buf;
      g.gain.value = effGain;
      src.connect(g);
      g.connect(ctx.destination);
      src.start(0);
      return true;
    };

    let dispatched = false;
    if (ctx && sfxBufs[kind]) {
      dispatched = fireWebAudio(sfxBufs[kind]);
    } else if (ctx && sfxRaw[kind]) {
      dispatched = true;
      decodeSfxBuffer(ctx, kind).then(buf => { if (buf) fireWebAudio(buf); });
    } else if (kind === 'exit' && typeof W.__ZM_PLAY_TAB_NOISE === 'function') {
      dispatched = !!W.__ZM_PLAY_TAB_NOISE();
    } else if (W.Audio) {
      const au = new W.Audio(asset(SFX_FILES[kind]));
      au.volume = Math.min(1, effGain);
      const p = au.play();
      if (p && p.catch) p.catch(NOOP);
      dispatched = true;
    }

    if (dispatched) {
      if (kind === 'ding') { sfxStats.dingCount++; sfxStats.lastDingAt = now; }
      else if (kind === 'tada') { sfxStats.tadaCount++; sfxStats.lastTadaAt = now; }
      else if (kind === 'exit') { sfxStats.exitCount++; }
      sfxStats.lastSfx = kind;
      emit('sfx', { kind, time: T });
    }
    return dispatched;
  } catch (_) { return false; }
}
let T = null, prevT = null, bought = false, slow = false, still = false;
const live = {}, queue = [], log = [], warned = new Set();
const say = (m, x) => { log.push(m); if (log.length > 200) log.shift(); if (cfg && cfg.debug) console.info('[RoomKit]', m, x || ''); };
const once = m => { if (!warned.has(m)) { warned.add(m); say(m); } };
const guard = (fn, what) => { try { return fn(); } catch (e) { once(what + ' failed: ' + (e && e.message)); } };
const emit = (n, d) => { guard(() => D.dispatchEvent(new CustomEvent('rk:' + n, { detail: d })), 'event'); const f = cfg && cfg.onEvent; f && guard(() => f(n, d), 'onEvent'); };
const store = {
  get: k => { try { return sessionStorage.getItem('rk:' + (cfg.id || '') + ':' + k); } catch (e) { return null; } },
  set: (k, v) => { try { sessionStorage.setItem('rk:' + (cfg.id || '') + ':' + k, v); } catch (e) {} },
  del: k => { try { sessionStorage.removeItem('rk:' + (cfg.id || '') + ':' + k); } catch (e) {} }
};

/* ---------- time & flexible duration / timer parsing ---------- */
/* Supports: 4967, '1:22:47', '82:47', 'open+0:20', 'open-10:00', 'close-15:00', '45s', '15m', '1.5m' */
function secs(v, c = cfg, unitIfBare = 's') {
  if (typeof v === 'number') return isFinite(v) ? (unitIfBare === 'm' ? v * 60 : v) : null;
  if (v == null || v === '') return null;
  const raw = String(v).trim();
  const unitM = raw.match(/^(\d+(?:\.\d+)?)\s*([smh])$/i);
  if (unitM) {
    const val = parseFloat(unitM[1]), u = unitM[2].toLowerCase();
    return u === 'h' ? val * 3600 : u === 'm' ? val * 60 : val;
  }
  if (/^\d+(?:\.\d+)?$/.test(raw)) {
    const val = parseFloat(raw);
    return unitIfBare === 'm' ? val * 60 : val;
  }
  const m = raw.match(/^(open|close)?\s*([+-])?\s*([\d:]+)?$/i);
  if (!m) return null;
  const n = m[3] ? m[3].split(':').reduce((a, b) => a * 60 + (+b || 0), 0) : 0;
  if (!m[1]) return m[3] ? n : null;
  const b = secs(c && c.clock && c.clock[m[1].toLowerCase()], { clock: {} });
  return b == null ? null : b + (m[2] === '-' ? -n : n);
}

const CLOSE = () => secs(cfg.clock.close);
const OPEN = () => secs(cfg.clock.open);
let syncAt = null, closedLatched = false;
function isClosedNow(cur = clock() ?? T) {
  if (closedLatched) return true;
  const c = CLOSE();
  if (c != null && cur != null && cur >= c) {
    closedLatched = true;
    return true;
  }
  const v = video();
  if (v && v.ended && cur != null && (c != null ? cur >= c - 15 : cur > 60)) {
    closedLatched = true;
    return true;
  }
  return false;
}
function clock() {
  if (syncAt) return syncAt[0] + (Date.now() - syncAt[1]) / 1000;
  const r = cfg.clock && cfg.clock.read;
  if (typeof r === 'function') {
    const v = guard(r, 'clock.read');
    if (typeof v === 'number' && isFinite(v)) return v;
  }
  if (typeof W.__AMPX_TEST_SEC === 'number' && isFinite(W.__AMPX_TEST_SEC)) return W.__AMPX_TEST_SEC;
  const off = secs(cfg.clock.offset) || 0;
  const v = video();
  if (v) {
    if (isFinite(v.currentTime) && v.currentTime > 0.5) return v.currentTime + off;
    try {
      const pl = v.player, pt = pl && pl.currentTime ? pl.currentTime() : 0;
      if (pt > 0.5 && isFinite(pt)) return pt + off;
    } catch (_) {}
  }
  if (typeof W.__ZM_ELAPSED_SEC === 'function') {
    const e = guard(W.__ZM_ELAPSED_SEC, 'zmElapsed');
    if (typeof e === 'number' && e > 0.5 && isFinite(e)) return e + off;
  }
  if (v && isFinite(v.currentTime) && v.readyState > 0) return v.currentTime + off;
  return null;
}

const left = () => {
  const c = CLOSE();
  const cur = clock() ?? T;
  return c == null || cur == null ? 0 : Math.max(0, c - cur);
};
const clockOn = (p) => {
  if (p && p.timerSec != null) return true;
  const u = cfg.clock.showUnder === 0 ? 1e9 : secs(cfg.clock.showUnder == null ? '60:00' : cfg.clock.showUnder);
  return left() <= u + 2;
};

function resolveNativeBornT(spot, code, timerSec, cur) {
  const key = 'bt:' + spot + ':' + code + ':' + timerSec;
  const saved = parseFloat(store.get(key));
  if (isFinite(saved) && cur >= saved - 2 && cur - saved < timerSec) return saved;
  store.set(key, String(cur));
  return cur;
}

/* Per-piece remaining countdown seconds:
   1) Supports custom timer overrides (e.g. [TOP-BANNER-DEADLINE-1 15] -> 15:00).
   2) Preserves scheduled `at` AND persists native sticky/offer start times across page refreshes (never resets!).
   3) Never allows any deadline countdown to exceed actual remaining workshop time `CLOSE() - cur` on refresh or late join! */
function pieceLeft(p) {
  const c = CLOSE(), cur = clock() ?? T;
  const closeRem = (c != null && cur != null) ? Math.max(0, c - cur) : null;
  if (p && p.timerSec != null) {
    // If scheduled `at + timerSec` targets the workshop close (within 4s), lock 1:1 directly to `closeRem` so all simultaneous timers tick on the exact same second!
    if (closeRem != null && p.explicitAt != null && c != null && Math.abs((p.explicitAt + p.timerSec) - c) <= 4) {
      return closeRem;
    }
    if (p.explicitAt != null) {
      p.bornT = p.explicitAt;
    } else if (cur != null) {
      const clockReady = cur > 2 || syncAt != null || typeof W.__AMPX_TEST_SEC === 'number' || !!(video() && !video().paused && video().currentTime > 0.2);
      if (p.bornT == null && clockReady) {
        p.bornT = p._fromNative ? resolveNativeBornT(p.spot, p.code, p.timerSec, cur) : (cur - ((performance.now() - p.born) / 1000));
      } else if (p._fromNative && p.bornT != null && p.bornT <= 2 && cur > 10) {
        p.bornT = resolveNativeBornT(p.spot, p.code, p.timerSec, cur);
      }
    }
    const elapsed = (cur != null && p.bornT != null && cur >= p.bornT - 0.5)
      ? (cur - p.bornT)
      : ((performance.now() - p.born) / 1000);
    const customRem = Math.max(0, p.timerSec - elapsed);
    if (closeRem != null && customRem >= closeRem - 2) return closeRem;
    return closeRem != null ? Math.min(customRem, closeRem) : customRem;
  }
  return closeRem != null ? closeRem : 0;
}

/* ---------- finding the room (#zm-app auto-resolver + standalone fallback) ---------- */
const hasZm = () => !!D.getElementById('zm-app');
const vis = e => { if (!e || !e.isConnected) return false; const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2; };
const find = s => {
  if (!s) return null;
  if (s.nodeType) return s;
  if (typeof s === 'function') return guard(s, 'selector');
  for (const q of [].concat(s)) {
    const l = guard(() => [...D.querySelectorAll(q)], 'selector ' + q) || [];
    const e = l.find(vis) || l[0];
    if (e) return e;
  }
  return null;
};

function video() {
  if (videoEl && videoEl.isConnected && !videoEl.closest('.rk')) return videoEl;
  const s = cfg.room.video;
  const e = s ? find(s) : [...D.querySelectorAll('#app video.vjs-tech, #app video, video')]
    .filter(v => !v.closest('.rk'))
    .sort((a, b) => (b.clientWidth * b.clientHeight || 1) - (a.clientWidth * a.clientHeight || 1))[0];
  return (videoEl = e && e.tagName === 'VIDEO' ? e : null);
}
const stageEl = () => (hasZm() && D.getElementById('zm-vslot')) || find(cfg.room.videoBox) || find(cfg.room.video) || video();

const ANCHOR = {
  top: () => (hasZm() && D.getElementById('zm-top')) || find(cfg.room.top),
  main: () => (hasZm() && D.getElementById('zm-stage')) || find(cfg.room.main),
  stage: stageEl,
  side: () => (hasZm() && D.getElementById('zm-side')) || find(cfg.room.side),
  list: () => (hasZm() && D.getElementById('zm-cscr')) || find(cfg.room.chat),
  leave: () => (hasZm() && D.getElementById('zm-bleave')) || find(cfg.room.leave)
};

const isShortLandscape = () => W.innerHeight < 460 && W.innerWidth > W.innerHeight;
const isZmStackedPortrait = () => hasZm() && ((W.innerWidth <= 900 && W.innerHeight > W.innerWidth) || (W.innerWidth <= 820 && W.innerHeight > 500));
const phone = () => {
  const f = cfg.phone;
  if (typeof f === 'function') return !!f();
  if (hasZm()) return isZmStackedPortrait() || W.innerWidth < (cfg.phoneBelow || 700);
  return W.innerWidth < (cfg.phoneBelow || 700);
};

/* ---------- boxes ---------- */
/* Every spot is drawn at a fixed design size and scaled to the real box, so nothing can overflow or go off centre. */
const SPOT = {
  tag: { host: 'top' }, button: { host: 'top' },
  above: { host: 'above' }, below: { host: 'below' }, panel: { host: 'panel' },
  offer: { host: 'offer' }, pin: { host: 'pin' }, dm: { host: 'dm' }, chat: { host: 'chat' }, exit: { host: 'exit' }
};
const hosts = {};
let zmTopBtnHost = null; // Separate left-aligned button container inside #zm-top .zm-tl on desktop!
const el = h => { const d = D.createElement('div'); d.innerHTML = h.trim(); return d.firstElementChild; };
function paint(h) {
  if (!h) return;
  const c = (cfg.brand && cfg.brand.colors) || {}, b = (cfg.brand && cfg.brand.button) || {};
  [['--b', c.main, '#2f6bff'], ['--d', c.dark, '#0b1f73'], ['--l', c.light, '#b4ceff'], ['--k1', b.light, '#ffe566'], ['--k2', b.main, '#ffb400'], ['--k3', b.dark, '#9a5f00'], ['--k4', b.text, '#1a1200']]
    .forEach(([k, v, z]) => h.style.setProperty(k, v || z, 'important'));
}
function ensureZmTopBtnHost() {
  if (!zmTopBtnHost) {
    zmTopBtnHost = D.createElement('div');
    zmTopBtnHost.className = 'rk rk-top rk-top-l';
    zmTopBtnHost.setAttribute('data-rk', 'top-btn');
    zmTopBtnHost.innerHTML = '<div class="rk-stage"><div class="rk-hdr" data-s="button"></div></div>';
    paint(zmTopBtnHost);
  }
  return zmTopBtnHost;
}
function host(n) {
  let h = hosts[n];
  if (!h) {
    h = hosts[n] = D.createElement('div');
    h.className = 'rk rk-' + n + (/^(offer|pin|dm)$/.test(n) ? ' rk-col' : '');
    h.setAttribute('data-rk', n);
    const inner = n === 'top'
      ? '<div class="rk-hdr" data-s="tag"></div><div class="rk-hdr" data-s="button"></div>'
      : n === 'above' || n === 'below'
        ? `<div class="rk-slot ${n}" data-s="${n}"></div>`
        : n === 'panel' || n === 'exit'
          ? ''
          : `<div class="${{ offer: 'rk-oslot', pin: 'rk-pslot', dm: 'rk-dock' }[n] || 'rk-cslot'}" data-s="${{ dm: 'dock' }[n] || n}"></div>`;
    h.innerHTML = `<div class="rk-stage${n === 'panel' ? ' rk-side' : ''}">${inner}</div>`;
    paint(h);
  }
  return h;
}
const stage = n => host(n).firstElementChild;
const slotOf = n => ({ hp: 'tag', dock: 'dm', pin: 'pin', offer: 'offer', above: 'above', below: 'below', chat: 'chat', tag: 'tag', button: 'button' })[n];
const css1 = (h, o) => { for (const k in o) h.style.setProperty(k, o[k], 'important'); };
const notifyZmLayout = () => {
  if (!hasZm()) return;
  if (typeof W.__ZM_SYNC_STAGE === 'function') guard(W.__ZM_SYNC_STAGE, 'zmSyncStage');
  if (typeof W.__ZM_KEEP_CHAT_PIN === 'function') guard(W.__ZM_KEEP_CHAT_PIN, 'zmKeepChatPin');
};

function getSpotBox(spot) {
  if (spot === 'button' && hasZm() && !phone()) {
    return ensureZmTopBtnHost().querySelector('[data-s="button"]');
  }
  const hn = SPOT[spot].host;
  return host(hn).querySelector(`[data-s="${{ dm: 'dock' }[spot] || spot}"]`);
}

/* Put a host in the room. Returns false when the room has no place for it. */
const zmTl = topBar => (topBar && topBar.querySelector(':scope > .zm-tl')) || topBar;
const zmTr = topBar => (topBar && topBar.querySelector(':scope > .zm-tr')) || topBar;
const zmBrand = topBar => D.getElementById('zm-brand-top') || (topBar && topBar.querySelector('.zm-brand'));
const zmTitleWrap = topBar => (D.getElementById('zm-title') && D.getElementById('zm-title').parentElement) || (topBar && topBar.querySelector('.zm-tinfo-wrap'));
const zmTsep = (brandEl, titleWrap) => (brandEl && brandEl.nextElementSibling && brandEl.nextElementSibling !== titleWrap && brandEl.nextElementSibling.id !== 'zm-ax-topl' && !brandEl.nextElementSibling.classList.contains('rk')) ? brandEl.nextElementSibling : null;
const zmStageIn = () => D.getElementById('zm-stage-in') || (D.getElementById('zm-vslot') && D.getElementById('zm-vslot').parentElement);
const zmCstage = () => { const cs = D.getElementById('zm-cstage'); if (cs) return cs; const cr = D.getElementById('zm-cscr'); return cr && cr.parentElement && cr.parentElement.id !== 'zm-side' ? cr.parentElement : cr; };
const zmShdr = side => (D.getElementById('zm-shdr-r') && D.getElementById('zm-shdr-r').parentElement) || (side && side.firstElementChild);

function place(n) {
  const h = host(n);
  if (n === 'exit') { if (h.parentNode !== D.body) D.body.appendChild(h); return true; }

  if (hasZm()) {
    if (n === 'top') {
      const topBar = D.getElementById('zm-top');
      if (!topBar) return false;
      const tl = zmTl(topBar);
      const tr = zmTr(topBar);
      const onAir = D.getElementById('zm-onair');
      const titleW = zmTitleWrap(topBar) || zmBrand(topBar);
      if (h.parentNode !== tr || (onAir && h.nextSibling !== onAir)) {
        onAir && onAir.parentNode === tr ? tr.insertBefore(h, onAir) : tr.appendChild(h);
      }
      css1(h, { 'margin-left': 'auto' });
      const bh = ensureZmTopBtnHost();
      if (!phone()) {
        // Move any button DOM from mobile right-host into desktop left-host beside #zm-title
        const mobBtn = h.querySelector('[data-s="button"]'), dskBtn = bh.querySelector('[data-s="button"]');
        if (mobBtn && dskBtn && mobBtn.children.length && !dskBtn.children.length) {
          while (mobBtn.firstChild) dskBtn.appendChild(mobBtn.firstChild);
        }
        if (tl === topBar && titleW && titleW.parentNode === topBar) {
          if (bh.previousElementSibling !== titleW) topBar.insertBefore(bh, titleW.nextSibling);
        } else if (bh.parentNode !== tl) {
          tl.appendChild(bh);
        }
        bh.hidden = !live.button;
        if (!live.button) css1(bh, { display: 'none', width: '0px', height: '0px' });
      } else {
        // On phone/tablet portrait, move button DOM back into right-host alongside tag and fully collapse desktop left-host!
        const mobBtn = h.querySelector('[data-s="button"]'), dskBtn = bh.querySelector('[data-s="button"]');
        if (mobBtn && dskBtn && dskBtn.children.length && !mobBtn.children.length) {
          while (dskBtn.firstChild) mobBtn.appendChild(dskBtn.firstChild);
        }
        bh.hidden = true;
        css1(bh, { display: 'none', width: '0px', height: '0px' });
      }
      return true;
    }
    if (n === 'panel') {
      const side = D.getElementById('zm-side');
      if (!side) return false;
      if (getComputedStyle(side).position === 'static') side.style.position = 'relative';
      if (h.parentNode !== side) side.appendChild(h);
      return true;
    }
    if (n === 'above' || n === 'below') {
      const zmStage = D.getElementById('zm-stage'), vslot = D.getElementById('zm-vslot');
      if (!zmStage || !vslot) return false;
      if (phone()) {
        h.classList.remove('rk-band');
        css1(h, { position: 'relative', left: '0px', top: '0px' });
        if (n === 'above') {
          if (h.parentNode !== zmStage || h.nextElementSibling !== vslot) zmStage.insertBefore(h, vslot);
        } else {
          if (h.parentNode !== zmStage || h.previousElementSibling !== vslot) zmStage.insertBefore(h, vslot.nextSibling);
        }
        return true;
      }
      h.classList.add('rk-band');
      css1(h, { position: 'absolute', margin: '0' });
      if (h.parentNode !== zmStage) zmStage.appendChild(h);
      return true;
    }
    if (n === 'offer' || n === 'pin' || n === 'dm') {
      const side = D.getElementById('zm-side'), cstage = zmCstage(), cform = D.getElementById('zm-cform'), shdr = zmShdr(side);
      if (!side || !cstage) return false;
      if (n === 'dm') {
        const ref = cform && cform.parentNode === side ? cform : cstage.nextSibling;
        if (h.parentNode !== side || h.nextSibling !== ref) side.insertBefore(h, ref);
      } else if (n === 'offer') {
        const afterHdr = shdr ? shdr.nextSibling : side.firstChild;
        if (h.parentNode !== side || (shdr && h.previousSibling !== shdr)) side.insertBefore(h, afterHdr === h ? afterHdr.nextSibling : afterHdr);
      } else if (n === 'pin') {
        if (h.parentNode !== side || h.nextElementSibling !== cstage) side.insertBefore(h, cstage);
      }
      return true;
    }
  }

  // Standalone / practice room placement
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

/* Free room above or below the video on a wide screen (standalone non-ZM rooms), in real pixels, never over the video. */
function band(n) {
  const v = find(cfg.room.videoBox) || stageEl(), m = hosts[n].parentNode; if (!v || !m) return null;
  const a = v.getBoundingClientRect(), b = m.getBoundingClientRect(), g = cfg.room.gap || {}, x = Math.max(a.left, b.left), w = Math.min(a.right, b.right) - x;
  const foot = n === 'below' && find(cfg.room.footer), end = foot && vis(foot) ? foot.getBoundingClientRect().top : b.bottom;
  const free = n === 'above' ? a.top - b.top - (g.top || 0) : end - a.bottom - (g.bottom || 0);
  return { x: x - b.left - m.clientLeft + m.scrollLeft, w, free, y: n === 'above' ? a.top - b.top - m.clientTop + m.scrollTop : a.bottom - b.top - m.clientTop + m.scrollTop };
}

function sizeZmTop() {
  const topBar = D.getElementById('zm-top');
  const h = hosts.top;
  if (!topBar || !h) return null;
  const ph = phone();
  const barH = topBar.getBoundingClientRect().height || (ph ? 42 : 48);
  const baseH = ph ? 44 : 48;
  const k0 = Math.min(0.85, Math.max(0.58, (barH / baseH) * 0.83));

  // Restore any temporarily hidden header elements before measuring
  const titleWrap = zmTitleWrap(topBar);
  const titleEl = D.getElementById('zm-title');
  const brandEl = zmBrand(topBar);
  const tsepEl = zmTsep(brandEl, titleWrap);
  const onAirRestore = D.getElementById('zm-onair');
  [titleWrap, brandEl, tsepEl, onAirRestore].forEach(e => { if (e && e._rkHid) { e.style.display = ''; e._rkHid = 0; } });
  const hideStubTitleIfTruncated = () => {
    if (!titleWrap || !vis(titleWrap) || !titleEl) return false;
    if ((titleEl.scrollWidth > titleEl.clientWidth + 2 && titleEl.clientWidth < 165) || titleEl.clientWidth < 115) {
      titleWrap._rkHid = 1; titleWrap.style.display = 'none';
      if (tsepEl) { tsepEl._rkHid = 1; tsepEl.style.display = 'none'; }
      return true;
    }
    return false;
  };

  const topCs = getComputedStyle(topBar);
  const padX = (parseFloat(topCs.paddingLeft) || 12) + (parseFloat(topCs.paddingRight) || 12);
  const topColGap = parseFloat(topCs.columnGap) || 12;
  const tl = zmTl(topBar), tr = zmTr(topBar);
  const tlGap = tl ? (parseFloat(getComputedStyle(tl).columnGap) || 9) : 9;
  const trGap = tr ? (parseFloat(getComputedStyle(tr).columnGap) || 8) : 8;
  const onAirEl = D.getElementById('zm-onair');
  const oaW = onAirEl && vis(onAirEl) ? onAirEl.getBoundingClientRect().width + trGap : 0;

  if (!ph) {
    // Desktop: button in zmTopBtnHost (.zm-tl), tag in hosts.top (.zm-tr)
    const bh = ensureZmTopBtnHost();
    let bScaledW = 0;
    if (bh.isConnected && live.button) {
      bh.hidden = false;
      bh.removeAttribute('data-m');
      const bs = bh.firstElementChild;
      css1(bs, { transform: 'none', width: 'max-content', height: '48px' });
      const bNat = bs.scrollWidth || 160;
      bScaledW = bNat * k0;
      css1(bh, { width: bScaledW + 'px', height: 48 * k0 + 'px', display: 'flex' });
      css1(bs, { width: bNat + 'px', transform: `scale(${k0})` });
    } else if (bh.isConnected) {
      bh.hidden = true;
      css1(bh, { display: 'none', width: '0px', height: '0px' });
    }

    h.removeAttribute('data-m');
    const hs = h.firstElementChild;
    if (live.tag) {
      css1(h, { width: '0px', height: '0px' });
      css1(hs, { transform: 'none', width: 'max-content', height: '48px' });
      const hasCustomTagImg = !!hs.querySelector('.gtag');
      const kTag = hasCustomTagImg ? Math.min(1, Math.max(0.66, barH / baseH)) : k0;
      const tNat = hs.scrollWidth || (hasCustomTagImg ? 291 : 200);
      const calcDesktopAvail = () => {
        const bw = brandEl && vis(brandEl) ? brandEl.getBoundingClientRect().width + tlGap : 0;
        const sw = tsepEl && vis(tsepEl) ? tsepEl.getBoundingClientRect().width + tlGap : 0;
        const fullTw = titleWrap && vis(titleWrap) ? Math.max(titleWrap.getBoundingClientRect().width, (titleEl ? titleEl.scrollWidth : 0) + 30) : 0;
        const tw = fullTw > 0 ? Math.min(fullTw, 185) + tlGap : 0;
        const btnW = bScaledW > 0 ? bScaledW + tlGap : 0;
        return topBar.clientWidth - padX - topColGap - oaW - bw - sw - tw - btnW - 4;
      };
      let availForTag = calcDesktopAvail();
      if (availForTag < tNat * kTag * 0.92 && titleWrap) {
        titleWrap._rkHid = 1; titleWrap.style.display = 'none';
        if (tsepEl) { tsepEl._rkHid = 1; tsepEl.style.display = 'none'; }
        availForTag = calcDesktopAvail();
      }
      if (availForTag < tNat * 0.56 && brandEl && live.button) {
        brandEl._rkHid = 1; brandEl.style.display = 'none';
        availForTag = calcDesktopAvail();
      }
      const kt = Math.min(kTag, Math.max(0.45, availForTag / Math.max(1, tNat)));
      css1(h, { width: tNat * kt + 'px', height: 48 * kt + 'px' });
      css1(hs, { width: tNat + 'px', transform: `scale(${kt})` });
      hideStubTitleIfTruncated();
    } else {
      css1(h, { width: '0px', height: '0px' });
      if (live.button) hideStubTitleIfTruncated();
    }
    return { m: false, k: k0, w: h.offsetWidth, h: 48 };
  }

  // Mobile & Stacked Portrait Tablet (e.g. iPad 820x1180): ensure desktop left-host is completely collapsed!
  if (zmTopBtnHost && zmTopBtnHost.isConnected) {
    zmTopBtnHost.hidden = true;
    css1(zmTopBtnHost, { display: 'none', width: '0px', height: '0px' });
  }
  h.setAttribute('data-m', '');
  const hs = h.firstElementChild;
  if (!live.tag && !live.button) {
    css1(h, { width: '0px', height: '0px' });
    return { m: true, k: k0, w: 0, h: 44 };
  }
  css1(h, { width: '0px', height: '0px' });
  css1(hs, { transform: 'none', width: 'max-content', height: '44px' });
  const hasCustomTagImgM = !!(live.tag && !live.button && hs.querySelector('.gtag'));
  const kMobMax = hasCustomTagImgM ? Math.min(1, Math.max(0.66, barH / baseH)) : k0;
  const nat = hs.scrollWidth || (hasCustomTagImgM ? 244 : 120);
  const calcFree = () => {
    const bw = brandEl && vis(brandEl) ? brandEl.getBoundingClientRect().width : 0;
    const sw = tsepEl && vis(tsepEl) ? tsepEl.getBoundingClientRect().width + tlGap : 0;
    const fullTw = titleWrap && vis(titleWrap) ? Math.max(titleWrap.getBoundingClientRect().width, (titleEl ? titleEl.scrollWidth : 0) + 30) : 0;
    const tw = fullTw > 0 ? fullTw + (bw ? tlGap : 0) : 0;
    const curOaW = onAirEl && vis(onAirEl) ? onAirEl.getBoundingClientRect().width + trGap : 0;
    const tlUsed = bw + sw + tw;
    return topBar.clientWidth - padX - (tlUsed > 0 ? topColGap : 0) - tlUsed - curOaW - 2;
  };
  let free = calcFree();
  if (free < nat * kMobMax * 0.98 && titleWrap && vis(titleWrap)) {
    titleWrap._rkHid = 1; titleWrap.style.display = 'none';
    if (tsepEl) { tsepEl._rkHid = 1; tsepEl.style.display = 'none'; }
    free = calcFree();
  }
  if (free < nat * kMobMax * 0.98 && onAirEl && vis(onAirEl)) {
    onAirEl._rkHid = 1; onAirEl.style.display = 'none';
    free = calcFree();
  }
  if (free < nat * kMobMax * (hasCustomTagImgM ? 0.96 : 0.78) && brandEl && vis(brandEl)) {
    brandEl._rkHid = 1; brandEl.style.display = 'none';
    if (tsepEl) { tsepEl._rkHid = 1; tsepEl.style.display = 'none'; }
    free = calcFree();
  }
  const km = Math.min(kMobMax, Math.max(0.42, Math.max(20, free) / Math.max(1, nat)));
  css1(h, { width: nat * km + 'px', height: 44 * km + 'px' });
  css1(hs, { width: nat + 'px', transform: `scale(${km})` });
  hideStubTitleIfTruncated();
  return { m: true, k: km, w: nat, h: 44 };
}

function size(n) {
  if (n === 'top' && hasZm()) return sizeZmTop();
  const h = hosts[n]; if (!h || !h.isConnected) return null;
  const s = h.firstElementChild, ph = phone(); let m = ph, w = 0, k = 1, H = 0;
  if (n === 'top') {
    const r = h.parentNode.getBoundingClientRect(), room = Math.min(r.height || 48, 64); k = Math.min(1.15, Math.max(.7, room / (ph ? 44 : 48)));
    h.toggleAttribute('data-m', ph); css1(h, { height: (ph ? 44 : 48) * k + 'px', width: 'auto' }); css1(s, { transform: 'none', width: 'max-content', height: (ph ? 44 : 48) + 'px' });
    const nat = s.scrollWidth, P = h.parentNode, cs = getComputedStyle(P), near = [...P.children].filter(e => e !== h); near.forEach(e => { if (e._rkHid) { e.style.display = e._rkHid === 1 ? '' : e._rkHid; e._rkHid = 0; } });
    const pad = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight), gap = parseFloat(cs.columnGap) || 0, sum = () => near.filter(vis).reduce((q, e) => q + e.getBoundingClientRect().width + gap, 0); let free = r.width - pad - sum();
    if (ph && nat && free < nat * k * .92 && cfg.room.keepTitle !== true) { const big = near.filter(vis).sort((x, y) => y.getBoundingClientRect().width - x.getBoundingClientRect().width)[0]; if (big) { big._rkHid = big.style.display || 1; big.style.display = 'none'; free = r.width - pad - sum(); } }
    else if (!ph) free = Math.max(free, r.width * .4);
    if (nat) k = Math.min(k, Math.max(.55, free / nat)); const wide = !ph && free > nat * k ? free : nat * k; css1(h, { width: wide + 'px', height: (ph ? 44 : 48) * k + 'px' }); css1(s, { width: wide / k + 'px', transform: `scale(${k})` }); return { m: ph, k, w: nat, h: 48 };
  }
  if (n === 'panel') {
    const a = h.parentNode, aw = a.clientWidth, ah = a.clientHeight; if (aw < 40 || ah < 40) return null; m = ph || ah / (aw / 363) < 580;
    const dw = m ? 390 : 363, mh = Math.max(m ? 460 : 620, (live.panel && live.panel.need) || 0); k = Math.min(aw / dw, ah / mh); w = aw / k; H = ah / k; k = Math.max(k, .3);
    css1(s, { width: w + 'px', height: H + 'px', left: '0px', transform: `scale(${k})` }); css1(h, { background: 'transparent' });
    css1(h, { top: a.scrollTop + 'px', bottom: 'auto', height: ah + 'px' });
  } else if (n === 'exit') {
    const vw = Math.max(W.innerWidth || 0, (W.visualViewport && W.visualViewport.width) || 0), vh = Math.max(W.innerHeight || 0, (W.visualViewport && W.visualViewport.height) || 0); m = vw < 700 && vh > vw * .9; const bx = s.querySelector('.bx'), dw = m ? 390 : 1050, dh = bx ? bx.offsetHeight + (m ? 20 : 40) : m ? 710 : 860;
    css1(h, { width: 'auto', height: 'auto' });
    k = Math.min((vw * (m ? 0.92 : 0.84)) / dw, (vh * (m ? 0.9 : 0.84)) / dh, m ? 0.92 : 0.84); w = vw / k; H = vh / k; css1(s, { width: w + 'px', height: H + 'px', transform: `scale(${k})` });
    h.classList.toggle('rk-tiny', k < .58);
  } else {
    if (n === 'above' || n === 'below') {
      if (isShortLandscape()) { h._free = 0; return null; }
      const pEl = h.parentNode, stW = pEl ? pEl.clientWidth : W.innerWidth;
      if (ph && stW >= 600) {
        m = false;
        const availW = Math.min(stW - 32, 860);
        k = Math.min(0.82, Math.max(0.56, availW / 1040));
        const targetW = Math.round(1040 * k);
        w = targetW / k;
        css1(h, { width: targetW + 'px', margin: '6px auto' });
        h._free = 999; h._b = null;
      } else if (ph) {
        const padW = (parseFloat(getComputedStyle(pEl).paddingLeft) || 0) + (parseFloat(getComputedStyle(pEl).paddingRight) || 0);
        w = stW - padW;
        css1(h, { width: w + 'px', margin: '0' });
        const isN3 = !!s.querySelector('.n3');
        k = Math.min(isN3 ? 0.98 : 0.94, Math.max(0.64, w / (isN3 ? 394 : 426)));
        if (isN3) {
          for (let i = 0; i < 4; i++) {
            css1(s, { width: w / k + 'px' }); h.toggleAttribute('data-m', true);
            const t = s.offsetHeight * k, x = W.innerHeight * 0.42;
            if (t <= x + 1) break;
            k = Math.max(0.58, k * x / t);
          }
        }
        w = w / k; h._free = 999; h._b = null;
      } else {
        const b = band(n); if (!b) return null;
        m = b.w < 580;
        const isN3 = !!s.querySelector('.n3');
        const maxB = cfg.room.maxBar || (isN3 ? 0.98 : 0.94);
        k = Math.min(b.w / (m ? 390 : 1040), maxB);
        if (!m && b.free > 20) k = Math.min(k, Math.max(b.free / (isN3 ? 104 : 92), 0.56));
        h._free = b.w < 320 ? 0 : b.free;
        const bw = m ? b.w : Math.min(b.w, Math.round((isN3 ? 1140 : 1080) * k));
        w = bw / k;
        css1(h, { left: (b.x + (b.w - bw) / 2) + 'px', width: bw + 'px' });
        h._b = b;
      }
    } else {
      const p = h.parentNode, cs = getComputedStyle(p);
      const rawW = p.clientWidth - (n === 'chat' ? 0 : parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight));
      if (rawW < 40) return null;
      const capTablet = n !== 'chat' && rawW > 500;
      w = capTablet ? 376 : rawW;
      css1(h, { width: w + 'px', margin: capTablet ? '0 auto' : '0' });
      let sideH = W.innerHeight;
      if (n !== 'chat') {
        const S = ANCHOR.side();
        sideH = S ? S.clientHeight : W.innerHeight;
        // Offer card switches to sleek compact horizontal layout ONLY when a Bottom-Right DM is also active on < 820px tall screens (900p/1080p easily fit tall Offer Card + sleek DM!)
        m = ph || sideH < 560 || isShortLandscape() || (n === 'offer' && !!(live.dm && sideH < 820));
      }
      const isN3Card = !!s.querySelector('.n3');
      if (isN3Card) {
        // .n3 Favorites already scale internally to rawColW via Z3(a, 372) — base k MUST be 1.0 so narrow columns (320px laptop/SE) never double-shrink OFFER-CARD-2!
        k = 1.0;
      } else {
        const baseDiv = hasZm() ? (m ? 440 : 416) : (m ? 390 : 363);
        k = Math.min(hasZm() ? 0.88 : 1.25, Math.max(.68, w / baseDiv));
      }
      if (n !== 'chat') {
        const max = roomFor(n);
        if (max > 44) {
          const minK = sideH < 420 ? 0.28 : 0.46;
          for (let i = 0; i < 5; i++) {
            css1(s, { width: w / k + 'px', transform: `scale(${k})` }); h.toggleAttribute('data-m', m);
            const t = s.offsetHeight * k;
            if (t <= max + 1) break;
            k = Math.max(minK, k * (max / t) * 0.985);
          }
        }
      }
      h._k = k;
      w = w / k;
    }
    css1(s, { width: w + 'px', transform: `scale(${k})` }); h.toggleAttribute('data-m', m); H = s.offsetHeight;
    css1(h, { height: H * k + 'px' });
    if (h._b && !ph) { const gp = Math.max(3, Math.min(9, (h._b.free - H * k) * 0.42)); css1(h, { top: (n === 'above' ? h._b.y - H * k - gp : h._b.y + gp) + 'px' }); }
  }
  h.toggleAttribute('data-m', m);
  return { m, k, w, h: H };
}

/* Tallest a card may be: the column, less the room's own header and message box, less readable chat space (at least 2 lines!). */
function roomFor(n) {
  const S = ANCHOR.side(), L = ANCHOR.list(); if (!S || !L || !S.contains(L)) return 1e4;
  let q = L; while (q.parentNode && q.parentNode !== S) q = q.parentNode;
  const own = [...S.children]
    .filter(e => e !== q && !e.classList.contains('rk') && vis(e) && getComputedStyle(e).position !== 'absolute')
    .reduce((x, e) => { const c = getComputedStyle(e); return x + e.offsetHeight + (parseFloat(c.marginTop) || 0) + (parseFloat(c.marginBottom) || 0); }, 0);
  const siblingsRk = ['offer', 'pin', 'dm']
    .filter(k => k !== n && hosts[k] && hosts[k].isConnected && !hosts[k].hidden)
    .reduce((x, k) => x + hosts[k].offsetHeight, 0);
  const extra = q === L ? 0 : Math.max(0, q.clientHeight - L.offsetHeight);
  const cssMinChat = parseFloat(getComputedStyle(L).minHeight) || 0;
  const minChatReserve = Math.max(cssMinChat, isShortLandscape() ? 36 : (phone() ? (W.innerHeight <= 700 ? 38 : 56) : (S.clientHeight < 760 ? 110 : 165)));
  return S.clientHeight - own - siblingsRk - extra - minChatReserve;
}

/* ---------- fitting text ---------- */
const inner = p => { if (!p) return 0; const c = getComputedStyle(p); return p.clientWidth - (parseFloat(c.paddingLeft) || 0) - (parseFloat(c.paddingRight) || 0); };
function fit(root, m) {
  const $$ = q => root.querySelectorAll(q);
  // Pre-shrink fitted headlines first so an un-fitted text node never inflates its grid/flex parent before inner() is measured!
  $$('[data-pf],[data-fit]').forEach(e => { e.style.fontSize = '8px'; });
  $$('.bb14').forEach(b => {
    const cs = getComputedStyle(b), pad = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0), w = b.clientWidth - pad, two = b.classList.contains('two'), ic = b.querySelector(':scope>i');
    const gapPx = parseFloat(cs.columnGap) || parseFloat(cs.gap) || (m ? 10 : 12);
    const I = two && ic ? ic.offsetWidth + gapPx + 4 : 0;
    b.querySelectorAll(two ? '.tx14 b,.tx14 small' : '.r1').forEach(e => {
      e.style.setProperty('--z', 1);
      const z = e.offsetWidth, q = w - I;
      if (z > q && q > 0) e.style.setProperty('--z', (q / z * .99).toFixed(3));
    });
  });
  $$('.spl .fx6').forEach(f => f.classList.remove('fzq19'));
  const U = [...$$('.u19')];
  if (U.length) {
    const z0 = m ? 19 : 42;
    U.forEach(e => e.style.fontSize = z0 + 'px');
    const q = U.map(e => Math.min(1, e.parentElement.clientWidth / Math.max(1, e.offsetWidth))), mn = Math.min(...q);
    U.forEach((e, i) => e.style.fontSize = (z0 * Math.min(m ? mn : Math.min(q[i], mn * 1.16), 1) * .995).toFixed(2) + 'px');
  }
  $$('[data-pf]').forEach(e => { const w = inner(e.parentElement); if (w > 0) FIT(e, w, +e.dataset.pf); });
  $$('.spl .fx6').forEach(f => f.classList.add('fzq19'));
  $$('[data-fit]').forEach(e => {
    const mx = +e.dataset.fit, w = inner(e.parentElement);
    if (w <= 0) return;
    e.style.fontSize = mx + 'px';
    const z = e.scrollWidth;
    if (z > w) e.style.fontSize = Math.max(8.5, Math.floor(mx * w / z * 10) / 10) + 'px';
  });
  $$('[data-nf]').forEach(e => {
    const [q, mx] = e.dataset.nf.split(',').map(Number), w = inner(e.parentElement) * q;
    if (w <= 0) return;
    e.style.fontSize = mx + 'px';
    const z = e.offsetWidth;
    if (z > w) e.style.fontSize = Math.max(8, Math.floor(mx * w / z * 100) / 100) + 'px';
  });
  $$('[data-at]').forEach(e => {
    const b = e.parentElement, W0 = b.clientWidth, H0 = b.clientHeight, [x, y] = e.dataset.at.split(',').map(Number), s = Math.max(W0 / 724, H0 / 1796);
    if (!W0) return;
    e.style.left = x * 724 * s + (W0 - 724 * s) / 2 + 'px';
    e.style.top = y * 1796 * s + (H0 - 1796 * s) / 2 + 'px';
    e.style.setProperty('transform', `translate(-50%,-50%) scale(${(s * 2).toFixed(4)})`, 'important');
  });
  $$('.o_pp').forEach(e => {
    e.style.removeProperty('font-size');
    e.style.removeProperty('white-space');
    const w = inner(e.parentElement), z = e.scrollWidth;
    if (z > w && w > 0) {
      const f = parseFloat(getComputedStyle(e).fontSize) * w / z - .3;
      if (f > 9.5) e.style.setProperty('font-size', f.toFixed(2) + 'px', 'important');
      else e.style.setProperty('white-space', 'normal', 'important');
    }
  });
  $$('.fb').forEach(b => {
    const s = b.querySelector('span'); if (!s || b.classList.contains('tb2') || b.classList.contains('bb14')) return;
    const cs = getComputedStyle(b), kids = [...b.children].filter(x => x !== s), gap = parseFloat(cs.columnGap) || 0, h = parseFloat(cs.height), av = inner(b) - kids.reduce((q, k) => q + k.offsetWidth + gap, 0);
    b.querySelectorAll('[data-fb]').forEach(t => {
      const sm = t.tagName === 'SMALL', two = !!b.querySelector('small'), mx = h * (sm ? .2 : two ? .31 : .39);
      t.style.fontSize = mx + 'px';
      const r = D.createRange(); r.selectNodeContents(t);
      const scaleK = b.getBoundingClientRect().width / (b.offsetWidth || 1) || 1;
      const z = r.getBoundingClientRect().width / scaleK;
      if (z > av && av > 0) t.style.fontSize = Math.max(8, mx * av / z - .1) + 'px';
    });
  });
}

/* ---------- putting a piece up ---------- */
const alive = p => live[p.spot] === p;
function clocks(root, p) {
  if (!root) return;
  const l = pieceLeft(p), sSec = Math.max(0, Math.ceil(l) | 0), t = ms(sSec), isLong = t.length > 5;
  // Flip-clock (.dg4): < 60 min (0..3599s) shows 4-tile MM:SS; >= 60 min (3600s+) shows 5-tile H:MM:SS matching [data-clk]/[data-tx] 1:1 everywhere!
  const over1h = sSec >= 3600;
  const d = over1h
    ? String(Math.floor((sSec % 3600) / 60)).padStart(2, '0') + String(sSec % 60).padStart(2, '0')
    : String(Math.floor(sSec / 60)).padStart(2, '0') + String(sSec % 60).padStart(2, '0');
  const hDig = over1h ? String(Math.floor(sSec / 3600)) : '';
  const min = Math.max(1, Math.ceil(l / 60)), up = min, lessVal = min;
  let tagDigitsChanged = false;
  const S = (q, v) => root.querySelectorAll(q).forEach(e => {
    const sv = String(v);
    if (e.textContent !== sv) {
      if (q.includes('data-min') || q === '[data-less]') tagDigitsChanged = true;
      e.textContent = sv;
    }
  });
  root.querySelectorAll('[data-clk],[data-tx]').forEach(e => {
    if (e.textContent !== String(t)) e.textContent = t;
    e.toggleAttribute('data-long', isLong);
  });
  S('[data-sec]', sSec);
  root.querySelectorAll('.dg4').forEach(g => {
    g.classList.toggle('has-h', over1h);
    const hw = g.querySelector('.dgh');
    if (hw) {
      hw.hidden = !over1h;
      const want = over1h ? `<b>${hDig}</b><i>:</i>` : '';
      if (hw.innerHTML !== want) hw.innerHTML = want;
    }
  });
  root.querySelectorAll('[data-dg]').forEach(e => { const c = d[+e.dataset.dg] || '0'; if (e.textContent !== c) e.textContent = c; });
  S('[data-mn]', min);
  S('[data-mp]', min === 1 ? 'MINUTE' : 'MINUTES');
  S('[data-ml]', min === 1 ? 'minute' : 'minutes');
  S('[data-min],[data-up]', up);
  S('[data-less]', lessVal);
  S('[data-lq]', p && p.m ? 'MIN' : (lessVal === 1 ? 'MINUTE' : 'MINUTES'));
  S('[data-mq]', p && p.m ? 'MIN' : (min === 1 ? 'MINUTE' : 'MINUTES'));
  S('[data-uw]', up === 1 ? 'minute' : 'minutes');
  if (tagDigitsChanged && p && p.spot === 'tag') size('top');
  // Dynamically update RIGHT-PANEL-DEADLINE-2 SVG stopwatch hand & wedge!
  const swWedge = root.querySelector('[data-sw-wedge]'), swHand = root.querySelector('[data-sw-hand]');
  if (swWedge && swHand) {
    const M = Math.min(60, min), an = Math.min(359.9, M * 6), q = ((an - 90) * Math.PI) / 180;
    swWedge.setAttribute('d', `M100 100L100 24A76 76 0 ${an > 180 ? 1 : 0} 1 ${(100 + 76 * Math.cos(q)).toFixed(2)} ${(100 + 76 * Math.sin(q)).toFixed(2)}Z`);
    swHand.setAttribute('transform', `rotate(${an} 100 100)`);
  }
}

const itemSpots = item => {
  const sp = (item && item.spots != null) ? Math.max(0, parseInt(item.spots, 10) || 0) : PJ.spots;
  const sl = (item && item.spotsLeft != null) ? Math.max(0, parseInt(item.spotsLeft, 10) || 0) : PJ.spotsLeft;
  return { sp, sl };
};

const missing = (def, item) => {
  const n = def.needs; if (!n) return '';
  if (/^bonus\d$/.test(n)) return +n[5] <= PJ.bonuses ? '' : 'there are only ' + PJ.bonuses + ' bonuses';
  if (/^spots/.test(n) && item && (+item.count > 0 || +item.spotsLeft > 0)) return '';
  const { sp, sl } = itemSpots(item);
  if (n === 'spots') return sp > 0 ? '' : 'offer.spots is 0 (set offer.spots or pass spots in code)';
  if (n === 'spotsLeft') return sp > 0 && sl > 0 && sl < sp ? '' : 'offer.spots and offer.spotsLeft are not both set to your real counts';
  if (n === 'price') return PJ.price ? '' : 'offer.priceNow and offer.priceFull are not both set';
  if (n === 'codes') return PJ.codes && PJ.codes.length ? '' : 'offer.codes is empty';
  return PJ[n] ? '' : 'offer.' + ({ days: 'guaranteeDays' }[n] || n) + ' is not set';
};

function build(p) {
  const h = host(p.hn), s = h.firstElementChild, def = PIECES[p.code];
  p.timers.forEach(clearTimeout); p.ivs.forEach(clearInterval); p.timers = []; p.ivs = [];
  p.sky && p.sky.remove(); p.sky = null; p.relay = null;
  if (p.hn === 'panel') releasePanelVideos(h);
  if (p.hn === 'panel' || p.hn === 'exit') s.innerHTML = '';
  else { const bx = p.box(); if (bx) bx.innerHTML = ''; }
  h.hidden = false;
  if (p.spot === 'button' && zmTopBtnHost && !phone()) zmTopBtnHost.hidden = false;
  p.need = 0;
  let z = size(p.hn);
  if (!z) return false;
  if (z.m && def.mh) { p.need = def.mh; z = size(p.hn) || z; }
  p.m = z.m;
  h.classList.toggle('rk-still', p.still);
  if (zmTopBtnHost) zmTopBtnHost.classList.toggle('rk-still', p.still);
  h.classList.remove('rk-gone');
  const rootStage = (p.spot === 'button' && hasZm() && !phone()) ? ensureZmTopBtnHost().firstElementChild : s;
  const { sp, sl } = itemSpots(p.item);
  const pLeft = () => pieceLeft(p);
  const isColCard = /^(offer|pin|dm)$/.test(p.hn);
  const rawColW = isColCard && h.parentNode ? (h.parentNode.clientWidth > 500 ? 376 : h.parentNode.clientWidth) : z.w;
  const unscaledInnerW = Math.max(180, rawColW - (isColCard ? (z.m ? 24 : 28) : (z.m ? 22 : 20)) - (p.code === 'OFFER-CARD-2' ? 6 : 0));

  const a = {
    gift: /-2$/.test(p.code) ? (PJ.ticket ? PJ.gift : 'Golden Ticket') : (PJ.ticket ? 'Mystery Box' : PJ.gift),
    mobile: z.m,
    still: p.still,
    short: !!(live.tag || queueHas('tag')) && z.m,
    side: s,
    stage: rootStage,
    fast: fastImg,
    img: { host: fastImg(asset(cfg.host.photo)), stack: fastImg(asset(cfg.offer.stackImage)) },
    el, ms,
    left: pLeft,
    spots: () => sp,
    spotsLeft: () => sl,
    name: () => TKN.name,
    min: () => Math.max(1, Math.ceil(pLeft() / 60)),
    under: () => Math.max(1, Math.ceil(pLeft() / 60)),
    less: () => Math.max(1, Math.ceil(pLeft() / 60)),
    clock: clockOn(p),
    w: unscaledInnerW,
    count: (p.item && (+p.item.count || +p.item.spotsLeft)) || 0,
    get stay() { return p.stay * 1000; },
    text: (k, d) => {
      const v = (p.item && p.item[k]) || (cfg.messages && cfg.messages[p.code] && cfg.messages[p.code][k]);
      return v != null && v !== '' ? v : d;
    },
    slot: n => getSpotBox(slotOf(n)),
    tag: x => { const bx = p.box(); if (bx) bx.innerHTML = x; },
    after: (d, f) => { p.timers.push(setTimeout(() => alive(p) && guard(f, p.code), d)); },
    every: (d, f) => { p.ivs.push(setInterval(() => alive(p) && guard(f, p.code), d)); },
    done: () => drop(p.spot, 'done'),
    refit: () => refit(p),
    answer: v => exitAnswer(v),
    origin: () => p.spot === 'chat' ? { x: 60, y: 10 } : { x: z.m ? 50 : 34, y: 45 },
    sky: () => {
      if (!p.sky) {
        const r = h.getBoundingClientRect();
        p.sky = D.createElement('div');
        p.sky.className = 'rk rk-sky';
        css1(p.sky, { left: r.left + 'px', top: r.top + 'px', width: r.width / (z.k || 1) + 'px', height: r.height / (z.k || 1) + 'px', transform: `scale(${z.k || 1})` });
        D.body.appendChild(p.sky);
      }
      return p.sky;
    },
    video: (box, name) => play(p, box, name),
    set relay(f) { p.relay = f; }
  };
  a.stage = p.hn === 'panel' ? { appendChild: n => a.sky().appendChild(n) } : rootStage;
  a.room = { querySelectorAll: q => rootStage.querySelectorAll(q) };
  def.run(a, p.row);
  WALK(rootStage);
  rootStage.querySelectorAll('img').forEach(orig => {
    const du = orig.src && dataUriMap.get(orig.src);
    if (du) orig.src = du;
    let i = orig;
    const isData = !!(orig.src && /^data:/.test(orig.src));
    const cached = !isData && orig.src && pinnedImgs.get(orig.src);
    if (cached && cached.complete && cached.naturalWidth > 0) {
      const cl = cached.cloneNode(false);
      cl.removeAttribute('width');
      cl.removeAttribute('height');
      if (orig.className) cl.className = orig.className;
      const stAttr = orig.getAttribute('style');
      if (stAttr) cl.setAttribute('style', stAttr);
      cl.alt = orig.alt || '';
      if (orig.dataset && orig.dataset.rkHost) cl.dataset.rkHost = orig.dataset.rkHost;
      orig.replaceWith(cl);
      i = cl;
    }
    i.loading = 'eager';
    i.decoding = 'sync';
    if (i.src) pinImage(i.src);
    i.addEventListener('error', () => {
      if (backupBase && base && i.src && i.src.startsWith(base) && !i._rkAlt) {
        i._rkAlt = 1;
        i.src = backupBase + i.src.slice(base.length);
        return;
      }
      if (i.dataset && i.dataset.rkHost) {
        const ini = (PJ.host || 'Host').split(/\s+/).map(w => w[0] || '').join('').slice(0, 2).toUpperCase() || 'H';
        const fb = D.createElement('span');
        fb.className = 'rk-av-fb';
        fb.textContent = ini;
        i.replaceWith(fb);
        return;
      }
      i.style.visibility = 'hidden';
      once('picture did not load: ' + i.src.slice(-60));
    });
    if (!i.complete) i.addEventListener('load', () => alive(p) && refit(p), { once: true });
  });
  refit(p);
  clocks(rootStage, p);
  syncCtaContainer(rootStage, p);
  p.sky && setTimeout(() => { p.sky && p.sky.remove(); p.sky = null; }, 7000);
  notifyZmLayout();
  return true;
}

function isFullSurfaceClickable(p) {
  if (!p || p.spot === 'exit' || p.spot === 'chat') return false;
  if (SELLS(p.code)) return true;
  if (/^RIGHT-PANEL-(GUARANTEE-1|BONUS-\d+)$/.test(p.code)) {
    const cur = clock() ?? T, op = OPEN();
    if (op != null && cur != null && cur >= op - 1) return true;
  }
  return false;
}
function syncCtaContainer(rootStage, p) {
  if (!rootStage || !p) return;
  const url = LINK();
  if (isFullSurfaceClickable(p) && url && url !== '#') {
    const card = p.spot === 'button'
      ? null
      : p.spot === 'tag'
        ? rootStage.querySelector('.ts')
        : rootStage.querySelector('.bar, .cd, .dm, .rp, .q, .n3');
    if (card) {
      card.classList.add('rk-cta-box');
      card.dataset.rkCode = p.code;
      if (getComputedStyle(card).position === 'static') card.style.position = 'relative';
      let hit = card.querySelector(':scope > a.rk-hit');
      if (!hit) {
        hit = D.createElement('a');
        hit.className = 'rk-hit';
        hit.target = '_blank';
        hit.rel = 'noopener';
        hit.setAttribute('aria-label', 'Open offer');
        card.appendChild(hit);
      }
      hit.href = url;
      hit.dataset.rkCode = p.code;
    }
  }
  rootStage.querySelectorAll('a[href]').forEach(x => {
    x.rel = 'noopener';
    x.dataset.rkCode = p.code;
    if (x.getAttribute('href') === '#') x.addEventListener('click', e => e.preventDefault());
  });
}

const unaside = p => { const h = hosts[p.hn]; if (h && h._aside) { h._aside = false; h.hidden = false; } };
function refit(p) {
  if (!alive(p)) return;
  unaside(p);
  const s = (p.spot === 'button' && hasZm() && !phone()) ? ensureZmTopBtnHost().firstElementChild : stage(p.hn);
  size(p.hn);
  if (p.relay) guard(p.relay, 'layout');
  fit(s, p.m);
  if (p.hn === 'panel' && !p.need) {
    const c = s.querySelector('.rp');
    const kids = c ? [...c.children].filter(e => !/^(bg|ray|cf9|cfx)/.test(e.className) && getComputedStyle(e).position !== 'absolute') : [];
    const b = kids.length ? Math.max(...kids.map(e => e.offsetTop + e.offsetHeight)) + 14 : 0;
    if (b > s.offsetHeight + 2) { p.need = Math.ceil(b); size(p.hn); fit(s, p.m); }
  }
  s.querySelectorAll('.dm .wh .a>b').forEach(e => { e.style.fontSize = ''; const q = inner(e.parentElement), z = e.scrollWidth; if (z > q && q > 20) e.style.setProperty('font-size', (parseFloat(getComputedStyle(e).fontSize) * q / z * .985).toFixed(2) + 'px', 'important'); });
  s.querySelectorAll('.dm .wh .a>span').forEach(e => {
    if (e.offsetWidth > inner(e.parentElement) + 1 && e.firstChild && e.firstChild.nodeType === 3) e.firstChild.data = '';
  });
  syncCtaContainer(s, p);
  size(p.hn);
  crowd();
  notifyZmLayout();
}

function resolveTimerSec(item) {
  if (!item) return null;
  const raw = item.timer ?? item.countdown;
  if (raw == null || raw === '') return null;
  // Bare number on a timer means minutes (e.g. timer: 15 or [CODE 15] -> 15:00 = 900s)
  return secs(raw, cfg, 'm');
}

function show(code, { item = {}, stay, quiet = false, row = null, at = null, force = false, fromNative = false } = {}) {
  let def = PIECES[code];
  if (!def || dead) { once('unknown code ' + code); return false; }
  if (def.swap && item.auto !== false) {
    const want = PJ.ticket ? 2 : 1;
    if (+code.slice(-1) !== want) { code = code.slice(0, -1) + want; def = PIECES[code] || def; }
  }
  const why = missing(def, item);
  if (why) { once(code + ' skipped: ' + why); return false; }
  if (!force && bought && SELLS(code)) return false;
  const spot = def.spot, hn = SPOT[spot].host, old = live[spot];
  if ((hn === 'above' || hn === 'below') && hasZm() && isShortLandscape()) {
    once(code + ' skipped: landscape phone keeps full height for video');
    return false;
  }
  if (!css.ready) { css.then(() => show(code, { item, stay, quiet, row, at, force, fromNative })); return true; }
  if (spot === 'chat') return false;
  if ((spot === 'pin' || spot === 'dm') && live.panel) { waiting[spot] = { code, at: performance.now(), f: () => show(code, { item, stay, quiet, row, at, force, fromNative }) }; return true; }
  if (spot === 'panel') ['pin', 'dm'].forEach(s => live[s] && drop(s, 'a panel came up', true));
  if (!place(hn)) { once(code + ' skipped: the room has no place for "' + hn + '". Check room settings.'); return false; }
  if (old) drop(spot, 'replaced', true);
  const timerSec = resolveTimerSec(item);
  const explicitAt = (typeof at === 'number' ? at : (item && typeof item.at === 'number' ? item.at : null));
  const curNow = clock();
  const clockReady = curNow != null && (curNow > 2 || syncAt != null || typeof W.__AMPX_TEST_SEC === 'number' || !!(video() && !video().paused && video().currentTime > 0.2));
  const initBornT = explicitAt != null
    ? explicitAt
    : (timerSec != null && fromNative
        ? (clockReady ? resolveNativeBornT(spot, PIECES[code] ? code : def.code, timerSec, curNow) : null)
        : (clockReady ? curNow : null));
  const p = live[spot] = {
    code: PIECES[code] ? code : def.code,
    spot, hn, item, row,
    stay: stay || secs(item.stay) || secs(item.for) || cfg.panelStay || 30,
    timerSec,
    explicitAt,
    _fromNative: !!fromNative,
    bornT: initBornT,
    still: still || quiet,
    timers: [], ivs: [],
    born: performance.now(),
    box: () => getSpotBox(spot)
  };
  const ok = guard(() => build(p), p.code);
  if (!ok) { drop(spot, 'error', true); return false; }
  if ((hn === 'above' || hn === 'below') && !phone() && !hasZm() && hosts[hn]._free < hosts[hn].offsetHeight * .92 && !cfg.room.allowOverlap) {
    once(p.code + ' skipped: only ' + Math.round(hosts[hn]._free) + 'px free ' + hn + ' the video');
    drop(spot, 'no room', true);
    return false;
  }
  if (spot === 'button' || spot === 'tag') {
    const o = live[spot === 'tag' ? 'button' : 'tag'];
    if (o && phone() && spot === 'tag') { o.still = true; guard(() => build(o), o.code); }
  }
  if (p.still && spot === 'panel') p.timers.push(setTimeout(() => alive(p) && drop(spot, 'done'), p.stay * 1000));
  if (RIGHT(spot)) rightAt = performance.now();
  const cap = cfg.maxUp === 0 ? 0 : secs(cfg.maxUp == null ? '5:00' : cfg.maxUp);
  if (cap && /^(above|pin|dm)$/.test(spot)) p.timers.push(setTimeout(() => { if (alive(p)) { if (p.item) p.item._no = p.item.at; drop(spot, 'up long enough'); } }, cap * 1000));
  const sameMsg = !!(old && old.code === p.code && JSON.stringify(old.item || {}) === JSON.stringify(p.item || {}));
  if (!sameMsg) {
    if (p.code === 'EXIT-POP-1') playSfx('exit');
    else if (p.code === 'TOP-RIGHT-MESSAGE-1' || spot === 'dm') playSfx('ding');
  }
  say('show ' + p.code);
  emit('show', { code: p.code, time: T });
  return true;
}

function drop(spot, why, instant) {
  const p = live[spot]; if (!p) return;
  delete live[spot];
  p.timers.forEach(clearTimeout); p.ivs.forEach(clearInterval);
  p.sky && p.sky.remove();
  const h = hosts[p.hn];
  const clear = () => {
    if (live[spot]) return;
    if (p.hn === 'panel') releasePanelVideos(h);
    const b = p.hn === 'panel' || p.hn === 'exit' ? stage(p.hn) : getSpotBox(spot);
    if (b) b.innerHTML = '';
    if (spot === 'button' && zmTopBtnHost) {
      const db = zmTopBtnHost.querySelector('[data-s="button"]');
      if (db) db.innerHTML = '';
      zmTopBtnHost.hidden = true;
      css1(zmTopBtnHost, { display: 'none', width: '0px', height: '0px' });
    }
    if (p.hn === 'top') {
      size('top');
    } else {
      h.hidden = true;
      h.classList.remove('rk-gone');
      if (p.hn !== 'exit' && p.hn !== 'panel') css1(h, { height: '0px' });
    }
    crowd();
    notifyZmLayout();
  };
  const swapToAsideOffer = spot === 'pin' && !!(live.offer && hosts.offer && hosts.offer._aside);
  if (instant || still || why === 'done' || p.hn === 'top' || swapToAsideOffer) clear();
  else { h.classList.add('rk-gone'); crowd(); setTimeout(clear, 300); }
  if (RIGHT(spot)) rightAt = performance.now();
  if (p.hn === 'panel') {
    releasePanelVideos(h);
    if (instant) { nextPanel(); freed(); }
    else setTimeout(() => { nextPanel(); freed(); }, 650);
  }
  say('hide ' + p.code + ' (' + why + ')');
  emit('hide', { code: p.code, why });
}

/* Deterministic, cross-browser consistent right-column priority & readable chat space (zero microscopic crushed cards!). */
const waiting = {}; let rightAt = 0;
const RIGHT = s => s === 'pin' || s === 'dm' || s === 'panel';
const freed = () => { for (const s of ['dm', 'pin']) { const w = waiting[s]; if (!w || live.panel) continue; delete waiting[s]; if (performance.now() - w.at < 60000) { w.f(); return; } } };
let syncingCrowdOffer = false;
function crowd() {
  const L = ANCHOR.list(); if (!L) return;
  const o = hosts.offer, n = hosts.pin, ab = hosts.above, bl = hosts.below;
  const min = cfg.room.minChat || (isShortLandscape() ? 38 : (phone() ? (W.innerHeight <= 700 ? 44 : 62) : (W.innerHeight <= 780 ? 44 : 96)));
  [o, n, ab, bl].forEach(h => { if (h && h._aside) { h._aside = false; h.hidden = !live[h.dataset.rk]; } });

  // Deterministic Rule 1 (Identical on ALL browsers!): Never stack TWO big offer/deadline cards at top-right simultaneously!
  // When a 50-75s TOP-RIGHT-DEADLINE-1..3 card (e.g. Notes) is active, OFFER-CARD always steps aside so the deadline card shows solo at 100% full size, then OFFER-CARD returns immediately!
  const pinIsPlainMsg = live.pin && live.pin.code === 'TOP-RIGHT-MESSAGE-1';
  if (live.offer && o) {
    const nowP = performance.now(), waitMs = (cfg.room.cardWait == null ? 2 : cfg.room.cardWait) * 1000;
    if (live.dm || live.pin) o._busy = nowP;
    const rest = o._busy ? o._busy + waitMs - nowP : 0;
    if (rest > 0) {
      o._aside = true; o.hidden = true;
      if (!live.dm && !live.pin) {
        clearTimeout(o._t);
        o._t = setTimeout(() => {
          crowd();
          if (live.offer && !o.hidden && !still && !slow && o.animate) o.animate([{ opacity: 0, transform: 'translateY(-10px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'ease-out' });
        }, rest + 20);
      }
    }
  }
  if (live.dm && live.pin && cfg.room.allowPinAndDm !== true) {
    const older = (live.pin._fromPlainSticky && !live.dm._fromPlainSticky) ? 'pin' : (live.dm.born < live.pin.born ? 'dm' : 'pin');
    setTimeout(() => { if (live.dm && live.pin) drop(older, 'one at a time'); }, 0);
    if (older === 'pin' && n) n.hidden = true;
  }

  // If OFFER-CARD is visible and a Bottom-Right DM just appeared or closed on a <820px tall screen, rebuild OFFER-CARD smoothly between compact-horizontal and tall-vertical!
  if (!syncingCrowdOffer && live.offer && o && !o.hidden) {
    const S = ANCHOR.side(), sideH = S ? S.clientHeight : W.innerHeight;
    const wantOfferMob = phone() || sideH < 560 || isShortLandscape() || !!(live.dm && sideH < 820);
    if (live.offer.m !== wantOfferMob) {
      syncingCrowdOffer = true;
      live.offer.still = true;
      guard(() => build(live.offer), live.offer.code);
      syncingCrowdOffer = false;
      return;
    }
  }

  // On short portrait phones, never stack BOTH above-video AND below-video banners at the same instant
  if (phone() && W.innerHeight < 780 && live.above && live.below && bl) {
    bl._aside = true; bl.hidden = true;
  }
  const resizeVisCards = () => ['offer', 'pin', 'dm'].forEach(k => {
    if (live[k] && hosts[k] && !hosts[k].hidden) {
      size(k);
      fit(hosts[k].firstElementChild, live[k].m);
      size(k);
    }
  });
  resizeVisCards();
  const chatBox = (hasZm() && zmCstage()) || L;
  const tight = () => {
    const a = chatBox.getBoundingClientRect(), c = ANCHOR.side();
    const goneH = c ? [...c.children].filter(e => e.classList && e.classList.contains('rk-gone') && vis(e)).reduce((s, e) => s + e.getBoundingClientRect().height, 0) : 0;
    const over = c ? Math.max(0, lowest(c) - goneH - c.getBoundingClientRect().bottom) : 0;
    return (a.height + goneH) - over < min;
  };
  // Priority rules when vertical chat space is tight (e.g. phones / landscape):
  // 1) If OFFER-CARD + plain Workshop Team message crowd chat, hide plain message FIRST so OFFER-CARD keeps top-right priority!
  if (live.offer && !o?._aside && live.pin && pinIsPlainMsg && n && tight()) {
    n._aside = true; n.hidden = true; resizeVisCards();
  }
  // 2) If DM + plain Workshop Team message crowd chat, hide plain message so the active DM is 100% readable!
  if (live.dm && live.pin && pinIsPlainMsg && !n?._aside && n && tight()) {
    n._aside = true; n.hidden = true; resizeVisCards();
  }
  // 3) On compact phones where even compact OFFER-CARD + full-size DM leave < min chat height, yield OFFER-CARD briefly while DM displays
  if (live.dm && live.offer && !o?._aside && o && tight()) {
    o._aside = true; o.hidden = true; resizeVisCards();
  }
  // 4) If DM + TOP-RIGHT-DEADLINE-* both demand space on a short phone, yield pin while DM displays
  if (live.dm && live.pin && !n?._aside && n && tight()) {
    n._aside = true; n.hidden = true; resizeVisCards();
  }
  // 3) Ultra-short phones (e.g. 320x568 iPhone SE): if a stage banner (above or below) + DM still squeeze chat below min, yield the stage banner while DM is up
  if (phone() && W.innerHeight <= 620 && live.dm && tight()) {
    const sb = (bl && live.below && !bl.hidden) ? bl : ((ab && live.above && !ab.hidden) ? ab : null);
    if (sb) { sb._aside = true; sb.hidden = true; resizeVisCards(); }
  }
  if (L._rkBottom !== false && L.scrollHeight > L.clientHeight && !hasZm()) {
    L.scrollTop = L.scrollHeight;
  }
  notifyZmLayout();
}
const lowest = c => [...c.children].filter(e => e !== hosts.panel && vis(e) && getComputedStyle(e).position !== 'absolute').reduce((q, e) => Math.max(q, e.getBoundingClientRect().bottom), 0);

/* ---------- hardware-safe single-decoder video engine inside panels ---------- */
let activePanelVideos = [];
function releasePanelVideos(container) {
  const list = container ? [...container.querySelectorAll('video'), ...activePanelVideos] : [...activePanelVideos];
  activePanelVideos = [];
  list.forEach(v => {
    try {
      v.pause();
      v.removeAttribute('src');
      v.load();
      v.remove();
    } catch (_) {}
  });
}

function play(p, box, name) {
  if (p.still || slow || cfg.videos === false) return;
  releasePanelVideos();
  const v = D.createElement('video');
  v.muted = true;
  v.defaultMuted = true;
  v.playsInline = true;
  v.preload = 'auto';
  v.loop = false;
  ['muted', 'playsinline', 'webkit-playsinline', 'disablepictureinpicture', 'disableremoteplayback'].forEach(x => v.setAttribute(x, ''));
  v.setAttribute('aria-hidden', 'true');
  v.src = asset('assets/video/' + name + '.mp4');
  activePanelVideos.push(v);

  const giveUp = () => {
    box.classList.remove('E9');
    try { v.pause(); v.removeAttribute('src'); v.load(); v.remove(); } catch (_) {}
  };
  box.classList.add('E9');
  box.appendChild(v);
  let on = false;
  v.addEventListener('playing', () => { on = true; }, { once: true });
  // Once video finishes playing, swap backing image underneath from e_xxx.webp (frame 1) to q_xxx.webp (finished still)!
  v.addEventListener('ended', () => { box.classList.remove('E9'); }, { once: true });
  v.addEventListener('error', giveUp, { once: true });
  const r = guard(() => v.play(), 'video.play');
  r && r.catch && r.catch(giveUp);
  p.timers.push(setTimeout(() => {
    if (!on) { giveUp(); once('video too slow, still picture shown: ' + name); }
  }, 1500));
}

/* ---------- loading, a little at a time (webinar video always comes first!) ---------- */
const got = new Set(); let busy = 0; const line = [];
function pull() {
  const cap = slow ? 1 : 2;
  if (D.hidden || starving()) { if (line.length) setTimeout(pull, 1500); return; }
  while (busy < cap && line.length) {
    const u = line.shift();
    busy++;
    const fin = () => { busy--; pull(); };
    if (/\.mp4(?:\?|$)/.test(u)) {
      if (slow || cfg.videos === false || typeof W.fetch !== 'function') { fin(); continue; }
      let done = 0;
      const f = () => { if (!done++) fin(); };
      const timer = setTimeout(f, 8000);
      // Warm HTTP cache via low-priority fetch instead of allocating persistent <video> hardware decoders!
      W.fetch(u, { cache: 'force-cache', priority: 'low' })
        .then(res => res.ok ? res.arrayBuffer() : null)
        .then(() => { clearTimeout(timer); f(); })
        .catch(() => { clearTimeout(timer); f(); });
    } else {
      const i = pinImage(u, false) || new Image();
      if (i.complete && i.naturalWidth > 0) { fin(); continue; }
      const doneImg = () => { if (i.decode) i.decode().catch(NOOP); fin(); };
      i.addEventListener('load', doneImg, { once: true });
      i.addEventListener('error', fin, { once: true });
    }
  }
}
const starving = () => { const v = videoEl; if (!v || v.paused || v.readyState >= 3) return false; return true; };
function preload(code) {
  if (!PIECES[code]) return;
  const n = NEEDS(code, PJ, phone());
  const ti = code === 'TOP-TAG-STAY-1' && cfg.offer && cfg.offer.gift && cfg.offer.gift.tagImage;
  const l = [
    ...(ti ? [ti.desktop ? asset(ti.desktop) : '', ti.phone ? asset(ti.phone) : ''] : n.img.map(A)),
    ...(n.stack && cfg.offer.stackImage ? [asset(cfg.offer.stackImage)] : []),
    ...(n.host && cfg.host.photo ? [asset(cfg.host.photo)] : []),
    ...n.video.map(x => asset('assets/video/' + x + '.mp4'))
  ];
  l.forEach(u => { if (u && !got.has(u)) { got.add(u); line.push(u); } });
  pull();
}

/* ---------- Universal Inline Tag & Custom Parameter Parser (EverWebinar Stickies, Offers & Chat!) ---------- */
/* Supports single [CODE ...] and double [[CODE ...]], optional custom text, and super-simple numbers:
   - [TOP-BANNER-DEADLINE-1 15] or [TOP-BANNER-DEADLINE-1 15:00] -> 15-minute countdown timer!
   - [BOTTOM-RIGHT-DM-DEADLINE-1 10:00 60s] -> 10:00 timer, stays 60s!
   - [RIGHT-PANEL-WELCOME-1 20s] or [BOTTOM-RIGHT-DM-HELLO-1 45s] -> stays 20s / 45s!
   - [RIGHT-PANEL-SPOTS-1 50] or [RIGHT-PANEL-SPOTS-2 50/17] -> spots=50, spotsLeft=17!
   - Custom message here! [TOP-RIGHT-MESSAGE-1] -> custom message text! */
const TAG_RE = /\[\[?\s*([A-Za-z]+(?:-[A-Za-z0-9]+)+)(?:\s+([^\]]*?))?\s*\]?\]/g;
function parseTag(rawText) {
  const raw = String(rawText == null ? '' : rawText).replace(/[\u200B-\u200D\uFEFF]/g, '').trim();
  if (!raw || !raw.includes('[')) return null;
  TAG_RE.lastIndex = 0;
  let match = null, foundCode = null, argStr = '', fullMatch = '', matchIdx = 0;
  while ((match = TAG_RE.exec(raw)) !== null) {
    const cand = match[1].toUpperCase();
    if (PIECES[cand]) {
      foundCode = cand;
      argStr = (match[2] || '').trim();
      fullMatch = match[0];
      matchIdx = match.index;
      break;
    }
  }
  if (!foundCode) return null;
  const body = (raw.slice(0, matchIdx) + ' ' + raw.slice(matchIdx + fullMatch.length)).replace(/\s{2,}/g, ' ').trim();
  const opts = {};
  if (body) opts.text = body;

  const isDeadline = /DEADLINE/.test(foundCode);
  const isSpots = /RIGHT-PANEL-SPOTS/.test(foundCode);

  if (argStr) {
    // Parse quoted or key=value tokens first (keys MUST start with a letter so MM:SS like 08:30 is never treated as key:value!)
    const kvRe = /\b([A-Za-z][A-Za-z0-9_]*)\s*[:=]\s*(?:"([^"]*)"|'([^']*)'|(\S+))/g;
    let rest = argStr.replace(kvRe, (_, k, q1, q2, v) => {
      const key = k.toLowerCase(), val = q1 ?? q2 ?? v;
      if (key === 'timer' || key === 'countdown' || key === 'clock' || key === 't') opts.timer = val;
      else if (key === 'for' || key === 'stay' || key === 'hold' || key === 'dur') opts.stay = secs(val, cfg, 's');
      else if (key === 'until' || key === 'to' || key === 'end') opts.until = secs(val);
      else if (key === 'spots') opts.spots = parseInt(val, 10);
      else if (key === 'left' || key === 'spotsleft') opts.spotsLeft = parseInt(val, 10);
      else if (key === 'from' || key === 'sender' || key === 'host') opts.from = val;
      else if (key === 'button' || key === 'btn' || key === 'cta') opts.button = val;
      else if (key === 'auto') opts.auto = !/^(?:0|false|no|off)$/i.test(val);
      else if (key === 'force') opts.auto = !/^(?:1|true|yes|on)$/i.test(val);
      return ' ';
    }).trim();

    const pos = rest.split(/[\s,]+/).filter(Boolean);
    const bareNums = [];
    for (const tok of pos) {
      if (/^#(\d+)$/.test(tok)) {
        opts.count = parseInt(tok.slice(1), 10);
        opts.spotsLeft = opts.count;
      } else if (/^-\d+:\d\d(?::\d\d)?$/.test(tok)) {
        opts.until = secs(tok.slice(1));
      } else if (isSpots && /^\d+\/\d+$/.test(tok)) {
        const [a, b] = tok.split('/').map(Number);
        opts.spots = a; opts.spotsLeft = b;
      } else {
        bareNums.push(tok);
      }
    }
    if (isSpots) {
      const spotInts = [];
      for (const b of bareNums) {
        if (/^\d+(?:\.\d+)?\s*[smh]$/i.test(b) && opts.stay == null) opts.stay = secs(b, cfg, 's');
        else if (/^\d+$/.test(b)) spotInts.push(parseInt(b, 10));
      }
      if (spotInts[0] != null && opts.spots == null) opts.spots = spotInts[0];
      if (spotInts[1] != null && opts.spotsLeft == null) opts.spotsLeft = spotInts[1];
    } else if (isDeadline) {
      if (bareNums[0] && opts.timer == null) opts.timer = bareNums[0]; // e.g. '15' -> 15:00, '15:00' -> 15:00, '45s' -> 00:45
      if (bareNums[1] && opts.stay == null) opts.stay = secs(bareNums[1], cfg, 's');
    } else if (bareNums[0] && opts.stay == null) {
      opts.stay = secs(bareNums[0], cfg, 's');
    }
  }
  return { code: foundCode, body, opts };
}

/* ---------- EverWebinar Native Sticky, Offer & Host-Message Bridge ---------- */
function extractRichStickyText(st) {
  if (!st || typeof st === 'string') return String(st || '').trim();
  const elNode = st.el;
  if (!elNode || elNode.nodeType !== 1) return String(st.text || '').trim();
  const walk = node => {
    let acc = '';
    for (const c of node.childNodes) {
      if (c.nodeType === 3) {
        acc += c.nodeValue || '';
      } else if (c.nodeType === 1) {
        const tg = c.tagName.toUpperCase();
        if (tg === 'BR') acc += '\n';
        else if (tg === 'A' && c.href && /^https?:\/\//i.test(c.href)) {
          const lbl = (c.textContent || '').trim();
          const hr = c.href.trim();
          acc += (!lbl || lbl === hr || lbl.replace(/^https?:\/\//i, '') === hr.replace(/^https?:\/\//i, '')) ? hr : `[${lbl}](${hr})`;
        } else {
          acc += walk(c);
          if (/^(?:P|DIV|LI)$/.test(tg)) acc += '\n';
        }
      }
    }
    return acc;
  };
  return walk(elNode).replace(/[ \t]{2,}/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
}

const nativeLatch = {}; // spot -> { sig, code, opts, until, timerSec }
function matchPlanForNative(spot, code, opts, curT) {
  return plan.filter(x => x.spot === spot && x.code === code && (curT <= 2 || (x.at - 5 <= curT && curT < x.to + 5))).pop()
    || plan.find(x => x.spot === spot && x.code === code && String(x.timer || '') === String(opts && opts.timer || ''))
    || null;
}
function syncNativeSources(stickies, offerObj) {
  if (!booted || dead) return;
  const curT = clock() ?? T ?? 0;
  if (isClosedNow(curT)) {
    Object.keys(nativeLatch).forEach(k => delete nativeLatch[k]);
    return;
  }
  const seenSpots = new Set();

  // 1. Stickies (tagged [CODE ...] OR untagged plain sticky -> TOP-RIGHT-MESSAGE-1)
  if (Array.isArray(stickies)) {
    for (const st of stickies) {
      const txt = extractRichStickyText(st);
      if (!txt) continue;
      const parsed = parseTag(txt);
      if (parsed) {
        if (W.RoomKitTags) continue;
        const d = PIECES[parsed.code];
        if (!d) continue;
        if (d.spot === 'panel') {
          const pk = 'st:' + parsed.code + ':' + txt;
          if (!store.get(pk)) { store.set(pk, 1); RoomKit.fire(parsed.code, parsed.opts); }
        } else {
          const sched = matchPlanForNative(d.spot, parsed.code, parsed.opts, curT);
          const effOpts = (sched && parsed.opts.at == null) ? { ...parsed.opts, at: sched.at } : parsed.opts;
          const sig = parsed.code + '|' + JSON.stringify(parsed.opts);
          const tSec = resolveTimerSec(effOpts);
          const curLive = live[d.spot];
          const prevLat = nativeLatch[d.spot];
          seenSpots.add(d.spot);
          nativeLatch[d.spot] = { sig, code: parsed.code, opts: effOpts, until: effOpts.until || Infinity, timerSec: tSec, missingSince: 0 };
          // Seamless handshake: if the exact same piece code is ALREADY live (e.g. mounted 1s earlier by `step()` from `schedule`, or surviving a Vue DOM re-render) and sig/code didn't change to a new piece, adopt in-place with ZERO re-animation!
          const sameScheduledCode = !!(curLive && curLive.code === parsed.code && (!prevLat || prevLat.sig === sig) && String((curLive.item && curLive.item.timer) || '') === String(effOpts.timer || '') && !parsed.opts.text);
          if (curLive && (curLive._natSig === sig || sameScheduledCode)) {
            curLive._natSig = sig;
            curLive._fromNative = true;
            if (effOpts.at != null && curLive.explicitAt == null) curLive.explicitAt = effOpts.at;
            curLive.manual = effOpts.until || (effOpts.stay ? curT + effOpts.stay : Infinity);
          } else {
            if (show(parsed.code, { item: effOpts, fromNative: true })) {
              live[d.spot]._natSig = sig;
              live[d.spot].manual = effOpts.until || (effOpts.stay ? curT + effOpts.stay : Infinity);
            }
          }
        }
      } else if (cfg.nativeStickies !== false) {
        // Untagged EverWebinar sticky -> render cleanly as TOP-RIGHT-MESSAGE-1 unless a scheduled/tagged deadline card owns 'pin'
        const pCur = live.pin;
        if (pCur && pCur.code !== 'TOP-RIGHT-MESSAGE-1' && !pCur._fromPlainSticky) continue;
        const opts = { from: cfg.stickySender || 'Workshop Team', text: txt };
        const sig = 'PLAIN_STICKY|' + txt;
        seenSpots.add('pin');
        nativeLatch.pin = { sig, code: 'TOP-RIGHT-MESSAGE-1', opts, until: Infinity, plain: true, missingSince: 0 };
        if (!pCur || pCur._natSig !== sig) {
          if (show('TOP-RIGHT-MESSAGE-1', { item: opts, fromNative: true })) {
            live.pin._natSig = sig;
            live.pin._fromPlainSticky = true;
            live.pin.manual = Infinity;
          }
        }
      }
    }
  }

  // 2. Native Product Offer (tagged [OFFER-CARD-1] or [OFFER-CARD-DEADLINE-1 15:00])
  if (!W.RoomKitTags && offerObj && (offerObj.headline || offerObj.subtext)) {
    const parsed = parseTag(offerObj.headline) || parseTag(offerObj.subtext);
    if (parsed && PIECES[parsed.code] && PIECES[parsed.code].spot === 'offer') {
      if (offerObj.ctaText && offerObj.ctaText !== 'Get Instant Access' && !parsed.opts.button) parsed.opts.button = offerObj.ctaText;
      const sched = matchPlanForNative('offer', parsed.code, parsed.opts, curT);
      const effOpts = (sched && parsed.opts.at == null) ? { ...parsed.opts, at: sched.at } : parsed.opts;
      const sig = parsed.code + '|' + JSON.stringify(parsed.opts);
      const tSec = resolveTimerSec(effOpts);
      const curOffer = live.offer;
      const prevOfferLat = nativeLatch.offer;
      seenSpots.add('offer');
      nativeLatch.offer = { sig, code: parsed.code, opts: effOpts, until: effOpts.until || Infinity, timerSec: tSec, missingSince: 0 };
      const sameLiveOffer = !!(curOffer && curOffer.code === parsed.code && (!prevOfferLat || prevOfferLat.sig === sig) && String((curOffer.item && curOffer.item.timer) || '') === String(effOpts.timer || ''));
      if (curOffer && (curOffer._natSig === sig || sameLiveOffer)) {
        curOffer._natSig = sig;
        curOffer._fromNative = true;
        curOffer.manual = effOpts.until || (effOpts.stay ? curT + effOpts.stay : Infinity);
      } else {
        if (show(parsed.code, { item: effOpts, fromNative: true })) {
          live.offer._natSig = sig;
          live.offer.manual = effOpts.until || (effOpts.stay ? curT + effOpts.stay : Infinity);
        }
      }
    }
  }

  // 3. Release any native-latched spot whose EverWebinar sticky/offer ended (with a 950ms Vue-transition flicker guard when running on the real live clock so stickies/offers never disappear & re-animate during #app re-renders!)
  const nowMs = Date.now();
  const flickerGraceMs = (syncAt != null || typeof W.__AMPX_TEST_SEC === 'number') ? 0 : 950;
  for (const sp of Object.keys(nativeLatch)) {
    const lat = nativeLatch[sp];
    if (!seenSpots.has(sp)) {
      if (lat.until && isFinite(lat.until) && curT < lat.until) continue;
      if (flickerGraceMs > 0) {
        if (!lat.missingSince) { lat.missingSince = nowMs; continue; }
        if (nowMs - lat.missingSince < flickerGraceMs) continue;
      }
      if (lat.timerSec != null) store.del('bt:' + sp + ':' + lat.code + ':' + lat.timerSec);
      delete nativeLatch[sp];
      if (live[sp] && live[sp]._natSig === lat.sig) {
        const sched = plan.filter(x => x.spot === sp && x.at <= curT && curT < x.to && allowed(x.code)).pop();
        if (sched && sched.code === live[sp].code) {
          live[sp]._natSig = null;
          live[sp].manual = 0;
          live[sp].item = sched;
        } else {
          drop(sp, 'native-ended');
        }
      }
    }
  }
}

function ingestAdminChat(sender, msg, isHist = false) {
  if (!booted || dead || isClosedNow()) return 0;
  const txt = String(msg == null ? '' : msg).trim();
  if (!txt) return 0;
  const parsed = parseTag(txt);
  if (parsed) {
    if (!W.RoomKitTags && !isHist) {
      if (sender && !parsed.opts.from) parsed.opts.from = sender;
      const defStay = PIECES[parsed.code].spot === 'dm' ? (parsed.opts.stay || 90) : parsed.opts.stay;
      RoomKit.fire(parsed.code, { ...parsed.opts, ...(defStay ? { stay: defStay } : {}) });
    }
    return 1; // Consumed tagged command/DM!
  }
  if (cfg.hostMessages === false) return 0;
  if (isHist) return 2; // Swallow historical host messages so they don't flood top-right on late join
  // Untagged host/admin chat message -> render as TOP-RIGHT-MESSAGE-1 unless a higher-priority TOP-RIGHT-DEADLINE-* card is up!
  if (live.pin && live.pin.code !== 'TOP-RIGHT-MESSAGE-1') return 2;
  const holdSec = secs(cfg.hostMessageStay) || 18;
  RoomKit.fire('TOP-RIGHT-MESSAGE-1', {
    from: sender || cfg.hostMessageFrom || 'Workshop Team',
    text: txt,
    stay: holdSec
  });
  return 1;
}

/* ---------- the schedule ---------- */
let plan = [], tickN = 0;
const SELLS = c => !/^(TOP-TAG-STAY|RIGHT-PANEL-(WELCOME|STAY|GUARANTEE|BONUS)|TOP-RIGHT-MESSAGE|BOTTOM-RIGHT-DM-HELLO|CHAT-POP)/.test(c);
const TIMED = c => /DEADLINE|SPOTS|NEW-MEMBERS|JOIN-1|CHAT-POP|EXIT/.test(c);
function readPlan() {
  plan = [];
  (cfg.schedule || []).forEach((s, i) => {
    if (!s || s.off) return;
    const def = PIECES[s.code], at = secs(s.at);
    if (!def) return once('schedule line ' + (i + 1) + ': unknown code ' + s.code);
    if (at == null) return once('schedule line ' + (i + 1) + ': the time "' + s.at + '" could not be read');
    if (def.swap && s.auto !== false && +s.code.slice(-1) !== (PJ.ticket ? 2 : 1) && cfg.schedule.some(x => x !== s && !x.off && x.code.slice(0, -1) === s.code.slice(0, -1))) return;
    const shot = def.spot === 'panel' || def.spot === 'chat';
    const to = shot ? null : s.until != null ? secs(s.until) : s.for != null ? at + secs(s.for) : CLOSE();
    plan.push({ ...s, i, at, to: to == null ? Infinity : to, spot: def.spot, shot });
  });
  plan.sort((a, b) => a.at - b.at || a.i - b.i);
}
const queueHas = spot => plan.some(s => s.spot === spot && T != null && s.at <= T && T < s.to);
const replay = () => { const r = cfg.replay; return typeof r === 'function' ? !!guard(r, 'replay') : !!r; };
const allowed = c => !(bought && SELLS(c)) && !(replay() && TIMED(c));
function nextPanel() {
  if (live.panel || !queue.length || D.hidden) return;
  const q = queue.shift();
  if (T != null && q.at != null && T - q.at > (cfg.panelWait || 25)) return nextPanel();
  show(q.code, { item: q, stay: q.stay });
}

function syncDynamicAttendeeName() {
  // Automatically pick up attendee first name if #zm-app or EverWebinar populates it after boot!
  if (TKN.name) return;
  const cand = cleanName(me());
  if (cand && cand !== TKN.name) {
    cfg.attendee = { ...(cfg.attendee || {}), firstName: cand };
    applySettings(cfg, base);
    Object.values(live).forEach(p => { p.still = true; guard(() => build(p), p.code); });
  }
}

function step() {
  if (dead) return;
  syncDynamicAttendeeName();
  const t = clock();
  if (closedLatched && t == null) {
    Object.keys(nativeLatch).forEach(k => delete nativeLatch[k]);
    Object.keys(live).forEach(s => { if (s !== 'exit') drop(s, 'closed', true); });
    queue.length = 0;
    away.length = 0;
    return;
  }
  if (t == null) {
    // Even if video hasn't started yet, tick any manually-fired custom countdown timers!
    Object.values(live).forEach(p => {
      const stg = (p.spot === 'button' && hasZm() && !phone()) ? ensureZmTopBtnHost().firstElementChild : stage(p.hn);
      clocks(stg, p);
    });
    if (tickN++ > 20) once('no video time found. Check room.video or set clock.read');
    return;
  }
  const jump = prevT == null || t < prevT - 2 || t - prevT > 8;
  T = t;
  if (isClosedNow(t)) {
    Object.keys(nativeLatch).forEach(k => delete nativeLatch[k]);
    Object.keys(live).forEach(s => { if (s !== 'exit') drop(s, 'closed', true); });
    queue.length = 0;
    away.length = 0;
    prevT = t;
    if (!step.closed) { step.closed = 1; emit('close', {}); }
    return;
  }
  step.closed = 0;
  if (live.panel && live.panel.bornT != null && (t >= live.panel.bornT + live.panel.stay + 0.5 || t < live.panel.bornT - 3)) {
    drop('panel', 'done', jump);
  }

  ['tag', 'button', 'above', 'below', 'offer', 'pin', 'dm'].forEach(spot => {
    const s = plan.filter(x => x.spot === spot && x.at <= t && t < x.to && allowed(x.code)).pop();
    const p = live[spot];
    if (p && p.manual) {
      if (t < p.manual) {
        // Allow a scheduled TOP-RIGHT-DEADLINE-* card to supersede a plain sticky/host message on 'pin'!
        if (!(spot === 'pin' && p.code === 'TOP-RIGHT-MESSAGE-1' && s && s.code !== 'TOP-RIGHT-MESSAGE-1')) return;
      } else if (!s) {
        drop(spot, 'manual-done');
        return;
      }
    }
    if (s && (!p || p.item !== s)) {
      if (s._no === s.at && !jump) return;
      if (!show(s.code, { item: s, quiet: t - s.at > 8 })) s._no = s.at;
    } else if (!s && p && !p.manual) {
      drop(spot, 'time');
    }
  });

  plan.forEach(s => {
    if (!s.shot || !allowed(s.code)) return;
    const key = 'p' + s.code + '@' + s.at;
    if (s.at <= t && t - s.at < 8 && (prevT == null || jump || prevT < s.at) && !store.get(key)) {
      store.set(key, 1);
      if (D.hidden) { missed(s); return; }
      live.panel ? queue.push(s) : show(s.code, { item: s });
    } else if (jump && s.at <= t && !store.get(key) && t - s.at < 600 && s.catchUp) {
      store.set(key, 1);
      live.panel ? queue.push(s) : show(s.code, { item: s });
    }
  });

  plan.forEach(s => { const d = s.at - t; if (d > -5 && d < (cfg.loadAhead || 90)) preload(s.code); });
  const ex = cfg.exitPop && secs(cfg.exitPop.from);
  if (ex != null && ex - t < 90) preload('EXIT-POP-1');

  Object.values(live).forEach(p => {
    const stg = (p.spot === 'button' && hasZm() && !phone()) ? ensureZmTopBtnHost().firstElementChild : stage(p.hn);
    clocks(stg, p);
  });
  if (exitOn('button') && !exitOn.was) { exitOn.was = true; exitState.next = 0; emit('exit-takeover', {}); }
  prevT = t;
}

const away = [];
const missed = s => { if (s.catchUp) { away.length = 0; away.push(s); } };
function beat() {
  clearTimeout(tickId);
  if (dead) return;
  guard(step, 'schedule');
  guard(watch, 'room watch');
  tickId = setTimeout(beat, D.hidden ? 1000 : 1000 - (Date.now() % 1000) || 1000);
}

/* ---------- the room changes under us ---------- */
let rz = 0; const sizes = {};
function watch() {
  Object.values(live).forEach(p => {
    const h = (p.spot === 'button' && hasZm() && !phone()) ? ensureZmTopBtnHost() : hosts[p.hn];
    if (!h || !h.isConnected) {
      if (place(p.hn)) { p.still = true; guard(() => build(p), p.code); }
      return;
    }
    if (p.hn !== 'exit') {
      place(p.hn);
      const a = h.parentNode;
      if (!a) return;
      const k = p.hn + ':' + a.clientWidth + 'x' + (p.hn === 'panel' ? a.clientHeight : 0) + (h._b && !phone() && !hasZm() ? ':' + JSON.stringify(band(p.hn)) : '') + phone() + ':' + isShortLandscape();
      if (sizes[p.hn] && sizes[p.hn] !== k) relayout(p);
      sizes[p.hn] = k;
    }
  });
}

function relayout(p) {
  if ((p.hn === 'above' || p.hn === 'below') && hasZm()) {
    const h = hosts[p.hn];
    if (isShortLandscape()) {
      if (h) { h._land = true; h.hidden = true; css1(h, { height: '0px' }); notifyZmLayout(); }
      return;
    }
    if (h && h._land) {
      h._land = false;
      h.hidden = false;
      p.still = true;
      guard(() => build(p), p.code);
      return;
    }
  }
  place(p.hn);
  const was = p.m, z = size(p.hn);
  if (!z) return;
  if (z.m !== was) {
    p.still = true;
    const t0 = p.born;
    guard(() => build(p), p.code);
    if (p.spot === 'panel') {
      p.timers.push(setTimeout(() => alive(p) && drop('panel', 'done'), Math.max(1500, p.stay * 1000 - (performance.now() - t0))));
    }
  } else {
    refit(p);
  }
}
const onSize = () => {
  cancelAnimationFrame(rz);
  rz = requestAnimationFrame(() => {
    Object.values(live).forEach(p => guard(() => { place(p.hn); relayout(p); }, 'resize'));
    Object.keys(sizes).forEach(k => delete sizes[k]);
    notifyZmLayout();
  });
};

/* ---------- leaving ---------- */
const exitState = { next: 0, how: '', focus: null };
const exitMouseOn = () => {
  const x = cfg.exitPop;
  if (!x || x.off || T == null) return false;
  const f = secs(x.from), u = x.until ? secs(x.until) : CLOSE();
  return T >= f && (u == null || T < u) && !bought && !replay();
};
const exitButtonOn = () => {
  const x = cfg.exitPop;
  if (!x || x.off || T == null) return false;
  const f = secs(x.from);
  return T >= f;
};
const exitOn = how => (how === 'button' ? exitButtonOn() : exitMouseOn());
function tryExit(how) {
  const isBtn = how === 'button';
  if (!exitOn(how)) return false;
  if (live.exit) return isBtn;
  // Cooldown ONLY applies to passive top-of-viewport mouseout — NEVER to clicking the Leave button!
  if (!isBtn && Date.now() < exitState.next) return false;
  // Don't pop passive mouseout over Join Audio screen if user hasn't joined audio yet!
  const jModal = D.getElementById('zm-mjoin');
  if (!isBtn && jModal && jModal.classList.contains('on')) return false;
  // Dismiss any legacy #zm-mexit modal if open
  const oldExit = D.getElementById('zm-mexit');
  if (oldExit) oldExit.classList.remove('on');
  exitState.how = how;
  exitState.focus = D.activeElement;
  const ok = show('EXIT-POP-1', { force: isBtn });
  if (ok) {
    const b = stage('exit').querySelector('.kw19');
    b && guard(() => b.focus({ preventScroll: true }), 'focus');
    emit('exit-open', { how });
  }
  return ok;
}
function exitAnswer(v) {
  drop('exit', v, true);
  exitState.next = Date.now() + (secs(cfg.exitPop && cfg.exitPop.every) || 300) * 1000;
  emit('exit-' + v, {});
  guard(() => exitState.focus && exitState.focus.focus && exitState.focus.focus({ preventScroll: true }), 'focus');
  if (v === 'leave') {
    const f = cfg.exitPop && cfg.exitPop.onLeave;
    if (typeof f === 'function') return guard(f, 'onLeave');
    if (typeof W.__ZM_PERFORM_LEAVE === 'function') return guard(W.__ZM_PERFORM_LEAVE, 'zmPerformLeave');
    if (exitState.how === 'button') {
      pass = true;
      const l = ANCHOR.leave();
      l && l.click();
      setTimeout(() => { pass = false; }, 80);
    }
  } else {
    if (typeof W.__ZM_RESUME_PLAYBACK === 'function') guard(W.__ZM_RESUME_PLAYBACK, 'zmResume');
    const vid = video();
    if (vid && vid.paused && !vid.ended) guard(() => { const pr = vid.play(); pr && pr.catch && pr.catch(NOOP); }, 'vidResume');
  }
}
let pass = false, suppressBackdropClickUntil = 0;
function listen() {
  D.addEventListener('mouseout', e => {
    if (!e.relatedTarget && e.clientY <= 4 && e.clientX > 0 && e.clientX < W.innerWidth) tryExit('mouse');
  });
  const onExitBackdropDown = e => {
    if (!live.exit) return;
    if (e.type === 'mousedown' && e.button && e.button !== 0) return;
    if (e.type === 'pointerdown' && e.pointerType === 'mouse' && e.button && e.button !== 0) return;
    const l = cfg.exitPop && ANCHOR.leave();
    if (l && l.contains(e.target)) return;
    const bx = hosts.exit && hosts.exit.querySelector('.bx');
    if (bx && !bx.contains(e.target)) {
      suppressBackdropClickUntil = Date.now() + 420;
      e.preventDefault();
      e.stopImmediatePropagation();
      exitAnswer('keep');
    }
  };
  if (W.PointerEvent) D.addEventListener('pointerdown', onExitBackdropDown, true);
  else D.addEventListener('mousedown', onExitBackdropDown, true);
  D.addEventListener('click', e => {
    if (Date.now() < suppressBackdropClickUntil) {
      suppressBackdropClickUntil = 0;
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    if (pass) return;
    const l = cfg.exitPop && ANCHOR.leave();
    if (l && l.contains(e.target)) {
      if (tryExit('button')) {
        e.preventDefault();
        e.stopImmediatePropagation();
        return;
      }
    }
    if (live.exit) {
      const bx = hosts.exit && hosts.exit.querySelector('.bx');
      if (bx && !bx.contains(e.target)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        exitAnswer('keep');
        return;
      }
    }
    const a = e.target.closest && e.target.closest('.rk a[data-rk-code]');
    if (a && a.getAttribute('href') !== '#') {
      if (!a.classList.contains('rk-lnk') || a.href === LINK()) {
        if (typeof W.__ZM_MARK_CTA_CLICK === 'function') guard(W.__ZM_MARK_CTA_CLICK, 'zmCta');
      }
      emit('click', { code: a.dataset.rkCode, url: a.href, time: T });
      return;
    }
    const box = e.target.closest && e.target.closest('.rk .rk-cta-box');
    if (box && !(e.target.closest && e.target.closest('a,button,[role="button"]'))) {
      const sel = W.getSelection ? String(W.getSelection()) : '';
      if (sel && sel.trim().length > 0) return;
      const innerCta = box.querySelector('a.fb[href], a.B[href], a.spl[href], a.nb14[href], a.lk11[href], a.bp[href], a.gz3[href], a.spl3[href]');
      const url = (innerCta && innerCta.getAttribute('href') !== '#' ? innerCta.href : '') || LINK();
      if (url && url !== '#') {
        if (innerCta && innerCta.getAttribute('href') !== '#') {
          innerCta.click();
        } else {
          const tmp = D.createElement('a');
          tmp.href = url;
          tmp.target = '_blank';
          tmp.rel = 'noopener';
          D.body.appendChild(tmp);
          tmp.click();
          tmp.remove();
          if (typeof W.__ZM_MARK_CTA_CLICK === 'function') guard(W.__ZM_MARK_CTA_CLICK, 'zmCtaBox');
          emit('click', { code: box.dataset.rkCode || '', url, time: T });
        }
      }
    }
  }, true);
  D.addEventListener('keydown', e => {
    if (!live.exit) return;
    const s = stage('exit');
    if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); exitAnswer('keep'); }
    else if (e.key === 'Tab') {
      const f = [...s.querySelectorAll('.kw19,.xlv')], i = f.indexOf(D.activeElement);
      if (f.length) { e.preventDefault(); f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus(); }
    } else if ((e.key === 'Enter' || e.key === ' ') && s.contains(D.activeElement)) {
      e.preventDefault(); D.activeElement.click();
    }
  }, true);
  D.addEventListener('visibilitychange', () => {
    if (D.hidden) return;
    beat();
    setTimeout(() => {
      const s = away.shift();
      if (s && T != null && T - s.at < 600 && allowed(s.code)) live.panel ? queue.push(s) : show(s.code, { item: s });
      else nextPanel();
    }, 700);
  });
  W.addEventListener('resize', onSize);
  W.addEventListener('orientationchange', onSize);
  if (W.visualViewport) W.visualViewport.addEventListener('resize', onSize);
  if (W.ResizeObserver) {
    const r = new ResizeObserver(onSize), seen = new Set();
    listen.obs = () => [ANCHOR.side(), ANCHOR.main(), ANCHOR.stage()].forEach(e => { if (e && !seen.has(e)) { seen.add(e); r.observe(e); } });
    listen.obs();
  }
}

/* ---------- chat: joined pops and codes typed as a tag ---------- */
let mo = null, moL = null;
function chatWatch() {
  const L = ANCHOR.list();
  if (!L || L === moL || !W.MutationObserver) return;
  moL = L;
  mo && mo.disconnect();
  L.addEventListener('scroll', () => { L._rkBottom = L.scrollHeight - L.scrollTop - L.clientHeight < 52; }, { passive: true });
  [...L.children].forEach(r => row(r, true));
  mo = new MutationObserver(l => l.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && guard(() => row(n, false), 'chat row'))));
  mo.observe(L, { childList: true, subtree: true });
}
const strip = (r, re) => {
  const w = D.createTreeWalker(r, 4); let t;
  while ((t = w.nextNode())) {
    re.lastIndex = 0;
    if (re.test(t.data)) { re.lastIndex = 0; t.data = t.data.replace(re, '').replace(/\s{2,}/g, ' ').trim(); }
  }
};
function row(r, old) {
  if (!r || r.id === 'zm-cempty' || r.closest('.rk') || r._rk) return;
  const tx = r.textContent || '';
  const parsed = cfg.chatCodes !== false ? parseTag(tx) : null;
  if (parsed) {
    r._rk = 1;
    r.style.display = 'none';
    if (!old && !r.dataset.zmHist && !isClosedNow()) RoomKit.fire(parsed.code, parsed.opts);
    return;
  }
  const j = cfg.joins;
  if (!j || j.off) return;
  const preFlagged = r.dataset && r.dataset.rkJoin === '1';
  const tag = j.tag || '[IN]';
  const hasTag = tag && tx.toUpperCase().includes(tag.toUpperCase());
  if (!preFlagged && !hasTag) return;
  r = j.row ? r.closest(j.row) || r.querySelector(j.row) || r : r;
  if (r._rk) return;
  r._rk = 1;
  if (hasTag) strip(r, new RegExp('\\s*' + tag.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'));
  const isHistorical = old || (r.dataset && r.dataset.zmHist === '1');
  if (!isHistorical && !replay() && !isClosedNow()) {
    const waitMs = (j.wait == null ? 0.05 : +j.wait) * 1000;
    setTimeout(() => guard(() => join(r), 'joined pop'), waitMs);
  }
}
function join(r, d) {
  if (!r || !r.isConnected) return false;
  const j = cfg.joins || {};
  const q = (s, f) => { const e = s && r.querySelector(s); return (e ? e.textContent : f || '').trim(); };
  const esc = s => String(s).replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
  let name = d && d.name, text = d && d.text;
  if (!name && r.dataset && r.dataset.zmSender) name = r.dataset.zmSender;
  if (!text && r.dataset && r.dataset.zmMsg) text = r.dataset.zmMsg;
  if (!name || !text) {
    const lines = [...r.querySelectorAll('*')]
      .filter(e => !e.children.length && e.textContent.trim() && e.textContent.trim() !== 'to Everyone')
      .map(e => e.textContent.trim());
    // In #zm-cscr rows, lines[0] is avatar initials (2 chars), lines[1] is sender name, lines[last] is message text
    const guessName = (lines.length >= 3 && /^[A-Z0-9]{1,2}$/.test(lines[0])) ? lines[1] : lines[0];
    name = name || q(j.name, guessName);
    text = text || q(j.text, lines[lines.length - 1]);
  }
  if (!name || !text) {
    once('joined pop: the name or text was not found in the chat row. Set joins.name and joins.text.');
    return false;
  }
  const origAv = hasZm() ? r.querySelector('.zm-av') : null;
  const origColor = origAv ? getComputedStyle(origAv).backgroundColor : '';
  const origIni = origAv ? (origAv.textContent || '').trim() : '';
  const h = D.createElement('div');
  h.className = 'rk rk-chat' + (still ? ' rk-still' : '');
  h.innerHTML = '<div class="rk-stage"><div data-s="chat"></div></div>';
  paint(h);
  const L = ANCHOR.list(), atEnd = !L || L._rkBottom !== false;
  [...r.children].forEach(c => { c.style.display = 'none'; c.setAttribute('aria-hidden', 'true'); });
  const inZm = hasZm();
  if (inZm) {
    r.dataset.rkJoin = '1';
    r.style.margin = '-4px -8px';
    r.style.padding = '0';
    r.style.maxWidth = 'none';
    r.style.background = 'none';
    r.style.border = '0';
    r.style.boxShadow = 'none';
  }
  r.appendChild(h);
  const rCs = getComputedStyle(r);
  const w = Math.max(160, h.parentNode.clientWidth - ((parseFloat(rCs.paddingLeft) || 0) + (parseFloat(rCs.paddingRight) || 0)));
  const k = inZm ? 1 : Math.min(1.2, Math.max(.62, w / (phone() ? 366 : 335))), s = h.firstElementChild;
  if (inZm) css1(s, { position: 'relative', width: '100%', transform: 'none' });
  else css1(s, { width: w / k + 'px', transform: `scale(${k})` });
  let sky;
  const a = {
    mobile: phone(), still,
    slot: () => s.firstElementChild,
    origin: () => ({ x: 52, y: 16 }),
    sky: () => {
      const b = h.getBoundingClientRect();
      sky = D.createElement('div');
      sky.className = 'rk rk-sky';
      css1(sky, { left: b.left + 'px', top: b.top + 'px', width: b.width / k + 'px', height: b.height / k + 'px', transform: `scale(${k})` });
      D.body.appendChild(sky);
      setTimeout(() => sky.remove(), 6000);
      return sky;
    }
  };
  const colors = ['#c2570c', '#0284c7', '#0f9488', '#7c3aed', '#2563eb', '#db2777'];
  const run = PIECES['CHAT-POP-1'].run;
  let lateBurst = null;
  const real = a.sky;
  a.sky = () => { lateBurst = lateBurst || D.createElement('div'); return lateBurst; };
  run(a, {
    name: esc(name),
    text: esc(text),
    initials: esc(origIni || name.split(/\s+/).map(x => x[0]).join('').slice(0, 2).toUpperCase()),
    color: (origColor && origColor !== 'rgba(0, 0, 0, 0)') ? origColor : colors[name.length % 6]
  });
  if (inZm) css1(h, { width: '100%', height: 'auto' });
  else css1(h, { height: s.offsetHeight * k + 'px' });
  if (hasZm()) notifyZmLayout();
  else if (L && atEnd) L.scrollTop = L.scrollHeight;
  if (lateBurst) { const z = real(); z.innerHTML = lateBurst.innerHTML; }
  if (!still) playSfx('tada');
  emit('show', { code: 'CHAT-POP-1', time: T });
  return true;
}

/* ---------- start (instant non-blocking font readiness + LTE resilience) ---------- */
function loadCss(u) {
  const inline = D.getElementById('rk-inline-css');
  if (inline) {
    const ready = Promise.resolve();
    ready.ready = true;
    warmFonts();
    return ready;
  }
  const ready = new Promise(ok => {
    const existing = [...D.querySelectorAll('link[rel="stylesheet"]')].find(l => (l.getAttribute('href') || '').includes('room-kit.css'));
    if (existing && existing.sheet) {
      ready.ready = true;
      warmFonts();
      ok();
      return;
    }
    const l = D.createElement('link');
    l.rel = 'stylesheet';
    l.href = u;
    const go = () => {
      // Never block early pieces up to 4s on slow LTE font fetch; mark CSS ready immediately and auto-refit when fonts finish!
      ready.ready = true;
      warmFonts();
      ok();
    };
    l.onload = go;
    l.onerror = () => { dead = true; once('style sheet did not load. The room is left as it was.'); };
    D.head.appendChild(l);
  });
  return ready;
}

function warmFonts() {
  if (!D.fonts || !D.fonts.load) return;
  Promise.all(['900 40px RKArchivo', '700 16px RKInter'].map(f => D.fonts.load(f)))
    .then(() => { if (!dead) onSize(); })
    .catch(NOOP);
}

const DEF = { room: {}, clock: {}, host: {}, offer: {}, brand: {}, attendee: {} };
const me = () => guard(() => {
  const qM = /[?&](?:ampx_name|first_name|fname|name)=([^&#]+)/i.exec(W.location.search || '');
  if (qM) {
    const qn = decodeURIComponent(qM[1].replace(/\+/g, ' '));
    if (cleanName(qn)) return qn;
  }
  const lc = W.localConfiguration;
  const m = lc && (lc.me || lc.attendee || lc.user);
  if (m && (m.first_name || m.firstName || m.name)) return m.first_name || m.firstName || m.name;
  const appEl = D.getElementById('app');
  const vx = (appEl && appEl.__vue__ && appEl.__vue__.$store && appEl.__vue__.$store.state) ||
             (appEl && appEl.__vue_app__ && appEl.__vue_app__.config && appEl.__vue_app__.config.globalProperties && appEl.__vue_app__.config.globalProperties.$store && appEl.__vue_app__.config.globalProperties.$store.state);
  const u = vx && (vx.user || vx.attendee);
  if (u && (u.first_name || u.firstName || u.name)) return u.first_name || u.firstName || u.name;
  if (typeof W.__ZM_GET_VIEWER_NAME === 'function') {
    const zn = W.__ZM_GET_VIEWER_NAME();
    if (zn) return zn;
  }
  return '';
}, 'name') || '';

const computeStill = () => cfg.motion === false || !!(cfg.motion !== 'always' && cfg.motion !== true && W.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches);
const RoomKit = {
  version: VERSION,
  codes: () => Object.keys(PIECES),
  log,
  parseTag,
  ingestSources: syncNativeSources,
  ingestAdminChat,
  isExitActive: how => exitOn(how),
  openExit: (how = 'button') => tryExit(how),
  sfx: {
    play: playSfx,
    stats: () => ({ ...sfxStats, buffers: Object.keys(sfxBufs), rawLoaded: Object.keys(sfxRaw) }),
    resetCooldown: () => { sfxStats.lastDingAt = 0; sfxStats.lastTadaAt = 0; }
  },
  init(c) {
    if (booted) return RoomKit;
    if (/[?&]roomkit=off\b/i.test(location.search) || !c || c.enabled === false) return RoomKit;
    booted = true;
    guard(() => {
      cfg = { ...DEF, ...c };
      for (const k in DEF) cfg[k] = { ...DEF[k], ...(c[k] || {}) };
      const a = cfg.attendee.firstName;
      cfg.attendee = { ...cfg.attendee, firstName: cleanName(typeof a === 'function' ? guard(a, 'attendee.firstName') : a) || cleanName(me()) };
      base = cfg.assets != null && cfg.assets !== '' ? cfg.assets : (base || '');
      if (base && !/\/$/.test(base)) base += '/';
      backupBase = cfg.backupAssets || '';
      if (backupBase && !/\/$/.test(backupBase)) backupBase += '/';
      applySettings(cfg, base);
      warmCoreImages();
      warmSfx();
      still = computeStill();
      const n = navigator.connection;
      slow = !!(n && (n.saveData || /2g/.test(n.effectiveType || '')));
      css = loadCss(base + 'room-kit.css?v=' + VERSION);
      readPlan();
      listen();
      const go = () => { chatWatch(); listen.obs && listen.obs(); };
      go();
      let q = 0;
      new MutationObserver(() => { if (!q) q = setTimeout(() => { q = 0; guard(go, 'room watch'); }, 500); }).observe(D.body, { childList: true, subtree: true });
      setTimeout(() => {
        if (!dead) [PJ.ticket ? 'TOP-TAG-STAY-2' : 'TOP-TAG-STAY-1', PJ.ticket ? 'RIGHT-PANEL-STAY-2' : 'RIGHT-PANEL-STAY-1', 'RIGHT-PANEL-WELCOME-1', 'BELOW-BANNER-DEADLINE-1'].forEach(preload);
      }, 1800);
      if (css.ready) beat(); else css.then(beat);
    }, 'start');
    return RoomKit;
  },
  /* Show a piece now, whatever the time is. Supports stay, timer/countdown, spots, spotsLeft, text, from, button! */
  fire(code, o = {}) {
    if (typeof o === 'number') o = { stay: o };
    else if (typeof o === 'string') { const pt = parseTag(`[${code} ${o}]`); o = pt ? pt.opts : {}; }
    const parsedInline = !PIECES[code] ? parseTag(code) : null;
    if (parsedInline) { code = parsedInline.code; o = { ...parsedInline.opts, ...o }; }
    const d = PIECES[code];
    if (!d || !booted) return false;
    if (T == null) T = clock() ?? 0;
    const go = () => {
      if (d.spot === 'exit') return show(code, { item: o });
      if (d.spot === 'panel') {
        if (live.panel && !o.now) { queue.push({ code, at: T, ...o }); return true; }
        return show(code, { item: o, stay: secs(o.stay) || secs(o.for) });
      }
      if (d.spot === 'above' && performance.now() - rightAt < 5000 && !o.now && o.stay !== 86400) { setTimeout(go, 5200); return true; }
      const wasUp = live[d.spot];
      const ok = show(code, { item: o, fromNative: o._fromTags === true });
      if (ok && waiting[d.spot] && live.panel) {
        const f0 = waiting[d.spot].f;
        waiting[d.spot].f = () => {
          if (f0() && live[d.spot]) {
            const s = secs(o.stay) || secs(o.for) || 30, p = live[d.spot];
            p.manual = o.until != null ? secs(o.until) : (T + s);
            if (clock() == null && isFinite(s)) p.timers.push(setTimeout(() => alive(p) && drop(p.spot, 'done'), Math.min(s, 2e6) * 1000));
          }
        };
        return ok;
      }
      if (ok && live[d.spot]) {
        const s = secs(o.stay) || secs(o.for) || 30;
        live[d.spot].manual = o.until != null ? secs(o.until) : (T + s);
        const p = live[d.spot];
        if (clock() == null && isFinite(s)) p.timers.push(setTimeout(() => alive(p) && drop(p.spot, 'done'), s * 1000));
      }
      return ok;
    };
    if (!css.ready) { css.then(go); return true; }
    return go();
  },
  hide(x) {
    const s = PIECES[x] ? PIECES[x].spot : x;
    if (s) {
      if (waiting[s] && (waiting[s].code === x || s === x)) delete waiting[s];
      if (PIECES[x] && live[s] && live[s].code !== x) return;
      drop(s, 'hidden', true);
    } else {
      Object.keys(waiting).forEach(k => delete waiting[k]);
      Object.keys(live).forEach(k => drop(k, 'hidden', true));
    }
  },
  sync(sec) {
    const target = sec == null ? null : secs(sec);
    syncAt = target == null ? null : [target, Date.now()];
    const c = CLOSE();
    if (target == null || c == null || target < c) {
      closedLatched = false;
      step.closed = 0;
    }
    guard(step, 'schedule');
  },
  join,
  preload,
  purchased(v = true) {
    bought = !!v;
    if (bought) Object.values(live).forEach(p => SELLS(p.code) && drop(p.spot, 'purchased'));
  },
  set(patch) {
    const m = (a, b) => {
      for (const k in b) a[k] = b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) ? m({ ...(a[k] || {}) }, b[k]) : b[k];
      return a;
    };
    m(cfg, patch);
    if (patch && patch.attendee && 'firstName' in patch.attendee) {
      cfg.attendee.firstName = cleanName(patch.attendee.firstName);
    }
    if (patch && patch.backupAssets != null) {
      backupBase = patch.backupAssets || '';
      if (backupBase && !/\/$/.test(backupBase)) backupBase += '/';
    }
    applySettings(cfg, base);
    warmCoreImages();
    warmSfx();
    still = computeStill();
    readPlan();
    const curAfterSet = clock() ?? T, cAfterSet = CLOSE();
    if (cAfterSet == null || (curAfterSet != null && curAfterSet < cAfterSet)) {
      closedLatched = false;
      step.closed = 0;
    }
    Object.values(hosts).forEach(paint);
    paint(zmTopBtnHost);
    Object.values(live).forEach(p => { p.still = true; guard(() => build(p), p.code); });
  },
  now: () => ({
    time: T,
    left: left(),
    showing: Object.fromEntries(Object.entries(live).filter(([, p]) => !(hosts[p.hn] && hosts[p.hn]._aside)).map(([k, p]) => [k, p.code])),
    aside: Object.fromEntries(Object.entries(live).filter(([, p]) => !!(hosts[p.hn] && hosts[p.hn]._aside)).map(([k, p]) => [k, p.code]))
  }),
  activeVideos: () => activePanelVideos.filter(v => v.isConnected).length,
  destroy() {
    Object.keys(live).forEach(s => drop(s, 'off', true));
    releasePanelVideos();
    dead = true;
    clearTimeout(tickId);
    mo && mo.disconnect();
    Object.values(hosts).forEach(h => h.remove());
    if (zmTopBtnHost) zmTopBtnHost.remove();
  },
  /* Type RoomKit.check() in the browser console, inside the real room. */
  check() {
    const o = [], add = (what, ok, note) => o.push({ what, ok: ok ? 'OK' : 'FIX', note });
    const V = {
      'Top row (room.top)': ANCHOR.top(),
      'Video (room.video)': stageEl(),
      'Right column (room.side)': ANCHOR.side(),
      'Chat list (room.chat)': ANCHOR.list(),
      'Leave button (room.leave)': ANCHOR.leave()
    };
    for (const k in V) {
      const e = V[k], r = e && e.getBoundingClientRect();
      add(k, vis(e), e ? `${e.tagName.toLowerCase()}${e.id ? '#' + e.id : ''}${typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : ''}, ${Math.round(r.width)} x ${Math.round(r.height)}` : 'not found, set the selector');
    }
    if (!phone()) {
      ['above', 'below'].forEach(n => {
        const had = hosts[n] && hosts[n].isConnected;
        if (place(n)) {
          const b = band(n);
          add('Space ' + n + ' the video', b && b.free >= 52, b ? Math.round(b.free) + 'px free, 52px is the least a banner needs' : '');
        }
        if (!had && !live[n]) hosts[n] && (hosts[n].hidden = true);
      });
    }
    const L = ANCHOR.list(), S = ANCHOR.side();
    add('Chat list is inside the right column', !!(L && S && S.contains(L)), '');
    const t = clock();
    add('Webinar time', t != null, t != null ? ms3(t) + '. Compare with the real minute of the webinar' : 'no time found, use clock.read');
    add('Open and close times', OPEN() != null && CLOSE() != null && CLOSE() > OPEN(), ms3(OPEN()) + ' to ' + ms3(CLOSE()));
    add('Buy link', LINK() !== '#', LINK());
    add('First name', true, TKN.name || 'none. Every line still reads right without one');
    const fontOk = !D.fonts || (typeof D.fonts.check === 'function' && D.fonts.check('900 16px RKArchivo', 'A')) || [...D.fonts].some(f => /RKArchivo/i.test(f.family) && f.status === 'loaded');
    add('Style sheet and fonts', !!(css && css.ready && fontOk), '');
    ['program', 'workshop', 'discount', 'days', 'bonuses', 'host'].forEach(k => add('Setting: ' + k, !!PJ[k], String(PJ[k])));
    if (!PJ.spots) add('Spots panels', true, 'off until offer.spots is your real count');
    plan.forEach((a, i) => {
      const b = plan.find((x, j) => j > i && x.spot === a.spot && !x.shot && x.at < a.to && a.to !== CLOSE());
      if (b && !a.shot) add('Schedule: ' + a.code, true, 'replaced early by ' + b.code + ' at ' + ms3(b.at));
    });
    [...warned].forEach(w => add('Note', true, w));
    console.table ? console.table(o) : 0;
    return o;
  }
};
const ms3 = s => s == null ? 'not set' : [s / 3600 | 0, s / 60 % 60 | 0, s % 60 | 0].map((x, i) => i ? String(x).padStart(2, '0') : x).join(':');
{ const s = D.currentScript; if (s && s.src) base = s.src.replace(/[^/]*$/, ''); }
W.RoomKit = RoomKit;
if (W.ROOM_KIT_SETTINGS) RoomKit.init(W.ROOM_KIT_SETTINGS);

  return { RoomKit };
})();
