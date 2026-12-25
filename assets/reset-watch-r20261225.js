/* Tells an employee on the sign-in page that HR approved / reset their password request */
(function () {
  'use strict';
  var KEY = 'atn-reset-watch', MAX_AGE = 3 * 86400000, realFetch = window.fetch.bind(window), shown = '', busy = false;
  function load() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function save(v) { try { v ? localStorage.setItem(KEY, JSON.stringify(v)) : localStorage.removeItem(KEY); } catch (e) {} }
  function signedIn() { try { return Object.keys(localStorage).some(function (k) { return /^sb-.*-auth-token$/.test(k); }); } catch (e) { return false; } }

  /* remember the employee code when a reset request is sent successfully from this device */
  window.fetch = function (input, init) {
    var url = String((input && input.url) || input), p = realFetch(input, init);
    if (url.indexOf('/rest/v1/rpc/request_password_reset') !== -1) {
      try {
        var code = JSON.parse(init.body).p_code, key = new Headers(init.headers).get('apikey');
        p.then(function (res) {
          if (res.ok && code && key) { save({ code: code, url: url.replace('request_password_reset', 'password_reset_status'), key: key, at: Date.now() }); shown = ''; }
        }, function () {});
      } catch (e) {}
    }
    return p;
  };

  function findButton(re) { return [].filter.call(document.querySelectorAll('button'), function (b) { return re.test(b.textContent); })[0]; }
  function openForm(code, tries) {
    var go = findButton(/อนุมัติแล้ว/);
    if (go) { go.click(); setTimeout(function () { fill(code); }, 150); return; }
    if (tries > 5) return;
    var forgot = findButton(/ลืมรหัสผ่าน/);
    if (forgot) forgot.click();
    setTimeout(function () { openForm(code, tries + 1); }, 150);
  }
  function fill(code) {
    var label = [].filter.call(document.querySelectorAll('label'), function (l) { return /รหัสพนักงาน/.test(l.textContent); })[0];
    var input = label && label.querySelector('input');
    if (!input) return;
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, code);
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function check() {
    var w = load();
    if (!w || busy || document.hidden || !window.showSuccess) return;
    if (signedIn() || Date.now() - w.at > MAX_AGE) { if (Date.now() - w.at > MAX_AGE) save(null); return; }
    busy = true;
    realFetch(w.url, { method: 'POST', headers: { apikey: w.key, Authorization: 'Bearer ' + w.key, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_code: w.code }) })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (status) {
        busy = false;
        if (!status || status === shown) return;
        shown = status;
        var title = 'ผู้ดูแลระบบรีเซ็ตรหัสผ่านให้แล้ว';
        if (status === 'approved') {
          window.showSuccess('กรุณาตั้งรหัสผ่านใหม่ภายใน 24 ชั่วโมง\nรหัสพนักงาน ' + w.code, { title: title, primaryText: 'ตั้งรหัสผ่านใหม่', secondaryText: 'ปิด' })
            .then(function (a) { if (a === 'primary') openForm(w.code, 0); });
        } else if (status === 'reset') {
          window.showInfo('กรุณาติดต่อฝ่ายบุคคลเพื่อรับรหัสชั่วคราว\nระบบจะให้เปลี่ยนรหัสเมื่อเข้าสู่ระบบ', { title: title, primaryText: 'รับทราบ' })
            .then(function () { save(null); });
        }
      }, function () { busy = false; });
  }
  setTimeout(check, 1500);
  setInterval(check, 20000);
  document.addEventListener('visibilitychange', check);
  window.ATResetCheck = check;
})();
