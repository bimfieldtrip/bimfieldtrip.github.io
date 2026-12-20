/**
 * data-trip.js
 * ------------------------------------------------------------------
 * "여행 콘텐츠" 데이터 (일정 / 방문기관 / 음식 / 장소 / 쇼핑 / 숙소 / 준비 정보).
 * 화면(HTML/JS)과 데이터를 분리해서, 실제 정보가 확정될 때마다
 * 이 파일만 수정하면 모든 페이지에 반영되도록 설계했습니다.
 *
 * 상태값 규칙 (status)
 *   "confirmed" = 실제로 확정된 정보
 *   "candidate" = 실제로 관심 있게 수집한 후보 (아직 확정 아님)
 *   "tbd"       = 정보 자체가 아직 미정
 *   "demo"      = 실제 콘텐츠가 아니라 기능 시연을 위한 가상(DEMO) 데이터
 *   "sample"    = v0.4 신설. 실존 장소/기관 이름을 SAMPLE 데이터로 사용하되,
 *                 KAIST BIM Field Trip에 실제로 확정된 것이 아님을 뜻합니다.
 *
 * real / realLabel / sampleLabel (v0.4 신설)
 *   real: true 인 항목은 "실제로 존재하는" 장소/기관입니다 (숙소, 방문기관 등).
 *   realLabel  = "REAL HOTEL" / "REAL ORGANIZATION" 처럼 실존한다는 라벨
 *   sampleLabel= "SAMPLE ACCOMMODATION" / "SAMPLE VISIT" 처럼 이번 트립에서는
 *                아직 SAMPLE(미확정)라는 라벨
 *   → 실존 여부와 확정 여부를 항상 함께, 명확히 구분해서 보여주기 위한 필드입니다.
 *   → 화면에서는 항상 "NOT CONFIRMED"를 함께 표시합니다 (main.js realSampleTagsHtml).
 *
 * zhVerify: true  → 중국어명/주소를 아직 검증하지 않은 CANDIDATE. 화면에는
 *                    "中文名称 · VERIFY" 로 표시되고, 임의로 지어낸 중국어를
 *                    넣지 않습니다. 다음 단계에서 하나씩 검증해 채웁니다.
 *
 * ------------------------------------------------------------------
 * 정보구조 (v0.3.1 목적별 화면 분리를 그대로 유지 + v0.4 SAMPLE 트립 데이터 추가)
 *   PLACES         "장소"만 다룹니다 — 숙소(hotel) / 공항(airport) /
 *                  방문기관 위치(org) / 관광·야경·포토·전시·체험(see) / 쇼핑 매장(shop).
 *   ORGS           방문기관(회사/학교) 사전학습 콘텐츠 → Field Visits 화면
 *   FOOD_ITEMS     "먹어보고 싶은 음식" 위시리스트 (식당이 아직 미정)
 *   RESTAURANTS    실제 식당/카페 후보 장소 (확정된 방문지가 아님)
 *   SOUVENIR_ITEMS "무엇을 살지" 기념품 품목 (지금은 비어있음, 구조만 준비)
 *   SAMPLE_DINNERS v0.9에서 비움 (과거 SAMPLE 단체 저녁식사 제거 · 빈 배열 유지)
 *   ITINERARY      v0.9 공식 일정 (Day별 items[] — 시간대(오전/오후/저녁)만, 시각 없음)
 * ------------------------------------------------------------------
 *
 * ⚠️ v0.9 공식 일정 반영 안내
 * ITINERARY · ORGS는 2026.12.27~31 학교 공식 일정표 기준(공개용)입니다.
 * 공개 저장소이므로 구체적인 시각, 방 배정, 참가자 개인정보는 넣지 않습니다.
 * v0.11.10 — 실제 숙소의 이름 · 중국어명 · 주소 · 지도 링크 · 전화번호 · 숙소까지의 상세 경로는
 * 공개 저장소에 넣지 않습니다. SCHEDULE · PREP은 STAY_NOTICE(MY TRIP 안내 문구)만 씁니다.
 * PLACES의 공항 등 나머지 항목은 기존 SAMPLE 데이터이며 화면에 표시되지 않습니다.
 * 숙소 · 시간 · 집합 장소 · 방 배정은 Private Participant Portal(MY TRIP)에서만 다룹니다.
 */

// ===== 여행 기본 정보 =====
// 2026-12-27 ~ 2026-12-31, 실제 확정된 Field Trip 기간입니다.
const TRIP_CONFIG = {
  name: "KAIST BIM Shanghai Field Trip",
  isDemo: false,
  version: "v0.6.3 · Portal Link Hotfix",
  startDate: "2026-12-27",
  endDate: "2026-12-31",
  note: "여행 기간(2026.12.27~12.31)과 방문기관 일정은 공식 일정표 기준입니다. 공개 페이지에는 구체적인 시각과 방 배정 정보를 표시하지 않습니다.",
  totalParticipants: 24,
  studentCount: 18,
  professorCount: 5,
  staffCount: 1,
};

// ===== 숙소 (v0.11.10 — 공개 저장소에는 안내 문구만) =====
// 개인정보 보호 · 참가자 안전을 위해 실제 숙소 정보(이름 · 중국어명 · 주소 · 지도 링크 · 전화번호 ·
// 숙소까지의 상세 경로)는 이 파일을 포함한 공개 저장소 어디에도 넣지 않습니다. MY TRIP 로그인 후에만 안내합니다.
const STAY_NOTICE = "숙소 이름과 주소, 공항에서 숙소까지의 이동 방법은 MY TRIP 로그인 후 확인해 주세요.";

// ===== Places: 숙소 / 공항 / 방문기관 위치 / 관광·체험(SEE) / 쇼핑 매장 =====
// category: "hotel" | "airport" | "org" | "see" | "shop"
// status:   "confirmed" | "candidate" | "tbd" | "demo" | "sample"
// exploreType(see 전용): "landmark" | "nightview" | "photo" | "museum" | "walk" | "experience" (복수 가능)
// duration(see 전용): 예상 체류시간 — 지금은 전부 TBD, 다음 단계에 채울 자리만 마련
// reservation: "required" | "done" | "walkin" | "tbd"
// map.status: "unverified"(현지 서비스 검증 전) | "verified"
// real / realLabel / sampleLabel: v0.4 SAMPLE MODE 이중 라벨 (파일 상단 설명 참고)
const PLACES = [
  // ---------- STAY (호텔) — v0.11.10: 실제 숙소 항목은 공개 데이터에서 제거 (SCHEDULE 03 STAY는 MY TRIP 안내 카드) ----------

  // ---------- AIRPORTS (v0.4 신설 — 이동 SAMPLE 데이터용) ----------
  {
    id: "icn-airport",
    category: "airport",
    status: "sample",
    name_ko: "인천국제공항 (ICN)",
    name_en: "Incheon International Airport",
    area: "대한민국 인천",
    note: "집결/출국 시각은 SAMPLE입니다. 실제 항공편은 확정되지 않았습니다.",
    map: { status: "unverified", google: "", amap: "", baidu: "" },
  },
  {
    id: "pudong-airport",
    category: "airport",
    status: "sample",
    name_ko: "상하이 푸동국제공항 (PVG)",
    name_en: "Shanghai Pudong International Airport",
    area: "상하이 푸동신구",
    note: "도착/귀국 시각은 SAMPLE입니다. 실제 항공편은 확정되지 않았습니다.",
    map: { status: "unverified", google: "", amap: "", baidu: "" },
  },

  // ---------- FIELD VISITS 위치 — v0.9: 공식 방문기관의 주소·지도는 ORGS에서 관리합니다 ----------

  // ---------- EXPLORE SHANGHAI (SEE / 관광·야경·포토·전시·체험 후보) ----------
  {
    id: "see-bund",
    category: "see",
    status: "candidate",
    exploreType: ["landmark", "nightview"],
    bestTime: "TBD",
    duration: "TBD",
    reservation: "tbd",
    name_ko: "와이탄 (The Bund)",
    name_en: "The Bund",
    name_zh: "",
    address_zh: "",
    zhVerify: true,
    area: "황푸구 인근 (지도 서비스 검증 후 확인)",
    note: "자유시간 방문 후보이자, Day 1 SAMPLE 야간 산책 코스로도 사용됩니다.",
    map: { status: "unverified", google: "", amap: "", baidu: "" },
  },
  {
    id: "see-pudong-art-museum",
    category: "see",
    status: "candidate",
    exploreType: ["museum"],
    bestTime: "TBD",
    duration: "TBD",
    reservation: "tbd",
    name_ko: "푸동미술관 (Pudong Museum of Art)",
    name_en: "Pudong Museum of Art",
    name_zh: "",
    address_zh: "",
    zhVerify: true,
    area: "푸동 (추후 확인)",
    note: "자유시간 방문 후보입니다.",
    map: { status: "unverified", google: "", amap: "", baidu: "" },
  },
  {
    id: "see-longhua-pagoda",
    category: "see",
    status: "candidate",
    exploreType: ["photo"],
    bestTime: "TBD",
    duration: "TBD",
    reservation: "tbd",
    name_ko: "용화탑 주변 포토스팟 (Longhua Pagoda)",
    name_en: "Longhua Pagoda area — photo spot",
    name_zh: "",
    address_zh: "",
    zhVerify: true,
    area: "쉬후이구 (추후 확인)",
    note: "포토스팟 방문 후보입니다.",
    map: { status: "unverified", google: "", amap: "", baidu: "" },
  },
  {
    id: "see-heping-park",
    category: "see",
    status: "candidate",
    exploreType: ["landmark", "photo"],
    bestTime: "TBD",
    duration: "TBD",
    reservation: "tbd",
    name_ko: "허핑공원 (Heping Park)",
    name_en: "Heping Park",
    name_zh: "",
    address_zh: "",
    zhVerify: true,
    area: "추후 확인",
    note: "자유시간 방문 후보입니다.",
    map: { status: "unverified", google: "", amap: "", baidu: "" },
  },
  {
    id: "see-heatherwick",
    category: "see",
    status: "candidate",
    exploreType: ["landmark", "experience"],
    bestTime: "TBD",
    duration: "TBD",
    reservation: "tbd",
    name_ko: "1000 Trees (Thomas Heatherwick 설계)",
    name_en: "1000 Trees",
    name_zh: "",
    address_zh: "",
    zhVerify: true,
    area: "쑤저우강변 (정확한 위치 확인 필요)",
    note: "실제로 관심 있게 모아둔 후보입니다. 정식 중국어명·주소는 아직 검증 전입니다.",
    map: { status: "unverified", google: "", amap: "", baidu: "" },
  },
  {
    id: "see-the-stage",
    category: "see",
    status: "candidate",
    exploreType: ["nightview"],
    bestTime: "TBD",
    duration: "TBD",
    reservation: "tbd",
    name_ko: '"The Stage" 전망대 (명칭 확인 중)',
    name_en: '"The Stage" viewpoint (name unconfirmed)',
    name_zh: "",
    address_zh: "",
    zhVerify: true,
    area: "확인 필요",
    note: "정식 명칭·운영 여부를 추후 확인할 예정입니다.",
    map: { status: "unverified", google: "", amap: "", baidu: "" },
  },
  {
    id: "see-glass-room-monet",
    category: "see",
    status: "candidate",
    exploreType: ["photo"],
    bestTime: "TBD",
    duration: "TBD",
    reservation: "tbd",
    name_ko: "Glass Room / Monet Lakeside (명칭 확인 중)",
    name_en: "Glass Room / Monet Lakeside (name unconfirmed)",
    name_zh: "",
    address_zh: "",
    zhVerify: true,
    area: "확인 필요",
    note: "정식 명칭·운영 여부를 추후 확인할 예정입니다.",
    map: { status: "unverified", google: "", amap: "", baidu: "" },
  },
  {
    id: "see-lv-boat-exhibition",
    category: "see",
    status: "candidate",
    exploreType: ["museum"],
    bestTime: "TBD",
    duration: "TBD",
    reservation: "tbd",
    name_ko: "Louis Vuitton 보트 전시 (운영 여부 확인 중)",
    name_en: "Louis Vuitton boat exhibition (status unconfirmed)",
    name_zh: "",
    address_zh: "",
    zhVerify: true,
    area: "확인 필요",
    note: "현재 운영 여부·정식 명칭을 추후 확인할 예정입니다.",
    map: { status: "unverified", google: "", amap: "", baidu: "" },
  },
  {
    id: "see-ai-massage",
    category: "see",
    status: "candidate",
    exploreType: ["experience"],
    bestTime: "TBD",
    duration: "TBD",
    reservation: "tbd",
    name_ko: "AI 마사지 체험 (후보)",
    name_en: "AI massage experience (candidate)",
    name_zh: "",
    address_zh: "",
    zhVerify: true,
    area: "확인 필요",
    note: "체험 후보입니다 — 매장/브랜드는 아직 미정입니다.",
    map: { status: "unverified", google: "", amap: "", baidu: "" },
  },
  {
    id: "see-wanghong-experience",
    category: "see",
    status: "candidate",
    exploreType: ["experience"],
    bestTime: "TBD",
    duration: "TBD",
    reservation: "tbd",
    name_ko: "왕홍(网红) 스타일 체험 (후보)",
    name_en: '"Wanghong"-style experience (candidate)',
    name_zh: "",
    address_zh: "",
    zhVerify: true,
    area: "확인 필요",
    note: "구체적인 장소·브랜드는 아직 미정입니다.",
    map: { status: "unverified", google: "", amap: "", baidu: "" },
  },
  {
    id: "see-robot-experience",
    category: "see",
    status: "candidate",
    exploreType: ["experience"],
    bestTime: "TBD",
    duration: "TBD",
    reservation: "tbd",
    name_ko: "로봇 체험/대여 (후보)",
    name_en: "Robot experience / rental (candidate)",
    name_zh: "",
    address_zh: "",
    zhVerify: true,
    area: "확인 필요",
    note: "구체적인 장소·브랜드는 아직 미정입니다.",
    map: { status: "unverified", google: "", amap: "", baidu: "" },
  },

  {
    id: "see-wukang-mansion",
    category: "see",
    status: "candidate",
    exploreType: ["landmark", "walk", "photo"],
    bestTime: "TBD",
    duration: "TBD",
    reservation: "tbd",
    name_ko: "우캉맨션 / 우캉루 (Wukang Mansion / Wukang Road)",
    name_en: "Wukang Mansion / Wukang Road",
    name_zh: "",
    address_zh: "",
    zhVerify: true,
    area: "쉬후이구 (정확한 위치 확인 필요)",
    note: "실제로 관심 있게 모아둔 후보입니다. 산책하며 건축을 구경하는 스팟입니다.",
    map: { status: "unverified", google: "", amap: "", baidu: "" },
  },
  {
    id: "see-xintiandi",
    category: "see",
    status: "candidate",
    exploreType: ["landmark", "walk", "nightview"],
    bestTime: "TBD",
    duration: "TBD",
    reservation: "tbd",
    name_ko: "신천지 (Xintiandi)",
    name_en: "Xintiandi",
    name_zh: "",
    address_zh: "",
    zhVerify: true,
    area: "황푸구 (정확한 위치 확인 필요)",
    note: "실제로 관심 있게 모아둔 후보입니다. 스쿠먼(石库门) 골목을 재개발한 상업지구입니다.",
    map: { status: "unverified", google: "", amap: "", baidu: "" },
  },
  {
    id: "see-yuyuan-garden",
    category: "see",
    status: "candidate",
    exploreType: ["landmark", "walk"],
    bestTime: "TBD",
    duration: "TBD",
    reservation: "tbd",
    name_ko: "예원 (Yuyuan Garden)",
    name_en: "Yuyuan Garden",
    name_zh: "",
    address_zh: "",
    zhVerify: true,
    area: "황푸구 (정확한 위치 확인 필요)",
    note: "실제로 관심 있게 모아둔 후보입니다. 전통 정원과 주변 상가(예원상성)를 함께 둘러볼 수 있습니다.",
    map: { status: "unverified", google: "", amap: "", baidu: "" },
  },
  {
    id: "see-nanjing-road",
    category: "see",
    status: "candidate",
    exploreType: ["landmark", "walk", "nightview"],
    bestTime: "TBD",
    duration: "TBD",
    reservation: "tbd",
    name_ko: "난징동루 (Nanjing East Road)",
    name_en: "Nanjing East Road",
    name_zh: "",
    address_zh: "",
    zhVerify: true,
    area: "황푸구 (정확한 위치 확인 필요)",
    note: "실제로 관심 있게 모아둔 후보이자, Day 1 SAMPLE 야간 산책 코스로도 사용됩니다.",
    map: { status: "unverified", google: "", amap: "", baidu: "" },
  },

  // ---------- SHOP & SOUVENIRS (매장) ----------
  {
    id: "shop-popmart",
    category: "shop",
    status: "candidate",
    name_ko: "POP MART",
    name_en: "POP MART",
    name_zh: "",
    address_zh: "",
    zhVerify: true,
    area: "상하이 (지점 확인 필요)",
    note: "기념품/굿즈 구매 후보 매장입니다.",
    souvenir_ids: [],
    map: { status: "unverified", google: "", amap: "", baidu: "" },
  },
  {
    id: "shop-miniso",
    category: "shop",
    status: "candidate",
    name_ko: "MINISO",
    name_en: "MINISO",
    name_zh: "",
    address_zh: "",
    zhVerify: true,
    area: "상하이 (지점 확인 필요)",
    note: "생활잡화·굿즈 구매 후보 매장입니다.",
    souvenir_ids: [],
    map: { status: "unverified", google: "", amap: "", baidu: "" },
  },
  {
    id: "shop-mms",
    category: "shop",
    status: "candidate",
    name_ko: "M&M'S",
    name_en: "M&M'S",
    name_zh: "",
    address_zh: "",
    zhVerify: true,
    area: "상하이 (지점 확인 필요)",
    note: "과자/식품 기념품 구매 후보 매장입니다.",
    souvenir_ids: [],
    map: { status: "unverified", google: "", amap: "", baidu: "" },
  },
  {
    id: "shop-harmay",
    category: "shop",
    status: "candidate",
    name_ko: "HARMAY",
    name_en: "HARMAY",
    name_zh: "",
    address_zh: "",
    zhVerify: true,
    area: "상하이 (지점 확인 필요)",
    note: "뷰티/코스메틱 편집매장 후보입니다. 매장 공간 자체가 볼거리로 알려져 있습니다.",
    souvenir_ids: [],
    map: { status: "unverified", google: "", amap: "", baidu: "" },
  },
];

