/* =========================================================
   timetable.html 전용
   - change  : 요일/수업 방식 필터
   - keydown : 과목명 검색 (Esc로 초기화)
   ========================================================= */
document.addEventListener("DOMContentLoaded", function () {
  const filter = document.getElementById("typeFilter");
  const search = document.getElementById("subjectSearch");
  const rows = document.querySelectorAll("#timetableBody tr");
  const status = document.getElementById("filterStatus");

  function applyFilter() {
    const type = filter.value;
    const keyword = search.value.trim().toLowerCase();
    let shown = 0;
    let hours = 0;

    rows.forEach(function (row) {
      const matchType = type === "all" || row.dataset.type === type;
      const matchWord = row.dataset.subject.toLowerCase().includes(keyword);
      const visible = matchType && matchWord;
      row.classList.toggle("hidden", !visible);
      if (visible) {
        shown++;
        hours += Number(row.dataset.hours);
      }
    });

    status.textContent = shown === 0
      ? "조건에 맞는 과목이 없습니다."
      : "표시 중인 과목 " + shown + "개 · 토요일 대면 수업 " + hours + "시간";
  }

  /* [이벤트] change : 셀렉트 박스 값이 바뀌면 필터 적용 */
  filter.addEventListener("change", applyFilter);

  /* [이벤트] keydown : 키를 누를 때마다 검색, Esc는 검색어 지우기 */
  search.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      search.value = "";
    }
    // keydown 시점에는 아직 입력값이 반영 전이므로 다음 틱에 필터 적용
    setTimeout(applyFilter, 0);
  });

  // 한글 입력(IME 조합 중)은 keydown만으로 값이 늦게 반영될 수 있어 input 이벤트도 함께 사용
  search.addEventListener("input", applyFilter);

  applyFilter();
});
