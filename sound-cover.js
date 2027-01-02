/* SOUND COVER v3, the sound switch. Sandbox test code. One look for every project.
   Goes over the video ONLY when it is playing on mute because sound could not start by itself. The whole cover is the button.
   SoundCover(videoBox)   Each viewer's own first name fills in by itself. NEVER type a name here.   optional: color, color2, text to change the button, dim: 0 to 1 for the overlay */
window.SoundCover = function (host, o) {
  o = o || {}; var touch = o.touch != null ? o.touch : !!(window.matchMedia && matchMedia('(pointer:coarse)').matches), W = touch ? 'TAP' : 'CLICK', play = o.mode === 'play';
  /* FIRST NAME, per viewer. Same places and same cleanup as the room kit. Not sure = no name, never a wrong one */
  function clean(v) {
    var n = String(v == null ? '' : v).replace(/[\u200b-\u200f\u202a-\u202e\ufeff<>`"]/g, '').trim(); if (!n || /[{}%[\]@\\/]|https?:|www\.|\d/i.test(n)) return '';
    try { n = n.replace(new RegExp('^[^\\p{L}]+', 'u'), '').split(/\s+/)[0].replace(new RegExp("[^\\p{L}\\p{M}'\u2019.-]", 'gu'), ''); } catch (e) { n = n.split(/\s+/)[0].replace(/[^A-Za-z\u00c0-\uffff'.-]/g, ''); }   /* older browsers */
    n = n.replace(/^[.'\u2019-]+|[.'\u2019-]+$/g, '');
    if (Array.from(n).length < 2 || /^(null|undefined|none|test|testing|guest|attendee|friend|you|user|viewer|anonymous|admin|host|moderator|presenter|name|firstname|first_name|someone|unknown|na|n\.?a)$/i.test(n)) return '';
    if (Array.from(n).length > 14 && n.indexOf('-') > 1) n = n.split('-')[0]; return Array.from(n).slice(0, 16).join('').toUpperCase();
  }
  function one(u) { return u ? u.first_name || u.firstName || u.name : ''; }
  function find() {
    var w = window, t = [
      function () { return typeof o.name === 'function' ? o.name() : o.name; },
      function () { return w.RoomKit.settings().attendee.firstName; },
      function () { var m = /[?&](?:ampx_name|first_name|fname|name)=([^&#]+)/i.exec(location.search); return m && decodeURIComponent(m[1].replace(/\+/g, ' ')); },
      function () { var c = w.localConfiguration; return one(c.me || c.attendee || c.user); },
      function () { var a = document.getElementById('app'), x = a.__vue__ ? a.__vue__.$store : a.__vue_app__.config.globalProperties.$store; return one(x.state.user || x.state.attendee); }];
    for (var i = 0; i < t.length; i++) { try { var n = clean(t[i]()); if (n) return n; } catch (e) {} } return '';
  }
  var nm = find(), A = o.color || '#ffe04a', B = o.color2 || '#ffb400', T = o.text || '#120c00', D = o.dim == null ? .52 : o.dim;
  var el = document.createElement('div'); el.className = 'scv'; el.tabIndex = 0; el.setAttribute('role', 'button'); el.setAttribute('aria-label', play ? 'Play the workshop' : 'Your sound is off. Turn the sound on');
  var SPK = '<svg viewBox="0 0 100 100"><path fill="#111" stroke="#111" stroke-width="4" stroke-linejoin="round" d="M14 38v24h16l22 19V19L30 38z"/><g class="x" stroke="#e3152b" stroke-width="11" stroke-linecap="round"><path d="M67 37 91 63M91 37 67 63"/></g><g class="w" fill="none" stroke="#0a9c43" stroke-width="8" stroke-linecap="round"><path d="M65 38c6 7 6 17 0 24"/><path d="M76 27c12 13 12 33 0 46"/></g></svg>';
  var HAND = '<u class="rp"></u><svg class="hd" viewBox="-1 0 26 25"><defs><linearGradient id="scvh" x1="0" y1="0" x2="1" y2="1"><stop offset=".35" stop-color="#fff"/><stop offset="1" stop-color="#d9dde3"/></linearGradient></defs>' +
    '<path fill="url(#scvh)" stroke="#111" stroke-width="1.15" stroke-linejoin="round" d="M6 13.6V3.9a2 2 0 0 1 4 0v5.2a2 2 0 0 1 4 .1v.9a2 2 0 0 1 4 .2v.9a2 2 0 0 1 4 .2V14.6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-6-2.34l-3.7-3.9a1.9 1.9 0 0 1 2.7-2.7z"/>' +
    '<path fill="none" stroke="#111" stroke-width=".95" stroke-linecap="round" d="M10 9.2v3.4M14 10.2v2.6M18 11.2v2M6 13.6v2.2"/><path fill="none" stroke="#b9bfc8" stroke-width=".7" stroke-linecap="round" d="M7.2 4.1c0-.7.4-1.1.9-1.1M10.6 16.2v3M13.3 16.2v3M16 16.2v3"/></svg>';
  var R = 'animation-duration:2.6s!important;animation-iteration-count:infinite!important;animation-timing-function:ease-in-out!important;animation-play-state:running!important;';
  el.innerHTML = '<style>' +
    '.scv{position:absolute;top:0;right:0;bottom:0;left:0;z-index:60;cursor:pointer;display:flex;align-items:center;justify-content:center;touch-action:manipulation;direction:ltr;letter-spacing:normal;text-transform:none;text-indent:0;-webkit-text-size-adjust:100%;text-size-adjust:100%;forced-color-adjust:none;overflow:hidden;outline:0;font-family:RKArchivo,Archivo,Arial,sans-serif;color:#fff;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;background:radial-gradient(75% 80% at 50% 50%,rgba(6,8,12,' + Math.min(1, D + .12) + '),rgba(6,8,12,' + D + '))}.scv *{box-sizing:border-box;letter-spacing:inherit;text-transform:inherit}.scv svg{max-width:none}.scv svg{display:block}' +
    '.scv .in{flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;padding-bottom:calc(var(--u)*3.2)}.scv .in>*+*{margin-top:calc(var(--u)*3.6)}' +
    '.scv .t{font-weight:900;font-stretch:96%;font-size:calc(var(--u)*7.4);line-height:1.04;word-spacing:.06em;text-align:center;white-space:nowrap;text-shadow:0 .04em .25em rgba(0,0,0,.9)}.scv .t b{display:block;font-weight:900;color:' + A + '}' +
    '.scv .sw{position:relative;width:calc(var(--u)*35);height:calc(var(--u)*14.4);border-radius:calc(var(--u)*7.2);background:#d3122a;box-shadow:0 0 0 calc(var(--u)*.6) #fff,0 0 calc(var(--u)*5) rgba(255,255,255,.28);' + R + 'animation-name:sct!important}' +
    '.scv .sw em{position:absolute;top:0;height:100%;width:50%;display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:900;font-size:calc(var(--u)*6.4);line-height:1;color:#fff;' + R + '}.scv .of{right:calc(var(--u)*1.6);animation-name:scof!important}.scv .on{left:calc(var(--u)*1.6);opacity:0;animation-name:scon!important}' +
    '.scv .kn{position:absolute;left:calc(var(--u)*1.2);top:calc(var(--u)*1.2);width:calc(var(--u)*12);height:calc(var(--u)*12);border-radius:50%;background:linear-gradient(180deg,#fff,#dfe3e8);display:flex;align-items:center;justify-content:center;box-shadow:0 calc(var(--u)*.5) calc(var(--u)*1.4) rgba(0,0,0,.5);' + R + 'animation-name:sck!important}.scv .kn svg{width:74%;height:74%}.scv .kn .x{' + R + 'animation-name:scof!important}.scv .kn .w{opacity:0;' + R + 'animation-name:scon!important}' +
    '.scv .b{position:relative;display:flex;align-items:center;justify-content:center;height:calc(var(--u)*12.6);padding:0 calc(var(--u)*7);border-radius:calc(var(--u)*2.6);background:linear-gradient(180deg,' + A + ',' + B + ');color:' + T + ';font-weight:900;font-stretch:104%;font-size:calc(var(--u)*7);line-height:1;word-spacing:.06em;white-space:nowrap;box-shadow:inset 0 calc(var(--u)*.3) 0 rgba(255,255,255,.65),0 0 0 calc(var(--u)*.45) rgba(255,255,255,.95),0 calc(var(--u)*1.3) calc(var(--u)*4) rgba(0,0,0,.6);animation:scp 2.6s ease-in-out infinite!important;animation-play-state:running!important}' +
    '.scv .b span{position:relative;z-index:1}.scv .hd,.scv .rp{z-index:2}' +
    '.scv .b i{position:absolute;top:0;right:0;bottom:0;left:0;border-radius:inherit;background:linear-gradient(100deg,transparent 40%,rgba(255,255,255,.85) 50%,transparent 60%) 150% 0/250% 100% no-repeat;animation:scs 2.6s infinite!important;animation-play-state:running!important}' +
    '.scv .hd{position:absolute;width:calc(var(--u)*13.5);height:calc(var(--u)*12.98);right:calc(var(--u)*-6);top:calc(var(--u)*5);transform-origin:35% 8%;filter:drop-shadow(0 calc(var(--u)*.7) calc(var(--u)*.8) rgba(0,0,0,.5));animation:sch 2.6s infinite!important;animation-play-state:running!important}' +
    '.scv .rp{position:absolute;width:calc(var(--u)*9);height:calc(var(--u)*9);right:calc(var(--u)*-1.7);top:calc(var(--u)*1.6);border-radius:50%;border:calc(var(--u)*.7) solid #fff;box-shadow:0 0 0 calc(var(--u)*.25) rgba(0,0,0,.35);opacity:0;animation:scrp 2.6s infinite!important;animation-play-state:running!important}' +
    '.scv.ok{pointer-events:none;animation:sco .28s .3s both}.scv.ok *{animation:none!important}.scv.ok .rp{display:none}.scv.ok .kn .x,.scv.ok .kn .w,.scv.ok .b i,.scv.ok .sw em{animation:none!important}.scv.ok .sw{animation:sgt .16s both!important}.scv.ok .kn{animation:sgk .16s ease-out both!important}.scv.ok .sw .of,.scv.ok .kn .x{opacity:0}.scv.ok .sw .on,.scv.ok .kn .w{opacity:1}@keyframes sco{to{opacity:0}}@keyframes sgt{from{background:#d3122a}to{background:#12b350}}@keyframes sgk{to{transform:translateX(171.7%)}}' +
    '.scv:focus-visible .b{outline:3px solid #fff;outline-offset:5px}' +
    '@keyframes scp{0%,28%{transform:none}38%,44%{transform:scale(.975)}54%{transform:scale(1.045)}68%,100%{transform:none}84%{transform:scale(1.03)}}@keyframes scs{0%,30%{background-position:150% 0}80%,100%{background-position:-60% 0}}@keyframes sch{0%,24%,64%,100%{transform:translate(9%,9%) rotate(-10deg);animation-timing-function:cubic-bezier(.5,0,.8,.5)}38%,45%{transform:rotate(-14deg) scale(.93);animation-timing-function:ease-out}}@keyframes scrp{0%,38%{opacity:0;transform:scale(.25)}41%{opacity:1}66%,100%{opacity:0;transform:scale(1.25)}}' +
    '@keyframes sck{0%,42%,88%,100%{transform:none}56%,76%{transform:translateX(171.7%)}}@keyframes sct{0%,44%,86%,100%{background:#d3122a}56%,76%{background:#12b350}}@keyframes scof{0%,42%,90%,100%{opacity:1}50%,82%{opacity:0}}@keyframes scon{0%,48%,84%,100%{opacity:0}56%,76%{opacity:1}}' +
    '.scv .hd,.scv .rp,.scv .b,.scv .b i,.scv .sw,.scv .sw em,.scv .kn,.scv .kn .x,.scv .kn .w{animation-delay:-.5s!important}' +   /* no fade in, and the first tap comes half a second sooner */
    '</style>' +
    '<div class="in"><div class="t">' + '<b></b>' + (play ? 'YOUR WORKSHOP IS READY' : 'YOUR SOUND IS OFF') + '</div>' + (play ? '' : '<div class="sw"><em class="on">ON</em><em class="of">OFF</em><div class="kn">' + SPK + '</div></div>') + '<div class="b"><span>' + W + (play ? ' TO WATCH' : ' TO LISTEN') + '</span><i></i>' + HAND + '</div></div>';
  if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
  host.appendChild(el);
  /* ONE SIZE UNIT, set here in plain px from the real size of the video box. Works in every browser, any shape of screen.
     Measures the words after, so a long name, a missing font or a phone set to extra large text still fits */
  function fit() {
    if (!el.parentNode || el.classList.contains('ok')) return; var w = el.clientWidth, h = el.clientHeight, u = Math.min(w * .0094, h * .0158), i, k, e, m; if (!u) return;
    el.style.setProperty('--u', u.toFixed(3) + 'px');
    [['.t', 92, 7.4], ['.b', 88, 7]].forEach(function (x) {
      e = el.querySelector(x[0]); k = x[2] * u; e.style.fontSize = k + 'px'; var pad = x[0] === '.b' ? 14 * u : 0;
      for (i = 0; i < 4; i++) { m = e.offsetWidth; if (m <= x[1] * u) break; k *= (x[1] * u - pad) / (m - pad) * .995; e.style.fontSize = k + 'px'; }
    });
  }
  function put() { var b = el.querySelector('.t b'); b.textContent = nm ? nm + ',' : ''; b.style.display = nm ? '' : 'none'; fit(); }
  put(); var tries = 0, tm = nm ? 0 : setInterval(function () { nm = find(); if (nm) put(); if (nm || ++tries > 60 || !el.parentNode) clearInterval(tm); }, 250);   /* name loads late? it drops in by itself */
  if (document.fonts && document.fonts.load) document.fonts.load('900 20px RKArchivo').then(fit); if (window.ResizeObserver) new ResizeObserver(fit).observe(el); else { addEventListener('resize', fit); addEventListener('orientationchange', fit); }
  [60, 400, 1500].forEach(function (t) { setTimeout(fit, t); });
  return { el: el, remove: function () { el.classList.add('ok'); setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); removeEventListener('resize', fit); removeEventListener('orientationchange', fit); }, 620); } };   /* flips to ON, then fades */
};
