// Public portfolio content. Private projects contain public summaries only.
export const portfolio = {
  name: "SeA",
  handle: "SeA9612",
  headline: "흥미가 생기면 일단 만들어 봅니다.",
  intro:
    "AI로 업무 문제를 푸는 도구를 만듭니다. AI와 함께 기획하고, 직접 개발하고, 실제로 쓰는 데까지 배포합니다. Windows 데스크톱 도구, 안드로이드 앱, 웹 서비스, 크롬 확장, AI 캐릭터와 멀티 에이전트 작업 규칙까지, 필요하다고 느낀 것을 끝까지 동작하는 형태로 만듭니다.",
  githubUrl: "https://github.com/SeA9612",
  linkedinUrl: "https://www.linkedin.com/in/%EC%84%B1%EC%A7%84-%EB%B0%95-3974a5435/",
  email: null,

  about: [
    "개발 전에는 현장에서 일했습니다. 콜센터 상담, 경호·경비, 놀이공원 운영, 호텔 프런트, PC방에서 사람을 상대했고, 네트워크 엔지니어로 소방본부 서버실의 서버·라우팅 장비 설치 프로젝트에 참여했으며, 카페를 직접 창업해 매장과 직원을 운영했습니다. 그 과정에서 팀워크와 상대의 입장을 이해하는 법, 말 한마디의 무게를 배웠습니다.",
    "지금은 SKT Aleph 교육 과정에서 AI 활용 개발을 배우며, 현장에서 일하는 사람에게 실제로 필요한 도구를 만드는 것을 목표로 하고 있습니다. AX 인재전쟁 삼일PwC 출제 회차에서 상위 5%에 들었습니다.",
    "불편함을 느끼면 직접 고칠 도구를 만듭니다. 작업 표시줄이 아쉬워 유리 독과 상단 바를 만들었고, 휴대폰 사진을 클라우드 없이 PC로 옮기고 싶어 안드로이드 앱과 Windows 프로그램을 함께 만들었습니다.",
    "AI를 '대신 만들어 주는 도구'가 아니라 함께 일하는 팀으로 다룹니다. Claude Code·Codex 일꾼에게 작업을 나눠 맡기고, 규칙만으로 지켜지지 않는 부분은 강제 장치와 자동 검수 스크립트로 보완하는 작업 방식을 직접 설계해 공개했습니다.",
    "만든 것은 실제로 쓰일 수 있게 마무리합니다. 릴리스 파일과 설치 안내, 변경 이력, 알려진 제약을 함께 적고, 자동 테스트와 실패 상황 재현으로 '동작한다'를 확인한 뒤 내보냅니다.",
  ],

  skills: [
    "AI 협업 개발 (Claude Code · Codex · Orca)",
    "프롬프트 엔지니어링 · AI 에이전트",
    "멀티 에이전트 작업 설계·검수 자동화",
    "C# · WPF (.NET) Windows 데스크톱 앱",
    "Kotlin · Android 앱",
    "JavaScript · HTML · CSS (빌드 없는 정적 웹)",
    "Node.js 서버 · REST API",
    "Python",
    "Electron · Live2D 데스크톱 캐릭터",
    "크롬 확장 프로그램",
    "Supabase(Postgres) · Vercel · GitHub Pages 배포",
    "자동 테스트 · 실패 상황 재현 검증",
    "릴리스 · 설치 안내 · 변경 이력 문서화",
    "네트워크 유지보수 (서버·라우팅 장비)",
    "고객 응대 · 매장 운영 관리",
  ],

  // 경력: 본인 LinkedIn 경력 항목 (최신순). 기간 표기는 LinkedIn 그대로.
  career: [
    { period: "2026.10 – 현재", role: "교육생", org: "SKT Aleph", summary: "AI 활용 개발 교육 과정. 과제로 Plan-Do-See 다이어리 등을 만들었습니다." },
    { period: "2023.04 – 2026.02", role: "대표", org: "아임일리터 (카페)", summary: "카페를 창업해 매장 운영과 직원 관리를 맡았습니다." },
    { period: "2020.09 – 2022.11", role: "네트워크 엔지니어", org: "성창 주식회사", summary: "소방본부 서버실 서버·라우팅 장비 설치 프로젝트에 참여했습니다." },
    { period: "2020.06 – 2020.09", role: "사무직 (단기)", org: "주식회사 레일", summary: "" },
    { period: "2018.01 – 2018.10", role: "프런트", org: "호텔 (대전)", summary: "" },
    { period: "2017.01 – 2017.12", role: "운영 직원", org: "대전오월드", summary: "" },
    { period: "2016.08 – 2016.12", role: "경호·경비", org: "에스텍시스템", summary: "" },
    { period: "2015.10 – 2015.11", role: "사무직 (단기)", org: "대전도시공사", summary: "" },
    { period: "2014.11 – 2015.02", role: "상담원", org: "동양EMS (KB국민카드 고객센터)", summary: "" },
  ],

  education: [
    { period: "2019.03 – 2019.12", org: "대신정보통신직업전문학교", detail: "네트워크운영관리 (직업훈련)" },
  ],

  certifications: [
    { title: "AX 인재전쟁 온라인 1회차 삼일PwC 상위 5%", issuer: "조코딩AX파트너스", date: "2026.11" },
  ],

  categories: [
    { id: "ai", name: "AI·에이전트" },
    { id: "desktop", name: "Windows 데스크톱" },
    { id: "web", name: "웹 서비스" },
    { id: "mobile", name: "모바일·연동" },
    { id: "extension", name: "브라우저 확장" },
    { id: "character", name: "AI 캐릭터·게임" },
  ],

  projects: [
    {
      id: "orca-agent-rules",
      title: "에이전트작업규칙 · Orca 버전",
      category: "ai",
      featured: true,
      visual: "1",
      summary:
        "Orca에서 Claude·Codex 일꾼에게 작업을 나눠 맡기고, 강제 장치와 자동 검수로 관리하는 Claude Code 스킬",
      description:
        "작은 작업을 비싼 모델 하나로 모두 처리하는 대신 탐색·구현·판단을 모델 등급별 일꾼에게 나눠 맡기는 스킬입니다. 지시문만으로 운영해 보니 범위 밖 우회 수정, 질문 무응답 시 임의 종료, 승격 시 지시 누락, 한글 인코딩 깨짐 같은 문제가 반복됐습니다. 실제로 돌려 보고 고치는 과정을 반복한 끝에, 일꾼의 위험한 동작을 막는 가드와 작업 전후를 비교하는 검수 스크립트를 붙였습니다.",
      highlights: [
        "실사용 중 발견한 실패 유형 5가지를 규칙·가드·검수 스크립트로 보완",
        "정찰·수정·하급 일꾼별 규칙 파일 분리",
      ],
      tags: ["Claude Code", "Orca", "멀티 에이전트", "스킬", "JavaScript"],
      url: "https://github.com/SeA9612/orca-agent-rules.vr",
      liveUrl: null,
      visibility: "public",
      year: "2026",
    },
    {
      id: "glassdock",
      title: "GlassDock · Windows 11 유리 독",
      category: "desktop",
      featured: true,
      visual: "2",
      summary:
        "Windows 11에 투명한 유리 독과 실시간 창 미리보기, 지니 최소화 효과를 더하는 데스크톱 앱",
      description:
        "macOS에서 영감을 받은 Windows 11용 개인 데스크톱 독입니다. 실행 중인 앱 아이콘을 자동으로 모으고, 마우스를 올리면 창을 둥근 카드로 미리 보여 줍니다. 상·하·좌·우 배치, 모니터 선택, 자동 숨김, 모든 가상 데스크톱 표시, 창이 휘어지며 독으로 들어가는 지니 최소화 효과를 구현했습니다. .NET 런타임을 포함한 포터블 실행본으로 배포합니다.",
      highlights: [
        "C# WPF 네이티브 앱, 현재 버전 0.3.1",
        "런타임 포함 포터블 배포 · 릴리스 노트 관리",
      ],
      tags: ["C#", "WPF", ".NET", "Windows 11", "데스크톱 UI"],
      url: "https://github.com/SeA9612/windows11-glass-dock-mac-UI",
      liveUrl: null,
      visibility: "public",
      year: "2026",
    },
    {
      id: "glassdock-topbar",
      title: "GlassDock TopBar · Windows 11 상단 바",
      category: "desktop",
      featured: false,
      visual: "2",
      summary:
        "최대화하면 자동으로 숨는 투명 상단 바와 유리 메뉴, 독 스타일 시작 화면",
      description:
        "Windows 11에서 독립 실행되는 상단 바입니다. Windows 시스템 메뉴, 현재 앱 이름, 키보드 언어·네트워크·음량·배터리, 날짜·시간을 담았습니다. 최대화·전체 화면에서는 숨기고 예약 공간을 해제하며, 실행 중에는 작업 표시줄을 숨겼다가 종료 시 원래 설정으로 복원합니다. Windows 키로 여는 유리 시작 화면과 검색도 제공합니다.",
      highlights: [
        "GitHub Release v0.1.1 → v0.1.5 다섯 차례 배포",
        "작업 표시줄 숨김·복원, 모든 가상 데스크톱 표시",
      ],
      tags: ["C#", "WPF", ".NET", "Windows 11", "시스템 연동"],
      url: "https://github.com/SeA9612/windows11-top-bar-mac-UI",
      liveUrl: null,
      visibility: "public",
      year: "2026",
    },
    {
      id: "home-photo-backup",
      title: "사진 백업 · 집 와이파이 백업",
      category: "mobile",
      featured: true,
      visual: "4",
      summary:
        "클라우드를 거치지 않고 집 와이파이로 휴대폰 사진·동영상을 PC에 백업하는 안드로이드 앱 + Windows 프로그램",
      description:
        "같은 공유기에 연결된 휴대폰에서 PC로 사진을 바로 보내는 두 프로그램입니다. 파일 이름이 아니라 내용(SHA-256)으로 같은 사진을 판단해 중복 저장을 막고, PC에서 지운 사진은 다음 전체 백업에서 되살리지 않습니다. 원본을 지우지 않고, 집 안에서만 동작하며, HTTPS로 암호화하고 처음 등록한 PC의 인증서를 기억해 다른 PC가 끼어들면 백업을 멈춥니다.",
      highlights: [
        "Android 앱(Kotlin) + Windows 트레이 프로그램(C#) 동시 개발",
        "릴리스 v0.1.0 → v0.1.6, 배포 스크립트 포함",
        "내용 해시 기반 중복 방지 · 인증서 고정",
      ],
      tags: ["Kotlin", "Android", "C#", "Windows", "HTTPS", "로컬 네트워크"],
      url: "https://github.com/SeA9612/home-photo-backup",
      liveUrl: null,
      visibility: "public",
      year: "2026",
    },
    {
      id: "quality-recall-ops",
      title: "품질 회수·공급 복구 운영 시스템",
      category: "web",
      featured: true,
      visual: "3",
      summary:
        "AX 인재전쟁 과제로 만든, 회수 상신 판단부터 재공급 계획까지 잇는 AI 기반 운영 웹앱",
      description:
        "가상 기업의 원본 데이터로 클레임이 쌓였을 때 어느 생산 배치를 품질위원회에 회수 상신할지 판단하고, 의결 뒤 영업·생산이 승인할 재공급 계획과 후속 작업까지 이어 주는 시스템입니다. 480개 배치를 정책 산식으로 다시 계산해 기준을 넘는 배치를 찾고, 흩어진 데이터의 연결 공백을 정리했습니다. 사람이 결정하고 시스템은 근거를 정리한다는 원칙으로 설계했습니다.",
      highlights: [
        "AX 인재전쟁 삼일PwC 출제 회차 상위 5%",
        "자동 테스트 85개, 세 가지 시나리오를 실제 API로 실행해 기대값·실제값 비교",
        "잘못된 입력이 상태를 오염시키지 않도록 검증 실패 시 이전 상태로 복원",
        "실제 작동 · 모의 처리 · 설계 범위를 구분해 문서화",
      ],
      tags: ["Node.js", "JavaScript", "규칙 엔진", "운영 시스템", "테스트"],
      url: "https://github.com/SeA9612/ax-war-first-work",
      liveUrl: "https://axwar-assignment-xjdg.axhub.app",
      visibility: "public",
      year: "2026",
    },
    {
      id: "krw-usd-board",
      title: "오늘의 진짜 정보판 · 원/달러 환율",
      category: "web",
      featured: false,
      visual: "3",
      summary:
        "데이터가 안 올 때도 마지막 정상값을 지키고, '오래된 값'과 원인·다음 조치를 알려 주는 환율 정보판",
      description:
        "공개 환율 API(ECB 기준환율)로 원/달러 환율을 보여 주는 정적 정보판입니다. 응답 지연, 원천 거절, 호출 제한, 오프라인, 응답 형식 변경 같은 실패 상황에서도 마지막 정상값을 지우지 않고 오래된 값이라고 표시합니다. 응답 형식을 엄격히 검사하고, 공개 합성 시험값으로 실패 상황을 재생할 수 있습니다. 비밀키 없이 공개 API만 사용합니다.",
      highlights: [
        "실패 유형별 표시·재생 기능",
        "환율 계산기, 원/100엔·원/위안 함께 표시",
      ],
      tags: ["JavaScript", "공개 API", "GitHub Pages", "장애 대응 UI"],
      url: "https://github.com/SeA9612/t04-real-information-board",
      liveUrl: "https://sea9612.github.io/t04-real-information-board/",
      visibility: "public",
      year: "2026",
    },
    {
      id: "aleph-diary",
      title: "Plan-Do-See 다이어리",
      category: "web",
      featured: false,
      visual: "3",
      summary:
        "계획·실행·회고를 한 데이터로 이어 내 계획이 어느 쪽으로 반복해서 빗나가는지 보여 주는 다이어리",
      description:
        "계획(Plan) → 실행(Do) → 회고(See)를 연결해 계획과 실제의 차이를 확인하는 웹앱입니다. 계획을 고치면 새 판이 이력에 추가되고 이전 판은 그대로 남으며, 완료 버튼은 두 번 눌러도 기록이 한 건만 생기도록 멱등 키와 DB 고유 조건으로 막았습니다. 집계 값을 누르면 그 값을 만든 근거 기록이 나오고, 브라우저에는 DB 키를 두지 않습니다.",
      highlights: [
        "SKT Aleph 교육 과정 과제",
        "자동 테스트 27개 (DB 규칙 · 서버 주소 · 공개 파일 안전)",
        "모든 규칙을 DB 함수 안 한 트랜잭션으로 처리",
      ],
      tags: ["JavaScript", "Supabase", "Postgres", "Vercel"],
      url: "https://github.com/SeA9612/aleph-diary",
      liveUrl: "https://aleph-diary-ten.vercel.app",
      visibility: "public",
      year: "2026",
    },
    {
      id: "jjal-card-studio",
      title: "짤·카드 스튜디오",
      category: "web",
      featured: false,
      visual: "3",
      summary:
        "로그인 없이 이미지와 문구로 밈·카드·SNS 이미지를 만드는 브라우저 편집기",
      description:
        "텍스트·이미지·도형 요소를 최대 50개까지 올려 위치·크기·색·글꼴을 편집하고, 1:1·4:5·9:16 비율로 미리보기와 같은 결과를 PNG·JPG로 내려받습니다. 파일 형식을 실제 내용으로 검사하고, 업로드 이미지는 브라우저 안에서 재인코딩해 원본 메타데이터를 남기지 않습니다. 템플릿과 작업은 IndexedDB에 보관하고, 전체 검증 뒤 적용하는 JSON 백업·복원을 지원합니다.",
      highlights: [
        "서버 업로드 없는 브라우저 내 이미지 처리",
        "Node 테스트와 실제 브라우저 검증 기록 분리",
      ],
      tags: ["JavaScript", "Canvas", "IndexedDB", "GitHub Pages"],
      url: "https://github.com/SeA9612/jjal-card-studio",
      liveUrl: "https://sea9612.github.io/jjal-card-studio/",
      visibility: "public",
      year: "2026",
    },
    {
      id: "screenpen",
      title: "ScreenPen · 화면 펜",
      category: "desktop",
      featured: false,
      visual: "2",
      summary:
        "발표·회의·녹화 중 Windows 화면 어디든 바로 그리는 설치 없는 그리기 도구",
      description:
        "모든 모니터를 덮는 투명한 층 위에 펜·붓·형광펜·지우개로 그립니다. 그리기를 끄면 그림은 남겨 둔 채 아래 프로그램을 평소처럼 조작하는 클릭 통과 모드, 되돌리기·다시 실행, 화이트보드, 그린 내용을 합친 스크린샷 저장을 지원합니다. 단일 실행 파일로 설치 없이 실행됩니다.",
      highlights: ["GitHub Release v1.0.0", "클릭 통과 모드 · 다중 모니터"],
      tags: ["C#", "WPF", ".NET", "Windows"],
      url: "https://github.com/SeA9612/ScreenPen",
      liveUrl: null,
      visibility: "public",
      year: "2026",
    },
    {
      id: "yt-sub-hider",
      title: "구독 가리개 · yt-sub-hider",
      category: "extension",
      featured: false,
      visual: "5",
      summary:
        "유튜브 구독은 그대로 두고, 고른 채널의 영상을 화면에서 숨기는 크롬 확장",
      description:
        "외부 PC에서 내 계정으로 유튜브를 켤 때 구독 채널이 드러나는 게 불편해 만든 확장입니다. 구독 목록을 불러와 채널별로 숨기고, 키워드로도 가릴 수 있습니다. 목록은 그 브라우저 안에만 두고 크롬을 닫으면 지우는 것이 기본이며, 어떤 서버로도 보내지 않고 API 키나 구글 로그인 권한을 요구하지 않습니다.",
      highlights: [
        "홈·검색·추천·Shorts·사이드바 등 8곳에서 숨김",
        "업데이트 알림과 한 번에 덮어쓰는 업데이트 스크립트",
      ],
      tags: ["JavaScript", "Chrome Extension", "개인정보 보호"],
      url: "https://github.com/SeA9612/yt-sub-hider",
      liveUrl: null,
      visibility: "public",
      year: "2026",
    },
    {
      id: "ai-agent-prompts",
      title: "AI-Agent · 에이전트 팀 프롬프트",
      category: "ai",
      featured: false,
      visual: "1",
      summary:
        "직무와 페르소나를 갖춘 AI 에이전트 팀이 프로젝트와 문제 해결을 진행하도록 돕는 한국어 프롬프트",
      description:
        "AI에게 일을 한 번에 맡길 때 담당 범위가 흐려지고 검증하지 않은 결과가 완료로 보고되는 문제를 줄이려고 만든 프롬프트 모음입니다. 프로젝트 진행용(요구사항 → 계획 합의 → 병렬 작업 → 통합 → 독립 검수)과 고객·제품·업무 이슈 해결용(현상 확인 → 확산 방지 → 원인 조사 → 조치 → 재발 방지 검증) 두 가지를 제공합니다.",
      highlights: ["역할극보다 실제 결과물과 검증 기록을 중시하는 운영 원칙"],
      tags: ["프롬프트", "에이전트 팀", "업무 설계"],
      url: "https://github.com/SeA9612/AI-Agent",
      liveUrl: null,
      visibility: "public",
      year: "2026",
    },
    {
      id: "agent-rules-claude",
      title: "에이전트작업규칙 · Claude 버전",
      category: "ai",
      featured: false,
      visual: "1",
      summary:
        "Claude Code에서 작은 작업을 모델 등급별 일꾼에게 나눠 맡기고 검수·보고받는 스킬",
      description:
        "사용자는 작업 내용만 적고, 메인 세션이 오케스트레이터가 되어 정찰·분배·검수·승격·보고를 진행합니다. 독립 작업은 병렬로 처리하고, 작업 전후 해시를 비교해 지시 범위 밖 파일이 바뀌지 않았는지 확인합니다. 일꾼이 실패하면 한 단계 위 모델에게 최대 두 번까지 넘깁니다.",
      highlights: ["편의성 · 시간 단축 · 비용 효율을 목표로 설계"],
      tags: ["Claude Code", "스킬", "멀티 에이전트"],
      url: "https://github.com/SeA9612/agent-work-rules-claude-vr",
      liveUrl: null,
      visibility: "public",
      year: "2026",
    },
    {
      id: "ai-character-assistant",
      title: "AI 캐릭터 비서",
      category: "character",
      featured: false,
      visual: "6",
      summary:
        "한국어 음성으로 대화하고, 승인을 받아 화면 확인과 PC 작업을 수행하는 Windows용 Live2D 캐릭터 비서",
      description:
        "Open-LLM-VTuber의 캐릭터 화면을 바탕으로 만든 개인 AI 비서입니다. 로컬 음성 인식으로 한국어 요청을 받아 사용자 본인의 구독 계정 AI로 응답하고, 선택한 창의 화면을 보고 질문에 답하거나 창 전환·클릭·입력 같은 PC 작업을 수행합니다. 실행할 명령과 입력 조작은 승인 카드로 먼저 보여 주고 취소·중지할 수 있습니다.",
      highlights: [
        "릴리스 v0.1.0 → v0.2.1",
        "PC 작업 전 승인 카드 · 작업 중지",
        "데스크톱 펫 모드와 창 모드",
      ],
      tags: ["Electron", "Live2D", "음성 인식", "TTS", "PC 자동화"],
      url: "https://github.com/SeA9612/ai-character-assistant",
      liveUrl: null,
      visibility: "public",
      year: "2026",
    },
    {
      id: "desktop-ai-friend-2d",
      title: "AI 2D 캐릭터 친구",
      category: "character",
      featured: false,
      visual: "6",
      summary:
        "외형·움직임·목소리·성격을 파츠처럼 조립하고 함께 나눈 기억을 이어 가는 한국어 데스크톱 AI 친구",
      description:
        "화면 위에 머무는 Live2D 캐릭터와 대화하고, 같은 화면을 보며 감상과 질문을 나누는 경험을 목표로 한 데스크톱 앱입니다. 간단한 부탁은 직접 처리하고 복잡한 부탁은 연결된 AI 도구로 안내합니다. 유료 API 대신 구독 로그인한 공식 AI 도구를 대화 엔진으로 쓰고, 로컬 음성 인식과 Windows 음성을 결합했습니다.",
      highlights: ["Electron + Live2D Cubism SDK + Python 음성 보조"],
      tags: ["Electron", "Live2D", "Python", "음성"],
      url: null,
      liveUrl: null,
      visibility: "private",
      year: "2026",
    },
    {
      id: "desktop-ai-friend-3d",
      title: "3D AI 캐릭터 친구",
      category: "character",
      featured: false,
      visual: "6",
      summary:
        "바탕화면에서 함께 지내는 3D AI 캐릭터 — 설치 파일로 배포하는 개인용 데스크톱 앱",
      description:
        "바탕화면에서 함께 지내는 3D 캐릭터와 대화하는 개인용 프로젝트입니다. 설치 프로그램 하나로 앱과 선택형 음성 기능을 설치하고, 관리자 권한 없이 사용자 폴더에 설정과 기억을 저장합니다. 대화는 구독 계정 AI를 쓰고, 인터넷이 끊기거나 한도에 걸리면 로컬 AI로 대체할 수 있습니다. 개인 사용만 허락된 에셋을 포함해 공개 배포하지 않습니다.",
      highlights: ["Windows 설치 프로그램 · 선택형 음성 설치", "로컬 AI 예비 경로"],
      tags: ["3D", "데스크톱", "설치 프로그램", "AI 대화"],
      url: null,
      liveUrl: null,
      visibility: "private",
      year: "2026",
    },
    {
      id: "cloud-media-viewer",
      title: "Viewer · 나만의 클라우드 OTT",
      category: "mobile",
      featured: false,
      visual: "4",
      summary:
        "여러 클라우드에 흩어진 영상·사진·만화·음악을 한곳에서 보는 개인 웹사이트와 안드로이드 앱",
      description:
        "처음 만든 웹페이지입니다. 여러 저장소에 흩어진 미디어를 카테고리별로 모아 보고, 영상은 보던 곳부터·만화와 문서는 읽던 곳부터 이어 봅니다. 별표와 모음, 사람마다 보여 줄 저장소를 나누는 계정 기능, 연결 상태 확인 화면을 갖췄습니다. 이후 휴대폰에서 바로 쓰려고 백그라운드 재생, 화면 속 화면, 지문 잠금을 지원하는 안드로이드 앱도 만들었습니다.",
      highlights: ["웹 → 안드로이드 앱으로 확장", "이어 보기 · 계정별 공개 범위"],
      tags: ["웹", "Kotlin", "Android", "미디어"],
      url: null,
      liveUrl: null,
      visibility: "private",
      year: "2026",
    },
    {
      id: "personal-ai-browser",
      title: "개인 원격 AI 브라우저",
      category: "web",
      featured: false,
      visual: "5",
      summary:
        "직접 운영하는 서버에서 돌아가고, 사람과 AI가 같은 탭을 함께 조작하는 개인용 브라우저",
      description:
        "개인 서버의 헤드리스 브라우저를 웹 화면으로 실시간 조작하고, AI 에이전트도 같은 탭을 읽고 조작할 수 있게 만든 프로젝트입니다. AI에게 맡긴 작업은 위험한 단계마다 허락을 받고 작업당 비용·단계 상한을 두며, 허락 요청은 안드로이드 앱과 Windows 알림 프로그램으로 받습니다. 외부에 공개하지 않는 개인 전용 환경으로 운영합니다.",
      highlights: [
        "웹 · 안드로이드 · Windows 알림을 잇는 다중 클라이언트",
        "AI 작업 허락 절차 · 비용 상한",
      ],
      tags: ["TypeScript", "Node.js", "Playwright", "Kotlin", "C#", "Docker"],
      url: null,
      liveUrl: null,
      visibility: "private",
      year: "2026",
    },
    {
      id: "image-to-3d",
      title: "이미지 → 3D 모델 변환기",
      category: "character",
      featured: false,
      visual: "6",
      summary:
        "캐릭터 이미지 한 장으로 3D 모델(GLB)과 3D 프린팅용 메시(STL)를 만드는 파이프라인",
      description:
        "오픈소스 이미지-3D 생성 모델로 원본 모델을 만든 뒤, Blender를 자동으로 실행해 조각 제거·법선 정리·실제 크기 맞춤·구멍 없는 프린팅용 리메시까지 처리합니다. 해상도 프리셋과 완성 높이를 옵션으로 고르고, 미리보기 이미지와 결과 보고서를 함께 남깁니다.",
      highlights: ["생성 → Blender 후처리 → 프린팅용 출력 자동화"],
      tags: ["Python", "Blender", "3D", "자동화"],
      url: null,
      liveUrl: null,
      visibility: "private",
      year: "2026",
    },
    {
      id: "mini-mahjong",
      title: "미니마작",
      category: "character",
      featured: false,
      visual: "6",
      summary: "마작을 잘 모르는 초보자를 위한, 브라우저에서 AI와 겨루는 미니마작 게임",
      description:
        "Python 표준 라이브러리 웹 서버가 게임 진행을 처리하고, 브라우저에서 AI와 동풍전을 진행합니다. 리치·치·퐁·깡·론·쯔모를 지원하고, 시작 화면에서 AI 난이도를 고르며 대국 결과와 움직임 설정을 브라우저에 보존합니다. Python과 Node 테스트를 함께 둡니다.",
      highlights: ["AI 난이도 선택", "Docker 배포 구성"],
      tags: ["Python", "JavaScript", "게임", "Docker"],
      url: "https://github.com/SeA9612/mini-mahjong",
      liveUrl: "https://mini-mahjong.onrender.com",
      visibility: "public",
      year: "2026",
    },
  ],
};

export default portfolio;
