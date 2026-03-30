# 홈페이지 만들기 — 설치 및 운영 가이드

이 가이드는 GitHub을 한 번도 사용해본 적 없는 분을 대상으로 작성되었습니다.
Windows 컴퓨터에서 가이드를 순서대로 따라하면 홈페이지를 배포할 수 있습니다.

- **1부**: 홈페이지 배포 (GitHub 가입 → 프로그램 설치 → 배포)
- **2부**: 홈페이지 수정 (Claude Code 설치 → AI에게 수정 요청 → 재배포)

---

# 1부. 홈페이지 배포하기

1부만 따라하면 홈페이지가 인터넷에 공개됩니다.
프로그래밍 지식이 전혀 없어도 괜찮습니다.

---

## 1. 사전 준비물

- Windows 10 이상의 컴퓨터
- 이메일 주소 1개
- 인터넷 연결
- 제공받은 프로젝트 압축 파일 (`homepage.zip`)

---

## 2. GitHub 회원가입

GitHub은 코드를 저장하고 웹사이트를 무료로 호스팅해주는 서비스입니다.

### 2-1. 가입하기

1. 웹 브라우저에서 **https://github.com** 에 접속합니다.
2. 우측 상단의 **Sign up** 버튼을 클릭합니다.
3. 아래 정보를 입력합니다:
   - **Email**: 자주 사용하는 이메일 주소
   - **Password**: 비밀번호 (영문, 숫자, 특수문자 포함 권장)
   - **Username**: 영문 사용자명 (예: `juyeon-son`)
4. 이메일로 온 **인증 메일**의 링크를 클릭하여 가입을 완료합니다.

> **중요:** Username이 홈페이지 주소에 포함됩니다.
> 예: Username이 `juyeon-son`이면 → `https://juyeon-son.github.io/homepage/`
> 나중에 변경이 어려우니 신중하게 정하세요.

### 2-2. 가입 후 설정

특별한 설정은 필요 없습니다. 무료 계정(Free Plan)으로 충분합니다.

---

## 3. 프로그램 설치

2개의 프로그램을 설치합니다. 각각 5분 이내로 완료됩니다.

### 3-1. 명령 프롬프트 열기

먼저 명령 프롬프트(검은색 창)를 여는 법을 알아둡니다. 앞으로 자주 사용합니다.

1. 키보드에서 `Windows 키 + R`을 동시에 누릅니다.
2. 작은 창이 뜨면 `cmd`를 입력하고 Enter를 누릅니다.
3. 검은색 창이 열리면 성공입니다.

### 3-2. Git 설치

Git은 코드를 GitHub에 올려주는 프로그램입니다.

1. **https://git-scm.com/downloads/win** 에 접속합니다.
2. **"Click here to download"** 버튼을 클릭합니다.
3. 다운로드된 파일을 실행합니다.
4. 설치 중 나오는 모든 화면에서 **Next** → **Next** → ... → **Install** 을 클릭합니다.
   (아무것도 변경하지 않고 기본값으로 진행합니다)
5. 설치가 끝나면 **Finish**를 클릭합니다.

**설치 확인:**
1. 명령 프롬프트가 열려 있으면 닫습니다 (창을 X로 닫기).
2. 명령 프롬프트를 다시 엽니다 (Windows 키 + R → cmd → Enter).
3. 아래 명령어를 입력하고 Enter를 누릅니다:

```
git --version
```

`git version 2.xx.x` 같은 메시지가 나오면 설치 성공입니다.

### 3-3. GitHub CLI 설치

GitHub CLI는 명령 프롬프트에서 GitHub에 로그인하고 코드를 올리는 프로그램입니다.

1. **https://cli.github.com** 에 접속합니다.
2. **Download for Windows** 버튼을 클릭합니다.
3. 다운로드된 파일을 실행합니다.
4. 모든 화면에서 **Next** → **Install** 로 진행합니다.
5. 설치가 끝나면 명령 프롬프트를 **닫았다가 다시 엽니다**.

**GitHub 로그인:**

명령 프롬프트에 아래 명령어를 입력합니다:

```
gh auth login
```

질문이 차례로 나옵니다. 아래와 같이 선택합니다:

