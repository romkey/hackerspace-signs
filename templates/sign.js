/*
 * Fills the footer date (<time class="sign-date">) on every sign.
 * The date is the sign's HTML file's last-modified date. tools/render.sh passes
 * it as #date=YYYY-MM-DD; opened straight in a browser, the sign reads it from
 * document.lastModified, which is the same thing for a local file.
 */
(function () {
  var m = /[#&]date=(\d{4}-\d{2}-\d{2})/.exec(location.hash);
  var d = m ? m[1] : null;
  if (!d) {
    var t = new Date(document.lastModified);
    if (isNaN(t)) t = new Date();
    var pad = function (n) { return (n < 10 ? "0" : "") + n; };
    d = t.getFullYear() + "-" + pad(t.getMonth() + 1) + "-" + pad(t.getDate());
  }
  document.querySelectorAll("time.sign-date").forEach(function (el) {
    el.setAttribute("datetime", d);
    el.textContent = d;
  });
})();
