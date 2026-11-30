/* ─── SKCore · Product videos — ONE list for the whole website ───────────────
 * To add a video:
 *   1. Put the MP4 in assets/videos/  (H.264, 1280×720, ideally under 25 MB)
 *      and, optionally, a poster image (JPG, 1280×720) with the same name.
 *   2. Add one line to the list below.
 * It then appears automatically on that product's page ("See it in action"),
 * on Resources → Product videos, and (first three) on the home page.
 *
 * Fields: product  – coms | phr | mha | bcma | lis | ris | connect | ai-governance | cybersecure | compliances | platform
 *         title    – shown under the video
 *         file     – self-hosted MP4 (preferred: no third-party cookies), e.g. 'assets/videos/coms-overview.mp4'
 *         youtube  – OR a YouTube video ID (loads only when the visitor clicks play)
 *         poster   – optional still image, e.g. 'assets/videos/coms-overview.jpg'
 *         duration – optional, e.g. '2:15'
 * Tip: use double quotes "…" around titles — an apostrophe (Women's) inside single quotes breaks the file.
 * ─────────────────────────────────────────────────────────────────────────── */
window.SKCORE_VIDEOS = [
  { product: "coms", title: "SKCore COMS — chemotherapy ordering walkthrough", file: "assets/videos/coms-overview.mp4", poster: "assets/videos/coms-overview.jpg", duration: "6:55" },
  { product: "phr",  title: "SKCore PHR — Women's Health walkthrough",          file: "assets/videos/phr-overview.mp4",  poster: "assets/videos/phr-overview.jpg",  duration: "5:25" },
];

(function () {
  var NAMES = { coms: 'SKCore COMS', phr: "SKCore PHR — Women's Health", mha: 'SKCore MHA', bcma: 'SKCore BCMA', lis: 'SKCore LIS',
    ris: 'SKCore RIS', connect: 'SKCore Connect', 'ai-governance': 'SKCore AI Governance', cybersecure: 'SKCore CyberSecure',
    compliances: 'SKCore Compliances', platform: 'SKCore Healthcare OS' };
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function card(v, pre) {
    var media;
    if (v.file) {
      media = '<video controls preload="none" playsinline' + (v.poster ? ' poster="' + esc(pre + v.poster) + '"' : '') + '>' +
              '<source src="' + esc(pre + v.file) + '" type="video/mp4">Your browser cannot play this video.</video>';
    } else if (v.youtube) {
      media = '<button type="button" class="vid-play" data-yt="' + esc(v.youtube) + '" aria-label="Play video: ' + esc(v.title) + '"' +
              (v.poster ? ' style="background-image:url(\'' + esc(pre + v.poster) + '\')"' : '') + '><span class="vid-btn" aria-hidden="true"></span>' +
              '<span class="vid-note">Plays from YouTube</span></button>';
    } else { return ''; }
    return '<figure class="vid"><div class="vid-stage">' + media + '</div><figcaption><strong>' + esc(v.title) + '</strong>' +
           '<span>' + esc(NAMES[v.product] || '') + (v.duration ? ' · ' + esc(v.duration) : '') + '</span></figcaption></figure>';
  }
  function render() {
    var list = window.SKCORE_VIDEOS || [];
    document.querySelectorAll('[data-videos]').forEach(function (box) {
      var want = box.getAttribute('data-videos'), pre = box.getAttribute('data-prefix') || '', lim = +box.getAttribute('data-limit') || 0;
      var items = list.filter(function (v) { return !want || v.product === want; });
      if (lim) items = items.slice(0, lim);
      var html = items.map(function (v) { return card(v, pre); }).join('');
      if (!html) return;
      box.innerHTML = html;
      var sec = box.closest('[data-videos-section]'); if (sec) sec.hidden = false;
    });
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('.vid-play'); if (!b) return;
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(b.getAttribute('data-yt')) + '?autoplay=1&rel=0';
      f.title = b.getAttribute('aria-label').replace('Play video: ', '');
      f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen = true;
      b.parentNode.replaceChild(f, b);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render); else render();
})();
