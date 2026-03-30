---
name: deploy
description: 빌드를 검증하고 GitHub에 push하여 배포합니다. 빌드 실패 시 push하지 않습니다.
disable-model-invocation: true
allowed-tools: Bash(npm run build), Bash(git *), Bash(gh *), Read, Edit
---

# 배포

다음 순서로 배포를 진행해주세요:

## 1. 빌드 검증

```bash
npm run build
```

빌드가 실패하면 **즉시 중단**하고 오류를 보고해주세요. push하지 마세요.

## 2. 변경사항 확인

- `git status`로 변경사항 확인
- 변경사항이 있으면 커밋 메시지를 작성하여 커밋

## 3. Push

```bash
git push origin main
```

## 4. 배포 상태 확인

```bash
gh run list --limit 1
```

## 5. PROGRESS.md 업데이트

배포 완료 사실을 PROGRESS.md에 기록해주세요.
