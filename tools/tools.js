/* 하루한칸랩 무료 계산기 4종 공통 스크립트 (2026-12-21 → 2026-12-25)
   - GoatCounter 이벤트(계산 완료·CTA 클릭·도구 간 이동)를 보냅니다.
   - 입력값은 서버로 보내지 않으며, 어디에도 저장하지 않습니다. */
(function () {
  function track(name, title) {
    try {
      if (window.goatcounter && typeof window.goatcounter.count === 'function') {
        window.goatcounter.count({ path: name, title: title || name, event: true });
      }
    } catch (e) {}
  }
  window.hhTrack = track;

  document.addEventListener('click', function (e) {
    var node = e.target;
    while (node && node !== document && node.tagName !== 'A') node = node.parentNode;
    if (!node || node === document) return;
    var dt = node.getAttribute('data-track');
    if (dt) {
      track(dt, node.getAttribute('data-track-title') || dt);
      return;
    }
    var url = node.href || '';
    if (!/^https?:/i.test(url)) return;
    if (url.indexOf('fa0509-kor.github.io/haruhankhan-showcase') !== -1) return;
    var host = url.replace(/^https?:\/\//, '').split('/')[0].replace(/[^a-z0-9.-]/gi, '');
    track('out-' + host, '외부 링크 · ' + host);
  }, false);

  var hdr = document.getElementById('toolHeader');
  if (hdr) {
    var onScroll = function () { hdr.classList.toggle('scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
})();
