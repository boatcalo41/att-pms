/* ALLIED-TEK PMS notification popup (plain JS, no dependencies) */
(function () {
  'use strict';
  var BASE = (document.currentScript && document.currentScript.src) || location.href;
  var LOGO = new URL('atk-logo-white-r1.png', BASE).href;
  var TYPES = {
    success: { title: 'บันทึกข้อมูลสำเร็จ', detail: 'ข้อมูลของคุณถูกบันทึกเรียบร้อยแล้ว', ok: 'ดำเนินการต่อไป', cancel: 'ปิด' },
    info: { title: 'แจ้งให้ทราบ', detail: '', ok: 'ตกลง' },
    warning: { title: 'กรุณาตรวจสอบข้อมูล', detail: 'ข้อมูลบางรายการไม่ครบถ้วน กรุณาตรวจสอบอีกครั้ง', ok: 'ตรวจสอบข้อมูล' },
    error: { title: 'เกิดข้อผิดพลาด', detail: 'ไม่สามารถดำเนินการได้ในขณะนี้ กรุณาลองใหม่อีกครั้ง', ok: 'ปิด' },
    confirm: { title: 'กรุณายืนยัน', detail: '', ok: 'ตกลง', cancel: 'ยกเลิก' }
  };
  var ICON = {
    success: '<path class="atn-draw" d="M16 33l11 11 22-23"/>',
    info: '<path d="M32 29v18M32 17v.5"/>',
    warning: '<path d="M32 16v22M32 47v.5"/>',
    error: '<path d="M21 21l22 22M43 21L21 43"/>',
    confirm: '<path d="M23 24c0-12 19-12 19 0 0 8-10 8-10 15M32 48v.5"/>'
  };
  var CSS = [
    '.atn-back{position:fixed;inset:0;z-index:99999;display:flex;padding:12px;overflow:auto;background:rgba(17,24,39,.55);animation:atn-fade .3s ease both;font-family:inherit}',
    '.atn-card{margin:auto;width:100%;max-width:380px;border-radius:20px;padding:0 12px 12px;box-sizing:border-box;background:linear-gradient(160deg,#e30420 0%,#b00014 40%,#8d0010 55%,#5b5d66 100%);box-shadow:0 24px 60px rgba(0,0,0,.35),0 0 40px rgba(227,4,32,.35);animation:atn-in .45s cubic-bezier(.2,.9,.25,1.15) both}',
    '.atn-logo{display:block;height:68px;max-width:88%;object-fit:contain;margin:0 auto;padding:10px 0;box-sizing:content-box}',
    '.atn-body{position:relative;overflow:hidden;border-radius:14px;background:linear-gradient(180deg,#fff,#f7f7fb);padding:22px 22px 18px;text-align:center}',
    '.atn-body:before,.atn-body:after{content:"";position:absolute;width:90px;height:22px;pointer-events:none}',
    '.atn-body:before{left:-28px;top:14px;transform:rotate(-45deg);background:linear-gradient(90deg,#e30420,#b00014);box-shadow:0 14px 0 -8px #b9bcc8}',
    '.atn-body:after{right:-28px;bottom:14px;transform:rotate(-45deg);background:var(--corner,#b9bcc8);box-shadow:0 -14px 0 -8px #b9bcc8;opacity:.85}',
    '.atn-ico{width:88px;height:88px;margin:0 auto 16px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 35% 30%,var(--c1),var(--c2));box-shadow:0 0 0 8px var(--ring),0 0 26px var(--ring);animation:atn-pop .6s cubic-bezier(.2,.9,.3,1.4) .1s both}',
    '.atn-ico svg{width:56px;height:56px;fill:none;stroke:#fff;stroke-width:7;stroke-linecap:round;stroke-linejoin:round}',
    '.atn-success{--c1:#4be04f;--c2:#0c8f1d;--ring:rgba(34,197,94,.2);--t:#065f17}',
    '.atn-info{--c1:#39a7ff;--c2:#0a55c4;--ring:rgba(37,99,235,.18);--t:#0a2a86;--corner:#0a66d0}',
    '.atn-warning{--c1:#ffb13b;--c2:#e05c00;--ring:rgba(249,115,22,.22);--t:#9a3c00;--corner:#f08a1d}',
    '.atn-error{--c1:#ff5560;--c2:#b00014;--ring:rgba(227,4,32,.18);--t:#b00014;--corner:#c4001a}',
    '.atn-confirm{--c1:#7b7f8c;--c2:#33363f;--ring:rgba(75,85,99,.18);--t:#111827}',
    '.atn-success .atn-ico{animation:atn-pop .6s cubic-bezier(.2,.9,.3,1.4) .1s both,atn-pulse 1.2s ease-out .7s 2}',
    '.atn-info .atn-ico{animation:atn-pop .6s cubic-bezier(.2,.9,.3,1.4) .1s both,atn-pulse 1.2s ease-out .7s 1}',
    '.atn-warning .atn-ico{animation:atn-pop .5s ease .1s both,atn-shake .5s ease .6s 1}',
    '.atn-error .atn-ico{animation:atn-pop .5s ease .1s both,atn-shake .5s ease .6s 1}',
    '.atn-draw{stroke-dasharray:60;stroke-dashoffset:60;animation:atn-draw .5s ease .45s forwards}',
    '.atn-title{margin:0;font-size:22px;font-weight:700;line-height:1.35;color:var(--t)}',
    '.atn-text{margin:8px 0 0;font-size:15px;line-height:1.65;color:#4b5563;white-space:pre-line;overflow-wrap:anywhere;max-height:34vh;overflow:auto}',
    '.atn-btns{display:flex;flex-direction:column;gap:10px;margin-top:18px}',
    '.atn-btn{position:relative;overflow:hidden;min-height:46px;border-radius:12px;font:600 16px/1.3 inherit;font-family:inherit;cursor:pointer;transition:transform .2s cubic-bezier(.2,.8,.2,1),box-shadow .2s}',
    '.atn-ok{border:0;color:#fff;background:linear-gradient(180deg,#e30420,#a80013);box-shadow:0 6px 14px rgba(176,0,20,.3)}',
    '.atn-ok:after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.35),transparent);transition:left .5s}',
    '.atn-ok:hover:after{left:120%}',
    '.atn-cancel{border:1.5px solid #c3c6d2;background:#fff;color:#4b5563}',
    '.atn-btn:hover{transform:scale(1.02);box-shadow:0 10px 20px rgba(0,0,0,.18)}',
    '.atn-btn:active{transform:scale(.97)}',
    '.atn-btn:focus-visible,.atn-snd:focus-visible{outline:3px solid #2563eb;outline-offset:2px}',
    '.atn-snd{margin-top:10px;border:0;background:none;font:inherit;font-size:12px;color:#6b7280;cursor:pointer;text-decoration:underline}',
    '.atn-out{animation:atn-fadeout .25s ease forwards;pointer-events:none}',
    '.atn-out .atn-card{animation:atn-outc .25s ease forwards}',
    '@keyframes atn-fade{from{opacity:0}to{opacity:1}}',
    '@keyframes atn-fadeout{to{opacity:0}}',
    '@keyframes atn-in{from{opacity:0;transform:translateY(28px) scale(.9)}to{opacity:1;transform:none}}',
    '@keyframes atn-outc{to{opacity:0;transform:scale(.95)}}',
    '@keyframes atn-pop{from{opacity:0;transform:scale(.4)}to{opacity:1;transform:none}}',
    '@keyframes atn-pulse{0%{box-shadow:0 0 0 0 var(--ring),0 0 26px var(--ring)}100%{box-shadow:0 0 0 20px transparent,0 0 26px var(--ring)}}',
    '@keyframes atn-shake{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}',
    '@keyframes atn-draw{to{stroke-dashoffset:0}}',
    '@media (prefers-reduced-motion:reduce){.atn-back,.atn-back *{animation-duration:1ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition:none!important}}',
    '@media print{.atn-back{display:none!important}}'
  ].join('\n');

  var queue = [], current = null, audio = null;
  function soundOn() { try { return localStorage.getItem('atn-sound') === '1'; } catch (e) { return false; } }
  function setSound(v) { try { localStorage.setItem('atn-sound', v ? '1' : '0'); } catch (e) {} }
  function unlock() {
    if (!soundOn()) return;
    try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); if (audio.state === 'suspended') audio.resume(); } catch (e) {}
  }
  document.addEventListener('pointerdown', unlock, true);
  document.addEventListener('keydown', unlock, true);
  function play(type) {
    if (!soundOn() || !audio || audio.state !== 'running') return;
    var notes = { success: [880, 1320], info: [660], warning: [520, 520], error: [300, 220], confirm: [600] }[type];
    notes.forEach(function (f, i) {
      var o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * 0.13;
      o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18); o.connect(g); g.connect(audio.destination); o.start(t); o.stop(t + 0.2);
    });
  }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }

  function open(job) {
    current = job;
    if (!document.getElementById('atn-css')) { var st = el('style'); st.id = 'atn-css'; st.textContent = CSS; document.head.appendChild(st); }
    var o = job.opts, d = TYPES[job.type];
    job.last = document.activeElement;
    var back = el('div', 'atn-back'), card = el('div', 'atn-card atn-' + job.type);
    card.setAttribute('role', job.type === 'success' || job.type === 'info' ? 'dialog' : 'alertdialog');
    card.setAttribute('aria-modal', 'true'); card.setAttribute('aria-labelledby', 'atn-t'); card.setAttribute('aria-describedby', 'atn-d');
    var logo = el('img', 'atn-logo'); logo.src = LOGO; logo.alt = 'ALLIED-TEK';
    var body = el('div', 'atn-body'), ico = el('div', 'atn-ico');
    ico.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true">' + ICON[job.type] + '</svg>';
    var title = el('h2', 'atn-title', o.title || d.title); title.id = 'atn-t';
    var text = el('p', 'atn-text', job.message || d.detail); text.id = 'atn-d';
    var btns = el('div', 'atn-btns');
    var ok = el('button', 'atn-btn atn-ok', o.primaryText || (o.onRetry ? '\u21bb ลองใหม่อีกครั้ง' : d.ok)); ok.type = 'button';
    ok.onclick = function () { close(true); if (o.onRetry) o.onRetry(); };
    btns.appendChild(ok);
    var cancel = null, cancelText = o.secondaryText || d.cancel || (o.onRetry ? 'ปิด' : null);
    if (cancelText) { cancel = el('button', 'atn-btn atn-cancel', cancelText); cancel.type = 'button'; cancel.onclick = function () { close(false); }; btns.appendChild(cancel); }
    var snd = el('button', 'atn-snd'); snd.type = 'button';
    function label() { snd.textContent = 'เสียงแจ้งเตือน: ' + (soundOn() ? 'เปิด' : 'ปิด'); snd.setAttribute('aria-pressed', soundOn()); }
    label();
    snd.onclick = function () { setSound(!soundOn()); label(); unlock(); setTimeout(function () { play(job.type); }, 60); clearTimeout(job.timer); };
    body.append(ico, title, text, btns, snd); card.append(logo, body); back.appendChild(card);
    job.node = back; job.hasCancel = !!cancel;
    back.addEventListener('keydown', function (e) {
      e.stopPropagation();
      if (e.key === 'Escape') { e.preventDefault(); close(false); }
      if (e.key === 'Tab') {
        var f = [].slice.call(card.querySelectorAll('button')), i = f.indexOf(document.activeElement);
        e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    });
    back.addEventListener('mousedown', function (e) { if (e.target === back) { e.preventDefault(); if (job.type === 'success' || job.type === 'info') close(false); } });
    document.body.appendChild(back);
    /* destructive questions start on "cancel" so a stray Enter cannot confirm them */
    var risky = job.type === 'confirm' && /ลบ|รีเซ็ต|แทนที่|ปิดรอบ|ล้าง|เขียนทับ/.test(job.message);
    (risky ? cancel : ok).focus();
    if (o.autoClose) job.timer = setTimeout(function () { close(false); }, o.autoClose);
    play(job.type);
  }
  function close(result) {
    var job = current; if (!job || job.closing) return;
    job.closing = true; clearTimeout(job.timer); job.node.classList.add('atn-out');
    setTimeout(function () {
      job.node.remove(); current = null;
      if (job.last && job.last.focus && document.contains(job.last)) job.last.focus();
      job.resolve(job.type === 'confirm' ? result === true : result === true ? 'primary' : 'close');
      if (queue.length) open(queue.shift());
    }, 250);
  }
  function show(type, message, opts) {
    message = message == null ? '' : String(message);
    var same = [current].concat(queue).filter(function (j) { return j && !j.closing && j.type === type && j.message === message; })[0];
    if (same) return same.promise;
    var job = { type: type, message: message, opts: opts || {} };
    job.promise = new Promise(function (r) { job.resolve = r; });
    if (current || !document.body) queue.push(job); else open(job);
    return job.promise;
  }
  function classify(m) {
    if (/ไม่สำเร็จ|ผิดพลาด|ล้มเหลว|ไม่สามารถ|ไม่ได้/.test(m)) return 'error';
    if (/กรุณา|ยังไม่|ต้อง|ถูกล็อก/.test(m)) return 'warning';
    if (/สำเร็จ|แล้ว|เรียบร้อย/.test(m)) return 'success';
    return 'info';
  }
  function fromToast(m) {
    m = String(m == null ? '' : m); var t = classify(m);
    var titles = { success: 'ดำเนินการสำเร็จ', warning: 'กรุณาตรวจสอบ' };
    return show(t, m, { title: titles[t], autoClose: t === 'success' || t === 'info' ? 3000 : 0, primaryText: t === 'warning' ? 'ตกลง' : undefined });
  }
  var api = {
    showSuccess: function (m, o) { return show('success', m, o); },
    showInfo: function (m, o) { return show('info', m, o); },
    showWarning: function (m, o) { return show('warning', m, o); },
    showError: function (m, o) { return show('error', m, o); },
    showConfirm: function (m, o) { return show('confirm', m, o); },
    closeNotification: function () { close(false); }
  };
  Object.assign(window, api);
  window.ATNotify = Object.assign({ fromToast: fromToast }, api);
  window.alert = function (m) { fromToast(m); };
})();