// ===== Host Orgs (Field Visits): 공식 방문기관 · v0.9 =====
// 2026-12 공식 일정표 기준 방문처 6곳입니다. 배열 순서 = 방문 순서입니다.
// - 소개 문구는 각 기관 공식 홈페이지(및 해당 기관의 공식 발표)를 대조해 작성했습니다.
//   확인할 수 없는 숫자·사업 성과·방문 프로그램 내용은 넣지 않습니다.
// - 주소는 공식 일정 자료에 제공된 방문지 주소를 그대로 사용합니다.
//   address_zh는 자료에 중국어 주소가 함께 제공된 경우에만 채웁니다(임의 번역 금지).
// - 지도: 高德地图 URI 검색(키 없음, 좌표 미사용). mapKeyword가 검색어이며,
//   중국어 주소가 있으면 그 주소를, 없으면 공식 중국어 명칭 + "上海"를 사용합니다.
// - ⚠️ 방문 시각·이동 시간 등 구체적인 시각은 이 공개 데이터에 넣지 않습니다.
//
// { id, visitDate, slot("오전"|"오후"|"저녁"), status, name_en, name_zh, type,
//   intro(개요·설립 배경), sections[{label, items[]}](주요 사업·기술 / 사업모델·시장 / 공개된 협력·성과),
//   keywords[], notes[](방문 장소 관련 사실만), facility?{title, text}, address, address_zh,
//   mapKeyword, website, sources[{label, url}] }
// v0.12.0: 2026-12-19 일정표(1안) 기준 — SJTU 카드 삭제, Nona를 12/28 오후로 이동,
//   SICCAS(12/29 오전) · SS&C Intralinks(12/30 오전) 카드 추가(공개자료 확인일 2026-12-19).
//   두 신규 기관은 실제 방문 캠퍼스/사무소가 공개되지 않아 공식 홈페이지 게재 주소와 '확인 필요' 안내를 함께 둡니다.
// v0.11.7: 참가자 사전 안내용으로 공개자료(공식 홈페이지·공식 발표) 범위에서만 보강했습니다(확인일 2026-10-18).
//   비공개 공정·설비·고객사·내부 전략에 대한 추정, 현장 관찰 포인트·질문 목록·평가 항목은 넣지 않습니다.
//   v0.14.3: 7개 방문기관 모두 중문·영문 주소 병기(2026-12-20 주최측 안내 방문지 주소 기준). Nona · Harbour BioMed는 같은 방문지(쉬후이 펑린로)입니다.
// v0.11.7 모바일 가독성: core[](핵심 사업 2~3줄)는 위 intro·sections에 이미 있는 내용만 짧게 옮긴 요약입니다.
//   카드를 펼치면 intro 첫 문장 + core + 주소·버튼이 먼저 보이고, intro 나머지·sections·keywords·facility는
//   (v0.15.0) SCHEDULE 전체 일정표에서 기관명을 누르면 상세정보가 열립니다(모바일 인라인 · PC 모달, itinerary.html orgDetailHtml).
//   bimFocus[]: 위 공개자료 범위 안에서 정리한 'BIM 현장학습 관점에서 주목할 부분'입니다(추정 · 비공개 정보 없음).
//   photos[]: 사용 가능한 실제 사진을 확보한 경우에만 {src, alt, credit, url}로 넣습니다(없으면 사진 영역 자체를 표시하지 않음).
const ORGS = [
  {
    id: "biointron",
    visitDate: "2026-12-28",
    slot: "오전",
    status: "confirmed",
    name_en: "Biointron",
    name_zh: "百英生物",
    type: "항체 연구개발 서비스 기업 (CRO)",
    intro: "2012년 설립된 상하이 본사의 항체 전문 CRO입니다. 공식 연혁은 중국 의약성(China Medical City) 인큐베이터에서 출발했다고 소개하며, 신약 개발 초기 단계의 항체 발굴·최적화·발현을 고객사 대신 수행하는 연구 서비스가 본업입니다.",
    core: [
      "항체 발굴·최적화·생산을 고객사 대신 수행하는 항체 전문 CRO",
      "CHO-K1 유래 세포주 CHOK1BN 라이선스 제공",
    ],
    sections: [
      { label: "주요 사업 · 기술", items: [
        "항체 발굴: VHH(나노바디) 발굴, Single B Cell Screening, Hybridoma Sequencing",
        "항체 최적화: 인간화(Humanization), 친화도 성숙(Affinity Maturation)",
        "항체 생산: 고처리량 재조합 항체 생산, 이중항체 발현, 대량 발현, 개발 가능성(Developability) 평가",
        "CHO-K1 유래 세포주 CHOK1BN 라이선스 제공 (공식 홈페이지: 미국 FDA DMF 등록)",
      ] },
      { label: "사업모델 · 시장", items: [
        "자체 신약이 아니라 제약·바이오 기업의 항체 연구를 위탁받아 수행하는 서비스 모델입니다.",
        "공식 홈페이지 기준 상하이 본사 외에 난징·타이저우(중국), 미국 뉴저지(Piscataway)·매사추세츠(Cambridge)에 거점이 있습니다.",
      ] },
      { label: "공개된 사업 성과", items: [
        "공식 연혁: 2021년 시리즈 A(약 1억 위안), 2022년 시리즈 B(5억 위안) 투자 유치, 2025년 A주 상장 추진 언급",
      ] },
    ],
    bimFocus: [
      "고객사 대신 연구를 수행하는 항체 CRO의 사업모델 — 서열에서 정제 항체까지 약 2주라는 납기와 ISO 9001 품질체계를 서비스 경쟁력으로 내세웁니다(공식 홈페이지).",
      "연구 서비스 외에 CHO 세포주(CHOK1BN) 상업 라이선스를 별도 수익원으로 둔 구조입니다.",
    ],
    keywords: ["Antibody Discovery", "VHH", "Single B Cell Screening", "Antibody Humanization", "HTP Recombinant Antibody Production", "Developability Assessment"],
    notes: [
      "방문지는 공식 홈페이지에 게재된 상하이 본사(푸둥 저우푸진 沈梅路)입니다.",
    ],
    address: "No. 1–9, Lane 99, Shenmei Road, Pudong New District, Shanghai, China",
    address_zh: "同浦智慧产业园（上海市浦东新区沈梅路99弄1-9号）",
    mapKeyword: "上海市浦东新区沈梅路99弄",
    website: "https://www.biointron.com/",
    sources: [
      { label: "Biointron · About Us", url: "https://www.biointron.com/about-us/" },
      { label: "Biointron · Services", url: "https://www.biointron.com/services/" },
      { label: "百英生物 (중문 사이트 · 중문 주소)", url: "https://www.biointron.com.cn" },
    ],
  },
  {
    id: "med-fine-capital",
    visitDate: "2026-12-28",
    slot: "오후",
    status: "confirmed",
    name_en: "Med-Fine Capital",
    name_zh: "幂方健康基金",
    type: "헬스케어·생명과학 전문 투자기관",
    intro: "상하이에 본사를 둔 의약·헬스케어 및 생명과학 분야 전문 투자기관입니다. 공식 홈페이지는 운영팀이 헬스케어 산업 경력과 벤처캐피털 투자 경험을 함께 갖추고 있다고 소개합니다. 중국어 명칭은 幂方健康基金(幂方资本)입니다.",
    core: [
      "의약·헬스케어·생명과학 분야 기업에 투자하는 전문 투자기관",
    ],
    sections: [
      { label: "주요 사업", items: [
        "의약·헬스케어·생명과학 분야 기업에 대한 투자 (공식 홈페이지: '专注医药健康与生命科学')",
        "방문 자료 기준 투자 영역: 바이오테크, 진단, 의료기기, 의료서비스 등 헬스케어 전반",
      ] },
      { label: "사업모델 · 시장", items: [
        "제품을 만드는 회사가 아니라 성장 단계의 헬스케어 기업에 자금을 투자하는 투자기관입니다.",
        "공식 홈페이지 기준 상하이에 본사를 두고 중국 내 헬스케어 기업에 투자합니다.",
      ] },
    ],
    bimFocus: [
      "제조 · 연구 현장이 아닌 투자자의 시각에서 바이오 · 헬스케어 기업을 보는 방문처입니다.",
      "헬스케어 산업 경력과 벤처캐피털 투자 경험을 함께 갖춘 운영팀 구성을 강조합니다(공식 홈페이지).",
    ],
    keywords: ["Healthcare Investment", "Life Sciences", "Venture Capital", "Biotech"],
    notes: [
      "공식 홈페이지는 중국어로 운영됩니다.",
    ],
    address: "Room 3605, SK Tower, No. 150 Yaoyuan Road, Pudong District, Shanghai, China",
    address_zh: "上海市浦东新区耀元路150号上海SK大厦3605室",
    mapKeyword: "上海市浦东新区耀元路150号上海SK大厦",
    website: "https://www.medfinecapital.com/",
    sources: [
      { label: "Med-Fine Capital · 공식 홈페이지", url: "http://www.medfinecapital.com/mifang_web/index.html" },
    ],
  },
  {
    id: "nona-biosciences",
    visitDate: "2026-12-28",
    slot: "오후",
    status: "confirmed",
    name_en: "Nona Biosciences",
    name_zh: "诺纳生物",
    type: "항체 기반 바이오의약품 발굴·전임상 연구 서비스 기업",
    intro: "Harbour BioMed가 2022년 11월 출범시킨 100% 자회사입니다. 모회사의 항체 플랫폼을 외부 제약·바이오 기업과 연구기관에 서비스로 제공하기 위해 만들어졌으며, 아이디어 단계부터 IND 신청까지를 잇는 'Idea to IND' 전임상 솔루션을 내세웁니다.",
    core: [
      "Harbour BioMed 항체 플랫폼을 외부에 서비스로 제공하는 자회사",
      "아이디어 단계부터 IND까지 잇는 'Idea to IND' 전임상 솔루션",
    ],
    sections: [
      { label: "주요 서비스 · 기술", items: [
        "Harbour Mice® 기반 전인간 항체(H2L2·HCAb) 발굴",
        "항원 준비·동물 면역, Single B Cell 스크리닝, 리드 엔지니어링, 개발 가능성·약리 평가",
        "이중·다중항체(HBICE®), ADC 등 차세대 모달리티 지원 (공식 홈페이지 서비스 목록)",
      ] },
      { label: "사업모델 · 시장", items: [
        "바이오텍·제약사·학계에 플랫폼 접근과 위탁 연구를 제공하는 서비스·라이선싱 모델입니다(출범 발표).",
      ] },
      { label: "공개된 협력", items: [
        "2022년 11월: Dragonfly Therapeutics에 HCAb 플랫폼 접근 및 항체 생성 제공 협력 발표",
        "2023년 12월: MSLN 표적 ADC 후보물질 HBM9033의 글로벌 권리를 Pfizer에 이전하는 계약 보도 (선급·단기 마일스톤 5,300만 달러 + 잠재 마일스톤 최대 10억 달러)",
      ] },
    ],
    bimFocus: [
      "모회사의 항체 플랫폼(Harbour Mice®)을 외부 고객 서비스로 사업화한 자회사 구조입니다 — 같은 기술을 자체 신약개발(모회사)과 서비스(자회사)로 나눠 활용합니다.",
      "서비스 · 플랫폼 접근 제공과 후보물질 권리 이전(Pfizer 계약) 등 여러 수익 방식을 함께 운영합니다.",
    ],
    keywords: ["Idea to IND", "Harbour Mice®", "Antibody Screening", "Antibody Engineering", "Bispecific / Multispecific", "ADC"],
    notes: [
      "모회사 Harbour BioMed와 같은 일정(12/28 오후)으로 방문합니다. 공식 일정표 표기는 'Nona Biosciences/Harbour BioMed'이며, 두 회사는 같은 Harbour Mice® 플랫폼을 사용합니다.",
      "이번 방문 장소는 Harbour BioMed와 같은 곳입니다.",
      "같은 날 저녁 Nona Biosciences · Harbour BioMed 관계자가 참석 예정인 산학협력 교류 간담회가 있습니다.",
    ],
    address: "6F, Tower B, Fenglin International Phase I, No. 388 Fenglin Road, Xuhui District, Shanghai, China",
    address_zh: "上海市徐汇区枫林路388号枫林国际中心一期B座6楼",
    mapKeyword: "上海市徐汇区枫林路388号枫林国际中心",
    website: "https://nonabio.com/",
    sources: [
      { label: "Nona Biosciences · Our Company", url: "https://nonabio.com/our-company/" },
      { label: "Harbour BioMed · Nona 출범 발표 (2022.11)", url: "https://www.biospace.com/harbour-biomed-launches-nona-biosciences-ideas-to-ind-preclinical-solutions-business-to-accelerate-global-biotherapeutic-innovation" },
      { label: "Contract Pharma · Dragonfly 협력 (2022.11)", url: "https://www.contractpharma.com/breaking-news/nona-biosciences-enters-collaboration-agreement-with-dragonfly-therapeutics/" },
      { label: "China Bio Today · Pfizer 계약 (2023.12)", url: "https://www.chinabiotoday.com/articles/nona-pfizer-1-billion" },
    ],
  },
  {
    id: "harbour-biomed",
    visitDate: "2026-12-28",
    slot: "오후",
    status: "confirmed",
    name_en: "Harbour BioMed",
    name_zh: "和铂医药",
    type: "항체 치료제 개발 바이오제약 기업 (HKEX: 02142)",
    intro: "2016년 설립되어 2020년 홍콩증권거래소에 상장한(HKEX: 02142) 항체 치료제 개발 기업입니다. 면역·염증 질환과 종양학 등에서 새로운 항체 치료제를 발굴·개발하는 것을 사명으로 내세우며, 상하이 장장(2017)·쑤저우(2018) 등에 연구 거점을 두고 있습니다.",
    core: [
      "면역·염증 질환, 종양학 분야 항체 치료제 발굴·개발",
      "전인간 항체 플랫폼 Harbour Mice® 보유",
      "자체 개발과 글로벌 협력·라이선싱 병행",
    ],
    sections: [
      { label: "주요 기술 플랫폼", items: [
        "Harbour Mice®: 전인간(fully human) 항체를 일반 항체(H2L2)와 중쇄 단독 항체(HCAb) 두 형식으로 만드는 형질전환 마우스 플랫폼",
        "HBICE®: HCAb 기반 면역세포 인게이저 이중항체 기술 · HCAb PLUS™: 다중특이 항체 기술",
        "Hu-mAtrIx™ AI 플랫폼 기반 HCAb 생성형 AI 모델 (공식 홈페이지 소개)",
      ] },
      { label: "사업모델 · 시장", items: [
        "자체 연구개발과 글로벌 협력·공동개발·기술 및 자산 라이선싱을 함께 운영합니다.",
        "공식 홈페이지는 사업 축을 Harbour Therapeutics · Harbour Medical · Nona Biosciences 세 가지로 소개합니다.",
      ] },
      { label: "공개된 협력", items: [
        "공식 홈페이지가 협력사로 소개하는 기업: AstraZeneca, Bristol Myers Squibb, Otsuka, Pfizer, Moderna, AbbVie 등",
        "베이징에 Harbour BioMed–AstraZeneca 이노베이션 랩을 운영합니다(공식 홈페이지).",
      ] },
    ],
    bimFocus: [
      "자체 파이프라인 개발과 글로벌 협력 · 라이선싱을 병행하는 플랫폼 기반 바이오텍 모델입니다.",
      "같은 날 방문하는 자회사 Nona Biosciences와 비교하면 같은 플랫폼의 두 가지 사업화 방식을 볼 수 있습니다.",
    ],
    keywords: ["Harbour Mice®", "HCAb", "HBICE®", "HCAb PLUS™", "Immunology", "Oncology"],
    notes: [
      "100% 자회사 Nona Biosciences와 같은 일정(12/28 오후) · 같은 장소로 방문합니다.",
    ],
    address: "6F, Tower B, Fenglin International Phase I, No. 388 Fenglin Road, Xuhui District, Shanghai, China",
    address_zh: "上海市徐汇区枫林路388号枫林国际中心一期B座6楼",
    mapKeyword: "上海市徐汇区枫林路388号枫林国际中心",
    website: "https://www.harbourbiomed.com/",
    sources: [
      { label: "Harbour BioMed · About", url: "https://www.harbourbiomed.com/about" },
      { label: "Harbour BioMed · Contact (영문 주소)", url: "https://www.harbourbiomed.com/contact" },
      { label: "和铂医药 (중문 사이트 · 중문 주소)", url: "https://www.harbourbiomed.cn/" },
    ],
  },
  {
    id: "siccas",
    visitDate: "2026-12-29",
    slot: "오전",
    status: "confirmed",
    // v0.12.0 — 운영진 확인으로 창닝 캠퍼스 방문 확정(자딩 캠퍼스 주소 삭제)
    name_en: "Shanghai Institute of Ceramics, CAS (SICCAS)",
    name_zh: "中国科学院上海硅酸盐研究所",
    type: "중국과학원 산하 무기재료 연구소",
    intro: "중국과학원(CAS) 산하의 무기 비금속 재료 전문 연구소입니다. 1928년 설립된 국립중앙연구원 공정연구소에서 출발해 1959년 독립 연구소가 되었고, 1984년 지금의 이름으로 바뀌었습니다. '선진 무기재료 과학·공학'을 연구 방향으로 삼아 기초연구 · 응용연구 · 공학화 · 산업화 연구를 함께 수행하는 체계를 갖추고 있다고 소개합니다.",
    core: [
      "세라믹 등 선진 무기 비금속 재료의 기초 · 응용 · 산업화 연구",
      "생체재료 · 조직공학 연구센터 운영 (바이오 관련 분야)",
    ],
    sections: [
      { label: "주요 연구 조직", items: [
        "고성능 세라믹 국가중점실험실 (2023년 1월 '고성능 세라믹·초미세구조 국가중점실험실'에서 개편, 공식 영문 홈페이지)",
        "생체재료 · 조직공학 연구센터(生物材料与组织工程研究中心): 공개된 연구원 소개 기준으로 의료용 티타늄 합금 · PEEK 표면개질(인공관절 · 치과 임플란트 등 의료기기 적용) 연구를 수행합니다.",
      ] },
      { label: "캠퍼스 · 기반", items: [
        "상하이 창닝(长宁) · 자딩(嘉定), 장쑤성 타이창(太仓)에 캠퍼스를 운영합니다(2026 유학생 모집 안내). 이번 방문지는 창닝 캠퍼스입니다.",
        "국가급 무기재료 시험센터를 두고, 학술지 《无机材料学报》와 npj Computational Materials를 발행합니다(같은 안내).",
      ] },
    ],
    bimFocus: [
      "국가 연구소가 기초연구 → 응용연구 → 공학화 · 산업화로 이어지는 체계를 어떻게 운영하는지 볼 수 있는 방문처입니다.",
      "생체재료 · 조직공학 연구센터의 의료용 소재(티타늄 합금 · PEEK 표면개질) 연구는 의료기기 분야와 연결됩니다.",
    ],
    keywords: ["Inorganic Materials", "Advanced Ceramics", "Biomaterials", "Tissue Engineering", "Materials Science"],
    notes: [
      "방문 장소는 상하이 창닝(长宁) 캠퍼스입니다.",
      "방문 연구실 · 견학 범위는 공개 일정에 나와 있지 않습니다.",
    ],
    address: "No. 1295 Dingxi Road, Changning District, Shanghai, China",
    address_zh: "上海市长宁区定西路1295号",
    mapKeyword: "上海市长宁区定西路1295号",
    website: "https://english.sic.cas.cn/",
    sources: [
      { label: "SICCAS · 영문 홈페이지 (캠퍼스 주소)", url: "https://english.sic.cas.cn/rh/" },
      { label: "SICCAS · 고성능 세라믹 국가중점실험실", url: "https://english.sic.cas.cn/rh/hpc/" },
      { label: "上海硅酸盐所 · 2026 유학생 모집 안내 (연혁 · 캠퍼스)", url: "https://sic.cas.cn/yjsjy/zs/zsxx/202511/t20251105_8006549.html" },
      { label: "上海硅酸盐所 · 생체재료·조직공학 연구센터 연구원 소개", url: "https://sic.cas.cn/kybm/skl/ryjg/yjy/lxy/" },
    ],
  },
  {
    id: "wuxi-biologics-shanghai",
    visitDate: "2026-12-29",
    slot: "오후",
    status: "confirmed",
    name_en: "WuXi Biologics Shanghai",
    name_zh: "药明生物",
    type: "바이오의약품 CRDMO (위탁 연구·개발·생산) 기업",
    intro: "WuXi AppTec의 바이오의약품 사업에서 분사해 2017년 6월 홍콩증권거래소에 상장한(2269.HK) 바이오의약품 CRDMO 기업입니다. 바이오의약품의 발굴(Research), 공정·분석 개발(Development), cGMP 생산(Manufacturing)을 한 회사 안에서 제공하는 '엔드투엔드' 위탁 서비스를 내세웁니다.",
    core: [
      "바이오의약품 발굴·개발·cGMP 생산을 한 회사에서 제공하는 위탁 서비스(CRDMO)",
      "중국·미국·아일랜드·독일·싱가포르 거점",
    ],
    sections: [
      { label: "주요 사업", items: [
        "바이오의약품 위탁 연구·개발·생산(CRDMO): 동물세포(Mammalian)·미생물(Microbial) 생산 시스템을 모두 다룹니다(공식 홈페이지).",
      ] },
      { label: "사업모델 · 시장", items: [
        "고객사의 바이오의약품 개발과 생산을 위탁받는 서비스 모델입니다.",
        "공식 홈페이지 기준 중국·미국·아일랜드·독일·싱가포르에 거점을 두고 있습니다.",
        "품질 시스템이 미국 FDA, EMA, NMPA, PMDA 등 여러 규제기관의 승인을 받았다고 소개합니다(공식 홈페이지).",
      ] },
    ],
    facility: {
      title: "Shanghai Fengxian 시설",
      text: "Shanghai Fengxian은 공식 홈페이지 사업장 목록에 올라 있는 상하이 거점 중 하나입니다(상하이에는 Waigaoqiao FTZ, Lingang 등 별도 거점도 있음). 2018년 회사 발표에 따르면 펑셴 부지는 바이오의약품 발굴·개발과 임상·상업 생산을 한 곳에 통합하는 혁신 센터로 계획되었습니다. 견학 구성은 아래 '방문 프로그램'을 참고하세요.",
    },
    // v0.12.0 — 기업 측 제공 방문 프로그램(세부 시각 · 발표자 이름은 공개하지 않음)
    program: {
      title: "방문 프로그램 (기업 측 제공)",
      note: "기업 측이 제공한 순서입니다. 세부 프로그램은 현장 사정에 따라 변경될 수 있습니다.",
      items: [
        { text: "Welcome & Introduction" },
        { text: "WuXi Biologics Introduction" },
        { text: "Shanghai Fengxian Site Tour", sub: [
          "Exhibition Hall and Remote Smart Lab",
          "Cell Culture Process Development (CCPD)",
          "Downstream Process Development (DSPD)",
          "Non-GMP Pilot Plant (NPP)",
        ] },
        { text: "XDC Capability Overview" },
        { text: "교류 간담회" },
      ],
    },
    bimFocus: [
      "발굴 · 개발 · cGMP 생산을 한 회사 안에서 제공하는 CRDMO 모델 — 단계 간 이관 없이 이어지는 '엔드투엔드' 서비스가 핵심 경쟁력입니다.",
      "시설 견학 구간(세포배양 공정개발 → 정제 공정개발 → Non-GMP 파일럿 플랜트)에서 개발 단계 공정이 생산 규모로 넘어가는 흐름을 볼 수 있습니다.",
    ],
    keywords: ["CRDMO", "Biologics", "Process Development", "cGMP Manufacturing", "Quality"],
    notes: [
      "방문지는 장쑤성 우시(无锡)시가 아니라 상하이 펑셴구(奉贤区)입니다.",
      "같은 날 저녁 WuXi Biologics 관계자와의 산업협력 교류 간담회가 예정되어 있습니다.",
    ],
    address: "1951 Huifeng West Road, Fengxian District, Shanghai, China",
    address_zh: "上海市奉贤区汇丰西路1951号",
    mapKeyword: "上海市奉贤区汇丰西路1951号",
    website: "https://www.wuxibiologics.com/",
    sources: [
      { label: "WuXi Biologics · Company", url: "https://www.wuxibiologics.com/company/" },
      { label: "WuXi Biologics · Locations & Facilities", url: "https://www.wuxibiologics.com/locations-facilities/" },
      { label: "WuXi Biologics · 2018 Fengxian 착공 발표", url: "https://www.wuxibiologics.com/?p=1075" },
      { label: "Wikipedia · WuXi Biologics (상장·분사 연혁)", url: "https://en.wikipedia.org/wiki/WuXi_Biologics" },
    ],
  },
  {
    id: "ssc-intralinks",
    visitDate: "2026-12-30",
    slot: "오전",
    status: "confirmed",
    name_en: "SS&C Intralinks (Greater China Team)",
    name_zh: "SS&C Intralinks",
    type: "금융 거래용 보안 데이터 공유(가상 데이터룸) 핀테크 기업",
    intro: "Intralinks는 M&A · 자금 조달 · 투자자 보고 같은 금융 거래에서 민감한 문서를 안전하게 주고받는 가상 데이터룸(Virtual Data Room)을 일찍부터 제공해 온 금융 기술 기업입니다. 2018년 11월 SS&C Technologies(나스닥: SSNC)가 인수해 현재 SS&C의 사업 부문으로 운영됩니다. 이번 방문 대상은 중화권(Greater China) 담당 팀입니다.",
    core: [
      "M&A · 자본시장 · 대체투자 거래용 가상 데이터룸(VDR)과 보안 문서 공유",
      "금융 · 헬스케어 소프트웨어 기업 SS&C Technologies 계열",
    ],
    sections: [
      { label: "사업모델 · 고객", items: [
        "은행 · 거래 자문사 · 사모펀드 등 대체투자 운용사 · 기업 고객이 실사(Due Diligence) · 자금 조달 · 투자자 보고에 쓰는 플랫폼을 제공합니다(SS&C 인수 발표).",
        "공식 홈페이지 인물 소개 기준, 중국 지역에 생명과학 · TMT 등 산업별 시장 담당 인력을 두고 있습니다.",
      ] },
      { label: "중화권 거점", items: [
        "SS&C Intralinks는 2006년부터 홍콩을 거점으로 중화권 사업을 해 왔다고 소개합니다(InvestHK 사례 소개).",
        "SS&C Technologies 공식 홈페이지에는 상하이 · 베이징 · 홍콩 사무소가 게재되어 있습니다.",
      ] },
    ],
    bimFocus: [
      "바이오 기업의 M&A · 투자 유치 · 라이선스 거래에서 민감한 문서를 공유하는 가상 데이터룸(VDR)의 역할을 볼 수 있습니다.",
      "금융 · 헬스케어 소프트웨어 기업 SS&C 계열로, 바이오 산업을 거래 · 데이터 인프라 측면에서 보는 방문처입니다.",
    ],
    keywords: ["Virtual Data Room", "M&A Due Diligence", "Capital Markets", "Alternative Investments", "FinTech"],
    notes: [
      "공식 일정표의 방문 대상 표기는 'SS&C Intralinks Greater China Team'입니다.",
      "방문지는 SS&C 상하이 사무소(항셍은행타워 15층 111호)입니다.",
    ],
    address: "Unit 111, 15F, Hang Seng Bank Tower, No. 1000 Lujiazui Ring Road, Pudong, Shanghai 200120, China",
    address_zh: "上海市浦东新区陆家嘴环路1000号恒生银行大厦15楼111单元",
    mapKeyword: "上海市浦东新区陆家嘴环路1000号恒生银行大厦",
    website: "https://www.intralinks.com/",
    sources: [
      { label: "Intralinks · Company", url: "https://www.intralinks.com/company" },
      { label: "SS&C · Intralinks 인수 완료 발표 (2018.11, SEC 8-K)", url: "https://www.sec.gov/Archives/edgar/data/0001402436/000156459018029767/ssnc-ex991_38.htm" },
      { label: "SS&C Technologies · Offices (상하이 사무소)", url: "https://ssctech.com/about/offices" },
      { label: "InvestHK · SS&C Intralinks 사례", url: "https://www.investhk.gov.hk/en/our-clients/ensuring-business-success-in-hong-kong-s-thriving-business-ecosystem/" },
    ],
  },
];

