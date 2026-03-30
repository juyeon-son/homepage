---
name: add-section
description: 홈페이지에 새 섹션을 추가합니다. 컴포넌트 생성, page.tsx import, Header 네비게이션 항목을 한 번에 처리합니다.
argument-hint: [섹션영문명] [섹션한글명]
allowed-tools: Read, Edit, Write, Bash(npm run build)
---

# 새 섹션 추가

섹션 영문명: $0
섹션 한글명: $1

## 수행할 작업

### 1. 컴포넌트 생성

`src/components/$0.tsx` 파일을 생성합니다.

- 기존 섹션 컴포넌트(About.tsx, Research.tsx 등)의 스타일 패턴을 따를 것
- `id` 속성에 섹션 영문명을 소문자로 설정 (앵커 링크용)
- 디자인 규칙 준수: `rounded-xl`, `shadow-sm`, `border` 카드 패턴

### 2. page.tsx에 import 추가

`src/app/page.tsx`에서:
- 상단에 import 문 추가
- `<main>` 내부의 적절한 위치에 컴포넌트 배치 (Contact 위)

### 3. Header 네비게이션 추가

`src/components/Header.tsx`의 `navItems` 배열에 항목 추가:
```typescript
{ label: "한글명", href: "#영문명소문자" }
```

### 4. 빌드 검증

```bash
npm run build
```

### 5. PROGRESS.md 업데이트

새 섹션 추가 사실을 기록합니다.

## 인자가 부족한 경우

영문명 또는 한글명이 빠져 있으면 사용자에게 확인을 요청해주세요.
