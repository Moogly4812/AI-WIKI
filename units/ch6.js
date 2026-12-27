/**
 * 나만의 IT·AI 백과사전 — CHAPTER 06 모듈 (units/ch6.js)
 * 포함 단원: 6-1 ~ 6-8 (바이브 코딩·웹앱 제작 전체 8개 단원 풀버전 완료)
 * 고정 엔진(index.html)의 window.WIKI.registerUnit API에 자동 등록됩니다.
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

  // 공통 5섹션 단원 페이지 조립 헬퍼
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
  // UNIT 6-1: 바이브 코딩(Vibe Coding)이란?
  // ===========================================================================
  var VIBE_CASES_6_1 = {
    wiki: {
      label: '나만의 IT·AI 백과사전 웹앱 제작',
      trad: '전통 코딩: HTML/CSS/JS 문법 공부 2개월 → 레이아웃·다크모드·스크롤스파이 직접 구현 3주 → 총 2~3개월',
      vibe: '[1턴] "고정 엔진 index.html과 챕터별 units/ch1.js 분리 구조 설계해 줘"\n[2턴] "불필요한 박스 줄이고 단색 아이콘 + 상단 스크롤 연동 독 적용"\n[3턴] 브라우저에서 직접 클릭·검수 → Git 커밋 → 챕터별 모듈 확장!',
      verdict: '바이브 코딩 최고 적합! (기획·검수 의도가 명확해 며칠 만에 상용급 툴 완성)'
    },
    calc: {
      label: '고무 부품 내열·압축 응력 계산기',
      trad: '전통 코딩: UI 라이브러리 세팅 + 단위 변환 함수 직접 작성 + 테스트 3~5일',
      vibe: '[1턴] "EPDM·NR·FKM 재질별 한계 온도와 압축 응력(MPa) 계산기 단일 HTML로 만들어 줘"\n[2턴] "단위는 mm, N, kgf, mm² 고정하고, 실제 손계산 예시 2개로 수식 검증!"\n[3턴] 사내 PC에서 더블클릭 실행 → 즉시 실무 투입',
      verdict: '바이브 코딩 최고 적합! (단, 공학 수식 결과는 반드시 손계산 샘플 2건과 대조 필수)'
    },
    erp: {
      label: '전사 급여 · 회계 · 결제 시스템 직접 개발',
      trad: '전문 개발팀: 보안 감사 + 트랜잭션 DB 설계 + 법적 컴플라이언스 검증 수개월',
      vibe: '[주의!] 겉보기 화면은 AI가 10분 만에 그럴듯하게 만들지만, 권한 우회·데이터 유실·결제 이중 처리 같은 치명적 백엔드 보안 구멍을 비전공자가 발견하기 매우 어렵습니다!',
      verdict: '바이브 코딩 단독 투입 비추천 — 화면 시안(프로토타입)까지만 만들고 실운영은 전문 개발팀과 협업!'
    }
  };

  W.registerUnit('6-1', {
    analogy: {
      tag: '6-1 역할 비유 · 직접 벽돌을 쌓는 목수(전통 코딩)에서, "도면을 지시하고 완공 상태를 검수하는 건축 총괄 감독(바이브 코딩)"으로의 전환',
      text: '바이브 코딩은 문법을 외워 한 줄씩 타이핑하는 대신, 자연어(한국어)로 원하는 기능과 느낌을 AI에게 지시하고 · 실행해 눈으로 확인하고 · 어색한 부분만 고쳐나가며 실제 동작하는 앱을 완성하는 새로운 제작 방식입니다.'
    },
    videos: [
      { id: 'TImjZnT87ys', title: '바이브코딩 딱 15분 만에 전부 알려드립니다 | 개념, 툴, 사용법', ch: '이동훈의 루트AI · 14분' },
      { id: 'HNtS6WGGhNU', title: '바이브코딩 이 지도 한 장으로 속 시원하게 끝내드립니다', ch: '혼잡스 · 18분' },
      { id: '6Z6Le3Xwqdg', title: '실전 개발자의 바이브 코딩 워크플로우 완전 공개', ch: '김플립 · 12분' }
    ],
    popups: [
      { step: '01 · 의도 설명 (Prompt)', title: '코딩 문법 대신 "무엇을 만들지" 정의', desc: '변수가 무엇인지 외우기보다 "누가 쓰고, 화면에 무엇이 보이고, 버튼을 누르면 어떻게 변해야 하는지"를 한국어로 또렷하게 설명합니다.', ex: '감독 비유: 목수에게 못질 각도를 지시하지 않고 "남향 거실에 통창을 내고 신발장은 왼쪽에 둬"라고 지시하는 것입니다.' },
      { step: '02 · AI 코드 생성 (Build)', title: 'AI가 HTML · Python · JS를 초고속 작성', desc: 'Cursor, Claude Code, Gemini 같은 AI 코딩 도구가 파일 생성부터 CSS 디자인, 클릭 로직까지 몇 초 만에 초안을 짜냅니다.', ex: '감독 비유: 숙련된 시공팀(AI)이 감독의 지시서를 보고 10분 만에 모델하우스 1차 골조를 세워 올립니다.' },
      { step: '03 · 직접 실행 · 검수 (Verify)', title: '눈으로 보고 눌러보며 결함 찾기', desc: '코드를 무조건 믿지 않고 브라우저에서 직접 클릭·검색·모바일 화면을 테스트해, 깨진 부분이나 빠진 기능을 찾아 구체적으로 피드백합니다.', ex: '감독 비유: 방에 들어가 스위치를 직접 눌러보고 "욕실 문이 반대로 열리네, 여기만 고쳐줘"라고 검수합니다.' },
      { step: '04 · 안전 저장 & 반복 (Commit)', title: '작게 고치고 매번 Git 세이브!', desc: '한 번에 10가지 기능을 몰아 시키지 않고 1~2개씩 완성할 때마다 Git 커밋을 찍어두면, AI가 실수로 화면을 망쳐도 1초 만에 복구됩니다.', ex: '성공 비유: 방 하나 완공될 때마다 검수 도장(Git 커밋)을 찍고 다음 방으로 넘어가는 것이 바이브 코딩의 핵심입니다.' }
    ],
    tools: [
      mkTool('브라우저 즉시 웹앱 생성 (무료)', 'Gemini Canvas / Claude Artifacts', ['입문 1순위', '무료 플랜', '설치 불필요'],
        '내 PC에 아무 프로그램도 깔지 않고 채팅창에 원하는 도구를 말하면 오른쪽 미리보기 화면에 실제 작동하는 HTML/React 앱이 즉시 뜹니다.',
        '오늘 처음 바이브 코딩으로 계산기·체크리스트·백과사전 시안을 5분 만에 만들어 보고 싶을 때',
        '채팅창에 "고무 재질별 내열 온도 판정 계산기를 다크 모드 단일 HTML로 만들어 줘"라고 입력해 보세요.',
        '결과가 마음에 들면 코드를 복사해 내 PC에 `index.html`로 저장하는 순간 바로 오프라인 실행 앱이 됩니다.'),
      mkTool('내 PC 폴더 단위 AI 코딩 IDE', 'Cursor / Windsurf (무료 플랜)', ['실무 1순위', '무료 플랜', '윈도우 실행 가능'],
        'VS Code 화면 그대로 내 프로젝트 폴더(`index.html`, `units/ch6.js`)를 통째로 읽고 여러 파일을 동시에 수정·생성해 주는 대표 바이브 코딩 편집기입니다.',
        '단일 파일 실험을 넘어 여러 모듈 파일로 구성된 나만의 웹앱이나 파이썬 도구를 본격적으로 키울 때',
        'Cursor를 열고 `Ctrl + I`(Agent/Composer) 창에 "units/ch6.js의 6-1 버튼 색만 바꿔줘"처럼 범위를 좁혀 지시하세요.',
        '무료 VS Code에 **Cline** 또는 **Gemini Code Assist** 확장을 깔아도 거의 비슷한 무료 바이브 코딩이 가능합니다.'),
      mkTool('터미널 자율 바이브 코딩 에이전트', 'Gemini CLI (무료) / Claude Code', ['파워유저 인기', '무료·유료', '윈도우 실행 가능'],
        '터미널에서 프로젝트 폴더를 열고 대화하면 AI가 파일 검색, 코드 수정, 테스트 실행, Git 커밋까지 스스로 끝까지 처리합니다.',
        '파일이 많아진 프로젝트에서 복사·붙여넣기 없이 폴더 전체를 안전하게 확장·리팩토링하고 싶을 때',
        '프로젝트 폴더 안에 규칙 파일(`GEMINI.md` 또는 `CLAUDE.md`)을 두면 매번 디자인 원칙을 자동 준수합니다.',
        '작업 시작 전 "먼저 수정 계획 3줄만 보여주고 내 승인 후 코드를 고쳐줘(Plan First)" 습관이 실수를 80% 줄입니다.'),
      mkTool('웹 풀스택 자동 생성 · 배포', 'Google AI Studio Build / Bolt.new / Lovable', ['시안 1분 완성', '무료 한도', '설치 불필요'],
        '프롬프트 한 번으로 디자인·코드·무료 배포 주소까지 한 번에 뽑아주는 브라우저 기반 바이브 코딩 플랫폼입니다.',
        '사내 회의 1시간 전에 아이디어를 실제 클릭되는 웹 프로토타입 링크로 만들어 보여주고 싶을 때',
        '무료 일일 크레딧이 한정되어 있으므로, 6-2에서 배울 "구조화 요구사항"을 미리 정리해 한 번에 입력하는 게 알뜰합니다.',
        '생성된 코드는 GitHub로 내보내기(Export)해 두면 언제든 내 PC VS Code에서 이어서 관리할 수 있습니다.'),
      mkTool('인기 유료 · 바이브 코딩 1위 에이전트 IDE', 'Cursor Pro / Claude Pro (Claude Code)', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        '가장 높은 코드 정확도와 긴 프로젝트 문맥 이해력을 제공해, 비전공자도 실무 수준의 업무 툴과 웹앱을 안정적으로 완주할 수 있는 1·2위 유료 조합입니다.',
        '무료 한도를 넘어 매일 나만의 업무 자동화 앱과 웹 서비스를 본격 제작·유지보수할 때',
        '항상 Git 커밋과 모듈 분리(작은 파일 단위)를 함께 써야 유료 사용량(토큰)도 아끼고 코드 꼬임도 막습니다.', 'paid'),
      mkTool('인기 유료 · 비개발자 원스톱 풀스택 앱 빌더', 'Lovable Pro / Replit Agent', ['인기 유료 TOP', '월 구독', '설치 불필요'],
        '화면(프론트)뿐 아니라 Supabase 로그인·데이터베이스(백엔드)와 호스팅 배포까지 대화만으로 자동 연결해 주는 노코드형 바이브 코딩 1위 플랫폼입니다.',
        '로컬 PC 개발 환경 세팅 없이 로그인과 DB 저장 기능이 있는 팀용 웹 서비스를 빠르게 띄울 때',
        '단, 사내 대외비 데이터나 결제·보안이 민감한 서비스는 반드시 보안 규칙(RLS)을 별도 점검한 뒤 공개하세요.', 'paid')
    ],
    initialState: { caseKey: 'wiki' },
    handlers: {
      setCase: function (s, wiki, k) { s.caseKey = k; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('6-1');
      var cur = VIBE_CASES_6_1[s.caseKey] || VIBE_CASES_6_1.wiki;
      var ok = s.caseKey !== 'erp';
      return buildUnitPage(u, wiki, {
        headline: '바이브 코딩은 문법을 외우는 공부가 아니라,<br/>"원하는 결과를 명확히 지시하고 눈으로 검수하는" 제작법입니다.',
        sub: 'AI 연구자 안드레이 카파시가 제안한 바이브 코딩(Vibe Coding)은 비전공자도 자신만의 백과사전·계산기·업무 툴을 직접 만드는 시대를 열었습니다. 단, 잘되는 영역과 주의할 영역을 정확히 알아야 합니다.',
        heroRows: [
          { k: '사람의 새 역할 = 기획자 + 검수 감독', v: '코드를 외워 치는 대신 ① 무엇을 만들지 또렷이 정의하고 ② 직접 눌러 테스트하며 ③ Git으로 안전하게 백업하는 역할에 집중합니다.' },
          { k: '가장 잘 통하는 황금 영역', v: '나만의 백과사전, 공학 계산기, 검수 체크리스트, 엑셀/CSV 파이썬 자동화, 회의용 화면 프로토타입(MVP)!' },
          { k: '절대 주의해야 할 영역', v: '결제·급여·개인정보 대량 저장·전사 보안 시스템은 겉모습만 그럴듯해 보여도 숨은 보안 구멍이 있을 수 있어 단독 상용 배포는 금물입니다.' }
        ],
        terms: ['프롬프트', 'HTML', 'Git', '프론트엔드'],
        diagTitle: '실패하지 않는 바이브 코딩 4단계 순환 루프',
        diagSub: '한 번에 완벽을 기대하지 말고, "작게 지시 → 바로 실행 → 눈으로 검수 → Git 세이브"를 빠르게 반복합니다.',
        svgNodes: [
          { top: '의도 명확화', mono: '목적 · 화면 · 금지규칙', title: '1. 요구사항 지시', sub: '한국어로 1~2개 기능 요청' },
          { top: 'AI 초고속 시공', mono: 'Cursor · Claude · Gemini', title: '2. 코드 자동 생성', sub: '초안 파일 즉시 작성', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '감독 직접 테스트', mono: '브라우저 클릭 · F12', title: '3. 실행 · 눈 검수', sub: '버그·수식·모바일 확인' },
          { top: '안전망 확보', mono: 'git commit (세이브)', title: '4. 백업 후 다음 기능', sub: '망가져도 1초 만에 원복' }
        ],
        cmpTitle: '전통 코딩 vs 바이브 코딩 핵심 비교',
        cmpHead: ['구분', '전통 코딩', '바이브 코딩 (AI 협업)'],
        cmpRows: [
          ['핵심 역량', '언어 문법 암기 · 직접 타이핑', '문제 정의력 · 요구사항 구조화 · 검수 안목'],
          ['프로토타입 속도', '수일 ~ 수주 소요', '10분 ~ 하루 만에 실제 동작 버전 완성'],
          ['필수 기초 지식', '깊은 알고리즘·프레임워크 문법', 'HTML/JS 구조, F12 에러 복사, Git 백업, .env 보안']
        ],
        qas: [
          ['Q. 코딩을 1도 몰라도 바이브 코딩으로 끝까지 완성할 수 있나요?', '<strong>작은 툴은 충분히 가능합니다!</strong> 다만 앱이 커질수록 ① 파일 분리(엔진+모듈) ② F12 콘솔 에러 읽기 ③ Git 커밋 백업 ④ API 키 보안 — 딱 지금 이 백과사전에서 배운 기초 상식이 있어야 중간에 막히지 않고 완주합니다.'],
          ['Q. AI에게 수정을 부탁했더니 새 기능은 됐는데 어제 잘 되던 버튼이 망가졌어요!', '바이브 코딩에서 가장 흔한 현상(회귀 버그)입니다. ① 수정 전 <strong>Git 커밋</strong> ② <strong>파일을 작게 분리</strong> ③ 지시할 때 <strong>"기존 다른 기능은 절대 건드리지 말고 OOO 부분만 수정해 줘"</strong>를 덧붙이면 깔끔히 예방됩니다.']
        ],
        labDesc: '왼쪽에서 만들고 싶은 프로젝트 유형 3가지를 골라보세요. 전통 코딩 대비 바이브 코딩 진행 흐름과, 실무 투입 가능 여부를 바로 비교할 수 있습니다.',
        summary: [
          '<strong>바이브 코딩</strong>은 자연어로 AI에게 시공을 맡기고, 사람은 <strong>기획 · 테스트 검수 · Git 안전 백업</strong>을 맡는 제작 방식입니다.',
          '사내 계산기·체크리스트·백과사전·업무 자동화에서 <strong>압도적인 생산성</strong>을 발휘합니다.',
          '한 번에 다 시키지 말고 <strong>작은 단위로 지시 → 실행 확인 → Git 커밋</strong> 루프를 지키는 것이 완주의 비결입니다.'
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
              '<div class="tip-box"><strong>기억할 원칙:</strong> 지금 보고 계신 이 백과사전 자체도 <code>index.html</code> + <code>units/ch1~ch6.js</code>로 나눠 바이브 코딩으로 완성해 나간 최고의 실전 사례입니다!</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 6-2: 요구사항을 AI가 잘 알아듣게 쓰기
  // ===========================================================================
  function buildPrd6_2(s) {
    var out = ['# 미니 요구사항 정의서 (AI 코딩용 PRD)\n'];
    out.push('## 1. 목적 및 사용자\n- 고무 부품 설계 담당자가 현장에서 재질(NR/EPDM/FKM)과 작동 온도를 넣어 3초 만에 적합 여부를 판정하는 웹 도구');
    if (s.layout) {
      out.push('\n## 2. 화면 구성 (3구역)\n- 상단: 제목 + 다크/라이트 전환 버튼\n- 왼쪽: 재질 선택 버튼 + 온도 슬라이더 입력\n- 오른쪽: PASS/NG 판정 배지 + 추천 대체 재질 카드');
    }
    if (s.data) {
      out.push('\n## 3. 샘플 데이터 (구체 수치)\n- NR: 최대 80℃ / EPDM: 최대 120℃ / FKM: 최대 200℃\n- 단위는 ℃, mm, MPa만 고정 사용');
    }
    if (s.rules) {
      out.push('\n## 4. 제약 및 금지 규칙\n- 외부 서버·로그인 없이 브라우저에서 즉시 동작 (로컬 HTML)\n- 브라우저 alert()/confirm() 팝업 절대 사용 금지\n- 불필요한 테두리 박스 최소화, 모바일 반응형 필수');
    }
    if (s.steps) {
      out.push('\n## 5. 작업 진행 방식\n- 먼저 3단계 구현 계획만 짧게 보여주고 내 확인 후 코드 작성\n- 기존 파일의 다른 기능은 절대 삭제하거나 축약하지 말 것');
    }
    return out.join('\n');
  }

  W.registerUnit('6-2', {
    analogy: {
      tag: '6-2 역할 비유 · "예쁘고 좋은 집 지어줘" 대신 평수·방 배치·금지 사항을 1장에 담은 "건축 시방서(미니 PRD)"',
      text: 'AI가 엉뚱한 화면을 만들고 5번씩 다시 고치게 되는 이유의 80%는 지시서가 모호하기 때문입니다. 코딩 시작 전 딱 10줄짜리 미니 요구사항서(PRD)만 건네면 첫 시도부터 90점짜리 결과물이 나옵니다.'
    },
    videos: [
      { id: 'XKgHmH3gicI', title: '실무에서 바로 쓰는 AI PRD(요구사항 문서) 작성 가이드', ch: '진용진 · 19분' },
      { id: '7_LX2e_-JNg', title: '바이브코딩 EP.02 — AI 친화적 PRD 작성법 (협업의 문법)', ch: 'Beupgo · 23분' },
      { id: 'J9M6ChknPyc', title: "AI한테 코딩 시켰더니 괴물 코드가 나오는 이유? 진짜 PRD 작성법", ch: 'AI Agent 교육 · 7분' }
    ],
    popups: [
      { step: '요소 1 · 목적과 사용자', title: '누가 · 언제 · 왜 쓰는지 1줄 정의', desc: '"부품 관리 앱 만들어줘" 대신 "고무 설계자가 회의 중 10초 만에 재질별 내열 한계를 찾는 웹 계산기"처럼 좁혀주면 불필요한 기능을 AI가 멋대로 안 넣습니다.', ex: '시방서 비유: "건물 지어줘"가 아니라 "2인 가족이 주말에 쓸 15평 전원주택"이라고 용도를 못 박는 것입니다.' },
      { step: '요소 2 · 화면 3구역 묘사', title: '상단 · 왼쪽 · 오른쪽 배치 지정', desc: '머릿속 화면을 구역별로 3줄만 적거나, 종이에 대충 그린 스케치 사진(2-5 VLM)을 함께 첨부하면 원하는 레이아웃이 한 번에 나옵니다.', ex: '시방서 비유: "왼쪽은 입력 패널, 오른쪽은 실시간 결과 표"라고 방 배치만 알려줘도 시공 오류가 사라집니다.' },
      { step: '요소 3 · 샘플 데이터 3건', title: '실제 현장 수치·용어 예시 제공', desc: 'AI가 "테스트1, 홍길동" 같은 가짜 데이터를 채우지 않도록 실제 쓰는 품번(SP-101), 재질(EPDM), 단위(mm, N, ℃) 예시 2~3개를 넣어줍니다.', ex: '시방서 비유: "창문 크기는 가로 1800mm"처럼 실제 치수 샘플을 주면 비율과 여백이 딱 맞게 설계됩니다.' },
      { step: '요소 4 · 하지 말 것(금지 규칙)', title: '부작용을 막는 명확한 경계선', desc: '"로그인 기능 넣지 마", "alert() 쓰지 마", "기존 1-1~1-4 코드는 절대 건드리지 마"처럼 금지 규칙 3줄이 수정 횟수를 절반으로 줄입니다.', ex: '시방서 비유: "무단으로 벽체 철거 금지, 알록달록한 무지개 색 금지"처럼 안전선을 긋는 것입니다.' }
    ],
    tools: [
      mkTool('AI와 대화하며 PRD 자동 작성', 'Gemini / Claude "역질문(인터뷰)" 기법', ['입문 1순위', '완전 무료', '설치 불필요'],
        '내가 처음부터 완벽한 기획서를 쓰려 애쓰지 말고, AI에게 "내가 만들려는 앱의 요구사항서(PRD)를 작성할 건데, 부족한 정보 5가지를 먼저 질문해 줘"라고 시키는 기법입니다.',
        '만들고 싶은 아이디어는 있는데 무엇을 구체적으로 정해야 할지 막막할 때',
        'AI의 질문 5개에 한국어로 대답한 뒤 "방금 답변을 바탕으로 개발용 미니 PRD 마크다운 1장으로 정리해 줘"라고 하세요.',
        '이 방법만 써도 비전공자가 전문 기획자 못지않은 촘촘한 요구사항 문서를 3분 만에 뽑아낼 수 있습니다.'),
      mkTool('프로젝트 규칙 고정 파일', 'CLAUDE.md / .cursorrules / GEMINI.md', ['실무 1순위', '완전 무료', '윈도우 실행 가능'],
        '작업 폴더 최상위에 이 마크다운 파일을 한 번만 저장해 두면, AI 코딩 도구가 새 대화를 열 때마다 우리 프로젝트의 디자인·단위·금지 규칙을 자동으로 먼저 읽습니다.',
        '새 채팅을 열 때마다 "다크모드 유지해 줘", "단색 아이콘 써줘"를 매번 반복해서 복사하기 귀찮을 때',
        '폴더에 `CLAUDE.md`를 만들고 ① 폴더 구조 ② 디자인 원칙 ③ 절대 금지 규칙 10줄만 깔끔하게 적어두세요.',
        '4-3에서 배운 `SKILL.md`가 특정 업무 매뉴얼이라면, `CLAUDE.md`는 프로젝트 전체의 "헌법" 역할을 합니다.'),
      mkTool('무료 손그림 스케치 → 화면 명세', 'Excalidraw (excalidraw.com)', ['시각 기획 추천', '완전 무료', '설치 불필요'],
        '로그인 없이 웹에서 네모 상자와 화살표로 1분 만에 손그림 스타일 화면 스케치(와이어프레임)를 그려 이미지로 복사해 AI에 바로 붙여넣을 수 있습니다.',
        '글로 화면 배치를 설명하기 답답해서 1분짜리 그림으로 AI에게 구조를 정확히 전달하고 싶을 때',
        'excalidraw.com에서 상자 3개로 [사이드바 / 상단바 / 본문]을 그린 뒤 캡처해 AI 채팅창에 Ctrl+V로 던져보세요.',
        'VLM(2-5) 능력 덕분에 깔끔한 피그마 시안이 아니라 대충 그린 네모 그림도 놀라울 만큼 정확히 코드로 옮깁니다.'),
      mkTool('마크다운 기획서 관리', 'Notion / Obsidian / VS Code `PRD.md`', ['문서 관리', '무료 플랜', '윈도우 실행 가능'],
        '프로젝트 폴더 안에 `PRD.md` 파일로 요구사항과 완료 체크박스(`- [x]`)를 함께 저장해 두면, AI가 지금 어디까지 완성됐는지 정확히 이어서 작업합니다.',
        '며칠에 걸쳐 기능을 하나씩 추가하면서 프로젝트 방향과 남은 할 일을 잃어버리지 않고 관리할 때',
        '작업 폴더에 `TODO.md`를 두고 완료된 항목을 `[x]`로 체크하며 "다음 미완료 항목 1개만 구현해 줘"라고 지시하세요.',
        '채팅창 기억(컨텍스트)은 길어지면 잊히지만, 폴더 속 `PRD.md` 파일은 영구적인 기억 장치 역할을 합니다.'),
      mkTool('인기 유료 · PRD·와이어프레임 자동 생성', 'Taskade / ChatPRD / Figma AI', ['인기 유료 TOP', '월 구독', '기획 특화'],
        '한 줄 아이디어를 넣으면 사용자 시나리오, 화면 흐름도, 예외 케이스까지 현업 기획자 수준의 체계적 PRD 문서와 와이어프레임을 생성해 주는 전문 기획 AI입니다.',
        '개인 소규모 툴을 넘어 팀 프로젝트나 외주 개발사에 넘길 정식 기획 문서가 필요할 때',
        '개인·사내 소형 업무 툴이라면 유료 툴 없이 아래 체험실의 5단 미니 PRD 템플릿만으로 100% 충분합니다.', 'paid'),
      mkTool('인기 유료 · 계획 모드(Plan Mode) 특화 코딩 AI', 'Claude Code Plan Mode / Cursor Plan', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        '요구사항을 넣으면 바로 코드를 뜯어고치지 않고, 먼저 어느 파일의 몇 번째 줄을 바꿀지 설계안(Plan)을 보여주고 사람 승인 후 정밀하게 시공하는 프리미엄 기능입니다.',
        '기존에 잘 돌아가는 코드가 망가질까 봐 걱정될 때, AI와 먼저 설계 합의를 보고 안전하게 기능을 추가할 때',
        '지시 끝에 "코드 바로 쓰지 말고 먼저 수정 계획만 5줄로 제안해 줘"라고 적으면 무료 도구에서도 같은 효과를 냅니다.', 'paid')
    ],
    initialState: { layout: true, data: true, rules: true, steps: true },
    handlers: {
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); },
      copyPrd: function (s, wiki) { wiki.copyText(buildPrd6_2(s), 'AI 코딩용 미니 PRD가 클립보드에 복사되었습니다.'); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('6-2');
      var prd = buildPrd6_2(s);
      var cnt = 1 + (s.layout ? 1 : 0) + (s.data ? 1 : 0) + (s.rules ? 1 : 0) + (s.steps ? 1 : 0);
      var scoreCol = cnt >= 4 ? 'var(--green)' : (cnt >= 3 ? 'var(--blue)' : 'var(--amber)');
      return buildUnitPage(u, wiki, {
        headline: 'AI가 한 번에 찰떡같이 알아듣는 비결은 긴 코딩 지식이 아니라<br/>"10줄짜리 미니 요구사항서(PRD)"입니다.',
        sub: '"예쁘고 편하게 만들어줘"는 AI에게 가장 어려운 지시입니다. 목적 · 화면 3구역 · 실제 샘플 데이터 · 금지 규칙 4가지만 적어주면 수정 횟수가 절반 이하로 줄어듭니다.',
        heroRows: [
          { k: '구체적일수록 수정이 줄어든다', v: '"관리 앱" 대신 "누가 쓰는지 + 화면 구역 3개 + 버튼 눌렀을 때 변화"를 글머리 기호로 또렷이 적으세요.' },
          { k: '가장 강력한 팁 = "하지 말 것" 적기', v: '"로그인 빼줘", "alert() 금지", "기존 기능 삭제 금지" 같은 금지 규칙 3줄이 AI의 과잉 개조를 막아줍니다.' },
          { k: '모르면 AI에게 먼저 질문시키기', v: '"코딩 시작 전에 내가 빠뜨린 요구사항 5가지를 먼저 질문해 줘" 한 줄이면 초보자도 완벽한 시방서를 뽑습니다.' }
        ],
        terms: ['프롬프트', '스킬', 'VLM', 'HTML'],
        diagTitle: '막연한 아이디어가 AI가 100% 이해하는 미니 PRD로 다듬어지는 4단계',
        diagSub: '코드부터 뽑지 않고 3분만 시방서(PRD)를 정리하면 전체 제작 시간이 3배 빨라집니다.',
        svgNodes: [
          { top: '역질문 인터뷰', mono: '부족한 점 5개 질문해 줘', title: '1. 아이디어 구체화', sub: 'AI와 대화하며 빈칸 채우기' },
          { top: '화면 · 데이터 정의', mono: '3구역 + 실제 샘플 수치', title: '2. 화면 · 데이터 명시', sub: '가짜 텍스트 대신 현장 수치', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '안전선 긋기', mono: '금지 규칙 · 기존 보존', title: '3. 제약 조건 설정', sub: '과잉 기능·버그 사전 차단' },
          { top: '파일 영구 기억', mono: 'PRD.md / CLAUDE.md', title: '4. 계획 확인 후 시공', sub: 'Plan 승인 → 1개씩 구현' }
        ],
        cmpTitle: '모호한 지시 vs AI가 한 번에 알아듣는 지시 비교',
        cmpHead: ['항목', '실패하는 지시 (모호함)', '성공하는 지시 (구조화)'],
        cmpRows: [
          ['화면 배치', '"깔끔하고 보기 좋게 배치해 줘"', '"왼쪽 280px 목차 사이드바, 오른쪽 1040px 본문"'],
          ['기능 동작', '"검색 되게 해줘"', '"입력할 때마다 단원 제목과 용어를 실시간 필터링"'],
          ['수정 요청', '"디자인 좀 더 세련되게 고쳐줘"', '"테두리 박스를 줄이고 구분선·여백·단색 아이콘 적용"']
        ],
        qas: [
          ['Q. 처음부터 모든 기능 20개를 PRD에 다 적어서 한 번에 만들라고 하면 더 빠르지 않나요?', '<strong>절대 반대입니다!</strong> 한 번에 기능을 10개 넘게 시키면 출력 한도에 걸려 코드가 끊기거나 서로 꼬입니다. 전체 청사진(PRD)은 1장에 적어두되, <strong>"먼저 핵심 1~2단계 뼈대만 만들어 줘"</strong>라고 나눠 시공하는 게 훨씬 빠릅니다.'],
          ['Q. 제가 디자인 용어(Flexbox, Sticky 등)를 몰라서 구체적으로 못 적겠어요.', '전문 용어가 전혀 필요 없습니다! <strong>"스크롤해도 위쪽 메뉴가 화면 상단에 따라붙게 해줘"</strong>, <strong>"애플 홈페이지처럼 여백을 넓게"</strong>처럼 눈으로 본 느낌이나 마음에 드는 화면 캡처 1장을 보여주면 AI가 알아서 코드로 번역합니다.']
        ],
        labDesc: '왼쪽의 미니 PRD 구성 블록 스위치 4개를 켜고 꺼보며, AI 코딩 도구에 바로 복사해 넣을 수 있는 요구사항 정의서가 어떻게 탄탄해지는지 확인해 보세요.',
        summary: [
          '코딩 전 3분 투자로 <strong>목적 · 화면 3구역 · 실제 샘플 수치 · 금지 규칙</strong> 4가지를 적으면 재작업이 절반으로 줄어듭니다.',
          '무엇을 적어야 할지 막막할 때는 <strong>"코딩 전 나에게 5가지만 먼저 질문해 줘"</strong> 역질문 기법을 쓰세요.',
          '완성된 규칙은 프로젝트 폴더의 <strong>`PRD.md` / `CLAUDE.md`</strong>에 저장해 두면 새 대화에서도 일관성이 유지됩니다.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>미니 PRD 구성 블록 선택</span><span style="color:' + scoreCol + ';">명확도 ' + (cnt * 20) + '%</span></div>' +
            '<div class="lab-body">' +
              '<label class="ios-toggle-row"><span><strong>1. 화면 3구역 배치 명시</strong> (상단·좌·우 구조)</span><input type="checkbox" class="ios-switch" ' + (s.layout ? 'checked' : '') + ' onchange="wikiAct(\'6-2\',\'toggle\',\'layout\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>2. 실제 현장 샘플 데이터</strong> (재질·온도·단위)</span><input type="checkbox" class="ios-switch" ' + (s.data ? 'checked' : '') + ' onchange="wikiAct(\'6-2\',\'toggle\',\'data\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>3. 명확한 금지 규칙</strong> (로그인·alert·박스 금지)</span><input type="checkbox" class="ios-switch" ' + (s.rules ? 'checked' : '') + ' onchange="wikiAct(\'6-2\',\'toggle\',\'rules\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>4. 계획 먼저 확인 + 기존 보존</strong> (안전 시공)</span><input type="checkbox" class="ios-switch" ' + (s.steps ? 'checked' : '') + ' onchange="wikiAct(\'6-2\',\'toggle\',\'steps\')" /></label>' +
              '<div class="tip-box"><strong>실무 팁:</strong> 스위치를 다 끄고 보면 AI가 얼마나 추측할 게 많은지, 다 켰을 때 얼마나 오해의 여지가 사라지는지 단번에 비교됩니다.</div>' +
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
  // UNIT 6-3: 단일 HTML 앱 vs React 프로젝트
  // ===========================================================================
  function diagnose6_3(s) {
    if (s.offline && !s.bigScale) {
      return {
        pick: '단일 HTML 파일 (`index.html` 1개)',
        color: 'var(--green)',
        arch: 'index.html (HTML + CSS + JS 올인원 · 빌드 불필요)',
        reason: 'Node.js·npm 설치 없이 파일 1개만 동료에게 메일로 보내거나 더블클릭해 오프라인으로 바로 실행할 수 있어, 소규모 사내 계산기·체크리스트에 가장 빠르고 가볍습니다.'
      };
    }
    if (s.offline && s.bigScale) {
      return {
        pick: '엔진 + JS 모듈 분리 구조 (지금 이 백과사전 방식!)',
        color: 'var(--blue)',
        arch: 'index.html (고정 엔진) + units/ch1.js ~ ch7.js (스크립트 분리)',
        reason: '단일 HTML이 너무 무거워져 AI 업데이트 시 끊길 때, React 빌드(npm) 부담 없이 `<script src="units/ch1.js">`로 쪼개면 오프라인 더블클릭과 GitHub Pages 무료 배포를 동시에 만족합니다!'
      };
    }
    if (s.needAuth || s.teamDev) {
      return {
        pick: 'React / Next.js 프로젝트 (Vite · TypeScript)',
        color: 'var(--amber)',
        arch: 'React + Tailwind CSS + Supabase/FastAPI 백엔드',
        reason: '로그인·DB 연동·복잡한 다중 페이지·여러 명 협업이 필요하면 화면을 부품(컴포넌트)으로 관리하고 최신 UI 라이브러리(shadcn/ui)를 바로 붙이는 React 생태계가 압도적으로 유리합니다.'
      };
    }
    if (s.bigScale) {
      return {
        pick: '모듈 분리 정적 앱 또는 Vite + React',
        color: 'var(--blue)',
        arch: '콘텐츠 중심이면 모듈 분리 HTML+JS / 인터랙션·상태 복잡하면 Vite + React',
        reason: '문서·가이드 위주라면 빌드 없는 모듈 분리 HTML이 유지보수가 간편하고, 상태 변화가 복잡한 대시보드·업무 포털이라면 React로 넘어가는 것이 깔끔합니다.'
      };
    }
    return {
      pick: '단일 HTML 파일로 1시간 만에 프로토타입 시작!',
      color: 'var(--green)',
      arch: 'index.html 단일 파일 → 커지면 units/*.js 또는 React로 진화',
      reason: '처음부터 무거운 React 환경을 세팅하다 지치지 마세요! 80%의 개인·소규모 업무 도구는 단일 HTML 1개로 가장 빠르고 스트레스 없이 완성됩니다.'
    };
  }

  W.registerUnit('6-3', {
    analogy: {
      tag: '6-3 역할 비유 · 설치 없이 바로 굴리는 "캠핑카(단일 HTML)" vs 블록을 끼워 확장하는 "모듈러 주택(분리 JS)" vs 고층 빌딩(React)',
      text: '간단한 계산기를 만들겠다고 대형 크레인(React · npm 빌드)을 부를 필요는 없고, 반대로 57개 단원 백과사전을 작은 캠핑카(단일 HTML) 1대에 우겨넣으면 무거워져 터집니다. 규모에 딱 맞는 그릇을 고르는 안목이 중요합니다.'
    },
    videos: [
      { id: 'Te_bZCtD9Rs', title: 'index.html 단일 구조로 오류 없이 빠르게 웹앱 제작·배포하기', ch: '한지아 강사 · 4분' },
      { id: 'ffENjt7aEdc', title: 'HTML · CSS · JS 기본 구조와 현대 웹 프레임워크 이해', ch: '얄팍한 코딩사전 · 4분' }
    ],
    popups: [
      { step: '그릇 1 · 단일 HTML', title: '파일 1개로 끝 (`index.html`)', desc: 'HTML·CSS·JS를 파일 하나에 다 담아 Node.js 설치나 빌드 과정 없이 더블클릭 1초 만에 실행됩니다. 계산기·체크리스트·1페이지 시안에 최강입니다.', ex: '주의 한계: 파일이 1,500~2,000줄을 넘어가면 AI 수정 시 토큰 한도에 걸려 끊기거나 실수가 늘어납니다.' },
      { step: '그릇 2 · 엔진 + JS 모듈 분리', title: '빌드 없는 중간 확장 (`index.html` + `units/*.js`)', desc: '지금 보고 계신 우리 백과사전 구조입니다! 디자인·검색 엔진은 고정하고 콘텐츠 파일만 챕터별로 쪼개 오프라인 실행과 가벼운 업데이트를 모두 잡았습니다.', ex: '황금 절충안: Node.js·빌드 없이도 57개 단원 규모까지 끊김 없이 깔끔하게 확장할 수 있습니다!' },
      { step: '그릇 3 · React / Next.js', title: '현대 웹 표준 컴포넌트 프레임워크', desc: '버튼·표·모달을 독립 부품(컴포넌트)으로 쪼개 관리하고, 수만 개 무료 UI 패키지(shadcn/ui, Recharts)와 로그인·DB를 매끄럽게 연결합니다.', ex: '빌딩 비유: Node.js + npm 설치와 빌드 단계가 필요하지만, 대규모 상용 웹 서비스와 팀 협업의 절대 표준입니다.' },
      { step: '진화 전략', title: '작게 시작해서 필요할 때 갈아타기', desc: '처음엔 단일 HTML로 30분 만에 아이디어를 검증하고, 콘텐츠가 커지면 모듈 JS로, 로그인·DB·협업이 붙으면 React로 자연스럽게 단계 업그레이드하세요.', ex: '실무 지혜: 처음부터 React 설정 오류와 싸우다 포기하는 것보다 단일 HTML로 첫 성공을 맛보는 게 10배 낫습니다.' }
    ],
    tools: [
      mkTool('빌드 없는 단일/모듈 HTML 스택', 'HTML5 + Vanilla JS + Tailwind CDN', ['입문 1순위', '완전 무료', '윈도우 실행 가능'],
        'Node.js나 npm 설치가 막힌 회사 보안 PC에서도 VS Code와 브라우저만으로 0초 만에 시작하고, 파일만 메일·사내 폴더로 공유할 수 있는 최강 경량 스택입니다.',
        '혼자 쓰거나 부서원에게 파일 1개·폴더 1개만 건네 오프라인으로 바로 열어보게 할 업무 툴 제작 시',
        '단일 `index.html`로 시작해 1,000줄이 넘어가면 지금 백과사전처럼 `index.html` + `units/*.js`로 쪼개세요.',
        '외부 인터넷이 완전히 끊긴 사내 폐쇄망 PC라면 CDN 링크 대신 CSS를 `<style>` 태그 안에 직접 넣어 100% 오프라인화합니다.'),
      mkTool('현대 React 최속 입문 템플릿', 'Vite + React + Tailwind CSS', ['React 표준', '완전 무료', '윈도우 실행 가능'],
        '복잡한 설정 없이 터미널 한 줄(`npm create vite@latest`)로 10초 만에 최신 React 개발 서버를 띄우고, 저장 즉시 화면이 갱신되는 가장 가벼운 React 환경입니다.',
        '대시보드 차트, 복잡한 필터 상태, 다중 페이지가 필요한 인터랙티브 웹앱을 본격 구축할 때',
        'Node.js(LTS) 설치 후 `npm create vite@latest my-app -- --template react` → `npm install` → `npm run dev`로 시작합니다.',
        'AI 코딩 도구(Cursor·Claude)가 전 세계에서 가장 많이 학습한 코드가 바로 Vite + React + Tailwind 조합입니다.'),
      mkTool('복사해 쓰는 무료 프리미엄 React UI', 'shadcn/ui', ['디자인 1순위', '완전 무료', '오픈소스'],
        'React 프로젝트에서 세련된 애플·리니어(Linear) 감성의 버튼, 팝업, 달력, 데이터 테이블 코드를 내 폴더로 그대로 복사해 쓰는 현대 프론트엔드 1위 UI 컴포넌트 모음입니다.',
        'React로 사내 대시보드나 관리 포털을 만드는데 전문 디자이너 없이도 최고급 UI 품질을 뽑고 싶을 때',
        'AI에게 "shadcn/ui 컴포넌트 스타일로 테이블과 모달을 구성해 줘"라고 하면 퀄리티가 단번에 올라갑니다.',
        '패키지 안에 갇히지 않고 실제 코드가 내 폴더에 복사되므로 AI가 원하는 대로 미세 수정하기에 완벽합니다.'),
      mkTool('풀스택 React 프레임워크', 'Next.js (App Router)', ['상용 서비스 표준', '완전 무료', '윈도우 실행 가능'],
        'React 화면(프론트엔드)과 API 서버(백엔드)를 한 프로젝트 안에 통합해 검색 엔진 노출(SEO), 로그인 인증, Vercel 원클릭 배포까지 완벽히 지원하는 업계 표준입니다.',
        '정적 앱을 넘어 로그인·DB·AI API 키 숨김(백엔드)이 모두 필요한 정식 웹 서비스를 출시할 때',
        '단순 사내 툴이라면 Next.js보다 단일 HTML이나 Vite + React가 훨씬 단순하고 에러가 적습니다.',
        'Vercel이 직접 만든 프레임워크라 GitHub에 올리면 별도 설정 0으로 30초 만에 풀스택 배포가 끝납니다.'),
      mkTool('인기 유료 · React + DB 풀스택 AI 빌더', 'v0 by Vercel / Lovable / Bolt.new', ['인기 유료 TOP', '월 구독', '설치 불필요'],
        '내 PC에 Node.js를 깔지 않고도 브라우저 안에서 최신 React + Next.js + shadcn/ui 프로젝트를 AI가 실시간 빌드하고 배포까지 끝내주는 인기 플랫폼입니다.',
        'React의 세련된 UI는 원하지만 내 PC에 개발 환경과 npm 패키지를 직접 관리하기 번거로울 때',
        'Vercel의 v0는 특히 shadcn/ui 기반 화면 시안 품질이 독보적이라 무료 크레딧으로 UI 아이디어를 뽑기 좋습니다.', 'paid'),
      mkTool('인기 유료 · 데이터 분석용 파이썬 웹앱', 'Streamlit Cloud / Gradio Pro', ['인기 유료 TOP', '파이썬 특화', '데이터 대시보드'],
        'HTML이나 React를 전혀 몰라도 파이썬 코드 30줄만으로 엑셀 파일 업로드·그래프·AI 요약 웹앱을 만들어 팀에 공유할 수 있는 데이터·엔지니어링 특화 웹 프레임워크입니다.',
        '이미 파이썬 엑셀/해석 스크립트가 있는데 웹 화면(React)을 새로 배우지 않고 빠르게 사내 웹 툴로 띄울 때',
        'Streamlit과 Gradio 오픈소스 자체는 100% 무료라 내 PC나 사내 Docker 서버에 무료로 바로 띄울 수 있습니다!', 'paid')
    ],
    initialState: { offline: true, bigScale: true, needAuth: false, teamDev: false },
    handlers: {
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('6-3');
      var res = diagnose6_3(s);
      return buildUnitPage(u, wiki, {
        headline: '가벼운 툴은 "단일 HTML", 콘텐츠가 커지면 "모듈 분리 JS",<br/>로그인·협업 서비스는 "React"가 정답입니다.',
        sub: '무조건 최신 React가 좋은 것도, 무조건 단일 HTML에 다 우겨넣는 것도 정답이 아닙니다. 내 프로젝트의 크기와 배포 환경에 딱 맞는 그릇을 고르는 실전 기준을 세웁니다.',
        heroRows: [
          { k: '단일 HTML이 압승인 곳', v: '설치·빌드 0초! 1,000줄 이하 계산기, 체크리스트, 폐쇄망 오프라인 전달 도구에 최고입니다.' },
          { k: '모듈 분리 HTML+JS가 압승인 곳', v: '지금 우리 백과사전처럼 Node.js 없이 오프라인·GitHub Pages를 유지하면서 대용량 콘텐츠를 안 끊기게 키울 때!' },
          { k: 'React / Next.js가 압승인 곳', v: '로그인·DB 저장·실시간 대시보드 차트·팀 단위 협업이 필요한 본격 웹 서비스로 커질 때 전환합니다.' }
        ],
        terms: ['HTML', 'JavaScript', '프론트엔드', 'GitHub'],
        diagTitle: '프로젝트 규모 성장에 따른 웹앱 구조 3단계 진화',
        diagSub: '가장 가벼운 그릇에서 시작해 한계가 느껴질 때만 다음 단계로 자연스럽게 넘어가는 것이 정석입니다.',
        svgNodes: [
          { top: '1단계 · 초경량', mono: 'index.html (1파일)', title: '단일 HTML 앱', sub: '계산기 · 시안 · 1시간 완성' },
          { top: '2단계 · 콘텐츠 확장', mono: 'index.html + units/*.js', title: '모듈 분리 정적 앱', sub: '빌드 0 · 백과사전 최적!', col: 'var(--blue)', soft: 'var(--blue-soft)' },
          { top: '3단계 · 복잡 UI', mono: 'Vite + React + Tailwind', title: 'React 프론트엔드', sub: '컴포넌트 · 대시보드 · 차트', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '4단계 · 정식 서비스', mono: 'Next.js + 백엔드 DB', title: '풀스택 웹 서비스', sub: '로그인 · DB · 팀 협업' }
        ],
        cmpTitle: '단일 HTML vs 모듈 분리 JS vs React 정면 비교',
        cmpHead: ['비교 항목', '단일 HTML', '모듈 분리 (HTML+JS)', 'React / Next.js'],
        cmpRows: [
          ['사전 설치 (Node/npm)', '불필요 (0초 시작)', '불필요 (0초 시작)', '필수 (npm install·빌드)'],
          ['오프라인 더블클릭', '100% 바로 열림', '100% 바로 열림', '불가 (로컬 서버·빌드 필요)'],
          ['AI 확장 시 끊김', '1,500줄↑ 끊김 주의', '파일별 분리 → 끊김 0', '컴포넌트 분리 → 확장 최강'],
          ['어울리는 프로젝트', '계산기, 폼, 단발 시안', '백과사전, 사내 매뉴얼 포털', '로그인·DB·대규모 상용 앱']
        ],
        qas: [
          ['Q. 왜 아까 단일 `it_ai.html` 파일로 계속 확장할 때 자꾸 오류가 났었나요?', '바로 이번 단원의 핵심 교훈입니다! 파일 1개가 2,000줄을 넘어가면 AI의 1회 출력 한도를 초과해 코드 뒷부분이 잘립니다. 그래서 지금처럼 <strong>고정 엔진 + 챕터별 `.js` 분리</strong>로 바꾸자마자 끊김이 싹 사라진 것입니다!'],
          ['Q. React를 전혀 모르는데 AI가 React로 만들어 주면 제가 유지보수할 수 있을까요?', '로컬에서 `npm run dev` 실행과 `GitHub → Vercel` 연결 방법만 익히면 비전공자도 충분히 관리할 수 있습니다. 다만 빌드 오류 해결이 부담스럽다면, 굳이 React가 필요 없는 툴은 HTML+JS 모듈로 유지하는 편이 훨씬 스트레스 적습니다.']
        ],
        labDesc: '내가 만들려는 웹앱의 조건 4개 스위치를 눌러보세요. 단일 HTML, 모듈 분리 정적 앱, React/Next.js 중 가장 시행착오가 적은 최적 그릇을 바로 진단해 드립니다.',
        summary: [
          '<strong>1,000줄 이하 소형 툴</strong>은 설치·빌드 없는 <strong>단일 HTML</strong>로 가장 빠르게 만드세요.',
          '빌드 없이 대용량 콘텐츠를 키울 땐 지금 백과사전처럼 <strong>고정 엔진 + 모듈 `.js` 분리</strong>가 최고의 해법입니다.',
          '<strong>로그인 · DB · 복잡한 대시보드 · 팀 협업</strong>이 붙는 순간 <strong>React / Next.js</strong>로 확장하세요.'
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
                '<div style="font-size:12px;font-weight:700;color:' + res.color + ';margin-bottom:4px;">최적 추천 구조</div>' +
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
  // UNIT 6-4: UI/UX 레이아웃과 디자인 시스템
  // ===========================================================================
  W.registerUnit('6-4', {
    analogy: {
      tag: '6-4 역할 비유 · 사방에 빨강·파랑 테두리 박스를 친 "동네 전단지" vs 여백과 글자 크기로 시선을 이끄는 "애플 갤러리 전시관"',
      text: 'AI가 처음 짠 화면이 촌스러워 보이는 이유는 색을 너무 많이 쓰고 모든 글마다 네모 박스를 씌우기 때문입니다. ① 불필요한 박스 덜어내기 ② 넉넉한 여백 ③ 강조색 1개 절제 ④ 글자 크기 위계 — 이 4가지만 지키면 비전공자도 프로급 화면을 만듭니다.'
    },
    videos: [
      { id: 'ZT1UZQCTj_U', title: '나만 모르고 있는 UI 디자인을 위한 10가지 핵심 원칙', ch: 'Madia Designer · 10분' },
      { id: 'f930uBcMj7w', title: '디자인 토큰과 디자인 시스템 파운데이션 쉽게 이해하기', ch: '디자이너 DK · 9분' },
      { id: '4aF_IQJeFpg', title: '앱 디자인 레이아웃과 그리드 시스템 기초', ch: '디자인베이스 · 7분' }
    ],
    popups: [
      { step: '원칙 1 · 박스 다이어트', title: '네모 테두리 대신 "여백과 얇은 구분선"', desc: '모든 항목을 굵은 박스 안에 가두면 화면이 답답하고 시선이 흩어집니다. 진짜 클릭하거나 구분해야 할 영역만 카드로 남기고 나머지는 여백과 1px 선으로 열어두세요.', ex: '갤러리 비유: 액자 안에 또 액자를 넣지 않고 넓은 흰 벽(여백) 위에 작품을 걸어야 시선이 작품에 꽂힙니다.' },
      { step: '원칙 2 · 색상은 1개만 강조', title: '60-30-10 법칙 & 단색 아이콘', desc: '배경(60%)과 중립 텍스트(30%)는 무채색(검정·회색·흰색)으로 차분하게 깔고, 핵심 버튼과 현재 위치에만 포인트 색상 1개(10%, 예: 블루)를 절제해 씁니다.', ex: '신호등 비유: 화면에 알록달록한 무지개 배지가 10개 있으면 정작 눌러야 할 파란 버튼이 안 보입니다!' },
      { step: '원칙 3 · 디자인 토큰 (CSS 변수)', title: '`--bg`, `--text-1`, `--blue` 중앙 관리', desc: '색상 코드(`#0A84FF`)를 코드 100군데에 직접 적지 않고 맨 위 `:root` 변수(디자인 토큰)로 한 번만 정의하면, 다크/라이트 모드 전환과 테마 교체가 1초 만에 끝납니다.', ex: '표준 규격: 우리 백과사전 `index.html` 맨 위 1번 구역이 바로 다크/라이트 디자인 토큰의 실전 예시입니다!' },
      { step: '원칙 4 · 반응형과 글자 위계', title: '제목 · 본문 · 보조 3단 크기 + 모바일 대응', desc: '제목(28~34px 굵게) · 본문(15~16px 여유 줄간격 1.6) · 보조설명(12~13px 흐리게) 3단계 차이를 확실히 두고, 좁은 폰 화면에서는 2열을 1열로 자연스럽게 접습니다.', ex: '신문 비유: 헤드라인·본문·주석 크기가 똑같으면 아무도 읽고 싶지 않습니다. 위계가 곧 가독성입니다.' }
    ],
    tools: [
      mkTool('전 세계 최고 UI 레퍼런스 모음', 'Mobbin / Dribbble / Land-book', ['영감 1순위', '무료 탐색', '설치 불필요'],
        '애플, 노션, 토스, 리니어(Linear)처럼 실제 검증된 글로벌 앱과 웹사이트의 화면 배치를 캡처로 모아둔 디자인 참고 도서관입니다.',
        'AI에게 "예쁘게 만들어줘" 대신 보여줄 깔끔한 레퍼런스 화면을 찾고 싶을 때',
        '마음에 드는 화면 1장을 캡처해 AI에게 "이 화면의 여백·폰트 위계·무채색 톤을 참고해서 우리 툴을 다듬어 줘"라고 전달하세요.',
        '무에서 창조하려 하지 말고 검증된 좋은 화면의 레이아웃 비율(사이드바 너비·카드 간격)을 참고하는 것이 프로의 방식입니다.'),
      mkTool('단색 SVG 아이콘 표준', 'Lucide Icons (lucide.dev)', ['감성 필수', '완전 무료', '오픈소스'],
        '이모지(🚀🔥💡) 대신 선 굵기가 통일된 깔끔한 단색 선 아이콘을 무료로 제공합니다. 이모지만 단색 SVG로 바꿔도 화면 완성도가 2단계 올라갑니다.',
        'AI가 화면 곳곳에 넣어둔 알록달록한 이모지 때문에 장난감처럼 보일 때',
        'AI 프롬프트에 "이모지 절대 금지! 단색 선형 SVG 아이콘(stroke=currentColor)만 사용해 줘" 한 줄을 넣으세요.',
        '지금 보고 계신 백과사전 좌측 목차와 본문 아이콘이 바로 이 단색 SVG 원칙을 적용한 결과입니다.'),
      mkTool('색상 대비 · 다크모드 검증기', 'Realtime Colors / WebAIM Contrast Checker', ['가독성 필수', '완전 무료', '설치 불필요'],
        '내가 고른 배경색과 글자색 조합이 다크 모드와 라이트 모드에서 눈이 아프지 않고 웹 접근성 기준(대비율 4.5:1 이상)을 통과하는지 즉시 점검합니다.',
        '다크 모드에서는 잘 보이는데 라이트 모드로 바꿨더니 글자가 흐릿해서 안 읽힐 때',
        '본문 글자는 완전 검정(`#000`) 대신 부드러운 진회색(`#1D1D1F`), 다크 배경 글자는 눈부심 적은 `#F5F5F7`을 쓰면 훨씬 편안합니다.',
        '순백(`#FFF`) 배경 대신 살짝 따뜻한 아이보리 회색(`#F7F7F5`)을 깔고 카드만 흰색(`#FFF`)으로 올리면 애플풍 깊이가 살아납니다.'),
      mkTool('무료 한글 타이포그래피', 'Pretendard / IBM Plex Sans KR (눈누·구글폰트)', ['가독성 1순위', '완전 무료', '상업 무료'],
        '한글 웹앱의 인상을 결정짓는 1순위 요소는 폰트입니다. Pretendard와 IBM Plex Sans KR은 숫자·영문·한글 조화가 뛰어나 IT·업무 툴에 가장 잘 어울립니다.',
        '기본 맑은 고딕의 답답한 자간을 벗어나 전문 SaaS 앱 같은 또렷한 한글 가독성을 얻고 싶을 때',
        '본문 줄간격(`line-height`)은 1.6, 제목 자간(`letter-spacing`)은 `-0.025em`으로 살짝 좁히면 단번에 세련되어집니다.',
        '코드·숫자·품번 표시에는 고정폭 폰트(`JetBrains Mono`)를 섞어 쓰면 정렬이 칼같이 맞습니다.'),
      mkTool('인기 유료 · 실무 UI 디자인 & 코드 변환', 'Figma Professional + Dev Mode', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        '디자인 토큰(Variables)으로 다크/라이트 모드를 관리하고, Dev Mode와 Figma MCP를 통해 정확한 픽셀 수치와 CSS를 AI 코딩 도구로 곧바로 넘깁니다.',
        '팀 공용 사내 포털 여러 페이지에 통일된 디자인 시스템을 장기적으로 유지 관리할 때',
        '개인 학습·단일 화면 스케치는 Figma 무료 플랜만으로도 핵심 기능을 거의 다 쓸 수 있습니다.', 'paid'),
      mkTool('인기 유료 · 프리미엄 UI 컴포넌트 마켓', 'Tailwind Plus (구 Tailwind UI) / Framer', ['인기 유료 TOP', '일시불·구독', '실무 완성도'],
        '세계 최고 디자이너들이 다듬어 놓은 수백 개의 대시보드·사이드바·설정·표 UI 템플릿 코드를 그대로 가져와 내 앱에 입힐 수 있습니다.',
        '디자인에 시간을 쓰지 않고 상용 SaaS 수준의 완성된 레이아웃 뼈대를 즉시 확보하고 싶을 때',
        '무료 오픈소스 대안인 `shadcn/ui`와 `DaisyUI`만으로도 대부분의 사내 업무 툴은 충분히 고급스럽게 만들 수 있습니다.', 'paid')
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
      var score = (s.lessBox ? 25 : 0) + (s.space ? 25 : 0) + (s.oneAccent ? 25 : 0) + (s.typo ? 25 : 0);
      return buildUnitPage(u, wiki, {
        headline: '세련된 UI는 장식을 더하는 게 아니라<br/>"불필요한 박스 · 잡색을 덜어내고 여백과 위계를 살리는" 기술입니다.',
        sub: 'AI가 만든 투박한 화면을 애플·노션 같은 고급 앱으로 단숨에 바꾸는 4가지 디자인 시스템 원칙(박스 절제 · 여백 · 강조색 1개 · 디자인 토큰)을 직접 스위치로 체감합니다.',
        heroRows: [
          { k: '가장 효과가 큰 1순위 수정', v: '항목마다 씌워진 중복 테두리 박스를 벗겨내고 <strong>넓은 여백 + 얇은 1px 구분선</strong>만 남겨보세요.' },
          { k: '색상 절제 (60-30-10 규칙)', v: '배경·글자는 차분한 무채색으로, 시선을 끌 핵심 버튼·링크에만 <strong>강조색 딱 1개</strong>(예: 블루)를 씁니다.' },
          { k: '디자인 토큰 (CSS 변수)의 힘', v: '`:root`에 색상과 여백 변수를 모아두면 다크/라이트 모드와 글자 크기 조절이 코드 1줄로 앱 전체에 자동 반영됩니다.' }
        ],
        terms: ['CSS', 'HTML', '프론트엔드', '프롬프트'],
        diagTitle: '촌스러운 화면을 프로급 UI로 바꾸는 디자인 시스템 4기둥',
        diagSub: '이 4가지 원칙을 AI 프롬프트에 그대로 적어주기만 해도 화면 인상이 완전히 달라집니다.',
        svgNodes: [
          { top: '원칙 1 · 덜어내기', mono: '중복 박스 제거 · 1px 선', title: '여백 중심 레이아웃', sub: '정보 호흡 공간 확보' },
          { top: '원칙 2 · 색상 절제', mono: '무채색 + Accent 1색', title: '색상 · 아이콘 통일', sub: '이모지 대신 단색 SVG', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '원칙 3 · 글자 위계', mono: '제목 · 본문 · 보조 3단', title: '타이포그래피 질서', sub: '읽는 순서 자동 안내' },
          { top: '원칙 4 · 변수 관리', mono: '--bg / --text-1 / --blue', title: '디자인 토큰화', sub: '다크·라이트 · 모바일 완성' }
        ],
        cmpTitle: '초보자 AI 화면(Before) vs 디자인 시스템 적용(After)',
        cmpHead: ['요소', '초보자 기본 출력 (Before)', '디자인 시스템 적용 (After)'],
        cmpRows: [
          ['구역 구분', '카드 안에 또 카드, 두꺼운 테두리 남발', '오픈 캔버스 + 넓은 여백 + 1px 얇은 구분선'],
          ['색상 · 아이콘', '무지개색 배지 + 알록달록 이모지 남용', '무채색 단계 + 포인트 1색 + 단색 SVG 아이콘'],
          ['글자 · 반응형', '제목·본문 크기 비슷, 모바일 가로 잘림', '뚜렷한 3단 크기 + 820px 이하 자동 1열 전환']
        ],
        qas: [
          ['Q. AI에게 디자인을 예쁘게 다듬어 달라고 할 때 제일 잘 먹히는 한 문장이 뭔가요?', '<strong>"불필요한 중첩 테두리 박스를 제거하고, 무채색 배경에 강조색은 블루 1개만 쓰며, 이모지 대신 단색 SVG 아이콘과 넉넉한 여백으로 애플 공식 문서 스타일로 다듬어 줘"</strong> — 이 한 문장이 가장 강력합니다!'],
          ['Q. 다크 모드와 라이트 모드를 둘 다 만들면 코드가 2배로 복잡해지지 않나요?', '<strong>전혀 아닙니다!</strong> 우리 백과사전 `index.html`처럼 상단 `html[data-theme="dark"]`와 `light`에 변수 15개만 정의해 두면 본문 코드는 단 한 줄도 고치지 않고 완벽한 테마 전환이 됩니다.']
        ],
        labDesc: '왼쪽의 UI 디자인 원칙 스위치 4개를 끄고 켜보세요. 오른쪽 샘플 카드가 "피곤한 전단지 UI(0점)"에서 "세련된 갤러리 UI(100점)"로 실시간 변신하는 차이를 눈으로 바로 확인할 수 있습니다.',
        summary: [
          '<strong>박스 다이어트(중복 테두리 제거) + 넉넉한 여백 + 강조색 1개 + 단색 아이콘</strong> 4가지만 지켜도 화면이 전문적으로 변합니다.',
          '색상과 폰트 크기를 <strong>CSS 변수(디자인 토큰)</strong>로 모아두면 다크/라이트 모드와 유지보수가 극도로 쉬워집니다.',
          '디자인 용어를 몰라도 <strong>마음에 드는 화면 캡처 1장</strong>과 4대 원칙을 AI에 전달하면 프로급 UI를 얻을 수 있습니다.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>디자인 시스템 4대 스위치</span><div class="btn-row">' +
              '<button type="button" class="pill-btn" style="padding:3px 9px;font-size:11.5px;" onclick="wikiAct(\'6-4\',\'setBad\')">Before (0점)</button>' +
              '<button type="button" class="pill-btn primary" style="padding:3px 9px;font-size:11.5px;" onclick="wikiAct(\'6-4\',\'setGood\')">After (100점)</button>' +
            '</div></div>' +
            '<div class="lab-body">' +
              '<label class="ios-toggle-row"><span><strong>1. 박스 다이어트</strong> · 중복 점선 테두리 제거</span><input type="checkbox" class="ios-switch" ' + (s.lessBox ? 'checked' : '') + ' onchange="wikiAct(\'6-4\',\'toggle\',\'lessBox\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>2. 넉넉한 여백 (Spacing)</strong> · 답답함 해소</span><input type="checkbox" class="ios-switch" ' + (s.space ? 'checked' : '') + ' onchange="wikiAct(\'6-4\',\'toggle\',\'space\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>3. 강조색 1개 절제</strong> · 무지개 잡색 제거</span><input type="checkbox" class="ios-switch" ' + (s.oneAccent ? 'checked' : '') + ' onchange="wikiAct(\'6-4\',\'toggle\',\'oneAccent\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>4. 타이포그래피 위계</strong> · 제목/본문 크기 대비</span><input type="checkbox" class="ios-switch" ' + (s.typo ? 'checked' : '') + ' onchange="wikiAct(\'6-4\',\'toggle\',\'typo\')" /></label>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>실시간 UI Before / After 미리보기</span><span style="color:' + (score === 100 ? 'var(--green)' : (score >= 50 ? 'var(--amber)' : 'var(--red)')) + ';">UI 점수 ' + score + '점</span></div>' +
            '<div class="lab-body">' +
              '<div style="' + wrapStyle + '">' +
                '<div style="display:flex;gap:6px;margin-bottom:8px;"><span style="' + badge1 + '">EPDM 60</span><span style="' + badge2 + '">내열 120℃</span></div>' +
                '<div style="' + titleStyle + '">스프링패드 SP-101 스펙 요약</div>' +
                '<div style="' + rowStyle + 'font-size:13px;color:var(--text-2);">허용 온도: -40℃ ~ +120℃ · 상태: 양산 중</div>' +
                '<div style="' + rowStyle + 'font-size:13px;color:var(--text-2);">최근 설변: Rev.4 볼트홀 Ø8.5 검토 완료</div>' +
                '<div style="margin-top:12px;"><button type="button" style="' + btnStyle + '">상세 성적서 열기 →</button></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 6-5: 에러 메시지 읽고 AI로 디버깅하기
  // ===========================================================================
  var ERRORS_6_5 = {
    notFound: {
      label: '404 Not Found (파일 못 찾음)',
      raw: 'GET https://moogly4812.github.io/AI-WIKI/units/ch6.js net::ERR_ABORTED 404 (Not Found)',
      meaning: '브라우저가 `units/ch6.js` 파일을 찾으러 갔는데 그 위치에 없거나 파일 이름 대소문자(`Ch6.js` vs `ch6.js`)가 달라서 못 불러온 상태입니다.',
      fix: '① GitHub `units` 폴더 안에 정확한 소문자 `ch6.js`가 있는지 확인 ② `index.html`의 `<script src="./units/ch6.js">` 경로 철자 확인!',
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
      meaning: '파일 생성이 중간에 끊겼거나, 중괄호 `}` · 소괄호 `)` · 작은따옴표 `\'` 하나가 짝이 맞지 않아 브라우저가 파일 전체를 아예 읽지 못한 상태입니다.',
      fix: 'VS Code에서 해당 파일을 열면 오른쪽 스크롤바에 빨간 점으로 짝이 안 맞는 정확한 줄을 바로 표시해 줍니다!',
      prompt: 'units/ch6.js 480번째 줄 부근에서 SyntaxError: Unexpected end of input 오류가 나.\n열린 괄호나 문자열 따옴표가 닫히지 않은 부분을 찾아 수정해 줘.'
    },
    cache: {
      label: '올렸는데 옛날 화면이 그대로 뜸 (캐시)',
      raw: '(콘솔 에러 없음 · GitHub에 분명 새 ch6.js를 올렸는데 사이트에 반영 안 됨)',
      meaning: '에러가 아니라 ① GitHub Pages 배포 반영(30초~2분) 중이거나 ② 크롬 브라우저가 속도를 높이려고 어제 받아둔 옛날 파일을 기억(캐시)해 보여주는 현상입니다.',
      fix: '1분 기다린 뒤 PC에서는 `Ctrl + Shift + R`(강력 새로고침), 스마트폰은 시크릿 창으로 열어 확인하면 즉시 최신본이 뜹니다.',
      prompt: 'GitHub Pages에 새 파일을 커밋했는데 반영이 안 보여. Actions 탭 배포 완료 여부와 브라우저 캐시 우회(버전 쿼리 `?v=2`) 방법을 알려줘.'
    }
  };

  W.registerUnit('6-5', {
    analogy: {
      tag: '6-5 역할 비유 · "차가 이상해요"라고만 말하지 않고, "계기판 경고등(F12 콘솔 에러)을 사진 찍어 정비사(AI)에게 보여주기"',
      text: '빨간색 에러 메시지는 실패의 증거가 아니라 "정확히 어느 파일 몇 번째 줄이 왜 아픈지 알려주는 진단서"입니다. F12 콘솔의 빨간 글씨 1줄만 그대로 복사해 AI에게 주면 90%의 버그가 1분 만에 해결됩니다.'
    },
    videos: [
      { id: '7lhh1W3iHZE', title: '바이브 코딩의 시작과 끝, 디버깅 | 실전 디버깅 핵심 무기', ch: '제로원 · 10분' },
      { id: 'ZaOZFkHTloM', title: 'Chrome DevTools(F12)로 자바스크립트 디버깅 제대로 하기', ch: 'xplodivity · 12분' }
    ],
    popups: [
      { step: '01 · 진단실 열기 (F12)', title: 'Chrome DevTools · Console & Network', desc: '화면이 하얗거나 버튼이 먹통일 때 당황하지 말고 키보드 `F12`를 누르세요. `Console` 탭의 빨간 글씨와 `Network` 탭의 빨간 `404`가 범인의 지문입니다.', ex: '정비 비유: 보닛을 열어 진단 스캐너(F12)를 꽂는 1초 동작입니다.' },
      { step: '02 · 에러 원문 읽는 3포인트', title: '① 에러 종류 ② 이유 ③ 파일명:줄번호', desc: '영어 문장을 다 해석할 필요 없습니다. 맨 앞 이름(`SyntaxError`, `TypeError`)과 맨 뒤 위치(`units/ch6.js:480`) 딱 두 군데만 보면 범인이 잡힙니다.', ex: '진단서 읽기: "TypeError(종류) + null을 읽으려 함(이유) + index.html 612번 줄(위치)"!' },
      { step: '03 · AI에게 전달하는 황금 3종', title: '① 에러 원문 복사 ② 직전 행동 ③ 화면 캡처', desc: '"안 돼요 고쳐줘" 대신 [에러 빨간 줄 원문] + [무슨 버튼을 눌렀는지 1줄] + [필요 시 캡처] 3가지만 주면 AI가 단번에 정확한 원인을 고칩니다.', ex: '정비 요청: "시속 60km 넘을 때 이 경고등(사진)이 뜨고 엔진 코드 P0301이 찍혀요"라고 말하면 1분 만에 고쳐줍니다.' },
      { step: '04 · 3번 실패하면 초기화!', title: '무한 땜질 금지 → Git 원복 + 새 채팅', desc: '같은 버그를 AI가 3번 넘게 못 고치고 코드만 자꾸 누더기로 만든다면, 억지로 이어가지 말고 `Git`으로 직전 정상 시점으로 되돌린 뒤 새 채팅에서 다시 접근하세요.', ex: '고수 습관: 꼬인 실타래를 1시간 풀려 하지 않고, 1초 만에 세이브 시점으로 돌아가 깔끔하게 다시 짭니다.' }
    ],
    tools: [
      mkTool('웹 디버깅 1순위 필수 도구', 'Chrome / Edge 개발자 도구 (F12)', ['필수 내장', '완전 무료', '윈도우 실행 가능'],
        'Console(자바스크립트 에러), Network(404 파일·API 통신 실패), Elements(CSS 깨짐), Device Toggle(모바일 화면 미리보기) 4개 탭이 내장된 최강 무료 진단기입니다.',
        '화면이 안 뜨거나 버튼이 안 눌리거나 폰 화면 레이아웃이 깨졌을 때 원인을 10초 만에 찾을 때',
        'F12 → 빨간 에러 문장을 드래그해 Ctrl+C로 복사 → 그대로 AI 채팅창에 붙여넣어 원인과 수정안을 받으세요.',
        '왼쪽 상단 휴대폰/태블릿 아이콘(Ctrl+Shift+M)을 누르면 내 PC에서 스마트폰 화면 깨짐도 즉시 검사할 수 있습니다.'),
      mkTool('저장 전 문법 오류 사전 경보', 'VS Code Problems 탭 (Ctrl + Shift + M)', ['사전 예방', '완전 무료', '윈도우 실행 가능'],
        '브라우저를 열어보기도 전에, VS Code 안에서 괄호 누락이나 따옴표 오타가 생기면 즉시 빨간 밑줄과 하단 `Problems` 목록에 정확한 줄 번호를 띄워줍니다.',
        '코드를 붙여넣었는데 파일 어디에서 문법이 끊겼는지 한눈에 찾고 싶을 때',
        'VS Code 하단 상태바 맨 왼쪽 `⊗ 1` 빨간 X 숫자를 클릭하면 오류가 난 줄로 커서가 바로 점프합니다.',
        '오류가 0건(`⊗ 0`)인 상태에서 GitHub에 올려야 배포 후 화면이 하얗게 뜨는 사고를 100% 막습니다.'),
      mkTool('최소 재현 · 고립 테스트', 'Console `console.log()` & 브라우저 시크릿 창', ['실무 습관', '완전 무료', '윈도우 실행 가능'],
        '시크릿 창(`Ctrl + Shift + N`)은 캐시와 브라우저 확장 프로그램 간섭 없이 순수한 사이트 상태를 바로 확인하는 최고의 무료 진단 도구입니다.',
        '내 PC에서는 이상하게 보이는데 진짜 코드 버그인지, 옛날 캐시나 광고 차단 확장 때문인지 구분할 때',
        '배포 확인이나 이상 동작 점검 시 항상 크롬 시크릿 창으로 주소를 열어 비교해 보세요.',
        '확장 프로그램 충돌이나 옛날 `localStorage` 데이터가 원인인 경우가 의외로 매우 많습니다.'),
      mkTool('AI 자동 브라우저 클릭 디버거', 'Playwright MCP', ['고급 자동화', '완전 무료', '윈도우 실행 가능'],
        'AI 코딩 에이전트가 직접 크롬 브라우저를 열고 내 웹앱의 버튼을 눌러보며 F12 콘솔 에러를 스스로 읽고 고칠 때까지 반복 검증합니다.',
        '내가 일일이 F12 콘솔을 복사해 붙여넣지 않고 에이전트가 스스로 브라우저 버그를 잡게 하고 싶을 때',
        'Cursor나 Claude Code에 공식 Playwright MCP를 연결해 "페이지 열고 모든 버튼 눌러서 콘솔 에러 없는지 검증해 줘"라고 시켜보세요.',
        '화면이 많아질수록 사람이 놓치는 오타나 깨진 링크를 기계적으로 100% 잡아내는 최고의 품질 보험입니다.'),
      mkTool('인기 유료 · 실서비스 실시간 에러 경보', 'Sentry (무료 티어 · 팀 유료)', ['인기 유료 TOP', '운영 모니터링', '클라우드'],
        '내 사이트를 쓰는 다른 사용자 폰이나 PC에서 자바스크립트 오류가 발생하는 순간, 어느 기기 몇 번째 줄에서 터졌는지 내 메일·슬랙으로 즉시 리포트를 보내줍니다.',
        '나 혼자 쓰는 툴을 넘어 동료나 외부 방문자가 쓰는 실제 웹사이트의 숨은 에러를 자동 수집할 때',
        '개인 프로젝트는 무료 Developer 플랜(월 5,000건)으로도 충분하며 팀 운영 시 유료 플랜으로 확장합니다.', 'paid'),
      mkTool('인기 유료 · 에이전트 원클릭 콘솔 연동', 'Cursor Browser / Lovable Auto-Fix', ['인기 유료 TOP', '월 구독', '자동 디버깅'],
        '미리보기 화면에서 에러가 나면 콘솔 로그와 화면 상태를 AI가 자동으로 읽어 "Try to Fix" 버튼 클릭 1번으로 원인을 찾아 패치해 줍니다.',
        'F12 에러 복사 과정마저 줄이고 빠르게 프로토타입 버그를 쳐내며 개발 속도를 극대화하고 싶을 때',
        '단, Auto-Fix를 3번 눌러도 못 고치면 반드시 이전 정상 시점으로 되돌려 원인을 짧게 쪼개 질문하세요.', 'paid')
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
        headline: '빨간 에러 메시지는 실패가 아니라 "정답 힌트"입니다 —<br/>F12 콘솔 1줄만 복사해 주면 AI가 1분 만에 고칩니다.',
        sub: '바이브 코딩에서 가장 큰 실력 차이는 "안 돼요"라고 막연히 말하느냐, F12 콘솔의 빨간 에러 원문과 파일 줄 번호를 정확히 복사해 넘기느냐에서 갈립니다.',
        heroRows: [
          { k: '에러 나면 무조건 누르는 키 = F12', v: '화면이 하얗거나 버튼이 먹통일 때 크롬에서 `F12` → `Console`(빨간 글씨)과 `Network`(빨간 404) 두 탭만 확인하세요.' },
          { k: 'AI에게 넘기는 디버깅 3종 세트', v: '① 빨간 에러 원문 그대로 복사 ② 에러 직전 내가 누른 동작 ③ (디자인 깨짐 시) 화면 캡처 1장!' },
          { k: '3진 아웃 복구 규칙', v: 'AI가 같은 에러를 3번 연속 못 고치고 코드를 꼬기 시작하면, 즉시 Git으로 되돌리고 새 채팅에서 원인을 좁혀 다시 물으세요.' }
        ],
        terms: ['JavaScript', 'HTML', 'HTTP/HTTPS', 'Git'],
        diagTitle: '버그 발생 시 당황하지 않고 1분 만에 해결하는 AI 디버깅 4단계',
        diagSub: '에러 원문을 정확히 복사해 전달하는 습관만 들여도 대부분의 웹앱 오류를 혼자 해결할 수 있습니다.',
        svgNodes: [
          { top: '증상 발견', mono: '하얀 화면 · 버튼 먹통', title: '1. F12 스캐너 열기', sub: 'Console · Network 확인' },
          { top: '단서 확보', mono: '에러 종류 + 파일:줄번호', title: '2. 빨간 원문 복사', sub: '404 · TypeError · Syntax', col: 'var(--red)', soft: 'var(--red-soft)' },
          { top: '정밀 처방 요청', mono: '원문 + 직전 행동 전달', title: '3. AI 원인 분석·수정', sub: '다른 기능 유지 명시' },
          { top: '검증 · 재발 방지', mono: 'Ctrl+Shift+R · 시크릿창', title: '4. 강력 새로고침 확인', sub: '해결 후 Git 커밋 저장' }
        ],
        cmpTitle: '웹앱에서 가장 자주 만나는 4대 에러 한눈에 해독표',
        cmpHead: ['에러 이름', '쉬운 한국어 뜻', '1순위 체크 포인트'],
        cmpRows: [
          ['404 Not Found', '그 위치에 파일이 없음', '폴더 경로(`./units/ch6.js`), 파일명 대소문자 확인'],
          ['SyntaxError', '괄호·따옴표 짝이 안 맞음', '파일 끝이 잘렸거나 `,` `}` `\'` 누락 (VS Code 빨간줄)'],
          ['TypeError (null)', '없는 ID·변수를 건드림', 'HTML의 `id` 이름과 JS의 `getElementById` 철자 대조'],
          ['변경 미반영', '옛날 캐시가 화면에 남음', '1분 대기 후 `Ctrl + Shift + R` 또는 시크릿 창 확인']
        ],
        qas: [
          ['Q. 에러 메시지가 영어로 10줄이나 길게 뜨는데 어디를 복사해야 하나요?', '<strong>맨 위 첫 1~3줄(빨간 에러 종류 + 내 파일명과 줄 번호가 적힌 줄)</strong>을 통째로 복사하시면 됩니다. 긴 내부 라이브러리 주소는 빼도 되고, 잘 모르겠으면 빨간 블록 전체를 그대로 붙여넣어도 AI가 알아서 핵심만 골라 읽습니다.'],
          ['Q. 콘솔에는 아무 에러도 없는데 화면이 이상하게 나와요!', '문법 오류(에러)가 아니라 논리·CSS 배치 문제입니다. 이때는 <strong>이상한 화면을 캡처(Win+Shift+S)</strong>해서 AI 채팅창에 붙여넣고 "오른쪽 버튼이 아래로 밀렸어, 한 줄에 나란히 정렬해 줘"라고 시각적으로 보여주면 즉시 해결됩니다.']
        ],
        labDesc: '왼쪽에서 실제 백과사전이나 웹앱을 만들며 가장 자주 마주치는 에러 4가지를 눌러보세요. 에러 원문 해독, 즉시 점검법, 그리고 AI에게 그대로 복사해 쓸 수 있는 최적 디버깅 프롬프트를 확인할 수 있습니다.',
        summary: [
          '문제가 생기면 <strong>F12 → Console(빨간 줄) &amp; Network(404)</strong>를 열어 원문 그대로 복사하는 것이 디버깅의 시작입니다.',
          '<strong>에러 원문 + 직전 행동 + 화면 캡처</strong> 3종을 주면 AI가 추측 없이 정확한 원인 줄만 고쳐줍니다.',
          '배포 후 화면이 안 바뀔 때는 에러가 아니라 캐시인 경우가 많으니 <strong>`Ctrl + Shift + R` 또는 시크릿 창</strong>으로 먼저 확인하세요.'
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
  // UNIT 6-6: 무료 정적 배포(GitHub Pages·Vercel)
  // ===========================================================================
  function diagnose6_6(s) {
    if (s.needBackend) {
      return {
        host: 'Vercel (Hobby 무료) 또는 Cloudflare Pages + Functions',
        color: 'var(--blue)',
        url: 'https://원하는이름.vercel.app',
        reason: 'GitHub Pages는 순수 HTML/CSS/JS만 띄울 수 있어 비밀 API 키나 백엔드 로직을 못 넣습니다. 백엔드 API 함수와 환경변수(`.env`) 주입이 필요하면 Vercel이 1순위입니다.'
      };
    }
    if (s.privateRepo) {
      return {
        host: 'Cloudflare Pages (비공개 저장소 완전 무료!)',
        color: 'var(--amber)',
        url: 'https://원하는이름.pages.dev',
        reason: 'GitHub Pages 무료 플랜은 공개(Public) 저장소만 지원하지만, Cloudflare Pages는 비공개(Private) GitHub 저장소를 무료 연결하고 대역폭 제한도 없으며, 이메일 접근 잠금까지 무료로 걸 수 있습니다.'
      };
    }
    return {
      host: 'GitHub Pages (가장 단순 · 카드 등록 불필요 0원)',
      color: 'var(--green)',
      url: 'https://내아이디.github.io/저장소이름/',
      reason: '공개 백과사전·가이드·계산기를 파일 업로드만으로 1분 만에 HTTPS 웹사이트로 띄우는 가장 단순하고 영구적인 무료 호스팅입니다! (지금 이 사이트 방식)'
    };
  }

  W.registerUnit('6-6', {
    analogy: {
      tag: '6-6 역할 비유 · 내 책상 서랍 속 노트를 전 세계 어디서나 폰·PC 링크로 열어보는 "무료 24시간 온라인 전광판"',
      text: '내 PC에 있는 `index.html`은 나만 볼 수 있지만, GitHub Pages · Cloudflare Pages · Vercel에 올리면 무료 HTTPS 자물쇠와 전용 인터넷 주소가 생겨 스마트폰과 다른 PC 어디서나 1초 만에 열립니다.'
    },
    videos: [
      { id: 'rd1C-LFz8fU', title: 'GitHub Pages로 웹사이트 무료 호스팅하기 (10분 완성)', ch: '달레의 코드 · 10분' },
      { id: '9hOLxgW3P10', title: 'AI로 만든 홈페이지 무료로 인터넷에 올리는 방법 | GitHub + Vercel', ch: '마케터의 시선 · 10분' },
      { id: 'XPfUXMsZ-vs', title: 'Vercel로 AI 웹앱 배포, 이렇게 쉬울 줄이야! | 바이브코딩 배포편', ch: 'GPT PARK · 13분' }
    ],
    popups: [
      { step: '01 · 정적 배포란?', title: 'HTML · CSS · JS 파일을 전 세계 CDN에 게시', desc: '별도 서버 컴퓨터를 24시간 돌릴 필요 없이 완성된 화면 파일만 호스팅 서버에 올려두는 방식입니다. 유지비 0원, 트래픽 폭발에도 다운되지 않는 압도적 안정성을 가집니다.', ex: '전광판 비유: 요리사(백엔드) 없이 완성된 안내판(HTML/JS)만 전 세계 고속 전광판에 걸어두는 것입니다.' },
      { step: '02 · 배포 필수 철칙 2개', title: '소문자 `index.html` + 상대경로 `./`', desc: '최상위(루트) 폴더에 정확히 소문자 `index.html`이 있어야 대문이 열립니다. 또 하위 파일은 `/units/ch6.js` 대신 `./units/ch6.js`처럼 상대경로로 적어야 하위 주소(`/AI-WIKI/`)에서도 안 깨집니다!', ex: '실제 경험: 아까 `it_ai.html`로 올렸을 때 `README.md`만 떴던 이유가 바로 `index.html` 파일명 규칙 때문입니다!' },
      { step: '03 · 자동 배포 (CI/CD)', title: 'GitHub에 Push만 하면 1분 만에 사이트 자동 갱신', desc: '한 번만 연결해 두면 앞으로 `units/ch6.js`를 수정해 GitHub에 올릴 때마다 호스팅 서비스가 스스로 감지해 30초~2분 안에 전 세계 사이트를 자동 업데이트합니다.', ex: '자동 출판: 원고만 서랍(GitHub)에 넣으면 인쇄소가 알아서 1분 만에 전 세계 서점 진열대를 갈아끼워 줍니다.' },
      { step: '04 · 나만의 도메인 & 보안', title: '자동 무료 HTTPS + 커스텀 도메인 연결', desc: '3대 무료 호스팅 모두 Let\'s Encrypt HTTPS 자물쇠를 자동 발급·갱신해 주며, 원하면 구매한 개인 도메인(`mywiki.kr`)도 무료로 연결할 수 있습니다.', ex: '주의: 정적 사이트에 올라가는 모든 HTML/JS 파일은 방문자가 F12로 볼 수 있으므로 비밀 API 키는 절대 넣지 마세요!' }
    ],
    tools: [
      mkTool('가장 단순한 무료 정적 호스팅', 'GitHub Pages', ['입문 1순위', '완전 무료', '신용카드 불필요'],
        '이미 쓰고 있는 GitHub 저장소의 Settings → Pages에서 `main` 브랜치만 고르면 1분 만에 `https://내아이디.github.io/저장소명/` 주소가 생성됩니다.',
        '공개 백과사전, 포트폴리오, 개인 학습 웹앱을 추가 가입이나 카드 등록 없이 영구 무료로 띄울 때',
        '최상위 폴더에 소문자 `index.html`과 `units/` 폴더를 두고, 배포 상태는 상단 `Actions` 탭 초록 체크로 확인하세요.',
        '단, 무료 플랜은 Public 저장소만 가능하므로 코드를 숨기고 싶다면 바로 아래 Cloudflare Pages를 쓰세요.'),
      mkTool('비공개 저장소 + 무제한 무료 호스팅', 'Cloudflare Pages', ['보안·성능 1순위', '완전 무료', '무제한 대역폭'],
        'GitHub 비공개(Private) 저장소도 무료 연결되고, 주소 앞부분(`원하는이름.pages.dev`)을 직접 고를 수 있으며, Cloudflare Access로 나만 보는 이메일 잠금까지 무료로 겁니다.',
        '내 코드는 비공개로 지키면서 폰·PC 어디서나 나만(또는 지정된 팀원만) 접속하는 사이트를 무료로 띄울 때',
        'dash.cloudflare.com → Workers & Pages → GitHub 비공개 저장소 연결 → 프레임워크 없음(None)으로 배포하면 1분 끝!',
        '전 세계 300개 도시 엣지 서버에서 서빙되어 한국에서도 접속 속도가 매우 빠릅니다.'),
      mkTool('React · Next.js 풀스택 최강 호스팅', 'Vercel (Hobby 무료 플랜)', ['React 1순위', '무료 플랜', '자동 미리보기'],
        '정적 HTML은 물론 React·Next.js·서버리스 백엔드 API와 `.env` 환경변수 금고까지 무료로 지원하며, PR을 올릴 때마다 테스트용 임시 URL을 자동 생성합니다.',
        'React/Next.js 앱이나 비밀 AI API 키를 숨겨 호출하는 가벼운 백엔드 기능이 함께 필요할 때',
        'vercel.com에서 GitHub 로그인 → Import Project 클릭만으로 자동 빌드와 HTTPS 배포가 30초 만에 완료됩니다.',
        '주의: Hobby 무료 플랜은 개인·비상업 용도 기준이므로 본격적인 상업·회사 팀 운영 시 Pro 플랜을 확인하세요.'),
      mkTool('드래그 앤 드롭 10초 임시 배포', 'Netlify Drop (app.netlify.com/drop)', ['초간단 10초', '무료 플랜', 'Git 불필요'],
        'GitHub 계정조차 없이 내 PC의 `my-wiki` 폴더를 웹 브라우저 점선 영역에 그대로 끌어다 놓기만 하면 10초 만에 인터넷 공유 주소가 생깁니다.',
        'GitHub 설정할 시간도 없이 회의 직전에 내 PC 로컬 HTML 폴더를 동료 폰으로 급히 보여줘야 할 때',
        'app.netlify.com/drop에 폴더째 드래그하면 즉시 HTTPS 링크가 발급되며, 로그인하면 주소가 영구 유지됩니다.',
        '간단한 시안 공유는 Netlify Drop이 제일 빠르고, 지속적인 챕터 업데이트는 GitHub Pages/Cloudflare가 편합니다.'),
      mkTool('인기 유료 · 상용 팀 웹앱 배포 플랫폼', 'Vercel Pro / Netlify Pro', ['인기 유료 TOP', '월 구독', '팀 협업'],
        '상업적 서비스 운영 권한, 비밀번호 보호(Deployment Protection), 팀원 공동 관리, 고속 빌드와 상세 방문자 속도 분석을 제공합니다.',
        '개인 학습을 넘어 외부 고객용 상용 웹 서비스나 팀 공동 프로젝트를 안정적으로 운영할 때',
        '개인·비공개 학습 사이트는 무료 GitHub Pages 또는 Cloudflare Pages만으로 성능·기능 모두 100% 충분합니다.', 'paid'),
      mkTool('인기 유료 · 나만의 맞춤 도메인 등록', 'Cloudflare Registrar / 가비아 / Porkbun', ['인기 유료 TOP', '연 1~2만 원', '브랜딩'],
        '`.github.io` 대신 `my-it-wiki.com`처럼 완전히 나만의 고유 인터넷 주소를 연 1~2만 원 실비로 등록해 GitHub Pages나 Cloudflare Pages에 연결합니다.',
        '내 백과사전이나 포트폴리오를 명함·이력서에 넣을 깔끔한 전용 도메인 주소로 꾸미고 싶을 때',
        'Cloudflare Registrar는 갱신 수수료 마진 없는 도매 원가로 도메인을 등록하고 DNS·HTTPS 연결이 원클릭이라 가장 경제적입니다.', 'paid')
    ],
    initialState: { privateRepo: false, needBackend: false, customDom: false },
    handlers: {
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('6-6');
      var res = diagnose6_6(s);
      return buildUnitPage(u, wiki, {
        headline: '무료 정적 호스팅에 올리는 순간, 내 PC 속 파일이<br/>"전 세계 어디서나 폰·PC로 열리는 나만의 HTTPS 사이트"가 됩니다.',
        sub: '서버를 사거나 매달 임대료를 낼 필요가 없습니다. GitHub Pages, Cloudflare Pages, Vercel 3대 무료 배포 플랫폼의 차이와 배포 실패를 0%로 막는 체크리스트를 정리합니다.',
        heroRows: [
          { k: '가장 흔한 배포 실패 1위', v: '파일 이름이 `index.html`(소문자)이 아니거나, 폴더째 올려 한 단계 깊게 들어가면 404 또는 README만 뜹니다!' },
          { k: '공개 vs 비공개 호스팅 선택', v: '공개 사이트는 <strong>GitHub Pages</strong>가 제일 간편하고, 비공개(Private) 무료 배포·접근 잠금은 <strong>Cloudflare Pages</strong>가 최강입니다.' },
          { k: '업데이트가 안 보일 때 1초 확인', v: 'GitHub `Actions` 탭 초록 체크 확인 → 1분 후 PC `Ctrl + Shift + R` 또는 시크릿 창으로 캐시를 비워 확인하세요.' }
        ],
        terms: ['GitHub', 'HTTP/HTTPS', 'DNS', '클라우드'],
        diagTitle: '내 PC 폴더가 무료 HTTPS 웹사이트로 전 세계에 열리는 4단계',
        diagSub: '한 번 연결해 두면 이후엔 새 챕터 파일만 GitHub에 올릴 때마다 1분 안에 사이트가 자동 갱신됩니다.',
        svgNodes: [
          { top: '로컬 폴더 검증', mono: 'index.html + ./units/', title: '1. 파일명·경로 점검', sub: '소문자 index.html 확인' },
          { top: 'GitHub 업로드', mono: 'Commit · Push (main)', title: '2. 저장소 반영', sub: '웹 드래그 또는 Desktop', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '자동 빌드·배포', mono: 'Actions 초록 체크', title: '3. 호스팅 자동 갱신', sub: 'Pages · Cloudflare · Vercel' },
          { top: '전 세계 HTTPS 접속', mono: '폰·PC 링크 즉시 열림', title: '4. 배포 완료 · 공유', sub: 'Ctrl+Shift+R 최신 확인' }
        ],
        cmpTitle: '3대 무료 정적 배포 플랫폼 (GitHub Pages · Cloudflare · Vercel) 비교',
        cmpHead: ['플랫폼', '무료 비공개 저장소', '가장 큰 강점 · 추천 용도'],
        cmpRows: [
          ['GitHub Pages', '불가 (공개 Public 무료)', '가입·카드 등록 불필요 · 가장 단순한 정적 사이트'],
          ['Cloudflare Pages', '가능 (완전 무료!)', '비공개 저장소·무제한 트래픽·이메일 접근 잠금 무료'],
          ['Vercel (Hobby)', '가능 (개인 비상업)', 'React/Next.js 최적 · 비밀 API용 백엔드 함수 무료']
        ],
        qas: [
          ['Q. GitHub Pages 주소(`내아이디.github.io/AI-WIKI/`)에서 이미지나 `.js` 파일이 안 불려와요!', '경로 맨 앞에 슬래시(`/units/ch6.js`)를 붙이면 하위 폴더(`/AI-WIKI/`)를 무시하고 최상위에서 찾아 404가 납니다! 항상 점을 붙인 <strong>상대경로(`./units/ch6.js`)</strong>로 적으면 어느 주소에서도 100% 정상 로드됩니다.'],
          ['Q. 회사 동료들만 보고 외부 검색엔진(구글)에는 안 떴으면 좋겠어요.', '① `index.html`의 `<head>` 안에 `<meta name="robots" content="noindex, nofollow">` 한 줄을 넣어 검색 노출을 막고, ② 정말 잠금이 필요하면 <strong>Cloudflare Pages + Cloudflare Access(허용 이메일만 OTP 로그인)</strong>를 무료로 씌우세요!']
        ],
        labDesc: '왼쪽에서 내 사이트의 보안·기능 조건 3가지를 골라보세요. 가장 알맞은 무료 호스팅 플랫폼과 배포 전 반드시 확인해야 할 4대 체크리스트를 즉시 안내합니다.',
        summary: [
          '공개 사이트는 <strong>GitHub Pages</strong>, 비공개·접근 잠금은 <strong>Cloudflare Pages</strong>, 백엔드 API·React는 <strong>Vercel</strong>이 무료 1순위입니다.',
          '배포 전 3가지 철칙: <strong>① 최상위 소문자 `index.html` ② 상대경로 `./` ③ 비밀 `.env` 키 절대 제외</strong>.',
          '업데이트 후 안 보이면 <strong>Actions 초록 체크 확인 → 1분 대기 → `Ctrl + Shift + R`</strong>로 깔끔히 확인하세요.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>내 사이트 배포 조건 선택</span><span style="color:var(--blue);">DEPLOY PICK</span></div>' +
            '<div class="lab-body">' +
              '<label class="ios-toggle-row"><span><strong>비공개(Private) 저장소</strong>로 코드 숨겨서 배포</span><input type="checkbox" class="ios-switch" ' + (s.privateRepo ? 'checked' : '') + ' onchange="wikiAct(\'6-6\',\'toggle\',\'privateRepo\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>비밀 API 키 호출 · 서버리스 백엔드</strong> 함수 필요</span><input type="checkbox" class="ios-switch" ' + (s.needBackend ? 'checked' : '') + ' onchange="wikiAct(\'6-6\',\'toggle\',\'needBackend\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>개인 맞춤 도메인</strong> (`mywiki.kr` 등) 연결 예정</span><input type="checkbox" class="ios-switch" ' + (s.customDom ? 'checked' : '') + ' onchange="wikiAct(\'6-6\',\'toggle\',\'customDom\')" /></label>' +
              '<div class="tip-box"><strong>배포 전 4대 점검:</strong><br/>1) 최상위 소문자 <code>index.html</code> 확인<br/>2) 경로는 <code>./units/</code> 상대경로 사용<br/>3) API 키·기밀 데이터 0건 확인<br/>4) 배포 1분 후 시크릿 창으로 최종 테스트</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>최적 무료 호스팅 추천</span><span style="color:' + res.color + ';">0원 호스팅</span></div>' +
            '<div class="lab-body">' +
              '<div style="padding:16px;border-radius:14px;background:var(--card-2);border-left:4px solid ' + res.color + ';">' +
                '<div style="font-size:12px;font-weight:700;color:' + res.color + ';margin-bottom:4px;">추천 플랫폼</div>' +
                '<div style="font-size:17.5px;font-weight:700;color:var(--text-1);">' + wiki.esc(res.host) + '</div>' +
              '</div>' +
              '<pre class="code-pre">생성되는 무료 주소 형식:\n' + wiki.esc(s.customDom ? 'https://my-custom-domain.kr (무료 HTTPS 자동 연결)' : res.url) + '</pre>' +
              '<div class="tip-box"><strong>추천 근거:</strong> ' + wiki.esc(res.reason) + '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 6-7: 사내 소규모 업무 툴 프로토타이핑
  // ===========================================================================
  var TOOL_IDEAS_6_7 = {
    calc: {
      label: '고무 내열·압축 응력 공학 계산기',
      mvpDo: '• 재질(NR/EPDM/FKM) 선택 + 하중(N)·면적(mm²) 입력 → 응력(MPa)·안전율 즉시 계산\n• 결과 복사 버튼 + 단위(N ↔ kgf) 자동 환산',
      mvpSkip: '• 로그인, 사내 ERP 실시간 연동, 과거 계산 이력 서버 저장 (1차 버전에선 과감히 생략!)',
      prompt: '오프라인 단일 HTML로 "고무 부품 내열·압축 응력 계산기"를 만들어 줘.\n- 입력: 재질(NR 80℃ / EPDM 120℃ / FKM 200℃), 작동온도(℃), 하중(N), 단면적(mm²)\n- 출력: 온도 PASS/NG 배지, 압축 응력(MPa = N/mm²), kgf 환산값, 1줄 보고서 복사 버튼\n- 규칙: 외부 라이브러리 없이 오프라인 동작, alert() 금지, 다크/라이트 지원'
    },
    check: {
      label: '설변(ECN) 도면 검수 체크리스트',
      mvpDo: '• 필수 확인 10개 항목(품번·Rev·재질·공차·금형·시험) 체크 + 진행률 바\n• 미체크 항목 자동 강조 + 검토 완료 마크다운 요약 복사 (`localStorage` 임시 저장)',
      mvpSkip: '• 사내 전자결재 연동, 다중 사용자 실시간 동시 편집',
      prompt: '단일 HTML로 "설계 변경(ECN) 도면 검수 체크리스트" 웹 툴을 만들어 줘.\n- 품번·Rev 입력란 + 필수 검수 10개 체크박스 + 항목별 메모 칸\n- 우측에 실시간 진행률(%)과 메일/보고서에 바로 붙여넣을 마크다운 검수 결과 요약 + 복사 버튼\n- 새로고침해도 날아가지 않게 localStorage 자동 저장, 초기화 버튼 포함'
    },
    spec: {
      label: '우리 팀 시험 규격·용어 빠른 검색 사전',
      mvpDo: '• 자주 찾는 ISO/사내 시험 조건 30건을 JSON 배열로 정리 + 0.1초 실시간 키워드 검색\n• 카테고리 필터(열노화/오존/인장/압축) + 클릭 시 상세 기준 표시',
      mvpSkip: '• 관리자용 웹 편집기 DB, 복잡한 권한 관리 (데이터는 JS/JSON 파일 직접 수정이 훨씬 빠름)',
      prompt: '단일 HTML로 "고무 시험 규격 빠른 검색기"를 만들어 줘.\n- 상단 실시간 검색창 + 카테고리 필터 버튼(전체/열노화/인장/압축영구줄음률)\n- 샘플 데이터 8건(규격명, 조건, 합격기준, 비고)을 JSON 배열로 분리해 나중에 내가 쉽게 항목을 추가할 수 있게 작성해 줘.'
    },
    report: {
      label: '거친 회의 메모 → 주간보고서 양식 정리기',
      mvpDo: '• 날짜·프로젝트·완료/진행/이슈 입력 칸 → 우리 팀 주간보고 표준 포맷(복사 1클릭)으로 자동 조립\n• 이전 주 입력 내용 불러오기(localStorage)',
      mvpSkip: '• 아웃룩 자동 발송, 클라우드 AI API 키 내장 (보안상 프론트엔드엔 API 키 넣지 않음!)',
      prompt: '단일 HTML로 "엔지니어 주간보고서 표준 포맷 생성기"를 만들어 줘.\n- 왼쪽: [이번 주 완료 / 다음 주 계획 / 주요 이슈·리스크] 입력 폼 + 항목 추가 버튼\n- 오른쪽: 아웃룩 메일에 바로 붙여넣을 깔끔한 보고서 텍스트 미리보기 + 원클릭 복사 버튼\n- 로컬 브라우저에서만 동작(외부 전송 0%), 지난주 작성분 localStorage 자동 보관'
    }
  };

  W.registerUnit('6-7', {
    analogy: {
      tag: '6-7 역할 비유 · 전산팀에 거대한 ERP 개발을 1년 기다리는 대신, "오늘 점심시간에 내 책상 불편 1개를 없애는 1시간짜리 맞춤 지그(공구)" 제작',
      text: '현장 엔지니어·기획자가 만드는 최고의 사내 도구는 거창한 시스템이 아닙니다. 매주 20분씩 잡아먹는 단위 환산·검수표·양식 정리를 오프라인 HTML 1개나 파이썬 툴 1개로 만들어 당장 내일부터 써먹는 것이 핵심입니다.'
    },
    videos: [
      { id: '77ZT6H1Kpa8', title: '바이브 코딩 왕기초로 실전 무료 웹 도구 하루 만에 만들기', ch: '조코딩 · 24분' },
      { id: '6Z6Le3Xwqdg', title: '실무에서 바로 써먹는 바이브 코딩 프로토타이핑 팁', ch: '김플립 · 12분' }
    ],
    popups: [
      { step: '01 · 1시간 MVP 원칙', title: '가장 아픈 불편 "딱 1개"만 고르기', desc: '처음부터 로그인·결재·ERP 연동까지 욕심내면 영원히 못 끝냅니다. "엑셀에서 매번 틀리는 단위 환산 1개"처럼 1시간 안에 끝낼 최소 기능(MVP)만 자릅니다.', ex: '공구 비유: 만능 스위스 아미 나이프 대신, 지금 볼트 1개를 3초 만에 조여줄 전용 렌치 1개를 먼저 만듭니다.' },
      { step: '02 · 사내 보안 100% 통과 구조', title: '로컬 HTML (`localStorage`) = 외부 전송 0%', desc: '로그인과 외부 서버가 없는 순수 브라우저 HTML 툴은 사내 기밀 데이터가 인터넷으로 한 글자도 나가지 않고, 파일 1개만 팀 폴더에 두면 전산 심의 부담이 가장 적습니다.', ex: '보안 팁: `localStorage`는 내 PC 크롬 안에만 저장되므로 사외 유출 걱정 없이 자동 임시저장이 가능합니다.' },
      { step: '03 · 숫자·공식 교차 검산', title: 'AI가 짠 공학 수식은 반드시 3건 검산!', desc: '화면은 완벽해 보여도 AI가 단위 환산(kgf ↔ N: `9.80665`)이나 소수점 반올림 공식을 미묘하게 틀릴 수 있습니다. 기존 엑셀 시트 결과 3건과 대조해 100% 일치를 확인하세요.', ex: '품질 원칙: 새로운 측정 지그를 현장에 투입하기 전 표준 분동으로 영점 교정하는 것과 똑같습니다.' },
      { step: '04 · 동료 피드백 1주일 테스트', title: '혼자 써보고 → 옆자리 동료 2명에게 공유', desc: '내가 1주일 써보며 불편한 버튼 2개만 고친 뒤, 팀원에게 파일이나 링크를 공유해 "와, 이거 편하네!" 반응이 나오면 그때 사내 정식 파일럿(7-7)으로 키웁니다.', ex: '확산 공식: 거창한 기획서 30장보다 "직접 눌러보는 작동 시안 1개"가 팀장님 설득력이 100배 높습니다!' }
    ],
    tools: [
      mkTool('오프라인 로컬 웹 툴 (보안 0위험)', '단일 HTML + `localStorage` + CSV 내보내기', ['사내 1순위', '완전 무료', '윈도우 실행 가능'],
        '설치·서버·외부 전송이 전혀 없이 내 PC 브라우저에서 열리고, 작성한 검수표나 계산 결과를 클릭 1번으로 `.csv`(엑셀) 파일로 내려받게 만들 수 있습니다.',
        '사내 보안망 PC에서 전산 설치 승인 없이 당장 내일부터 팀원들과 나눠 쓸 계산기·체크리스트를 만들 때',
        'AI에게 "결과를 UTF-8 BOM 포함 CSV 파일로 다운로드하는 버튼도 넣어줘"라고 하면 엑셀에서 한글이 안 깨집니다!',
        'UTF-8 BOM(`\uFEFF`) 한 글자를 파일 맨 앞에 붙여야 윈도우 엑셀로 CSV를 열었을 때 한글이 깨지지 않습니다.'),
      mkTool('파이썬 엑셀/파일 처리 UI 툴', 'Streamlit (로컬 실행)', ['데이터 툴 최강', '완전 무료', '윈도우 실행 가능'],
        '브라우저 HTML로는 다루기 힘든 수만 행 엑셀 병합, PDF 파싱, 그래프 생성을 파이썬 `streamlit` 40줄로 깔끔한 사내 웹 툴 화면으로 포장해 줍니다.',
        '파이썬 자동화 스크립트를 만들었는데 검은 터미널 대신 팀원들이 파일을 드래그해 버튼으로 실행하게 하고 싶을 때',
        '`pip install streamlit` 후 `streamlit run app.py` 한 줄이면 `localhost:8501`에 파일 업로드 웹 툴이 뜹니다.',
        '사내 같은 네트워크에서 `--server.address 0.0.0.0` 옵션으로 띄우면 옆자리 동료도 브라우저로 같이 쓸 수 있습니다.'),
      mkTool('엑셀 없는 사내 간이 DB + UI', 'Google Sheets + Apps Script / AppSheet', ['노코드 공유', '무료 플랜', '설치 불필요'],
        '여러 직원이 동시에 입력하고 누적 현황을 공유해야 할 때, 구글 시트를 데이터베이스로 쓰고 AI로 입력 화면이나 자동화 스크립트를 붙이는 가장 빠른 방법입니다.',
        '기밀이 아닌 팀 공용 비품 신청, 스터디 일정, 교육 이수 현황 같은 다중 입력 공유 툴을 하루 만에 만들 때',
        '구글 시트 상단 메뉴 [확장 프로그램 → Apps Script]에 AI가 짜준 코드를 넣으면 메일 알림과 웹 폼이 공짜로 붙습니다.',
        '사내 보안이 필요한 데이터는 구글 시트 대신 사내 M365 SharePoint Lists + Power Apps를 같은 원리로 활용하세요.'),
      mkTool('클릭 1번으로 실행 파일(.exe) 포장', 'PyInstaller / 단축 아이콘 바로가기', ['비개발자 배포', '완전 무료', '윈도우 실행 가능'],
        '파이썬을 깔지 않은 동료 PC에서도 내 파이썬 업무 도구를 더블클릭 1번으로 실행할 수 있게 `.exe` 파일로 묶어주거나, HTML 파일 바로가기를 바탕화면에 둡니다.',
        '파이썬 설치 방법조차 모르는 현장 담당자에게 내가 만든 간단한 변환 도구를 전달해야 할 때',
        '웹 브라우저용 HTML 툴이라면 `.exe`로 묶을 필요도 없이 `tool.html` 파일 하나만 보내 더블클릭하게 하는 게 백신 오탐도 없고 훨씬 깔끔합니다.',
        '사내 백신 프로그램이 개인 제작 `.exe`를 차단하는 경우가 많으므로, 가급적 브라우저 HTML 툴을 1순위로 추천합니다.'),
      mkTool('인기 유료 · 사내 업무 툴 전문 빌더', 'Retool / Microsoft Power Apps', ['인기 유료 TOP', '기업용', 'DB·ERP 연동'],
        '사내 SQL 데이터베이스나 ERP API에 안전하게 연결해 사내 승인·조회·관리자 대시보드를 드래그 앤 드롭으로 빠르게 만드는 대표 엔터프라이즈 내부 툴 플랫폼입니다.',
        '개인 프로토타입이 팀장님 승인을 받아 실제 사내 DB·결재와 연동되는 정식 부서 업무 시스템으로 승격될 때',
        'M365 도입 회사라면 Power Apps가 이미 사내 라이선스에 포함되어 있는지 IT팀에 먼저 확인해 보세요.', 'paid'),
      mkTool('인기 유료 · 팀 공유 노코드 데이터베이스', 'Airtable / Notion Plus', ['인기 유료 TOP', '월 구독', '팀 협업'],
        '엑셀처럼 쉬운 표 화면에 입력 폼, 칸반 보드, 간트 차트, 자동 알림을 결합해 개발 없이 부서 프로젝트·설변 이력 트래커를 30분 만에 구축합니다.',
        '코드를 직접 관리할 여력이 없고, 여러 팀원이 실시간으로 설변·시험 일정을 함께 업데이트해야 할 때',
        'Notion 무료/플러스 플랜의 데이터베이스와 폼 기능만으로도 소규모 팀 업무 트래커 90%가 해결됩니다.', 'paid')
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
        headline: '전산팀 개발을 1년 기다리지 마세요 —<br/>오늘 내 책상의 작은 불편 1개를 1시간 만에 "나만의 툴"로 만듭니다.',
        sub: '바이브 코딩의 진짜 진가는 거창한 창업 앱이 아니라, 현장 실무자가 자기 업무에 딱 맞는 공학 계산기·검수표·검색기를 직접 만들어 당장 시간을 아끼는 데 있습니다.',
        heroRows: [
          { k: '1시간 MVP 범위 자르기 공식', v: '1차 버전에서 <strong>로그인 · ERP 연동 · 결재 기능은 과감히 빼고</strong>, 입력 → 계산/변환 → 결과 복사 딱 3단계만 먼저 완성하세요.' },
          { k: '사내 보안 최강 = 오프라인 HTML + CSV', v: '외부 서버로 한 글자도 안 보내고 내 PC 브라우저(`localStorage`)에서만 돌며 엑셀(CSV)로 내보내면 보안 우려가 0%입니다.' },
          { k: '엔지니어 필수 검수 = 영점 교정', v: '계산기·변환 툴은 배포 전 반드시 <strong>기존 엑셀/손계산 정답 3건</strong>을 넣어 소수점과 단위가 100% 일치하는지 검증하세요.' }
        ],
        terms: ['HTML', '로컬', 'JSON', '프롬프트'],
        diagTitle: '현장 불편을 1시간 만에 실전 사내 툴로 완성하는 4단계',
        diagSub: '작게 만들어 내가 먼저 1주일 써보고, 효과가 검증되면 동료와 공유하는 가장 확실한 프로토타이핑 루프입니다.',
        svgNodes: [
          { top: '불편 1개 포착', mono: '매주 20분 반복 작업', title: '1. 최소 기능(MVP) 선정', sub: '로그인·DB 과감히 제외' },
          { top: '1시간 바이브 코딩', mono: '단일 HTML + CSV 출력', title: '2. 오프라인 툴 시공', sub: '보안 유출 0% 구조', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '수치 영점 교정', mono: '기존 엑셀 3건 대조', title: '3. 정확도 · 단위 검증', sub: 'mm · N · kgf · MPa 확인' },
          { top: '실무 투입 · 공유', mono: '동료 2명 피드백 반영', title: '4. 팀 자산으로 확장', sub: '효과 입증 후 파일럿 승격' }
        ],
        cmpTitle: '성공하는 사내 툴 프로토타입 vs 실패하는 프로토타입',
        cmpHead: ['구분', '1시간 만에 성공하는 툴', '중간에 포기하는 툴'],
        cmpRows: [
          ['기능 범위', '딱 1가지 핵심 불편 해결 (MVP)', '처음부터 로그인·권한·결재·통계 전부 욕심'],
          ['데이터 저장', '브라우저 `localStorage` + CSV 다운로드', '복잡한 사내 DB·ERP 연동부터 시도하다 막힘'],
          ['검증 방식', '내가 내일 바로 업무에 써보며 1개씩 개선', '완벽해질 때까지 3주간 혼자 코드만 고침']
        ],
        qas: [
          ['Q. HTML로 만든 계산기에서 CSV를 다운받았는데 엑셀로 여니 한글이 깨져요!', '윈도우 엑셀의 고질적인 인코딩 습관 때문입니다! AI에게 <strong>"CSV 문자열 맨 앞에 UTF-8 BOM(`\\uFEFF`)을 붙여서 다운로드하게 해줘"</strong>라고 한 줄만 추가하면 한글이 100% 깔끔하게 열립니다.'],
          ['Q. 내가 만든 HTML 툴을 팀원들에게 공유할 때 가장 안전한 방법은 뭔가요?', '사내 기밀 수치나 규격이 조금이라도 들어 있다면 GitHub Pages(외부 공개)에 올리지 말고, <strong>사내 공용 폴더(NAS/팀즈)에 `tool.html` 파일 그대로 올려</strong> 각자 더블클릭해 쓰게 하거나 사내 인트라넷 서버에 두세요!']
        ],
        labDesc: '왼쪽에서 엔지니어·직장인 실무에서 당장 써먹을 수 있는 소규모 업무 툴 아이디어 4가지를 골라보세요. 1시간 MVP 범위(할 것 vs 뺄 것)와 바로 복사해 AI에게 던질 시작 프롬프트를 제공합니다.',
        summary: [
          '최고의 사내 툴은 거창한 시스템이 아니라 <strong>매주 반복되는 불편 1개를 1시간 만에 없애는 오프라인 MVP</strong>입니다.',
          '<strong>로그인·서버 연동을 뺀 로컬 HTML + `localStorage` + BOM CSV 내보내기</strong>가 사내 보안과 실용성 최강 조합입니다.',
          '실무 투입 전 반드시 <strong>기존 엑셀 정답 3건과 교차 검산</strong>하고, 기밀이 담긴 툴은 외부 공개 대신 사내 폴더로 공유하세요.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>사내 1시간 툴 아이디어 선택</span><span style="color:var(--blue);">MVP SCOPE</span></div>' +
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
              '<div class="tip-box"><strong>실행 팁:</strong> 위 프롬프트를 Gemini·Claude·Cursor에 붙여넣어 1차 버전을 뽑고, 실제 업무 숫자 3건을 넣어 검산해 보세요!</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 6-8: 유지보수와 기능 확장 체크리스트
  // ===========================================================================
  W.registerUnit('6-8', {
    analogy: {
      tag: '6-8 역할 비유 · 집을 지은 뒤 "배선 분리(모듈화) · 정기 점검 · 비상 백업"으로 10년 끄떡없이 관리하는 건물 유지보수 대장',
      text: '앱을 처음 만드는 건 1시간이지만, 기능을 5번·10번 덧붙여도 안 망가지게 키우는 게 진짜 실력입니다. 파일 모듈화, 수정 전 Git 백업, 에러 안전망, 1회 1작업 원칙 — 이 5개 체크리스트만 지키면 앱이 오래 건강합니다.'
    },
    videos: [
      { id: '6Z6Le3Xwqdg', title: '코드가 커져도 안 망가지는 바이브 코딩 유지보수 실전 습관', ch: '김플립 · 12분' },
      { id: 'y8wNGdcrVsQ', title: '바이브 코딩으로 만든 서비스가 중간에 망가지는 진짜 이유 1분 정리', ch: '개발동생 · 1분' }
    ],
    popups: [
      { step: '원칙 1 · 모듈 분리', title: '파일 1개당 500~1,000줄 이하 유지', desc: '단일 파일이 비대해지면 AI가 맥락을 놓치고 수정하다 코드 뒷부분을 자르기 시작합니다. 엔진(변하지 않는 뼈대)과 데이터·챕터(자주 바뀌는 부분)를 반드시 분리하세요.', ex: '배선 비유: 집 전체 전기를 차단기 1개에 물리지 않고 방마다 분전반을 나눠야 수리할 때 안전합니다.' },
      { step: '원칙 2 · 수정 전 세이브', title: '새 기능 요청 직전 무조건 `git commit`', desc: '잘 돌아가는 상태에서 바로 AI에게 큰 수정을 시키지 말고, 커밋 1번을 찍어두세요. 새 기능이 꼬이거나 기존 버튼이 망가져도 1초 만에 완벽 원복됩니다.', ex: '안전망: 등산할 때 피톤(하네스)을 박아두고 다음 바위로 올라가는 것과 똑같습니다.' },
      { step: '원칙 3 · 1회 1작업 + 범위 잠금', title: '한 번에 기능 1~2개만 · 수정 파일 지정', desc: '"챕터 6, 7 다 만들고 검색도 고치고 색도 바꿔줘" 대신 "오늘은 `units/ch6.js` 1개만 완성해 줘"처럼 작업 반경을 좁혀야 성공률이 100%에 가까워집니다.', ex: '실제 사례: 지금 우리 백과사전도 2개 챕터를 한 번에 몰아넣다 끊긴 뒤 "딱 1개 챕터씩"으로 바꾸자마자 오류 0건이 되었습니다!' },
      { step: '원칙 4 · 5대 배포 전 회귀 점검', title: '① 콘솔 0에러 ② 모바일 ③ 다크/라이트 ④ 핵심 클릭 ⑤ 백업', desc: '기능을 추가한 뒤에는 새로 만든 부분만 보지 말고, 기존 홈·목차·다크모드·모바일 화면이 그대로 잘 도는지 30초만 훑고 배포(Push)하세요.', ex: '항공 점검: 이륙 전 조종사가 체크리스트 5개만 30초 확인해 대형 사고를 막는 것과 같습니다.' }
    ],
    tools: [
      mkTool('유지보수 생명줄 · 버전 백업', 'Git + GitHub Desktop', ['필수 1순위', '완전 무료', '윈도우 실행 가능'],
        '모든 수정 전후의 변경 줄(Diff)을 눈으로 검수하고, AI가 실수로 기존 기능을 지웠을 때 클릭 한 번으로 완벽하게 되돌려주는 최고의 유지보수 안전망입니다.',
        '기능을 하나씩 덧붙이면서 기존에 잘 돌아가던 코드가 망가지는 회귀(Regression) 사고를 막을 때',
        '새 채팅을 열어 수정을 시키기 전 항상 GitHub Desktop에서 직전 작업이 깔끔히 Commit 되었는지 확인하세요.',
        '커밋 메시지 예시: `feat: ch6 완료`, `fix: 1-4 누락 복구`, `refactor: 엔진 분리` — 나중에 타임머신 찾기가 10배 쉽습니다.'),
      mkTool('프로젝트 영구 기억 문서', '`README.md` + `CHANGELOG.md` + `CLAUDE.md`', ['문서 습관', '완전 무료', '윈도우 실행 가능'],
        '폴더 구조(`README.md`), 날짜별 변경 이력(`CHANGELOG.md`), AI 코딩 규칙(`CLAUDE.md`) 3개 마크다운 파일만 두면 몇 달 뒤 내가 다시 열어도 10초 만에 흐름을 기억합니다.',
        '한 달 전에 만든 내 업무 툴에 새 기능을 추가하려는데 어디를 고쳐야 할지 기억이 안 날 때',
        'AI에게 "지금 프로젝트 폴더 구조를 보고 유지보수용 README.md 1장 정리해 줘"라고 시키면 10초 만에 만들어 줍니다.',
        '새 채팅에서 AI에게 일을 시킬 때 `README.md`를 먼저 읽히면 아키텍처를 100% 이해한 상태로 작업합니다.'),
      mkTool('무료 문법 · 코드 품질 자동 점검', 'VS Code Problems + Prettier + ESLint', ['오류 예방', '완전 무료', '윈도우 실행 가능'],
        '코드를 저장할 때마다 들여쓰기 정렬(Prettier)과 잠재적 버그·오타 경고(ESLint/Problems)를 자동으로 띄워 코드가 지저분해지는 것을 막습니다.',
        '여러 번 AI 수정이 누적되면서 파일 들여쓰기가 꼬이거나 안 쓰는 변수가 쌓였을 때',
        '가끔씩 AI에게 "기능 변화 없이 안 쓰는 중복 코드만 정리(리팩토링)해 줘"라고 청소 턴을 한 번씩 가져주세요.',
        '기능 추가와 코드 청소는 한 번에 섞지 말고 따로 나눠 커밋해야 버그가 생겨도 원인을 바로 찾습니다.'),
      mkTool('자동 클릭 회귀 테스트', 'Playwright (오픈소스 테스트 러너)', ['중급 확장', '완전 무료', '윈도우 실행 가능'],
        '"홈 열기 → 챕터 1~6 클릭 → 다크/라이트 전환 → 콘솔 에러 0건 확인" 같은 30초짜리 자동 검수 로봇을 만들어 두고 배포 전마다 버튼 1번으로 돌립니다.',
        '단원이나 페이지가 수십 개로 늘어나서 매번 사람 손으로 전부 눌러보며 검수하기 힘들어졌을 때',
        'AI에게 "내 사이트의 모든 메뉴를 클릭해 콘솔 에러가 없는지 검사하는 Playwright 테스트 스크립트 1개 짜줘"라고 시켜보세요.',
        '작은 자동 테스트 1개만 있어도 배포 후 "앗, 모바일에서 깨졌네!" 같은 당황스러운 사고가 사라집니다.'),
      mkTool('인기 유료 · 자동 PR 리뷰 · 품질 관리', 'CodeRabbit / GitHub Copilot Code Review', ['인기 유료 TOP', 'PR 자동 검수', '클라우드'],
        'GitHub에 수정본을 올릴 때마다 AI 리뷰어가 누락된 예외 처리, 보안 키 유출, 깨진 링크, 성능 병목을 자동으로 댓글로 짚어줍니다.',
        '혼자 프로젝트를 오래 유지보수하면서 내 실수를 객관적으로 점검해 줄 가상 시니어 개발자가 필요할 때',
        '공개(Public) GitHub 저장소에는 무료 플랜을 지원하는 AI 리뷰 봇이 많아 부담 없이 체험할 수 있습니다.', 'paid'),
      mkTool('인기 유료 · 사이트 생존 · 속도 상시 감시', 'UptimeRobot / Better Stack / Vercel Analytics', ['인기 유료 TOP', '운영 감시', '알림'],
        '내가 배포한 웹사이트가 24시간 정상 접속되는지(200 OK), 인증서가 만료되지는 않았는지, 페이지 로딩 속도가 느려지지 않았는지 감시해 이상 시 알림을 보냅니다.',
        '팀원이나 외부 사용자가 매일 접속하는 중요 사내 포털·웹앱을 장기간 안정적으로 운영할 때',
        'UptimeRobot 무료 플랜만으로도 5분 간격 사이트 생존 감시와 장애 이메일 알림 50개까지 무료로 쓸 수 있습니다.', 'paid')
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
      var score = (s.modular ? 20 : 0) + (s.gitBackup ? 20 : 0) + (s.smallScope ? 20 : 0) + (s.errGuard ? 20 : 0) + (s.smokeTest ? 20 : 0);
      var col = score === 100 ? 'var(--green)' : (score >= 60 ? 'var(--amber)' : 'var(--red)');
      var risks = [];
      if (!s.modular) risks.push('• 단일 파일 비대화 위험 → AI 수정 시 출력 한도로 코드 중간 끊김 발생 가능');
      if (!s.gitBackup) risks.push('• 백업 없음 → AI가 기존 기능을 망쳤을 때 직전 정상 버전으로 되돌릴 방법 없음');
      if (!s.smallScope) risks.push('• 과다 동시 요청 → 한 번에 여러 기능 수정 시 서로 충돌·누락 위험 급증');
      if (!s.errGuard) risks.push('• 예외 미처리 → 예상치 못한 입력·파일 누락 시 전체 화면이 하얗게 멈춤');
      if (!s.smokeTest) risks.push('• 미검수 배포 → 모바일 깨짐이나 콘솔 404 오류가 사이트에 그대로 노출됨');
      return buildUnitPage(u, wiki, {
        headline: '앱을 1시간 만에 만드는 것보다 중요한 건,<br/>"기능을 10번 더 붙여도 안 망가지는 유지보수 습관"입니다.',
        sub: '바이브 코딩 프로젝트의 절반이 "기능을 추가하다가 코드가 꼬여서 포기"하는 단계에서 멈춥니다. 모듈 분리 · Git 백업 · 1회 1작업 · 30초 검수 5대 체크리스트로 끝까지 건강하게 키우세요.',
        heroRows: [
          { k: '가장 강력한 구조 습관 = 엔진과 데이터 분리', v: '자주 바뀌는 콘텐츠(챕터·데이터)를 고정 엔진에서 분리해 두면 1년이 지나도 수정이 가볍고 안전합니다.' },
          { k: '가장 강력한 작업 습관 = 커밋 + 1회 1작업', v: '항상 수정 전 Git 커밋을 찍고, 한 번에 1~2개 기능만 좁혀 요청하세요. 빠르고 정확하게 완주하는 유일한 길입니다.' },
          { k: '배포 전 30초 최종 검수', v: 'F12 콘솔 빨간 줄 0건 · 다크/라이트 모드 · 모바일 너비 · 핵심 버튼 클릭 4가지만 훑고 Push 하세요.' }
        ],
        terms: ['Git', 'GitHub', 'JavaScript', 'CSS'],
        diagTitle: '기능이 커져도 무너지지 않는 건강한 웹앱 유지보수 4단계 사이클',
        diagSub: '이 4단계 안전 사이클을 지키면 비전공자 혼자서도 57개 단원 규모 웹앱을 거뜬히 운영할 수 있습니다.',
        svgNodes: [
          { top: '수정 전 보험', mono: 'git commit (정상 시점)', title: '1. 안전 백업 찍기', sub: '실수해도 1초 완벽 원복' },
          { top: '작은 범위 시공', mono: '모듈 1개 · 기능 1~2개', title: '2. 모듈 단위 확장', sub: '다른 파일 훼손 차단', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '30초 회귀 검수', mono: 'F12 · 모바일 · 테마', title: '3. 다각도 최종 확인', sub: '기존 기능 정상 동작 체크' },
          { top: '기록 & 배포', mono: 'Push · README 갱신', title: '4. 배포 및 이력 기록', sub: '다음 달에도 쉬운 유지보수' }
        ],
        cmpTitle: '오래 살아남는 프로젝트 vs 금방 포기하는 프로젝트',
        cmpHead: ['기준', '건강하게 확장되는 앱', '중간에 꼬여 버리는 앱'],
        cmpRows: [
          ['파일 구조', '고정 엔진 + 기능/챕터별 작은 모듈', '수천 줄 단일 파일에 모든 코드 누적'],
          ['수정 방식', '커밋 후 1개씩 변경 + 범위 명확히 지정', '백업 없이 한 번에 5~6가지 대규모 수정 요청'],
          ['장애 대응', 'try/catch 에러 안내 + 1초 Git 원복', '에러 원인 모른 채 같은 채팅에서 무한 땜질']
        ],
        qas: [
          ['Q. 이미 단일 파일이 너무 커져서 꼬이기 시작했는데 지금이라도 나눌 수 있나요?', '<strong>당연히 가능합니다!</strong> 우리가 `it_ai.html`에서 `index.html`(고정 엔진) + `units/ch1~ch6.js`로 깔끔히 분리해 낸 것처럼, 먼저 뼈대(엔진)만 떼어내고 데이터·기능 모듈을 하나씩 옮기면 앱이 다시 새것처럼 가벼워집니다.'],
          ['Q. 프로젝트가 커질수록 AI 채팅이 느려지는데 어떻게 관리해야 하나요?', '새 기능을 추가할 때는 <strong>항상 새 채팅을 열고</strong>, 전체 프로젝트가 아니라 <strong>"고정 엔진의 규격 10줄 + 이번에 고칠 파일 1개"</strong>만 넘겨주세요. 속도·정확도·비용 모두 최고가 됩니다!']
        ],
        labDesc: '왼쪽의 유지보수 5대 체크리스트 스위치를 켜고 꺼보며 내 프로젝트의 건강 점수와 빠진 항목의 위험 경고를 점검하고, 팀/개인용 체크리스트를 바로 복사해 두세요.',
        summary: [
          '<strong>고정 엔진 + 모듈 분리</strong>와 <strong>수정 전 Git 커밋</strong> 두 가지만 지켜도 프로젝트 파손 위험이 90% 사라집니다.',
          '<strong>한 번에 1~2개 작업만 좁혀 요청</strong>하고, 기능 추가와 코드 청소(리팩토링)는 분리해서 커밋하세요.',
          '배포 전 <strong>F12 콘솔 0에러 · 다크/라이트 · 모바일 · 시크릿 창</strong> 30초 검수로 완성도를 마무리합니다.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>유지보수 · 확장 5대 체크리스트</span><span style="color:' + col + ';">건강 점수 ' + score + '점</span></div>' +
            '<div class="lab-body">' +
              '<label class="ios-toggle-row"><span><strong>1. 고정 엔진 + 모듈 분리</strong> (파일 크기 경량 유지)</span><input type="checkbox" class="ios-switch" ' + (s.modular ? 'checked' : '') + ' onchange="wikiAct(\'6-8\',\'toggle\',\'modular\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>2. 수정 직전 Git 커밋</strong> (1초 롤백 안전망)</span><input type="checkbox" class="ios-switch" ' + (s.gitBackup ? 'checked' : '') + ' onchange="wikiAct(\'6-8\',\'toggle\',\'gitBackup\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>3. 1회 1~2개 작업 제한</strong> (끊김·회귀 방지)</span><input type="checkbox" class="ios-switch" ' + (s.smallScope ? 'checked' : '') + ' onchange="wikiAct(\'6-8\',\'toggle\',\'smallScope\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>4. try/catch · null 방어</strong> (하얀 화면 먹통 방지)</span><input type="checkbox" class="ios-switch" ' + (s.errGuard ? 'checked' : '') + ' onchange="wikiAct(\'6-8\',\'toggle\',\'errGuard\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>5. 배포 전 30초 검수</strong> (F12 · 모바일 · 테마)</span><input type="checkbox" class="ios-switch" ' + (s.smokeTest ? 'checked' : '') + ' onchange="wikiAct(\'6-8\',\'toggle\',\'smokeTest\')" /></label>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>유지보수 건강 진단 리포트</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'6-8\',\'copyChecklist\')">체크리스트 복사</button></div>' +
            '<div class="lab-body">' +
              '<div style="height:10px;border-radius:99px;background:var(--card-2);overflow:hidden;"><div style="height:100%;width:' + score + '%;background:' + col + ';border-radius:99px;transition:width 0.2s;"></div></div>' +
              '<pre class="code-pre" style="color:' + (risks.length ? '#FF9F0A' : '#30D158') + ';">' +
                wiki.esc(risks.length ? '발견된 유지보수 위험 요소 (' + risks.length + '건):\n\n' + risks.join('\n') : '완벽합니다! (100점)\n기능을 50개 이상 확장해도 안정적으로 유지보수할 수 있는 모범 프로젝트 구조입니다.') +
              '</pre>' +
              '<div class="tip-box"><strong>다음 단계 예고:</strong> 이제 마지막 <strong>CHAPTER 07 (실무·엔지니어링 AI 적용)</strong>에서 엑셀·보고서·도면·해석 로그·아웃룩까지 현장 자동화를 완성합니다!</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });
})(window.WIKI);