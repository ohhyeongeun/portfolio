# Portfolio Draft (Editorial Notes Style)

`https://muted-color.github.io`의 미니멀 에디토리얼 리서치 노트 스타일을 벤치마킹해 제작한 정적 포트폴리오 시안입니다.

## 구조

```text
portfolio/
├── index.html                        # 홈 (Hero + 2열 Featured + 카테고리 필터 + 스트림 리스트)
├── about.html                        # 소개 (프로필, Experience, Selected Work, Awards, Links)
├── notes/
│   ├── agent-orchestration.html      # 상세 노트 예시 1 (Sticky TOC + 모바일 드로어 + 코드 복사)
│   └── editorial-design-system.html  # 상세 노트 예시 2
└── assets/
    ├── css/main.css                  # 라이트/다크 시맨틱 토큰 & 반응형 스타일
    └── js/main.js                    # 테마 전환, 카테고리 필터, TOC Scrollspy, 코드 복사
```

## 로컬 미리보기

별도 빌드 도구 없이 정적 서버로 바로 실행할 수 있습니다.

```bash
python -m http.server 8000
```

## GitHub Pages 배포

1. GitHub에 새 저장소를 생성합니다. (예: `<username>.github.io` 또는 `portfolio`)
2. 이 저장소를 원격으로 연결하고 `main` 브랜치에 푸시합니다.
3. GitHub 저장소 **Settings → Pages → Build and deployment → Source: Deploy from a branch (`main` / `/root`)**로 설정하면 즉시 배포됩니다.
