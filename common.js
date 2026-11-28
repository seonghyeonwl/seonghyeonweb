/* =========================================================
   모든 페이지 공통 스크립트
   - load      : 시간대별 인사말 표시 + 방문 횟수
   - click     : 다크 모드 전환
   - mouseover : 카드 강조 (mouseout 시 해제)
   ========================================================= */

// localStorage는 환경에 따라 막힐 수 있으므로 안전하게 감싼다
function safeGet(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}
function safeSet(key, value) {
  try { localStorage.setItem(key, value); } catch (e) { /* 저장 불가 시 무시 */ }
}

/* ---------- [이벤트 1] click : 다크 모드 ---------- */
function applyTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  const btn = document.getElementById("themeToggle");
  if (btn) btn.textContent = isDark ? "☀️ 라이트 모드" : "🌙 다크 모드";
}

document.addEventListener("DOMContentLoaded", function () {
  applyTheme(safeGet("theme") === "dark");

  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      const isDark = !document.body.classList.contains("dark");
      applyTheme(isDark);
      safeSet("theme", isDark ? "dark" : "light");
    });
  }

  /* ---------- [이벤트 2] mouseover / mouseout : 카드 강조 ---------- */
  document.querySelectorAll(".card").forEach(function (card) {
    card.addEventListener("mouseover", function () {
      card.classList.add("highlight");
    });
    card.addEventListener("mouseout", function (e) {
      // 카드 안쪽 요소로 이동할 때는 강조를 유지
      if (!card.contains(e.relatedTarget)) card.classList.remove("highlight");
    });
  });
});

/* ---------- [이벤트 3] load : 시간대별 인사말 ---------- */
window.addEventListener("load", function () {
  const box = document.getElementById("greeting");
  if (!box) return;

  const hour = new Date().getHours();
  let hello;
  if (hour < 6) hello = "늦은 밤이에요 🌙";
  else if (hour < 12) hello = "좋은 아침이에요 ☀️";
  else if (hour < 18) hello = "좋은 오후예요 🌤️";
  else hello = "좋은 저녁이에요 🌆";

  const count = Number(safeGet("visitCount") || 0) + 1;
  safeSet("visitCount", String(count));

  box.querySelector(".greeting-text").textContent =
    hello + " 김성현의 페이지에 오신 것을 환영합니다. (이 브라우저에서 " + count + "번째 방문)";
  box.classList.add("show");

  box.querySelector("button").addEventListener("click", function () {
    box.classList.remove("show");
  });
});
