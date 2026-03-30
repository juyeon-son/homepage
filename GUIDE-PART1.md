# 홈페이지 만들기 — 1부. 홈페이지 배포하기

이 가이드는 GitHub을 한 번도 사용해본 적 없는 분을 대상으로 작성되었습니다.
Windows 컴퓨터에서 가이드를 순서대로 따라하면 홈페이지가 인터넷에 공개됩니다.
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

홈페이지 내용을 수정하고 싶다면 **2부 가이드**를 참고하세요.

---

## 자주 묻는 질문

### Q. 비용이 드나요?

GitHub 계정과 GitHub Pages는 모두 **무료**입니다.
이 가이드(1부)의 모든 과정은 무료로 진행됩니다.

### Q. 홈페이지 주소를 바꿀 수 있나요?

네. 기본 주소는 `https://사용자명.github.io/homepage/` 이지만,
본인 소유의 도메인(예: `www.sonjuyeon.com`)을 연결할 수 있습니다.
GitHub 레포지토리 Settings > Pages > Custom domain에서 설정합니다.

### Q. 배포했는데 홈페이지가 안 보여요.

GitHub이 빌드하는 데 1~2분 정도 걸립니다.
잠시 기다린 후 브라우저를 새로고침(`Ctrl+Shift+R`)하세요.

### Q. 명령 프롬프트에서 "명령을 찾을 수 없습니다" 라고 나와요.

프로그램을 설치한 후에는 명령 프롬프트를 **닫았다가 다시 열어야** 합니다.
이미 열려 있던 창에서는 새로 설치한 프로그램을 인식하지 못합니다.