```
? What account do you want to log into?  →  GitHub.com  (Enter)
? What is your preferred protocol?       →  HTTPS  (Enter)
? Authenticate Git with your credentials →  Y  (Enter)
? How would you like to authenticate?    →  Login with a web browser  (Enter)
```

화면에 8자리 코드가 표시됩니다. 브라우저가 자동으로 열리면:
1. 화면의 코드를 입력합니다.
2. **Authorize github** 버튼을 클릭합니다.
3. 명령 프롬프트에 "Logged in as 사용자명" 이 나오면 성공입니다.

---

## 4. 홈페이지 배포

### 4-1. 압축 파일 풀기

1. 제공받은 `homepage.zip` 파일을 **바탕화면**에 저장합니다.
2. 파일을 마우스 오른쪽 클릭합니다.
3. **"압축 풀기"** 또는 **"여기에 풀기"** 를 선택합니다.
4. 바탕화면에 `homepage` 폴더가 생성됩니다.

### 4-2. 명령 프롬프트에서 폴더로 이동

명령 프롬프트를 열고 아래 명령어를 입력합니다:

```
cd %USERPROFILE%\Desktop\homepage
```

> 바탕화면이 아닌 다른 곳에 풀었다면 해당 경로로 변경하세요.
> 예: `cd C:\Users\내이름\Downloads\homepage`

### 4-3. GitHub에 올리기

아래 명령어를 **한 줄씩** 순서대로 입력하고 각각 Enter를 누릅니다:

```
git init
```
```
git add -A
```
```
git commit -m "홈페이지 최초 배포"
```
```
gh repo create homepage --public --source=. --push
```

마지막 명령어가 성공하면 코드가 GitHub에 업로드된 것입니다.

### 4-4. GitHub Pages 활성화

아래 명령어에서 **`내사용자명`** 부분을 본인의 GitHub Username으로 바꿔서 입력합니다:

```
gh api repos/내사용자명/homepage/pages -X POST -f build_type=workflow
```

> **예시:** Username이 `juyeon-son`이라면:
> `gh api repos/juyeon-son/homepage/pages -X POST -f build_type=workflow`

### 4-5. 활성화 확인

아래와 비슷한 내용이 화면에 표시되면 정상적으로 활성화된 것입니다:

```
{
  "url": "https://api.github.com/repos/...",
  "html_url": "https://사용자명.github.io/homepage/",
  "build_type": "workflow",
  ...
}
```

GitHub이 홈페이지를 빌드하는 데 1~2분 정도 걸립니다. 잠시 기다려주세요.

### 4-6. 완료!

약 2분 후, 아래 주소로 접속하면 홈페이지를 볼 수 있습니다:

```
https://내사용자명.github.io/homepage/
```

> 예시: `https://juyeon-son.github.io/homepage/`

**축하합니다! 홈페이지 배포가 완료되었습니다.**

여기까지가 1부입니다. 홈페이지 내용을 수정하고 싶다면 2부를 계속 읽어주세요.

---

# 2부. 홈페이지 수정하기 (Claude Code 사용)

2부에서는 Claude Code라는 AI 도구를 사용하여 홈페이지 내용을 수정합니다.
코드를 직접 편집할 필요 없이, 한국어로 "논문을 추가해주세요"라고 말하면 AI가 코드를 대신 수정해줍니다.

---

## 5. 추가 프로그램 설치

### 5-1. Node.js 설치

Claude Code를 사용하려면 Node.js가 필요합니다.

1. **https://nodejs.org** 에 접속합니다.
2. **LTS** 버전의 다운로드 버튼을 클릭합니다.
3. 다운로드된 파일을 실행합니다. (모두 기본값 Next로 진행)
4. 설치 완료 후, 명령 프롬프트를 **닫았다가 다시 열고** 확인합니다:

```
node --version
```

`v20.xx.x` 이상이 나오면 성공입니다.

### 5-2. Claude Code 설치

1. **https://claude.ai/download** 에 접속합니다.
2. **Windows** 버전을 다운로드하여 설치합니다.
3. 설치 후 명령 프롬프트를 닫았다가 다시 열고 확인합니다:

```
claude --version
```

### 5-3. Claude 계정 인증

