---
name: add-publication
description: 논문을 Publications.tsx에 추가합니다. 연도, 제목, 학술지 정보를 받아 자동으로 삽입합니다.
argument-hint: [연도] [제목] [학술지]
allowed-tools: Read, Edit
---

# 논문 추가

`src/components/Publications.tsx` 파일의 `publications` 배열에 새 논문을 추가해주세요.

## 입력 정보

$ARGUMENTS

## 규칙

1. `publications` 배열에서 **연도 내림차순** 위치에 삽입 (최신이 위)
2. 기존 항목과 동일한 형식 유지:
   ```typescript
   {
     year: "연도",
     title: "논문 제목",
     journal: "학술지명 제N집",
   }
   ```
3. 추가 후 `PROGRESS.md`에 논문 추가 사실을 기록

## 인자가 부족한 경우

연도, 제목, 학술지 중 하나라도 빠져 있으면 사용자에게 확인을 요청해주세요.
