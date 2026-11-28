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
| `reset` | signup | 오류 메시지 초기화 |

## 본인 사진 넣기
`images/` 폴더에 아래 이름으로 사진을 넣으면 자동으로 표시됩니다. (없으면 기본 아바타가 보입니다)
- `images/profile1.jpg` — 원본 증명사진 (현재 본인 사진 적용됨)
- `images/profile2.jpg` — 밝기·색감 보정 사진 (사진 클릭 시 전환)

## GitHub Pages 배포
1. GitHub에서 새 저장소 생성 (예: `my-profile`, Public)
2. 이 폴더의 파일 전체를 저장소 루트에 업로드 (`index.html`이 최상위에 있어야 함)
3. 저장소 **Settings → Pages → Branch: `main` / `(root)` → Save**
4. 1~2분 후 `https://<깃허브아이디>.github.io/my-profile/` 에서 확인

© 2026 김성현(2406005)
