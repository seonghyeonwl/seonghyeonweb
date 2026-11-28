/* =========================================================
   index.html 전용
   - click : 프로필 사진 전환 (원본 ↔ AI 보정 사진)
   ========================================================= */
document.addEventListener("DOMContentLoaded", function () {
  const photo = document.getElementById("profilePhoto");
  const caption = document.getElementById("photoCaption");
  const switchBtn = document.getElementById("photoSwitch");

  // 본인 사진: profile1(원본 증명사진), profile2(밝기·색감 보정본)
  const photos = [
    { src: "images/profile1.jpg", fallback: "images/avatar1.svg", label: "증명사진" },
    { src: "images/profile2.jpg", fallback: "images/avatar2.svg", label: "밝기·색감 보정 사진" }
  ];
  let index = 0;

  // 사진 파일이 없으면 기본 아바타로 대체
  photo.addEventListener("error", function () {
    const fb = photos[index].fallback;
    if (!photo.src.endsWith(fb)) photo.src = fb;
  });

  function showPhoto(i) {
    index = i;
    photo.src = photos[i].src;
    caption.textContent = photos[i].label + " (클릭하면 전환)";
  }

  function nextPhoto() {
    showPhoto((index + 1) % photos.length);
  }

  /* [이벤트] click : 사진 또는 버튼을 클릭하면 사진 전환 */
  photo.addEventListener("click", nextPhoto);
  switchBtn.addEventListener("click", nextPhoto);

  showPhoto(0);
});
