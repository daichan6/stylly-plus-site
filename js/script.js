// ハンバーガーメニュー開閉
(function () {
  var toggle = document.getElementById('navToggle');
  var list = document.getElementById('navSpList');
  if (toggle && list) {
    toggle.addEventListener('click', function () {
      list.classList.toggle('open');
      toggle.classList.toggle('open');
    });
    // メニュー項目を選んだら閉じる
    list.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        list.classList.remove('open');
        toggle.classList.remove('open');
      });
    });
  }
})();

// メインビジュアル スライダー（フェード切替）
(function () {
  var slides = document.querySelectorAll('#slides .slide');
  if (slides.length < 2) return;
  var idx = 0;
  setInterval(function () {
    slides[idx].classList.remove('active');
    idx = (idx + 1) % slides.length;
    slides[idx].classList.add('active');
  }, 4500);
})();

// スクロールで浮かび上がるアニメーション（fade-up）
(function () {
  // アニメーション対象に .reveal を自動付与
  var targets = [
    '#sec01', '#sec02 .box_01',
    '.secCont01', '.bnrRow', '.diaryList li',
    '#sidebar .sidebar_contents', '#lNavi', '#sideBnr',
    '#footerInfo'
  ];
  var els = [];
  targets.forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el) {
      el.classList.add('reveal');
      els.push(el);
    });
  });

  // diaryList の3枚は少しずつ遅らせる
  document.querySelectorAll('.diaryList li').forEach(function (el, i) {
    el.classList.add('d' + (i + 1));
  });

  if (!('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('show'); });
    return;
  }

  var io = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

  els.forEach(function (el) { io.observe(el); });
})();

// プロフィール経歴リストの段階表示
(function () {
  var lists = document.querySelectorAll('.profList');
  if (!lists.length) return;

  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.profList li').forEach(function (li) { li.classList.add('show'); });
    return;
  }

  var io = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var items = entry.target.querySelectorAll('li');
      items.forEach(function (li, i) {
        setTimeout(function () { li.classList.add('show'); }, i * 45);
      });
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.1 });

  lists.forEach(function (ul) { io.observe(ul); });
})();
