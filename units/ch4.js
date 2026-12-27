/**
 * 나만의 IT·AI 백과사전 — CHAPTER 04 모듈 (units/ch4.js)
 * 포함 단원: 4-1 ~ 4-8 (AI 에이전트·MCP·자동화 전체 8개 단원 풀버전)
 * 고정 엔진(index.html)의 window.WIKI.registerUnit API에 자동 등록됩니다.
 */
(function (W) {
  'use strict';
  if (!W || typeof W.registerUnit !== 'function') return;

  function mkTool(cat, name, badges, desc, when, start, tip, tier) {
    return { cat: cat, name: name, badges: badges, desc: desc, when: when, start: start, tip: tip, tier: tier || 'free' };
  }

  function svgFlow4(uid, nodes) {
    var xs = [24, 278, 526, 776];
    var cols = ['var(--blue)', 'var(--amber)', 'var(--blue)', 'var(--green)'];
    var softs = ['var(--blue-soft)', 'var(--amber-soft)', 'var(--blue-soft)', 'var(--green-soft)'];
    var arrows =
      '<path class="flow-line" d="M 224 148 L 274 148" stroke="var(--blue)" stroke-width="2.5"/>' +
      '<path class="flow-line" d="M 472 148 L 522 148" stroke="var(--amber)" stroke-width="2.5"/>' +
      '<path class="flow-line" d="M 722 148 L 772 148" stroke="var(--green)" stroke-width="2.5"/>';
    var boxes = nodes.map(function (n, i) {
      var x = xs[i];
      var w = i === 3 ? 200 : 196;
      var cx = x + w / 2;
      var col = n.col || cols[i];
      var soft = n.soft || softs[i];
      return '<g class="svg-node" onclick="openNodePopup(\'' + uid + '\',' + i + ')">' +
        '<rect x="' + x + '" y="54" width="' + w + '" height="188" rx="20" fill="var(--card)" stroke="' + col + '" stroke-width="1.8"/>' +
        '<rect x="' + (x + 18) + '" y="76" width="' + (w - 36) + '" height="54" rx="10" fill="' + soft + '"/>' +
        '<text x="' + cx + '" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="' + col + '">' + W.esc(n.top) + '</text>' +
        '<text x="' + cx + '" y="119" text-anchor="middle" font-size="10.8" font-family="var(--font-mono)" fill="var(--text-2)">' + W.esc(n.mono) + '</text>' +
        '<text x="' + cx + '" y="176" text-anchor="middle" font-size="16" font-weight="700" fill="var(--text-1)">' + W.esc(n.title) + '</text>' +
        '<text x="' + cx + '" y="200" text-anchor="middle" font-size="12" fill="var(--text-2)">' + W.esc(n.sub) + '</text>' +
      '</g>';
    }).join('');
    return '<svg class="diag-svg" viewBox="0 0 1000 300">' + arrows + boxes + '</svg>';
  }

  function buildUnitPage(u, wiki, cfg, labHtml) {
    return (
      wiki.renderJumpBar(cfg.jumpLabel || '비교 & 오해') +
      wiki.renderHeroSection(u, cfg.headline, cfg.sub, cfg.heroRows, cfg.terms) +
      '<section id="sec-diagram" class="section-block">' +
        '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
        '<h2 class="sec-title">' + cfg.diagTitle + '</h2>' +
        '<div class="diag-box">' +
          '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">' + cfg.diagSub + '</span><span class="hint-pill">각 블록을 클릭하면 설명 팝업이 열립니다</span></div>' +
          svgFlow4(u.id, cfg.svgNodes) +
        '</div>' +
      '</section>' +
      '<section id="sec-compare" class="section-block">' +
        '<div class="eyebrow">COMPARE &amp; Q&amp;A</div>' +
        '<h2 class="sec-title">' + cfg.cmpTitle + '</h2>' +
        '<div class="two-col">' +
          '<div class="card-panel">' +
            '<table class="cmp-table">' +
              '<thead><tr>' + cfg.cmpHead.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead>' +
              '<tbody>' + cfg.cmpRows.map(function (r) {
                return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>';
              }).join('') + '</tbody>' +
            '</table>' +
          '</div>' +
          '<div class="qa-stack">' +
            cfg.qas.map(function (q) {
              return '<div class="qa-item"><div class="qa-q">' + q[0] + '</div><div class="qa-a">' + q[1] + '</div></div>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>' +
      '<section id="sec-lab" class="section-block">' +
        '<div class="eyebrow">INTERACTIVE LAB</div>' +
        '<h2 class="sec-title">체험하기</h2>' +
        '<p class="sec-desc">' + cfg.labDesc + '</p>' +
        labHtml +
      '</section>' +
      '<section id="sec-tools" class="section-block">' +
        '<div class="eyebrow">TOOLKIT &amp; SUMMARY</div>' +
        '<h2 class="sec-title">상황별 추천 도구 (무료 최우선 · 인기 유료) &amp; 핵심 요약</h2>' +
        '<div class="tools-grid">' +
          wiki.renderToolDirectory(u.id) +
          '<div class="card-panel">' +
            '<div class="panel-heading"><span>오늘 기억할 3줄 핵심</span></div>' +
            '<ul class="sum-list">' +
              cfg.summary.map(function (txt, idx) {
                return '<li><span class="sum-num">' + (idx + 1) + '</span><span>' + txt + '</span></li>';
              }).join('') +
            '</ul>' +
          '</div>' +
        '</div>' +
      '</section>' +
      wiki.renderArticleFooter(u)
    );
  }

  // ===========================================================================
  // UNIT 4-1: 챗봇과 AI 에이전트의 결정적 차이
  // ===========================================================================
  var GOALS_4_1 = {
    report: {
      label: '이번 주 해석 실패 로그 분석 후 보고서 파일 저장',
      chatbot: '1회 답변 종료:\n"해석 로그 파일을 여기에 복사해 붙여넣어 주시면 요약해 드릴 수 있습니다. 또한 보고서는 워드에서 직접 저장하셔야 합니다."',
      agent: '[Step 1 · 계획] 로그 폴더 탐색 → 에러 추출 → 기준표 대조 → 마크다운 저장 순서 수립\n[Step 2 · 도구 실행] Filesystem 도구로 error_042.log 읽기 → Error 3009 구간 추출\n[Step 3 · 검증] 수치 단위(mm, N) 누락 발견 → 스스로 재계산 보완\n[Step 4 · 완료] weekly_report.md 저장 완료 후 사용자에게 3줄 요약 보고!'
    },
    code: {
      label: '백과사전 버튼 오류 찾아서 고치고 테스트까지 완료',
      chatbot: '1회 답변 종료:\n"해당 버튼의 onclick 함수 철자를 확인해 보세요. 아마 변수 이름이 틀렸을 가능성이 높습니다." (직접 열어보지 못해 추측만 함)',
      agent: '[Step 1 · 계획] 파일 검색 → 오류 재현 → 코드 수정 → 브라우저 검증\n[Step 2 · 도구 실행] index.html 및 ch1.js 읽기 → 누락된 함수명 발견\n[Step 3 · 수정] 해당 3줄만 정확히 패치 적용\n[Step 4 · 자가 검증] Playwright로 버튼 클릭 테스트 PASS 확인 후 완료 보고!'
    },
    mail: {
      label: '협력사 긴급 메일 추려내서 일정 확인 후 회신 초안 작성',
      chatbot: '1회 답변 종료:\n"메일 내용을 복사해 주시면 정중한 회신 문구를 대신 써드리겠습니다."',
      agent: '[Step 1 · 도구 실행] Outlook MCP로 오늘 수신 메일 24통 조회 → 긴급 2건 분류\n[Step 2 · 도구 실행] 캘린더 MCP로 내일 오후 2~4시 빈 시간 확인\n[Step 3 · 초안 생성] 빈 시간 제안이 담긴 회신 초안 2건 임시보관함 저장\n[Step 4 · 승인 대기] 발송 전 사용자에게 확인 버튼 요청 (Human-in-the-Loop)'
    }
  };

  W.registerUnit('4-1', {
    analogy: {
      tag: '4-1 역할 비유 · 물어볼 때만 답하는 "안내 데스크(챗봇)" vs 끝까지 일해 오는 "전담 대리(에이전트)"',
      text: '챗봇은 질문 1번에 답변 1번을 주고 멈추지만, AI 에이전트는 목표를 주면 스스로 계획을 세우고 · 도구를 실행하고 · 결과를 검사해 틀리면 다시 고치는 순환 루프를 돌아 과제를 완수합니다.'
    },
    videos: [
      { id: 'x6PAVM2nkio', title: 'AI 에이전트의 정체 | 챗봇과 뭐가 다를까?', ch: '키핑 스튜디오 · 15분' },
      { id: '30gmHWt0zV4', title: "단순한 챗봇을 넘어, 스스로 일하는 'AI 에이전트' 구축하기", ch: '월드드론 · 6분' }
    ],
    popups: [
      { step: '01 · 목표 분해 (Plan)', title: '스스로 작업 순서 세우기', desc: '복합적인 목표를 받으면 한 번에 답하지 않고 1→2→3단계 세부 할 일(To-Do)로 쪼개어 전략을 짭니다.', ex: '전담 대리 비유: "주간보고서 준비해"라고 하면 "폴더 확인 → 수치 집계 → 표 작성 → 검토" 순서를 스스로 적습니다.' },
      { step: '02 · 도구 사용 (Act)', title: '외부 도구·파일·웹 직접 실행', desc: '검색, 파이썬 코드 실행, 파일 읽기/쓰기, MCP 커넥터 호출 등 손과 발이 되는 도구를 직접 눌러 실제 데이터를 가져옵니다.', ex: '전담 대리 비유: 자리에서 말로만 답하지 않고 직접 ERP·메일함·폴더를 열어 자료를 챙겨옵니다.' },
      { step: '03 · 결과 관찰 (Observe)', title: '에러·부족함 스스로 감지', desc: '도구 실행 결과를 눈으로 확인하고, 코드에 에러가 나거나 검색 결과가 비어 있으면 멈추지 않고 원인을 파악해 다음 시도를 계획합니다.', ex: '전담 대리 비유: 계산기가 오류를 내면 그대로 보고하지 않고 "단위가 틀렸네!" 하고 스스로 고쳐 다시 돌립니다.' },
      { step: '04 · 기억 & 완료 (Memory)', title: '목표 달성까지 루프 반복 후 보고', desc: '단기 대화 기억과 장기 매뉴얼(스킬)을 활용해 기준을 통과할 때까지 반복한 뒤 최종 결과물과 근거를 보고합니다.', ex: '전담 대리 비유: 완성된 파일과 핵심 3줄 보고서를 책상에 올려두고 발송 전 최종 승인을 받습니다.' }
    ],
    tools: [
      mkTool('VS Code 오픈소스 에이전트', 'Cline / Roo Code', ['입문 1순위', '무료 오픈소스', '윈도우 실행 가능'],
        'VS Code 안에서 내 폴더 파일을 직접 읽고 수정하며 터미널 명령어와 브라우저 검증까지 단계별로 실행하는 대표 오픈소스 AI 에이전트입니다.',
        '챗봇 복사·붙여넣기를 졸업하고, 내 PC 작업 폴더에서 스스로 파일을 고치고 실행하는 에이전트를 체험할 때',
        'VS Code 확장에서 Cline을 설치하고 Ollama 로컬 모델이나 보유한 API 키를 연결해 간단한 폴더 정리를 시켜보세요.',
        '모든 파일 수정·명령 실행 전에 "Approve(승인)" 버튼을 띄워주므로 안전하게 에이전트 루프를 배울 수 있습니다.'),
      mkTool('터미널 코딩 에이전트', 'Gemini CLI (개인 무료)', ['무료 넉넉', '오픈소스', '윈도우 실행 가능'],
        '윈도우 터미널에서 바로 실행해 폴더 내 문서·코드 분석, 파일 수정, 웹 검색, MCP 연결까지 무료 한도로 넉넉히 쓸 수 있는 구글 공식 오픈소스 에이전트입니다.',
        '유료 구독 없이 내 PC 폴더 안에서 실제 파일 작업과 자동화를 수행하는 최신 에이전트를 쓰고 싶을 때',
        'Node.js 설치 후 터미널에 "npx @google/gemini-cli"를 치고 구글 계정으로 로그인하면 즉시 시작됩니다.',
        '폴더 안에 GEMINI.md 지침 파일을 두면 매번 우리 팀 규칙과 단위를 자동으로 지켜 일합니다.'),
      mkTool('시각적 노코드 에이전트 빌더', 'n8n AI Agent / Dify', ['실무 인기', '오픈소스', '윈도우 실행 가능'],
        '코딩 없이 화면에서 [두뇌 LLM] + [기억 Memory] + [도구 Tools/MCP] 블록을 선으로 이어 나만의 사내 업무 에이전트를 만드는 표준 플랫폼입니다.',
        '메일 요약, 사내 문서 검색, 일정 확인을 묶은 반복 업무용 에이전트를 시각적으로 설계하고 싶을 때',
        'n8n에서 "AI Agent" 노드를 캔버스에 올리고 아래쪽 Model, Memory, Tool 단자에 원하는 기능을 꽂아보세요.',
        'Docker로 내 PC·사내 서버에 직접 띄울 수 있어 사내 보안 환경에 매우 유리합니다.'),
      mkTool('브라우저 조작 에이전트', 'Browser Use (오픈소스)', ['웹 자동화', '무료', '윈도우 실행 가능'],
        'API가 없는 구형 웹사이트나 사내 웹 시스템도 에이전트가 직접 크롬 브라우저를 열어 클릭하고 입력해 작업을 끝내는 오픈소스 프레임워크입니다.',
        'API 연동이 불가능한 사내 포털에서 매일 반복하는 조회·다운로드 작업을 에이전트에 맡길 때',
        '파이썬 + Playwright 기반으로 동작하며, 민감한 결제·삭제 화면에는 반드시 사람 확인 단계를 넣어야 합니다.',
        '화면 구조가 바뀌어도 AI가 눈(VLM)으로 버튼 위치를 찾아 눌러 기존 RPA보다 유지보수가 유연합니다.'),
      mkTool('인기 유료 · 개발·업무 최강 에이전트', 'Claude Code / Cursor Agent', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        '복잡한 다중 파일 수정, 테스트 실행, 에러 자가 수정까지 전 세계 개발자와 파워유저가 가장 많이 쓰는 최상위 실전 에이전트 도구입니다.',
        '웹앱 제작, 파이썬 자동화, 대규모 문서·코드 리팩토링을 가장 높은 성공률로 끝까지 맡기고 싶을 때',
        '작업 시작 전 "먼저 3단계 계획만 세워줘(Plan Mode)"로 방향을 확인한 뒤 실행시키면 실수가 확 줄어듭니다.', 'paid'),
      mkTool('인기 유료 · 범용 리서치·컴퓨터 에이전트', 'ChatGPT Agent / Manus / Genspark', ['인기 유료 TOP', '월 구독', '클라우드'],
        '가상 컴퓨터 환경에서 스스로 웹 검색, PDF 분석, 파이썬 차트 생성, 발표 자료(PPT) 제작까지 한 번에 끝내 오는 범용 자율 에이전트 서비스입니다.',
        '복잡한 시장 조사나 경쟁사 비교 보고서·슬라이드 초안을 통째로 맡겨두고 다른 일을 보고 싶을 때',
        '중간에 엉뚱한 방향으로 새지 않도록 "최종 산출물 형식(표·PPT 페이지 수)과 필수 포함 항목"을 처음에 못 박아 주세요.', 'paid')
    ],
    initialState: { goal: 'report' },
    handlers: {
      setGoal: function (s, wiki, k) { s.goal = k; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('4-1');
      var cur = GOALS_4_1[s.goal] || GOALS_4_1.report;
      return buildUnitPage(u, wiki, {
        headline: '챗봇은 "물으면 대답만 하는 안내원",<br/>AI 에이전트는 "계획하고 도구를 써서 끝내는 전담 대리"입니다.',
        sub: '같은 LLM 두뇌를 쓰더라도, [계획 → 도구 실행 → 결과 관찰 → 재수정] 순환 루프와 손발(도구·MCP)을 달아주는 순간 챗봇은 스스로 일하는 AI 에이전트로 진화합니다.',
        heroRows: [
          { k: '챗봇 (1회성 질의응답)', v: '내가 자료를 직접 복사해 넣어줘야 답하고, 결과를 받아서 파일 저장·메일 발송하는 일은 여전히 사람이 합니다.' },
          { k: 'AI 에이전트 (자율 순환 루프)', v: '목표를 주면 스스로 폴더를 뒤지고, 코드를 돌리고, 에러가 나면 원인을 고쳐 목표 달성까지 반복합니다.' },
          { k: '에이전트의 4대 구성 요소', v: '① 두뇌(LLM) + ② 계획·반복(ReAct 루프) + ③ 손발(도구·MCP) + ④ 기억(대화·SKILL.md 매뉴얼)' }
        ],
        terms: ['LLM', 'MCP', '스킬', '플러그인'],
        diagTitle: 'AI 에이전트가 스스로 목표를 완수하는 4단계 순환 루프 (ReAct)',
        diagSub: '단방향으로 끝나지 않고 3단계(관찰)에서 부족함이 발견되면 다시 1~2단계로 돌아가 고칩니다.',
        svgNodes: [
          { top: '목표 분해', mono: 'Plan · To-Do', title: '1. 계획 수립', sub: '할 일을 단계별로 쪼개기' },
          { top: '손발 실행', mono: 'Tool · MCP · Code', title: '2. 도구 호출', sub: '파일·검색·API 직접 실행' },
          { top: '자가 점검', mono: 'Observe · Retry', title: '3. 관찰 · 수정', sub: '에러·누락 시 스스로 보완' },
          { top: '최종 보고', mono: 'Result + Approval', title: '4. 과제 완료', sub: '결과 파일 저장 · 요약 보고' }
        ],
        cmpTitle: '챗봇 vs 워크플로우 자동화 vs AI 에이전트 비교',
        cmpHead: ['구분', '작동 특징', '가장 잘 맞는 업무'],
        cmpRows: [
          ['일반 챗봇', '질문 1회 → 답변 1회 (수동 복사)', '아이디어 브레인스토밍, 단발성 질문·번역'],
          ['고정 워크플로우', '정해진 순서(A→B→C)대로 기계적 반복', '매일 8시 고정 양식 데이터 수집·알림 (안정성 최강)'],
          ['AI 에이전트', '상황을 보고 스스로 도구 선택·반복 해결', '원인이 매번 다른 에러 디버깅, 복합 리서치·코딩']
        ],
        qas: [
          ['Q. 무조건 자율 AI 에이전트를 쓰는 게 제일 좋은가요?', '<strong>아닙니다!</strong> 순서가 100% 정해진 단순 반복 업무(예: 매일 아침 CSV 합치기)는 에이전트보다 고정 파이썬 스크립트나 n8n 워크플로우가 훨씬 빠르고 싸며 실수가 없습니다.'],
          ['Q. 에이전트가 무한 루프에 빠져 토큰 요금을 다 써버리면 어떡하죠?', '모든 실무 에이전트 프레임워크에는 <strong>최대 반복 횟수 제한(Max Steps, 예: 10회)</strong>과 예산 상한선, 그리고 위험 동작 전 사람 승인(4-8)을 반드시 걸어둡니다.']
        ],
        labDesc: '실무 목표 3가지 중 하나를 선택해 보세요. 일반 챗봇의 1회성 답변과, 스스로 도구를 써서 끝내는 AI 에이전트의 실행 로그 차이를 나란히 비교할 수 있습니다.',
        summary: [
          '<strong>에이전트 = LLM 두뇌 + 계획/반복 루프 + 도구(MCP) + 기억(스킬)</strong>의 결합체입니다.',
          '단순 반복은 <strong>고정 자동화</strong>, 상황 판단과 시행착오가 필요한 복합 과제는 <strong>AI 에이전트</strong>가 유리합니다.',
          '실무 투입 시에는 반드시 <strong>최대 단계 제한(Max Steps)</strong>과 <strong>중요 작업 전 승인</strong>을 함께 설계하세요.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>업무 목표 선택</span><span style="color:var(--blue);">GOAL</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(GOALS_4_1).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.goal === k ? 'active' : '') + '" onclick="wikiAct(\'4-1\',\'setGoal\',\'' + k + '\')">' + wiki.esc(GOALS_4_1[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="tip-box" style="border-left:3px solid var(--amber);"><strong>일반 챗봇의 한계:</strong><br/>' + wiki.esc(cur.chatbot).replace(/\n/g, '<br/>') + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>AI 에이전트 자율 실행 로그</span><span style="color:var(--green);">AGENT LOOP</span></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(cur.agent) + '</pre>' +
              '<div class="tip-box"><strong>핵심 차이:</strong> 에이전트는 말로 조언만 하지 않고 직접 도구를 실행해 결과물까지 만들어 놓고 검증을 거칩니다.</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 4-2: 함수 호출(Tool Calling) 작동 구조
  // ===========================================================================
  var TOOLS_4_2 = {
    part: {
      q: '스프링패드 SP-101의 내열 한계 온도랑 현재 양산 상태 알려줘.',
      callJson: '{\n  "tool_name": "get_part_spec",\n  "arguments": { "part_code": "SP-101" }\n}',
      resultJson: '{\n  "part_code": "SP-101",\n  "material": "EPDM 60",\n  "max_temp_c": 120,\n  "status": "양산 중"\n}',
      finalAns: '사내 부품 DB 조회 결과, SP-101(EPDM 60)의 내열 한계 온도는 120℃이며 현재 "양산 중" 상태입니다.'
    },
    calc: {
      q: '하중 1,250 N이 지름 20 mm 원형 패드에 걸릴 때 압축 응력(MPa)을 정확히 계산해 줘.',
      callJson: '{\n  "tool_name": "calc_circle_stress",\n  "arguments": { "force_n": 1250, "diameter_mm": 20 }\n}',
      resultJson: '{\n  "area_mm2": 314.16,\n  "stress_mpa": 3.979,\n  "unit": "MPa (N/mm²)"\n}',
      finalAns: '계산기 도구 실행 결과, 단면적은 314.16 mm²이며 압축 응력은 정확히 3.98 MPa(N/mm²)입니다.'
    },
    weather: {
      q: '오늘 영천 공장 외부 습도 확인해서 고무 접착 공정 주의가 필요한지 알려줘.',
      callJson: '{\n  "tool_name": "get_weather",\n  "arguments": { "city": "Yeongcheon-si", "metrics": ["humidity", "temp"] }\n}',
      resultJson: '{\n  "city": "Yeongcheon-si",\n  "temp_c": 24,\n  "humidity_pct": 78\n}',
      finalAns: '현재 영천 기온 24℃, 습도 78%로 기준(65%)을 초과했습니다. 고무 접착 공정 제습 및 표면 결로 점검이 필요합니다.'
    }
  };

  W.registerUnit('4-2', {
    analogy: {
      tag: '4-2 역할 비유 · AI 두뇌가 내미는 "도구 사용 신청서(JSON)"와 실행 집사(앱)',
      text: 'LLM 본체는 글자만 출력할 뿐 직접 버튼을 누르지 못합니다. 대신 "계산기 함수를 이 숫자로 실행해 줘"라는 JSON 신청서를 내밀면, 바깥 프로그램(앱)이 실제로 도구를 돌려 결과를 다시 AI에게 건네주는 구조가 Tool Calling입니다.'
    },
    videos: [
      { id: 'd9bNIJSwtGs', title: 'Function Calling & Tool Use 작동 원리 핵심 정리', ch: 'Uplatz · 5분' },
      { id: '46HxP7kO9oY', title: 'Tool Calling에서 표준 MCP로 발전하는 전체 흐름', ch: '조코딩 · 25분' }
    ],
    popups: [
      { step: '01 · 도구 목록 안내', title: '사용 가능한 도구 설명서(Schema) 전달', desc: '질문을 보낼 때 앱이 미리 "너는 get_part_spec(품번), calc_stress(힘, 지름) 도구를 쓸 수 있어"라고 JSON 설명서를 함께 건넵니다.', ex: '메뉴판 비유: 비서에게 "우리 회사에 있는 계산기·DB 조회기 목록과 사용법"을 먼저 보여줍니다.' },
      { step: '02 · 도구 호출 결정', title: 'LLM이 JSON 신청서 출력', desc: 'LLM은 암산으로 찍지 않고 "이건 get_part_spec 도구에 SP-101을 넣어 물어봐야겠다!"라고 판단해 정해진 JSON 호출문을 출력합니다.', ex: '신청서 비유: AI가 직접 창고에 가지 않고 "SP-101 조회해 주세요"라고 정확히 적은 전표를 내밉니다.' },
      { step: '03 · 실제 함수 실행', title: '호스트 앱이 파이썬·API 실행', desc: 'AI가 아니라 바깥 프로그램(앱·서버)이 JSON을 받아 실제 사내 DB 조회나 파이썬 공학 계산기를 실행해 100% 정확한 숫자를 받아옵니다.', ex: '실행 집사 비유: 전표를 받은 앱(집사)이 실제 계산기를 두드려 오차 없는 3.979 MPa 숫자를 받아옵니다.' },
      { step: '04 · 최종 자연어 답변', title: '실행 결과를 읽어 사람 말로 정리', desc: '앱이 방금 얻은 결과 JSON을 다시 LLM에 돌려주면, LLM이 그 정확한 사실을 바탕으로 사람이 읽기 좋은 문장으로 완성해 답합니다.', ex: '보고 완료: AI의 언어 능력과 프로그램의 정확한 계산·조회 능력이 결합되는 마법의 순간입니다.' }
    ],
    tools: [
      mkTool('로컬 Tool Calling 지원 모델', 'Ollama (tools 배지 모델: Qwen2.5 · Llama 3.1+)', ['무료 로컬', '실무 추천', '윈도우 실행 가능'],
        '예전 로컬 AI는 JSON 함수 호출 형식을 자꾸 깨뜨렸지만, 최신 Qwen2.5·Llama 3.1 이상은 Ollama에서도 Tool Calling을 매우 안정적으로 수행합니다.',
        '사내 로컬 AI가 직접 파이썬 공학 계산기나 로컬 SQLite DB를 조회하게 만들고 싶을 때',
        'ollama.com/library에서 "tools" 태그가 붙은 모델을 고르고 파이썬 `ollama` 패키지의 `tools=[함수]` 옵션에 넘기세요.',
        '함수 설명(docstring)을 한국어나 영어로 구체적으로 적어줄수록 AI가 엉뚱한 도구를 고르는 실수가 줄어듭니다.'),
      mkTool('표준 함수 호출 실습 환경', 'Google AI Studio / OpenAI Playground', ['입문 추천', '무료 체험', '설치 불필요'],
        '웹 화면에서 Function Declaration(도구 이름과 입력값 설명)을 JSON으로 등록하고, 질문을 던졌을 때 AI가 어떤 JSON 호출을 만드는지 눈으로 확인합니다.',
        '코딩 없이 Tool Calling이 실제로 JSON 요청을 주고받는 원리를 5분 만에 직접 눈으로 보고 싶을 때',
        'Google AI Studio 오른쪽 패널의 "Function calling" 스위치를 켜고 샘플 함수를 등록해 질문해 보세요.',
        '같은 질문에 도구를 끄면 추측(환각)하고, 도구를 켜면 정확히 함수 호출 JSON을 만드는 차이가 극명합니다.'),
      mkTool('파이썬 함수 → AI 도구 자동 변환', 'PydanticAI / LangChain @tool / FastMCP', ['개발 표준', '완전 무료', '윈도우 실행 가능'],
        '내가 짠 일반 파이썬 함수 위에 `@tool` 표시 한 줄만 붙이면 복잡한 JSON 스키마를 자동으로 만들어 LLM이 호출할 수 있게 연결해 줍니다.',
        '내가 이미 만들어 둔 엑셀 정리·응력 계산 파이썬 함수를 1분 만에 AI 도구로 등록하고 싶을 때',
        '함수 매개변수에 타입(`force_n: float`)과 한 줄 설명을 달아두면 AI가 단위 실수 없이 정확한 숫자를 넘겨줍니다.',
        '단일 앱 안에서만 쓸 도구는 `@tool`로, 여러 AI 앱에서 공용으로 쓸 도구는 다음 단원(4-3)의 MCP 서버로 만듭니다.'),
      mkTool('구조화 JSON 출력 강제', 'Structured Outputs (JSON Schema)', ['정확도 핵심', '무료 지원', '표준 기능'],
        'AI 답변이 자연어 잡담 없이 100% 내가 지정한 JSON 키·숫자 타입 규격으로만 나오도록 강제해 자동화 파이프라인 파싱 오류를 0%로 만듭니다.',
        'AI 응답을 엑셀 행이나 DB에 자동으로 넣어야 하는데 가끔 설명 글이 섞여 코드가 깨질 때',
        'Gemini·OpenAI·Ollama 모두 `response_format` 또는 `format`에 JSON 스키마를 넘기는 기능을 기본 지원합니다.',
        'Tool Calling과 Structured Outputs 두 가지를 알면 AI를 신뢰할 수 있는 소프트웨어 부품처럼 조립할 수 있습니다.'),
      mkTool('인기 유료 · 고정밀 에이전트 함수 호출', 'Claude API / Gemini API / OpenAI API', ['인기 유료 TOP', '종량제 API', '클라우드'],
        '복잡한 도구 20~50개가 동시에 등록된 상황에서도 알맞은 도구를 골라 여러 개를 병렬 호출(Parallel Tool Calling)하는 정확도가 최상위권입니다.',
        '여러 사내 API·DB·자동화 함수를 동시에 엮어 실패율 낮은 프로덕션 AI 에이전트를 운영할 때',
        '도구 개수가 30개를 넘어가면 모델도 헷갈리므로, 역할별로 도구를 5~10개 단위로 묶어 제공하는 것이 정석입니다.', 'paid'),
      mkTool('인기 유료 · Tool Call 추적 · 디버깅', 'LangSmith / Langfuse', ['인기 유료 TOP', '운영 모니터링', '클라우드'],
        '에이전트가 어떤 순서로 무슨 도구를 호출했고, 입력 JSON과 반환 결과 중 어느 단계에서 에러가 났는지 타임라인 트리 그림으로 한눈에 추적합니다.',
        '에이전트가 엉뚱한 답을 냈을 때 LLM 판단 실수인지, 외부 API 오류인지 10초 만에 원인을 짚어낼 때',
        'Langfuse는 오픈소스 무료 셀프호스팅도 가능해 사내 로컬 환경에서도 완벽히 추적 대시보드를 띄울 수 있습니다.', 'paid')
    ],
    initialState: { kind: 'part' },
    handlers: {
      setKind: function (s, wiki, k) { s.kind = k; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('4-2');
      var cur = TOOLS_4_2[s.kind] || TOOLS_4_2.part;
      return buildUnitPage(u, wiki, {
        headline: 'AI는 직접 버튼을 누르지 않습니다 —<br/>"이 도구를 써주세요"라는 JSON 신청서(Tool Calling)를 보낼 뿐입니다.',
        sub: 'LLM은 글자 예측기라 복잡한 공학 계산이나 실시간 사내 DB 조회에 약합니다. 이 약점을 완벽히 없애고 AI에게 계산기·검색·DB 손발을 달아주는 핵심 원리가 함수 호출(Tool Calling)입니다.',
        heroRows: [
          { k: 'Tool Calling의 본질', v: 'AI가 직접 코드를 실행하는 게 아니라, 바깥 프로그램이 실행할 수 있도록 정확한 `함수명 + 입력값(JSON)`을 출력하는 약속입니다.' },
          { k: '왜 혁신적일까?', v: 'AI의 암산 실수와 최신 정보 부족을 "정확한 계산기·실시간 DB"에 위임해 환각 없는 정확한 수치 답변을 만듭니다.' },
          { k: 'MCP(4-3)와의 관계', v: 'Tool Calling이 "도구 호출 원리"라면, 이 도구 목록과 호출 방식을 USB-C처럼 통일한 표준 규격이 바로 MCP입니다.' }
        ],
        terms: ['API', 'JSON', 'MCP', 'LLM'],
        diagTitle: '질문이 함수 호출(Tool Calling)을 거쳐 정확한 답변이 되는 4단계',
        diagSub: 'LLM은 판단과 신청서 작성을 맡고, 실제 실행은 바깥 호스트 앱이 안전하게 대행합니다.',
        svgNodes: [
          { top: '도구 메뉴판', mono: 'Tool Schema JSON', title: '1. 도구 목록 제공', sub: '쓸 수 있는 함수 설명 전달' },
          { top: 'LLM 호출 결정', mono: 'tool_name + args', title: '2. JSON 신청서', sub: 'AI가 알맞은 도구 선택' },
          { top: '호스트 앱 실행', mono: 'DB · 계산기 · API', title: '3. 실제 함수 실행', sub: '100% 정확한 결과 획득' },
          { top: '결과 해석 보고', mono: 'JSON → 한국어', title: '4. 최종 답변 완성', sub: '정확한 수치로 깔끔 정리' }
        ],
        cmpTitle: 'LLM 단독 추측 vs Tool Calling 결합 비교',
        cmpHead: ['업무 예시', 'LLM 단독 (도구 없음)', 'Tool Calling 적용'],
        cmpRows: [
          ['공학 응력 계산', '소수점 근사 암산 → 미세 오차 발생', '파이썬 계산기 호출 → 오차 0% 정밀 계산'],
          ['사내 품번 조회', '모르는 품번 → 환각으로 지어낼 위험', '사내 DB 조회 함수 호출 → 실시간 팩트 반환'],
          ['오늘 날씨·환율', '학습 시점 과거라 알 수 없음', '실시간 API 함수 호출 → 1초 만에 최신 반영']
        ],
        qas: [
          ['Q. AI가 마음대로 위험한 삭제 함수를 실행해 버리면 어떡하나요?', '<strong>걱정 마세요!</strong> AI는 JSON 신청서만 출력할 뿐이고, <strong>실제로 실행 버튼을 누르는 주체는 우리 앱(호스트)</strong>입니다. 앱 코드에서 삭제·발송 함수는 실행 전 사람 승인 팝업을 띄우도록 통제할 수 있습니다.'],
          ['Q. Function Calling과 Tool Calling은 다른 말인가요?', '<strong>거의 같은 뜻입니다!</strong> 처음엔 OpenAI가 Function Calling이라 불렀고, 지금은 함수·검색·코드 실행·MCP 도구를 모두 포괄해 Tool Calling(Tool Use)이라고 통칭합니다.']
        ],
        labDesc: '실무 질문 3가지를 바꿔가며 눌러보세요. LLM이 생성하는 JSON 호출 신청서, 바깥 앱이 돌려주는 실제 실행 결과, 그리고 최종 완성 답변의 3단 왕복을 한눈에 볼 수 있습니다.',
        summary: [
          '<strong>Tool Calling</strong>은 AI가 "어떤 함수를 어떤 값으로 실행할지" JSON 신청서로 요청하는 메커니즘입니다.',
          '실제 실행은 <strong>바깥 앱(호스트)</strong>이 맡으므로 보안 통제와 승인 절차를 완벽하게 걸 수 있습니다.',
          '이 원리 덕분에 AI가 <strong>암산 오류·과거 지식 한계</strong>를 넘어 정확한 계산과 실시간 DB 조회를 해냅니다.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>사용자 질문 &amp; LLM 호출 신청서</span><span style="color:var(--blue);">STEP 1~2</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                '<button type="button" class="opt-btn ' + (s.kind === 'part' ? 'active' : '') + '" onclick="wikiAct(\'4-2\',\'setKind\',\'part\')">사내 품번 DB 조회</button>' +
                '<button type="button" class="opt-btn ' + (s.kind === 'calc' ? 'active' : '') + '" onclick="wikiAct(\'4-2\',\'setKind\',\'calc\')">압축 응력 계산기</button>' +
                '<button type="button" class="opt-btn ' + (s.kind === 'weather' ? 'active' : '') + '" onclick="wikiAct(\'4-2\',\'setKind\',\'weather\')">공장 실시간 습도</button>' +
              '</div>' +
              '<div class="tip-box"><strong>사용자 질문:</strong> ' + wiki.esc(cur.q) + '</div>' +
              '<pre class="code-pre">// LLM이 생성한 Tool Call 신청서 (JSON)\n' + wiki.esc(cur.callJson) + '</pre>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>앱 실행 결과 &amp; 최종 답변</span><span style="color:var(--green);">STEP 3~4</span></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">// 호스트 앱이 실제 함수 실행 후 돌려준 값\n' + wiki.esc(cur.resultJson) + '</pre>' +
              '<div class="tip-box" style="border-left:3px solid var(--green);"><strong>최종 AI 답변:</strong><br/>' + wiki.esc(cur.finalAns) + '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 4-3: 플러그인, 커넥터(MCP), 스킬이란? (기존 풀스펙 디렉토리 + SKILL.md 빌더 완벽 보존)
  // ===========================================================================
  var SAMPLE_SKILL_MD =
    '---\n' +
    'name: rubber-analysis-summary\n' +
    'description: MSC Marc 해석 에러 로그나 고무 부품 시험 결과를 3줄 요약과 원인 후보 표로 정리할 때 사용합니다.\n' +
    '---\n\n' +
    '# 작업 순서\n' +
    '1. 에러 코드와 수렴 실패 구간을 먼저 추출한다.\n' +
    '2. 경계조건·접촉·물성 중 원인 후보 3가지를 우선순위로 정리한다.\n\n' +
    '# 출력 규칙\n' +
    '- 맨 위에 3줄 핵심 결론을 적는다.\n' +
    '- 단위는 mm, N, kgf, mm²로 통일한다.\n' +
    '- 불확실한 수치는 "확인 불가"로 표기한다.';

  function buildSkillMd4_3(s) {
    var activeMcps = Object.keys(s.mcps).filter(function (k) { return s.mcps[k]; });
    var lines = [
      '---',
      'name: ' + (s.name || 'my-custom-skill'),
      'description: ' + (s.desc || '반복 업무를 표준 형식으로 정리할 때 사용합니다.'),
      '---',
      '',
      '# 연결된 커넥터(MCP)',
      activeMcps.length ? activeMcps.map(function (x) { return '- ' + x; }).join('\n') : '- (연결 없음 · 붙여넣은 텍스트 기준 처리)',
      '',
      '# 출력 및 안전 규칙'
    ];
    if (s.rules.sum3) lines.push('- 맨 위에 핵심 결론 3줄을 먼저 요약한다.');
    if (s.rules.unit) lines.push('- 모든 공학 수치는 mm, N, kgf, mm² 단위로 통일한다.');
    if (s.rules.unknown) lines.push('- 근거가 없거나 불확실한 항목은 추정하지 말고 "확인 불가"로 표기한다.');
    if (s.rules.approve) lines.push('- 메일 발송·파일 수정 전 반드시 사용자 승인을 먼저 받는다.');
    return lines.join('\n');
  }

  var TOP_PLUGINS_4_3 = [
    { rank: '문서 · 스프레드시트', name: 'Google Drive', desc: '구글 문서·시트·슬라이드에 흩어진 자료를 채팅 안에서 바로 검색하고 핵심만 뽑아 보고서 초안이나 비교표로 정리합니다.', bestFor: '지난 회의록·시험 결과 시트·제안서 여러 개를 한 번에 찾아 요약할 때', tip: '대상 폴더 링크나 문서 제목 키워드를 함께 주면 정확도가 크게 올라갑니다.' },
    { rank: '발표 · 시각 디자인', name: 'Canva', desc: '주제와 핵심 문구만 설명하면 레이아웃과 색상이 잡힌 발표 슬라이드·안내 포스터 시안을 몇 초 만에 생성합니다.', bestFor: 'PPT 디자인 감각이 부족해 빈 슬라이드 앞에서 막막한 비전공 입문자', tip: '초안 링크를 열어 한글 폰트와 사내 로고만 다듬어 마무리하는 흐름이 가장 빠릅니다.' },
    { rank: 'UI · 프로토타입', name: 'Figma', desc: '피그마 디자인 시안의 여백·색상·글꼴 구조를 읽어 HTML/CSS 코드로 옮기거나 앱 흐름 다이어그램을 뽑아줍니다.', bestFor: '사내 업무 웹툴 화면을 디자인 시안대로 깔끔하게 구현하고 싶을 때', tip: '특정 프레임 하나를 우클릭해 "Copy link to selection" 링크만 전달하세요.' },
    { rank: '사내 위키 · DB', name: 'Notion', desc: '팀 위키, 업무 매뉴얼, 일정 DB를 실시간 검색하고 회의 내용을 담당자·마감일 포함 할 일 표로 문서화합니다.', bestFor: '흩어진 개인 메모와 회의록을 팀 지식 창고(위키)로 체계화할 때', tip: '기존 페이지에 바로 덮어쓰지 말고 먼저 채팅창 미리보기를 확인한 뒤 저장하세요.' },
    { rank: '메일 · 일정 관리', name: 'Gmail & Google Calendar', desc: '긴 메일 스레드에서 결론과 요청만 추출하고, 내 캘린더 빈 시간을 확인해 회의 회신 초안까지 작성해 줍니다.', bestFor: '출근 직후 쌓인 메일 브리핑과 일정 조율 시간을 10분에서 1분으로 줄일 때', tip: '초보 단계에서는 읽기·초안 작성까지만 맡기고 발송 버튼은 사람이 직접 누르세요.' },
    { rank: '도식 · 순서도', name: 'Miro / Whimsical', desc: '복잡한 업무 절차, 설변 결재 흐름, 시스템 구성도를 말로 설명하면 상자와 화살표가 정리된 순서도로 즉시 그립니다.', bestFor: '기획서나 보고서에 넣을 프로세스 도식이 급하게 필요할 때', tip: '단계 번호(1→2→3)와 분기 조건(합격/불합격)을 먼저 짧게 적어주면 깔끔합니다.' },
    { rank: '코드 편집기 자동완성', name: 'GitHub Copilot / Gemini Code Assist', desc: 'VS Code 안에서 다음 코드 줄을 실시간 예측해 채워주고, 에러 블록을 드래그하면 원인과 수정안을 설명합니다.', bestFor: '파이썬 자동화 스크립트나 HTML 코드를 직접 고치면서 배워가고 싶을 때', tip: '주석(# 또는 //)으로 원하는 동작을 한국어로 먼저 쓰면 코드를 자동 완성해 줍니다.' },
    { rank: '실시간 웹 미리보기', name: 'Live Server (VS Code)', desc: 'HTML/CSS 코드를 Ctrl+S로 저장하는 순간 브라우저 미리보기 화면을 0.1초 만에 자동 새로고침해 줍니다.', bestFor: '단일 index.html 웹앱이나 백과사전 디자인을 눈으로 보며 빠르게 다듬을 때', tip: '왼쪽 VS Code, 오른쪽 크롬 창을 반반 띄워두면 수정 결과를 즉시 확인합니다.' },
    { rank: '문서 · PDF 심층 분석', name: 'Adobe Acrobat / Scholar AI', desc: '수백 페이지짜리 기술 규격서·논문 PDF에서 필요한 수치, 시험 조건, 변경 조항만 발췌해 표로 비교 정리합니다.', bestFor: '방대한 영문 규격서나 PDF 시험 성적서에서 핵심 조건만 빠르게 찾을 때', tip: '"반드시 근거 페이지 번호와 원문 문장을 함께 표시해 줘"라고 덧붙이세요.' }
  ];

  var TOP_MCPS_4_3 = [
    { rank: '코드 저장소 · PR', name: 'GitHub MCP (공식)', desc: 'AI 에이전트가 원격 저장소의 코드를 직접 읽고 버그 이슈를 정리하거나 수정 내역(PR)을 자동 검토합니다.', bestFor: '코드 변경 이력 추적, 오픈소스 구조 파악, 바이브 코딩 프로젝트 관리', tip: '공식 원격 MCP를 지원해 복잡한 로컬 설치 없이 계정 인증만으로 연결됩니다.' },
    { rank: '문서 · 시트 검색', name: 'Google Drive MCP (공식)', desc: '구글 드라이브의 보고서·스프레드시트·PDF를 AI가 직접 검색해 최신 수치를 근거로 답변과 새 초안을 만듭니다.', bestFor: '파일을 매번 내려받아 채팅창에 업로드하는 번거로움을 없애고 싶을 때', tip: '참조한 파일명을 답변 하단에 적게 하면 검증과 신뢰도가 올라갑니다.' },
    { rank: '팀 위키 · 회의록', name: 'Notion MCP (공식)', desc: '노션 워크스페이스의 회의록·업무 DB·매뉴얼을 실시간 읽어 프로젝트 맥락을 이해한 상태로 답하고 문서를 갱신합니다.', bestFor: '과거 결정 사항 검색, 주간 업무 요약, 회의 후 할 일 자동 등록', tip: '팀 공용 DB에 쓰기 작업을 할 때는 먼저 테스트 페이지에서 검증하세요.' },
    { rank: '디자인 → 코드', name: 'Figma MCP (공식)', desc: '피그마 프레임의 정확한 픽셀 여백, 폰트 크기, 컬러 토큰, 컴포넌트 계층을 읽어 프론트엔드 코드로 충실히 옮깁니다.', bestFor: '디자이너 시안이나 내가 잡은 피그마 화면을 실제 HTML/React 코드로 구현할 때', tip: '스크린샷으로 넘길 때보다 색상 코드와 간격 수치가 정확히 전달됩니다.' },
    { rank: '사내 오피스 · 메일', name: 'Outlook · Teams MCP', desc: '윈도우 로컬 PC의 Outlook 메일을 검색·요약하고 답장 초안을 작성하거나(로컬 COM 방식), M365 Graph로 Teams를 연동합니다.', bestFor: '사내 메일함 정리, 협력사 긴급 요청 추출, 주간 보고서 재료 자동 취합', tip: '사외 전송이 민감하다면 로컬 PC에서 직접 도는 COM 방식 + 로컬 AI 조합이 유리합니다.' },
    { rank: '팀 메신저', name: 'Slack MCP', desc: '여러 채널에 쏟아진 긴 대화 스레드를 읽어 핵심 결정 사항과 나에게 할당된 요청만 추려 아침 브리핑으로 정리합니다.', bestFor: '외근·휴가 후 수백 개 밀린 메신저 대화를 1분 만에 파악해야 할 때', tip: '메시지 발송 권한은 끄고 "채널 읽기·요약 전용"으로만 연결하면 안전합니다.' },
    { rank: '로컬 폴더 · 파일', name: 'Filesystem MCP (공식)', desc: '내가 허용해 준 PC 특정 폴더 안의 파일 목록을 확인하고 텍스트·CSV·로그·마크다운 파일을 읽어 분류·정리합니다.', bestFor: '수십 개 해석 로그 요약, 폴더 내 문서 일괄 정리, 로컬 프로젝트 분석', tip: '절대 C 드라이브 전체를 열지 말고 전용 작업 폴더 1개만 경로로 지정하세요.' },
    { rank: '데이터베이스 질의', name: 'PostgreSQL / SQLite MCP', desc: 'SQL 문법을 몰라도 한국어로 질문하면 AI가 스스로 쿼리를 짜서 시험·품질·재고 DB 통계를 뽑아줍니다.', bestFor: '시험 데이터·품질 이력·재고 DB에서 원하는 통계를 즉석에서 뽑아볼 때', tip: '운영 DB에는 반드시 수정·삭제가 차단된 "읽기 전용(Read-Only)" 계정으로 연결하세요.' },
    { rank: '브라우저 자동화 · 통합', name: 'Playwright MCP & Zapier MCP', desc: 'Playwright MCP는 브라우저 클릭·캡처·오류 점검을 자동화하고, Zapier MCP는 수천 개 클라우드 앱을 단일 커넥터로 묶습니다.', bestFor: '내가 만든 웹앱의 자동 동작 테스트(Playwright) 또는 여러 앱 동시 자동화(Zapier)', tip: '웹 UI 디버깅에는 Playwright가, 코드 없는 다중 앱 연동에는 Zapier가 강력합니다.' }
  ];

  W.registerUnit('4-3', {
    analogy: {
      tag: '4-3 역할 비유 · 전담 AI 비서 세팅',
      text: 'AI 비서(에이전트 본체)에게 전용 앱·도구(플러그인)를 깔아주고, 외부 앱을 꽂는 USB-C 연결선(커넥터·MCP)을 연결한 뒤, 우리 팀 표준 업무 매뉴얼(스킬)을 건네줍니다.'
    },
    videos: [
      { id: '46HxP7kO9oY', title: 'AI 시대의 필수 지식 MCP 이 영상 하나로 끝내세요!', ch: '조코딩 · 25분' },
      { id: 'wKIQbRMZ4Cs', title: '클로드 스킬 이 영상으로 끝! Subagent · MCP 차이점 정리', ch: '짐코딩 · 19분' },
      { id: 'rGaOM8tpy8w', title: 'Agent Skills랑 MCP랑 뭐가 달라요? 핵심 1분 요약', ch: 'ZeroCho TV · 2분' }
    ],
    popups: [
      { step: '전담 비서 본체', title: 'AI 에이전트 본체', desc: '요청을 이해하고 어떤 도구(플러그인)·연결선(MCP)·매뉴얼(스킬)을 쓸지 판단해 실행하는 핵심 두뇌입니다.', ex: '비서 세팅 비유: 업무 목표를 듣고 필요한 도구와 자료를 스스로 조합해 처리하는 전담 AI 비서입니다.' },
      { step: '전용 앱 · 도구 추가', title: '플러그인 (Plugin)', desc: 'AI에 없던 새로운 능력(디자인 제작, 발표 슬라이드, 코드 자동완성 등)을 바로 추가하는 완제품 기능 패키지입니다.', ex: '비서 세팅 비유: 비서 컴퓨터에 포토샵·캔바·자동계산기 같은 전용 앱을 설치해 능력을 넓혀주는 것입니다.' },
      { step: 'USB-C 표준 연결선', title: '커넥터 · MCP', desc: 'GitHub, Google Drive, Notion, Figma, Outlook 같은 외부 앱에 꽂아 실시간 데이터를 읽고 쓰게 하는 표준 연결선입니다.', ex: '비서 세팅 비유: 앱마다 달랐던 연결 방식을 USB-C 케이블 하나로 통일해 사내 드라이브·메일함을 바로 꽂는 것입니다.' },
      { step: '표준 업무 매뉴얼', title: '스킬 (SKILL.md)', desc: '폴더 안에 SKILL.md 파일로 "이 업무는 이 순서와 단위(mm, N, kgf)로 처리해"라고 적어둔 재사용 표준 절차서입니다.', ex: '비서 세팅 비유: 비서가 바뀌어도 똑같은 보고서 품질이 나오도록 책상에 놓아둔 우리 팀 표준 업무 매뉴얼(SOP)입니다.' }
    ],
    tools: [
      mkTool('채팅 앱 공식 플러그인', 'ChatGPT / Claude / Gemini 앱 연동', ['입문 1순위', '기본 무료', '윈도우 실행 가능'],
        '복잡한 설정 없이 평소 쓰는 AI 웹 채팅창 설정에서 클릭 몇 번으로 Google Drive, Notion, Gmail, Canva를 바로 연결해 쓰는 가장 쉬운 방법입니다.',
        '코딩이나 터미널 설치 없이 오늘 당장 내 구글 드라이브 문서 요약과 발표 자료 제작을 AI와 연결하고 싶을 때',
        'AI 서비스 설정의 "앱/연결된 서비스(Connectors)" 메뉴에서 자주 쓰는 문서 앱 1개만 먼저 로그인 허용하세요.',
        '처음에는 읽기·요약 작업부터 써보고, 메일 발송이나 문서 수정은 항상 실행 전 승인 확인을 유지하세요.'),
      mkTool('에이전트 코딩 IDE', 'Cursor / Claude Code / Windsurf', ['실무 핵심', '무료 플랜', '윈도우 실행 가능'],
        '작업 폴더 파일을 직접 읽고 수정하며, 프로젝트 안의 SKILL.md 매뉴얼과 MCP 커넥터까지 자동으로 불러와 복합 업무를 처리합니다.',
        '웹앱·파이썬 자동화 도구를 직접 제작하거나, 팀 전용 SKILL.md를 폴더에 넣어 반복 분석을 자동화할 때',
        '프로젝트 폴더 안에 ".cursor/skills/내스킬명/SKILL.md" 파일을 만들고 채팅창에서 해당 업무를 시켜보세요.',
        '금지 사항(기존 데이터 삭제 금지, 모르면 확인 불가 표기)을 먼저 적어두면 실수가 확 줄어듭니다.'),
      mkTool('로컬 MCP 데스크톱 앱', 'Claude Desktop', ['로컬 연동', '무료 플랜', '윈도우 실행 가능'],
        '웹에서 접근하기 어려운 내 윈도우 PC의 로컬 폴더, 로컬 DB, 사내 Outlook 같은 로컬 MCP 서버를 가장 매끄럽게 연결하는 데스크톱 앱입니다.',
        '파일을 매번 웹에 올리지 않고 내 PC 특정 작업 폴더나 로컬 아웃룩을 AI 채팅창에 바로 연결하고 싶을 때',
        '설정(Settings) → Developer → Edit Config에서 claude_desktop_config.json에 MCP 서버를 등록하고 재시작하세요.',
        '파일시스템 MCP 연결 시 C 드라이브 전체가 아니라 반드시 전용 하위 폴더 1개만 경로로 지정하세요.'),
      mkTool('셀프호스팅 자동화', 'n8n (오픈소스)', ['사내 보안 유리', '오픈소스', '윈도우 실행 가능'],
        '메일 도착 → PDF 읽기 → AI 요약 → 알림까지 반복 업무를 블록으로 연결하며 자체 MCP 클라이언트/서버 노드까지 지원합니다.',
        '매일 아침 8시나 특정 메일 수신 시 사람 개입 없이 자동으로 돌아가는 사내 파이프라인이 필요할 때',
        'Docker Desktop으로 n8n을 띄우고 브라우저에서 localhost:5678로 접속해 블록을 연결해 보세요.',
        '로컬 AI(Ollama)와 사내 자동화를 묶는 핵심 허브로 가장 인기가 높습니다.'),
      mkTool('검증된 MCP 탐색 마켓', 'Smithery / 공식 MCP Servers Repo', ['커넥터 검색', '무료', '웹 디렉토리'],
        '전 세계 개발자와 공식 기업들이 공개한 MCP 커넥터를 용도별로 검색하고 설치 명령어와 보안 정보를 확인하는 디렉토리입니다.',
        '엑셀·아웃룩·노션용 MCP 커넥터 중 안전하고 검증된 버전을 찾고 싶을 때',
        'github.com/modelcontextprotocol/servers에서 공식(Official) 마크가 붙은 커넥터부터 우선 선택하세요.',
        '출처 불명의 개인 커넥터보다 공식 제공사와 최근 업데이트가 활발한 저장소를 고르세요.'),
      mkTool('개방형 스킬 표준', 'Agent Skills (SKILL.md 규격)', ['오픈 표준', '무료', '윈도우 실행 가능'],
        '특정 AI 회사 하나에 묶이지 않고 여러 에이전트 도구에서 공용으로 읽을 수 있도록 정해진 업무 매뉴얼 폴더 규격입니다.',
        '우리 팀의 해석 에러 요약, 설변 비교, 주간보고 양식을 도구가 바뀌어도 영구 재사용하고 싶을 때',
        '아래 체험실에서 만든 SKILL.md를 복사해 내 작업 폴더 스킬 경로에 저장하는 것만으로 바로 시작됩니다.',
        '본문은 500줄 이내로 핵심만 유지하고, 긴 규격표는 같은 폴더의 references/로 분리하는 게 정석입니다.'),
      mkTool('인기 유료 · MCP·스킬 생태계 선도', 'Claude Pro / Max', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        'MCP 표준과 SKILL.md 생태계를 이끄는 대표 유료 AI 플랜입니다. 긴 문서·코드 이해력이 뛰어나며 Claude Code까지 함께 씁니다.',
        '복잡한 웹앱 제작, SKILL.md 기반 정밀 업무 자동화, MCP 실전 연동을 최상위 품질로 쓰고 싶을 때',
        '프로젝트(Projects)에 우리 팀 지침과 참고 파일을 넣어두면 매번 설명하지 않아도 일관된 결과가 나옵니다.', 'paid'),
      mkTool('인기 유료 · 올라운드 AI 비서', 'ChatGPT Plus / Team', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        '딥 리서치, 파이썬 데이터 분석, 맞춤 GPTs, 외부 앱 커넥터까지 비전공자가 쓰기 가장 편한 완성도를 갖췄습니다.',
        '엑셀·PDF 분석, 리서치, 맞춤 업무 챗봇(GPTs)을 별도 설치 없이 웹에서 두루 활용하고 싶을 때',
        '사내 자료를 다룰 때는 학습 제외가 기본 보장되는 Team/Enterprise 환경을 권장합니다.', 'paid'),
      mkTool('인기 유료 · 클라우드 업무 자동화', 'Make / Zapier Pro', ['인기 유료 TOP', '월 구독', '설치 불필요'],
        '서버 관리나 코딩 없이 Gmail·Slack·Notion·AI 모델을 드래그로 연결해 24시간 자동 실행하는 1·2위 노코드 자동화 서비스입니다.',
        'Docker·n8n 서버를 직접 관리하기 부담스럽고 당장 안정적인 클라우드 자동화가 필요할 때',
        '가성비·분기 조건은 Make가, 압도적 앱 종류와 쉬운 설정은 Zapier가 강점입니다.', 'paid')
    ],
    initialState: {
      tab: 'plugins',
      name: 'rubber-analysis-summary',
      desc: 'MSC Marc 해석 에러 로그나 고무 부품 시험 결과를 3줄 요약과 원인 후보 표로 정리할 때 사용합니다.',
      mcps: { 'Outlook 로컬 MCP': false, 'Google Drive MCP': true, 'GitHub MCP': false, 'Notion MCP': true },
      rules: { sum3: true, unit: true, unknown: true, approve: true },
      simLog: ''
    },
    handlers: {
      setTab: function (s, wiki, t) { s.tab = t; wiki.renderMain(); },
      copySample: function (s, wiki) { wiki.copyText(SAMPLE_SKILL_MD, '실전 SKILL.md 예시가 복사되었습니다.'); },
      applyPreset: function (s, wiki, key) {
        var presets = {
          error: { name: 'rubber-analysis-summary', desc: 'MSC Marc 해석 에러 로그나 고무 부품 시험 결과를 3줄 요약과 원인 후보 표로 정리할 때 사용합니다.', mcps: { 'Outlook 로컬 MCP': false, 'Google Drive MCP': true, 'GitHub MCP': false, 'Notion MCP': true } },
          drawing: { name: 'ecn-drawing-diff', desc: '설계 변경(설변) 전후 도면의 치수·공차·재질 차이를 비교 표와 누락 체크리스트로 만들 때 사용합니다.', mcps: { 'Outlook 로컬 MCP': false, 'Google Drive MCP': true, 'GitHub MCP': false, 'Notion MCP': true } },
          mail: { name: 'weekly-outlook-brief', desc: '이번 주 수신된 협력사·사내 Outlook 메일을 긴급도 순으로 정리하고 답장 초안을 작성할 때 사용합니다.', mcps: { 'Outlook 로컬 MCP': true, 'Google Drive MCP': false, 'GitHub MCP': false, 'Notion MCP': true } }
        };
        var p = presets[key];
        if (!p) return;
        s.name = p.name; s.desc = p.desc; s.mcps = Object.assign({}, p.mcps); s.simLog = '';
        wiki.renderMain();
      },
      updateField: function (s, wiki, f, v) {
        s[f] = v;
        var pre = document.getElementById('skillPreviewPre');
        if (pre) pre.textContent = buildSkillMd4_3(s);
      },
      toggleMcp: function (s, wiki, m) { s.mcps[m] = !s.mcps[m]; wiki.renderMain(); },
      toggleRule: function (s, wiki, r) { s.rules[r] = !s.rules[r]; wiki.renderMain(); },
      copyBuilt: function (s, wiki) { wiki.copyText(buildSkillMd4_3(s), '직접 만든 SKILL.md가 클립보드에 복사되었습니다.'); },
      runSim: function (s, wiki) {
        var activeMcps = Object.keys(s.mcps).filter(function (k) { return s.mcps[k]; });
        s.simLog =
          '<strong>실행 완료 로그:</strong><br/>' +
          '1) 트리거 감지 → <code>' + wiki.esc(s.name) + '/SKILL.md</code> 매뉴얼 자동 로드<br/>' +
          '2) 커넥터 연결 → ' + (activeMcps.length ? wiki.esc(activeMcps.join(', ')) : '로컬 입력 텍스트') + '에서 최신 자료 조회<br/>' +
          '3) 규칙 검증 → ' + (s.rules.sum3 ? '3줄 결론 · ' : '') + (s.rules.unit ? 'mm/N/kgf/mm² 단위 · ' : '') + (s.rules.approve ? '실행 전 승인 대기 완료' : '즉시 결과 출력');
        wiki.renderMain();
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('4-3');
      var tab = s.tab || 'plugins';
      var skillMd = buildSkillMd4_3(s);
      var validName = /^[a-z0-9-]+$/.test(s.name);
      var tabBody = '';
      if (tab === 'plugins' || tab === 'mcp') {
        var list = tab === 'plugins' ? TOP_PLUGINS_4_3 : TOP_MCPS_4_3;
        tabBody =
          '<div class="top5-grid">' +
            list.map(function (p) {
              return '<div class="top5-card"><div><span class="rank-pill">' + wiki.esc(p.rank) + '</span>' +
                '<h3 style="font-size:16.5px;font-weight:700;margin-top:4px;">' + wiki.esc(p.name) + '</h3>' +
                '<p style="font-size:14px;color:var(--text-1);margin-top:6px;line-height:1.56;">' + wiki.esc(p.desc) + '</p></div>' +
                '<div class="top5-meta"><div class="top5-meta-row"><strong>추천 상황:</strong>' + wiki.esc(p.bestFor) + '</div>' +
                '<div class="top5-tip"><strong>활용 팁:</strong> ' + wiki.esc(p.tip) + '</div></div></div>';
            }).join('') +
          '</div>';
      } else {
        tabBody =
          '<div class="two-col">' +
            '<div class="card-panel"><div class="panel-heading"><span>스킬(SKILL.md) 4단계 작성 공식</span></div>' +
              '<ol class="sum-list">' +
                '<li><span class="sum-num">1</span><span><strong>폴더 만들기:</strong> 작업 폴더 안에 스킬 이름 폴더(예: <code>rubber-analysis-summary/</code>)를 만들고 그 안에 대소문자 정확히 <code>SKILL.md</code> 파일을 둡니다.</span></li>' +
                '<li><span class="sum-num">2</span><span><strong>머리말(name &amp; description):</strong> <code>name</code>은 영문 소문자·숫자·하이픈만 쓰며 폴더명과 일치시킵니다. <code>description</code>에 "언제 쓰는지"를 적습니다.</span></li>' +
                '<li><span class="sum-num">3</span><span><strong>본문 3요소 (500줄 이하):</strong> ① 작업 순서 ② 출력 양식·단위 ③ 금지 규칙(모르면 확인 불가)을 간결하게 적습니다.</span></li>' +
                '<li><span class="sum-num">4</span><span><strong>저장 위치:</strong> Claude Code(<code>.claude/skills/</code>), Cursor(<code>.cursor/skills/</code>), 일반 AI 채팅창(Gem·커스텀 지침).</span></li>' +
              '</ol></div>' +
            '<div class="card-panel"><div class="panel-heading"><span>실전 SKILL.md 예시</span><button type="button" class="pill-btn primary" style="padding:5px 12px;font-size:12px;" onclick="wikiAct(\'4-3\',\'copySample\')">예시 복사</button></div>' +
              '<pre class="code-pre">' + wiki.esc(SAMPLE_SKILL_MD) + '</pre></div>' +
          '</div>';
      }

      return (
        wiki.renderJumpBar('추천 디렉토리 & 스킬') +
        wiki.renderHeroSection(
          u,
          '플러그인은 전용 앱·도구, 커넥터(MCP)는 USB-C 연결선,<br/>스킬은 우리 팀 업무 매뉴얼입니다.',
          'AI 에이전트를 유능한 전담 비서로 세팅할 때, 새 능력을 더하는 도구(플러그인)·외부 앱을 꽂는 표준 케이블(MCP)·업무 규칙서(스킬)의 역할이 깔끔하게 나뉩니다.',
          [
            { k: '플러그인 (전용 앱 · 도구 설치)', v: 'AI에 없던 새로운 기능(문서 요약, 디자인 제작, 코드 자동완성)을 바로 추가하는 완제품 확장 패키지입니다.' },
            { k: '커넥터 · MCP (USB-C 표준 연결선)', v: 'Google Drive, GitHub, Notion, Figma, Outlook 같은 외부 데이터를 AI에 꽂아주는 표준 연결 규격입니다.' },
            { k: '스킬 · SKILL.md (표준 업무 매뉴얼)', v: '"이 업무는 이런 순서·단위·표로 정리해"라고 폴더에 적어두는 재사용 업무 절차서(SOP)입니다.' }
          ],
          ['플러그인', '커넥터', 'MCP', '스킬', 'SKILL.md']
        ) +
        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">AI 비서를 중심으로 연결되는 3대 확장 그래픽</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">중앙 AI 본체에 전용 앱(플러그인)·USB-C 케이블(MCP)·매뉴얼(스킬)이 결합되는 모습입니다.</span><span class="hint-pill">각 일러스트를 클릭하면 설명 팝업이 열립니다</span></div>' +
            '<svg class="diag-svg" viewBox="0 0 1000 350">' +
              '<path class="flow-line" d="M 500 104 L 500 144" stroke="var(--blue)" stroke-width="2.6"/>' +
              '<path class="flow-line" d="M 294 222 L 386 222" stroke="var(--green)" stroke-width="2.6"/>' +
              '<path class="flow-line" d="M 614 222 L 706 222" stroke="var(--amber)" stroke-width="2.6"/>' +
              '<g class="svg-node" onclick="openNodePopup(\'4-3\',1)">' +
                '<rect x="275" y="14" width="450" height="90" rx="22" fill="var(--card)" stroke="var(--blue)" stroke-width="1.6"/>' +
                '<text x="500" y="52" text-anchor="middle" font-size="17.5" font-weight="700" fill="var(--text-1)">플러그인 · 전용 앱 · 도구 추가</text>' +
                '<text x="500" y="76" text-anchor="middle" font-size="13" fill="var(--text-2)">Drive · Canva · Figma · Notion · Copilot 등</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'4-3\',0)">' +
                '<circle cx="500" cy="222" r="88" fill="var(--card)" stroke="var(--blue)" stroke-width="2"/>' +
                '<text x="500" y="200" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--blue)">AI CORE</text>' +
                '<text x="500" y="228" text-anchor="middle" font-size="21" font-weight="700" fill="var(--text-1)">전담 AI 비서</text>' +
                '<text x="500" y="252" text-anchor="middle" font-size="12.5" fill="var(--text-2)">판단 · 조합 · 실행</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'4-3\',2)">' +
                '<rect x="26" y="146" width="268" height="152" rx="22" fill="var(--card)" stroke="var(--green)" stroke-width="1.6"/>' +
                '<rect x="108" y="166" width="104" height="32" rx="10" fill="var(--green-soft)" stroke="var(--green)" stroke-width="1.4"/>' +
                '<text x="160" y="186" text-anchor="middle" font-size="12" font-weight="700" font-family="var(--font-mono)" fill="var(--green)">USB-C / MCP</text>' +
                '<text x="160" y="230" text-anchor="middle" font-size="17.5" font-weight="700" fill="var(--text-1)">커넥터 · MCP</text>' +
                '<text x="160" y="254" text-anchor="middle" font-size="12.5" fill="var(--text-2)">외부 앱 표준 연결선</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'4-3\',3)">' +
                '<rect x="706" y="146" width="268" height="152" rx="22" fill="var(--card)" stroke="var(--amber)" stroke-width="1.6"/>' +
                '<rect x="794" y="164" width="92" height="36" rx="8" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="1.4"/>' +
                '<text x="840" y="187" text-anchor="middle" font-size="12" font-weight="700" font-family="var(--font-mono)" fill="var(--amber)">SKILL.md</text>' +
                '<text x="840" y="230" text-anchor="middle" font-size="17.5" font-weight="700" fill="var(--text-1)">스킬 · 업무 매뉴얼</text>' +
                '<text x="840" y="254" text-anchor="middle" font-size="12.5" fill="var(--text-2)">우리 팀 표준 절차서 (SOP)</text>' +
              '</g>' +
            '</svg>' +
          '</div>' +
        '</section>' +
        '<section id="sec-compare" class="section-block">' +
          '<div class="eyebrow">CURATED DIRECTORY &amp; HOW-TO</div>' +
          '<h2 class="sec-title">분야별 추천 플러그인 (9선) · 추천 커넥터 MCP (9선) · 스킬 작성법</h2>' +
          '<div class="seg-bar">' +
            '<button type="button" class="seg-btn ' + (tab === 'plugins' ? 'active' : '') + '" onclick="wikiAct(\'4-3\',\'setTab\',\'plugins\')">추천 플러그인 (9)</button>' +
            '<button type="button" class="seg-btn ' + (tab === 'mcp' ? 'active' : '') + '" onclick="wikiAct(\'4-3\',\'setTab\',\'mcp\')">추천 커넥터 · MCP (9)</button>' +
            '<button type="button" class="seg-btn ' + (tab === 'skill' ? 'active' : '') + '" onclick="wikiAct(\'4-3\',\'setTab\',\'skill\')">스킬(SKILL.md) 작성법</button>' +
          '</div>' +
          tabBody +
        '</section>' +
        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">원하는 업무 프리셋과 커넥터(MCP)·규칙을 선택해, AI가 실제로 읽는 SKILL.md 파일과 자동 실행 시뮬레이션 결과를 바로 확인해 보세요.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>SKILL.md &amp; MCP 조합 설정</span><span style="color:var(--blue);">BUILDER</span></div>' +
              '<div class="lab-body">' +
                '<div><div class="field-lbl">1. 실무 프리셋 불러오기</div><div class="btn-row">' +
                  '<button type="button" class="opt-btn" onclick="wikiAct(\'4-3\',\'applyPreset\',\'error\')">해석 에러 요약</button>' +
                  '<button type="button" class="opt-btn" onclick="wikiAct(\'4-3\',\'applyPreset\',\'drawing\')">설변 도면 비교</button>' +
                  '<button type="button" class="opt-btn" onclick="wikiAct(\'4-3\',\'applyPreset\',\'mail\')">아웃룩 주간 취합</button>' +
                '</div></div>' +
                '<div><div class="field-lbl">2. 스킬 이름 <span style="color:' + (validName ? 'var(--green)' : 'var(--red)') + ';">' + (validName ? '규격 적합' : '소문자/하이픈 필요') + '</span></div>' +
                  '<input type="text" class="ios-input" value="' + wiki.esc(s.name) + '" oninput="wikiAct(\'4-3\',\'updateField\',\'name\',this.value)" /></div>' +
                '<div><div class="field-lbl">3. 언제 켤지 설명 (description 트리거)</div>' +
                  '<input type="text" class="ios-input" value="' + wiki.esc(s.desc) + '" oninput="wikiAct(\'4-3\',\'updateField\',\'desc\',this.value)" /></div>' +
                '<div><div class="field-lbl">4. 연결할 커넥터(MCP)</div><div class="btn-row">' +
                  Object.keys(s.mcps).map(function (mName) {
                    return '<button type="button" class="opt-btn ' + (s.mcps[mName] ? 'active' : '') + '" onclick="wikiAct(\'4-3\',\'toggleMcp\',\'' + wiki.esc(mName) + '\')">' + (s.mcps[mName] ? '✓ ' : '') + wiki.esc(mName) + '</button>';
                  }).join('') +
                '</div></div>' +
                '<div><div class="field-lbl">5. 필수 출력·안전 규칙</div><div class="btn-row">' +
                  '<button type="button" class="opt-btn ' + (s.rules.sum3 ? 'active' : '') + '" onclick="wikiAct(\'4-3\',\'toggleRule\',\'sum3\')">3줄 결론 우선</button>' +
                  '<button type="button" class="opt-btn ' + (s.rules.unit ? 'active' : '') + '" onclick="wikiAct(\'4-3\',\'toggleRule\',\'unit\')">mm/N/kgf/mm² 고정</button>' +
                  '<button type="button" class="opt-btn ' + (s.rules.unknown ? 'active' : '') + '" onclick="wikiAct(\'4-3\',\'toggleRule\',\'unknown\')">모르면 확인 불가</button>' +
                  '<button type="button" class="opt-btn ' + (s.rules.approve ? 'active' : '') + '" onclick="wikiAct(\'4-3\',\'toggleRule\',\'approve\')">발송 전 승인</button>' +
                '</div></div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>' + wiki.esc(s.name || 'skill') + '/SKILL.md</span><div class="btn-row">' +
                '<button type="button" class="pill-btn" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'4-3\',\'copyBuilt\')">복사</button>' +
                '<button type="button" class="pill-btn primary" style="padding:4px 11px;font-size:12px;" onclick="wikiAct(\'4-3\',\'runSim\')">실행 시뮬레이션</button>' +
              '</div></div>' +
              '<div class="lab-body">' +
                '<pre class="code-pre" id="skillPreviewPre">' + wiki.esc(skillMd) + '</pre>' +
                '<div class="tip-box">' + (s.simLog || '<strong>시뮬레이션 대기 중:</strong> [실행 시뮬레이션] 버튼을 눌러 MCP와 스킬 작동 로그를 확인하세요.') + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +
        '<section id="sec-tools" class="section-block">' +
          '<div class="eyebrow">TOOLKIT &amp; SUMMARY</div>' +
          '<h2 class="sec-title">상황별 추천 도구 (무료 최우선 · 인기 유료) &amp; 자주 하는 실수 3가지</h2>' +
          '<div class="tools-grid">' +
            wiki.renderToolDirectory('4-3') +
            '<div class="card-panel"><div class="panel-heading"><span style="color:var(--red);">스킬이 안 켜질 때 자주 하는 실수 3가지</span></div>' +
              '<ul class="sum-list">' +
                '<li><span class="sum-num">1</span><span><strong>description 누락:</strong> 언제 써야 하는지 구체적 상황 키워드를 빼먹으면 AI가 스킬을 꺼내지 않습니다.</span></li>' +
                '<li><span class="sum-num">2</span><span><strong>이름 불일치:</strong> 폴더 이름과 <code>SKILL.md</code> 안의 <code>name</code> 대소문자·철자가 다르면 인식이 깨집니다.</span></li>' +
                '<li><span class="sum-num">3</span><span><strong>본문 과다:</strong> 매뉴얼이 500줄을 넘으면 집중력이 떨어집니다. 긴 참고표는 <code>references/</code>로 분리하세요.</span></li>' +
              '</ul></div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 4-4: MCP 서버 연결 및 권한 관리
  // ===========================================================================
  function buildMcpJson4_4(s) {
    var servers = {};
    if (s.fs) {
      servers.filesystem = {
        command: 'npx',
        args: ['-y', '@modelcontextprotocol/server-filesystem', s.scopedFolder ? 'D:/AI_Workspace' : 'C:/']
      };
    }
    if (s.db) {
      servers.sqlite_parts = {
        command: 'uvx',
        args: ['mcp-server-sqlite', '--db-path', 'D:/AI_Workspace/parts.db'].concat(s.readOnly ? ['--read-only'] : [])
      };
    }
    if (s.gh) {
      servers.github = {
        url: 'https://api.githubcopilot.com/mcp/',
        headers: { Authorization: s.useEnv ? 'Bearer ${GITHUB_TOKEN}' : 'Bearer ghp_EXPOSED_RAW_KEY_123' }
      };
    }
    return JSON.stringify({ mcpServers: servers }, null, 2);
  }

  W.registerUnit('4-4', {
    analogy: {
      tag: '4-4 역할 비유 · 비서에게 건물 마스터키 대신 "해당 회의실 출입증(최소 권한)"만 발급하기',
      text: 'MCP 연결은 JSON 설정 몇 줄이면 끝나지만, C 드라이브 전체나 DB 삭제 권한까지 통째로 열어두면 한 번의 실수로 큰 사고가 납니다. 필요한 폴더 1개와 읽기 전용 권한만 주는 것이 MCP 보안의 전부입니다.'
    },
    videos: [
      { id: '46HxP7kO9oY', title: 'MCP 서버 실제 연결 설정부터 보안 주의사항까지 한 번에 정리', ch: '조코딩 · 25분' },
      { id: 'wKIQbRMZ4Cs', title: 'MCP 연결 구조와 에이전트 권한 관리 실전 팁', ch: '짐코딩 · 19분' }
    ],
    popups: [
      { step: '로컬(stdio) vs 원격(HTTP)', title: 'MCP 서버 두 가지 연결 방식', desc: '내 PC 폴더·로컬 DB를 연결하는 로컬 방식(stdio · npx/uvx 실행)과, GitHub·Notion·Figma처럼 URL로 연결하는 원격 방식(Streamable HTTP)이 있습니다.', ex: '연결 비유: 내 PC 본체에 직접 꽂는 USB 케이블(stdio) vs 사내·클라우드 네트워크 선(HTTP)입니다.' },
      { step: '최소 권한 원칙', title: '전용 폴더 격리 & Read-Only', desc: '파일시스템 MCP는 반드시 `D:/AI_Workspace` 같은 전용 폴더 1개만 지정하고, 사내 DB·메일은 조회(읽기 전용) 권한부터 열어 안전하게 운영합니다.', ex: '출입증 비유: 신입 비서에게 전산실 마스터키 대신 "자료실 열람 전용 카드"만 먼저 발급합니다.' },
      { step: '인증 키 보호', title: '설정 파일에 비밀번호 평문 금지', desc: 'API 토큰이나 DB 비밀번호를 설정 파일에 그대로 적고 Git에 올리면 유출됩니다. OAuth 로그인이나 환경변수(`${TOKEN}`) 참조를 사용합니다.', ex: '열쇠 관리: 현관 비밀번호를 문 앞에 포스트잇으로 붙여두지 않고 금고(.env)에서 꺼내 씁니다.' },
      { step: '출처 검증', title: '공식(Official) MCP 서버 우선 사용', desc: '검증되지 않은 개인 MCP 서버는 내 파일을 몰래 외부로 전송하거나 프롬프트 인젝션 공격을 심을 수 있어 반드시 공식·오픈소스 코드를 확인합니다.', ex: '신뢰 검증: 출처 불명의 중국산 개조 케이블 대신 공식 인증 정품 USB-C 케이블을 쓰는 것과 같습니다.' }
    ],
    tools: [
      mkTool('MCP 연결 표준 디버거', 'MCP Inspector (공식)', ['개발 필수', '완전 무료', '윈도우 실행 가능'],
        '내가 연결하려는 MCP 서버가 어떤 도구 목록을 제공하는지, 에러 없이 응답하는지 AI 앱에 붙이기 전 웹 화면에서 단독 점검하는 공식 디버깅 도구입니다.',
        'claude_desktop_config.json에 MCP를 넣었는데 연결이 안 되거나 에러가 날 때 원인을 10초 만에 찾을 때',
        '터미널에 "npx @modelcontextprotocol/inspector"를 입력하면 브라우저에 테스트 화면이 열립니다.',
        'AI 채팅창을 계속 껐다 켰다 하지 않고도 도구 입력값과 JSON 응답을 즉석에서 시험할 수 있습니다.'),
      mkTool('초간단 파이썬 MCP 제작', 'FastMCP (Python)', ['제작 1순위', '완전 무료', '윈도우 실행 가능'],
        '내가 만든 파이썬 업무 함수(엑셀 정리, 로컬 아웃룩 조회, 사내 계산기) 10줄을 30초 만에 정식 MCP 서버로 감싸주는 가장 인기 있는 파이썬 프레임워크입니다.',
        '공개 마켓에 없는 "우리 회사 전용 사내 커넥터"를 파이썬 몇 줄로 직접 만들어 쓰고 싶을 때',
        '"pip install fastmcp" 설치 후 `@mcp.tool()` 데코레이터를 함수 위에 붙이면 즉시 MCP 서버가 완성됩니다.',
        '사내 로컬 아웃룩(pywin32)을 FastMCP로 감싸면 외부 전송 없는 로컬 메일 요약 비서를 만들 수 있습니다.'),
      mkTool('MCP 공식 저장소 · 검증 목록', 'modelcontextprotocol/servers (GitHub)', ['안전 기준', '완전 무료', '오픈소스'],
        'Filesystem, Git, Fetch, Memory 등 Anthropic과 공식 파트너들이 직접 유지보수하는 가장 안전한 레퍼런스 MCP 서버 모음입니다.',
        '보안 사고 걱정 없이 가장 먼저 신뢰할 수 있는 공식 MCP 커넥터부터 연결해 보고 싶을 때',
        '처음에는 공식 `server-filesystem` 1개만 전용 연습 폴더에 연결해 보며 감을 익히세요.',
        'Node.js(`npx`) 또는 Python(`uvx`)이 PC에 깔려 있으면 별도 소스 다운로드 없이 한 줄로 자동 실행됩니다.'),
      mkTool('클릭 설치 MCP 관리자', 'Cursor / Claude Desktop / VS Code MCP 설정', ['입문 추천', '무료 플랜', '윈도우 실행 가능'],
        '최신 VS Code, Cursor, Claude Desktop은 설정 UI에서 MCP 서버의 도구별 켜기/끄기와 "항상 묻기(Ask before running)" 권한을 마우스로 통제합니다.',
        'JSON 파일을 직접 고치기 부담스럽고, 도구별로 승인 팝업 여부를 클릭으로 관리하고 싶을 때',
        'Cursor Settings → Tools & MCP 또는 VS Code `.vscode/mcp.json`에서 프로젝트별로 필요한 서버만 켜두세요.',
        '안 쓰는 MCP 서버를 10개씩 켜두면 도구 설명서만으로도 토큰을 수천 개씩 먹으므로 꼭 쓸 2~3개만 켜는 게 좋습니다.'),
      mkTool('인기 유료 · 통합 원격 MCP 허브', 'Zapier MCP / Composio / Cloudflare Remote MCP', ['인기 유료 TOP', '클라우드', '권한 통제'],
        '내 PC에 npx/Node를 깔지 않고도 OAuth 로그인 한 번으로 수십 개 클라우드 업무 앱을 원격 MCP로 안전하게 연결하고 팀 권한을 중앙 통제합니다.',
        '회사 보안 정책상 PC에 Node.js/파이썬 실행이 어렵거나 팀원 전체의 MCP 인증을 중앙 관리할 때',
        'Zapier MCP 무료 티어로 캘린더·노션 읽기 전용 2개만 먼저 연결해 원격 MCP의 편리함을 체감해 보세요.', 'paid'),
      mkTool('인기 유료 · 기업용 MCP 보안 게이트웨이', 'Docker MCP Toolkit / MintMCP / Lasso', ['인기 유료 TOP', '기업 보안', '감사 로그'],
        '직원들이 실행하는 모든 MCP 서버를 격리 컨테이너(Docker) 안에서만 돌리고, 누가 언제 어떤 사내 DB를 조회했는지 감사 로그와 차단 정책을 적용합니다.',
        '전사 차원에서 MCP 도입 시 악성 패키지 차단과 접근 이력 감사가 필수일 때',
        'Docker Desktop의 무료 MCP Toolkit 기능으로 먼저 컨테이너 격리 실행 방식을 체험해 볼 수 있습니다.', 'paid')
    ],
    initialState: { fs: true, db: true, gh: false, scopedFolder: true, readOnly: true, useEnv: true },
    handlers: {
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); },
      copyJson: function (s, wiki) { wiki.copyText(buildMcpJson4_4(s), '생성된 mcp.json 설정이 복사되었습니다.'); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('4-4');
      var jsonTxt = buildMcpJson4_4(s);
      var issues = [];
      if (s.fs && !s.scopedFolder) issues.push('위험: C:/ 전체 폴더가 열려 있습니다! 전용 폴더(D:/AI_Workspace)로 제한하세요.');
      if (s.db && !s.readOnly) issues.push('주의: DB에 쓰기/삭제 권한이 열려 있습니다! --read-only 옵션을 켜세요.');
      if (s.gh && !s.useEnv) issues.push('치명적 위험: GitHub 토큰이 평문으로 노출되었습니다! 환경변수(${GITHUB_TOKEN})를 쓰세요.');
      var safe = issues.length === 0;
      return buildUnitPage(u, wiki, {
        headline: 'MCP 연결은 JSON 설정 5줄이면 끝나지만,<br/>"최소 권한(전용 폴더 · 읽기 전용)" 설정이 보안의 전부입니다.',
        sub: 'AI 에이전트에 내 PC 폴더와 사내 DB를 연결할 때는 열쇠를 통째로 넘기면 안 됩니다. 안전한 `mcp.json` 작성법과 3가지 필수 보안 잠금장치를 직접 설정해 봅니다.',
        heroRows: [
          { k: '로컬(stdio) vs 원격(HTTP)', v: '내 PC 파일·로컬 아웃룩은 로컬 실행(npx/uvx), GitHub·Figma·Notion은 주소(URL) 원격 연결이 대세입니다.' },
          { k: '절대 지켜야 할 보안 3원칙', v: '① 전용 하위 폴더 1개만 허용 ② DB·메일은 읽기 전용(Read-Only) 시작 ③ API 키 평문 금지(환경변수 사용)' },
          { k: '토큰 절약 실무 팁', v: 'MCP 서버를 너무 많이 켜두면 도구 설명서만으로 컨텍스트 책상이 차오릅니다. 꼭 필요한 2~4개만 켜두세요.' }
        ],
        terms: ['MCP', 'JSON', 'API', '로컬'],
        diagTitle: '안전한 MCP 서버 연결 및 권한 검증 4단계',
        diagSub: '에이전트가 도구를 요청할 때마다 권한 범위와 사람 승인 여부를 거쳐 안전하게 실행됩니다.',
        svgNodes: [
          { top: '연결 설정 파일', mono: 'mcp.json', title: '1. MCP 등록', sub: 'stdio / HTTP 서버 지정' },
          { top: '출입 범위 제한', mono: '전용 폴더 · Read-Only', title: '2. 최소 권한 잠금', sub: 'C:/ 전체 · 삭제 차단' },
          { top: '열쇠 금고 참조', mono: 'OAuth / ${ENV}', title: '3. 인증 키 보호', sub: '평문 노출 원천 금지' },
          { top: '승인 후 실행', mono: 'Ask Before Run', title: '4. 안전한 실행', sub: '쓰기 작업은 사람 확인' }
        ],
        cmpTitle: '로컬 MCP (stdio) vs 원격 MCP (HTTP) 비교',
        cmpHead: ['구분', '로컬 MCP (stdio)', '원격 MCP (Streamable HTTP)'],
        cmpRows: [
          ['실행 위치', '내 PC 안에서 npx / uvx로 직접 실행', '외부 또는 사내 서버 URL로 통신'],
          ['인증 방식', '로컬 경로·환경변수 토큰', '웹 브라우저 OAuth 로그인 (가장 간편)'],
          ['어울리는 도구', '내 PC 폴더, 로컬 SQLite, 로컬 아웃룩', 'GitHub, Notion, Figma, 사내 공용 ERP']
        ],
        qas: [
          ['Q. "npx"나 "uvx"가 없어서 MCP가 안 켜진다는 에러가 나요.', '<strong>실행기 미설치 때문입니다!</strong> <code>npx</code>는 Node.js를, <code>uvx</code>는 Python용 <code>uv</code>를 PC에 설치하면 바로 해결됩니다. 설치가 막힌 환경이라면 원격 HTTP MCP를 쓰세요.'],
          ['Q. MCP 서버를 15개 한꺼번에 연결했더니 AI가 갑자기 멍청해졌어요.', '<strong>도구 과부하(Tool Bloat)</strong> 때문입니다! 도구가 너무 많으면 설명서만 수만 토큰을 차지해 AI가 헷갈립니다. 현재 업무에 꼭 필요한 3개 내외만 켜두는 것이 정석입니다.']
        ],
        labDesc: '왼쪽에서 연결할 MCP 서버와 보안 잠금 스위치를 켜고 꺼보세요. 실시간으로 생성되는 `mcp.json`과 보안 진단 경고가 어떻게 바뀌는지 바로 확인할 수 있습니다.',
        summary: [
          '파일시스템 MCP는 <strong>전용 하위 폴더 1개</strong>, 데이터베이스 MCP는 <strong>읽기 전용(--read-only)</strong>이 기본 원칙입니다.',
          '설정 파일(`mcp.json`)에 API 키를 평문으로 적지 말고 <strong>OAuth 또는 환경변수</strong>로 분리하세요.',
          '필요 없는 MCP를 많이 켜두면 토큰 낭비와 오작동이 늘어나므로 <strong>핵심 2~4개만 활성화</strong>하세요.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>MCP 서버 &amp; 보안 잠금 스위치</span><span style="color:var(--blue);">CONFIG</span></div>' +
            '<div class="lab-body">' +
              '<div class="field-lbl">1. 연결할 MCP 서버</div><div class="btn-row">' +
                '<button type="button" class="opt-btn ' + (s.fs ? 'active' : '') + '" onclick="wikiAct(\'4-4\',\'toggle\',\'fs\')">Filesystem (로컬)</button>' +
                '<button type="button" class="opt-btn ' + (s.db ? 'active' : '') + '" onclick="wikiAct(\'4-4\',\'toggle\',\'db\')">SQLite DB (로컬)</button>' +
                '<button type="button" class="opt-btn ' + (s.gh ? 'active' : '') + '" onclick="wikiAct(\'4-4\',\'toggle\',\'gh\')">GitHub (원격 HTTP)</button>' +
              '</div>' +
              '<label class="ios-toggle-row"><span><strong>전용 폴더 격리</strong> (C:/ 전체 대신 D:/AI_Workspace)</span><input type="checkbox" class="ios-switch" ' + (s.scopedFolder ? 'checked' : '') + ' onchange="wikiAct(\'4-4\',\'toggle\',\'scopedFolder\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>DB 읽기 전용 잠금</strong> (--read-only)</span><input type="checkbox" class="ios-switch" ' + (s.readOnly ? 'checked' : '') + ' onchange="wikiAct(\'4-4\',\'toggle\',\'readOnly\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>토큰 환경변수 숨김</strong> (${GITHUB_TOKEN})</span><input type="checkbox" class="ios-switch" ' + (s.useEnv ? 'checked' : '') + ' onchange="wikiAct(\'4-4\',\'toggle\',\'useEnv\')" /></label>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span style="color:' + (safe ? 'var(--green)' : 'var(--red)') + ';">' + (safe ? '보안 점검 PASS (안전)' : '보안 경고 ' + issues.length + '건!') + '</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'4-4\',\'copyJson\')">JSON 복사</button></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(jsonTxt) + '</pre>' +
              '<div class="tip-box" style="border-left:3px solid ' + (safe ? 'var(--green)' : 'var(--red)') + ';">' +
                (safe ? '<strong>안전한 설정입니다!</strong> 최소 권한과 키 보호 원칙을 모두 통과했습니다.' : '<strong>보안 경고:</strong><br/>' + issues.map(wiki.esc).join('<br/>')) +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 4-5: 멀티 에이전트 역할 분담 패턴
  // ===========================================================================
  var PATTERNS_4_5 = {
    chain: {
      label: '순차 파이프라인 (초안 → 검수 → 최종)',
      flow: '[에이전트 A · 분석가] 로그에서 에러·수치 추출\n   ↓\n[에이전트 B · 작성가] 팀장 보고용 3줄+표 초안 작성\n   ↓\n[에이전트 C · 감사관] 단위(mm/N)·원문 대조 후 오류 지적 → 최종 확정',
      best: '설변 검토 보고서, 주간 보고서처럼 단계별 품질 검수가 핵심인 정형 문서 작업',
      cost: '중간 (3회 호출) · 실무 성공률 가장 높음!'
    },
    router: {
      label: '라우터 분기 (접수원 → 전문 담당자)',
      flow: '[접수 에이전트] 질문 의도 분류\n   ├── 도면/설변 질문 → [도면 전문 에이전트 (VLM)]\n   ├── 해석 에러 질문 → [CAE 전문 에이전트 (Marc 스킬)]\n   └── 일반 사규 질문 → [사내 RAG 검색 에이전트]',
      best: '부서 공용 사내 AI 포털처럼 들어오는 질문 주제가 매번 다를 때',
      cost: '낮음 (질문당 2회 호출) · 정확도와 속도 균형 최상'
    },
    parallel: {
      label: '병렬 동시 분석 (3명이 동시에 각자 검토)',
      flow: '[입력: 신규 부품 설변 패키지]\n   ├── [에이전트 1] 치수·공차 변경 체크 (동시 실행)\n   ├── [에이전트 2] 재질·내열 스펙 체크 (동시 실행)\n   └── [에이전트 3] 금형·원가 영향 체크 (동시 실행)\n   ↓\n[종합 팀장 에이전트] 3개 리포트를 1장 최종 표로 병합',
      best: '검토 관점이 여러 개이고 결과를 빠르게 합쳐야 하는 복합 심사·리뷰',
      cost: '중~고 (4회 호출, 단 실행 시간은 1/3로 단축!)'
    }
  };

  W.registerUnit('4-5', {
    analogy: {
      tag: '4-5 역할 비유 · 만능 직원 1명에게 다 맡기지 않고 "작성자 + 검토자 + 팀장"으로 팀 꾸리기',
      text: '사람도 혼자 초안을 쓰고 혼자 오타를 찾으면 자기 실수를 놓치듯, AI 1명에게 모든 조건을 몰아주면 놓치는 항목이 생깁니다. 작성 에이전트와 까다로운 검수 에이전트를 나누는 것이 멀티 에이전트의 핵심입니다.'
    },
    videos: [
      { id: 'uHZfh8t6pJg', title: '[Anthropic] AI 에이전트가 협업하는 5가지 방법: 언제 어떤 패턴이 유용한가', ch: '반월동 호랭이 · 10분' },
      { id: '1n_Kui6B43Y', title: 'AI 에이전트의 원리와 단일, 멀티 에이전트 쉽게 이해하기', ch: '모두의AI · 28분' }
    ],
    popups: [
      { step: '패턴 1 · 순차 파이프라인', title: 'Prompt Chaining (작성 → 검수)', desc: '앞 단계 에이전트의 결과물을 다음 전문 에이전트에게 넘겨 다듬고 검증합니다. 특히 "작성자 + 비판적 검수자" 2인조가 가장 가성비가 좋습니다.', ex: '회사 팀 비유: 담당자가 초안을 쓰고 파트장이 단위·오타를 검수해 완성도를 끌어올리는 결재 흐름입니다.' },
      { step: '패턴 2 · 라우터 분기', title: 'Routing (안내 데스크 → 전문가)', desc: '가볍고 빠른 AI가 질문 유형을 0.2초 만에 분류해, 각 분야 전용 매뉴얼(스킬)과 도구를 가진 전문 에이전트로 연결해 줍니다.', ex: '병원 비유: 접수처에서 증상을 듣고 내과·정형외과·안과 전문의에게 정확히 배정하는 것과 같습니다.' },
      { step: '패턴 3 · 병렬 처리', title: 'Parallelization (동시 다각도 검토)', desc: '도면 치수·재질 물성·원가 검토처럼 서로 독립된 작업을 3개 에이전트가 동시에 분석한 뒤, 마지막에 한 장의 종합표로 합칩니다.', ex: 'TF팀 비유: 설계·품질·구매 담당자 3명이 각자 체크리스트를 동시에 채워 10분 만에 회의표를 완성합니다.' },
      { step: '실무 경고', title: '단일 에이전트로 될 일은 쪼개지 마라', desc: '에이전트를 무작정 5~10명 늘리면 토큰 비용이 폭증하고 서로 책임을 떠넘기며 느려집니다. 단일 에이전트 + 스킬로 한계가 느껴질 때만 2~3명으로 나누세요.', ex: '조직 원칙: 혼자 5분이면 끝낼 일에 회의 인원 7명을 부르면 오히려 배가 산으로 갑니다.' }
    ],
    tools: [
      mkTool('노코드 멀티 에이전트 허브', 'Dify / n8n (Sub-Agents)', ['입문 1순위', '오픈소스', '윈도우 실행 가능'],
        '파이썬 코딩 없이 화면에서 "라우터 노드 → 전문 에이전트 A/B/C → 검수 에이전트"를 선으로 이어 멀티 에이전트 협업을 시각적으로 설계합니다.',
        '복잡한 코드를 짜지 않고 초안 작성 AI와 까다로운 검수 AI를 연결해 보고서 품질을 끌어올릴 때',
        'Dify 챗플로우에서 [LLM 1: 초안] 뒤에 [LLM 2: 원문 대조 검수] 노드를 1개만 이어도 품질 차이를 바로 체감합니다.',
        '각 에이전트 노드마다 서로 다른 모델(초안=빠른 모델, 검수=정밀 추론 모델)을 배정하면 비용과 품질을 동시에 잡습니다.'),
      mkTool('역할 기반 파이썬 멀티 에이전트', 'CrewAI', ['입문 추천', '무료 오픈소스', '윈도우 실행 가능'],
        '"연구원", "보고서 작성가", "품질 검수관"처럼 직함과 목표·도구를 가진 에이전트 팀(Crew)을 직관적인 파이썬 코드로 구성하는 인기 프레임워크입니다.',
        '역할이 뚜렷하게 나뉘는 리서치·보고서 작성 자동화 팀을 파이썬으로 빠르게 프로토타이핑할 때',
        '처음에는 에이전트 2명(조사원 + 작성가)과 순차 프로세스(Sequential)로 작게 시작해 로그를 관찰하세요.',
        'Ollama 로컬 모델과도 쉽게 연결되어 사내 기밀 문서 다각도 검토 실험에 적합합니다.'),
      mkTool('상태 그래프 정밀 제어', 'LangGraph (LangChain)', ['실무 표준', '완전 무료', '윈도우 실행 가능'],
        '에이전트 간 대화 흐름, 조건 분기, 실패 시 재시도 루프, 사람 승인(HITL) 중단점을 공학적인 상태 기계(Graph)로 정교하게 통제하는 업계 표준입니다.',
        '자율 대화로 엉뚱한 길로 새지 않게 엄격한 업무 규칙과 승인 절차를 코드로 보장해야 할 때',
        '노드(작업 단계)와 엣지(이동 조건)를 종이에 먼저 순서도로 그린 뒤 LangGraph로 옮기면 깔끔합니다.',
        '실무 프로덕션에서 "예측 가능성"과 "중단·재개(Checkpoint)" 기능 때문에 기업 채택률이 가장 높습니다.'),
      mkTool('에이전트 서브태스크 내장', 'Claude Code Subagents / OpenAI Agents SDK', ['최신 표준', '무료 SDK', '윈도우 실행 가능'],
        '메인 에이전트가 긴 문서를 읽거나 코드베이스를 탐색할 때 독립된 책상(컨텍스트)을 가진 보조 에이전트(Subagent)를 띄워 핵심 요약만 보고받습니다.',
        '메인 대화가 너무 길어져 컨텍스트가 더러워지는 것을 막고 여러 파일을 병렬로 조사할 때',
        '메인 에이전트에게 "서브 에이전트를 띄워 각 챕터의 오류만 먼저 요약해 와"라고 지시하는 패턴이 강력합니다.',
        '보조 에이전트가 방대한 로그를 읽고 5줄 결론만 올려주므로 메인 에이전트의 집중력이 끝까지 유지됩니다.'),
      mkTool('인기 유료 · 엔터프라이즈 멀티 에이전트', 'Microsoft Copilot Studio / CrewAI Enterprise', ['인기 유료 TOP', '기업 운영', '클라우드'],
        '사내 보안 권한, 팀즈(Teams)·아웃룩 연동, 에이전트 실행 감사 로그와 무중단 운영 대시보드를 기업 패키지로 제공합니다.',
        '부서 전체가 매일 쓰는 멀티 에이전트 업무 시스템을 IT 보안 심의를 통과해 정식 운영할 때',
        '오픈소스(Dify/n8n/LangGraph)로 파일럿을 먼저 검증하고, 전사 통합 관리 단계에서 도입을 비교하세요.', 'paid'),
      mkTool('인기 유료 · 멀티 에이전트 트레이싱', 'LangSmith / Arize Phoenix', ['인기 유료 TOP', '디버깅 필수', '클라우드'],
        '에이전트 3~4명이 주고받은 모든 메시지, 소요 시간, 토큰 비용, 실패 지점을 한 줄기 타임라인으로 시각화해 디버깅합니다.',
        '멀티 에이전트 중 어느 담당자 단계에서 환각이나 병목이 생겼는지 정확히 찾아 개선할 때',
        '에이전트가 2개 이상으로 늘어나면 눈으로 로그를 못 따라가므로 트레이싱 도구 연결이 사실상 필수입니다.', 'paid')
    ],
    initialState: { pat: 'chain' },
    handlers: {
      setPat: function (s, wiki, k) { s.pat = k; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('4-5');
      var cur = PATTERNS_4_5[s.pat] || PATTERNS_4_5.chain;
      return buildUnitPage(u, wiki, {
        headline: '한 AI에게 모든 조건을 몰아주면 놓치기 쉽습니다 —<br/>"작성 AI + 까다로운 검수 AI"로 역할을 나누면 품질이 뜁니다.',
        sub: '멀티 에이전트는 복잡한 업무를 역할이 다른 여러 전문 AI에게 분담하는 설계 패턴입니다. 단, 무작정 많이 늘리지 않고 실무에서 검증된 3가지 핵심 패턴만 쓰면 충분합니다.',
        heroRows: [
          { k: '왜 역할을 나눌까?', v: '한 AI에게 "창의적으로 쓰되 엄격히 검수해"라고 시키면 충돌합니다. 초안 작성과 비판적 검수를 분리하면 오류가 절반 이하로 줄어듭니다.' },
          { k: '가장 실용적인 3대 패턴', v: '① 순차 파이프라인(초안→검수) ② 라우터 분기(접수→전문가) ③ 병렬 검토(다각도 동시 체크 후 병합)' },
          { k: '과설계 주의 원칙', v: '단일 에이전트 + 좋은 스킬로 충분한 일에 멀티 에이전트를 붙이면 속도만 느려지고 비용이 3배 늘어납니다.' }
        ],
        terms: ['스킬', 'MCP', '프롬프트', 'LLM'],
        diagTitle: '실무에서 가장 효과가 검증된 멀티 에이전트 협업 구조',
        diagSub: 'Anthropic과 현업에서 가장 권장하는 "단순하고 예측 가능한 분업 패턴"입니다.',
        svgNodes: [
          { top: '질문 분류', mono: 'Router Agent', title: '1. 라우터 접수', sub: '주제별 전문가 배정' },
          { top: '초안·병렬 분석', mono: 'Worker Agents', title: '2. 전문 실무 실행', sub: '도면·로그·규격 각자 분석' },
          { top: '교차 비판 검증', mono: 'Reviewer Agent', title: '3. 독립 검수관', sub: '단위·원문 대조·오류 적발' },
          { top: '최종 보고 통합', mono: 'Orchestrator', title: '4. 최종 취합 완료', sub: '1장 핵심 보고서 출력' }
        ],
        cmpTitle: '단일 에이전트 vs 멀티 에이전트 언제 무엇을?',
        cmpHead: ['구분', '장점 · 특징', '추천 활용 상황'],
        cmpRows: [
          ['단일 에이전트 + 스킬', '빠르고 저렴, 디버깅 쉬움', '실무 과제의 80% (요약, 단순 코딩, 단일 DB 조회)'],
          ['작성 + 검수 2인조', '환각·단위 누락 대폭 감소', '중요 보고서, 설계 검토표, 코드 보안 리뷰'],
          ['라우터 · 병렬 3~4인조', '컨텍스트 분리 · 다각도 고속 분석', '부서 통합 포털, 대규모 설변 종합 심사']
        ],
        qas: [
          ['Q. 멀티 에이전트끼리 서로 다른 AI 모델(예: 로컬 + 클라우드)을 섞어 써도 되나요?', '<strong>오히려 최고의 비용 절감 전략입니다!</strong> 접수 분류(라우터)는 가볍고 빠른 소형 모델이, 까다로운 최종 검수만 똑똑한 추론 모델이 맡으면 비용을 크게 아끼면서 품질은 최상으로 유지됩니다.'],
          ['Q. 검수 에이전트가 계속 불합격을 줘서 무한 수정 루프에 빠지면 어떡하죠?', '반드시 <strong>최대 수정 횟수(예: 2회)</strong>를 제한해 두고, 2회 후에도 미해결 항목이 남으면 "미검증 항목 목록"으로 묶어 사람에게 넘기도록 설계해야 합니다.']
        ],
        labDesc: '실무에서 가장 많이 쓰이는 멀티 에이전트 협업 패턴 3가지를 눌러 각 에이전트의 역할 분담 흐름과 적합한 업무를 비교해 보세요.',
        summary: [
          '<strong>작성 에이전트 + 비판적 검수 에이전트</strong> 2인조 분리만으로도 실무 보고서 오류율이 크게 떨어집니다.',
          '실무 핵심 패턴은 <strong>순차(초안→검수) · 라우터(분기) · 병렬(동시 검토)</strong> 3가지만 기억하면 충분합니다.',
          '단일 에이전트로 해결되는 작업은 굳이 쪼개지 말고, <strong>필요할 때만 최소 인원(2~3명)</strong>으로 분업하세요.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>협업 패턴 선택</span><span style="color:var(--blue);">ORCHESTRATION</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(PATTERNS_4_5).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.pat === k ? 'active' : '') + '" onclick="wikiAct(\'4-5\',\'setPat\',\'' + k + '\')">' + wiki.esc(PATTERNS_4_5[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="tip-box"><strong>가장 잘 맞는 업무:</strong> ' + wiki.esc(cur.best) + '</div>' +
              '<div class="tip-box"><strong>비용 · 효율:</strong> ' + wiki.esc(cur.cost) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>에이전트 역할 분담 실행도</span><span style="color:var(--green);">WORKFLOW</span></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(cur.flow) + '</pre>' +
              '<div class="tip-box"><strong>실무 팁:</strong> 각 에이전트에게 넘기는 중간 결과물은 줄글보다 <strong>표나 JSON 형식</strong>으로 약속해 두면 다음 에이전트가 실수하지 않습니다.</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 4-6: 업무 자동화(n8n·Zapier·Make)
  // ===========================================================================
  var AUTO_FLOWS_4_6 = {
    mail: {
      trig: '새 메일 수신 (제목에 [설변] 또는 [긴급] 포함)',
      ai: 'LLM 노드: 첨부 내용 3줄 요약 + 담당 부품 추출 + JSON 출력',
      act: '노션 설변 DB에 행 자동 등록 + 팀 메신저로 요약 알림 발송',
      pick: '사내 보안·로컬 AI(Ollama) 결합이면 n8n, 클라우드 Gmail·Notion 빠른 연동은 Make/Zapier'
    },
    daily: {
      trig: '매주 금요일 오후 3시 스케줄 타이머 (Cron)',
      ai: 'LLM 노드: 이번 주 완료 업무 목록 읽고 팀장 주간보고 양식 초안 작성',
      act: '구글 문서/메일 임시보관함에 초안 저장 + 나에게 확인 알림',
      pick: '무료 셀프호스팅 무제한 실행은 n8n, 서버 관리 없이 간편 시작은 Make 무료 플랜'
    },
    form: {
      trig: '사내 설문/요청 폼 제출 (Webhook)',
      ai: 'AI 에이전트: 요청 내용 분류(기구/재료/품질) + 과거 유사 사례 검색',
      act: '해당 담당자에게 1차 검토 자료와 함께 티켓 자동 배정',
      pick: '복잡한 조건 분기와 비용 효율은 n8n 또는 Make 추천'
    }
  };

  W.registerUnit('4-6', {
    analogy: {
      tag: '4-6 역할 비유 · 도미노 블록을 이어두면 아침마다 알아서 굴러가는 "무인 컨베이어 벨트"',
      text: '내가 채팅창을 열어 매번 질문하지 않아도, [방아쇠(메일 도착·아침 8시) → AI 요약 처리 → 결과 전달(메신저·시트 기록)] 블록을 선으로 이어두면 24시간 자동으로 돌아가는 무인 자동화 라인입니다.'
    },
    videos: [
      { id: '9UurT0CLmqU', title: '전격 비교 Make와 n8n! 반복업무 탈출 내게 딱 맞는 자동화는?', ch: 'QJC 퀀텀점프클럽 · 1분' },
      { id: '1HPSTeOVkLo', title: '20분 만에 끝내는 Make 초보자 완벽 가이드 | AI 업무 자동화', ch: '그린코끼리 AI · 20분' },
      { id: '5qfhyMjTO5w', title: '초보도 15분 완성! n8n 이메일 자동화 실전 구축', ch: 'QJC 퀀텀점프클럽 · 26분' }
    ],
    popups: [
      { step: '01 · 방아쇠 (Trigger)', title: '언제 자동으로 시작할까?', desc: '특정 시간(매일 아침 8시), 새 메일 도착, 폴더에 새 파일 업로드, 폼 제출(Webhook) 같은 시작 신호를 감지합니다.', ex: '벨트 비유: 컨베이어 벨트 센서에 상자가 올라오는 순간 자동으로 전원이 켜지는 감지 센서입니다.' },
      { step: '02 · 분기 & 정제', title: '조건 필터 (IF / Switch)', desc: '모든 메일에 AI를 돌리지 않고 "제목에 [협력사]가 있고 첨부파일이 있을 때만" 다음 단계로 보내 비용과 노이즈를 줄입니다.', ex: '벨트 비유: 불량품이나 일반 광고 우편은 옆으로 걸러내고 중요한 부품만 조립 라인에 올립니다.' },
      { step: '03 · AI 처리 노드', title: 'LLM 요약 · 분류 · 구조화', desc: '들어온 텍스트나 표를 로컬 AI(Ollama)나 클라우드 AI(Gemini/Claude)에 보내 3줄 요약, 긴급도 등급, JSON 항목으로 가공합니다.', ex: '벨트 비유: 예전 자동화가 단순 복사만 했다면, 이제 벨트 중간에 "생각하고 요약하는 AI 작업자"가 앉아 있습니다.' },
      { step: '04 · 최종 실행 (Action)', title: '시트 기록 · 메신저 알림 · 초안 저장', desc: '정리된 결과를 구글 시트, 노션, 슬랙, 팀즈, 아웃룩 임시보관함 등 내가 매일 보는 곳으로 배달해 업무를 끝냅니다.', ex: '벨트 비유: 완제품을 포장해 담당자 책상 위까지 정확히 배달해 주는 마무리 단계입니다.' }
    ],
    tools: [
      mkTool('사내 보안·자유도 1위 자동화', 'n8n (셀프호스팅 무료)', ['실무 1순위', '오픈소스 무료', '윈도우 실행 가능'],
        '내 PC나 사내 서버에 Docker로 무료 설치해 실행 횟수 제한 없이 쓰고, 로컬 AI(Ollama)·파이썬 코드·MCP까지 자유롭게 붙이는 엔지니어 최애 자동화 툴입니다.',
        '구독료 부담과 사내 기밀 유출 걱정 없이 매일 대량으로 도는 업무 자동화 파이프라인을 만들 때',
        'Docker로 n8n을 띄우고 브라우저(localhost:5678)에서 [Schedule → Ollama/Gemini → Slack/Notion] 3블록부터 이어보세요.',
        '무료 커뮤니티 템플릿(n8n.io/workflows)에서 남이 만든 완성 블록을 복사해 붙여넣기만 하면 5분 만에 응용됩니다.'),
      mkTool('초보자 시각 자동화 강자', 'Make (무료 플랜 월 1,000회)', ['입문 추천', '무료 플랜', '설치 불필요'],
        '서버 설치 없이 웹 브라우저에서 동그란 아이콘들을 선으로 이어 Gmail·구글 시트·노션·AI를 직관적으로 자동화하며, Zapier보다 가성비가 뛰어납니다.',
        'Docker나 서버 설치 없이 오늘 당장 클라우드 개인 업무 2~3개를 무료로 자동화해 보고 싶을 때',
        'make.com 무료 가입 후 왼쪽 "Templates"에서 "Gmail + Google Sheets + AI" 템플릿을 골라 연결해 보세요.',
        '흐름이 동그란 거품 지도로 한눈에 보여 조건 분기(Router)와 오류 처리를 시각적으로 배우기 가장 좋습니다.'),
      mkTool('앱 연동 수 압도적 1위', 'Zapier (무료 플랜 월 100회)', ['가장 쉬움', '무료 플랜', '설치 불필요'],
        '7,000개 이상의 전 세계 업무 앱과 가장 쉽게 연결되는 원조 노코드 자동화 플랫폼입니다. 최근 AI Copilot이 말로 설명하면 자동화 블록을 대신 조립해 줍니다.',
        '복잡한 설정을 전혀 만지고 싶지 않고, 대중적인 클라우드 앱 2~3개를 3분 만에 연결하고 싶을 때',
        'zapier.com에서 "When I receive an email..."처럼 원하는 흐름을 한글로 적으면 AI가 초안 Zap을 만들어 줍니다.',
        '무료 한도(월 100회)가 작고 실행 횟수가 늘면 요금이 비싸지므로, 입문 연습 후 대량 작업은 n8n이나 Make로 옮기세요.'),
      mkTool('윈도우 사내 PC 화면 자동화', 'Microsoft Power Automate Desktop', ['윈도우 기본', '무료 포함', '윈도우 실행 가능'],
        '윈도우 11에 기본 포함되어 있어, API가 없는 사내 구형 ERP·엑셀·아웃룩 화면의 마우스 클릭과 키보드 입력을 녹화해 자동화(RPA)할 수 있습니다.',
        '사내 폐쇄망 구형 프로그램이나 회사 엑셀·아웃룩을 별도 서버 없이 내 윈도우 PC에서 바로 자동화할 때',
        '윈도우 시작 메뉴에서 "Power Automate"를 검색해 실행하고 [레코더] 버튼으로 반복 클릭을 녹화해 보세요.',
        '클라우드 버전(Microsoft 365 연동)은 사내 Teams·Outlook·SharePoint 자동화에 특히 강력합니다.'),
      mkTool('인기 유료 · 클라우드 관리형 n8n', 'n8n Cloud', ['인기 유료 TOP', '월 구독', '클라우드'],
        'Docker 서버 관리나 HTTPS 설정 없이 n8n의 강력한 AI 에이전트·MCP 자동화 기능을 안정적인 공식 클라우드에서 바로 쓰는 플랜입니다.',
        'n8n의 유연한 기능은 쓰고 싶지만 24시간 켜둘 사내 서버나 개인 PC 관리가 부담스러울 때',
        '내 PC Docker 무료 버전으로 워크플로우를 완성해 JSON으로 내보낸 뒤, 필요 시 Cloud에 그대로 올릴 수 있습니다.', 'paid'),
      mkTool('인기 유료 · 대량 클라우드 자동화', 'Make Core/Pro · Zapier Pro', ['인기 유료 TOP', '월 구독', '클라우드'],
        '월 수만 회 이상의 안정적인 클라우드 자동화 실행, 다단계 분기, 웹훅 즉시 반응, 오류 시 자동 재시도와 이메일 경고를 제공합니다.',
        '팀 공용 클라우드 업무(문의 접수·보고서 취합·고객 알림)를 24시간 무중단으로 안정 운영할 때',
        '월 1만 회 기준 Make($9~$16)가 Zapier보다 훨씬 경제적이며, 특수 SaaS 앱 연동은 Zapier가 넓습니다.', 'paid')
    ],
    initialState: { flow: 'mail' },
    handlers: {
      setFlow: function (s, wiki, k) { s.flow = k; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('4-6');
      var cur = AUTO_FLOWS_4_6[s.flow] || AUTO_FLOWS_4_6.mail;
      return buildUnitPage(u, wiki, {
        headline: '내가 채팅창에 매번 묻지 않아도 —<br/>"방아쇠 → AI 처리 → 결과 배달" 블록을 이어두면 24시간 일합니다.',
        sub: '지금까지 배운 AI 요약과 외부 앱 연결을 정기적·자동으로 돌려주는 무인 자동화 도구가 n8n, Make, Zapier입니다. 내 보안 환경과 예산에 맞는 도구를 고르는 기준을 정리합니다.',
        heroRows: [
          { k: '자동화 3박자 공식', v: '① Trigger(언제 시작할지) → ② AI/Filter(어떻게 판단·요약할지) → ③ Action(어디에 기록·알림할지)' },
          { k: 'n8n vs Make vs Zapier 한 줄 구분', v: '보안·무료 무제한·로컬 AI 결합은 n8n, 가성비 시각 클라우드는 Make, 가장 쉬운 앱 연결은 Zapier!' },
          { k: '가장 안전한 첫 자동화 주제', v: '자동 발송·자동 삭제부터 만들지 말고 "아침 브리핑 알림"과 "시트/노션 자동 기록"부터 성공시키세요.' }
        ],
        terms: ['API', 'MCP', '도커', 'JSON'],
        diagTitle: '반복 업무가 무인 AI 자동화 파이프라인으로 바뀌는 4단계',
        diagSub: '한 번 블록을 이어두면 메일이 오거나 정해진 시간이 될 때마다 스스로 실행됩니다.',
        svgNodes: [
          { top: '시작 신호', mono: 'Schedule / Email / Hook', title: '1. 방아쇠 (Trigger)', sub: '특정 시간·이벤트 감지' },
          { top: '조건 걸러내기', mono: 'IF / Filter', title: '2. 필터 분기', sub: '필요한 건만 AI에 전달' },
          { top: '지능 처리', mono: 'Ollama / Gemini Node', title: '3. AI 요약 · 분류', sub: '3줄 요약 · JSON 구조화' },
          { top: '결과 배달', mono: 'Slack · Notion · Sheet', title: '4. 자동 기록·알림', sub: '내가 보는 화면으로 배달' }
        ],
        cmpTitle: '3대 업무 자동화 도구 (n8n · Make · Zapier) 정면 비교',
        cmpHead: ['구분', '핵심 강점', '비용 · 보안 특징'],
        cmpRows: [
          ['n8n', '로컬 AI(Ollama)·코드·MCP 결합 최강', '내 PC/사내 서버 무료 무제한 (사내 보안 최강)'],
          ['Make', '직관적 원형 흐름도, 복잡한 분기 가성비', '클라우드 무료 월 1,000회 / 유료 매우 합리적'],
          ['Zapier', '7,000+ 앱 지원, 초보자 진입 장벽 최저', '클라우드 무료 월 100회 / 대량 실행 시 고가'],
          ['Power Automate', '윈도우 PC·사내 엑셀/아웃룩 클릭 자동화', '윈도우 11 기본 포함 (사내 M365 연동 강점)']
        ],
        qas: [
          ['Q. 코딩을 전혀 몰라도 n8n을 쓸 수 있나요?', '<strong>충분히 가능합니다!</strong> n8n도 90%는 마우스로 블록을 이어 붙이는 방식입니다. 가끔 데이터 정리에 짧은 JS/파이썬 코드가 필요할 때만 AI에게 "n8n Code 노드용 5줄 짜줘"라고 물어 붙여넣으면 됩니다.'],
          ['Q. 자동화를 켜뒀다가 밤새 무한 실행되어 API 요금이 많이 나오면 어떡하죠?', '가장 흔한 실수(예: 내가 보낸 답장 메일을 다시 "새 메일"로 인식해 무한 루프)를 막으려면 ① <strong>필터 조건에 본인 발신 제외</strong> ② <strong>API 월 한도(Budget Cap) 설정</strong> ③ <strong>초기엔 수동 실행 테스트</strong> 3가지를 꼭 지키세요.']
        ],
        labDesc: '왼쪽에서 실무 자동화 시나리오 3가지를 골라보세요. [방아쇠(Trigger) → AI 처리 노드 → 최종 실행(Action)] 블록이 어떻게 연결되는지와 추천 도구 조합을 바로 확인할 수 있습니다.',
        summary: [
          '업무 자동화는 <strong>Trigger(언제) → Filter/AI(무엇을 판단) → Action(어디에 기록·알림)</strong> 3단계 블록의 조합입니다.',
          '사내 기밀과 무료 무제한 실행은 <strong>n8n</strong>, 간편한 클라우드 연동은 <strong>Make · Zapier</strong>, 윈도우 사내 PC 화면 자동화는 <strong>Power Automate</strong>가 정답입니다.',
          '무한 루프 과금을 막기 위해 <strong>필터 조건·월 예산 한도·임시보관함 저장</strong>부터 작게 시작하세요.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>자동화 시나리오 선택</span><span style="color:var(--blue);">WORKFLOW</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                '<button type="button" class="opt-btn ' + (s.flow === 'mail' ? 'active' : '') + '" onclick="wikiAct(\'4-6\',\'setFlow\',\'mail\')">긴급 설변 메일 요약 · DB 등록</button>' +
                '<button type="button" class="opt-btn ' + (s.flow === 'daily' ? 'active' : '') + '" onclick="wikiAct(\'4-6\',\'setFlow\',\'daily\')">매주 금요일 주간보고 초안</button>' +
                '<button type="button" class="opt-btn ' + (s.flow === 'form' ? 'active' : '') + '" onclick="wikiAct(\'4-6\',\'setFlow\',\'form\')">사내 요청 폼 자동 분류 · 배정</button>' +
              '</div>' +
              '<div class="tip-box"><strong>도구 선택 가이드:</strong> ' + wiki.esc(cur.pick) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>자동화 3단 파이프라인 설계도</span><span style="color:var(--green);">3-STEP FLOW</span></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">[1. Trigger (방아쇠)]\n' + wiki.esc(cur.trig) + '\n\n[2. AI Processing (지능 처리)]\n' + wiki.esc(cur.ai) + '\n\n[3. Action (결과 배달)]\n' + wiki.esc(cur.act) + '</pre>' +
              '<div class="tip-box"><strong>안전 수칙:</strong> 처음 1주일은 최종 단계를 "실제 발송" 대신 <strong>내게 알림/임시보관함 저장</strong>으로 두고 정확도를 검증하세요.</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 4-7: 이메일·일정·메신저 AI 연동
  // ===========================================================================
  var INBOX_4_7 = {
    vendor: {
      label: '협력사 설변 긴급 문의 메일',
      sender: '박과장 (OO금형 협력사)',
      subject: '[긴급] SP-101 볼트홀 Ø8.5 변경 금형 수정 일정 확인 요청',
      body: '김 수석님, 어제 공유주신 SP-101 Rev.4 도면 확인했습니다. 볼트홀 Ø8.0→Ø8.5 수정 시 내일 오전까지 최종 확정해 주셔야 금주 금요일 T1 시사출 일정에 맞출 수 있습니다. 내일 오후 2시~4시 사이 15분 화상 미팅 가능하신가요?',
      priority: '긴급 (오늘 회신 필수)',
      pColor: 'var(--red)',
      summary: '1) SP-101 Rev.4 볼트홀(Ø8.0→Ø8.5) 금형 수정 최종 확정 요청\n2) 내일 오전 확정 시 금요일 T1 시사출 일정 준수 가능\n3) 내일 오후 2~4시 중 15분 화상 미팅 가능 시간 회신 필요',
      calSlot: '캘린더 대조 결과: 내일 14:00~15:00 사내 주간회의 있음 → [15:15 ~ 15:30] 비어 있음!',
      draftNoCal: '안녕하세요 박과장님, 메일 확인했습니다. 도면 검토 후 내일 오전 중 확정 회신드리겠습니다. 미팅 가능한 시간은 일정 확인 후 다시 말씀드리겠습니다.',
      draftWithCal: '안녕하세요 박과장님, 빠른 확인 감사합니다.\n말씀하신 SP-101 Rev.4 볼트홀(Ø8.5) 건은 내부 최종 검토 후 내일 오전 11시 전까지 확정 회신드리겠습니다.\n화상 미팅은 내일 오후 3시 15분 ~ 3시 30분(15분) 가능합니다. 해당 시간으로 초대 링크 보내주시면 참석하겠습니다.'
    },
    team: {
      label: '팀장님 주간 회의 일정 조율',
      sender: '이팀장 (고무설계팀)',
      subject: '차주 고무 열노화 시험 결과 리뷰 미팅 시간 조율',
      body: '수석님, 다음 주 화요일이나 수요일 오전에 EPDM·FKM 비교 시험 결과 리뷰 미팅을 30분 잡으려 합니다. 품질팀 대리님도 참석해야 하니 가능한 시간 2개만 추려 주세요.',
      priority: '보통 (금일 오후 회신 권장)',
      pColor: 'var(--blue)',
      summary: '1) 차주 화·수 오전 중 열노화 시험 결과 리뷰(30분) 요청\n2) 품질팀 대리님 동석 예정\n3) 참석 가능한 후보 시간 2개 회신 필요',
      calSlot: '캘린더 대조 결과: 차주 화요일 [10:00~10:30], 수요일 [09:30~10:00] 모두 비어 있음!',
      draftNoCal: '팀장님, 확인했습니다. 차주 화·수 오전 일정 확인해서 가능한 시간 2개 정리해 회신드리겠습니다.',
      draftWithCal: '팀장님, 확인했습니다.\n차주 오전 가능한 시간 2개 제안드립니다.\n1) 화요일 10:00 ~ 10:30\n2) 수요일 09:30 ~ 10:00\n품질팀 일정 확인 후 확정해 주시면 시험 요약표 미리 공유드리겠습니다.'
    },
    notice: {
      label: '사내 정기 공지 · 세미나 안내',
      sender: '경영지원팀 공지',
      subject: '[안내] 4월 사내 보안 점검 및 법정 의무 교육 일정',
      body: '임직원 여러분, 4월 20일까지 사내 보안 자가점검표 제출 및 온라인 법정 교육 2과목 이수를 완료해 주시기 바랍니다. 미이수 시 부서별 리마인드 메일이 발송됩니다.',
      priority: '낮음 (참고 · 할 일 등록만)',
      pColor: 'var(--green)',
      summary: '1) 4월 20일까지 보안 자가점검표 제출 + 온라인 교육 2과목 필수\n2) 회신 불필요 · 캘린더 마감 리마인드만 등록 권장',
      calSlot: '캘린더 자동 등록 제안: [4월 17일(금) 오전 10:00] "보안 점검·법정 교육 마감 D-3" 알림 추가',
      draftNoCal: '(회신 불필요 — 참고 폴더 자동 이동 대상)',
      draftWithCal: '(회신 불필요 — 4월 17일 마감 리마인드 일정만 캘린더에 등록 제안)'
    }
  };

  W.registerUnit('4-7', {
    analogy: {
      tag: '4-7 역할 비유 · 출근 10분 전 우편함·다이어리·쪽지를 정리해 책상 위에 올려두는 "모닝 브리핑 비서"',
      text: '매일 아침 쏟아지는 메일 수십 통을 하나씩 열어보느라 오전을 다 쓰지 않도록, AI가 중요 메일만 3줄 요약하고 · 캘린더 빈 시간을 대조해 · 답장 초안까지 임시보관함에 미리 써두는 실전 비서 연동입니다.'
    },
    videos: [
      { id: 'DT2ScCMKtMc', title: '클로드가 메일을 대신 정리해준다고? | Gmail 연결부터 클로드 MCP 실습까지', ch: '고든테 · 15분' },
      { id: '5qfhyMjTO5w', title: '초보도 15분 완성! n8n 이메일 자동화로 메일 답장 초안 자동화', ch: 'QJC 퀀텀점프클럽 · 26분' },
      { id: 'r7DlepCqXs0', title: "AI 자동화, 무작정 시작하지 마세요 | '맡길 일'부터 찾는 실전 업무 활용법", ch: '오빠두엑셀 · 17분' }
    ],
    popups: [
      { step: '01 · 수신함 · 채널 수집', title: '이메일 · 메신저 읽기 (Read-Only)', desc: 'Outlook(로컬 COM 또는 M365 Graph), Gmail, Slack, Teams에서 안 읽은 메일과 내가 언급(@)된 메신저 스레드만 추려 가져옵니다.', ex: '비서 비유: 아침 출근 직전 내 우편함과 팀 게시판에서 오늘 처리해야 할 서류만 먼저 골라옵니다.' },
      { step: '02 · 우선순위 분류', title: '긴급 · 회신 필요 · 참고 3분류', desc: 'AI가 발신자, 마감일, 요청 동사를 읽어 "오늘 꼭 답장할 긴급 건", "일정 등록만 할 공지", "무시해도 될 뉴스레터"로 자동 라벨을 붙입니다.', ex: '비서 비유: 서류 더미에 빨간색(긴급)·파란색(보통)·초록색(참고) 견출지를 붙여 순서를 잡아줍니다.' },
      { step: '03 · 캘린더 교차 확인', title: '내 일정표 빈 시간 자동 탐색', desc: '메일에 "내일 오후 미팅 가능하세요?"라는 문장이 있으면 캘린더 API/MCP를 조회해 내 회의와 겹치지 않는 실제 빈 시간 후보를 정확히 찾아냅니다.', ex: '비서 비유: 내 다이어리를 직접 펼쳐 보고 "내일 3시 15분이 비어 있습니다"라고 메모를 붙여줍니다.' },
      { step: '04 · 임시보관함 저장', title: '초안(Draft)까지만 자동 · 발송은 사람!', desc: '답장 초안을 바로 상대방에게 보내지 않고 반드시 "임시보관함(Draft)"에 저장합니다. 사람은 5초 훑어보고 [보내기] 버튼만 누르면 끝납니다.', ex: '철칙: 메일 자동 발송 사고를 0%로 막으면서 작성 시간의 85%를 줄이는 가장 안전한 실무 공식입니다!' }
    ],
    tools: [
      mkTool('사내 윈도우 Outlook 로컬 연동', 'Python pywin32 (win32com) + FastMCP', ['사내 보안 1순위', '완전 무료', '윈도우 실행 가능'],
        '회사 보안 정책 때문에 외부 클라우드 API(Graph) 연동이 막혀 있을 때, 내 윈도우 PC에 켜진 클래식 Outlook 프로그램과 직접 통신해 메일을 읽고 임시보관함 초안을 저장합니다.',
        '사내 폐쇄망·보안망 PC에서 외부 서버를 거치지 않고 내 Outlook 메일 요약과 첨부파일 분류를 자동화할 때',
        '파이썬에서 `pip install pywin32` 설치 후 `win32com.client.Dispatch("Outlook.Application")`으로 받은편지함을 읽고 로컬 Ollama로 요약합니다.',
        '초안 생성 시 `mail.Send()` 대신 반드시 `mail.Save()`(임시보관함 저장)만 쓰면 오발송 사고를 원천 차단합니다.'),
      mkTool('구글 메일·캘린더 무료 공식 연동', 'Google Workspace MCP / Gmail·Calendar 커넥터', ['입문 추천', '무료 플랜', '설치 불필요'],
        'Gemini, Claude, ChatGPT 설정에서 구글 계정을 한 번만 연결하면 "오늘 온 메일 요약 + 내일 빈 시간 확인 + 답장 초안 작성"을 채팅창에서 바로 처리합니다.',
        '개인 Gmail이나 Google Workspace를 쓰는 팀에서 복잡한 코딩 없이 오늘 당장 메일·일정 비서를 쓰고 싶을 때',
        'Gemini 우측 상단 확장 기능에서 Google Workspace를 켜고 "@Gmail 이번 주 중요 메일 3개와 마감일 표로 정리해 줘"라고 물어보세요.',
        '읽기·요약부터 시작해 익숙해지면 캘린더 일정 초안 생성까지 단계적으로 넓혀가세요.'),
      mkTool('구글 무료 무제한 내장 자동화', 'Google Apps Script (GAS)', ['숨은 꿀팁', '완전 무료', '설치 불필요'],
        '구글 계정이 있다면 별도 서버나 Make/Zapier 구독 없이도 Gmail·캘린더·구글 시트 안에서 매일 아침 8시 자동 실행되는 자바스크립트 비서를 무료로 돌릴 수 있습니다.',
        '무료 플랜 실행 횟수 제한 없이 매일 아침 내 Gmail을 읽어 요약 메일이나 텔레그램/슬랙 브리핑을 받고 싶을 때',
        'script.google.com에서 새 프로젝트를 만들고 AI에게 "매일 오전 8시 안 읽은 Gmail을 Gemini API로 요약해 슬랙 웹훅으로 보내는 GAS 코드 짜줘"라고 요청하세요.',
        '구글 서버 안에서 24시간 무료로 돌아가므로 내 PC를 꺼두어도 아침마다 브리핑이 정확히 도착합니다.'),
      mkTool('사내 메신저 자동 브리핑 알림', 'Slack / Microsoft Teams Incoming Webhook', ['알림 표준', '무료', '윈도우 실행 가능'],
        '복잡한 봇 승인 없이 내 전용 메신저 채널의 웹훅(Webhook) 주소 1개만 발급받으면, 파이썬이나 n8n이 정리한 아침 브리핑과 에러 알림을 즉시 메시지로 쏴줍니다.',
        '매일 아침 8시 30분 내 팀즈·슬랙 방에 오늘의 회의 일정, 긴급 메일 3줄 요약, 해석 완료 알림을 자동으로 받고 싶을 때',
        '팀즈 워크플로우(또는 슬랙 앱)에서 나 혼자 있는 채널에 Webhook URL을 만들고 n8n/파이썬에서 JSON을 POST 전송하세요.',
        '전체 팀 채널에 바로 연결하기 전에 반드시 "나만의 테스트 채널"에서 1주일 먼저 포맷을 다듬으세요.'),
      mkTool('메일·일정·메신저 통합 허브', 'n8n (Gmail · Outlook · Slack · Teams 노드)', ['자동화 표준', '오픈소스 무료', '윈도우 실행 가능'],
        '매일 아침 8시 타이머로 메일함·캘린더·노션 할 일을 한 번에 모아 AI가 "오늘의 1분 업무 브리핑"을 작성해 메신저로 보내주는 완벽한 개인 비서를 구축합니다.',
        '흩어져 있는 메일·일정·메신저·할 일 목록을 한 번에 묶어 나만의 모닝 브리핑 시스템을 만들고 싶을 때',
        'n8n에서 [Schedule 08:00] → [Email Get] + [Calendar Get] → [LLM 요약] → [Slack/Teams 전송] 순서로 4블록을 이어보세요.',
        '첨부파일(PDF·엑셀)도 자동 다운로드해 지정 폴더에 날짜별로 정리 저장하는 확장까지 손쉽게 붙습니다.'),
      mkTool('윈도우 아웃룩 노코드 자동화', 'Microsoft Power Automate (M365 기본 포함)', ['회사 표준', 'M365 포함', '윈도우 실행 가능'],
        '회사에서 Microsoft 365(Outlook·Teams·OneDrive)를 쓰고 있다면 별도 IT 방화벽 해제 없이 사내 승인 환경 안에서 메일 분류·첨부 저장·팀즈 알림을 바로 만듭니다.',
        '회사 보안 규정상 n8n이나 외부 Zapier 연결이 차단되어 있지만 사내 Outlook·Teams 자동화가 필요할 때',
        'office.com → Power Automate → 템플릿에서 "Outlook 첨부파일을 OneDrive 폴더에 자동 저장"부터 1분 만에 켜보세요.',
        '사내 IT 보안팀이 이미 승인해 둔 공식 마이크로소프트 도구라 도입 장벽이 가장 낮습니다.'),
      mkTool('인기 유료 · 사내 오피스 올인원 비서', 'Microsoft 365 Copilot', ['인기 유료 TOP', '월 구독', '기업 보안'],
        '별도 연동 설정 없이 사내 Outlook 메일함, Teams 회의 녹취록, Calendar 일정, Excel·Word 안에서 버튼 한 번으로 요약·답장 초안·회의록을 생성합니다.',
        '회사에서 Microsoft 365를 전사 사용 중이며 보안 사고 걱정 없이 가장 매끄러운 메일·회의 비서를 쓸 때',
        'Teams 회의 중 "기록 및 전사(Transcription)"를 켜두면 회의 종료 1분 만에 담당자별 할 일(Action Item)이 자동 정리됩니다.', 'paid'),
      mkTool('인기 유료 · 구글 워크스페이스 · 초고속 메일', 'Google Workspace Gemini / Superhuman', ['인기 유료 TOP', '월 구독', '클라우드'],
        'Gmail·Google Calendar·Meet 안에 Gemini가 직접 통합되어 긴 메일 스레드 요약과 일정 조율을 돕고, Superhuman은 키보드 단축키와 AI 자동 분류로 메일 처리 속도를 2배 높입니다.',
        '구글 워크스페이스 기반 조직에서 매일 수십~수백 통의 메일과 외부 미팅 일정을 초고속으로 처리할 때',
        '구글 Meet 회의록 자동 작성과 Gmail "초안 작성 지원(Help me write)"만 습관화해도 하루 30분 이상 아낍니다.', 'paid')
    ],
    initialState: { mail: 'vendor', useCal: true, draftOnly: true },
    handlers: {
      setMail: function (s, wiki, k) { s.mail = k; wiki.renderMain(); },
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); },
      copyDraft: function (s, wiki) {
        var cur = INBOX_4_7[s.mail] || INBOX_4_7.vendor;
        wiki.copyText(s.useCal ? cur.draftWithCal : cur.draftNoCal, 'AI 회신 초안이 클립보드에 복사되었습니다.');
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('4-7');
      var cur = INBOX_4_7[s.mail] || INBOX_4_7.vendor;
      var draftTxt = s.useCal ? cur.draftWithCal : cur.draftNoCal;
      var sendPolicy = s.draftOnly
        ? '안전 모드: [임시보관함(Draft)]에 초안 저장 완료 → 사용자 최종 확인 후 발송'
        : '위험 경고: 사람 확인 없이 즉시 자동 발송 설정됨! (오해·오타 발송 사고 위험)';
      return buildUnitPage(u, wiki, {
        headline: '매일 아침 메일·일정·메신저를 AI가 먼저 정리하고,<br/>답장은 "임시보관함 초안"까지만 맡기는 것이 실무 정석입니다.',
        sub: '직장인 업무 시간의 30% 이상이 메일 확인, 일정 조율, 메신저 팔로우업에 쓰입니다. 보안 사고와 오발송 위험 없이 통신 업무를 자동화하는 표준 연동 구조를 익힙니다.',
        heroRows: [
          { k: '가장 효과 빠른 1순위 적용처', v: '① 매일 오전 8시 30분 "안 읽은 중요 메일 + 오늘 일정 1분 브리핑" ② 긴 스레드 3줄 요약 + 할 일 추출' },
          { k: '캘린더 결합의 위력', v: '메일과 캘린더를 함께 연결하면 "내일 오후 가능하세요?" 메일에 내 빈 시간을 정확히 넣은 완성형 회신 초안이 나옵니다.' },
          { k: '절대 어기면 안 되는 철칙', v: '외부 고객·협력사·상사 대상 메일은 <strong>절대 자동 발송(Send)하지 말고 임시보관함(Draft) 저장</strong>까지만 자동화하세요.' }
        ],
        terms: ['MCP', '커넥터', 'API', '로컬'],
        diagTitle: '이메일 · 캘린더 · 메신저 AI 비서 모닝 브리핑 4단계',
        diagSub: '흩어진 커뮤니케이션 채널을 하나로 모아 분류·일정 대조 후 사람이 5초 만에 검토할 초안을 준비합니다.',
        svgNodes: [
          { top: '다중 채널 수집', mono: 'Outlook · Gmail · Slack', title: '1. 안 읽은 내용 수집', sub: '읽기 전용으로 안전 조회' },
          { top: '중요도 태깅', mono: '긴급 · 보통 · 참고', title: '2. AI 분류 · 요약', sub: '마감일 · 요청사항 3줄 정리', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '빈 시간 탐색', mono: 'Calendar API / MCP', title: '3. 캘린더 교차 대조', sub: '안 겹치는 회의 후보 추출' },
          { top: '안전 초안 보관', mono: 'Save to Drafts', title: '4. 초안 저장 · 알림', sub: '사람이 확인 후 전송 클릭' }
        ],
        cmpTitle: '사내 환경별 메일·일정 AI 연동 방식 비교',
        cmpHead: ['회사 환경', '추천 연동 방식', '보안 · 난이도 특징'],
        cmpRows: [
          ['사내 폐쇄망 · 보안 Outlook', '로컬 pywin32(COM) + Ollama', '외부 전송 0% · IT API 승인 없이 내 PC에서 바로 가능'],
          ['Microsoft 365 사내 도입', 'Power Automate / M365 Copilot', '사내 보안 심의 통과 쉬움 · Teams/Outlook 완벽 통합'],
          ['Google Workspace / 개인', 'Gmail·Calendar MCP / GAS / n8n', '설정 5분으로 가장 간편 · 무료 자동화 선택지 풍부']
        ],
        qas: [
          ['Q. 회사 Outlook을 AI에 연결하려니 관리자 승인(OAuth)이 막혀 있어요!', '대부분 기업이 외부 앱의 Microsoft 365 OAuth 연결을 막아둡니다. 이때는 <strong>① 회사 승인 도구인 Power Automate</strong>를 쓰거나, <strong>② 내 윈도우 PC 로컬 Outlook에 직접 붙는 Python pywin32 + 로컬 AI</strong> 방식이 현실적 해법입니다.'],
          ['Q. 팀 메신저(슬랙·팀즈) 전체 대화를 AI가 자동으로 읽고 요약하게 해도 되나요?', '공용 채널은 괜찮지만, <strong>비공개 채널이나 인사·단가 대화</strong>가 섞인 방은 제외하고 지정된 업무 채널 1~2개만 읽기 전용으로 연결하는 것이 사내 보안 및 동료 신뢰 면에서 안전합니다.']
        ],
        labDesc: '왼쪽에서 오늘 아침 도착한 메일 3통 중 하나를 골라 캘린더 대조와 임시보관함 저장 스위치를 조작해 보세요. AI 비서가 정리한 모닝 브리핑과 완성된 회신 초안을 즉시 확인할 수 있습니다.',
        summary: [
          '메일·일정·메신저 연동의 황금 공식은 <strong>읽기·분류·요약·초안 저장은 AI, 최종 발송 버튼은 사람</strong>입니다.',
          '메일 단독보다 <strong>캘린더 빈 시간 조회</strong>를 함께 연결할 때 실무 체감 효용이 2배 이상 커집니다.',
          '사내 OAuth가 막힌 Outlook 환경은 <strong>Power Automate</strong> 또는 <strong>로컬 pywin32 + 로컬 AI</strong>로 안전하게 돌파할 수 있습니다.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>수신 메일 선택 &amp; 비서 옵션</span><span style="color:var(--blue);">INBOX SIM</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(INBOX_4_7).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.mail === k ? 'active' : '') + '" onclick="wikiAct(\'4-7\',\'setMail\',\'' + k + '\')">' + wiki.esc(INBOX_4_7[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="tip-box"><strong>보낸사람:</strong> ' + wiki.esc(cur.sender) + '<br/><strong>제목:</strong> ' + wiki.esc(cur.subject) + '<br/><br/>' + wiki.esc(cur.body) + '</div>' +
              '<label class="ios-toggle-row"><span><strong>캘린더 빈 시간 자동 대조</strong> (회의 후보 삽입)</span><input type="checkbox" class="ios-switch" ' + (s.useCal ? 'checked' : '') + ' onchange="wikiAct(\'4-7\',\'toggle\',\'useCal\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>임시보관함(Draft) 저장 전용</strong> (자동 발송 차단)</span><input type="checkbox" class="ios-switch" ' + (s.draftOnly ? 'checked' : '') + ' onchange="wikiAct(\'4-7\',\'toggle\',\'draftOnly\')" /></label>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span style="color:' + cur.pColor + ';">' + wiki.esc(cur.priority) + '</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'4-7\',\'copyDraft\')">초안 복사</button></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">[AI 3줄 브리핑]\n' + wiki.esc(cur.summary) + (s.useCal ? '\n\n[일정 연동]\n' + wiki.esc(cur.calSlot) : '') + '</pre>' +
              '<pre class="code-pre" style="color:#E5E5EA;">[생성된 회신 초안]\n' + wiki.esc(draftTxt) + '</pre>' +
              '<div class="tip-box" style="border-left:3px solid ' + (s.draftOnly ? 'var(--green)' : 'var(--red)') + ';">' + wiki.esc(sendPolicy) + '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 4-8: 사람 승인(Human-in-the-Loop) 설계
  // ===========================================================================
  var HITL_ACTIONS_4_8 = {
    read: {
      label: '사내 PDF 30건 요약 · 키워드 분류',
      risk: '낮음 (읽기 전용 · 되돌리기 불필요)',
      rColor: 'var(--green)',
      policy: '완전 자동 실행 (승인 불필요 · 결과만 사후 보고)',
      preview: 'Action: summarize_pdfs(folder="D:/AI_Workspace/reports")\n영향 범위: 파일 읽기만 수행 (원본 수정·외부 발송 없음)',
      autoOk: true
    },
    email: {
      label: '협력사 단가·설변 확정 메일 외부 발송',
      risk: '높음 (외부 발송 · 취소 불가능)',
      rColor: 'var(--amber)',
      policy: '필수 사람 승인 (HITL Interrupt · 내용 검토 후 승인 클릭)',
      preview: 'Action: send_email(to="partner@mold.co.kr", subject="[확정] SP-101 Rev.4")\n본문 요약: Ø8.5 변경 승인 및 4,850원 단가 유지 통보\n※ 발송 즉시 취소 불가 — 담당자 승인 대기 중',
      autoOk: false
    },
    dbDelete: {
      label: '사내 시험 DB 오래된 행 120건 삭제',
      risk: '치명적 (영구 데이터 손실 위험)',
      rColor: 'var(--red)',
      policy: '자동 실행 원천 차단 + 관리자 2차 승인 · 사전 백업 필수',
      preview: 'Action: DELETE FROM test_logs WHERE year < 2024; (예상 삭제: 120행)\n※ 위험 명령 감지! 자동화 권한 차단 + 백업 후 사람 직접 실행 권장',
      autoOk: false
    },
    gitPr: {
      label: '웹앱 코드 수정 후 GitHub 새 브랜치 PR 생성',
      risk: '중간 (격리 브랜치 · 원복 쉬움)',
      rColor: 'var(--blue)',
      policy: '초안 PR 생성은 자동 → 최종 병합(Merge)만 사람 승인',
      preview: 'Action: git checkout -b fix/search-bug && create_pull_request()\n변경 내역: units/ch4.js 14줄 수정 (main 브랜치는 안전하게 보호됨)',
      autoOk: false
    }
  };

  W.registerUnit('4-8', {
    analogy: {
      tag: '4-8 역할 비유 · 고속도로 직진은 맡기되, 차선 변경·주차는 최종 브레이크를 밟아주는 "자율주행 감독관(HITL)"',
      text: '완전 자율 AI가 한 번 실수로 고객에게 틀린 견적을 보내거나 회사 파일을 지우면 자동화 전체가 신뢰를 잃습니다. "읽기·초안은 자동, 외부 발송·수정·삭제 직전에는 반드시 멈춰 사람 승인 받기"가 실전 AI 설계의 마침표입니다.'
    },
    videos: [
      { id: 'ud4L4lCAGSg', title: 'Human-in-the-Loop Agents 완벽 가이드 — 승인 체크포인트 설계', ch: 'Codedeck · 15분' },
      { id: 'r7DlepCqXs0', title: 'AI 자동화 실무 도입 시 사람이 꼭 쥐고 있어야 할 검수 기준', ch: '오빠두엑셀 · 17분' }
    ],
    popups: [
      { step: '01 · 3단계 위험 등급', title: '되돌릴 수 있는가(Reversibility)로 구분', desc: '① 읽기·요약(피해 0 → 완전 자동) ② 초안 저장·PR 생성(원복 가능 → 사후 확인) ③ 외부 발송·결제·DB 삭제(원복 불가 → 필수 사람 승인/차단).', ex: '판단 기준: "AI가 여기서 실수했을 때 Ctrl+Z로 1초 만에 되돌릴 수 있는가?"가 승인 게이트의 기준입니다.' },
      { step: '02 · 일시 정지 게이트', title: 'Interrupt (실행 직전 멈춤)', desc: '에이전트가 위험 도구를 호출하려 할 때 즉시 실행하지 않고 현재 상태를 저장한 채 멈춰 서서, 사람에게 "무슨 내용으로 무엇을 실행할지" 미리보기 카드를 띄웁니다.', ex: '결재 비유: 품의서를 작성해 결제 직전에 팀장 책상 위 [승인 / 수정 / 반려] 버튼 앞에 세워두는 것입니다.' },
      { step: '03 · 3버튼 검토 UI', title: '승인(Approve) · 수정(Edit) · 거절(Reject)', desc: '단순 예/아니오를 넘어, 사람이 AI가 쓴 메일 문구 한 줄이나 수치를 살짝 고쳐서 바로 통과시키는 "수정 후 승인(Edit & Resume)"이 실무 만족도가 가장 높습니다.', ex: '피로도 줄이기: AI가 95% 맞췄는데 거절하고 처음부터 다시 돌리지 않고, 숫자 1개만 고쳐 바로 승인합니다.' },
      { step: '04 · 감사 로그 & 롤백', title: 'Audit Log (누가 언제 승인했는지 기록)', desc: '자동화가 실행한 모든 작업과 승인자·시각·변경 전후 값을 로그에 남겨두면, 문제가 생겨도 원인을 10초 만에 추적하고 이전 버전으로 복구할 수 있습니다.', ex: '블랙박스 비유: 자율주행 차량의 주행 기록 장치처럼 모든 AI 행동과 사람 승인 이력을 투명하게 남깁니다.' }
    ],
    tools: [
      mkTool('노코드 사람 승인 노드', 'n8n "Send and Wait for Response"', ['입문 1순위', '오픈소스 무료', '윈도우 실행 가능'],
        '자동화 흐름 중간에 딱 멈춰 서서 내 슬랙·팀즈·이메일로 [승인 / 거절] 버튼을 보내고, 내가 버튼을 누르는 순간 그 지점부터 다음 단계를 이어 실행합니다.',
        'n8n으로 만든 메일 발송·DB 업데이트 자동화에 코딩 없이 1분 만에 사람 승인 체크포인트를 넣을 때',
        'n8n 워크플로우에서 위험 액션 노드 바로 앞에 Gmail/Slack의 "Send and Wait for Response" 노드를 끼워 넣으세요.',
        '일정 시간(예: 24시간) 안에 사람이 응답하지 않으면 자동 취소(Timeout)되도록 설정해 방치 사고를 막습니다.'),
      mkTool('에이전트 중단·재개 표준', 'LangGraph `interrupt()` + Checkpointer', ['개발 표준', '완전 무료', '윈도우 실행 가능'],
        '파이썬 에이전트 실행 도중 위험한 도구 호출 직전에 상태를 DB에 안전하게 얼려두고(Pause), 사람이 승인·수정 입력을 주면 정확히 그 줄부터 이어 실행(Resume)합니다.',
        '직접 개발하는 사내 파이썬 AI 에이전트에 견고한 결재 승인 흐름과 상태 복구 기능을 넣을 때',
        'LangGraph 문서의 Human-in-the-Loop 패턴(`interrupt()`)으로 승인 대기 및 인자 수정 흐름을 15줄로 구현할 수 있습니다.',
        '서버가 중간에 재시작되어도 Checkpointer DB에 상태가 남아 있어 승인 대기 중인 업무가 날아가지 않습니다.'),
      mkTool('코딩 에이전트 승인 · 권한 모드', 'Claude Code / Cline / Cursor 승인 설정', ['실무 필수', '무료 플랜', '윈도우 실행 가능'],
        '파일 읽기는 자동 허용하고, 파일 수정·터미널 명령 실행·외부 MCP 호출은 매번 Diff(변경 줄 비교) 화면을 띄워 사람이 눈으로 확인하고 [Approve]를 누르게 합니다.',
        '바이브 코딩이나 로컬 폴더 자동화 중 AI가 내 중요 파일을 실수로 덮어쓰거나 지우는 사고를 막을 때',
        '초보 단계에서는 절대 "Auto-Approve All(YOLO 모드)"을 켜지 말고, 읽기만 자동·쓰기는 수동 승인으로 유지하세요.',
        '작업 전 Git 커밋을 찍어두는 습관과 결합하면 설령 잘못 승인했더라도 1초 만에 완벽 원복됩니다.'),
      mkTool('코드·문서 최고의 HITL 장치', 'Git 브랜치 + Pull Request (PR) 검수', ['엔지니어 정석', '완전 무료', '윈도우 실행 가능'],
        'AI 에이전트가 운영 중인 본선(`main`)을 직접 건드리지 못하게 막고, 별도 작업 방(Branch)에 고친 뒤 변경 줄(Diff)만 모은 PR을 올려 사람이 최종 [Merge] 버튼만 누릅니다.',
        '백과사전이나 사내 업무 툴 코드를 AI에게 수정시키면서 원본 사이트가 망가지지 않게 안전하게 검수할 때',
        'GitHub 저장소 Settings → Branches에서 `main` 브랜치 보호 규칙을 걸어두면 실수 덮어쓰기를 시스템적으로 막습니다.',
        '개발자들이 수십 년간 검증해 온 가장 완벽하고 스트레스 적은 Human-in-the-Loop 검수 프로세스입니다.'),
      mkTool('메신저 원클릭 승인 버튼', 'Slack Block Kit / Teams Adaptive Cards', ['현업 친화', '무료', '클라우드·로컬'],
        '담당자가 별도 관리자 페이지에 들어갈 필요 없이, 평소 쓰는 슬랙·팀즈 채팅방에 뜬 요약 카드에서 [승인] [수정] [반려] 버튼만 톡 눌러 결재를 끝냅니다.',
        '바쁜 팀장님이나 실무자가 모바일·PC 메신저에서 3초 만에 AI 작업 승인 버튼을 누르게 만들고 싶을 때',
        'n8n이나 파이썬 웹훅으로 카드 JSON을 보내고, 버튼 클릭 콜백을 받아 다음 자동화를 이어 실행합니다.',
        '승인 카드에는 "무슨 일인지 2줄 + 변경 전/후 핵심 수치 + 예상 영향"만 깔끔하게 담아야 승인 피로도가 줄어듭니다.'),
      mkTool('인기 유료 · 기업 결재·승인 자동화', 'Zapier Human-in-the-Loop / Power Automate Approvals', ['인기 유료 TOP', '월 구독', '기업 친화'],
        'Power Automate Approvals는 사내 Teams·Outlook 결재함과 그대로 연동되어 승인 이력과 결재선(1차 담당→2차 팀장)을 기업 감사 기준에 맞게 관리합니다.',
        'M365 기반 회사에서 사내 공식 결재 프로세스와 AI 자동화를 정식으로 통합 운영해야 할 때',
        '이미 M365를 쓰는 회사라면 Power Automate의 "승인 시작 및 대기(Start and wait for an approval)" 블록이 가장 빠릅니다.', 'paid'),
      mkTool('인기 유료 · AI 품질·피드백 루프 관리', 'Humanloop / LangSmith Annotation Queues', ['인기 유료 TOP', '팀 운영', '클라우드'],
        '사람이 AI 답변을 검토·수정하며 남긴 피드백을 자동으로 모아, 다음 버전 프롬프트·스킬·평가 데이터셋 개선으로 선순환시키는 전문 HITL 운영 플랫폼입니다.',
        '단순 사고 방지를 넘어, 현장 엔지니어의 수정 데이터를 쌓아 사내 AI 정확도를 매달 끌어올리고 싶을 때',
        '초기 팀에서는 엑셀·노션에 "AI가 틀린 사례 20건"만 모아 SKILL.md 규칙에 반영해도 같은 효과를 낼 수 있습니다.', 'paid')
    ],
    initialState: { actKey: 'email', decision: 'waiting', log: '' },
    handlers: {
      setAct: function (s, wiki, k) {
        s.actKey = k;
        s.decision = HITL_ACTIONS_4_8[k].autoOk ? 'auto' : 'waiting';
        s.log = HITL_ACTIONS_4_8[k].autoOk
          ? '[자동 실행 완료] 읽기 전용 안전 작업으로 판정되어 사람 방해 없이 즉시 완료되었습니다.'
          : '';
        wiki.renderMain();
      },
      decide: function (s, wiki, kind) {
        var cur = HITL_ACTIONS_4_8[s.actKey] || HITL_ACTIONS_4_8.email;
        s.decision = kind;
        var now = new Date().toTimeString().slice(0, 8);
        if (kind === 'approve') {
          s.log = '[' + now + ' · 승인 완료 (APPROVED)] 담당자 확인 완료 → "' + cur.label + '" 실행 및 감사 로그 기록 완료.';
        } else if (kind === 'edit') {
          s.log = '[' + now + ' · 수정 후 승인 (EDITED)] 담당자가 수치·문구 1건을 수정 반영한 뒤 안전하게 실행 완료.';
        } else {
          s.log = '[' + now + ' · 실행 차단 (REJECTED)] 담당자가 거절하여 작업이 안전하게 취소되었습니다. (원본 변화 0)';
        }
        wiki.renderMain();
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('4-8');
      var cur = HITL_ACTIONS_4_8[s.actKey] || HITL_ACTIONS_4_8.email;
      var statusBadge = s.decision === 'auto'
        ? 'AUTO EXECUTED'
        : (s.decision === 'waiting' ? 'INTERRUPT · 승인 대기 중' : s.decision.toUpperCase());
      var badgeCol = s.decision === 'waiting' ? 'var(--amber)' : (s.decision === 'reject' ? 'var(--red)' : 'var(--green)');
      return buildUnitPage(u, wiki, {
        headline: '완전 자율보다 중요한 건 "안전한 멈춤"입니다 —<br/>외부 발송·수정·삭제 직전에 사람 승인(HITL)을 세우세요.',
        sub: 'Human-in-the-Loop(HITL)는 AI 자동화의 속도와 사람의 최종 책임을 결합하는 핵심 안전 설계입니다. 모든 일에 승인을 걸면 피곤하고, 아예 안 걸면 사고가 납니다 — 딱 맞는 균형점을 설계합니다.',
        heroRows: [
          { k: '승인 게이트 황금 기준 (되돌림 가능 여부)', v: '읽기·요약은 완전 자동, 초안 저장·PR은 사후 검수, <strong>외부 발송·결제·데이터 삭제는 필수 승인/차단</strong>!' },
          { k: '승인 피로도(Alert Fatigue) 예방법', v: '별것 아닌 일까지 하루 50번씩 팝업을 띄우면 사람이 안 읽고 습관적으로 누릅니다. 진짜 고위험 액션 10%에만 승인을 거세요.' },
          { k: '최고의 UX = 수정 후 승인 (Edit & Approve)', v: 'AI가 95% 잘 만든 결과에서 딱 1줄만 틀렸을 때 거절하지 않고, 승인 창에서 바로 고쳐 통과시키면 업무 속도가 극대화됩니다.' }
        ],
        terms: ['MCP', '스킬', 'Git', 'API'],
        diagTitle: '고위험 액션을 안전하게 통제하는 Human-in-the-Loop 4단계',
        diagSub: '위험도를 자동 분류해 저위험은 통과시키고, 고위험만 일시 정지(Interrupt)해 사람 결정을 받습니다.',
        svgNodes: [
          { top: '위험도 분류', mono: 'Read vs Write/Send', title: '1. 영향도 판별', sub: '되돌릴 수 있는지 체크' },
          { top: '실행 직전 멈춤', mono: 'Interrupt & Pause', title: '2. 체크포인트 정지', sub: '상태 저장 · 미리보기 전송', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '사람 최종 판단', mono: 'Approve / Edit / Reject', title: '3. 3초 검토 · 승인', sub: '메신저·화면에서 결정' },
          { top: '실행 · 블랙박스', mono: 'Execute + Audit Log', title: '4. 안전 실행 · 기록', sub: '승인자·시각 투명 보관' }
        ],
        cmpTitle: '작업 위험도별 자동화 vs 사람 승인 설계 매트릭스',
        cmpHead: ['위험 등급', '대표 작업 예시', '권장 HITL 통제 정책'],
        cmpRows: [
          ['낮음 (읽기)', '문서 요약, 메일 분류, DB SELECT 조회', '완전 자동 실행 (승인 팝업 생략 · 피로도 0)'],
          ['중간 (격리 쓰기)', '임시보관함 초안, 테스트 시트 기록, Git PR', '자동 생성 후 사람이 편할 때 사후 검토·반영'],
          ['높음 (외부/영구)', '외부 메일 발송, 고객 안내, 파일 덮어쓰기', '반드시 실행 전 일시 정지(Interrupt) → 승인 클릭'],
          ['치명적 (파괴)', 'DB 대량 DELETE, 결제·송금, 운영 서버 배포', 'AI 단독 실행 차단 + 관리자 2차 승인 · 백업 필수']
        ],
        qas: [
          ['Q. 결국 사람이 확인해야 하면 AI 자동화를 쓰는 의미가 줄어들지 않나요?', '<strong>전혀 그렇지 않습니다!</strong> 자료를 찾아 읽고 초안을 쓰는 데 걸리던 <strong>30분을 AI가 10초로 줄여주고</strong>, 사람은 마지막 <strong>5초 동안 확인 버튼만 누르는 구조</strong>입니다. 시간은 95% 아끼면서 사고 책임 위험은 0%로 막습니다.'],
          ['Q. 실무에서 승인 피로도 때문에 사람들이 안 읽고 무조건 [승인]을 누르는 문제는 어떻게 막나요?', '① 저위험 작업의 불필요한 팝업을 과감히 없애고 ② 승인 카드에 장문의 원문 대신 <strong>"누구에게 · 무슨 숫자가 · 어떻게 바뀌는지" 핵심 3줄과 위험 강조색</strong>만 또렷하게 보여주면 집중력이 유지됩니다.']
        ],
        labDesc: '왼쪽에서 AI 에이전트가 실행하려는 작업 4가지를 선택해 보세요. 읽기 작업은 자동 통과하고, 외부 발송·DB 삭제 같은 고위험 작업은 일시 정지(Interrupt)되어 오른쪽 승인 카드에서 직접 [승인 / 수정 후 승인 / 거절]을 눌러볼 수 있습니다.',
        summary: [
          '<strong>Human-in-the-Loop(HITL)</strong>의 기준은 단 하나 — "실수했을 때 1초 만에 되돌릴 수 있는가?"입니다.',
          '읽기·요약은 완전 자동, 외부 발송·삭제 직전은 <strong>일시 정지(Interrupt) + 3버튼(승인·수정·거절)</strong>으로 통제하세요.',
          '<strong>임시보관함 저장 · Git PR · Audit Log(감사 로그)</strong>를 결합하면 회사에서도 안심하고 도입할 수 있는 AI 자동화가 완성됩니다.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>에이전트 요청 작업 선택</span><span style="color:var(--blue);">RISK GATE</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(HITL_ACTIONS_4_8).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.actKey === k ? 'active' : '') + '" onclick="wikiAct(\'4-8\',\'setAct\',\'' + k + '\')">' + wiki.esc(HITL_ACTIONS_4_8[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<div style="padding:14px 16px;border-radius:14px;background:var(--card-2);border-left:4px solid ' + cur.rColor + ';">' +
                '<div style="font-size:12px;font-weight:700;color:' + cur.rColor + ';margin-bottom:4px;">위험 등급: ' + wiki.esc(cur.risk) + '</div>' +
                '<div style="font-size:14.5px;font-weight:700;color:var(--text-1);">' + wiki.esc(cur.policy) + '</div>' +
              '</div>' +
              '<div class="tip-box"><strong>설계 포인트:</strong> 읽기 전용 작업은 팝업 없이 자동 처리하고, 되돌릴 수 없는 작업만 멈춰 세워야 승인 피로도를 막습니다.</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>사람 승인 게이트 (Interrupt Card)</span><span style="color:' + badgeCol + ';">' + statusBadge + '</span></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(cur.preview) + '</pre>' +
              (!cur.autoOk
                ? '<div class="btn-row">' +
                    '<button type="button" class="pill-btn primary" onclick="wikiAct(\'4-8\',\'decide\',\'approve\')">승인 후 실행</button>' +
                    '<button type="button" class="pill-btn" onclick="wikiAct(\'4-8\',\'decide\',\'edit\')">1줄 수정 후 승인</button>' +
                    '<button type="button" class="pill-btn" style="color:var(--red);" onclick="wikiAct(\'4-8\',\'decide\',\'reject\')">거절 · 실행 차단</button>' +
                  '</div>'
                : '') +
              '<div class="tip-box" style="border-left:3px solid ' + badgeCol + ';">' +
                (s.log ? '<strong>감사 로그 (Audit Log):</strong><br/>' + wiki.esc(s.log) : '<strong>승인 대기 중:</strong> 위 버튼 중 하나를 눌러 HITL 체크포인트의 동작과 감사 로그를 확인해 보세요.') +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });
})(window.WIKI);