# Shanghai Field Trip Hub — v0.15.0 · SCHEDULE 일정표 통합 · 기업 상세정보 (2026-12-20)

## 🗂 v0.15.0 — SCHEDULE 일정표 하나로 통합 · 기업 상세정보 (2026-12-20)

- 반복되던 DAY BY DAY · FIELD VISITS 섹션 삭제. 전체 일정표(디자인 · 색상 · 날짜 구성 유지)만 남김.
- 일정표의 기관명 옆에 펼치기 화살표 추가. 모바일(899px 이하)은 기관명 바로 아래에서 인라인으로 펼쳐지고(기본 모두 접힘, 스크롤 이동 없음), PC(900px 이상)는 모달(`<dialog>`, Esc · 바깥 클릭 · ✕로 닫기).
- 상세정보 구성(접이식 중첩 없음): 유형 → 기업 소개 → 주요 사업 · 기술 / 사업모델 · 시장 / 공개 협력 → (WuXi) 시설 → BIM 현장학습 관점에서 주목할 부분(`ORGS[].bimFocus`) → (WuXi) 방문 프로그램 → 방문 안내 → 중문 · 영문 방문지 주소 → 주소 복사 · 高德地图 · 공식 홈페이지 → 출처.
- 기업 사진(`ORGS[].photos`, 최대 2장)은 사용 가능한 실제 사진을 확보한 경우에만 표시. 이번 버전은 확보한 사진이 없어 사진 영역을 표시하지 않음.
- 기존 딥링크 `itinerary.html#org-<id>`(방문기관 목록 페이지 등) → 모바일은 해당 기관 상세 펼침, PC는 모달 열림.
- 변경 파일: `itinerary.html` · `js/data-trip.js`(bimFocus 추가, Nona 안내 문구 중복 주소 제거) · `css/style.css`(끝에 v0.15.0 블록) · `README.md`. 다른 페이지 · Apps Script 변경 없음.

## 📍 v0.14.3 — 방문기관 주소 업데이트 · 일정표 링크 · 상단 설명 너비 (2026-12-20)

- 방문기관 7곳 모두 중문 · 영문 주소 병기(카드 기본 화면은 중문 주소 우선, 中文/영문 주소 복사, 高德地图 검색어를 실제 방문지로 변경).
  - Biointron: 同浦智慧产业园（上海市浦东新区沈梅路99弄1-9号）
  - Med-Fine Capital: 上海市浦东新区耀元路150号上海SK大厦3605室
  - Nona Biosciences · Harbour BioMed: 같은 방문지 上海市徐汇区枫林路388号枫林国际中心一期B座6楼 (Nona의 Cailun Road 주소와 '두 회사 주소가 다름' 안내 삭제)
  - SS&C Intralinks: 上海市浦东新区陆家嘴环路1000号恒生银行大厦15楼111单元 / Unit 111, 15F, Hang Seng Bank Tower …, Shanghai 200120
  - SICCAS · WuXi Biologics · 임시정부 청사 주소는 유지. 중문 주소 미확인 안내 삭제.
- SCHEDULE: 전체 일정표 · 상세 일정의 기관명 링크 밑줄 제거(hover 시 색상 변화, 키보드 focus 외곽선 유지).
- 페이지 상단 설명 문단(`.page-head__desc`)의 62ch 너비 제한 해제 → 콘텐츠 너비 사용.

## 🐟 v0.14.2 — 넙죽이 아이콘 · 헤더 로고 글씨 (2026-12-19)

- `assets/icons/` 추가(최종 넙죽이 아이콘 세트). 헤더 심볼을 `shanghai-badge.png`로 교체(PC 40px · 모바일 36px).
- 모든 공개 HTML: 기존 SVG data URI favicon 제거 → `favicon.ico` · `favicon-32.png`, Apple Touch Icon `shanghai-app-180.png`, `manifest.webmanifest` 연결(아이콘 링크 `?v=1`).
- `manifest.webmanifest` 신규(이름 BIM Shanghai Field Trip, 192 · 512 · maskable 512). 서비스 워커 · 오프라인 기능 없음.
- 헤더 글씨: KAIST BIM 18px, Shanghai Field Trip Hub 14px(PC). 모바일은 두 줄(18px / 13px)로 헤더 높이 안에 표시.
- 기존 홈 화면 바로가기는 아이콘이 자동으로 바뀌지 않을 수 있음 → 바로가기를 삭제 후 다시 추가.

## 🔧 v0.14.1 — 영문 UI 복원 · SCHEDULE 표 정리 · 12/27 일정 · 방문기관 주소 (2026-12-19)

- 메뉴(Home · Schedule · Shanghai Guide · Prep · 중국어 회화 · My Trip), 상단 띠, 페이지 kicker, HOME 섹션 제목(TRIP AT A GLANCE · MY TRIP), D-day 라벨(Departure), 상태 태그(CONFIRMED 등)를 v0.13 영문 UI로 복원. 한국어 본문 · Pretendard · 모바일 가독성은 유지.
- SCHEDULE 전체 일정표 · 상세 일정: 카드 왼쪽 강조선과 카테고리 배경색 제거, 흰 배경 + 얇은 테두리, 일정 종류는 작은 컬러 태그로만 구분.
- 12/27 '호텔 체크인 및 조별 사전활동' → '호텔 체크인'(HOME 요약 · 일정표 · 상세 공통).
- 방문기관: '방문 장소 추후 안내' · '기관 공식 주소 · 참고용' 문구 삭제(`visitPlace: "tbd"` 제거), 확인된 기관 주소를 방문지 주소로 표기. Nona · Harbour BioMed는 각 기관 주소를 따로 표시(공동 프로그램 장소는 단정하지 않음). 12/28 · 29 저녁 간담회 장소 미정 안내와 단체 석식 비공개는 유지.

## 📱 v0.14.0 — 모바일 우선 GUIDE · PREP 개편, 전체 페이지 글꼴 · 스타일 통일

- **공통 글꼴:** Pretendard(SIL OFL 1.1 · 공식 동적 서브셋, `assets/fonts/pretendard/`, 라이선스 동봉)를 자체 호스팅합니다. 외부 CDN 없음. 브라우저는 화면에 쓰인 글자 범위의 조각 파일(각 30~40 KB)만 받습니다. 중국어 간체는 `--font-zh`(PingFang SC · Noto Sans SC/CJK SC · Microsoft YaHei)로 대체합니다. 모든 페이지가 `css/style.css` 한 곳에서 글꼴 · 크기 · 굵기 · 줄간격을 관리합니다.
- **타이포그래피:** 본문 16px(카드 15px) · 보조 13~14px · 최소 12px · 줄간격 1.6. 고정폭 글꼴 · 영문 대문자 · 넓은 자간을 정리했고, 장식 번호(01 · 02)와 영문 부제를 숨겼습니다. 버튼 · 복사 · 길찾기 · 필터의 터치 영역은 44px 이상입니다.
- **한국어 표시:** 메뉴(홈 · 일정 · 상하이 가이드 · 출국 준비 · 중국어 회화 · My Trip), 상단 띠, 페이지 소제목, 상태 태그(확정 · 미정 등), HOME 일정 제목을 한국어로 바꿨습니다.
- **GUIDE:** 전체 일러스트 지도와 지역 선택은 그대로입니다. 지역을 고르면 제목 바로 아래 관광 · 음식 · 카페 · 쇼핑 필터가 나오고 모바일에서는 화면 위에 고정됩니다. 상세 지도는 「지역 지도 보기」로 접어 두었습니다. 장소 카드는 사진 썸네일, 카테고리 · 지역, 한국어 · 중국어 이름, 한 줄 특징, 高德地图, 중국어 이름 복사만 보여 주고, 주소 · 영업시간 · 메뉴 · 방문 팁 · 사진 출처는 「상세 정보」를 펼쳐야 보입니다. 브랜드 · 배달 추천과 기념품 체크리스트는 각각 접이식 영역입니다.
- **사진 없는 신규 장소 비공개:** v0.13.1의 신규 13곳과 v0.11.7의 「맛집 더 보기」 4곳을 GUIDE 목록 · 검색에서 뺐습니다(`GUIDE_SPOT_DRAFTS` 전부 `listed: false`, 데이터만 보존). 기존 58곳은 그대로입니다. 디즈니 캐릭터 인형의 구매처는 문구로 안내합니다.
- **PREP:** 「출국 전 준비」(체크리스트 · 입국 · 앱 · 카드 등록 · 통신 · 짐)와 「현지에서 쓰기」(결제 · 택시 · 지하철 · 배달 · 식당 예약 · 지도 · 중국어 문구 · 공항 이동 · 현지 팁 메뉴) 두 탭으로 나눴습니다. 사용법은 번호 단계로 짧게 보여 주고, 출처 · 상세 조건은 펼치기 영역에 두었습니다. 예전 주소(`#prep-airport` 등)도 해당 메뉴로 열립니다. 체크리스트 ID와 저장 키는 바꾸지 않았습니다.
- **유지:** 단체 석식 식당 비공개, MY TRIP 연결 · 로그인, Apps Script · Google Sheets(수정 없음).
- **검증:** 320 · 375 · 390 · 430px · PC 1280px에서 가로 스크롤, 12px 미만 글자, 40px 미만 버튼, 잘린 버튼 글자가 없는지 확인했습니다. 지역 카드 합계는 58곳입니다.
- 수정 파일: 모든 HTML(글꼴 연결 · 한국어 라벨 · 하단 버전) · `css/style.css` · `js/main.js` · `js/home.js` · `js/data-guide.js` · `guide.html` · `prep.html` · `assets/fonts/pretendard/*` · `README.md`.

## 🍜 v0.13.1 — GUIDE 장소 · 브랜드 보강, PREP 앱 실전 팁, 단체 석식 식당 비공개 (GUIDE · PREP · SCHEDULE)

