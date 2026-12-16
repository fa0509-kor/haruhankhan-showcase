# 하루한칸랩 디지털 상품 쇼케이스 (GitHub Pages)

하루한칸랩의 디지털 상품(노션 자취 올인원 OS · 자취 고정비 방어 바이블+계산기 · 무료 점검표) 소개용 정적 쇼케이스입니다.

## 구조

```
haruhankhan-showcase/
├── index.html        # 쇼케이스 본문 (준비 중 안내 페이지)
├── assets/           # 상품 이미지·스크린샷 (index.html에서 상대 경로로 참조)
├── .nojekyll         # Jekyll 빌드 비활성화 (밑줄 파일·폴더 그대로 서빙)
└── README.md
```

## 운용 규칙

- 이미지는 base64로 HTML에 넣지 않고 `assets/` 폴더에 파일로 둡니다.
  예: `<img src="assets/notion-os.png" alt="..." loading="lazy" width="..." height="...">`
- 이미지 파일명은 영문 소문자·하이픈으로 통일합니다 (한글·공백·대문자 금지).
- GitHub Pages: `main` 브랜치 루트(`/`)에서 서빙, 공개 URL은
  `https://fa0509-kor.github.io/haruhankhan-showcase/` 예정.
- 쇼케이스 HTML 초안(단일 파일, 909KB)은 말랑(Meta Muse) 쪽에서 정리 중이며,
  완성본을 이 저장소의 `index.html` + `assets/` 구조로 옮겨 배포합니다.
- 개인정보(전화번호·주소 등)와 기존 개인 포트폴리오 파일은 이 저장소에 넣지 않습니다.
