/* =========================================================
   index.html 전용
   - click   : 프로필 사진 전환 (증명사진 ↔ 보정 사진)
   - 타이핑 효과 : 꿈꾸는 직업이 한 글자씩 써지고 바뀜
   - keydown : 웹 터미널 (Enter 실행, ↑ 이전 명령)
   ========================================================= */
document.addEventListener("DOMContentLoaded", function () {
  /* ---------- 사진 전환 (click) ---------- */
  const photo = document.getElementById("profilePhoto");
  const caption = document.getElementById("photoCaption");
  const switchBtn = document.getElementById("photoSwitch");
  const photos = [
    { src: "profile1.jpg", fallback: "avatar1.svg", label: "증명사진" },
    { src: "profile2.jpg", fallback: "avatar2.svg", label: "밝기·색감 보정 사진" }
  ];
  let index = 0;
  photo.addEventListener("error", function () {
    const fb = photos[index].fallback;
    if (!photo.src.endsWith(fb)) photo.src = fb;
  });
  function showPhoto(i) {
    index = i;
    photo.src = photos[i].src;
    caption.textContent = photos[i].label + " (클릭하면 전환)";
  }
  function nextPhoto() { showPhoto((index + 1) % photos.length); }
  photo.addEventListener("click", nextPhoto);
  switchBtn.addEventListener("click", nextPhoto);
  showPhoto(0);

  /* ---------- 타이핑 효과 ---------- */
  const typing = document.getElementById("typing");
  const words = ["데브옵스 엔지니어", "서버 관리자", "자동화 전문가", "클라우드 엔지니어"];
  let w = 0, c = 0, deleting = false;
  function tick() {
    const word = words[w];
    c += deleting ? -1 : 1;
    typing.textContent = word.slice(0, c);
    let delay = deleting ? 60 : 130;
    if (!deleting && c === word.length) { deleting = true; delay = 1400; }
    else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; delay = 300; }
    setTimeout(tick, delay);
  }
  tick();

  /* ---------- 웹 터미널 (keydown) ---------- */
  const out = document.getElementById("termOut");
  const input = document.getElementById("termInput");
  const history = [];
  let hIndex = 0;
  const started = Date.now();

  const pages = {
    interests: "interests.html", major: "major.html", career: "career.html",
    timetable: "timetable.html", links: "links.html", signup: "signup.html"
  };

  const commands = {
    help: function () {
      return "사용 가능한 명령어\n" +
        "  <span class='hl'>whoami</span>   나는 누구?\n" +
        "  <span class='hl'>skills</span>   공부 중인 기술\n" +
        "  <span class='hl'>hobby</span>    취미\n" +
        "  <span class='hl'>contact</span>  연락처\n" +
        "  <span class='hl'>uptime</span>   이 페이지에 머문 시간\n" +
        "  <span class='hl'>ls</span>       페이지 목록\n" +
        "  <span class='hl'>cd 이름</span>  페이지 이동 (예: cd signup)\n" +
        "  <span class='hl'>mode</span>     터미널 모드 전환 (단축키 `)\n" +
        "  <span class='hl'>theme</span>    다크 모드 전환\n" +
        "  <span class='hl'>clear</span>    화면 지우기";
    },
    whoami: function () { return "김성현 (2406005) · 한성대학교\n데브옵스 엔지니어 / 서버 관리자를 꿈꾸는 학생입니다."; },
    skills: function () { return "HTML/CSS    ▓▓▓▓▓▓▓░░░ 70%\nJavaScript  ▓▓▓▓▓░░░░░ 50%\nGit/GitHub  ▓▓▓▓░░░░░░ 45%\nLinux       ▓▓▓░░░░░░░ 30%"; },
    hobby: function () { return "⛰️ 등산  🎮 게임  💻 IT 기기"; },
    contact: function () { return "📧 tjdgus9546@naver.com\n📞 010-1234-5678\n📍 서울시"; },
    uptime: function () {
      const sec = Math.floor((Date.now() - started) / 1000);
      return "이 페이지에 머문 시간: " + Math.floor(sec / 60) + "분 " + (sec % 60) + "초 · 상태: <span class='hl'>정상 운영 중 ✅</span>";
    },
    theme: function () { document.getElementById("themeToggle").click(); return "테마를 전환했습니다."; },
    ls: function () {
      return Object.keys(pages).map(function (k) { return "<span class='hl'>" + k + "/</span>"; }).join("  ");
    },
    cd: function (arg) {
      if (!arg || arg === "~") return "이미 홈(~)에 있습니다.";
      const target = pages[arg.replace(/^~\//, "").replace(/\/$/, "")];
      if (!target) return "<span class='err'>cd: " + escapeHtml(arg) + ": 그런 디렉터리가 없습니다</span> · <span class='hl'>ls</span>로 확인해 보세요";
      setTimeout(function () { location.href = target; }, 500);
      return "이동 중... → " + target;
    },
    mode: function () { toggleTermMode(); return "터미널 모드를 전환합니다."; },
    sudo: function () { return "<span class='err'>권한이 없습니다. 관리자가 되려면 조금 더 공부가 필요해요 😅</span>"; }
  };

  function escapeHtml(t) {
    return t.replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function print(html) {
    out.innerHTML += html + "\n";
    out.scrollTop = out.scrollHeight;
  }
  function run(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    history.push(cmd); hIndex = history.length;
    print("<span class='cmd'>guest@sunghyun:~$ " + escapeHtml(cmd) + "</span>");
    if (cmd === "clear") { out.innerHTML = ""; return; }
    const parts = cmd.split(/\s+/);
    const key = parts[0];
    if (commands[key]) print(commands[key](parts[1]));
    else print("<span class='err'>command not found: " + escapeHtml(cmd) + "</span> · <span class='hl'>help</span>를 입력해 보세요");
  }

  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") { run(input.value); input.value = ""; }
    else if (e.key === "ArrowUp" && history.length) { hIndex = Math.max(0, hIndex - 1); input.value = history[hIndex]; e.preventDefault(); }
    else if (e.key === "ArrowDown" && history.length) { hIndex = Math.min(history.length, hIndex + 1); input.value = history[hIndex] || ""; }
  });
  document.querySelectorAll(".cmd-chips button").forEach(function (b) {
    b.addEventListener("click", function () { run(b.textContent); input.focus(); });
  });

  print("김성현의 웹 터미널에 오신 것을 환영합니다! 🖥️\n<span class='hl'>help</span>를 입력하거나 아래 버튼을 눌러 보세요.");
});
