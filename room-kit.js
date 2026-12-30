/* Room Kit 3.3.0 */
var __rk = (() => {
  "use strict";
  // src/core.js
/* ROOM KIT / core.js : settings, tokens, clock text, precision text fitting */
const VERSION = '3.3.0';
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

/* The buy link. Read fresh on every render so tracking/attribution parameters (UTMs, fbclid, gclid, hyros, etc.) carry through cleanly. */
const ATTR_PARAM_RE = /^(?:utm_[a-z0-9_]+|fbclid|gclid|wbraid|gbraid|ttclid|msclkid|twclid|li_fat_id|epik|sccid|fbc|fbp|hyros_[a-z0-9_]+|h_ad_id|ad_id|adset_id|campaign_id|placement|site_source_name|el|aid|aff|affiliate|ref|source|subid|tid|cid|mc_cid|mc_eid)$/i;
const decorateUrl = rawUrl => {
  const raw = String(rawUrl || '').trim();
  if (!/^https?:\/\//i.test(raw)) return '#';
  let out = raw;
  try {
    const qs = typeof window !== 'undefined' && window.location ? window.location.search : '';
    if (qs && qs.length > 1) {
      const src = new URLSearchParams(qs);
      const u = new URL(raw);
      let added = false;
      src.forEach((val, key) => {
        if (val && ATTR_PARAM_RE.test(key) && !u.searchParams.has(key)) {
          u.searchParams.set(key, val);
          added = true;
        }
      });
      if (added) out = u.toString();
    }
  } catch (_) {}
  return out.replace(/"/g, '%22');
};
const LINK = () => {
  const l = CFG.link, raw = String((typeof l === 'function' ? l() : l) || '');
  return decorateUrl(raw);
};
const LINKTEXT = () => {
  const o = CFG.offer || {};
  return clean(o.linkText) || LINK().replace(/^https?:\/\/(www\.)?/, '').replace(/[?#].*$/, '').replace(/\/$/, '');
};
const asset = p => !p ? '' : (/^(https?:|data:|blob:|\/)/.test(p) ? p : BASE + p);
const A = n => asset('assets/img/' + n + '.webp');
const ms = s => {
  s = Math.max(0, Math.floor(s) | 0);
  const p = n => String(n).padStart(2, '0');
  if (s >= 3600) return (s / 3600 | 0) + ':' + p((s % 3600) / 60 | 0) + ':' + p(s % 60);
  return p(s / 60 | 0) + ':' + p(s % 60);
};
const RD = (i, k) => { const v = Math.sin((i + 1) * k) * 1e4; return v - Math.floor(v); };

/* Biggest size that fits w x h. Uses actual horizontal padding and fast stretch probing to minimize forced reflows. */
const ALL_STRETCHES = [62, 68, 75, 82, 84, 90, 100, 112, 125];
let NARROW = 62;
const letters = v => { NARROW = v; };
const FIT = (el, w, h) => {
  if (!el || w <= 0 || h <= 0) return h || 12;
  const STRETCHES = ALL_STRETCHES.filter(s => s >= NARROW && !(NARROW === 62 && s === 84));
  const cs = getComputedStyle(el);
  const pad = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
  const measureAt = s => {
    el.style.fontStretch = s + '%';
    el.style.fontSize = '200px';
    const contentW = Math.max(1, el.offsetWidth - pad);
    return 200 * w / contentW;
  };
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


  // src/plus/* (isolated 3.3.0 Shadow DOM piece engine)
  const { TAGS, IMGS, plus, FIT2 } = (() => {
    // src/plus/tags.js
/* tag : [spot, name, what the settings must have] */
const TAGS = {
 "RIGHT-PANEL-STEP-1": [
  "WC-05",
  "panel",
  "Step 1",
  "words"
 ],
 "RIGHT-PANEL-STEP-2": [
  "WC-06",
  "panel",
  "Step 2",
  "words"
 ],
 "RIGHT-PANEL-STEP-3": [
  "WC-07",
  "panel",
  "Step 3",
  "words"
 ],
 "RIGHT-PANEL-STEP-4": [
  "WC-08",
  "panel",
  "Step 4",
  "words"
 ],
 "RIGHT-PANEL-NO-NEED-1": [
  "WC-02",
  "panel",
  "You don't need any of this",
  "words"
 ],
 "RIGHT-PANEL-FREEDOM-1": [
  "WC-22",
  "panel",
  "Work from anywhere",
  ""
 ],
 "RIGHT-PANEL-NEW-WAY-1": [
  "WC-17",
  "panel",
  "Old way hard, new way simpler",
  ""
 ],
 "RIGHT-PANEL-DONT-GO-1": [
  "WC-24",
  "panel",
  "Don't go anywhere",
  ""
 ],
 "RIGHT-PANEL-EXCUSES-1": [
  "CF-08",
  "panel",
  "Excuse and answer",
  "words"
 ],
 "TOP-RIGHT-TOO-LATE-1": [
  "BT-08",
  "pin",
  "Is it too late to start? No.",
  ""
 ],
 "TOP-RIGHT-AI-1": [
  "BT-12",
  "pin",
  "AI does the work",
  "words"
 ],
 "TOP-BANNER-STEPS-1": [
  "BN-08",
  "above",
  "The 4 steps, you are here",
  "words"
 ],
 "TOP-BANNER-NEXT-1": [
  "BN-07",
  "above",
  "Don't miss this next part",
  ""
 ],
 "TOP-BANNER-BONUSES-1": [
  "AN-21",
  "above",
  "All bonuses, free",
  "bonusValue"
 ],
 "TOP-BANNER-BONUSES-2": [
  "AN-06",
  "above",
  "Later 0 bonuses, now all of them",
  "bonuses"
 ],
 "TOP-BANNER-DISCOUNT-1": [
  "DN-10",
  "above",
  "Discount ends when we close",
  "discount"
 ],
 "TOP-BANNER-DISCOUNT-2": [
  "AN-07",
  "above",
  "Discount already on your link",
  "discount"
 ],
 "TOP-BANNER-CHECKS-1": [
  "AN-20",
  "above",
  "Three green checks",
  "discount"
 ],
 "TOP-BANNER-DEADLINE-3": [
  "GN-02",
  "above",
  "Race clock",
  "clock"
 ],
 "TOP-BANNER-DEADLINE-4": [
  "HN-11",
  "above",
  "Beat the clock",
  "clock"
 ],
 "TOP-BANNER-SPOTS-1": [
  "HN-02",
  "above",
  "Ticks, how many left",
  "spots"
 ],
 "RIGHT-PANEL-REASONS-1": [
  "AF-21",
  "panel",
  "Why join today? 3 reasons",
  "discount"
 ],
 "RIGHT-PANEL-OFFER-1": [
  "DF-03",
  "panel",
  "Everything you get",
  "words"
 ],
 "RIGHT-PANEL-DEADLINE-6": [
  "HF-10",
  "panel",
  "45, 30, 15, 0",
  "clock"
 ],
 "RIGHT-PANEL-SPOTS-3": [
  "HF-06",
  "panel",
  "The sum",
  "spots"
 ],
 "RIGHT-PANEL-SPOTS-4": [
  "HF-05",
  "panel",
  "Only so many spots left, gold number",
  "spots"
 ],
 "RIGHT-PANEL-SPOTS-5": [
  "AF-09",
  "panel",
  "Scoreboard",
  "spots"
 ],
 "TOP-RIGHT-SPOTS-2": [
  "HT-05",
  "pin",
  "Count badge",
  "spots"
 ],
 "TOP-RIGHT-SPOTS-3": [
  "HT-03",
  "pin",
  "Dot board",
  "spots"
 ],
 "BOTTOM-RIGHT-COMPARE-1": [
  "DR-01",
  "dm",
  "Alone or with us",
  ""
 ],
 "BOTTOM-RIGHT-SPOTS-1": [
  "HR-06",
  "dm",
  "Two bars, how many left",
  "spots"
 ],
 "BOTTOM-RIGHT-SPOTS-2": [
  "AR-08",
  "dm",
  "Take your seat",
  "spots"
 ],
 "BOTTOM-RIGHT-SPOTS-3": [
  "HR-09",
  "dm",
  "Going, going",
  "spots"
 ],
 "BOTTOM-RIGHT-SPOTS-4": [
  "JR-01",
  "dm",
  "Flip score cards",
  "spots"
 ],
 "BOTTOM-RIGHT-SPOTS-5": [
  "JR-03",
  "dm",
  "One book on the shelf",
  "spots"
 ]
};

    // src/plus/lib.js
const A='{NAME}',H={blue:['#04123f','#0a2f9a','#bcd6ff','#1f6bff'],green:['#02210f','#04552b','#b9ffd6','#12a354'],purple:['#17052e','#4a0d8a','#e6c8ff','#8a2be2'],red:['#2a0306','#7a0410','#ffc6c6','#e01b2c'],teal:['#02201f','#045a55','#b4fff5','#0fa79c'],orange:['#2b1003','#8a3a04','#ffe0bd','#f0801a'],pink:['#2b0320','#7d0c52','#ffc9e8','#d81b86']};
/* art: [hue, object top, object bottom, object width share, brightness] */
const G={key:['blue',.255,.80,.42,1.1],one:['green',.285,.735,.5,1.15],two:['purple',.28,.74,.56,1.15],three:['orange',.265,.755,.58,1.12],four:['red',.27,.745,.66,1.12],watch:['orange',.205,.735,.72,1.12],robot:['teal',.23,.78,.78,1.18],cup:['purple',.25,.82,.64,1.15],coins:['green',.27,.745,.7,1.25],gifts:['blue',.305,.70,.79,1.25],lock:['red',.23,.79,.62,1.12],cap:['purple',.33,.70,.92,1.2],bolt:['blue',.255,.775,.52,1.12],mouse:['teal',.275,.765,.5,1.1],check:['green',.29,.735,.82,1.15],chain:['red',.255,.80,.52,1.18],globe:['blue',.245,.81,.76,1.15],sprout:['orange',.27,.745,.86,1.15],case:['teal',.25,.795,.62,1.1],laptop:['purple',.31,.70,.95,1.12],headset:['teal',.27,.755,.72,1.12],bars:['green',.36,.71,.84,1.2],calendar:['red',.27,.77,.66,1.1],compass:['blue',.24,.77,.74,1.12],chest:['purple',.315,.71,.80,1.2],phone:['pink',.225,.79,.62,1.15],doors:['blue',.265,.74,.68,1.12],safe:['teal',.29,.72,.66,1.15],seat:['red',.275,.76,.62,1.15],bulb:['purple',.24,.785,.56,1.2],button:['blue',.33,.735,.86,1.15],siren:['red',.295,.735,.64,1.12],rocket:['blue',.235,.785,.56,1.15],link:['green',.28,.725,.74,1.15],arrow:['orange',.275,.715,.82,1.15],candle:['orange',.24,.795,.46,1.12],scissors:['green',.335,.715,.88,1.15],crown:['purple',.245,.69,.76,1.15]};
const X9='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="4.4" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>',CK='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#12b45c"/><path d="M6.6 12.4l3.6 3.6 7.2-7.6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',XR='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#d8202e"/><path d="M8 8l8 8M16 8l-8 8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>';
const css=h=>`--b:${H[h][0]};--e:${H[h][1]};--t:${H[h][2]};--c:${H[h][3]}`;
const LN=(q,d=.25,st=.18,w,mx)=>q.map((x,i)=>{const c=Array.isArray(x)?x[0]:(i==q.length-1&&q.length>1?'g':'w'),s=Array.isArray(x)?x[1]:x;const pv=i?(Array.isArray(q[i-1])?q[i-1][1]:q[i-1]):'';return `<span class="L ${c}" ${w?`data-w="${w}"`:''} ${mx?`data-x="${mx}"`:''} style="${/,/.test(pv.slice(-1))?'--gp:'+(w?'13px':'20px')+';':''}animation-delay:${(d+i*st).toFixed(2)}s">${s}</span>`}).join('');
/* every button says one clear thing. Any odd wording lands on the nearest of these */
const CTA=(t,o)=>{const q=String(t).replace(/<[^>]+>/g,'').trim(),z=q.toLowerCase().replace(/’/g,"'"),n=o.n||6;
if(/upgrade/.test(z))return 'Get my upgrade';
if(/\d.* off|discount/.test(z))return `Get ${String(o.off).replace(/^Up to /i,'')} off`;
if(/price|pay less/.test(z))return 'Get this price';
if(/\ball (\d|of it|three)|bonus|everything|it all|take it all/.test(z))return /everything|it all|all of it|take it all/.test(z)?'Get it all now':/three/.test(z)?'Join now':'Get my bonuses';
if(/spot|seat|chair|ticket|my name|\b(take|grab|get|save|want|pick)\b.*\b(one|ones|mine|yours)\b|top one|small one/.test(z))return 'Claim my spot';
if(/before|in time|zero|clock|while it|while you/.test(z))return 'Join now';
if(/help|with us|team|alone|do it with/.test(z))return 'Join us now';
if(/start|today|first step|ready to/.test(z))return 'Get started';
return 'Join now'};
const BT=(t0,o,c='',d=1.7)=>{const t=CTA(t0,o);return `<a class="B ${c}" href="${o.link}" target="_blank" rel="noopener" style="animation-delay:${d}s,${d+1}s"><span><b>${t}</b><small>Link for ${A}</small></span><i><svg viewBox="0 0 24 24" fill="none" stroke="#ffe566" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M13 5l7 7-7 7"/></svg></i></a>`};
const P={};const V={},N={},ART={},CON=[],CLO=[];let cur=CON;
const add=(k,n,v,f,a)=>{P[k]=f;V[k]=v;N[k]=n;if(a)ART[k]=a;cur.push(k)};
/* one object, headline on top, headline below, button */
const PAN=(k,n,a,f)=>add(k,n,'panel',(o,m)=>{const t=f(o),g=G[a];return `<div class="q pn ${m?'m':''}" data-g="${a}" style="${css(g[0])};width:${m?390:366}px;height:${m?512:900}px"><img alt="" class="im gi" data-a="${a}" src="../lib_p/${a}.webp" style="filter:brightness(${g[4]}) saturate(1.12)"><div class="sh"></div><div class="k hd">${LN(t.h)}</div>${t.tm?`<div class="tl">WORKSHOP CLOSES IN</div><div class="k ft"><span class="L w tmr" data-t="1" style="animation-delay:1s">${t.tm}</span></div>`:t.f?`<div class="k ft">${LN(t.f,1)}</div>`:''}${t.n?`<div class="nt">${t.n}</div>`:''}${t.b?BT(t.b,o):''}</div>`},a);
const BAN=(k,n,v,a,h,f)=>add(k,n,v,(o,m)=>`<div class="q bn ${m?'m':''}" style="${css(h)};width:${m?390:1040}px;height:${m?f.mh||150:116}px">${a?`<img alt="" class="im" src="../lib_p/${a}.webp" style="filter:brightness(${a=='b_flame'?.92:1.12}) saturate(${a=='b_flame'?1.45:1.1})${m?`;height:116px;width:auto;max-width:none;transform:translateX(${({b_star:-24,b_diamond:-52,b_shield:-32,b_time:-48,b_flame:-44})[a]||0}px);${a=='b_tag'?'opacity:.28;':''}-webkit-mask:linear-gradient(#000 70%,transparent)`:''}">`:''}${f(o,m)}</div>`,a);
const bx=(x,y,w,h,l,d,mx)=>`<div class="bx" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;--gp:9px">${LN(l,d,.18,w,mx)}</div>`;
const CARD=(k,n,a,h,f)=>add(k,n,'card',(o,m)=>{const t=f(o);return `<div class="q cd ${m?'m':''}" style="${css(h)};width:${m?390:366}px;height:${t.b?(m?196:252):(m?170:196)}px"><img alt="" class="im" src="../lib_p/${a}.webp" style="filter:brightness(1.12) saturate(1.1);${t.b?'height:78%;':''}transform-origin:100% 60%;-webkit-mask:linear-gradient(90deg,transparent 6%,#000 40%)${t.b?',linear-gradient(#000 78%,transparent)':',linear-gradient(#000,#000)'};-webkit-mask-composite:source-in;mask-composite:intersect;transform:translateX(${t.dx||0}px) scale(${t.z||1})"><div class="bx" style="left:${m?20:16}px;top:${t.b?20:0}px;width:${m?206:178}px;height:${t.b?(m?96:118):(m?170:196)}px;--gp:11px">${LN(t.h,.25,.18,m?206:178,56)}${t.s?`<p class="S">${t.s}</p>`:''}</div>${t.b?BT(t.b,o,'s',1.2).replace('class="B s"','class="B s" data-c="1"'):''}</div>`},a);
/* ---------- words for each project ---------- */
const base={exp:['No experience?','No problem'],asis:['Start exactly','as you are']};
const O={};
const q=(h,f,b,x)=>o=>({h:typeof h=='function'?h(o):h,f:typeof f=='function'?f(o):f,b:typeof b=='function'?b(o):b,...(typeof x=='function'?x(o):x||{})});

/* optical centering: letters carry uneven side space, so center what the eye sees */
const CX=document.createElement('canvas').getContext('2d');
const OPT=(e,wt,ls)=>{const f=parseFloat(getComputedStyle(e).fontSize),st=(parseFloat(e.style.fontStretch)||100)/100,t=(getComputedStyle(e).textTransform=='uppercase'?e.textContent.toUpperCase():e.textContent);CX.font=wt+' 200px RKArchivo';const m=CX.measureText(t),off=((m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/2-m.width/2)/200;e.style.translate=(-(off*st+ls/2)*f).toFixed(2)+'px 0'};
/* fits any wording */
const FIT=root=>{const R=root||document;
const one=e=>{const pn=e.closest('.q'),m=pn.matches('.m'),k=e.closest('.k'),tm=e.matches('.tmr'),w=+(e.dataset.w||(tm?(m?190:290):(m?346:324))),max=+(e.dataset.x||(tm?(m?64:110):m?50:86)),box=e.closest('.bx');let mx=max;if(box&&!e.dataset.t){const n=box.querySelectorAll('.L').length,s=box.querySelector('.S')?36:0;mx=Math.min(max,(box.clientHeight-(n-1)*10-s)/n/.70)}
 e.style.fontSize='100px';const at=s=>{e.style.fontStretch=s+'%';return e.offsetWidth-8};let s=96,f=w/at(96)*100;const flo=mx*.82;if(f<flo)for(s=96;s>=84;s-=2){f=w/at(s)*100;if(f>=flo)break}if(s<84)s=84;if(f>mx){f=mx;for(s=96;s<=(box?100:108);s+=2)if(at(s)*mx/100>=w)break}at(s);e.style.fontSize=f.toFixed(2)+'px';OPT(e,900,.02)};R.querySelectorAll('.L').forEach(one);R.querySelectorAll('.B').forEach(b=>{b.style.paddingLeft='';b.style.paddingRight='';const ic=b.querySelector('i'),sp=b.querySelector('span'),t=b.querySelector('b'),w=b.clientWidth-(ic?ic.offsetWidth:0)-(b.clientHeight>70?66:46);t.style.fontSize='';let z=parseFloat(getComputedStyle(t).fontSize);for(let i=100;i>=88&&(t.style.fontStretch=i+'%',t.offsetWidth>w);i-=2);while(t.offsetWidth>w&&z>14){z-=.5;t.style.fontSize=z+'px'}const sm=b.querySelector('small');sm.style.fontSize='';let y=parseFloat(getComputedStyle(sm).fontSize);while(sm.offsetWidth>w&&y>10){y-=.5;sm.style.fontSize=y+'px'}OPT(t,880,.01);OPT(sm,760,0);if(ic&&sp&&b.clientWidth>120){const gp=parseFloat(getComputedStyle(b).columnGap)||(b.clientHeight>70?15:11),cW=sp.offsetWidth+gp+ic.offsetWidth+2,baseM=Math.max(0,(b.clientWidth-cW)/2),minR=b.clientHeight>70?16:12,sh=Math.min(Math.max(0,baseM-minR),(ic.offsetWidth+gp)*.42);if(sh>.5){b.style.paddingLeft=(minR+sh*2).toFixed(1)+'px';b.style.paddingRight=minR+'px'}}});
const ink=(q,e)=>{if(!e||!e.children.length)return null;const Q=q.getBoundingClientRect().top;let a=1e9,b=0;[...e.children].forEach(c=>{const f=parseFloat(c.style.fontSize)||0,t=c.offsetTop+e.offsetTop;a=Math.min(a,t+.16*f);b=Math.max(b,t+c.offsetHeight-.16*f)});return [a,b]};
const LAY=q=>{const m=q.matches('.m'),Ht=m?512:900,bt=q.querySelector(':scope>.B'),B=bt?(m?92:138):(m?22:50),hd=q.querySelector('.hd'),ft=q.querySelector('.ft'),tl=q.querySelector('.tl'),nt=q.querySelector('.nt');q.style.setProperty('--gp',m?'9px':'13px');const g1=m?12:22;
 hd.style.top='0px';let i=ink(q,hd);const hh=i[1]-i[0],ho=i[0];let fh=0,fo=0;if(ft&&ft.children.length){ft.style.top='0px';i=ink(q,ft);fh=i[1]-i[0];fo=i[0]}
 const nh=nt?(m?28:36):0,th=tl?(m?20:28):0;let fb=Ht-B-nh,ftp=fb-fh,top=m?24:58;
 const setF=()=>{if(fh)ft.style.top=ftp-fo+'px';if(tl)tl.style.top=ftp-th+'px';if(nt)nt.style.top=fb+(m?9:12)+'px'};
 if(q.matches('.pn')){const g=G[q.dataset.g],W=m?390:366,im=q.querySelector('.gi');if(!q.dataset.big&&!m){const oh=(g[2]-g[1])*Math.min(1.56,.965/g[3])*W*16/9,sl=(ftp-th)-(top+hh)-oh;if(sl>(bt?60:70)){q.dataset.big=1;q.querySelectorAll('.k .L:not(.tmr)').forEach(e=>{e.dataset.x=sl>150?118:104;one(e)});return LAY(q)}}const av0=(ftp-th)-(top+hh);let H9=Math.min(Math.min(1.56,.965/g[3])*W*16/9,(av0-(m?18:26))/(g[2]-g[1]));if(q.dataset.g=='scissors'&&!m)H9=W*1.24*16/9;const oh=(g[2]-g[1])*H9,sl=av0-oh-g1;if(sl>10){top+=sl*(bt?.42:.36);if(!bt){ftp-=sl*.36;fb-=sl*.36}}setF();hd.style.top=top-ho+'px';const a=top+hh,b=ftp-th,w=H9*9/16;im.style.width=w.toFixed(1)+'px';im.style.height=H9.toFixed(1)+'px';im.style.left=((W-w)/2-((({case:.527,bolt:.522,sprout:.512,key:.507})[q.dataset.g]||.5)-.5)*w).toFixed(1)+'px';im.style.top=((a+b)/2-(g[1]+g[2])/2*H9).toFixed(1)+'px';if(w<W+2)im.classList.add('sd');q.dataset.sp=[top,(parseFloat(im.style.top)+g[1]*H9)-a,b-(parseFloat(im.style.top)+g[2]*H9),bt?bt.offsetTop-(nt?fb+nh:fb):Ht-fb,w*g[3]/W].map(x=>x.toFixed(2)).join()}
 else{const c=q.querySelector('.rw,.vs'),gp=m?16:32;const rs=[...c.children],TT=()=>hh+c.offsetHeight+(fh?fh+gp:0)+gp;rs.forEach(r=>r.style.height='');const fr=Ht-(bt?B-(m&&fh?18:0):B)-TT()-(m?16:44),nr=c.matches('.rw')||!m?rs.length:1;if(fr>0){const ad=Math.min(fr/nr,c.matches('.rw')?(m?12:18):64);rs.map(r=>r.offsetHeight).forEach((h,i)=>rs[i].style.height=h+ad+'px')}const T=hh+c.offsetHeight+(fh?fh+gp:0)+gp;let y=Math.max(m?14:26,(Ht-(bt?B:0)-T)/2);hd.style.top=y-ho+'px';y+=hh+gp;c.style.top=y+'px';y+=c.offsetHeight+gp;if(fh)ft.style.top=y-fo+'px'}
};R.querySelectorAll('.pn,.pl,.pv').forEach(LAY);
R.querySelectorAll('.cd .B[data-c]').forEach(b=>{b.style.cssText+=';position:absolute;z-index:3;left:14px;right:14px;bottom:17px'})};

/* swarm helpers */
const piece=(code,name,fn)=>{P[code]=fn};
/* data-fit="width,max[,min]" : one line, sized to fill the width; then optically centered unless data-left */
const FIT2=root=>{FIT(root);root.querySelectorAll('[data-fit]').forEach(e=>{const[w,x,n=12]=e.dataset.fit.split(',').map(Number);e.style.whiteSpace='nowrap';e.style.display='inline-block';e.style.translate='';e.style.fontSize='100px';let f=Math.min(x,w/e.offsetWidth*100);f=Math.max(n,f);e.style.fontSize=f.toFixed(2)+'px'})};

/* urgency set: total spots, and sample later counts. The room fills in the real number. */


PAN('NEW-WAY','','compass',q(['The old way','is hard'],['The new way','is simpler']));PAN('FREEDOM','','case',q(['Work from','anywhere'],['More time.','More freedom.']));PAN('STAY','','chest',q(['Don’t go','anywhere'],['The biggest part','is coming next']));
['one','two','three','four'].forEach((a,i)=>PAN('STEP-'+(i+1),'',a,q(o=>['Step #'+(i+1),o.st[i][0]],o=>[o.st[i][1],o.st[i][2]])));
add('NEED','','panel',(o,m)=>`<div class="q pl ${m?'m':''}" style="${css('purple')};width:${m?390:366}px;height:${m?512:900}px"><div class="k hd">${LN(['You don’t need','any of this'])}</div><div class="rw">${o.need.map((x,i)=>`<div style="animation-delay:${.7+i*.18}s"><span class="ic"><img alt="" src="../lib_p/${o.ic[i]}.webp"></span><p><span class="L n" data-w="${m?232:182}" data-x="${m?25:31}">${x}</span></p><u>${X9}</u></div>`).join('')}</div><div class="k ft">${LN(['All you need:',o.all],1.7)}</div></div>`);
P['WC-02']=P.NEED;P['WC-17']=P['NEW-WAY'];P['WC-22']=P.FREEDOM;P['WC-24']=P.STAY;for(let i=1;i<5;i++)P['WC-0'+(i+4)]=P['STEP-'+i];

    {
      // src/plus/CF.js

const OC={};
const oc=(t,c)=>{t=String(t);if(/\bcp\b/.test(c))t=t.toUpperCase();const ar=/\ba\b/.test(c);if(ar)t=t.toUpperCase();const wt=/b7/.test(c)?700:/b8/.test(c)?800:900,k=wt+ar+t;if(OC[k]==null){CX.font=wt+(ar?' 200px RKArchivo':' 200px RKInter');const m=CX.measureText(t);OC[k]=((m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/2-m.width/2)/200*(ar?.8:1)}return OC[k]};

const SP=(p,n)=>{const w=p.join(' ').split(' ');let best,bv=1e9;const go=(i,k,L)=>{if(k==1){const l=[...L,w.slice(i).join(' ')],v=Math.max(...l.map(x=>x.length))*10-Math.min(...l.map(x=>x.length));if(v<bv){bv=v;best=l}return}for(let j=i+1;j<=w.length-k+1;j++)go(j,k-1,[...L,w.slice(i,j).join(' ')])};go(0,Math.min(n,w.length),[]);return best};
const I=(t,w,mx,col='#fff',c='',a='')=>`<div class="ln ${/\bl\b/.test(c)?'l':''}"><span class="i ${c}" data-fit="${w},${mx}" style="color:${col};${/\bl\b/.test(c)?'':`position:relative;left:${(-oc(t,c)).toFixed(4)}em`}" ${a}>${t}</span></div>`;
const Z=(x,y,w,h,inner,s='',c='',a='')=>`<div class="z ${c}" ${a} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${s}">${inner}</div>`;
const RT=(n,h,hue,m,inner,c='')=>`<div class="q bt b${n} ${c} ${m?'m':''}" style="${css(hue)};width:${m?390:366}px;height:${h}px">${inner}<div class="edge"></div></div>`;
const IM=(f,x,y,w,h,s='',c='')=>`<img alt="" class="p ${c}" src="p/CF/${f}.webp" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${s}">`;

const LX=(x,y,w,h,lines,d,mx,gp=11)=>{const T=lines.map(l=>Array.isArray(l)?l[1]:l).map(String),n=T.length,tall=n==1&&/[$,]/.test(T[0])?.9:.72,sp=T.slice(0,-1).reduce((a,t)=>a+(/,$/.test(t)?13:gp),0)+(n>1&&/\$/.test(T[0])?6:0);mx=Math.min(mx,(h+3-sp)/n/tall);return `<div class="bx" style="left:${x-7}px;top:${y-6}px;width:${w+14}px;height:${h+12}px;--gp:${gp}px">${LN(lines,d,.18,w,mx.toFixed(1))}</div>`};
const TK=(s,c='#0b8f42')=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="${c}"/><path d="M6.4 12.5l3.7 3.7 7.5-8" fill="none" stroke="#fff" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" style="--d:1;animation:btdraw .4s var(--dl,1s) both"/></svg>`;
const BOX='data-box',VC='data-box data-vc';



const FP=(k,hue,m,inner,s='')=>`<div class="q bt ff ${k} ${m?'m':''}" style="${css(hue)};width:${m?390:366}px;height:${m?512:900}px;${s}">${inner}<div class="edge"></div></div>`;
const RAY=(y=50)=>`<div class="rays" style="background:repeating-conic-gradient(from 4deg at 50% 50%,rgba(255,255,255,.13) 0 7deg,transparent 7deg 18deg);inset:auto;left:-50%;width:200%;top:calc(${y}% - 366px);height:732px"></div>`;
const ON=(x,y,w,h,s)=>`<div class="z" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;z-index:1;${s}"></div>`;
const EV=p=>p.map((t,i)=>[i==p.length-1?'g':'w',t]);
const PCT=o=>+(o.ai.join(' ').match(/(\d+)%/)||[0,100])[1];

const TN=(h,s)=>`<div style="--t:${H[h][2]};--e:${H[h][1]}">${s}</div>`;














piece('CF-08','Excuse and answer',(o,m)=>{const W=m?390:366,H=m?512:900,E=[['No time',o.time,'#1b6bff','#0a34b4','#06206f'],['No experience',['Start exactly','as you are'],'#11b257','#067a38','#034a20'],['No tech skills',o.ai,'#9a3cf0','#5c14ad','#360a6b']],g=m?10:20,p=m?14:24,bh=(H-2*p-2*g)/3,th=m?56:96,x=16,w=W-32;
return FP('cf08','red',m,E.map((e,i)=>{const y=p+i*(bh+g);return `<div class="blk" style="left:${x}px;top:${y}px;width:${w}px;height:${bh}px;animation-delay:${.2+i*.45}s"><div class="tf" style="height:${th}px;background:linear-gradient(180deg,#cfd5e4,#fff 70%)"></div>
${Z(0,0,w,th,I(e[0],w-(m?96:78),m?38:54,'#14161d'),'','',BOX)}
<div class="z skw" style="left:${m?40:30}px;right:${m?40:30}px;top:${th/2-(m?3:4)}px;height:${m?4:6}px"><i style="animation-delay:${.7+i*.45}s"></i></div>
<div class="ff8" style="top:${th}px;height:${bh-th}px;background:radial-gradient(90% 120% at 50% 30%,${e[2]},${e[3]} 70%,${e[4]})"></div>
${TN(['blue','green','purple'][i],LX(18,th+(m?12:20),w-36,bh-th-(m?26:42),e[1],.5+i*.45,m?48:84,m?12:20))}</div>`}).join(''))},'No picture. Each block rolls forward from the excuse to the answer.');









    }
    {
      // src/plus/BT.js

const OC={};
const oc=(t,c)=>{t=String(t);if(/\bcp\b/.test(c))t=t.toUpperCase();const ar=/\ba\b/.test(c);if(ar)t=t.toUpperCase();const wt=/b7/.test(c)?700:/b8/.test(c)?800:900,k=wt+ar+t;if(OC[k]==null){CX.font=wt+(ar?' 200px RKArchivo':' 200px RKInter');const m=CX.measureText(t);OC[k]=((m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/2-m.width/2)/200*(ar?.8:1)}return OC[k]};

const SP=(p,n)=>{const w=p.join(' ').split(' ');let best,bv=1e9;const go=(i,k,L)=>{if(k==1){const l=[...L,w.slice(i).join(' ')],v=Math.max(...l.map(x=>x.length))*10-Math.min(...l.map(x=>x.length));if(v<bv){bv=v;best=l}return}for(let j=i+1;j<=w.length-k+1;j++)go(j,k-1,[...L,w.slice(i,j).join(' ')])};go(0,Math.min(n,w.length),[]);return best};
const I=(t,w,mx,col='#fff',c='',a='')=>`<div class="ln ${/\bl\b/.test(c)?'l':''}"><span class="i ${c}" data-fit="${w},${mx}" style="color:${col};${/\bl\b/.test(c)?'':`position:relative;left:${(-oc(t,c)).toFixed(4)}em`}" ${a}>${t}</span></div>`;
const Z=(x,y,w,h,inner,s='',c='',a='')=>`<div class="z ${c}" ${a} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${s}">${inner}</div>`;
const RT=(n,h,hue,m,inner,c='')=>`<div class="q bt b${n} ${c} ${m?'m':''}" style="${css(hue)};width:${m?390:366}px;height:${h}px">${inner}<div class="edge"></div></div>`;
const IM=(f,x,y,w,h,s='',c='')=>`<img alt="" class="p ${c}" src="p/BT/${f}.webp" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${s}">`;
const LX=(x,y,w,h,lines,d,mx,gp=11)=>`<div class="bx" style="left:${x-7}px;top:${y-6}px;width:${w+14}px;height:${h+12}px;--gp:${gp}px">${LN(lines,d,.18,w,mx)}</div>`;
const TK=(s,c='#0b8f42')=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="${c}"/><path d="M6.4 12.5l3.7 3.7 7.5-8" fill="none" stroke="#fff" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" style="--d:1;animation:btdraw .4s var(--dl,1s) both"/></svg>`;
const BOX='data-box',VC='data-box data-vc';















piece('BT-08','Is it too late?',(o,m)=>{const W=m?390:366,H=m?270:350,sh=m?62:70,t=m?18:22;return RT('08',H,'blue',m,`
<div class="rays"></div>
${Z(16,t,W-32,sh,'','','sb pop')}
${Z(34,t,32,sh,`<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0b3fd0" stroke-width="3.6" stroke-linecap="round"><circle cx="10" cy="10" r="7"/><path d="M15.4 15.4L21 21"/></svg>`)}
<div class="z l" style="left:78px;top:${t}px;width:${W-112}px;height:${sh}px;animation:bttype 1.1s .5s cubic-bezier(.45,0,.55,1) both">${I('Is it too late to start?',W-120,30,'#0a1433','b8 l','data-left')}</div>
<div class="big3">${LX(20,t+sh+(m?16:24),W-40,m?100:146,[['g','No.']],1.8,m?136:205)}</div>
${LX(20,H-(m?56:70),W-40,m?36:42,[['w','You can start today']],2.1,m?42:46)}`,'gfr')},'Light rays turn slowly behind the golden answer.');







piece('BT-12','AI does the work',(o,m)=>{const W=m?390:366,H=m?224:404,s=m?186:236,pc=+(o.ai.join(' ').match(/(\d+)%/)||[0,100])[1],x=m?14:(W-s)/2,y=m?(H-s)/2:22,k=s*.31;return RT('12',H,'teal',m,`
<div class="rays"></div>
<div class="ring pop" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;--pc:${pc}%"><div class="tk"></div><div class="tr1"></div><div class="mt"></div><div class="gl"></div></div>
<div class="big3">${pc<100?LX(x+k/2+8,y+s/2-s*.17,s-k-16,s*.34,[['g','AI']],.5,s*.42):Z(x,y,s,s,`<svg class="pop" width="${s*.4}" height="${s*.4}" viewBox="0 0 24 24" fill="none" stroke="url(#btg)" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"><defs><linearGradient id="btg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6cf"/><stop offset=".55" stop-color="#ffc02e"/><stop offset="1" stop-color="#ffe9a0"/></linearGradient></defs><path d="M3.5 13l5.5 5.5L20.500 6.500"/></svg>`)}</div>
${m?LX(212,18,162,188,SP(o.ai,4).map((t,i)=>[i>1?'g':'w',t]),.4,50,12):LX(20,274,326,110,o.ai,.6,70,14)}`,'gfr')},'The gold ring fills up and a spark runs along its edge.');




























    }
    {
      // src/plus/BN.js

const BX=(x,y,w,h,l,d,mx)=>`<div class="bx" style="left:${x-7}px;top:${y}px;width:${w+14}px;height:${h}px;--gp:9px">${LN(l,d,.18,w,Math.min(mx||99,(h-9*(l.length-1)-9)/l.length/.71).toFixed(1))}</div>`;
const BNq=(n,hue,h,html,cls='',st='')=>(m)=>`<div class="q bn BN${n} ${cls} ${m?'m':''}" style="${css(hue)};width:${m?390:1040}px;height:${m?h:116}px;${st}">${html(m)}</div>`;
const BN=(c,name,hue,h,f,note,cls)=>piece('BN-'+c,name,(o,m)=>BNq(c,hue,h,mm=>f(o,mm),cls)(m),note);
const J=a=>a.join(' ');
const S=(w,h,b,a='')=>`<svg class="BNs" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" ${a}>${b}</svg>`;
const GR=id=>`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset=".1" stop-color="#fffdf0"/><stop offset=".4" stop-color="#ffe07a"/><stop offset=".62" stop-color="#ffb71f"/><stop offset="1" stop-color="#ffe9a0"/></linearGradient></defs>`;

const TL=(x,y,w,h,c,l,mx,d,p=18)=>`<div class="BNt ${c}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;animation-delay:${d}s"></div>${BX(x+p,y,w-2*p,h,l,d+.1,mx)}`;
const pic=(n,x,y,w,h,mask,ex='')=>`<img alt="" class="im BNi" src="p/BN/${n}.webp" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${mask?`-webkit-mask:${mask};mask:${mask};-webkit-mask-composite:source-in;mask-composite:intersect;`:''}${ex}">`;













BN('07','Attention tape','orange',150,(o,m)=>`<div class="BNtp b"></div><div class="BNtp a"></div>`+(m?BX(24,38,342,74,[['n BNk','Don’t miss'],['n BNk','this next part']],.6,44):BX(40,30,960,56,[['n BNk','Don’t miss this next part']],.6,74)),'The two tapes pull tight across the strip.');

BN('08','Train line steps','blue',150,(o,m)=>{const at=1,L=o.st.map(s=>s[0]);if(m)return `<div class="BNen"></div><div class="BNpl" data-box style="left:118px;top:14px;width:154px;height:28px"><span data-fit="126,16">YOU ARE HERE</span></div>`+BX(20,46,350,48,[['n BNn',L[at]]],.7,60)+`<div class="BNln" style="left:0;top:113px;width:390px;height:12px"><i style="width:${(48+98*at)/390*100}%"></i></div>`+L.map((t,i)=>`<b class="BNst ${i<at?'dn':i==at?'on':''}" style="left:${48+98*i}px;top:119px;animation-delay:${.3+i*.2}s"></b>`).join('');
const X=i=>132+i*259;return `<div class="BNen"></div><div class="BNln" style="left:0;top:33px;width:1040px;height:14px"><i style="width:${X(at)/10.4}%"></i></div>`+L.map((t,i)=>(i==at?`<div class="BNpl" data-box style="left:${X(i)-82}px;top:23px;width:164px;height:34px;animation-delay:1.3s"><span data-fit="136,18">YOU ARE HERE</span></div>`:`<b class="BNst ${i<at?'dn':''}" style="left:${X(i)}px;top:40px;animation-delay:${.3+i*.2}s"></b>`)+BX(X(i)-114,64,228,38,[['n '+(i==at?'BNn':'BNg'),t]],.5+i*.2,i==at?48:38)).join('')},'The red line runs from stop to stop and the sign lands on this step.');



































    }
    {
      // src/plus/AN.js

const AH=170;
const AW=(k,hue,m,inner,h=AH)=>`<div class="q an an-${k} ${m?'m':''}" style="${css(hue)};width:${m?390:1040}px;height:${m?h:116}px">${inner}</div>`;
const AB=(t,o,m,d=1.3,w=320,r=20)=>`<div class="anb" style="${m?'left:16px;right:16px;bottom:17px':`right:${r}px;top:25px;width:${w}px`}">${BT(t,o,'s',d)}</div>`;
const AI=(n,x,y,w,mask,sty='')=>`<img alt="" class="im" src="p/AN/${n}.webp" style="left:${x}px;top:${y}px;width:${w}px;-webkit-mask:${mask||'none'};-webkit-mask-composite:source-in;mask-composite:intersect;${sty}">`;
const FR='linear-gradient(90deg,#000 66%,transparent 98%)';

const AT=(c,l,d=.25,st=.16)=>l.map((s,i)=>`<span class="L ${c}" style="animation-delay:${(d+i*st).toFixed(2)}s">${s}</span>`).join('');
const AX=(x,y,w,h,html,gp=9,pd=8)=>{const n=(html.match(/class="L /g)||[]).length,X=((h-pd-(n-1)*gp)/n/.7).toFixed(1);html=html.replace(/<span class="L ([^"]*)"(?! data-w)\s+/g,`<span class="L $1" data-w="${w-16}" data-x="${X}" `).replace(/--gp:\d+px;/g,"");return `<div class="bx" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;--gp:${gp}px">${html}</div>`};
const ABX=(x,y,w,h,l,d,pd=8)=>AX(x,y,w,h,LN(l,d),9,pd);
const CLK=(t,c='g',w=300,x=110,d=.6)=>`<span class="L ${c} anclk" data-w="${w-14}" data-x="${x}" data-t="1" style="animation-delay:${d}s">${t}</span>`;
const ACK='<svg viewBox="0 0 40 40"><path d="M10 21l7 7 14-15" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>';











piece('AN-06','Later or now',(o,m)=>AW('split','green',m,`<div class="anlt"></div>`+(m
 ?AX(14,10,150,70,LN([['z','Later'],['z','0 bonuses']],.2))+AX(214,10,162,70,LN(['Now',`${o.n} bonuses`],.6))
 :AX(22,13,250,90,LN([['z','Later'],['z','0 bonuses']],.2))+AX(362,13,316,90,LN(['Join now',`All ${o.n} bonuses`],.6)))+AB(`Get all ${o.n} now`,o,m)),'The green side pushes the grey side away along the slanted edge.');

piece('AN-07','Coupon strip',(o,m)=>AW('coup','red',m,`<div class="ancp" style="${m?'left:12px;right:12px;top:10px;height:72px':'left:16px;width:664px;top:11px;height:94px'}"><i></i></div>`+(m
 ?AX(24,10,204,72,LN([['ir',o.off+' off']],.35,.1,186,64))+AX(240,16,126,60,LN([['ik','Already on'],['ik','your link']],.6))
 :AX(34,9,386,98,LN([['ir',o.off+' off']],.35,.1,352,98))+AX(440,17,214,82,LN([['ik','Already on'],['ik','your link']],.6)))+AB('Use my discount',o,m)),'The coupon slides in flat and a soft light passes over the paper.');
























piece('AN-20','Three checks',(o,m)=>{const r=[[o.off,'off'],['All '+o.n,'bonuses'],o.gb.split(' ')];return AW('chk','teal',m,`<div class="anck ${m?'mm':''}">${r.map((l,i)=>`<div class="c" style="animation-delay:${.15+i*.2}s"><u style="animation-delay:${.6+i*.3}s">${ACK}</u><div class="t" data-box data-vc>${l.map((x,j)=>`<b data-fit="${m?102:124},${m?(j?17:22):(j?25:34)}">${x}</b>`).join('')}</div></div>`).join('')}</div>`+AB('Get all three',o,m,1.7))},'Each green check snaps in with a small flash.');

piece('AN-21','Marquee bulbs',(o,m)=>{const W=m?390:1040,H=m?AH:116,n=m?20:50,v=m?9:6;const b=[];for(let i=0;i<n;i++)b.push([11+(W-22)*i/(n-1),10],[11+(W-22)*i/(n-1),H-10]);for(let i=1;i<v-1;i++)b.push([11,10+(H-20)*i/(v-1)],[W-11,10+(H-20)*i/(v-1)]);return AW('marq','red',m,`<div class="anmp" style="${m?'left:20px;right:20px;top:19px;height:61px':'left:21px;width:654px;top:19px;height:78px'}"></div>`+b.map(([x,y],i)=>`<i class="bu" style="left:${x.toFixed(1)}px;top:${y}px;animation-delay:${(.2+(x/W)*.9).toFixed(2)}s"></i>`).join('')+(m
 ?AX(30,20,330,59,AT('ir',['All '+o.n+' bonuses'],.25)+AT('ik',[`${o.val} value, free`],.4),10,18)
 :AX(27,18,186,80,AT('ir',['All '+o.n,'bonuses'],.25),10,18)+AX(212,12,300,88,AT('ik',[o.val],.45),9,36)+AX(512,18,154,80,AT('ir',['value,','free'],.65),13,18))+(m?`<div class="anb" style="left:22px;right:22px;bottom:23px">${BT('Claim all '+o.n,o,'s',1.4)}</div>`:AB('Claim all '+o.n,o,m,1.4,322,24)))},'The bulbs chase around the frame twice, then all stay on.');









    }
    {
      // src/plus/DN.js

const OC={};
const oc=(t,c)=>{t=String(t);if(/\bcp\b/.test(c))t=t.toUpperCase();const ar=/\ba\b/.test(c);if(ar)t=t.toUpperCase();const wt=/b7/.test(c)?700:/b8/.test(c)?800:900,k=wt+ar+t;if(OC[k]==null){CX.font=wt+(ar?' 200px RKArchivo':' 200px RKInter');const m=CX.measureText(t);OC[k]=((m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/2-m.width/2)/200*(ar?.8:1)}return OC[k]};

const SP=(p,n)=>{const w=p.join(' ').split(' ');let best,bv=1e9;const go=(i,k,L)=>{if(k==1){const l=[...L,w.slice(i).join(' ')],v=Math.max(...l.map(x=>x.length))*10-Math.min(...l.map(x=>x.length));if(v<bv){bv=v;best=l}return}for(let j=i+1;j<=w.length-k+1;j++)go(j,k-1,[...L,w.slice(i,j).join(' ')])};go(0,Math.min(n,w.length),[]);return best};
const I=(t,w,mx,col='#fff',c='',a='')=>`<div class="ln ${/\bl\b/.test(c)?'l':''}"><span class="i ${c}" data-fit="${w},${mx}" style="color:${col};${/\bl\b/.test(c)?'':`position:relative;left:${(-oc(t,c)).toFixed(4)}em`}" ${a}>${t}</span></div>`;
const Z=(x,y,w,h,inner,s='',c='',a='')=>`<div class="z ${c}" ${a} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${s}">${inner}</div>`;
const IM=(f,x,y,w,h,s='',c='')=>`<img alt="" class="p ${c}" src="p/DN/${f}.webp" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${s}">`;
const LM=(h,l,mx,gp)=>Math.min(mx,(h-gp*(l.length-1))/l.length/.7).toFixed(1);
const LX=(x,y,w,h,lines,d,mx,gp=11)=>`<div class="bx" style="left:${x-7}px;top:${y-6}px;width:${w+14}px;height:${h+12}px;--gp:${gp}px">${LN(lines,d,.18,w,LM(h,lines,mx,gp))}</div>`;
const TK=(s,c='#0b8f42')=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="${c}"/><path d="M6.4 12.5l3.7 3.7 7.5-8" fill="none" stroke="#fff" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" style="--d:1;animation:btdraw .4s var(--dl,1s) both"/></svg>`;
const BOX='data-box',VC='data-box data-vc';

const NB=(n,hue,h,m,inner,s='')=>`<div class="q bn bt n${n} ${m?'m':''}" style="${css(hue)};width:${m?390:1040}px;height:${m?h:116}px;${s}">${inner}</div>`;
const BW=(t,o,m,d=1.2,w=304,r=18)=>`<div class="bw" style="${m?'left:14px;right:14px;bottom:18px':`right:${r}px;top:25px;width:${w}px`}">${BT(t,o,'s',d)}</div>`;

const LC=(x,y,w,h,l,d,mx,gp=11)=>`<div class="bx" style="left:${x-7}px;top:${y-6}px;width:${w+14}px;height:${h+12}px;--gp:${gp}px">${l.map(([c,t],i)=>`<span class="L pc" data-w="${w}" data-x="${LM(h,l,mx,gp)}" style="--rk-pc:${c};color:${c};-webkit-text-fill-color:${c};animation-delay:${(d+i*.18).toFixed(2)}s">${t}</span>`).join('')}</div>`;
const J=a=>a.join(' ');



















piece('DN-10','Amount off ends',(o,m)=>NB('10','orange',170,m,m?`<div class="blk" style="left:204px;top:0;width:212px;height:92px"></div><div class="under" style="top:92px"></div>${LC(16,14,186,64,[['#14100a',o.off+' off']],.2,71)}${LX(236,15,140,64,[['w','Ends when'],['w','we close']],.7,44,12)}${BW('Take '+o.off+' off',o,m)}`
:`<div class="blk" style="left:400px;top:-1px;width:670px;height:118px"></div>${LC(24,14,366,88,[['#14100a',o.off+' off']],.2,104)}${LX(454,17,246,82,[['w','Ends when'],['w','we close']],.7,66,14)}${BW('Take '+o.off+' off',o,m)}`),'No picture. The yellow block slams in, the red one follows.');





    }
    {
      // src/plus/GN.js

const BX=(x,y,w,h,l,d,mx)=>`<div class="bx" style="left:${x-7}px;top:${y}px;width:${w+14}px;height:${h}px;--gp:9px">${LN(l,d,.18,w,Math.min(mx||99,(h-9*(l.length-1)-9)/l.length/.71).toFixed(1))}</div>`;
const GNq=(n,hue,h,html,cls='',st='')=>(m)=>`<div class="q bn GN${n} ${cls} ${m?'m':''}" style="${css(hue)};width:${m?390:1040}px;height:${m?h:116}px;${st}">${html(m)}</div>`;
const GN=(c,name,hue,h,f,note,cls)=>piece('GN-'+c,name,(o,m)=>GNq(c,hue,h,mm=>f(o,mm),cls)(m),note);
const J=a=>a.join(' ');
const S=(w,h,b,a='')=>`<svg class="GNs" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" ${a}>${b}</svg>`;
const pic=(n,x,y,w,h,mask,ex='')=>`<img alt="" class="im GNi" src="p/GN/${n}.webp" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${mask?`-webkit-mask:${mask};mask:${mask};-webkit-mask-composite:source-in;mask-composite:intersect;`:''}${ex}">`;

const T=(x,y,w,h,t,mx,c='',p=8,d=.3)=>`<div class="GNa ${c}" data-box style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;animation-delay:${d}s"><span data-fit="${w-2*p},${mx}">${t}</span></div>`;
const D=(c,x,y,w,h,st='',i='')=>`<div class="${c}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;${st}">${i}</div>`;
const GO=(x,y,w,t,o,d=1.5)=>`<div class="GNb" style="left:${x}px;top:${y}px;width:${w}px">${BT(t,o,'s',d)}</div>`;
const kk=l=>l.map(t=>['n GNk',t]);



GN('02','Race clock','blue',170,(o,m)=>{const ck=o.clk||'09:45',fs=(m?55:72)*(ck.length>5?(m?.66:.68):1);return m?`<div class="GNrc" style="left:10px;top:9px;width:370px;height:82px"></div><div class="GNsc" style="left:176px;top:17px;width:196px;height:66px"></div>`+BX(20,14,146,72,kk(['Workshop','closes in']),.2,34)+`<div class="GNa GNdg" data-box style="left:176px;top:17px;width:196px;height:66px"><span data-t="1" data-fs0="55" style="font-size:${fs.toFixed(1)}px">${ck}</span></div>`+GO(14,96,362,'Join now',o)
:`<div class="GNrc" style="left:14px;top:8px;width:706px;height:100px"></div><div class="GNsc" style="left:388px;top:17px;width:322px;height:82px"></div>`+BX(36,14,332,88,kk(['Workshop','closes in']),.2,52)+`<div class="GNa GNdg" data-box style="left:388px;top:17px;width:322px;height:82px"><span data-t="1" data-fs0="72" style="font-size:${fs.toFixed(1)}px">${ck}</span></div>`+GO(738,24,284,'Join now',o)},'The clock counts down for real, the red digits glow a little at every change.');





















    }
    {
      // src/plus/HN.js

const OC={};
const oc=(t,c)=>{t=String(t);if(/\bcp\b/.test(c))t=t.toUpperCase();const ar=/\ba\b/.test(c);if(ar)t=t.toUpperCase();const wt=/b7/.test(c)?700:/b8/.test(c)?800:900,k=wt+ar+t;if(OC[k]==null){CX.font=wt+(ar?' 200px RKArchivo':' 200px RKInter');const m=CX.measureText(t);OC[k]=((m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/2-m.width/2)/200*(ar?.8:1)}return OC[k]};

const SP=(p,n)=>{const w=p.join(' ').split(' ');let best,bv=1e9;const go=(i,k,L)=>{if(k==1){const l=[...L,w.slice(i).join(' ')],v=Math.max(...l.map(x=>x.length))*10-Math.min(...l.map(x=>x.length));if(v<bv){bv=v;best=l}return}for(let j=i+1;j<=w.length-k+1;j++)go(j,k-1,[...L,w.slice(i,j).join(' ')])};go(0,Math.min(n,w.length),[]);return best};
const I=(t,w,mx,col='#fff',c='',a='')=>`<div class="ln ${/\bl\b/.test(c)?'l':''}"><span class="i ${c}" data-fit="${w},${mx}" style="color:${col};${/\bl\b/.test(c)?'':`position:relative;left:${(-oc(t,c)).toFixed(4)}em`}" ${a}>${t}</span></div>`;
const Z=(x,y,w,h,inner,s='',c='',a='')=>`<div class="z ${c}" ${a} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${s}">${inner}</div>`;
const IM=(f,x,y,w,h,s='',c='')=>`<img alt="" class="p ${c}" src="p/HN/${f}.webp" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${s}">`;
const LM=(h,l,mx,gp)=>Math.min(mx,(h-gp*(l.length-1))/l.length/.7).toFixed(1);
const LX=(x,y,w,h,lines,d,mx,gp=11)=>`<div class="bx" style="left:${x-7}px;top:${y-14}px;width:${w+14}px;height:${h+28}px;--gp:${gp}px">${LN(lines,d,.18,w,LM(h,lines,mx,gp))}</div>`;
const TK=(s,c='#0b8f42')=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="${c}"/><path d="M6.4 12.5l3.7 3.7 7.5-8" fill="none" stroke="#fff" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" style="--d:1;animation:btdraw .4s var(--dl,1s) both"/></svg>`;
const BOX='data-box',VC='data-box data-vc';

const NB=(n,hue,h,m,inner,s='')=>`<div class="q bn bt n${n} ${m?'m':''}" style="${css(hue)};width:${m?390:1040}px;height:${m?h:116}px;${s}">${inner}</div>`;
const BW=(t,o,m,d=1.2,w=304,r=18)=>`<div class="bw" style="${m?'left:14px;right:14px;bottom:18px':`right:${r}px;top:25px;width:${w}px`}">${BT(t,o,'s',d)}</div>`;

const LC=(x,y,w,h,l,d,mx,gp=11)=>`<div class="bx" style="left:${x-7}px;top:${y-14}px;width:${w+14}px;height:${h+28}px;--gp:${gp}px">${l.map(([c,t],i)=>`<span class="L pc" data-w="${w}" data-x="${LM(h,l,mx,gp)}" style="--rk-pc:${c};color:${c};-webkit-text-fill-color:${c};animation-delay:${(d+i*.18).toFixed(2)}s">${t}</span>`).join('')}</div>`;
const J=a=>a.join(' ');


const WK=(x,y,w,h,t,col='g',d=.5,s='')=>{const c=/^[gw]$/.test(col)?col:'';return `<div class="bx ${c?'big3':''}" style="left:${x-6}px;top:${y-6}px;width:${w+12}px;height:${h+12}px;${s}"><span class="L ${c||'pc'} tmr" data-t="1" data-w="${w}" data-x="${(h/.7).toFixed(1)}" style="${c?'':`--rk-pc:${col};color:${col};-webkit-text-fill-color:${col};`}animation-delay:${d}s">${t}</span></div>`};

const LB=(x,y,w,h,t,col,mx,d=.2,c='b8')=>Z(x-8,y-5,w+16,h+10,I(t,w-4,mx,col,c),`animation-delay:${d}s`,'fd',BOX);

const NU=(x,y,w,h,n,col='g',d=.2,s='')=>{const c=/^[gw]$/.test(col);return `<div class="big3" style="${s}">${c?LX(x,y,w,h,[[col,String(n)]],d,300):LC(x,y,w,h,[[col,String(n)]],d,300)}</div>`};
const SW=n=>n==1?'spot':'spots';




piece('HN-02','Fifty ticks',(o,m)=>{const n=o.spots,T=o.tot,W=m?362:684,x=m?14:18,y=m?50:58,h=m?34:46,w=W/T,d=n>9,nw=m?(d?60:32):(d?82:42),X=m?x+(W-nw-294)/2:x+(W-nw-490)/2;return NB('02','green',170,m,`${m?NU(X,11,nw,32,n,'#07893f')+LC(X+nw+10,14,284,26,[['#10131c',`of ${T} ${SW(T)} left`]],.2,60):NU(X,12,nw,40,n,'#07893f')+LC(X+nw+16,15,474,34,[['#10131c',`of ${T} ${SW(T)} left`]],.2,80)}`+[...Array(T)].map((_,i)=>`<i class="tk2 ${i<n?'on':''}" style="left:${(x+i*w+w*.14).toFixed(2)}px;top:${y+(i<n?0:h*.42)}px;width:${(w*.72).toFixed(2)}px;height:${i<n?h:h*.58}px;animation-delay:${(.2+i*.02).toFixed(2)}s"></i>`).join('')+BW('Take one of them',o,m))},'Early: the ticks rise from left to right, then the gone ones drop low and go grey.');


















piece('HN-11','Beat the clock',(o,m)=>NB('11','blue',170,m,`<div class="rays"></div>`+(m?`${IM('glove',-20,14,122,69,'','pch')}${LX(110,17,110,62,['Beat',['w','the clock']],.8,50,12)}<div class="whp pop" style="left:232px;top:12px;width:144px;height:70px;animation-delay:.6s"></div>${LB(232,17,144,18,'Workshop closes in','#0b2f9c',14,.7)}${WK(244,39,120,34,o.clk||'06:30','#c4101e',.8)}`
:`${IM('glove',-18,4,192,108,'','pch')}${LX(192,16,212,84,['Beat',['w','the clock']],.8,80,14)}<div class="whp pop" style="left:424px;top:11px;width:280px;height:94px;animation-delay:.6s"></div>${LB(424,17,280,24,'Workshop closes in','#0b2f9c',23,.7)}${WK(444,47,240,49,o.clk||'06:30','#c4101e',.8)}`)+BW('Beat it now',o,m,1.5)),'Final: the glove punches in from the left and the clock card shakes from the hit.');































    }
    {
      // src/plus/AF.js

const fX=(x,y,w,h,l,d=.25,mx=120,gp=13)=>`<div class="bx" style="left:${x-7}px;top:${y-15}px;width:${w+14}px;height:${h+30}px;--gp:${gp}px">${LN(l,d,.18,w,Math.min(mx,(h-(l.length-1)*Math.max(10,gp))/l.length/.72))}</div>`;
const fI=(n,w,cx,top,m,o={})=>`<img alt="" class="im fI ${o.c||''}" src="p/AF/${n}.webp" style="width:${w}px;left:${((m?390:366)/2-w*cx).toFixed(1)}px;top:${top}px;${o.s||''}">`;
const fQ=(k,hue,m,inner,st='')=>`<div class="q f${k} ${m?'m':''}" style="${css(hue)};width:${m?390:366}px;height:${m?512:900}px;${st}">${inner}</div>`;
const fG=(a,b,c,d,col='var(--b)')=>`<div class="sh" style="background:linear-gradient(${col} ${a}%,transparent ${b}%,transparent ${c}%,${col} ${d}%)"></div>`;
const fT=(o,m)=>m?'09:45':'09:45';
const fGb=o=>{const a=o.gb.split(' ');return [a[0],a.slice(1).join(' ')]};











const fC=[['#7a2cff','#3d0bb0'],['#0d7bff','#063fae'],['#00a88a','#00594c'],['#ff7a1a','#b23c00'],['#ff2d6f','#a00842'],['#1c1c24','#000']];






piece('AF-09','Scoreboard',(o,m)=>fQ('09','red',m,
 `<div class="lb"><div class="ld"><div class="lt" data-box><b data-fit="${m?230:286},${m?46:70}">SPOTS</b></div><div class="l3" data-box><b data-fit="${m?210:300},${m?190:330}">${o.spots}</b></div><div class="lt" data-box><b data-fit="${m?230:286},${m?46:70}">LEFT</b></div></div></div>`+
 (m?fX(20,364,350,56,[['g','Take yours, {NAME}']],1,44):fX(20,640,326,120,(o.name?['Take yours,','{NAME}']:['Take','yours']),1,80,14))+
 BT('Take my spot',o),'--b:#140204;background:radial-gradient(90% 50% at 50% 38%,#a30b1c,transparent),#140204'),'No picture. The board flickers on row by row like a stadium scoreboard.');























piece('AF-21','Three reasons',(o,m)=>{const g=fGb(o),B=[[o.off,'off today','#1763ff','#062a94'],[o.n+' free','bonuses','#a427f5','#4a0a94'],[g[0],g[1],'#0fae57','#045227']];
 return fQ('21','blue',m,(m?fX(20,18,350,46,[['g','Why join today?']],.2,48):fX(20,34,326,134,['Why join','today?'],.2,96,15))+
 B.map((b,i)=>{const h=m?112:192,t=(m?82:196)+i*h;return `<div class="b3" style="top:${t}px;height:${h}px;background:linear-gradient(105deg,${b[2]},${b[3]});animation-delay:${.4+i*.25}s"><div class="nb" data-box><b class="n${i+1}">${i+1}</b></div>${fX(m?118:112,0,m?252:236,h,[['w',b[0]],['g',b[1]]],.6+i*.25,m?52:72,m?9:14)}</div>`}).join('')+
 BT('That works for me',o).replace('That works for me','I want all 3'),'--b:#030f38;background:#030f38')},'No picture. Three color bands slam in from the side, one per reason.');









    }
    {
      // src/plus/DF.js

const OC={};
const oc=(t,c)=>{t=String(t);if(/\bcp\b/.test(c))t=t.toUpperCase();const ar=/\ba\b/.test(c);if(ar)t=t.toUpperCase();const wt=/b7/.test(c)?700:/b8/.test(c)?800:900,k=wt+ar+t;if(OC[k]==null){CX.font=wt+(ar?' 200px RKArchivo':' 200px RKInter');const m=CX.measureText(t);OC[k]=((m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/2-m.width/2)/200*(ar?.8:1)}return OC[k]};

const SP=(p,n)=>{const w=p.join(' ').split(' ');let best,bv=1e9;const go=(i,k,L)=>{if(k==1){const l=[...L,w.slice(i).join(' ')],v=Math.max(...l.map(x=>x.length))*10-Math.min(...l.map(x=>x.length));if(v<bv){bv=v;best=l}return}for(let j=i+1;j<=w.length-k+1;j++)go(j,k-1,[...L,w.slice(i,j).join(' ')])};go(0,Math.min(n,w.length),[]);return best};
const I=(t,w,mx,col='#fff',c='',a='')=>`<div class="ln ${/\bl\b/.test(c)?'l':''}"><span class="i ${c}" data-fit="${w},${mx}" style="color:${col};${/\bl\b/.test(c)?'':`position:relative;left:${(-oc(t,c)).toFixed(4)}em`}" ${a}>${t}</span></div>`;
const Z=(x,y,w,h,inner,s='',c='',a='')=>`<div class="z ${c}" ${a} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${s}">${inner}</div>`;
const RT=(n,h,hue,m,inner,c='')=>`<div class="q bt b${n} ${c} ${m?'m':''}" style="${css(hue)};width:${m?390:366}px;height:${h}px">${inner}<div class="edge"></div></div>`;
const IM=(f,x,y,w,h,s='',c='')=>`<img alt="" class="p ${c}" src="p/DF/${f}.webp" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${s}">`;

const LX=(x,y,w,h,lines,d,mx,gp=11)=>{const T=lines.map(l=>Array.isArray(l)?l[1]:l).map(String),n=T.length,tall=n==1&&/[$,]/.test(T[0])?.9:.72,sp=T.slice(0,-1).reduce((a,t)=>a+(/,$/.test(t)?13:gp),0)+(n>1&&/\$/.test(T[0])?6:0);mx=Math.min(mx,(h+3-sp)/n/tall);return `<div class="bx" style="left:${x-7}px;top:${y-6}px;width:${w+14}px;height:${h+12}px;--gp:${gp}px">${LN(lines,d,.18,w,mx.toFixed(1))}</div>`};
const TK=(s,c='#0b8f42')=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="${c}"/><path d="M6.4 12.5l3.7 3.7 7.5-8" fill="none" stroke="#fff" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" style="--d:1;animation:btdraw .4s var(--dl,1s) both"/></svg>`;
const BOX='data-box',VC='data-box data-vc';



const FP=(k,hue,m,inner,s='')=>`<div class="q bt ff ${k} ${m?'m':''}" style="${css(hue)};width:${m?390:366}px;height:${m?512:900}px;${s}">${inner}<div class="edge"></div></div>`;
const RAY=(y=50)=>`<div class="rays" style="background:repeating-conic-gradient(from 4deg at 50% 50%,rgba(255,255,255,.13) 0 7deg,transparent 7deg 18deg);inset:auto;left:-50%;width:200%;top:calc(${y}% - 366px);height:732px"></div>`;
const ON=(x,y,w,h,s)=>`<div class="z" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;z-index:1;${s}"></div>`;
const EV=p=>p.map((t,i)=>[i==p.length-1?'g':'w',t]);
const PCT=o=>+(o.ai.join(' ').match(/(\d+)%/)||[0,100])[1];

const TN=(h,s)=>`<div style="--t:${H[h][2]};--e:${H[h][1]}">${s}</div>`;
const TALL=(x,y,w,h,sy,mx,t,d=.4,a='')=>{const k=h/sy;if(/,/.test(t))mx=Math.min(mx,k*.94);return `<div class="z big3" style="display:block;left:${x}px;top:${y+(h-k)/2}px;width:${w}px;height:${k}px;transform:scaleY(${sy})"><div class="bx" style="left:0;top:0;width:${w}px;height:${k}px"><span class="L g" data-w="${w-22}" data-x="${mx}" ${a} style="position:relative;left:-.8px;animation-delay:${d}s">${t}</span></div></div>`};





piece('DF-03','Everything you get',(o,m)=>{const W=m?390:366,y0=m?68:108,g=m?7:11,ph=((m?422:772)-y0-4*g-6)/5,x=m?14:14,w=W-2*x,iw=m?76:98,C=[['#2f86ff','#0a34b4'],['#a94bff','#5a12b0'],['#ff4a4f','#b00b18'],['#ff9a2e','#c94a00'],['#1fd87a','#06702f']];
const S='fill="none" stroke="#1a1200" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"',IC=[`<rect x="2.5" y="4" width="19" height="13" rx="2" ${S}/><path d="M10 7.700v5.600l4.800-2.800z" fill="#1a1200"/><path d="M8 21h8" ${S}/>`,`<rect x="6" y="6" width="12" height="12" rx="2" ${S}/><rect x="10" y="10" width="4" height="4" fill="#1a1200"/><path d="M9.500 2.500v3M14.500 2.500v3M9.500 18.500v3M14.500 18.500v3M2.500 9.500h3M2.500 14.500h3M18.500 9.500h3M18.500 14.500h3" ${S}/>`,`<path d="M4 14v-2a8 8 0 0116 0v2" ${S}/><rect x="2.500" y="13" width="5" height="7.500" rx="2" fill="#1a1200"/><rect x="16.500" y="13" width="5" height="7.500" rx="2" fill="#1a1200"/>`,`<path d="M12 2l3 6.500 7 .9-5.200 4.800 1.400 7L12 17.700 5.800 21.200l1.400-7L2 9.400l7-.9z" fill="#1a1200"/>`,`<path d="M4 12.800l5.400 5.400L20.500 6.300" ${S.replace('2.7','4.4')}/>`];
return FP('df03','blue',m,`
${IM('beams',m?-20:-74,m?-60:-10,m?430:514,m?764:914,'filter:brightness(1.3) saturate(1.3)','zoom')}
${Z(0,0,W,m?56:92,I('Everything you get',W-(m?70:44),44,'#fff'),'','hdr fd',BOX)}
${o.get.map((t,i)=>{const y=y0+i*(ph+g),p=m||t.length<9?[t]:SP([t],2),s=m?44:74;return `<div class="z plt rt" style="left:${x}px;top:${y}px;width:${w}px;height:${ph}px;background:linear-gradient(180deg,${C[i][0]},${C[i][1]});animation-delay:${.25+i*.25}s"><div class="z ico" style="left:0;top:0;width:${iw}px;height:${ph}px"><svg width="${s}" height="${s}" viewBox="0 0 24 24">${IC[i]}</svg></div>${Z(iw,0,w-iw,ph,p.map((l,j)=>I(l,w-iw-(m?32:34),m?40:50,j?'#ffe04a':'#fff','a')).join(''),`gap:${m?10:13}px`,'pt',BOX)}</div>`}).join('')}
${BT('Get it all now',o)}`)},'The five plates slam in one after another, light runs across the gold icons.');





















    }
    {
      // src/plus/HF.js

const OC={};
const oc=(t,c)=>{t=String(t);if(/\bcp\b/.test(c))t=t.toUpperCase();const ar=/\ba\b/.test(c);if(ar)t=t.toUpperCase();const wt=/b7/.test(c)?700:/b8/.test(c)?800:900,k=wt+ar+t;if(OC[k]==null){CX.font=wt+(ar?' 200px RKArchivo':' 200px RKInter');const m=CX.measureText(t);OC[k]=((m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/2-m.width/2)/200*(ar?.8:1)}return OC[k]};

const SP=(p,n)=>{const w=p.join(' ').split(' ');let best,bv=1e9;const go=(i,k,L)=>{if(k==1){const l=[...L,w.slice(i).join(' ')],v=Math.max(...l.map(x=>x.length))*10-Math.min(...l.map(x=>x.length));if(v<bv){bv=v;best=l}return}for(let j=i+1;j<=w.length-k+1;j++)go(j,k-1,[...L,w.slice(i,j).join(' ')])};go(0,Math.min(n,w.length),[]);return best};
const I=(t,w,mx,col='#fff',c='',a='')=>`<div class="ln ${/\bl\b/.test(c)?'l':''}"><span class="i ${c}" data-fit="${w},${mx}" style="color:${col};${/\bl\b/.test(c)?'':`position:relative;left:${(-oc(t,c)).toFixed(4)}em`}" ${a}>${t}</span></div>`;
const Z=(x,y,w,h,inner,s='',c='',a='')=>`<div class="z ${c}" ${a} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${s}">${inner}</div>`;
const RT=(n,h,hue,m,inner,c='')=>`<div class="q bt b${n} ${c} ${m?'m':''}" style="${css(hue)};width:${m?390:366}px;height:${h}px">${inner}<div class="edge"></div></div>`;
const IM=(f,x,y,w,h,s='',c='')=>`<img alt="" class="p ${c}" src="p/HF/${f}.webp" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${s}">`;

const LX=(x,y,w,h,lines,d,mx,gp=11)=>{const T=lines.map(l=>Array.isArray(l)?l[1]:l).map(String),n=T.length,tall=n==1&&/[$,]/.test(T[0])?.9:.72,sp=T.slice(0,-1).reduce((a,t)=>a+(/,$/.test(t)?13:gp),0)+(n>1&&/\$/.test(T[0])?6:0);mx=Math.min(mx,(h+3-sp)/n/tall);return `<div class="bx" style="left:${x-7}px;top:${y-6}px;width:${w+14}px;height:${h+12}px;--gp:${gp}px">${LN(lines,d,.18,w,mx.toFixed(1))}</div>`};
const TK=(s,c='#0b8f42')=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="${c}"/><path d="M6.4 12.5l3.7 3.7 7.5-8" fill="none" stroke="#fff" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" style="--d:1;animation:btdraw .4s var(--dl,1s) both"/></svg>`;
const BOX='data-box',VC='data-box data-vc';



const FP=(k,hue,m,inner,s='')=>`<div class="q bt ff ${k} ${m?'m':''}" style="${css(hue)};width:${m?390:366}px;height:${m?512:900}px;${s}">${inner}<div class="edge"></div></div>`;
const RAY=(y=50)=>`<div class="rays" style="background:repeating-conic-gradient(from 4deg at 50% 50%,rgba(255,255,255,.13) 0 7deg,transparent 7deg 18deg);inset:auto;left:-50%;width:200%;top:calc(${y}% - 366px);height:732px"></div>`;
const ON=(x,y,w,h,s)=>`<div class="z" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;z-index:1;${s}"></div>`;
const EV=p=>p.map((t,i)=>[i==p.length-1?'g':'w',t]);
const PCT=o=>+(o.ai.join(' ').match(/(\d+)%/)||[0,100])[1];

const TN=(h,s)=>`<div style="--t:${H[h][2]};--e:${H[h][1]}">${s}</div>`;

const FILL='fill="none" stroke-linecap="round" stroke-linejoin="round"';

const MN=t=>{const p=String(t).split(':').map(Number);return p.length===3?p[0]*60+p[1]:p[0]};
const SPT=n=>n==1?'spot':'spots';

const BIG=(x,y,w,h,t,{c='g',d=.3,a='',sx=1.06,sy=1.9,s='',wr=''}={})=>{CX.font='900 200px RKArchivo';const m=CX.measureText(String(t).toUpperCase()).width/200,fh=h/.7;let mx,Y=1,X=1;if(w/(m*.96)>=fh){mx=fh;X=Math.max(1,Math.min(sx,w/(m*1.02*fh)))}else mx=Math.min(fh/.82,w/(m*.84)/.82);const k=h*1.5/Y,W2=w+20;let sh=0;if(!/data-t/.test(a)&&w/(m*.96)<fh){const T9=String(t).toUpperCase(),of=()=>{const q=CX.measureText(T9);return ((q.actualBoundingBoxRight-q.actualBoundingBoxLeft)/2-q.width/2)/200},st=Math.max(.84,Math.min(.96,w/(m*fh))),n0=of();CX.fontStretch='extra-condensed';const c0=of();CX.fontStretch='normal';const e=c0+(n0-c0)*(st-.625)/.375;sh=-(e-n0*st)*Math.min(fh,mx)}
return `<div class="z ${c=='g'?'big3':''}" ${wr} style="display:block;left:${x-10}px;top:${y+h/2-k/2}px;width:${W2}px;height:${k}px;transform:scale(${X.toFixed(3)},${Y.toFixed(3)})"><div class="bx" style="left:0;top:0;width:${W2}px;height:${k}px"><span class="L ${c} ${/data-t/.test(a)?'tn':''}" data-w="${w/X}" data-x="${mx.toFixed(1)}" ${a} style="${sh?`position:relative;left:${sh.toFixed(2)}px;`:''}animation-delay:${d}s;${s}">${t}</span></div></div>`};
const CLK=(x,y,w,h,t,q={})=>BIG(x,y,w,h,t,{...q,a:'data-t="1"'});









piece('HF-05','Only so many spots left',(o,m)=>{const W=m?390:366,n=o.s3,N=o.tot,g=N-n,bx=m?22:26,bw=W-2*bx,by=m?366:690;return FP('hf05','purple',m,`${RAY(m?38:39)}
${LX(20,m?20:44,W-40,m?48:84,[['w','Only']],.1,m?62:106)}
<div class="z num pop" style="left:${m?84:28}px;top:${m?82:150}px;width:${W-(m?168:56)}px;height:${m?190:372}px;animation-delay:.3s"></div>
${BIG(m?100:46,m?100:186,W-(m?200:92),m?154:300,n,{d:.45,sx:1})}
${LX(20,m?290:548,W-40,m?46:104,m?[['g','Spots left']]:[['g','Spots left']],.75,m?62:92)}
${Z(bx,by,bw,m?34:46,`<i class="ful" style="width:${(g/N*100).toFixed(1)}%"></i>${I(`${g} of ${N} taken`,bw-24,m?17:21,'#fff','b8','data-min0')}`,'animation-delay:1.05s','bar fd',BOX)}
${BT('Claim my spot',o)}`)},'Final: Only, the number lands on its lit card, Spots left, then the bar fills to show how many are taken.');

piece('HF-06','The sum',(o,m)=>{const W=m?390:366,n=o.s2,N=o.tot,dx=m?84:64,dw=m?136:148,dh=m?70:134,lx=dx+dw+(m?18:10),lw=W-lx-(m?20:14),y1=m?24:44,y2=m?116:222,ry=m?206:396,b=m?424:772;const lab=(y,t,c,d)=>Z(lx,y,lw,dh,I(t,lw-8,m?52:46,c,'a'),`animation-delay:${d}s`,'up',BOX);return FP('hf06','red',m,`<div class="pp"></div>
<div data-n>${BIG(dx,y1,dw,dh,N,{c:'n',d:.1})}</div>${lab(y1,'spots','#14161d',.2)}
<div class="z fd" style="left:${m?26:16}px;top:${y2+dh/2-(m?8:10)}px;width:${m?42:38}px;height:${m?16:20}px;border-radius:3px;background:#d4101c;animation-delay:.6s"></div>${BIG(dx,y2,dw,dh,N-n,{c:'rd',d:.6})}${lab(y2,'gone','#d4101c',.7)}
<div class="z red" style="left:0;top:${ry}px;width:${W}px;height:${(m?512:900)-ry}px">${RAY(m?34:38)}</div>
${m?BIG(22,ry+30,184,b-ry-56,n,{d:1.3})+LX(222,ry+30,148,b-ry-56,[['w',SPT(n)],['g','left']],1.6,72,18):BIG(24,ry+30,W-48,234,n,{d:1.3})+LX(20,ry+294,W-40,58,[['w',SPT(n)+' left']],1.6,84)}
${BT('Take my spot',o)}`)},'Middle: no picture. 50 lands, the red number is taken away, then the answer slams into the red block.');







piece('HF-10','Three stages left',(o,m)=>{const W=m?390:366,T=o.clk,mn=MN(T),cur=mn<15?2:mn<30?1:0,y0=m?176:300,y1=m?420:766,g=m?6:9,th=(y1-y0-3*g)/4,a=m?330:338,z=m?150:140,wd=y=>a-(a-z)*(y-y0)/(y1-y0);return FP('hf10','blue',m,`${RAY(m?18:18)}
${m?LX(20,16,W-40,36,[['w','Workshop closes in']],.1,48):LX(20,34,W-40,46,[['w','Workshop closes in']],.1,60)}
${CLK(18,m?70:104,W-36,m?86:158,T)}
${['45 min','30 min','15 min','0'].map((t,i)=>{const y=y0+i*(th+g),w1=wd(y),w2=wd(y+th),e=(w1-w2)/2,cp=q=>`clip-path:polygon(0 0,100% 0,calc(100% - ${e}px) 100%,${e}px 100%)`,k=i<cur?'ps':i==cur?'on':i==3?'zr':'nx';return `<div class="z fnl ${k}" style="left:${(W-w1)/2}px;top:${y}px;width:${w1}px;height:${th}px;animation-delay:${.4+i*.2}s"><div class="z" style="inset:0;z-index:0;${cp()}"></div>${Z(0,0,w1,th,I(t,w2-(m?44:32),i==cur?(m?54:84):i==3?(m?44:72):(m?38:58),i==cur?'#1a1200':i<cur?'#7f93cf':'#fff','a'),'','',BOX)}</div>`}).join('')}
${BT('Join before 0',o)}`)},'Early: no picture. The stages go dark from the top, the one we are in lights up gold.');































    }
    {
      // src/plus/HT.js

const OC={};
const oc=(t,c)=>{t=String(t);if(/\bcp\b/.test(c))t=t.toUpperCase();const ar=/\ba\b/.test(c);if(ar)t=t.toUpperCase();const wt=/b7/.test(c)?700:/b8/.test(c)?800:900,k=wt+ar+t;if(OC[k]==null){CX.font=wt+(ar?' 200px RKArchivo':' 200px RKInter');const m=CX.measureText(t);OC[k]=((m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/2-m.width/2)/200*(ar?.8:1)}return OC[k]};

const SP=(p,n)=>{const w=p.join(' ').split(' ');let best,bv=1e9;const go=(i,k,L)=>{if(k==1){const l=[...L,w.slice(i).join(' ')],v=Math.max(...l.map(x=>x.length))*10-Math.min(...l.map(x=>x.length));if(v<bv){bv=v;best=l}return}for(let j=i+1;j<=w.length-k+1;j++)go(j,k-1,[...L,w.slice(i,j).join(' ')])};go(0,Math.min(n,w.length),[]);return best};
const I=(t,w,mx,col='#fff',c='',a='')=>`<div class="ln ${/\bl\b/.test(c)?'l':''}"><span class="i ${c}" data-fit="${w},${mx}" style="color:${col};${/\bl\b/.test(c)?'':`position:relative;left:${(-oc(t,c)).toFixed(4)}em`}" ${a}>${t}</span></div>`;
const Z=(x,y,w,h,inner,s='',c='',a='')=>`<div class="z ${c}" ${a} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${s}">${inner}</div>`;
const RT=(n,h,hue,m,inner,c='')=>`<div class="q bt b${n} ${c} ${m?'m':''}" style="${css(hue)};width:${m?390:366}px;height:${h}px">${inner}<div class="edge"></div></div>`;
const IM=(f,x,y,w,h,s='',c='')=>`<img alt="" class="p ${c}" src="p/HT/${f}.webp" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${s}">`;
const LX=(x,y,w,h,lines,d,mx,gp=11)=>`<div data-box class="wr" style="left:${x-13}px;top:${y-12}px;width:${w+26}px;height:${h+24}px"><div class="bx" style="left:6px;top:6px;width:${w+14}px;height:${h+12}px;--gp:${gp}px">${LN(lines,d,.18,w,mx)}</div></div>`;
const TK=(s,c='#0b8f42')=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="${c}"/><path d="M6.4 12.5l3.7 3.7 7.5-8" fill="none" stroke="#fff" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" style="--d:1;animation:btdraw .4s var(--dl,1s) both"/></svg>`;
const BOX='data-box',VC='data-box data-vc';



const TG=(on,w,h)=>`<div class="tg ${on?'on':''}" style="width:${w}px;height:${h}px"><b style="width:${h-10}px;height:${h-10}px;--k:${-(w-h)}px;left:${on?w-h+5:5}px"></b></div>`;
const CV=(f,w,r,cx,cy,X,Y,s='',c='zoom')=>IM(f,(X-cx*w).toFixed(1),(Y-cy*w*r).toFixed(1),w,(w*r).toFixed(1),s,c);

const UP=(m,H)=>H-(m?77:84);

const SL=n=>n==1?'Spot left':'Spots left';
const CLK=(x,y,w,h,t,mx,c='w',d=.4,st='')=>`<div data-box class="wr" style="left:${x-13}px;top:${y-12}px;width:${w+26}px;height:${h+24}px"><div class="bx" style="left:6px;top:6px;width:${w+14}px;height:${h+12}px"><span class="L ${c}" data-t="1" data-w="${w}" data-x="${mx}" style="font-variant-numeric:tabular-nums;animation-delay:${d}s;${st}">${t}</span></div></div>`;
const LB=(x,y,w,h,t,mx,col,d=.1,c='b8')=>Z(x,y,w,h,I(t,w-8,mx,col,c),`animation-delay:${d}s`,'fd',BOX);
const NM=(x,y,w,h,n,mx,d=.3,c='g')=>`<div class="big3">${LX(x,y,w,h,[[c,String(n)]],d,mx)}</div>`;
const GO='<linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#ffc62e"/><stop offset="1" stop-color="#e79400"/></linearGradient>';





piece('HT-03','Dot board',(o,m)=>{const n=o.s2,W=m?390:366,H=m?298:414,y=m?92:126,dw=m?29:27,gx=(W-40-10*dw)/9,B=UP(m,H)-(m?15:20),rw=Math.max(2,Math.ceil(o.tot/10)),dh=Math.min(m?18:27,(B-y)/rw*.8),gy=(B-y-rw*dh)/(rw-1),hh=m?56:82;return RT('h03',H,'red',m,`
${Z(16,m?10:16,m?116:138,hh+12,I(n,m?104:122,m?84:120,'#d20f1f','a'),'','pop',BOX)}
${m?Z(136,16,238,hh,I(SL(n),226,56,'#14161d','a'),'animation-delay:.2s','pop',BOX):Z(158,16,190,hh+12,I('Spot'+(n==1?'':'s'),176,50,'#14161d','a')+I('left',176,50,'#14161d','a'),'gap:13px;animation-delay:.2s','pop',BOX)}
${[...Array(o.tot)].map((_,i)=>`<i class="d3 ${i<n?'on':''}" style="left:${(20+(i%10)*(dw+gx)).toFixed(1)}px;top:${(y+(i/10|0)*(dh+gy)).toFixed(1)}px;width:${dw}px;height:${dh}px;animation-delay:${(.3+i*.02).toFixed(2)}s"></i>`).join('')}
${BT('Take my spot',o,'s',1.7)}`,'gfr')},'Middle: the red dots pop on row by row up to the real number, then everything stays still.');

const PX={0:'01110 11011 11011 11011 11011 11011 01110',1:'00110 01110 11110 00110 00110 00110 11111',2:'11110 00011 00011 01110 11000 11000 11111',3:'11110 00011 00011 01110 00011 00011 11110',4:'11011 11011 11011 11111 00011 00011 00011',5:'11111 11000 11000 11110 00011 00011 11110',6:'01110 11000 11000 11110 11011 11011 01110',7:'11111 00011 00011 00110 00110 01100 01100',8:'01110 11011 11011 01110 11011 11011 01110',9:'01110 11011 11011 01111 00011 00011 11110'};


piece('HT-05','Count badge',(o,m)=>{const n=o.s2,W=m?390:366,H=m?296:414,s=m?150:200,x=m?24:58,y=m?46:50,b=m?104:136;return RT('h05',H,'teal',m,`
<div class="rays"></div>
<div class="z ap5 pop" style="left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:${s*.24}px"><svg width="${s*.62}" height="${s*.62}" viewBox="0 0 48 48" fill="#1b1100"><path d="M13 4h22a6 6 0 0 1 6 6v11.500a7 7 0 0 0-5 6.700V29H12v-.8a7 7 0 0 0-5-6.700V10a6 6 0 0 1 6-6z"/><path d="M5.500 24a4.500 4.500 0 0 1 4.500 4.500V32h28v-3.500a4.500 4.500 0 1 1 7 3.740V38a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-5.760A4.500 4.500 0 0 1 5.500 24z"/><path d="M8 41h5v4H8zM35 41h5v4h-5z"/></svg></div>
${Z(x+s-b*.56,y-b*(m?.34:.24),b,b,I(n,b-(n<10?56:34),m?66:88,'#fff','a'),'','bd5',BOX)}
${m?LX(238,64,136,112,['Spot'+(n==1?'':'s'),['g','left']],.8,64,16):LX(20,270,W-40,46,[SL(n)],.8,66)}
${BT('Take my spot',o,'s',1.6)}`,'gfr')},'Middle: the red badge pops in with the real number and bumps once, the number never changes.');










const FLIP=(W,y,h,f0,p,gap,t)=>{const f=Math.min(f0,(p-gap-10)/.571),d=.571*f,ls=p-d,co=.286*f+ls,tot=4*p+co-gap,x0=(W-tot)/2;const tx=x0-gap/2+0;const pl=[0,1,2,3].map(k=>`<div class="fp" style="left:${(x0+k*p+(k>1?co:0)).toFixed(1)}px;top:${y}px;width:${p-gap}px;height:${h}px;animation-delay:${.3+k*.12}s"></div>`).join('');return pl+`<span class="ft" data-t="1" style="left:${(x0+(p-gap-d)/2).toFixed(1)}px;top:${y}px;height:${h}px;line-height:${h}px;font-size:${f}px;letter-spacing:${ls.toFixed(2)}px"><span style="background:linear-gradient(90deg,#14161d ${(2*p-ls/2-2).toFixed(1)}px,#fff 0 ${(2*p+co-ls/2-2).toFixed(1)}px,#14161d 0);-webkit-background-clip:text;background-clip:text;color:transparent;display:inline-block;height:${h}px">${t}</span></span>`+[0,1,2,3].map(k=>`<div class="fl0" style="left:${(x0+k*p+(k>1?co:0)).toFixed(1)}px;top:${y+h/2-1.5}px;width:${p-gap}px"></div>`).join('')};
































    }
    {
      // src/plus/DR.js

const OC={};
const oc=(t,c)=>{t=String(t);if(/\bcp\b/.test(c))t=t.toUpperCase();const ar=/\ba\b/.test(c);if(ar)t=t.toUpperCase();const wt=/b7/.test(c)?700:/b8/.test(c)?800:900,k=wt+ar+t;if(OC[k]==null){CX.font=wt+(ar?' 200px RKArchivo':' 200px RKInter');const m=CX.measureText(t);OC[k]=((m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/2-m.width/2)/200*(ar?.8:1)}return OC[k]};

const SP=(p,n)=>{const w=p.join(' ').split(' ');let best,bv=1e9;const go=(i,k,L)=>{if(k==1){const l=[...L,w.slice(i).join(' ')],v=Math.max(...l.map(x=>x.length))*10-Math.min(...l.map(x=>x.length));if(v<bv){bv=v;best=l}return}for(let j=i+1;j<=w.length-k+1;j++)go(j,k-1,[...L,w.slice(i,j).join(' ')])};go(0,Math.min(n,w.length),[]);return best};
const I=(t,w,mx,col='#fff',c='',a='')=>`<div class="ln ${/\bl\b/.test(c)?'l':''}"><span class="i ${c}" data-fit="${w},${mx}" style="color:${col};${/\bl\b/.test(c)?'':`position:relative;left:${(-oc(t,c)).toFixed(4)}em`}" ${a}>${t}</span></div>`;
const Z=(x,y,w,h,inner,s='',c='',a='')=>`<div class="z ${c}" ${a} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${s}">${inner}</div>`;
const RT=(n,h,hue,m,inner,c='')=>`<div class="q bt ${n} ${c} ${m?'m':''}" style="${css(hue)};width:${m?390:366}px;height:${h}px">${inner}<div class="edge"></div></div>`;
const IM=(f,x,y,w,h,s='',c='')=>`<img alt="" class="p ${c}" src="p/DR/${f}.webp" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${s}">`;
const LX=(x,y,w,h,lines,d,mx,gp=11)=>`<div class="bx" style="left:${x-7}px;top:${y-6}px;width:${w+14}px;height:${h+12}px;--gp:${gp}px">${LN(lines,d,.18,w,mx)}</div>`;
const TK=(s,c='#0b8f42')=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="${c}"/><path d="M6.4 12.5l3.7 3.7 7.5-8" fill="none" stroke="#fff" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" style="--d:1;animation:btdraw .4s var(--dl,1s) both"/></svg>`;
const BOX='data-box',VC='data-box data-vc';


const BTN=(t,o,d=1.6)=>BT(t,o,'s',d);
const XX=(s,c='#e02634')=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="${c}"/><path d="M8 8l8 8M16 8l-8 8" stroke="#fff" stroke-width="3.1" stroke-linecap="round"/></svg>`;

piece('DR-01','On your own or with us',(o,m)=>{const W=m?390:366,H=m?300:416,B=m?214:320,hh=m?52:68,rh=(B-hh)/3,c1=m?176:166,c2=(W-c1-10)/2,x2=c1,x3=c1+c2;return RT('d01',H,'blue',m,`
<div class="z" style="left:0;top:0;width:${W}px;height:${B+(m?0:0)}px;background:linear-gradient(#fff,#eaeef8);z-index:0"></div>
<div class="z up" style="left:${x3}px;top:${m?0:0}px;width:${c2+10}px;height:${B}px;background:linear-gradient(180deg,#25d46d,#0aa34b 45%,#057237);z-index:1;box-shadow:-8px 0 20px rgba(0,60,25,.25)"></div>
${Z(x2,0,c2,hh,I('Alone',c2-20,28,'#c30d1c','a'),'gap:9px','fd',VC)}
${Z(x3,0,c2+10,hh,I('With us',c2-18,28,'#fff','a'),'gap:9px','fd',VC)}
${Z(12,0,c1-14,hh,I('You get',c1-28,m?28:29,'#0b3fd0','a l','data-left'),'','l fd lp',VC)}
${['The plan','The tools','Real help'].map((t,i)=>{const y=hh+i*rh;return `<div class="z" style="left:14px;top:${y}px;width:${W-28}px;height:2px;background:linear-gradient(90deg,#b8c3da ${x3-14}px,rgba(255,255,255,.45) 0);z-index:2"></div>`+Z(12,y,c1-14,rh,I(t,c1-28,m?36:38,'#10131c','a l','data-left'),`animation-delay:${.3+i*.25}s`,'l up lp',VC)+Z(x2,y,c2,rh,XX(m?38:50),`animation-delay:${.4+i*.25}s`,'pop')+Z(x3,y,c2+10,rh,`<div style="--dl:${.7+i*.25}s;border-radius:50%;box-shadow:0 6px 12px rgba(0,50,20,.4)">${TK(m?38:50,'#04491f')}</div>`,`animation-delay:${.5+i*.25}s`,'pop')}).join('')}
${BTN('Join us now',o)}`)},'No picture. Red crosses land first, then the green column rises and ticks itself off.');























    }
    {
      // src/plus/HR.js

const OC={};
const oc=(t,c)=>{t=String(t);if(/\bcp\b/.test(c))t=t.toUpperCase();const ar=/\ba\b/.test(c);if(ar)t=t.toUpperCase();const wt=/b7/.test(c)?700:/b8/.test(c)?800:900,k=wt+ar+t;if(OC[k]==null){CX.font=wt+(ar?' 200px RKArchivo':' 200px RKInter');const m=CX.measureText(t);OC[k]=((m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/2-m.width/2)/200*(ar?.8:1)}return OC[k]};

const SP=(p,n)=>{const w=p.join(' ').split(' ');let best,bv=1e9;const go=(i,k,L)=>{if(k==1){const l=[...L,w.slice(i).join(' ')],v=Math.max(...l.map(x=>x.length))*10-Math.min(...l.map(x=>x.length));if(v<bv){bv=v;best=l}return}for(let j=i+1;j<=w.length-k+1;j++)go(j,k-1,[...L,w.slice(i,j).join(' ')])};go(0,Math.min(n,w.length),[]);return best};
const I=(t,w,mx,col='#fff',c='',a='')=>`<div class="ln ${/\bl\b/.test(c)?'l':''}"><span class="i ${c}" data-fit="${w},${mx}" style="color:${col};${/\bl\b/.test(c)?'':`position:relative;left:${(-oc(t,c)).toFixed(4)}em`}" ${a}>${t}</span></div>`;
const Z=(x,y,w,h,inner,s='',c='',a='')=>`<div class="z ${c}" ${a} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${s}">${inner}</div>`;
const RT=(n,h,hue,m,inner,c='')=>`<div class="q bt ${n} ${c} ${m?'m':''}" style="${css(hue)};width:${m?390:366}px;height:${h}px">${inner}<div class="edge"></div></div>`;
const IM=(f,x,y,w,h,s='',c='')=>`<img alt="" class="p ${c}" src="p/HR/${f}.webp" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${s}">`;
const LX=(x,y,w,h,lines,d,mx,gp=11)=>`<div class="bx" style="left:${x-7}px;top:${y-6}px;width:${w+14}px;height:${h+12}px;--gp:${gp}px">${LN(lines,d,.18,w,mx)}</div>`;
const TK=(s,c='#0b8f42')=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="${c}"/><path d="M6.4 12.5l3.7 3.7 7.5-8" fill="none" stroke="#fff" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" style="--d:1;animation:btdraw .4s var(--dl,1s) both"/></svg>`;
const BOX='data-box',VC='data-box data-vc';


const BTN=(t,o,d=1.6)=>BT(t,o,'s',d);
const XX=(s,c='#e02634')=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="${c}"/><path d="M8 8l8 8M16 8l-8 8" stroke="#fff" stroke-width="3.1" stroke-linecap="round"/></svg>`;


const TMR=(x,y,w,h,t,mx,g='w',d=.4)=>`<div class="bx" style="left:${x-7}px;top:${y-6}px;width:${w+14}px;height:${h+12}px"><span class="L ${g} tm9" data-t="1" data-w="${w}" data-x="${mx}" style="animation-delay:${d}s">${t}</span></div>`;
const WC='Workshop closes in',sp=n=>+n==1?'spot':'spots',MN=t=>{const[a,b]=t.split(':');return +a+b/60};

const NW=o=>o.low.includes('oday')?o.low+' '+o.now:o.low+' '+o.now+' now';











piece('HR-06','50 spots, 18 left',(o,m)=>{const W=m?390:366,H=m?300:414,n=o.s2,Y=H-(m?77:84),B=Y-(m?14:14),mx=m?180:212,cw=m?98:152,xa=m?168:22,xb=m?276:W-22-cw,h=Math.max(12,mx*n/o.tot),ns=m?74:116,nh=ns*.86;const c=(x,h,v,k,d)=>{const inn=h>nh+18;return `<div class="z cl ${k}" style="left:${x}px;top:${B-h}px;width:${cw}px;height:${h}px;animation-delay:${d}s"></div>${Z(x,inn?B-h+(m?8:12):B-h-nh-2,cw,nh,I(v,cw-(m?18:26),ns,inn?'#fff':'#d3121f','a'),`z-index:5;animation-delay:${d+.5}s`,'fd',BOX)}`};return RT('h06',H,'blue',m,`
${m?Z(10,8,152,Y-16,I(o.tot+' spots.',138,50,'#10131c','a')+I(n+' left.',138,60,'#d3121f','a'),'gap:22px','pop',BOX):Z(16,20,W-32,56,`<div style="display:flex;gap:13px">${I(o.tot+' spots.',160,42,'#10131c','a')}${I(n+' left.',150,42,'#d3121f','a')}</div>`,'','pop','data-left')}
${c(xa,mx,o.tot,'',.3)}${c(xb,h,n,'r',.6)}
<div class="z ft6" style="left:${m?158:14}px;right:${m?8:14}px;top:${B}px;height:5px"></div>
${BTN('Take my spot',o)}`)},'Middle: the red column drops from full height down to the number that is left.');





piece('HR-09','Going under',(o,m)=>{const W=m?390:366,H=m?300:414,n=o.s2,s=m?400:430,wl=m?148:226,t=wl-s*.55,x=(W-s)/2;return RT('h09',H,'blue',m,`
${IM('sea',x,t,s,s,'filter:brightness(1.35) saturate(1.25)','fd')}
${LX(28,m?14:26,W-56,m?32:38,['Going, going'],.2,m?38:52)}
<div class="big3 snk">${LX(m?90:40,m?56:80,W-(m?180:80),m?106:166,[['g',''+n]],.5,m?144:226)}</div>
<img alt="" class="p" src="p/HR/sea.webp" style="z-index:4;left:${x}px;top:${t}px;width:${s}px;height:${s}px;filter:brightness(1.35) saturate(1.25);-webkit-mask:linear-gradient(transparent 52%,rgba(0,0,0,.5) 55%,rgba(0,0,0,.5) 58%,#000 64%)">
<div style="position:absolute;inset:0;z-index:5">${LX(20,m?178:270,W-40,m?32:42,[sp(n)+' left'],.8,m?44:60)}</div>
${BTN('Claim my spot',o)}`,'gfr')},'Middle: the gold number sinks slowly while the waves roll and splash in front of it.');

































    }
    {
      // src/plus/AR.js

const BX=(x,y,w,h,l,d,mx)=>`<div class="bx" style="left:${x-6}px;top:${y-4}px;width:${w+12}px;height:${h+8}px;--gp:9px">${LN(l,d,.18,w,mx)}</div>`;
const AC=(code,name,hue,H,M,f,note)=>piece(code,name,(o,m)=>`<div class="q ar ${code.toLowerCase()} ${m?'m':''}" style="${css(hue)};width:${m?390:366}px;height:${m?M:H}px">${f(o,m)}</div>`,note);

const AI=(n,x,y,w,s='')=>`<img alt="" class="im ari" src="p/AR/${n}.webp" style="left:${x}px;top:${y}px;width:${w}px;${s}">`;
const AS=(t,x,y,w,h,d=.9,mx=20)=>`<div class="ars" data-box data-vc style="left:${x}px;top:${y-5}px;width:${w}px;height:${h+10}px"><b data-fit="${w-10},${mx}" style="animation-delay:${d}s">${t}</b></div>`;
const AT=(x,y,w,h,mx,t='09:45',d=.9)=>`<div class="bx" style="left:${x-6}px;top:${y-5}px;width:${w+12}px;height:${h+10}px"><span class="L g" data-t="1" data-w="${w}" data-x="${mx}" style="animation-delay:${d}s;font-variant-numeric:tabular-nums">${t}</span></div>`;
const AB=(t,o,d=1.2)=>BT(t,o,'s',d);















AC('AR-08','Take your seat','red',404,300,(o,m)=>AI('seats',m?-10:-22,m?-78:-8,410,'filter:brightness(1.4) saturate(1.1);')+'<div class="ash"></div>'+BX(18,m?16:22,m?354:330,m?78:112,[['w','Only '+o.spots],['g',(o.spots==1?'spot':'spots')+' left']],.3,m?46:66)+AB('Claim my spot',o),'The spotlight switches on over the one gold lit seat.');




































    }
    {
      // src/plus/JR.js

const BX=(x,y,w,h,l,d,mx,gp=9)=>`<div class="bx" style="left:${x-7}px;top:${y}px;width:${w+14}px;height:${h}px;--gp:${gp}px">${LN(l,d,.18,w,Math.min(mx||140,(h-gp*(l.length-1)-6)/l.length/.71).toFixed(1))}</div>`;
const J=a=>a.join(' ');
const S=(x,y,w,h,vb,b,a='')=>`<svg class="JRs" style="left:${x}px;top:${y}px" width="${w}" height="${h}" viewBox="${vb}" ${a}>${b}</svg>`;
const pic=(n,x,y,w,h,mask,ex='')=>`<img alt="" class="im JRi" src="p/JR/${n}.webp" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${mask?`-webkit-mask:${mask};mask:${mask};-webkit-mask-composite:source-in;mask-composite:intersect;`:''}${ex}">`;

const T=(x,y,w,h,t,mx,c='',st='',p=8)=>`<div class="JRa ${c}" data-box style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${st}"><span data-fit="${w-2*p},${mx}">${t}</span></div>`;
const D=(x,y,w,h,c,st='',in_='')=>`<div class="${c}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${st}">${in_}</div>`;
const ck=(c='#fff',w=4)=>`<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.8l5 5L19.5 6.8"/></svg>`;
const INK=`<svg width="0" height="0" style="position:absolute"><filter id="JRink"><feTurbulence baseFrequency=".022" numOctaves="1" seed="4"/><feDisplacementMap in="SourceGraphic" scale="2.6" xChannelSelector="R" yChannelSelector="G"/></filter><filter id="JRst"><feTurbulence type="fractalNoise" baseFrequency=".32" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -7 5.6"/><feComposite in="SourceGraphic" operator="in"/></filter></svg>`;
const PN=(c,name,hue,hc,hp,f,note,cls='')=>piece('JR-'+c,name,(o,m)=>`<div class="q bn JR${c} ${cls} ${m?'m':''}" style="${css(hue)};width:${m?390:366}px;height:${m?hp:hc}px">${f(o,!!m,m?390:366,m?hp:hc)}</div>`,note);
const lwz=o=>o.low.replace(/^Today, ?j/,'J');
const CK9=(x,y,w,h,t,mx,c='',st='',p=4)=>`<div class="JRa JRck ${c}" data-box style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${st}"><span data-t="1" data-fit="${w-2*p},${mx}">${t}</span></div>`;
const NM=(x,y,w,h,n,mx,c='',st='',p=4)=>T(x,y,w,h,n,mx,'JRnm '+(String(n)[0]=='1'?'o1 ':'')+c,st,p);

const SP=n=>n==1?'Spot':'Spots';

PN('01','Flip score cards','blue',408,300,(o,m,W,H)=>{const n=o.spots,d=[...String(n)],cw=m?(d.length>1?88:120):(d.length>1?150:176),ch=m?160:196,g=m?8:12,tw=d.length*cw+(d.length-1)*g,x0=m?20+(184-tw)/2:(W-tw)/2,y=m?40:44;
return D(m?10:14,m?16:16,m?204:W-28,m?14:16,'JRp JRrd2')+d.map((c,i)=>{const x=x0+i*(cw+g);return D(x+3,y+7,cw-6,ch,'JRp JRsd b')+D(x,y,cw,ch,'JRp JRsd',`animation-delay:${.2+i*.2}s`)+[.24,.76].map(k=>D(x+cw*k-7,y-(m?28:32),14,m?48:54,'JRp JRrn')).join('')+NM(x+4,y+(m?20:22),cw-8,ch-(m?26:30),c,m?158:196,'JRred',`font-stretch:${m?84:100}%;animation-delay:${.3+i*.2}s`,3)}).join('')
+(m?BX(226,20,152,184,[['w',SP(n)],['g','left']],.7,80):BX(18,252,W-36,62,[['w',SP(n)+' left']],.7,76))+BT('Take my spot',o,'s',1.4)},'Early: the score cards flip over from a higher number and stop on the real one. Works for any number 1 to 50.');



PN('03','One book on the shelf','green',412,300,(o,m,W,H)=>{const n=o.s3;return m?pic('book',-78,-86,430,430,'linear-gradient(90deg,#000 84%,transparent 99%)','filter:brightness(1.3) saturate(1.2);')+NM(58,22,160,176,n,190,'JRgo','',4)+BX(248,22,128,180,[['w','Only'],['w',SP(n)],['g','left']],.5,56)+BT('Take mine',o,'s',1.3)
:pic('book',-86,-104,526,526,'','filter:brightness(1.3) saturate(1.2);')+BX(88,24,190,54,[['w','Only']],.3,56)+NM(84,76,198,156,n,196,'JRgo','animation-delay:.6s',2)+BX(88,232,190,72,[['w',SP(n)],['g','left']],.7,48).replace('--gp:9px','--gp:8px')+BT('Take mine',o,'s',1.3)},'Final: a warm spotlight fades up on the last book, dust floats in the light.');

const CUP=(n,cx,cy,rx,ry,mx)=>{const R=n<=3?1:n<=10?2:n<=18?3:n<=32?4:5,c=[];let left=n;for(let i=0;i<R;i++){const k=Math.round(left/(R-i));c.push(k);left-=k}c.sort((a,b)=>a-b);if(R>2){const l=c.pop();c.splice(R>>1,0,l)}const big=Math.max(...c),s=Math.min(mx,2*rx*(big>4?1.02:.92)/big),sh=s*1.673;return c.map((k,i)=>{const t=R==1?.55:i/(R-1),y=cy+ry*(-.42+1.2*t),sp=Math.min(s*1.12,2*rx*.98/Math.max(k,1));return [...Array(k)].map((_,j)=>{const x=cx+(j-(k-1)/2)*sp;return `<i class="JRp JRcs" style="left:${x-s*.5}px;top:${y-s*.2}px;width:${s}px;height:${s*.3}px"></i><img alt="" class="JRcu" src="p/JR/cup.webp" style="left:${x-s*.5}px;top:${y-sh+s*.06}px;width:${s}px;height:${sh}px;animation-delay:${(.3+(i*k+j)*.05).toFixed(2)}s">`}).join('')}).join('')};












































    }
    // src/plus/css.js
/* Built from the approved designs. One style sheet per design family, used only inside its own box. */
const FRAME = ":host{color:#fff}#w{position:relative;width:100%;overflow:hidden;contain:layout paint;will-change:transform,opacity;backface-visibility:hidden;-webkit-backface-visibility:hidden}#w.panel{position:absolute;inset:0;animation:np-side .58s cubic-bezier(.16,1,.3,1) both}#w.panel.bleed .q{overflow:visible!important;border-radius:0!important;background:none!important}#w.panel.bleed .q>.edge{display:none!important}#w.panel.bleed .rays{inset:auto!important;left:-140%!important;width:380%!important;top:calc(38% - 1300px)!important;height:2600px!important;-webkit-mask:radial-gradient(closest-side,#000 18%,transparent 92%)!important;mask:radial-gradient(closest-side,#000 18%,transparent 92%)!important}#w.pin,#w.above{animation:np-down .44s cubic-bezier(.22,1,.36,1) both}#w.dm{animation:np-up .44s cubic-bezier(.22,1,.36,1) both}#w.pin,#w.dm,#w.above{overflow:visible;contain:none}\n#w.panel.out{animation:none;transform:translate3d(105%,0,0);opacity:0;transition:transform .46s ease-in,opacity .46s}\n#r,#b{position:absolute;left:0;top:0;transform-origin:0 0}#r{z-index:1}#b{z-index:0;filter:blur(22px) saturate(1.05);pointer-events:none}#b *{animation-duration:.001s!important;animation-delay:0s!important}\n#r.fx{-webkit-mask:linear-gradient(90deg,transparent,#000 12px,#000 calc(100% - 12px),transparent);mask:linear-gradient(90deg,transparent,#000 12px,#000 calc(100% - 12px),transparent)}#r.fy{-webkit-mask:linear-gradient(transparent,#000 12px,#000 calc(100% - 12px),transparent);mask:linear-gradient(transparent,#000 12px,#000 calc(100% - 12px),transparent)}\n#w.still,#w.still *,#w.still ::before,#w.still ::after{animation-duration:.001s!important;animation-delay:0s!important;animation-iteration-count:1!important}\na:focus-visible{outline:3px solid #fff;outline-offset:2px}\n@keyframes np-side{from{transform:translate3d(100%,0,0)}}@keyframes np-down{from{opacity:0;transform:translate3d(0,-14px,0)}}@keyframes np-up{from{opacity:0;transform:translate3d(0,14px,0)}}";
const CSS = {
"WC": ".q,.q *{box-sizing:border-box}\n.q{position:relative;overflow:hidden;background:var(--b);background:radial-gradient(75% 42% at 50% 47%,color-mix(in srgb,var(--c) 78%,transparent),transparent),var(--b);font-family:RKArchivo;color:#fff;isolation:isolate;-webkit-font-smoothing:antialiased;line-height:1}\n.q .im{position:absolute;max-width:none;z-index:0;-webkit-mask:linear-gradient(transparent,#000 14%,#000 88%,transparent)}\n.q .im.sd{-webkit-mask:linear-gradient(transparent,#000 14%,#000 88%,transparent),linear-gradient(90deg,transparent,#000 24%,#000 76%,transparent);-webkit-mask-composite:source-in;mask-composite:intersect}\n.sh{position:absolute;inset:0;z-index:1;background:linear-gradient(rgba(0,0,0,.55),transparent 27%,transparent 66%,rgba(0,0,0,.8) 84%,#000);background:linear-gradient(color-mix(in srgb,var(--b) 78%,transparent),transparent 27%,transparent 66%,color-mix(in srgb,var(--b) 88%,transparent) 84%,var(--b))}\n.k{position:absolute;left:0;right:0;z-index:3}\n.L{display:block;width:max-content;margin:0 auto;white-space:nowrap;font-weight:900;line-height:1;text-box:trim-both cap alphabetic;padding:.16em .04em;margin-block:-.16em;letter-spacing:-.02em;word-spacing:.05em;text-transform:uppercase;color:transparent;background:var(--g);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 .022em 0 var(--e)) drop-shadow(0 .1em .16em rgba(0,0,0,.42));animation:qsl .7s cubic-bezier(.22,1,.36,1) both}\n.L+.L{margin-top:calc(-.16em + var(--gp,13px))}\n.g{--g:linear-gradient(180deg,#fffdf0 14%,#ffe690 38%,#ffbe32 58%,#ffd768 72%,#fff0b8 88%)}\n.w{--g:linear-gradient(180deg,#fff 26%,var(--t) 90%)}\n.L.n{color:#0b1c52;background:none;filter:none;-webkit-text-fill-color:#0b1c52}\n.rw{position:absolute;left:20px;right:20px;z-index:3;display:grid;gap:11px}\n.rw>div{display:grid;grid-template-columns:62px minmax(0,1fr) auto;align-items:center;height:72px;background:linear-gradient(180deg,#fff,#e8eeff);border:2.5px solid #ffc93c;border-radius:16px;overflow:hidden;box-shadow:0 9px 18px rgba(0,0,0,.35);animation:rin .5s cubic-bezier(.22,1,.36,1) both}\n.rw .ic{align-self:stretch;display:grid;place-items:center;background:radial-gradient(circle at 50% 40%,#3f86ff,#0c37b4)}\n.rw .ic img{width:50px;height:50px;object-fit:contain}\n.rw p{margin:0;padding:0 6px 0 13px;display:grid;justify-items:center}\n.rw u{width:36px;height:36px;margin-right:12px;border-radius:50%;background:linear-gradient(180deg,#ff3f4b,#c80a18);display:grid;place-items:center}\n.rw u svg{width:18px;height:18px}\n.m .rw{left:16px;right:16px;gap:7px}\n.m .rw>div{height:48px;border-radius:12px;grid-template-columns:46px minmax(0,1fr) auto}\n.m .rw .ic img{width:36px;height:36px}\n.m .rw u{width:27px;height:27px;margin-right:9px}\n.q img{display:block}\n.L,.B{will-change:transform}\n@keyframes qsl{from{opacity:0;transform:translateY(18px) scale(.95)}to{opacity:1;transform:none}}\n@keyframes rin{from{opacity:0;transform:translateX(60px)}}",
"CF": ".q,.q *{box-sizing:border-box}\n.q{position:relative;overflow:hidden;background:var(--b);background:radial-gradient(75% 42% at 50% 47%,color-mix(in srgb,var(--c) 78%,transparent),transparent),var(--b);font-family:RKArchivo;color:#fff;isolation:isolate;-webkit-font-smoothing:antialiased;line-height:1}\n.L{display:block;width:max-content;margin:0 auto;white-space:nowrap;font-weight:900;line-height:1;text-box:trim-both cap alphabetic;padding:.16em .04em;margin-block:-.16em;letter-spacing:-.02em;word-spacing:.05em;text-transform:uppercase;color:transparent;background:var(--g);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 .022em 0 var(--e)) drop-shadow(0 .1em .16em rgba(0,0,0,.42));animation:qsl .7s cubic-bezier(.22,1,.36,1) both}\n.L+.L{margin-top:calc(-.16em + var(--gp,13px))}\n.g{--g:linear-gradient(180deg,#fffdf0 14%,#ffe690 38%,#ffbe32 58%,#ffd768 72%,#fff0b8 88%)}\n.w{--g:linear-gradient(180deg,#fff 26%,var(--t) 90%)}\n.bx{position:absolute;z-index:3;display:flex;flex-direction:column;justify-content:center;align-items:center}\n.bx .L,.vs .L{margin-inline:0;align-self:center;justify-self:center}\n.L,.B{will-change:transform}\n.bt{border-radius:0;font-family:RKInter}\n.bt .ln{display:grid;justify-items:center}\n.bt .i{font:900 40px/1 RKInter;letter-spacing:-.035em;margin-right:.035em;white-space:nowrap;text-box:trim-both cap alphabetic}\n.bt .z{position:absolute;z-index:3;display:grid;place-content:center;justify-items:center}\n.bt .edge{position:absolute;inset:0;border-radius:inherit;border:1.5px solid rgba(255,255,255,.22);z-index:8;pointer-events:none}\n.bt .L{font-family:RKArchivo}\n.cf08{background:radial-gradient(90% 60% at 50% 50%,#ff5a4a,#c30d1c 55%,#5d040c)!important}\n.cf08 .blk{position:absolute;z-index:3;animation:cfroll .7s cubic-bezier(.22,1,.36,1) both;filter:drop-shadow(0 16px 18px rgba(50,0,4,.55))}\n.cf08 .tf{position:absolute;left:0;right:0;top:0;clip-path:polygon(24px 0,calc(100% - 24px) 0,100% 100%,0 100%)}\n.cf08 .ff8{position:absolute;left:0;right:0;border-radius:0 0 14px 14px;box-shadow:inset 0 3px 0 rgba(255,255,255,.65),inset 0 -8px 0 rgba(0,0,0,.28)}\n.cf08 .skw i{display:block;width:100%;height:100%;border-radius:9px;background:#ff2b3a;box-shadow:0 2px 4px rgba(0,0,0,.5);transform:rotate(-4deg);animation:cfsk .35s both}\n.cf08 .skw{place-content:stretch;justify-items:stretch;z-index:4}\n@keyframes qsl{from{opacity:0;transform:translateY(18px) scale(.95)}to{opacity:1;transform:none}}\n@keyframes btdraw{from{stroke-dashoffset:var(--d)}}\n@keyframes cfroll{from{opacity:0;transform:perspective(900px) rotateX(70deg) translateY(-30px)}}\n@keyframes cfsk{from{transform:rotate(-4deg) scaleX(0)}}",
"BT": ".q,.q *{box-sizing:border-box}\n.q{position:relative;overflow:hidden;background:var(--b);background:radial-gradient(75% 42% at 50% 47%,color-mix(in srgb,var(--c) 78%,transparent),transparent),var(--b);font-family:RKArchivo;color:#fff;isolation:isolate;-webkit-font-smoothing:antialiased;line-height:1}\n.L{display:block;width:max-content;margin:0 auto;white-space:nowrap;font-weight:900;line-height:1;text-box:trim-both cap alphabetic;padding:.16em .04em;margin-block:-.16em;letter-spacing:-.02em;word-spacing:.05em;text-transform:uppercase;color:transparent;background:var(--g);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 .022em 0 var(--e)) drop-shadow(0 .1em .16em rgba(0,0,0,.42));animation:qsl .7s cubic-bezier(.22,1,.36,1) both}\n.L+.L{margin-top:calc(-.16em + var(--gp,13px))}\n.g{--g:linear-gradient(180deg,#fffdf0 14%,#ffe690 38%,#ffbe32 58%,#ffd768 72%,#fff0b8 88%)}\n.w{--g:linear-gradient(180deg,#fff 26%,var(--t) 90%)}\n.bn::after,.cd::after,.gfr::after{content:\"\";position:absolute;inset:0;border-radius:inherit;border:2.5px solid transparent;background:linear-gradient(180deg,#fff0bd,#e0a93c 35%,#a06a14 65%,#ffdf8c) border-box;-webkit-mask:linear-gradient(#000 0 0) padding-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;z-index:8;pointer-events:none}\n.bx{position:absolute;z-index:3;display:flex;flex-direction:column;justify-content:center;align-items:center}\n.bx .L,.vs .L{margin-inline:0;align-self:center;justify-self:center}\n.L,.B{will-change:transform}\n.bt{border-radius:26px;font-family:RKInter}\n.bt .ln{display:grid;justify-items:center}\n.bt .ln.l{justify-items:start}\n.bt .i{font:900 40px/1 RKInter;letter-spacing:-.035em;margin-right:.035em;white-space:nowrap;text-box:trim-both cap alphabetic}\n.bt .i.b8{font-weight:800;letter-spacing:-.025em;margin-right:.025em}\n.bt .z{position:absolute;z-index:3;display:grid;place-content:center;justify-items:center}\n.bt .z.l{justify-content:start;justify-items:start}\n.bt svg{display:block}\n.bt .pop{animation:btpop .6s .15s cubic-bezier(.22,1,.36,1) both}\n.bt .edge{position:absolute;inset:0;border-radius:inherit;border:1.5px solid rgba(255,255,255,.22);z-index:8;pointer-events:none}\n.b08{background:radial-gradient(80% 70% at 50% 68%,#2f86ff,#0b3fd0 55%,#041a66)!important}\n.b08 .sb{background:#fff;border-radius:99px;box-shadow:0 16px 30px rgba(0,10,60,.5)}\n.bt .L{font-family:RKArchivo}\n.rays{position:absolute;inset:-40%;z-index:0;background:repeating-conic-gradient(from 4deg at 50% 54%,rgba(255,255,255,.13) 0 7deg,transparent 7deg 18deg);-webkit-mask:radial-gradient(closest-side,#000 10%,transparent 78%);animation:btrays 4s cubic-bezier(.2,.6,.2,1) both}\n.big3 .L.g{filter:drop-shadow(0 2px 0 #b06d00) drop-shadow(0 2px 0 #8a5200) drop-shadow(0 2px 0 #6b3d00) drop-shadow(0 14px 16px rgba(0,0,0,.5))}\n.b08 .sb{border:3px solid #ffc93c;background:linear-gradient(180deg,#fff,#dfe8ff)}\n.ring{position:absolute;z-index:2;--bp:var(--pc)}\n.ring>div{position:absolute;border-radius:50%}\n.ring .tk{inset:-2px;background:repeating-conic-gradient(#8ffcef 0 .8deg,transparent .8deg 6deg);-webkit-mask:radial-gradient(closest-side,transparent 94%,#000 94.5%);opacity:.7}\n.ring .tr1{inset:5%;background:radial-gradient(circle at 50% 28%,#0c8a82,#02302e 62%,#011716);box-shadow:inset 0 10px 22px rgba(0,0,0,.7),0 0 50px rgba(30,255,230,.45)}\n.ring .mt{inset:5%;background:conic-gradient(#ffb21c,#fff3b8 7%,#ffc02e 16%,#c97c00 27%,#ffe07a 40%,#fff8d6 48%,#ffb71f 60%,#d08300 72%,#ffe695 84%,#ffc02e 92%,#fff1b0);-webkit-mask:conic-gradient(#000 var(--bp),transparent 0),radial-gradient(closest-side,transparent 71%,#000 71.8%);-webkit-mask-composite:source-in;mask-composite:intersect;animation:btfill 1.9s .4s cubic-bezier(.3,0,.2,1) both}\n.ring .gl{inset:5%;box-shadow:inset 0 3px 3px rgba(255,255,255,.75),inset 0 -5px 8px rgba(0,0,0,.35)}\n@keyframes qsl{from{opacity:0;transform:translateY(18px) scale(.95)}to{opacity:1;transform:none}}\n@keyframes btpop{from{opacity:0;transform:scale(.7)}40%{opacity:1}}\n@keyframes bttype{from{clip-path:inset(-20% 100% -20% 0)}to{clip-path:inset(-20% -2% -20% 0)}}\n@keyframes btdraw{from{stroke-dashoffset:var(--d)}}\n@keyframes btrays{from{transform:rotate(-26deg);opacity:0}}\n@keyframes btfill{from{--bp:0%}}",
"BN": ".q,.q *{box-sizing:border-box}\n.q{position:relative;overflow:hidden;background:var(--b);background:radial-gradient(75% 42% at 50% 47%,color-mix(in srgb,var(--c) 78%,transparent),transparent),var(--b);font-family:RKArchivo;color:#fff;isolation:isolate;-webkit-font-smoothing:antialiased;line-height:1}\n.L{display:block;width:max-content;margin:0 auto;white-space:nowrap;font-weight:900;line-height:1;text-box:trim-both cap alphabetic;padding:.16em .04em;margin-block:-.16em;letter-spacing:-.02em;word-spacing:.05em;text-transform:uppercase;color:transparent;background:var(--g);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 .022em 0 var(--e)) drop-shadow(0 .1em .16em rgba(0,0,0,.42));animation:qsl .7s cubic-bezier(.22,1,.36,1) both}\n.L+.L{margin-top:calc(-.16em + var(--gp,13px))}\n.L.n{color:#0b1c52;background:none;filter:none;-webkit-text-fill-color:#0b1c52}\n.bn{border-radius:20px}\n.bn::after,.cd::after,.gfr::after{content:\"\";position:absolute;inset:0;border-radius:inherit;border:2.5px solid transparent;background:linear-gradient(180deg,#fff0bd,#e0a93c 35%,#a06a14 65%,#ffdf8c) border-box;-webkit-mask:linear-gradient(#000 0 0) padding-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;z-index:8;pointer-events:none}\n.bx{position:absolute;z-index:3;display:flex;flex-direction:column;justify-content:center;align-items:center}\n.bx .L,.vs .L{margin-inline:0;align-self:center;justify-self:center}\n.L,.B{will-change:transform}\n.q .L.n.BNk{color:#151008;-webkit-text-fill-color:#151008}\n.q .L.n.BNn{color:#0a2a9c;-webkit-text-fill-color:#0a2a9c}\n.q .L.n.BNg{color:#33405e;-webkit-text-fill-color:#33405e}\n.BNa,.BNnn,.BNtd,.BNpl,.BNch,.BNff,.BNkt,.BNne{position:absolute;z-index:4;display:flex;align-items:center;justify-content:center}\n.BNa span,.BNnn span,.BNtd span,.BNpl span,.BNch span,.BNff span,.BNkt span,.BNan span,.BNsf span,.BNfa span,.BNne span{text-box:trim-both cap alphabetic;white-space:nowrap;line-height:1}\n.BNwh,.BNen,.BNpp{position:absolute;inset:0;background:linear-gradient(180deg,#fff,#e9eef6)}\n.BN07{background:radial-gradient(60% 120% at 50% 50%,#4a4438,#15120c 90%)}\n.BNtp{position:absolute;left:-20px;right:-20px;background:linear-gradient(180deg,rgba(255,255,255,.4),transparent 30%,transparent 75%,rgba(120,60,0,.35)),#ffc414;box-shadow:0 6px 16px rgba(0,0,0,.6)}\n.BNtp::before,.BNtp::after{content:\"\";position:absolute;left:0;right:0;height:11px;background:repeating-linear-gradient(-55deg,#14110a 0 13px,transparent 13px 27px)}\n.BNtp::before{top:0}\n.BNtp::after{bottom:0}\n.BNtp.a{top:11px;bottom:11px;z-index:2;animation:BNta .8s .25s cubic-bezier(.6,0,.2,1) both}\n.BNtp.b{top:26px;height:64px;transform:rotate(-7deg);filter:brightness(.62);animation:BNtb .8s cubic-bezier(.6,0,.2,1) both}\n.m .BNtp.a{top:20px;bottom:20px}\n.m .BNtp.b{height:90px;top:30px;transform:rotate(-17deg)}\n.BNln{position:absolute;z-index:1;background:#c3cbd9}\n.BNln i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(180deg,#ff3b4b,#d00c20);transform-origin:0 50%;animation:BNgr 1s .3s ease-out both}\n.BNst{position:absolute;z-index:3;width:36px;height:36px;margin:-18px;border-radius:50%;background:#fff;border:8px solid #9aa5b8;animation:BNpop .4s both}\n.BNst.dn{border-color:#d8142a}\n.BNst.on{border-color:#d8142a;width:40px;height:40px;margin:-20px;box-shadow:0 0 0 7px rgba(224,20,42,.22)}\n.m .BNst{width:30px;height:30px;margin:-15px;border-width:7px}\n.m .BNst.on{width:38px;height:38px;margin:-19px}\n.BNpl{border-radius:99px;background:linear-gradient(180deg,#f22c3f,#c30a1e);color:#fff;font:900 17px/1 RKArchivo;box-shadow:0 4px 10px rgba(160,0,20,.4);animation:BNpop .45s cubic-bezier(.22,1,.36,1) both}\n@keyframes qsl{from{opacity:0;transform:translateY(18px) scale(.95)}to{opacity:1;transform:none}}\n@keyframes on{from{opacity:0}}\n@keyframes BNpop{from{opacity:0;transform:scale(.6)}}\n@keyframes BNta{from{transform:translateX(105%)}}\n@keyframes BNtb{from{transform:translateX(-105%) rotate(-7deg)}}\n@keyframes BNgr{from{transform:scaleX(0)}}",
"AN": ".q,.q *{box-sizing:border-box}\n.q{position:relative;overflow:hidden;background:var(--b);background:radial-gradient(75% 42% at 50% 47%,color-mix(in srgb,var(--c) 78%,transparent),transparent),var(--b);font-family:RKArchivo;color:#fff;isolation:isolate;-webkit-font-smoothing:antialiased;line-height:1}\n.L{display:block;width:max-content;margin:0 auto;white-space:nowrap;font-weight:900;line-height:1;text-box:trim-both cap alphabetic;padding:.16em .04em;margin-block:-.16em;letter-spacing:-.02em;word-spacing:.05em;text-transform:uppercase;color:transparent;background:var(--g);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 .022em 0 var(--e)) drop-shadow(0 .1em .16em rgba(0,0,0,.42));animation:qsl .7s cubic-bezier(.22,1,.36,1) both}\n.L+.L{margin-top:calc(-.16em + var(--gp,13px))}\n.g{--g:linear-gradient(180deg,#fffdf0 14%,#ffe690 38%,#ffbe32 58%,#ffd768 72%,#fff0b8 88%)}\n.w{--g:linear-gradient(180deg,#fff 26%,var(--t) 90%)}\n.B{display:flex;align-items:center;justify-content:center;gap:15px;height:92px;border-radius:24px;background:linear-gradient(180deg,#ffe566,#ffb400);box-shadow:0 7px 0 #9a5f00,0 18px 38px rgba(255,180,0,.25),inset 0 2px 0 rgba(255,255,255,.75);color:#1a1200;text-decoration:none;animation:bin .7s cubic-bezier(.22,1,.36,1) both,bpu 1.4s 2.6s 2 cubic-bezier(.45,0,.55,1);text-transform:uppercase}\n.B span{display:grid;justify-items:center;gap:10px}\n.B b{font:880 32px/1 RKArchivo;text-box:trim-both cap alphabetic;font-stretch:100%;letter-spacing:-.01em;white-space:nowrap}\n.B small{font:760 17.5px/1 RKArchivo;text-box:trim-both cap alphabetic;opacity:.88;white-space:nowrap}\n.B i{flex:none;width:48px;height:48px;border-radius:50%;background:#1a1200;display:grid;place-items:center}\n.B svg{width:25px;height:25px}\n.m .B,.B.s{height:62px;border-radius:17px;gap:11px;box-shadow:0 5px 0 #9a5f00,inset 0 2px 0 rgba(255,255,255,.75)}\n.m .B b,.B.s b{font-size:24px}\n.m .B small,.B.s small{font-size:14px}\n.m .B span,.B.s span{gap:8px}\n.m .B i,.B.s i{width:36px;height:36px}\n.m .B svg,.B.s svg{width:19px;height:19px}\n.bx{position:absolute;z-index:3;display:flex;flex-direction:column;justify-content:center;align-items:center}\n.bx .L,.vs .L{margin-inline:0;align-self:center;justify-self:center}\n.L,.B{will-change:transform}\n.an{border-radius:20px}\n.an::after{content:\"\";position:absolute;inset:0;border-radius:inherit;border:2.5px solid transparent;background:linear-gradient(180deg,#fff0bd,#e0a93c 35%,#a06a14 65%,#ffdf8c) border-box;-webkit-mask:linear-gradient(#000 0 0) padding-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;z-index:8;pointer-events:none}\n.anb{position:absolute;z-index:5}\n.an .L{word-spacing:.08em}\n.an .z{--g:linear-gradient(180deg,#f4f6fa 20%,#a7afbd 92%);--e:#20242d}\n.an .ik,.an .ir{background:none;color:#10183a;filter:none}\n.an .ir{color:#cf0a1c}\n.an-split{background:radial-gradient(50% 150% at 50% 40%,#18b55f,transparent),linear-gradient(90deg,#057a3c,#02331a)}\n.anlt{position:absolute;inset:0;z-index:0;background:linear-gradient(180deg,#5b6373,#2a2f3a 60%,#1b1f27);clip-path:polygon(0 0,326px 0,282px 100%,0 100%);animation:rin .6s cubic-bezier(.2,1,.3,1) both reverse;animation:none}\n.m .anlt{clip-path:polygon(0 0,204px 0,168px 100%,0 100%);bottom:80px}\n.an-split::before{content:\"\";position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,#fff6cf,#ffc93c);clip-path:polygon(326px 0,332px 0,288px 100%,282px 100%)}\n.an-split.m::before{bottom:80px;clip-path:polygon(204px 0,209px 0,173px 100%,168px 100%)}\n.an-split.m{background:linear-gradient(180deg,transparent 89px,#02331a 90px),radial-gradient(60% 60% at 75% 25%,#18b55f,transparent),linear-gradient(90deg,#057a3c,#034d27)}\n.an-coup{background:radial-gradient(50% 160% at 40% 50%,#ff2a3c,transparent),linear-gradient(180deg,#c10b1d,#7a0410)}\n.ancp{position:absolute;z-index:1;filter:drop-shadow(0 6px 10px rgba(60,0,0,.55));animation:rin .6s cubic-bezier(.22,1,.36,1) both reverse;animation-direction:normal}\n.ancp i{position:absolute;inset:0;border-radius:8px;background:linear-gradient(180deg,#fff,#fff3e2);-webkit-mask:radial-gradient(circle at 0 50%,transparent 6px,#000 6.5px) 0 0/51% 16px repeat-y,radial-gradient(circle at 100% 50%,transparent 6px,#000 6.5px) 100% 0/51% 16px repeat-y}\n.ancp::after{content:\"\";position:absolute;inset:7px 14px;border:2.5px dashed #cf0a1c;border-radius:7px}\n.ancp::before{content:\"\";position:absolute;z-index:2;top:14px;bottom:14px;left:408px;border-left:2.5px dashed #cf0a1c}\n.m .ancp::before{left:219px;top:12px;bottom:12px}\n.m .ancp::after{inset:5px 12px}\n.anck u{flex:none;display:grid;place-items:center;border-radius:50%;background:radial-gradient(circle at 40% 25%,#4df09a,#0fa852 60%,#077a39);box-shadow:inset 0 1.5px 1px rgba(255,255,255,.7),0 2px 4px rgba(0,0,0,.35)}\n.anck u svg{width:78%}\n.an-chk{background:radial-gradient(45% 160% at 36% 50%,#0fa79c,transparent),#02201f}\n.anck{position:absolute;z-index:3;left:18px;top:16px;width:664px;height:84px;display:grid;grid-template-columns:repeat(3,1fr);gap:11px}\n.anck.mm{left:12px;top:12px;width:366px;height:70px;gap:7px}\n.anck .c{position:relative;display:flex;align-items:center;justify-content:center;gap:8px;border-radius:15px;border:2.5px solid #ffc93c;background:linear-gradient(180deg,#fff,#dcf5f2);box-shadow:0 7px 14px rgba(0,0,0,.35);animation:rin .5s cubic-bezier(.22,1,.36,1) both}\n.anck u{width:52px;height:52px;animation:anpo .45s cubic-bezier(.22,1,.36,1) both}\n.anck .t{width:136px;height:74px;display:grid;justify-items:center;align-content:center;gap:9px}\n.anck .t b{font:900 30px/1 RKArchivo;text-box:trim-both cap alphabetic;font-stretch:92%;color:#04322f;text-transform:uppercase}\n.anck.mm{top:18px;height:64px}\n.anck.mm .t{width:112px;height:50px;gap:7px;margin-top:9px}\n.anck.mm u{position:absolute;top:-13px;left:calc(50% - 13.5px);width:27px;height:27px}\n.an-marq{background:radial-gradient(60% 120% at 40% 50%,#d5142a,transparent),#5b0410}\n.an-marq::after{display:none}\n.anmp{position:absolute;z-index:1;border-radius:6px;background:repeating-linear-gradient(180deg,transparent 0 22px,rgba(120,90,40,.22) 22px 23.5px),radial-gradient(70% 130% at 50% 50%,#fffef6,#ffe9b8);box-shadow:0 0 26px rgba(255,220,140,.7),inset 0 0 0 2px #fff}\n.bu{position:absolute;z-index:2;width:11px;height:11px;margin:-5.5px 0 0 -5.5px;border-radius:50%;background:radial-gradient(circle at 42% 36%,#fff,#fff2b8 40%,#ffc02e 78%);box-shadow:0 0 9px 2px rgba(255,205,90,.85);animation:anbu .6s ease-out both}\n.an-marq .bx{margin-top:-1px}\n@keyframes qsl{from{opacity:0;transform:translateY(18px) scale(.95)}to{opacity:1;transform:none}}\n@keyframes bin{from{opacity:0;transform:translateY(16px) scale(.96)}to{opacity:1;transform:none}}\n@keyframes bpu{0%,100%{transform:scale(1)}50%{transform:scale(1.03)}}\n@keyframes on{from{opacity:0}}\n@keyframes rin{from{opacity:0;transform:translateX(60px)}}\n@keyframes anpo{from{opacity:0;transform:scale(0) rotate(-40deg)}}\n@keyframes anbu{from{opacity:.2}to{opacity:1}}",
"DN": ".q,.q *{box-sizing:border-box}\n.q{position:relative;overflow:hidden;background:var(--b);background:radial-gradient(75% 42% at 50% 47%,color-mix(in srgb,var(--c) 78%,transparent),transparent),var(--b);font-family:RKArchivo;color:#fff;isolation:isolate;-webkit-font-smoothing:antialiased;line-height:1}\n.L{display:block;width:max-content;margin:0 auto;white-space:nowrap;font-weight:900;line-height:1;text-box:trim-both cap alphabetic;padding:.16em .04em;margin-block:-.16em;letter-spacing:-.02em;word-spacing:.05em;text-transform:uppercase;color:transparent;background:var(--g);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 .022em 0 var(--e)) drop-shadow(0 .1em .16em rgba(0,0,0,.42));animation:qsl .7s cubic-bezier(.22,1,.36,1) both}\n.L+.L{margin-top:calc(-.16em + var(--gp,13px))}\n.w{--g:linear-gradient(180deg,#fff 26%,var(--t) 90%)}\n.B{display:flex;align-items:center;justify-content:center;gap:15px;height:92px;border-radius:24px;background:linear-gradient(180deg,#ffe566,#ffb400);box-shadow:0 7px 0 #9a5f00,0 18px 38px rgba(255,180,0,.25),inset 0 2px 0 rgba(255,255,255,.75);color:#1a1200;text-decoration:none;animation:bin .7s cubic-bezier(.22,1,.36,1) both,bpu 1.4s 2.6s 2 cubic-bezier(.45,0,.55,1);text-transform:uppercase}\n.B span{display:grid;justify-items:center;gap:10px}\n.B b{font:880 32px/1 RKArchivo;text-box:trim-both cap alphabetic;font-stretch:100%;letter-spacing:-.01em;white-space:nowrap}\n.B small{font:760 17.5px/1 RKArchivo;text-box:trim-both cap alphabetic;opacity:.88;white-space:nowrap}\n.B i{flex:none;width:48px;height:48px;border-radius:50%;background:#1a1200;display:grid;place-items:center}\n.B svg{width:25px;height:25px}\n.m .B,.B.s{height:62px;border-radius:17px;gap:11px;box-shadow:0 5px 0 #9a5f00,inset 0 2px 0 rgba(255,255,255,.75)}\n.m .B b,.B.s b{font-size:24px}\n.m .B small,.B.s small{font-size:14px}\n.m .B span,.B.s span{gap:8px}\n.m .B i,.B.s i{width:36px;height:36px}\n.m .B svg,.B.s svg{width:19px;height:19px}\n.bn{border-radius:20px}\n.bn::after,.cd::after,.gfr::after{content:\"\";position:absolute;inset:0;border-radius:inherit;border:2.5px solid transparent;background:linear-gradient(180deg,#fff0bd,#e0a93c 35%,#a06a14 65%,#ffdf8c) border-box;-webkit-mask:linear-gradient(#000 0 0) padding-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;z-index:8;pointer-events:none}\n.bx{position:absolute;z-index:3;display:flex;flex-direction:column;justify-content:center;align-items:center}\n.bx .L,.vs .L{margin-inline:0;align-self:center;justify-self:center}\n.L,.B{will-change:transform}\n.bt{border-radius:26px;font-family:RKInter}\n.bt svg{display:block}\n.bt .L{font-family:RKArchivo}\n.bn.bt{border-radius:24px}\n.bw{position:absolute;z-index:5}\n.bw .B{animation-iteration-count:1,2}\n.pc{color:var(--rk-pc)!important;background:none!important;-webkit-text-fill-color:var(--rk-pc)!important;filter:none!important}\n.under{position:absolute;left:0;right:0;bottom:0;z-index:0;background:linear-gradient(180deg,#8f0713,#5a040b)}\n.n10{background:linear-gradient(180deg,#ffe75c,#ffc400)!important}\n.blk{position:absolute;z-index:1;background:radial-gradient(60% 130% at 30% 50%,#ff4a44,#cf0d1d 60%,#83060f);clip-path:polygon(40px 0,100% 0,100% 100%,0 100%);animation:srx .6s .3s cubic-bezier(.2,1,.3,1) both}\n.m .blk{clip-path:polygon(22px 0,100% 0,100% 100%,0 100%)}\n@keyframes qsl{from{opacity:0;transform:translateY(18px) scale(.95)}to{opacity:1;transform:none}}\n@keyframes bin{from{opacity:0;transform:translateY(16px) scale(.96)}to{opacity:1;transform:none}}\n@keyframes bpu{0%,100%{transform:scale(1)}50%{transform:scale(1.03)}}\n@keyframes btdraw{from{stroke-dashoffset:var(--d)}}\n@keyframes srx{from{transform:translateX(110%)}}\n@keyframes blk{0%,49%{opacity:1}50%,100%{opacity:0}}",
"GN": ".q,.q *{box-sizing:border-box}\n.q{position:relative;overflow:hidden;background:var(--b);background:radial-gradient(75% 42% at 50% 47%,color-mix(in srgb,var(--c) 78%,transparent),transparent),var(--b);font-family:RKArchivo;color:#fff;isolation:isolate;-webkit-font-smoothing:antialiased;line-height:1}\n.L{display:block;width:max-content;margin:0 auto;white-space:nowrap;font-weight:900;line-height:1;text-box:trim-both cap alphabetic;padding:.16em .04em;margin-block:-.16em;letter-spacing:-.02em;word-spacing:.05em;text-transform:uppercase;color:transparent;background:var(--g);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 .022em 0 var(--e)) drop-shadow(0 .1em .16em rgba(0,0,0,.42));animation:qsl .7s cubic-bezier(.22,1,.36,1) both}\n.L+.L{margin-top:calc(-.16em + var(--gp,13px))}\n.L.n{color:#0b1c52;background:none;filter:none;-webkit-text-fill-color:#0b1c52}\n.B{display:flex;align-items:center;justify-content:center;gap:15px;height:92px;border-radius:24px;background:linear-gradient(180deg,#ffe566,#ffb400);box-shadow:0 7px 0 #9a5f00,0 18px 38px rgba(255,180,0,.25),inset 0 2px 0 rgba(255,255,255,.75);color:#1a1200;text-decoration:none;animation:bin .7s cubic-bezier(.22,1,.36,1) both,bpu 1.4s 2.6s 2 cubic-bezier(.45,0,.55,1);text-transform:uppercase}\n.B span{display:grid;justify-items:center;gap:10px}\n.B b{font:880 32px/1 RKArchivo;text-box:trim-both cap alphabetic;font-stretch:100%;letter-spacing:-.01em;white-space:nowrap}\n.B small{font:760 17.5px/1 RKArchivo;text-box:trim-both cap alphabetic;opacity:.88;white-space:nowrap}\n.B i{flex:none;width:48px;height:48px;border-radius:50%;background:#1a1200;display:grid;place-items:center}\n.B svg{width:25px;height:25px}\n.m .B,.B.s{height:62px;border-radius:17px;gap:11px;box-shadow:0 5px 0 #9a5f00,inset 0 2px 0 rgba(255,255,255,.75)}\n.m .B b,.B.s b{font-size:24px}\n.m .B small,.B.s small{font-size:14px}\n.m .B span,.B.s span{gap:8px}\n.m .B i,.B.s i{width:36px;height:36px}\n.m .B svg,.B.s svg{width:19px;height:19px}\n.bn{border-radius:20px}\n.bn::after,.cd::after,.gfr::after{content:\"\";position:absolute;inset:0;border-radius:inherit;border:2.5px solid transparent;background:linear-gradient(180deg,#fff0bd,#e0a93c 35%,#a06a14 65%,#ffdf8c) border-box;-webkit-mask:linear-gradient(#000 0 0) padding-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;z-index:8;pointer-events:none}\n.bx{position:absolute;z-index:3;display:flex;flex-direction:column;justify-content:center;align-items:center}\n.bx .L,.vs .L{margin-inline:0;align-self:center;justify-self:center}\n.L,.B{will-change:transform}\n[data-t],[data-min]{font-variant-numeric:tabular-nums}\n.q .L.n.GNk{color:#14100a;-webkit-text-fill-color:#14100a}\n.GNa{position:absolute;z-index:4;display:flex;align-items:center;justify-content:center}\n.GNa span{text-box:trim-both cap alphabetic;white-space:nowrap;line-height:1;font-family:RKArchivo;font-weight:900}\n.GNb{position:absolute;z-index:6}\n.GNb .B{margin:0}\n.GN02{background:radial-gradient(60% 160% at 60% 50%,#1f66ff,#072583 85%)}\n.GNrc{position:absolute;z-index:1;border-radius:14px;background:linear-gradient(180deg,#ffe75a,#ffc60a 50%,#f5a800);box-shadow:inset 0 2px 0 #fff6c0,inset 0 -5px 0 #b87400,0 9px 18px rgba(0,5,50,.55);animation:GNpop .4s both}\n.GNsc{position:absolute;z-index:2;border-radius:8px;background:linear-gradient(180deg,#1a0608,#070203);box-shadow:inset 0 4px 10px #000,0 0 0 3px #7a5200,0 2px 0 3px #fff2a6}\n.GNdg span{font-family:RKSeg7;font-weight:400;color:#ff2f36;text-shadow:0 0 16px rgba(255,40,50,.8);text-box:normal}\n@keyframes qsl{from{opacity:0;transform:translateY(18px) scale(.95)}to{opacity:1;transform:none}}\n@keyframes bin{from{opacity:0;transform:translateY(16px) scale(.96)}to{opacity:1;transform:none}}\n@keyframes bpu{0%,100%{transform:scale(1)}50%{transform:scale(1.03)}}\n@keyframes GNpop{from{opacity:0;transform:scale(.6)}}",
"HN": ".q,.q *{box-sizing:border-box}\n.q{position:relative;overflow:hidden;background:var(--b);background:radial-gradient(75% 42% at 50% 47%,color-mix(in srgb,var(--c) 78%,transparent),transparent),var(--b);font-family:RKArchivo;color:#fff;isolation:isolate;-webkit-font-smoothing:antialiased;line-height:1}\n.L{display:block;width:max-content;margin:0 auto;white-space:nowrap;font-weight:900;line-height:1;text-box:trim-both cap alphabetic;padding:.16em .04em;margin-block:-.16em;letter-spacing:-.02em;word-spacing:.05em;text-transform:uppercase;color:transparent;background:var(--g);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 .022em 0 var(--e)) drop-shadow(0 .1em .16em rgba(0,0,0,.42));animation:qsl .7s cubic-bezier(.22,1,.36,1) both}\n.L+.L{margin-top:calc(-.16em + var(--gp,13px))}\n.w{--g:linear-gradient(180deg,#fff 26%,var(--t) 90%)}\n.B{display:flex;align-items:center;justify-content:center;gap:15px;height:92px;border-radius:24px;background:linear-gradient(180deg,#ffe566,#ffb400);box-shadow:0 7px 0 #9a5f00,0 18px 38px rgba(255,180,0,.25),inset 0 2px 0 rgba(255,255,255,.75);color:#1a1200;text-decoration:none;animation:bin .7s cubic-bezier(.22,1,.36,1) both,bpu 1.4s 2.6s 2 cubic-bezier(.45,0,.55,1);text-transform:uppercase}\n.B span{display:grid;justify-items:center;gap:10px}\n.B b{font:880 32px/1 RKArchivo;text-box:trim-both cap alphabetic;font-stretch:100%;letter-spacing:-.01em;white-space:nowrap}\n.B small{font:760 17.5px/1 RKArchivo;text-box:trim-both cap alphabetic;opacity:.88;white-space:nowrap}\n.B i{flex:none;width:48px;height:48px;border-radius:50%;background:#1a1200;display:grid;place-items:center}\n.B svg{width:25px;height:25px}\n.m .B,.B.s{height:62px;border-radius:17px;gap:11px;box-shadow:0 5px 0 #9a5f00,inset 0 2px 0 rgba(255,255,255,.75)}\n.m .B b,.B.s b{font-size:24px}\n.m .B small,.B.s small{font-size:14px}\n.m .B span,.B.s span{gap:8px}\n.m .B i,.B.s i{width:36px;height:36px}\n.m .B svg,.B.s svg{width:19px;height:19px}\n.bn{border-radius:20px}\n.bn::after,.cd::after,.gfr::after{content:\"\";position:absolute;inset:0;border-radius:inherit;border:2.5px solid transparent;background:linear-gradient(180deg,#fff0bd,#e0a93c 35%,#a06a14 65%,#ffdf8c) border-box;-webkit-mask:linear-gradient(#000 0 0) padding-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;z-index:8;pointer-events:none}\n.bx{position:absolute;z-index:3;display:flex;flex-direction:column;justify-content:center;align-items:center}\n.bx .L,.vs .L{margin-inline:0;align-self:center;justify-self:center}\n.q img{display:block}\n.L,.B{will-change:transform}\n[data-t],[data-min]{font-variant-numeric:tabular-nums}\n.bt{border-radius:26px;font-family:RKInter}\n.bt .ln{display:grid;justify-items:center}\n.bt .i{font:900 40px/1 RKInter;letter-spacing:-.035em;margin-right:.035em;white-space:nowrap;text-box:trim-both cap alphabetic}\n.bt .i.b8{font-weight:800;letter-spacing:-.025em;margin-right:.025em}\n.bt .z{position:absolute;z-index:3;display:grid;place-content:center;justify-items:center}\n.bt img.p{position:absolute;max-width:none;z-index:0}\n.bt svg{display:block}\n.bt .pop{animation:btpop .6s .15s cubic-bezier(.22,1,.36,1) both}\n.bt .fd{animation:on .5s both}\n.bt .L{font-family:RKArchivo}\n.rays{position:absolute;inset:-40%;z-index:0;background:repeating-conic-gradient(from 4deg at 50% 54%,rgba(255,255,255,.13) 0 7deg,transparent 7deg 18deg);-webkit-mask:radial-gradient(closest-side,#000 10%,transparent 78%);animation:btrays 4s cubic-bezier(.2,.6,.2,1) both}\n.bn.bt{border-radius:24px}\n.bw{position:absolute;z-index:5}\n.bw .B{animation-iteration-count:1,2}\n.pc{color:var(--rk-pc)!important;background:none!important;-webkit-text-fill-color:var(--rk-pc)!important;filter:none!important}\n.tmr{font-variant-numeric:tabular-nums}\n.n02{background:linear-gradient(180deg,#fff,#e4ebf5)!important}\n.tk2{position:absolute;z-index:2;border-radius:4px;background:#c0c9d8;animation:btup .35s both}\n.tk2.on{background:linear-gradient(180deg,#2fdc7d,#07893f);box-shadow:0 3px 5px rgba(4,90,40,.35)}\n.m .tk2{border-radius:2.5px}\n.n11{background:radial-gradient(60% 200% at 20% 50%,#4aa0ff,#0b4be0 50%,#04206f)!important}\n.pch{filter:drop-shadow(0 10px 12px rgba(0,10,60,.55)) brightness(1.3) saturate(1.15);animation:pch .5s .2s cubic-bezier(.22,1,.36,1) both;z-index:2!important}\n.whp{position:absolute;z-index:2;border-radius:18px;background:linear-gradient(180deg,#fff,#dfe8ff);box-shadow:0 10px 18px rgba(0,10,60,.45)}\n.m .whp,.m .blp{border-radius:14px}\n@keyframes qsl{from{opacity:0;transform:translateY(18px) scale(.95)}to{opacity:1;transform:none}}\n@keyframes bin{from{opacity:0;transform:translateY(16px) scale(.96)}to{opacity:1;transform:none}}\n@keyframes bpu{0%,100%{transform:scale(1)}50%{transform:scale(1.03)}}\n@keyframes on{from{opacity:0}}\n@keyframes btpop{from{opacity:0;transform:scale(.7)}40%{opacity:1}}\n@keyframes btup{from{opacity:0;transform:translateY(26px)}}\n@keyframes btdraw{from{stroke-dashoffset:var(--d)}}\n@keyframes btrays{from{transform:rotate(-26deg);opacity:0}}\n@keyframes pch{from{transform:translateX(-220px)}}",
"AF": ".q,.q *{box-sizing:border-box}\n.q{position:relative;overflow:hidden;background:var(--b);background:radial-gradient(75% 42% at 50% 47%,color-mix(in srgb,var(--c) 78%,transparent),transparent),var(--b);font-family:RKArchivo;color:#fff;isolation:isolate;-webkit-font-smoothing:antialiased;line-height:1}\n.L{display:block;width:max-content;margin:0 auto;white-space:nowrap;font-weight:900;line-height:1;text-box:trim-both cap alphabetic;padding:.16em .04em;margin-block:-.16em;letter-spacing:-.02em;word-spacing:.05em;text-transform:uppercase;color:transparent;background:var(--g);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 .022em 0 var(--e)) drop-shadow(0 .1em .16em rgba(0,0,0,.42));animation:qsl .7s cubic-bezier(.22,1,.36,1) both}\n.L+.L{margin-top:calc(-.16em + var(--gp,13px))}\n.g{--g:linear-gradient(180deg,#fffdf0 14%,#ffe690 38%,#ffbe32 58%,#ffd768 72%,#fff0b8 88%)}\n.w{--g:linear-gradient(180deg,#fff 26%,var(--t) 90%)}\n.B{display:flex;align-items:center;justify-content:center;gap:15px;height:92px;border-radius:24px;background:linear-gradient(180deg,#ffe566,#ffb400);box-shadow:0 7px 0 #9a5f00,0 18px 38px rgba(255,180,0,.25),inset 0 2px 0 rgba(255,255,255,.75);color:#1a1200;text-decoration:none;animation:bin .7s cubic-bezier(.22,1,.36,1) both,bpu 1.4s 2.6s 2 cubic-bezier(.45,0,.55,1);text-transform:uppercase}\n.B span{display:grid;justify-items:center;gap:10px}\n.B b{font:880 32px/1 RKArchivo;text-box:trim-both cap alphabetic;font-stretch:100%;letter-spacing:-.01em;white-space:nowrap}\n.B small{font:760 17.5px/1 RKArchivo;text-box:trim-both cap alphabetic;opacity:.88;white-space:nowrap}\n.B i{flex:none;width:48px;height:48px;border-radius:50%;background:#1a1200;display:grid;place-items:center}\n.B svg{width:25px;height:25px}\n.q>.B{position:absolute;left:20px;right:20px;bottom:22px;z-index:3}\n.m .B,.B.s{height:62px;border-radius:17px;gap:11px;box-shadow:0 5px 0 #9a5f00,inset 0 2px 0 rgba(255,255,255,.75)}\n.m .B b,.B.s b{font-size:24px}\n.m .B small,.B.s small{font-size:14px}\n.m .B span,.B.s span{gap:8px}\n.m .B i,.B.s i{width:36px;height:36px}\n.m .B svg,.B.s svg{width:19px;height:19px}\n.m.q>.B{left:16px;right:16px;bottom:15px}\n.bx{position:absolute;z-index:3;display:flex;flex-direction:column;justify-content:center;align-items:center}\n.bx .L,.vs .L{margin-inline:0;align-self:center;justify-self:center}\n.L,.B{will-change:transform}\n.lb{position:absolute;z-index:2;left:14px;right:14px;top:34px;height:578px;border-radius:20px;padding:11px;background:linear-gradient(#5b616d,#1b1e25 12%,#0d0f13 88%,#3c414b);box-shadow:0 26px 50px rgba(0,0,0,.6),inset 0 2px 0 #aab1bd}\n.ld{height:100%;border-radius:11px;background:#080304;box-shadow:inset 0 0 40px #000;display:grid;align-content:space-evenly;position:relative;overflow:hidden}\n.ld::after{content:\"\";position:absolute;inset:0;background:radial-gradient(circle,transparent 2.7px,rgba(5,1,2,.93) 3.3px) 0 0/6px 6px;pointer-events:none}\n.ld>div{display:grid;place-items:center}\n.ld b{font-family:RKArchivo;font-weight:900;text-box:trim-both cap alphabetic;font-stretch:100%;animation:afon .8s both}\n.lt{height:86px}\n.lt b{color:#fff;font-stretch:110%;letter-spacing:.01em;text-shadow:0 0 16px rgba(255,255,255,.5)}\n.l3{height:262px}\n.l3 b{translate:-.0106em 0;color:#ffb400;letter-spacing:-.03em;text-shadow:0 0 30px rgba(255,130,0,.75);animation-delay:.5s!important}\n.f09.m .lb{top:16px;height:336px;padding:9px}\n.f09.m .lt{height:56px}\n.f09.m .l3{height:152px}\n.f09.m .ld::after{background-size:5px 5px;background-image:radial-gradient(circle,transparent 2.2px,rgba(5,1,2,.93) 2.8px)}\n.b3{position:absolute;left:0;right:0;z-index:2;overflow:hidden;box-shadow:inset 0 2px 0 rgba(255,255,255,.35),inset 0 -2px 0 rgba(0,0,0,.25);animation:afsl .5s cubic-bezier(.2,1,.3,1) both}\n.b3 .nb{position:absolute;left:0;top:0;bottom:0;width:104px;display:grid;place-items:center;background:rgba(0,0,0,.24)}\n.b3 .nb b{font:900 128px/1 RKArchivo;font-stretch:80%;text-box:trim-both cap alphabetic;color:transparent;background:linear-gradient(#fffdf0 14%,#ffe690 38%,#ffbe32 58%,#ffd768 72%,#fff0b8 88%);-webkit-background-clip:text;background-clip:text;padding:.2em .05em;margin:-.2em -.05em}\n.m .b3 .nb{width:98px}\n.m .b3 .nb b{font-size:80px}\n.f21 .b3 .n1{translate:-.02em 0}\n@keyframes qsl{from{opacity:0;transform:translateY(18px) scale(.95)}to{opacity:1;transform:none}}\n@keyframes bin{from{opacity:0;transform:translateY(16px) scale(.96)}to{opacity:1;transform:none}}\n@keyframes bpu{0%,100%{transform:scale(1)}50%{transform:scale(1.03)}}\n@keyframes on{from{opacity:0}}\n@keyframes afon{from{opacity:0}to{opacity:1}}\n@keyframes afsl{from{transform:translateX(100%)}}",
"DF": ".q,.q *{box-sizing:border-box}\n.q{position:relative;overflow:hidden;background:var(--b);background:radial-gradient(75% 42% at 50% 47%,color-mix(in srgb,var(--c) 78%,transparent),transparent),var(--b);font-family:RKArchivo;color:#fff;isolation:isolate;-webkit-font-smoothing:antialiased;line-height:1}\n.B{display:flex;align-items:center;justify-content:center;gap:15px;height:92px;border-radius:24px;background:linear-gradient(180deg,#ffe566,#ffb400);box-shadow:0 7px 0 #9a5f00,0 18px 38px rgba(255,180,0,.25),inset 0 2px 0 rgba(255,255,255,.75);color:#1a1200;text-decoration:none;animation:bin .7s cubic-bezier(.22,1,.36,1) both,bpu 1.4s 2.6s 2 cubic-bezier(.45,0,.55,1);text-transform:uppercase}\n.B span{display:grid;justify-items:center;gap:10px}\n.B b{font:880 32px/1 RKArchivo;text-box:trim-both cap alphabetic;font-stretch:100%;letter-spacing:-.01em;white-space:nowrap}\n.B small{font:760 17.5px/1 RKArchivo;text-box:trim-both cap alphabetic;opacity:.88;white-space:nowrap}\n.B i{flex:none;width:48px;height:48px;border-radius:50%;background:#1a1200;display:grid;place-items:center}\n.B svg{width:25px;height:25px}\n.q>.B{position:absolute;left:20px;right:20px;bottom:22px;z-index:3}\n.m .B,.B.s{height:62px;border-radius:17px;gap:11px;box-shadow:0 5px 0 #9a5f00,inset 0 2px 0 rgba(255,255,255,.75)}\n.m .B b,.B.s b{font-size:24px}\n.m .B small,.B.s small{font-size:14px}\n.m .B span,.B.s span{gap:8px}\n.m .B i,.B.s i{width:36px;height:36px}\n.m .B svg,.B.s svg{width:19px;height:19px}\n.m.q>.B{left:16px;right:16px;bottom:15px}\n.q img{display:block}\n.L,.B{will-change:transform}\n.bt{border-radius:0;font-family:RKInter}\n.bt .ln{display:grid;justify-items:center}\n.bt .i{font:900 40px/1 RKInter;letter-spacing:-.035em;margin-right:.035em;white-space:nowrap;text-box:trim-both cap alphabetic}\n.bt .z{position:absolute;z-index:3;display:grid;place-content:center;justify-items:center}\n.bt img.p{position:absolute;max-width:none;z-index:0}\n.bt svg{display:block}\n.bt .fd{animation:on .5s both}\n.bt .rt{animation:rin .55s cubic-bezier(.22,1,.36,1) both}\n.bt .edge{position:absolute;inset:0;border-radius:inherit;border:1.5px solid rgba(255,255,255,.22);z-index:8;pointer-events:none}\n.bt .zoom{animation:btzoom 1.4s cubic-bezier(.2,.8,.2,1) both}\n.bt .i.a{font-family:RKArchivo;font-stretch:80%;text-transform:uppercase;letter-spacing:-.01em;margin-right:.01em}\n.df03 .hdr{background:linear-gradient(180deg,#ff4a4f,#c30d1c);box-shadow:0 10px 22px rgba(0,0,40,.5),inset 0 -3px 0 #ffc93c}\n.ff>.B{z-index:9!important}\n.df03 .plt{border-radius:18px;overflow:hidden;box-shadow:0 6px 0 rgba(0,0,0,.55),0 16px 22px rgba(0,0,20,.55),inset 0 3px 0 rgba(255,255,255,.5)}\n.df03 .ico{background:linear-gradient(180deg,#fff3b5,#ffc833 50%,#ee9b0a);box-shadow:inset 0 3px 0 #fff,4px 0 12px rgba(0,0,0,.35);z-index:4}\n.m.df03 .plt{border-radius:13px}\n@keyframes bin{from{opacity:0;transform:translateY(16px) scale(.96)}to{opacity:1;transform:none}}\n@keyframes bpu{0%,100%{transform:scale(1)}50%{transform:scale(1.03)}}\n@keyframes on{from{opacity:0}}\n@keyframes rin{from{opacity:0;transform:translateX(60px)}}\n@keyframes btzoom{from{opacity:0;transform:scale(1.12)}}\n@keyframes btdraw{from{stroke-dashoffset:var(--d)}}",
"HF": ".q,.q *{box-sizing:border-box}\n.q{position:relative;overflow:hidden;background:var(--b);background:radial-gradient(75% 42% at 50% 47%,color-mix(in srgb,var(--c) 78%,transparent),transparent),var(--b);font-family:RKArchivo;color:#fff;isolation:isolate;-webkit-font-smoothing:antialiased;line-height:1}\n.L{display:block;width:max-content;margin:0 auto;white-space:nowrap;font-weight:900;line-height:1;text-box:trim-both cap alphabetic;padding:.16em .04em;margin-block:-.16em;letter-spacing:-.02em;word-spacing:.05em;text-transform:uppercase;color:transparent;background:var(--g);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 .022em 0 var(--e)) drop-shadow(0 .1em .16em rgba(0,0,0,.42));animation:qsl .7s cubic-bezier(.22,1,.36,1) both}\n.L+.L{margin-top:calc(-.16em + var(--gp,13px))}\n.g{--g:linear-gradient(180deg,#fffdf0 14%,#ffe690 38%,#ffbe32 58%,#ffd768 72%,#fff0b8 88%)}\n.w{--g:linear-gradient(180deg,#fff 26%,var(--t) 90%)}\n.L.n{color:#0b1c52;background:none;filter:none;-webkit-text-fill-color:#0b1c52}\n.B{display:flex;align-items:center;justify-content:center;gap:15px;height:92px;border-radius:24px;background:linear-gradient(180deg,#ffe566,#ffb400);box-shadow:0 7px 0 #9a5f00,0 18px 38px rgba(255,180,0,.25),inset 0 2px 0 rgba(255,255,255,.75);color:#1a1200;text-decoration:none;animation:bin .7s cubic-bezier(.22,1,.36,1) both,bpu 1.4s 2.6s 2 cubic-bezier(.45,0,.55,1);text-transform:uppercase}\n.B span{display:grid;justify-items:center;gap:10px}\n.B b{font:880 32px/1 RKArchivo;text-box:trim-both cap alphabetic;font-stretch:100%;letter-spacing:-.01em;white-space:nowrap}\n.B small{font:760 17.5px/1 RKArchivo;text-box:trim-both cap alphabetic;opacity:.88;white-space:nowrap}\n.B i{flex:none;width:48px;height:48px;border-radius:50%;background:#1a1200;display:grid;place-items:center}\n.B svg{width:25px;height:25px}\n.q>.B{position:absolute;left:20px;right:20px;bottom:22px;z-index:3}\n.m .B,.B.s{height:62px;border-radius:17px;gap:11px;box-shadow:0 5px 0 #9a5f00,inset 0 2px 0 rgba(255,255,255,.75)}\n.m .B b,.B.s b{font-size:24px}\n.m .B small,.B.s small{font-size:14px}\n.m .B span,.B.s span{gap:8px}\n.m .B i,.B.s i{width:36px;height:36px}\n.m .B svg,.B.s svg{width:19px;height:19px}\n.m.q>.B{left:16px;right:16px;bottom:15px}\n.bx{position:absolute;z-index:3;display:flex;flex-direction:column;justify-content:center;align-items:center}\n.bx .L,.vs .L{margin-inline:0;align-self:center;justify-self:center}\n.L,.B{will-change:transform}\n[data-t],[data-min]{font-variant-numeric:tabular-nums}\n.bt{border-radius:0;font-family:RKInter}\n.bt .ln{display:grid;justify-items:center}\n.bt .i{font:900 40px/1 RKInter;letter-spacing:-.035em;margin-right:.035em;white-space:nowrap;text-box:trim-both cap alphabetic}\n.bt .i.b8{font-weight:800;letter-spacing:-.025em;margin-right:.025em}\n.bt .z{position:absolute;z-index:3;display:grid;place-content:center;justify-items:center}\n.bt svg{display:block}\n.bt .pop{animation:btpop .6s .15s cubic-bezier(.22,1,.36,1) both}\n.bt .up{animation:btup .55s cubic-bezier(.22,1,.36,1) both}\n.bt .fd{animation:on .5s both}\n.bt .edge{position:absolute;inset:0;border-radius:inherit;border:1.5px solid rgba(255,255,255,.22);z-index:8;pointer-events:none}\n.bt .i.a{font-family:RKArchivo;font-stretch:80%;text-transform:uppercase;letter-spacing:-.01em;margin-right:.01em}\n.rays{position:absolute;inset:-40%;z-index:0;background:repeating-conic-gradient(from 4deg at 50% 54%,rgba(255,255,255,.13) 0 7deg,transparent 7deg 18deg);-webkit-mask:radial-gradient(closest-side,#000 10%,transparent 78%);animation:btrays 4s cubic-bezier(.2,.6,.2,1) both}\n.big3 .L.g{filter:drop-shadow(0 2px 0 #b06d00) drop-shadow(0 2px 0 #8a5200) drop-shadow(0 2px 0 #6b3d00) drop-shadow(0 14px 16px rgba(0,0,0,.5))}\n.bt .L{font-family:RKArchivo}\n.ff .L.tn{translate:-1.2px 0!important;font-variant-numeric:tabular-nums}\n.ff>.B{z-index:9!important}\n.ff .L.n{background:none;color:#14161d;-webkit-text-fill-color:#14161d;filter:none}\n.hf05{background:radial-gradient(95% 55% at 50% 37%,#8a2cff,#4a0fb0 48%,#1c0650)!important}\n.hf05 .num{border-radius:34px;background:linear-gradient(180deg,#2a0b6b,#14043c);border:3px solid #ffcf4a;box-shadow:0 0 0 6px rgba(20,4,60,.55),0 0 60px rgba(196,120,255,.75),0 22px 40px rgba(0,0,0,.45),inset 0 0 50px rgba(150,70,255,.45)}\n.hf05.m .num{border-radius:26px}\n.hf05 .bar{border-radius:99px;background:rgba(10,2,36,.75);border:2px solid rgba(255,255,255,.35);overflow:hidden}\n.hf05 .bar .ln{position:relative;z-index:1}\n.hf05 .bar .ful{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(180deg,#ff5a4a,#d3101f);transform-origin:0 50%;animation:hf5b 1.1s 1.2s cubic-bezier(.22,1,.36,1) both}\n.hf06 .pp,.hf07 .pp,.hf12 .pp{position:absolute;inset:0;background:radial-gradient(120% 80% at 50% 45%,#fff,#e9edf6)}\n.hf06 .red,.hf07 .red{background:radial-gradient(80% 120% at 50% 40%,#ff3a42,#c30d1c 70%,#8d0812);box-shadow:0 10px 20px rgba(90,0,10,.35);z-index:1}\n.hf06 .red{overflow:hidden;box-shadow:inset 0 8px 0 #14161d}\n.hf10{background:radial-gradient(90% 60% at 50% 40%,#2f86ff,#0b3fd0 55%,#041a66)!important}\n.hf10 .fnl{animation:btup .5s cubic-bezier(.22,1,.36,1) both;filter:drop-shadow(0 9px 0 rgba(0,8,50,.55))}\n.hf10 .fnl.ps>div:first-child{background:#0a2166}\n.hf10 .fnl.on>div:first-child{background:linear-gradient(180deg,#fff0ae,#ffc833 45%,#f09a0a)}\n.hf10 .fnl.on{filter:drop-shadow(0 0 24px rgba(255,200,60,.9))}\n.hf10 .fnl.nx>div:first-child{background:linear-gradient(180deg,#5aa2ff,#1b5be0)}\n.hf10 .fnl.zr>div:first-child{background:linear-gradient(180deg,#ff4a4f,#a50714)}\n.hf06 .L.rd{background:none;color:#d4101c;-webkit-text-fill-color:#d4101c;filter:none}\n@keyframes qsl{from{opacity:0;transform:translateY(18px) scale(.95)}to{opacity:1;transform:none}}\n@keyframes bin{from{opacity:0;transform:translateY(16px) scale(.96)}to{opacity:1;transform:none}}\n@keyframes bpu{0%,100%{transform:scale(1)}50%{transform:scale(1.03)}}\n@keyframes on{from{opacity:0}}\n@keyframes btpop{from{opacity:0;transform:scale(.7)}40%{opacity:1}}\n@keyframes btup{from{opacity:0;transform:translateY(26px)}}\n@keyframes btdraw{from{stroke-dashoffset:var(--d)}}\n@keyframes btrays{from{transform:rotate(-26deg);opacity:0}}\n@keyframes hf5b{from{transform:scaleX(0)}to{transform:none}}",
"HT": ".q,.q *{box-sizing:border-box}\n.q{position:relative;overflow:hidden;background:var(--b);background:radial-gradient(75% 42% at 50% 47%,color-mix(in srgb,var(--c) 78%,transparent),transparent),var(--b);font-family:RKArchivo;color:#fff;isolation:isolate;-webkit-font-smoothing:antialiased;line-height:1}\n.L{display:block;width:max-content;margin:0 auto;white-space:nowrap;font-weight:900;line-height:1;text-box:trim-both cap alphabetic;padding:.16em .04em;margin-block:-.16em;letter-spacing:-.02em;word-spacing:.05em;text-transform:uppercase;color:transparent;background:var(--g);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 .022em 0 var(--e)) drop-shadow(0 .1em .16em rgba(0,0,0,.42));animation:qsl .7s cubic-bezier(.22,1,.36,1) both}\n.L+.L{margin-top:calc(-.16em + var(--gp,13px))}\n.g{--g:linear-gradient(180deg,#fffdf0 14%,#ffe690 38%,#ffbe32 58%,#ffd768 72%,#fff0b8 88%)}\n.w{--g:linear-gradient(180deg,#fff 26%,var(--t) 90%)}\n.B{display:flex;align-items:center;justify-content:center;gap:15px;height:92px;border-radius:24px;background:linear-gradient(180deg,#ffe566,#ffb400);box-shadow:0 7px 0 #9a5f00,0 18px 38px rgba(255,180,0,.25),inset 0 2px 0 rgba(255,255,255,.75);color:#1a1200;text-decoration:none;animation:bin .7s cubic-bezier(.22,1,.36,1) both,bpu 1.4s 2.6s 2 cubic-bezier(.45,0,.55,1);text-transform:uppercase}\n.B span{display:grid;justify-items:center;gap:10px}\n.B b{font:880 32px/1 RKArchivo;text-box:trim-both cap alphabetic;font-stretch:100%;letter-spacing:-.01em;white-space:nowrap}\n.B small{font:760 17.5px/1 RKArchivo;text-box:trim-both cap alphabetic;opacity:.88;white-space:nowrap}\n.B i{flex:none;width:48px;height:48px;border-radius:50%;background:#1a1200;display:grid;place-items:center}\n.B svg{width:25px;height:25px}\n.q>.B{position:absolute;left:20px;right:20px;bottom:22px;z-index:3}\n.m .B,.B.s{height:62px;border-radius:17px;gap:11px;box-shadow:0 5px 0 #9a5f00,inset 0 2px 0 rgba(255,255,255,.75)}\n.m .B b,.B.s b{font-size:24px}\n.m .B small,.B.s small{font-size:14px}\n.m .B span,.B.s span{gap:8px}\n.m .B i,.B.s i{width:36px;height:36px}\n.m .B svg,.B.s svg{width:19px;height:19px}\n.m.q>.B{left:16px;right:16px;bottom:15px}\n.bn::after,.cd::after,.gfr::after{content:\"\";position:absolute;inset:0;border-radius:inherit;border:2.5px solid transparent;background:linear-gradient(180deg,#fff0bd,#e0a93c 35%,#a06a14 65%,#ffdf8c) border-box;-webkit-mask:linear-gradient(#000 0 0) padding-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;z-index:8;pointer-events:none}\n.bx{position:absolute;z-index:3;display:flex;flex-direction:column;justify-content:center;align-items:center}\n.bx .L,.vs .L{margin-inline:0;align-self:center;justify-self:center}\n.L,.B{will-change:transform}\n.bt{border-radius:26px;font-family:RKInter}\n.bt .ln{display:grid;justify-items:center}\n.bt .i{font:900 40px/1 RKInter;letter-spacing:-.035em;margin-right:.035em;white-space:nowrap;text-box:trim-both cap alphabetic}\n.bt .z{position:absolute;z-index:3;display:grid;place-content:center;justify-items:center}\n.bt svg{display:block}\n.bt .pop{animation:btpop .6s .15s cubic-bezier(.22,1,.36,1) both}\n.bt .edge{position:absolute;inset:0;border-radius:inherit;border:1.5px solid rgba(255,255,255,.22);z-index:8;pointer-events:none}\n.bt .L{font-family:RKArchivo}\n.bt .i.a{font-family:RKArchivo;font-stretch:80%;text-transform:uppercase;letter-spacing:-.01em;margin-right:.01em}\n.rays{position:absolute;inset:-40%;z-index:0;background:repeating-conic-gradient(from 4deg at 50% 54%,rgba(255,255,255,.13) 0 7deg,transparent 7deg 18deg);-webkit-mask:radial-gradient(closest-side,#000 10%,transparent 78%);animation:btrays 4s cubic-bezier(.2,.6,.2,1) both}\n.bh03,.bh12,.bh25{background:linear-gradient(180deg,#fff,#e9edf6)!important}\n.d3{position:absolute;z-index:3;border-radius:99px;background:linear-gradient(180deg,#cdd3df,#dfe4ed);box-shadow:inset 0 2px 4px rgba(40,50,80,.3);animation:btpop .3s both}\n.d3.on{background:radial-gradient(circle at 36% 26%,#ff8d8a,#f01c26 45%,#a90412);box-shadow:0 4px 7px rgba(160,0,15,.45)}\n.bh05{background:radial-gradient(90% 70% at 45% 40%,#16c4b8,#06736c 58%,#023634)!important}\n.ap5{background:linear-gradient(102deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.6) 43%,rgba(255,255,255,0) 57%),linear-gradient(180deg,#fff0ae,#ffc833 45%,#f0a010);box-shadow:0 9px 0 #7d4a00,0 24px 34px rgba(0,30,28,.55),inset 0 3px 0 #fff}\n.bd5{z-index:5!important;border-radius:50%;border:5px solid #fff;background:radial-gradient(circle at 38% 25%,#ff6b66,#ee1a26 50%,#b50313);box-shadow:0 12px 22px rgba(0,30,30,.55);animation:btstamp .5s .7s cubic-bezier(.3,0,.2,1) both}\n.wr{position:absolute;z-index:3}\n@keyframes qsl{from{opacity:0;transform:translateY(18px) scale(.95)}to{opacity:1;transform:none}}\n@keyframes bin{from{opacity:0;transform:translateY(16px) scale(.96)}to{opacity:1;transform:none}}\n@keyframes bpu{0%,100%{transform:scale(1)}50%{transform:scale(1.03)}}\n@keyframes on{from{opacity:0}}\n@keyframes btpop{from{opacity:0;transform:scale(.7)}40%{opacity:1}}\n@keyframes btdraw{from{stroke-dashoffset:var(--d)}}\n@keyframes btrays{from{transform:rotate(-26deg);opacity:0}}\n@keyframes btstamp{from{opacity:0;transform:scale(2)}60%{opacity:1;transform:scale(.95)}}",
"DR": ".q,.q *{box-sizing:border-box}\n.q{position:relative;overflow:hidden;background:var(--b);background:radial-gradient(75% 42% at 50% 47%,color-mix(in srgb,var(--c) 78%,transparent),transparent),var(--b);font-family:RKArchivo;color:#fff;isolation:isolate;-webkit-font-smoothing:antialiased;line-height:1}\n.B{display:flex;align-items:center;justify-content:center;gap:15px;height:92px;border-radius:24px;background:linear-gradient(180deg,#ffe566,#ffb400);box-shadow:0 7px 0 #9a5f00,0 18px 38px rgba(255,180,0,.25),inset 0 2px 0 rgba(255,255,255,.75);color:#1a1200;text-decoration:none;animation:bin .7s cubic-bezier(.22,1,.36,1) both,bpu 1.4s 2.6s 2 cubic-bezier(.45,0,.55,1);text-transform:uppercase}\n.B span{display:grid;justify-items:center;gap:10px}\n.B b{font:880 32px/1 RKArchivo;text-box:trim-both cap alphabetic;font-stretch:100%;letter-spacing:-.01em;white-space:nowrap}\n.B small{font:760 17.5px/1 RKArchivo;text-box:trim-both cap alphabetic;opacity:.88;white-space:nowrap}\n.B i{flex:none;width:48px;height:48px;border-radius:50%;background:#1a1200;display:grid;place-items:center}\n.B svg{width:25px;height:25px}\n.q>.B{position:absolute;left:20px;right:20px;bottom:22px;z-index:3}\n.m .B,.B.s{height:62px;border-radius:17px;gap:11px;box-shadow:0 5px 0 #9a5f00,inset 0 2px 0 rgba(255,255,255,.75)}\n.m .B b,.B.s b{font-size:24px}\n.m .B small,.B.s small{font-size:14px}\n.m .B span,.B.s span{gap:8px}\n.m .B i,.B.s i{width:36px;height:36px}\n.m .B svg,.B.s svg{width:19px;height:19px}\n.m.q>.B{left:16px;right:16px;bottom:15px}\n.L,.B{will-change:transform}\n.bt{border-radius:26px;font-family:RKInter}\n.bt .ln{display:grid;justify-items:center}\n.bt .ln.l{justify-items:start}\n.bt .i{font:900 40px/1 RKInter;letter-spacing:-.035em;margin-right:.035em;white-space:nowrap;text-box:trim-both cap alphabetic}\n.bt .z{position:absolute;z-index:3;display:grid;place-content:center;justify-items:center}\n.bt .z.l{justify-content:start;justify-items:start}\n.bt svg{display:block}\n.bt .pop{animation:btpop .6s .15s cubic-bezier(.22,1,.36,1) both}\n.bt .up{animation:btup .55s cubic-bezier(.22,1,.36,1) both}\n.bt .fd{animation:on .5s both}\n.bt .edge{position:absolute;inset:0;border-radius:inherit;border:1.5px solid rgba(255,255,255,.22);z-index:8;pointer-events:none}\n.bt .i.a{font-family:RKArchivo;font-stretch:80%;text-transform:uppercase;letter-spacing:-.01em;margin-right:.01em}\n.d01{background:linear-gradient(#0c2f9c,#061a5c)!important}\n.bt .lp{padding-left:10px}\n@keyframes bin{from{opacity:0;transform:translateY(16px) scale(.96)}to{opacity:1;transform:none}}\n@keyframes bpu{0%,100%{transform:scale(1)}50%{transform:scale(1.03)}}\n@keyframes on{from{opacity:0}}\n@keyframes btpop{from{opacity:0;transform:scale(.7)}40%{opacity:1}}\n@keyframes btup{from{opacity:0;transform:translateY(26px)}}\n@keyframes btdraw{from{stroke-dashoffset:var(--d)}}",
"HR": ".q,.q *{box-sizing:border-box}\n.q{position:relative;overflow:hidden;background:var(--b);background:radial-gradient(75% 42% at 50% 47%,color-mix(in srgb,var(--c) 78%,transparent),transparent),var(--b);font-family:RKArchivo;color:#fff;isolation:isolate;-webkit-font-smoothing:antialiased;line-height:1}\n.L{display:block;width:max-content;margin:0 auto;white-space:nowrap;font-weight:900;line-height:1;text-box:trim-both cap alphabetic;padding:.16em .04em;margin-block:-.16em;letter-spacing:-.02em;word-spacing:.05em;text-transform:uppercase;color:transparent;background:var(--g);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 .022em 0 var(--e)) drop-shadow(0 .1em .16em rgba(0,0,0,.42));animation:qsl .7s cubic-bezier(.22,1,.36,1) both}\n.g{--g:linear-gradient(180deg,#fffdf0 14%,#ffe690 38%,#ffbe32 58%,#ffd768 72%,#fff0b8 88%)}\n.w{--g:linear-gradient(180deg,#fff 26%,var(--t) 90%)}\n.B{display:flex;align-items:center;justify-content:center;gap:15px;height:92px;border-radius:24px;background:linear-gradient(180deg,#ffe566,#ffb400);box-shadow:0 7px 0 #9a5f00,0 18px 38px rgba(255,180,0,.25),inset 0 2px 0 rgba(255,255,255,.75);color:#1a1200;text-decoration:none;animation:bin .7s cubic-bezier(.22,1,.36,1) both,bpu 1.4s 2.6s 2 cubic-bezier(.45,0,.55,1);text-transform:uppercase}\n.B span{display:grid;justify-items:center;gap:10px}\n.B b{font:880 32px/1 RKArchivo;text-box:trim-both cap alphabetic;font-stretch:100%;letter-spacing:-.01em;white-space:nowrap}\n.B small{font:760 17.5px/1 RKArchivo;text-box:trim-both cap alphabetic;opacity:.88;white-space:nowrap}\n.B i{flex:none;width:48px;height:48px;border-radius:50%;background:#1a1200;display:grid;place-items:center}\n.B svg{width:25px;height:25px}\n.q>.B{position:absolute;left:20px;right:20px;bottom:22px;z-index:3}\n.m .B,.B.s{height:62px;border-radius:17px;gap:11px;box-shadow:0 5px 0 #9a5f00,inset 0 2px 0 rgba(255,255,255,.75)}\n.m .B b,.B.s b{font-size:24px}\n.m .B small,.B.s small{font-size:14px}\n.m .B span,.B.s span{gap:8px}\n.m .B i,.B.s i{width:36px;height:36px}\n.m .B svg,.B.s svg{width:19px;height:19px}\n.m.q>.B{left:16px;right:16px;bottom:15px}\n.bn::after,.cd::after,.gfr::after{content:\"\";position:absolute;inset:0;border-radius:inherit;border:2.5px solid transparent;background:linear-gradient(180deg,#fff0bd,#e0a93c 35%,#a06a14 65%,#ffdf8c) border-box;-webkit-mask:linear-gradient(#000 0 0) padding-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;z-index:8;pointer-events:none}\n.bx{position:absolute;z-index:3;display:flex;flex-direction:column;justify-content:center;align-items:center}\n.bx .L,.vs .L{margin-inline:0;align-self:center;justify-self:center}\n.q img{display:block}\n.L,.B{will-change:transform}\n.bt{border-radius:26px;font-family:RKInter}\n.bt .ln{display:grid;justify-items:center}\n.bt .i{font:900 40px/1 RKInter;letter-spacing:-.035em;margin-right:.035em;white-space:nowrap;text-box:trim-both cap alphabetic}\n.bt .z{position:absolute;z-index:3;display:grid;place-content:center;justify-items:center}\n.bt img.p{position:absolute;max-width:none;z-index:0}\n.bt svg{display:block}\n.bt .pop{animation:btpop .6s .15s cubic-bezier(.22,1,.36,1) both}\n.bt .fd{animation:on .5s both}\n.bt .edge{position:absolute;inset:0;border-radius:inherit;border:1.5px solid rgba(255,255,255,.22);z-index:8;pointer-events:none}\n.bt .L{font-family:RKArchivo}\n.bt .i.a{font-family:RKArchivo;font-stretch:80%;text-transform:uppercase;letter-spacing:-.01em;margin-right:.01em}\n.big3 .L.g{filter:drop-shadow(0 2px 0 #b06d00) drop-shadow(0 2px 0 #8a5200) drop-shadow(0 2px 0 #6b3d00) drop-shadow(0 14px 16px rgba(0,0,0,.5))}\n.h06{background:linear-gradient(#fff,#e9edf6)!important}\n.cl{border-radius:12px 12px 0 0;background:linear-gradient(90deg,rgba(255,255,255,.22),transparent 14%,transparent 80%,rgba(0,0,0,.22)),linear-gradient(#7d879d,#4b5468);transform-origin:50% 100%;animation:hrgr .7s cubic-bezier(.22,1,.36,1) both}\n.cl.r{background:linear-gradient(90deg,rgba(255,255,255,.4),transparent 14%,transparent 80%,rgba(0,0,0,.22)),linear-gradient(#ff4a43,#c30d1c);animation:hrgr2 1.4s cubic-bezier(.4,0,.2,1) both}\n.ft6{border-radius:9px;background:#10131c}\n.h09{background:#03204f!important}\n.snk .L{animation:hrsk 1.8s .4s cubic-bezier(.3,0,.2,1) both!important}\n.h09>.B{z-index:6}\n@keyframes qsl{from{opacity:0;transform:translateY(18px) scale(.95)}to{opacity:1;transform:none}}\n@keyframes bin{from{opacity:0;transform:translateY(16px) scale(.96)}to{opacity:1;transform:none}}\n@keyframes bpu{0%,100%{transform:scale(1)}50%{transform:scale(1.03)}}\n@keyframes on{from{opacity:0}}\n@keyframes btpop{from{opacity:0;transform:scale(.7)}40%{opacity:1}}\n@keyframes btdraw{from{stroke-dashoffset:var(--d)}}\n@keyframes hrgr{from{transform:scaleY(.02)}}\n@keyframes hrgr2{from{transform:scaleY(2.6)}}\n@keyframes hrsk{from{transform:translateY(-34px);opacity:0}30%{opacity:1}}",
"AR": ".q,.q *{box-sizing:border-box}\n.q{position:relative;overflow:hidden;background:var(--b);background:radial-gradient(75% 42% at 50% 47%,color-mix(in srgb,var(--c) 78%,transparent),transparent),var(--b);font-family:RKArchivo;color:#fff;isolation:isolate;-webkit-font-smoothing:antialiased;line-height:1}\n.q .im{position:absolute;max-width:none;z-index:0;-webkit-mask:linear-gradient(transparent,#000 14%,#000 88%,transparent)}\n.L{display:block;width:max-content;margin:0 auto;white-space:nowrap;font-weight:900;line-height:1;text-box:trim-both cap alphabetic;padding:.16em .04em;margin-block:-.16em;letter-spacing:-.02em;word-spacing:.05em;text-transform:uppercase;color:transparent;background:var(--g);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 .022em 0 var(--e)) drop-shadow(0 .1em .16em rgba(0,0,0,.42));animation:qsl .7s cubic-bezier(.22,1,.36,1) both}\n.L+.L{margin-top:calc(-.16em + var(--gp,13px))}\n.g{--g:linear-gradient(180deg,#fffdf0 14%,#ffe690 38%,#ffbe32 58%,#ffd768 72%,#fff0b8 88%)}\n.w{--g:linear-gradient(180deg,#fff 26%,var(--t) 90%)}\n.B{display:flex;align-items:center;justify-content:center;gap:15px;height:92px;border-radius:24px;background:linear-gradient(180deg,#ffe566,#ffb400);box-shadow:0 7px 0 #9a5f00,0 18px 38px rgba(255,180,0,.25),inset 0 2px 0 rgba(255,255,255,.75);color:#1a1200;text-decoration:none;animation:bin .7s cubic-bezier(.22,1,.36,1) both,bpu 1.4s 2.6s 2 cubic-bezier(.45,0,.55,1);text-transform:uppercase}\n.B span{display:grid;justify-items:center;gap:10px}\n.B b{font:880 32px/1 RKArchivo;text-box:trim-both cap alphabetic;font-stretch:100%;letter-spacing:-.01em;white-space:nowrap}\n.B small{font:760 17.5px/1 RKArchivo;text-box:trim-both cap alphabetic;opacity:.88;white-space:nowrap}\n.B i{flex:none;width:48px;height:48px;border-radius:50%;background:#1a1200;display:grid;place-items:center}\n.B svg{width:25px;height:25px}\n.q>.B{position:absolute;left:20px;right:20px;bottom:22px;z-index:3}\n.m .B,.B.s{height:62px;border-radius:17px;gap:11px;box-shadow:0 5px 0 #9a5f00,inset 0 2px 0 rgba(255,255,255,.75)}\n.m .B b,.B.s b{font-size:24px}\n.m .B small,.B.s small{font-size:14px}\n.m .B span,.B.s span{gap:8px}\n.m .B i,.B.s i{width:36px;height:36px}\n.m .B svg,.B.s svg{width:19px;height:19px}\n.m.q>.B{left:16px;right:16px;bottom:15px}\n.bx{position:absolute;z-index:3;display:flex;flex-direction:column;justify-content:center;align-items:center}\n.bx .L,.vs .L{margin-inline:0;align-self:center;justify-self:center}\n.q img{display:block}\n.L,.B{will-change:transform}\n.ar{border-radius:22px}\n.ar>.B,.m5>.B{left:14px!important;right:14px!important;bottom:17px!important}\n.ar::after,.a5b::after{content:\"\";position:absolute;inset:0;border-radius:22px;border:2.5px solid transparent;background:linear-gradient(180deg,#fff0bd,#e0a93c 35%,#a06a14 65%,#ffdf8c) border-box;-webkit-mask:linear-gradient(#000 0 0) padding-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;z-index:8;pointer-events:none}\n.q .ari{-webkit-mask:none;filter:brightness(1.15) saturate(1.12);animation:arz 1.6s cubic-bezier(.15,.8,.25,1) both}\n.ash{position:absolute;inset:0;z-index:1;background:linear-gradient(transparent 62%,var(--b) 96%)}\n@keyframes qsl{from{opacity:0;transform:translateY(18px) scale(.95)}to{opacity:1;transform:none}}\n@keyframes bin{from{opacity:0;transform:translateY(16px) scale(.96)}to{opacity:1;transform:none}}\n@keyframes bpu{0%,100%{transform:scale(1)}50%{transform:scale(1.03)}}\n@keyframes on{from{opacity:0}}\n@keyframes arz{from{scale:1.12;opacity:0}35%{opacity:1}}",
"JR": ".q,.q *{box-sizing:border-box}\n.q{position:relative;overflow:hidden;background:var(--b);background:radial-gradient(75% 42% at 50% 47%,color-mix(in srgb,var(--c) 78%,transparent),transparent),var(--b);font-family:RKArchivo;color:#fff;isolation:isolate;-webkit-font-smoothing:antialiased;line-height:1}\n.q .im{position:absolute;max-width:none;z-index:0;-webkit-mask:linear-gradient(transparent,#000 14%,#000 88%,transparent)}\n.L{display:block;width:max-content;margin:0 auto;white-space:nowrap;font-weight:900;line-height:1;text-box:trim-both cap alphabetic;padding:.16em .04em;margin-block:-.16em;letter-spacing:-.02em;word-spacing:.05em;text-transform:uppercase;color:transparent;background:var(--g);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 .022em 0 var(--e)) drop-shadow(0 .1em .16em rgba(0,0,0,.42));animation:qsl .7s cubic-bezier(.22,1,.36,1) both}\n.L+.L{margin-top:calc(-.16em + var(--gp,13px))}\n.g{--g:linear-gradient(180deg,#fffdf0 14%,#ffe690 38%,#ffbe32 58%,#ffd768 72%,#fff0b8 88%)}\n.w{--g:linear-gradient(180deg,#fff 26%,var(--t) 90%)}\n.B{display:flex;align-items:center;justify-content:center;gap:15px;height:92px;border-radius:24px;background:linear-gradient(180deg,#ffe566,#ffb400);box-shadow:0 7px 0 #9a5f00,0 18px 38px rgba(255,180,0,.25),inset 0 2px 0 rgba(255,255,255,.75);color:#1a1200;text-decoration:none;animation:bin .7s cubic-bezier(.22,1,.36,1) both,bpu 1.4s 2.6s 2 cubic-bezier(.45,0,.55,1);text-transform:uppercase}\n.B span{display:grid;justify-items:center;gap:10px}\n.B b{font:880 32px/1 RKArchivo;text-box:trim-both cap alphabetic;font-stretch:100%;letter-spacing:-.01em;white-space:nowrap}\n.B small{font:760 17.5px/1 RKArchivo;text-box:trim-both cap alphabetic;opacity:.88;white-space:nowrap}\n.B i{flex:none;width:48px;height:48px;border-radius:50%;background:#1a1200;display:grid;place-items:center}\n.B svg{width:25px;height:25px}\n.q>.B{position:absolute;left:20px;right:20px;bottom:22px;z-index:3}\n.m .B,.B.s{height:62px;border-radius:17px;gap:11px;box-shadow:0 5px 0 #9a5f00,inset 0 2px 0 rgba(255,255,255,.75)}\n.m .B b,.B.s b{font-size:24px}\n.m .B small,.B.s small{font-size:14px}\n.m .B span,.B.s span{gap:8px}\n.m .B i,.B.s i{width:36px;height:36px}\n.m .B svg,.B.s svg{width:19px;height:19px}\n.m.q>.B{left:16px;right:16px;bottom:15px}\n.bn{border-radius:20px}\n.bn .im{-webkit-mask:none;left:0;top:0;height:100%;width:100%;object-fit:cover;object-position:0 50%}\n.bn::after,.cd::after,.gfr::after{content:\"\";position:absolute;inset:0;border-radius:inherit;border:2.5px solid transparent;background:linear-gradient(180deg,#fff0bd,#e0a93c 35%,#a06a14 65%,#ffdf8c) border-box;-webkit-mask:linear-gradient(#000 0 0) padding-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;z-index:8;pointer-events:none}\n.bx{position:absolute;z-index:3;display:flex;flex-direction:column;justify-content:center;align-items:center}\n.bx .L,.vs .L{margin-inline:0;align-self:center;justify-self:center}\n.q img{display:block}\n.L,.B{will-change:transform}\n.q.bn .JRi{object-fit:fill;-webkit-mask:none;animation:on .7s both}\n.JRa{position:absolute;z-index:4;display:flex;align-items:center;justify-content:center;font:900 30px/1 RKArchivo;color:#fff;animation:on .45s .4s both}\n.JRa span{text-box:trim-both cap alphabetic;white-space:nowrap;line-height:1}\n.JRp{position:absolute}\n.JRa.o1 span{position:relative;left:-.028em}\n.JRnm{animation:JRpop .5s .4s cubic-bezier(.22,1,.36,1) both}\n.JRred{color:#d00f22}\n.JRgo span{color:transparent;background:linear-gradient(180deg,#fffdf0 8%,#ffe690 36%,#ffbe32 60%,#ffd768 76%,#fff0b8 96%);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 .025em 0 #6b3500) drop-shadow(0 .06em .1em rgba(0,0,0,.6));padding:.1em .06em;margin:-.1em -.06em}\n.JRrd2{z-index:3;border-radius:9px;background:linear-gradient(180deg,#fff,#aeb6c4 45%,#5b6474);box-shadow:0 5px 8px rgba(0,8,50,.5)}\n.JRsd{z-index:2;border-radius:12px;background:linear-gradient(180deg,#fff,#eef1f6 60%,#dfe4ec);box-shadow:0 10px 18px rgba(0,8,50,.5),inset 0 -4px 0 #c3cad6;transform-origin:50% 0;animation:JRfl .5s cubic-bezier(.3,.8,.4,1) both}\n.JRsd.b{z-index:1;background:#c5ccd8;animation:none}\n.JRrn{z-index:5;border-radius:8px;border:4px solid;border-color:#f4f6fa #aab2c0 #6f7888 #dfe4ec;box-shadow:0 2px 3px rgba(0,0,0,.4)}\n.JR03{background:#1c0f06}\n@keyframes qsl{from{opacity:0;transform:translateY(18px) scale(.95)}to{opacity:1;transform:none}}\n@keyframes bin{from{opacity:0;transform:translateY(16px) scale(.96)}to{opacity:1;transform:none}}\n@keyframes bpu{0%,100%{transform:scale(1)}50%{transform:scale(1.03)}}\n@keyframes on{from{opacity:0}}\n@keyframes JRpop{from{opacity:0;transform:scale(.6)}}\n@keyframes JRfl{from{transform:perspective(600px) rotateX(88deg)}}"
};
const IMGS = {
"RIGHT-PANEL-STEP-1": [
"np_one"
],
"RIGHT-PANEL-STEP-2": [
"np_two"
],
"RIGHT-PANEL-STEP-3": [
"np_three"
],
"RIGHT-PANEL-STEP-4": [
"np_four"
],
"RIGHT-PANEL-NO-NEED-1": [],
"RIGHT-PANEL-FREEDOM-1": [
"np_case"
],
"RIGHT-PANEL-NEW-WAY-1": [
"np_compass"
],
"RIGHT-PANEL-DONT-GO-1": [
"np_chest"
],
"RIGHT-PANEL-EXCUSES-1": [],
"TOP-RIGHT-TOO-LATE-1": [],
"TOP-RIGHT-AI-1": [],
"TOP-BANNER-STEPS-1": [],
"TOP-BANNER-NEXT-1": [],
"TOP-BANNER-BONUSES-1": [],
"TOP-BANNER-BONUSES-2": [],
"TOP-BANNER-DISCOUNT-1": [],
"TOP-BANNER-DISCOUNT-2": [],
"TOP-BANNER-CHECKS-1": [],
"TOP-BANNER-DEADLINE-3": [],
"TOP-BANNER-DEADLINE-4": [
"np_HN_glove"
],
"TOP-BANNER-SPOTS-1": [],
"RIGHT-PANEL-REASONS-1": [],
"RIGHT-PANEL-OFFER-1": [
"np_DF_beams"
],
"RIGHT-PANEL-DEADLINE-6": [],
"RIGHT-PANEL-SPOTS-3": [],
"RIGHT-PANEL-SPOTS-4": [],
"RIGHT-PANEL-SPOTS-5": [],
"TOP-RIGHT-SPOTS-2": [],
"TOP-RIGHT-SPOTS-3": [],
"BOTTOM-RIGHT-COMPARE-1": [],
"BOTTOM-RIGHT-SPOTS-1": [],
"BOTTOM-RIGHT-SPOTS-2": [
"np_AR_seats"
],
"BOTTOM-RIGHT-SPOTS-3": [
"np_HR_sea"
],
"BOTTOM-RIGHT-SPOTS-4": [],
"BOTTOM-RIGHT-SPOTS-5": [
"np_JR_book"
]
};

    // src/plus/index.js
/* ROOM KIT / plus : the pieces added in 3.2. Each one draws inside its own closed-off box (a shadow root),
   so its styles can't touch the room or the other pieces. */





const px = (t) => t.replace(/(["'(])(?:\.\.\/)*lib_p\/([\w./-]+)/g, (m, a, n) => a + asset('assets/img/np_' + n)).replace(/(["'(])p\/([\w./-]+)/g, (m, a, n) => a + asset('assets/img/np_' + n.replace('/', '_')));
const named = (h, n) => n ? h.replace(/\{NAME\}/g, n) : h.replace(/Link for \{NAME\}/g, 'Your link').replace(/\s*,?\s*\{NAME\}/g, '');
const low = (s) => s.replace(/^./, (c) => c.toUpperCase());

/* what every piece can use, all from the settings file */
const words = (a) => {
  const w = (CFG.offer && CFG.offer.words) || {}, sp0 = a.spots ? a.spots() : PJ.spots, sl0 = a.spotsLeft ? a.spotsLeft() : PJ.spotsLeft, n = a.count || sl0 || sp0, L = Math.max(0, Math.floor(a.left()));
  return { name: a.name(), link: LINK(), st: w.steps || [], need: (w.noNeed || []).map((x) => x[0]), ic: (w.noNeed || []).map((x) => x[1]), all: w.allYouNeed, time: w.time || [], ai: w.ai || [], get: w.includes || [],
    off: PJ.discount.replace(/\s*off\s*$/i, ''), n: PJ.bonuses, val: PJ.bonusValue, gb: PJ.days + '-day guarantee', low: low(PJ.priceWords || ''), now: PJ.priceNow, was: PJ.priceFull,
    spots: n, s2: n, s3: n, tot: Math.max(sp0, n), clk: ms(L) };
};
function plus(a, tag) {
  const [code, spot] = TAGS[tag], o = words(a), m = a.mobile ? 1 : 0, panel = spot === 'panel', lane = code.slice(0, 2);
  const box = a.el('<div></div>'); box.style.cssText = panel ? 'position:absolute;inset:0;display:block;overflow:hidden' : 'position:relative;display:block;width:100%;flex:none';
  if (panel) a.side.appendChild(box); else { const s = a.slot(spot === 'dm' ? 'dock' : spot); s.innerHTML = ''; s.appendChild(box); if (spot !== 'above') s.style.paddingTop = (m ? 5 : 10) + 'px'; }
  const sh = box.attachShadow({ mode: 'open' }), html = px(named(P[code](o, m), a.name()));
  sh.innerHTML = `<style>${px(CSS[lane])}${FRAME}</style><div id="w" class="${spot}${a.still ? ' still' : ''}"><div id="b"></div><div id="r">${html}</div></div>`;
  const w = sh.getElementById('w'), r = sh.getElementById('r'), b = sh.getElementById('b'), q = r.firstElementChild, W0 = q.offsetWidth, H0 = q.offsetHeight;
  FIT2(r);
  if (panel) {
    ['--b', '--c', '--e', '--t'].forEach((p) => { const v = q.style.getPropertyValue(p); if (v) w.style.setProperty(p, v); });
    const qCs = getComputedStyle(q), qBg = qCs.background;
    w.style.background = (qBg && qBg !== 'rgba(0, 0, 0, 0)' && !/^none\b/.test(qBg)) ? qBg : ((qCs.backgroundImage && qCs.backgroundImage !== 'none' ? qCs.backgroundImage + ',' : '') + (qCs.backgroundColor || '#04123f'));
    q.style.background = 'none';
    q.style.backgroundColor = 'transparent';
    w.classList.add('bleed');
  }
  const lay = () => {
    const W = panel ? a.side.offsetWidth : box.clientWidth, H = panel ? a.side.offsetHeight : 0; if (!W) return;
    let k = panel ? Math.min(W / W0, H / H0) : W / W0;
    if (panel) { const c = Math.max(W / W0, H / H0); if (c / k < 1.036) k = c; } /* almost the exact shape: fill it, the few pixels past the edge are only background */
    if (spot === 'above' && !m) k = Math.min(k, 1, a.free ? a.free() / H0 : 1);
    const x = (W - W0 * k) / 2, y = panel ? (H - H0 * k) / 2 : 0; r.style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) scale(${k.toFixed(5)})`; r.style.width = W0 + 'px';
    if (!panel) { w.style.height = box.style.height = (H0 * k).toFixed(2) + 'px'; return; }
    r.className = ''; b.innerHTML = '';
    const padX = Math.max(0, (W / k - W0) / 2), padY = Math.max(0, (H / k - H0) / 2);
    q.querySelectorAll(':scope>.sh').forEach((el) => { el.style.inset = `${(-padY - 2).toFixed(1)}px ${(-padX - 2).toFixed(1)}px`; });
    q.querySelectorAll(':scope>.pp').forEach((el) => { el.style.inset = `${(-padY - 2).toFixed(1)}px ${(-padX - 2).toFixed(1)}px 0 ${(-padX - 2).toFixed(1)}px`; });
    q.querySelectorAll(':scope>.b3').forEach((el) => { el.style.left = `${(-padX - 1).toFixed(1)}px`; el.style.right = `${(-padX - 1).toFixed(1)}px`; });
    if (q.classList.contains('df03')) {
      const hdr = q.querySelector(':scope>.hdr'), bm = q.querySelector(':scope>img.p');
      if (hdr) {
        hdr._h0 = hdr._h0 || parseFloat(hdr.style.height) || (m ? 56 : 92);
        hdr.style.left = `${(-padX - 1).toFixed(1)}px`; hdr.style.top = `${(-padY - 1).toFixed(1)}px`;
        hdr.style.width = `${(W0 + padX * 2 + 2).toFixed(1)}px`; hdr.style.height = `${(hdr._h0 + padY + 1).toFixed(1)}px`;
        hdr.style.paddingTop = `${padY.toFixed(1)}px`;
      }
      if (bm && (padX > 0 || padY > 0)) {
        bm._l0 = bm._l0 != null ? bm._l0 : (parseFloat(bm.style.left) || (m ? -20 : -74));
        bm._w0 = bm._w0 || parseFloat(bm.style.width) || (m ? 430 : 514);
        bm._t0 = bm._t0 != null ? bm._t0 : (parseFloat(bm.style.top) || -10);
        bm._h0 = bm._h0 || parseFloat(bm.style.height) || (m ? 764 : 914);
        bm.style.left = `${(bm._l0 - padX).toFixed(1)}px`; bm.style.width = `${(bm._w0 + padX * 2).toFixed(1)}px`;
        bm.style.top = `${(bm._t0 - padY).toFixed(1)}px`; bm.style.height = `${(bm._h0 + padY * 2).toFixed(1)}px`;
      }
    }
    if (q.classList.contains('hf06')) {
      const red = q.querySelector(':scope>.red');
      if (red) {
        red._h0 = red._h0 || parseFloat(red.style.height) || ((m ? 512 : 900) - (m ? 206 : 396));
        red.style.left = `${(-padX - 1).toFixed(1)}px`; red.style.width = `${(W0 + padX * 2 + 2).toFixed(1)}px`;
        red.style.height = `${(red._h0 + padY + 2).toFixed(1)}px`;
      }
    }
  };
  lay(); a.relay = lay;
  sh.querySelectorAll('a').forEach((e) => { e.dataset.rkCode = tag; });
  sh.querySelectorAll('img').forEach((i) => i.addEventListener('error', () => { i.style.visibility = 'hidden'; }, { once: true }));
  /* the clocks inside follow the real one at 20Hz via engine syncNpClock (supports both MM:SS and H:MM:SS >= 60m) */
  const T = [...sh.querySelectorAll('#r [data-t]')].filter((e) => !e.children.length && /^\d+(?::\d\d)+$/.test(e.textContent.trim())), M = [...sh.querySelectorAll('#r [data-min]')].filter((e) => !e.children.length && /^\d+$/.test(e.textContent.trim()));
  const tick = () => { const l = Math.max(0, a.left()), t = ms(l), u = String(Math.max(1, Math.floor(l / 60))); T.forEach((e) => { if (e.textContent !== t) e.textContent = t; }); M.forEach((e) => { if (e.textContent !== u) e.textContent = u; }); };
  if (T.length || M.length) { tick(); a.every(80, tick); }
  if (panel) a.after(a.stay, () => { w.classList.add('out'); a.after(520, a.done); });
}

    return { TAGS, IMGS, plus, FIT2 };
  })();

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
  if (IMGS[code]) return { img: code === 'RIGHT-PANEL-NO-NEED-1' ? (((CFG.offer || {}).words || {}).noNeed || []).map(x => 'np_' + x[1]) : IMGS[code], video: [], stack: 0, host: 0 };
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
const AR = '<svg viewBox="0 0 24 24"><path d="M4 12h16M13 5l7 7-7 7"/></svg>';
const GOLD = 'linear-gradient(180deg,#fffdf0 14%,#ffe690 38%,#ffbe32 58%,#ffd768 72%,#fff0b8 88%)';
const B9 = (u, t, c = '') => `<a class="B ${c}" href="${u}" target="_blank"><span>${t}</span>${AR}</a>`;
const AR9 = '<i><svg viewBox="0 0 24 24"><path d="M4 12h16M13 5l7 7-7 7"/></svg></i>';
const CK9 = (c = '#12b866', k = '#fff') =>
  `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11.500" fill="${c}"/><path d="M6.800 12.400l3.500 3.500 7-7.400" fill="none" stroke="${k}" stroke-width="2.900" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const CLK9 = '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8.500"/><path d="M12 8.500V13l3 2M9.500 2h5"/></svg>';
const STR9 =
  '<svg viewBox="0 -0.4 24 24" width="24" height="24"><path fill="#fff" d="M12 2.600l2.850 6.050 6.550.85-4.800 4.550 1.200 6.550L12 17.400l-5.800 3.200 1.200-6.550-4.800-4.550 6.550-.85z"/></svg>';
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
const DM = (a, body, { btn = '', timer = 0, tag = '(Direct Message)', cls = '' } = {}) => {
  const n = a.name(), from = a.text('from', PJ.host);
  return `<div class="fk9 dm${cls ? ' ' + cls : ''}"><div class="wh">${PHOTO(a)}<div class="a"><b>${from}</b><span>${n && !timer ? 'to ' + n + ' ' : ''}<em>${tag}</em></span></div>${timer ? `<div class="clkb" style="background:linear-gradient(180deg,#f23a42,#c30d18);padding:8px 12px"><b class="ck" data-clk style="font-size:25px">00:00</b></div>` : ''}</div>${body}${btn}</div>`;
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
  d.innerHTML = Array.from({ length: m ? Math.min(28, n) : n }, (_, i) => {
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
  const cnt = a.mobile ? Math.min(30, Math.max(16, Math.round(n * 0.45))) : n;
  const o = to ? 0 : a.origin(),
    T = to || a.sky();
  if (o) {
    x = o.x;
    y = o.y;
  }
  T.insertAdjacentHTML(
    'beforeend',
    Array.from({ length: cnt }, (_, i) => {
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
    LL = (m && p.ml) || p.lines,
    L = typeof LL == 'function' ? LL(n.toUpperCase()) : LL,
    S = typeof p.s == 'function' ? p.s(n) : p.s;
  let W = D.clientWidth,
    H = D.clientHeight;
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
    [hx, hmx] = p.hh || [104, 60];
  const lay = () => {
    W = D.clientWidth || W;
    H = D.clientHeight || H;
    const tw = p.nx ? W - (m ? 44 : 54) : m ? W - 108 : W - 58;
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
    const l = Math.max(0, Math.floor(api.left())),
      s = api.ms(l);
    if (s == o) return;
    const lenChanged = o && (s.length > 5) !== (o.length > 5);
    o = s;
    P.querySelectorAll('[data-tx]').forEach((e) => {
      e.textContent = s;
      e.toggleAttribute('data-long', s.length > 5);
    });
    P.querySelectorAll('[data-sec]').forEach((e) => (e.textContent = l));
    if (lenChanged) lay();
  };
  tick();
  api.every(60, tick);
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
  const g = (CFG.offer || {}).gift || {};
  const sub = (typeof g === 'object' && (g.tagSub || g.tagLine)) || `${t ? 'Activate' : 'Unlock'} Your ${a.gift}`;
  return a.tag(
    `<div class="fk9 tg21 ${t ? 'zF t' : 'zC g'}"><img class="ob" src="${A(t ? 't2t' : 't2p')}" alt=""><span class="x"><b>STAY TO THE END</b><small>${sub}</small></span></div>`,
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

/* TJR ONLY. His room has its own designs in settings-tjr.js (window.TJR_OWN). Every other room skips this and draws exactly as before. */
const OWNOF = (code) => (CFG.id === 'tjr-profit-sniper' && window.TJR_OWN && window.TJR_OWN[code]) || null;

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
      `<div class="fk9 ts a">${CLK9}<span>${+a.min() > 60 ? "" : "ONLY "}<span data-min>${a.min()}</span> <var data-mq>${a.mobile ? 'MIN' : (a.min() === 1 ? 'MINUTE' : 'MINUTES')}</var> LEFT</span></div>`,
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
      `<div class="fk9 bar rd fm4"><img src="${A('alarm')}" alt="">${m ? `<div class="tx9"><h3 data-fit="29">FINAL MINUTES</h3><p>${subM}</p></div><b class="ck" data-clk>00:00</b>` : `<div class="tx9"><h3 data-fit="35">FINAL MINUTES${n ? ', ' + UP(n) : ''}</h3><p data-fit="17">${subD}</p></div><b class="ck" data-clk>00:00</b>`}${FB(a.text('button', 'GET STARTED NOW'), { h: 62, st: m ? '' : 'width:274px' })}<div class="shn"></div></div>`,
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
  { num: 3, dskMh: 790 },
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
  { num: 5, swap: 1, dskMh: 820 },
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
      `<div class="fk9 cd dl11"><div class="t1"><img src="${A('alarm')}" alt=""><div class="w"><b data-pf="${m ? 22 : 25}">WORKSHOP</b><b data-pf="${m ? 22 : 25}">CLOSES IN</b></div><b class="ck" data-clk>00:00</b></div><div class="t2">${m ? `<div class="rw">${STK(a, '')}<div class="tx"><b data-pf="21">SPECIAL OFFER</b><b class="d" data-pf="48">{disc}</b>${pBon}${pGua}</div></div>` : `${PR14()}${STK(a, '')}<div class="of"><span>SPECIAL<br>OFFER</span><div><b data-pf="44">{disc}</b></div></div>`}${BB(a, a.text('button', 'GET STARTED NOW'), n ? 'LINK FOR ' + UP(n) : "HERE'S YOUR LINK", { h: m ? 70 : 82, f: m ? 0.4 : 0.34, sm: m ? 18.5 : 18, c: 'gn11' })}</div></div>`;
  },
  { num: 32 },
);
/* TOP-RIGHT-MESSAGE-1 : Pinned by host message (canvas 7) */
piece(
  'TOP-RIGHT-MESSAGE-1',
  'pin',
  'Pinned by host message',
  (a) => {
    const rawTxt = a.text('text', 'Welcome! Ask your questions in the Q&A.');
    const isLong = String(rawTxt || '').length > 360;
    a.slot('pin').style.paddingTop = (a.mobile ? 5 : 10) + 'px';
    a.slot('pin').innerHTML =
      `<div class="fk9 hv hD hG hH"><div class="s">${PN16}</div><div><b class="wt"><i>${STR9}</i>${a.text('from', 'Workshop Team')}</b><p class="hm${isLong ? ' rk-long' : ''}">${linkifyMsg(rawTxt)}</p></div></div>`;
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
    a.slot('pin').style.paddingTop = (m ? 5 : 10) + 'px';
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
      `<div class="fk9 cd pl6 pl11"><div class="tp16"><b class="l">WORKSHOP<br>CLOSES IN</b><span class="dg4"><span class="dgh" hidden></span>${[0, 1, ':', 2, 3].map((i) => (i == ':' ? '<i>:</i>' : `<b data-dg="${i}">0</b>`)).join('')}</span></div><div class="bd6"><h3 data-fit="${m ? 29 : 31}">You can still join${n ? ', ' + n : ''}!</h3><div class="lk11 bl11"><div class="im">${STK(a, '')}</div><div class="tx"><div><b data-pf="${m ? 40 : 36}">{disc}</b></div>${pSpans ? `<p>${pSpans}</p>` : ''}</div></div>${BB(a, a.text('button', 'JOIN NOW'), '', { h: m ? 62 : 72, c: 'gn11 jn38', f: m ? 0.55 : 0.52 })}</div></div>`;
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
      { cls: 'rk-dm-key' },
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
      cardAndBtn = `<div style="display:flex;align-items:center;gap:${m ? 9 : 12}px;margin-top:${m ? 6 : 9}px;border-radius:${m ? 12 : 16}px;padding:${m ? '5px 9px' : '8px 12px'};background:linear-gradient(110deg,#0a2796,#2f74ff);color:#fff;animation:rk-upin .5s both">${STK(a, `width:${m ? 76 : 112}px;height:${m ? 44 : 68}px;object-fit:contain;flex:none`)}<div style="min-width:0;flex:1;font-family:RKArchivo"><div data-fit="${m ? 24 : 30}" style="font-weight:900;color:#ffe36a">${PJ.discount}</div><div data-fit="${m ? 13 : 15}" style="font-weight:760;margin-top:2px">${n ? 'Link for ' + n : 'Your link'}</div></div></div>${FB(a.text('button', 'GET STARTED NOW'), { h: m ? 38 : 56 })}`;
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
      a.refit();
    });
    a.after(1900, () => {
      L.innerHTML = `<div class="bub" style="animation:none">${tk(B[0])}</div><div class="bub">${tk(B[1])}</div>`;
      a.refit();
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
      { btn: FB(a.text('button', 'GET STARTED NOW')), cls: 'rk-dm-key' },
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
      `<h3 class="h4" data-fit="${m ? 19 : 28}">Have you joined yet${n ? ', ' + n : ''}?</h3><p class="m" style="margin-top:3.5px">${custom ? linkifyMsg(custom) : "Claim your discount, bonuses and guarantee before the workshop closes. Here's your link:"}</p><a class="lk11" href="${LINK()}" target="_blank"><div class="im">${STK(a, '')}</div><div class="tx"><div><b data-pf="${m ? 28 : 35}">{disc}</b></div>${pSpans ? `<p>${pSpans}</p>` : ''}</div></a>${BB(a, a.text('button', 'JOIN NOW'), '', { h: m ? 38 : 68, f: 0.52, c: 'jn18' })}`,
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
      `<h3 class="h4" data-fit="${m ? 20 : 25}">Before this closes${n ? ', ' + n : ''}</h3><p class="m" style="margin-top:4px">${custom ? linkifyMsg(custom) : 'Your link is open. All of this is on it:'}</p><div class="ck4">${cks.map((t) => `<div>${CK9('#12b866')}<span>${t}</span></div>`).join('')}</div>`,
      { btn: BB(a, a.text('button', 'GET STARTED NOW'), '', { c: 'rd11', h: m ? 40 : 56, f: 0.4 }), timer: 1 },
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
      subLine = PJ.bonuses > 0 ? '<div data-fit="16.5" style="font-weight:780;margin-top:4px">+ {Bons}</div>' : (PJ.days > 0 ? '<div data-fit="16.5" style="font-weight:780;margin-top:4px">+ {Guar}</div>' : '');
    a.slot('dock').innerHTML = DM(
      a,
      `<p class="m">${custom ? linkifyMsg(custom) : `${n ? `<b>${n}</b>, under` : 'Under'} <var data-up>${a.under()}</var> <var data-uw>${a.under() === 1 ? 'minute' : 'minutes'}</var> now. Your link still has this on it:`}</p><div class="sk4">${STK(a, '')}<div><div data-fit="32" style="font-weight:900;color:#ffe04a">{disc}</div>${subLine}</div></div>`,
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
      `<h3 class="h4" style="font-size:${m ? 18 : 24}px">${n ? n + ', ' : ''}${MIN(a)} <var data-ml>${a.min() === 1 ? 'minute' : 'minutes'}</var> left</h3><p class="m" style="margin-top:4px">${custom ? linkifyMsg(custom) : "Your <b>discount, guarantee and bonuses</b> are still here. Here's your link."}</p>`,
      { btn: FB(a.text('button', 'GET STARTED NOW')), timer: 1, cls: 'd41 rk-dm-key' },
    );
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
const AC3 = (s, c = '#ffe566', bg = '#1a1200', up = 0) => `<span class="ar" style="width:${s};height:${s};background:${bg}"><svg aria-hidden="true" viewBox="0 0 14 14" style="stroke:${c}"><path d="${up ? 'M3.6 10.4l6.8-6.8M5.2 3.6h5.2v5.2' : 'M2 7h10M8 3l4 4-4 4'}"/></svg></span>`;
/* Buttons. ar 0 = words only, dead center. ar 1 = words and arrow, centered together. ar 2 = arrow up and to the right */
const BT3 = (t, h, z, { c = '', ar = 0, w = 100, st = '', nf = '.88' } = {}) => `<a class="bp ${c}" href="${LINK()}" target="_blank" style="height:${h};${st}"><span class="in">${L3(t, z, w, ar ? 'word-spacing:.04em' : 'word-spacing:.13em', `${ar ? +nf - 0.14 : nf},${parseFloat(z)}`)}${ar ? AC3(`calc(${z}*1.45)`, c === 'g' ? '#079a49' : '#ffe566', c === 'g' ? '#fff' : '#1a1200', ar === 2) : ''}</span></a>`;
const DOL = (s) => s.replace(/\s*off\s*$/i, '');
const NX = (s) => SVG3(24, '<circle cx="12" cy="12" r="12" fill="#e3202c"/><path d="M8 8l8 8M16 8l-8 8" stroke="#fff" stroke-width="3" stroke-linecap="round"/>', s);
const CB3 = (a, z) => (a.clock ? `<div class="cb3" style="height:${z(a.mobile ? 29 : 42)};border-radius:${z(a.mobile ? 8.5 : 12)}">${L3('Workshop closes in', z(a.mobile ? 13.5 : 17.5), 90, 'color:#fff')}${L3('00:00', z(a.mobile ? 19.5 : 26.5), 96, 'color:#ffe04a;font-variant-numeric:tabular-nums', '.40,' + parseFloat(z(a.mobile ? 19.5 : 26.5))).replace('<span', '<span data-clk')}</div>` : '');
const DM3 = (a, z, body) => `<div class="n3 dm3" style="border-radius:${z(a.mobile ? 14 : 22)};padding:${z(a.mobile ? 7 : 13)} ${z(a.mobile ? 10 : 14)} ${z(a.mobile ? 8 : 14)}"><div style="display:flex;align-items:center;gap:${z(a.mobile ? 7.5 : 11)}"><img class="ph3" src="${a.img.host}" alt="" style="width:${z(a.mobile ? 28 : 46)};height:${z(a.mobile ? 28 : 46)}"><div style="flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:${z(a.mobile ? 3 : 5)}">${X3(PJ.host, z(a.mobile ? 14 : 19), 'font-weight:820;letter-spacing:-.015em', '1,' + parseFloat(z(a.mobile ? 14 : 19)))}<div class="x" data-nf="1,${parseFloat(z(a.mobile ? 11.5 : 14.5))}" style="font-size:${z(a.mobile ? 11.5 : 14.5)};margin-top:0;letter-spacing:0;color:#5a6072">${a.name() ? `to ${a.name()} ` : ''}<b style="color:#c40d1a;font-weight:750">(Direct Message)</b></div></div></div>${body}</div>`;
const nm3 = (a, before, after = '') => (a.name() ? before + a.name() + after : '');
const top3 = (a) => { a.slot('pin').style.paddingTop = (a.mobile ? 5 : 10) + 'px'; };

/* RIGHT-PANEL-DEADLINE-5 : We're closing panel, gold bell (favorite 144) */
piece('RIGHT-PANEL-DEADLINE-5', 'panel', "We're closing panel, gold bell", (a) => {
  const m = a.mobile, n = a.name(), H = (t, x, w, c) => `<div class="l ${c}" data-nf=".9,${x}" style="--w:${w}%;font-size:${x}px">${t}</div>`;
  RP(a, m
    ? `<div class="n3 pn3 m"><div class="hd">${n ? H(n + ',', 42, 66, 'pw') : ''}${H("we're closing", 52, 82, 'pg')}</div><div class="bl3"><img src="${A('n_bell_m')}" alt=""><span class="l dot" style="left:167px;top:53px;font-size:33px">1</span></div><div class="ck3">${a.clock ? `${L3('Workshop closes in', '16px', 112, 'color:#ffe36b;letter-spacing:.05em')}<span class="l pw" data-clk data-nf=".9,66" style="font-size:66px;--w:100%;font-variant-numeric:tabular-nums">00:00</span>` : ''}</div>${BT3('Join now', '62px', '30px')}</div>`
    : `<div class="n3 pn3"><img class="full" src="${A('n_bell')}" alt=""><div class="hd" style="top:6.5%">${n ? H(n + ',', 74, 66, 'pw') : ''}${H("we're", 104, 82, 'pg')}${H('closing', 84, 76, 'pg')}</div><span class="l dot" data-at=".6685,.4131" style="font-size:42px">1</span><div class="ck3" style="top:66.4%">${a.clock ? `${L3('Workshop closes in', '21px', 112, 'color:#ffe36b;letter-spacing:.06em;font-weight:760')}<span class="l pw" data-clk data-nf=".9,112" style="font-size:112px;--w:100%;letter-spacing:-.03em;font-variant-numeric:tabular-nums">00:00</span>` : ''}</div><div class="ft" style="bottom:54px">${BT3('Join now', '92px', '42px')}</div></div>`,
    { ray: 0, bg: '#04144f' });
}, { num: 144, mh: 512, dskMh: 840 });
/* RIGHT-PANEL-SEAT-1 : Your seat is ready panel, name badge (favorite 120) */
piece('RIGHT-PANEL-SEAT-1', 'panel', 'Your seat is ready panel, name badge', (a) => {
  const m = a.mobile, n = a.name() || 'Your name here', k = m ? 0.84 : 1;
  const badge = `<div class="bdg" ${m ? 'style="left:calc(50% - 114px);top:107px;width:228px;height:148px"' : 'data-at=".5,.482"'}>${X3(PJ.program, 15 * k + 'px', 'font-weight:740;color:#5a6072;letter-spacing:0', '.86,' + 15 * k)}${X3(n, 49 * k + 'px', 'font-weight:860;letter-spacing:-.035em;color:#0c1534', '.86,' + 49 * k)}<div class="nw">${L3('New member', 15 * k + 'px', 100, 'color:#fff')}</div></div>`;
  const hd = `<div class="l pw" data-nf=".86,${m ? 38 : 56}" style="--w:66%;font-size:${m ? 38 : 56}px">Your seat</div><div class="l pg" data-nf=".86,${m ? 46 : 68}" style="--w:82%;font-size:${m ? 46 : 68}px">is ready</div>`;
  RP(a, m
    ? `<div class="n3 pn3 m seat3"><img class="sa3" src="${A('n_badge_m')}" alt="">${badge}<div class="hd">${hd}</div>${BT3('Join now', '62px', '27px', { ar: 1 })}</div>`
    : `<div class="n3 pn3"><img class="full" src="${A('n_badge')}" alt="">${badge}<div class="ck3" style="top:68.6%;gap:15px">${hd}</div><div class="ft" style="bottom:24px">${BT3('Join now', '84px', '30px', { ar: 1 })}</div></div>`,
    { ray: 0, bg: '#071f3f' });
}, { num: 120, mh: 512, dskMh: 780 });
/* TOP-RIGHT-PRICE-1 : Price forecast (favorite 185) */
piece('TOP-RIGHT-PRICE-1', 'pin', 'Price forecast', (a) => {
  const z = Z3(a), sun = (s) => SVG3(48, '<g stroke="#ffd43a" stroke-width="4" stroke-linecap="round"><path d="M24 3v6M24 39v6M3 24h6M39 24h6M9.200 9.200l4.200 4.200M34.600 34.600l4.200 4.200M38.800 9.200l-4.200 4.200M13.400 34.600l-4.200 4.200"/></g><circle cx="24" cy="24" r="10.500" fill="#ffd43a"/>', s);
  const row = (i, t, p, bg, c, d) => `<div class="up3" style="animation-delay:${d}s;display:flex;align-items:center;gap:${z(11)};height:${z(56)};border-radius:${z(15)};background:${bg};padding:0 ${z(14)}"><div style="width:${z(38)};flex:none;display:grid;place-items:center">${i}</div><div style="flex:1;min-width:0">${X3(t, z(18), 'font-weight:680;color:#fff;letter-spacing:-.025em')}</div>${L3(p, z(29), 86, 'color:' + c)}</div>`;
  top3(a);
  a.slot('pin').innerHTML = `<div class="n3 nc3" style="background:linear-gradient(180deg,#1c74e8,#58aefc 62%,#8fcbff);border-radius:${z(24)};padding:${z(17)} ${z(16)} ${z(15)};color:#fff"><div class="cc">${X3(a.name() ? 'Forecast for ' + a.name() : 'Your price forecast', z(20), 'font-weight:660', '1,' + parseFloat(z(20)))}</div><div class="cc" style="margin-top:${z(13)}">${X3('Today, ' + PJ.priceWords, z(17.5), 'font-weight:580;color:#e4f1ff;letter-spacing:0')}</div><div class="cc pop3" style="margin-top:${z(12)};display:flex;justify-content:center;gap:${z(13)};align-items:center">${sun(z(64))}${L3(PJ.priceNow, z(88), 86, 'text-shadow:0 4px 10px rgba(0,40,110,.4)', '.75,' + parseFloat(z(88)))}</div><div style="display:grid;gap:${z(7)};margin:${z(15)} 0 ${z(13)}">${row(sun(z(34)), 'Right now', PJ.priceNow, 'rgba(255,255,255,.2)', '#fff', 0.9)}${row(SVG3(48, '<path d="M14 30a9 9 0 0 1 1-18 12 12 0 0 1 22 3 8 8 0 0 1-1 15z" fill="#dfe6f3"/><path d="M26 25l-8 11h6l-3 9 11-13h-6l4-7z" fill="#ffd43a"/>', z(38)), 'When offer ends', PJ.priceFull, 'rgba(8,22,60,.62)', '#ffd43a', 1.5)}</div>${BT3('Claim your discount', z(64), z(26), { w: 82, nf: '.9' })}</div>`;
}, { num: 185, message: 1, needs: 'price' });
/* BOTTOM-RIGHT-DM-WAIT-1 : Zero good reasons to wait (favorite 201) */
piece('BOTTOM-RIGHT-DM-WAIT-1', 'dm', 'Zero good reasons to wait', (a) => {
  const z = Z3(a), m = a.mobile, ln = (t, d) => `<div class="up3" style="animation-delay:${d}s;height:${z(m ? 27 : 42)};border-radius:${z(m ? 8 : 12)};background:#fdeaeb;padding:0 ${z(m ? 8 : 11)};display:flex;align-items:center;justify-content:center;gap:${z(m ? 7 : 10)}">${NX(z(m ? 15.5 : 22))}${X3(t, z(m ? 14.5 : 19.5), 'font-weight:780;letter-spacing:-.022em;color:#8f0a14', '.86,' + parseFloat(z(m ? 14.5 : 19.5)))}</div>`;
  const R = [`The price goes to ${PJ.priceFull}`, `The ${PJ.bonuses} bonuses are gone`, ...(PJ.goneLater ? [PJ.goneLater] : [])];
  a.slot('dock').innerHTML = DM3(a, z, `<div class="cc" style="margin-top:${z(m ? 6 : 14)}">${X3('Good reasons to wait', z(m ? 20 : 31), 'font-weight:850;letter-spacing:-.035em', '1,' + parseFloat(z(m ? 20 : 31)))}</div><div class="cc pop3" style="margin-top:${z(m ? 4 : 10)}">${L3('0', z(m ? 52 : 118), 104, 'color:#cf1420')}</div><div class="cc" style="margin-top:${z(m ? 4 : 11)}">${X3(nm3(a, 'If you wait, ', ':') || 'If you wait:', z(m ? 13.5 : 18), 'font-weight:700;color:#343a4d', '1,' + parseFloat(z(m ? 13.5 : 18)))}</div><div style="display:grid;gap:${z(m ? 3.5 : 6)};margin:${z(m ? 5 : 11)} 0 ${z(m ? 5 : 10)}">${R.map((t, i) => ln(t, (m ? 0.55 : 1.2) + i * (m ? 0.28 : 0.5))).join('')}</div>${CB3(a, z)}<div style="height:${a.clock ? z(m ? 4.5 : 8) : 0}"></div>${BT3('Join today', z(m ? 38 : 60), z(m ? 18 : 26), { ar: 1 })}`);
}, { num: 201, message: 1, needs: 'price' });
/* TOP-RIGHT-NOTICE-1 : Three phone notifications (favorite 21) */
piece('TOP-RIGHT-NOTICE-1', 'pin', 'Three phone notifications', (a) => {
  const z = Z3(a), c0 = PJ.codes[0] || {}, ic = (g, b) => `<div style="width:${z(44)};height:${z(44)};border-radius:${z(11)};background:${g};display:grid;place-items:center;flex:none">${SVG3(24, b, z(26))}</div>`;
  const N = (i, w, t, s, d) => `<div class="nt3 up3" style="animation-delay:${d}s;border-radius:${z(18)};padding:${z(12)} ${z(13)};gap:${z(12)}">${i}<div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px">${X3(w, z(14), 'font-weight:660;color:#4b5164;letter-spacing:-.005em', '.8,' + parseFloat(z(14)))}${X3('now', z(13.5), 'color:#6b7080')}</div>${X3(t, z(19.5), `font-weight:820;letter-spacing:-.032em;margin-top:${z(11)}`, '1,' + parseFloat(z(19.5)))}${X3(s, z(15.5), `font-weight:560;margin-top:${z(10)};color:#343a4d;letter-spacing:-.012em`, '1,' + parseFloat(z(15.5)))}</div></div>`;
  top3(a);
  a.slot('pin').innerHTML = `<div class="n3 wall3" style="border-radius:${z(24)};padding:${z(11)} ${z(12)} ${z(14)}"><div style="display:grid;gap:${z(8)}">${N(`<img class="ph4" src="${a.img.host}" alt="" style="width:${z(44)};height:${z(44)}">`, PJ.host, "We'd love to work with you", nm3(a, '', ', come join us.') || 'Come join us.', 0.1)}${N(ic('linear-gradient(180deg,#ff4a55,#d3101c)', '<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z" fill="#fff"/><circle cx="7.500" cy="7.500" r="1.800" fill="#e02631"/>'), PJ.program, `Your ${TKN.amt} off is on`, c0.code ? c0.code + ' is applied.' : "It's already on your link.", 0.7)}${N(ic('linear-gradient(180deg,#a457f2,#6a21bd)', '<path d="M3 8h18v4H3zM4.500 13.500h6.500V21H4.500zM13 13.500h6.500V21H13zM12 7C9 7 6.500 6 7 4s4-1 5 3c1-4 4.500-5 5-3s-2 3-5 3z" fill="#fff"/>'), PJ.program, `Your ${PJ.bonuses} bonuses are in`, PJ.bonusValue ? `Worth ${PJ.bonusValue}. Yours free.` : 'Yours free when you join.', 1.3)}</div><div style="margin-top:${z(10)};position:relative;z-index:3">${BT3('Open my link', z(60), z(28), { c: 'g' })}</div></div>`;
}, { num: 21, message: 1 });
/* BOTTOM-RIGHT-DM-PRICE-1 : Same program, two prices (favorite 224) */
piece('BOTTOM-RIGHT-DM-PRICE-1', 'dm', 'Same program, two prices', (a) => {
  const z = Z3(a), m = a.mobile, v = (s) => +String(s).replace(/[^\d.]/g, '') || 1, H = m ? 48 : 108, lo = Math.max(m ? 22 : 34, Math.round((H * v(PJ.priceNow)) / v(PJ.priceFull)));
  const bar = (h, c, p, cc, d) => `<div style="display:grid;justify-items:center;align-content:end;gap:${z(m ? 5.5 : 11)}"><div class="up3" style="animation-delay:${d + (m ? 0.4 : 0.6)}s">${L3(p, z(m ? 22 : 33), 86, 'color:' + cc)}</div><div class="ris3" style="animation-delay:${d}s;width:${z(m ? 122 : 146)};height:${z(h)};border-radius:${z(m ? 9 : 13)} ${z(m ? 9 : 13)} 0 0;background:${c}"></div></div>`;
  a.slot('dock').innerHTML = DM3(a, z, `<div class="cc" style="margin-top:${z(m ? 6 : 14)}">${X3('Same program. Two prices.', z(m ? 18.5 : 27.5), 'font-weight:830;letter-spacing:-.035em', '1,' + parseFloat(z(m ? 18.5 : 27.5)))}</div><div class="cc" style="margin-top:${z(m ? 4.5 : 11)}">${X3('Which price do you want?', z(m ? 18.5 : 27.5), 'font-weight:850;letter-spacing:-.035em;color:#c40d1a', '1,' + parseFloat(z(m ? 18.5 : 27.5)))}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:${z(m ? 8 : 10)};margin-top:${z(m ? 6 : 14)};border-bottom:2.5px solid #12141d;height:${z(H + (m ? 26 : 44))};align-items:end">${bar(lo, 'linear-gradient(180deg,#2fd873,#00a04a)', PJ.priceNow, '#0a8f41', 0.25)}${bar(H, 'linear-gradient(180deg,#f8434d,#b80814)', PJ.priceFull, '#c40d1a', m ? 0.65 : 1)}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:${z(m ? 8 : 10)};margin:${z(m ? 5.5 : 12)} 0 ${z(m ? 6 : 13)};justify-items:center">${X3('Now, ' + PJ.priceWords, z(m ? 12.5 : 16), 'font-weight:720')}${X3('After we close', z(m ? 12.5 : 16), 'font-weight:720')}</div>${CB3(a, z)}<div style="height:${a.clock ? z(m ? 4.5 : 8) : 0}"></div>${BT3('Claim discount', z(m ? 38 : 60), z(m ? 17.5 : 24), { c: 'g', ar: 1 })}`);
}, { num: 224, message: 1, needs: 'price' });
/* TOP-RIGHT-NOTES-1 : Why join today, notes page (favorite 91) */
piece('TOP-RIGHT-NOTES-1', 'pin', 'Why join today, notes page', (a) => {
  const z = Z3(a), R = [`${TKN.amt} off`, `${PJ.bonuses} bonuses, free`, `${PJ.days}-day guarantee`, 'Our team in your corner'];
  top3(a);
  a.slot('pin').innerHTML = `<div class="n3 nc3" style="background:linear-gradient(180deg,#fffdf5,#fff8dc);border-radius:${z(24)};padding:${z(16)} ${z(16)} ${z(15)};color:#1c1a12"><div style="display:flex;justify-content:space-between;color:#e39a00">${X3('Notes', z(19), 'font-weight:720')}${X3('Done', z(19), 'font-weight:720')}</div><div class="cc" style="margin-top:${z(16)}">${X3('Why join today', z(42), 'font-weight:850;letter-spacing:-.035em', '1,' + parseFloat(z(42)))}</div><div class="cc" style="margin:${z(18)} 0 ${z(18)}"><div style="display:grid;gap:${z(15)}">${R.map((t, i) => `<div class="up3" style="animation-delay:${0.4 + i * 0.4}s;display:grid;grid-template-columns:${z(26)} max-content;gap:${z(9)};align-items:baseline"><div class="x" style="font-size:${z(23)};font-weight:820;color:#e39a00;text-align:right">${i + 1}.</div>${X3(t, z(23), 'font-weight:680;letter-spacing:-.028em')}</div>`).join('')}</div></div>${BT3('Get all 4 now', z(62), z(29), { c: 'y' })}</div>`;
}, { num: 91, message: 1 });
/* BOTTOM-RIGHT-DM-LINK-3 : The link itself, with a preview (favorite 158) */
piece('BOTTOM-RIGHT-DM-LINK-3', 'dm', 'The link itself, with a preview', (a) => {
  const z = Z3(a), m = a.mobile;
  a.slot('dock').innerHTML = DM3(a, z, `<div style="margin-top:${z(m ? 5.5 : 13)}">${X3(a.clock ? "Closing soon. Here's your link:" : nm3(a, '', ", here's your link:") || "Here's your link:", z(m ? 14 : 19.5), 'font-weight:640;letter-spacing:-.006em', '1,' + parseFloat(z(m ? 14 : 19.5)))}</div><a href="${LINK()}" target="_blank" style="display:block;margin:${z(m ? 5 : 11)} 0 ${z(m ? 5.5 : 12)};border-radius:${z(m ? 11 : 16)};overflow:hidden;background:#eef1f8;color:#12141d"><div style="height:${z(m ? 78 : 134)};overflow:hidden;background:radial-gradient(260px 180px at 50% 40%,#4a9bff,#0a3f9e);display:flex;align-items:center;justify-content:center">${STK(a, `width:${z(m ? 132 : 254)};max-height:${z(m ? 72 : 126)};object-fit:contain;display:block`)}</div><div style="padding:${z(m ? 6.5 : 12)} ${z(m ? 10 : 14)} ${z(m ? 7 : 13)}">${X3(PJ.program, z(m ? 14 : 18.5), 'font-weight:820;letter-spacing:-.025em', '1,' + parseFloat(z(m ? 14 : 18.5)))}${X3(LINKTEXT(), z(m ? 12.2 : 15.5), `font-weight:600;margin-top:${z(m ? 4.5 : 10)};color:#2359d6;letter-spacing:0`, '1,' + parseFloat(z(m ? 12.2 : 15.5)))}</div></a>${a.clock ? `<a class="spl3" href="${LINK()}" target="_blank" style="height:${z(m ? 38 : 60)};border-radius:${z(m ? 10.5 : 15)}"><span class="g">${L3('Open it', z(m ? 18.5 : 28), 100, 'word-spacing:.12em')}</span><span class="t">${L3('00:00', z(m ? 18.5 : 28), 96, 'color:#fff;font-variant-numeric:tabular-nums', '.86,' + parseFloat(z(m ? 18.5 : 28))).replace('<span', '<span data-clk')}</span></a>` : BT3('Open it', z(m ? 38 : 60), z(m ? 18.5 : 29), { c: 'y' })}`);
}, { num: 158, message: 1 });
/* TOP-RIGHT-SPOTS-1 : Only so many spots left, card (favorite 84). The number is offer.spotsLeft, or the number typed in the tag */
piece('TOP-RIGHT-SPOTS-1', 'pin', 'Only so many spots left, card', (a) => {
  const z = Z3(a), c = (CFG.offer && CFG.offer.spotsColors) || ['#3a3d4a', '#12141d', '#000000'], v = a.count || (a.spotsLeft ? a.spotsLeft() : PJ.spotsLeft);
  top3(a);
  a.slot('pin').innerHTML = `<div class="n3 red3" style="border-radius:${z(22)};padding:${z(18)} ${z(16)} ${z(15)}"><div class="cc">${X3('Only', z(31), 'font-weight:800')}</div><div class="cc pop3" style="margin-top:${z(12)}"><span class="l num3" style="--w:100%;font-size:${z(a.mobile ? 132 : 158)};background-image:linear-gradient(180deg,${c[0]} 6%,${c[1]} 46%,${c[2]} 94%)">${v}</span></div><div class="cc" style="margin:${z(13)} 0 ${z(16)}">${X3(v === 1 ? 'spot left' : 'spots left', z(52), 'font-weight:840;letter-spacing:-.035em', '1,' + parseFloat(z(52)))}</div><a class="gz3" href="${LINK()}" target="_blank" style="height:${z(56)};border-radius:${z(14)};gap:${z(11)};padding:0 ${z(14)}"><span class="gz3-tx" style="gap:${z(6)}">${L3('Grab my spot', z(22.5), 100, 'word-spacing:.1em')}${a.name() ? L3('Link for ' + a.name(), z(12.5), 100, 'font-weight:780;letter-spacing:.04em', '.7,' + parseFloat(z(12.5))) : ''}</span>${AC3(z(30), '#ffe566', '#1a1200')}</a></div>`;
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
    ? `<div class="n3 mb3 m"><div style="display:flex;align-items:center;gap:12px"><div class="av3"><img src="${a.img.host}" alt="" style="width:60px;height:60px">${BUB3}</div><div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between;align-items:center">${X3(PJ.host, '17px', 'font-weight:760')}${X3('now', '15px', 'font-weight:520;color:#6b7080')}</div>${X3(H[0], '24px', 'font-weight:840;letter-spacing:-.032em;margin-top:8px', '1,24')}${H[1] ? X3(H[1], '24px', 'font-weight:840;letter-spacing:-.032em;margin-top:6px', '1,24') : ''}</div></div><div style="margin-top:11px">${BT3('Join now', '54px', '24px', { c: 'g', ar: 1 })}</div></div>`
    : `<div class="n3 mb3"><div class="av3" style="margin-left:17px"><img src="${a.img.host}" alt="" style="width:74px;height:74px">${BUB3}</div><div style="flex:1;min-width:0;margin-left:24px;position:relative"><div style="display:flex;align-items:center;gap:9px">${X3(PJ.host, '17px', 'font-weight:780;letter-spacing:-.01em')}${X3('now', '15.5px', 'font-weight:520;color:#6b7080;letter-spacing:0')}</div>${X3(b, '33px', 'font-weight:850;letter-spacing:-.035em;margin-top:9px', '1,33')}${s ? X3(s, '17.5px', 'font-weight:600;margin-top:9px;letter-spacing:-.012em;color:#343a4d', '1,17.5') : ''}</div><div style="flex:none;width:250px;margin:0 16px 0 18px">${BT3('Join now', '68px', '25px', { c: 'g', ar: 1 })}</div></div>`);
}, { num: 14 });
/* TOP-BANNER-LINK-1 : The link in an address bar (favorite 36) */
piece('TOP-BANNER-LINK-1', 'above', 'The link in an address bar', (a) => {
  const m = a.mobile, n = a.name(), url = (h, f, s, l) => `<a class="url3" href="${LINK()}" target="_blank" style="height:${h}px;border-radius:${h / 2}px;padding-left:${Math.round(s * 0.78)}px"><i style="left:${l}px">${SVG3(24, '<g fill="none" stroke="#1a8f45" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2.500" fill="#1a8f45"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></g>', s + 'px')}</i>${X3(LINKTEXT(), f + 'px', 'font-weight:820;letter-spacing:-.025em;color:#10142a', `${m ? 0.76 : 0.79},${f}`)}</a>`;
  BARS(a, 'above', m
    ? `<div class="n3 lb3 m">${n ? X3(n + ',', '36px', 'font-weight:860;letter-spacing:-.035em', '.94,36') : ''}${X3(n ? 'your link is open.' : 'Your link is open.', '27px', 'font-weight:780;letter-spacing:-.03em;color:#343a4d;margin-top:' + (n ? 10 : 0) + 'px')}<div style="width:calc(100% - 6px);margin:13px 0 11px">${url(50, 20.5, 20, 12)}</div>${BT3('Open now', '54px', '24px', { c: 'g', ar: 2 })}</div>`
    : `<div class="n3 lb3"><div style="flex:none;width:196px;margin-left:14px;display:grid;justify-items:center;align-content:center;gap:13px;position:relative">${X3(n ? n + ',' : 'Your link', '32px', 'font-weight:850;letter-spacing:-.035em', '.92,32')}${X3(n ? 'your link is open' : 'is open now', '22.5px', 'font-weight:780;letter-spacing:-.025em', '.92,22.5')}</div><div style="flex:1;margin-left:14px">${url(68, 38, 30, 19)}</div><div style="flex:none;width:216px;margin:0 14px 0 18px">${BT3('Open now', '68px', '22px', { c: 'g', ar: 2, nf: '.92' })}</div></div>`);
}, { num: 36 });
/* TOP-BANNER-CODES-1 : The codes that are already applied (favorite 5) */
piece('TOP-BANNER-CODES-1', 'above', 'Your codes are applied', (a) => {
  const m = a.mobile, C = PJ.codes, K = `Your ${C.length} code${C.length === 1 ? '' : 's'}`, are = C.length === 1 ? 'is applied' : 'are applied';
  const ok = '<svg aria-hidden="true" viewBox="-1 -1 26 26" style="width:1.1em;height:1.1em;flex:none;display:block;overflow:visible"><circle cx="12" cy="12" r="12" fill="#12b155"/><path d="M6.500 12.500l3.600 3.600 7.400-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const cd = (c, f) => (c.code && CFG.offer && CFG.offer.showCodeNames ? X3(c.code, f + 'px', 'font-weight:850;letter-spacing:-.015em;color:#0c1020', '.92,' + f) : `<div style="display:flex;align-items:center;gap:7px;font-size:${f}px">${ok}${X3('Applied', f + 'px', 'font-weight:800;color:#0a7a38')}</div>`);
  BARS(a, 'above', m
    ? `<div class="n3 cb4 m"><div class="cc" style="display:grid;gap:5px">${L3(K, '34px', 78, '', '1,34').replace('class="l"', 'class="l wh3"')}${L3(are, '38px', 78, '', '1,38').replace('class="l"', 'class="l gd3"')}</div><div style="display:grid;gap:5px;margin:8px 0 8px">${C.map((c) => `<div class="tk4"><div>${L3(c.what, '23px', 78, 'color:#0b4be0', '.88,23')}</div><div>${cd(c, 19)}</div></div>`).join('')}</div>${BT3('Join now', '52px', '24px', { ar: 1 })}</div>`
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
Object.keys(TAGS).forEach((t) => piece(t, TAGS[t][1], TAGS[t][2], (a) => plus(a, t), { needs: TAGS[t][3] === 'words' ? 'words:' + t : TAGS[t][3], np: 1 }));


  // src/engine.js
/* ROOM KIT / engine.js : finds the room (#zm-app or standalone EverWebinar), sizes each spot, runs the schedule & custom inline codes, loads assets & single-decoder videos just in time. */



const D = document, W = window, NOOP = () => {};
let cfg, css, booted = false, dead = false, videoEl, tickId = 0, fastClkId = 0, base = '', backupBase = '', scriptBase = '', hideGen = 0;
const pinnedImgs = new Map();
const dataUriMap = new Map();
const fastImg = u => (u && dataUriMap.get(u)) || u;
let keeperEl = null;
function ensureKeeper() {
  if (!keeperEl && D.body) {
    keeperEl = D.createElement('div');
    keeperEl.className = 'rk rk-keep';
    keeperEl.setAttribute('aria-hidden', 'true');
    keeperEl.style.cssText = 'position:fixed!important;left:0!important;top:0!important;width:2px!important;height:2px!important;opacity:.004!important;pointer-events:none!important;overflow:hidden!important;z-index:-1!important';
    keeperEl.innerHTML = '<span style="font:900 12px RKArchivo">A</span><span style="font:700 12px RKInter">A</span><span style="font:16px RKSeg7">0</span>';
    D.body.appendChild(keeperEl);
  } else if (keeperEl && !keeperEl.isConnected && D.body) {
    D.body.appendChild(keeperEl);
  }
  return keeperEl;
}
function isCssApplied() {
  const k = ensureKeeper();
  if (!k) return false;
  try {
    return W.getComputedStyle(k).getPropertyValue('--rk-css-ready').trim() === '1';
  } catch (_) {
    return false;
  }
}
let cssSelfHealing = null;
function injectInlineCssFallback(u) {
  if (isCssApplied()) return Promise.resolve(true);
  if (cssSelfHealing) return cssSelfHealing;
  const tryFetchCss = (cssUrl, assetRoot) => {
    if (!cssUrl || typeof W.fetch !== 'function') return Promise.resolve(false);
    return W.fetch(cssUrl, { mode: 'cors', cache: 'reload' })
      .then(r => (r && r.ok ? r.text() : ''))
      .then(txt => {
        if (!txt || txt.indexOf('.rk:not(#_)') === -1) return false;
        const root = (assetRoot || cssUrl.replace(/[?#].*$/, '').replace(/[^/]*$/, '')).replace(/\/?$/, '/');
        const rewritten = txt.replace(new RegExp("url\\((['\"]?)assets/", "g"), 'url($1' + root + 'assets/');
        let st = D.getElementById('rk-inline-css');
        if (!st) {
          st = D.createElement('style');
          st.id = 'rk-inline-css';
          (D.head || D.documentElement).appendChild(st);
        }
        st.textContent = rewritten;
        return isCssApplied();
      })
      .catch(() => false);
  };
  const bkUrl = backupBase ? (backupBase + 'room-kit.css?v=' + VERSION) : '';
  cssSelfHealing = tryFetchCss(u, base)
    .then(ok => ok || (bkUrl && bkUrl !== u ? tryFetchCss(bkUrl, backupBase) : false))
    .finally(() => { cssSelfHealing = null; });
  return cssSelfHealing;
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
    // Remove from cache on failure (e.g. brief Wi-Fi -> LTE handoff or offline gap) so online recovery / next preload self-heals!
    got.delete(u);
    pinnedImgs.delete(u);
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
  const immediate = [
    cfg.host && cfg.host.photo ? asset(cfg.host.photo) : '',
    cfg.offer && cfg.offer.stackImage ? asset(cfg.offer.stackImage) : '',
    ...tagImgs
  ];
  const secondary = [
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
  ];
  if (slow) {
    // On 2G / Slow-3G / Data-Saver: only warm immediate avatar/stack/top-tag without duplicate data-URI fetch, queue secondary slowly 1-by-1 so CSS, fonts & webinar video never starve!
    immediate.forEach(u => { if (u) { got.add(u); pinImage(u, false); } });
    secondary.forEach(u => { if (u && !got.has(u)) { got.add(u); line.push(u); } });
    setTimeout(pull, phone() ? 3600 : 1800);
    return;
  }
  [...immediate, ...secondary].forEach(u => { if (u) { got.add(u); pinImage(u, true); warmDataUri(u); } });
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
      const startSrc = () => {
        try {
          const src = ctx.createBufferSource();
          const g = ctx.createGain();
          src.buffer = buf;
          g.gain.value = effGain;
          src.connect(g);
          g.connect(ctx.destination);
          src.start(0);
        } catch (_) {}
      };
      if (ctx.state === 'suspended' && ctx.resume) {
        try { ctx.resume().then(startSrc).catch(NOOP); } catch (_) { startSrc(); }
        return true;
      }
      startSrc();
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
let T = null, prevT = null, bought = false, slow = false, still = false, lastVidStepAt = 0;
const live = {}, queue = [], log = [], warned = new Set(), firedShots = new Set();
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
  const m = raw.match(/^(open|close)?\s*([+-])?\s*(\d+(?::\d+)*(?:\.\d+)?)?$/i);
  if (!m) return null;
  const n = m[3] ? m[3].split(':').reduce((a, b) => a * 60 + (+b || 0), 0) : 0;
  if (!m[1]) return m[3] ? n : null;
  const b = secs(c && c.clock && c.clock[m[1].toLowerCase()], { clock: {} });
  return b == null ? null : b + (m[2] === '-' ? -n : n);
}

const CLOSE = () => secs(cfg.clock.close);
const TIMER_END = () => {
  const te = cfg.clock && cfg.clock.timerEnd != null && cfg.clock.timerEnd !== '' ? secs(cfg.clock.timerEnd) : null;
  return te != null ? te : CLOSE();
};
const OPEN = () => secs(cfg.clock.open);
let syncAt = null, closedLatched = false, planPaused = false, endRedirFired = false;
function resolveAndPatchEndRedirect() {
  try {
    const lc = W.localConfiguration, rep = lc && lc.replay;
    const arr = rep && Array.isArray(rep.redirects) ? rep.redirects : null;
    const dur = (rep && Number(rep.videoDuration) > 60 ? Number(rep.videoDuration) : 0) || CLOSE() || 0;
    if (dur <= 60) return null;
    if (!arr || !arr.length) {
      const fbUrl = LINK();
      return (fbUrl && fbUrl !== '#') ? { url: fbUrl, start: Math.max(1, dur - 2), dur } : null;
    }
    let endItem = null;
    const patchList = list => {
      if (!Array.isArray(list)) return;
      list.forEach(r => {
        if (!r || !r.url || typeof r.start !== 'number') return;
        const cleanUrl = decorateUrl(r.url);
        if (cleanUrl && cleanUrl !== '#') r.url = cleanUrl;
        if (r.start >= dur - 30) {
          r.newTab = 0; // Prevent popup-blocker suppression of automatic end-of-workshop redirect
          if (r.start >= dur - 1) r.start = Math.max(1, dur - 2); // Ensure redirect fires 2s before video end (e.g. Brook 03:24:14 / 12254s when admin has 03:24:16 / 12256s)
          endItem = r;
        }
      });
    };
    patchList(arr);
    const appEl = D.getElementById('app');
    const proxyRedirs = appEl && appEl._vnode && appEl._vnode.component && appEl._vnode.component.proxy && appEl._vnode.component.proxy.redirects;
    if (proxyRedirs && proxyRedirs !== arr) patchList(proxyRedirs);
    return endItem ? { url: decorateUrl(endItem.url), start: Math.min(endItem.start, dur - 0.5), dur } : null;
  } catch (_) {
    return null;
  }
}
function checkEndOfWorkshopRedirect() {
  const info = resolveAndPatchEndRedirect();
  if (endRedirFired || dead || syncAt !== null || typeof W.__AMPX_TEST_SEC === 'number' || W.__RK_BLOCK_REDIRECT === true) return;
  const qs = (W.location && W.location.search) || '';
  if (/[?&](?:rk_sync|rk_check|rk_fire)=/i.test(qs)) return;
  if (!info || !info.url || info.url === '#') return;
  const v = video();
  if (!v || !isFinite(v.currentTime) || v.currentTime < info.dur - 35) return;
  const vDur = (isFinite(v.duration) && v.duration > 300) ? v.duration : info.dur;
  const triggerAt = Math.min(info.start, vDur - 0.45);
  if (v.currentTime >= triggerAt || (v.ended && v.currentTime >= info.dur - 20)) {
    endRedirFired = true;
    W.__RK_REDIRECTING = true;
    try {
      const mx = D.getElementById('zm-mexit');
      if (mx) mx.classList.remove('on');
      if (live.exit) drop('exit', 'redirect', true);
    } catch (_) {}
    if (typeof W.__RK_ON_REDIRECT === 'function') {
      guard(() => W.__RK_ON_REDIRECT(info.url, v.currentTime, triggerAt), 'redirect-hook');
      return;
    }
    try { W.location.assign(info.url); } catch (_) { try { W.location.href = info.url; } catch (__) {} }
  }
}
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
let pllVid = null, pllMediaT = 0, pllPerfAt = 0;
function resetClockPll() { pllVid = null; pllMediaT = 0; pllPerfAt = 0; }
function smoothVideoTime(v, rawT) {
  if (typeof W.__AMPX_TEST_SEC === 'number' || !v || v.paused || v.seeking || v.ended || !isFinite(rawT) || rawT <= 0.5) {
    pllVid = v; pllMediaT = rawT; pllPerfAt = performance.now();
    return rawT;
  }
  const nowP = performance.now(), rate = (isFinite(v.playbackRate) && v.playbackRate > 0) ? v.playbackRate : 1;
  if (pllVid !== v || pllPerfAt <= 0) {
    pllVid = v; pllMediaT = rawT; pllPerfAt = nowP;
    return rawT;
  }
  const dt = Math.max(0, (nowP - pllPerfAt) / 1000);
  let pred = pllMediaT + dt * rate;
  const err = rawT - pred;
  if (Math.abs(err) > 0.28 || dt > 1.2) {
    pred = rawT;
  } else {
    pred += err * Math.min(1, dt * 6.5);
    if (pred < pllMediaT) pred = pllMediaT;
  }
  pllMediaT = pred;
  pllPerfAt = nowP;
  return pred;
}
function getEwLiveAnchorSec() {
  if (!hasZm() || syncAt != null || typeof W.__AMPX_TEST_SEC === 'number') return null;
  try {
    const app = D.getElementById('app');
    const vue = (app && ((app._vnode && app._vnode.component && app._vnode.component.proxy) || app.__vue__)) || null;
    if (!vue || !vue.isLive || vue.emulateStream === false) return null;
    const lw = vue.$refs && vue.$refs.layoutWrapper;
    if (!lw || (!lw.videoStarted && !lw.startBroadcastClicked)) return null;
    if (vue.startFromTimestamp > 0) {
      const s = (Date.now() / 1000) - vue.startFromTimestamp;
      if (isFinite(s) && s > 0.5 && s < 86400) return s;
    }
    const b = Number(vue.backupTimeFromStart || 0);
    if (isFinite(b) && b > 0.5 && b < 86400) return b;
  } catch (_) {}
  return null;
}
function guardLiveBackwardGlitch(rawT) {
  if (!isFinite(rawT)) return rawT;
  const ewT = getEwLiveAnchorSec();
  if (ewT != null && ewT > 8 && rawT < ewT - 6) {
    // Prevent unseeked background Audio(mp4) or reloadPlayer() 0.0s transient from rewinding clock() & wiping firedShots!
    const v = video();
    if (v && isFinite(v.currentTime) && Math.abs(v.currentTime - ewT) <= 6) return v.currentTime;
    return pllMediaT > ewT - 6 ? Math.max(pllMediaT, ewT) : ewT;
  }
  return rawT;
}
function clock() {
  if (syncAt) return syncAt[0] + (Date.now() - syncAt[1]) / 1000;
  if (typeof W.__AMPX_TEST_SEC === 'number' && isFinite(W.__AMPX_TEST_SEC)) return W.__AMPX_TEST_SEC;
  const r = cfg.clock && cfg.clock.read;
  if (typeof r === 'function') {
    const rv = guard(r, 'clock.read');
    if (typeof rv === 'number' && isFinite(rv)) return smoothVideoTime(video(), guardLiveBackwardGlitch(rv));
  }
  const off = secs(cfg.clock.offset) || 0;
  const v = video();
  if (v) {
    if (isFinite(v.currentTime) && v.currentTime > 0.5) return smoothVideoTime(v, guardLiveBackwardGlitch(v.currentTime)) + off;
    try {
      const pl = v.player, pt = pl && pl.currentTime ? pl.currentTime() : 0;
      if (pt > 0.5 && isFinite(pt)) return smoothVideoTime(v, guardLiveBackwardGlitch(pt)) + off;
    } catch (_) {}
  }
  if (hasZm()) {
    const jm = D.getElementById('zm-mjoin');
    const preJoinOrWaiting = !!(
      (jm && jm.classList && jm.classList.contains('on')) ||
      (D.body && !D.body.classList.contains('zm-vid')) ||
      D.querySelector('#app [data-testid="attendee-start-broadcast-btn"], #app button.js_handle_reconnect_btn, #app button.user_start_broadcast_btn') ||
      (!v || (v.paused && v.currentTime < 0.5 && v.readyState < 2))
    );
    if (preJoinOrWaiting) return null;
  }
  if (typeof W.__ZM_ELAPSED_SEC === 'function') {
    const e = guard(W.__ZM_ELAPSED_SEC, 'zmElapsed');
    if (typeof e === 'number' && e > 0.5 && isFinite(e)) return e + off;
  }
  if (v && isFinite(v.currentTime) && v.readyState > 0) return v.currentTime + off;
  return null;
}

const left = () => {
  const te = TIMER_END();
  const cur = clock() ?? T;
  return te == null || cur == null ? 0 : Math.max(0, te - cur);
};
const clockOn = (p) => {
  if (p && p.timerSec != null) return true;
  const u = cfg.clock.showUnder === 0 ? 1e9 : secs(cfg.clock.showUnder == null ? '60:00' : cfg.clock.showUnder);
  return left() <= u + 3;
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
  const c = CLOSE(), tEnd = TIMER_END(), cur = clock() ?? T;
  const closeRem = (c != null && cur != null) ? Math.max(0, c - cur) : null;
  const timerRem = (tEnd != null && cur != null) ? Math.max(0, tEnd - cur) : closeRem;
  if (p && p.timerSec != null) {
    const isAutoSource = !!(p._fromNative || (p.item && (p.item._fromTags || p.item.i != null)));
    // 1) If scheduled `at + timerSec` targets workshop close (within 30s), lock 1:1 directly to `Math.floor(timerRem)` so every timer matches the burned-in video countdown to the exact second!
    if (timerRem != null && p.explicitAt != null && ((c != null && Math.abs((p.explicitAt + p.timerSec) - c) <= 30) || (tEnd != null && Math.abs((p.explicitAt + p.timerSec) - tEnd) <= 30))) {
      p._lockedVideo = true;
      return Math.floor(timerRem);
    }
    // 2) If fired from EverWebinar tags / native stickies / schedule and `timerSec` was authored against workshop close (within 90s of `closeRem`/`timerRem`, or `>= timerRem - 15`), lock 1:1 to `Math.floor(timerRem)`!
    if (isAutoSource && timerRem != null && ((closeRem != null && Math.abs(p.timerSec - closeRem) <= 90) || Math.abs(p.timerSec - timerRem) <= 90 || p.timerSec >= timerRem - 15)) {
      p._lockedVideo = true;
      return Math.floor(timerRem);
    }
    p._lockedVideo = false;
    if (p.explicitAt != null) {
      p.bornT = p.explicitAt;
    } else if (cur != null) {
      const clockReady = cur > 2 || syncAt != null || typeof W.__AMPX_TEST_SEC === 'number' || !!(video() && !video().paused && video().currentTime > 0.2);
      if (p.bornT == null && clockReady) {
        p.bornT = isAutoSource ? resolveNativeBornT(p.spot, p.code, p.timerSec, cur) : (cur - ((performance.now() - p.born) / 1000));
      } else if (isAutoSource && p.bornT != null && p.bornT <= 2 && cur > 10) {
        p.bornT = resolveNativeBornT(p.spot, p.code, p.timerSec, cur);
      }
    }
    const elapsed = (cur != null && p.bornT != null && cur >= p.bornT - 0.5)
      ? (cur - p.bornT)
      : ((performance.now() - p.born) / 1000);
    const customRem = Math.max(0, p.timerSec - elapsed);
    if (isAutoSource && timerRem != null) {
      if (customRem >= timerRem - 2) { p._lockedVideo = true; return Math.floor(timerRem); }
      return Math.min(customRem, Math.floor(timerRem));
    }
    return customRem;
  }
  if (p) p._lockedVideo = true;
  return timerRem != null ? Math.floor(timerRem) : 0;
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
  let e = s ? find(s) : null;
  if (e && e.tagName !== 'VIDEO') e = e.querySelector('video');
  if (!e || e.tagName !== 'VIDEO') {
    e = [...D.querySelectorAll('#app video.vjs-tech, #app video, video')]
      .filter(v => !v.closest('.rk'))
      .sort((a, b) => (b.clientWidth * b.clientHeight || 1) - (a.clientWidth * a.clientHeight || 1))[0];
  }
  videoEl = e && e.tagName === 'VIDEO' ? e : null;
  if (videoEl && !videoEl._rkTickBound) {
    videoEl._rkTickBound = 1;
    videoEl.addEventListener('timeupdate', () => {
      if (dead) return;
      const now = Date.now();
      if (now - lastVidStepAt >= 180) {
        lastVidStepAt = now;
        guard(step, 'vid-timeupdate');
      }
    }, { passive: true });
    videoEl.addEventListener('loadedmetadata', () => { if (!dead) boostDesktopVideoQuality(videoEl); }, { passive: true });
    videoEl.addEventListener('playing', () => { if (!dead) boostDesktopVideoQuality(videoEl); }, { passive: true });
    videoEl.addEventListener('seeked', () => {
      if (!dead) { resetClockPll(); guard(step, 'vid-seeked'); }
    }, { passive: true });
  }
  if (videoEl) boostDesktopVideoQuality(videoEl);
  if (typeof W.__ZM_SYNC_STAGE === 'function' && !W.__ZM_SYNC_STAGE._rkHook) {
    const origZmSync = W.__ZM_SYNC_STAGE;
    const wrappedZmSync = function () {
      if (D.documentElement && D.documentElement.classList.contains('rk-dsk-dock') !== isZmDesktopStage()) {
        reconcileBreakpointModeSync();
      }
      return origZmSync.apply(this, arguments);
    };
    wrappedZmSync._rkHook = 1;
    W.__ZM_SYNC_STAGE = wrappedZmSync;
  }
  return videoEl;
}

function boostDesktopVideoQuality(v) {
  if (!v || v._rkHdBoosted || phone() || slow) return;
  try {
    const conn = W.navigator && W.navigator.connection;
    if (conn && (conn.saveData || /^(?:slow-2g|2g|3g)$/i.test(conn.effectiveType || ''))) return;
    const pl = v.player ||
      (v.closest && v.closest('.video-js') && v.closest('.video-js').player) ||
      (W.videojs && typeof W.videojs.getPlayers === 'function' && Object.values(W.videojs.getPlayers() || {}).find(x => x && typeof x.el === 'function' && x.el() && x.el().contains(v)));
    if (!pl) return;
    const tech = typeof pl.tech === 'function' ? pl.tech({ IWillNotUseThisInPlugins: true }) : pl.tech_;
    const vhs = (tech && (tech.vhs || tech.hls)) || pl.vhs || pl.hls;
    if (vhs && vhs.options_) {
      vhs.options_.limitRenditionByPlayerDimensions = false;
      vhs.options_.useDevicePixelRatio = true;
      v._rkHdBoosted = 1;
    }
  } catch (_) {}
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

const DSK_STAGE_MQ = '(min-width:901px) and (min-height:501px),(min-width:821px) and (min-height:501px) and (orientation:landscape)';
let dskStageMqlRef = null;
const getDskStageMql = () => {
  if (!dskStageMqlRef && W.matchMedia) {
    try { dskStageMqlRef = W.matchMedia(DSK_STAGE_MQ); } catch (_) {}
  }
  return dskStageMqlRef;
};
const isShortLandscape = () => W.innerHeight <= (hasZm() ? 500 : 459) && W.innerWidth > W.innerHeight;
const isZmStackedPortrait = () => hasZm() && ((W.innerWidth <= 900 && W.innerHeight >= W.innerWidth) || (W.innerWidth <= 820 && W.innerHeight > 500));
const phone = () => {
  const f = cfg.phone;
  if (typeof f === 'function') return !!f();
  if (hasZm()) return isZmStackedPortrait() || W.innerWidth < (cfg.phoneBelow || 700);
  return W.innerWidth < (cfg.phoneBelow || 700);
};
let dskCssVerified = false;
const hasDskStageCss = () => {
  if (dskCssVerified) return true;
  if (!D.documentElement) return false;
  dskCssVerified = W.getComputedStyle(D.documentElement).getPropertyValue('--rk-dsk-css').trim() === '1';
  return dskCssVerified;
};
const isNativeVideoFullscreen = () => {
  const fsEl = D.fullscreenElement || D.webkitFullscreenElement;
  return !!(fsEl && fsEl.tagName === 'VIDEO');
};
const isZmDesktopStage = () => {
  if (!hasZm() || dead || !hasDskStageCss()) return false;
  if (W.matchMedia && !W.matchMedia(DSK_STAGE_MQ).matches) return false;
  return !phone() &&
    !isShortLandscape() &&
    W.innerHeight >= 501 &&
    (W.innerWidth >= 901 || (W.innerWidth >= 821 && W.innerWidth > W.innerHeight)) &&
    !(D.body && D.body.classList.contains('zm-fs')) &&
    !isNativeVideoFullscreen();
};

/* ---------- Zero-Reflow GPU Lockstep Desktop Video Stage & Smooth Banner Glide Engine ---------- */
const zmStageState = {
  bootAt: 0,
  latchAbove: false,
  latchBelow: false,
  aboveN3: false,
  hAbove: 0,
  hBelow: 0,
  releaseTimer: 0,
  restTimer: 0,
  lastTf: 'none',
  lastGeomSig: '',
  dprMql: null
};
const isTallStageCode = code => {
  const c = String(code || '');
  return /^TOP-BANNER-(NEW-MEMBERS-1|LINK-1|CODES-1)$/.test(c) || !!(PIECES[c] && PIECES[c].np && c.startsWith('TOP-BANNER-'));
};
const hasActiveStageHost = spot => {
  const p = live[spot], h = hosts[spot];
  return !!(p && (!h || (!h._aside && !h._land)));
};
function cancelVideoTfAnims() {
  const targets = [D.getElementById('zm-vslot'), video(), ...D.querySelectorAll('#app .q0, #app .zm-docked-media')];
  for (let i = 0; i < targets.length; i++) {
    const t = targets[i];
    if (t && typeof t.getAnimations === 'function') {
      const anims = t.getAnimations();
      for (let j = 0; j < anims.length; j++) {
        if (anims[j] && (!anims[j].transitionProperty || anims[j].transitionProperty === 'transform')) {
          try { anims[j].cancel(); } catch (_) {}
        }
      }
    }
  }
}
function setVideoTfVar(val) {
  const DE = D.documentElement;
  if (DE) {
    if (val == null) DE.style.removeProperty('--rk-vtf');
    else DE.style.setProperty('--rk-vtf', val);
  }
  const targets = [D.getElementById('zm-vslot'), video(), ...D.querySelectorAll('#app .q0, #app .zm-docked-media')];
  for (let i = 0; i < targets.length; i++) {
    const t = targets[i];
    if (!t || !t.style) continue;
    if (val == null) t.style.removeProperty('--rk-vtf');
    else t.style.setProperty('--rk-vtf', val);
  }
}
function clearZmDesktopDock() {
  const DE = D.documentElement;
  if (!DE) return;
  clearTimeout(zmStageState.releaseTimer); zmStageState.releaseTimer = 0;
  clearTimeout(zmStageState.restTimer); zmStageState.restTimer = 0;
  zmStageState.latchAbove = false;
  zmStageState.latchBelow = false;
  zmStageState.lastTf = 'none';
  zmStageState.lastGeomSig = '';
  DE.classList.remove('rk-dsk-dock', 'rk-bglide');
  ['--rk-vx', '--rk-vy0', '--rk-vt', '--rk-vl', '--rk-vw', '--rk-vh'].forEach(k => DE.style.removeProperty(k));
  setVideoTfVar(null);
  cancelVideoTfAnims();
}
function computeZmDesktopGeometry(probeSpot = '') {
  if (!isZmDesktopStage()) return null;
  const zmStage = D.getElementById('zm-stage'), vslot = D.getElementById('zm-vslot');
  if (!zmStage || !vslot) return null;
  const sr = zmStage.getBoundingClientRect();
  if (sr.width < 120 || sr.height < 120) return null;
  const dpr = Math.max(1, W.devicePixelRatio || 1);
  const snap = x => Math.round(x * dpr) / dpr;
  const srWpx = Math.round(sr.width * dpr);
  const srHpx = Math.round(sr.height * dpr);
  const padX = 14;
  const cfgPadY = (cfg && cfg.room && typeof cfg.room.desktopPadY === 'number' && isFinite(cfg.room.desktopPadY)) ? Math.max(6, cfg.room.desktopPadY) : null;
  const padY = cfgPadY != null ? cfgPadY : Math.max(18, Math.min(72, sr.height * 0.04125));
  const maxW = Math.max(160, sr.width - padX * 2);
  const maxH = Math.max(90, sr.height - padY * 2);
  // Match physical-pixel parity of baseH/baseW on integer-DPR screens, and divide (sr.width - baseW)/2 & (sr.height - baseH)/2 symmetrically on all screens (including 125%/150%/175% fractional Windows DPI) so topRoom === botRoom (0.00px diff) and leftRoom === rightRoom (0.00px diff) everywhere!
  const intDpr = Math.abs(dpr - Math.round(dpr)) < 0.01;
  let baseHpx = Math.round(Math.min(maxH, maxW * 9 / 16) * dpr);
  if ((srHpx - baseHpx) & 1) baseHpx = Math.max(90, baseHpx - 1);
  let baseWpx = Math.round((baseHpx * 16) / 9);
  if ((srWpx - baseWpx) & 1) baseWpx = Math.max(160, baseWpx - 1);
  const baseH = baseHpx / dpr;
  const baseW = baseWpx / dpr;
  const vx = intDpr ? (((srWpx - baseWpx) / 2) / dpr) : ((sr.width - baseW) / 2);
  const vy0 = intDpr ? (((srHpx - baseHpx) / 2) / dpr) : ((sr.height - baseH) / 2);
  const vl = (intDpr ? snap(sr.left) : sr.left) + vx;
  const vt = (intDpr ? snap(sr.top) : sr.top) + vy0;

  const nowAbove = probeSpot === 'above' || hasActiveStageHost('above');
  const nowBelow = probeSpot === 'below' || hasActiveStageHost('below');
  const useAbove = probeSpot ? nowAbove : (nowAbove || zmStageState.latchAbove);
  const useBelow = probeSpot ? nowBelow : (nowBelow || zmStageState.latchBelow);
  const wantN3 = probeSpot === 'above'
    ? !!(live.above && isTallStageCode(live.above.code))
    : (nowAbove ? isTallStageCode(live.above && live.above.code) : zmStageState.aboveN3);

  const bothUp = useAbove && useBelow;
  const anchorPad = Math.max(12, Math.min(22, Math.round(padY * 0.48)));
  const bandCap = Math.min(122, Math.max(88, Math.round(sr.height * (bothUp ? 0.21 : 0.24))));

  // Read exact subpixel rendered banner heights (falling back to cached height during 220ms anti-pump hold or analytical estimate on probe)
  const liveAboveH = (nowAbove && hosts.above && !hosts.above.hidden) ? hosts.above.getBoundingClientRect().height : 0;
  const liveBelowH = (nowBelow && hosts.below && !hosts.below.hidden) ? hosts.below.getBoundingClientRect().height : 0;
  const hTop = useAbove ? ((liveAboveH > 4 ? liveAboveH : zmStageState.hAbove) || (wantN3 ? 96 : 82)) : 0;
  const hBot = useBelow ? ((liveBelowH > 4 ? liveBelowH : zmStageState.hBelow) || 82) : 0;

  // Remaining vertical corridor [yMin .. yMax] between active banner edge(s) and header/footer bars:
  // Video ALWAYS sits dead-center in [yMin .. yMax] so banner->video gap === video->gray-bar gap (0.00px diff, zero lopsided empty void!)
  const yMin = useAbove ? (anchorPad + hTop) : 0;
  const yMax = useBelow ? Math.max(yMin + 120, sr.height - anchorPad - hBot) : sr.height;
  const corridorH = Math.max(120, yMax - yMin);

  let vs = 1, vy = 0;
  if (useAbove || useBelow) {
    const minCorridorGap = anchorPad;
    const availH = Math.max(100, corridorH - minCorridorGap * 2);
    vs = Math.min(1, availH / Math.max(1, baseH));
    const corridorMidY = (yMin + yMax) / 2;
    const stageMidY = vy0 + baseH / 2;
    vy = corridorMidY - stageMidY;
  }
  const scaledW = baseW * vs, scaledH = baseH * vs;
  const centerStageX = vx + baseW / 2;
  const centerStageY = vy0 + baseH / 2 + vy;
  return {
    sr, vslot, dpr, baseW, baseH, vx, vy0, vl, vt,
    anchorPad, bandCap, yMin, yMax,
    useAbove, useBelow, vs, vy,
    targetLeftInStage: centerStageX - scaledW / 2,
    targetRightInStage: centerStageX + scaledW / 2,
    targetTopInStage: centerStageY - scaledH / 2,
    targetBotInStage: centerStageY + scaledH / 2
  };
}

function syncZmDesktopStage(opts = {}) {
  const { animate = false, instant = false } = opts;
  if (!isZmDesktopStage()) {
    if (D.documentElement && D.documentElement.classList.contains('rk-dsk-dock')) clearZmDesktopDock();
    return;
  }
  const DE = D.documentElement;
  if (cfg && cfg.motion === 'always') DE.classList.add('rk-mot-always');
  else DE.classList.remove('rk-mot-always');

  const curAbove = hasActiveStageHost('above');
  const curBelow = hasActiveStageHost('below');
  let latchChanged = false;

  if (curAbove) {
    const n3Now = isTallStageCode(live.above && live.above.code);
    if (!zmStageState.latchAbove || zmStageState.aboveN3 !== n3Now) latchChanged = true;
    zmStageState.latchAbove = true;
    zmStageState.aboveN3 = n3Now;
  }
  if (curBelow) {
    if (!zmStageState.latchBelow) latchChanged = true;
    zmStageState.latchBelow = true;
  }
  if (curAbove && curBelow && zmStageState.releaseTimer) {
    clearTimeout(zmStageState.releaseTimer);
    zmStageState.releaseTimer = 0;
  }

  const droppingAbove = !curAbove && zmStageState.latchAbove;
  const droppingBelow = !curBelow && zmStageState.latchBelow;
  if (droppingAbove || droppingBelow) {
    if (instant || D.hidden || still) {
      clearTimeout(zmStageState.releaseTimer);
      zmStageState.releaseTimer = 0;
      zmStageState.latchAbove = curAbove;
      zmStageState.latchBelow = curBelow;
      if (!curAbove) zmStageState.aboveN3 = false;
      latchChanged = true;
    } else if (!zmStageState.releaseTimer) {
      // 220ms anti-pump debounce: back-to-back banner swaps never bounce bigger-then-smaller!
      zmStageState.releaseTimer = setTimeout(() => {
        zmStageState.releaseTimer = 0;
        zmStageState.latchAbove = hasActiveStageHost('above');
        zmStageState.latchBelow = hasActiveStageHost('below');
        if (!zmStageState.latchAbove) zmStageState.aboveN3 = false;
        syncZmDesktopStage({ animate: true });
      }, 220);
    }
  } else if (zmStageState.releaseTimer && curAbove === zmStageState.latchAbove && curBelow === zmStageState.latchBelow) {
    clearTimeout(zmStageState.releaseTimer);
    zmStageState.releaseTimer = 0;
  }

  const g = computeZmDesktopGeometry('');
  if (!g) { clearZmDesktopDock(); return; }

  const geomSig = `${g.vx}|${g.vy0}|${g.vl}|${g.vt}|${g.baseW}|${g.baseH}`;
  const wasDocked = DE.classList.contains('rk-dsk-dock');
  if (geomSig !== zmStageState.lastGeomSig || !wasDocked) {
    zmStageState.lastGeomSig = geomSig;
    DE.style.setProperty('--rk-vx', g.vx + 'px');
    DE.style.setProperty('--rk-vy0', g.vy0 + 'px');
    DE.style.setProperty('--rk-vl', g.vl + 'px');
    DE.style.setProperty('--rk-vt', g.vt + 'px');
    DE.style.setProperty('--rk-vw', g.baseW + 'px');
    DE.style.setProperty('--rk-vh', g.baseH + 'px');
    if (!wasDocked) {
      setVideoTfVar('none');
      DE.classList.add('rk-dsk-dock');
    }
    if (typeof getViewportStageSig === 'function') lastSzSig = getViewportStageSig();
  }

  const isRest = Math.abs(g.vs - 1) < 0.0005 && Math.abs(g.vy) < 0.25;
  const targetTf = isRest
    ? 'translate3d(0, 0px, 0) scale(1)'
    : `translate3d(0, ${g.vy.toFixed(2)}px, 0) scale(${g.vs.toFixed(5)})`;

  const pastBoot = zmStageState.bootAt > 0 && (performance.now() - zmStageState.bootAt) > 950;
  const glideActive = DE.classList.contains('rk-bglide');
  const allowAnim = (animate || latchChanged || glideActive) && !instant && pastBoot && !D.hidden && !still;

  const flushVideoSubtree = () => {
    void W.getComputedStyle(g.vslot).transform;
    const q0Flush = video() || D.querySelector('#app .q0, #app .zm-docked-media');
    if (q0Flush) void W.getComputedStyle(q0Flush).transform;
  };

  const prevNorm = zmStageState.lastTf === 'none' ? 'translate3d(0, 0px, 0) scale(1)' : zmStageState.lastTf;
  if (targetTf !== prevNorm) {
    clearTimeout(zmStageState.restTimer);
    zmStageState.restTimer = 0;
    if (allowAnim) {
      if (zmStageState.lastTf === 'none') {
        setVideoTfVar('translate3d(0, 0px, 0) scale(1)');
        flushVideoSubtree();
      }
      if (!DE.classList.contains('rk-bglide')) {
        DE.classList.add('rk-bglide');
        flushVideoSubtree();
      }
      setVideoTfVar(targetTf);
      zmStageState.lastTf = targetTf;
      if (isRest) {
        zmStageState.restTimer = setTimeout(() => {
          zmStageState.restTimer = 0;
          if (!zmStageState.latchAbove && !zmStageState.latchBelow && isZmDesktopStage()) {
            DE.classList.remove('rk-bglide');
            setVideoTfVar('none');
            zmStageState.lastTf = 'none';
            flushVideoSubtree();
          }
        }, 430);
      }
    } else {
      DE.classList.remove('rk-bglide');
      cancelVideoTfAnims();
      const snapTf = isRest ? 'none' : targetTf;
      setVideoTfVar(snapTf);
      zmStageState.lastTf = snapTf;
      flushVideoSubtree();
    }
  } else if (isRest && !allowAnim && zmStageState.lastTf !== 'none' && !zmStageState.restTimer) {
    DE.classList.remove('rk-bglide');
    cancelVideoTfAnims();
    setVideoTfVar('none');
    zmStageState.lastTf = 'none';
    flushVideoSubtree();
  } else if (!allowAnim && instant) {
    DE.classList.remove('rk-bglide');
    cancelVideoTfAnims();
    setVideoTfVar(zmStageState.lastTf);
    flushVideoSubtree();
  } else {
    // Ensure newly remounted <video class="q0"> always carries current --rk-vtf directly!
    const curVid = video();
    if (curVid && curVid.style && curVid.style.getPropertyValue('--rk-vtf') !== zmStageState.lastTf) {
      curVid.style.setProperty('--rk-vtf', zmStageState.lastTf);
    }
  }
}
function watchDprChanges() {
  if (!W.matchMedia) return;
  try {
    if (zmStageState.dprMql) {
      if (zmStageState.dprMql.removeEventListener) zmStageState.dprMql.removeEventListener('change', onDprChange);
      else if (zmStageState.dprMql.removeListener) zmStageState.dprMql.removeListener(onDprChange);
    }
    zmStageState.dprMql = W.matchMedia(`(resolution: ${W.devicePixelRatio || 1}dppx)`);
    if (zmStageState.dprMql.addEventListener) zmStageState.dprMql.addEventListener('change', onDprChange);
    else if (zmStageState.dprMql.addListener) zmStageState.dprMql.addListener(onDprChange);
  } catch (_) {}
}
function onDprChange() {
  watchDprChanges();
  onSize();
}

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
    zmTopBtnHost.className = 'rk rk-top rk-top-l notranslate';
    zmTopBtnHost.setAttribute('translate', 'no');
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
    h.className = 'rk rk-' + n + (/^(offer|pin|dm)$/.test(n) ? ' rk-col' : '') + ' notranslate';
    h.setAttribute('translate', 'no');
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
const notifyZmLayout = (opts) => {
  if (!hasZm()) return;
  syncZmDesktopStage(opts || {});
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

/* Free room above or below the video on a wide screen (analytical target rect on desktop #zm-app, DOM rect on standalone rooms), never over the video. */
function band(n, probe = false) {
  if ((n === 'above' || n === 'below') && isZmDesktopStage()) {
    const g = computeZmDesktopGeometry(probe ? n : '');
    if (g) {
      const w = Math.max(g.baseW, Math.min(Math.max(0, g.sr.width - 20), 1080));
      const x = (g.sr.width - w) / 2;
      return { x, w, free: g.bandCap, y: n === 'above' ? g.anchorPad : (g.sr.height - g.anchorPad), dskAnchor: g.anchorPad };
    }
  }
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
  const brandImg = brandEl ? brandEl.querySelector('img') : null;
  const tsepEl = zmTsep(brandEl, titleWrap) || (titleWrap && titleWrap.firstElementChild !== titleEl ? titleWrap.firstElementChild : null);
  const onAirRestore = D.getElementById('zm-onair');
  [titleWrap, titleEl, brandEl, tsepEl, onAirRestore].forEach(e => { if (e && e._rkHid) { e.style.display = ''; e._rkHid = 0; } });
  if (brandImg && brandImg._rkCompact) {
    brandImg.style.maxWidth = '';
    brandImg.style.maxHeight = '';
    brandImg.style.height = brandImg._rkOrigH || '';
    brandImg._rkCompact = 0;
  }
  const compactBrandLogo = (mw, mh) => {
    if (!brandImg || brandImg._rkCompact) return;
    brandImg._rkOrigH = brandImg.style.height || '';
    brandImg._rkCompact = 1;
    brandImg.style.height = 'auto';
    brandImg.style.maxWidth = mw + 'px';
    brandImg.style.maxHeight = mh + 'px';
  };
  const hideStubTitleIfTruncated = () => {
    if (!titleWrap || !vis(titleWrap) || !titleEl || !vis(titleEl)) return false;
    if ((titleEl.scrollWidth > titleEl.clientWidth + 2 && titleEl.clientWidth < 165) || titleEl.clientWidth < 115) {
      titleEl._rkHid = 1; titleEl.style.display = 'none';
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
    const calcDesktopAvail = () => {
      const curOaW = onAirEl && vis(onAirEl) ? onAirEl.getBoundingClientRect().width + trGap : 0;
      const bw = brandEl && vis(brandEl) ? brandEl.getBoundingClientRect().width + tlGap : 0;
      const extSep = (tsepEl && tsepEl.parentNode !== titleWrap && vis(tsepEl)) ? tsepEl.getBoundingClientRect().width + tlGap : 0;
      const titleActive = !!(titleEl && vis(titleEl));
      const fullTw = titleWrap && vis(titleWrap)
        ? (titleActive ? Math.max(titleWrap.getBoundingClientRect().width, titleEl.scrollWidth + 36) : titleWrap.getBoundingClientRect().width)
        : 0;
      const tw = fullTw > 0 ? Math.min(fullTw, titleActive ? 185 : 56) + tlGap : 0;
      const btnW = bScaledW > 0 ? bScaledW + tlGap : 0;
      return topBar.clientWidth - padX - topColGap - curOaW - bw - extSep - tw - btnW - 4;
    };
    if (live.tag) {
      css1(h, { width: '0px', height: '0px' });
      css1(hs, { transform: 'none', width: 'max-content', height: '48px' });
      const hasCustomTagImg = !!hs.querySelector('.gtag');
      const kTag = hasCustomTagImg ? Math.min(1, Math.max(0.66, barH / baseH)) : k0;
      const tNat = hs.scrollWidth || (hasCustomTagImg ? 291 : 200);
      let availForTag = calcDesktopAvail();
      if (availForTag < tNat * kTag * 0.92 && titleEl && vis(titleEl)) {
        titleEl._rkHid = 1; titleEl.style.display = 'none';
        availForTag = calcDesktopAvail();
      }
      if (availForTag < tNat * kTag * 0.72 && onAirEl && vis(onAirEl)) {
        onAirEl._rkHid = 1; onAirEl.style.display = 'none';
        availForTag = calcDesktopAvail();
      }
      if (availForTag < tNat * 0.56) {
        compactBrandLogo(92, 18);
        availForTag = calcDesktopAvail();
      }
      const kt = Math.min(kTag, Math.max(0.42, availForTag / Math.max(1, tNat)));
      css1(h, { width: tNat * kt + 'px', height: 48 * kt + 'px' });
      css1(hs, { width: tNat + 'px', transform: `scale(${kt})` });
      hideStubTitleIfTruncated();
    } else {
      css1(h, { width: '0px', height: '0px' });
      hideStubTitleIfTruncated();
      if (live.button && calcDesktopAvail() < 0) {
        if (titleEl && vis(titleEl)) { titleEl._rkHid = 1; titleEl.style.display = 'none'; }
        if (calcDesktopAvail() < 0 && onAirEl && vis(onAirEl)) { onAirEl._rkHid = 1; onAirEl.style.display = 'none'; }
        if (calcDesktopAvail() < 0) compactBrandLogo(92, 18);
      }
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
    const extSep = (tsepEl && tsepEl.parentNode !== titleWrap && vis(tsepEl)) ? tsepEl.getBoundingClientRect().width + tlGap : 0;
    const titleActive = !!(titleEl && vis(titleEl));
    const fullTw = titleWrap && vis(titleWrap)
      ? (titleActive ? Math.max(titleWrap.getBoundingClientRect().width, titleEl.scrollWidth + 34) : titleWrap.getBoundingClientRect().width)
      : 0;
    const tw = fullTw > 0 ? fullTw + (bw ? tlGap : 0) : 0;
    const curOaW = onAirEl && vis(onAirEl) ? onAirEl.getBoundingClientRect().width + trGap : 0;
    const tlUsed = bw + extSep + tw;
    return topBar.clientWidth - padX - (tlUsed > 0 ? topColGap : 0) - tlUsed - curOaW - 2;
  };
  let free = calcFree();
  if (free < nat * kMobMax * 0.98 && titleEl && vis(titleEl)) {
    titleEl._rkHid = 1; titleEl.style.display = 'none';
    free = calcFree();
  }
  if (free < nat * kMobMax * 0.98 && onAirEl && vis(onAirEl)) {
    onAirEl._rkHid = 1; onAirEl.style.display = 'none';
    free = calcFree();
  }
  if (free < nat * kMobMax * (hasCustomTagImgM ? 0.94 : 0.82)) {
    compactBrandLogo(topBar.clientWidth <= 350 ? 68 : 88, topBar.clientWidth <= 350 ? 16 : 18);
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
  const isPlus = !!(live[n] && PIECES[live[n].code] && (PIECES[live[n].code].np || OWNOF(live[n].code)));
  if (n === 'panel') {
    const a = h.parentNode, aw = a.clientWidth, ah = a.clientHeight; if (aw < 40 || ah < 40) return null;
    m = ph || isShortLandscape() || (isPlus ? (ah / Math.max(1, aw)) < 1.92 : ah < 460);
    if (isPlus) {
      k = 1; w = aw; H = ah;
    } else {
      const defP = live.panel && PIECES[live.panel.code];
      const baseMh = m ? Math.max(460, (defP && defP.mh) || 0) : Math.max(620, (defP && defP.dskMh) || 0);
      const dw = m ? 390 : 363, mh = Math.max(baseMh, (live.panel && live.panel.need) || 0);
      k = Math.max(0.22, Math.min(aw / dw, ah / mh));
      w = aw / k;
      H = ah / k;
    }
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
      if (ph && stW >= 480) {
        m = false;
        const availW = Math.min(stW - 24, 860);
        if (isPlus) {
          k = 1;
          w = availW;
          css1(h, { width: availW + 'px', margin: '6px auto' });
        } else {
          k = Math.min(0.82, Math.max(0.43, availW / 1040));
          const targetW = Math.min(availW, Math.round(1040 * k));
          w = targetW / k;
          css1(h, { width: targetW + 'px', margin: '6px auto' });
        }
        h._free = 999; h._b = null;
      } else if (ph) {
        const padW = (parseFloat(getComputedStyle(pEl).paddingLeft) || 0) + (parseFloat(getComputedStyle(pEl).paddingRight) || 0);
        const rawBarW = stW - padW;
        w = rawBarW;
        css1(h, { width: rawBarW + 'px', margin: '0' });
        const isN3 = !!s.querySelector('.n3');
        const natN3W = 394;
        const n3StgW = Math.max(360, Math.min(rawBarW, natN3W));
        k = isPlus ? 1.0 : Math.min(isN3 ? 0.99 : 0.96, Math.max(0.64, rawBarW / (isN3 ? n3StgW : 388)));
        const maxBarH = Math.min(isN3 ? 188 : W.innerHeight * 0.40, Math.max(W.innerHeight < 540 ? 54 : (W.innerHeight <= 700 ? 114 : 138), W.innerHeight - (44 + (stW * 9 / 16) + (isN3 ? 186 : 178))));
        for (let i = 0; i < 5; i++) {
          const stgW = isPlus ? rawBarW : (isN3 ? n3StgW : Math.min(404, rawBarW / k));
          css1(s, { width: stgW + 'px', left: ((rawBarW - stgW * k) / 2) + 'px', transform: `scale(${k})` });
          h.toggleAttribute('data-m', true);
          if (isPlus && live[n] && live[n].relay) guard(live[n].relay, 'layout');
          const t = s.offsetHeight * k;
          if (t <= maxBarH + 1) break;
          k = Math.max(0.42, k * (maxBarH / t) * 0.985);
        }
        w = isPlus ? rawBarW : (isN3 ? n3StgW : Math.min(404, rawBarW / k)); h._free = 999; h._b = null;
      } else {
        const b = band(n); if (!b) return null;
        m = hasZm() ? b.w < 460 : b.w < 580;
        h._free = b.w < 320 ? 0 : b.free;
        if (isPlus) {
          const minPlusDskW = !m ? 780 : b.w;
          const stgW = Math.max(b.w, minPlusDskW);
          let kp = b.w / Math.max(1, stgW);
          css1(s, { width: stgW + 'px', left: '0px', transform: `scale(${kp})` });
          if (live[n] && live[n].relay) {
            h._free = Math.max(112, b.free / Math.max(0.4, kp));
            guard(live[n].relay, 'layout');
          }
          const natPlusH = s.offsetHeight || 110;
          if (!m && b.free > 20 && natPlusH * kp > b.free - 5) {
            kp = Math.min(kp, Math.max(0.44, (b.free - 6) / natPlusH));
          }
          k = kp;
          w = stgW;
          const hostW = Math.round(stgW * k);
          css1(h, { left: (b.x + (b.w - hostW) / 2) + 'px', width: hostW + 'px' });
        } else {
          const isN3 = !!s.querySelector('.n3');
          const maxB = cfg.room.maxBar || (isN3 ? 0.98 : 0.94);
          k = Math.min(b.w / (m ? 390 : 1040), maxB);
          if (!m && b.free > 20) k = Math.min(k, Math.max((b.free - 5) / (isN3 ? 105 : 90), 0.45));
          const bw = m ? b.w : Math.min(b.w, Math.round((isN3 ? 1140 : 1080) * k));
          w = bw / k;
          css1(h, { left: (b.x + (b.w - bw) / 2) + 'px', width: bw + 'px' });
        }
        h._b = b;
      }
    } else {
      const p = h.parentNode, cs = getComputedStyle(p);
      const rawW = p.clientWidth - (n === 'chat' ? 0 : parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight));
      if (rawW < 40) return null;
      const curCode = (live[n] && live[n].code) || '';
      const isTextMsg = curCode === 'TOP-RIGHT-MESSAGE-1' || (ph && /^BOTTOM-RIGHT-DM-(HELLO-1|LINK-2)$/.test(curCode));
      const capTablet = n !== 'chat' && rawW > 500 && !isTextMsg;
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
      const isSelfScaled = isN3Card || isPlus;
      const isFixedCanvas = isPlus || curCode === 'OFFER-CARD-2' || isTextMsg;
      const isPlainDm = /^BOTTOM-RIGHT-DM-(HELLO-1|LINK-2)$/.test(curCode);
      const colW = w;
      if (isSelfScaled || isTextMsg) {
        // .n3 Favorites, 3.2 plus ShadowRoot cards, Workshop Team cards, and mobile text cards fill 100% left-to-right at native scale!
        k = 1.0;
      } else {
        const baseDiv = hasZm()
          ? (isPlainDm ? 428 : (n === 'dm' ? (m ? 392 : 386) : (m ? 388 : 378)))
          : (m ? 388 : 363);
        k = Math.min(hasZm() ? (isPlainDm ? 0.88 : 0.96) : 1.25, Math.max(.64, w / baseDiv));
      }
      const maxCardStageW = m ? 488 : (isPlainDm ? 440 : 404);
      if (n !== 'chat') {
        const max = roomFor(n);
        if (max > 24) {
          const isReadableMsg = /^(TOP-RIGHT-MESSAGE-1|BOTTOM-RIGHT-DM-(HELLO-1|LINK-2))$/.test(curCode);
          const minK = sideH < 520 ? (isReadableMsg ? 0.56 : 0.20) : (isReadableMsg ? 0.76 : 0.46);
          for (let i = 0; i < 5; i++) {
            const stageW = isTextMsg ? (colW / k) : (isFixedCanvas ? colW : Math.min(maxCardStageW, w / k));
            css1(s, { width: stageW + 'px', left: ((colW - stageW * k) / 2) + 'px', transform: `scale(${k})` });
            h.toggleAttribute('data-m', m);
            if (isPlus && live[n] && live[n].relay) guard(live[n].relay, 'layout');
            const t = s.offsetHeight * k;
            if (t <= max + 1) break;
            k = Math.max(minK, k * (max / t) * 0.985);
          }
        }
      }
      h._k = k;
      w = isTextMsg ? (colW / k) : (isFixedCanvas ? colW : Math.min(maxCardStageW, w / k));
    }
    const centerInHost = (n === 'offer' || n === 'pin' || n === 'dm') || ((n === 'above' || n === 'below') && ph);
    const leftOff = centerInHost ? ((h.clientWidth - w * k) / 2) : 0;
    css1(s, { width: w + 'px', left: leftOff + 'px', transform: `scale(${k})` }); h.toggleAttribute('data-m', m); H = s.offsetHeight;
    css1(h, { height: H * k + 'px' });
    if (h._b && !ph) {
      const pH = (h.parentNode && h.parentNode.clientHeight) || W.innerHeight;
      if (h._b.dskAnchor != null && isZmDesktopStage()) {
        const bh = H * k;
        if (n === 'above') zmStageState.hAbove = bh;
        else if (n === 'below') zmStageState.hBelow = bh;
        const dskTop = n === 'above'
          ? Math.max(1, h._b.dskAnchor)
          : Math.max(1, pH - h._b.dskAnchor - bh);
        css1(h, { top: dskTop + 'px' });
      } else {
        const gp = Math.max(2, Math.min(9, (h._b.free - H * k) * 0.42));
        const rawTop = n === 'above' ? (h._b.y - H * k - gp) : (h._b.y + gp);
        const clampedTop = n === 'above'
          ? Math.max(1, Math.min(Math.max(1, h._b.y - H * k - 1), rawTop))
          : Math.min(Math.max(h._b.y + 1, pH - H * k - 1), Math.max(h._b.y + 1, rawTop));
        css1(h, { top: clampedTop + 'px' });
      }
    }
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
  const hasMobBand = phone() && ((hosts.above && hosts.above.isConnected && !hosts.above.hidden) || (hosts.below && hosts.below.isConnected && !hosts.below.hidden));
  const minChatReserve = S.clientHeight < 240
    ? 14
    : Math.max(cssMinChat, isShortLandscape() ? 36 : (phone() ? (hasMobBand ? (W.innerHeight <= 760 ? 0 : 56) : (W.innerHeight <= 600 ? 28 : (W.innerHeight <= 700 ? 74 : 96))) : (S.clientHeight < 760 ? 110 : 165)));
  return S.clientHeight - own - siblingsRk - extra - minChatReserve;
}

/* ---------- fitting text ---------- */
const inner = p => { if (!p) return 0; const c = getComputedStyle(p); return p.clientWidth - (parseFloat(c.paddingLeft) || 0) - (parseFloat(c.paddingRight) || 0); };
function fit(root, m) {
  const $$ = q => root.querySelectorAll(q);
  // Reset dynamic optical button padding before measuring inner widths so repeated refits stay 100% idempotent
  $$('a.fb:not(.tb2), .n3 a.bp, .n3 a.gz3').forEach(b => {
    b.style.removeProperty('padding-left');
    b.style.removeProperty('padding-right');
  });
  // Pre-shrink fitted headlines first so an un-fitted text node never inflates its grid/flex parent before inner() is measured!
  $$('[data-pf],[data-fit]').forEach(e => { e.style.fontSize = '8px'; });
  $$('.bb14').forEach(b => {
    const cs = getComputedStyle(b), pad = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0), w = b.clientWidth - pad, two = b.classList.contains('two'), ic = b.querySelector(':scope>i');
    const gapPx = parseFloat(cs.columnGap) || parseFloat(cs.gap) || (m ? 10 : 12);
    const I = ic ? ic.offsetWidth + gapPx + 6 : 0;
    b.querySelectorAll(two ? '.tx14 b,.tx14 small' : '.r1').forEach(e => {
      e.style.setProperty('--z', 1);
      const z = e.offsetWidth, q = w - I;
      if (z > q && q > 0) e.style.setProperty('--z', (q / z * .985).toFixed(3));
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
  $$('.nb14 .g').forEach(g => {
    const tb = g.querySelector('b'), ic = g.querySelector('i');
    if (!tb) return;
    tb.style.removeProperty('font-size');
    const cs = getComputedStyle(g), gap = parseFloat(cs.columnGap) || 8;
    const av = inner(g) - (ic ? ic.offsetWidth + gap : 0) - 4;
    if (av > 20 && tb.offsetWidth > av) {
      const f0 = parseFloat(getComputedStyle(tb).fontSize) || 16;
      tb.style.setProperty('font-size', Math.max(10, f0 * av / tb.offsetWidth * .98).toFixed(2) + 'px', 'important');
    }
  });
  // Slack-bounded optical centering for pill CTA buttons with a right-side circular arrow badge:
  // nudges [label + arrow] rightward within available free slack so the label aligns optically with centered card/panel content
  // while guaranteeing >= minR breathing room on the right of the arrow circle and zero text overflow.
  $$('a.fb:not(.tb2), .n3 a.bp, .n3 a.gz3').forEach(b => {
    if (b.clientWidth < 120 || b.querySelector('em.ck')) return;
    let cW = 0, icW = 0, gp = 10;
    if (b.classList.contains('bp')) {
      const inEl = b.querySelector(':scope>.in'), tx = inEl && inEl.querySelector(':scope>.l'), ar = inEl && inEl.querySelector(':scope>.ar');
      if (!tx || !ar) return;
      gp = parseFloat(getComputedStyle(inEl).columnGap) || 12;
      icW = ar.offsetWidth;
      cW = tx.offsetWidth + gp + icW;
    } else if (b.classList.contains('gz3')) {
      const tx = b.querySelector(':scope>.gz3-tx'), ar = b.querySelector(':scope>.ar');
      if (!tx || !ar) return;
      gp = parseFloat(getComputedStyle(b).columnGap) || 11;
      icW = ar.offsetWidth;
      cW = tx.offsetWidth + gp + icW;
    } else if (b.classList.contains('bb14') && !b.classList.contains('two') && !b.querySelector(':scope>i')) {
      const r1 = b.querySelector(':scope>.r1'), ar = r1 && r1.querySelector('i');
      if (!r1 || !ar) return;
      gp = parseFloat(getComputedStyle(r1).columnGap) || 10;
      icW = ar.offsetWidth;
      cW = r1.offsetWidth;
    } else {
      const tx = b.querySelector(':scope>span'), ar = b.querySelector(':scope>i');
      if (!tx || !ar) return;
      gp = parseFloat(getComputedStyle(b).columnGap) || 10;
      icW = ar.offsetWidth;
      cW = tx.offsetWidth + gp + icW;
    }
    if (icW <= 0 || cW <= 0 || cW + 2 >= b.clientWidth) return;
    const baseM = Math.max(0, (b.clientWidth - cW - 2) / 2);
    const minR = Math.max(11, Math.min(18, Math.round(b.clientHeight * 0.20)));
    const shift = Math.min(Math.max(0, baseM - minR), (icW + gp) * 0.42);
    if (shift > 0.5) {
      b.style.setProperty('padding-left', (minR + shift * 2).toFixed(1) + 'px', 'important');
      b.style.setProperty('padding-right', minR.toFixed(1) + 'px', 'important');
    }
  });
}

/* ---------- putting a piece up ---------- */
const alive = p => live[p.spot] === p;
function clocks(root, p) {
  if (p && p._syncNpClock) p._syncNpClock();
  if (!root) return;
  const l = Math.max(0, pieceLeft(p)), sSec = Math.floor(l) | 0, t = ms(sSec), isLong = t.length > 5;
  // Flip-clock (.dg4): < 60 min (0..3599s) shows 4-tile MM:SS; >= 60 min (3600s+) shows 5-tile H:MM:SS matching [data-clk]/[data-tx] 1:1 everywhere!
  const over1h = sSec >= 3600;
  const d = over1h
    ? String(Math.floor((sSec % 3600) / 60)).padStart(2, '0') + String(sSec % 60).padStart(2, '0')
    : String(Math.floor(sSec / 60)).padStart(2, '0') + String(sSec % 60).padStart(2, '0');
  const hDig = over1h ? String(Math.floor(sSec / 3600)) : '';
  const min = Math.max(1, Math.floor(sSec / 60)), up = Math.max(1, Math.ceil(sSec / 60)), lessVal = up;
  let tagDigitsChanged = false;
  const S = (q, v) => root.querySelectorAll(q).forEach(e => {
    const sv = String(v);
    if (e.textContent !== sv) {
      if (q.includes('data-min') || q === '[data-less]') tagDigitsChanged = true;
      e.textContent = sv;
    }
  });
  root.querySelectorAll('[data-clk],[data-tx]').forEach(e => {
    const prevTxt = e.textContent || '';
    const hadLong = e.hasAttribute('data-long');
    if (prevTxt !== String(t)) e.textContent = t;
    e.toggleAttribute('data-long', isLong);
    if (e.dataset && e.dataset.nf && (hadLong !== isLong || prevTxt.length !== String(t).length)) {
      // Wait one micro-sync if parent width changed via :has([data-long])
      const [q, mx] = e.dataset.nf.split(',').map(Number), pw = inner(e.parentElement) * q;
      if (pw > 0 && mx > 0) {
        e.style.fontSize = mx + 'px';
        const zw = e.offsetWidth;
        if (zw > pw) e.style.fontSize = Math.max(8, Math.floor(mx * pw / zw * 100) / 100) + 'px';
      }
    }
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
  S('[data-mn],[data-min]', min);
  S('[data-mp]', min === 1 ? 'MINUTE' : 'MINUTES');
  S('[data-ml]', min === 1 ? 'minute' : 'minutes');
  S('[data-up]', up);
  S('[data-less]', lessVal);
  S('[data-lq]', p && p.m ? 'MIN' : (lessVal === 1 ? 'MINUTE' : 'MINUTES'));
  S('[data-mq]', p && p.m ? 'MIN' : (min === 1 ? 'MINUTE' : 'MINUTES'));
  S('[data-uw]', up === 1 ? 'minute' : 'minutes');
  if (tagDigitsChanged && p && p.spot === 'tag') size('top');
  // Dynamically update RIGHT-PANEL-DEADLINE-2 SVG stopwatch hand & wedge!
  const swWedge = root.querySelector('[data-sw-wedge]'), swHand = root.querySelector('[data-sw-hand]');
  if (swWedge && swHand) {
    const M = Math.min(60, min), an = Math.min(359.9, M * 6), q = ((an - 90) * Math.PI) / 180;
    const dPath = `M100 100L100 24A76 76 0 ${an > 180 ? 1 : 0} 1 ${(100 + 76 * Math.cos(q)).toFixed(2)} ${(100 + 76 * Math.sin(q)).toFixed(2)}Z`;
    const trHand = `rotate(${an} 100 100)`;
    if (swWedge.getAttribute('d') !== dPath) swWedge.setAttribute('d', dPath);
    if (swHand.getAttribute('transform') !== trHand) swHand.setAttribute('transform', trHand);
  }
}

const itemSpots = (item, def) => {
  const cnt = (item && item.count != null && item.count !== '') ? Math.max(0, parseInt(item.count, 10) || 0) : null;
  const isTotal = !!(def && def.needs === 'spots' && !def.np);
  const sp = (item && item.spots != null) ? Math.max(0, parseInt(item.spots, 10) || 0) : (isTotal && cnt != null ? cnt : PJ.spots);
  const sl = (item && item.spotsLeft != null) ? Math.max(0, parseInt(item.spotsLeft, 10) || 0) : (!isTotal && cnt != null ? cnt : PJ.spotsLeft);
  return { sp, sl };
};

const missing = (def, item) => {
  if (/^TOP-TAG-STAY-[12]$/.test(def.code) && (CFG.id === 'tjr-profit-sniper' || (((CFG.offer || {}).gift || {}).noStayTag))) {
    return 'stay tag disabled for this room';
  }
  const n = def.needs; if (!n) return '';
  if (/^bonus\d$/.test(n)) return +n[5] <= PJ.bonuses ? '' : 'there are only ' + PJ.bonuses + ' bonuses';
  if (/^spots/.test(n) && item && (+item.count > 0 || +item.spotsLeft > 0)) return '';
  const { sp, sl } = itemSpots(item, def);
  if (n === 'spots') return sp > 0 ? '' : 'offer.spots is 0 (set offer.spots or pass spots in code)';
  if (n === 'spotsLeft') return sp > 0 && sl > 0 && sl < sp ? '' : 'offer.spots and offer.spotsLeft are not both set to your real counts';
  if (n === 'price') return PJ.price ? '' : 'offer.priceNow and offer.priceFull are not both set';
  if (n === 'clock') return (resolveTimerSec(item) != null || clockOn()) ? '' : 'there is an hour or more left, so no countdown shows yet';
  if (/^words:/.test(n)) {
    const w = (CFG.offer && CFG.offer.words) || {};
    const k = /STEP/.test(n) ? 'steps' : /NO-NEED/.test(n) ? 'noNeed' : /EXCUSES/.test(n) ? 'time' : /-AI-/.test(n) ? 'ai' : 'includes';
    return w[k] && w[k].length ? '' : 'offer.words.' + k + ' is not filled in';
  }
  if (n === 'codes') return PJ.codes && PJ.codes.length ? '' : 'offer.codes is empty';
  return PJ[n] ? '' : 'offer.' + ({ days: 'guaranteeDays' }[n] || n) + ' is not set';
};

function n3CardScale() {
  return 1.0;
}

function build(p) {
  const h = host(p.hn), s = h.firstElementChild, def = PIECES[p.code];
  p.timers.forEach(clearTimeout); p.ivs.forEach(clearInterval); p.timers = []; p.ivs = [];
  p.sky && p.sky.remove(); p.sky = null; p.relay = null;
  if (p.hn === 'panel') {
    releasePanelVideos(h);
    const oldHit = h && h.querySelector(':scope > a.rk-hit');
    if (oldHit) oldHit.remove();
  }
  if (p.hn === 'panel' || p.hn === 'exit') s.innerHTML = '';
  else { const bx = p.box(); if (bx) { bx.innerHTML = ''; bx.style.paddingTop = ''; bx.style.paddingBottom = ''; } }
  h.hidden = false;
  if (p.spot === 'button' && zmTopBtnHost && !phone()) zmTopBtnHost.hidden = false;
  p.need = 0;
  let z = size(p.hn);
  if (!z) return false;
  const wantMh = z.m ? def.mh : def.dskMh;
  if (wantMh) { p.need = wantMh; z = size(p.hn) || z; }
  p.m = z.m;
  h.classList.toggle('rk-still', p.still);
  if (zmTopBtnHost) zmTopBtnHost.classList.toggle('rk-still', p.still);
  h.classList.remove('rk-gone');
  const rootStage = (p.spot === 'button' && hasZm() && !phone()) ? ensureZmTopBtnHost().firstElementChild : s;
  const { sp, sl } = itemSpots(p.item, def);
  const pLeft = () => pieceLeft(p);
  const isColCard = /^(offer|pin|dm)$/.test(p.hn);
  const rawColW = isColCard && h.parentNode ? (h.parentNode.clientWidth > 500 ? 376 : h.parentNode.clientWidth) : z.w;
  const unscaledInnerW = Math.round(Math.max(160, (rawColW - (isColCard ? (z.m ? 24 : 28) : (z.m ? 22 : 20)) - (p.code === 'OFFER-CARD-2' ? 6 : 0)) * n3CardScale(p.code, z.m)));
  p._builtW = unscaledInnerW;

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
    min: () => Math.max(1, Math.floor(Math.max(0, pLeft()) / 60)),
    under: () => Math.max(1, Math.ceil(Math.floor(Math.max(0, pLeft())) / 60)),
    less: () => Math.max(1, Math.ceil(Math.floor(Math.max(0, pLeft())) / 60)),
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
  a.free = () => { const h1 = hosts[p.hn]; return h1 && h1._free > 20 ? Math.max(52, h1._free - 3) / (h1.offsetWidth / Math.max(1, s.offsetWidth)) : 1e4; };
  p._lastClkSec = -1;
  letters(/^RIGHT-PANEL-SPOTS-[12]$/.test(p.code) ? 84 : 62);
  if (OWNOF(p.code)) OWNOF(p.code)(a, { asset, link: LINK() }); else def.run(a, p.row);
  if (def.np) {
    if (p.spot === 'dm') { const bx = p.box(); if (bx) bx.style.paddingBottom = z.m ? '4px' : '8px'; }
    const sh0 = [...rootStage.querySelectorAll('*')].find(x => x.shadowRoot);
    if (sh0 && sh0.shadowRoot) {
      const sr = sh0.shadowRoot;
      const stNp = D.createElement('style');
      stNp.textContent = '.GNdg span{font-family:RKSeg7,ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-variant-numeric:tabular-nums}'
        + (p.still ? '#w.still,#w.still *,#w.still ::before,#w.still ::after{animation:none!important;transition:none!important}' : '');
      sr.appendChild(stNp);
      const rEl = sr.getElementById('r');
      const tNodes = rEl ? [...rEl.querySelectorAll('[data-t]')].filter(e => !e.children.length && /^\d+(?::\d\d)+$/.test(e.textContent.trim())) : [];
      const mNodes = rEl ? [...rEl.querySelectorAll('[data-min]')].filter(e => !e.children.length && /^\d+$/.test(e.textContent.trim())) : [];
      const fnls = rEl ? [...rEl.querySelectorAll('.fnl')] : [];
      if (tNodes.length || mNodes.length || fnls.length) {
        tNodes.forEach(e => { if (e.closest('.GNdg')) e._rkFs0 = parseFloat(e.style.fontSize) || (z.m ? 55 : 72); });
        let lastLen = 0, lastCur = -1;
        const syncNpClock = () => {
          const rem = Math.max(0, pLeft()), sSec = Math.floor(rem) | 0, tStr = ms(sSec), mStr = String(Math.max(1, Math.floor(sSec / 60)));
          const changedLen = tStr.length !== lastLen;
          tNodes.forEach(e => {
            if (e.textContent !== tStr) e.textContent = tStr;
            if (e._rkFs0 && changedLen) {
              e.style.fontSize = (tStr.length > 5 ? (e._rkFs0 * (z.m ? 0.66 : 0.68)).toFixed(1) : e._rkFs0) + 'px';
            }
          });
          mNodes.forEach(e => { if (e.textContent !== mStr) e.textContent = mStr; });
          if (changedLen) {
            lastLen = tStr.length;
            if (rEl && typeof FIT2 === 'function' && tNodes.some(e => e.classList.contains('L'))) FIT2(rEl);
          }
          if (fnls.length === 4) {
            const mn = Math.floor(sSec / 60), curStg = mn < 15 ? 2 : mn < 30 ? 1 : 0;
            if (curStg !== lastCur) {
              lastCur = curStg;
              fnls.forEach((fEl, idx) => {
                fEl.classList.remove('ps', 'on', 'nx', 'zr');
                fEl.classList.add(idx < curStg ? 'ps' : idx === curStg ? 'on' : idx === 3 ? 'zr' : 'nx');
                const sp = fEl.querySelector('[data-fit]');
                if (sp) sp.style.color = idx === curStg ? '#1a1200' : idx < curStg ? '#7f93cf' : '#fff';
              });
            }
          }
        };
        p._syncNpClock = syncNpClock;
        syncNpClock();
        a.every(80, syncNpClock);
      }
    }
  }
  WALK(rootStage);
  const allImgs = [...rootStage.querySelectorAll('img'), ...[...rootStage.querySelectorAll('*')].flatMap(x => x.shadowRoot ? [...x.shadowRoot.querySelectorAll('img')] : [])];
  allImgs.forEach(orig => {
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
  const cur = clock() ?? T, op = OPEN();
  if (op != null && cur != null) {
    if (cur < op - 1) return false;
    if (p.spot === 'panel' || p.spot === 'above' || p.spot === 'below' || p.spot === 'offer' || p.spot === 'pin' || p.spot === 'dm') return true;
  }
  return SELLS(p.code);
}
function syncCtaContainer(rootStage, p) {
  if (!rootStage || !p) return;
  const url = LINK();
  const wantHit = isFullSurfaceClickable(p) && !!url && url !== '#';
  const shHost = [...rootStage.querySelectorAll('*')].find(x => x.shadowRoot);
  if (p.spot === 'panel' && hosts.panel) {
    let pHit = hosts.panel.querySelector(':scope > a.rk-hit');
    if (wantHit) {
      if (!pHit) {
        pHit = D.createElement('a');
        pHit.className = 'rk-hit';
        pHit.target = '_blank';
        pHit.rel = 'noopener';
        pHit.setAttribute('aria-label', 'Open offer');
        pHit.style.cssText = 'position:absolute!important;inset:0!important;width:100%!important;height:100%!important;z-index:999!important;display:block!important;cursor:pointer!important;pointer-events:auto!important;background:transparent!important;text-decoration:none!important';
        hosts.panel.appendChild(pHit);
      }
      pHit.href = url;
      pHit.dataset.rkCode = p.code;
    } else if (pHit) {
      pHit.remove();
    }
  }
  if (wantHit) {
    if (shHost && shHost.shadowRoot) {
      const sr = shHost.shadowRoot;
      const hitParent = p.spot === 'above'
        ? (sr.getElementById('r') || sr.getElementById('w') || sr.querySelector('.q, .card, .p'))
        : (sr.getElementById('w') || sr.getElementById('r') || sr.querySelector('.card, .q, .p'));
      if (hitParent) {
        if (getComputedStyle(hitParent).position === 'static') hitParent.style.position = 'relative';
        let hit = hitParent.querySelector(':scope > a.rk-hit');
        if (!hit) {
          hit = D.createElement('a');
          hit.className = 'rk-hit';
          hit.target = '_blank';
          hit.rel = 'noopener';
          hit.setAttribute('aria-label', 'Open offer');
          hit.style.cssText = 'position:absolute;inset:0;z-index:90;display:block;cursor:pointer;pointer-events:auto;background:transparent;text-decoration:none';
          hitParent.appendChild(hit);
        }
        hit.href = url;
        hit.dataset.rkCode = p.code;
      }
    } else {
      const card = p.spot === 'button'
        ? null
        : p.spot === 'tag'
          ? rootStage.querySelector('.ts')
          : rootStage.querySelector('.bar, .cd, .dm, .hv, .rp, .q, .n3');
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
  } else {
    if (shHost && shHost.shadowRoot) {
      shHost.shadowRoot.querySelectorAll('a.rk-hit').forEach(x => x.remove());
    }
    rootStage.querySelectorAll('a.rk-hit').forEach(x => x.remove());
    rootStage.querySelectorAll('.rk-cta-box').forEach(x => x.classList.remove('rk-cta-box'));
  }
  rootStage.querySelectorAll('a[href]').forEach(x => {
    x.rel = 'noopener';
    x.dataset.rkCode = p.code;
    if (x.getAttribute('href') === '#') x.addEventListener('click', e => e.preventDefault());
  });
  if (shHost && shHost.shadowRoot) {
    shHost.shadowRoot.querySelectorAll('a[href]').forEach(x => {
      x.rel = 'noopener';
      x.dataset.rkCode = p.code;
      if (x.getAttribute('href') === '#') x.addEventListener('click', e => e.preventDefault());
    });
  }
}

const unaside = p => { const h = hosts[p.hn]; if (h && h._aside) { h._aside = false; h.hidden = false; } };
function refit(p) {
  if (!alive(p)) return;
  letters(/^RIGHT-PANEL-SPOTS-[12]$/.test(p.code) ? 84 : 62);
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
  if ((p.hn === 'above' || p.hn === 'below') && isZmDesktopStage()) {
    const isResizeSnap = !!(p.still || zmStageState.resizing);
    notifyZmLayout({ animate: !isResizeSnap, instant: isResizeSnap });
  } else {
    notifyZmLayout();
  }
}

function resolveTimerSec(item) {
  if (!item) return null;
  const raw = item.timer ?? item.countdown;
  if (raw == null || raw === '') return null;
  // Bare number on a timer means minutes (e.g. timer: 15 or [CODE 15] -> 15:00 = 900s)
  return secs(raw, cfg, 'm');
}

function show(code, { item = {}, stay, quiet = false, silentSfx = false, row = null, at = null, force = false, fromNative = false, _fromFreed = false } = {}) {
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
  if (!css.ready) {
    const gen0 = hideGen;
    css.then(() => { if (hideGen === gen0) show(code, { item, stay, quiet, row, at, force, fromNative, _fromFreed }); });
    return true;
  }
  if (spot === 'chat') return false;
  if ((spot === 'pin' || spot === 'dm') && !_fromFreed && (live.panel || waitingSide.length > 0)) {
    const msgKey = code + '|' + String((item && item.text) || '');
    const exIdx = waitingSide.findIndex(w => w.key === msgKey);
    if (exIdx >= 0) waitingSide.splice(exIdx, 1);
    const entry = {
      spot,
      code,
      key: msgKey,
      at: performance.now(),
      f: () => show(code, { item, stay, quiet, silentSfx, row, at: clock() ?? T, force, fromNative, _fromFreed: true })
    };
    waitingSide.push(entry);
    return true;
  }
  if (spot === 'panel') ['pin', 'dm'].forEach(s => live[s] && drop(s, 'a panel came up', true));
  if (!place(hn)) { once(code + ' skipped: the room has no place for "' + hn + '". Check room settings.'); return false; }
  const effCode = PIECES[code] ? code : def.code;
  if (old && old.code === effCode && spot !== 'panel' && spot !== 'exit' &&
      String((old.item && old.item.timer) ?? '') === String((item && item.timer) ?? '') &&
      String((old.item && old.item.count) ?? '') === String((item && item.count) ?? '') &&
      String((old.item && old.item.text) ?? '') === String((item && item.text) ?? '') &&
      String((old.item && old.item.from) ?? '') === String((item && item.from) ?? '') &&
      String((old.item && old.item.button) ?? '') === String((item && item.button) ?? '')) {
    old.born = performance.now();
    if (fromNative) old._fromNative = true;
    if (stay) old.stay = stay;
    return true;
  }
  if (old) drop(spot, 'replaced', true);
  const timerSec = resolveTimerSec(item);
  const explicitAt = (typeof at === 'number' ? at : (item && typeof item.at === 'number' ? item.at : null));
  const curNow = clock();
  const clockReady = curNow != null && (curNow > 2 || syncAt != null || typeof W.__AMPX_TEST_SEC === 'number' || !!(video() && !video().paused && video().currentTime > 0.2));
  const initBornT = spot === 'panel'
    ? (clockReady ? curNow : explicitAt)
    : (explicitAt != null
        ? explicitAt
        : (timerSec != null && fromNative
            ? (clockReady ? resolveNativeBornT(spot, PIECES[code] ? code : def.code, timerSec, curNow) : null)
            : (clockReady ? curNow : null)));
  const p = live[spot] = {
    code: PIECES[code] ? code : def.code,
    spot, hn, item, row,
    stay: stay || secs(item.stay) || secs(item.for) || cfg.panelStay || 30,
    timerSec,
    explicitAt,
    _fromNative: !!fromNative,
    _fromPlainSticky: !!(item && item._fromPlainSticky),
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
  if ((hn === 'above' || hn === 'below') && live.panel) {
    refit(live.panel);
    W.requestAnimationFrame && W.requestAnimationFrame(() => live.panel && refit(live.panel));
  }
  if (spot === 'button' || spot === 'tag') {
    const o = live[spot === 'tag' ? 'button' : 'tag'];
    if (o && phone() && spot === 'tag') { o.still = true; guard(() => build(o), o.code); }
  }
  if (p.still && spot === 'panel') p.timers.push(setTimeout(() => alive(p) && drop(spot, 'done'), p.stay * 1000));
  if (RIGHT(spot) || spot === 'offer') { rightAt = performance.now(); crowd(); }
  const cap = cfg.maxUp === 0 ? 0 : secs(cfg.maxUp == null ? '5:00' : cfg.maxUp);
  const hasSchedEnd = !!(p.item && typeof p.item.to === 'number' && isFinite(p.item.to));
  if (cap && !hasSchedEnd && !p._fromNative && !(p.item && p.item._fromTags) && /^(above|pin|dm)$/.test(spot)) {
    p.timers.push(setTimeout(() => { if (alive(p)) { if (p.item) p.item._no = p.item.at; drop(spot, 'up long enough'); } }, cap * 1000));
  }
  const sameMsg = !!(old && old.code === p.code && JSON.stringify(old.item || {}) === JSON.stringify(p.item || {}));
  const isVisHost = !!(hosts[p.hn] && !hosts[p.hn].hidden && !hosts[p.hn]._aside);
  const silentShow = sameMsg || p.still || silentSfx || !isVisHost;
  if (!silentShow) {
    if (p.code === 'EXIT-POP-1') playSfx('exit');
    else if (p.code === 'TOP-RIGHT-MESSAGE-1' || spot === 'dm') playSfx('ding');
  }
  say('show ' + p.code);
  const shouldSec = p.spot === 'panel'
    ? p.stay
    : (p.item && typeof p.item.to === 'number' && isFinite(p.item.to) && typeof p.item.at === 'number')
      ? ((CLOSE() != null && p.item.to >= CLOSE() - 1) ? 86400 : Math.max(1, Math.round(p.item.to - p.item.at)))
      : (p.manual && isFinite(p.manual) && T != null ? Math.max(1, Math.round(p.manual - T)) : (p.manual === Infinity ? 86400 : p.stay));
  emit('show', { code: p.code, time: T, should: shouldSec, silent: silentShow });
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
    if (p.hn === 'panel') {
    releasePanelVideos(h);
    const oldHit = h && h.querySelector(':scope > a.rk-hit');
    if (oldHit) oldHit.remove();
  }
    const b = p.hn === 'panel' || p.hn === 'exit' ? stage(p.hn) : getSpotBox(spot);
    if (b) { b.innerHTML = ''; b.style.paddingTop = ''; b.style.paddingBottom = ''; }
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
    if ((p.hn === 'above' || p.hn === 'below') && live.panel) {
      refit(live.panel);
      W.requestAnimationFrame && W.requestAnimationFrame(() => live.panel && refit(live.panel));
    }
  };
  const swapToAsideOffer = spot === 'pin' && !!(live.offer && hosts.offer && hosts.offer._aside);
  if ((p.hn === 'above' || p.hn === 'below') && isZmDesktopStage()) {
    syncZmDesktopStage({ animate: !instant && !still, instant: !!(instant || still) });
  }
  if (instant || still || why === 'done' || p.hn === 'top' || swapToAsideOffer) clear();
  else { h.classList.add('rk-gone'); crowd(); setTimeout(clear, 300); }
  if (RIGHT(spot)) rightAt = performance.now();
  if (p.hn === 'panel') {
    releasePanelVideos(h);
    if (instant) { nextPanel(); if (!live.panel) freed(); }
    else setTimeout(() => { nextPanel(); if (!live.panel) freed(); }, 650);
  } else if ((spot === 'dm' || spot === 'pin') && waitingSide.length && why !== 'a panel came up') {
    setTimeout(() => { if (!live.panel && !live.dm && !live.pin) freed(); }, instant ? 40 : 340);
  }
  say('hide ' + p.code + ' (' + why + ')');
  emit('hide', { code: p.code, why });
}

/* Deterministic, cross-browser consistent right-column priority & readable chat space (zero microscopic crushed cards!). */
const waitingSide = []; let rightAt = 0;
const RIGHT = s => s === 'pin' || s === 'dm' || s === 'panel';
const freed = () => {
  while (waitingSide.length && !live.panel) {
    if ((live.dm || live.pin) && cfg.room.allowPinAndDm !== true) return;
    const w = waitingSide.shift();
    if (w && performance.now() - w.at < 180000) {
      if (w.f()) return;
    }
  }
};
let syncingCrowdOffer = false;
function crowd() {
  const L = ANCHOR.list(); if (!L) return;
  const o = hosts.offer, n = hosts.pin, ab = hosts.above, bl = hosts.below;
  [o, n, ab, bl].forEach(h => { if (h && h._aside) { h._aside = false; h.hidden = !live[h.dataset.rk]; } });
  const hasMobStageBand = phone() && ((ab && live.above && !ab.hidden) || (bl && live.below && !bl.hidden));
  const min = cfg.room.minChat || (W.innerHeight < 520 ? 14 : (isShortLandscape() ? 38 : (phone() ? (hasMobStageBand ? (W.innerHeight <= 760 ? 0 : 34) : (W.innerHeight <= 600 ? 24 : (W.innerHeight <= 700 ? 44 : 62))) : (W.innerHeight <= 780 ? 44 : 96))));

  // Deterministic Rule 1 (Identical on ALL browsers!): Never stack TWO big offer/deadline cards at top-right simultaneously!
  // When a 50-75s TOP-RIGHT-DEADLINE-1..3 card (e.g. Notes) is active, OFFER-CARD always steps aside so the deadline card shows solo at 100% full size, then OFFER-CARD returns immediately!
  const pinIsPlainMsg = live.pin && live.pin.code === 'TOP-RIGHT-MESSAGE-1';
  if (live.offer && o) {
    const nowP = performance.now(), waitMs = (cfg.room.cardWait == null ? 6 : cfg.room.cardWait) * 1000;
    if (live.dm || live.pin || live.panel) o._busy = nowP;
    const rest = o._busy ? o._busy + waitMs - nowP : 0;
    if (rest > 0) {
      o._aside = true; o.hidden = true;
      if (!live.dm && !live.pin && !live.panel) {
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
    drop(older, 'one at a time', true);
    return;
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
      if (live[k].relay) guard(live[k].relay, 'layout');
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
    const scrollOver = c ? Math.max(0, c.scrollHeight - goneH - c.clientHeight) : 0;
    return over > 1 || scrollOver > 1 || (a.height + goneH) - Math.max(over, scrollOver) < min;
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
  // 5) On phones when a stage banner (TOP-BANNER-* / BELOW-BANNER-*) + plain Workshop Team sticky still crowd chat, yield the plain sticky so the stage banner NEVER hides or delays!
  if (phone() && (live.above || live.below) && live.pin && pinIsPlainMsg && !n?._aside && n && tight()) {
    n._aside = true; n.hidden = true; resizeVisCards();
  }
  // 6) Ultra-short mobile viewports only (< 480px tall, e.g. split-screen / virtual keyboard open): yield stage banner only if #zm-cform would still overflow
  if (phone() && W.innerHeight < 480 && (live.dm || live.pin || live.offer) && tight()) {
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
const videoBlobMap = new Map();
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
  if (still || slow || cfg.videos === false) return;
  releasePanelVideos();
  const mp4Url = asset('assets/video/' + name + '.mp4');
  const v = D.createElement('video');
  v.dataset.rkPanelVid = '1';
  v.muted = true;
  v.defaultMuted = true;
  v.playsInline = true;
  v.autoplay = true;
  v.preload = 'auto';
  v.loop = false;
  ['muted', 'playsinline', 'webkit-playsinline', 'autoplay', 'disablepictureinpicture', 'disableremoteplayback'].forEach(x => v.setAttribute(x, ''));
  v.setAttribute('aria-hidden', 'true');
  activePanelVideos.push(v);

  const giveUp = () => {
    box.classList.remove('E9');
    try { v.pause(); v.removeAttribute('src'); v.load(); v.remove(); } catch (_) {}
  };
  box.classList.add('E9');
  box.appendChild(v);
  v.src = videoBlobMap.get(mp4Url) || mp4Url;
  let on = false;
  const tryStart = () => {
    if (!v.isConnected) return;
    v.muted = true;
    if (v.paused) {
      const pr = guard(() => v.play(), 'video.play');
      pr && pr.catch && pr.catch(NOOP);
    }
  };
  v.addEventListener('loadedmetadata', tryStart, { once: true });
  v.addEventListener('canplay', () => { on = true; tryStart(); }, { once: true });
  v.addEventListener('loadeddata', () => { on = true; tryStart(); }, { once: true });
  v.addEventListener('playing', () => { on = true; }, { once: true });
  // Once video finishes playing, swap backing image underneath to q_xxx.webp (finished still) and release hardware <video> overlay so it never blanks out!
  v.addEventListener('ended', () => {
    box.classList.remove('E9');
    const cleanDone = () => { try { v.style.opacity = '0'; v.pause(); v.removeAttribute('src'); v.load(); v.remove(); } catch (_) {} };
    if (W.requestAnimationFrame) W.requestAnimationFrame(cleanDone);
    else setTimeout(cleanDone, 32);
  }, { once: true });
  v.addEventListener('error', () => {
    if (backupBase && base && mp4Url.startsWith(base) && !v._rkAlt) {
      v._rkAlt = 1;
      const altUrl = backupBase + mp4Url.slice(base.length);
      v.src = videoBlobMap.get(altUrl) || altUrl;
      const r2 = guard(() => v.play(), 'video.play');
      r2 && r2.catch && r2.catch(giveUp);
      return;
    }
    giveUp();
  });
  const r = guard(() => v.play(), 'video.play');
  r && r.catch && r.catch(NOOP);
  p.timers.push(setTimeout(() => {
    if (!on && v.readyState < 2) { giveUp(); once('video too slow, still picture shown: ' + name); }
  }, phone() ? 5200 : 2800));
}

/* ---------- loading, a little at a time (webinar video & active animations always come first!) ---------- */
const got = new Set(); let busy = 0; const line = [];
function pull() {
  const cap = (slow || phone()) ? 1 : 2;
  if (starving() || (phone() && live.panel && performance.now() - live.panel.born < 3200)) {
    if (line.length) setTimeout(pull, 1400);
    return;
  }
  while (busy < cap && line.length) {
    const u = line.shift();
    busy++;
    const fin = () => { busy--; pull(); };
    if (/\.mp4(?:\?|$)/.test(u)) {
      if (slow || cfg.videos === false || typeof W.fetch !== 'function' || videoBlobMap.has(u)) { fin(); continue; }
      if (live.panel) {
        line.push(u);
        busy--;
        setTimeout(pull, 1600);
        return;
      }
      let done = 0;
      const f = () => { if (!done++) fin(); };
      const timer = setTimeout(f, 9000);
      // Warm RAM Blob URL so <video> plays instantaneously in <10ms with zero duplicate Range-request network stall!
      W.fetch(u, { mode: 'cors', cache: 'force-cache', priority: 'low' })
        .then(res => (res && res.ok ? res.blob() : null))
        .then(bl => {
          if (bl && bl.size > 1024 && W.URL && W.URL.createObjectURL) {
            videoBlobMap.set(u, W.URL.createObjectURL(bl));
          } else {
            got.delete(u);
          }
          clearTimeout(timer);
          f();
        })
        .catch(() => { got.delete(u); clearTimeout(timer); f(); });
    } else {
      const i = pinImage(u, false) || new Image();
      if (i.complete && i.naturalWidth > 0) { fin(); continue; }
      const doneImg = () => { if (i.decode) i.decode().catch(NOOP); fin(); };
      i.addEventListener('load', doneImg, { once: true });
      i.addEventListener('error', fin, { once: true });
    }
  }
}
const starving = () => { const v = videoEl; if (!v || v.paused || v.readyState >= 2) return false; return true; };
function preload(code) {
  if (!PIECES[code]) return;
  const n = OWNOF(code) ? { img: [], video: [], stack: 0, host: 0, own: window.TJR_OWN.img[code] || [] } : NEEDS(code, PJ, phone());
  const ti = code === 'TOP-TAG-STAY-1' && cfg.offer && cfg.offer.gift && cfg.offer.gift.tagImage;
  const l = [
    ...(ti ? [ti.desktop ? asset(ti.desktop) : '', ti.phone ? asset(ti.phone) : ''] : n.img.map(A)),
    ...(n.stack && cfg.offer.stackImage ? [asset(cfg.offer.stackImage)] : []),
    ...(n.host && cfg.host.photo ? [asset(cfg.host.photo)] : []),
    ...n.video.map(x => asset('assets/video/' + x + '.mp4')),
    ...(n.own || []).map(asset)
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
  const isSpots = /SPOTS/.test(foundCode);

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
  if (W.RoomKitTags) return;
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
        // Untagged EverWebinar sticky -> render cleanly as TOP-RIGHT-MESSAGE-1 unless a panel, DM, or scheduled/tagged card owns the right column!
        const pCur = live.pin;
        const schedRightBusy = plan.some(x => (x.spot === 'pin' || (x.spot === 'dm' && cfg.room.allowPinAndDm !== true)) && x.at <= curT && curT < x.to && allowed(x.code));
        if (live.panel || (live.dm && cfg.room.allowPinAndDm !== true) || schedRightBusy || (pCur && pCur.code !== 'TOP-RIGHT-MESSAGE-1' && !pCur._fromPlainSticky)) continue;
        const opts = { from: cfg.stickySender || 'Workshop Team', text: txt, _fromPlainSticky: true };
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
      const defStay = PIECES[parsed.code].spot === 'dm' ? (parsed.opts.stay || (parsed.code.includes('-DM-') ? 90 : 20)) : parsed.opts.stay;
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
const SELLS = c => !/^(TOP-TAG-STAY|RIGHT-PANEL-(WELCOME|STAY|GUARANTEE|BONUS|STEP|NO-NEED|FREEDOM|NEW-WAY|DONT-GO|EXCUSES)|TOP-RIGHT-(TOO-LATE|AI)|TOP-BANNER-(STEPS|NEXT)|TOP-RIGHT-MESSAGE|BOTTOM-RIGHT-DM-HELLO|CHAT-POP)/.test(c);
const TIMED = c => /DEADLINE|SPOTS|NEW-MEMBERS|JOIN-1|CHAT-POP|EXIT/.test(c);
function readPlan() {
  const noStayTag = !!(cfg.id === 'tjr-profit-sniper' || (((cfg.offer || {}).gift || {}).noStayTag));
  plan = [];
  (cfg.schedule || []).forEach((s, i) => {
    if (!s || s.off || (noStayTag && /^TOP-TAG-STAY-[12]$/.test(s.code))) return;
    const def = PIECES[s.code], at = secs(s.at);
    if (!def) return once('schedule line ' + (i + 1) + ': unknown code ' + s.code);
    if (at == null) return once('schedule line ' + (i + 1) + ': the time "' + s.at + '" could not be read');
    if (def.swap && s.auto !== false && +s.code.slice(-1) !== (PJ.ticket ? 2 : 1) && cfg.schedule.some(x => x !== s && !x.off && x.code.slice(0, -1) === s.code.slice(0, -1))) return;
    const shot = def.spot === 'panel' || def.spot === 'chat';
    const to = shot ? null : s.until != null ? secs(s.until) : s.for != null ? at + secs(s.for) : CLOSE();
    const stay = shot ? (secs(s.stay) || secs(s.for) || (s.until != null ? Math.max(4, secs(s.until) - at) : null)) : null;
    plan.push({ ...s, ...(stay ? { stay } : {}), i, at, to: to == null ? Infinity : to, spot: def.spot, shot });
  });
  plan.sort((a, b) => a.at - b.at || a.i - b.i);
}
const queueHas = spot => plan.some(s => s.spot === spot && T != null && s.at <= T && T < s.to);
const replay = () => { const r = cfg.replay; return typeof r === 'function' ? !!guard(r, 'replay') : !!r; };
const allowed = c => !(bought && SELLS(c)) && !(replay() && TIMED(c));
function nextPanel() {
  if (live.panel || !queue.length) return;
  const q = queue.shift();
  const maxAge = Math.max(cfg.panelWait || 25, q.stay || 0);
  if (T != null && q.at != null && (T - q.at > maxAge || T < q.at - 2)) return nextPanel();
  const elapsed = (T != null && q.at != null && T > q.at) ? (T - q.at) : 0;
  const remStay = q.stay ? Math.max(4, q.stay - elapsed) : q.stay;
  show(q.code, { item: q, stay: remStay, quiet: (cfg.motion === 'always' ? false : D.hidden), silentSfx: elapsed > 5 });
}

function syncDynamicAttendeeName() {
  // Automatically pick up attendee first name if #zm-app or EverWebinar populates it after boot!
  if (TKN.name) return;
  const cand = cleanName(me());
  if (cand && cand !== TKN.name) {
    cfg.attendee = { ...(cfg.attendee || {}), firstName: cand };
    applySettings(cfg, base);
    Object.values(live).forEach(p => {
      if (p.spot === 'panel' && performance.now() - p.born < 4500) return;
      if (performance.now() - p.born > 4500) p.still = true;
      guard(() => build(p), p.code);
    });
  }
}

function step() {
  if (dead) return;
  syncDynamicAttendeeName();
  checkEndOfWorkshopRedirect();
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
  if (prevT != null && t < prevT - 1.5) {
    for (let qi = queue.length - 1; qi >= 0; qi--) {
      if (queue[qi].at != null && queue[qi].at > t + 1) queue.splice(qi, 1);
    }
    for (const k of [...firedShots]) {
      const [atStr, durStr] = (k.split('@')[1] || '').split(':');
      const atVal = parseFloat(atStr), durVal = parseFloat(durStr) || 20;
      if (isFinite(atVal) && atVal + durVal > t - 0.5) firedShots.delete(k);
    }
  }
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
  if (jump && queue.length) {
    for (let qi = queue.length - 1; qi >= 0; qi--) {
      const qa = queue[qi].at, qs = queue[qi].stay || 20;
      if (qa != null && (t >= qa + qs - 0.5 || t < qa - 2)) queue.splice(qi, 1);
    }
  }
  if (live.panel && live.panel.bornT == null) {
    live.panel.bornT = live.panel.explicitAt != null ? live.panel.explicitAt : t;
  }
  if (live.panel && live.panel.bornT != null && (t >= live.panel.bornT + live.panel.stay + (jump ? 0.2 : 0.75) || t < live.panel.bornT - 3)) {
    drop('panel', 'done', jump);
  }

  if (!planPaused) {
    ['tag', 'button', 'above', 'below', 'offer', 'pin', 'dm'].forEach(spot => {
      const s = plan.filter(x => x.spot === spot && x.at <= t && t < x.to && allowed(x.code)).pop();
      const p = live[spot];
      if (p && p.manual) {
        const tagBlockedByPlan = !!(p.item && p.item._fromTags && s && (s.code !== p.code || String(s.text || '') !== String(p.item.text || '')));
        if (!tagBlockedByPlan && t < p.manual) {
          // Allow a scheduled TOP-RIGHT-DEADLINE-* card to supersede a plain sticky/host message on 'pin'!
          if (!(spot === 'pin' && p.code === 'TOP-RIGHT-MESSAGE-1' && s && s.code !== 'TOP-RIGHT-MESSAGE-1')) return;
        } else if (!s && !tagBlockedByPlan) {
          drop(spot, 'manual-done');
          return;
        }
      }
      if (s && (!p || p.item !== s)) {
        if (s._no === s.at && !jump) return;
        if (!show(s.code, { item: s, at: s.at, quiet: (cfg.motion === 'always' ? false : D.hidden), silentSfx: t - s.at > 8 })) s._no = s.at;
      } else if (!s && p && !p.manual) {
        drop(spot, 'time');
      }
    });

    plan.forEach(s => {
      if (!s.shot || !allowed(s.code)) return;
      const dur = s.stay || 20;
      const key = 'p' + s.code + '@' + s.at + ':' + dur;
      const win = Math.max(4, dur - 1.5);
      if (s.at <= t && t - s.at < win && !firedShots.has(key)) {
        firedShots.add(key);
        const elapsed = Math.max(0, t - s.at);
        const remStay = Math.max(3, dur - elapsed);
        const qItem = { ...s, stay: remStay };
        live.panel ? queue.push(qItem) : show(s.code, { item: s, stay: remStay, at: s.at, quiet: (cfg.motion === 'always' ? false : D.hidden), silentSfx: elapsed > 5 });
      }
    });
  }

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
let inBpSync = false;
function reconcileBreakpointModeSync() {
  if (inBpSync) return;
  inBpSync = true;
  zmStageState.resizing = true;
  if (D.documentElement) D.documentElement.classList.remove('rk-bglide');
  syncZmDesktopStage({ instant: true });
  Object.values(live).forEach(p => guard(() => { place(p.hn); relayout(p); }, 'bp-sync'));
  zmStageState.resizing = false;
  syncZmDesktopStage({ instant: true });
  lastSzSig = getViewportStageSig();
  inBpSync = false;
}
function tickLiveClocks() {
  if (dead || D.hidden) return;
  if (D.documentElement && D.documentElement.classList.contains('rk-dsk-dock') !== isZmDesktopStage()) {
    reconcileBreakpointModeSync();
  }
  const keys = Object.keys(live);
  if (!keys.length) return;
  for (let i = 0; i < keys.length; i++) {
    const p = live[keys[i]];
    if (!p) continue;
    const sSec = Math.max(0, Math.floor(pieceLeft(p)) | 0);
    if (p._lastClkSec === sSec) continue;
    p._lastClkSec = sSec;
    const stg = (p.spot === 'button' && hasZm() && !phone()) ? ensureZmTopBtnHost().firstElementChild : stage(p.hn);
    clocks(stg, p);
  }
}
function beat() {
  clearTimeout(tickId);
  if (dead) return;
  guard(step, 'schedule');
  guard(watch, 'room watch');
  tickId = setTimeout(beat, D.hidden ? 1000 : 1000 - (Date.now() % 1000) || 1000);
}
W.__RK_BG_BEAT = () => { if (!dead && D.hidden) beat(); };

/* ---------- the room changes under us ---------- */
let rz = 0; const sizes = {};
function watch() {
  video();
  if (css && css.ready && !dead && D.body && !isCssApplied()) {
    injectInlineCssFallback(base + 'room-kit.css?v=' + VERSION).then(ok => {
      if (ok && !dead) {
        Object.values(live).forEach(p => { p.still = true; guard(() => build(p), p.code); });
        onSize();
      }
    });
  }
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
  const hEl = hosts[p.hn];
  if (performance.now() - p.born > 6800 && !p.still && !OWNOF(p.code)) {
    p.still = true;
    if (hEl) {
      hEl.classList.add('rk-still');
      const shHost = [...hEl.querySelectorAll('*')].find(x => x.shadowRoot);
      if (shHost && shHost.shadowRoot) {
        const wEl = shHost.shadowRoot.getElementById('w');
        if (wEl) wEl.classList.add('still');
      }
    }
  }
  const isColCard = /^(offer|pin|dm)$/.test(p.hn);
  const rawColW = isColCard && hEl && hEl.parentNode ? (hEl.parentNode.clientWidth > 500 ? 376 : hEl.parentNode.clientWidth) : z.w;
  const curInnerW = Math.round(Math.max(160, (rawColW - (isColCard ? (z.m ? 24 : 28) : (z.m ? 22 : 20)) - (p.code === 'OFFER-CARD-2' ? 6 : 0)) * n3CardScale(p.code, z.m)));
  const isN3 = !!(hEl && hEl.querySelector('.n3'));
  const isPlusCard = !!(PIECES[p.code] && (PIECES[p.code].np || OWNOF(p.code)));
  if (z.m !== was || ((isN3 || isPlusCard) && isColCard && Math.abs((p._builtW || 0) - curInnerW) > 18)) {
    if (z.m !== was || performance.now() - p.born > 2600) p.still = true;
    const t0 = p.born;
    guard(() => build(p), p.code);
    if (p.spot === 'panel') {
      p.timers.push(setTimeout(() => alive(p) && drop('panel', 'done'), Math.max(1500, p.stay * 1000 - (performance.now() - t0))));
    }
  } else {
    refit(p);
  }
}
let lastSzSig = '';
const getViewportStageSig = () => {
  const st = D.getElementById('zm-stage');
  return `${W.innerWidth}x${W.innerHeight}@${W.devicePixelRatio || 1}:${isZmDesktopStage() ? 1 : 0}:${st ? st.clientWidth + 'x' + st.clientHeight : ''}`;
};
const onSize = () => {
  const curSig = getViewportStageSig();
  const changed = curSig !== lastSzSig;
  lastSzSig = curSig;
  if (changed) {
    if (D.documentElement) D.documentElement.classList.remove('rk-bglide');
    syncZmDesktopStage({ instant: true });
  }
  cancelAnimationFrame(rz);
  rz = requestAnimationFrame(() => {
    const preSig = getViewportStageSig();
    const rafChanged = changed || preSig !== lastSzSig;
    if (rafChanged) {
      zmStageState.resizing = true;
      if (D.documentElement) D.documentElement.classList.remove('rk-bglide');
      syncZmDesktopStage({ instant: true });
    }
    Object.values(live).forEach(p => guard(() => { place(p.hn); relayout(p); }, 'resize'));
    zmStageState.resizing = false;
    Object.keys(sizes).forEach(k => delete sizes[k]);
    lastSzSig = getViewportStageSig();
    if (rafChanged || !D.documentElement || !D.documentElement.classList.contains('rk-bglide')) {
      notifyZmLayout({ instant: rafChanged });
    }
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
  // Cooldown & recent-offer-click protection ONLY apply to passive top-of-viewport mouseout — NEVER to clicking the Leave button!
  if (!isBtn) {
    if (Date.now() < exitState.next) return false;
    if (W.__ZM_CTA_CLICKED_AT && Date.now() - W.__ZM_CTA_CLICKED_AT < 60000) return false;
  }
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
  let lastMx = -1, lastMy = -1, lastMt = 0, prevMx = -1, prevMy = -1, lastCtaHoverAt = 0, exitHoverTimer = 0;
  const cancelPendingMouseExit = () => { if (exitHoverTimer) { clearTimeout(exitHoverTimer); exitHoverTimer = 0; } };
  D.addEventListener('mousemove', e => {
    cancelPendingMouseExit();
    const now = Date.now();
    if (now - lastMt > 45) { prevMx = lastMx; prevMy = lastMy; lastMt = now; }
    lastMx = e.clientX; lastMy = e.clientY;
    const t = e.target && e.target.closest ? e.target : null;
    const sideEl = ANCHOR.side();
    const inActiveTopBar = !!(t && t.closest('#zm-top') && (live.button || live.tag));
    if (inActiveTopBar || (t && t.closest('.rk, #zm-side, #zm-oc-w, [data-rk="top-btn"], [data-rk="top"], [data-rk="above"]')) || (sideEl && e.clientX >= sideEl.getBoundingClientRect().left - 96)) {
      lastCtaHoverAt = now;
    }
  }, { passive: true });
  D.addEventListener('mouseenter', cancelPendingMouseExit, { passive: true });
  D.documentElement.addEventListener('mouseenter', cancelPendingMouseExit, { passive: true });
  D.documentElement.addEventListener('mouseleave', e => {
    cancelPendingMouseExit();
    if (e.relatedTarget || e.toElement) return;
    // 1) Must genuinely exit above the top edge of the browser viewport (y <= 0), NEVER inside the 0..48px top bar!
    if (typeof e.clientY !== 'number' || e.clientY > 0) return;
    if (W.__ZM_CTA_CLICKED_AT && Date.now() - W.__ZM_CTA_CLICKED_AT < 60000) return;
    // 2) Never trigger over or approaching the right-hand Q&A / Offer / LINK FOR {NAME} column (#zm-side) or top-right stage CTA!
    const sideEl = ANCHOR.side();
    const sideRect = sideEl ? sideEl.getBoundingClientRect() : null;
    const sideLeft = (sideRect && sideRect.width > 0) ? sideRect.left : (W.innerWidth - 380);
    if (e.clientX < 24 || e.clientX >= sideLeft - 120) return;
    // 3) Never trigger above or near top-bar GET STARTED NOW button (+/-96px), top tag, ON AIR pill, session info icon (#zm-shld), or stage banner CTA!
    const topBtnTargets = D.querySelectorAll('[data-rk="top-btn"]:not([hidden]), .rk-topbtn:not([hidden])');
    for (let bi = 0; bi < topBtnTargets.length; bi++) {
      const br = topBtnTargets[bi].getBoundingClientRect();
      if (br.width > 0 && e.clientX >= br.left - 96 && e.clientX <= br.right + 96) return;
    }
    const topTargets = D.querySelectorAll('[data-rk="top"]:not([hidden]), #zm-onair, #zm-shld, #zm-info, [data-rk="above"]:not([hidden]) .rk-stage > *, [data-rk="above"]:not([hidden]) a.fb, [data-rk="above"]:not([hidden]) a.B, [data-rk="above"]:not([hidden]) a.spl');
    for (let ti = 0; ti < topTargets.length; ti++) {
      const r = topTargets[ti].getBoundingClientRect();
      if (r.width > 0 && e.clientX >= r.left - 48 && e.clientX <= r.right + 48) return;
    }
    // 4) Never trigger if user recently hovered a CTA / top bar / right column or was moving diagonally rightward toward top-right!
    const now = Date.now();
    if (now - lastCtaHoverAt < 2500) return;
    if (prevMy > 0) {
      const dx = e.clientX - prevMx, dy = e.clientY - prevMy;
      if (dy >= -3) return;
      if (dx > 18 && dx > Math.abs(dy) * 0.65) return;
    }
    // 5) 260ms out-of-viewport dwell confirmation so grazing y=0 while reaching for a top button never blocks a click!
    exitHoverTimer = setTimeout(() => {
      exitHoverTimer = 0;
      tryExit('mouse');
    }, 260);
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
      if (!e.isTrusted && hosts.exit && !hosts.exit.contains(e.target) && D.getElementById('zm-app') && !D.getElementById('zm-app').contains(e.target)) return;
      const bx = hosts.exit && hosts.exit.querySelector('.bx');
      if (bx && !bx.contains(e.target)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        exitAnswer('keep');
        return;
      }
    }
    const a = (e.composedPath ? e.composedPath() : [e.target]).find(x => x && x.tagName === 'A' && x.dataset && x.dataset.rkCode);
    if (a && a.getAttribute('href') !== '#') {
      cancelPendingMouseExit();
      W.__ZM_CTA_CLICKED_AT = Date.now();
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
      cancelPendingMouseExit();
      W.__ZM_CTA_CLICKED_AT = Date.now();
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
    if (D.hidden) {
      syncZmDesktopStage({ instant: true });
      return;
    }
    syncZmDesktopStage({ instant: true });
    beat();
    setTimeout(() => {
      const s = away.shift();
      if (s && T != null && T - s.at < 600 && allowed(s.code)) live.panel ? queue.push(s) : show(s.code, { item: s });
      else nextPanel();
    }, 700);
  });
  watchDprChanges();
  const dMql = getDskStageMql();
  if (dMql) {
    if (dMql.addEventListener) dMql.addEventListener('change', onSize);
    else if (dMql.addListener) dMql.addListener(onSize);
  }
  if (D.body && W.MutationObserver) {
    let lastBodyDock = isZmDesktopStage();
    new MutationObserver(() => {
      const curDock = isZmDesktopStage();
      if (curDock !== lastBodyDock) {
        lastBodyDock = curDock;
        syncZmDesktopStage({ instant: true });
      }
    }).observe(D.body, { attributes: true, attributeFilter: ['class'] });
  }
  D.addEventListener('fullscreenchange', onSize);
  D.addEventListener('webkitfullscreenchange', onSize);
  W.addEventListener('resize', onSize);
  W.addEventListener('orientationchange', onSize);
  if (W.visualViewport) W.visualViewport.addEventListener('resize', onSize);
  if (W.ResizeObserver) {
    const r = new ResizeObserver(onSize), seen = new Set();
    listen.obs = () => [D.documentElement, ANCHOR.side(), ANCHOR.main(), ANCHOR.stage()].forEach(e => { if (e && !seen.has(e)) { seen.add(e); r.observe(e); } });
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
function loadAllRkFonts() {
  if (!D.fonts || !D.fonts.load) return Promise.resolve(true);
  return Promise.all(['900 40px RKArchivo', '700 16px RKInter', '20px RKSeg7'].map(f => D.fonts.load(f)))
    .then(() => true)
    .catch(() => false);
}

function loadCss(u) {
  let okRef, verifying = false, watchdogId = 0;
  const ready = new Promise(ok => { okRef = ok; });
  const finishReady = () => {
    if (ready.ready) return;
    if (watchdogId) { clearTimeout(watchdogId); watchdogId = 0; }
    let settled = false;
    const allLoaded = loadAllRkFonts();
    Promise.race([allLoaded, new Promise(r => setTimeout(() => r(false), 1400))]).then(fastOk => {
      settled = true;
      ready.ready = true;
      if (okRef) okRef();
      if (!fastOk) {
        allLoaded.then(() => {
          if (dead) return;
          Object.values(live).forEach(p => {
            if (p.spot === 'panel' && performance.now() - p.born < 4500) return;
            if (PIECES[p.code] && PIECES[p.code].np) {
              if (performance.now() - p.born > 4500) p.still = true;
              guard(() => build(p), p.code);
            }
          });
          onSize();
        });
      }
    });
    if (!settled && D.fonts && typeof D.fonts.check === 'function' && D.fonts.check('900 40px RKArchivo') && D.fonts.check('20px RKSeg7')) {
      ready.ready = true;
      if (okRef) okRef();
    }
  };
  const verifyOrHeal = (allowFailDead) => {
    if (ready.ready) return;
    if (isCssApplied()) {
      dead = false;
      finishReady();
      return;
    }
    if (!D.body) {
      D.addEventListener('DOMContentLoaded', () => verifyOrHeal(allowFailDead), { once: true });
      return;
    }
    if (verifying) return;
    verifying = true;
    injectInlineCssFallback(u).then(ok => {
      verifying = false;
      if (ok || isCssApplied()) {
        dead = false;
        finishReady();
      } else if (allowFailDead && !ready.ready) {
        dead = true;
        once('style sheet did not load. The room is left as it was.');
      }
    });
  };
  const inline = D.getElementById('rk-inline-css');
  if (inline && isCssApplied()) {
    finishReady();
    return ready;
  }
  if (isCssApplied()) {
    finishReady();
    return ready;
  }
  watchdogId = setTimeout(() => {
    watchdogId = 0;
    if (!ready.ready && !isCssApplied()) verifyOrHeal(false);
  }, 2200);
  const existing = [...D.querySelectorAll('link[rel="stylesheet"]')].find(l => (l.getAttribute('href') || '').includes('room-kit.css'));
  const existingMatchesBase = existing && (!base || (existing.href || '').startsWith(base) || (backupBase && (existing.href || '').startsWith(backupBase)));
  if (existing && (existing.sheet || (existingMatchesBase && !existing._rkDead))) {
    if (existing.sheet) {
      verifyOrHeal(false);
      return ready;
    }
    if (D.head && existing.parentNode && existing.parentNode !== D.head) {
      try { D.head.appendChild(existing); } catch (_) {}
    }
    const onExLoad = () => verifyOrHeal(true);
    const onExErr = () => {
      if (backupBase && !existing._rkAlt) {
        existing._rkAlt = 1;
        if (!(existing.href || '').startsWith(backupBase)) {
          existing.href = backupBase + 'room-kit.css?v=' + VERSION;
        }
        existing.addEventListener('load', onExLoad, { once: true });
        existing.addEventListener('error', () => verifyOrHeal(true), { once: true });
        return;
      }
      verifyOrHeal(true);
    };
    existing.addEventListener('load', onExLoad, { once: true });
    existing.addEventListener('error', onExErr, { once: true });
    if (existing.sheet || isCssApplied()) verifyOrHeal(false);
    return ready;
  }
  const tCss0 = performance.now();
  const l = D.createElement('link');
  l.rel = 'stylesheet';
  l.href = u;
  l.onload = () => {
    if (performance.now() - tCss0 > 5500) slow = true;
    verifyOrHeal(true);
  };
  l.onerror = () => {
    if (backupBase && base && u.startsWith(base) && !l._rkAlt) {
      l._rkAlt = 1;
      l.href = backupBase + u.slice(base.length);
      return;
    }
    verifyOrHeal(true);
  };
  (D.head || D.documentElement).appendChild(l);
  return ready;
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

const computeStill = () => cfg.motion === false || /[?&]rk_motion=off\b/i.test(W.location.search || '') || !!(cfg.motion === 'os' && W.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches);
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
    zmStageState.bootAt = performance.now();
    guard(() => {
      cfg = { ...DEF, ...c };
      for (const k in DEF) cfg[k] = { ...DEF[k], ...(c[k] || {}) };
      const a = cfg.attendee.firstName;
      cfg.attendee = { ...cfg.attendee, firstName: cleanName(typeof a === 'function' ? guard(a, 'attendee.firstName') : a) || cleanName(me()) };
      const cfgAssets = (cfg.assets != null && cfg.assets !== '') ? (cfg.assets.replace(/\/?$/, '/')) : '';
      const failoverUsed = !!(scriptBase && cfgAssets && /^https?:\/\//i.test(scriptBase) && !scriptBase.startsWith(cfgAssets));
      base = failoverUsed ? scriptBase : (cfgAssets || base || '');
      if (base && !/\/$/.test(base)) base += '/';
      backupBase = cfg.backupAssets || (failoverUsed ? cfgAssets : (base.includes('cdn.jsdelivr.net/gh/amplifydig/ew-room-kit-cdn') ? 'https://amplifydig.github.io/ew-room-kit-cdn/' : ''));
      if (backupBase && !/\/$/.test(backupBase)) backupBase += '/';
      applySettings(cfg, base);
      still = computeStill();
      const n = navigator.connection;
      const syncConn = () => { if (n) slow = !!(n.saveData || /2g|slow-2g/.test(n.effectiveType || '')); };
      syncConn();
      if (n && n.addEventListener) n.addEventListener('change', syncConn);
      // Load critical room-kit.css + fonts FIRST before warming 1.7MB of images/WAVs so 2G/3G/LTE connections reach first paint in <2s without head-of-line bandwidth blocking!
      css = loadCss(base + 'room-kit.css?v=' + VERSION);
      const startWarm = () => {
        if (dead) return;
        warmCoreImages();
        if (slow) setTimeout(warmSfx, 1500);
        else warmSfx();
      };
      if (css.ready) startWarm(); else css.then(startWarm);
      W.addEventListener('online', () => {
        if (dead) return;
        warmCoreImages();
        warmSfx();
        pull();
        Object.values(live).forEach(p => { p.still = true; guard(() => build(p), p.code); });
      });
      W.addEventListener('pageshow', e => {
        if (e && e.persisted && !dead) { beat(); onSize(); }
      });
      readPlan();
      listen();
      const go = () => { chatWatch(); listen.obs && listen.obs(); };
      go();
      let q = 0;
      new MutationObserver(muts => {
        if (q) return;
        for (let i = 0; i < muts.length; i++) {
          const t = muts[i].target;
          const elT = t && (t.nodeType === 1 ? t : t.parentElement);
          if (!elT || !elT.closest || !elT.closest('.rk')) {
            q = setTimeout(() => { q = 0; guard(go, 'room watch'); }, 500);
            break;
          }
        }
      }).observe(D.body, { childList: true, subtree: true });
      setTimeout(() => {
        if (!dead) [
          PJ.ticket ? 'TOP-TAG-STAY-2' : 'TOP-TAG-STAY-1',
          PJ.ticket ? 'RIGHT-PANEL-STAY-2' : 'RIGHT-PANEL-STAY-1',
          'RIGHT-PANEL-WELCOME-1',
          'RIGHT-PANEL-GUARANTEE-1',
          'RIGHT-PANEL-BONUS-1',
          'RIGHT-PANEL-BONUS-2',
          'RIGHT-PANEL-BONUS-3',
          'RIGHT-PANEL-BONUS-4',
          'RIGHT-PANEL-BONUS-5',
          'RIGHT-PANEL-BONUS-6',
          'RIGHT-PANEL-OPEN-1',
          'RIGHT-PANEL-SPOTS-1',
          'RIGHT-PANEL-DISCOUNT-1',
          'RIGHT-PANEL-JOIN-1',
          'RIGHT-PANEL-NEW-MEMBERS-1',
          'RIGHT-PANEL-NEW-MEMBERS-2',
          'RIGHT-PANEL-DEADLINE-3',
          'RIGHT-PANEL-SPOTS-2',
          'BELOW-BANNER-DEADLINE-1'
        ].forEach(preload);
      }, 1800);
      if (!fastClkId) fastClkId = setInterval(() => guard(tickLiveClocks, 'clocks'), 50);
      if (css.ready) { syncZmDesktopStage({ instant: true }); beat(); }
      else css.then(() => { syncZmDesktopStage({ instant: true }); beat(); });
      const qs = W.location.search || '';
      const qSyncM = /[?&]rk_sync=([^&#]+)/i.exec(qs);
      const qFireM = /[?&]rk_fire=([^&#]+)/i.exec(qs);
      if (qSyncM || qFireM) {
        const runUrlQa = () => {
          if (dead) return;
          if (qSyncM) RoomKit.sync(decodeURIComponent(qSyncM[1]));
          if (qFireM) {
            RoomKit.hide();
            decodeURIComponent(qFireM[1]).split(',').map(s => s.trim()).filter(Boolean).forEach(c => RoomKit.fire(/:\d+$/.test(c) ? '[' + c.replace(/:(\d+)$/, ' #$1') + ']' : c, { stay: 600, now: true }));
          }
        };
        if (css.ready) setTimeout(runUrlQa, 450); else css.then(() => setTimeout(runUrlQa, 450));
      }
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
    const curClk = clock();
    if (curClk != null) T = curClk;
    else if (T == null) T = 0;
    const genAtFire = hideGen;
    const go = () => {
      if (hideGen !== genAtFire) return false;
      if (d.spot === 'exit') return show(code, { item: o });
      if (d.spot === 'panel') {
        if (live.panel && !o.now) { queue.push({ code, at: clock() ?? T, ...o }); return true; }
        return show(code, { item: o, stay: secs(o.stay) || secs(o.for) });
      }
      const sDur = secs(o.stay) || secs(o.for) || 30;
      const ok = show(code, { item: o, stay: sDur, fromNative: o._fromTags === true });
      const wLast = ok && !live[d.spot] && waitingSide.length ? waitingSide[waitingSide.length - 1] : null;
      if (wLast && wLast.spot === d.spot && wLast.code === code) {
        const f0 = wLast.f;
        wLast.f = () => {
          const ok2 = f0();
          if (ok2 && live[d.spot]) {
            const p = live[d.spot], curNow = clock() ?? T;
            p.manual = o.until != null ? secs(o.until) : (curNow + sDur);
            if (clock() == null && isFinite(sDur)) p.timers.push(setTimeout(() => alive(p) && drop(p.spot, 'done'), Math.min(sDur, 2e6) * 1000));
          }
          return ok2;
        };
        return ok;
      }
      if (ok && live[d.spot]) {
        live[d.spot].manual = o.until != null ? secs(o.until) : (T + sDur);
        const p = live[d.spot];
        if (clock() == null && isFinite(sDur)) p.timers.push(setTimeout(() => alive(p) && drop(p.spot, 'done'), Math.min(sDur, 2e6) * 1000));
      }
      return ok;
    };
    if (!css.ready) { css.then(go); return true; }
    return go();
  },
  hide(x) {
    const s = PIECES[x] ? PIECES[x].spot : x;
    if (s) {
      if (!PIECES[x] || !live[s]) {
        for (let wi = waitingSide.length - 1; wi >= 0; wi--) {
          if (waitingSide[wi].code === x || waitingSide[wi].spot === x) waitingSide.splice(wi, 1);
        }
      }
      if (PIECES[x] && live[s] && live[s].code !== x) return;
      drop(s, 'hidden', true);
    } else {
      hideGen++;
      planPaused = true;
      queue.length = 0;
      waitingSide.length = 0;
      Object.keys(live).forEach(k => drop(k, 'hidden', true));
      if (hosts.offer) { hosts.offer._busy = 0; clearTimeout(hosts.offer._t); }
    }
  },
  sync(sec) {
    planPaused = false;
    resetClockPll();
    Object.values(live).forEach(p => { p._lastClkSec = -1; });
    const target = sec == null ? null : secs(sec);
    syncAt = target == null ? null : [target, Date.now()];
    const checkT = target != null ? target : clock();
    if (checkT != null) {
      for (let qi = queue.length - 1; qi >= 0; qi--) {
        if (queue[qi].at != null && (queue[qi].at > checkT + 1 || checkT - queue[qi].at > 30)) queue.splice(qi, 1);
      }
      if (live.panel && live.panel.bornT != null && (checkT < live.panel.bornT - 1.5 || checkT >= live.panel.bornT + live.panel.stay + 0.5)) {
        drop('panel', 'sync', true);
      }
      for (const k of [...firedShots]) {
        const [atStr, durStr] = (k.split('@')[1] || '').split(':');
        const atVal = parseFloat(atStr), durVal = parseFloat(durStr) || 20;
        if (isFinite(atVal) && atVal + durVal > checkT - 0.5) firedShots.delete(k);
      }
    } else {
      queue.length = 0;
      firedShots.clear();
    }
    const c = CLOSE();
    if (target == null || c == null || target < c) {
      closedLatched = false;
      step.closed = 0;
    }
    guard(step, 'schedule');
  },
  hasPlanMatch(code, opts = {}) {
    if (planPaused || !plan.length) return false;
    let rawC = String(code || '').toUpperCase();
    let c = rawC;
    const def = PIECES[c];
    if (def && def.swap) c = c.slice(0, -1) + (PJ.ticket ? 2 : 1);
    const noStayTag = !!(cfg.id === 'tjr-profit-sniper' || (((cfg.offer || {}).gift || {}).noStayTag));
    if (noStayTag && /^TOP-TAG-STAY-[12]$/.test(rawC)) return true;
    if (Array.isArray(cfg.schedule) && cfg.schedule.some(x => x && x.off && (x.code === rawC || x.code === c)) && !plan.some(x => x.code === c)) return true;
    const matching = plan.filter(x => x.code === c);
    if (!matching.length) return false;
    // When a room has an authoritative schedule (plan), plan owns 100% of scheduled codes at exact <video>.currentTime.
    // Never allow EverWebinar's delayed/catch-up chat or sticky dumps (with sender prefixes like "TJR: ", after tab switches,
    // Join-Audio waits, or buffering) to re-fire scheduled panels, banners, offers, DMs, or messages out of order!
    return true;
  },
  isPlanActive(code) {
    if (planPaused || !plan.length) return false;
    const cur = clock() ?? T;
    if (cur == null) return false;
    let c = String(code || '').toUpperCase();
    const def = PIECES[c];
    if (def && def.swap) c = c.slice(0, -1) + (PJ.ticket ? 2 : 1);
    return plan.some(x => x.code === c && !x.shot && cur >= x.at - 0.5 && cur < x.to);
  },
  isPastOpen() {
    const o = OPEN(), cur = clock() ?? T;
    return o != null && cur != null && cur >= o;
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
  settings: () => cfg || {},
  now: () => ({
    time: T,
    left: left(),
    showing: Object.fromEntries(Object.entries(live).filter(([, p]) => !(hosts[p.hn] && hosts[p.hn]._aside)).map(([k, p]) => [k, p.code])),
    aside: Object.fromEntries(Object.entries(live).filter(([, p]) => !!(hosts[p.hn] && hosts[p.hn]._aside)).map(([k, p]) => [k, p.code]))
  }),
  activeVideos: () => activePanelVideos.filter(v => v.isConnected).length,
  destroy() {
    clearZmDesktopDock();
    Object.keys(live).forEach(s => drop(s, 'off', true));
    releasePanelVideos();
    dead = true;
    endRedirFired = false;
    W.__RK_REDIRECTING = false;
    clearTimeout(tickId);
    if (fastClkId) { clearInterval(fastClkId); fastClkId = 0; }
    resetClockPll();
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
          const b = band(n, true);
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
{ const s = D.currentScript; if (s && s.src) { scriptBase = s.src.replace(/[?#].*$/, '').replace(/[^/]*$/, ''); base = scriptBase; } }
W.RoomKit = RoomKit;
if (W.ROOM_KIT_SETTINGS) RoomKit.init(W.ROOM_KIT_SETTINGS);

  return { RoomKit };
})();
