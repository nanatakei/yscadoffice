document.addEventListener("DOMContentLoaded", function () {
  // 1. 要素の取得
  const menuTrigger = document.getElementById("menu-trigger");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll("#nav-menu a");
  const header = document.querySelector("header");
  const grid = document.querySelector(".works-grid");

  // 2. ハンバーガーメニューの開閉
  if (menuTrigger && navMenu) {
    menuTrigger.addEventListener("click", function () {
      this.classList.toggle("active");
      navMenu.classList.toggle("active");
    });

    // リンクをクリックしたらメニューを閉じる
    navLinks.forEach((link) => {
      link.addEventListener("click", function () {
        menuTrigger.classList.remove("active");
        navMenu.classList.remove("active");
      });
    });
  }

  // 3. スクロール時のヘッダー表示制御
  let lastScrollTop = 0;
  window.addEventListener(
    "scroll",
    function () {
      let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

      // メニューが開いているときはヘッダーを隠さない
      if (navMenu && navMenu.classList.contains("active")) return;

      if (scrollTop > lastScrollTop && scrollTop > 100) {
        header.style.transform = "translateY(-100%)";
      } else {
        header.style.transform = "translateY(0)";
      }
      lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    },
    false,
  );

  // 4. 無限ループ画像の設定
  if (grid) {
    const items = grid.innerHTML;
    grid.innerHTML = items + items;
  }
});
