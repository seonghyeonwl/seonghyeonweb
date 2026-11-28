# 김성현(2406005) 개인 소개 웹사이트

웹프로그래밍 기말 과제 — HTML · CSS · JavaScript로 만든 개인 소개 사이트입니다.

## 페이지 구성 (메뉴 8개)

| 메뉴 | 파일 | 내용 |
|---|---|---|
| 소개 | `index.html` | 자기소개, 본인 사진(클릭 전환), 기본 정보 |
| 관심사 | `interests.html` | 등산 · 게임 · IT 기기 |
| 학과소개 | `major.html` | 전공 소개, 이번 학기 과목 |
| 하는 일 | `career.html` | 현재 하는 일, 데브옵스 로드맵, 학습 진행도 |
| 시간표 | `timetable.html` | 시간표 + 필터 · 검색 |
| 자주 가는 사이트 | `links.html` | 링크 모음 + 검색 |
| 회원가입 | `signup.html` | 회원가입 폼 + 유효성 검사 |
| 한성대 홈페이지 | 외부 링크 | https://www.hansung.ac.kr |

## 폼 입력 요소 (서로 다른 종류 10가지 이상)
`text`, `password`, `email`, `tel`, `date`, `radio`(성별·학년), `checkbox`(관심 분야·약관), `select`, `file`, `textarea`, `submit`, `reset`

## 터미널 모드 (서버 관리자 콘셉트)
헤더의 `>_ 터미널 모드` 버튼, 키보드 ` 키, 또는 웹 터미널의 `mode` 명령으로 사이트 전체를 터미널 테마로 바꿉니다. 웹 터미널에서는 `ls`, `cd signup`처럼 페이지를 이동할 수 있습니다.

## JavaScript 이벤트
| 이벤트 | 위치 | 동작 |
|---|---|---|
| `click` | 전체 / index | 다크 모드 전환, 프로필 사진 전환(원본↔보정), 관심사 펼치기, 내 정보 채우기 |
| `submit` | signup | 회원가입 유효성 검사 후 결과 표시 |
| `change` | timetable | 수업 방식(토요일/온라인) 필터 |
| `mouseover` / `mouseout` | 전체 | 카드 강조 |
| `keydown` | timetable | 과목명 검색, Esc로 초기화 |
| `load` | 전체 / career | 시간대별 인사말 + 방문 횟수, 역량 막대 애니메이션 |
| `input` | signup / links | 비밀번호 강도 표시, 사이트 검색 |
| `scroll` | 전체 | 스크롤 진행바, 맨 위로 버튼 |
| `reset` | signup | 오류 메시지 초기화 |

## 파일 구조
폴더 없이 모든 파일(HTML 7개, style.css, JS 5개, 사진)을 저장소 맨 위에 그대로 올립니다.

## 사진 · 그림
- `ill-hiking.svg`, `ill-game.svg`, `ill-devices.svg`, `ill-campus.svg` — 직접 그린 일러스트
- `hansung.jpg` — 직접 찍은 한성대 사진을 이 이름으로 올리면 학과소개의 캠퍼스 그림 대신 자동으로 표시
- `profile1.jpg` — 원본 증명사진 (현재 본인 사진 적용됨)
- `profile2.jpg` — 밝기·색감 보정 사진 (사진 클릭 시 전환)

## GitHub Pages 배포
- 사이트: https://seonghyeonwl.github.io/seonghyeonweb/
- 저장소: https://github.com/seonghyeonwl/seonghyeonweb
1. 이 폴더의 파일 전체를 저장소 맨 위에 업로드
2. 저장소 **Settings → Pages → Branch: `main` / `(root)` → Save**

© 2026 김성현(2406005)