- **기준 자료:** 운영진이 정리한 「상하이 여행 자료 정리본」(공개 인스타그램 게시물 148개 · 335곳). 원본 파일과 수집 계정 정보는 저장소에 넣지 않았고, 원 게시물 링크만 출처로 남겼습니다.
- **GUIDE 장소 더 보기 +13곳 (`GUIDE_SPOT_DRAFTS`, `listed: true`):** 다후춘 · 경운화 · 후시라오농탕면관 · 홍쿠이지아 · 신세계 다이마루(와이탄) / 디즈니 스토어 루자쭈이(푸동) / 프라다 룽자이 · 사계민복(정안) / 누데이크(신천지) / 메탈핸즈(쉬자후이) / 라오지스 · 동북사계교자왕 · 푸푸 상하이(우캉·안푸). 지점 · 주소 · 운영은 미쉐린 · 상하이시 정부 · SmartShanghai · 공식 사이트 · 2026 방문기로 확인했습니다(2026-12-19). 사진이 없어 정보형 목록과 검색에만 나오고, 지역 지도 핀은 넣지 않았습니다. 목록 이름 "맛집 더 보기" → "장소 더 보기"(관광 · 카페 · 쇼핑 필터를 따름), 영업시간 · 팁 · 출처(확인 자료 / 원 게시물) 표시.
- **기존 장소 보강 (`GUIDE_SPOT_UPDATES_V0131`):** 헌지우이치엔(WeChat 원격 줄서기 경로) · 와이탄(겨울 경관조명 18:00–22:00 · 연말 연장 공지) · 런허관 · 이백게 · monogram · 북와이탄 tip, 점도덕 별칭. 카드 수는 58곳 그대로.
- **04 브랜드 · 배달 추천 (`GUIDE_BRANDS`):** 지점을 특정하지 않는 체인 19개(식사 9 · 음료·디저트 9 · 마트 1). 기념품 섹션의 "차음료 · 간식 체인" TIP은 이 섹션으로 옮겼습니다. 할인 · 가격 정보는 넣지 않았습니다.
- **기념품 구매처:** 상하이 디즈니 캐릭터 인형 → 디즈니 스토어 루자쭈이 연결, 헬로키티 딤섬 굿즈 → 산리오 宏伊国际广场店 보도 안내. 나머지 "구매처 확인 필요"는 유지(근거 부족). 기념품 38개 그대로.
- **PREP:** 04 결제 — 네이버페이 결제 방식(QR 보여주기 · 스캔) 보강, 카드사 앱 유니온페이 QR(백업) 신규. 06 — 푸둥공항 G · H 탑승구는 셔틀열차로 위성청사 이동. 07 — DiDi 등급 · 휴대폰 끝 4자리 확인 팁. 09 — 화장실 「扫码取纸」. **10 앱 실전 팁 신규** — 메이투안 배달 · 호텔 수령(요청사항 중국어 문구 복사), Amap 즐겨찾기, 따종디엔핑 · 미니프로그램 원격 줄서기, 트래블월렛 N빵결제. 종료 · 기간 한정 할인 행사는 넣지 않았습니다. 체크리스트 id · 저장 키 변경 없음.
- **SCHEDULE 단체 석식:** 12/27 · 12/30 단체 석식 식당명 · 주소 · 지도 링크를 공개 파일에서 삭제하고 "장소는 MY TRIP에서 확인"만 표시합니다(`VENUES`에서 삭제, `venueNote`). 일정명과 단체 석식 일정은 유지.
- **유지:** 전체 지도 일러스트, 지역별 상세 지도(실제 지도 데이터 확보 전까지 기존 그대로), MY TRIP · 로그인 연결, Apps Script · Google Sheets(수정 없음).
- 수정 파일: `guide.html` · `prep.html` · `itinerary.html`(하단 버전 표기만) · `js/data-guide.js` · `js/data-trip.js` · `css/style.css`(끝에 v0.13.1 블록) · `README.md`.


## 🗺 v0.13.0 — SHANGHAI GUIDE 전체 지도 일러스트 · 문구 정리 (GUIDE만 수정)

- **전체 지도(지역 선택):** Higgsfield로 만든 AI 일러스트(4:3, 글자 없음)를 배경으로 쓰고, 지역 표시(점 + 지역명)와 클릭은 HTML로 얹었습니다. 장소 개수 · 캡슐 · 그림자 · 두꺼운 테두리 없음. 지역명은 건물 그림을 가리지 않는 자리에 두고, 좁은 화면에서 겹치면 자동으로 방향을 바꿉니다.
- **정렬 검증:** 좌표 기준 지도(서 121.4035 · 동 121.5465 · 남 31.170 · 북 31.262)와 겹쳐 황푸강 · 쑤저우허 형태 일치, 랜드마크 그림은 기준점에서 가로 폭의 약 1.5~2.5% 이내.
- **안내:** 지도 아래 "AI로 만든 일러스트 지도입니다. 실제 축척 · 위치와 다르니 길찾기는 각 장소의 高德地图 버튼을 이용하세요." 표시.
- **이미지:** `assets/guide/maps/overview-illust-1448.webp`(130 KB) · `-1024.webp`(66 KB), srcset. 이미지를 불러오지 못하면 기존 SVG 스케매틱 지도로 자동 전환.
- **설정:** `js/data-guide.js`의 `GUIDE_OVERVIEW_ILLUST`(이미지 · 지역 표시 위치). 장소 58곳 · 기념품 38개(사진 카드 36 + 메모 2) 데이터는 변경 없음.
- **문구 정리:** 기념품 제목 "기념품 체크리스트 · SOUVENIRS"(개수 · "기존 33 + 추가 5" 삭제), 기념품 카드 "추가 후보" 표시 삭제, "추가 맛집" → "맛집 더 보기", 하단 "REGION-FIRST" 삭제. 실사/AI 이미지 구분 · 출처 · "구매처 확인 필요"는 유지.
- **유지:** 지역별 상세 지도(개선은 추후), 검색 · 필터 · 카드 연결 · 高德地图 · 기념품 구매처 연결.
- 수정 파일: `guide.html` · `js/data-guide.js` · `css/style.css`(끝에 v0.13.0 블록, 기념품 모바일 제목 규칙 삭제) · `assets/guide/maps/overview-illust-*.webp` · `README.md`.


KAIST BIM Shanghai Field Trip(2026.12.27~12.31)을 위한 **공개 여행 안내 허브**입니다.
"상하이에서 무엇을 하고, 무엇을 준비하고, 어디를 볼 수 있는가"에만 집중하며, 실제 참가자 운영
(체크인·버스 탑승·룸 배정·택시팀·정산 등)은 별도의 Private Participant Portal에서 처리합니다.

## 📅 v0.12.0 — 출국 전 공식 일정 업데이트 (2026-12-19 · HOME · SCHEDULE · PREP)

기준 자료: 2026-12-19 받은 「KAIST BIM 겨울 중국(상하이) 해외현장학습 프로그램 2026년 12월 일정표 - 1안」(주최측 확인: **최종 확정본**), 단체 석식 예약 확인(식당 정보는 MY TRIP 전용).

- **방문기관 6 → 7곳 (`js/data-trip.js` `ORGS`):** Shanghai Jiao Tong University 카드 삭제. 중국과학원 상하이규산염연구소(SICCAS, 12/29 오전) · SS&C Intralinks Greater China Team(12/30 오전) 카드 신규 작성(공식 홈페이지 · 공식 발표 기준, 확인일 2026-12-19). Nona Biosciences를 12/30 오전 → **12/28 오후**(Harbour BioMed와 한 일정)로 이동. Harbour BioMed · Nona · WuXi 카드의 일정 관련 문구 수정.
- **미확정 방문 장소 구분 (`ORGS[].visitPlace: "tbd"`):** Nona Biosciences · Harbour BioMed · SS&C Intralinks는 실제 방문 장소가 확정되지 않았습니다(SICCAS는 아래 추가 확인으로 확정). 카드의 주소 제목을 "기관 공식 주소 · 참고용 (방문 장소 아님)"으로 바꾸고 "정확한 방문 장소는 추후 안내합니다" 안내를 붙였습니다. 복사 · 지도 버튼도 "기관 주소"로 표시합니다. SCHEDULE 일정 줄과 방문 회사 목록에도 "방문 장소 추후 안내"가 붙습니다. Biointron · Med-Fine Capital · WuXi Biologics는 기존 방문지 주소 표시 그대로입니다.
- **날짜별 일정 (`ITINERARY`):** 점심(조별 · 개별), 저녁 프로그램(탐방 준비회의 · 산학협력 교류 간담회 · 산업협력 교류 간담회 · 성과 공유 및 종합 평가회의), 12/30 오후 대한민국 임시정부 청사 단체 탐방 반영. HOME Trip at a Glance(`summary`)와 SCHEDULE이 같은 데이터를 씁니다.
- **단체 장소 (`VENUES` 신규):** 임시정부 청사(공개 유적지)만 이름 · 주소 · 高德 링크 · 주소 복사를 표시합니다. 단체 석식 식당은 v0.13.1부터 공개하지 않습니다(MY TRIP 안내). **예약자 · 인원 · 예약 시각 · 연락처 · 결제 정보는 넣지 않았습니다.** 12/28 · 12/29 교류 간담회는 일정만 두고 "장소는 추후 안내"로 표시합니다(`venueNote`).
- **SCHEDULE 화면 (`itinerary.html` · `css/style.css` 끝 블록):** 항목마다 `공식 방문 / 단체 프로그램 / 조별 · 개별` 태그와 단체 장소 박스를 추가했습니다. 기존 카드 · 접이식 · 링크 구조는 그대로입니다.
- **PREP 02 무비자:** 한국 등 49개국 일방적 무비자 **2028-12-31 24시까지** 연장. 출처는 중국 외교부 영사국 공지 원문(「关于延长单方面免签政策的通知」, 2026-12-01, cs.mfa.gov.cn)입니다. 온라인 입국신고서 안내는 공식 안내와 같아 변경 없음.
- **운영진 추가 확인 반영(2026-12-19):** SICCAS 방문지를 **창닝 캠퍼스**(上海市长宁区定西路1295号)로 확정하고 참고용 표시 · 자딩 캠퍼스 주소를 삭제했습니다. SS&C Intralinks 주소를 "15F, Hang Seng Bank Tower, No. 1000 Lujiazui Ring Road, Shanghai"로 고쳤습니다(방문 장소 추후 안내 표시는 유지). Nona Biosciences · Harbour BioMed는 공동 방문 장소가 미확정이라 참고용 표시를 유지합니다.
- **WuXi Biologics 방문 프로그램 (`ORGS[].program`):** 기업 측 제공 프로그램(Welcome & Introduction → WuXi Biologics Introduction → Shanghai Fengxian Site Tour[Exhibition Hall and Remote Smart Lab · CCPD · DSPD · NPP] → XDC Capability Overview → 교류 간담회)을 FIELD VISITS 카드의 접이식 영역으로 추가했습니다. 세부 시각 · 발표자 이름은 넣지 않았고, 변경될 수 있다는 안내를 붙였습니다. 방문일은 12/29 그대로입니다.
- **SCHEDULE 정보 구조 개선 (`itinerary.html` · `css/style.css` 끝 블록):** 01 FULL SCHEDULE — 12/27~31 전체 일정표(PC: 오전 · 오후 · 저녁 × 5일 표, 900px 미만: 날짜별 세로 배치, 펼침 없이 전부 표시). 공식 방문(초록) · 단체 프로그램(남색) · 식사 · 교류(코랄) · 개인 · 조별(회색 점선) · 이동을 색과 글자로 구분하며, 점심은 오후 칸 맨 위, 시간대 없는 항공 이동은 오전 칸에 둡니다. 02 DAY BY DAY · FIELD VISITS — 기존 FIELD VISITS 섹션을 없애고 날짜별 상세 일정 바로 아래에 그날의 기관 카드를 둡니다. 카드는 기관명 · 날짜 · 유형 · 핵심 사업 · 방문지(또는 '방문 장소 추후 안내')를 항상 보여 주고, 소개 · 방문 안내 · 방문 프로그램 · 주소 · 지도 · 출처는 '자세히' 접이식에 그대로 있습니다. 전체 일정표 · 상세 일정의 기관명과 기존 `itinerary.html#org-…` 딥링크는 해당 카드로 이동해 '자세히'를 펼칩니다. 일정표는 `ITINERARY` · `ORGS`에서 그려지며 별도 데이터가 없습니다. 원본 일정표 이미지는 저장소에 올리지 않았습니다.
- **방문 회사 목록(`host-orgs.html`):** 개수 문구(6 → 7곳)와 하단 버전만 수정.
- **수정하지 않음:** GUIDE(`guide.html` · `js/data-guide.js` · 이미지), 중국어 회화 · MP3, MY TRIP(`js/config.js`) · 로그인, PREP 체크리스트 id · 저장 키. 숙소 · 참가자 · 항공편 · 집합 시간 · 방 배정 정보는 추가하지 않았습니다(v0.11.10 원칙 유지).
- 수정 파일: `js/data-trip.js` · `itinerary.html` · `index.html`(버전 표기) · `prep.html`(버전 표기) · `host-orgs.html` · `css/style.css` · `README.md`.

