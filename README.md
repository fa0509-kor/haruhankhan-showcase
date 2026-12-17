# 하루한칸랩 디지털 상품 쇼케이스 (GitHub Pages)

하루한칸랩의 디지털 상품(무료 점검표 · 노션 자취 살림 OS · 자취 고정비 방어 실측 바이블+계산기) 소개용 정적 쇼케이스 v1입니다.

- 공개 URL: https://fa0509-kor.github.io/haruhankhan-showcase/
- 구조: 히어로 → 30초 고정비 진단기(무료 인터랙티브 계산) → 절약 도구(진단 결과 아래 제휴 링크 블록) → 무료 리드마그넷(자취 고정비 3분 점검표) → 대표 상품 2종(실제 구동 화면 갤러리) → 비교표 → FAQ → 구매처(크티·위버딩·크몽 공개 상품) → 푸터

## 구조

```
haruhankhan-showcase/
├── index.html        # 쇼케이스 v1 본문 (단일 HTML, 인라인 CSS·JS)
├── assets/           # 상품 이미지·스크린샷 13장 + manifest.json (상대 경로 참조)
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
- 30초 고정비 진단기(#diagnosis): 월세·관리비·통신비·구독료 4칸 입력 → 월 합계·연간 누적액·절감 여지 TOP 1을 브라우저 안에서만 계산(외부 전송·저장 없음, 외부 JS 라이브러리 0). 문구·기준값은 `index.html` 하단 진단기 스크립트의 `SAMPLE`·`buildCandidates`에 모여 있습니다.
- 절약 도구(#picks, 진단기 패널 바로 아래): 제휴 링크 블록. **실제 보유·확인된 제휴 링크만** 사용합니다(오늘의집 큐레이터 `ozip.me/NM91eg7?af`·`ozip.me/aaeHcSI?af`, G마켓 큐레이터 `link.gmarket.co.kr/gate/curator/YDuzFwhE`·`dDuzFwhE`, 쿠팡 파트너스 `link.coupang.com/a/iIvIsN5mj6`·`iIvN1ekvHE`·`iIvVoU2eD6`). 링크는 `rel="sponsored noopener noreferrer"` + 새 창, 블록 첫 부분에 공정위 표시문구(제휴 링크·수수료 수취·가격 동일)를 고정합니다. 새 제휴 링크를 넣을 때는 가입·발급을 확인한 링크만 추가하고, 링크가 없으면 상품을 넣지 않습니다.
- v2 예정: 말랑 레퍼런스·HTML 초안·전용 목업 에셋 반영, 첫 판매·후기 생기면 신뢰 블록 보강.
