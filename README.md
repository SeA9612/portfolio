# 포트폴리오 — 내 작업 모음

직접 만든 웹사이트·앱과 LLM 모델·스킬·플러그인 GitHub 링크를 모아 보여 주는 정적 사이트입니다. 빌드 없이 HTML·CSS·JS 만 씁니다.

## 링크 추가·수정
`links.json` 한 파일만 고치면 됩니다.

```json
{
  "category": "skill",
  "name": "보여 줄 이름",
  "url": "https://github.com/...",
  "description": "한 줄 설명",
  "tags": ["태그1", "태그2"]
}
```

- `category` 는 `categories` 의 `id` 중 하나 (`ai`, `web`, `tool`, `model`, `skill`, `plugin`). 분류를 늘리려면 `categories` 에 한 줄 추가
- 항목 사이에 쉼표(,)를 빠뜨리면 화면에 "읽지 못했어요" 안내가 나옵니다

## 내 PC 에서 보기
`fetch` 를 쓰므로 파일을 더블클릭하지 말고 간단한 서버로 엽니다.

```
npx serve .
```

## 파일
| 파일 | 내용 |
|---|---|
| `index.html` / `app.js` / `style.css` | 화면 |
| `links.json` | 링크 목록 (사용자가 직접 수정) |
| `privacy.html` | 개인정보처리방침 (Google OAuth 앱 "상영실" 동의 화면용 — Google 에 등록된 앱 이름이라 그대로 둠) |

## 공개 주소
공개 저장소 + GitHub Pages(main 브랜치 루트)로 `https://sea9612.github.io/portfolio/` 에서 열립니다. 비공개 저장소 카드는 `links.json` 에 `"private": true` 를 넣고 `url` 을 빼면 링크 없이 "비공개" 표시만 보입니다.