// ===== Eat Shanghai (1) — 먹어보고 싶은 음식 위시리스트 =====
// 특정 식당이 아직 정해지지 않은 "메뉴 자체"에 대한 관심 후보입니다.
// restaurant_ids: 이 음식을 파는 것으로 확인된 RESTAURANTS 항목 id (지금은 전부 미확정 · 빈 배열)
const FOOD_ITEMS = [
  { id: "food-yangchuan", status: "candidate", name_ko: "양꼬치", name_en: "Lamb skewers (Yangchuan)", name_zh: "", zhVerify: true, note: "특정 식당은 아직 미확정입니다 — Day 1 SAMPLE Dinner 01로도 사용됩니다.", restaurant_ids: [] },
  { id: "food-peking-duck", status: "candidate", name_ko: "베이징덕", name_en: "Peking Duck", name_zh: "", zhVerify: true, note: "특정 식당은 아직 미확정입니다 — Day 4 SAMPLE Dinner 02로도 사용됩니다.", restaurant_ids: [] },
  { id: "food-kaoyu", status: "candidate", name_ko: "카오위 (烤鱼)", name_en: "Kao Yu (grilled fish hot pot)", name_zh: "", zhVerify: true, note: "특정 식당은 아직 미확정입니다.", restaurant_ids: [] },
  { id: "food-mala-xiaolongxia", status: "candidate", name_ko: "마라룽샤", name_en: "Mala crayfish", name_zh: "", zhVerify: true, note: "특정 식당은 아직 미확정입니다.", restaurant_ids: [] },
  { id: "food-hongshaorou", status: "candidate", name_ko: "홍소육", name_en: "Hongshaorou (braised pork belly)", name_zh: "", zhVerify: true, note: "특정 식당은 아직 미확정입니다.", restaurant_ids: [] },
  { id: "food-crab-noodle", status: "candidate", name_ko: "게살국수", name_en: "Crab noodles", name_zh: "", zhVerify: true, note: "특정 식당은 아직 미확정입니다. 정확한 메뉴 표기는 식당마다 다를 수 있습니다.", restaurant_ids: [] },
  { id: "food-jianbing", status: "candidate", name_ko: "지엔빙", name_en: "Jianbing", name_zh: "", zhVerify: true, note: "특정 식당은 아직 미확정입니다.", restaurant_ids: [] },
  { id: "food-shandong-pancake", status: "candidate", name_ko: "산동 잡곡전병", name_en: "Shandong multigrain pancake", name_zh: "", zhVerify: true, note: "특정 식당은 아직 미확정입니다.", restaurant_ids: [] },
  { id: "food-heytea", status: "candidate", name_ko: "HEYTEA", name_en: "HEYTEA", name_zh: "", zhVerify: true, note: "방문 지점은 아직 미확정입니다.", restaurant_ids: [] },
  { id: "food-dongpo-pork", status: "candidate", name_ko: "동파육", name_en: "Dongpo Pork", name_zh: "", zhVerify: true, note: "특정 식당은 아직 미확정입니다 — 메뉴 자체가 관심 후보입니다.", restaurant_ids: [] },
  { id: "food-tudoufen", status: "candidate", name_ko: "감자국수 (투도우펀)", name_en: "Potato noodles (Tudoufen)", name_zh: "", zhVerify: true, note: "특정 식당은 아직 미확정입니다.", restaurant_ids: [] },
  { id: "food-dimsum", status: "candidate", name_ko: "딤섬", name_en: "Dim sum", name_zh: "", zhVerify: true, note: "특정 식당은 아직 미확정입니다.", restaurant_ids: [] },
];