Claude Code를 사용하려면 **Claude Pro 또는 Max 구독**이 필요합니다.
(월 $20 또는 $100, https://claude.ai 에서 구독)

명령 프롬프트에서 아래 명령어를 입력합니다:

```
claude
```

브라우저가 자동으로 열리면 Claude 계정으로 로그인합니다.
로그인 후 명령 프롬프트로 돌아오면 인증 완료입니다.

---

## 6. Claude Code로 홈페이지 수정하기

### 6-1. Claude Code 실행

명령 프롬프트를 열고 프로젝트 폴더로 이동한 뒤 Claude Code를 실행합니다:

```
cd %USERPROFILE%\Desktop\homepage
claude
```

### 6-2. 자연어로 수정 요청하기

Claude Code가 실행되면, 원하는 수정 사항을 **한국어로** 입력합니다.
아래는 실제 사용 예시입니다.

**논문 추가:**
```
2025년에 발표한 논문 "중국 SF와 인공지능 연구"를
Forum for World Literature Studies에 추가해주세요.
한국어, 영어, 중국어 모두 반영해주세요.
```

**연락처 수정:**
```
이메일 주소를 newemail@hanyang.ac.kr로 변경해주세요.
```

**경력 추가:**
```
2025년부터 한국중국현대문학학회 회장으로 활동 중입니다.
경력과 학회활동에 추가해주세요.
```

**새 섹션 추가:**
```
"담당 과목" 섹션을 추가해주세요.
2025년 1학기: 중국현대문학개론, 중국어회화
2025년 2학기: 중국당대문학연구, 중국문화의이해
```

**디자인 변경:**
```
홈페이지 상단 색상을 남색에서 진한 파란색으로 바꿔주세요.
```

### 6-3. 수정 후 배포하기

수정이 완료되면 Claude Code에게 말합니다:

```
수정한 내용을 GitHub에 배포해주세요.
```

또는 아래 커스텀 명령어를 입력합니다:

```
/deploy
```

1~2분 후 홈페이지에 수정 사항이 반영됩니다.

### 6-4. Claude Code 종료

수정이 끝나면 아래 명령어로 종료합니다:

```
/exit
```

---

## 7. 자주 묻는 질문

### Q. 비용이 드나요?

| 항목 | 비용 |
|------|------|
| GitHub 계정 | 무료 |
| GitHub Pages (홈페이지 호스팅) | 무료 |
| Claude Code (AI 수정 도구) | Claude Pro 구독 필요 (월 $20) |

1부(배포)까지만 하면 완전 무료입니다.
2부(AI로 수정)를 사용하려면 Claude 구독이 필요합니다.

### Q. Claude Code 없이 수정할 수 있나요?

네, 가능합니다. 홈페이지의 모든 텍스트는 아래 3개 파일에 있습니다:

| 파일 | 내용 |
|------|------|
| `src\i18n\ko.ts` | 한국어 텍스트 |
| `src\i18n\en.ts` | 영어 텍스트 |
| `src\i18n\zh.ts` | 중국어 텍스트 |

메모장으로 파일을 열고 원하는 부분을 수정한 뒤, 명령 프롬프트에서:

```
git add -A
git commit -m "내용 수정"
git push
```

를 입력하면 됩니다. 다만, 코드 문법(따옴표, 쉼표 등)을 정확히 지켜야 하므로
Claude Code 사용을 권장합니다.

### Q. 홈페이지 주소를 바꿀 수 있나요?

네. 기본 주소는 `https://사용자명.github.io/homepage/` 이지만,
본인 소유의 도메인(예: `www.sonjuyeon.com`)을 연결할 수 있습니다.
GitHub 레포지토리 Settings > Pages > Custom domain에서 설정합니다.

### Q. 수정했는데 홈페이지에 반영이 안 돼요.

`git push` 후 GitHub이 빌드하는 데 1~2분 정도 걸립니다.
잠시 기다린 후 브라우저를 새로고침(`Ctrl+Shift+R`)하세요.

### Q. 명령 프롬프트에서 "명령을 찾을 수 없습니다" 라고 나와요.

프로그램을 설치한 후에는 명령 프롬프트를 **닫았다가 다시 열어야** 합니다.
이미 열려 있던 창에서는 새로 설치한 프로그램을 인식하지 못합니다.

### Q. 이전 버전으로 되돌리고 싶어요.

명령 프롬프트에서 아래 명령어를 입력합니다:

```
git checkout -- .
```

이렇게 하면 마지막으로 저장(커밋)한 상태로 되돌아갑니다.
