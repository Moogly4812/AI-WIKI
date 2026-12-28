/**
 * 나만의 IT·AI 백과사전 — CHAPTER 06 모듈 (units/ch6.js)
 * 포함 단원: 6-1 ~ 6-8 (바이브 코딩·웹앱 제작 전체 8개 단원)
 * 8회차 검수 반영(2026-12 기준): P0-5, P0-17, P0-23~24, E-29~33, P1-24, P1-25, P1-28, P2-1, P2-7, 8-C 저작권·출처·과장 표현 정정
 */
(function (W) {
  'use strict';
  if (!W || typeof W.registerUnit !== 'function') return;

  // 도구 항목 생성 헬퍼
  function mkTool(cat, name, badges, desc, when, start, tip, tier) {
    return { cat: cat, name: name, badges: badges, desc: desc, when: when, start: start, tip: tip, tier: tier || 'free' };
  }

  // 4단계 클릭 팝업 그래픽 도식 생성 헬퍼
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

  // 공통 5섹션 단원 페이지 조립 헬퍼 (공식 출처 블록 포함)
  function buildUnitPage(u, wiki, cfg, labHtml) {
    var refsHtml = cfg.refs && cfg.refs.length
      ? '<div class="tip-box" style="margin-top:16px;"><strong>공식 참고 출처 (2026-12 기준):</strong> ' +
        cfg.refs.map(function (r) {
          return '<a href="' + r.url + '" target="_blank" rel="noopener noreferrer" style="color:var(--blue);text-decoration:underline;margin-right:10px;">' + wiki.esc(r.name) + '</a>';
        }).join('') + '</div>'
      : '';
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
        '<div class="eyebrow">' + (cfg.labEyebrow || 'INTERACTIVE LAB · 교육용 시뮬레이션') + '</div>' +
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
            refsHtml +
          '</div>' +
        '</div>' +
      '</section>' +
      wiki.renderArticleFooter(u)
    );
  }

  // ===========================================================================
  // UNIT 6-1: 바이브 코딩(Vibe Coding)이란? (E-29 할인 가격 계산기, P0-23/24, 8-C 저작권 반영)
  // ===========================================================================
  var VIBE_CASES_6_1 = {
    wiki: {
      label: '나만의 IT·AI 학습 가이드 웹앱 제작',
      trad: '전통 코딩: HTML/CSS/JS 문법 기초 학습 → 레이아웃·다크모드·검색 기능 직접 작성 (수주~수개월)',
      vibe: '[1턴] "고정 엔진 index.html과 챕터별 모듈(.js) 분리 구조로 설계해 줘"\n[2턴] "중복 박스를 줄이고 단색 아이콘 + 상단 빠른 이동 바 적용"\n[3턴] 브라우저에서 직접 클릭·검수 → Git 커밋 → 모듈별로 하나씩 확장',
      verdict: '바이브 코딩 적합! (기획·검수 의도가 명확하고 백엔드 보안 위험이 낮은 정적 웹앱)'
    },
    calc: {
      label: '카페 할인 가격 계산기 (원래 가격 · 할인율 · 수량)',
      trad: '전통 코딩: 입력 UI 작성 + 할인/합계 함수 직접 구현 + 예외 처리 테스트',
      vibe: '[1턴] "원래 가격(원), 할인율(%), 수량(개)을 넣으면 할인 금액과 최종 결제 금액을 계산하는 단일 HTML을 만들어 줘"\n[2턴] "음수·빈칸 입력 방어를 넣고, 손계산 예시 3건(예: 4,500원×3잔 10% 할인 = 12,150원)으로 검산!"\n[3턴] 내 PC에서 더블클릭 실행 → 바로 업무 활용',
      verdict: '바이브 코딩 적합! (단, 금액·할인 계산 결과는 반드시 손계산 샘플 3건과 대조 필수)'
    },
    erp: {
      label: '전사 급여 · 회계 · 결제 시스템 직접 개발',
      trad: '전문 개발팀: 보안 감사 + 트랜잭션 DB 설계 + 법적 컴플라이언스 검증',
      vibe: '[주의!] 겉보기 화면은 AI가 빠르게 그럴듯하게 만들지만, 권한 우회·데이터 유실·결제 이중 처리 같은 치명적 백엔드 보안 결함을 비전공자가 발견하기 어렵습니다.',
      verdict: '바이브 코딩 단독 운영 비추천 — 화면 시안(프로토타입)까지만 만들고 실운영은 전문 개발팀과 협업!'
    }
  };

  W.registerUnit('6-1', {
    analogy: {
      tag: '6-1 역할 비유 · 직접 벽돌을 쌓는 목수(전통 코딩)에서, "도면을 지시하고 완공 상태를 검수하는 건축 총괄 감독(바이브 코딩)"으로의 전환',
      text: '바이브 코딩은 문법을 외워 한 줄씩 타이핑하는 대신, 자연어(한국어)로 원하는 기능과 화면을 AI에게 지시하고 · 실행해 눈으로 확인하고 · 어색한 부분만 고쳐나가며 동작하는 도구를 만드는 방식입니다.'
    },
    videos: [
      { id: 'TImjZnT87ys', title: '바이브코딩 딱 15분 만에 전부 알려드립니다 l 개념, 툴, 사용법', ch: '이동훈의 루트AI · 14분' },
      { id: 'HNtS6WGGhNU', title: '바이브코딩 이 지도 한 장으로 속 시원하게 끝내드립니다', ch: '혼잡스 · 18분' }
    ],
    popups: [
      { step: '01 · 의도 설명 (Prompt)', title: '코딩 문법 대신 "무엇을 만들지" 정의', desc: '문법을 외우기보다 "누가 쓰고, 화면에 무엇이 보이고, 버튼을 누르면 어떻게 변해야 하는지"를 한국어로 또렷하게 설명합니다.', ex: '감독 비유: 목수에게 못질 각도를 지시하지 않고 "왼쪽에 입력칸, 오른쪽에 계산 결과 표를 둬"라고 지시하는 것입니다.' },
      { step: '02 · AI 코드 생성 (Build)', title: 'AI가 HTML · Python · JS 초안 작성', desc: 'Cursor, Claude Code, Gemini 같은 AI 코딩 도구가 파일 생성부터 CSS 디자인, 클릭 로직까지 빠르게 초안을 만듭니다.', ex: '감독 비유: 시공팀(AI)이 지시서를 보고 1차 모델하우스 골조를 빠르게 세워 올립니다.' },
      { step: '03 · 직접 실행 · 검수 (Verify)', title: '눈으로 보고 눌러보며 결함·수식·저작권 확인', desc: '코드를 무조건 믿지 않고 브라우저에서 직접 클릭·계산 검산·모바일 화면을 테스트합니다. 회사 이름으로 외부에 배포할 결과물은 저작권과 보안 문제도 함께 검토해야 합니다.', ex: '감독 비유: 스위치를 직접 눌러보고 "할인율에 음수를 넣으니 금액이 늘어나네, 여기만 고쳐줘"라고 검수합니다.' },
      { step: '04 · 안전 저장 & 반복 (Commit)', title: '작게 고치고 매번 Git 세이브!', desc: '한 번에 10가지 기능을 몰아 시키지 않고 1~2개씩 완성할 때마다 Git 커밋을 찍어두면, AI가 실수로 화면을 망쳐도 빠르게 복구할 수 있습니다.', ex: '안전 습관: 방 하나 완공될 때마다 검수 도장(Git 커밋)을 찍고 다음 단계로 넘어가는 것이 핵심입니다.' }
    ],
    tools: [
      mkTool('브라우저 웹앱 시안 생성', 'Gemini Canvas / Claude Artifacts', ['입문 1순위', '무료 플랜', '외부 통신'],
        '내 PC에 프로그램을 깔지 않고 채팅창에 원하는 도구를 설명하면 오른쪽 미리보기 화면에 실제 작동하는 HTML/React 시안이 바로 뜹니다.',
        '오늘 처음 바이브 코딩으로 카페 할인 계산기·점검표 시안을 가볍게 만들어 보고 싶을 때',
        '채팅창에 "원래 가격, 할인율, 수량을 입력하는 할인 가격 계산기를 다크 모드 단일 HTML로 만들어 줘"라고 입력해 보세요.',
        '결과가 마음에 들면 코드를 복사해 내 PC에 `index.html`로 저장하면 오프라인에서도 실행됩니다.'),
      mkTool('내 PC 폴더 단위 AI 코딩 IDE', 'Cursor / Windsurf / VS Code + Cline', ['실무 1순위', '무료 플랜·오픈소스', '윈도우 실행 가능'],
        'VS Code 화면에서 내 프로젝트 폴더를 통째로 읽고 수정 초안을 제안합니다. 오픈소스 Cline은 로컬 Ollama와 연결해 기밀 폴더에서도 쓸 수 있습니다. (※ 개인용 Gemini Code Assist는 2026-06 중단 → Google Antigravity 제품군 이전, 무료 조건 공식 확인 필요)',
        '단일 파일 실험을 넘어 여러 모듈 파일로 구성된 업무 툴이나 파이썬 자동화를 키울 때',
        '채팅창에 수정할 파일 이름과 바꿀 부분만 좁혀 지시하고, 변경 줄(Diff)을 눈으로 확인한 뒤 승인하세요.',
        '기밀 자료가 포함된 프로젝트는 외부 클라우드 AI IDE 대신 로컬 모델 연결 환경을 우선 검토하세요.'),
      mkTool('터미널 코딩 에이전트', 'Claude Code / Google Antigravity CLI', ['파워유저', '구독·조건 확인', '윈도우 실행 가능'],
        '터미널에서 프로젝트 폴더를 열고 대화하면 파일 검색, 수정, 테스트 실행까지 단계별로 돕습니다. (※ 개인용 Gemini CLI는 2026-06 중단 → Google Antigravity CLI 이전, 무료 조건 확인 필요)',
        '파일이 많아진 프로젝트에서 복사·붙여넣기 없이 폴더 전체를 체계적으로 관리할 때',
        '작업 시작 전 "먼저 수정 계획 3줄만 보여주고 내 확인 후 고쳐줘" 습관이 불필요한 코드 훼손을 크게 줄입니다.',
        '삭제나 외부 전송 명령이 제안되면 실행 전 반드시 내용을 확인하세요.'),
      mkTool('웹 풀스택 시안 빌더', 'Google AI Studio Build / Bolt.new / Lovable', ['시안 제작', '무료 한도', '외부 통신'],
        '프롬프트로 화면·코드·미리보기 링크까지 빠르게 만들어 주는 브라우저 기반 빌더입니다.',
        '아이디어를 클릭 가능한 웹 시안으로 빠르게 확인해 보고 싶을 때',
        '무료 크레딧이 한정되어 있으므로 6-2의 "미니 요구사항서(PRD)"를 미리 정리해 입력하는 편이 알뜰합니다.',
        '생성된 코드는 GitHub로 내보내기(Export)해 두면 내 PC VS Code에서 이어서 유지보수할 수 있습니다.'),
      mkTool('인기 유료 · 에이전트 IDE · CLI', 'Cursor Pro / Claude Pro (Claude Code)', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        '긴 프로젝트 문맥 이해와 다중 파일 수정 안정성이 높아 본격적인 웹앱·자동화 개발에 널리 쓰이는 유료 도구입니다. (외부 통신)',
        '기밀이 없는(또는 승인된) 업무 툴과 웹앱을 매일 제작·개선할 때',
        '항상 Git 커밋과 모듈 분리를 함께 써야 토큰 사용량도 아끼고 회귀 버그도 막습니다.', 'paid'),
      mkTool('인기 유료 · 풀스택 노코드 앱 빌더', 'Lovable Pro / Replit Agent', ['인기 유료 TOP', '월 구독', '외부 통신'],
        '화면뿐 아니라 Supabase 로그인·DB와 호스팅 배포까지 대화만으로 연결해 주는 풀스택 빌더입니다.',
        '개발 환경 세팅 없이 로그인과 DB 저장 기능이 있는 팀 시안을 빠르게 띄울 때',
        '사내 대외비 데이터나 외부 공개 서비스로 전환할 때는 반드시 DB 권한 규칙(RLS)과 보안을 별도 점검하세요.', 'paid')
    ],
    initialState: { caseKey: 'calc' },
    handlers: {
      setCase: function (s, wiki, k) { s.caseKey = k; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('6-1');
      var cur = VIBE_CASES_6_1[s.caseKey] || VIBE_CASES_6_1.calc;
      var ok = s.caseKey !== 'erp';
      return buildUnitPage(u, wiki, {
        headline: '바이브 코딩은 문법을 외우는 공부가 아니라,<br/>"원하는 결과를 명확히 지시하고 눈으로 검수하는" 제작법입니다.',
        sub: '자연어로 AI에게 코드를 맡기고 사람은 기획·테스트·백업에 집중하는 바이브 코딩의 원리, 잘 맞는 과제와 피해야 할 영역, 그리고 결과물 배포 전 확인 사항을 정리합니다.',
        heroRows: [
          { k: '사람의 역할 = 기획자 + 검수 감독', v: '코드를 암기해 치는 대신 ① 무엇을 만들지 또렷이 정의하고 ② 직접 눌러·검산해 테스트하며 ③ Git으로 백업하는 역할에 집중합니다.' },
          { k: '가장 잘 통하는 영역', v: '할인 계산기, 매장 오픈 점검표, 학습 가이드 웹앱, 7장 파이썬 업무 자동화, 회의용 화면 프로토타입(MVP)!' },
          { k: '보안 · 저작권 확인 필수', v: '결제·급여·개인정보 대량 저장 시스템 단독 운영은 금물입니다. 또한 <strong>남의 문서를 AI에 넣을 때와 AI가 만든 글·이미지·코드를 회사 이름으로 외부에 내보낼 때</strong>는 저작권과 사실 오류를 반드시 확인하세요.' }
        ],
        terms: ['프롬프트', 'HTML', 'Git', '프론트엔드'],
        diagTitle: '실패를 줄이는 바이브 코딩 4단계 순환 루프',
        diagSub: '한 번에 완벽을 기대하지 말고, "작게 지시 → 바로 실행 → 눈·수치 검수 → Git 세이브"를 반복합니다.',
        svgNodes: [
          { top: '의도 명확화', mono: '목적 · 화면 · 금지규칙', title: '1. 요구사항 지시', sub: '한국어로 1~2개 기능 요청' },
          { top: 'AI 초안 시공', mono: 'Cursor · Claude · Gemini', title: '2. 코드 자동 생성', sub: '초안 파일 빠르게 작성', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '감독 직접 테스트', mono: '클릭 · 검산 · F12', title: '3. 실행 · 검수 확인', sub: '버그·수식·저작권 점검' },
          { top: '안전망 확보', mono: 'git commit (세이브)', title: '4. 백업 후 다음 기능', sub: '망가져도 직전 시점 원복' }
        ],
        cmpTitle: '전통 코딩 vs 바이브 코딩 핵심 비교',
        cmpHead: ['구분', '전통 코딩', '바이브 코딩 (AI 협업)'],
        cmpRows: [
          ['핵심 역량', '언어 문법 암기 · 직접 타이핑', '문제 정의력 · 요구사항 구조화 · 검수 안목'],
          ['프로토타입 속도', '수일 ~ 수주 소요', '짧은 시간 안에 실제 동작 시안 제작'],
          ['필수 기초 지식', '깊은 프레임워크·알고리즘 문법', 'HTML/JS 구조, F12 에러 복사, Git 백업, .env 보안']
        ],
        qas: [
          ['Q. 코딩을 전혀 몰라도 바이브 코딩으로 끝까지 완성할 수 있나요?', '<strong>작은 업무 도구는 충분히 가능합니다!</strong> 다만 앱이 커질수록 ① 파일 분리 ② F12 콘솔 에러 읽기 ③ Git 커밋 백업 ④ `.env` 보안 — 딱 1~5장에서 다룬 기초 상식이 있어야 중간에 꼬이지 않고 끝까지 관리할 수 있습니다.'],
          ['Q. AI에게 수정을 부탁했더니 새 기능은 됐는데 어제 잘 되던 버튼이 망가졌어요!', '가장 흔한 회귀 버그입니다. ① 수정 전 <strong>Git 커밋</strong> ② <strong>파일을 작게 분리</strong> ③ 지시할 때 <strong>"기존 다른 기능은 건드리지 말고 OOO 부분만 수정해 줘"</strong>를 덧붙이면 사고를 크게 줄일 수 있습니다.']
        ],
        labDesc: '교육용 시뮬레이션입니다(연습용 가상 자료). 만들고 싶은 프로젝트 유형 3가지를 골라 전통 코딩 대비 진행 흐름과 실무 적합도를 비교해 보세요.',
        summary: [
          '<strong>바이브 코딩</strong>은 자연어로 AI에게 초안을 맡기고, 사람은 <strong>기획 · 계산/동작 검수 · Git 안전 백업</strong>을 맡는 제작 방식입니다.',
          '소규모 계산기·점검표·학습 가이드·7장 파이썬 자동화에서 높은 실용성을 발휘하며, <strong>결제·급여·민감 보안 시스템 단독 운영은 피하세요.</strong>',
          '한 번에 다 시키지 말고 <strong>작은 단위 지시 → 실행·검산 확인 → Git 커밋</strong> 루프를 지키고, 회사 명의 배포 전 <strong>저작권과 사실 오류</strong>를 검토하세요.'
        ],
        refs: [
          { name: 'Google 개인용 Gemini Code Assist/CLI 중단·이전 안내', url: 'https://developers.google.com/gemini-code-assist/docs/deprecations/code-assist-individuals' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>프로젝트 유형별 바이브 코딩 적합도</span><span style="color:var(--blue);">CASE CHECK</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(VIBE_CASES_6_1).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.caseKey === k ? 'active' : '') + '" onclick="wikiAct(\'6-1\',\'setCase\',\'' + k + '\')">' + wiki.esc(VIBE_CASES_6_1[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="tip-box"><strong>전통 코딩 방식:</strong><br/>' + wiki.esc(cur.trad) + '</div>' +
              '<div style="padding:13px 15px;border-radius:12px;background:var(--card-2);border-left:4px solid ' + (ok ? 'var(--green)' : 'var(--red)') + ';font-size:13.8px;font-weight:700;color:' + (ok ? 'var(--green)' : 'var(--red)') + ';">' + wiki.esc(cur.verdict) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>바이브 코딩 실전 진행 흐름</span><span style="color:' + (ok ? 'var(--green)' : 'var(--amber)') + ';">WORKFLOW</span></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(cur.vibe) + '</pre>' +
              '<div class="tip-box"><strong>다음 연결:</strong> 선택한 할인 계산기를 AI가 오해 없이 한 번에 알아듣게 쓰는 시방서(PRD) 작성법을 바로 다음 단원(6-2)에서 익힙니다.</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 6-2: 요구사항을 AI가 잘 알아듣게 쓰기 (E-30 카페 매니저 할인 계산기, P1-28 가상 점수 제거)
  // ===========================================================================
  function buildPrd6_2(s) {
    var out = ['# 미니 요구사항 정의서 (AI 코딩용 PRD)\n'];
    out.push('## 1. 목적 및 사용자\n- 카페 매니저가 단체 주문이나 행사 시 원래 가격, 할인율, 수량을 입력해 최종 결제 금액을 빠르게 계산하는 웹 도구');
    if (s.layout) {
      out.push('\n## 2. 화면 구성 (3구역)\n- 상단: 도구 제목 + 다크/라이트 전환 버튼\n- 왼쪽: 메뉴 선택(또는 원래 가격 입력) + 할인율(%) + 수량(개) 입력\n- 오른쪽: 정가 합계, 할인 금액, 최종 결제 금액 카드 + 1줄 영수증 복사 버튼');
    }
    if (s.data) {
      out.push('\n## 3. 샘플 데이터 (구체 수치 · 검산용)\n- M-101 아메리카노 4,500원 / M-204 딸기라떼 6,500원 / M-309 치즈케이크 7,000원\n- 검산 예시: 4,500원 × 3잔(13,500원)에 10% 할인 → 할인 1,350원 / 최종 12,150원');
    }
    if (s.rules) {
      out.push('\n## 4. 하지 않을 일 및 금지 규칙 (경계선)\n- 하지 않을 일: 회원 로그인, 카드 결제 연동, 외부 서버 DB 저장은 만들지 않는다.\n- 제약 규칙: alert()/confirm() 팝업 금지, 빈칸·음수·100% 초과 할인 입력 차단, 모바일 반응형 필수');
    }
    if (s.steps) {
      out.push('\n## 5. 작업 진행 방식\n- 먼저 3단계 구현 계획만 짧게 보여주고 내 확인 후 코드 작성\n- 기존 파일의 다른 기능은 삭제하거나 임의로 축약하지 말 것');
    }
    return out.join('\n');
  }

  W.registerUnit('6-2', {
    analogy: {
      tag: '6-2 역할 비유 · "예쁘고 좋은 집 지어줘" 대신 평수·방 배치·하지 않을 일을 1장에 담은 "건축 시방서(미니 PRD)"',
      text: 'AI가 엉뚱한 화면을 만들고 여러 번 다시 고치게 되는 가장 큰 이유는 지시서가 모호하기 때문입니다. 코딩 전 10줄짜리 미니 요구사항서(목적 · 3구역 · 검산 샘플 · 하지 않을 일)를 먼저 건네면 재작업이 크게 줄어듭니다.'
    },
    videos: [
      { id: 'J9M6ChknPyc', title: "AI한테 코딩 시켰더니 괴물 코드가 나오는 이유? 커서·클로드 코드 시대의 '진짜 PRD' 작성법", ch: 'AI Agent 교육 · 7분' },
      { id: '7_LX2e_-JNg', title: '바이브코딩 EP.02 - 인공지능 친화적 PRD 작성법 (협업의 문법)', ch: 'Beupgo · 23분' },
      { id: 'XKgHmH3gicI', title: '[패스트캠퍼스] 실무에서 바로 쓰는 AI PRD 작성 가이드', ch: '진용진 · 19분' }
    ],
    popups: [
      { step: '요소 1 · 목적과 사용자', title: '누가 · 언제 · 왜 쓰는지 1줄 정의', desc: '"매장 관리 앱 만들어줘" 대신 "카페 매니저가 단체 주문 할인 금액을 계산하는 단일 웹 도구"처럼 좁혀주면 AI가 불필요한 기능을 멋대로 넣지 않습니다.', ex: '시방서 비유: "건물 지어줘"가 아니라 "2인 가족이 주말에 쓸 15평 전원주택"이라고 용도를 못 박는 것입니다.' },
      { step: '요소 2 · 화면 3구역 묘사', title: '상단 · 왼쪽 · 오른쪽 배치 지정', desc: '머릿속 화면을 구역별로 3줄만 적거나, 손그림 스케치 사진(2-5 VLM)을 함께 첨부하면 원하는 레이아웃에 훨씬 가깝게 나옵니다.', ex: '시방서 비유: "왼쪽은 입력 패널, 오른쪽은 최종 금액 카드"처럼 방 배치만 알려줘도 시공 오류가 크게 줄어듭니다.' },
      { step: '요소 3 · 실제 샘플 & 검산 예시', title: '메뉴 샘플 3건 + 정답 검산 예시 1건', desc: 'AI가 임의의 빈 텍스트를 채우지 않도록 실제 쓰는 메뉴코드(M-101, M-204, M-309)와 정답이 명확한 검산 예시 1건을 함께 적어 줍니다.', ex: '검증 포인트: 검산 예시(4,500원×3잔 10% 할인 = 12,150원)를 함께 주면 AI가 수식 실수를 줄입니다.' },
      { step: '요소 4 · 하지 않을 일 (경계선)', title: '로그인 · 결제 · 과잉 기능 제외 선언', desc: '"로그인 넣지 마", "결제 기능 빼줘", "alert() 금지", "기존 기능 삭제 금지"처럼 하지 않을 일을 명시하면 코드가 불필요하게 복잡해지는 것을 막아 줍니다.', ex: '시방서 비유: "무단으로 벽체 철거 금지, 불필요한 지하실 공사 금지"처럼 작업 경계선을 긋는 것입니다.' }
    ],
    tools: [
      mkTool('AI와 대화하며 PRD 작성', 'Gemini / Claude "역질문(인터뷰)" 기법', ['입문 1순위', '무료 플랜', '외부 통신'],
        '처음부터 완벽한 기획서를 쓰려 애쓰지 말고, AI에게 "내가 만들려는 도구의 요구사항서(PRD)를 작성할 건데, 부족한 정보 5가지를 먼저 질문해 줘"라고 요청하는 기법입니다.',
        '만들고 싶은 아이디어는 있는데 무엇을 구체적으로 정해야 할지 막막할 때',
        'AI 질문 5개에 한국어로 답한 뒤 "방금 답변을 바탕으로 개발용 미니 PRD 마크다운 1장으로 정리해 줘"라고 요청하세요.',
        '비전공자도 빠뜨리기 쉬운 예외 조건(빈칸, 음수 입력, 모바일 화면)을 자연스럽게 챙길 수 있습니다.'),
      mkTool('프로젝트 규칙 고정 파일', '`CLAUDE.md` / `.cursorrules` / `GEMINI.md`', ['실무 1순위', '완전 무료', '윈도우 실행 가능'],
        '작업 폴더 최상위에 이 마크다운 파일을 한 번 저장해 두면, AI 코딩 도구가 새 대화를 열 때마다 우리 프로젝트의 디자인·단위·금지 규칙을 먼저 읽습니다.',
        '새 채팅을 열 때마다 "다크모드 유지해 줘", "alert 금지"를 매번 반복해서 붙여넣기 귀찮을 때',
        '폴더에 규칙 파일을 만들고 ① 폴더 구조 ② 디자인 원칙 ③ 하지 않을 일 10줄만 간결하게 적어두세요.',
        '4-3의 `SKILL.md`가 특정 반복 업무 매뉴얼이라면, 이 파일은 프로젝트 전체의 작업 규칙서 역할을 합니다.'),
      mkTool('무료 손그림 스케치 → 화면 명세', 'Excalidraw (excalidraw.com)', ['시각 기획 추천', '완전 무료', '웹 실행'],
        '로그인 없이 웹에서 네모 상자와 화살표로 간단히 화면 스케치를 그려 캡처한 뒤 AI 채팅창에 바로 붙여넣을 수 있습니다.',
        '글로 화면 배치를 설명하기 답답해서 그림으로 AI에게 구도를 전달하고 싶을 때',
        'excalidraw.com에서 상자 3개로 [상단바 / 왼쪽 입력 / 오른쪽 결과]를 그린 뒤 캡처해 Ctrl+V로 넘겨보세요.',
        'VLM(2-5) 능력 덕분에 정교한 시안이 아니라 간단한 네모 그림만으로도 배치 의도가 잘 전달됩니다.'),
      mkTool('마크다운 기획서·할 일 관리', 'VS Code `PRD.md` / `TODO.md` / Notion', ['문서 관리', '무료', '윈도우 실행 가능'],
        '작업 폴더 안에 `PRD.md`와 완료 체크박스(`- [x]`)를 함께 두면, 새 채팅을 열어도 AI가 어디까지 만들었는지 정확히 이어서 작업합니다.',
        '며칠에 걸쳐 기능을 하나씩 추가하면서 방향과 남은 할 일을 잃어버리지 않고 관리할 때',
        '`TODO.md`에서 완료 항목을 `[x]`로 표시하고 "다음 미완료 항목 1개만 구현해 줘"라고 지시하세요.',
        '채팅 기록은 길어지면 잊히지만, 폴더 속 `PRD.md` 파일은 영구적인 설계 기준이 됩니다.'),
      mkTool('인기 유료 · 계획 모드(Plan Mode) 코딩 AI', 'Claude Code Plan Mode / Cursor Plan', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        '요구사항을 넣으면 바로 코드를 수정하지 않고 먼저 수정할 파일과 설계안(Plan)을 보여준 뒤 사람 승인을 받고 시공합니다.',
        '기존 코드가 망가질까 걱정될 때 AI와 먼저 설계 합의를 보고 안전하게 기능을 추가할 때',
        '지시 끝에 "코드 바로 쓰지 말고 먼저 수정 계획만 5줄로 제안해 줘"라고 적으면 무료 도구에서도 유사하게 쓸 수 있습니다.', 'paid')
    ],
    initialState: { layout: true, data: true, rules: true, steps: true },
    handlers: {
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); },
      copyPrd: function (s, wiki) { wiki.copyText(buildPrd6_2(s), '카페 할인 계산기용 미니 PRD가 복사되었습니다.'); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('6-2');
      var prd = buildPrd6_2(s);
      // P1-28: 가상 퍼센트 점수 대신 구성 항목 충족 개수(N / 5)로 표시
      var cnt = 1 + (s.layout ? 1 : 0) + (s.data ? 1 : 0) + (s.rules ? 1 : 0) + (s.steps ? 1 : 0);
      var scoreCol = cnt >= 4 ? 'var(--green)' : (cnt >= 3 ? 'var(--blue)' : 'var(--amber)');
      return buildUnitPage(u, wiki, {
        headline: 'AI가 한 번에 의도를 잘 알아듣는 비결은 코딩 문법이 아니라<br/>"목적 · 화면 · 검산 예시 · 하지 않을 일"을 적은 10줄 시방서(PRD)입니다.',
        sub: '"예쁘고 편하게 만들어줘"는 AI에게 가장 모호한 지시입니다. 카페 매니저용 할인 계산기를 예로 들어, 특히 "하지 않을 일(로그인·결제 제외)"까지 또렷이 적는 방법을 익힙니다.',
        heroRows: [
          { k: '구체적일수록 수정 횟수가 줄어든다', v: '"관리 앱" 대신 "누가 쓰는지 + 화면 3구역 + 검산용 샘플 숫자"를 글머리 기호로 또렷이 적으세요.' },
          { k: '가장 효과적인 팁 = "하지 않을 일" 적기', v: '"로그인 빼줘", "결제 연동 빼줘", "alert() 금지", "기존 기능 삭제 금지"처럼 경계선을 그어 과잉 개조를 막습니다.' },
          { k: '모르면 AI에게 먼저 질문시키기', v: '"코딩 시작 전에 내가 빠뜨린 요구사항 5가지를 먼저 질문해 줘" 한 줄이면 초보자도 촘촘한 시방서를 만들 수 있습니다.' }
        ],
        terms: ['프롬프트', '스킬', 'VLM', 'HTML'],
        diagTitle: '막연한 아이디어가 AI가 잘 이해하는 미니 PRD로 다듬어지는 4단계',
        diagSub: '코드부터 뽑지 않고 3분만 시방서(PRD)를 정리하면 전체 시행착오가 크게 줄어듭니다.',
        svgNodes: [
          { top: '역질문 인터뷰', mono: '부족한 점 5개 질문해 줘', title: '1. 아이디어 구체화', sub: 'AI와 대화하며 빈칸 채우기' },
          { top: '화면 · 검산 샘플', mono: '3구역 + 정답 계산 예시', title: '2. 화면 · 데이터 명시', sub: '메뉴·할인 검산 예시 포함', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '하지 않을 일 선언', mono: '로그인·결제 제외 · 금지규칙', title: '3. 경계선 · 제약 설정', sub: '과잉 기능·버그 사전 차단' },
          { top: '파일 영구 기억', mono: 'PRD.md / CLAUDE.md', title: '4. 계획 확인 후 시공', sub: 'Plan 승인 → 1개씩 구현' }
        ],
        cmpTitle: '모호한 지시 vs AI가 잘 알아듣는 구조화 지시 비교',
        cmpHead: ['항목', '실패하기 쉬운 지시 (모호함)', '성공 확률이 높은 지시 (구조화)'],
        cmpRows: [
          ['화면 배치', '"깔끔하고 보기 좋게 배치해 줘"', '"왼쪽 입력 패널, 오른쪽 최종 금액 카드 2열 구성"'],
          ['기능 동작', '"할인 계산 되게 해줘"', '"가격·할인율·수량 입력 시 음수 차단하고 최종 금액과 복사 버튼 표시"'],
          ['하지 않을 일', '(언급 없음 → AI가 멋대로 로그인 추가)', '"로그인, 결제 연동, 외부 DB 저장은 만들지 말 것"']
        ],
        qas: [
          ['Q. 처음부터 기능 20개를 PRD에 다 적어서 한 번에 만들라고 하면 더 빠르지 않나요?', '<strong>오히려 반대입니다!</strong> 한 번에 기능을 너무 많이 시키면 AI 출력 한도에 걸려 코드가 끊기거나 서로 꼬입니다. 전체 계획은 1장에 적어두되, <strong>"먼저 핵심 1단계(입력 + 계산)만 만들어 줘"</strong>처럼 나눠 시공하는 편이 훨씬 안정적입니다.'],
          ['Q. 디자인 전문 용어(Flexbox, Sticky 등)를 몰라서 구체적으로 못 적겠어요.', '전문 용어가 필요 없습니다! <strong>"스크롤해도 위쪽 메뉴가 상단에 붙어 있게 해줘"</strong>처럼 보이는 대로 쓰거나 마음에 드는 화면 캡처 1장을 보여주면 AI가 코드로 옮겨 줍니다.']
        ],
        labDesc: '교육용 조립기입니다(연습용 가상 자료). 카페 매니저용 할인 계산기 PRD의 구성 블록 4개를 켜고 꺼보며 요구사항서가 어떻게 구체화되는지 확인하고 복사해 보세요.',
        summary: [
          '코딩 전 3분 투자로 <strong>목적 · 화면 3구역 · 검산 샘플 수치 · 하지 않을 일(로그인/결제 제외)</strong>을 적으면 재작업이 크게 줄어듭니다.',
          '무엇을 적어야 할지 막막할 때는 <strong>"코딩 전 나에게 5가지만 먼저 질문해 줘"</strong> 역질문 기법을 활용하세요.',
          '완성된 규칙은 프로젝트 폴더의 <strong>`PRD.md` / `CLAUDE.md`</strong>에 저장해 새 대화에서도 일관성을 유지하세요.'
        ],
        refs: [
          { name: 'Anthropic Claude Code 모범 사례', url: 'https://docs.anthropic.com/en/docs/claude-code/overview' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>미니 PRD 구성 블록 선택</span><span style="color:' + scoreCol + ';">구성 충족 ' + cnt + ' / 5</span></div>' +
            '<div class="lab-body">' +
              '<label class="ios-toggle-row"><span><strong>1. 화면 3구역 배치 명시</strong> (상단·왼쪽 입력·오른쪽 결과)</span><input type="checkbox" class="ios-switch" ' + (s.layout ? 'checked' : '') + ' onchange="wikiAct(\'6-2\',\'toggle\',\'layout\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>2. 메뉴 샘플 &amp; 정답 검산 예시</strong> (M-101 등 3종)</span><input type="checkbox" class="ios-switch" ' + (s.data ? 'checked' : '') + ' onchange="wikiAct(\'6-2\',\'toggle\',\'data\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>3. 하지 않을 일 · 금지 규칙</strong> (로그인·결제 제외, 음수 차단)</span><input type="checkbox" class="ios-switch" ' + (s.rules ? 'checked' : '') + ' onchange="wikiAct(\'6-2\',\'toggle\',\'rules\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>4. 계획 먼저 확인 + 기존 보존</strong> (안전 시공)</span><input type="checkbox" class="ios-switch" ' + (s.steps ? 'checked' : '') + ' onchange="wikiAct(\'6-2\',\'toggle\',\'steps\')" /></label>' +
              '<div class="tip-box"><strong>실무 팁:</strong> 특히 <strong>3번 "하지 않을 일(로그인·결제 제외)"</strong>을 적어두면 AI가 엉뚱한 복잡 기능을 덧붙이지 않습니다(6-7 실습 연결).</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>자동 조립된 AI 코딩용 미니 PRD</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'6-2\',\'copyPrd\')">PRD 복사</button></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(prd) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 6-3: 단일 HTML 앱 vs React 프로젝트 (P1-24 file:// 한계 명시, P2-1 대화 흔적 제거)
  // ===========================================================================
  function diagnose6_3(s) {
    if (s.offline && !s.bigScale) {
      return {
        pick: '단일 HTML 파일 (`index.html` 1개)',
        color: 'var(--green)',
        arch: 'index.html (HTML + CSS + JS 올인원 · 빌드 불필요)',
        reason: 'Node.js·npm 설치 없이 파일 1개를 더블클릭해 오프라인으로 바로 실행할 수 있어, 소규모 계산기·점검표에 가장 가볍고 빠릅니다.'
      };
    }
    if (s.offline && s.bigScale) {
      return {
        pick: '고정 엔진 + 일반 `<script src>` 모듈 분리 구조',
        color: 'var(--blue)',
        arch: 'index.html (고정 엔진) + units/ch1.js ~ ch7.js (일반 스크립트 분리)',
        reason: '단일 HTML이 너무 길어질 때, 일반 `<script src="./units/ch1.js">` 방식으로 분리하면 빌드 없이 오프라인 더블클릭(`file://`)이 동작합니다. (※ 단, `type="module"`이나 `fetch()`를 쓰면 브라우저 보안 정책으로 `file://`에서 막히므로 로컬 서버가 필요합니다!)'
      };
    }
    if (s.needAuth || s.teamDev) {
      return {
        pick: 'React / Next.js 프로젝트 (Vite · TypeScript)',
        color: 'var(--amber)',
        arch: 'React + Tailwind CSS + Supabase/FastAPI 백엔드',
        reason: '로그인·DB 연동·복잡한 다중 페이지·여러 명 협업이 필요하면 화면을 컴포넌트 단위로 관리하고 UI 라이브러리를 바로 붙이는 React 생태계가 유리합니다.'
      };
    }
    if (s.bigScale) {
      return {
        pick: '모듈 분리 정적 앱 또는 Vite + React',
        color: 'var(--blue)',
        arch: '문서·가이드 중심이면 모듈 분리 HTML+JS / 상태가 복잡하면 Vite + React',
        reason: '문서·백과사전 위주라면 빌드 없는 모듈 분리 HTML이 유지보수가 간편하고, 상태 변화가 복잡한 대시보드라면 React로 넘어가는 것이 깔끔합니다.'
      };
    }
    return {
      pick: '단일 HTML 파일로 가볍게 프로토타입 시작!',
      color: 'var(--green)',
      arch: 'index.html 단일 파일 → 커지면 일반 스크립트 분리 또는 React로 진화',
      reason: '처음부터 무거운 React 설정과 싸우다 지치지 말고, 소규모 업무 도구는 단일 HTML 1개로 빠르게 첫 버전을 검증해 보세요.'
    };
  }

  W.registerUnit('6-3', {
    analogy: {
      tag: '6-3 역할 비유 · 설치 없이 바로 굴리는 "캠핑카(단일 HTML)" vs 블록을 끼워 확장하는 "모듈러 주택(분리 JS)" vs 고층 빌딩(React)',
      text: '간단한 할인 계산기를 만들겠다고 대형 크레인(React · npm 빌드)을 부를 필요는 없고, 반대로 수십 개 단원 콘텐츠를 단일 파일 1개에 우겨넣으면 너무 무거워집니다. 규모와 실행 환경에 맞는 그릇을 고르는 안목이 중요합니다.'
    },
    videos: [
      { id: 'Te_bZCtD9Rs', title: '[수동배포꿀팁] 구글 AI 스튜디오 → GitHub → Vercel 수동 배포 | index.html 단일 구조', ch: '한지아 강사 · 4분' }
    ],
    popups: [
      { step: '그릇 1 · 단일 HTML', title: '파일 1개로 끝 (`index.html`)', desc: 'HTML·CSS·JS를 파일 하나에 담아 Node.js 설치나 빌드 과정 없이 더블클릭으로 실행됩니다. 계산기·점검표·1페이지 시안에 적합합니다.', ex: '주의 한계: 파일이 수천 줄을 넘어가면 AI 수정 시 출력 한도에 걸려 코드가 끊기거나 실수가 늘어납니다.' },
      { step: '그릇 2 · 엔진 + 일반 `<script src>` 분리', title: '빌드 없는 중간 확장 (`file://` 조건 주의!)', desc: '공통 엔진(`index.html`)과 데이터·챕터(`.js`)를 일반 `<script src="./units/ch1.js">` 태그로 나누면 빌드 없이 오프라인 더블클릭이 동작합니다. <strong>단, `type="module"`이나 `fetch()`를 쓰면 `file://`에서 브라우저 보안 정책(CORS)에 막히므로</strong> 그럴 땐 Live Server 같은 로컬 서버로 열어야 합니다.', ex: '중요 조건: 일반 `<script src>` 방식일 때만 `file://` 오프라인 더블클릭이 가능합니다!' },
      { step: '그릇 3 · React / Next.js', title: '현대 웹 표준 컴포넌트 프레임워크', desc: '버튼·표·모달을 독립 부품(컴포넌트)으로 관리하고, 무료 UI 라이브러리(shadcn/ui)와 로그인·DB를 매끄럽게 연결합니다.', ex: '빌딩 비유: Node.js + npm 설치와 빌드 단계가 필요하지만, 대규모 상용 웹 서비스와 팀 협업의 표준입니다.' },
      { step: '진화 전략', title: '작게 시작해서 필요할 때 갈아타기', desc: '처음엔 단일 HTML로 아이디어를 검증하고, 콘텐츠가 커지면 일반 스크립트 모듈 분리로, 로그인·DB·협업이 붙으면 React로 단계를 올립니다.', ex: '실무 지혜: 처음부터 복잡한 빌드 오류와 싸우기보다 단일 HTML로 첫 성공을 맛보는 편이 낫습니다.' }
    ],
    tools: [
      mkTool('빌드 없는 단일/모듈 HTML 스택', 'HTML5 + Vanilla JS + `<style>` / Tailwind CDN', ['입문 1순위', '완전 무료', '윈도우 실행 가능'],
        'Node.js나 npm 설치가 어려운 PC에서도 VS Code와 브라우저만으로 바로 시작할 수 있습니다. (※ 완전 오프라인 파일은 외부 CDN 대신 `<style>` 내부 CSS 작성 필요)',
        '혼자 쓰거나 파일·폴더만 건네 오프라인으로 바로 열어보게 할 소규모 업무 툴 제작 시',
        '단일 `index.html`로 시작해 파일이 길어지면 일반 `<script src="./units/...">` 방식으로 나누세요.',
        '`type="module"`이나 `fetch()`를 쓰면 `file://` 더블클릭에서 차단되므로, 오프라인 더블클릭이 필수라면 일반 `<script src>`만 사용하세요.'),
      mkTool('현대 React 입문 템플릿', 'Vite + React + Tailwind CSS', ['React 표준', '완전 무료', '윈도우 실행 가능'],
        '터미널 한 줄(`npm create vite@latest`)로 React 개발 서버를 띄우고 저장 시 화면을 바로 갱신하는 경량 React 환경입니다.',
        '대시보드 차트, 복잡한 필터 상태, 다중 페이지가 필요한 인터랙티브 웹앱을 본격 구축할 때',
        'Node.js(LTS) 설치 후 `npm create vite@latest my-app -- --template react` → `npm install` → `npm run dev`로 시작합니다.',
        'AI 코딩 도구가 가장 풍부하게 학습한 조합 중 하나라 코드 생성 안정성이 높습니다.'),
      mkTool('복사해 쓰는 오픈소스 React UI', 'shadcn/ui', ['디자인 추천', '완전 무료', '오픈소스'],
        'React 프로젝트에서 세련된 버튼, 팝업, 달력, 테이블 코드를 내 폴더로 복사해 쓰는 인기 UI 컴포넌트 모음입니다.',
        'React로 대시보드나 관리 포털을 만들 때 깔끔한 UI 기본 부품을 빠르게 갖추고 싶을 때',
        '코드가 패키지에 숨겨지지 않고 내 폴더에 직접 복사되므로 AI가 원하는 대로 미세 수정하기 편합니다.',
        'React + Tailwind 프로젝트 전용이며 순수 단일 HTML에서는 직접 쓰지 않습니다.'),
      mkTool('풀스택 React 프레임워크', 'Next.js (App Router)', ['상용 서비스 표준', '완전 무료', '윈도우 실행 가능'],
        'React 화면(프론트)과 API 서버(백엔드)를 한 프로젝트에 통합해 로그인 인증과 비밀 API 키 보호를 지원합니다.',
        '정적 앱을 넘어 로그인·DB·비밀 API 키 숨김(백엔드)이 모두 필요한 웹 서비스를 만들 때',
        '단순 사내 계산기·가이드라면 Next.js보다 단일 HTML이나 Vite + React가 훨씬 단순하고 오류가 적습니다.',
        'Vercel 등 호스팅 플랫폼과 연동해 자동 빌드·배포하기 편리합니다.'),
      mkTool('인기 유료 · React + DB AI 빌더', 'v0 by Vercel / Lovable / Bolt.new', ['인기 유료 TOP', '월 구독', '외부 통신'],
        '내 PC에 Node.js를 깔지 않고 브라우저에서 React + Next.js + shadcn/ui 시안을 AI가 빌드하고 미리보기까지 제공합니다.',
        'React 스타일의 세련된 UI 시안을 빠르게 뽑아 보고 싶을 때',
        '무료 크레딧으로 UI 구조를 먼저 시험해 보고, 소스를 GitHub로 받아 로컬에서 다듬을 수 있습니다.', 'paid'),
      mkTool('인기 유료 · 파이썬 데이터 웹앱', 'Streamlit (오픈소스 무료) / Cloud 유료', ['파이썬 특화', '로컬 무료·클라우드 유료', '윈도우 실행 가능'],
        'HTML이나 React를 배우지 않고 파이썬 코드만으로 엑셀 업로드·그래프 웹 툴을 띄워 줍니다.',
        '7장 파이썬 엑셀/로그 스크립트에 간단한 웹 화면만 씌우고 싶을 때',
        'Streamlit 오픈소스 자체는 무료라 내 PC나 사내 Docker 서버에서 외부 전송 없이 바로 띄울 수 있습니다.', 'paid')
    ],
    initialState: { offline: true, bigScale: true, needAuth: false, teamDev: false },
    handlers: {
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('6-3');
      var res = diagnose6_3(s);
      return buildUnitPage(u, wiki, {
        headline: '가벼운 툴은 "단일 HTML", 콘텐츠가 커지면 "모듈 분리 JS",<br/>로그인·협업 서비스는 "React"가 알맞습니다.',
        sub: '무조건 최신 프레임워크가 좋은 것도, 무조건 파일 1개에 다 우겨넣는 것도 정답이 아닙니다. 실행 환경(오프라인 더블클릭 여부)과 규모에 맞는 그릇을 고르는 기준을 정리합니다.',
        heroRows: [
          { k: '단일 HTML이 유리한 곳', v: '설치·빌드 없이 1,000줄 이하 계산기, 점검표, 오프라인 공유 도구에 가장 가볍고 빠릅니다.' },
          { k: '모듈 분리 HTML+JS의 정확한 조건', v: '일반 <code>&lt;script src&gt;</code> 방식일 때만 오프라인 더블클릭(<code>file://</code>)이 동작합니다. <strong><code>type="module"</code>이나 <code>fetch()</code>를 쓰면 <code>file://</code>에서 브라우저 보안에 막히므로</strong> 로컬 서버가 필요합니다.' },
          { k: 'React / Next.js가 유리한 곳', v: '로그인·공용 DB 저장·복잡한 대시보드·팀 단위 협업이 필요한 본격 웹 서비스로 커질 때 전환합니다.' }
        ],
        terms: ['HTML', 'JavaScript', '프론트엔드', 'GitHub'],
        diagTitle: '프로젝트 규모 성장에 따른 웹앱 구조 단계별 선택',
        diagSub: '가장 가벼운 그릇에서 시작해 한계가 느껴질 때만 다음 단계로 올라가는 것이 실용적입니다.',
        svgNodes: [
          { top: '1단계 · 초경량', mono: 'index.html (1파일)', title: '단일 HTML 앱', sub: '계산기 · 점검표 · 시안' },
          { top: '2단계 · 콘텐츠 확장', mono: '일반 <script src> 분리', title: '모듈 분리 정적 앱', sub: 'file:// OK (fetch·module X)', col: 'var(--blue)', soft: 'var(--blue-soft)' },
          { top: '3단계 · 복잡 UI', mono: 'Vite + React + Tailwind', title: 'React 프론트엔드', sub: '컴포넌트 · 대시보드 · 차트', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '4단계 · 정식 서비스', mono: 'Next.js + 백엔드 DB', title: '풀스택 웹 서비스', sub: '로그인 · DB · 팀 협업' }
        ],
        cmpTitle: '단일 HTML vs 모듈 분리 JS vs React 정면 비교',
        cmpHead: ['비교 항목', '단일 HTML', '모듈 분리 (일반 script)', 'React / Next.js'],
        cmpRows: [
          ['사전 설치 (Node/npm)', '불필요', '불필요', '필수 (npm install · 빌드)'],
          ['오프라인 더블클릭 (`file://`)', '바로 열림 (외부 CDN 제외)', '일반 `<script src>`일 때만 열림 (`type="module"`·`fetch()`는 막힘)', '불가 (로컬 서버·빌드 필요)'],
          ['AI 확장 시 끊김 위험', '1,500줄↑ 끊김 주의', '파일별 분리로 안정적', '컴포넌트 분리로 확장 우수'],
          ['어울리는 프로젝트', '할인 계산기, 점검표', '학습 가이드, 매뉴얼 포털', '로그인·DB·대규모 웹 서비스']
        ],
        qas: [
          ['Q. 단일 HTML 파일이 너무 길어지면 AI 수정 시 왜 자꾸 끊기고 오류가 나나요?', '파일 1개가 수천 줄을 넘어가면 AI의 1회 출력 토큰 한도에 걸려 코드 뒷부분이 잘리거나 앞뒤 괄호 짝이 어긋나기 쉽기 때문입니다. 고정 엔진(`index.html`)과 콘텐츠 모듈(`.js`)로 쪼개 한 번에 1개 파일씩 수정하면 이런 끊김을 크게 줄일 수 있습니다.'],
          ['Q. 모듈 분리 HTML에서 `fetch("data.json")`을 썼더니 로컬 더블클릭에서 에러가 나요!', '브라우저 보안 정책(CORS) 때문에 <strong>`file://` 경로에서는 `fetch()`와 `&lt;script type="module"&gt;`가 차단</strong>됩니다. 더블클릭 오프라인 실행이 꼭 필요하다면 일반 `&lt;script src&gt;` 방식을 쓰거나, 개발 중에는 VS Code의 Live Server(`http://127.0.0.1`)로 열어 테스트하세요.']
        ],
        labDesc: '교육용 구조 선택 시뮬레이션입니다. 만들려는 웹앱의 조건 4개 스위치를 눌러 가장 알맞은 구조와 주의사항을 확인해 보세요.',
        summary: [
          '<strong>1,000줄 이하 소형 도구</strong>는 설치·빌드 없는 <strong>단일 HTML</strong>로 가볍게 시작하세요.',
          '빌드 없이 콘텐츠를 키울 땐 <strong>일반 `&lt;script src&gt;` 모듈 분리</strong>가 유용합니다(단, `type="module"`·`fetch()`는 `file://`에서 막힘).',
          '<strong>로그인 · DB · 복잡한 상태 관리 · 팀 협업</strong>이 필요해지면 <strong>React / Next.js</strong>로 확장하세요.'
        ],
        refs: [
          { name: 'MDN: JavaScript 모듈 및 CORS 안내', url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Guide/Modules' },
          { name: 'Vite 공식 시작 가이드', url: 'https://vite.dev/guide/' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>내 웹앱 조건 선택</span><span style="color:var(--blue);">ARCHITECTURE</span></div>' +
            '<div class="lab-body">' +
              '<label class="ios-toggle-row"><span><strong>Node.js 설치 없이 오프라인 더블클릭</strong> 실행 필요</span><input type="checkbox" class="ios-switch" ' + (s.offline ? 'checked' : '') + ' onchange="wikiAct(\'6-3\',\'toggle\',\'offline\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>콘텐츠·화면이 10개 이상</strong>으로 계속 커질 예정</span><input type="checkbox" class="ios-switch" ' + (s.bigScale ? 'checked' : '') + ' onchange="wikiAct(\'6-3\',\'toggle\',\'bigScale\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>회원 로그인 · 공용 DB 저장 · 비밀 API</strong> 필요</span><input type="checkbox" class="ios-switch" ' + (s.needAuth ? 'checked' : '') + ' onchange="wikiAct(\'6-3\',\'toggle\',\'needAuth\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>개발자 여러 명과 함께 장기 협업</strong> 프로젝트</span><input type="checkbox" class="ios-switch" ' + (s.teamDev ? 'checked' : '') + ' onchange="wikiAct(\'6-3\',\'toggle\',\'teamDev\')" /></label>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>추천 아키텍처 진단</span><span style="color:' + res.color + ';">BEST FIT</span></div>' +
            '<div class="lab-body">' +
              '<div style="padding:16px;border-radius:14px;background:var(--card-2);border-left:4px solid ' + res.color + ';">' +
                '<div style="font-size:12px;font-weight:700;color:' + res.color + ';margin-bottom:4px;">추천 구조</div>' +
                '<div style="font-size:18px;font-weight:700;color:var(--text-1);">' + wiki.esc(res.pick) + '</div>' +
              '</div>' +
              '<pre class="code-pre">권장 구성:\n' + wiki.esc(res.arch) + '</pre>' +
              '<div class="tip-box"><strong>선택 이유:</strong> ' + wiki.esc(res.reason) + '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 6-4: UI/UX 레이아웃과 디자인 시스템 (E-31 M-204 딸기라떼 메뉴 카드, P1-28 점수→원칙 적용 표시)
  // ===========================================================================
  W.registerUnit('6-4', {
    analogy: {
      tag: '6-4 역할 비유 · 사방에 빨강·파랑 테두리 박스를 친 "동네 전단지" vs 여백과 글자 크기로 시선을 이끄는 "갤러리 전시관"',
      text: 'AI가 처음 짠 화면이 어수선해 보이는 이유는 색을 너무 많이 쓰고 모든 글마다 네모 박스를 씌우기 때문입니다. ① 중복 박스 덜어내기 ② 넉넉한 여백 ③ 강조색 1개 절제 ④ 글자 크기 위계 — 이 4가지만 지켜도 화면이 훨씬 정돈됩니다.'
    },
    videos: [
      { id: 'ZT1UZQCTj_U', title: '나만 모르고 있는 UI 디자인을 위한 10가지 원칙', ch: 'Madia Designer · 10분' },
      { id: '4aF_IQJeFpg', title: '앱 디자인 레이아웃과 그리드 시스템 - UXUI 디자인 강좌 2-2', ch: '디자인베이스 · 7분' },
      { id: 'f930uBcMj7w', title: "'파운데이션'을 알아야 디자인 시스템을 만들 수 있다 (Design System & Token)", ch: '디자이너 DK · 9분' }
    ],
    popups: [
      { step: '원칙 1 · 박스 다이어트', title: '네모 테두리 대신 "여백과 얇은 구분선"', desc: '모든 항목을 굵은 박스 안에 가두면 화면이 답답하고 시선이 흩어집니다. 진짜 구분해야 할 영역만 카드로 남기고 나머지는 여백과 1px 선으로 열어두세요.', ex: '갤러리 비유: 액자 안에 또 액자를 넣지 않고 넓은 벽(여백) 위에 작품을 걸어야 시선이 모입니다.' },
      { step: '원칙 2 · 색상은 1개만 강조', title: '60-30-10 배색 & 단색 아이콘', desc: '배경(60%)과 중립 텍스트(30%)는 무채색으로 차분하게 깔고, 핵심 버튼과 현재 위치에만 포인트 색상 1개(10%, 예: 블루)를 절제해 씁니다.', ex: '신호등 비유: 화면에 알록달록한 배지가 너무 많으면 정작 눌러야 할 핵심 버튼이 눈에 안 띕니다.' },
      { step: '원칙 3 · 디자인 토큰 (CSS 변수)', title: '`--bg`, `--text-1`, `--blue` 중앙 관리', desc: '색상 코드(`#0A84FF`)를 여러 곳에 흩어 적지 않고 맨 위 `:root` 변수(디자인 토큰)로 한 번 정의하면, 다크/라이트 모드 전환과 일괄 수정이 간편해집니다.', ex: '표준 규격: 변수 이름만 참조하므로 테마가 바뀌어도 본문 코드를 다시 고칠 필요가 없습니다.' },
      { step: '원칙 4 · 반응형과 접근성 대비', title: '제목·본문·보조 3단 위계 + 명도 대비 4.5:1 이상', desc: '제목·본문·보조 글자 크기 차이를 분명히 두고, 흐린 글자가 배경에 묻히지 않도록 충분한 명도 대비(WCAG 4.5:1 권장)와 모바일 1열 전환을 챙깁니다.', ex: '신문 비유: 헤드라인·본문·주석 크기가 뚜렷해야 읽는 순서가 자연스럽게 잡힙니다.' }
    ],
    tools: [
      mkTool('UI 레이아웃 레퍼런스 모음', 'Mobbin / Dribbble / Land-book', ['영감 참고', '무료 탐색', '웹 조회'],
        '실제 검증된 앱과 웹사이트의 화면 배치를 캡처로 모아둔 디자인 참고 사이트입니다.',
        'AI에게 "예쁘게 만들어줘" 대신 보여줄 깔끔한 레퍼런스 레이아웃을 찾고 싶을 때',
        '마음에 드는 화면 1장을 캡처해 AI에게 "이 화면의 여백·폰트 위계·무채색 톤을 참고해서 다듬어 줘"라고 전달하세요.',
        '타인의 브랜드 로고·이미지를 그대로 베끼지 말고 여백 비율과 정보 구조만 참고하세요.'),
      mkTool('단색 SVG 아이콘 세트', 'Lucide Icons (lucide.dev)', ['감성 추천', '완전 무료', '오픈소스'],
        '알록달록한 이모지 대신 선 굵기가 통일된 깔끔한 단색 선 아이콘을 무료(ISC 라이선스)로 제공합니다.',
        'AI가 화면 곳곳에 넣어둔 이모지 때문에 업무 도구가 산만해 보일 때',
        'AI 프롬프트에 "이모지 대신 단색 선형 SVG 아이콘(stroke=currentColor)만 사용해 줘" 한 줄을 넣으세요.',
        '`stroke="currentColor"`를 쓰면 다크/라이트 모드 전환 시 아이콘 색상도 자동으로 따라갑니다.'),
      mkTool('색상 대비 · 접근성 검증기', 'Realtime Colors / WebAIM Contrast Checker', ['가독성 필수', '완전 무료', '웹 실행'],
        '배경색과 글자색 조합이 다크 모드와 라이트 모드에서 웹 접근성 대비 기준(일반 텍스트 4.5:1 이상)을 통과하는지 점검합니다.',
        '다크 모드에서는 괜찮은데 라이트 모드로 바꿨더니 보조 글자가 흐릿해 잘 안 읽힐 때',
        '보조 텍스트(`--text-3`)가 배경과 대비 4.5:1 이상 나오는지 WebAIM에 색상 코드를 넣어 직접 확인하세요.',
        '순백(`#FFF`) 배경 대신 살짝 따뜻한 회색(`#F7F7F5`)을 깔고 카드만 흰색(`#FFF`)으로 올리면 층위가 살아납니다.'),
      mkTool('무료 한글 웹폰트', 'Pretendard / IBM Plex Sans KR', ['가독성 추천', '오픈폰트 무료', '상업 무료'],
        '한글·영문·숫자 조화가 뛰어난 대표 무료 웹폰트입니다. 코드·품번·금액에는 고정폭 폰트(`JetBrains Mono`)를 섞으면 정렬이 깔끔합니다.',
        '기본 시스템 폰트의 답답한 자간을 벗어나 또렷한 한글 가독성을 얻고 싶을 때',
        '본문 줄간격(`line-height`)은 1.6 내외, 제목 자간(`letter-spacing`)은 `-0.025em`으로 살짝 좁히면 단정해집니다.',
        '완전 오프라인 파일이라면 Google Fonts CDN이 안 열릴 때를 대비해 기본 시스템 한글 폰트를 뒤에 꼭 적어두세요.'),
      mkTool('인기 유료 · 실무 UI 디자인 & 코드 연동', 'Figma Professional + Dev Mode', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        '디자인 토큰(Variables)으로 다크/라이트 모드를 관리하고, Dev Mode와 Figma MCP를 통해 여백과 CSS 값을 AI 코딩 도구로 넘깁니다.',
        '팀 공용 사내 포털 여러 페이지에 통일된 디자인 시스템을 장기적으로 유지할 때',
        '개인 학습·단일 화면 스케치는 Figma 무료 플랜만으로도 핵심 기능을 대부분 쓸 수 있습니다.', 'paid')
    ],
    initialState: { lessBox: true, space: true, oneAccent: true, typo: true },
    handlers: {
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); },
      setBad: function (s, wiki) { s.lessBox = false; s.space = false; s.oneAccent = false; s.typo = false; wiki.renderMain(); },
      setGood: function (s, wiki) { s.lessBox = true; s.space = true; s.oneAccent = true; s.typo = true; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('6-4');
      var wrapStyle = s.lessBox
        ? 'padding:' + (s.space ? '22px 20px' : '10px') + ';border-radius:16px;background:var(--bg-elevated);border:1px solid var(--sep);'
        : 'padding:' + (s.space ? '18px' : '8px') + ';border-radius:4px;background:var(--card-2);border:2px solid #FF9F0A;';
      var rowStyle = s.lessBox
        ? 'padding:' + (s.space ? '12px 0' : '4px 0') + ';border-bottom:1px solid var(--sep);'
        : 'padding:' + (s.space ? '10px' : '4px') + ';margin-bottom:6px;border:2px dashed #FF453A;background:var(--card);';
      var titleStyle = s.typo
        ? 'font-size:19px;font-weight:700;letter-spacing:-0.02em;color:var(--text-1);margin-bottom:' + (s.space ? '6px' : '2px') + ';'
        : 'font-size:14px;font-weight:500;color:var(--text-2);margin-bottom:2px;';
      var badge1 = s.oneAccent
        ? 'padding:3px 9px;border-radius:99px;font-size:11px;font-weight:700;background:var(--blue-soft);color:var(--blue);'
        : 'padding:3px 7px;border-radius:3px;font-size:11px;font-weight:700;background:#FF2D55;color:#FFF;';
      var badge2 = s.oneAccent
        ? 'padding:3px 9px;border-radius:99px;font-size:11px;font-weight:600;background:var(--card-2);color:var(--text-2);'
        : 'padding:3px 7px;border-radius:3px;font-size:11px;font-weight:700;background:#AF52DE;color:#FFF;';
      var btnStyle = s.oneAccent
        ? 'padding:8px 16px;border-radius:99px;font-size:12.5px;font-weight:700;background:var(--blue);color:#FFF;'
        : 'padding:6px 10px;border-radius:3px;font-size:12px;font-weight:700;background:#FFCC00;color:#000;border:2px solid #FF3B30;';
      // P1-28: 가상 100점 점수 대신 4대 원칙 적용 개수(N / 4)로 표시
      var applied = (s.lessBox ? 1 : 0) + (s.space ? 1 : 0) + (s.oneAccent ? 1 : 0) + (s.typo ? 1 : 0);
      return buildUnitPage(u, wiki, {
        headline: '정돈된 UI는 장식을 더하는 게 아니라<br/>"불필요한 박스 · 잡색을 덜어내고 여백과 위계를 살리는" 기술입니다.',
        sub: 'AI가 만든 투박한 화면을 깔끔한 실무 도구로 바꾸는 4가지 디자인 시스템 원칙(박스 절제 · 여백 · 강조색 1개 · 디자인 토큰)을 카페 메뉴 카드 미리보기로 직접 비교해 봅니다.',
        heroRows: [
          { k: '가장 체감이 큰 1순위 수정', v: '항목마다 씌워진 중복 테두리 박스를 벗겨내고 <strong>넉넉한 여백 + 얇은 1px 구분선</strong>만 남겨보세요.' },
          { k: '색상 절제 (60-30-10 규칙)', v: '배경·글자는 차분한 무채색으로, 시선을 끌 핵심 버튼·링크에만 <strong>강조색 1개</strong>(예: 블루)를 절제해 씁니다.' },
          { k: '디자인 토큰 (CSS 변수) & 대비 점검', v: '`:root`에 색상과 여백 변수를 모아두면 다크/라이트 모드 관리가 쉬워지며, 보조 글자도 충분한 명도 대비(4.5:1 이상 권장)를 확보하세요.' }
        ],
        terms: ['CSS', 'HTML', '프론트엔드', '프롬프트'],
        diagTitle: '어수선한 화면을 깔끔한 UI로 바꾸는 디자인 시스템 4기둥',
        diagSub: '이 4가지 원칙을 AI 프롬프트에 그대로 적어주기만 해도 화면의 가독성이 크게 개선됩니다.',
        svgNodes: [
          { top: '원칙 1 · 덜어내기', mono: '중복 박스 제거 · 1px 선', title: '여백 중심 레이아웃', sub: '정보 호흡 공간 확보' },
          { top: '원칙 2 · 색상 절제', mono: '무채색 + Accent 1색', title: '색상 · 아이콘 통일', sub: '이모지 대신 단색 SVG', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '원칙 3 · 글자 위계', mono: '제목 · 본문 · 보조 3단', title: '타이포그래피 질서', sub: '읽는 순서 자연 안내' },
          { top: '원칙 4 · 변수 관리', mono: '--bg / --text-1 / --blue', title: '디자인 토큰화', sub: '다크·라이트 · 접근성 대비' }
        ],
        cmpTitle: '초보자 AI 기본 화면(Before) vs 디자인 시스템 적용(After)',
        cmpHead: ['요소', '기본 출력 (Before)', '디자인 시스템 적용 (After)'],
        cmpRows: [
          ['구역 구분', '카드 안에 또 카드, 두꺼운 점선 테두리 남발', '오픈 캔버스 + 넓은 여백 + 1px 얇은 구분선'],
          ['색상 · 아이콘', '원색 배지 남용 + 알록달록 이모지 혼재', '무채색 단계 + 포인트 1색 + 단색 SVG 아이콘'],
          ['글자 · 모바일', '제목·본문 크기 비슷, 좁은 화면 가로 넘침', '뚜렷한 3단 크기 + 모바일 1열 전환·대비 확보']
        ],
        qas: [
          ['Q. AI에게 디자인을 깔끔하게 다듬어 달라고 할 때 잘 통하는 지시 문장이 뭔가요?', '<strong>"불필요한 중첩 테두리 박스를 제거하고, 무채색 배경에 강조색은 블루 1개만 쓰며, 이모지 대신 단색 SVG 아이콘과 넉넉한 여백, 뚜렷한 제목/본문 크기 차이로 다듬어 줘"</strong>라고 요청해 보세요.'],
          ['Q. 다크 모드와 라이트 모드를 둘 다 만들면 코드가 2배로 복잡해지지 않나요?', '<strong>아닙니다!</strong> `html[data-theme="dark"]`와 `light`에 CSS 색상 변수 10~15개만 정의해 두면 본문 코드는 고치지 않고도 일관되게 테마를 전환할 수 있습니다.']
        ],
        labDesc: '교육용 UI 비교 체험실입니다(연습용 가상 자료). 왼쪽의 4가지 원칙 스위치를 끄고 켜보며 `M-204 딸기라떼` 메뉴 카드의 가독성이 어떻게 달라지는지 직접 비교해 보세요.',
        summary: [
          '<strong>박스 다이어트(중복 테두리 제거) + 넉넉한 여백 + 강조색 1개 + 단색 아이콘</strong> 4가지만 지켜도 화면이 훨씬 정돈됩니다.',
          '색상과 폰트 크기를 <strong>CSS 변수(디자인 토큰)</strong>로 모아두고, 다크/라이트 모드 모두 텍스트 명도 대비(4.5:1 이상 권장)를 확인하세요.',
          '디자인 용어를 몰라도 <strong>참고 화면 캡처 1장</strong>과 4대 원칙을 AI에 전달하면 정돈된 UI를 얻는 데 큰 도움이 됩니다.'
        ],
        refs: [
          { name: 'WebAIM 색상 대비 검사기 (WCAG)', url: 'https://webaim.org/resources/contrastchecker/' },
          { name: 'MDN: CSS 사용자 지정 속성(변수)', url: 'https://developer.mozilla.org/ko/docs/Web/CSS/Using_CSS_custom_properties' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>디자인 시스템 4대 스위치</span><div class="btn-row">' +
              '<button type="button" class="pill-btn" style="padding:3px 9px;font-size:11.5px;" onclick="wikiAct(\'6-4\',\'setBad\')">Before (0/4)</button>' +
              '<button type="button" class="pill-btn primary" style="padding:3px 9px;font-size:11.5px;" onclick="wikiAct(\'6-4\',\'setGood\')">After (4/4)</button>' +
            '</div></div>' +
            '<div class="lab-body">' +
              '<label class="ios-toggle-row"><span><strong>1. 박스 다이어트</strong> · 중복 점선 테두리 제거</span><input type="checkbox" class="ios-switch" ' + (s.lessBox ? 'checked' : '') + ' onchange="wikiAct(\'6-4\',\'toggle\',\'lessBox\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>2. 넉넉한 여백 (Spacing)</strong> · 답답함 해소</span><input type="checkbox" class="ios-switch" ' + (s.space ? 'checked' : '') + ' onchange="wikiAct(\'6-4\',\'toggle\',\'space\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>3. 강조색 1개 절제</strong> · 원색 잡색 제거</span><input type="checkbox" class="ios-switch" ' + (s.oneAccent ? 'checked' : '') + ' onchange="wikiAct(\'6-4\',\'toggle\',\'oneAccent\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>4. 타이포그래피 위계</strong> · 제목/본문 크기 대비</span><input type="checkbox" class="ios-switch" ' + (s.typo ? 'checked' : '') + ' onchange="wikiAct(\'6-4\',\'toggle\',\'typo\')" /></label>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>실시간 UI 미리보기 (M-204 딸기라떼)</span><span style="color:' + (applied === 4 ? 'var(--green)' : (applied >= 2 ? 'var(--amber)' : 'var(--red)')) + ';">원칙 적용 ' + applied + ' / 4</span></div>' +
            '<div class="lab-body">' +
              '<div style="' + wrapStyle + '">' +
                '<div style="display:flex;gap:6px;margin-bottom:8px;"><span style="' + badge1 + '">M-204</span><span style="' + badge2 + '">음료 · 계절 한정</span></div>' +
                '<div style="' + titleStyle + '">딸기라떼 (M-204) 메뉴 카드</div>' +
                '<div style="' + rowStyle + 'font-size:13px;color:var(--text-2);">판매 가격: 6,500원 · 분류: 음료</div>' +
                '<div style="' + rowStyle + 'font-size:13px;color:var(--text-2);">운영상태: 계절 한정 판매 중 (1-4 메뉴 DB 연동 예시)</div>' +
                '<div style="margin-top:12px;"><button type="button" style="' + btnStyle + '">메뉴 상세 보기 →</button></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 6-5: 에러 메시지 읽고 AI로 디버깅하기 (개인 ID 제거, 과장 표현 정리)
  // ===========================================================================
  var ERRORS_6_5 = {
    notFound: {
      label: '404 Not Found (파일 못 찾음)',
      raw: 'GET https://username.github.io/my-wiki/units/ch6.js net::ERR_ABORTED 404 (Not Found)',
      meaning: '브라우저가 `units/ch6.js` 파일을 찾으러 갔는데 그 위치에 없거나 파일 이름 대소문자(`Ch6.js` vs `ch6.js`)가 달라서 못 불러온 상태입니다.',
      fix: '① 저장소 `units` 폴더 안에 정확한 소문자 `ch6.js`가 있는지 확인 ② `index.html`의 `<script src="./units/ch6.js">` 경로 철자 확인!',
      prompt: 'F12 Network 탭에서 아래 404 오류가 떴어.\n[에러 원문] GET .../units/ch6.js 404 (Not Found)\n내 폴더 구조는 index.html 옆에 units/ch6.js가 있어. 경로와 대소문자 원인을 점검해 줘.'
    },
    typeErr: {
      label: 'TypeError: Cannot read properties of null',
      raw: 'Uncaught TypeError: Cannot read properties of null (reading \'innerHTML\')\n    at renderMain (index.html:612:14)',
      meaning: '코드 612번째 줄에서 화면 요소(`document.getElementById(...)`)를 찾아 글자를 넣으려 했는데, HTML에 그 ID가 없어서 빈 값(`null`)을 건드렸다는 뜻입니다.',
      fix: 'HTML의 `id="appMain"` 철자와 JS의 `getElementById("appMain")` 철자가 같은지, 또는 HTML이 그려지기 전에 JS가 먼저 실행됐는지 확인합니다.',
      prompt: '아래 콘솔 에러를 고쳐줘. 다른 코드는 건드리지 말고 원인 줄만 수정해 줘.\n[에러 원문] Uncaught TypeError: Cannot read properties of null (reading \'innerHTML\') at index.html:612\n[상황] 버튼 클릭 직후 화면이 비어 버림.'
    },
    syntax: {
      label: 'SyntaxError: Unexpected token (괄호·따옴표 누락)',
      raw: 'Uncaught SyntaxError: Unexpected end of input (units/ch6.js:480)',
      meaning: '파일 생성이 중간에 끊겼거나, 중괄호 `}` · 소괄호 `)` · 작은따옴표 `\'` 하나가 짝이 맞지 않아 브라우저가 파일 전체를 읽지 못한 상태입니다.',
      fix: 'VS Code에서 해당 파일을 열면 오른쪽 스크롤바와 하단 `Problems` 탭에 짝이 안 맞는 정확한 줄이 표시됩니다.',
      prompt: 'units/ch6.js 480번째 줄 부근에서 SyntaxError: Unexpected end of input 오류가 나.\n열린 괄호나 문자열 따옴표가 닫히지 않은 부분을 찾아 수정해 줘.'
    },
    cache: {
      label: '올렸는데 옛날 화면이 그대로 뜸 (캐시)',
      raw: '(콘솔 에러 없음 · GitHub에 새 파일을 올렸는데 사이트에 반영 안 됨)',
      meaning: '코드 에러가 아니라 ① 배포 반영(보통 30초~2분) 중이거나 ② 브라우저가 이전에 받아둔 옛날 파일을 기억(캐시)해 보여주는 현상입니다.',
      fix: '1~2분 기다린 뒤 PC에서는 `Ctrl + Shift + R`(강력 새로고침), 스마트폰은 시크릿 창으로 열어 최신본인지 확인하세요.',
      prompt: 'GitHub Pages에 새 파일을 커밋했는데 변경이 안 보여. Actions 탭 배포 완료 여부와 브라우저 캐시 우회 방법을 알려줘.'
    }
  };

  W.registerUnit('6-5', {
    analogy: {
      tag: '6-5 역할 비유 · "차가 이상해요"라고만 말하지 않고, "계기판 경고등(F12 콘솔 에러)을 사진 찍어 정비사(AI)에게 보여주기"',
      text: '빨간색 에러 메시지는 실패의 증거가 아니라 "어느 파일 몇 번째 줄이 왜 멈췄는지 알려주는 진단서"입니다. F12 콘솔의 빨간 글씨 원문을 그대로 복사해 AI에게 전달하면 많은 오류의 원인을 빠르게 찾는 데 도움이 됩니다.'
    },
    videos: [
      { id: '7lhh1W3iHZE', title: '바이브 코딩의 시작과 끝, 디버깅 | 실력있는 개발자의 필수 무기', ch: '제로원 · 10분' },
      { id: 'ZaOZFkHTloM', title: 'Debugging JavaScript in Chrome DevTools', ch: 'xplodivity · 12분', lang: 'en' }
    ],
    popups: [
      { step: '01 · 진단실 열기 (F12)', title: 'Chrome DevTools · Console & Network', desc: '화면이 하얗거나 버튼이 먹통일 때 키보드 `F12`를 누르세요. `Console` 탭의 빨간 글씨와 `Network` 탭의 빨간 `404`가 가장 확실한 단서입니다.', ex: '정비 비유: 보닛을 열어 진단 스캐너(F12)를 꽂는 첫 동작입니다.' },
      { step: '02 · 에러 원문 읽는 3포인트', title: '① 에러 종류 ② 이유 ③ 파일명:줄번호', desc: '영어 문장을 다 해석할 필요 없습니다. 맨 앞 이름(`SyntaxError`, `TypeError`)과 맨 뒤 위치(`units/ch6.js:480`) 두 군데를 먼저 확인하세요.', ex: '진단서 읽기: "TypeError(종류) + null을 읽으려 함(이유) + index.html 612번 줄(위치)"!' },
      { step: '03 · AI에게 전달하는 3종 세트', title: '① 에러 원문 복사 ② 직전 행동 ③ 화면 캡처', desc: '"안 돼요 고쳐줘" 대신 [에러 빨간 줄 원문] + [무슨 버튼을 눌렀는지 1줄] + [필요 시 캡처] 3가지를 주면 AI가 추측 없이 정확한 원인을 찾습니다.', ex: '파이썬 디버깅(7장): 파이썬도 마찬가지로 터미널의 `Traceback` 맨 아래 2~3줄 원문을 복사해 전달하세요!' },
      { step: '04 · 3번 실패하면 초기화!', title: '무한 땜질 금지 → Git 원복 + 새 채팅', desc: '같은 버그를 AI가 3번 넘게 못 고치고 코드만 자꾸 꼬이게 만든다면, 억지로 이어가지 말고 `Git`으로 직전 정상 시점으로 되돌린 뒤 새 채팅에서 원인을 좁혀 다시 요청하세요.', ex: '안전 습관: 꼬인 실타래를 오래 붙잡기보다 직전 커밋으로 되돌려 깔끔하게 다시 시도하는 편이 빠릅니다.' }
    ],
    tools: [
      mkTool('웹 디버깅 1순위 필수 도구', 'Chrome / Edge 개발자 도구 (F12)', ['필수 내장', '완전 무료', '윈도우 실행 가능'],
        'Console(자바스크립트 에러), Network(404 파일·API 통신 실패), Elements(CSS 깨짐), Device Toggle(모바일 화면 미리보기)이 내장된 진단기입니다.',
        '화면이 안 뜨거나 버튼이 안 눌리거나 모바일 레이아웃이 깨졌을 때 원인을 찾을 때',
        'F12 → 빨간 에러 문장을 드래그해 Ctrl+C로 복사 → 그대로 AI 채팅창에 붙여넣어 원인과 수정안을 받으세요.',
        '왼쪽 상단 휴대폰 아이콘(`Ctrl+Shift+M`)을 누르면 폭 375px 모바일 화면 깨짐도 PC에서 바로 점검할 수 있습니다.'),
      mkTool('저장 전 문법 오류 사전 경보', 'VS Code Problems 탭 (`Ctrl + Shift + M`)', ['사전 예방', '완전 무료', '윈도우 실행 가능'],
        '브라우저를 열기 전에도 VS Code 안에서 괄호 누락이나 따옴표 오타가 생기면 빨간 밑줄과 하단 `Problems` 목록에 정확한 줄 번호를 띄워 줍니다.',
        '코드를 붙여넣었는데 파일 어디에서 문법이 끊겼는지 한눈에 찾고 싶을 때',
        'VS Code 하단 상태바 맨 왼쪽 빨간 `X` 숫자를 클릭하면 오류가 난 줄로 커서가 바로 이동합니다.',
        '문법 오류가 0건인 상태에서 GitHub에 올려야 배포 후 화면이 하얗게 뜨는 사고를 예방할 수 있습니다.'),
      mkTool('캐시 없는 순수 확인 창', '브라우저 시크릿 창 (`Ctrl + Shift + N`)', ['실무 습관', '완전 무료', '윈도우 실행 가능'],
        '이전 캐시와 브라우저 확장 프로그램 간섭 없이 배포된 사이트 상태를 순수하게 확인하는 가장 간단한 방법입니다.',
        '내 PC에서는 이상하게 보이는데 진짜 코드 버그인지, 옛날 캐시나 확장 프로그램 때문인지 구분할 때',
        '배포 확인이나 이상 동작 점검 시 크롬 시크릿 창으로 주소를 열어 비교해 보세요.',
        '확장 프로그램 충돌이나 옛날 `localStorage` 값이 원인인 경우도 흔합니다.'),
      mkTool('AI 자동 브라우저 클릭 점검', 'Playwright MCP', ['고급 자동화', '오픈소스 무료', '윈도우 실행 가능'],
        'AI 코딩 에이전트가 직접 브라우저를 열어 버튼을 클릭하며 콘솔 에러가 없는지 점검하게 연결합니다.',
        '페이지나 버튼이 많아졌을 때 콘솔 에러와 깨진 화면을 자동으로 훑고 싶을 때',
        '로컬 개발 주소에서 "모든 주요 버튼을 클릭해 콘솔 에러가 있는지 확인해 줘"처럼 테스트를 맡길 수 있습니다.',
        '자동 점검이 끝나도 중요한 수식·레이아웃은 사람이 한 번 눈으로 확인하는 습관이 좋습니다.'),
      mkTool('인기 유료 · 실서비스 에러 수집', 'Sentry (무료 티어 · 팀 유료)', ['인기 유료 TOP', '운영 모니터링', '외부 통신'],
        '다른 사용자 기기에서 자바스크립트 오류가 발생했을 때 기기 정보와 줄 번호를 모아 알림을 보내 줍니다.',
        '혼자 쓰는 툴을 넘어 여러 사람이 접속하는 실제 웹사이트의 숨은 에러를 추적할 때',
        '개인 학습·소규모 사이트는 F12 콘솔 점검만으로 충분합니다.', 'paid')
    ],
    initialState: { errKey: 'notFound' },
    handlers: {
      setErr: function (s, wiki, k) { s.errKey = k; wiki.renderMain(); },
      copyFixPrompt: function (s, wiki) {
        var cur = ERRORS_6_5[s.errKey] || ERRORS_6_5.notFound;
        wiki.copyText(cur.prompt, 'AI 디버깅 요청 프롬프트가 복사되었습니다.');
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('6-5');
      var cur = ERRORS_6_5[s.errKey] || ERRORS_6_5.notFound;
      return buildUnitPage(u, wiki, {
        headline: '빨간 에러 메시지는 실패가 아니라 "정답 힌트"입니다 —<br/>F12 콘솔(또는 파이썬 Traceback) 원문을 복사해 AI에게 전달하세요.',
        sub: '바이브 코딩과 7장 파이썬 실습에서 가장 중요한 습관은 "안 돼요"라고 막연히 말하지 않고, 에러 원문과 직전 행동을 정확히 복사해 넘기는 것입니다.',
        heroRows: [
          { k: '웹 에러 → F12 / 파이썬 에러 → Traceback', v: '웹은 `F12` → `Console`(빨간 글씨) · `Network`(404), 파이썬은 터미널 마지막 `Traceback` 2~3줄을 그대로 복사하세요.' },
          { k: 'AI에게 넘기는 디버깅 3종 세트', v: '① 빨간 에러 원문 그대로 복사 ② 에러 직전 내가 누른 동작 ③ (화면 깨짐 시) 캡처 1장 — 많은 오류의 원인을 찾는 데 큰 도움이 됩니다.' },
          { k: '3진 아웃 복구 규칙', v: '같은 에러를 AI가 3번 연속 못 고치고 코드를 꼬기 시작하면, Git으로 직전 정상 시점으로 되돌린 뒤 새 채팅에서 원인을 좁혀 다시 물으세요.' }
        ],
        terms: ['JavaScript', 'HTML', 'HTTP/HTTPS', 'Git'],
        diagTitle: '버그 발생 시 당황하지 않고 해결하는 AI 디버깅 4단계',
        diagSub: '되돌리기(Git) → 로그 원문 확인(F12/터미널) → 범위 좁혀 다시 요청 순서가 정석입니다.',
        svgNodes: [
          { top: '증상 발견', mono: '하얀 화면 · 파이썬 중단', title: '1. 진단 창 열기', sub: 'F12 콘솔 · 터미널 로그' },
          { top: '단서 확보', mono: '에러 종류 + 파일:줄번호', title: '2. 빨간 원문 복사', sub: '404 · TypeError · Syntax', col: 'var(--red)', soft: 'var(--red-soft)' },
          { top: '정밀 처방 요청', mono: '원문 + 직전 행동 전달', title: '3. AI 원인 분석·수정', sub: '다른 기능 유지 명시' },
          { top: '검증 · 백업', mono: 'Ctrl+Shift+R · 시크릿창', title: '4. 새로고침 확인', sub: '해결 후 Git 커밋 저장' }
        ],
        cmpTitle: '웹앱에서 자주 만나는 4대 에러 한눈에 해독표',
        cmpHead: ['에러 이름', '쉬운 한국어 뜻', '1순위 체크 포인트'],
        cmpRows: [
          ['404 Not Found', '그 위치에 파일이 없음', '폴더 경로(`./units/ch6.js`), 파일명 대소문자 확인'],
          ['SyntaxError', '괄호·따옴표 짝이 안 맞음', '파일 끝 잘림 또는 `,` `}` `\'` 누락 (VS Code 빨간줄)'],
          ['TypeError (null)', '없는 ID·변수를 건드림', 'HTML의 `id` 이름과 JS의 `getElementById` 철자 대조'],
          ['변경 미반영', '옛날 캐시가 화면에 남음', '1~2분 대기 후 `Ctrl + Shift + R` 또는 시크릿 창 확인']
        ],
        qas: [
          ['Q. 에러 메시지가 영어로 길게 뜨는데 어디를 복사해야 하나요?', '웹은 <strong>맨 위 1~3줄(빨간 에러 종류 + 내 파일명과 줄 번호)</strong>, 파이썬은 <strong>Traceback 맨 아래 2~3줄(실제 에러명과 원인 메시지)</strong>을 복사해 넘기면 핵심이 정확히 전달됩니다.'],
          ['Q. 콘솔에는 아무 에러도 없는데 화면 배치가 이상하게 나와요!', '문법 오류가 아니라 CSS 배치 문제입니다. 이때는 <strong>이상한 화면을 캡처(Win+Shift+S)</strong>해서 AI 채팅창에 붙여넣고 "오른쪽 버튼이 아래로 밀렸어, 한 줄에 정렬해 줘"처럼 시각적으로 보여주면 빠르게 고칠 수 있습니다.']
        ],
        labDesc: '교육용 에러 해독 연습기입니다(연습용 가상 로그). 자주 만나는 4대 에러를 눌러 한국어 해독, 1순위 점검법, AI 디버깅 요청문을 확인해 보세요.',
        summary: [
          '웹 오류는 <strong>F12 → Console &amp; Network</strong>, 파이썬 오류는 <strong>터미널 Traceback 원문</strong>을 그대로 복사하는 것이 출발점입니다.',
          '<strong>에러 원문 + 직전 행동 + 화면 캡처</strong> 3종을 넘기면 많은 오류의 원인을 훨씬 빠르게 찾을 수 있습니다.',
          '같은 에러를 3번 못 고치면 <strong>Git으로 되돌린 뒤 새 채팅</strong>에서 범위를 좁혀 다시 시도하세요.'
        ],
        refs: [
          { name: 'Chrome DevTools 공식 문서', url: 'https://developer.chrome.com/docs/devtools' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>자주 만나는 실전 에러 선택</span><span style="color:var(--red);">ERROR LOG</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(ERRORS_6_5).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.errKey === k ? 'active' : '') + '" onclick="wikiAct(\'6-5\',\'setErr\',\'' + k + '\')">' + wiki.esc(ERRORS_6_5[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<pre class="code-pre" style="color:#FF453A;">' + wiki.esc(cur.raw) + '</pre>' +
              '<div class="tip-box"><strong>한국어 해독:</strong> ' + wiki.esc(cur.meaning) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>즉시 해결 체크 &amp; AI 디버깅 요청문</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'6-5\',\'copyFixPrompt\')">프롬프트 복사</button></div>' +
            '<div class="lab-body">' +
              '<div class="tip-box" style="border-left:3px solid var(--green);"><strong>1순위 확인:</strong> ' + wiki.esc(cur.fix) + '</div>' +
              '<pre class="code-pre">' + wiki.esc(cur.prompt) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 6-6: 무료 정적 배포(GitHub Pages·Vercel) (P0-5 태그 이스케이프, P0-17 가입 필요, P1-25 공개 저장소 주의, P2-1)
  // ===========================================================================
  function diagnose6_6(s) {
    if (s.needBackend) {
      return {
        host: 'Vercel (Hobby 무료) 또는 Cloudflare Pages + Functions',
        color: 'var(--blue)',
        url: 'https://원하는이름.vercel.app',
        reason: 'GitHub Pages는 순수 HTML/CSS/JS만 띄울 수 있어 비밀 API 키나 백엔드 로직을 못 넣습니다. 서버리스 API 함수와 환경변수(`.env`) 주입이 필요하면 Vercel 등이 적합합니다. (비상업 한도 등 공식 요금표 확인)'
      };
    }
    if (s.privateRepo) {
      return {
        host: 'Cloudflare Pages (비공개 저장소 무료 연결 지원)',
        color: 'var(--amber)',
        url: 'https://원하는이름.pages.dev',
        reason: 'GitHub Pages 무료 플랜은 공개(Public) 저장소만 지원하지만, Cloudflare Pages는 비공개(Private) GitHub 저장소 연결과 이메일 접근 잠금(Access)을 무료 범위에서 지원합니다. (단, 비공개 저장소도 외부 클라우드이므로 회사 대외비 업로드 금지!)'
      };
    }
    return {
      host: 'GitHub Pages (GitHub 가입 필요 · 카드 등록 불필요)',
      color: 'var(--green)',
      url: 'https://내아이디.github.io/저장소이름/',
      reason: '공개 학습 가이드·포트폴리오·가상 계산기를 HTTPS 웹사이트로 간편히 띄울 수 있습니다. ※ 무료 플랜은 공개(Public) 저장소라 소스 코드와 과거 커밋 이력까지 전 세계 누구나 볼 수 있으니 기밀·API 키는 절대 올리지 마세요.'
    };
  }

  W.registerUnit('6-6', {
    analogy: {
      tag: '6-6 역할 비유 · 내 PC 폴더 속 HTML 문서를 폰·PC 어디서나 링크로 열어보는 "온라인 무료 전광판"',
      text: '내 PC의 `index.html`을 GitHub Pages · Cloudflare Pages · Vercel에 올리면 HTTPS 주소가 생겨 어디서나 열어볼 수 있습니다. 단, 공개 저장소 노출 범위와 `index.html` 파일명 규칙을 반드시 알아야 안전하게 배포합니다.'
    },
    videos: [
      { id: 'rd1C-LFz8fU', title: 'GitHub Pages로 웹사이트 무료 호스팅하기', ch: '달레의 코드 · 10분' },
      { id: '9hOLxgW3P10', title: 'AI로 만든 홈페이지 무료로 인터넷에 올리는 방법 | GitHub + Vercel 무료호스팅', ch: '마케터의 시선 · 10분' },
      { id: 'XPfUXMsZ-vs', title: 'Vercel로 AI 앱 배포, 이렇게 쉬울 줄이야?! | 바이브코딩 9편', ch: 'GPT PARK · 13분' }
    ],
    popups: [
      { step: '01 · 정적 배포와 공개 범위 주의', title: '무료 GitHub Pages = 소스 · 과거 커밋까지 공개!', desc: '별도 서버 없이 HTML·CSS·JS 파일만 CDN에 올리는 방식입니다. <strong>주의: GitHub Pages 무료 배포는 공개(Public) 저장소 기반이라 화면뿐 아니라 소스 코드와 과거 커밋 이력까지 누구나 봅니다.</strong> API 키·사내 기밀·실제 시험 데이터는 절대 올리면 안 됩니다.', ex: '보안 원칙: 비공개(Private) 저장소라도 외부 클라우드 서버이므로 회사 대외비 파일은 올리지 마세요.' },
      { step: '02 · 배포 필수 규칙 2개', title: '소문자 `index.html` + 상대경로 `./`', desc: '최상위(루트) 폴더에 정확히 소문자 `index.html`이 있어야 대문이 열립니다. 하위 파일은 `/units/ch6.js` 대신 `./units/ch6.js`처럼 상대경로로 적어야 하위 주소(`/my-wiki/`)에서도 안 깨집니다.', ex: '흔한 실수: 대문 파일 이름을 `my_app.html`처럼 다르게 올리면 GitHub Pages가 대문을 못 찾아 `README.md`만 띄웁니다.' },
      { step: '03 · 자동 배포 (CI/CD)', title: 'GitHub에 Push하면 잠시 후 사이트 자동 갱신', desc: '한 번 연결해 두면 이후 파일을 수정해 GitHub에 커밋할 때마다 호스팅 서비스가 감지해 보통 30초~2분 안에 사이트를 자동 업데이트합니다.', ex: '확인 방법: 저장소 상단 `Actions` 탭에서 초록 체크가 뜬 뒤 PC에서 `Ctrl + Shift + R`로 확인하세요.' },
      { step: '04 · HTTPS · 커스텀 도메인', title: '자동 무료 HTTPS + 개인 도메인 연결', desc: 'GitHub Pages, Cloudflare Pages, Vercel 모두 무료 HTTPS 인증서를 자동 발급·갱신해 주며, 원하면 구매한 도메인도 연결할 수 있습니다.', ex: '주의: 정적 사이트에 올라가는 모든 HTML/JS 파일은 방문자가 F12로 그대로 볼 수 있으므로 비밀 키는 절대 넣지 마세요.' }
    ],
    tools: [
      mkTool('가장 단순한 무료 정적 호스팅 (공개 저장소 주의)', 'GitHub Pages', ['입문 1순위', '무료 플랜', '외부 클라우드'],
        'GitHub 가입 후 저장소 Settings → Pages에서 `main` 브랜치를 고르면 `https://내아이디.github.io/저장소명/` 주소가 생성됩니다. (신용카드 등록 불필요 · 단, 무료는 공개 저장소라 소스·과거 커밋까지 공개)',
        '기밀이 전혀 없는 학습 가이드, 가상 계산기, 포트폴리오를 간편하게 웹으로 띄울 때',
        '최상위 폴더에 소문자 `index.html`과 `units/` 폴더를 두고, 배포 상태는 상단 `Actions` 탭 초록 체크로 확인하세요.',
        '실수로 기밀이나 키를 커밋했다면 파일 삭제만으로 과거 커밋 이력이 지워지지 않으므로 주의해야 합니다(5-7 참고).'),
      mkTool('비공개 저장소 무료 정적 호스팅', 'Cloudflare Pages', ['비공개 저장소 지원', '무료 플랜', '외부 클라우드'],
        'GitHub 비공개(Private) 저장소를 무료 연결하고, 주소 앞부분(`원하는이름.pages.dev`) 지정과 이메일 인증 잠금(Access)을 무료 범위에서 제공합니다.',
        '소스를 공개하지 않고 개인 학습용 사이트를 띄우거나 지정 이메일만 접속하게 잠글 때',
        'Workers & Pages → GitHub 비공개 저장소 연결 → 프레임워크 없음(None)으로 배포합니다.',
        '비공개 저장소라도 외부 클라우드 서버이므로 회사 대외비·고객사 자료는 올리지 마세요.'),
      mkTool('React · Next.js 풀스택 호스팅', 'Vercel (Hobby 무료 플랜)', ['React 추천', '무료 플랜(비상업)', '외부 클라우드'],
        '정적 HTML은 물론 React·Next.js·서버리스 백엔드 API와 환경변수 금고를 지원합니다. (※ Hobby 무료 플랜은 개인·비상업 용도 기준, 2026-12 공식 요금표 확인)',
        'React/Next.js 앱이나 비밀 API 키를 백엔드 함수로 숨겨 호출해야 할 때',
        'GitHub 로그인 → Import Project로 연결하면 Push할 때마다 자동 빌드·배포됩니다.',
        '상업·회사 팀 서비스 운영 시에는 공식 Pro/Team 요금제 조건을 반드시 확인하세요.'),
      mkTool('폴더 드래그 임시 배포', 'Netlify Drop (app.netlify.com/drop)', ['빠른 시안 공유', '무료 플랜', '외부 클라우드'],
        'Git 설정 없이 내 PC HTML 폴더를 웹 점선 영역에 끌어다 놓으면 짧은 시간 안에 HTTPS 공유 주소가 생성됩니다.',
        '기밀이 없는 가상 웹 시안을 급히 링크로 확인해 봐야 할 때',
        '지속적인 업데이트가 필요하다면 Netlify Drop보다 GitHub Pages나 Cloudflare Pages가 관리하기 편합니다.',
        '역시 외부 공개 클라우드이므로 사내 기밀 파일은 올리지 마세요.'),
      mkTool('인기 유료 · 상용 팀 웹앱 배포 · 도메인', 'Vercel Pro / Cloudflare Registrar', ['인기 유료 TOP', '월 구독·연 도메인비', '외부 클라우드'],
        '상업용 팀 웹 서비스 호스팅(Vercel Pro)이나 개인 고유 도메인(`mywiki.kr` 등) 등록에 사용합니다.',
        '개인 학습을 넘어 상용 팀 서비스를 운영하거나 고유 도메인 주소를 연결할 때',
        '개인 학습용 정적 사이트는 무료 GitHub Pages 또는 Cloudflare Pages로 충분합니다.', 'paid')
    ],
    initialState: { privateRepo: false, needBackend: false, customDom: false },
    handlers: {
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('6-6');
      var res = diagnose6_6(s);
      return buildUnitPage(u, wiki, {
        headline: '무료 정적 호스팅에 올리면 내 PC의 HTML 파일이<br/>"어디서나 폰·PC 링크로 열리는 HTTPS 웹사이트"가 됩니다.',
        sub: 'GitHub Pages, Cloudflare Pages, Vercel 3대 무료 배포 플랫폼의 차이와 배포 실패를 막는 파일명·경로 규칙, 그리고 공개 저장소 보안 주의사항을 정리합니다.',
        heroRows: [
          { k: '가장 흔한 배포 실패 1위', v: '메인 파일 이름이 정확히 소문자 `index.html`이 아니거나, 폴더째 올려 한 단계 깊게 들어가면 404 또는 `README.md`만 뜹니다.' },
          { k: '공개 저장소 보안 주의 (필수)', v: '<strong>GitHub Pages 무료 배포는 저장소가 공개(Public)되어 소스 코드와 과거 커밋까지 누구나 봅니다.</strong> API 키·사내 기밀·실제 시험 데이터는 절대 올리지 마세요.' },
          { k: '업데이트가 안 보일 때 확인 순서', v: 'GitHub `Actions` 탭 초록 체크 확인 → 1~2분 대기 → PC `Ctrl + Shift + R` 또는 시크릿 창으로 캐시를 비워 확인하세요.' }
        ],
        terms: ['GitHub', 'HTTP/HTTPS', 'DNS', '클라우드'],
        diagTitle: '내 PC 폴더가 무료 HTTPS 웹사이트로 열리는 4단계',
        diagSub: '한 번 연결해 두면 이후엔 수정한 파일만 GitHub에 올릴 때마다 사이트가 자동으로 갱신됩니다.',
        svgNodes: [
          { top: '로컬 폴더 검증', mono: 'index.html + ./units/', title: '1. 파일명·보안 점검', sub: '소문자 index.html · 기밀 제외' },
          { top: 'GitHub 업로드', mono: 'Commit · Push (main)', title: '2. 저장소 반영', sub: '공개/비공개 범위 확인', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '자동 빌드·배포', mono: 'Actions 초록 체크', title: '3. 호스팅 자동 갱신', sub: 'Pages · Cloudflare · Vercel' },
          { top: 'HTTPS 링크 접속', mono: '폰·PC 링크 열림', title: '4. 배포 완료 · 확인', sub: 'Ctrl+Shift+R 시크릿창 점검' }
        ],
        cmpTitle: '3대 무료 정적 배포 플랫폼 (GitHub Pages · Cloudflare · Vercel) 비교',
        cmpHead: ['플랫폼', '무료 비공개 저장소', '가입 · 핵심 특징 (2026-12 기준)'],
        cmpRows: [
          ['GitHub Pages', '불가 (공개 Public 무료)', '<strong>GitHub 가입 필요, 카드 등록 불필요</strong> · 소스/커밋 전체 공개 주의'],
          ['Cloudflare Pages', '가능 (무료 플랜)', '비공개 저장소 연결 · 이메일 접근 잠금(Access) 무료 범위 지원'],
          ['Vercel (Hobby)', '가능 (개인 비상업)', 'React/Next.js 최적 · 서버리스 백엔드 함수 지원 (공식 한도 확인)']
        ],
        qas: [
          ['Q. GitHub Pages 하위 주소(`내아이디.github.io/my-wiki/`)에서 `.js`나 이미지가 404로 안 열려요!', '경로 맨 앞에 슬래시(`/units/ch6.js`)를 붙이면 하위 폴더(`/my-wiki/`)를 무시하고 최상위에서 찾아 404가 납니다. 항상 점을 붙인 <strong>상대경로(`./units/ch6.js`)</strong>로 적어야 정상 로드됩니다.'],
          // P0-5: <head>와 <meta ...>를 HTML 엔티티로 이스케이프해 실제 태그로 삽입되지 않고 화면에 글자로 정상 표시!
          ['Q. 외부 검색엔진(구글)에 내 학습 사이트가 검색되지 않게 막고 싶어요.', '① `index.html`의 <code>&lt;head&gt;</code> 안에 <code>&lt;meta name="robots" content="noindex, nofollow"&gt;</code> 한 줄을 넣어 검색 노출을 줄이고, ② 방문자 자체를 제한하려면 <strong>Cloudflare Pages + Cloudflare Access(허용 이메일 인증)</strong>를 적용하세요. (단, 사내 기밀은 어떤 경우에도 올리지 마세요.)']
        ],
        labDesc: '교육용 선택 도우미입니다. 사이트의 공개·기능 조건 3가지를 골라 알맞은 무료 호스팅 플랫폼과 배포 전 4대 체크리스트를 확인해 보세요.',
        summary: [
          '공개 학습 사이트는 <strong>GitHub Pages(GitHub 가입 필요, 카드 불필요)</strong>, 비공개 저장소 연결은 <strong>Cloudflare Pages</strong>, 백엔드·React는 <strong>Vercel</strong>을 비교해 고르세요.',
          '<strong>GitHub Pages 무료 배포는 소스 코드와 과거 커밋까지 전 세계에 공개</strong>되므로 API 키·기밀 자료·실제 업무 데이터는 절대 올리지 마세요.',
          '배포 전 <strong>① 최상위 소문자 `index.html` ② 상대경로 `./` ③ 기밀 0건 확인</strong>을 점검하고, 반영 확인은 `Ctrl + Shift + R`로 하세요.'
        ],
        refs: [
          { name: 'GitHub Pages 공식 문서', url: 'https://docs.github.com/ko/pages' },
          { name: 'Cloudflare Pages 공식 문서', url: 'https://developers.cloudflare.com/pages/' },
          { name: 'Vercel 공식 요금·한도', url: 'https://vercel.com/pricing' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>내 사이트 배포 조건 선택</span><span style="color:var(--blue);">DEPLOY PICK</span></div>' +
            '<div class="lab-body">' +
              '<label class="ios-toggle-row"><span><strong>비공개(Private) 저장소</strong>로 코드 숨겨서 배포</span><input type="checkbox" class="ios-switch" ' + (s.privateRepo ? 'checked' : '') + ' onchange="wikiAct(\'6-6\',\'toggle\',\'privateRepo\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>비밀 API 키 호출 · 서버리스 백엔드</strong> 함수 필요</span><input type="checkbox" class="ios-switch" ' + (s.needBackend ? 'checked' : '') + ' onchange="wikiAct(\'6-6\',\'toggle\',\'needBackend\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>개인 맞춤 도메인</strong> (`mywiki.kr` 등) 연결 예정</span><input type="checkbox" class="ios-switch" ' + (s.customDom ? 'checked' : '') + ' onchange="wikiAct(\'6-6\',\'toggle\',\'customDom\')" /></label>' +
              '<div class="tip-box"><strong>배포 전 4대 점검:</strong><br/>1) 최상위 소문자 <code>index.html</code> 확인<br/>2) 경로는 <code>./units/</code> 상대경로 사용<br/>3) API 키·기밀·실제 회사 데이터 0건 확인<br/>4) 배포 1~2분 후 시크릿 창으로 최종 테스트</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>추천 무료 호스팅</span><span style="color:' + res.color + ';">FREE HOSTING</span></div>' +
            '<div class="lab-body">' +
              '<div style="padding:16px;border-radius:14px;background:var(--card-2);border-left:4px solid ' + res.color + ';">' +
                '<div style="font-size:12px;font-weight:700;color:' + res.color + ';margin-bottom:4px;">추천 플랫폼</div>' +
                '<div style="font-size:17.5px;font-weight:700;color:var(--text-1);">' + wiki.esc(res.host) + '</div>' +
              '</div>' +
              '<pre class="code-pre">생성되는 주소 형식:\n' + wiki.esc(s.customDom ? 'https://my-custom-domain.kr (무료 HTTPS 자동 연결)' : res.url) + '</pre>' +
              '<div class="tip-box"><strong>추천 근거 및 보안 주의:</strong> ' + wiki.esc(res.reason) + '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 6-7: 사내 소규모 업무 툴 프로토타이핑 (E-32 카페 4종 교체, P2-7 \\uFEFF 글자 표기, 보안 과장 정리)
  // ===========================================================================
  var TOOL_IDEAS_6_7 = {
    calc: {
      label: '카페 할인 가격 계산기 (가격 · 할인율 · 수량)',
      mvpDo: '• 원래 가격(원), 할인율(%), 수량(개) 입력 → 할인 금액·최종 결제 금액 즉시 계산\n• 1줄 결과 복사 버튼 + 음수/빈칸 입력 방어',
      mvpSkip: '• 로그인, 카드 결제 연동, 과거 주문 이력 서버 저장 (1차 버전에선 과감히 생략!)',
      prompt: '오프라인 단일 HTML로 "카페 할인 가격 계산기"를 만들어 줘.\n- 입력: 메뉴 선택(아메리카노 4,500원 / 딸기라떼 6,500원 / 치즈케이크 7,000원 또는 직접 입력), 수량(개), 할인율(%)\n- 출력: 정가 합계, 할인 금액, 최종 결제 금액(원) + 1줄 요약 복사 버튼\n- 규칙: 외부 라이브러리 없이 오프라인 동작, 로그인·결제 금지, alert() 금지, 음수·100% 초과 차단'
    },
    check: {
      label: '매장 오픈 점검표 체크리스트',
      mvpDo: '• 필수 오픈 확인 10개 항목(머신 예열·원두·우유 재고·키오스크 용지·청결 등) 체크 + 진행률 바\n• 미체크 항목 강조 + 완료 요약 복사 (`localStorage` 자동 임시 저장)',
      mvpSkip: '• 본사 ERP 결재 연동, 다중 매장 실시간 동시 편집',
      prompt: '단일 HTML로 "매장 오픈 점검표 체크리스트" 웹 툴을 만들어 줘.\n- 날짜·지점명 입력란 + 필수 오픈 점검 10개 체크박스 + 항목별 메모 칸\n- 오른쪽에 실시간 완료율(%)과 공유용 마크다운 요약 + 복사 버튼\n- 새로고침해도 유지되게 localStorage 자동 저장, 초기화 버튼 포함, 외부 서버 전송 없음'
    },
    spec: {
      label: '매장 메뉴 · 운영 안내 빠른 검색기',
      mvpDo: '• 자주 찾는 메뉴(M-101~M-310)와 운영 규정(환불 7일, P-07 조치 등)을 JSON 배열로 정리 + 실시간 검색\n• 분류 필터(커피/음료/디저트/규정) + 클릭 시 상세 안내 표시',
      mvpSkip: '• 관리자용 웹 DB 편집기, 복잡한 회원 권한 관리 (항목 추가는 JSON 배열 직접 수정이 빠름)',
      prompt: '단일 HTML로 "매장 메뉴·운영 안내 빠른 검색기"를 만들어 줘.\n- 상단 실시간 검색창 + 분류 필터 버튼(전체/커피/음료/디저트)\n- 샘플 데이터 6건(M-101 아메리카노 4,500원 ~ M-310 말차쿠키 3,500원)을 JSON 배열로 분리해 나중에 내가 쉽게 항목을 추가할 수 있게 작성해 줘.'
    },
    report: {
      label: '거친 운영 메모 → 주간 보고서 양식 정리기',
      mvpDo: '• 날짜·지점·완료/진행/이슈 입력 칸 → 표준 주간 보고서 포맷(1클릭 복사)으로 자동 조립\n• 지난주 작성 내용 불러오기(`localStorage`)',
      mvpSkip: '• 메일 자동 발송, 클라우드 AI API 키 내장 (보안상 프론트엔드에 API 키를 절대 넣지 않음!)',
      prompt: '단일 HTML로 "주간 운영 보고서 표준 포맷 생성기"를 만들어 줘.\n- 왼쪽: [이번 주 완료 / 다음 주 계획 / 주요 이슈·미정 사항] 입력 폼 + 항목 추가 버튼\n- 오른쪽: 메일에 바로 붙여넣을 깔끔한 보고서 텍스트 미리보기 + 복사 버튼\n- 로컬 브라우저에서만 동작(외부 전송 없음), 지난주 작성분 localStorage 자동 보관'
    }
  };

  W.registerUnit('6-7', {
    analogy: {
      tag: '6-7 역할 비유 · 거대한 전사 시스템 개발을 기다리는 대신, "내 책상의 작은 반복 불편 1개를 없애는 1시간짜리 맞춤 도구" 제작',
      text: '현장 실무자가 만드는 실용적인 소규모 도구는 거창한 앱이 아닙니다. 매주 반복하는 할인 계산·오픈 점검·메뉴 검색·양식 정리를 오프라인 HTML 1개나 파이썬 툴 1개로 만들어 당장 써보고, 효과가 검증되면 7-7처럼 시간을 재서 키워 갑니다.'
    },
    videos: [
      { id: '77ZT6H1Kpa8', title: '코딩이 이렇게 쉬웠나? 바이브 코딩 왕기초로 작은 웹 도구 만들어 배포까지', ch: '조코딩 · 24분' }
    ],
    popups: [
      { step: '01 · 1시간 MVP 원칙', title: '가장 번거로운 반복 작업 "딱 1개"만 고르기', desc: '처음부터 로그인·결재·ERP 연동까지 욕심내면 끝내기 어렵습니다. "할인 계산"이나 "오픈 점검표"처럼 1시간 안에 끝낼 최소 기능(MVP)만 자릅니다.', ex: '공구 비유: 만능 공구 세트 대신 지금 당장 필요한 전용 공구 1개부터 만듭니다.' },
      { step: '02 · 외부 전송 없는 로컬 HTML', title: '로컬 HTML (`localStorage`) = 외부 서버 미전송', desc: '로그인과 외부 서버가 없는 순수 브라우저 HTML 툴은 입력 데이터를 외부 서버로 보내지 않습니다. (단, 사내 공용 PC에서는 브라우저 `localStorage`가 같은 PC 계정에 남으므로 민감 정보 저장 시 주의하세요.)', ex: '보안 수칙: 회사 기밀 수치가 들어간 툴은 공개 GitHub Pages 대신 사내 공용 폴더 등 승인된 내부 경로로만 공유하세요.' },
      { step: '03 · 숫자·공식 교차 검산', title: 'AI가 짠 계산식은 반드시 정답 3건 검산!', desc: '화면은 깔끔해 보여도 AI가 할인 반올림이나 단위 환산 공식을 미묘하게 틀릴 수 있습니다. 기존 계산기·엑셀 정답 3건과 대조해 정확히 일치하는지 꼭 확인하세요.', ex: '품질 원칙: 새 도구를 업무에 쓰기 전 표준 샘플 3건으로 영점 교정하는 것과 같습니다.' },
      { step: '04 · 동료 피드백 & 효과 측정', title: '혼자 1주일 써보고 → 동료 2명 피드백 → 7-7 시간 측정', desc: '내가 1주일 써보며 불편한 버튼만 다듬은 뒤, 동료와 나눠 쓰며 실제 절감 시간을 재보면(7-7) 부서 확산 근거가 자연스럽게 만들어집니다.', ex: '확산 힘: 긴 기획서보다 직접 눌러보는 작동 시안 1개가 훨씬 설득력이 높습니다.' }
    ],
    tools: [
      mkTool('오프라인 로컬 웹 툴 (외부 미전송)', '단일 HTML + `localStorage` + BOM CSV 내보내기', ['입문 1순위', '완전 무료', '윈도우 실행 가능'],
        '설치·서버·외부 전송 없이 내 PC 브라우저에서 열리고, 작성한 점검표나 계산 결과를 클릭으로 `.csv`(엑셀) 파일로 내려받게 만들 수 있습니다.',
        '별도 프로그램 설치 승인 없이 당장 내일부터 써먹을 계산기·점검표·검색기를 만들 때',
        'AI에게 "결과를 UTF-8 BOM 포함 CSV 파일로 다운로드하는 버튼도 넣어줘"라고 하면 윈도우 엑셀에서 한글이 깨지지 않습니다.',
        // P2-7: 보이지 않는 문자가 아니라 글자 그대로 \uFEFF가 보이도록 이스케이프!
        'UTF-8 BOM(`\\uFEFF`) 표식을 파일 맨 앞에 붙여야 윈도우 엑셀로 CSV를 열었을 때 한글이 깨지지 않습니다.'),
      mkTool('파이썬 엑셀/파일 처리 UI 툴', 'Streamlit (로컬 실행)', ['데이터 툴 추천', '오픈소스 무료', '윈도우 실행 가능'],
        '브라우저 HTML로 다루기 힘든 여러 엑셀 파일 병합·그래프 생성(7-1)을 파이썬 `streamlit` 코드로 깔끔한 로컬 웹 화면으로 감싸 줍니다.',
        '파이썬 스크립트를 검은 터미널 대신 파일을 드래그해 버튼으로 실행하는 화면으로 만들고 싶을 때',
        '`pip install streamlit` 후 `streamlit run app.py`를 실행하면 `localhost:8501`에 로컬 웹 툴이 열립니다.',
        '사내 네트워크로 공유할 때는 반드시 회사 보안 규정을 먼저 확인하세요.'),
      mkTool('팀 공유 노코드 표 · 폼', 'Google Sheets + Apps Script / M365 SharePoint', ['노코드 공유', '무료·사내 포함', '웹 실행'],
        '여러 사람이 동시에 입력하고 누적 현황을 봐야 할 때 시트와 입력 폼을 결합하는 빠른 방법입니다.',
        '기밀이 아닌 스터디·비품 신청·일정 취합용 공유 도구를 빠르게 만들 때',
        '사내 업무 데이터라면 개인 구글 시트 대신 회사에서 승인된 M365 SharePoint Lists + Power Apps를 검토하세요.',
        '자동 메일 발송 대신 임시보관함 저장이나 알림까지만 연결하는 것이 안전합니다.'),
      mkTool('인기 유료 · 사내 정식 내부 툴 빌더', 'Retool / Microsoft Power Apps / Notion Plus', ['인기 유료 TOP', '기업·팀용', 'DB·권한 연동'],
        '소규모 프로토타입이 검증된 뒤 사내 SQL DB나 결재 시스템과 공식 연동되는 정식 부서 도구로 승격할 때 쓰는 플랫폼입니다.',
        '개인 프로토타입이 팀 승인을 받아 실제 사내 DB·권한 관리가 필요한 공식 업무 툴로 커질 때',
        'M365 도입 회사라면 Power Apps가 이미 사내 라이선스에 포함되어 있는지 IT팀에 먼저 확인해 보세요.', 'paid')
    ],
    initialState: { idea: 'calc' },
    handlers: {
      setIdea: function (s, wiki, k) { s.idea = k; wiki.renderMain(); },
      copyPrompt: function (s, wiki) {
        var cur = TOOL_IDEAS_6_7[s.idea] || TOOL_IDEAS_6_7.calc;
        wiki.copyText(cur.prompt, '1시간 프로토타입 제작 프롬프트가 복사되었습니다.');
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('6-7');
      var cur = TOOL_IDEAS_6_7[s.idea] || TOOL_IDEAS_6_7.calc;
      return buildUnitPage(u, wiki, {
        headline: '거대한 시스템을 기다리지 마세요 —<br/>오늘 내 책상의 작은 불편 1개를 "1시간 맞춤 툴(MVP)"로 먼저 해결합니다.',
        sub: '바이브 코딩의 실용적 출발점은 거창한 앱이 아니라, 할인 계산·매장 오픈 점검표·메뉴 검색·주간 보고 양식 같은 작은 반복 불편 1개를 직접 도구로 만드는 것입니다.',
        heroRows: [
          { k: '1시간 MVP 범위 자르기', v: '1차 버전에서 <strong>로그인 · 결제 · ERP 연동은 과감히 빼고</strong>, 입력 → 계산/정리 → 결과 복사 3단계만 먼저 완성하세요.' },
          { k: '로컬 HTML + BOM CSV 내보내기', v: '외부 서버로 전송하지 않고 내 PC 브라우저(`localStorage`)에서만 돌며, 엑셀 호환 CSV(`\\uFEFF` BOM 포함)로 내려받을 수 있습니다.' },
          { k: '실무 투입 전 필수 = 3건 검산', v: '계산기·변환 툴은 배포 전 반드시 <strong>손계산·엑셀 정답 3건</strong>을 넣어 소수점과 반올림이 일치하는지 직접 검증하세요.' }
        ],
        terms: ['HTML', '로컬', 'JSON', '프롬프트'],
        diagTitle: '현장 불편을 1시간 만에 실전 업무 툴로 완성하는 4단계',
        diagSub: '작게 만들어 내가 먼저 1주일 써보고, 검산과 피드백을 거쳐 7-7 효과 측정으로 이어 갑니다.',
        svgNodes: [
          { top: '불편 1개 포착', mono: '매주 반복되는 작업', title: '1. 최소 기능(MVP) 선정', sub: '로그인·결제·DB 제외' },
          { top: '1시간 바이브 코딩', mono: '단일 HTML + CSV 출력', title: '2. 오프라인 툴 시공', sub: '외부 서버 미전송 구조', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '수치 영점 교정', mono: '정답 샘플 3건 대조', title: '3. 정확도 · 예외 검증', sub: '빈칸·음수·단위 확인' },
          { top: '실무 투입 · 측정', mono: '피드백 반영 → 7-7 ROI', title: '4. 팀 자산으로 확장', sub: '전후 시간 실측 후 공유' }
        ],
        cmpTitle: '성공하는 소규모 툴 프로토타입 vs 중간에 포기하는 프로토타입',
        cmpHead: ['구분', '1시간 만에 완성하는 툴', '중간에 포기하는 툴'],
        cmpRows: [
          ['기능 범위', '딱 1가지 핵심 불편 해결 (MVP)', '처음부터 로그인·권한·결재·통계 전부 욕심'],
          ['데이터 저장', '브라우저 `localStorage` + CSV 다운로드', '복잡한 사내 DB·ERP 연동부터 시도하다 막힘'],
          ['검증 방식', '내가 내일 바로 업무에 써보며 1개씩 개선', '완벽해질 때까지 몇 주간 혼자 코드만 고침']
        ],
        qas: [
          ['Q. HTML로 만든 도구에서 CSV를 다운받았는데 윈도우 엑셀로 여니 한글이 깨져요!', '윈도우 엑셀의 인코딩 처리 방식 때문입니다. AI에게 <strong>"CSV 문자열 맨 앞에 UTF-8 BOM(`\\uFEFF`)을 붙여서 다운로드하게 해줘"</strong>라고 한 줄만 추가하면 한글이 깔끔하게 열립니다.'],
          ['Q. 내가 만든 HTML 툴을 팀원들에게 공유할 때 가장 안전한 방법은 뭔가요?', '사내 기밀 수치나 내부 규정이 조금이라도 들어 있다면 공개 GitHub Pages에 올리지 말고, <strong>사내 보안 규정에 맞는 내부 공용 폴더(NAS/팀즈)</strong>에 파일로 두어 공유하세요.']
        ],
        labDesc: '교육용 MVP 설계 참고기입니다(연습용 가상 자료). 카페·일반 실무 도구 4가지를 골라 1차 MVP 범위(DO / SKIP)와 바로 복사해 시작할 프롬프트를 확인해 보세요.',
        summary: [
          '실용적인 업무 툴은 거창한 시스템이 아니라 <strong>매주 반복되는 불편 1개를 없애는 오프라인 MVP</strong>에서 시작합니다.',
          '<strong>로그인·결제를 뺀 로컬 HTML + `localStorage` + `\\uFEFF` BOM CSV</strong> 조합이 가장 가볍고 안전합니다.',
          '업무 투입 전 반드시 <strong>정답 3건과 교차 검산</strong>하고, 기밀이 담긴 툴은 외부 공개 사이트 대신 사내 승인 경로로 공유하세요.'
        ],
        refs: [
          { name: 'MDN: Window.localStorage 공식 문서', url: 'https://developer.mozilla.org/ko/docs/Web/API/Window/localStorage' },
          { name: 'Streamlit 공식 문서', url: 'https://docs.streamlit.io/' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>1시간 툴 아이디어 선택 (카페·일반 업무)</span><span style="color:var(--blue);">MVP SCOPE</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(TOOL_IDEAS_6_7).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.idea === k ? 'active' : '') + '" onclick="wikiAct(\'6-7\',\'setIdea\',\'' + k + '\')">' + wiki.esc(TOOL_IDEAS_6_7[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="tip-box" style="border-left:3px solid var(--green);"><strong>1차 MVP에 꼭 넣을 것 (DO):</strong><br/>' + wiki.esc(cur.mvpDo).replace(/\n/g, '<br/>') + '</div>' +
              '<div class="tip-box" style="border-left:3px solid var(--amber);"><strong>1차 MVP에서 과감히 뺄 것 (SKIP):</strong><br/>' + wiki.esc(cur.mvpSkip).replace(/\n/g, '<br/>') + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>바로 시작하는 바이브 코딩 프롬프트</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'6-7\',\'copyPrompt\')">프롬프트 복사</button></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(cur.prompt) + '</pre>' +
              '<div class="tip-box"><strong>실행 팁:</strong> 위 프롬프트로 1차 버전을 뽑은 뒤, 반드시 정답 3건을 손계산으로 검산하고 7-7에서 전후 시간을 재보세요!</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 6-8: 유지보수와 기능 확장 체크리스트 (P1-28 가상 점수→항목 충족, P2-1 대화 흔적 제거, E-33)
  // ===========================================================================
  W.registerUnit('6-8', {
    analogy: {
      tag: '6-8 역할 비유 · 집을 지은 뒤 "배선 분리(모듈화) · 정기 점검 · 비상 백업"으로 오래 관리하는 건물 유지보수 대장',
      text: '앱을 처음 만드는 것보다 기능을 여러 번 덧붙여도 안 망가지게 키우는 습관이 중요합니다. 파일 모듈화, 수정 전 Git 백업, 에러 안전망, 1회 1작업 원칙, 배포 전 점검 — 5가지 체크리스트만 지키면 프로젝트가 오래 건강합니다.'
    },
    videos: [
      { id: '6Z6Le3Xwqdg', title: '찐 개발자의 바이브 코딩은 다릅니다 - 클로드코드 바이브코딩 실전 워크플로우', ch: '김플립 · 12분' }
    ],
    popups: [
      { step: '원칙 1 · 모듈 분리', title: '파일 1개당 적정 크기 유지', desc: '단일 파일이 수천 줄로 비대해지면 AI가 맥락을 놓치고 수정하다 코드 뒷부분을 자르기 쉽습니다. 고정 엔진(뼈대)과 자주 바뀌는 데이터·기능 모듈을 분리하세요.', ex: '배선 비유: 집 전체 전기를 차단기 1개에 물리지 않고 방마다 분전반을 나눠야 수리가 안전합니다.' },
      { step: '원칙 2 · 수정 전 세이브', title: '큰 수정 요청 직전 무조건 `git commit`', desc: '잘 돌아가는 상태에서 바로 큰 수정을 시키지 말고, 커밋 1번을 먼저 찍어두세요. 새 기능이 꼬이거나 기존 버튼이 망가져도 직전 정상 상태로 안전하게 원복할 수 있습니다.', ex: '안전망: 등산할 때 확보 장치를 걸어두고 다음 구간으로 올라가는 것과 같습니다.' },
      { step: '원칙 3 · 1회 1작업 + 범위 잠금', title: '한 번에 기능 1~2개만 · 수정 파일 지정', desc: '여러 큰 기능을 한 번에 몰아 요청하면 출력 끊김과 회귀 오류가 급증합니다. "오늘은 파일 1개에서 기능 1개만 추가해 줘"처럼 작업 반경을 좁히는 편이 훨씬 안정적입니다.', ex: '분할 원칙: 큰 작업을 파일 단위·단계 단위로 쪼개 하나씩 검증하고 넘어가세요.' },
      { step: '원칙 4 · 배포 전 회귀 점검', title: '① 콘솔 0에러 ② 모바일 ③ 다크/라이트 ④ 핵심 클릭 ⑤ 백업', desc: '기능을 추가한 뒤에는 새로 만든 부분만 보지 말고, 기존 홈·목차·다크모드·모바일 화면이 그대로 정상 동작하는지 훑고 배포(Push)하세요.', ex: '항공 점검: 이륙 전 필수 항목 5개를 확인해 예상치 못한 사고를 예방하는 것과 같습니다.' }
    ],
    tools: [
      mkTool('유지보수 생명줄 · 버전 백업', 'Git + GitHub Desktop', ['필수 1순위', '완전 무료', '윈도우 실행 가능'],
        '모든 수정 전후의 변경 줄(Diff)을 눈으로 검수하고, AI가 실수로 기존 기능을 지웠을 때 클릭으로 직전 스냅샷으로 되돌립니다.',
        '기능을 하나씩 덧붙이면서 기존에 잘 돌아가던 코드가 망가지는 회귀(Regression) 사고를 막을 때',
        '새 채팅을 열어 수정을 시키기 전 항상 GitHub Desktop에서 직전 작업이 Commit 되었는지 확인하세요.',
        '커밋 메시지 예시: `feat: 할인 계산 추가`, `fix: 빈칸 오류 수정` — 나중에 복구 시점을 찾기 쉽습니다.'),
      mkTool('프로젝트 영구 기억 문서', '`README.md` + `CHANGELOG.md` + `CLAUDE.md`', ['문서 습관', '완전 무료', '윈도우 실행 가능'],
        '폴더 구조(`README.md`), 날짜별 변경 이력(`CHANGELOG.md`), AI 작업 규칙(`CLAUDE.md`) 3개 문서를 두면 몇 달 뒤 다시 열어도 흐름을 금방 파악합니다.',
        '오래전에 만든 업무 툴에 새 기능을 추가하려는데 어디를 고쳐야 할지 기억이 안 날 때',
        'AI에게 "지금 폴더 구조를 보고 유지보수용 README.md 1장 정리해 줘"라고 요청해 초안을 만들어 두세요.',
        '새 채팅에서 작업을 시작할 때 `README.md`를 먼저 읽히면 구조를 이해한 상태로 수정합니다.'),
      mkTool('무료 문법 · 코드 품질 점검', 'VS Code Problems + Prettier + ESLint', ['오류 예방', '완전 무료', '윈도우 실행 가능'],
        '코드를 저장할 때마다 들여쓰기 정렬(Prettier)과 문법·오타 경고를 띄워 코드가 지저분해지는 것을 막습니다.',
        '여러 번 AI 수정이 누적되면서 들여쓰기가 꼬이거나 안 쓰는 코드가 쌓였을 때',
        '기능 추가와 코드 정리(리팩토링)는 한 번에 섞지 말고 따로 나눠 커밋해야 버그 원인을 찾기 쉽습니다.',
        '정리 후에는 반드시 핵심 버튼과 계산 결과를 다시 눌러 정상 동작을 확인하세요.'),
      mkTool('자동 클릭 회귀 테스트', 'Playwright (오픈소스)', ['중급 확장', '완전 무료', '윈도우 실행 가능'],
        '"홈 열기 → 주요 메뉴 클릭 → 다크/라이트 전환 → 콘솔 에러 0건 확인" 같은 짧은 자동 검수 스크립트를 만들어 배포 전에 돌립니다.',
        '화면이 늘어나서 매번 사람 손으로 전부 눌러보며 검수하기 번거로워졌을 때',
        'AI에게 "주요 페이지와 버튼을 클릭해 콘솔 에러가 없는지 검사하는 Playwright 테스트 1개 짜줘"라고 요청해 보세요.',
        '작은 회귀 테스트 1개만 있어도 배포 후 깨진 화면을 발견하는 실수를 크게 줄입니다.'),
      mkTool('인기 유료 · 자동 PR 리뷰 · 생존 감시', 'CodeRabbit / UptimeRobot', ['인기 유료 TOP', '운영 관리', '외부 통신'],
        'PR마다 AI가 잠재 버그와 보안 키 유출을 검토(CodeRabbit)하거나, 배포된 사이트 접속 상태를 상시 감시(UptimeRobot)합니다.',
        '혼자 프로젝트를 오래 유지보수하면서 객관적 코드 리뷰나 장애 알림이 필요할 때',
        '공개 저장소 무료 플랜이나 UptimeRobot 무료 티어로 먼저 가볍게 체험해 볼 수 있습니다.', 'paid')
    ],
    initialState: { modular: true, gitBackup: true, smallScope: true, errGuard: true, smokeTest: true },
    handlers: {
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); },
      copyChecklist: function (s, wiki) {
        var txt =
          '# 웹앱 유지보수 · 배포 전 5대 체크리스트\n' +
          '- [' + (s.modular ? 'x' : ' ') + '] 고정 엔진과 데이터/기능 모듈이 분리되어 있는가? (파일당 적정 크기 유지)\n' +
          '- [' + (s.gitBackup ? 'x' : ' ') + '] 큰 수정 직전에 Git 커밋(안전 세이브)을 찍어두었는가?\n' +
          '- [' + (s.smallScope ? 'x' : ' ') + '] 한 번에 1~2개 기능만 좁혀 요청해 코드 끊김/회귀를 막았는가?\n' +
          '- [' + (s.errGuard ? 'x' : ' ') + '] try/catch 에러 처리와 빈 값(null) 방어가 들어 있는가?\n' +
          '- [' + (s.smokeTest ? 'x' : ' ') + '] F12 콘솔 에러 0건 · 다크/라이트 · 모바일 화면을 최종 확인했는가?';
        wiki.copyText(txt, '유지보수 5대 체크리스트가 복사되었습니다.');
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('6-8');
      // P1-28: 임의의 "건강 점수 100점" 대신 5대 항목 충족 개수(N / 5)로 표시
      var met = (s.modular ? 1 : 0) + (s.gitBackup ? 1 : 0) + (s.smallScope ? 1 : 0) + (s.errGuard ? 1 : 0) + (s.smokeTest ? 1 : 0);
      var pct = Math.round((met / 5) * 100);
      var col = met === 5 ? 'var(--green)' : (met >= 3 ? 'var(--amber)' : 'var(--red)');
      var risks = [];
      if (!s.modular) risks.push('• 단일 파일 비대화 위험 → AI 수정 시 출력 한도로 코드 중간 끊김 발생 가능');
      if (!s.gitBackup) risks.push('• 백업 없음 → AI가 기존 기능을 망쳤을 때 직전 정상 버전으로 되돌리기 어려움');
      if (!s.smallScope) risks.push('• 과다 동시 요청 → 한 번에 여러 기능 수정 시 서로 충돌·누락 위험 증가');
      if (!s.errGuard) risks.push('• 예외 미처리 → 예상치 못한 입력·파일 누락 시 전체 화면이 멈출 수 있음');
      if (!s.smokeTest) risks.push('• 미검수 배포 → 모바일 깨짐이나 콘솔 404 오류가 사이트에 그대로 노출될 수 있음');
      return buildUnitPage(u, wiki, {
        headline: '앱을 빠르게 만드는 것보다 중요한 건,<br/>"기능을 여러 번 더 붙여도 안 망가지는 유지보수 습관"입니다.',
        sub: '바이브 코딩 프로젝트는 기능을 추가하다 코드가 꼬여 멈추는 경우가 많습니다. 모듈 분리 · Git 백업 · 1회 1작업 · 예외 방어 · 배포 전 점검 5대 체크리스트로 프로젝트를 건강하게 유지하세요.',
        heroRows: [
          { k: '구조 습관 = 엔진과 데이터 분리', v: '자주 바뀌는 콘텐츠·데이터를 고정 엔진에서 분리해 두면 프로젝트가 커져도 수정이 가볍고 안전합니다.' },
          { k: '작업 습관 = 커밋 + 1회 1작업', v: '항상 수정 전 Git 커밋을 찍고, 한 번에 1~2개 기능만 좁혀 요청하세요. 코드 끊김과 회귀 버그를 줄이는 가장 확실한 방법입니다.' },
          { k: '배포 전 회귀 검수', v: 'F12 콘솔 빨간 줄 0건 · 다크/라이트 모드 · 모바일 너비(375px) · 핵심 버튼 클릭을 확인한 뒤 Push 하세요.' }
        ],
        terms: ['Git', 'GitHub', 'JavaScript', 'CSS'],
        diagTitle: '기능이 커져도 무너지지 않는 웹앱 유지보수 4단계 사이클',
        diagSub: '이 4단계 안전 사이클을 반복하면 비전공자도 수십 개 화면 규모까지 안정적으로 관리할 수 있습니다.',
        svgNodes: [
          { top: '수정 전 보험', mono: 'git commit (정상 시점)', title: '1. 안전 백업 찍기', sub: '실수 시 직전 시점 원복' },
          { top: '작은 범위 시공', mono: '모듈 1개 · 기능 1~2개', title: '2. 모듈 단위 확장', sub: '다른 파일 훼손 방지', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '배포 전 회귀 검수', mono: 'F12 · 모바일 · 테마', title: '3. 다각도 최종 확인', sub: '기존 기능 정상 동작 체크' },
          { top: '기록 & 배포', mono: 'Push · README 갱신', title: '4. 배포 및 이력 기록', sub: '다음 달에도 쉬운 유지보수' }
        ],
        cmpTitle: '오래 살아남는 프로젝트 vs 중간에 멈추는 프로젝트',
        cmpHead: ['기준', '건강하게 확장되는 앱', '중간에 꼬이는 앱'],
        cmpRows: [
          ['파일 구조', '고정 엔진 + 기능/콘텐츠별 작은 모듈', '수천 줄 단일 파일에 모든 코드 누적'],
          ['수정 방식', '커밋 후 1~2개씩 변경 + 범위 명확히 지정', '백업 없이 한 번에 대규모 수정 동시 요청'],
          ['장애 대응', 'try/catch 에러 안내 + Git 원복 후 재시도', '에러 원인 모른 채 같은 채팅에서 무한 땜질']
        ],
        qas: [
          ['Q. 이미 단일 파일이 너무 커져서 꼬이기 시작했는데 지금이라도 나눌 수 있나요?', '<strong>가능합니다!</strong> 변하지 않는 공통 뼈대(엔진)를 먼저 분리하고, 자주 수정하는 데이터·기능 모듈을 하나씩 별도 파일로 옮겨 테스트하면 프로젝트가 다시 가볍고 안전해집니다.'],
          ['Q. 프로젝트가 커질수록 AI 채팅이 느려지는데 어떻게 관리해야 하나요?', '새 기능을 추가할 때는 <strong>새 채팅을 열고</strong>, 프로젝트 전체가 아니라 <strong>"공통 엔진 규격 요약 + 이번에 고칠 파일 1개"</strong>만 넘겨주세요. 응답 속도와 수정 정확도가 모두 좋아집니다.']
        ],
        labDesc: '교육용 유지보수 점검표입니다. 5대 체크리스트 스위치를 켜고 꺼보며 빠진 항목의 위험 요소를 확인하고, 마크다운 체크리스트를 복사해 프로젝트 폴더에 저장해 두세요.',
        summary: [
          '<strong>고정 엔진 + 모듈 분리</strong>와 <strong>수정 전 Git 커밋</strong> 두 가지 습관이 프로젝트 파손 위험을 크게 낮춰 줍니다.',
          '<strong>한 번에 1~2개 작업만 좁혀 요청</strong>하고, 기능 추가와 코드 정리(리팩토링)는 분리해서 커밋하세요.',
          '배포 전 <strong>F12 콘솔 0에러 · 다크/라이트 · 모바일(375px) · 시크릿 창</strong> 검수로 마무리하세요.'
        ],
        refs: [
          { name: 'Playwright 공식 테스트 가이드', url: 'https://playwright.dev/docs/intro' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>유지보수 · 확장 5대 체크리스트</span><span style="color:' + col + ';">항목 충족 ' + met + ' / 5</span></div>' +
            '<div class="lab-body">' +
              '<label class="ios-toggle-row"><span><strong>1. 고정 엔진 + 모듈 분리</strong> (파일 크기 경량 유지)</span><input type="checkbox" class="ios-switch" ' + (s.modular ? 'checked' : '') + ' onchange="wikiAct(\'6-8\',\'toggle\',\'modular\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>2. 수정 직전 Git 커밋</strong> (롤백 안전망)</span><input type="checkbox" class="ios-switch" ' + (s.gitBackup ? 'checked' : '') + ' onchange="wikiAct(\'6-8\',\'toggle\',\'gitBackup\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>3. 1회 1~2개 작업 제한</strong> (끊김·회귀 방지)</span><input type="checkbox" class="ios-switch" ' + (s.smallScope ? 'checked' : '') + ' onchange="wikiAct(\'6-8\',\'toggle\',\'smallScope\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>4. try/catch · null 방어</strong> (하얀 화면 먹통 방지)</span><input type="checkbox" class="ios-switch" ' + (s.errGuard ? 'checked' : '') + ' onchange="wikiAct(\'6-8\',\'toggle\',\'errGuard\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>5. 배포 전 회귀 검수</strong> (F12 · 모바일 · 테마)</span><input type="checkbox" class="ios-switch" ' + (s.smokeTest ? 'checked' : '') + ' onchange="wikiAct(\'6-8\',\'toggle\',\'smokeTest\')" /></label>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>유지보수 점검 리포트</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'6-8\',\'copyChecklist\')">체크리스트 복사</button></div>' +
            '<div class="lab-body">' +
              '<div style="height:10px;border-radius:99px;background:var(--card-2);overflow:hidden;"><div style="height:100%;width:' + pct + '%;background:' + col + ';border-radius:99px;transition:width 0.2s;"></div></div>' +
              '<pre class="code-pre" style="color:' + (risks.length ? '#FF9F0A' : '#30D158') + ';">' +
                wiki.esc(risks.length ? '미충족 위험 요소 (' + risks.length + '건):\n\n' + risks.join('\n') : '5대 유지보수 체크리스트를 모두 충족했습니다 (5/5).\n기능이 늘어나도 안정적으로 확장할 수 있는 구조와 습관이 준비되었습니다.') +
              '</pre>' +
              '<div class="tip-box"><strong>다음 단계:</strong> 이제 <strong>CHAPTER 07 (실무·엔지니어링 AI 적용)</strong>에서 엑셀·회의록·RAG·그림 비교·로그 요약·통합 실습(`run_all.py`)을 직접 실행해 보세요!</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });
})(window.WIKI);