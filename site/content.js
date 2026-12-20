// v7 서비스 콘텐츠 (담당: Claude). 사실 원본: v4/content.js. 작성 기준은 content-notes.md 참고.
export const serviceData = {
  "service": {
    "handle": "SeA9612",
    "badge": "SERVICE",
    "kicker": "실무 문제 해결 서비스 · SeA9612",
    "statusLine": "문의 가능 · 대전",
    "headline": "일하다 불편했던 문제를, 바로 쓰는 도구로 바꿉니다.",
    "subheadline": "AI와 함께 기획하고, 직접 만들고, 실제로 쓰는 데까지 배포합니다. 아래에서 겪고 있는 상황을 골라 어떤 결과가 나오는지 먼저 확인해 보세요.",
    "metrics": [
      {
        "label": "구축 사례",
        "value": "19"
      },
      {
        "label": "바로 열어 볼 수 있는 웹 서비스",
        "value": "5"
      },
      {
        "label": "현장·운영 이력",
        "value": "9"
      }
    ],
    "links": {
      "github": "https://github.com/SeA9612",
      "linkedin": "https://www.linkedin.com/in/%EC%84%B1%EC%A7%84-%EB%B0%95-3974a5435/"
    }
  },
  "scenarios": [
    {
      "id": "scenario-quality-recall-ops",
      "projectId": "quality-recall-ops",
      "painLabel": "클레임이 쌓이는데 무엇을 회수할지 판단이 어렵다",
      "painShort": "회수 판단",
      "solutionTitle": "회수 판단의 근거를 한곳에 정리하는 운영 웹앱",
      "solutionSummary": "480개 생산 배치를 회사 기준식으로 다시 계산해 회수 대상을 찾고 재공급 계획까지 잇습니다. 결정은 사람이 하고, 시스템은 근거를 정리합니다. 가상 기업 데이터로 만든 과제입니다.",
      "preview": "./previews/quality-recall-ops.png",
      "caption": "공개 시작 화면 · 가상 기업 데이터",
      "liveUrl": "https://axwar-assignment-xjdg.axhub.app",
      "evidence": [
        "AX 인재전쟁 온라인 1회차 삼일PwC 상위 5%",
        "자동 테스트 85개"
      ]
    },
    {
      "id": "scenario-krw-usd-board",
      "projectId": "krw-usd-board",
      "painLabel": "데이터가 끊기면 지금 보는 값을 믿어도 될지 모르겠다",
      "painShort": "끊기는 데이터",
      "solutionTitle": "끊겨도 마지막 정상값을 지키는 정보판",
      "solutionSummary": "환율 API가 늦거나 막혀도 마지막 정상값을 지키고 \"오래된 값\"이라고 알려 줍니다. 왜 그런지와 다음에 할 일도 함께 보여 줍니다.",
      "preview": "./previews/krw-usd-board.png",
      "caption": "공개 실행 화면 · 환율은 캡처한 시점의 값",
      "liveUrl": "https://sea9612.github.io/t04-real-information-board/",
      "evidence": [
        "실패 상황을 시험값으로 재생 가능",
        "비밀키 없이 공개 API만 사용"
      ]
    },
    {
      "id": "scenario-aleph-diary",
      "projectId": "aleph-diary",
      "painLabel": "계획이 자꾸 어긋나는데 어디서 그런지 보이지 않는다",
      "painShort": "어긋나는 계획",
      "solutionTitle": "계획이 어긋나는 지점을 보여 주는 다이어리",
      "solutionSummary": "계획, 실행, 회고를 한 기록으로 잇습니다. 계획을 고치면 이전 판이 이력으로 남고, 숫자를 누르면 그 근거가 된 기록이 나옵니다.",
      "preview": "./previews/aleph-diary.png",
      "caption": "로그인 없이 열리는 공개 시작 화면",
      "liveUrl": "https://aleph-diary-ten.vercel.app",
      "evidence": [
        "자동 테스트 27개",
        "완료를 두 번 눌러도 기록은 한 건",
        "SKT Aleph 교육 과제"
      ]
    },
    {
      "id": "scenario-jjal-card-studio",
      "projectId": "jjal-card-studio",
      "painLabel": "이미지 한 장 만들 때마다 가입하고 사진을 올리기 번거롭다",
      "painShort": "번거로운 이미지 제작",
      "solutionTitle": "로그인 없이 브라우저에서 끝나는 이미지 편집기",
      "solutionSummary": "글, 이미지, 도형을 올려 바로 편집하고 1:1, 4:5, 9:16 비율의 PNG·JPG로 저장합니다. 사진은 브라우저 안에서만 처리합니다.",
      "preview": "./previews/jjal-card-studio.png",
      "caption": "공개 시작 화면 · 기본 카드가 열린 편집기",
      "liveUrl": "https://sea9612.github.io/jjal-card-studio/",
      "evidence": [
        "서버 업로드 없음",
        "JSON 백업·복원"
      ]
    }
  ],
  "tracks": [
    {
      "id": "track-web",
      "code": "TRACK 01",
      "name": "웹·운영 도구 구축",
      "tagline": "흩어진 기록과 판단 근거를 브라우저 한 화면으로 모읍니다.",
      "description": "설치 없이 브라우저에서 여는 운영 화면, 정보판, 기록 도구, 편집기를 만드는 트랙입니다.",
      "deliverables": [
        "기준식으로 대상을 찾고 근거를 정리하는 운영 웹앱",
        "데이터가 끊겨도 마지막 정상값을 지키는 정보판",
        "계획·실행·회고를 한 기록으로 잇는 기록 도구",
        "브라우저 안에서 처리를 끝내는 편집기"
      ],
      "sampleIds": [
        "quality-recall-ops",
        "krw-usd-board",
        "aleph-diary",
        "jjal-card-studio"
      ]
    },
    {
      "id": "track-ai",
      "code": "TRACK 02",
      "name": "AI 에이전트·워크플로우 자동화",
      "tagline": "AI에게 일을 나눠 맡기고, 결과는 검수로 확인합니다.",
      "description": "AI의 역할과 작업 규칙을 정하고, 검수나 사람의 승인을 거치도록 작업 흐름을 만드는 트랙입니다.",
      "deliverables": [
        "AI 일꾼에게 작업을 나눠 맡기는 Claude Code 스킬",
        "규칙만으로 안 지켜지는 부분을 잡는 자동 검수",
        "직무와 역할을 나눈 한국어 에이전트 팀 프롬프트",
        "승인을 받은 뒤 PC 작업을 수행하는 AI 비서"
      ],
      "sampleIds": [
        "orca-agent-rules",
        "agent-rules-claude",
        "ai-agent-prompts",
        "ai-character-assistant"
      ]
    },
    {
      "id": "track-utility",
      "code": "TRACK 03",
      "name": "Windows·모바일·확장 맞춤 유틸리티",
      "tagline": "매일 쓰는 PC, 휴대폰, 브라우저에서 아쉬운 한 가지를 채웁니다.",
      "description": "지금 쓰는 기기와 브라우저에 필요한 기능을 더하는 작은 앱과 확장을 만드는 트랙입니다.",
      "deliverables": [
        "Windows 11용 독과 상단 바",
        "설치 없이 실행하는 화면 그리기 도구",
        "집 와이파이로 휴대폰 사진을 PC에 옮기는 백업 앱",
        "고른 채널의 영상만 숨기는 크롬 확장"
      ],
      "sampleIds": [
        "glassdock",
        "glassdock-topbar",
        "screenpen",
        "home-photo-backup",
        "yt-sub-hider"
      ]
    }
  ],
  "categories": [
    {
      "id": "all",
      "label": "전체"
    },
    {
      "id": "live",
      "label": "바로 체험"
    },
    {
      "id": "web",
      "label": "웹·운영"
    },
    {
      "id": "ai",
      "label": "AI·에이전트"
    },
    {
      "id": "desktop",
      "label": "Windows"
    },
    {
      "id": "mobile",
      "label": "모바일"
    },
    {
      "id": "extension",
      "label": "브라우저 확장"
    },
    {
      "id": "character",
      "label": "AI 캐릭터·게임"
    }
  ],
  "cases": [
    {
      "id": "quality-recall-ops",
      "title": "품질 회수·공급 복구 운영 시스템",
      "line": "회수할 생산 배치를 찾고 재공급까지 잇는 운영 웹앱",
      "summary": "AX 인재전쟁 과제로 만든, 회수 상신 판단부터 재공급 계획까지 잇는 AI 기반 운영 웹앱",
      "problem": "클레임이 쌓이면 어느 생산 배치를 회수할지, 그 뒤 재공급은 어떻게 할지 정해야 합니다. 가상 기업 데이터로 이 판단을 돕는 과제였습니다.",
      "solution": "480개 배치를 회사 기준식으로 다시 계산해 회수 대상을 찾습니다. 결정은 사람이 하고 시스템은 근거를 정리하며, 잘못된 입력이 들어오면 이전 상태로 되돌립니다.",
      "evidence": [
        "AX 인재전쟁 온라인 1회차 삼일PwC 상위 5%",
        "자동 테스트 85개"
      ],
      "category": "web",
      "year": "2026",
      "tags": [
        "Node.js",
        "JavaScript",
        "규칙 엔진",
        "운영 시스템",
        "테스트"
      ],
      "status": "live",
      "repoUrl": "https://github.com/SeA9612/ax-war-first-work",
      "liveUrl": "https://axwar-assignment-xjdg.axhub.app",
      "preview": "./previews/quality-recall-ops.png"
    },
    {
      "id": "krw-usd-board",
      "title": "오늘의 진짜 정보판 · 원/달러 환율",
      "line": "데이터가 끊겨도 마지막 정상값을 지키는 환율판",
      "summary": "데이터가 안 올 때도 마지막 정상값을 지키고, '오래된 값'과 원인·다음 조치를 알려 주는 환율 정보판",
      "problem": "환율 API가 늦거나 막혀도, 지금 보는 값이 최신인지 알 수 있어야 합니다.",
      "solution": "마지막 정상값을 지키고 \"오래된 값\"이라고 알려 줍니다. 왜 그런지와 다음에 할 일을 함께 보여 주고, 환율 계산기와 엔·위안 환율도 제공합니다.",
      "evidence": [
        "실패 상황을 시험값으로 재생 가능",
        "비밀키 없이 공개 API만 사용"
      ],
      "category": "web",
      "year": "2026",
      "tags": [
        "JavaScript",
        "공개 API",
        "GitHub Pages",
        "장애 대응 UI"
      ],
      "status": "live",
      "repoUrl": "https://github.com/SeA9612/t04-real-information-board",
      "liveUrl": "https://sea9612.github.io/t04-real-information-board/",
      "preview": "./previews/krw-usd-board.png"
    },
    {
      "id": "aleph-diary",
      "title": "Plan-Do-See 다이어리",
      "line": "내 계획이 어디서 어긋나는지 보여 주는 다이어리",
      "summary": "계획·실행·회고를 한 데이터로 이어 내 계획이 어느 쪽으로 반복해서 빗나가는지 보여 주는 다이어리",
      "problem": "계획과 실제 기록이 흩어져 있으면, 같은 실수가 반복되는 게 보이지 않습니다.",
      "solution": "계획 → 실행 → 회고를 한 기록으로 잇습니다. 계획을 고치면 이전 판이 이력으로 남고, 숫자를 누르면 그 근거가 된 기록이 나옵니다.",
      "evidence": [
        "자동 테스트 27개",
        "완료를 두 번 눌러도 기록은 한 건",
        "SKT Aleph 교육 과제"
      ],
      "category": "web",
      "year": "2026",
      "tags": [
        "JavaScript",
        "Supabase",
        "Postgres",
        "Vercel"
      ],
      "status": "live",
      "repoUrl": "https://github.com/SeA9612/aleph-diary",
      "liveUrl": "https://aleph-diary-ten.vercel.app",
      "preview": "./previews/aleph-diary.png"
    },
    {
      "id": "jjal-card-studio",
      "title": "짤·카드 스튜디오",
      "line": "로그인 없이 카드·SNS 이미지를 만드는 편집기",
      "summary": "로그인 없이 이미지와 문구로 밈·카드·SNS 이미지를 만드는 브라우저 편집기",
      "problem": "밈이나 SNS 이미지를 만들 때마다 가입하거나 사진을 서버에 올리고 싶지는 않습니다.",
      "solution": "글·이미지·도형을 올려 바로 편집하고 1:1·4:5·9:16 비율의 PNG·JPG로 저장합니다. 사진은 브라우저 안에서만 처리하고 원본 메타데이터를 남기지 않습니다.",
      "evidence": [
        "서버 업로드 없음",
        "JSON 백업·복원"
      ],
      "category": "web",
      "year": "2026",
      "tags": [
        "JavaScript",
        "Canvas",
        "IndexedDB",
        "GitHub Pages"
      ],
      "status": "live",
      "repoUrl": "https://github.com/SeA9612/jjal-card-studio",
      "liveUrl": "https://sea9612.github.io/jjal-card-studio/",
      "preview": "./previews/jjal-card-studio.png"
    },
    {
      "id": "mini-mahjong",
      "title": "미니마작",
      "line": "초보자를 위한, 브라우저에서 AI와 겨루는 미니마작",
      "summary": "마작을 잘 모르는 초보자를 위한, 브라우저에서 AI와 겨루는 미니마작 게임",
      "problem": "마작을 잘 모르는 초보자도 해 볼 수 있는 게임이 필요할 때 씁니다.",
      "solution": "브라우저에서 AI를 상대로 미니마작을 둡니다.",
      "evidence": [
        "브라우저에서 실행",
        "GitHub에 코드 공개"
      ],
      "category": "character",
      "year": "2026",
      "tags": [
        "Python",
        "JavaScript",
        "게임",
        "Docker"
      ],
      "status": "live",
      "repoUrl": "https://github.com/SeA9612/mini-mahjong",
      "liveUrl": "https://mini-mahjong.onrender.com",
      "preview": null
    },
    {
      "id": "orca-agent-rules",
      "title": "에이전트작업규칙 · Orca 버전",
      "line": "Claude·Codex 일꾼에게 일을 나눠 맡기고 자동으로 검수하는 작업 규칙",
      "summary": "Orca에서 Claude·Codex 일꾼에게 작업을 나눠 맡기고, 강제 장치와 자동 검수로 관리하는 Claude Code 스킬",
      "problem": "AI 일꾼에게 일을 나눠 맡길 때, 규칙만으로는 안 지켜지는 부분이 있습니다.",
      "solution": "Orca에서 Claude·Codex 일꾼에게 작업을 나눠 맡기고, 강제 장치와 자동 검수로 관리합니다.",
      "evidence": [
        "강제 장치와 자동 검수 포함",
        "GitHub에 코드 공개"
      ],
      "category": "ai",
      "year": "2026",
      "tags": [
        "Claude Code",
        "Orca",
        "멀티 에이전트",
        "스킬",
        "JavaScript"
      ],
      "status": "public",
      "repoUrl": "https://github.com/SeA9612/orca-agent-rules.vr",
      "liveUrl": null,
      "preview": null
    },
    {
      "id": "agent-rules-claude",
      "title": "에이전트작업규칙 · Claude 버전",
      "line": "작은 작업을 모델별 일꾼에게 나눠 맡기는 Claude Code 스킬",
      "summary": "Claude Code에서 작은 작업을 모델 등급별 일꾼에게 나눠 맡기고 검수·보고받는 스킬",
      "problem": "Claude Code에서 작은 작업을 나눠 맡기고 결과까지 확인하고 싶을 때 씁니다.",
      "solution": "작업을 모델 등급별 일꾼에게 나눠 맡기고, 검수와 보고를 받습니다.",
      "evidence": [
        "모델 등급별로 작업 분담",
        "GitHub에 코드 공개"
      ],
      "category": "ai",
      "year": "2026",
      "tags": [
        "Claude Code",
        "스킬",
        "멀티 에이전트"
      ],
      "status": "public",
      "repoUrl": "https://github.com/SeA9612/agent-work-rules-claude-vr",
      "liveUrl": null,
      "preview": null
    },
    {
      "id": "ai-agent-prompts",
      "title": "AI-Agent · 에이전트 팀 프롬프트",
      "line": "역할을 나눈 AI 팀이 일하도록 돕는 한국어 프롬프트",
      "summary": "직무와 페르소나를 갖춘 AI 에이전트 팀이 프로젝트와 문제 해결을 진행하도록 돕는 한국어 프롬프트",
      "problem": "AI 여러 명에게 역할을 나눠 프로젝트를 맡기고 싶을 때 씁니다.",
      "solution": "직무와 페르소나를 갖춘 AI 팀이 프로젝트와 문제 해결을 진행하도록 한국어 프롬프트로 안내합니다.",
      "evidence": [
        "한국어 프롬프트",
        "GitHub에 공개"
      ],
      "category": "ai",
      "year": "2026",
      "tags": [
        "프롬프트",
        "에이전트 팀",
        "업무 설계"
      ],
      "status": "public",
      "repoUrl": "https://github.com/SeA9612/AI-Agent",
      "liveUrl": null,
      "preview": null
    },
    {
      "id": "glassdock",
      "title": "GlassDock · Windows 11 유리 독",
      "line": "Windows 11에 창 미리보기가 되는 유리 독을 더하는 앱",
      "summary": "Windows 11에 투명한 유리 독과 실시간 창 미리보기, 지니 최소화 효과를 더하는 데스크톱 앱",
      "problem": "Windows 작업 표시줄이 아쉬웠습니다.",
      "solution": "투명한 유리 독을 더하고, 실시간 창 미리보기와 지니 최소화 효과를 넣었습니다.",
      "evidence": [
        "실시간 창 미리보기",
        "GitHub에 코드 공개"
      ],
      "category": "desktop",
      "year": "2026",
      "tags": [
        "C#",
        "WPF",
        ".NET",
        "Windows 11",
        "데스크톱 UI"
      ],
      "status": "public",
      "repoUrl": "https://github.com/SeA9612/windows11-glass-dock-mac-UI",
      "liveUrl": null,
      "preview": null
    },
    {
      "id": "glassdock-topbar",
      "title": "GlassDock TopBar · Windows 11 상단 바",
      "line": "창을 최대화하면 알아서 숨는 투명 상단 바",
      "summary": "최대화하면 자동으로 숨는 투명 상단 바와 유리 메뉴, 독 스타일 시작 화면",
      "problem": "Windows 작업 표시줄이 아쉬워 독과 함께 쓸 상단 바를 만들었습니다.",
      "solution": "투명 상단 바와 유리 메뉴, 독 스타일 시작 화면을 더하고, 창을 최대화하면 바가 자동으로 숨습니다.",
      "evidence": [
        "최대화 시 자동 숨김",
        "GitHub에 코드 공개"
      ],
      "category": "desktop",
      "year": "2026",
      "tags": [
        "C#",
        "WPF",
        ".NET",
        "Windows 11",
        "시스템 연동"
      ],
      "status": "public",
      "repoUrl": "https://github.com/SeA9612/windows11-top-bar-mac-UI",
      "liveUrl": null,
      "preview": null
    },
    {
      "id": "screenpen",
      "title": "ScreenPen · 화면 펜",
      "line": "설치 없이 Windows 화면 어디에나 바로 그리는 펜",
      "summary": "발표·회의·녹화 중 Windows 화면 어디든 바로 그리는 설치 없는 그리기 도구",
      "problem": "발표·회의·녹화 중에 화면 위에 바로 그려야 할 때 씁니다.",
      "solution": "설치 없이 실행해 Windows 화면 어디에나 바로 그립니다.",
      "evidence": [
        "설치 없이 실행",
        "GitHub에 코드 공개"
      ],
      "category": "desktop",
      "year": "2026",
      "tags": [
        "C#",
        "WPF",
        ".NET",
        "Windows"
      ],
      "status": "public",
      "repoUrl": "https://github.com/SeA9612/ScreenPen",
      "liveUrl": null,
      "preview": null
    },
    {
      "id": "home-photo-backup",
      "title": "사진 백업 · 집 와이파이 백업",
      "line": "클라우드 없이 집 와이파이로 휴대폰 사진을 PC에 백업",
      "summary": "클라우드를 거치지 않고 집 와이파이로 휴대폰 사진·동영상을 PC에 백업하는 안드로이드 앱 + Windows 프로그램",
      "problem": "휴대폰 사진을 클라우드 없이 PC로 옮기고 싶었습니다.",
      "solution": "안드로이드 앱과 Windows 프로그램이 집 와이파이로 연결돼 사진·동영상을 PC에 백업합니다.",
      "evidence": [
        "클라우드를 거치지 않음",
        "GitHub에 코드 공개"
      ],
      "category": "mobile",
      "year": "2026",
      "tags": [
        "Kotlin",
        "Android",
        "C#",
        "Windows",
        "HTTPS",
        "로컬 네트워크"
      ],
      "status": "public",
      "repoUrl": "https://github.com/SeA9612/home-photo-backup",
      "liveUrl": null,
      "preview": null
    },
    {
      "id": "yt-sub-hider",
      "title": "구독 가리개 · yt-sub-hider",
      "line": "구독은 그대로 두고, 고른 채널 영상만 유튜브에서 숨김",
      "summary": "유튜브 구독은 그대로 두고, 고른 채널의 영상을 화면에서 숨기는 크롬 확장",
      "problem": "구독은 유지하면서 특정 채널의 영상만 화면에서 치우고 싶을 때 씁니다.",
      "solution": "채널을 고르면 구독은 그대로 두고 그 채널의 영상만 유튜브 화면에서 숨깁니다.",
      "evidence": [
        "유튜브 구독은 그대로 유지",
        "GitHub에 코드 공개"
      ],
      "category": "extension",
      "year": "2026",
      "tags": [
        "JavaScript",
        "Chrome Extension",
        "개인정보 보호"
      ],
      "status": "public",
      "repoUrl": "https://github.com/SeA9612/yt-sub-hider",
      "liveUrl": null,
      "preview": null
    },
    {
      "id": "ai-character-assistant",
      "title": "AI 캐릭터 비서",
      "line": "한국어로 대화하고, 허락을 받아 PC 작업을 돕는 캐릭터 비서",
      "summary": "한국어 음성으로 대화하고, 승인을 받아 화면 확인과 PC 작업을 수행하는 Windows용 Live2D 캐릭터 비서",
      "problem": "한국어로 말하며 PC 작업을 맡기되, 실행 전에는 허락을 받게 하고 싶을 때 씁니다.",
      "solution": "Live2D 캐릭터와 한국어 음성으로 대화하고, 승인을 받은 뒤 화면 확인과 PC 작업을 수행합니다.",
      "evidence": [
        "승인을 받아 PC 작업 수행",
        "GitHub에 코드 공개"
      ],
      "category": "character",
      "year": "2026",
      "tags": [
        "Electron",
        "Live2D",
        "음성 인식",
        "TTS",
        "PC 자동화"
      ],
      "status": "public",
      "repoUrl": "https://github.com/SeA9612/ai-character-assistant",
      "liveUrl": null,
      "preview": null
    },
    {
      "id": "personal-ai-browser",
      "title": "개인 원격 AI 브라우저",
      "line": "사람과 AI가 같은 탭을 함께 조작하는 개인용 브라우저",
      "summary": "직접 운영하는 서버에서 돌아가고, 사람과 AI가 같은 탭을 함께 조작하는 개인용 브라우저",
      "problem": "사람과 AI가 같은 탭을 보며 함께 조작할 브라우저가 필요할 때 씁니다.",
      "solution": "직접 운영하는 서버에서 브라우저를 돌리고, 사람과 AI가 같은 탭을 함께 조작합니다.",
      "evidence": [
        "직접 운영하는 서버에서 실행",
        "비공개 프로젝트 · 개요만 소개"
      ],
      "category": "web",
      "year": "2026",
      "tags": [
        "TypeScript",
        "Node.js",
        "Playwright",
        "Kotlin",
        "C#",
        "Docker"
      ],
      "status": "private",
      "repoUrl": null,
      "liveUrl": null,
      "preview": null
    },
    {
      "id": "cloud-media-viewer",
      "title": "Viewer · 나만의 클라우드 OTT",
      "line": "여러 클라우드의 영상·사진·음악을 한곳에서 보는 웹·앱",
      "summary": "여러 클라우드에 흩어진 영상·사진·만화·음악을 한곳에서 보는 개인 웹사이트와 안드로이드 앱",
      "problem": "영상·사진·만화·음악이 여러 클라우드에 흩어져 있습니다.",
      "solution": "개인 웹사이트와 안드로이드 앱 한곳에서 모아 봅니다.",
      "evidence": [
        "웹사이트와 안드로이드 앱으로 구성",
        "비공개 프로젝트 · 개요만 소개"
      ],
      "category": "mobile",
      "year": "2026",
      "tags": [
        "웹",
        "Kotlin",
        "Android",
        "미디어"
      ],
      "status": "private",
      "repoUrl": null,
      "liveUrl": null,
      "preview": null
    },
    {
      "id": "desktop-ai-friend-2d",
      "title": "AI 2D 캐릭터 친구",
      "line": "외형·목소리·성격을 골라 조립하고 대화를 기억하는 2D AI 친구",
      "summary": "외형·움직임·목소리·성격을 파츠처럼 조립하고 함께 나눈 기억을 이어 가는 한국어 데스크톱 AI 친구",
      "problem": "내가 고른 모습과 성격으로, 나눈 이야기를 기억하는 AI 친구를 원할 때 씁니다.",
      "solution": "외형·움직임·목소리·성격을 파츠처럼 조립하고, 함께 나눈 기억을 이어 갑니다.",
      "evidence": [
        "한국어 데스크톱 앱",
        "비공개 프로젝트 · 개요만 소개"
      ],
      "category": "character",
      "year": "2026",
      "tags": [
        "Electron",
        "Live2D",
        "Python",
        "음성"
      ],
      "status": "private",
      "repoUrl": null,
      "liveUrl": null,
      "preview": null
    },
    {
      "id": "desktop-ai-friend-3d",
      "title": "3D AI 캐릭터 친구",
      "line": "바탕화면에서 함께 지내는 3D AI 캐릭터",
      "summary": "바탕화면에서 함께 지내는 3D AI 캐릭터 — 설치 파일로 배포하는 개인용 데스크톱 앱",
      "problem": "바탕화면에서 3D AI 캐릭터와 함께 지내고 싶을 때 씁니다.",
      "solution": "3D 캐릭터와 AI 대화를 개인용 데스크톱 앱에 담아 설치 파일로 만들었습니다.",
      "evidence": [
        "설치 파일로 배포하는 개인용 앱",
        "비공개 프로젝트 · 개요만 소개"
      ],
      "category": "character",
      "year": "2026",
      "tags": [
        "3D",
        "데스크톱",
        "설치 프로그램",
        "AI 대화"
      ],
      "status": "private",
      "repoUrl": null,
      "liveUrl": null,
      "preview": null
    },
    {
      "id": "image-to-3d",
      "title": "이미지 → 3D 모델 변환기",
      "line": "캐릭터 이미지 한 장으로 3D 모델과 프린팅 파일을 만듦",
      "summary": "캐릭터 이미지 한 장으로 3D 모델(GLB)과 3D 프린팅용 메시(STL)를 만드는 파이프라인",
      "problem": "캐릭터 이미지 한 장만으로 3D 모델과 프린팅 파일이 필요할 때 씁니다.",
      "solution": "이미지 한 장을 넣으면 3D 모델(GLB)과 3D 프린팅용 메시(STL)를 만듭니다.",
      "evidence": [
        "GLB·STL 파일 생성",
        "비공개 프로젝트 · 개요만 소개"
      ],
      "category": "character",
      "year": "2026",
      "tags": [
        "Python",
        "Blender",
        "3D",
        "자동화"
      ],
      "status": "private",
      "repoUrl": null,
      "liveUrl": null,
      "preview": null
    }
  ],
  "career": [
    {
      "id": "career-01",
      "period": "2026.10 – 현재",
      "role": "교육생",
      "org": "SKT Aleph",
      "summary": "AI 활용 개발 교육 과정. 과제로 Plan-Do-See 다이어리 등을 만들었습니다.",
      "current": true
    },
    {
      "id": "career-02",
      "period": "2023.04 – 2026.02",
      "role": "대표",
      "org": "아임일리터 (카페)",
      "summary": "카페를 창업해 매장 운영과 직원 관리를 맡았습니다."
    },
    {
      "id": "career-03",
      "period": "2020.09 – 2022.11",
      "role": "네트워크 엔지니어",
      "org": "성창 주식회사",
      "summary": "소방본부 서버실 서버·라우팅 장비 설치 프로젝트에 참여했습니다."
    },
    {
      "id": "career-04",
      "period": "2020.06 – 2020.09",
      "role": "사무직 (단기)",
      "org": "주식회사 레일",
      "summary": ""
    },
    {
      "id": "career-05",
      "period": "2018.01 – 2018.10",
      "role": "프런트",
      "org": "호텔 (대전)",
      "summary": ""
    },
    {
      "id": "career-06",
      "period": "2017.01 – 2017.12",
      "role": "운영 직원",
      "org": "대전오월드",
      "summary": ""
    },
    {
      "id": "career-07",
      "period": "2016.08 – 2016.12",
      "role": "경호·경비",
      "org": "에스텍시스템",
      "summary": ""
    },
    {
      "id": "career-08",
      "period": "2015.10 – 2015.11",
      "role": "사무직 (단기)",
      "org": "대전도시공사",
      "summary": ""
    },
    {
      "id": "career-09",
      "period": "2014.11 – 2015.02",
      "role": "상담원",
      "org": "동양EMS (KB국민카드 고객센터)",
      "summary": ""
    }
  ],
  "credentials": [
    {
      "label": "현재 상태",
      "value": "SKT Aleph 교육생 · 대전"
    },
    {
      "label": "학력",
      "value": "대신정보통신직업전문학교 · 네트워크운영관리 (직업훈련) · 2019.03 – 2019.12"
    },
    {
      "label": "인증",
      "value": "AX 인재전쟁 온라인 1회차 삼일PwC 상위 5%"
    }
  ],
  "commitments": [
    {
      "title": "불편에서 시작합니다",
      "body": "작업 표시줄이 아쉬워 독과 상단 바를, 사진을 클라우드 없이 옮기고 싶어 백업 앱을 만들었습니다."
    },
    {
      "title": "AI는 팀으로 씁니다",
      "body": "AI 일꾼에게 일을 나눠 맡기고, 규칙만으로 안 지켜지는 부분은 자동 검수로 보완합니다. 이 방식을 직접 만들어 공개했습니다."
    },
    {
      "title": "끝까지 내보냅니다",
      "body": "설치 파일, 설치 안내, 변경 이력을 함께 적고, 자동 테스트로 확인한 뒤 배포합니다."
    }
  ],
  "privacyNote": "이 사이트는 쿠키, 광고, 방문 분석 도구를 쓰지 않고 외부 폰트도 불러오지 않습니다. 도입 요청서는 브라우저 안에서만 만들어지며 자동으로 전송되지 않습니다. 외부 링크를 열면 해당 서비스의 개인정보 처리방침이 적용됩니다."
};
