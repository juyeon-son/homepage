---
name: sync
description: 작업 상태를 동기화합니다. 새 세션 시작 시 PLAN.md와 PROGRESS.md를 읽고 현재 상태를 요약합니다.
allowed-tools: Read, Glob, Grep
---

# 작업 상태 동기화

아래 파일들을 읽고 현재 프로젝트 상태를 요약해주세요.

## 읽어야 할 파일

1. `PLAN.md` — 전체 작업 계획
2. `PROGRESS.md` — 진행 상황 로그
3. `CLAUDE.md` — 프로젝트 가이드라인

## 현재 Git 상태

!`git status --short 2>/dev/null || echo "git 미초기화"`
!`git log --oneline -5 2>/dev/null || echo "커밋 없음"`

## 요약 형식

아래 형식으로 요약해주세요:

1. **완료된 작업**: 최근 완료 항목 나열
2. **진행 중인 작업**: 현재 진행 중인 항목
3. **다음 할 일**: 우선순위가 높은 미완료 항목 3개
4. **주의사항**: 블로커나 확인이 필요한 사항
