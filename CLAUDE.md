# 손주연 교수 홈페이지

한양대학교 인문과학대학 중어중문학과 손주연 부교수의 개인 학술 홈페이지입니다.

## 작업 시작 시 필수 확인

**새 세션을 시작하면 반드시 아래 두 파일을 먼저 읽을 것:**

1. **`PLAN.md`** — 전체 작업 계획과 각 작업의 담당/우선순위. 내가 어떤 일을 해야 하는지 파악하는 출발점.
2. **`PROGRESS.md`** — 현재까지의 진행 상황. 어디까지 완료되었고, 무엇이 진행 중이며, 무엇이 남았는지 확인.

### 작업 흐름

1. `PLAN.md`와 `PROGRESS.md`를 읽고 현재 상태를 파악한다.
2. 작업을 시작하면 `PROGRESS.md`에 해당 항목을 "진행 중"으로 업데이트한다.
3. 작업을 완료하면 `PROGRESS.md`에 완료 내용과 날짜를 기록한다.
4. 계획이 변경되면 `PLAN.md`를 업데이트한다.

### 파일 형식 규칙

- `PLAN.md`: 작업 목록을 체크리스트(`- [ ]` / `- [x]`)로 관리.
- `PROGRESS.md`: 날짜별 작업 로그 형식. 최신 항목이 상단에 위치.

## 기술 스택

- **프레임워크**: Next.js 16 (App Router, TypeScript)
- **스타일링**: Tailwind CSS v4
- **다국어**: `src/i18n/`에 ko/en/zh 번역 데이터 분리, `[locale]` 동적 라우팅
- **배포**: GitHub Pages (정적 빌드, `output: "export"`, `basePath: "/professor-son"`)
- **CI/CD**: GitHub Actions (`.github/workflows/deploy.yml`) — `main` 브랜치 push 시 자동 빌드 및 배포

## 프로젝트 구조

```
src/
├── app/
│   ├── layout.tsx           # 루트 레이아웃 (폰트, 글로벌 스타일)
│   ├── page.tsx             # 루트 → /ko 리다이렉트
│   ├── globals.css          # 글로벌 스타일, CSS 변수 (색상 테마)
│   └── [locale]/
│       ├── layout.tsx       # 로케일별 레이아웃 (메타데이터, lang 설정)
│       └── page.tsx         # 메인 페이지 (번역 데이터를 컴포넌트에 전달)
├── components/
│   ├── Header.tsx           # 네비게이션 바 (데스크톱/모바일 반응형, 언어 전환)
│   ├── Hero.tsx             # 상단 히어로 (프로필 사진 포함)
│   ├── About.tsx            # 소개 섹션
│   ├── Education.tsx        # 학력 섹션
│   ├── Career.tsx           # 경력 섹션
│   ├── Research.tsx         # 연구 분야 섹션
│   ├── Publications.tsx     # 논문 목록 섹션
│   ├── Activities.tsx       # 학회 활동 섹션
│   ├── Contact.tsx          # 연락처 섹션
│   └── Footer.tsx           # 푸터
└── i18n/
    ├── index.ts             # getTranslations(), locales, localeLabels 등 유틸
    ├── types.ts             # Translations 타입 정의
    ├── ko.ts                # 한국어 번역 데이터
    ├── en.ts                # 영어 번역 데이터
    └── zh.ts                # 중국어 번역 데이터
```

## 개발 명령어

```bash
npm run dev    # 로컬 개발 서버 (http://localhost:3000)
npm run build  # 정적 빌드 (out/ 디렉토리에 생성)
npm run lint   # ESLint 실행
```

## 배포

- `main` 브랜치에 push하면 GitHub Actions가 자동으로 빌드 후 GitHub Pages에 배포
- 사이트 URL: https://gjunghoon.github.io/professor-son/
- 레포지토리: https://github.com/Gjunghoon/professor-son

## 디자인 규칙

- **기본 색상**: `--color-primary: #002b5c` (네이비), `--color-accent: #c0392b` (레드)
- **카드 UI**: 흰 배경, `rounded-xl`, `shadow-sm`, `border` 패턴 일관 사용
- **섹션 배경**: 흰색과 `bg-gray-50` 교차 배치
- **섹션 padding**: `py-12` (Hero는 `py-14`)
- **반응형**: 모바일 우선, `md:` breakpoint로 데스크톱 대응
- **모바일 헤더**: 이름 없이 NavBar + 언어 선택을 한 줄에 배치
- **데스크톱 헤더**: 이름 + NavBar + 언어 선택 (한국어/English/中文)

## 다국어 (i18n) 콘텐츠 수정 가이드

콘텐츠 수정 시 **3개 언어 파일을 모두 수정**해야 합니다:
- `src/i18n/ko.ts` — 한국어
- `src/i18n/en.ts` — 영어
- `src/i18n/zh.ts` — 중국어

새 필드 추가 시 `src/i18n/types.ts`의 `Translations` 타입도 업데이트 필요.

## 주의사항

- `next.config.ts`에서 `output: "export"`, `basePath: "/professor-son"`, `images.unoptimized: true` 필수
- 내부 페이지 링크는 반드시 `next/link`의 `<Link>` 컴포넌트 사용 (basePath 자동 적용)
- `<a>` 태그로 내부 경로를 링크하면 basePath가 빠져 404 발생
- 이미지 추가 시 `public/` 디렉토리에 배치
