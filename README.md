# AgentDJ Studio — 랜딩 페이지

AI 에이전트 기반 에이전시 **AgentDJ Studio**를 소개하는 **단일 페이지(싱글 페이지)** 웹사이트입니다. 빌드 도구 없이 정적 파일만으로 동작합니다.

## 기술 스택

| 구분 | 사용 |
|------|------|
| 마크업 | HTML5 (시맨틱 섹션·접근성 고려) |
| 스타일 | CSS3 (`:root` / `html[data-theme="dark"]` CSS 변수) |
| 동작 | 바닐라 JavaScript (모듈 번들러 없음) |
| 폰트 | [Google Fonts](https://fonts.googleapis.com) — Inter, Fraunces |

## 주요 기능

### 1. 정보 구조·콘텐츠

- [cursor.com/product](https://cursor.com/product) 스크롤 스토리텔링 흐름을 참고하여, 에이전시 서비스에 맞게 섹션을 구성했습니다.
- 히어로, 서비스·채널, 클라우드 협업, 심츠 맥락, 에이전트 역할, 팀 룰, Plan/Design/Debug 라이프사이클, 실무 역량, 생태계, 추천 인용(데모 카피), 하이라이트, CTA 등이 포함됩니다.

### 2. 디자인 (Claude 스타일 톤)

- 웜 크림 배경, 테라코타/코랄 액센트 등 **라이트 테마**를 기본으로 합니다.
- **다크 테마**는 동일한 CSS 변수를 `html[data-theme="dark"]`에서 덮어씁니다. 헤더의 테마 버튼으로 전환하며, 선택 값은 `localStorage`(`agentdj-theme`)에 저장합니다. 저장값이 없으면 `prefers-color-scheme`을 따릅니다.

### 3. 다국어 (i18n)

- **한국어(ko) · 영어(en) · 일본어(ja)** 를 지원합니다.
- 번역 문자열은 [`i18n.js`](i18n.js)의 플랫 키 객체에 정의되어 있고, [`index.html`](index.html) 요소의 `data-i18n` / `data-i18n-html`로 연결됩니다.
- 언어 선택은 `localStorage`(`agentdj-lang`)에 유지됩니다. `<title>`·`meta description`도 언어 전환 시 함께 갱신합니다.

### 4. 문의 폼 (이메일 전달)

- 브라우저만으로 SMTP를 보낼 수는 없으므로, **[FormSubmit](https://formsubmit.co)** 에 `POST`하여 `naebon@naver.com`으로 연동합니다.
- 이름·이메일·메시지 필드, 숨김 스팸 필드(`_gotcha`) 등이 포함되어 있습니다.
- **최초 1회**, FormSubmit에서 발송하는 인증 메일로 엔드포인트를 활성화해야 실제 수신이 가능할 수 있습니다.
- 제출 후에는 `?thanks=1` 쿼리로 복귀하며, 안내 배너를 표시한 뒤 URL에서 해당 파라미터를 정리합니다.

### 5. UI·접근성·기타 동작

- 반응형 레이아웃, 헤더 앵커 네비, 모바일 메뉴 토글
- 부드러운 스크롤(단, `prefers-reduced-motion: reduce`에서는 완화)
- 섹션 등장 시 `IntersectionObserver` 기반 페이드 인(환경설정 존중)
- 스킵 링크, 포커스 가능한 버튼/폼 레이블

## 파일 구조

```
├── index.html      # 페이지 본문·폼·data-i18n 앵커
├── styles.css      # 테마 변수, 레이아웃, 다크 테마, 폼 스타일
├── script.js       # 테마·언어·네비·스크롤·폼 _next · thanks 처리
├── i18n.js         # ko/en/ja 문자열 및 AgentDJI18n API
├── assets/
│   └── logo.svg    # 간단 로고 마크
└── README.md       # 본 문서
```

## 로컬에서 보는 방법

1. 프로젝트 루트로 이동합니다.
2. 정적 서버 예시(Python 3):

   ```bash
   python3 -m http.server 5151
   ```

3. 브라우저에서 `http://localhost:5151` 로 접속합니다. (`index.html`이 기본 문서로 제공됩니다.)

또는 `index.html`을 파일로 직접 열어도 대부분 동작하지만, 일부 경로·FormSubmit 리다이렉트는 **HTTP 서버 사용**을 권장합니다.

## 연락처·브랜드

- 브랜드명: **AgentDJ Studio**
- 문의 이메일: **naebon@naver.com** (폼·푸터 링크와 FormSubmit 수신 주소와 일치)

## 라이선스·용도

교육·데모용 랜딩 템플릿으로 활용 가능한 수준의 예시입니다. 실서비스 전에는 인용·사례·FormSubmit 설정·도메인 연동을 반드시 본인 환경에 맞게 수정하세요.
