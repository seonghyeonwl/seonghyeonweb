/* =========================================================
   signup.html 전용
   - submit : 회원가입 유효성 검사
   - input  : 비밀번호 강도 실시간 표시
   - click  : '내 정보로 채우기' 버튼
   - reset  : 다시 작성 시 오류 메시지 초기화
   ========================================================= */
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("signupForm");
  const result = document.getElementById("resultBox");

  // 오류 메시지 표시/해제 도우미
  function setError(name, message) {
    const box = document.getElementById("err-" + name);
    if (box) box.textContent = message || "";
    const field = form.elements[name];
    if (field && field.classList) field.classList.toggle("invalid", !!message);
  }

  function clearErrors() {
    form.querySelectorAll(".error-msg").forEach(function (el) { el.textContent = ""; });
    form.querySelectorAll(".invalid").forEach(function (el) { el.classList.remove("invalid"); });
  }

  /* [이벤트] input : 비밀번호 강도 표시 */
  const pw = form.elements.password;
  const strength = document.getElementById("pwStrength");
  pw.addEventListener("input", function () {
    const v = pw.value;
    let score = 0;
    if (v.length >= 8) score++;
    if (/[A-Za-z]/.test(v) && /\d/.test(v)) score++;
    if (/[^A-Za-z0-9]/.test(v)) score++;
    const labels = ["", "약함 🔴", "보통 🟡", "강함 🟢"];
    strength.textContent = v ? "비밀번호 강도: " + (labels[score] || "매우 약함 🔴") : "";
  });

  /* [이벤트] click : 과제용 가상 정보 자동 입력 */
  document.getElementById("fillMine").addEventListener("click", function () {
    form.elements.userName.value = "김성현";
    form.elements.userId.value = "sunghyun2406";
    form.elements.email.value = "tjdgus9546@naver.com";
    form.elements.phone.value = "010-1234-5678";
    form.elements.birth.value = "1994-04-11";
    form.elements.region.value = "seoul";
    form.elements.studentId.value = "2406005";
    clearErrors();
  });

  /* [이벤트] submit : 유효성 검사 */
  form.addEventListener("submit", function (e) {
    e.preventDefault();          // 실제 서버 전송 대신 화면에서 검사
    clearErrors();
    let firstInvalid = null;
    function fail(name, msg) {
      setError(name, msg);
      if (!firstInvalid) firstInvalid = name;
    }

    const f = form.elements;

    if (!/^[A-Za-z0-9]{4,12}$/.test(f.userId.value)) fail("userId", "아이디는 영문·숫자 4~12자로 입력하세요.");
    if (f.userName.value.trim().length < 2) fail("userName", "이름을 2자 이상 입력하세요.");
    if (!/^\d{7}$/.test(f.studentId.value)) fail("studentId", "학번은 숫자 7자리입니다. (예: 2406005)");
    if (f.password.value.length < 8) fail("password", "비밀번호는 8자 이상이어야 합니다.");
    if (f.password.value !== f.passwordCheck.value) fail("passwordCheck", "비밀번호가 일치하지 않습니다.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value)) fail("email", "올바른 이메일 형식이 아닙니다.");
    if (f.phone.value && !/^01[016789]-\d{3,4}-\d{4}$/.test(f.phone.value)) fail("phone", "010-0000-0000 형식으로 입력하세요.");
    if (!form.querySelector('input[name="gender"]:checked')) fail("gender", "성별을 선택하세요.");
    if (!form.querySelector('input[name="grade"]:checked')) fail("grade", "학년을 선택하세요.");

    const interests = Array.from(form.querySelectorAll('input[name="interest"]:checked'));
    if (interests.length === 0) fail("interest", "관심 분야를 1개 이상 선택하세요.");

    if (!f.agree.checked) fail("agree", "이용약관에 동의해야 가입할 수 있습니다.");

    if (firstInvalid) {
      const target = form.elements[firstInvalid];
      const el = target && target.focus ? target : (target && target[0]);
      if (el && el.focus) el.focus();
      result.classList.remove("show");
      return;
    }

    // 통과 → 가입 결과 표시
    const checkedText = function (name) {
      const c = form.querySelector('input[name="' + name + '"]:checked');
      return c ? c.parentElement.textContent.trim() : "-";
    };
    const regionText = f.region.selectedIndex > 0 ? f.region.options[f.region.selectedIndex].text : "-";
    const data = [
      ["아이디", f.userId.value],
      ["이름", f.userName.value],
      ["학번", f.studentId.value],
      ["이메일", f.email.value],
      ["전화번호", f.phone.value || "-"],
      ["생년월일", f.birth.value || "-"],
      ["성별", checkedText("gender")],
      ["학년", checkedText("grade")],
      ["관심 분야", interests.map(function (c) { return c.parentElement.textContent.trim(); }).join(", ")],
      ["거주 지역", regionText],
      ["프로필 사진", f.photo.files.length ? f.photo.files[0].name : "없음"]
    ];
    const tbody = document.getElementById("resultTable");
    tbody.innerHTML = "";
    data.forEach(function (row) {
      const tr = document.createElement("tr");
      const th = document.createElement("th");
      const td = document.createElement("td");
      th.textContent = row[0];
      td.textContent = row[1];      // textContent 사용 → 입력값이 HTML로 해석되지 않음
      tr.append(th, td);
      tbody.appendChild(tr);
    });
    document.getElementById("welcomeName").textContent = f.userName.value;
    result.classList.add("show");
    result.scrollIntoView({ behavior: "smooth" });
  });

  /* [이벤트] reset : 다시 작성 */
  form.addEventListener("reset", function () {
    clearErrors();
    strength.textContent = "";
    result.classList.remove("show");
  });
});
