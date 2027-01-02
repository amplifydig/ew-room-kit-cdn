/* CONNECTS THE SOUND COVER TO THE ROOM. Load after sound-cover.js, at the very top of the room code before anything else.
   SHOWS FROM THE FIRST MOMENT: asks the browser "can sound start by itself?" as soon as this file runs.
   No  = the cover is up the instant the video box (#zm-vslot) exists, even while the video is still loading.
   Yes = nothing shows (not even a flash). If the room still gets blocked later, #Z3 lights up and the cover shows then.
   A tap on the cover (or any non-leave tap/key in the room) turns sound on, flips the switch to ON, and fades away without restarting the video. */
(function () {
  var D = document, W = window, cover = null, mode = '', blocked = false, askBlocked = false, done = false, tapAt = 0, preTapped = false, lit = false, stuck = 0, mutedTicks = 0, last = -1, good = 0, tStartX = 0, tStartY = 0;

  /* Hide small #Z3 pill so viewers never see both, hide .yB loading spinner behind the translucent cover when active, and kickstart RKArchivo font at 0ms */
  var css = D.createElement('style');
  css.id = 'rk-scv-head-css';
  css.textContent =
    "@font-face{font-family:RKArchivo;font-weight:100 900;font-stretch:62% 125%;font-display:swap;src:url('https://cdn.jsdelivr.net/gh/amplifydig/ew-room-kit-cdn@v3.3.35/assets/fonts/archivo-latin.woff2') format('woff2')}" +
    '#Z3{opacity:0!important;pointer-events:none!important}' +
    '#zm-vslot.scv-on .yB{opacity:0!important;pointer-events:none!important}';
  (D.head || D.documentElement).appendChild(css);

  function id(x) { return D.getElementById(x); }
  function isPanelVid(el) {
    return !!(el && ((el.dataset && el.dataset.rkPanelVid) || (el.closest && el.closest('.rk'))));
  }
  function video() {
    var b = id('zm-vslot'), v0 = b && b.querySelector('video');
    if (v0 && !isPanelVid(v0)) return v0;
    var list = D.querySelectorAll('#app video.vjs-tech, #app .live-broadcast-container video, #app video');
    for (var i = 0; i < list.length; i++) {
      if (!isPanelVid(list[i])) return list[i];
    }
    return null;
  }

  /* Mathematically silent all-zero PCM WAV Blob so autoplay checks & retries never blip */
  var SILENT = (function () {
    try {
      var n = 800, d = new DataView(new ArrayBuffer(44 + n * 2)), w = function (o, s) { for (var i = 0; i < s.length; i++) d.setUint8(o + i, s.charCodeAt(i)); };
      w(0, 'RIFF'); d.setUint32(4, 36 + n * 2, true); w(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true);
      d.setUint32(24, 8000, true); d.setUint32(28, 16000, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true); w(36, 'data'); d.setUint32(40, n * 2, true);
      return (W.URL || W.webkitURL).createObjectURL(new Blob([d.buffer], { type: 'audio/wav' }));
    } catch (e) { return ''; }
  })();
  W.__RK_SILENT_WAV = SILENT;

  function up(m) {
    var box = id('zm-vslot');
    if (!box || !W.SoundCover) return;
    box.classList.add('scv-on');
    if (cover && cover.el.parentNode && box.contains(cover.el)) {
      if (m === mode) return;
      cover.el.parentNode.removeChild(cover.el);
    }
    mode = m;
    cover = W.SoundCover(box, { mode: m });
    cover.el.addEventListener('click', tap);
    cover.el.addEventListener('keydown', tap);
  }

  function down() {
    var box = id('zm-vslot');
    if (box) box.classList.remove('scv-on');
    if (cover) { cover.remove(); cover = null; }
  }

  function unmuteRoom() {
    var b = id('Z3'), v = video();
    if (v) {
      v.defaultMuted = false;
      v.muted = false;
      try { v.volume = 1; } catch (e) {}
      if (v.paused && !v.ended && !v.seeking) {
        var p = v.play();
        if (p && p.catch) p.catch(function () {});
      }
    }
    if (b) b.click();
  }

  function tap(e) {
    if (e && e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
    if (e) { e.preventDefault(); e.stopPropagation(); }
    W.__SCV_BLOCKED = 0;
    askBlocked = false;
    preTapped = true;
    unmuteRoom();
    tapAt = Date.now();
    stuck = 0;
    down();
  }

  /* Idea #7: Any real tap or key press anywhere in the room (e.g. tapping chat) turns sound on & fades the cover */
  D.addEventListener('touchstart', function (e) {
    var t = e.touches && e.touches[0];
    if (t) { tStartX = t.clientX; tStartY = t.clientY; }
  }, { capture: true, passive: true });

  function onRoomGesture(e) {
    if (done || (!blocked && !cover) || (e && e.isTrusted === false)) return;
    if (e.type === 'keydown' && /^(?:Shift|Control|Alt|Meta|CapsLock|NumLock|ScrollLock|Dead|Escape|Tab)$/.test(e.key || '')) return;
    if (e.type === 'touchend') {
      var t = e.changedTouches && e.changedTouches[0];
      if (t && (Math.abs(t.clientX - tStartX) > 14 || Math.abs(t.clientY - tStartY) > 14)) return;
    }
    var k = e.target && e.target.closest ? e.target : null;
    if (k && k.closest('.scv,#Z3,#zm-baudio,#Zq,#Z13,#zm-bleave,#Z1f,#Z1h,#zm-mexit,.rk-exit,.kC,.zm-obuy')) return;
    W.__SCV_BLOCKED = 0;
    askBlocked = false;
    preTapped = true;
    unmuteRoom();
    tapAt = Date.now();
    stuck = 0;
    down();
  }
  ['click', 'touchend', 'keydown'].forEach(function (ev) {
    D.addEventListener(ev, onRoomGesture, { capture: true, passive: true });
  });

  function look() {
    var b = id('Z3'), v = video(), on = !!(b && b.classList.contains('on')), t = v ? v.currentTime : -1;
    /* If viewer already tapped the cover before <video> finished loading, unmute the video as soon as it arrives */
    if (preTapped && v && (v.muted || v.paused) && !v.ended) {
      unmuteRoom();
    }
    /* Really playing with sound, two looks in a row.
       In Chromium/Android WebView HLS (MediaSource), <video> can report !paused && !muted for ~300ms before the first AAC audio packet is decoded (webkitAudioDecodedByteCount === 0), and then Chrome pauses <video> once AAC arrives. Require real decoded audio bytes (or silent-WAV permission unlock / user tap) when ask() already proved audio was blocked! */
    var moving = v && !v.paused && t > last && last >= 0;
    var hasDecodedAudio = !v || typeof v.webkitAudioDecodedByteCount !== 'number' || v.webkitAudioDecodedByteCount > 0 || !askBlocked || preTapped || !!tapAt;
    good = moving && !v.muted && v.volume > 0 && hasDecodedAudio ? good + 1 : 0;
    mutedTicks = (!done && !tapAt && moving && (v.muted || v.volume === 0)) ? mutedTicks + 1 : 0;
    last = t;
    if (good > 1 && !on) {
      W.__SCV_BLOCKED = 0;
      blocked = false; askBlocked = false; lit = false; done = true; preTapped = false; mutedTicks = 0; down(); return;
    }
    if (on || mutedTicks > 2) { lit = on || lit; blocked = true; }
    if (!blocked) return;
    if (tapAt) {
      if (!v || v.readyState < 2) { tapAt = Date.now(); return; }
      if (Date.now() - tapAt < 1200) return;
      tapAt = 0; preTapped = false;
    }
    /* If ask() already proved unmuted audio is blocked (no tap yet) and HLS <video> started unmuted before AAC demux, mute <video> immediately so Chrome never stalls when the first AAC packet arrives! */
    if (askBlocked && !preTapped && !tapAt && v && !v.muted) {
      v.defaultMuted = true;
      v.muted = true;
    }
    stuck = v && v.paused && !v.ended && v.readyState > 1 ? stuck + 1 : 0;
    /* THE WORKSHOP ALWAYS PLAYS BEHIND THE COVER: if sitting still because sound was blocked, start it on mute */
    if ((stuck === 2 || stuck === 8) && v) {
      v.muted = true;
      var q = v.play();
      if (q && q.catch) q.catch(function () {});
    }
    up(stuck > 15 || (mode === 'play' && stuck) ? 'play' : 'sound');
  }

  function no() { if (!done) { W.__SCV_BLOCKED = 1; askBlocked = true; blocked = true; look(); } }

  /* Ask the browser immediately at 0ms using a detached silent WAV clip so nothing is heard */
  (function ask() {
    try {
      var g = navigator.getAutoplayPolicy && navigator.getAutoplayPolicy('mediaelement');
      if (g && g !== 'allowed') return no();
    } catch (e) {}
    if (!SILENT) return;
    try {
      var a = new Audio(SILENT);
      a.volume = 0.001;
      var p = a.play();
      if (p && p.then) p.then(function () { try { a.pause(); } catch (e) {} }, function (e) { if (e && e.name === 'NotAllowedError') no(); });
    } catch (e) {}
  })();

  /* Idea #6: Quietly try again after ~1.2s, ~4s, and when returning to the tab — only when no prior tap has occurred */
  function quietRetry() {
    if (done || !blocked || tapAt || D.hidden || !SILENT) return;
    if (navigator.userActivation && navigator.userActivation.hasBeenActive) return;
    try {
      if (navigator.getAutoplayPolicy) {
        if (navigator.getAutoplayPolicy('mediaelement') === 'allowed') {
          W.__SCV_BLOCKED = 0;
          askBlocked = false;
          unmuteRoom();
        }
        return;
      }
      var a = new Audio(SILENT);
      a.volume = 0.001;
      var p = a.play();
      if (p && p.then) {
        p.then(function () {
          try { a.pause(); } catch (e) {}
          if (!done && blocked && !(navigator.userActivation && navigator.userActivation.hasBeenActive)) {
            W.__SCV_BLOCKED = 0;
            askBlocked = false;
            unmuteRoom();
          }
        }, function () {});
      }
    } catch (e) {}
  }
  setTimeout(quietRetry, 1200);
  setTimeout(quietRetry, 4000);
  ['focus', 'pageshow'].forEach(function (ev) { W.addEventListener(ev, quietRetry, { passive: true }); });
  D.addEventListener('visibilitychange', function () { if (!D.hidden) quietRetry(); }, { passive: true });

  /* Up the exact microsecond #zm-vslot is built */
  if (W.MutationObserver) {
    var m = new MutationObserver(function () {
      if (blocked && !tapAt && id('zm-vslot')) {
        if (!cover || !cover.el.parentNode || !D.documentElement.contains(cover.el)) look();
      }
    });
    m.observe(D.documentElement, { childList: true, subtree: true });
  }
  setInterval(look, 100);
})();
