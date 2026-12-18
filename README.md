# 하루한칸랩 디지털 상품 쇼케이스 (GitHub Pages)

하루한칸랩의 디지털 상품(무료 점검표 · 2027 연말정산·월세 점검 팩 · 노션 자취 살림 OS · 자취 고정비 방어 실측 바이블+계산기)과 자취 고정비 멤버십 소개용 정적 쇼케이스입니다.

- 공개 URL: https://fa0509-kor.github.io/haruhankhan-showcase/
- 구조: 히어로(시즌 팩 링크 병기) → 30초 고정비 진단기(무료 인터랙티브 계산, 결과에서 월세 점검 팩으로 연결) → 절약 도구(진단 결과 아래 제휴 링크 블록) → 무료 리드마그넷(자취 고정비 3분 점검표) → 대표 상품 2종(실제 구동 화면 갤러리) → 시즌 팩 ③ 연말정산·월세 세액공제 점검 팩 + 멤버십 가격 카드 → 비교표 → FAQ → 구매처(크티·위버딩·크몽 공개 상품 + 시즌 배너) → 푸터

## 구조

```
haruhankhan-showcase/
├── index.html        # 쇼케이스 본문 (단일 HTML, 인라인 CSS·JS + JSON-LD 구조화 데이터)
├── assets/           # 상품 이미지·스크린샷 16장 + manifest.json (상대 경로 참조)
├── sitemap.xml       # 검색엔진 사이트맵 (v1.3)
├── robots.txt        # 크롤러 허용 + 사이트맵 위치 (v1.3)
├── .nojekyll         # Jekyll 빌드 비활성화
└── README.md
```

## 운용 규칙

- 이미지는 base64로 HTML에 넣지 않고 `assets/` 폴더에 파일로 둡니다.
- 이미지 파일명은 영문 소문자·하이픈으로 통일합니다 (한글·공백·대문자 금지).
- 개인 연락처(이메일·전화번호·카카오톡 ID·외부 연락 유도 문구)를 넣지 않습니다.
- `noindex` 메타는 제거된 상태(검색 노출 허용)이며, canonical·OG 메타의 기준 URL은 위 공개 URL입니다.
- 외부 의존: Pretendard Variable dynamic subset CDN (jsDelivr)만 사용. 외부 JS 라이브러리 없음.
- 히어로 대표 이미지 2장은 `fetchpriority="high"`, 나머지는 `loading="lazy" decoding="async"` + `width`/`height` 명시.
- 상품 링크는 실제 공개된 마켓 URL만 사용합니다 (크몽 심사 중 상품은 링크하지 않음).
- 검토 기록: `documents/쇼케이스_v1_5인페르소나_검토_2026-12-16.md`, v1.1 진단기 `documents/쇼케이스_v1.1_30초고정비진단기_5인페르소나_검토_2026-12-16.md`, v1.2 무료 점검표 웹 체크 `documents/쇼케이스_무료점검표_웹전환_페르소나검토_2026-12-17.md`
- 무료 점검표 웹 체크(#free 안 `.webcheck`, v1.2): 12항목 체크박스 + 진행 카운터 + 결과 문구 + 남은 항목 3개 안내. 서버·로그인·외부 API 0, 방문자 브라우저 `localStorage`(`hh_webcheck_2027_v1`)에만 저장.
- 무료 점검표 받는 곳은 **크티 `124966`(주 CTA) · 위버딩 `36243` · Gumroad `free-home-cost-checklist` 3곳을 병기**합니다. 한 판매처가 멈추거나 비공개로 바뀌어도 무료 경로가 끊기지 않게 하기 위함입니다. 위버딩 무료판은 2026-12-17 판매자센터에서 '판매중' 확인 후 연결했습니다.
- 크티 상품 상태(`124966`·`122198`)는 자동화 브라우저를 차단(“Developer tools cannot be used on CTEE”)해 외부 확인이 안 되므로, 12-16 관리자 확인값(`state:0, is_secret:0` = 정상 공개)을 기준으로 링크를 유지합니다. 상태가 바뀌면 관리자에서 확인 후 링크·문구를 갱신합니다.
- 30초 고정비 진단기(#diagnosis): 월세·관리비·통신비·구독료 4칸 입력 → 월 합계·연간 누적액·절감 여지 TOP 1을 브라우저 안에서만 계산(외부 전송·저장 없음, 외부 JS 라이브러리 0). 문구·기준값은 `index.html` 하단 진단기 스크립트의 `SAMPLE`·`buildCandidates`에 모여 있습니다. 월세를 25만 원 이상 입력하면 결과 아래에 `#diagSeason` 블록이 열려 연 '15% 환급 추정액'과 함께 `#season-pack`으로 연결합니다.
- 절약 도구(#picks, 진단기 패널 바로 아래): 제휴 링크 블록. **실제 보유·확인된 제휴 링크만** 사용합니다(오늘의집 큐레이터 `ozip.me/NM91eg7?af`·`ozip.me/aaeHcSI?af`, G마켓 큐레이터 `link.gmarket.co.kr/gate/curator/YDuzFwhE`·`dDuzFwhE`, 쿠팡 파트너스 `link.coupang.com/a/iIvIsN5mj6`·`iIvN1ekvHE`·`iIvVoU2eD6`). 링크는 `rel="sponsored noopener noreferrer"` + 새 창, 블록 첫 부분에 공정위 표시문구(제휴 링크·수수료 수취·가격 동일)를 고정합니다. 새 제휴 링크를 넣을 때는 가입·발급을 확인한 링크만 추가하고, 링크가 없으면 상품을 넣지 않습니다.
- 시즌 팩(#season-pack): 크티 `127526` **9,900원 / 멤버특가 4,950원**, 멤버십 `ctee.kr/place/haruhankhan/membership` **월 3,900원**. 가격·구성 문구를 바꿀 때는 크티 상품 페이지의 실제 표시 가격과 먼저 대조합니다. 미리보기 이미지는 `assets/season-pack-2027-{thumb,p1,p2}.png`(원본 `downloads/시즌팩_2027연말정산월세/미리보기/`).
- 연말정산 수치 기준: 2026년 귀속(2027년 2월 정산) 한도 1,000만 원, 2027년 1월 1일 이후 지급분부터(2028년 2월 정산) 한도 1,400만 원·청년 17%. 개정이 더 확정되면 이 페이지 문구와 `#diagSeason` 문구를 함께 고칩니다.
- 검색엔진 대응(v1.3, 2026-12-18): `index.html` head에 **JSON-LD 구조화 데이터**(`WebSite`·`ItemList`=상품 5종 + `Offer` 가격·판매처·InStock·`FAQPage` 12문항)를 넣고 `og:image:width/height/alt`를 보완했습니다. `sitemap.xml`·`robots.txt`를 추가해 구글·네이버(Yeti)·다음 크롤러가 사이트맵을 찾을 수 있게 했습니다. 가격·판매처 링크를 바꾸면 JSON-LD의 `offers`(가격·url)도 같이 고칩니다.
- 모바일 하단 고정 CTA(v1.3): 720px 이하에서만 보이는 `nav.sticky-cta` — ‘30초 무료 진단’(#diagnosis) + ‘월세 점검 팩 9,900원’(크티 127526). 데스크톱에서는 `display:none`. `body`에 하단 여백(72px+safe-area)을 줘 푸터를 가리지 않습니다.
- v2 예정: 말랑 레퍼런스·HTML 초안·전용 목업 에셋 반영, 첫 판매·후기 생기면 신뢰 블록 보강.