## 🧭 2026-11-06 — 참가자용 PREP에서 ASK/Q&A 연결 제거

- 공개 참가자용 `prep.html`의 ASK 접이식 메뉴, Vercel Q&A iframe, 새 창 링크, 관련 전용 스타일과 지연 로딩 코드를 제거했습니다.
- PREP 01 체크리스트 및 02~09 섹션은 그대로 유지합니다. 체크리스트 항목의 `id`, 순서, 저장 키는 수정하지 않았습니다.
- MY TRIP 연결과 공식 일정, GUIDE, 중국어 회화 기능도 변경하지 않았습니다.
- 별도 Q&A 프로젝트의 코드 및 과제용 자료는 삭제하지 않았습니다. Vercel 접근 보호는 별도로 관리합니다.
- 수정 파일: `prep.html`, `README.md`.

## 🔒 v0.11.10 — 공개 숙소 정보 제거 (개인정보 보호 · 참가자 안전)

- **원칙:** 실제 숙소의 이름 · 중국어명 · 주소 · 지도 링크 · 전화번호 · 숙박 관련 상세 정보와 공항에서 숙소까지의 상세 경로는 공개 저장소 어디에도 두지 않고, MY TRIP(Private Participant Portal) 로그인 후에만 안내합니다. 화면에서 숨기는 방식이 아니라 공개 소스 · 데이터에서 삭제했습니다.
- **`js/data-trip.js`:** `HOTEL_INFO`와 `PLACES`의 실제 숙소 항목(`stay-hotel`)을 삭제하고, 안내 문구 `STAY_NOTICE` 하나만 둡니다. `PREP.hotel` → `PREP.stayNotice`. 입국신고서 단계 문구, 체크리스트 `hotel-address-saved` 문구(id는 저장 키라 그대로)를 MY TRIP 확인으로 바꿨습니다.
- **PREP 02 입국 준비:** 숙소 영문명 · 주소 카드 → MY TRIP 안내 카드. 입국신고서 작성 방법 · 무비자 안내는 그대로입니다.
- **PREP 06 공항 → 숙소:** 숙소 중국어명 · 주소 · 高德 링크, 하차역 · 마지막 구간, 숙소까지의 소요 · 요금을 삭제했습니다. PVG · SHA 교통수단(Maglev · 지하철 · 택시/DiDi)의 일반 안내와 `网约车 · E-Hailing` 승차장 안내는 유지합니다.
- **SCHEDULE:** 실제 숙소 카드를 삭제했습니다. SCHEDULE은 01 DAY BY DAY · 02 FIELD VISITS로 구성되며 숙소 섹션은 없습니다(숙소 정보는 MY TRIP).
- **참고:** 이 수정 이전 커밋에는 과거 숙소 정보가 남아 있습니다. 기록 재작성 여부는 저장소 관리자가 따로 결정합니다.
- 수정 파일: `js/data-trip.js` · `prep.html` · `itinerary.html` · `README.md`.

## 🧳 v0.11.9 — PREP 출국 준비 통합: 여정기획팀 OT 자료 반영 (PREP · Schedule 숙소)

여정기획팀 OT 자료(2026.10) 2~6쪽 중 기존 PREP에 없거나 설명이 부족한 내용만 보강했습니다. 정책 · 수수료 · 요금은 공식 출처로 2026-10-29에 다시 확인했습니다.

- **구성:** 01 체크리스트 · **02 입국 준비(신규)** · 03 필수 앱 · 04 결제 · 05 통신 · **06 공항 → 숙소(신규)** · **07 지하철 · 택시 타는 법(기존 이동 카드 이동 + 사용 단계)** · 08 짐 · 보조배터리 · 현금 · 09 현지 방문 팁. 02~09는 기존 접이식 구조이며 `prep.html#prep-airport`처럼 섹션 주소로 들어오면 해당 섹션이 펼쳐집니다.
- **02 입국 준비:** 한국 일반여권 무비자(2026.12.31 24시까지 · 최대 30일, 중국비자신청서비스센터 공지) · NIA 공식 온라인 입국신고서(무료 · 사전 작성은 선택 · 현장 종이 작성 가능)(숙소 정보는 v0.11.10부터 MY TRIP 안내).
- **04 결제:** Alipay · WeChat Pay 카드 등록 경로, 해외카드 수수료(1회 200위안 이하 무료 · 초과 시 약 3% · 결제 화면에서 최종 수수료 확인).
- **05 통신:** 로밍과 여행용 eSIM 차이(연결 방식에 따라 해외 서비스 가능 여부가 다름), 현지 Wi-Fi 제약, VPN 주의, 출국 전 인증 이유. 체크리스트 문구에서 VPN 제외.
- **06 공항 → 숙소:** PVG 3가지(Maglev · 지하철 · 택시/DiDi) · SHA 3가지(T2 · T1 지하철 · 택시/DiDi)의 일반 안내 · 장단점, `网约车 · E-Hailing` 승차장 안내. 숙소 목적지 · 상세 경로 · 단체 이동 · 집합 시간은 MY TRIP 안내(v0.11.10).
- **07 · 08 · 09:** Alipay 지하철 QR · DiDi 호출 3~4단계, 보안검색, 해외 터치카드 대안 / 멀티 어댑터 · 휴대용 티슈 · 비상금(권장 100~200위안 병기) / 스쿠터 · 횡단보도 · 귀중품 · 화장실.
- **체크리스트:** 기존 id 7개는 그대로(문구만 보완), 새 id 4개 추가(`arrival-card` · `hotel-address-saved` · `transport-ready` · `adapter-pack`). 저장 키(`kaistbim_shanghai_v05_prep_checklist`)를 바꾸지 않아 기존 체크 상태가 유지됩니다.
- **공개 정보만:** 숙소 · 참가자 · 항공편 · 방 배정 · 집합 시간은 넣지 않습니다(숙소는 v0.11.10에서 제거). OT PDF 원본은 저장소에 올리지 않았습니다.
- **03 필수 앱 아이콘:** 앱 카드 7개(Alipay · WeChat · Amap · Xiaohongshu · DiDi · Meituan · Dianping)에 App Store 공식 아이콘을 40px로 표시합니다(`assets/prep/apps/*.webp`, 출처 `assets/prep/apps/SOURCES.md`). 파일이 없으면 이름 첫 글자 칸으로 대체됩니다. 받는 방법: `tools/download_prep_app_icons.sh`.
- **09 현지 방문 팁:** 이름을 바꾸고(현지 여행 팁 → 현지 방문 팁) 카드 7개를 "안전 · 소지품 / 식당 · 음료 / 화장실 · 문화" 묶음 목록으로 정리했습니다(PC 2열 · 모바일 1열, 높이 강제 없음, 내용 그대로).
- **숙소:** v0.11.9에서 추가했던 실제 숙소 카드 · 데이터는 v0.11.10에서 삭제했습니다. SCHEDULE에는 숙소 섹션이 없고(01 DAY BY DAY · 02 FIELD VISITS), 공식 일정 · 방문 기업 카드는 그대로입니다.
- 새 그리드(통신 · 결제 등록 · 공항 경로 · 이동 · 짐)에서 PC 2·3열 카드가 12px 어긋나던 여백을 정리했습니다(v0.11.5와 같은 원인).
- 수정 파일: `prep.html` · `itinerary.html` · `js/data-trip.js` · `css/style.css`(끝부분 PREP 블록 추가) · `README.md` · `tools/download_prep_app_icons.sh` · `assets/prep/apps/*`. HOME · GUIDE · 중국어 회화 · MY TRIP(`js/config.js`) · Apps Script는 건드리지 않았습니다.

## 🗺 v0.11.7 — Guide 58곳 · 실사 로컬화 · 추가 맛집 · 기업 소개 정리 (Guide · Schedule만 수정)

