// ... existing code ...
  // 2026-12 검증 완료: GitHub 주요 오픈소스 AI 에이전트 생태계 지도
  var GITHUB_AGENTS_4_1 = [
    {
      group: '상주형 개인 AI 비서 (PC · 메신저)',
      name: 'OpenClaw (오픈클로)',
      repo: 'github.com/openclaw/openclaw',
      lic: '오픈소스 · Win/Mac/Linux',
      what: '내 PC 파일·앱·브라우저를 조작하고 텔레그램·슬랙 등으로 지시를 받는 대표 상주형 AI 에이전트. (※ 별명 "직원", Paperclip이 "회사")',
      caution: '강력한 PC 제어 권한을 가지므로 반드시 테스트 폴더·Docker 격리 환경에서 읽기 전용부터 시험하고 IT 승인을 확인하세요.'
    },
    {
      group: '영구 기억 · 자기 진화 에이전트',
      name: 'Hermes Agent (헤르메스)',
      repo: 'github.com/NousResearch/hermes-agent',
      lic: 'MIT · WSL2/Linux/Docker',
      what: 'Nous Research 공개. 대화 기억(FTS5)을 유지하고 작업 후 재사용 SKILL.md를 스스로 작성·개선하며 Cron 예약·병렬 서브에이전트·로컬 Ollama/vLLM 연결을 지원.',
      caution: '자동 생성된 SKILL.md나 스크립트는 실무 투입 전 반드시 사람이 내용을 읽어 검수하세요.'
    },
    {
      group: '초경량 · 범용 자율 에이전트',
      name: 'PicoClaw / Agent Zero',
      repo: 'sipeed/picoclaw · agent0ai/agent-zero',
      lic: '오픈소스 · Go / Docker',
      what: 'PicoClaw는 메모리 10MB 미만 초경량 Go 에이전트(저사양 보드·구형 PC용), Agent Zero는 Docker 안에서 스스로 터미널·도구를 쓰는 자율 에이전트.',
      caution: 'Agent Zero처럼 OS 터미널 권한을 쓰는 자율 에이전트는 호스트 PC 직접 실행을 피하고 반드시 Docker 컨테이너에 격리하세요.'
    },
    {
      group: '터미널 멀티모델 코딩 에이전트',
      name: 'Aider / OpenCode',
      repo: 'aider-ai/aider · opencode.ai',
      lic: 'Apache 2.0 / MIT · Win/Mac',
      what: 'Aider는 Git 자동 커밋과 Architect(설계)/Editor(수정) 2모델 분업을, OpenCode는 Claude·GPT·Gemini·로컬 등 200+ 모델 연결을 터미널에서 지원.',
      caution: '작업 전 Git 커밋을 찍어 두고, 기밀 폴더에서는 로컬 Ollama/vLLM 모델만 연결하세요.'
    },
    {
      group: '멀티 에이전트 컨트롤 · 하네스',
      name: 'OpenHands / DeerFlow 2.0',
      repo: 'OpenHands/openhands · bytedance/deer-flow',
      lic: 'MIT · Docker 권장',
      what: 'OpenHands는 여러 코딩·조사 에이전트를 통합 지휘하는 오픈소스 플랫폼, DeerFlow 2.0은 리서치·서브에이전트·샌드박스 실행에 특화된 하네스.',
      caution: '복잡한 다중 에이전트는 토큰 소모가 곱셈으로 커지므로 API 월 예산 상한(Hard Cap)을 먼저 거세요.'
    },
    {
      group: '채팅방 상주 메신저 AI 봇',
      name: 'LangBot (랭봇)',
      repo: 'github.com/langbot-app/LangBot',
      lic: '오픈소스 · Win/Mac/Docker/Cloud',
      what: 'Slack, Discord, Telegram, LINE, WhatsApp, WeChat 등 채팅방에 AI 봇을 들여 Q&A·지식 검색·일정 알림을 대신 처리하게 합니다. 기존 Dify·n8n 에이전트와 바로 연결 가능.',
      caution: '공용 단체 채팅방에 연결할 때는 사내 기밀 문서가 외부 채널로 노출되지 않도록 지식 베이스 권한을 분리하세요.'
    },
    {
      group: '분석 · 인프라 · 유틸리티 (동명 4종 주의!)',
      name: 'Argos (아르고스 · 동명 4종 구분)',
      repo: 'vibemafiaclub/argos · DarkAngel-agents/argos 등',
      lic: '저장소별 상이 (MIT 등)',
      what: '① vibemafiaclub/argos(한국 팀 공개): Claude Code·Codex 팀 토큰·스킬 분석 셀프호스팅. ② DarkAngel-agents/argos: 서버·홈랩 인프라 에이전트. ③ 윈도우 작업 관리자 대체용 Argos(최근 30일 느려짐 원인 추적 · 윈도우 전용 · 중국어 README). ④ microsoft/argos: 시계열 이상 탐지.',
      caution: 'GitHub에는 이름이 같은 프로젝트가 매우 많으므로 설치 전 반드시 소유자 계정(owner/repo), 지원 OS, 라이선스, 최근 커밋을 확인하세요.'
    }
  ];
// ... existing code ...
      { step: '외부 연결 기능 & 규격', title: '커넥터 (기능) vs MCP (공통 규격) vs API', desc: '<strong>API</strong>가 나라(프로그램)마다 따로 맞춰야 하는 통행증·콘센트라면, <strong>MCP</strong>는 어떤 콘센트든 AI에 한 번에 꽂게 해 주는 <strong>만능 여행 어댑터</strong>입니다. 단, MCP가 생겼다고 API가 사라지는 게 아닙니다 — <strong>MCP가 있는 앱은 MCP로, 없는 서비스(사내 ERP·공공데이터 등)는 기존 API로 연결</strong>합니다.', ex: '공존 원칙: MCP 서버 내부도 결국 해당 서비스의 API를 호출해 작동합니다!' },
// ... existing code ...
          [
            { k: '앱 확장 · 편집기 확장', v: '편집기에 맞춤법·한글 메뉴·CSV 색상 기능을 더하는 것은 <strong>편집기 확장</strong>(예: Rainbow CSV), 채팅 앱에 묶음 기능을 붙이는 것은 앱 확장·플러그인입니다.' },
            { k: '커넥터 · MCP (만능 어댑터) vs API (개별 창구)', v: '<strong>MCP</strong>는 여러 AI 앱이 도구를 같은 방식으로 쓰게 하는 만능 여행 어댑터 규격입니다. 단, <strong>MCP가 나오면 API가 사라지는 게 아니며, MCP가 있는 앱은 MCP로 · 없는 서비스(사내 ERP·공공데이터)는 기존 API로 연결</strong>합니다. <strong>※ 로컬 MCP라도 클라우드 AI면 외부로 전송됩니다!</strong>' },
            { k: '스킬 · SKILL.md (재사용 작업 설명서)', v: '반복 업무 절차와 출력 형식을 적은 매뉴얼입니다. 스킬 파일에 "메일 발송"이나 "MCP 이름"을 적는다고 권한·연결이 자동으로 생기지는 않습니다.' }
          ],
// ... existing code ...