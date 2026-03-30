---
name: research
description: 손주연 교수의 최신 논문, 학회 활동, 프로필 정보를 웹에서 조사하여 업데이트할 내용을 제안합니다.
context: fork
agent: general-purpose
allowed-tools: WebSearch, WebFetch, Read
---

# 교수 정보 조사

손주연(Son Juyeon) 교수에 대한 최신 정보를 웹에서 조사해주세요.

## 기본 정보

- 소속: 한양대학교 인문과학대학 중어중문학과
- 전공: 중국 현대문학, 당대소설 및 문화
- 학력: 고려대학교(학사/석사), 푸단대학(박사)

## 조사 항목

$ARGUMENTS

인자가 없으면 아래 전체를 조사:

1. **최신 논문**: 2022년 이후 발표된 논문
2. **학회 활동**: 학술대회 발표, 학회 임원 활동
3. **수상 이력**: 연구 관련 수상
4. **프로젝트**: 진행 중인 연구 과제
5. **강의**: 현재 담당 과목

## 검색 키워드

- "손주연 한양대학교"
- "손주연 중국현대문학"
- "Son Juyeon Hanyang University"
- "손주연 논문" site:dbpia.co.kr OR site:kiss.kstudy.com OR site:scholar.google.com

## 출력 형식

조사 결과를 아래 형식으로 정리:

1. **새로 발견한 정보**: 현재 홈페이지에 없는 내용
2. **업데이트 제안**: 어떤 파일에 어떤 내용을 추가/수정할지 구체적 제안
3. **출처**: 각 정보의 출처 URL
