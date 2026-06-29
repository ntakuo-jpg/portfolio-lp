// ==============================
// 1. ハンバーガーメニューの開閉
// ==============================

// HTML内の要素を取得する
const menuBtn = document.getElementById("menuBtn");
const headerNav = document.getElementById("headerNav");

// 要素が存在する場合だけ処理を実行する（存在しないとエラーになるための保険）
if (menuBtn && headerNav) {

  // ボタンがクリックされたら、ナビに「開く用のクラス」を付け外しする
  menuBtn.addEventListener("click", () => {
    headerNav.classList.toggle("header__nav--open");
  });

  // ナビ内のリンク（a要素）をすべて取得する
  const navLinks = headerNav.querySelectorAll("a");

  // リンクが1つ以上ある場合だけ処理する
  if (navLinks.length > 0) {
    navLinks.forEach((link) => {
      // リンクがクリックされたら、メニューを閉じる（開く用のクラスを外す）
      link.addEventListener("click", () => {
        headerNav.classList.remove("header__nav--open");
      });
    });
  }
}


// ==============================
// 2. スクロールでセクションをふわっと表示する
// ==============================

// ふわっと表示させたい対象（すべてのsection要素）を取得する
const fadeTargets = document.querySelectorAll("section");

// 対象が1つ以上ある場合だけ処理する
if (fadeTargets.length > 0) {

  // 監視を開始する前に、対象へ「まだ非表示」のクラスを付けておく
  fadeTargets.forEach((target) => {
    target.classList.add("fade-in");
  });

  // IntersectionObserver：要素が画面内に入ってきたかどうかを監視してくれる仕組み
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      // 画面内に入ってきた要素にだけ「表示用クラス」を付ける
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in--visible");
      }
    });
  }, {
    threshold: 0.15, // 要素の15%が見えたタイミングで発動する
  });

  // すべての対象セクションを監視対象に登録する
  fadeTargets.forEach((target) => {
    observer.observe(target);
  });
}
