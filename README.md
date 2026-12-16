# 하루한칸랩 디지털 상품 쇼케이스 (GitHub Pages)

하루한칸랩의 디지털 상품(무료 점검표 · 노션 자취 살림 OS · 자취 고정비 방어 실측 바이블+계산기) 소개용 정적 쇼케이스 v1입니다.

- 공개 URL: https://fa0509-kor.github.io/haruhankhan-showcase/
- 구조: 히어로 → 무료 리드마그넷(자취 고정비 3분 점검표) → 대표 상품 2종(실제 구동 화면 갤러리) → 비교표 → FAQ → 구매처(크티·위버딩·크몽 공개 상품) → 푸터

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
- 검토 기록: `documents/쇼케이스_v1_5인페르소나_검토_2026-12-16.md`
- v2 예정: 말랑 레퍼런스·HTML 초안·전용 목업 에셋 반영, 첫 판매·후기 생기면 신뢰 블록 보강.
