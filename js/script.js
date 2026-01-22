document.addEventListener("DOMContentLoaded", function () {
  console.log("日本語のウェブサイトが読み込まれました！");

  // Header hide/show on scroll
  let lastScrollTop = 0;
  const header = document.querySelector("header");

  window.addEventListener(
    "scroll",
    function () {
      let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

      if (scrollTop > lastScrollTop) {
        // Scroll down
        header.style.transform = "translateY(-100%)";
      } else {
        // Scroll up
        header.style.transform = "translateY(0)";
      }

      lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // For Mobile or negative scrolling
    },
    false,
  );
});

// script.js の最後に追加
const grid = document.querySelector(".works-grid");
if (grid) {
  const items = grid.innerHTML;
  grid.innerHTML = items + items; // 中身を倍にする
}
