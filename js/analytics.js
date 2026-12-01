/* アクセス解析（Google アナリティクス 4）
 * GA_ID が空のあいだは何も読み込まず、何も送信しない。
 * 有効にする手順：公開手順.md の「アクセス解析」を参照（ID を入れる前にプライバシーポリシーへ追記すること）。
 * 計測するもの：ページ表示、公式サイトへのリンク（自社問い合わせ導線）とA8リンク（送客）のクリック。
 */
(function () {
  var GA_ID = ""; // 例 "G-XXXXXXXXXX"（代表の承認後に設定）
  if (!GA_ID) return;
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", GA_ID);
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var href = a.getAttribute("href");
    var kind = /wixsite\.com\/benriya/.test(href) ? "contact_official_site"
      : /a8\.net|px\.a8/.test(href) ? "affiliate_click" : null;
    if (kind) gtag("event", kind, { link_url: href, page_path: location.pathname });
  });
})();