- **실사 로컬화:** Wikimedia에서 실시간으로 불러오던 실사 27장을 `assets/guide/photos/*.webp`(16:10, 1280×800)로 저장소에 포함했습니다. 외부 이미지 요청 0. 저작자·라이선스·Commons 링크는 카드 크레딧에 그대로 표시됩니다.
- **장소 56 → 58곳:** 장위안(张园) · 정안조각공원(静安雕塑公园). Commons 실사(CC BY 2.0 / CC BY-SA 4.0, "(cropped)" 표시), 정안 지역 지도 핀 추가.
- **추가 맛집 4곳:** 와이탄 지역 카드 아래 정보형 목록(난샹만두 · 성용싱 · 지아지아탕바오 · 뤄춘거). 사진·지도 핀 없이 검색 · 高德 · NAME/ADDRESS 복사 지원. Matcha Wang · Apoli Itabakery는 비공개 후보(`GUIDE_SPOT_DRAFTS`).
- **장소명:** 1행 중국어였던 7곳을 한국어로(헌지우이치엔 양꼬치 · 런허관 · 둥거 · 칭즈 핸드크림 · 이백게 · 호공관 · 페이다츄). 三立方 · 上海第一食品商店은 유지.
- **지도 핀 라벨:** 카드 1행과 같은 이름으로 표시(지도 전용 축약 2곳: 스타벅스 로스터리 · M&M'S). 좌표·번호·ID는 그대로.
- **관광지 정보:** 예원(주소·시간·월요일 휴원·북문/남문) · 임시정부 청사 · 동방명주 · 상하이타워 · 와이탄 보강. 高德 검색어는 이 4곳에서 기존 이름 기반 유지(`amap_keyword`).
- **기념품:** 차음료 · 간식 체인 접이식 TIP 추가. 기념품 사진 37장은 변경 없음(사용권 미확인 상태 그대로).
- **Schedule:** 기업 6곳 소개를 공개자료 기준으로 보강하고, 모바일에서 개요 · 핵심 사업 · 주소/버튼을 먼저 보이고 상세는 접이식으로 정리. Biointron · Harbour BioMed 중문 주소 추가.
- 수정하지 않은 페이지: HOME · PREP · 중국어 회화 · 방문 회사 목록 (하단 버전 표기는 페이지별 마지막 수정 버전이라 그대로).

## 🛍 v0.11.6 — Guide 기념품 사진 카드 + 카드 정렬 (Guide · PREP만 수정)

- **기념품 사진 카드:** "03 기념품 체크리스트"를 상품 사진 + 한국어 상품명 + 원어명 + 구매처 카드로 바꿨습니다(PC 4열 · 태블릿 2열 · 모바일 2열, 카테고리 4개).
  표시 38개 = 기존 `GUIDE_SOUVENIRS` 33개(id 그대로) + 추가 후보 5개. 사진 카드 36개 + 사진 없는 항목 2개(하단 "그 밖의 쇼핑 메모").
- **사진:** 사용자가 수집해 전달한 상품 사진 37장의 웹용 사본(`assets/guide/souvenirs/`, 크롭·로고/워터마크 편집 없음).
  **출처·사용권은 미확인**이며 `assets/guide/souvenirs/SOURCES.md`에 원본 파일명·SHA256·우선 확인 대상을 기록했습니다.
- **구매처:** 기존 `shop_ids`가 있는 경우에만 Guide 장소 카드로 연결합니다. 그 외는 일반 업종명 또는 "구매처 확인 필요"로 표시합니다(임의 매장 지정 없음).
- **카드 정렬:** Guide 장소 카드 버튼을 2열 격자로 맞춰 같은 행의 버튼 줄이 나란히 정렬됩니다. PREP "02 필수 앱" 카드 높이·정렬을 맞췄습니다(CSS).
- 장소 56곳 · AI 이미지 라벨 25개 · 장소명 2줄 표기 · 지도 · 검색 · 복사 기능은 그대로입니다.
- **미해결(별도 과제):** Guide 실사 27장은 아직 Wikimedia에서 실시간으로 불러옵니다. 중국 현지에서는 표시되지 않을 수 있어 저장소 안 파일로 전환이 필요합니다(`tools/fetch_guide_photos.py`).

## 🏷 v0.11.4 — Shanghai Guide 장소명 2줄 표기 통일 (Guide만 수정)

- **카드 제목을 2줄로 통일:** 1줄 = 대표 장소명(한국어 통용명 → 널리 쓰이는 공식 영문 브랜드 → 불확실하면 원명), 2줄 = 중국어 원명(지점 포함).
  두 줄이 같으면 2줄은 표시하지 않습니다. 예: 와이탄 / 外滩 · POP MART / 泡泡玛特全球旗舰店 · 점도덕 / 点都德（中海环宇荟店）.
- **화면 표시 전용 필드:** `js/data-guide.js`의 `GUIDE_DISPLAY_NAMES`(id → [title, title_zh])가 실행 시 `title`·`title_zh`를 붙입니다.
  기존 `name`·`name_zh`·`aliases`·`address`는 그대로이며, 高德地图 검색 · COPY NAME/ADDRESS · Google 이미지 검색 · 지도 핀 라벨은 계속 기존 필드를 씁니다.
- **검색:** 새 대표 제목도 검색되고, 화면에서 빠진 대체 표기는 `GUIDE_EXTRA_ALIASES`로 보존했습니다(주가각 · 우캉대루 · 톈쯔팡 · 징안쓰 · 룽화사/룽화탑 · 쉬자후이 도서관 · 루프탑 · Mahlkönig Dirty 등).
- 장소 ID · 딥링크 · 이미지 56장 · AI 이미지 라벨 · 지역/필터/지도 핀 · 기념품 연결은 바뀌지 않았습니다. 기념품 "구매처" 링크만 같은 대표 제목으로 표시됩니다.

## 🖼 v0.11.3 — Shanghai Guide 이미지 56곳 완료 (Guide만 수정)

**실사 31장 + AI 콘셉트 이미지 25장 = 56곳 전체.** SVG placeholder를 쓰는 카드는 이제 없습니다(이미지 로드 실패 시에만 자동으로 placeholder로 돌아감).

- **추가 15곳:** 很久以前羊肉串 · CHARLIETOWN · 东阁 · 集雅 GATHERING · MINISO LAND · MondaySleepingClub · monogram · PANE · PHOTOWITH · 青稚护手霜 · 人和馆 · The Rooftop Bar · 三立方 · TAGI. · TOP TOY
  (`assets/guide/illustrations/*.webp`, `js/data-guide.js`의 `ready: true, ai: true`).
- 장소별 **단독 생성본**만 사용했습니다(콜라주를 자르거나 확대한 이미지 아님). 업종·상품·입점 형태(몰 내부 등)를 반영했고, 간판·로고·브랜드 글자·실제 캐릭터는 넣지 않았습니다.
- 모든 AI 카드에 `AI 이미지 · 실제 사진 아님` 배지가 붙습니다. 실사 31장과 v0.11.2의 AI 10장은 바꾸지 않았습니다.

## 🖼 v0.11.2 — Shanghai Guide AI 콘셉트 이미지 10곳 (Guide만 수정)

HOME · Schedule · PREP · 중국어 회화 · MY TRIP(Apps Script, `js/config.js`)과 기존 실사 31장은 건드리지 않았습니다.

- **적용 10곳:** 13DE MARZO · HARMAY · To Summer · Manner Coffee · 李百蟹 · POP MART · 点都德 · 费大厨 · Panlong Tiandi · TonTon
  (`assets/guide/illustrations/*.webp`, `js/data-guide.js`의 `ready: true, ai: true`).
- **모두 AI 생성 콘셉트 이미지(실제 매장 사진 아님)** — 카드 좌하단에 `AI 이미지 · 실제 사진 아님` 배지가 항상 표시되고, alt 텍스트에도 같은 내용이 들어갑니다.
  지역 대표 썸네일에는 쓰이지 않습니다(실사만 사용).
- **보류 15곳**은 기존 SVG placeholder를 그대로 씁니다. 업종·장면 불일치, 잘못된 간판, 실제 캐릭터·로고, 실제 위치와 다른 배경, 콜라주를 잘라 업스케일한 저해상도 이미지는 넣지 않았습니다.
  재제작 기준은 `assets/guide/ILLUSTRATION_BRIEF.md` 상단 참고.
- 점검 기록: `assets/guide/IMAGE_AUDIT.md`(장소별 상태), `assets/guide/README.md`.

## 🔊 v0.11.0 — 중국어 회화 MP3 음성 + HOME 일정 카드 정리

Guide(실사 이미지 · `js/data-guide.js` · `assets/guide/`) · PREP · Schedule · MY TRIP(Apps Script, `js/config.js`)은 건드리지 않았습니다.

- **중국어 회화 음성:** 25문장 모두 사전 생성 MP3(`assets/phrases/<카테고리>-<번호>.mp3`)로 재생합니다.
  - 모델 Kokoro-82M v1.1-zh(Apache-2.0), 화자 75번(`zm_041`, 남성), 기본 속도. 오프라인 생성 · 외부 TTS API 없음.
  - 25개 합계 약 273KB(평균 11KB · 1.8초). `preload="none"`이라 **누른 문장만** 받고, 이후엔 브라우저 캐시를 씁니다.
  - MP3를 받지 못하거나 재생할 수 없을 때만 기존 브라우저 음성(SpeechSynthesis, zh-CN)으로 대체합니다.
    사용자가 직접 정지한 경우에는 대체 음성이 시작되지 않습니다.
  - 문장 ↔ 파일 대응은 `js/data-phrases.js`의 `audio` 값입니다. **문장(`zh`)을 고치면 MP3도 다시 생성해야 합니다.**
  - 출처 · 생성 설정 · 라이선스: `assets/phrases/NOTICE.md`, `assets/phrases/LICENSE-Kokoro-Apache-2.0.txt`.
- **HOME:** Trip at a Glance Day 2에 "→ 선택 액티비티" 추가(시각 미표기). 공통 `.card + .card` 여백이 그리드 안에서
  같은 행 카드를 12px 밀던 문제를 `.glance-grid` / `.glance-card`로 수정 — 2열 이상에서 높이 · 정렬 통일, 모바일은 내용대로.

## 💬 v0.10.0 — HOME/PREP 정리 + 중국어 회화 탭 신설

Schedule · Shanghai Guide(실사 이미지 · `js/data-guide.js` · `assets/`) · MY TRIP(Apps Script 연결, `js/config.js`)은 건드리지 않았습니다.

- **HOME:** 상단 OFFICIAL SCHEDULE 주황 배너 삭제, Hero의 PREP MODE 표시 삭제(D-Day 유지),
  Trip at a Glance Day 1 · Day 4 요약 문구 수정(`ITINERARY[].summary` — HOME에서만 사용).
- **PREP:** 소개 문구 한 문장으로 정리, 상단 TRAVELER TIP 안내 삭제, 소제목 · 상태 라벨 한국어화,
  결제 백업에 네이버페이 추가(네이버 공식 보도자료 기준), 현지 여행 팁에 택시 뒷좌석 안전벨트 추가
  (도로교통안전법 제51조 기준, 벌금 미기재). 좁은 화면에서 상태 태그가 카드 밖으로 넘치던 문제를
  `.prep-card__head`(줄바꿈 허용)로 수정.
- **중국어 회화(`phrases.html`, `js/data-phrases.js`):** 6개 카테고리 25문장. 카드마다 한국어 · 간체자 ·
  한글 발음 · 병음 + 듣기(Web Speech API, zh-CN) · 복사(중국어만) · 크게 보기(기존 SHOW DRIVER 모달 재사용).
  파파고는 공식 사이트 링크만 제공. 정적 데이터만 사용하며 서버 요청이 없습니다. `#cat=<id>` 딥링크 지원.
- **메뉴:** 상단·하단 내비게이션이 6개가 됐습니다 — HOME · SCHEDULE · SHANGHAI GUIDE · PREP · 중국어 회화 · MY TRIP.

## 📅 v0.9.0 — SCHEDULE 공식 일정 반영 (Schedule/Home만 수정)

2026.12.27~31 학교 공식 일정표를 공개 SCHEDULE에 반영했습니다. 헤더·내비·색·타이포·카드 스타일,
Shanghai Guide, PREP, MY TRIP(Private Portal 연결), Apps Script/Google Sheets는 건드리지 않았습니다.

- **방문 순서:** 12/28 Biointron → Med-Fine Capital → Harbour BioMed · 12/29 Shanghai Jiao Tong University
  (Minhang Campus) → WuXi Biologics Shanghai(펑셴구, 우시시 아님) → WuXi Biologics 저녁 식사 · 12/30 Nona Biosciences ·
  12/27 항공 이동/상하이 도착 및 체크인 · 12/31 귀국.
- **공개 원칙:** 구체적인 시각(방문·항공·집합·체크인·버스·식사·이동 소요시간)은 화면뿐 아니라 `js/data-trip.js`
  데이터에도 넣지 않습니다(CSS로 숨기지 않음). 오전/오후/저녁 시간대만 씁니다. 호텔명·주소·체크인 시간,
  미확정 액티비티(단체석식, 선택/단체 Activity)도 표시하지 않습니다.
- **SCHEDULE 구성:** 01 DAY BY DAY(날짜별 시간대 + 방문처) → 02 FIELD VISITS(방문 순서대로 접이식 소개 카드:
  기관 성격, 소개, 핵심 기술, 방문 전에 알아두기, 방문지 주소, 주소 복사, 高德地图 검색, 공식 홈페이지, 출처).
  방문처 이름을 누르면 해당 카드가 펼쳐집니다. `itinerary.html#org-<id>` 딥링크도 동작합니다.
- **데이터:** `ITINERARY[].items[]`(slot/title/type/org_id), `ORGS[]`(공식 방문처 6곳, 배열 순서 = 방문 순서).
  과거 SAMPLE 방문기관 5곳·SAMPLE 저녁식사·`host-orgs/*.html` 상세 페이지는 삭제했고,
  `host-orgs.html`은 새 방문처 목록(→ Schedule 카드)으로 바뀌었습니다.
- **지도:** Shanghai Guide와 같은 高德地图 URI 검색(키·좌표 없음). 중국어 주소가 제공된 SJTU·WuXi는 그 주소로,
  나머지는 공식 중국어 명칭 + 上海로 검색합니다(제공된 영문 주소를 임의로 중국어로 번역하지 않음).

## 🗺 v0.8.0 — Shanghai Guide 지역 중심 구조 + 실사 이미지 확대 (Guide만 수정)

`guide.html`의 정보 구조와 카드 이미지만 바꿨습니다. 헤더·내비·색·타이포·카드 스타일, HOME/SCHEDULE/PREP/MY TRIP,
`js/data-trip.js`, Apps Script 연결은 건드리지 않았습니다. `GUIDE_SPOTS` 56곳의 기존 항목은 한 줄도 삭제·수정하지 않았습니다.

- **흐름:** 전체 스케매틱 지도 → 지역 선택(지도 또는 대표 사진이 있는 지역 카드) → 지역 설명 + 지역 상세 지도(번호 핀)
  → 카테고리 필터(전체/관광/음식/카페/쇼핑) → 장소 카드. SEE/EAT/SHOP/SOUVENIRS/MAP 5탭은 없앴고,
  카테고리는 지역 안의 2차 필터가 됐습니다. 페이지를 새로 나누지 않고 `guide.html` 안에서 전환됩니다.
- **지역 9개** (`js/data-guide.js` → `GUIDE_REGIONS`): 와이탄·난징동루·예원 / 북와이탄 / 푸동·루자쭈이 / 신천지·티엔즈팡 /
  난징시루·정안 / 우캉루·안푸루 / 융캉루·쉬자후이·룽화 / 천수·M50 / 근교·수향마을. 기존 `area` 값은 그대로 두고,
  `OTHER`였던 7곳은 `include`로 실제 위치의 지역에 넣었습니다. 지도 핀 좌표는 대략적인 상대 위치입니다(비례 지도 아님).
- **검색**은 모든 지역을 가로질러 결과를 보여 줍니다(한/영/중·한국어 별칭·대표메뉴·지역명 포함, 기념품도 함께 검색).
- **기념품** 33개는 페이지 하단의 접이식 "기념품 체크리스트"에 그대로 있고, 구매처는 해당 카드로 바로 이동합니다.
- **링크:** `#region=<key>`(예: `guide.html#region=wukang-anfu`), 기존 `#spot=<id>` 딥링크, 기존 `#see`/`#eat`/`#shop`/`#souvenirs`/`#map` 모두 동작합니다.
- **이미지:** 실사 8곳 → **28곳**. 모두 Wikimedia Commons API로 저작자·라이선스를 확인했습니다(`assets/guide/README.md`).
  나머지 28곳(주로 카페·식당·매장)은 **ILLUSTRATION_NEEDED**입니다. 일러스트가 준비될 때까지 기존 SVG placeholder를 유지하고,
  제작 브리프는 `assets/guide/ILLUSTRATION_BRIEF.md`에 있습니다. 장소별 점검 결과는 `assets/guide/IMAGE_AUDIT.md`를 보세요.
- **카드:** 이미지 16:10 통일, `loading="lazy"`, Commons `srcset`(500/960/1280). 이미지 클릭과 **PHOTOS ↗** 버튼은 같은 Google 이미지 검색으로
  연결됩니다(검색어 = 영문명 + 중국어명 + Shanghai). 高德地图 / NAME / ADDRESS 복사 / MORE는 그대로입니다.
- **사진 로컬화(선택):** `python3 tools/fetch_guide_photos.py` → `assets/guide/photos/*.webp`(1280×800 WebP)를 만든 뒤
  `js/data-guide.js`의 `GUIDE_LOCAL_PHOTOS = true`. 로컬 → Commons → placeholder 순으로 자동 fallback 됩니다.

## 🎨 v0.7.5 — Guide 카드 일러스트 시스템 + v0.7.4 데이터 보존

사진이 없는 카드의 placeholder를 "6개 타입 × 여러 변형(총 30종)" 일러스트 시스템으로 교체했습니다. 사진이 있는
카드는 그대로입니다. 모든 일러스트는 외부 파일 없이 `guide.html` 안의 inline SVG이며, 공통 아치 프레임 ·
같은 선 굵기 · 화이트/네이비/연한 블루 팔레트를 공유해 같은 시리즈처럼 보입니다.

| 타입 | 자동 적용 조건 (기존 필드만 읽음) | 변형(모티프) |
| --- | --- | --- |
| `see` | `tab: "see"` | skyline · map · street · watertown · temple · building · camera |
| `cafe` | `tab: "eat"` + `eatType: "cafe"` 또는 `"dessert"` | cup · teapot · cake · togo |
| `eat` | `tab: "eat"` + `eatType: "restaurant"` | table · bowl · steamer · skewer · wok |
| `shop` | `tab: "shop"` (category에 SOUVENIR/FOOD/GIFT가 없을 때) | bag · hanger · perfume · shelf · blindbox |
| `gift` | `tab: "shop"` + category에 `SOUVENIR` / `FOOD` / `GIFT` 포함 | box · snack · tote · postcard |
| `view` | `tab: "see"` + 이름/keywords에 night view·rooftop·observation·北外滩 등, 또는 `eatType: "bar"` | night · river · deck · rooftop |

**새 장소를 추가할 때**: `GUIDE_SPOTS`에 지금처럼 `tab`(+ 먹거리면 `eatType`)과 `category`만 맞게 넣으면 타입이
자동으로 정해집니다. 변형은 이름·중국어명·keywords·signature·aliases의 키워드(예: `羊肉串`→skewer, `茶`→teapot,
`点心`→steamer, `Water Town`→watertown)로 고르고, 매칭되는 키워드가 없으면 그 타입의 "중립" 변형 중에서 spot id
해시로 골라 카드마다 조금씩 다르게 보입니다. 원하는 모티프를 직접 고르고 싶으면 spot에 선택 필드
`illustration: "cafe"` 또는 `illustration: "eat:steamer"`를 추가하면 됩니다(필수 아님).
새 모티프를 만들려면 `guide.html`의 `GUIDE_ILLUSTRATIONS`에 `{ label, art }` 한 항목을 추가하고,
필요하면 `guideIllustrationFor()`에 키워드 한 줄을 추가하세요.

## 🔎 v0.7.3 — 사진 없는 카드 정리 + Google 이미지 검색 연결 (Guide만 수정)

- 사진이 없는 모든 카드에 카테고리별 inline SVG 일러스트 placeholder(스카이라인/지도/카메라/쇼핑백/선물상자/
  접시·포크/컵/케이크/칵테일)와 옅은 패턴 배경을 적용 — 외부 이미지 파일 없음
- 상단 hero 영역 전체(카드 전체 아님)가 새 탭 Google 이미지 검색으로 연결
  (`https://www.google.com/search?tbm=isch&q=<encodeURIComponent(query)>`, `target="_blank" rel="noopener noreferrer"`),
  우상단에 작은 `PHOTOS ↗` 배지
- `data-guide.js`에 optional 필드 `image_search_query` 추가(56곳 모두 채움). 비어 있으면 `guide.html`이
  (1) 중국어명 + 上海 → (2) 영문명 + Shanghai 순으로 자동 생성
- 실제 사진이 있는 카드도 같은 hero 링크를 가지며, 사진 파일이 없거나 로드 실패 시 일러스트 placeholder로 자동 복귀
- Google 이미지 자체는 다운로드/저장하지 않습니다. Instagram 기능 없음. HOME/SCHEDULE/PREP/MY TRIP/Apps Script 미수정.

## 🖼 v0.7.2 — Shanghai Guide 이미지 레이어 (이 라운드에서 바뀐 것)

Guide의 **이미지 레이어만** 고쳤습니다. Guide 데이터·카드 구조·검색·지도·Apps Script 연결과
HOME/SCHEDULE/PREP/MY TRIP은 건드리지 않았습니다.

- 재사용 라이선스가 명확한 Wikimedia Commons 랜드마크 8곳(The Louis, The Stage(White Magnolia
  Plaza 외관), Wukang Mansion, 1000 Trees, The Bund, Oriental Pearl, Yu Garden, Jing'an Temple)에
  `image` / `image_alt` / `image_source_url` / `image_credit` / `image_license`(+선택 `image_context`)를 연결
- 카드 사진 우하단에 작은 `Photo: Author · License` 크레딧(누르면 Commons file page가 새 탭). CC0 /
  Public Domain은 라이선스명만 표시. `image_context`가 있으면 좌상단에 라벨 표시
  (The Stage → `WHITE MAGNOLIA PLAZA · EXTERIOR`, 지역 사진이면 `AREA VIEW`)
- 이미지 파일이 없거나 로드 실패 시 깨진 이미지 대신 기존 category placeholder로 자동 복귀
- 상업 매장(카페/식당/편집숍/팝마트 등)은 SNS·블로그·검색 이미지를 쓰지 않고 placeholder 유지
- 사진 파일은 `assets/guide/`에 두며(웹용 1200~1600px, 가능하면 500KB 이하), 원본 Commons 파일은 수정하지 않고
  리사이즈한 derivative만 저장합니다. 필요한 파일명은 `assets/guide/README.md` 참고.

v0.7.1은 **v0.7 "Shanghai Guide FINAL"의 QA/보완 라운드**입니다. Shanghai Guide 화면·데이터만
고쳤고, HOME · SCHEDULE · PREP · MY TRIP과 Apps Script 연결은 이번 라운드에서도 건드리지
않았습니다. 이번 라운드에서 바뀐 것:

- 한국어 별칭(`aliases[]`) 검색 지원 — "양꼬치", "곰돌이", "팝마트" 같은 실제 검색어로도 찾아짐
- 高德地图 링크를 `uri.amap.com/search` URI API 방식으로 교체 (API key 없이 PC 웹검색 + 모바일
  앱 실행 시도)
- COPY 버튼을 COPY NAME(중국어명) / COPY ADDRESS(주소)로 분리
- `guide.html#spot=<id>` 딥링크 지원 (특정 카드로 바로 스크롤 + 하이라이트) — Guide 쪽만 준비,
  Schedule에서 실제로 연결하는 것은 다음 라운드 과제
- Guide 카드 사진 placeholder를 카테고리(SEE/CAFE/RESTAURANT/DESSERT/SHOP/BAR)별로 구분되는
  톤/아이콘으로 개선, `image`/`image_alt`/`image_source_url`/`image_credit` 필드 구조 추가(전부
  빈 값 — 실제 사진 없음)
- compaction 과정에서 누락됐던 사용자의 기존 수집 장소 33곳을 `GUIDE_RESEARCH_NOTES_EXTENDED`에
  원문 그대로 보존(화면 미노출)
- Guide 상단 DEMO strip 문구를 "FIELD GUIDE · Information Reference"로 교체 (다른 페이지의
  DEMO MODE strip은 그대로 유지)
- README를 현재 구조(Guide/Schedule 데이터 분리)에 맞게 정리

v0.7 "Shanghai Guide FINAL"에서 이미 만들어진 것 (이번 라운드에서 유지):

- Shanghai Guide를 SEE / EAT / SHOP / SOUVENIRS / MAP 5탭 구조로 개편
- Guide 전용 독립 데이터 파일 `js/data-guide.js` 도입 (`js/data-trip.js`와 완전 분리)
- AREA 공유 필터(8개 클러스터 + OTHER), EAT 내부 필터(RESTAURANT/CAFE/DESSERT/BAR)
- CANDIDATE/후보/SAMPLE/TBD/VERIFY/NOT CONFIRMED 같은 "일정 확정 여부" 표현을 Guide 화면에서
  전부 제거 (Guide는 일정관리 페이지가 아니라 정보공유형 가이드)

## 🗂 Shanghai Guide와 Schedule — 데이터가 분리되어 있습니다

이 프로젝트는 이제 **두 개의 서로 다른 데이터 도메인**을 가집니다. 하나를 고친다고 다른 하나가
바뀌지 않으니, 어디를 고쳐야 할지 헷갈리지 마세요.

| | Schedule (+ Home, Prep) | Shanghai Guide |
| --- | --- | --- |
| 데이터 파일 | `js/data-trip.js` | `js/data-guide.js` (완전 독립) |
| 성격 | 이번 Field Trip의 **일정** — 날짜·시간대(오전/오후/저녁)·방문기관 (시각·숙소 정보 없음) | 상하이의 **정보 라이브러리** — 언제든 참고할 수 있는 볼거리/먹거리/쇼핑/기념품 |
| 상태 표현 | `confirmed`/`candidate`/`tbd`/`demo`/`sample` 배지를 계속 사용 (일정이 아직 확정 전이라는 뜻이므로 의도적으로 유지) | CANDIDATE/후보/SAMPLE/TBD/VERIFY/NOT CONFIRMED 같은 "확정 여부" 표현을 쓰지 않음 |
| 주요 배열 | `ITINERARY`, `PLACES`, `ORGS`, `SAMPLE_DINNERS`, `FOOD_ITEMS`, `RESTAURANTS`, `SOUVENIR_ITEMS`, `PREP` | `GUIDE_SPOTS`(55곳), `GUIDE_SOUVENIRS`(33개 품목), `GUIDE_RESEARCH_NOTES` + `GUIDE_RESEARCH_NOTES_EXTENDED`(미검증 장소, 화면에 렌더링하지 않음) |
| 화면 | `index.html`, `itinerary.html`, `prep.html` | `guide.html` (SEE/EAT/SHOP/SOUVENIRS/MAP) |

`SOUVENIR_ITEMS[]`(data-trip.js)는 v0.6.1 당시 사용자 위시리스트를 옮겨둔 레거시 배열로, 이제
어떤 화면도 읽지 않습니다(더 이상 수정하지 말라는 지시에 따라 그대로 남겨둠). 현재 화면에 보이는
기념품은 전부 `js/data-guide.js`의 `GUIDE_SOUVENIRS`입니다.

**실제 일정이 확정되면**: 예를 들어 Day 3 자유시간에 실제로 방문할 식당이 정해지면, Schedule
쪽(`data-trip.js`)에 그 사실을 반영하는 것과는 별개로, 그 식당이 Guide에도 이미 있다면
`guide.html#spot=<GUIDE_SPOTS의 id>` 형태의 링크로 Schedule에서 Guide 카드로 바로 연결할 수
있습니다(딥링크 기능은 Guide 쪽에 준비되어 있고, Schedule에서 실제로 이 링크를 거는 작업은 아직
하지 않았습니다).

## 🔎 Shanghai Guide 사용법

- **탭**: SEE(볼거리) / EAT(먹거리·카페·바) / SHOP(쇼핑) / SOUVENIRS(기념품 품목) / MAP(지역
  스케매틱 지도)
- **AREA 필터** (SEE/EAT/SHOP 공유): ALL, NANJING EAST·BUND, NORTH BUND, NANJING
  WEST·JING'AN, WUKANG·ANFU, YONGKANG·XUHUI, XINTIANDI, LUJIAZUI, 1000 TREES, OTHER
- **EAT 내부 필터**: ALL / RESTAURANT / CAFE / DESSERT / BAR
- **검색창**: 이름(한/영/중) · 한국어 별칭(`aliases`) · 대표메뉴(`signature`) · 노트·팁·키워드를
  한 번에 검색합니다. 예: "양꼬치", "곰돌이", "팝마트", "게살국수"로 검색해도 해당 카드가
  나옵니다.
- **카드 기본 표시**: 사진(또는 카테고리별 placeholder) · 이름(한/영) · 중국어명 · category ·
  area · 한 줄 설명 · 주소 · 高德地图 버튼 · COPY NAME/ADDRESS 버튼
- **MORE(펼치기)**: 대표 메뉴/무엇을 사는 곳인지, 여행자 팁, 웨이팅·예약 참고, 신뢰 가능한
  영업시간, 키워드 — 전부 "변동 가능 · 당일 현지 지도앱 확인" 전제로 표시합니다.
- **高德地图 버튼**: `https://uri.amap.com/search?keyword=...&city=310000&view=map&src=bimfieldtrip&callnative=1`
  형태의 URI API 링크입니다. API key가 필요 없고, PC에서는 高德 웹검색, 모바일에서는 설치된
  高德地图 앱 실행을 시도합니다. keyword는 가능하면 중국어 상호명+주소를 함께 사용합니다.
- **MAP 탭**: 정확한 축척 지도가 아니라, 8개 지역 클러스터의 상대적 위치와 장소 수를 보여주는
  인라인 SVG 스케매틱 지도입니다(외부 지도 iframe·API key 없음). 핀을 누르면 그 지역 장소가
  아래에 나열됩니다.
- **딥링크**: `guide.html#spot=<GUIDE_SPOTS id>`로 접속하면 해당 카드가 속한 탭이 자동 선택되고,
  AREA/EAT 필터가 초기화된 뒤 그 카드로 스크롤 + 잠깐 하이라이트됩니다. 기존
  `#see`/`#eat`/`#shop`/`#souvenirs`/`#map` 해시도 그대로 동작합니다.
- **미검증 장소 보존**: 정확한 상호·주소를 확인하지 못한 장소는 `GUIDE_RESEARCH_NOTES`/
  `GUIDE_RESEARCH_NOTES_EXTENDED`(js/data-guide.js)에 원문 그대로 보존만 하고, 화면 어디에도
  렌더링하지 않습니다. 검증되면 `GUIDE_SPOTS`로 옮기면 됩니다.

## 🔐 Architecture at a glance

- **GitHub Pages = 공개 여행 안내(public travel info)만 담당.** 참가자 인증·개인정보·실시간 운영
  상태를 전혀 다루지 않습니다.
- **Google Apps Script = 실제 참가자 운영 앱(private participant portal).** 상세 일정, 집합
  시간/장소, 숙소/객실/룸메이트, Check-in, Bus Boarding, Taxi Team/정산, 참가자 정보, Admin
  운영은 전부 여기서만 확인합니다.
- **Private Google Sheet = 참가자/방/택시팀/상태/정산 데이터.**
- **실제 참가자 4자리 코드 값은 GitHub에 절대 저장하지 않습니다.** (이 설명은 개발 문서인 이
  README에만 남기고, 사용자 화면인 My Trip에는 노출하지 않습니다.)
- **Apps Script URL은 한 곳(`js/config.js` → `APP_CONFIG.participantPortalUrl`)에서만 관리합니다.**
  현재 실제 Web App URL이 설정되어 있습니다 — 재배포 등으로 URL이 바뀌면 이 한 줄만 교체하면
  MY TRIP이 나가는 모든 지점에 자동 반영됩니다.
- **일정(Schedule/Home/Prep) SAMPLE 데이터는 실제로 확정되고 공개해도 안전할 때만 교체합니다.**
  Shanghai Guide는 일정과 무관한 정보 라이브러리이므로 이 SAMPLE 교체 대상이 아닙니다.

## 🔐 PUBLIC / PRIVATE 역할 분리

이 프로젝트는 두 개의 서로 다른 시스템으로 나뉘어 있습니다. **절대 섞지 마세요.**

**PUBLIC — 이 저장소 (GitHub Pages)**
- HOME · SCHEDULE · SHANGHAI GUIDE · PREP · 중국어 회화 · MY TRIP(Private Portal로 바로 이동하는 링크) 6개 핵심 메뉴 (v0.10.0부터)
- 공개 가능한 여행 정보: 여행이 무엇인지, Day별 대략적인 이동 흐름, 출국 전 준비, 상하이 정보
  라이브러리(SEE/EAT/SHOP/SOUVENIRS/MAP)
- 실제 참가자를 흉내 내는 화면(Demo Persona, Group Ops 대시보드 등)은 존재하지 않습니다.

**PRIVATE — Google Apps Script (별도 프로젝트, 이 저장소에 코드 없음)**
- Participant Login (이름 + 개인 4자리 코드 — 재학생은 학번 뒤 4자리, 그 외 참가자는 별도 안내된
  4자리 코드)
- 상세 일정 · 집합 시간/장소
- 숙소 · 객실 · 룸메이트, Check-in
- Bus Boarding
- Taxi Team · 정산
- 참가자 정보, Admin 운영(권한 사용자만)

**PRIVATE DATA — Google Sheet (Restricted, 이 저장소에 없음)**
- 실제 참가자 이름·Role·Room·Roommate·Taxi Team
- 개인 4자리 코드 / 코드 hash
- 실제 운영 상태

> ⚠️ **DO NOT PLACE REAL PARTICIPANT DATA IN GITHUB.**
> 실제 참가자 이름·연락처·Room 배정·Taxi Team·정산·개인 4자리 코드·코드 hash·Apps Script
> secret은 어떤 형태로도(HTML/JS/JSON/데이터 파일/커밋 메시지) 이 저장소에 넣지 마세요. 이
> 저장소에는 Private Portal의 **Web App URL 하나만** 존재합니다(`js/config.js`). 로그인·개인정보
> 검증은 항상 Apps Script 쪽에서만 이루어집니다.

MY TRIP은 중간 안내 페이지 없이 Private Portal로 바로 나갑니다. 상단·하단 내비게이션의 MY TRIP,
Home의 My Trip CTA, Schedule 상단의 My Trip 링크는 모두 `goToPrivatePortal()`(`js/main.js`)을
호출합니다 — `participantPortalUrl()`이 설정되어 있으면 같은 탭에서 바로 그 URL로 이동하고,
`<APPS_SCRIPT_WEB_APP_URL>` placeholder 상태라면 이동하지 않고 `alert()`로 간단한 안내만
보여줍니다. 실제 연결은 `js/config.js`의 값 하나와 `main.js`의
`participantPortalUrl()`/`isPortalConfigured()`/`goToPrivatePortal()` 세 함수로만 관리합니다.
로그인 방법(재학생: 학번 뒤 4자리 / 그 외 참가자: 별도 안내된 4자리 코드) 안내와 "실제 코드 값을
GitHub에 저장하지 않는다"는 보안 설명은 사용자 화면이 아니라 이 README에만 남겨둡니다.

## ⚠️ Schedule/Home은 공식 일정 기준입니다 (v0.9) · 공개 범위 주의

Schedule/Home의 날짜별 일정과 방문기관은 학교 공식 일정표 기준입니다. 다만 공개 저장소이므로 구체적인
시각·호텔명·주소·참가자 정보는 넣지 않으며, 이런 운영 정보는 Private Participant Portal에서만 다룹니다.

- `PLACES`의 H+ Hotel 항목은 v0.4 때의 SAMPLE 데이터로 남아 있지만 Schedule/Home 어디에도 표시되지 않습니다.
- 상단 strip은 HOME/SCHEDULE/Field Visits(`host-orgs.html`)에서 "OFFICIAL SCHEDULE — Guide 장소는 참고용"(일정·방문기관은 공식 확정, Shanghai Guide 장소는 참고용 후보라는 구분)으로 바꿨습니다. PREP은 기존 DEMO MODE 문구 그대로, Shanghai Guide는 기존 FIELD GUIDE 문구 그대로입니다.

## 미리보기 (로컬에서 바로 열어보기)

빌드 과정이나 서버가 필요 없습니다. 압축을 풀고 `index.html`을 더블클릭해서 브라우저로 열면 바로
동작합니다. (모든 데이터가 `<script>` 태그로 직접 로드되기 때문에 `file://`로 열어도 정상
동작합니다.)

- 상단·하단 내비게이션은 **HOME · SCHEDULE · SHANGHAI GUIDE · PREP · 중국어 회화 · MY TRIP** 6개뿐입니다 (v0.10.0부터).
  역할별로 메뉴가 달라지지 않고, 모든 방문자가 동일한 메뉴를 봅니다.
- **HOME**은 Hero(D-Day) + Trip at a Glance(Day 1~5 아주 짧은 요약) + My Trip 단일 CTA로만
  구성됩니다. 화면은 오늘 날짜를 기준으로 자동으로 Phase(출국 전/Day N/종료 후)를 전환합니다.
- **SCHEDULE**은 상세 시간표가 아니라 Day별 시간대(오전/오후/저녁)와 방문 순서만 보여주고, 아래에
  방문기관 소개 카드(접이식)를 둡니다. 정확한 시간·집합 장소·버스 탑승 정보는 MY TRIP을 거쳐 Private
  Portal에서만 확인합니다.
- **SHANGHAI GUIDE**는 이제 SEE/EAT/SHOP/SOUVENIRS/MAP 5탭 구조이며, `js/data-guide.js`의
  독립 데이터(`GUIDE_SPOTS` 55곳, `GUIDE_SOUVENIRS` 33개 품목)를 사용합니다. 자세한 사용법은 위
  "🔎 Shanghai Guide 사용법" 참고.
- **PREP**은 01 출국 전 체크리스트(기본으로 펼쳐짐) 아래로 02 입국 준비 / 03 필수 앱 / 04 결제 /
  05 통신 / 06 공항 → 숙소 / 07 지하철 · 택시 / 08 짐 · 보조배터리 · 현금 / 09 현지 여행 팁이 각각 하나의 큰
  accordion(`<details class="details-box--category">`)으로 접혀 있습니다(v0.11.9).
- **MY TRIP**은 별도 페이지가 아닙니다. 상단·하단 내비게이션의 MY TRIP, Home의 My Trip CTA,
  Schedule 상단의 My Trip 링크를 누르면 `goToPrivatePortal()`(`js/main.js`)이
  `participantPortalUrl()`로 **같은 탭에서 바로** 이동시킵니다.
- `host-orgs.html`은 최상단 내비게이션에는 없는 방문처 목록 페이지로, 각 카드는 Schedule의 해당
  기관 소개 카드(`itinerary.html#org-<id>`)로 이동합니다. (v0.9에서 `host-orgs/*.html` 상세 페이지는 삭제)

## 폴더 구조

```
shanghai-field-trip-hub/
├── index.html               HOME — Hero + Trip at a Glance + My Trip CTA (날짜 기반 자동 Phase)
├── itinerary.html            SCHEDULE — Day별 시간대·방문 순서 + 방문기관 소개 카드 (시각 없음)
├── guide.html                SHANGHAI GUIDE — 지역 선택 → 지역 지도 → 카테고리 → 카드 (v0.8).
│                              js/data-guide.js만 읽음(js/data-trip.js와 완전 분리)
├── prep.html                 PREP — 체크리스트(기본 펼침) + 8개 카테고리 accordion (v0.11.9)
│                              (입국/앱/결제/통신/공항→숙소/지하철·택시/짐/현지 팁)
├── phrases.html              중국어 회화 — 6개 카테고리 25문장, 듣기(MP3) · 복사 · 크게 보기 (v0.10 · 음성 v0.11)
├── host-orgs.html             Field Visits 목록 (내비게이션에는 없음 · 카드 → Schedule 소개 카드)
├── css/
│   └── style.css              공통 스타일 (외부 폰트·CDN 없음, 반응형, White + Navy 디자인).
│                              guide.html 전용 스타일(카드/필터/검색/MAP 핀/COPY 버튼/카테고리별
│                              사진 placeholder)은 파일 맨 끝에 별도 섹션으로 추가됨
├── js/
│   ├── config.js                Private Participant Portal(Google Apps Script) 연결 URL을 한
│   │                          곳에서만 관리 (`APP_CONFIG.participantPortalUrl`). 실제 참가자
│   │                          데이터·개인 4자리 코드·secret은 이 파일에 절대 넣지 않음
│   ├── data-trip.js             Schedule/Home/Prep 콘텐츠 데이터 (공식 일정/방문기관/장소/
│   │                          Prep 정보). Shanghai Guide는 이 파일을 더 이상 읽지 않음
│   ├── data-guide.js            ★ Shanghai Guide 전용 독립 데이터 (v0.7 신설). GUIDE_SPOTS(56),
│   │                          GUIDE_SOUVENIRS(33), GUIDE_RESEARCH_NOTES + _EXTENDED(미검증,
│   │                          화면 미노출), AREA_CLUSTERS(MAP 탭용 8개 지역)
│   ├── data-phrases.js          중국어 회화 문장 데이터 (PHRASE_CATEGORIES, v0.10 · audio 필드 v0.11)
│   ├── main.js                  공통 기능 (6개 고정 메뉴 내비게이션, 상태 배지, REAL+SAMPLE 이중
│   │                          라벨, 장소/식사 카드, participantPortalUrl()/isPortalConfigured()/
│   │                          goToPrivatePortal())
│   └── home.js                  HOME 화면 로직 — 날짜 기반 자동 Phase 판정(computeAutoPhase) +
│                              Hero + Trip at a Glance + My Trip CTA
├── assets/phrases/            중국어 회화 음성 MP3 25개 + NOTICE.md(출처·생성 설정) + Kokoro 라이선스 (v0.11)
└── README.md
```

### 이전 라운드 삭제 이력 (요약)

- **v0.6**: `group-ops.html`/`js/group-ops.js`/`js/data-groupops.js`(Demo Persona 기반 Group
  Ops 대시보드), `notice.html`(공지 기능) 삭제.
- **v0.6.1**: `eat.html`/`explore.html`/`shop.html`/`stay.html` 삭제 — 콘텐츠는
  `js/data-trip.js`에 남아 있었고 당시 Shanghai Guide가 그대로 재사용(현재는 `guide.html`이
  `js/data-guide.js`를 쓰므로 이 레거시 데이터는 더 이상 화면에 쓰이지 않음). `stay.html`이
  담당하던 "호텔 전용 화면"은 대체 화면 없음.
- **v0.6.2**: `my-trip.html`(Private Portal 가기 전 내부 게이트웨이 페이지) 삭제 — MY TRIP이
  모든 지점에서 이 페이지 없이 바로 이동하도록 변경.
- **v0.7**: Shanghai Guide를 SEE/EAT/SHOP/SOUVENIRS/MAP로 개편, `js/data-guide.js` 신설.
- **v0.7.1**: 이번 라운드 — 위 상단 변경점 참고. 삭제한 파일 없음.

## 데이터 수정 방법 (앞으로 정보가 확정될 때마다)

**Schedule / Home / Prep**은 `js/data-trip.js` 한 파일만 고치면 됩니다.
- 일정(`ITINERARY[]`), 방문기관 소개·주소·지도(`ORGS`), 장소(`PLACES`), 준비 정보(`PREP`)가 모두
  이 파일에 있습니다.
- Day별 일정은 `ITINERARY[].items[]`(`slot`: 오전/오후/저녁, `title`, `type`, 방문처면 `org_id`)를 고치면
  Schedule 화면에, `ITINERARY[].summary`를 고치면 Home의 Trip at a Glance에 반영됩니다.
- ⚠️ 공개 저장소이므로 구체적인 시각, 호텔명·주소, 참가자 정보는 넣지 마세요.

**Shanghai Guide**는 `js/data-guide.js` 한 파일만 고치면 됩니다.
- 새 장소를 추가하거나 정보를 갱신하려면 `GUIDE_SPOTS[]`에 항목을 추가/수정하세요
  (`tab`/`eatType`/`area`/`name`/`name_zh`/`address`/`hours`/`note`/`tip`/`signature`/
  `keywords`/`aliases` 필드 참고 — 기존 항목을 보고 그대로 따라 하면 됩니다).
- 기념품은 `GUIDE_SOUVENIRS[]`, 미검증 장소는 `GUIDE_RESEARCH_NOTES`/
  `GUIDE_RESEARCH_NOTES_EXTENDED`에 검증 전까지 보존하세요(화면에 렌더링되지 않음). 검증되면
  `GUIDE_SPOTS`로 옮기면 됩니다.
- 실제 사진이 생기면 해당 항목의 `image`/`image_alt`/`image_source_url`/`image_credit`만
  채우면 카드에 자동 반영됩니다(사용권이 확인된 이미지만 사용하세요).
- Guide 화면에는 CANDIDATE/후보/SAMPLE/TBD/VERIFY/NOT CONFIRMED 같은 표현을 쓰지 않는 것이
  원칙입니다 — 정보가 불확실하면 `note`/`tip`에 "변동 가능" 정도로만 안내하세요.

각 Schedule 데이터 항목의 `status` 값은 `confirmed`(확정) / `candidate`(후보) / `tbd`(미정) /
`demo`(예시) / `sample`(실존 장소·기관을 SAMPLE로 사용) 중 하나입니다. `real: true`가 있는
항목은 `realLabel`/`sampleLabel`을 함께 지정하면 화면에 `REAL X · SAMPLE Y · NOT CONFIRMED`가
자동으로 표시됩니다 (`main.js`의 `realSampleTagsHtml`/`statusOrRealTagsHtml`). 이 상태 체계는
Shanghai Guide에는 적용하지 않습니다.

새 방문기관을 추가하려면 `ORGS`에 항목을 추가하고(배열 순서 = 방문 순서), 해당 Day의
`ITINERARY[].items[]`에 `org_id`로 연결하면 됩니다. 별도 HTML 파일은 필요 없습니다.

## 실제 데이터 교체 가이드 (REAL DATA REPLACEMENT GUIDE)

| 바꿀 내용 | 파일 / 데이터 영역 | 비고 |
| --- | --- | --- |
| Day별 일정 | `js/data-trip.js` → `ITINERARY[].items[]` / `summary` | 시간대(오전/오후/저녁)만 · 시각 금지 |
| 집합 시간·장소 | Private Portal (Apps Script) | v0.9부터 공개 데이터에 두지 않음 |
| 숙소 안내 문구 | `js/data-trip.js` → `STAY_NOTICE` (`PREP.stayNotice` — PREP 02 · 06 안내 카드) | 실제 숙소 이름 · 주소 · 지도 · 전화번호 · 경로는 넣지 않음 (MY TRIP) |
| 방문기관 정보 | `js/data-trip.js` → `ORGS[]` | 소개·주소·지도 검색어(`mapKeyword`)·공식 링크·출처 |
| Shanghai Guide 장소·식당·매장·기념품 | `js/data-guide.js` → `GUIDE_SPOTS[]`/`GUIDE_SOUVENIRS[]` | `guide.html`이 이 데이터를 그대로 읽으므로 별도 HTML 수정 불필요 |
| 미검증 Guide 장소가 확인되면 | `js/data-guide.js` → `GUIDE_RESEARCH_NOTES`/`_EXTENDED`에서 `GUIDE_SPOTS[]`로 이동 | 이동 전까지는 화면에 노출하지 않음 |
| 장소의 중국어명·주소 | 해당 파일의 각 장소 객체의 `name_zh`/`address`(Guide) 또는 `address_zh`(Schedule) | |
| Prep 체크리스트/입국/앱/결제/통신/공항 이동/팁 문구 | `js/data-trip.js` → `PREP` (`stayNotice` · `entry` · `airport` · `packing` 포함) | 체크리스트 id는 저장 키이므로 바꾸지 말 것 |
| Private Participant Portal 연결 URL | `js/config.js` → `APP_CONFIG.participantPortalUrl` | 현재 실제 `/exec` URL이 설정되어 있음. 재배포로 URL이 바뀌면 이 한 줄만 교체하면 MY TRIP이 나가는 모든 지점(nav/Home CTA/Schedule 링크)에 자동 반영됨 |
| **실제** 참가자/방 배정/룸메이트/택시팀/정산/개인 4자리 코드 | ❌ GitHub 아님 → **Private Google Sheet + Apps Script** | GitHub 코드는 전혀 건드리지 않음. 이 저장소에는 이런 데이터를 담는 파일 자체가 없음 |

## v0.7.1에서 실제로 되는 것 / Private Portal이 담당하는 것

**정적 페이지로 완성한 부분**
- 날짜 기준으로 자동 전환되는 Home 화면 (Hero + Trip at a Glance + My Trip CTA)
- Schedule — Day별 대략적인 이동 흐름 + 방문기관 칩 링크
- Shanghai Guide — SEE/EAT/SHOP/SOUVENIRS/MAP 5탭, AREA·EAT 필터, 한/영/중+별칭 검색,
  高德地图 URI 링크, COPY NAME/ADDRESS, `#spot=<id>` 딥링크
- Prep — BEFORE YOU FLY(기본 펼침) + 5개 카테고리 accordion으로 정리된 출국 전 준비
  체크리스트(이 브라우저에만 저장)
- **MY TRIP 바로 이동(`goToPrivatePortal()`, `js/main.js`)** — 상단·하단 내비게이션의 MY
  TRIP, Home의 My Trip CTA, Schedule 상단의 My Trip 링크를 누르면 중간 안내 페이지 없이
  `participantPortalUrl()`로 같은 탭에서 바로 이동합니다.

**Google Apps Script Private Portal이 담당하는 부분** (이 저장소에는 코드 없음)
- Participant Login (이름 + 개인 4자리 코드, hash 저장)
- 상세 일정 · 집합 시간/장소
- Room 조회 · Roommate · Check-in
- Bus Boarding
- Taxi Team 조회 · 정산
- Admin 운영정보 (권한 사용자만)
- 로그인 세션 · Logout

## GitHub Pages 배포 방법

1. GitHub에 새 저장소를 만듭니다 (예: `shanghai-field-trip-hub`).
2. 이 폴더의 파일 전체를 저장소에 업로드(Upload files)하고 Commit합니다. **폴더 일부만 바꾸지
   말고 전체를 통째로 업로드하세요** — 예전 라운드에서 `js/config.js`만 갱신하고
   `js/main.js`/`guide.html` 등은 옛 버전이 남아 있어 MY TRIP이 옛 동작을 하는 문제가 있었습니다.
3. 저장소 Settings → Pages → Branch를 `main`으로 설정하고 저장합니다.
4. 1~2분 후 `https://[내 아이디].github.io/shanghai-field-trip-hub/`로 접속됩니다.
5. 예전 화면이 계속 보이면 강력 새로고침(Windows/Linux: `Ctrl+Shift+R`, Mac: `Cmd+Shift+R`)으로
   브라우저 캐시를 비우고 다시 확인하세요.

호스팅을 나중에 다른 정적 호스팅으로 옮기더라도, 이 프로젝트는 특정 플랫폼 기능에 의존하지 않는
순수 정적 파일이라 폴더를 그대로 옮기면 됩니다.

## 개인정보 · SAMPLE 데이터 안내

- **DO NOT PLACE REAL PARTICIPANT DATA IN GITHUB.** 실제 참가자 이름·연락처·Room 배정·Taxi
  Team·개인 4자리 코드·코드 hash·정산 내역·Apps Script secret 중 어떤 것도 이 공개 저장소
  (HTML/JS/JSON/데이터 파일/커밋 메시지 포함)에 절대 입력하지 마세요. 실제 참가자 데이터는
  Private Google Sheet에만 있어야 합니다.
- `js/config.js`의 Apps Script Web App URL은 그 자체로는 공개 웹 링크이므로 프론트엔드에 두어도
  되지만, URL이 있다고 해서 인증 없이 개인정보가 노출되면 안 됩니다 — 로그인·개인정보 검증은
  항상 Apps Script 쪽에서만 이루어지며, 이 프로젝트는 "GitHub → Private Portal 이동"까지만
  담당합니다.
- `js/data-trip.js`의 `ITINERARY`/`ORGS`는 공식 일정 기준 공개용 데이터입니다. 구체적인 시각, 호텔명·주소,
  미확정 액티비티는 넣지 마세요. `PLACES`의 H+ Hotel은 화면에 쓰이지 않는 과거 SAMPLE 항목입니다.
- `js/data-guide.js`의 `GUIDE_SPOTS`/`GUIDE_SOUVENIRS`는 사용자가 직접 수집·검증해 제공한
  장소/품목만 담았습니다. 확인되지 않은 중국어명·주소·영업시간·가격은 임의로 채우지 않고 빈
  값으로 남겨두었으며, 정확한 상호를 특정하지 못한 자료는 `GUIDE_RESEARCH_NOTES`/
  `_EXTENDED`에만 보존하고 화면에는 렌더링하지 않습니다.
