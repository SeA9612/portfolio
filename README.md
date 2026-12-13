# SeA9612 Portfolio

한국어 프로젝트 아카이브와 경력 포트폴리오입니다.

공개 사이트: https://sea9612.github.io/portfolio/

## 개발 및 배포

Node.js 20.19 이상 또는 22.12 이상을 사용합니다.

```sh
npm --prefix site ci
npm --prefix site run dev
npm --prefix site run build
npm --prefix site run stage:pages
```

`site/`는 공개용 Vite 소스입니다. `site/src/content.js`에서 프로필·프로젝트·경력을, `site/src/design.css`에서 디자인을 수정합니다. `base: '/portfolio/'`는 GitHub Pages 프로젝트 경로를 반영합니다.

`stage:pages`는 빌드 파일을 저장소 루트로 복사하고 기존 공개 자산을 보존합니다. 생성된 루트 HTML과 `assets/`를 소스와 함께 커밋해 `main`에 push하면 기존 GitHub Pages의 `main /` 설정이 자동 배포합니다. `app.js`, `style.css`, `links.json`은 이전 사이트의 공개 자산으로 보존되어 있습니다. 기존 Google 연결 앱의 개인정보처리방침도 `privacy.html`에서 유지합니다.

표시 이름은 SeA9612입니다. 프로젝트 이미지는 개념을 표현하는 SVG 도식입니다. 비공개 프로젝트는 공개 가능한 개요만 소개하며 저장소 주소나 내부 자료를 포함하지 않습니다. 경력과 LinkedIn 링크는 본인이 공개하도록 제공한 내용입니다.

사이트 자체에는 분석 도구, 쿠키, 데이터 수집 폼이 없습니다. 글꼴은 Google Fonts와 jsDelivr에서 불러옵니다. [개인정보 안내](https://sea9612.github.io/portfolio/privacy.html)
