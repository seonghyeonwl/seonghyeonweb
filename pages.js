/* =========================================================
   관심사·하는 일·링크 페이지 공통 보조 스크립트
   - click   : 관심사 '자세히 보기' 펼치기/접기
   - load    : 하는 일 페이지 역량 막대 채우기 애니메이션
   - input   : 자주 가는 사이트 검색
   ========================================================= */
document.addEventListener("DOMContentLoaded", function () {
  // 관심사: 자세히 보기 토글 (click)
  document.querySelectorAll("[data-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const box = document.getElementById(btn.dataset.toggle);
      const open = box.classList.toggle("open");
      btn.textContent = open ? "접기 ▲" : "자세히 보기 ▼";
    });
  });

  // 학과소개: 저장소에 hansung.jpg가 있으면 일러스트 대신 실제 사진으로 교체 (load)
  const campus = document.getElementById("campusPhoto");
  if (campus) {
    const real = new Image();
    real.addEventListener("load", function () {
      campus.src = real.src;
      document.getElementById("campusCaption").textContent = "한성대학교 캠퍼스";
    });
    real.src = campus.dataset.photo;
  }

  // 링크: 사이트 이름 검색 (input)
  const linkSearch = document.getElementById("linkSearch");
  if (linkSearch) {
    linkSearch.addEventListener("input", function () {
      const word = linkSearch.value.trim().toLowerCase();
      document.querySelectorAll(".link-list li").forEach(function (li) {
        li.classList.toggle("hidden", !li.textContent.toLowerCase().includes(word));
      });
    });
  }
});

// 하는 일: 페이지가 모두 로드되면 역량 막대를 채운다 (load)
window.addEventListener("load", function () {
  document.querySelectorAll(".skill .bar span").forEach(function (bar) {
    bar.style.width = bar.dataset.level + "%";
  });
});