// ===== Eat Shanghai (2) — 식당/카페 후보 (실제 장소) =====
// food_ids: 이 식당에서 먹을 수 있는 것으로 확인된 FOOD_ITEMS id (지금은 전부 미확정 · 빈 배열)
const RESTAURANTS = [
  {
    id: "cafe-13demarzo",
    category: "cafe",
    status: "candidate",
    name_ko: "13DE MARZO Cafe",
    name_en: "13DE MARZO Cafe",
    name_zh: "",
    address_zh: "",
    zhVerify: true,
    area: "상하이 (지점 확인 필요)",
    signatureMenu: "TBD",
    priceRange: "TBD",
    reservation: "tbd",
    note: "방문 확정이 아닙니다. 예약 여부 등 세부사항은 추후 확인 예정입니다.",
    food_ids: [],
    map: { status: "unverified", google: "", amap: "", baidu: "" },
  },
];

// ===== Shop & Souvenirs — 기념품 품목 =====
// v0.6.1 — 사용자가 이미 직접 모아둔 위시리스트를 그대로 반영합니다. 새로 조사해서
// 추가한 품목은 없습니다. 정확한 중국어 표기·가격·구매처가 확인되지 않은 항목은
// 임의로 채우지 않고 name_zh: ""/priceRange: "TBD"/shop_ids: []로 남겨둡니다.
// { id, name_ko, name_en, name_zh, status, priceRange, note, shop_ids: [PLACES(category:"shop") id] }
const SOUVENIR_ITEMS = [
  { id: "souv-qingzhi-hand-cream", status: "candidate", name_ko: "Qingzhi hand cream", name_en: "Qingzhi hand cream", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
  { id: "souv-to-summer-fragrance", status: "candidate", name_ko: "To Summer fragrance", name_en: "To Summer fragrance", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
  { id: "souv-tagi", status: "candidate", name_ko: "TAGI", name_en: "TAGI", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
  { id: "souv-jiangxiaobai", status: "candidate", name_ko: "Jiangxiaobai", name_en: "Jiangxiaobai", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
  { id: "souv-adidas-cny-jacket", status: "tbd", name_ko: "Adidas Chinese New Year jacket", name_en: "Adidas Chinese New Year jacket", name_zh: "", priceRange: "TBD", note: "정확한 모델/디자인은 아직 미정(TBD)입니다 — 임의로 특정 상품을 지정하지 않았습니다.", shop_ids: [] },
  { id: "souv-digital-camera", status: "candidate", name_ko: "digital camera", name_en: "digital camera", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
  { id: "souv-old-iphone", status: "candidate", name_ko: "old iPhone", name_en: "old iPhone", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
  { id: "souv-dji-accessories", status: "candidate", name_ko: "DJI accessories", name_en: "DJI accessories", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
  { id: "souv-levis", status: "candidate", name_ko: "Levi's", name_en: "Levi's", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
  { id: "souv-cassette-player", status: "candidate", name_ko: "cassette player", name_en: "cassette player", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
  { id: "souv-vintage-luxury-watch", status: "candidate", name_ko: "vintage luxury watch", name_en: "vintage luxury watch", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
  { id: "souv-kiehls-moisturizer", status: "candidate", name_ko: "Kiehl's moisturizer", name_en: "Kiehl's moisturizer", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
  { id: "souv-colgate-toothpaste", status: "candidate", name_ko: "Colgate toothpaste", name_en: "Colgate toothpaste", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
  { id: "souv-plum-wine", status: "candidate", name_ko: "plum wine", name_en: "plum wine", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
  { id: "souv-white-rabbit-candy", status: "candidate", name_ko: "White Rabbit candy", name_en: "White Rabbit candy", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
  { id: "souv-shanghai-oreo", status: "candidate", name_ko: "Shanghai Oreo", name_en: "Shanghai Oreo", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
  { id: "souv-cucumber-lays", status: "candidate", name_ko: "cucumber Lay's", name_en: "cucumber Lay's", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
  { id: "souv-tomato-lays", status: "candidate", name_ko: "tomato Lay's", name_en: "tomato Lay's", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
  { id: "souv-towel-cake", status: "candidate", name_ko: "towel cake", name_en: "towel cake", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
  { id: "souv-oolong-tea", status: "candidate", name_ko: "oolong tea", name_en: "oolong tea", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
  { id: "souv-figures-character-goods", status: "candidate", name_ko: "figures / character goods", name_en: "figures / character goods", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
  { id: "souv-starbucks-shanghai-mug", status: "candidate", name_ko: "Starbucks Shanghai city mug", name_en: "Starbucks Shanghai city mug", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
  { id: "souv-hello-kitty-dimsum-doll", status: "candidate", name_ko: "Shanghai Hello Kitty dim sum doll", name_en: "Shanghai Hello Kitty dim sum doll", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
  { id: "souv-gathering", status: "tbd", name_ko: "GATHERING / 集雅", name_en: "GATHERING / 集雅", name_zh: "", priceRange: "TBD", note: "정확한 명칭·실체 확인이 아직 필요합니다 (verification needed).", shop_ids: [] },
  { id: "souv-custom-magnet", status: "candidate", name_ko: "custom magnet", name_en: "custom magnet", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
  { id: "souv-franzzi-cookie", status: "candidate", name_ko: "Franzzi cookie", name_en: "Franzzi cookie", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
  { id: "souv-jujube-nougat-cashew", status: "candidate", name_ko: "jujube nougat cashew", name_en: "jujube nougat cashew", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
  { id: "souv-kaman-egg-roll", status: "candidate", name_ko: "KAMAN egg roll", name_en: "KAMAN egg roll", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
  { id: "souv-three-squirrels-macadamia", status: "candidate", name_ko: "Three Squirrels macadamia", name_en: "Three Squirrels macadamia", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
  { id: "souv-caramel-sunflower-seeds", status: "candidate", name_ko: "caramel sunflower seeds", name_en: "caramel sunflower seeds", name_zh: "", priceRange: "TBD", note: "위시리스트 후보 품목입니다.", shop_ids: [] },
];

// ===== SAMPLE Dinners — v0.9에서 비움 =====
// 과거 SAMPLE 단체 저녁식사(시각 포함)는 공식 일정이 아니므로 제거했습니다.
// main.js의 getDinnerById()가 참조하므로 빈 배열로 유지합니다.
const SAMPLE_DINNERS = [];

// ===== Itinerary: 2026-12-27 ~ 2026-12-31 · 공식 일정 (공개용) =====
// v0.9 — 학교 공식 일정표 기준. 공개 페이지이므로 다음 원칙을 지킵니다.
//   - 구체적인 시각(방문·항공·집합·체크인·버스·식사·이동 소요시간)은 넣지 않습니다.
//     slot에는 "오전" / "점심" / "오후" / "저녁" 같은 대략적인 시간대만 씁니다.
//   - ITINERARY에는 호텔명·주소·체크인 시간을 넣지 않습니다(숙소 정보 · 체크인 · 방 배정은 Private Portal).
//   - 같은 시간대의 방문처는 공식 일정표 순서대로 나열합니다.
// v0.12.0 — 2026-12-19 받은 'KAIST BIM 겨울 중국(상하이) 해외현장학습 프로그램 2026년 12월 일정표 - 1안' 기준으로 갱신.
//   SJTU 방문 삭제, Nona Biosciences 12/28 오후(Harbour BioMed와 한 일정)로 이동,
//   중국과학원 상하이규산염연구소(12/29 오전) · SS&C Intralinks Greater China Team(12/30 오전) 추가,
//   12/30 오후 대한민국 임시정부 청사 단체 탐방, 날짜별 석식 프로그램 반영.
//   v0.13.1 — 단체 석식 식당(이름 · 주소 · 지도)은 공개하지 않고 MY TRIP에서만 안내합니다(venueNote).
//   예약자 · 인원 · 예약 시각 · 결제 정보는 넣지 않습니다.
// items[]: { slot, title, type, kind: "visit"|"group"|"free"|null, org_id?, venue? }
//   kind — 화면 태그: visit = 공식 방문 · group = 단체 프로그램 · free = 조별 · 개별
//   venue — { name, name_zh, address_zh, address_en, mapKeyword, note, guide? } (공개 영업장 정보만)
//   venueNote — 장소 미정 단체 일정에 "장소는 추후 안내" 표시
const VENUES = {
  "korean-provisional-govt": {
    name: "대한민국 임시정부 청사",
    name_zh: "大韩民国临时政府旧址",
    note: "신천지 인근 · Shanghai Guide 카드에 관람 시간 안내",
    address_zh: "上海市黄浦区马当路306弄4号",
    address_en: "",
    mapKeyword: "大韩民国临时政府旧址",
    guide: "guide.html#spot=gs-existing-korean-provisional-govt",
  },
};

const ITINERARY = [
  {
    day: 1,
    date: "2026-12-27",
    weekday: "일",
    label: "Day 1",
    status: "confirmed",
    title: "상하이 도착 · 탐방 준비",
    summary: "항공 이동 · 호텔 체크인 → 탐방 준비회의 (단체 석식)",
    officialSchedule: { status: "confirmed", note: "항공 → 호텔 체크인 → 사전보고서 검토 및 방문기관별 탐방 준비회의" },
    items: [
      { slot: null, title: "항공 이동 · 상하이 도착", type: "TRAVEL", kind: null },
      { slot: "오후", title: "호텔 체크인", type: "HOTEL", kind: "group" },
      { slot: "저녁", title: "사전보고서 검토 및 방문기관별 탐방 준비회의 (단체 석식)", type: "MEAL", kind: "group", venueNote: "장소는 MY TRIP에서 확인" },
    ],
  },
  {
    day: 2,
    date: "2026-12-28",
    weekday: "월",
    label: "Day 2",
    status: "confirmed",
    title: "기업 방문 · 산학협력 교류 간담회",
    summary: "Biointron → Med-Fine Capital → Nona Biosciences · Harbour BioMed → 산학협력 교류 간담회",
    officialSchedule: { status: "confirmed", note: "Biointron → Med-Fine Capital → Nona Biosciences/Harbour BioMed → 현지 바이오기업 관계자와의 산학협력 교류 간담회" },
    items: [
      { slot: "오전", title: "Biointron 방문", type: "VISIT", kind: "visit", org_id: "biointron" },
      { slot: "점심", title: "조별 또는 개별 식사", type: "MEAL", kind: "free" },
      { slot: "오후", title: "Med-Fine Capital 방문", type: "VISIT", kind: "visit", org_id: "med-fine-capital" },
      { slot: "오후", title: "Nona Biosciences 방문", type: "VISIT", kind: "visit", org_id: "nona-biosciences" },
      { slot: "오후", title: "Harbour BioMed 방문", type: "VISIT", kind: "visit", org_id: "harbour-biomed" },
      { slot: "저녁", title: "현지 바이오기업 관계자와의 산학협력 교류 간담회 (Nona Biosciences · Harbour BioMed 관계자 참석 예정)", type: "MEAL", kind: "group", venueNote: "장소는 추후 안내" },
    ],
  },
  {
    day: 3,
    date: "2026-12-29",
    weekday: "화",
    label: "Day 3",
    status: "confirmed",
    title: "상하이규산염연구소 · WuXi Biologics",
    summary: "중국과학원 상하이규산염연구소 → WuXi Biologics Shanghai → 산업협력 교류 간담회",
    officialSchedule: { status: "confirmed", note: "중국과학원 상하이규산염연구소 → WuXi Biologics Shanghai → WuXi Biologics 관계자와의 산업협력 교류 간담회" },
    items: [
      { slot: "오전", title: "중국과학원 상하이규산염연구소 방문", type: "VISIT", kind: "visit", org_id: "siccas" },
      { slot: "점심", title: "조별 또는 개별 식사", type: "MEAL", kind: "free" },
      { slot: "오후", title: "WuXi Biologics Shanghai 방문", type: "VISIT", kind: "visit", org_id: "wuxi-biologics-shanghai" },
      { slot: "저녁", title: "WuXi Biologics 관계자와의 산업협력 교류 간담회", type: "MEAL", kind: "group", venueNote: "장소는 추후 안내" },
    ],
  },
  {
    day: 4,
    date: "2026-12-30",
    weekday: "수",
    label: "Day 4",
    status: "confirmed",
    title: "SS&C Intralinks · 임시정부 청사",
    summary: "SS&C Intralinks → 대한민국 임시정부 청사 (단체 탐방) → 성과 공유 및 종합 평가회의 (단체 석식)",
    officialSchedule: { status: "confirmed", note: "SS&C Intralinks Greater China Team → 대한민국 임시정부 청사 방문(단체 문화·역사 탐방) → 해외현장학습 성과 공유 및 종합 평가회의" },
    items: [
      { slot: "오전", title: "SS&C Intralinks Greater China Team 방문", type: "VISIT", kind: "visit", org_id: "ssc-intralinks" },
      { slot: "점심", title: "조별 또는 개별 식사", type: "MEAL", kind: "free" },
      { slot: "오후", title: "대한민국 임시정부 청사 방문 (단체 문화 · 역사 탐방)", type: "ACTIVITY", kind: "group", venue: "korean-provisional-govt" },
      { slot: "저녁", title: "해외현장학습 성과 공유 및 종합 평가회의 (단체 석식)", type: "MEAL", kind: "group", venueNote: "장소는 MY TRIP에서 확인" },
    ],
  },
  {
    day: 5,
    date: "2026-12-31",
    weekday: "목",
    label: "Day 5",
    status: "confirmed",
    title: "귀국",
    summary: "귀국",
    officialSchedule: { status: "confirmed", note: "항공 · 귀국" },
    items: [
      { slot: null, title: "항공 이동 · 귀국", type: "TRAVEL", kind: null },
    ],
  },
];

// ===== Prep: 출국 전 준비 + 중국 현지 준비 (v0.5 — 실제 출국 전 체크리스트 수준으로 보강) =====
// status 값(안내 강도 구분용): "essential" | "optional" | "backup" | "travelerTip" |
//   "checkBeforeDeparture" | "reference"
// ⚠️ 아래 앱/서비스/팁은 사용자가 직접 제공한 내용만 사용했습니다 — 새로운 앱이나
// 서비스를 임의로 조사해 추가하지 않았습니다. Disney 관련 내용은 포함하지 않습니다.
// v0.11.9 — 여정기획팀 OT 자료(2026.10) 2~6쪽 내용 중 기존 PREP에 없던 것만 보강했습니다.
//   정책·수수료·요금은 공식 출처(아래 각 항목의 source / 주석)로 2026-10-29에 다시 확인했고,
//   확인하지 못한 값(소요시간 · 택시 요금 등)은 "약/대략"과 기준을 함께 적었습니다.
//   체크리스트는 기존 id를 그대로 두고 새 id만 추가했습니다(저장된 체크 상태 유지).
const PREP_STATUS_LABEL = {
  // v0.10 — 참가자가 한국인이므로 라벨을 한국어로 표시합니다(키·CSS 클래스는 그대로).
  essential: "필수",
  optional: "선택",
  backup: "백업",
  travelerTip: "여행자 팁",
  checkBeforeDeparture: "출국 전 확인",
  reference: "참고",
};

const PREP = {
  beforeYouFly: {
    intro: "출국 전에 꼭 완료하세요.",
    // ⚠️ id는 이 브라우저의 저장 키입니다. 기존 id를 바꾸거나 지우면 참가자의 체크 상태가 사라지므로
    //    문구(label)·순서만 고치고, 새 항목은 새 id로 추가하세요.
    items: [
      { id: "arrival-card", label: "입국신고서 온라인 작성 + 완료 화면(QR) 캡처", status: "checkBeforeDeparture" },        // v0.11.9 신규
      { id: "hotel-address-saved", label: "MY TRIP에서 숙소 이름·주소 확인 후 휴대폰에 저장", status: "essential" },      // v0.11.9 신규 · v0.11.10 문구 수정(id 유지)
      { id: "app-download", label: "필요한 앱 다운로드 · 로그인 (Alipay · WeChat · Amap)", status: "essential" },
      { id: "alipay-passport", label: "Alipay 여권 인증", status: "essential" },
      { id: "alipay-card", label: "해외결제 카드 등록 (Alipay · WeChat Pay)", status: "essential" },
      { id: "wechat-setup", label: "WeChat 준비", status: "essential" },
      { id: "amap-install", label: "Amap 설치", status: "essential" },
      { id: "transport-ready", label: "Alipay에서 지하철 QR · DiDi 호출 메뉴 위치 확인", status: "checkBeforeDeparture" }, // v0.11.9 신규
      { id: "connectivity-plan", label: "통신 방법 준비 (로밍 · eSIM)", status: "essential" },
      { id: "power-bank-pack", label: "보조배터리 준비", status: "optional" },
      { id: "adapter-pack", label: "멀티 어댑터 · 휴대용 티슈 챙기기", status: "optional" },                            // v0.11.9 신규
    ],
  },

  // ---------- v0.11.10: 숙소 — 실제 숙소 정보는 공개하지 않고 MY TRIP 안내 문구만 둡니다 ----------
  stayNotice: STAY_NOTICE,

  // ---------- v0.11.9 신규: 입국 준비 (무비자 · 입국신고서) ----------
  entry: {
    visaFree: {
      title: "무비자 입국 (한국 일반여권)",
      status: "checkBeforeDeparture",
      points: [
        "중국 외교부 영사국은 2026년 12월 1일 한국 등 49개국에 대한 일방적 무비자 정책을 <strong>2028년 12월 31일 24시까지</strong> 연장한다고 공지했습니다.",
        "한국 <strong>일반여권</strong> 소지자는 비즈니스 · 관광 · 친지 방문 · 교류 · 경유 목적으로 <strong>최대 30일</strong>까지 비자 없이 체류할 수 있습니다.",
        "이번 일정(12.27~12.31)은 무비자 적용 기간 안에 있습니다. 세부 조건은 중국 외교부 영사국 · 주한 중국대사관 공지를 기준으로 하세요.",
        "관용·외교 여권 등 다른 여권이거나 조건에 맞지 않으면 사전에 비자가 필요합니다.",
      ],
      // v0.12.0 — 중국 외교부 영사국 「关于延长单方面免签政策的通知」(2026-12-01) 원문 · 2026-12-19 확인.
      //   이전 출처(2026.12.31까지 연장 공지): https://bio.visaforchina.cn/BRN4_ZH/tongzhigonggao/552376593302032425.html
      source: { label: "중국 외교부 영사국 · 关于延长单方面免签政策的通知 (2026.12.01)", url: "https://cs.mfa.gov.cn/zyxx/202612/t20261201_12070696.html" },
      checked: "2026-12-19",
    },
    arrivalCard: {
      title: "입국신고서 온라인 작성",
      status: "checkBeforeDeparture",
      url: "https://s.nia.gov.cn/ArrivalCardFillingPC/",
      urlLabel: "공식 작성 페이지 (국가이민관리국)",
      lead: "중국 국가이민관리국(NIA)이 2025년 11월 20일부터 운영하는 공식 온라인 입국신고입니다. <strong>작성은 무료</strong>이며, 돈을 받는 사이트는 공식 사이트가 아닙니다.",
      channels: "공식 웹페이지(위 링크) · 「移民局12367」 앱 · WeChat 또는 Alipay 안의 공식 미니프로그램 중 편한 곳에서 작성할 수 있습니다.",
      steps: [
        "항공권이 확정된 뒤, 출국 전에 공식 페이지(또는 WeChat·Alipay 미니프로그램)에 들어갑니다.",
        "여권 정보와 <strong>본인 항공권의 항공편명</strong>을 입력합니다(항공편은 사람마다 다를 수 있으니 각자 항공권 기준).",
        "중국 내 체류지(숙소)에는 <strong>숙소 영문 이름 · 영문 주소</strong>를 입력합니다. 숙소 정보는 MY TRIP 로그인 후 확인해 주세요.",
        "제출 후 나오는 완료 화면(QR 코드)을 캡처해 두세요. 다시 열어보기 번거로울 수 있어 미리 저장해 두면 편합니다.",
      ],
      mandatory: "사전 온라인 작성은 <strong>의무가 아닙니다</strong>. 미리 못 했더라도 입국심사 구역에서 종이 신고서를 쓰거나 현장 QR·기기로 작성할 수 있습니다. 미리 해 두면 도착 후 시간이 줄어듭니다.",
      // 출처: 베이징시 외사판공실 안내(2025-11-24 · 2025-12-31), 주인도네시아 중국대사관 공지(2025-12-01) · 2026-10-29 확인
      source: { label: "베이징시 외사판공실 안내 (무료 · 사칭 사이트 주의)", url: "https://wb.beijing.gov.cn/home/index/wsjx/202512/t20251231_4382655.html" },
      checked: "2026-10-29",
    },
  },

  // v0.11.9 — icon: 공식 앱 아이콘(App Store 개발사 등록 이미지, 128px webp). 출처는 assets/prep/apps/SOURCES.md.
  //   파일이 없거나 로드에 실패하면 카드에는 앱 이름 첫 글자만 표시됩니다.
  essentialApps: [
    {
      id: "alipay", icon: "assets/prep/apps/alipay.webp", name: "Alipay", name_zh: "支付宝", status: "essential",
      // v0.11.9 — Alipay 안에서 쓰는 기능을 구분해 적었습니다(별도 앱 설치가 꼭 필요하지 않음).
      purpose: ["결제 (가게 QR 스캔 · 결제 코드)", "지하철 탑승 QR — Alipay 안 교통 메뉴", "DiDi 택시 호출 — Alipay 안에서 바로 사용 (07 참고)"],
    },
    {
      id: "wechat", icon: "assets/prep/apps/wechat.webp", name: "WeChat", name_zh: "微信", status: "essential",
      purpose: ["메신저", "결제 (WeChat Pay)", "식당 QR 주문 등"],
    },
    {
      id: "amap", icon: "assets/prep/apps/amap.webp", name: "Amap", name_zh: "高德地图", status: "essential",
      purpose: ["중국 현지 길찾기 · 지하철 경로", "장소 검색 (구글 지도보다 현지 정보가 정확한 편)"],
    },
  ],
  essentialAppsNote: "출국 전 가능한 범위에서 앱 다운로드 → 로그인 · 여권 인증 → 카드 등록까지 미리 완료해 두는 것을 권장합니다. 문자 인증이 필요할 수 있어 한국에서 해 두는 편이 수월합니다.",

  optionalApps: [
    {
      id: "xiaohongshu", icon: "assets/prep/apps/xiaohongshu.webp", name: "Xiaohongshu", name_zh: "小红书", status: "optional",
      purpose: ["핫플", "카페", "장소 검색 참고"],
    },
    // v0.11.9 — OT 자료의 DiDi 추가. Alipay 안의 DiDi로 충분하면 따로 설치하지 않아도 됩니다.
    {
      id: "didi", icon: "assets/prep/apps/didi.webp", name: "DiDi", name_zh: "滴滴出行", status: "optional",
      purpose: ["택시 · 차량 호출 단독 앱", "Alipay 안 DiDi로 충분하면 설치 불필요"],
    },
    {
      id: "meituan", icon: "assets/prep/apps/meituan.webp", name: "Meituan", name_zh: "美团", status: "optional",
      purpose: ["배달음식", "현지 생활 서비스 참고"],
    },
    {
      id: "dianping", icon: "assets/prep/apps/dianping.webp", name: "Dianping", name_zh: "大众点评", status: "optional",
      purpose: ["식당 정보", "예약권", "할인권 참고"],
    },
  ],

  payment: {
    primary: {
      name: "Alipay", status: "essential",
      note: "출국 전 여권 인증 · 해외결제 카드 등록을 미리 확인하세요. WeChat Pay에도 카드를 등록해 두면 한쪽이 안 될 때 대신 쓸 수 있습니다.",
    },
    // v0.11.9 — 카드 등록 경로(OT 자료 3쪽 화면 기준, 앱 언어·버전에 따라 이름이 조금 다를 수 있음)
    cardSetup: [
      {
        app: "Alipay",
        steps: ["오른쪽 아래 「Account / 마이」", "「Bank Cards / 은행카드」", "카드 추가 → 카드 정보 입력 · 본인 인증"],
      },
      {
        app: "WeChat Pay",
        steps: ["오른쪽 아래 「Me / 나」", "「Services / 결제 및 서비스」 → 「Wallet / 지갑」", "「Bank Cards」 → 카드 추가 · 본인 인증"],
      },
    ],
    cardCheck: "등록이 끝나면 결제 코드(Pay / 收付款) 화면이 열리는지 확인해 두세요. 카드사 해외결제 차단 · 해외 온라인 결제 설정이 꺼져 있으면 등록이나 결제가 거절될 수 있습니다.",
    // v0.11.9 — 해외카드 수수료. 근거: WeChat Pay 안내(베이징시 영문 포털 2026-03-26 게재), 第一财经(2023-07)
    //   Alipay도 같은 방식으로 안내돼 왔지만 Alipay 공식 문서는 이번에 직접 확인하지 못해 "앱 표시 확인"으로 안내합니다.
    fee: {
      title: "해외카드 결제 수수료",
      status: "checkBeforeDeparture",
      points: [
        "1회 결제 <strong>200위안 이하</strong>: 수수료 없음",
        "1회 결제 <strong>200위안 초과</strong>: 결제 금액의 약 <strong>3%</strong>",
        "WeChat Pay는 처음 카드를 연결한 사용자에게 일정 기간 수수료를 면제해 주는 행사를 하기도 합니다(조건 · 기간은 바뀔 수 있음).",
      ],
      note: "결제 전 확인 화면에 수수료(Service fee) 금액이 표시되니, 최종 금액을 보고 결제하세요. 기준 · 행사는 바뀔 수 있습니다.",
      source: { label: "WeChat Pay 해외카드 수수료 안내 (베이징시)", url: "https://english.beijing.gov.cn/travellinginbeijing/essentials/inboundtourismfacilitationmeasures/202603/t20260326_4566766.html" },
      checked: "2026-10-29",
    },
    backup: {
      label: "BACKUP · CHECK BEFORE DEPARTURE",
      title: "카카오페이로 Alipay 결제 코드 생성 (백업)",
      steps: ["카카오페이 메뉴", "지구 모양 / 해외결제", "중국 Alipay 결제 코드 생성"],
      note: "Alipay 사용에 문제가 있을 경우를 대비한 백업 옵션입니다. 앱 UI나 서비스 방식은 바뀔 수 있으므로 출국 전 재확인이 필요하며, 공식 확정 기능은 아닙니다.",
      status: "backup",
    },
    // v0.10 — 네이버페이 추가. 네이버 공식 보도자료(2023.09 · 2023.11 · 2024.12 · 2025.06) 기준으로
    // 확인된 내용만 적었습니다. 모든 매장에서 되는 것이 아니며, 앱 UI·지원 범위는 바뀔 수 있습니다.
    naverPay: {
      title: "네이버페이 QR 결제 (백업)",
      // v0.13.1 — 결제 방식 2가지(QR 보여주기 · 매장 QR 스캔)로 보강. 근거: 네이버 보도자료(2023-09-07 · 2024-12-24),
      //   디지털인사이트 기사(2023-09, 유니온페이 '중국 본토' 설정 · CPM/MPM). 할인 · 포인트 행사는 기간이 정해져 있어 넣지 않습니다.
      steps: [
        "네이버페이 앱 「QR결제」 화면에서 결제 방식을 해외 · <strong>유니온페이 「중국 본토」</strong>로 바꿉니다.",
        "직원이 스캔하는 매장: 앱에 뜬 결제 QR을 직원에게 보여줍니다.",
        "QR이 붙어 있는 매장: 앱의 QR 카메라로 매장 QR(위챗페이 · 유니온페이 · 알리페이플러스)을 스캔하고 금액을 입력해 결제합니다.",
      ],
      note: "모든 매장에서 되는 것은 아닙니다. 네이버페이 머니 · 포인트로 결제되고(별도 환전 없음), 잔액이 부족하면 연결된 충전 계좌에서 1만 원 단위로 자동 충전됩니다. 앱 화면과 지원 범위는 바뀔 수 있으니 출국 전 재확인하세요.",
      source: { label: "네이버 보도자료 · 중국 유니온페이 · 위챗페이 QR결제", url: "https://navercorp.com/media/pressReleasesDetail?seq=32207" },
      checked: "2026-12-19",
      status: "backup",
    },
    // v0.13.1 신규 — 한국 카드사 앱 유니온페이 QR. 근거: 네이버 보도자료(2025-06, BC 페이북 앱 QR결제),
    //   지디넷코리아(2026-06-18, 국내 10여 개 카드사 앱이 중국 내 유니온페이 QR 결제 지원). 행사 · 할인 가맹점 목록은 넣지 않습니다.
    cardAppQr: {
      title: "카드사 앱 유니온페이 QR (백업)",
      steps: [
        "한국에서 발급한 <strong>유니온페이 카드</strong>를 해당 카드사 앱(예: BC 페이북)에 등록합니다.",
        "앱의 해외 QR결제 메뉴에서 지역을 <strong>중국 본토</strong> · 유니온페이로 설정합니다.",
        "결제 QR을 직원에게 보여주거나 매장 QR을 스캔합니다.",
      ],
      note: "유니온페이 브랜드 카드가 있어야 하고, 메뉴 이름 · 지원 범위는 카드사마다 다릅니다. 출국 전 카드사 앱에서 해외 QR결제가 켜져 있는지 확인하세요.",
      source: { label: "지디넷코리아 · 한국 카드사 앱 중국 유니온페이 QR 결제 (2026.06)", url: "https://zdnet.co.kr/view/?no=20260618101013" },
      checked: "2026-12-19",
      status: "backup",
    },
  },

  connectivity: {
    // v0.11.9 — VPN을 권장 수단처럼 보이지 않도록 문구만 조정(아래 points의 VPN 항목 참고)
    note: "중국에서 필요한 서비스를 쓰려면 출국 전에 로밍 또는 eSIM을 준비하고, 쓰려는 서비스가 되는지 확인하세요.",
    options: ["로밍 (Roaming)", "여행용 eSIM"],
    // v0.11.9 — OT 자료 2쪽 보강. eSIM이 항상 해외 서비스 제한을 피해 가는 것처럼 쓰지 않습니다.
    points: [
      { title: "현지 망에서는 일부 해외 서비스가 제한됩니다", body: "호텔 · 카페 Wi-Fi나 중국 현지 유심으로 접속하면 카카오톡 · 구글 · 유튜브 등 일부 해외 서비스가 열리지 않을 수 있습니다. WeChat · Alipay · Amap 같은 중국 앱은 그대로 쓸 수 있습니다." },
      { title: "한국 통신사 로밍", body: "데이터가 한국 통신사를 거쳐 연결되는 방식이라 보통 한국에서처럼 카카오톡 등을 쓸 수 있습니다. 요금 · 데이터 용량은 가입한 통신사 로밍 요금제를 확인하세요." },
      { title: "여행용 eSIM", body: "상품마다 연결 방식이 다릅니다. 홍콩 등 해외를 거쳐 연결하는 상품은 해외 서비스가 되는 경우가 많지만, 중국 현지 망으로 바로 연결하는 상품은 제한될 수 있습니다. 구매 전 상품 설명에서 \"카카오톡 · 구글 사용 가능\" 여부와 내 휴대폰의 eSIM 지원 여부를 확인하세요." },
      { title: "VPN", body: "중국에서는 정부 승인을 받지 않은 VPN 이용을 규정상 허용하지 않고, 연결도 자주 불안정합니다. 해외 서비스가 꼭 필요하다면 로밍이나 해외 경유형 eSIM을 우선 준비하세요." },
      { title: "출국 전에 끝내 두기", body: "eSIM 설치(QR 스캔)에는 인터넷이 필요하고, 앱 로그인 · 카드 인증은 한국 번호로 문자를 받아야 할 수 있습니다. 중국 도착 후에는 앱 설치 · 인증이 어려울 수 있으니 한국에서 설정과 사용법 확인까지 마쳐 두세요." },
    ],
    reference: {
      label: "TRAVELER RECOMMENDATION",
      title: "eSIM (참고용)",
      url: "https://brand.naver.com/rokebi/products/7505331209",
      note: "여행자가 참고용으로 공유한 상품입니다. KAIST 공식 추천 상품이나 Field Trip 공식 지정 상품이 아닙니다.",
      status: "reference",
    },
  },

  powerBank: {
    title: "보조배터리 준비",
    note: "지도 · 결제 · Taxi 호출 · 메신저 · 번역 등으로 휴대폰 사용량이 많다는 점을 고려해 보조배터리 준비를 권장합니다.",
    caution: "출국 전 이용 항공사의 보조배터리 기내 반입 규정을 확인하세요.",
    status: "checkBeforeDeparture",
  },

  // v0.11.9 — 기존 3개 카드(id 그대로)에 OT 자료 5쪽의 Alipay 사용 단계(steps)와 주의(caution)를 붙였습니다.
  //   메뉴 이름은 앱 언어 · 버전에 따라 조금 다를 수 있습니다.
  gettingAround: [
    {
      id: "subway", title: "지하철 — Alipay QR로 타기", status: "essential",
      note: "요금은 거리제입니다(6km까지 3위안, 이후 10km마다 1위안).",
      steps: [
        "Alipay 홈에서 「Transport / 교통」을 누릅니다.",
        "「公交地铁 · Metro」에서 상하이(上海) 지하철 승차 QR을 엽니다. 처음 한 번은 약관 동의 · 활성화가 필요합니다.",
        "개찰구 스캐너에 QR을 대고 들어갑니다. 나갈 때도 다시 스캔합니다(요금은 하차 시 결제).",
      ],
      caution: "역에 들어갈 때 가방 · 소지품 X-ray 보안검색이 있습니다. QR이 안 되면 Visa · Mastercard 등 해외 컨택리스(터치) 카드를 개찰구에 대거나 역 자판기에서 1회권을 살 수 있습니다.",
    },
    {
      id: "taxi-didi", title: "택시 — Alipay 안 DiDi로 부르기", status: "essential",
      note: "길에서 임의로 택시를 잡기보다는 앱 호출 Taxi / Didi 활용을 권장합니다.",
      steps: [
        "Alipay 홈 「Transport / 교통」(또는 검색창에 DiDi)에서 「DiDi Travel / 滴滴出行」을 엽니다.",
        "출발지(현재 위치)를 확인하고 목적지에 중국어 이름 · 주소를 붙여넣습니다.",
        "차량 종류 · 등급을 고르고 예상 요금을 확인한 뒤 호출합니다.",
        "배정된 차량 번호(번호판)와 승차 위치를 확인하고 타세요. 요금은 Alipay로 자동 결제됩니다.",
      ],
      caution: "기사가 중국어로 전화 · 메시지를 할 수 있습니다. 앱 메시지의 번역 기능이나 중국어 회화 탭을 활용하세요.",
      // v0.13.1 — 여행자 후기 기반 팁(등급 · 탑승자 확인). 등급 이름 · 요금은 앱 화면 기준으로 확인합니다.
      tips: [
        "<strong>차량 등급</strong>: 가장 저렴한 등급은 빨리 잡히지만 차량 상태가 고르지 않다는 후기가 많습니다. 짐이 많거나 일행이 함께라면 한 단계 위 등급과 예상 요금을 비교해 보세요.",
        "<strong>탑승자 확인</strong>: 기사가 본인 확인으로 <strong>휴대폰 번호 끝 4자리(尾号)</strong>를 물을 수 있습니다. 중국어 숫자로 말하기 어렵다면 화면에 적어 보여주세요.",
      ],
    },
    { id: "city-tour-bus", title: "시티투어 버스", note: "관광 목적 이동 시 선택지 중 하나입니다.", status: "travelerTip" },
  ],
  gettingAroundNote: "특정 교통수단 하나가 항상 최선이라고 단정할 수 없어, 상황에 맞게 선택할 수 있도록 안내합니다.",

  // ---------- v0.11.9 신규 · v0.11.10 일반 안내로 변경: 공항 → 숙소 ----------
  // 실제 숙소를 특정할 수 있는 목적지 · 하차역 · 마지막 구간 · 숙소까지의 소요시간/요금은 넣지 않습니다(MY TRIP에서만).
  // 요금: 지하철 거리제(상하이시 영문 포털, 2026-06 갱신) · 자기부상열차 50위안/당일 항공권 40위안(澎湃新闻 2024-04, 운영사 안내 인용)
  airport: {
    note: "공식 일정에 단체 이동이 있는지, 집합 시간은 언제인지는 MY TRIP에서 확인하세요. 아래는 공항에서 쓸 수 있는 교통수단의 일반 안내입니다.",
    basis: "요금 · 시간은 2026년 10월 기준 대략적인 값입니다. 목적지까지의 실제 경로 · 소요 · 요금은 출발 전 Amap 경로 검색이나 DiDi 예상 요금으로 확인하세요.",
    // v0.13.1 — 귀국편 탑승구 안내. 근거: 新民晚报(2019-09-10) · 上海机场集团 안내 인용 보도(钛媒体).
    departure: {
      title: "귀국할 때 · 푸둥공항 탑승구 확인",
      body: "푸둥공항에서 탑승권의 탑승구 번호가 <strong>G 또는 H</strong>로 시작하면, 보안검색 뒤 공항 안 셔틀열차(捷运)를 타고 <strong>위성청사(卫星厅)</strong>로 이동해야 합니다. 탑승구까지 시간이 더 걸리니 여유 있게 들어가세요.",
      source: { label: "新民晚报 · 浦东机场卫星厅 이용 안내 (2019.09)", url: "https://img1.xinmin.cn/xmwb/2019-09-10/60910.pdf" },
    },
    ehailing: "DiDi로 불렀다면 공항에서 「网约车 · E-Hailing」 표지판을 따라 지정 승차장으로 가세요. 「出租车 · Taxi」 표지판은 일반 택시 줄입니다.",
    airports: [
      {
        code: "PVG", name: "푸둥 국제공항", name_zh: "浦东国际机场",
        options: [
          {
            title: "자기부상열차(Maglev)", tag: "가장 빠름",
            route: "공항 磁浮(Maglev) 역 → 시내 쪽 종점(龙阳路站) → 지하철 환승 또는 택시 · DiDi로 목적지",
            time: "열차 구간 약 8분 (이후 구간은 목적지에 따라 다름)",
            cost: "편도 50위안 (당일 항공권 · 예약 화면을 매표소에 보여주면 40위안) + 이후 구간 요금",
            pros: "빠르고 차가 막히지 않음",
            cons: "공항과 시내 쪽 종점 두 역만 운행 · 밤 늦게는 운행이 끝나니 늦게 도착하면 시간표 확인",
          },
          {
            title: "지하철", tag: "가장 저렴",
            route: "浦东国际机场站에서 2호선 탑승 → 목적지 근처 역에서 하차 (환승은 Amap 경로 검색으로 확인)",
            time: "목적지에 따라 다름 (시내까지 1시간 이상 걸릴 수 있음)",
            cost: "거리제 — 목적지까지 거리에 따라 달라짐",
            pros: "요금이 가장 저렴함",
            cons: "시간이 오래 걸림 · 열차에 따라 广兰路(광란로)역에서 같은 노선 열차로 갈아타야 할 수 있어 안내 방송 확인",
          },
          {
            title: "택시 / DiDi", tag: "짐 많을 때",
            route: "공항 → 목적지 바로 이동",
            time: "교통 상황 · 목적지에 따라 다름",
            cost: "미터 요금 (거리 · 시간대 · 차종에 따라 변동) — DiDi 예상 요금으로 확인",
            pros: "갈아타지 않고 문 앞까지 · 짐이 많거나 늦은 밤에 편함",
            cons: "출퇴근 시간 정체 · 요금 변동",
          },
        ],
      },
      {
        code: "SHA", name: "훙차오 국제공항", name_zh: "虹桥国际机场",
        options: [
          {
            title: "지하철 (T2 도착)", tag: "저렴",
            route: "虹桥2号航站楼站에서 지하철 탑승 (2호선 등) → 목적지 근처 역에서 하차 (환승은 Amap 경로 검색으로 확인)",
            time: "목적지에 따라 다름",
            cost: "거리제 — 목적지까지 거리에 따라 달라짐",
            pros: "공항 터미널과 역이 바로 연결됨",
            cons: "목적지가 멀면 역 수가 많아 시간이 오래 걸림",
          },
          {
            title: "지하철 (T1 도착)", tag: "저렴",
            route: "虹桥1号航站楼站에서 10호선 탑승 → 필요하면 환승 → 목적지 근처 역에서 하차 (Amap 경로 검색으로 확인)",
            time: "목적지에 따라 다름",
            cost: "거리제 — 목적지까지 거리에 따라 달라짐",
            pros: "요금이 저렴함",
            cons: "환승이 필요할 수 있음 · 시내 환승역은 혼잡할 수 있음",
          },
          {
            title: "택시 / DiDi", tag: "짐 많을 때",
            route: "공항 → 목적지 바로 이동",
            time: "교통 상황 · 목적지에 따라 다름",
            cost: "미터 요금 (거리 · 시간대 · 차종에 따라 변동) — DiDi 예상 요금으로 확인",
            pros: "갈아타지 않고 문 앞까지",
            cons: "시내를 가로지르면 정체 영향이 큼",
          },
        ],
      },
    ],
  },

  // ---------- v0.11.9 신규: 짐 (OT 자료 6쪽 1·2번) ----------
  packing: [
    { id: "multi-adapter", title: "멀티 어댑터", note: "중국은 한국과 같은 220V라 휴대폰 충전기는 대부분 그대로 쓸 수 있지만, 콘센트 모양이 달라 한국 플러그가 맞지 않는 곳이 있습니다. 멀티 어댑터를 챙기세요.", status: "essential" },
    { id: "tissue", title: "휴대용 티슈", note: "공중화장실에 휴지가 없거나, 식당에서 휴지를 따로 계산하는 경우가 있습니다. 휴대용 티슈를 챙기세요.", status: "travelerTip" },
  ],

  emergencyCash: {
    title: "비상용 현금 · 해외결제 카드",
    // v0.11.9 — OT 자료(100~200위안 권장)를 함께 표시. 기존 여행자 예시(약 500 CNY)는 그대로 둡니다.
    note: "휴대폰 문제 · 배터리 문제 · 통신 오류 · 결제 오류 등을 대비해 소액의 현금과 해외결제가 되는 실물 카드를 함께 준비하세요.",
    example: "여정기획팀 권장 · 100~200위안 / 여행자 예시 · 약 500 CNY",
    status: "travelerTip",
  },

  // ---------- v0.13.1 신규: 10 앱 실전 팁 (배달 · 지도 · 예약 · 정산) ----------
  // 여행자 후기(공개 인스타그램 게시물)에서 반복된 팁 중 기존 03 · 04 · 07과 겹치지 않는 것만 골랐습니다.
  //   앱 화면 · 메뉴 이름은 버전에 따라 다를 수 있고, 할인 · 프로모션 · 추천 코드는 넣지 않습니다.
  appTips: [
    {
      id: "meituan-delivery", title: "메이투안 배달 · 호텔에서 받기", status: "travelerTip",
      steps: [
        "출국 전 메이투안(美团)에 가입합니다. 한국 번호는 +82 뒤에 앞자리 0을 빼고 입력합니다.",
        "숙소 주소를 배달 주소로 등록합니다. 중국어 입력이 어렵거나 비슷한 이름의 호텔이 많으면 체크인할 때 프런트에 등록을 부탁하세요.",
        "메뉴 · 수저 여부 · 요청사항을 고르고 Alipay 등으로 결제합니다.",
        "요청사항에 아래 문구를 붙여 두면 기사 전화를 받지 못해도 지정 장소에 두고 갑니다.",
      ],
      phrase: { zh: "我是外国人，不方便接电话，请放在指定位置，谢谢！", ko: "외국인이라 전화 받기가 어렵습니다. 지정된 장소에 놓아 주세요. 감사합니다!" },
      note: "호텔마다 받는 방법이 다릅니다(배달 로봇 · 1층 보관함 · 프런트 · 문 앞). 배달 로봇 도착 알림이 오면 바로 받으러 가세요. 쇼핑한 기념품을 들고 다니기 힘들 때 美团跑腿(심부름 배송)를 쓰는 방법도 있습니다(GUIDE 기념품 TIP 참고).",
      sources: [
        { label: "@chaeng_nya", url: "https://www.instagram.com/p/Dfoo9-oGBV-/" },
        { label: "@minyol_qp", url: "https://www.instagram.com/reel/DeGC1AAvsAW/" },
        { label: "@jjeongmang._.2", url: "https://www.instagram.com/reel/DetMyx4IBEL/" },
      ],
    },
    {
      id: "amap-saving", title: "Amap 검색 · 즐겨찾기로 동선 짜기", status: "travelerTip",
      steps: [
        "장소는 <strong>중국어(간체) 이름</strong>으로 검색하면 정확합니다. GUIDE 카드의 NAME 복사 또는 高德地图 버튼을 쓰면 바로 검색됩니다.",
        "가고 싶은 곳은 장소 화면의 ☆(收藏 · 즐겨찾기)로 저장해 두면 지도에서 한눈에 동선을 볼 수 있습니다.",
        "저장한 장소를 눌러 「路线(경로)」에서 지하철 · 도보 · 택시 시간을 비교하고, DiDi 목적지에는 같은 중국어 주소를 붙여넣습니다.",
      ],
      note: "앱 언어를 바꾸면 일부 기능 · 저장 화면이 다르게 보일 수 있습니다. 길을 잃었을 때는 도보 길찾기 화면의 AR 안내를 쓸 수 있다는 후기도 있습니다.",
      sources: [
        { label: "@h.w.g_official", url: "https://www.instagram.com/p/DXWEixUk3KD/" },
        { label: "@jjeongmang._.2", url: "https://www.instagram.com/reel/DbIMb6VSUzh/" },
      ],
    },
    {
      id: "dianping-queue", title: "따종디엔핑 · 미니프로그램으로 예약 · 원격 줄서기", status: "travelerTip",
      steps: [
        "따종디엔핑(大众点评)에서 식당을 찾고, 화면에 「订座(예약)」나 「排队(줄서기)」가 있으면 앱에서 예약 · 번호표를 받을 수 있습니다.",
        "인기 체인은 WeChat 미니프로그램에서 식당 이름을 검색해 번호표를 받는 곳이 많습니다(예: 很久以前羊肉串 — 도시 · 지점 · 인원 선택).",
        "번호 호출이 지나가면 순서가 밀릴 수 있으니 남은 팀 수를 보며 가까이에서 기다리세요.",
      ],
      note: "식당마다 예약 · 원격 줄서기를 받지 않거나 현장 등록만 받는 곳이 있습니다(예: GUIDE의 李百蟹는 원격 웨이팅 불가 · 현장 등록). 문자 인증이 필요할 수 있어 출국 전 로그인해 두세요.",
      sources: [
        { label: "@newday_saenal", url: "https://www.instagram.com/reel/DaU7qsGhYD0/" },
        { label: "@moguang__", url: "https://www.instagram.com/p/DaDCOUek_TU/" },
      ],
    },
    {
      id: "split-bill", title: "동행끼리 경비 나누기 · 트래블월렛 N빵결제", status: "optional",
      steps: [
        "트래블월렛 앱의 <strong>N빵결제</strong>는 한 번 결제한 금액을 동행자와 나눠 내는 기능입니다. 앱에서 그룹을 만들고 동행자를 초대합니다.",
        "나눠 낼 결제를 하기 전에 N빵을 켜고, 개인 결제 때는 끕니다.",
        "N빵을 쓰지 않았다면 「친구간송금」으로 원화 · 외화를 나눠 보낼 수도 있습니다.",
      ],
      note: "트래블월렛 카드로 결제한 건에 적용되는 기능입니다. Alipay 등에 연결해 결제한 건도 나눌 수 있는지는 앱에서 확인하세요. 조별 · 개인 경비 정산은 각자 편한 방법을 쓰면 됩니다.",
      source: { label: "트래블월렛 앱 소개 (App Store)", url: "https://apps.apple.com/KR/app/id1460769945" },
      sources: [{ label: "@travel_.jj", url: "https://www.instagram.com/reel/DatqCPchPOu/" }],
      checked: "2026-12-19",
    },
  ],

  // v0.11.9 — 09 현지 방문 팁: 카드 높이가 제각각이던 것을 주제별 묶음(목록형)으로 표시합니다. 내용은 그대로입니다.
  localTipGroups: [
    { id: "safety", title: "안전 · 소지품" },
    { id: "food", title: "식당 · 음료" },
    { id: "culture", title: "화장실 · 문화" },
  ],
  localTips: [
    { id: "green-hat", group: "culture", title: "초록색 모자는 피하기", note: "중국 문화에서 초록색 모자는 특정 부정적 의미와 연결될 수 있어, 굳이 착용하지 않는 것을 추천하는 여행 팁입니다.", status: "travelerTip" },
    { id: "cold-drinks", group: "food", title: "차가운 음료 주문", note: "차가운 음료를 원할 경우 차갑게 요청하거나 얼음을 별도로 요청해야 하는 상황이 있을 수 있습니다.", status: "travelerTip" },
    { id: "restaurant-extra-charges", group: "food", title: "식당 추가 요금", note: "일부 식당에서는 식기 · 포장된 휴지 · 물티슈가 별도 비용으로 계산될 수 있으니, 사용 전 또는 계산 시 영수증을 확인하세요. 모든 식당에 적용되는 규칙은 아닙니다.", status: "travelerTip" },
    // v0.10 — 근거: 《中华人民共和国道路交通安全法》 제51조 (gov.cn 공보). 벌금·단속 내용은 넣지 않습니다.
    { id: "taxi-seatbelt", group: "safety", title: "택시 뒷좌석도 안전벨트", note: "택시에서는 뒷좌석에 앉더라도 안전벨트를 착용하세요. 중국 도로교통안전법은 차량 주행 시 운전자와 탑승자 모두 안전벨트를 착용하도록 규정합니다. 차량 출발 전 안전벨트 착용 여부를 확인하는 것이 좋습니다.", status: "essential" },
    // v0.11.9 — OT 자료 6쪽 4~6번
    { id: "scooters", group: "safety", title: "전동 스쿠터 · 오토바이 주의", note: "전동 스쿠터 · 오토바이 · 자전거가 매우 많고 소리 없이 다가옵니다. 보행 중 주변을 살피고, 신호가 초록불이어도 횡단보도에서 회전 차량 · 스쿠터를 확인한 뒤 건너세요.", status: "essential" },
    { id: "valuables", group: "safety", title: "여권 · 휴대폰 관리", note: "여권 · 지갑 · 휴대폰은 잃어버리면 일정 전체에 영향을 줍니다. 결제와 길찾기를 모두 휴대폰으로 하니 특히 휴대폰을 잘 챙기세요.", status: "essential" },
    { id: "restrooms", group: "culture", title: "화장실", note: "가능하면 관광지 · 백화점 · 쇼핑몰 · 호텔 화장실을 이용하세요. 일부 공중화장실은 쪼그려 앉는 변기(화변기)이거나 휴지가 없을 수 있습니다. 휴지 기계에 「扫码取纸」라고 적혀 있으면 QR을 스캔해야 휴지가 나옵니다.", status: "travelerTip" },
  ],
};
