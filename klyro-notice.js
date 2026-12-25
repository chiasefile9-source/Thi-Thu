// Hiện thông báo toàn website do quản trị viên đăng (trang admin-codes.html)
(function () {
  var API = window.KLYRO_CONFIG && window.KLYRO_CONFIG.apiEndpoint;
  if (!API) return;
  var box = null;
  function remove() { if (box) box.remove(); box = null; }
  function show(n) {
    var closed = '';
    try { closed = sessionStorage.getItem('klyro_notice_closed'); } catch (e) {}
    if (!n || closed === n.id) return remove();
    if (box && box.dataset.id === n.id) return;
    remove();
    box = document.createElement('div');
    box.dataset.id = n.id;
    box.setAttribute('role', 'status');
    box.style.cssText = 'position:relative;z-index:50;display:flex;gap:12px;align-items:flex-start;justify-content:center;padding:10px 16px;font-size:14px;color:#fff;background:' + (n.type === 'warn' ? '#b45309' : '#4338ca');
    var t = document.createElement('span');
    t.style.whiteSpace = 'pre-wrap';
    t.textContent = (n.type === 'warn' ? '⚠️ ' : '📢 ') + n.text;
    var x = document.createElement('button');
    x.type = 'button';
    x.textContent = '✕';
    x.setAttribute('aria-label', 'Đóng thông báo');
    x.onclick = function () {
      try { sessionStorage.setItem('klyro_notice_closed', n.id); } catch (e) {}
      remove();
    };
    box.append(t, x);
    document.body.prepend(box);
  }
  function load() {
    fetch(API + '?action=notice').then(function (r) { return r.json(); })
      .then(function (d) { if (d.status === 'ok') show(d.notice); })
      .catch(function () {});
  }
  load();
  setInterval(function () { if (!document.hidden) load(); }, 120000);
})();
