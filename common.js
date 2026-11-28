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

/* ---------- [이벤트 4] scroll : 진행바 + 맨 위로 버튼 ---------- */
document.addEventListener("DOMContentLoaded", function () {
  const bar = document.createElement("div");
  bar.className = "progress-bar";
  document.body.appendChild(bar);

  const topBtn = document.createElement("button");
  topBtn.className = "to-top";
  topBtn.type = "button";
  topBtn.setAttribute("aria-label", "맨 위로");
  topBtn.textContent = "↑";
  document.body.appendChild(topBtn);
  topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  function onScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
    topBtn.classList.toggle("show", window.scrollY > 300);
  }
  window.addEventListener("scroll", onScroll);
  onScroll();

  /* 카드가 화면에 들어올 때 아래에서 떠오르는 애니메이션 */
  const cards = document.querySelectorAll("main > .card, main > section");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    cards.forEach(function (c) { c.classList.add("reveal"); io.observe(c); });
  }
});

/* =========================================================
   터미널 모드
   - click   : '터미널 모드' 버튼으로 사이트 전체 테마 전환 (부팅 애니메이션)
   - keydown : 키보드 ` (백틱) 키로도 전환
   ========================================================= */
function applyTermMode(on) {
  document.body.classList.toggle("term", on);
  const btn = document.getElementById("termToggle");
  if (btn) btn.textContent = on ? "🖥️ 일반 모드" : ">_ 터미널 모드";
  // 메뉴 글자를 경로(~/interests 등)로 바꾸고, 원래 이름은 data-label에 보관
  document.querySelectorAll(".site-nav a").forEach(function (a) {
    if (!a.dataset.label) a.dataset.label = a.textContent;
    a.textContent = on ? a.dataset.term : a.dataset.label;
  });
}

function bootThenSwitch(on) {
  if (!on) { applyTermMode(false); safeSet("termMode", "off"); return; }
  const boot = document.createElement("div");
  boot.className = "boot";
  document.body.appendChild(boot);
  const lines = [
    "sunghyun-os v1.0 (2406005) booting...",
    "[  OK  ] Mounted /home/sunghyun",
    "[  OK  ] Started nginx web server",
    "[  OK  ] Loaded profile: 김성현 · 한성대학교",
    "[  OK  ] Reached target: DevOps Engineer (in progress)",
    "",
    "Welcome! 터미널 모드로 전환합니다."
  ];
  let i = 0;
  const timer = setInterval(function () {
    boot.textContent += lines[i] + "\n";
    i++;
    if (i === lines.length) {
      clearInterval(timer);
      applyTermMode(true);
      safeSet("termMode", "on");
      setTimeout(function () { boot.classList.add("hide"); }, 350);
      setTimeout(function () { boot.remove(); }, 800);
    }
  }, 120);
}

function toggleTermMode() {
  bootThenSwitch(!document.body.classList.contains("term"));
}

document.addEventListener("DOMContentLoaded", function () {
  // 다른 페이지로 이동해도 터미널 모드 유지 (부팅 화면 없이 바로 적용)
  if (safeGet("termMode") === "on") applyTermMode(true);

  const termBtn = document.getElementById("termToggle");
  if (termBtn) termBtn.addEventListener("click", toggleTermMode);

  document.addEventListener("keydown", function (e) {
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (e.key === "`") toggleTermMode();
  });
});
