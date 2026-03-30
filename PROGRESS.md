# 진행 상황

## 2026-03-26

### 모바일 헤더 개선 및 섹션 간격 축소
- 모바일 헤더에서 이름 제거, NavBar 링크와 언어 선택(KO/EN/ZH)을 헤더 한 줄에 직접 배치
- 햄버거 메뉴 제거
- 전체 섹션 padding `py-20` → `py-12`로 축소, Hero `py-14`

### 다국어 지원 (한국어, 영어, 중국어)
- `src/i18n/` 디렉토리에 번역 데이터 분리 (ko.ts, en.ts, zh.ts, types.ts, index.ts)
- `[locale]` 동적 라우팅으로 `/ko`, `/en`, `/zh` 페이지 정적 생성
- 루트(`/`) 접속 시 `/ko`로 리다이렉트
- Header에 언어 전환 버튼 추가
- 모든 컴포넌트를 props 기반으로 리팩토링

### GitHub Pages 서브 경로 버그 수정
- `basePath: "/professor-son"` 추가로 정적 파일 404 해결
- 언어 전환 링크를 `<a>` → `next/link`의 `<Link>`로 변경하여 basePath 자동 적용

### 프로필 정보 전면 업데이트
- 프로필 사진 추가 (한양대 공식 이미지)
- 직위: 조교수 → 부교수 수정
- 자기소개 원문 반영
- 경력 정확한 재직 기간 반영
- 연구 분야: "중국 영화·드라마 연구" 추가
- 논문: 4편 → 18편 확대 (SCOPUS, A&HCI 포함)
- 학회활동(Activities) 섹션 신규 추가
- 이메일(keepfree@hanyang.ac.kr), 전화번호(02-2220-0772) 추가

### 프로젝트 초기 구축
- Next.js 16 + Tailwind CSS v4 + TypeScript 프로젝트 초기화
- GitHub Pages 정적 빌드 설정 및 GitHub Actions 배포 워크플로우 작성
- 홈페이지 전체 섹션 구현: Header, Hero, About, Education, Career, Research, Publications, Contact, Footer
- CLAUDE.md 작성 (프로젝트 가이드라인, PLAN.md/PROGRESS.md 워크플로우)
- 커스텀 스킬 5개 생성: `/sync`, `/deploy`, `/add-publication`, `/add-section`, `/research`
- GitHub 레포지토리 생성 및 배포 완료
  - 레포: https://github.com/Gjunghoon/professor-son
  - 사이트: https://gjunghoon.github.io/professor-son/
