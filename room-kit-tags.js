/* ROOM KIT TAG READER (3.2.0 Hardened Edition)
   Reads the [CODE timer hold] tags typed in EverWebinar and shows the matching piece.
   Load it after room-kit.min.js. Uses window.ROOM_KIT_TAGS (all optional):
     chatRow : one chat line           (default 'ul.chat_list > li')
     sticky  : the box of one sticky message
     offer   : the box of one product offer
   [CODE]            shows until EverWebinar takes it down (sticky messages and offers)
   [CODE 15]         timer at 15 minutes    [CODE 04:30] exact    [CODE 1:35:00] hours too
   [CODE 30s]        stays 30 seconds       [CODE 15 60s] timer and stay
   [CODE #33]        a number of spots, for the spots pieces */
(() => {
  'use strict';
  const W = window, D = document;
  if (W.__RK_TAGS_BOOTED) return;
  W.__RK_TAGS_BOOTED = 1;
  const O = Object.assign({ chatRow: 'ul.chat_list > li', sticky: '', offer: '', settle: 4000 }, W.ROOM_KIT_TAGS || {});
  const ZW = /[\u200B-\u200D\uFEFF]/g;
  const RE = /\[\s*([A-Za-z]+(?:-[A-Za-z]+)*-\d+)(?:\s+#(\d+))?(?:\s+(\d+(?::\d{2}){0,2}))?(?:\s+(\d+)s)?\s*\]/, HOLD = { panel: 30, dm: 90, card: 48 };
  const K = () => W.RoomKit, S = () => W.ROOM_KIT_SETTINGS || {}, born = Date.now(), held = new Map(), done = new WeakSet(), log = [];
  const sec = v => { const p = String(v).split(':').map(Number); return p.length === 1 ? p[0] * 60 : p.reduce((a, b) => a * 60 + b, 0); };
  const time = v => { const p = String(v || '').split(':').map(Number); return p.reduce((a, b) => a * 60 + b, 0); };
  const st = D.createElement('style'); st.textContent = '.rkt-off{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip-path:inset(50%)!important;opacity:0!important;pointer-events:none!important;margin:0!important;padding:0!important;border:0!important}'; (D.head || D.documentElement).append(st);

  let synced = 0;
  function syncCloseAt() {
    const e = W.ampxCloseAt;
    if (!e) return;
    const q = K().now(), c = q.time != null && q.left > 0 ? q.time + q.left : time((S().clock || {}).close);
    const at = e instanceof Date ? +e : typeof e === 'number' ? (e < 1e12 ? e * 1000 : e) : Date.parse(e);
    if (at > Date.now()) { K().sync(c - (at - Date.now()) / 1000); synced = 1; }
  }
  function box(n, code) {
    const e = n.parentElement, own = [O.chatRow, O.sticky, O.offer].filter(Boolean).map(s => e.closest(s)).find(Boolean); if (own) return own;
    const offer = /^OFFER/.test(code), len = n.data.length; let b = e;
    for (let i = 0; i < 6; i++) { const p = b.parentElement; if (!p || p === D.body || p.querySelector('video,ul.chat_list,iframe')) break; if (offer ? b.querySelector('a,button') : p.textContent.trim().length > len + 40) break; b = p; }
    return b;
  }
  const words = (el, n) => {
    const raw = ((n.parentElement && (n.parentElement.innerText || n.parentElement.textContent)) || n.data).replace(ZW, '');
    const t = raw.includes('[') ? raw : n.data.replace(ZW, '');
    return t.replace(RE, '').replace(/[ \t]+/g, ' ').replace(/ ?(?=(?:\u2705|\u274C|>>) ?)/g, m => (m ? '\n' : m)).replace(/ (?=\d\) )/g, '\n').trim();
  };
  const stillLive = (el, v) => {
    if (!el.isConnected || !el.textContent.replace(ZW, '').includes(v.full)) return false;
    const hasR = el.getClientRects().length > 0;
    if (hasR) { v.hadRects = true; return true; }
    if (v.hadRects) return !!D.hidden;
    return !el.hidden && el.style.display !== 'none' && getComputedStyle(el).display !== 'none';
  };

  function take(n) {
    const cleanData = n.data.replace(ZW, '');
    const m = cleanData.match(RE); if (!m || !K()) return;
    const full = m[0], code = m[1].toUpperCase(), count = m[2], timer = m[3], hold = m[4];
    if (!K().codes().includes(code)) return;
    const el = box(n, code);
    if (!el || el.closest('.rk') || (done.has(el) && held.get(el) !== undefined && held.get(el).full === full)) {
      if (held.has(el)) held.get(el).goneAt = 0;
      return;
    }
    const chat = !!(O.chatRow && el.matches && el.matches(O.chatRow));
    const fresh = Date.now() - born > O.settle;
    const text = words(el, n);
    const hadRects = !chat && el.getClientRects().length > 0;
    el.classList.add('rkt-off');
    el.setAttribute('aria-hidden', 'true');
    if (done.has(el) && chat) return;
    done.add(el);
    syncCloseAt();
    const planHandled = !!(K().hasPlanMatch && K().hasPlanMatch(code, { count, timer, text }));
    if (chat) {
      if (!fresh || planHandled) return;
      const kind = code.includes('-DM-') ? 'dm' : code.startsWith('RIGHT-PANEL') ? 'panel' : code.startsWith('BOTTOM-RIGHT') ? 'card' : '';
      const pastOpen = !!(K().isPastOpen && K().isPastOpen());
      let staySec = +hold || HOLD[kind] || 45;
      if (pastOpen && (kind === 'card' || code.startsWith('TOP-RIGHT-')) && staySec < 45) staySec = 45;
      fire(code, { stay: staySec, text, count, _fromTags: true, ...(timer != null ? { timer } : {}) });
      return;
    }
    if (planHandled) {
      held.set(el, { full, code, goneAt: 0, hadRects, planHandled: true });
      return;
    }
    // Check if an identical active sticky/offer was briefly unmounted or hidden by Vue (<950ms) so it doesn't re-animate
    for (const [oldEl, oldV] of held.entries()) {
      if (oldEl !== el && oldV.full === full && oldV.goneAt && Date.now() - oldV.goneAt < 950) {
        held.delete(oldEl);
        const prevHeld = held.get(el);
        if (prevHeld && prevHeld.code && prevHeld.code !== code && !prevHeld.planHandled && !(prevHeld.code === 'TOP-BUTTON-1' && K().isPastOpen && K().isPastOpen())) {
          const stillUsed = [...held.entries()].some(([kEl, kV]) => kEl !== el && kV.code === prevHeld.code);
          if (!stillUsed) K().hide(prevHeld.code);
        }
        held.set(el, { full, code, goneAt: 0, hadRects: hadRects || oldV.hadRects });
        return;
      }
    }
    // If this sticky/offer container previously held a DIFFERENT tag code, hide the previous code ONLY if it isn't schedule-managed or persistent TOP-BUTTON-1!
    const prevHeld = held.get(el);
    if (prevHeld && prevHeld.code && prevHeld.code !== code && !prevHeld.planHandled && !(K().isPlanActive && K().isPlanActive(prevHeld.code)) && !(prevHeld.code === 'TOP-BUTTON-1' && K().isPastOpen && K().isPastOpen())) {
      const stillUsed = [...held.entries()].some(([kEl, kV]) => kEl !== el && kV.code === prevHeld.code);
      if (!stillUsed) K().hide(prevHeld.code);
    }
    held.set(el, { full, code, goneAt: 0, hadRects });
    fire(code, { stay: +hold || 86400, text, count, _fromTags: true, ...(timer != null ? { timer } : {}) });
  }
  function fire(code, o) {
    if (!o.text) delete o.text;
    if (!o.count) delete o.count;
    const ok = K().fire(code, o);
    log.push({ code, ok, ...o });
    return ok;
  }
  function scanList(nodes) {
    // If multiple chat RIGHT-PANEL-* tags arrive in the exact same DOM batch (e.g. tab wake-up burst), mark older ones consumed so only the latest panel fires
    const chatPanels = [];
    for (const x of nodes) {
      const pEl = x.parentElement;
      if (!pEl || pEl.closest('.rk,script,style,textarea')) continue;
      const m = x.data.replace(ZW, '').match(RE);
      if (m && m[1].toUpperCase().startsWith('RIGHT-PANEL') && O.chatRow) {
        const cEl = pEl.closest(O.chatRow);
        if (cEl && !done.has(cEl)) chatPanels.push(cEl);
      }
    }
    if (chatPanels.length > 1) {
      for (let i = 0; i < chatPanels.length - 1; i++) {
        chatPanels[i].classList.add('rkt-off');
        chatPanels[i].setAttribute('aria-hidden', 'true');
        done.add(chatPanels[i]);
      }
    }
    nodes.forEach(x => { if (x.parentElement && !x.parentElement.closest('.rk,script,style,textarea')) take(x); });
  }
  function scan(root) {
    if (!root) return;
    if (root.nodeType === 3) return root.data.includes('[') && root.parentElement && !root.parentElement.closest('.rk,script,style,textarea') && take(root);
    if (root.nodeType !== 1 || root.closest('.rk,script,style,textarea')) return;
    const w = D.createTreeWalker(root, 4), l = []; let t;
    while ((t = w.nextNode())) if (t.data.includes('[')) l.push(t);
    scanList(l);
  }
  function ended() {
    const nowMs = Date.now();
    held.forEach((v, el) => {
      if (stillLive(el, v)) { v.goneAt = 0; return; }
      // If element still exists in DOM with empty/different text, it was explicitly cleared or replaced -> drop immediately!
      const textStillThere = el.isConnected && el.textContent.replace(ZW, '').includes(v.full);
      const transient = !el.isConnected || textStillThere;
      if (transient && !v.goneAt) {
        v.goneAt = nowMs;
        setTimeout(ended, 440);
        return;
      }
      if (transient && nowMs - v.goneAt < 420) return;
      held.delete(el);
      done.delete(el);
      el.classList.remove('rkt-off');
      if (v.planHandled || (K().isPlanActive && K().isPlanActive(v.code)) || (v.code === 'TOP-BUTTON-1' && K().isPastOpen && K().isPastOpen())) return;
      const now = K().now().showing;
      const aside = K().now().aside || {};
      if ((Object.values(now).includes(v.code) || Object.values(aside).includes(v.code)) && ![...held.values()].some(x => x.code === v.code)) {
        K().hide(v.code);
      }
    });
  }
  function start() {
    if (!K() || !D.body) return setTimeout(start, 120);
    scan(D.body);
    let q = 0;
    const isOwnUi = t => {
      const e = t && (t.nodeType === 1 ? t : t.parentElement);
      return !!(e && e.closest && e.closest('.rk,#zm-app,script,style,textarea'));
    };
    new MutationObserver(l => {
      const batch = [];
      let extMut = false;
      for (let i = 0; i < l.length; i++) {
        const m = l[i];
        if (isOwnUi(m.target)) continue;
        extMut = true;
        if (m.type === 'characterData') {
          if (m.target.data && m.target.data.includes('[')) batch.push(m.target);
        } else {
          for (let j = 0; j < m.addedNodes.length; j++) {
            const n = m.addedNodes[j];
            if (n.nodeType === 3) { if (n.data && n.data.includes('[')) batch.push(n); }
            else if (n.nodeType === 1 && !n.closest('.rk,#zm-app,script,style,textarea')) {
              const w = D.createTreeWalker(n, 4); let t;
              while ((t = w.nextNode())) if (t.data.includes('[')) batch.push(t);
            }
          }
        }
      }
      if (batch.length) scanList(batch);
      if (extMut && held.size > 0 && !q) q = setTimeout(() => { q = 0; ended(); }, 60);
    }).observe(D.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class', 'style', 'hidden'] });
    W.RoomKitTags = { log, scan: () => scan(D.body), held: () => [...held.values()].map(v => v.full), synced: () => !!synced };
  }
  start();
})();
