/**
 * 나만의 IT·AI 백과사전 — CHAPTER 06 모듈 (units/ch6.js)
 * 포함 단원: 6-1 ~ 6-8 (바이브 코딩·웹앱 제작 전체 8개 단원 완전판)
 * 1·2차 검수 반영(2026-12 기준): P0-5, P0-17, P0-23~24, A-1, A-2, A-11, B-1, E-29~33, P1-24~25, P1-28, P2-1, P2-7, 8-C
 */
(function (W) {
  'use strict';
  if (!W || typeof W.registerUnit !== 'function') return;

  // A-2 ①: tip 자리에 tier 문자열('paid'/'free'/'mix')이 들어온 경우 자동 보정
  function mkTool(cat, name, badges, desc, when, start, tip, tier) {
    if (tip === 'paid' || tip === 'free' || tip === 'mix') { tier = tip; tip = ''; }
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
        '<h2 class="sec-title">상황별 추천 도구 (완전 무료 · 무료 시작 · 유료) &amp; 핵심 요약</h2>' +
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
  // UNIT 6-1: 바이브 코딩(Vibe Coding)이란? (E-29 할인 계산기, P0-23/24, A-11, B-1, 8-C 저작권)
  // ===========================================================================
  var VIBE_CASES_6_1 = {
    wiki: {
      label: '① 개인 학습 백과사전 · 업무 가이드 웹앱',
      fit: '매우 적합 (1~2일 완성 가능)',
      color: 'var(--green)',
      roleHuman: '목차 구조, 쉬운 비유, 화면 감성(다크/라이트), 틀린 내용 검수',
      roleAi: 'HTML/CSS/JS 화면 코드 작성, 검색·체험실·모듈 분리 구현',
      caution: '파일이 길어지면 중간에 끊기므로 챕터별 모듈(JS)로 나누고 수정 전 Git 커밋 백업이 필수입니다.'
    },
    calc: {
      label: '② 카페 할인 가격 계산기 (원래 가격 · 할인율 · 수량)',
      fit: '매우 적합 (1~2시간 완성 가능)',
      color: 'var(--green)',
      roleHuman: '할인 공식 검산(정답 3건 대조), 입력 예외(음수·빈칸) 확인',
      roleAi: '단일 HTML 화면, 실시간 슬라이더 계산, 결과 복사 버튼 생성',
      caution: 'AI가 짠 수식은 겉보기에 멀쩡해도 괄호나 반올림 논리가 틀릴 수 있어 반드시 계산기로 검산하세요.'
    },
    erp: {
      label: '③ 결제 · 개인정보가 담긴 전사 ERP / 금융 서비스',
      fit: '단독 바이브 코딩 비권장 (전문 개발·보안 심사 필수)',
      color: 'var(--red)',
      roleHuman: '초기 화면 시안(프로토타입)으로 요구사항만 빠르게 시각화',
      roleAi: '가상 데이터 기반 데모 화면까지만 보조',
      caution: '인증·권한·결제·개인정보 암호화가 얽힌 서비스는 AI가 놓친 보안 허점이 치명적 사고로 이어집니다.'
    }
  };

  W.registerUnit('6-1', {
    analogy: {
      tag: '6-1 역할 비유 · 벽돌을 직접 쌓는 대신 설계 의도를 지시하고 완공 상태를 꼼꼼히 검수하는 "건축 총괄 감독"',
      text: '바이브 코딩은 문법을 외워 한 줄씩 타이핑하는 대신, 원하는 기능·화면·예외 조건을 자연어로 또렷이 설명해 AI가 코드를 짜게 하고, 사람은 실행·검수·수정 지휘를 맡는 개발 방식입니다.'
    },
    videos: [
      { id: 'TImjZnT87ys', title: '바이브코딩 딱 15분만에 전부 알려드립니다 l 개념, 툴, 사용법 (0:21 ~ 12:13)', ch: '이동훈의 루트AI · 14분' },
      { id: 'HNtS6WGGhNU', title: '바이브코딩 이 지도 한장으로 속시원하게 끝내드립니다', ch: '혼잡스 · 18분' }
    ],
    popups: [
      { step: '1단계 · 감독의 기획', title: '무엇을 만들고, 무엇은 안 만들지 정하기', desc: '한 번에 거창한 앱을 시키면 코드가 꼬입니다. 6-2에서 배울 짧은 요구사항(미니 PRD)으로 핵심 기능 1~2개부터 명확히 지시합니다.', ex: '건축 비유: "예쁜 집 지어줘"가 아니라 "방 2개, 다크 모드, 로그인 없음"처럼 시방서를 먼저 줍니다.' },
      { step: '2단계 · AI의 시공', title: '코드 생성 & 변경 줄(Diff) 제안', desc: 'AI가 HTML·CSS·JS나 파이썬 코드를 작성해 줍니다. 이때 한꺼번에 여러 파일이 바뀌면 통제가 어려우므로 한 번에 1가지 기능씩 요청합니다.', ex: '안전 습관: 큰 수정 직전에는 항상 Git 커밋(3-4)으로 세이브 포인트를 남겨 두세요.' },
      { step: '3단계 · 감독의 현장 검수', title: '직접 실행 · 경계값 검산 · 콘솔 확인', desc: '바이브 코딩에서 가장 중요한 능력은 코딩 문법 암기가 아니라 <strong>"결과물을 의심하고 직접 눌러 검수하는 눈"</strong>입니다. 빈칸, 0, 음수, 모바일 폭, F12 콘솔 오류를 직접 확인하세요.', ex: '저작권·배포 주의(8-C): AI가 만든 글·이미지·코드를 회사 이름으로 배포할 때는 사실 오류와 저작권·라이선스 문제를 반드시 확인하세요.' },
      { step: '4단계 · 좁혀서 재수정', title: '오류 메시지 원문 + 바꿀 1곳만 콕 집어 지시', desc: '문제가 생기면 "고장 났어" 대신 F12 콘솔의 빨간 에러 문장 한 줄을 그대로 복사해 넘겨 좁은 범위만 고칩니다(6-5 상세).', ex: '반복 루프: [작은 지시 → 실행 확인 → Git 저장 → 다음 기능 추가]가 망가지지 않는 핵심 리듬입니다.' }
    ],
    tools: [
      mkTool('브라우저 즉시 프로토타이핑', 'Claude Artifacts / Gemini Canvas / v0', ['입문 1순위', '무료 플랜', '외부 통신'],
        '내 PC에 아무것도 설치하지 않고 채팅창 오른쪽에서 실시간 웹 화면을 보며 대화로 고치는 가장 쉬운 바이브 코딩 입문 경로입니다.',
        '할인 계산기나 체크리스트 같은 소규모 웹앱 아이디어를 10분 만에 눈앞에 띄워 보고 싶을 때',
        '"단일 HTML 파일로 카페 할인 가격 계산기를 만들어 줘"처럼 가벼운 과제부터 시작해 보세요.',
        '기밀 업무 데이터나 실제 고객 자료는 넣지 말고 가상 연습 자료로만 화면 구조를 잡으세요.', 'mix'),
      mkTool('내 PC 폴더 단위 AI 코딩 IDE', 'Cursor / Devin Desktop(구 Windsurf) / VS Code + Cline', ['실무 추천', '무료 플랜·오픈소스', '윈도우 실행 가능'],
        'VS Code 화면에서 내 프로젝트 폴더를 통째로 읽고 수정 초안을 제안합니다. 오픈소스 Cline은 로컬 Ollama와 연결해 기밀 폴더에서도 쓸 수 있습니다. (※ Windsurf는 2026-06 **Devin Desktop**으로 개명 · 개인용 Gemini Code Assist는 2026-06 중단 후 **Google Antigravity** 제품군 개인 무료 주간 한도로 이전)',
        '단일 파일 실험을 넘어 여러 모듈 파일로 구성된 업무 툴이나 파이썬 자동화를 키울 때',
        '채팅창에 수정할 파일 이름과 바꿀 부분만 좁혀 지시하고, 변경 줄(Diff)을 눈으로 확인한 뒤 승인하세요.',
        '기밀 자료가 포함된 프로젝트는 외부 클라우드 AI IDE 대신 로컬 모델 연결 환경을 우선 검토하세요.', 'mix'),
      mkTool('터미널 코딩 에이전트 (구글)', 'Google Antigravity CLI (구 Gemini CLI 이전)', ['CLI 에이전트', '개인 무료(주간 한도)', '윈도우 실행 가능'],
        '터미널에서 프로젝트 폴더를 열고 대화하면 파일 검색, 수정, 테스트 실행까지 단계별로 돕습니다. (※ 개인용 Gemini CLI는 2026-06 중단 → **Google Antigravity CLI** 개인 무료 주간 한도로 이전)',
        '복사·붙여넣기 없이 터미널에서 비기밀 폴더 작업을 체계적으로 관리할 때',
        '작업 시작 전 "먼저 수정 계획 3줄만 보여주고 내 확인 후 고쳐줘" 습관이 불필요한 코드 훼손을 줄입니다.',
        '삭제나 외부 전송 명령이 제안되면 실행 전 반드시 내용을 눈으로 확인하세요.', 'mix'),
      mkTool('유료 · 대표 터미널 코딩 에이전트', 'Claude Code (유료 구독 또는 API 요금 필요)', ['확장 후보', '유료 구독·API', '윈도우 실행 가능'],
        '터미널에서 폴더 전체 구조를 파악해 다중 파일 수정, 테스트, 디버깅을 높은 완성도로 수행하는 Anthropic의 코딩 에이전트입니다.',
        '비기밀 웹앱이나 오픈소스 도구 개발에서 다중 파일 수정과 디버깅 속도를 크게 끌어올릴 때',
        '기밀 폴더에서는 사용하지 말고, 매 작업 전 Git 커밋으로 안전망을 남기세요.', 'paid'),
      mkTool('유료 · 풀스택 웹앱 자동 생성', 'Bolt.new / Lovable / Replit Agent', ['확장 후보', '월 구독', '외부 클라우드'],
        '프론트엔드 화면뿐 아니라 클라우드 DB와 배포까지 브라우저 대화 한 번으로 묶어 만들어 주는 상용 바이브 코딩 플랫폼입니다.',
        '코딩 환경 세팅 없이 로그인·DB가 포함된 비기밀 웹 시제품을 빠르게 테스트할 때',
        '무료 체험 크레딧이 빠르게 소진될 수 있으므로 6-2 요구사항을 먼저 깔끔히 정리한 뒤 요청하세요.', 'paid')
    ],
    initialState: { kind: 'calc' },
    handlers: {
      setKind: function (s, wiki, k) { s.kind = k; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('6-1');
      var cur = VIBE_CASES_6_1[s.kind] || VIBE_CASES_6_1.calc;
      return buildUnitPage(u, wiki, {
        headline: '바이브 코딩은 문법을 외워 타이핑하는 대신,<br/>의도를 정확히 지시하고 결과물을 검수하는 "건축 감독" 방식입니다.',
        sub: '비전공자도 업무에 꼭 맞는 계산기·점검표·백과사전을 직접 만들 수 있는 시대가 열렸습니다. 바이브 코딩이 잘 통하는 영역과 위험한 한계, 그리고 저작권·검수 원칙을 함께 익힙니다.',
        heroRows: [
          { k: '가장 중요한 역량 = 지시력 + 검수력', v: '코드를 직접 안 짜더라도 ① <strong>원하는 동작을 명확히 적기(6-2)</strong> ② <strong>계산 결과·에러·모바일 화면을 직접 눌러 검수하기</strong>는 반드시 사람의 몫입니다.' },
          { k: '가능한 일 vs 조심해야 할 일', v: '할인 계산기·매장 점검표·학습 가이드·파이썬 정리 도구는 매우 적합하지만, <strong>결제·개인정보·전사 보안 시스템</strong>은 단독 바이브 코딩으로 운영하면 위험합니다.' },
          { k: '저작권 · 생성물 외부 배포 확인', v: 'AI가 생성한 코드·문구·이미지를 회사 이름으로 배포할 때는 <strong>사실 오류, 상표·저작권 침해, 오픈소스 라이선스</strong> 여부를 반드시 사람이 최종 확인해야 합니다.' }
        ],
        terms: ['프롬프트', 'HTML', 'Git', '에이전트'],
        diagTitle: '망가지지 않는 바이브 코딩 4단계 순환 루프',
        diagSub: '한 번에 완성하려 들지 말고 [작은 지시 → AI 생성 → 사람 검수·Git 저장 → 다음 기능]을 반복합니다.',
        svgNodes: [
          { top: '감독의 시방서', mono: '미니 PRD (6-2)', title: '1. 작은 목표 지시', sub: '핵심 1~2기능 · 제외 범위' },
          { top: 'AI의 시공', mono: 'HTML / Python 코드', title: '2. AI 코드 생성', sub: '변경 줄(Diff) 확인', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '감독의 검수', mono: '실행 · 검산 · F12', title: '3. 직접 실행 · 검수', sub: '경계값·저작권 확인' },
          { top: '안전한 누적', mono: 'git commit → 다음 단계', title: '4. 백업 후 확장', sub: '오류 시 콘솔 복사(6-5)' }
        ],
        cmpTitle: '전통 코딩 vs 바이브 코딩 역할 변화 비교',
        cmpHead: ['구분', '전통 코딩', '바이브 코딩 (AI 협업)'],
        cmpRows: [
          ['핵심 활동', '문법 암기 · 직접 타이핑 · 검색', '요구사항 구조화 · 실행 테스트 · 검수'],
          ['초기 시제품 속도', '환경 구축·문법 학습에 수 주 소요', '소규모 업무 툴은 몇 시간~하루 만에 시안 확인'],
          ['주의해야 할 함정', '개발 속도와 진입 장벽', '코드 이해 없이 쌓다가 엉킴 · 숨은 계산/보안 오류']
        ],
        qas: [
          ['Q. 코딩을 전혀 몰라도 바이브 코딩으로 모든 앱을 만들 수 있나요?', '<strong>소규모 개인·팀 업무 툴은 충분히 가능합니다!</strong> 하지만 로그인·결제·개인정보 DB가 들어간 외부 공개 서비스는 보안 취약점과 장애 복구 때문에 전문 개발 검토가 필요합니다.'],
          ['Q. 바이브 코딩으로 만든 코드나 문구를 회사 이름으로 공개해도 되나요?', 'AI 생성물이라도 대외 배포 책임은 작성자와 회사에 있습니다. <strong>계산 로직 검산, 사실 오류, 외부 라이브러리 라이선스, 이미지·문구 저작권</strong>을 반드시 사람이 확인한 뒤 배포하세요.'],
          ['Q. AI가 코드를 다 써 주는데 무엇을 공부해야 하나요?', '문법을 외우기보다 자료가 어디서 와서 어디로 가는지 그리는 연습을 하세요. 그리고 AI의 답에 "확신 없는 부분은 어디야?"라고 되묻는 습관을 들이면 됩니다. 9-7에 일주일 단위 방법을 정리했습니다.']
        ],
        labDesc: '교육용 적합도 진단기입니다. 프로젝트 3가지를 눌러 바이브 코딩이 잘 통하는 과제와 주의해야 할 과제의 사람·AI 역할 분담을 비교해 보세요.',
        summary: [
          '<strong>바이브 코딩</strong>은 "작은 요구사항 지시 → AI 생성 → 사람 직접 검수·Git 백업"을 반복하는 협업 방식입니다.',
          '<strong>소규모 계산기·점검표·가이드·7장 파이썬 툴</strong>에 매우 강하며, 결제·개인정보가 담긴 대규모 서비스는 단독 운영을 피하세요.',
          'AI가 만든 코드·글·이미지를 회사 명의로 내보낼 때는 <strong>계산 검산과 저작권·보안 확인</strong>을 반드시 거치세요.'
        ],
        refs: [
          { name: 'Devin Desktop(구 Windsurf) 공식 FAQ', url: 'https://docs.devin.ai/desktop/devin-desktop-faq' },
          { name: 'Cline 오픈소스 공식 저장소', url: 'https://github.com/cline/cline' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>만들고 싶은 프로젝트 선택</span><span style="color:var(--blue);">PROJECT FIT</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(VIBE_CASES_6_1).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.kind === k ? 'active' : '') + '" onclick="wikiAct(\'6-1\',\'setKind\',\'' + k + '\')">' + wiki.esc(VIBE_CASES_6_1[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<div style="padding:14px 16px;border-radius:14px;background:var(--card-2);border-left:4px solid ' + cur.color + ';font-weight:700;color:' + cur.color + ';">적합도 판정: ' + wiki.esc(cur.fit) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>사람(감독) vs AI 역할 분담</span><span style="color:var(--green);">ROLES</span></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">[사람(감독)이 반드시 챙길 일]\n' + wiki.esc(cur.roleHuman) + '\n\n[AI에게 맡길 일]\n' + wiki.esc(cur.roleAi) + '</pre>' +
              '<div class="tip-box" style="border-left:3px solid var(--amber);"><strong>주의 포인트:</strong> ' + wiki.esc(cur.caution) + '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 6-2: 요구사항을 AI가 잘 알아듣게 쓰기 (E-30 카페 매니저 할인 계산기, P1-28 N/5 충족)
  // ===========================================================================
  function buildPrd6_2(s) {
    var parts = ['# 미니 요구사항 정의서 (PRD) — 카페 매니저용 할인 가격 계산기'];
    if (s.who) parts.push('## 1. 목적 · 사용자\n- 사용자: 작은 카페 매니저 (단체 주문·할인 행사 시 빠른 금액 안내)\n- 목표: 원래 가격, 할인율(%), 수량을 넣으면 최종 결제 금액을 즉시 계산해 보여준다.');
    if (s.layout) parts.push('## 2. 화면 구성\n- 단일 HTML 파일 (설치 불필요, 다크/라이트 모드 지원)\n- 왼쪽: 메뉴 프리셋 버튼(아메리카노 4,500원 / 딸기라떼 6,500원 / 치즈케이크 7,000원) + 입력 칸 3개\n- 오른쪽: 정가 합계, 할인 금액, 최종 금액 카드 + 결과 1줄 복사 버튼');
    if (s.rules) parts.push('## 3. 계산 및 예외 규칙\n- 공식: 최종 금액 = round(원래 가격 × 수량 × (1 - 할인율 / 100))\n- 예외 처리: 가격이나 수량이 빈칸·음수이거나 할인율이 0~100 범위를 벗어나면 계산 대신 경고 문구를 표시한다.');
    if (s.notDo) parts.push('## 4. 하지 않을 일 (범위 제한 — 매우 중요!)\n- 로그인 기능, 결제 연동, 외부 DB 저장, 복잡한 회원가입 화면은 만들지 않는다.\n- alert()·confirm() 팝업은 쓰지 않는다.');
    if (s.test) parts.push('## 5. 완료 검증 기준 (정답 대조)\n- 4,500원 × 2잔 × 10% 할인 입력 시 → 정가 9,000원 / 할인 900원 / 최종 8,100원이 나와야 통과\n- 수량 0 또는 빈칸 입력 시 오류 없이 안내 문구가 떠야 통과');
    if (parts.length === 1) {
      return '카페 할인 계산기 하나 예쁘게 만들어 줘.\n(※ 목표·화면·예외 규칙·하지 않을 일이 모두 빠져 있어 AI가 엉뚱한 로그인·결제 화면까지 제멋대로 붙일 가능성이 높습니다!)';
    }
    return parts.join('\n\n');
  }

  W.registerUnit('6-2', {
    analogy: {
      tag: '6-2 역할 비유 · 구두로 "예쁘게 지어줘" 대신 도면·제외 항목·검사 기준을 1장에 적은 "건축 시방서(미니 PRD)"',
      text: 'AI가 괴물 같은 복잡한 코드를 쏟아내는 가장 큰 이유는 "하지 않을 일"과 "검증 기준"을 안 적어 주었기 때문입니다. 5칸짜리 짧은 미니 PRD 1장이 수정 횟수를 크게 줄여 줍니다.'
    },
    videos: [
      { id: 'J9M6ChknPyc', title: "AI한테 코딩 시켰더니 괴물 코드가 나오는 이유? 커서·클로드 코드 시대의 '진짜 PRD' 작성법 (0:41 ~ 5:55)", ch: 'AI Agent 교육 · 7분' },
      { id: '7_LX2e_-JNg', title: '바이브코딩 EP.02 - 인공지능 친화적 PRD 작성법 (11:50 ~ 20:18)', ch: 'Beupgo · 23분' },
      { id: 'XKgHmH3gicI', title: '[패스트캠퍼스] 실무에서 바로 쓰는 AI PRD 작성 가이드 (7:13 ~ 15:35)', ch: '진용진 Yongjin Jin · 19분' }
    ],
    popups: [
      { step: '칸 1 · 목적과 사용자', title: '누가 · 언제 · 왜 쓰는 도구인가', desc: '"카페 매니저가 단체 주문 시 10초 안에 할인 금액을 계산"처럼 사용자와 상황을 2줄로 적으면 AI가 불필요한 메뉴를 덜어냅니다.', ex: '시방서 비유: 상가인지 주택인지 용도부터 정해야 방 구조가 제대로 나옵니다.' },
      { step: '칸 2 · 화면 배치와 입력/출력', title: '왼쪽 입력 · 오른쪽 결과처럼 눈으로 그리듯 묘사', desc: '입력 칸 이름, 초기값, 버튼 클릭 시 오른쪽에 무엇이 바뀔지 구체적으로 적습니다.', ex: '팁: 종이에 손으로 네모 3개만 그려 사진으로 찍어 함께 보여줘도 이해도가 크게 올라갑니다.' },
      { step: '칸 3 · 하지 않을 일 (Non-Goals)', title: '"로그인·결제·DB는 만들지 마"가 핵심!', desc: '하지 않을 일을 안 적으면 AI가 친절하게 가짜 로그인 창이나 백엔드 코드를 잔뜩 붙여 파일이 망가집니다. <strong>제외 목록이 PRD의 반</strong>입니다.', ex: '가장 강력한 한 줄: "로그인, 결제, 외부 서버 연동은 절대 넣지 말고 단일 HTML로만 만들어 줘."' },
      { step: '칸 4 · 완료 검증 기준 (Acceptance Criteria)', title: '정답 예시 1~2개 미리 적어두기', desc: '"4,500원 × 2잔 × 10% 할인 = 최종 8,100원"처럼 테스트 숫자와 기대 결과를 적으면 AI가 수식을 틀릴 확률이 크게 줄어듭니다.', ex: '2-4 연결: 막막할 때는 2-4의 [시작] 프롬프트처럼 "바로 만들지 말고 부족한 정보 5개를 먼저 질문해 줘"로 인터뷰부터 받으세요!' }
    ],
    tools: [
      mkTool('역질문으로 미니 PRD 함께 쓰기', 'ChatGPT / Claude / Gemini (기획 대화)', ['입문 1순위', '무료 플랜', '외부 통신'],
        '처음부터 혼자 PRD를 완벽히 쓰기 어렵다면 "카페 할인 계산기를 만들고 싶어. 코드를 바로 짜지 말고, 먼저 내가 정해야 할 질문 5개를 해 줘"라고 역질문을 시키면 3분 만에 미니 PRD가 완성됩니다.',
        '아이디어는 있는데 화면 구성과 예외 조건을 어떻게 적어야 할지 막막할 때',
        '기획 대화로 마크다운 PRD 1장을 먼저 확정하고, 그 PRD를 새 채팅창에 붙여넣어 코딩을 시작하세요.',
        '기획 채팅과 코딩 채팅을 분리하면 컨텍스트(2-3)가 깨끗해져 코드 품질이 더 안정적입니다.', 'mix'),
      mkTool('손그림 와이어프레임 스케치', 'Excalidraw (오픈소스 무료)', ['시각화 추천', '완전 무료', '웹 실행'],
        '가입 없이 브라우저에서 네모·화살표·글자로 화면 배치를 2분 만에 그려 PNG로 저장한 뒤 멀티모달 AI(VLM)에 첨부합니다.',
        '글로 화면 위치를 설명하기보다 네모 그림 1장으로 정확히 보여주고 싶을 때',
        'excalidraw.com에서 왼쪽 입력 박스, 오른쪽 결과 박스만 대충 그려 캡처해 프롬프트와 함께 넘겨 보세요.',
        '말로 10줄 쓰는 것보다 손그림 와이어프레임 1장이 훨씬 정확하게 전달됩니다.'),
      mkTool('프로젝트 규칙 고정 파일', '`PRD.md` / `CLAUDE.md` / `.cursor/rules`', ['유지보수 추천', '완전 무료', '윈도우 실행 가능'],
        '확정한 미니 PRD와 금지 규칙을 프로젝트 폴더에 마크다운 파일로 저장해 두면, 나중에 기능을 추가할 때도 AI가 원래 의도를 잊지 않습니다.',
        '며칠에 걸쳐 기능을 조금씩 추가하면서 일관된 디자인과 규칙을 유지하고 싶을 때',
        '아래 체험실에서 만든 미니 PRD를 `PRD.md`로 저장해 폴더 최상단에 넣어 두세요.',
        '규칙 파일이 너무 길어지면 오히려 무시되므로 핵심 원칙 1~2페이지 이내로 짧게 유지하세요.')
    ],
    initialState: { who: true, layout: true, rules: true, notDo: true, test: false },
    handlers: {
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); },
      setMin: function (s, wiki) { s.who = false; s.layout = false; s.rules = false; s.notDo = false; s.test = false; wiki.renderMain(); },
      setMax: function (s, wiki) { s.who = true; s.layout = true; s.rules = true; s.notDo = true; s.test = true; wiki.renderMain(); },
      copyPrd: function (s, wiki) { wiki.copyText(buildPrd6_2(s), '카페 할인 계산기 미니 PRD가 클립보드에 복사되었습니다.'); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('6-2');
      var prd = buildPrd6_2(s);
      // P1-28: 임의 % 점수 대신 구성 충족 개수(N / 5) 표시
      var cnt = (s.who ? 1 : 0) + (s.layout ? 1 : 0) + (s.rules ? 1 : 0) + (s.notDo ? 1 : 0) + (s.test ? 1 : 0);
      var col = cnt >= 4 ? 'var(--green)' : (cnt >= 2 ? 'var(--blue)' : 'var(--red)');
      return buildUnitPage(u, wiki, {
        headline: 'AI에게 코딩을 시키기 전 5분만 투자해<br/>"할 일 · 하지 않을 일 · 검증 숫자" 1장(미니 PRD)을 먼저 쓰세요.',
        sub: '요구사항이 모호하면 AI는 로그인·결제까지 억지로 붙인 복잡한 코드를 만듭니다. 카페 매니저용 할인 계산기 예시로 군더더기 없는 미니 PRD 조립법을 익힙니다.',
        heroRows: [
          { k: '가장 효과가 큰 칸 = "하지 않을 일(Non-Goals)"', v: '로그인, 결제, 외부 DB처럼 <strong>이번에 안 만들 기능</strong>을 적어 두어야 AI가 불필요한 복잡도를 덧붙이지 않습니다.' },
          { k: '완료 검증 기준 = 정답 숫자 1~2개', v: '"4,500원 × 2잔 × 10% 할인 = 8,100원"과 "빈칸·음수 입력 시 경고"를 미리 적어 주면 계산 오류를 크게 줄입니다.' },
          { k: '혼자 쓰기 막막할 때 = 역질문 기법', v: '"바로 만들지 말고 부족한 정보 5개를 먼저 질문해 줘"라고 시켜 답하면서 미니 PRD를 완성하세요.' }
        ],
        terms: ['프롬프트', 'HTML', 'SKILL.md', 'JavaScript'],
        diagTitle: '아이디어가 오해 없는 미니 PRD 1장으로 정리되는 4단계',
        diagSub: '목적 → 화면·규칙 → 하지 않을 일 → 정답 검증 기준을 차례로 채운 뒤 코딩을 요청합니다.',
        svgNodes: [
          { top: '1. 누구를 위한 앱', mono: '카페 매니저 · 단체 주문', title: '목적 · 사용자', sub: '2줄로 목표 고정' },
          { top: '2. 화면 · 계산식', mono: '입력 3칸 → 결과 카드', title: '화면 · 예외 규칙', sub: '빈칸·음수 처리 포함' },
          { top: '3. 과잉 구현 차단', mono: '로그인 · 결제 제외!', title: '하지 않을 일', sub: '군더더기 원천 방지', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '4. 정답 테스트', mono: '4,500×2×10%=8,100', title: '검증 기준 명시', sub: '실행 후 바로 대조' }
        ],
        cmpTitle: '막연한 1줄 지시 vs 5칸 미니 PRD 결과 차이',
        cmpHead: ['항목', '막연한 1줄 ("계산기 만들어 줘")', '5칸 미니 PRD 적용 시'],
        cmpRows: [
          ['불필요 기능', 'AI가 임의로 로그인·결제·장바구니까지 추가', '"하지 않을 일" 덕분에 딱 필요한 기능만 깔끔히 구현'],
          ['예외 처리', '빈칸이나 음수를 넣으면 `NaN` 오류 출력', '범위 초과·빈칸 안내 문구까지 처음부터 반영'],
          ['수정 횟수', '원하는 그림이 안 나와 여러 번 갈아엎음', '초안부터 의도에 가까워 세부 다듬기만 진행']
        ],
        qas: [
          ['Q. PRD를 영어로 써야 AI가 더 잘 알아듣나요?', '<strong>한국어로 쓰셔도 충분합니다!</strong> 언어보다 중요한 것은 줄글 대신 번호·글머리 기호로 항목을 나누고, 숫자와 제외 조건을 모호하지 않게 적는 구조화입니다.'],
          ['Q. 기능이 5개 이상인 큰 앱은 미니 PRD 1장으로 한 번에 만들면 되나요?', '<strong>안 됩니다!</strong> 전체 그림은 적어 두되, AI에게 코딩을 시킬 때는 "먼저 1단계(기본 계산기 화면)만 완성해 줘. 확인 후 2단계(복사 버튼)를 붙이자"처럼 <strong>기능을 쪼개서 순서대로</strong> 지시해야 안정적입니다.']
        ],
        labDesc: '교육용 미니 PRD 조립기입니다(연습용 가상 자료). 카페 매니저용 할인 계산기의 5개 구성 요소를 켜고 꺼보며 지시서 변화를 확인하고 바로 복사해 써 보세요.',
        summary: [
          '코딩을 시키기 전 <strong>① 목적·사용자 ② 화면 배치 ③ 계산·예외 규칙 ④ 하지 않을 일 ⑤ 검증 숫자</strong> 5칸을 먼저 적으세요.',
          '특히 <strong>"하지 않을 일(로그인·결제·DB 제외)"</strong>을 명시해야 AI가 코드를 불필요하게 복잡하게 만들지 않습니다.',
          '막막할 때는 AI에게 "바로 만들지 말고 부족한 정보 5개를 먼저 질문해 줘"라고 역질문을 시켜 보세요.'
        ],
        refs: [
          { name: 'Excalidraw (무료 손그림 와이어프레임)', url: 'https://excalidraw.com/' },
          { name: 'Anthropic 프롬프트 구조화 가이드', url: 'https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>미니 PRD 5칸 조립 스위치</span><div class="btn-row"><button type="button" class="pill-btn" style="padding:3px 9px;font-size:11.5px;" onclick="wikiAct(\'6-2\',\'setMin\')">모호한 1줄</button><button type="button" class="pill-btn primary" style="padding:3px 9px;font-size:11.5px;" onclick="wikiAct(\'6-2\',\'setMax\')">5칸 모두 켜기</button></div></div>' +
            '<div class="lab-body">' +
              '<label class="ios-toggle-row"><span><strong>1. 목적 · 사용자</strong> (카페 매니저 · 단체 주문)</span><input type="checkbox" class="ios-switch" ' + (s.who ? 'checked' : '') + ' onchange="wikiAct(\'6-2\',\'toggle\',\'who\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>2. 화면 구성</strong> (프리셋 버튼 · 왼쪽 입력 / 오른쪽 결과)</span><input type="checkbox" class="ios-switch" ' + (s.layout ? 'checked' : '') + ' onchange="wikiAct(\'6-2\',\'toggle\',\'layout\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>3. 계산 · 예외 규칙</strong> (할인 공식 · 빈칸/음수 경고)</span><input type="checkbox" class="ios-switch" ' + (s.rules ? 'checked' : '') + ' onchange="wikiAct(\'6-2\',\'toggle\',\'rules\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>4. 하지 않을 일</strong> (로그인 · 결제 · DB 제외!)</span><input type="checkbox" class="ios-switch" ' + (s.notDo ? 'checked' : '') + ' onchange="wikiAct(\'6-2\',\'toggle\',\'notDo\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>5. 완료 검증 기준</strong> (4,500×2×10% = 8,100원)</span><input type="checkbox" class="ios-switch" ' + (s.test ? 'checked' : '') + ' onchange="wikiAct(\'6-2\',\'toggle\',\'test\')" /></label>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span style="color:' + col + ';">구성 충족 ' + cnt + ' / 5</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'6-2\',\'copyPrd\')">PRD 복사</button></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(prd) + '</pre>' +
              '<div class="tip-box"><strong>실전 팁:</strong> 이 PRD를 그대로 복사해 Claude Artifacts나 Gemini Canvas에 붙여넣으면 바로 동작하는 카페 할인 계산기를 만들어 볼 수 있습니다.</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 6-3: 단일 HTML 앱 vs React 프로젝트 (A-1 <script src> 이스케이프 수정, P1-24, P2-1, B-1 Streamlit 무료)
  // ===========================================================================
  function diagnoseArch6_3(s) {
    if (s.needBackend || s.teamWork) {
      return {
        pick: 'React / Next.js + 백엔드 프로젝트 (고층 빌딩)',
        color: 'var(--amber)',
        reason: '로그인·공용 DB 저장이나 여러 개발자의 동시 협업이 필요하므로 컴포넌트 분리와 빌드 체계가 갖춰진 React/Next.js 구조가 알맞습니다.',
        struct: 'my-app/\n├── package.json\n├── src/components/   # 화면 부품 분리\n├── src/pages/        # 라우팅 페이지\n└── backend/          # FastAPI / Supabase'
      };
    }
    if (s.manyUnits && !s.offlineOnly) {
      return {
        pick: '고정 HTML 엔진 + 기능별 JS 모듈 분리 (모듈러 주택)',
        color: 'var(--blue)',
        reason: '별도 빌드(npm) 없이도 1개 파일이 너무 길어지는 문제를 해결합니다. 단, 일반 <script src> 방식일 때만 오프라인(file://)에서 바로 열리며 type="module"이나 fetch()는 로컬 서버가 필요합니다.',
        struct: 'my-guide/\n├── index.html        # 고정 UI 엔진\n└── units/\n    ├── ch1.js        # 챕터별 모듈 분리\n    └── ch2.js'
      };
    }
    if (s.offlineOnly && !s.manyUnits) {
      return {
        pick: '단일 HTML 파일 1개 (캠핑카)',
        color: 'var(--green)',
        reason: 'Node.js나 npm 설치 없이 파일 1개만 메신저·USB로 전달해 더블 클릭으로 바로 열어볼 수 있어 할인 계산기·매장 점검표 같은 소규모 도구에 가장 빠르고 간편합니다.',
        struct: 'cafe_discount_calc.html  # HTML + CSS + JS 올인원 1개 파일\n(※ 외부 CDN을 빼면 완전 오프라인에서도 열림)'
      };
    }
    return {
      pick: '고정 HTML + JS 모듈 분리 (추천 균형점)',
      color: 'var(--blue)',
      reason: '설치 부담은 없애면서도 파일 크기를 적절히 쪼개 AI 수정 시 끊김 위험을 줄여 줍니다. 백과사전·매뉴얼 포털에 특히 잘 맞습니다.',
      struct: 'my-portal/\n├── index.html\n└── modules/\n    ├── calc.js\n    └── checklist.js'
    };
  }

  W.registerUnit('6-3', {
    analogy: {
      tag: '6-3 역할 비유 · 혼자 바로 떠나는 "캠핑카(단일 HTML)" vs 조립 확장하는 "모듈러 주택(HTML+JS 분리)" vs 대형 "고층 빌딩(React)"',
      text: '무조건 최신 React로 시작할 필요는 없습니다. 1시간 만에 만드는 카페 할인 계산기는 단일 HTML이 훨씬 빠르고, 콘텐츠가 커지면 HTML+JS 모듈로 나누며, 로그인·DB·협업이 붙을 때 React로 넘어가는 것이 현명합니다.'
    },
    videos: [
      { id: 'Te_bZCtD9Rs', title: '구글 AI 스튜디오 → GitHub → Vercel 수동 배포 방법 | index.html 단일 구조로 오류 없이 배포하기', ch: '한지아 강사 · 4분' }
    ],
    popups: [
      { step: '선택 1 · 단일 HTML', title: '캠핑카 — 파일 1개에 HTML + CSS + JS 올인원', desc: 'Node.js 설치나 빌드 없이 파일 1개만 더블 클릭하면 브라우저에서 바로 열립니다. 1,000줄 이하의 계산기·체크리스트에 최강입니다.', ex: '한계: 파일이 1,500~2,000줄을 넘어가면 AI에게 수정시킬 때 응답이 끊기거나 엉뚱한 줄이 바뀔 위험이 커집니다.' },
      { step: '선택 2 · HTML + JS 모듈 분리', title: '모듈러 주택 — 고정 엔진 + 기능별 `.js` 파일', desc: '공통 디자인과 화면 엔진은 `index.html`에 두고, 내용·기능을 `units/ch1.js`처럼 여러 파일로 나눕니다. 수정할 파일 1개만 열어 고치므로 AI 끊김과 실수가 크게 줄어듭니다.', ex: '오프라인 주의(P1-24): 일반 `&lt;script src&gt;` 태그로 불러올 때만 `file://` 더블클릭이 동작하며, `type="module"`이나 `fetch()`는 브라우저 보안 정책에 막힙니다!' },
      { step: '선택 3 · React / Next.js', title: '고층 빌딩 — 컴포넌트 · 상태 관리 · npm 빌드', desc: '로그인, 권한, 실시간 DB 연동, 여러 페이지 라우팅이 필요한 본격 웹 서비스의 표준입니다. Node.js·npm 설치와 빌드 과정이 필요합니다.', ex: '언제 선택?: 팀 협업이나 복잡한 상태 관리가 필요할 때 선택하며, 단순 개인 툴에 무리해서 쓸 필요는 없습니다.' },
      { step: '보너스 · 파이썬 웹앱', title: 'Streamlit (파이썬 코드로 바로 웹 화면)', desc: 'HTML/JS를 전혀 쓰지 않고 7장에서 짠 파이썬 엑셀·그래프 스크립트에 파일 업로드 버튼과 차트 화면만 씌울 때 쓰는 무료 오픈소스 도구입니다.', ex: '7장 연결: 파이썬 데이터 처리 앱을 사내 PC나 Docker에서 가볍게 웹 화면으로 공유할 때 매우 편리합니다.' }
    ],
    tools: [
      mkTool('단일 HTML · 모듈 웹앱', '순정 HTML + CSS + JavaScript (VS Code)', ['입문 1순위', '완전 무료', '윈도우 실행 가능'],
        '별도 프레임워크나 빌드 설치 없이 브라우저만 있으면 바로 열리고, GitHub Pages(6-6)에도 클릭 몇 번으로 무료 배포됩니다.',
        '할인 계산기, 매장 오픈 점검표, 학습 가이드처럼 가볍고 오래 유지할 웹 도구를 만들 때',
        '파일이 1,000줄을 넘기기 시작하면 공통 틀(`index.html`)과 데이터 파일(`data.js`)로 나누어 관리하세요.',
        '오프라인 더블클릭 실행이 필요하다면 `type="module"`이나 `fetch()` 대신 일반 `&lt;script src&gt;` 방식을 쓰세요.'),
      mkTool('빠른 React 개발 환경', 'Vite + React + Tailwind CSS', ['웹 서비스 표준', '오픈소스 무료', '윈도우 실행 가능'],
        '터미널 한 줄(`npm create vite@latest`)로 현대 React 프로젝트를 빠르게 생성하고, 저장 즉시 화면을 갱신해 줍니다.',
        '화면 상태가 복잡해지거나 여러 사람이 함께 컴포넌트를 나누어 개발할 때',
        'Node.js LTS 설치 후 `npm install` → `npm run dev`로 로컬 미리보기 서버를 띄워 작업합니다.',
        '완성 후 `npm run build`로 정적 파일을 만들어 Vercel이나 Cloudflare Pages에 올릴 수 있습니다.'),
      mkTool('파이썬 데이터 웹앱 (무료 오픈소스)', 'Streamlit (오픈소스 무료 · 클라우드 호스팅 선택)', ['파이썬 특화', '오픈소스 무료', '윈도우 실행 가능'],
        'HTML이나 React를 배우지 않고 파이썬 코드만으로 엑셀 업로드·필터·그래프 웹 툴을 띄워 줍니다. 오픈소스 자체는 완전 무료로 내 PC나 사내 Docker에서 외부 전송 없이 실행됩니다.',
        '7장 파이썬 엑셀/로그 스크립트에 간단한 웹 화면만 씌워 팀원과 써 보고 싶을 때',
        '`pip install streamlit` 설치 후 `streamlit run app.py` 한 줄로 브라우저 화면이 열립니다.',
        '로컬·사내 실행은 완전 무료이며, 유료 클라우드 호스팅은 필요할 때만 선택하면 됩니다.', 'free'),
      mkTool('유료 · 풀스택 웹 호스팅', 'Vercel Pro / Netlify Pro', ['확장 후보', '월 구독', '외부 클라우드'],
        'React·Next.js 프로젝트를 GitHub에 올릴 때마다 자동 빌드·배포하고 팀 미리보기 링크를 제공하는 상용 호스팅 플랜입니다.',
        '개인 무료 한도를 넘어 팀 단위 상용 React 웹 서비스를 운영할 때',
        '개인 학습과 소규모 정적 사이트는 무료 Hobby 플랜이나 GitHub Pages로 충분합니다.', 'paid')
    ],
    initialState: { offlineOnly: true, manyUnits: false, needBackend: false, teamWork: false },
    handlers: {
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('6-3');
      var res = diagnoseArch6_3(s);
      return buildUnitPage(u, wiki, {
        headline: '단일 HTML은 1시간짜리 소규모 도구에 최강이고,<br/>규모가 커지면 JS 모듈 분리 → React 순으로 확장합니다.',
        sub: '초보자가 흔히 하는 실수는 작은 계산기 하나 만들면서도 무거운 React부터 설치하다 지치는 것입니다. 내 프로젝트 규모와 오프라인 실행 조건에 맞는 구조를 고르는 기준을 정리합니다.',
        heroRows: [
          { k: '단일 HTML 파일 (캠핑카)', v: '설치·빌드 없이 파일 1개로 바로 열립니다. 1,000줄 이하의 카페 할인 계산기·점검표 프로토타입에 가장 빠릅니다.' },
          { k: 'HTML + JS 모듈 분리 (모듈러 주택)', v: '콘텐츠가 커지면 1개 파일이 너무 길어져 AI 수정 시 끊길 수 있습니다. 역할별 `.js`로 나누되, <strong>일반 `&lt;script src&gt;`일 때만 오프라인(`file://`) 더블클릭이 동작</strong>합니다(`type="module"`·`fetch()`는 막힘).' },
          { k: 'React / Next.js (고층 빌딩)', v: '로그인·DB·복잡한 상태 관리·팀 협업이 필요할 때 선택합니다. 파이썬 데이터 앱이라면 무료 오픈소스 <strong>Streamlit</strong>도 좋은 대안입니다.' }
        ],
        terms: ['HTML', 'JavaScript', '프론트엔드', '백엔드'],
        diagTitle: '프로젝트 규모에 따라 진화하는 웹앱 구조 4단계',
        diagSub: '가장 가벼운 단일 HTML에서 시작해, 파일이 커지거나 협업이 필요해질 때 다음 구조로 넘어갑니다.',
        svgNodes: [
          { top: '1,000줄 이하', mono: 'index.html (1개)', title: '1. 단일 HTML 앱', sub: '설치 없음 · 즉시 실행' },
          { top: '콘텐츠 확장', mono: 'index.html + *.js', title: '2. JS 모듈 분리', sub: '일반 script src 오프라인 OK' },
          { top: '데이터 · 파이썬', mono: 'streamlit run app.py', title: '3. 파이썬 웹앱', sub: '엑셀·차트 빠른 UI', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '협업 · DB · 로그인', mono: 'React / Next.js', title: '4. 프레임워크 앱', sub: '컴포넌트 · 빌드 체계' }
        ],
        cmpTitle: '단일 HTML vs HTML+JS 모듈 vs React 프로젝트 비교',
        cmpHead: ['비교 항목', '단일 HTML (1개)', 'HTML + JS 모듈 분리', 'React 프로젝트'],
        cmpRows: [
          ['사전 설치 (Node/npm)', '불필요', '불필요', '필수 (npm install · 빌드)'],
          ['오프라인 더블클릭 (`file://`)', '바로 열림 (외부 CDN 제외)', '일반 `&lt;script src&gt;`일 때만 열림 (`type="module"`·`fetch()`는 막힘)', '불가 (로컬 서버·빌드 필요)'],
          ['AI 확장 시 끊김 위험', '1,500줄↑ 끊김 주의', '파일별 분리로 안정적', '컴포넌트 분리로 확장 우수'],
          ['어울리는 프로젝트', '할인 계산기, 매장 점검표', '학습 가이드, 매뉴얼 포털', '로그인·DB·대규모 웹 서비스']
        ],
        qas: [
          ['Q. 왜 처음부터 모듈로 나누지 않고 단일 HTML 파일로 시작하라고 하나요?', '아이디어 검증 단계에서는 파일 1개에 다 있어야 AI와 대화하며 10분 만에 화면을 띄워 볼 수 있기 때문입니다. 그러다 <strong>파일이 1,000줄을 넘고 기능이 늘어나면</strong> 공통 엔진과 데이터 파일로 분리하는 것이 가장 시행착오가 적습니다.'],
          ['Q. HTML 파일을 내 PC에서 더블 클릭해 열었는데 JS 파일이나 JSON을 못 불러온대요!', '<strong>브라우저의 `file://` 로컬 보안 제한(CORS)</strong> 때문입니다! 일반 `&lt;script src="./data.js"&gt;` 방식은 더블 클릭으로도 열리지만, `type="module"`이나 `fetch("data.json")`을 썼다면 반드시 <strong>VS Code Live Server</strong>나 `python -m http.server`로 로컬 서버를 띄워 열어야 합니다.']
        ],
        labDesc: '교육용 아키텍처 진단기입니다. 왼쪽 조건 스위치 4개를 눌러 내 프로젝트에 가장 알맞은 파일 구조를 확인해 보세요.',
        summary: [
          '소규모 계산기·점검표는 <strong>단일 HTML</strong>이 가장 빠르고, 콘텐츠가 커지면 <strong>HTML + JS 모듈 분리</strong>로 AI 수정 끊김을 막으세요.',
          '오프라인(`file://`) 더블 클릭 실행은 <strong>일반 `&lt;script src&gt;`일 때만 가능</strong>하며, `type="module"`·`fetch()`는 로컬 서버가 필요합니다.',
          '로그인·DB·팀 협업이 필요하면 <strong>React</strong>, 파이썬 엑셀/로그 도구에 화면만 씌울 때는 무료 오픈소스 <strong>Streamlit</strong>을 고려하세요.'
        ],
        refs: [
          { name: 'Vite 공식 시작 가이드', url: 'https://vite.dev/guide/' },
          { name: 'Streamlit 오픈소스 공식 문서', url: 'https://docs.streamlit.io/' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>내 프로젝트 조건 스위치</span><span style="color:var(--blue);">ARCH CHECK</span></div>' +
            '<div class="lab-body">' +
              '<label class="ios-toggle-row"><span><strong>1. 설치 없이 파일 더블클릭(오프라인)</strong>으로 열어야 함</span><input type="checkbox" class="ios-switch" ' + (s.offlineOnly ? 'checked' : '') + ' onchange="wikiAct(\'6-3\',\'toggle\',\'offlineOnly\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>2. 콘텐츠·기능이 많아 파일이 1,500줄 이상</strong> 커질 예정</span><input type="checkbox" class="ios-switch" ' + (s.manyUnits ? 'checked' : '') + ' onchange="wikiAct(\'6-3\',\'toggle\',\'manyUnits\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>3. 회원 로그인 · 공용 DB 저장</strong>이 필수</span><input type="checkbox" class="ios-switch" ' + (s.needBackend ? 'checked' : '') + ' onchange="wikiAct(\'6-3\',\'toggle\',\'needBackend\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>4. 여러 개발자가 동시에 협업</strong>하는 정식 서비스</span><input type="checkbox" class="ios-switch" ' + (s.teamWork ? 'checked' : '') + ' onchange="wikiAct(\'6-3\',\'toggle\',\'teamWork\')" /></label>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>추천 웹앱 아키텍처</span><span style="color:' + res.color + ';">RECOMMENDED</span></div>' +
            '<div class="lab-body">' +
              '<div style="padding:14px 16px;border-radius:14px;background:var(--card-2);border-left:4px solid ' + res.color + ';font-size:16.5px;font-weight:700;color:var(--text-1);">' + wiki.esc(res.pick) + '</div>' +
              '<pre class="code-pre">' + wiki.esc(res.struct) + '</pre>' +
              '<div class="tip-box"><strong>선택 이유:</strong> ' + wiki.esc(res.reason) + '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 6-4: UI/UX 레이아웃과 디자인 시스템 (E-31 M-204 딸기라떼 메뉴 카드, P1-28 N/4 적용)
  // ===========================================================================
  W.registerUnit('6-4', {
    analogy: {
      tag: '6-4 역할 비유 · 글자와 테두리가 빼곡한 "전단지" vs 여백과 강약으로 시선을 이끄는 "애플 갤러리 전시관"',
      text: '바이브 코딩으로 만든 앱이 촌스러워 보이는 이유는 색이 부족해서가 아니라, 불필요한 네모 테두리·원색 배지·좁은 여백이 한꺼번에 뭉쳐 있기 때문입니다. 4가지 디자인 원칙만 지시해도 화면 완성도가 크게 올라갑니다.'
    },
    videos: [
      { id: 'ZT1UZQCTj_U', title: '나만 모르고 있는 UI 디자인을 위한 10가지 원칙', ch: 'Madia Designer · 10분' },
      { id: '4aF_IQJeFpg', title: '앱 디자인 레이아웃과 그리드 시스템 - UXUI 디자인 강좌 2-2 (0:08 ~ 4:58)', ch: '디자인베이스 · 7분' },
      { id: 'f930uBcMj7w', title: "'파운데이션'을 알아야 디자인 시스템을 만들 수 있다", ch: '디자이너 DK · 9분' }
    ],
    popups: [
      { step: '원칙 1 · 박스 다이어트', title: '네모 안에 네모를 겹치지 않기', desc: '카드 안에 또 테두리 박스를 3겹씩 넣으면 화면이 답답해집니다. 구분선 1줄이나 은은한 배경톤 차이만으로 구역을 나누세요.', ex: 'AI 지시어: "불필요한 중첩 테두리 카드를 덜어내고 얇은 구분선과 여백으로 구역을 나눠 줘."' },
      { step: '원칙 2 · 넉넉한 여백 (Whitespace)', title: '여백은 빈 공간이 아니라 "읽기 편한 숨통"', desc: '요소 안쪽 여백(`padding`)과 구역 사이 간격(`gap`)을 넉넉히 두면 정보량이 많아도 한눈에 읽힙니다.', ex: '간격 규칙: 8px 배수(8 · 16 · 24 · 32px)로 통일하면 전문 디자이너가 잡은 것처럼 안정감이 생깁니다.' },
      { step: '원칙 3 · 강조색은 딱 1개', title: '무채색 90% + 핵심 행동 강조색 1개', desc: '빨강·노랑·초록·파랑을 버튼마다 쓰면 어디를 눌러야 할지 모릅니다. 배경과 글자는 무채색으로 차분히 두고, 가장 중요한 버튼 1개에만 강조색을 쓰세요.', ex: '접근성 주의: 흐린 회색 글자는 읽기 힘드므로 배경과 글자 명암 대비(WCAG 4.5:1 이상)를 꼭 챙기세요.' },
      { step: '원칙 4 · 타이포그래피 위계', title: '제목 · 핵심 숫자 · 보조 설명의 크기와 굵기 차이', desc: '모든 글자가 같은 크기(14px)이면 눈에 들어오지 않습니다. 메뉴 이름과 가격 같은 핵심 정보는 크고 굵게, 부가 설명은 작고 차분하게 강약을 주세요.', ex: '모바일 반응형: 폭 375px 휴대폰 화면에서도 표와 버튼이 가로로 넘치지 않게 `flex-wrap`과 `overflow-x: auto`를 적용하세요.' }
    ],
    tools: [
      mkTool('색상 명암 대비 검사기', 'WebAIM Contrast Checker', ['접근성 필수', '완전 무료', '웹 실행'],
        '다크 모드나 라이트 모드에서 내가 고른 글자색과 배경색이 눈이 아프지 않고 잘 읽히는지 명암 대비(4.5:1 기준)를 즉시 검사합니다.',
        '흐린 회색 보조 설명 글자가 모바일이나 밝은 화면에서 잘 읽히는지 점검할 때',
        'webaim.org/resources/contrastchecker에 글자색과 배경색 코드를 넣어 Normal Text `PASS` 여부를 확인하세요.',
        '다크 모드 `--text-3`은 `#8E8E93` 이상, 라이트 모드는 `#6E6E73` 정도로 진하게 잡아야 가독성이 좋습니다.'),
      mkTool('디자인 토큰 · 색상 팔레트', 'Radix Colors / Tailwind Color Palette', ['실무 추천', '완전 무료', '웹 조회'],
        '다크 모드와 라이트 모드 모두에서 자연스럽게 어울리는 중립 회색·강조색 단계표를 무료로 제공합니다.',
        '직접 색을 찍으면 촌스러워져서 검증된 색상표(CSS 변수)를 AI에게 그대로 주고 싶을 때',
        'AI 프롬프트에 "배경 `#000000`, 카드 `#121215`, 강조색 `#0A84FF`로 CSS 변수를 잡아줘"처럼 색상표를 고정해 주세요.',
        '한번 정한 CSS 변수를 파일 맨 위 `:root`에 모아두면 나중에 전체 분위기를 한 줄로 바꿀 수 있습니다.'),
      mkTool('UI 컴포넌트 참고 갤러리', 'shadcn/ui / Apple HIG', ['레퍼런스', '완전 무료', '웹 조회'],
        '깔끔한 현대 웹앱의 버튼, 토글, 표, 팝업 모달의 여백과 비율을 참고할 수 있는 대표 디자인 시스템입니다.',
        'AI에게 "어떻게 생겼으면 좋겠다"고 말로 설명하기 어려울 때 참고 기준을 보여줄 때',
        '마음에 드는 화면을 캡처해 VLM이 되는 AI에 올리고 "이 여백과 타이포 위계 스타일을 참고해 메뉴 카드를 다듬어 줘"라고 요청하세요.',
        '타사 로고나 상표·문구를 그대로 베끼지 말고 레이아웃 구조와 여백 원칙만 참고하세요.'),
      mkTool('유료 · 협업 디자인 시스템', 'Figma Professional', ['확장 후보', '월 구독', '외부 통신'],
        '팀 전체가 공유하는 색상·폰트 변수와 컴포넌트 라이브러리를 관리하는 상용 디자인 툴입니다.',
        '개인 웹 도구를 넘어 팀·회사 브랜드 디자인 시스템을 공식 관리할 때',
        '1인 프로토타입은 Figma 무료 플랜이나 코드 내 CSS 변수만으로 충분합니다.', 'paid')
    ],
    initialState: { cleanBox: true, spacing: true, oneAccent: true, typo: true },
    handlers: {
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); },
      setBefore: function (s, wiki) { s.cleanBox = false; s.spacing = false; s.oneAccent = false; s.typo = false; wiki.renderMain(); },
      setAfter: function (s, wiki) { s.cleanBox = true; s.spacing = true; s.oneAccent = true; s.typo = true; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('6-4');
      var cnt = (s.cleanBox ? 1 : 0) + (s.spacing ? 1 : 0) + (s.oneAccent ? 1 : 0) + (s.typo ? 1 : 0);
      var cardSt = (s.cleanBox
        ? 'background:var(--card-2);border:1px solid var(--border);border-radius:18px;'
        : 'background:#2b2b18;border:3px dashed #ff00aa;border-radius:4px;') +
        (s.spacing ? 'padding:22px;display:flex;flex-direction:column;gap:14px;' : 'padding:6px;display:flex;flex-direction:column;gap:3px;');
      var titleSt = s.typo ? 'font-size:20px;font-weight:700;color:var(--text-1);letter-spacing:-0.02em;' : 'font-size:13px;font-weight:400;color:#e5e500;';
      var priceSt = s.typo ? 'font-size:22px;font-weight:700;color:' + (s.oneAccent ? 'var(--blue)' : '#00ff88') + ';' : 'font-size:13px;color:#ff8800;';
      var btnSt = 'padding:' + (s.spacing ? '10px 16px' : '3px 6px') + ';border-radius:' + (s.cleanBox ? '99px' : '2px') + ';font-weight:700;font-size:13px;' +
        (s.oneAccent ? 'background:var(--blue);color:#FFFFFF;' : 'background:#ff00aa;color:#ffff00;border:2px solid #00ffff;');
      var badgeSt = s.oneAccent
        ? 'display:inline-block;padding:3px 10px;border-radius:99px;font-size:11.5px;font-weight:700;background:var(--blue-soft);color:var(--blue);'
        : 'display:inline-block;padding:2px 5px;font-size:11px;background:#ff3b30;color:#ffff00;';
      return buildUnitPage(u, wiki, {
        headline: '세련된 UI의 비밀은 화려한 효과가 아니라<br/>"박스 줄이기 · 여백 · 강조색 1개 · 글자 위계" 4가지 원칙입니다.',
        sub: 'AI에게 "예쁘게 만들어 줘"라고 하면 알록달록한 전단지 화면이 나오기 쉽습니다. 4대 UI 원칙을 구체적인 문장으로 지시해 깔끔한 화면으로 바꾸는 법을 익힙니다.',
        heroRows: [
          { k: '1. 박스 다이어트 + 2. 넉넉한 여백', v: '네모 테두리를 겹쳐 쌓지 말고 얇은 구분선과 8px 배수 여백으로 시선이 쉴 공간을 만들어 줍니다.' },
          { k: '3. 강조색은 1개 + 4. 타이포그래피 위계', v: '화면의 90%는 차분한 무채색으로 두고 핵심 버튼 1개에만 강조색을 쓰며, 제목·가격·설명 글자 크기에 뚜렷한 강약을 줍니다.' },
          { k: '디자인 토큰(CSS 변수)으로 통일하기', v: '색상과 글자 크기를 `:root` 변수로 묶어 두면 다크/라이트 모드 전환과 전체 디자인 수정을 한 곳에서 일관되게 관리할 수 있습니다.' }
        ],
        terms: ['CSS', 'HTML', '프론트엔드'],
        diagTitle: '촌스러운 전단지 UI가 정돈된 디자인 시스템으로 바뀌는 4단계',
        diagSub: '더하기보다 덜어내기(테두리·색상 축소)와 여백·위계 정돈이 핵심입니다.',
        svgNodes: [
          { top: '원칙 1 · 덜어내기', mono: '중첩 테두리 제거', title: '박스 다이어트', sub: '얇은 선 · 배경톤 구분' },
          { top: '원칙 2 · 숨통 확보', mono: 'padding · gap (8px 배수)', title: '넉넉한 여백', sub: '읽기 편한 시각 리듬' },
          { top: '원칙 3 · 시선 집중', mono: '무채색 90% + 강조색 1개', title: '색상 절제', sub: '명암 대비 4.5:1 확인', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '원칙 4 · 강약 조절', mono: '제목 > 가격 > 보조 설명', title: '타이포 위계', sub: '모바일 375px 반응형' }
        ],
        cmpTitle: '전단지 UI (Before) vs 디자인 시스템 UI (After)',
        cmpHead: ['요소', '아쉬운 화면 (Before)', '정돈된 화면 (After)'],
        cmpRows: [
          ['색상 사용', '버튼·배지마다 빨강·노랑·초록 난립', '차분한 무채색 바탕 + 핵심 강조색 1개'],
          ['여백 · 테두리', '굵은 점선 테두리 · 빽빽한 글자', '넉넉한 내부 여백(16~24px) · 얇은 구분선'],
          ['모바일 대응', '375px 폭에서 표·버튼이 가로로 잘림', '자동 줄바꿈 · 가로 스크롤 안전 처리']
        ],
        qas: [
          ['Q. AI에게 UI 수정을 요청할 때 가장 잘 통하는 프롬프트 표현은 무엇인가요?', '"예쁘게" 대신 <strong>"불필요한 중첩 테두리를 제거하고, 여백을 20px 이상 넉넉히 주며, 강조색은 파란색 1개만 쓰고, 375px 모바일 폭에서 가로 넘침이 없게 고쳐 줘"</strong>처럼 수치와 원칙으로 지시하세요.'],
          ['Q. 다크 모드에서 회색 보조 글자가 잘 안 보여요!', '다크 배경(`#000`~`#121215`)에 너무 어두운 회색(`#555`)을 쓰면 가독성이 떨어집니다. 보조 글자도 `#8E8E93` 이상으로 밝기를 올려 명암 대비 기준(4.5:1)을 맞추는 것이 좋습니다.']
        ],
        labDesc: '교육용 Before/After 체험기입니다(연습용 가상 카드). 왼쪽 스위치 4개를 껐다 켜보며 `M-204 딸기라떼` 메뉴 카드가 어떻게 변신하는지 직접 확인해 보세요.',
        summary: [
          '<strong>박스 다이어트 · 넉넉한 여백 · 강조색 1개 · 타이포 위계</strong> 4원칙만 구체적으로 지시해도 UI 품질이 크게 달라집니다.',
          '색상과 여백은 CSS 변수(디자인 토큰)로 모아두고, <strong>명암 대비(4.5:1)</strong>와 <strong>모바일 375px 가로 넘침</strong>을 꼭 확인하세요.',
          '글로 설명하기 어렵다면 깔끔한 레이아웃을 참고해 여백과 강약 구조를 구체적 수치로 지시하세요.'
        ],
        refs: [
          { name: 'WebAIM 명암 대비 검사기', url: 'https://webaim.org/resources/contrastchecker/' },
          { name: 'Apple Human Interface Guidelines', url: 'https://developer.apple.com/design/human-interface-guidelines/' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>UI 4대 원칙 스위치</span><div class="btn-row"><button type="button" class="pill-btn" style="padding:3px 9px;font-size:11.5px;" onclick="wikiAct(\'6-4\',\'setBefore\')">Before (전단지)</button><button type="button" class="pill-btn primary" style="padding:3px 9px;font-size:11.5px;" onclick="wikiAct(\'6-4\',\'setAfter\')">After (4원칙 적용)</button></div></div>' +
            '<div class="lab-body">' +
              '<label class="ios-toggle-row"><span><strong>1. 박스 다이어트</strong> · 과한 점선 테두리 제거</span><input type="checkbox" class="ios-switch" ' + (s.cleanBox ? 'checked' : '') + ' onchange="wikiAct(\'6-4\',\'toggle\',\'cleanBox\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>2. 넉넉한 여백</strong> · 내부 패딩·간격 확보</span><input type="checkbox" class="ios-switch" ' + (s.spacing ? 'checked' : '') + ' onchange="wikiAct(\'6-4\',\'toggle\',\'spacing\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>3. 강조색 1개 절제</strong> · 원색 난립 제거</span><input type="checkbox" class="ios-switch" ' + (s.oneAccent ? 'checked' : '') + ' onchange="wikiAct(\'6-4\',\'toggle\',\'oneAccent\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>4. 타이포그래피 위계</strong> · 제목·가격·설명 강약</span><input type="checkbox" class="ios-switch" ' + (s.typo ? 'checked' : '') + ' onchange="wikiAct(\'6-4\',\'toggle\',\'typo\')" /></label>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>실시간 미리보기 (M-204 딸기라떼 메뉴 카드)</span><span style="color:var(--blue);">원칙 적용 ' + cnt + ' / 4</span></div>' +
            '<div class="lab-body">' +
              '<div style="' + cardSt + '">' +
                '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">' +
                  '<span style="' + badgeSt + '">M-204 · 계절 한정</span>' +
                  '<span style="font-size:12px;color:var(--text-3);">음료 · ICE/HOT</span>' +
                '</div>' +
                '<div style="' + titleSt + '">딸기라떼 (Strawberry Latte)</div>' +
                '<div style="font-size:13.5px;color:var(--text-2);line-height:1.5;">제철 생딸기 청과 부드러운 우유를 담은 카페 인기 시즌 메뉴입니다.</div>' +
                '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding-top:8px;border-top:1px solid var(--sep);">' +
                  '<span style="' + priceSt + '">6,500원</span>' +
                  '<button type="button" style="' + btnSt + '">주문 담기</button>' +
                '</div>' +
              '</div>' +
              '<div class="tip-box"><strong>관찰 포인트:</strong> Before와 After 버튼을 번갈아 누르며 같은 정보(M-204 딸기라떼)가 4가지 원칙만으로 얼마나 다르게 읽히는지 확인해 보세요.</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 6-5: 에러 메시지 읽고 AI로 디버깅하기 (B-1 Sentry mix, 개인 ID 일반화, 과장 표현 정리)
  // ===========================================================================
  var ERRORS_6_5 = {
    e404: {
      label: '① 404 Not Found (파일을 못 찾음)',
      raw: 'GET https://example.github.io/cafe-app/units/ch3.js 404 (Not Found)',
      meaning: '브라우저가 요청한 경로(`units/ch3.js`)에 실제 파일이 없거나 파일 이름 대소문자·폴더명이 다릅니다.',
      check: '1) 저장소 `units/` 폴더에 `ch3.js`가 실제로 올라갔는지 확인\n2) 파일명 대소문자(`Ch3.js` vs `ch3.js`)와 오타 확인',
      prompt: '브라우저 F12 Network 탭에 아래 404 오류가 떴어.\n[오류 원문] GET .../units/ch3.js 404 (Not Found)\n[직전에 한 일] index.html에 스크립트 태그를 추가하고 GitHub Pages에 올렸어.\n가능성 높은 원인 순서대로 확인 방법을 한 단계씩 알려 줘.'
    },
    eNull: {
      label: '② TypeError: Cannot read properties of null',
      raw: 'Uncaught TypeError: Cannot read properties of null (reading \'textContent\')\n    at updatePrice (app.js:42:18)',
      meaning: '`app.js` 42번째 줄에서 HTML 요소(`getElementById(...)`)를 찾았는데 화면에 그 ID가 없어 `null`(비어 있음)에 글자를 넣으려다 멈췄습니다.',
      check: '1) HTML 태그의 `id="..."` 철자와 JS의 `getElementById("...")` 철자가 완전히 같은지 대조\n2) 스크립트가 HTML보다 먼저 실행되지 않았는지 확인',
      prompt: '아래 JS 에러가 떴어.\n[오류 원문] Uncaught TypeError: Cannot read properties of null (reading \'textContent\') at app.js:42\n[관련 코드] (여기에 app.js 35~50줄과 해당 HTML 태그 붙여넣기)\n원인과 안전하게 null을 확인하는 수정 코드만 알려 줘.'
    },
    eSyntax: {
      label: '③ SyntaxError: Unexpected token / end of input',
      raw: 'Uncaught SyntaxError: Unexpected end of input (at ch6.js:412:1)',
      meaning: '코드 어딘가에서 따옴표(`\'`), 괄호(`)`), 중괄호(`}`)가 닫히지 않았거나, 긴 코드를 붙여넣는 과정에서 뒷부분이 잘렸습니다.',
      check: '1) 파일 맨 끝 줄이 정상적으로 닫혀 있는지 확인\n2) HTML 문자열 안에 `<script>` 같은 태그가 이스케이프 없이 들어가지 않았는지 확인',
      prompt: '아래 SyntaxError가 떴어.\n[오류 원문] Uncaught SyntaxError: Unexpected end of input (at ch6.js:412)\n[직전에 한 일] 표 문장을 수정하고 저장했어.\n따옴표·괄호·태그 누락을 찾는 방법과 수정 부분을 짚어 줘.'
    },
    eCache: {
      label: '④ 오류는 없는데 수정한 화면이 안 바뀜 (캐시)',
      raw: '(Console 오류 0건 — 하지만 어제 버전 화면이 그대로 표시됨)',
      meaning: '브라우저가 속도를 위해 예전 `index.html`이나 `.js` 파일을 기억(캐시)해 두고 새 파일을 다시 내려받지 않았습니다.',
      check: '1) `Ctrl + Shift + R`(강력 새로고침) 또는 시크릿 창에서 확인\n2) GitHub Pages 반영 대기(1~2분) 후 `<script src="./app.js?v=2">`처럼 버전 숫자 올리기',
      prompt: 'GitHub Pages에 새 파일을 올렸는데 콘솔 오류는 없고 예전 화면이 그대로 보여. 브라우저 캐시 문제인지 확인하는 방법과 스크립트 버전 파라미터(?v=) 적용법을 알려 줘.'
    }
  };

  W.registerUnit('6-5', {
    analogy: {
      tag: '6-5 역할 비유 · 차가 멈췄을 때 보닛을 무작정 뜯지 않고 먼저 확인하는 "자동차 계기판 경고등(F12 콘솔)"',
      text: '에러 메시지는 실패 선고가 아니라 "몇 번째 파일 몇 번째 줄이 왜 아픈지" 정확히 알려주는 친절한 진단서입니다. [되돌리기(Git) → F12 에러 원문 복사 → 직전에 한 일과 함께 AI에 전달] 순서만 지키면 많은 오류의 원인을 찾는 데 큰 도움이 됩니다.'
    },
    videos: [
      { id: '7lhh1W3iHZE', title: '바이브 코딩의 시작과 끝, 디버깅 | 실력있는 개발자의 필수 무기 | 바이브코딩 7강', ch: '제로원 ZER01NE · 10분' },
      { id: 'ZaOZFkHTloM', title: 'Debugging JavaScript in Chrome DevTools | STOP using console log (영어 영상)', ch: 'xplodivity · 12분' }
    ],
    popups: [
      { step: '1단계 · 경고등 열기', title: '브라우저 `F12` → `Console` & `Network` 탭', desc: '화면이 하얗게 뜨거나 버튼이 안 눌릴 때 가장 먼저 `F12`를 누릅니다. 빨간 글씨(에러 문장 + 파일명:줄번호)가 1순위 단서이고, 파일 누락은 `Network` 탭의 빨간 `404`로 잡습니다.', ex: '파이썬 디버깅: 파이썬 에러(Traceback)는 긴 글의 <strong>맨 마지막 줄</strong>에 진짜 원인과 줄 번호가 적혀 있습니다!' },
      { step: '2단계 · 좋은 질문 재료 3가지', title: '① 오류 원문 전체 ② 직전에 한 일 ③ 관련 코드 20줄', desc: '"안 돼요, 고쳐줘"라고만 하면 AI도 추측하다 엉뚱한 곳을 망가뜨립니다. 에러 문장 원문과 직전에 수정한 내용을 함께 넘겨야 정확히 짚어냅니다.', ex: '2-4 프롬프트 활용: "원인을 가능성 높은 순서로 알려주고, 첫 번째 원인부터 확인할 방법을 한 단계씩 알려 줘."' },
      { step: '3단계 · 한 번에 하나씩 고치기', title: '꼬였을 때는 즉시 Git 직전 커밋으로 원복!', desc: '에러를 고치려고 AI에게 3~4번 연속 수정시키다 더 꼬였다면, 미련 없이 `git restore`나 직전 정상 커밋으로 되돌린 뒤 새 채팅창에서 원인을 다시 묻는 편이 훨씬 빠릅니다.', ex: '함정 탈출: 망가진 코드를 계속 덧대기보다 직전 정상본으로 돌아가 한 단계만 다시 시도하세요.' },
      { step: '4단계 · 브라우저 캐시 점검', title: '오류 0건인데 안 바뀐다면 `Ctrl + Shift + R`', desc: '코드가 맞는데도 어제 화면이 뜬다면 브라우저 캐시 때문입니다. 강력 새로고침(`Ctrl + Shift + R`)이나 시크릿 창으로 확인하고, 배포 시 `?v=20261228` 버전 꼬리표를 올려 주세요.', ex: '최종 확인: 수정을 마친 뒤에는 항상 F12 Console 빨간 오류 0건을 확인하는 습관을 들이세요.' }
    ],
    tools: [
      mkTool('웹 디버깅 최강 기본 도구', 'Chrome / Edge 개발자 도구 (`F12`)', ['필수 1순위', '기본 내장', '윈도우 실행 가능'],
        '`Console`(JS 에러 줄 번호), `Network`(404 파일 누락·API 응답), `Elements`(CSS 여백·모바일 375px 미리보기)까지 웹 디버깅의 핵심이 모두 들어 있습니다.',
        '화면이 깨지거나 버튼이 안 눌리거나 새 파일이 안 불러와질 때 가장 먼저 원인을 찾을 때',
        '`F12` → 상단 휴대폰 아이콘(`Ctrl + Shift + M`)을 누르면 375px 모바일 화면 깨짐도 PC에서 바로 점검할 수 있습니다.',
        '빨간 에러 오른쪽의 `파일명:줄번호`를 클릭하면 문제가 발생한 코드 줄로 바로 점프합니다.'),
      mkTool('VS Code 실시간 오류 표시', 'VS Code Problems 탭 + Error Lens 확장', ['입문 추천', '완전 무료', '윈도우 실행 가능'],
        '브라우저를 열어보기도 전에 오타·닫히지 않은 괄호·문법 오류를 편집기 코드 줄 옆에 바로 띄워 줍니다.',
        '저장 전에 문법 오류(`SyntaxError`)를 미리 잡아내고 싶을 때',
        'VS Code 하단 `Problems` 탭(`Ctrl + Shift + M`)에 빨간 숫자가 0인지 확인한 뒤 실행·배포하세요.',
        'Error Lens 확장을 깔면 오류 설명이 코드 줄 바로 옆에 보여 초보자도 놓치지 않습니다.'),
      mkTool('실서비스 에러 수집 (무료로 시작 가능)', 'Sentry (무료 티어 · 팀 유료)', ['운영 모니터링', '무료로 시작 가능', '외부 통신'],
        '다른 사용자 기기에서 자바스크립트나 파이썬 오류가 발생했을 때 기기 정보와 줄 번호를 모아 알림을 보내 줍니다. (무료 티어로 시작 가능 · 사용량 증가 시 유료)',
        '혼자 쓰는 툴을 넘어 여러 사람이 접속하는 실제 웹사이트의 숨은 에러를 추적할 때',
        '개인 학습·소규모 정적 사이트는 F12 콘솔 점검만으로 충분하며, 팀 운영 단계에서 무료 티어로 시작해 보세요.',
        '기밀 로그가 외부로 전송되지 않도록 민감 필드 필터링 설정을 먼저 확인하세요.', 'mix')
    ],
    initialState: { errKey: 'e404' },
    handlers: {
      setErr: function (s, wiki, k) { s.errKey = k; wiki.renderMain(); },
      copyPrompt: function (s, wiki) {
        var cur = ERRORS_6_5[s.errKey] || ERRORS_6_5.e404;
        wiki.copyText(cur.prompt, 'AI 디버깅 요청 프롬프트가 복사되었습니다.');
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('6-5');
      var cur = ERRORS_6_5[s.errKey] || ERRORS_6_5.e404;
      return buildUnitPage(u, wiki, {
        headline: '빨간 에러 메시지는 실패가 아니라<br/>"어느 파일 몇 번째 줄을 고칠지" 알려주는 친절한 힌트입니다.',
        sub: '바이브 코딩의 실력은 코드를 한 번에 안 틀리는 데 있지 않고, 오류가 났을 때 침착하게 [되돌리기 → F12 원문 복사 → AI 질문] 순서로 풀어내는 데 있습니다.',
        heroRows: [
          { k: '가장 먼저 누르는 키 = `F12`', v: '웹 화면 문제는 <code>Console</code>(빨간 에러)과 <code>Network</code>(404 누락)에서, 파이썬 에러는 터미널 출력의 <strong>맨 마지막 줄</strong>에서 핵심 원인을 찾습니다.' },
          { k: 'AI에게 물어볼 때 3종 세트', v: '① <strong>오류 문장 원문 전체</strong> ② <strong>직전에 수정한 일</strong> ③ <strong>관련 코드 앞뒤 20줄</strong>을 함께 주면 많은 오류의 원인을 찾는 데 도움이 됩니다.' },
          { k: '3번 고쳐도 꼬이면 = 즉시 원복!', v: '망가진 코드를 계속 덮어쓰면 더 복잡해집니다. <strong>직전 Git 커밋으로 되돌린 뒤</strong> 새 채팅창에서 한 단계만 다시 시도하세요.' }
        ],
        terms: ['JavaScript', '터미널', 'Git', 'HTTP/HTTPS'],
        diagTitle: '에러 발생 시 당황하지 않고 해결하는 4단계 디버깅 루프',
        diagSub: '에러를 추측하지 말고 원문을 확보한 뒤, 원인 1개씩 확인하며 고칩니다.',
        svgNodes: [
          { top: '경고등 확인', mono: 'F12 Console / 마지막 줄', title: '1. 에러 원문 확보', sub: '파일명 · 줄번호 확인' },
          { top: '3종 세트 질문', mono: '원문 + 직전 작업 + 코드', title: '2. AI 원인 진단', sub: '가능성 높은 순서로 질문', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '최소 범위 수정', mono: '1곳 수정 → 강력 새로고침', title: '3. 수정 · 재검증', sub: 'Ctrl + Shift + R 확인' },
          { top: '3회 실패 시 탈출', mono: 'git restore → 새 채팅', title: '4. 원복 · 재도전', sub: '콘솔 오류 0건 확인' }
        ],
        cmpTitle: '초보자가 가장 자주 만나는 실전 4대 오류 해독표',
        cmpHead: ['오류 종류', '핵심 뜻', '1차 확인 체크'],
        cmpRows: [
          ['`404 Not Found`', '요청한 경로에 파일이 없음', '폴더 경로 · 파일명 대소문자 · 업로드 누락 확인'],
          ['`TypeError (... null)`', '없는 HTML ID나 빈 값을 조작하려 함', 'HTML `id` 철자와 JS 코드 철자 대조'],
          ['`SyntaxError`', '괄호·따옴표·태그가 안 닫힘 / 코드 잘림', '파일 끝부분 잘림 여부 · HTML 태그 이스케이프 확인'],
          ['오류 없는데 안 바뀜', '브라우저 옛 파일 캐시 잔존', '`Ctrl + Shift + R` · 시크릿 창 · `?v=` 버전 변경']
        ],
        qas: [
          ['Q. 에러 메시지가 전부 영어라서 무슨 뜻인지 하나도 모르겠어요!', '<strong>직접 번역하려고 애쓰지 마세요!</strong> 영어 에러 원문 전체를 드래그해 그대로 복사한 뒤 "이 오류의 뜻을 초보자 눈높이로 설명하고, 가장 가능성 높은 원인 1번부터 확인할 방법을 알려 줘"라고 AI에 붙여넣으면 됩니다.'],
          ['Q. 코드를 고쳐 달라고 했는데 AI가 자꾸 멀쩡하던 다른 기능까지 망가뜨려요.', '파일 전체를 통째로 다시 쓰게 하면 생략이나 누락이 생기기 쉽습니다. 수정 전 Git 커밋을 찍고, <strong>"기존 다른 함수는 절대 건드리지 말고 오류 난 함수 1개만 수정해 줘"</strong>라고 범위를 좁혀 주세요.']
        ],
        labDesc: '교육용 에러 해독 · 프롬프트 생성기입니다. 실전 4대 오류를 눌러 원인 해석, 확인 체크, AI에게 바로 붙여넣을 디버깅 요청 문장을 복사해 보세요.',
        summary: [
          '에러가 나면 <strong>F12 Console/Network(웹)</strong> 또는 <strong>터미널 맨 마지막 줄(파이썬)</strong>에서 오류 원문 전체를 먼저 복사하세요.',
          '<strong>오류 원문 + 직전에 한 일 + 관련 코드</strong> 3종 세트로 물으면 많은 오류의 원인을 찾는 데 큰 도움이 됩니다.',
          '2~3번 고쳐도 더 꼬인다면 <strong>Git 직전 커밋으로 원복</strong>한 뒤 새 채팅창에서 차근차근 다시 시도하세요.'
        ],
        refs: [
          { name: 'Chrome DevTools 공식 문서', url: 'https://developer.chrome.com/docs/devtools' },
          { name: 'MDN JavaScript 오류 참고서', url: 'https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Errors' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>실전 4대 오류 선택</span><span style="color:var(--red);">ERROR LOG</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(ERRORS_6_5).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.errKey === k ? 'active' : '') + '" onclick="wikiAct(\'6-5\',\'setErr\',\'' + k + '\')">' + wiki.esc(ERRORS_6_5[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<pre class="code-pre" style="color:#FF453A;">' + wiki.esc(cur.raw) + '</pre>' +
              '<div class="tip-box"><strong>쉬운 뜻:</strong> ' + wiki.esc(cur.meaning) + '<br/><br/><strong>직접 확인할 점:</strong><br/>' + wiki.esc(cur.check).replace(/\n/g, '<br/>') + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>AI에게 보낼 디버깅 프롬프트</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'6-5\',\'copyPrompt\')">프롬프트 복사</button></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(cur.prompt) + '</pre>' +
              '<div class="tip-box"><strong>디버깅 순서:</strong> ① 에러 원문 확보 → ② 원인 확인 → ③ 최소 범위 수정 → ④ <code>Ctrl + Shift + R</code>로 F12 오류 0건 확인!</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 6-6: 무료 정적 배포(GitHub Pages·Vercel) (P0-5 <head>/<meta> 이스케이프, P0-17 가입 필요, P1-25 공개 주의, P2-1)
  // ===========================================================================
  function diagnoseHost6_6(s) {
    if (s.hasSecret) {
      return {
        pick: '외부 무료 정적 배포 금지 → 내 PC 로컬 또는 사내 온프레미스 서버!',
        color: 'var(--red)',
        reason: 'GitHub Pages 무료 배포는 소스 코드와 과거 커밋까지 전 세계에 공개됩니다. 또한 비공개(Private) 저장소라도 외부 클라우드이므로 사내 기밀·실제 시험 데이터·API 키는 외부 정적 호스팅에 올리면 안 됩니다.'
      };
    }
    if (s.needServer) {
      return {
        pick: 'Vercel / Cloudflare Pages (Functions) 또는 백엔드 호스팅',
        color: 'var(--amber)',
        reason: '순수 HTML만 띄우는 GitHub Pages는 서버 코드(API 키 숨김·DB 처리)를 돌릴 수 없습니다. 서버 기능이 필요하면 Vercel이나 Railway 등을 검토하세요.'
      };
    }
    if (s.wantPrivate) {
      return {
        pick: 'Cloudflare Pages (비공개 GitHub 저장소 연동 · 무료 플랜)',
        color: 'var(--blue)',
        reason: '소스를 공개하지 않고 개인 학습용 웹사이트를 띄울 때 유리합니다. (단, 비공개 저장소 역시 외부 클라우드이므로 회사 기밀 금지!)'
      };
    }
    return {
      pick: 'GitHub Pages (공개 저장소 · 무료 HTTPS)',
      color: 'var(--green)',
      reason: 'GitHub 가입 후 카드 등록 없이 무료로 HTTPS 주소를 발급받아 폰·PC 어디서나 열어볼 수 있습니다. 최상위 파일명은 반드시 소문자 index.html로 맞추세요.'
    };
  }

  W.registerUnit('6-6', {
    analogy: {
      tag: '6-6 역할 비유 · 내 책상 위 완성 포스터(`index.html`)를 전 세계 어디서나 폰으로 보는 "무료 온라인 전광판(정적 호스팅)"',
      text: '내 PC 폴더에만 있던 HTML·CSS·JS 파일을 GitHub Pages나 Cloudflare Pages에 올리면, 서버 관리 없이도 `https://` 주소가 생겨 스마트폰과 PC 어디서나 바로 열어볼 수 있습니다.'
    },
    videos: [
      { id: 'rd1C-LFz8fU', title: 'GitHub Pages로 웹사이트 무료 호스팅하기 (0:50 ~ 9:17)', ch: '달레의 코드 · 10분' },
      { id: '9hOLxgW3P10', title: 'AI로 만든 홈페이지 무료로 인터넷에 올리는 방법｜GitHub + Vercel 무료호스팅 (0:58 ~ 8:08)', ch: '마케터의 시선 · 10분' },
      { id: 'XPfUXMsZ-vs', title: 'Vercel로 AI 앱 배포, 이렇게 쉬울 줄이야?! | 바이브코딩 9편 (9:59 ~ 12:33)', ch: 'GPT PARK의 AI팩트 · 13분' }
    ],
    popups: [
      { step: '1단계 · 첫 대문 이름', title: '메인 파일 이름은 반드시 소문자 `index.html`', desc: '웹 서버는 폴더에 접속했을 때 자동으로 소문자 `index.html`을 찾아 열어 줍니다. 파일 이름이 다르거나 대문자가 섞이면 `404 Not Found`가 뜹니다.', ex: '실무 체크: 폴더 경로(`units/ch1.js`)도 윈도우와 달리 리눅스 서버에서는 대소문자를 엄격히 구분합니다!' },
      { step: '2단계 · 공개 저장소 주의 (P1-25)', title: 'GitHub Pages 무료 배포 = 소스·과거 커밋까지 전 세계 공개!', desc: '무료 GitHub Pages는 공개(Public) 저장소를 사용하므로 완성 화면뿐 아니라 <strong>원본 코드와 과거 커밋 이력까지 누구나 열람</strong>할 수 있습니다. API 키, 사내 기밀, 고객 자료, 실제 시험 데이터는 절대 올리지 마세요!', ex: '중요: 비공개(Private) GitHub 저장소도 내 PC가 아니라 외부 클라우드 서버입니다.' },
      { step: '3단계 · 자동 HTTPS & 반영 시간', title: '저장소 설정 1번 → 커밋마다 자동 재배포', desc: 'GitHub 저장소 Settings → Pages에서 `main` 브랜치를 지정하면 무료 HTTPS 주소가 생깁니다. 수정본을 올린 뒤 반영에는 보통 1~2분이 걸립니다.', ex: '캐시 팁: 수정본이 바로 안 보이면 `Ctrl + Shift + R`을 누르고, JS 모듈 링크에는 `?v=날짜` 버전을 올려 주세요.' },
      { step: '4단계 · 배포 전 4대 체크', title: '기밀 0건 · API 키 0건 · `index.html` · F12 오류 0건', desc: '공개 버튼을 누르기 전 ① 가상 데이터만 썼는지 ② `.env`나 API 키가 없는지 ③ 소문자 `index.html`인지 ④ 시크릿 창에서 F12 오류가 0건인지 꼭 확인하세요.', ex: '검색 제외 팁: 개인 학습 사이트가 검색 엔진에 덜 노출되게 하려면 `&lt;head&gt;` 안에 robots 메타 태그를 넣을 수 있지만, 이것이 보안 잠금은 아닙니다!' }
    ],
    tools: [
      mkTool('가장 간단한 무료 정적 배포', 'GitHub Pages (공개 저장소 무료)', ['입문 1순위', '완전 무료', '외부 클라우드'],
        'GitHub 가입만 하면 카드 등록 없이 정적 HTML·CSS·JS 사이트를 무료 HTTPS 주소로 띄워 줍니다. **※ 무료 배포는 저장소가 공개되어 소스 코드와 과거 커밋까지 누구나 보므로 기밀·API 키 업로드 절대 금지!**',
        '기밀이 없는 개인 학습 백과사전, 카페 계산기 데모, 포트폴리오를 무료로 띄울 때',
        'GitHub 공개 저장소에 `index.html`을 올리고 Settings → Pages → Branch `main` → Save를 누르면 1~2분 뒤 주소가 열립니다.',
        '수정 후 옛 JS 파일이 남는 것을 막으려면 `index.html` 스크립트 주소 뒤에 `?v=20261228`처럼 버전 숫자를 바꿔 주세요.'),
      mkTool('비공개 저장소 지원 무료 배포', 'Cloudflare Pages', ['무료 플랜', '비공개 저장소 지원', '외부 클라우드'],
        'GitHub 비공개(Private) 저장소를 무료로 연결해 정적 웹을 배포하고, 필요 시 이메일 인증 접근 잠금(Zero Trust Access)도 설정할 수 있습니다.',
        '소스코드를 공개하지 않고 나만 보는 개인 학습용 정적 웹앱을 띄우고 싶을 때',
        'Cloudflare 가입 후 Workers & Pages에서 GitHub 비공개 저장소를 연결하면 푸시할 때마다 자동 배포됩니다.',
        '비공개 저장소라도 외부 클라우드이므로 회사 대외비 문서는 절대 올리지 마세요.', 'mix'),
      mkTool('React · Next.js 표준 무료 배포', 'Vercel (Hobby 무료 플랜)', ['React 추천', '무료 플랜', '외부 클라우드'],
        'GitHub 저장소를 연결하면 React·Next.js 프로젝트를 자동 빌드해 빠르고 안정적인 HTTPS 주소로 띄워 줍니다. (개인 비상업용 Hobby 무료 · 상업·팀은 Pro)',
        '6-3에서 만든 React/Vite 프로젝트를 서버 설정 없이 무료로 테스트 배포할 때',
        'vercel.com에 GitHub 계정으로 로그인해 저장소를 Import하면 몇 분 안에 배포 주소가 생성됩니다.',
        '환경변수(API 키 등)는 코드에 넣지 말고 Vercel 대시보드 Environment Variables에 등록하세요.', 'mix'),
      mkTool('유료 · 팀 배포 · 사내 인트라넷 웹서버', 'Vercel Pro / 사내 Nginx (온프레미스)', ['확장 후보', '상업·사내망', '전용 운영'],
        '상업용 팀 웹 배포는 Vercel Pro를, 회사 내부 기밀 웹 툴은 외부 호스팅 대신 회사 전산실 사내 웹 서버(Nginx/Docker)에 띄워 사내 IP만 허용합니다.',
        '팀 상업 서비스 배포나 회사 기밀이 들어가는 사내 전용 웹 도구를 배포할 때',
        '사내 전용 툴은 반드시 회사 IT 부서와 협의해 내부망 서버에 올리세요.', 'paid')
    ],
    initialState: { hasSecret: false, wantPrivate: false, needServer: false },
    handlers: {
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('6-6');
      var res = diagnoseHost6_6(s);
      return buildUnitPage(u, wiki, {
        headline: '무료 정적 배포(GitHub Pages · Cloudflare Pages)를 쓰면<br/>내 HTML 앱을 5분 만에 스마트폰에서도 열리는 HTTPS 사이트로 띄웁니다.',
        sub: '별도 서버 임대비 없이 공개 학습 사이트를 운영하는 방법과, "무료 공개 저장소는 과거 커밋까지 전 세계에 보인다"는 필수 보안 경계를 정확히 익힙니다.',
        heroRows: [
          { k: '정적(Static) 배포란?', v: '백엔드 서버 계산 없이 HTML·CSS·JS·이미지 파일을 그대로 내려주는 웹 호스팅입니다. 백과사전·할인 계산기·점검표에 무료로 완벽히 맞습니다.' },
          { k: 'GitHub Pages 무료 조건 & 보안 주의 (P0-17 · P1-25)', v: '<strong>GitHub 가입은 필요</strong>하고 카드 등록은 불필요합니다. 단, 무료 배포는 <strong>공개(Public) 저장소라 소스 코드와 과거 커밋까지 누구나 보므로</strong> API 키·사내 기밀·실제 시험 데이터는 절대 올리지 마세요!' },
          { k: '반드시 지킬 2가지 파일 규칙', v: '① 첫 화면 파일 이름은 소문자 <strong><code>index.html</code></strong> ② 수정 배포 시 캐시 섞임을 막기 위해 JS 주소 뒤에 <code>?v=날짜</code> 버전 표시를 붙여 주세요.' }
        ],
        terms: ['GitHub', 'HTTP/HTTPS', '클라우드', '프론트엔드'],
        diagTitle: '내 PC HTML 파일이 무료 HTTPS 웹사이트가 되는 4단계',
        diagSub: '보안 점검(기밀·키 0건)을 먼저 마친 뒤 저장소에 올려 Pages를 켜는 순서로 진행합니다.',
        svgNodes: [
          { top: '1. 보안 사전 점검', mono: '기밀·API 키 0건', title: '민감정보 제거', sub: '가상 데이터만 사용', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '2. 파일 이름 확인', mono: 'index.html (소문자)', title: '저장소 업로드', sub: 'GitHub 가입 필요' },
          { top: '3. 호스팅 켜기', mono: 'Pages / Cloudflare', title: '무료 HTTPS 생성', sub: '1~2분 뒤 주소 활성화' },
          { top: '4. 배포 검증', mono: '시크릿 창 + F12', title: '모바일 · 콘솔 확인', sub: '오류 0건 · ?v= 갱신' }
        ],
        cmpTitle: '무료 정적 호스팅 3대장 (GitHub Pages · Cloudflare Pages · Vercel) 비교',
        cmpHead: ['서비스', '가입 · 무료 조건', '비공개 저장소 · 핵심 주의'],
        cmpRows: [
          ['GitHub Pages', '<strong>GitHub 가입 필요</strong>, 카드 등록 불필요', '무료는 공개(Public) 저장소만 가능 (소스·과거 커밋 전체 공개!)'],
          ['Cloudflare Pages', 'Cloudflare + GitHub 가입 필요', '비공개(Private) 저장소 무료 연동 가능 (※ 단, 외부 클라우드임)'],
          ['Vercel (Hobby)', 'Vercel + GitHub 가입 필요', 'React·Next.js 자동 빌드 최강 (개인 비상업용 무료 · 상업은 유료)']
        ],
        qas: [
          ['Q. 개인 학습용으로 올린 GitHub Pages 사이트가 구글 검색에 덜 뜨게 할 수 있나요?', '① <code>index.html</code>의 <code>&lt;head&gt;</code> 안에 <code>&lt;meta name="robots" content="noindex, nofollow"&gt;</code> 한 줄을 넣으면 검색 엔진 수집을 줄이는 데 도움이 됩니다. <strong>단, 이것은 검색 노출만 줄일 뿐 보안 잠금이 아닙니다!</strong> 주소와 GitHub 저장소를 알면 누구나 열어볼 수 있으므로 기밀 자료는 절대 올리지 마세요.'],
          ['Q. GitHub Pages에 올렸는데 404 에러가 뜨고 사이트가 안 열려요!', '① 최상위 폴더의 첫 화면 파일 이름이 정확히 소문자 <strong><code>index.html</code></strong>인지 확인하세요. ② Pages를 처음 켠 직후에는 1~2분 기다려야 하며, Settings → Pages 상단에 초록색 주소가 뜬 뒤 시크릿 창에서 열어보세요.'],
          ['Q. Git 없이 폴더만 올려도 되나요?', '네. Cloudflare Pages나 Netlify에 폴더를 끌어다 놓으면 주소가 생깁니다. 다만 Cloudflare는 끌어 놓기로 만든 프로젝트를 나중에 Git 연결 방식으로 바꿀 수 없습니다. 내 도메인 연결까지는 8-9를 보세요.']
        ],
        labDesc: '교육용 배포 환경 진단기입니다. 조건 스위치 3개를 켜고 꺼보며 알맞은 무료 호스팅과 배포 전 필수 보안 체크리스트를 확인하세요.',
        summary: [
          '<strong>GitHub Pages</strong>는 GitHub 가입이 필요(카드 불필요)하며, 무료 배포는 <strong>공개 저장소라 소스와 과거 커밋까지 전 세계에 공개</strong>됩니다.',
          '사내 기밀·고객 자료·API 키는 비공개 저장소라도 외부 클라우드에 올리지 말고 <strong>로컬 또는 사내망 서버</strong>만 쓰세요.',
          '배포 시 메인 파일명은 소문자 <strong><code>index.html</code></strong>로 맞추고, 배포 후 시크릿 창과 F12 콘솔에서 오류 0건을 확인하세요.'
        ],
        refs: [
          { name: 'GitHub Pages 공식 시작 가이드', url: 'https://docs.github.com/ko/pages/getting-started-with-github-pages' },
          { name: 'Cloudflare Pages 공식 문서', url: 'https://developers.cloudflare.com/pages/' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>배포 조건 선택</span><span style="color:var(--blue);">DEPLOY CHECK</span></div>' +
            '<div class="lab-body">' +
              '<label class="ios-toggle-row"><span><strong>1. 사내 기밀 · 실제 업무 데이터 · API 키</strong>가 포함됨</span><input type="checkbox" class="ios-switch" ' + (s.hasSecret ? 'checked' : '') + ' onchange="wikiAct(\'6-6\',\'toggle\',\'hasSecret\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>2. 소스코드를 비공개(Private)</strong>로 두고 싶음</span><input type="checkbox" class="ios-switch" ' + (s.wantPrivate ? 'checked' : '') + ' onchange="wikiAct(\'6-6\',\'toggle\',\'wantPrivate\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>3. 백엔드 서버 · DB · 로그인 처리</strong>가 필요함</span><input type="checkbox" class="ios-switch" ' + (s.needServer ? 'checked' : '') + ' onchange="wikiAct(\'6-6\',\'toggle\',\'needServer\')" /></label>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>추천 배포 방식 &amp; 4대 점검</span><span style="color:' + res.color + ';">RESULT</span></div>' +
            '<div class="lab-body">' +
              '<div style="padding:14px 16px;border-radius:14px;background:var(--card-2);border-left:4px solid ' + res.color + ';font-weight:700;color:' + res.color + ';">' + wiki.esc(res.pick) + '</div>' +
              '<div class="tip-box">' + wiki.esc(res.reason) + '</div>' +
              '<pre class="code-pre">[배포 전 4대 체크리스트]\n1) 기밀·개인정보·API 키 0건 (가상 데이터만 사용)\n2) 최상위 파일명이 소문자 index.html\n3) JS 수정 시 ?v=날짜 캐시 버전 갱신\n4) 배포 후 시크릿 창 + F12 콘솔 오류 0건 확인</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 6-7: 사내 소규모 업무 툴 프로토타이핑 (E-32 카페 4종, P2-7 \\uFEFF 글자 표기)
  // ===========================================================================
  var TOOL_IDEAS_6_7 = {
    calc: {
      label: '① 카페 할인 가격 계산기',
      doList: '• 메뉴 프리셋 3개 + 가격·수량·할인율 입력\n• 정가·할인액·최종 금액 즉시 계산 + 결과 1줄 복사\n• 음수·빈칸 입력 시 안내 문구 표시',
      skipList: '• 카드 결제 연동, 포스기(POS) 연결, 회원 포인트 적립, 로그인',
      prompt: '단일 HTML 파일(오프라인 실행 가능)로 카페 할인 가격 계산기를 만들어 줘.\n- 기능: 가격·수량·할인율 입력 → 정가/할인액/최종 금액 계산 + 복사 버튼\n- 제외: 로그인, 결제, DB 저장, alert() 팝업\n- 검증: 4,500원 × 2잔 × 10% 할인 입력 시 8,100원이 나와야 해.'
    },
    check: {
      label: '② 매장 오픈 · 마감 점검표',
      doList: '• 오픈 전/마감 후 필수 체크 10항목 토글 + 진행률 표시\n• localStorage로 브라우저 자동 저장 + 오늘 점검 결과 마크다운 복사',
      skipList: '• 사내 메신저 자동 발송, 다중 직원 계정 동기화, 관리자 통계 서버',
      prompt: '단일 HTML 파일로 매장 오픈·마감 점검표를 만들어 줘.\n- 기능: 체크박스 10개, 완료 개수 표시, localStorage 자동 저장, 점검표 요약 텍스트 복사\n- 제외: 로그인, 외부 서버 전송, alert() 팝업'
    },
    menu: {
      label: '③ 메뉴 · 알레르기 빠른 검색기',
      doList: '• 메뉴명·코드·분류 실시간 검색 필터\n• 가격·판매 상태·주요 알레르기 항목 카드 표시 + CSV 내보내기',
      skipList: '• 실시간 재고 DB 연동, 다국어 자동 번역 API, 고객 주문 접수 기능',
      prompt: '단일 HTML 파일로 카페 메뉴·알레르기 빠른 검색기를 만들어 줘.\n- 데이터: M-101 아메리카노(4,500원), M-204 딸기라떼(6,500원·우유), M-309 치즈케이크(7,000원·우유/밀/계란)\n- 기능: 키워드 검색, 분류 필터 버튼, UTF-8 BOM 포함 CSV 내보내기'
    },
    report: {
      label: '④ 주간 운영 보고서 양식 생성기',
      doList: '• 이번 주 이슈·결정사항·다음 주 할 일 입력 칸 3개\n• 표준 마크다운 보고서 미리보기 + 1클릭 클립보드 복사',
      skipList: '• 사내 그룹웨어 자동 결재 상신, 이메일 자동 발송, AI API 직접 호출',
      prompt: '단일 HTML 파일로 카페 주간 운영 보고서 양식 생성기를 만들어 줘.\n- 기능: 핵심 성과·이슈·다음 주 할 일 입력 → 표준 마크다운 보고서 자동 조립 + 복사 버튼\n- 제외: 메일 자동 발송, 외부 API 연동, 로그인'
    }
  };

  W.registerUnit('6-7', {
    analogy: {
      tag: '6-7 역할 비유 · 비싼 대형 설비를 발주하기 전, 현장에서 1시간 만에 깎아 써보는 "맞춤형 간이 지그(MVP)"',
      text: '거창한 사내 시스템을 전산팀에 요청해 반년을 기다릴 필요 없이, 매일 반복하는 작은 불편 1개만 덜어주는 단일 HTML 미니 툴(MVP)을 1시간 만에 직접 만들어 써보고 효과를 확인하는 전략입니다.'
    },
    videos: [
      { id: '77ZT6H1Kpa8', title: '코딩이 이렇게 쉬웠나? 바이브 코딩 왕기초로 평생 무제한 무료 웹 서비스 개발하기 (15:50 ~ 24:07)', ch: '조코딩 JoCoding · 26분' }
    ],
    popups: [
      { step: '1단계 · 1가지 불편만 고르기', title: '주 3회 이상 반복하는 작은 수작업', desc: '할인 계산, 오픈 점검표 확인, 메뉴 검색, 주간보고 틀 잡기처럼 "매번 엑셀이나 메모장을 열어 반복하는 5분짜리 일"이 최고의 첫 프로토타입 소재입니다.', ex: 'MVP 원칙: 기능 10개를 어설프게 넣지 말고 핵심 기능 1~2개만 완벽히 동작하게 만듭니다.' },
      { step: '2단계 · DO vs SKIP 자르기', title: '처음 버전에서 과감히 뺄 기능 정하기', desc: '로그인, 권한, 자동 메일 발송, 사내 ERP 연동은 1단계 프로토타입에서 전부 뺍니다(SKIP). 내 브라우저(`localStorage`)와 복사 버튼만으로 80%의 가치가 나옵니다.', ex: '7-7 연결: 먼저 1시간짜리 프로토타입으로 시간 절감 효과를 증명한 뒤 팀 확산을 제안하세요.' },
      { step: '3단계 · 엑셀 한글 호환 팁', title: 'CSV 내보내기 시 UTF-8 BOM(`\\uFEFF`) 붙이기', desc: '웹 도구에서 결과를 CSV로 내려받을 때 엑셀에서 한글이 깨지지 않게 맨 앞에 `\\uFEFF` 문자를 붙여 저장하면 윈도우 엑셀에서 깔끔하게 열립니다.', ex: '오프라인 안전: 단일 HTML + `localStorage` 구조는 데이터가 외부 서버로 나가지 않아 가벼운 사내 보조 도구로 안전합니다.' },
      { step: '4단계 · 직접 일주일 써보기', title: '내가 먼저 1주일 써보고 불편한 점만 고치기', desc: '처음부터 동료들에게 배포하지 말고 본인이 1주일간 실제 업무(또는 가상 데이터)에 써 보며 오타·계산 오류·불편한 버튼 위치를 다듬으세요.', ex: '주의: 회사 PC·사내망에서 공식 업무용으로 공유할 때는 회사 보안 규정과 IT 부서 정책을 먼저 확인하세요.' }
    ],
    tools: [
      mkTool('가장 빠른 오프라인 미니 툴', '단일 HTML + `localStorage` + CSV 내보내기', ['입문 1순위', '완전 무료', '윈도우 실행 가능'],
        '서버나 DB 설치 없이 브라우저 저장소(`localStorage`)에 체크 상태를 기록하고, 필요할 때 엑셀로 열 수 있는 CSV 파일로 내려받습니다.',
        '할인 계산기, 매장 오픈 점검표, 주간 보고서 양식처럼 가볍고 안전한 개인 업무 툴을 만들 때',
        'CSV 내보내기 기능을 넣을 때는 윈도우 엑셀에서 한글이 깨지지 않도록 파일 맨 앞에 UTF-8 BOM(`\\uFEFF`)을 붙여 달라고 AI에게 요청하세요!',
        '브라우저 캐시를 삭제하면 `localStorage`가 비워질 수 있으므로 중요한 기록은 꼭 복사·CSV 백업 버튼을 두세요.'),
      mkTool('사내 데이터 연동 프로토타입', 'Streamlit (Python 오픈소스 무료)', ['파이썬 확장', '오픈소스 무료', '윈도우 실행 가능'],
        '7-1에서 짠 파이썬 엑셀 판정·그래프 코드에 파일 드래그 업로드 화면만 10줄로 씌워 팀원에게 보여줄 웹 시제품을 만듭니다.',
        '파이썬 터미널 실행이 어려운 동료에게 브라우저 버튼으로 7장 자동화 도구를 시연할 때',
        '로컬 PC(`localhost:8501`)에서 먼저 시연해 피드백을 받은 뒤 필요 시 사내 서버로 옮기세요.',
        '오픈소스 자체는 완전 무료이며 외부 전송 없이 내 PC 안에서 실행됩니다.'),
      mkTool('유료 · 사내 툴 전용 로우코드 빌더', 'Retool / Appsmith Business / Microsoft Power Apps', ['확장 후보', '기업 월 구독', 'IT 승인 환경'],
        '사내 DB·M365와 공식 연동되어 직원 로그인·권한 관리까지 포함된 팀 업무 툴을 드래그로 제작하는 기업용 플랫폼입니다.',
        '개인 프로토타입 검증이 끝나고 여러 부서가 정식 권한을 나눠 쓰는 사내 앱으로 승격할 때',
        'M365 도입 회사라면 Power Apps 라이선스가 이미 포함되어 있는지 IT 부서에 먼저 확인하세요.', 'paid')
    ],
    initialState: { idea: 'calc' },
    handlers: {
      setIdea: function (s, wiki, k) { s.idea = k; wiki.renderMain(); },
      copyPrompt: function (s, wiki) {
        var cur = TOOL_IDEAS_6_7[s.idea] || TOOL_IDEAS_6_7.calc;
        wiki.copyText(cur.prompt, '선택한 미니 툴 바로 시작 프롬프트가 복사되었습니다.');
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('6-7');
      var cur = TOOL_IDEAS_6_7[s.idea] || TOOL_IDEAS_6_7.calc;
      return buildUnitPage(u, wiki, {
        headline: '완벽한 전사 시스템을 기다리지 말고,<br/>내 반복 불편 1개만 해결하는 1시간짜리 "미니 툴(MVP)"부터 만드세요.',
        sub: '할인 계산기, 매장 오픈 점검표, 메뉴 검색기, 주간 보고서 양식처럼 로그인과 서버를 과감히 덜어낸(SKIP) 소규모 도구를 빠르게 만들어 써보는 프로토타이핑 원칙을 익힙니다.',
        heroRows: [
          { k: 'MVP(최소 기능 제품) 황금 비율', v: '핵심 기능 2개만 확실히 넣고(<strong>DO</strong>), 로그인·결제·자동 발송·외부 DB 연동은 1단계에서 과감히 뺍니다(<strong>SKIP</strong>).' },
          { k: '가장 안전한 데이터 저장 방식', v: '단일 HTML + 브라우저 <code>localStorage</code> + <strong>UTF-8 BOM(<code>\\uFEFF</code>) CSV 내보내기</strong> 조합이면 외부 서버 전송 없이 바로 실무 보조에 쓸 수 있습니다.' },
          { k: '1인 1주일 검증 → 팀 시연(7-7 연계)', v: '본인이 먼저 1주일 써보며 계산과 예외를 검수한 뒤, 실제 절감 시간을 측정해 팀에 공유하세요.' }
        ],
        terms: ['HTML', 'JavaScript', '로컬', '프롬프트'],
        diagTitle: '아이디어 1개가 1시간 만에 현장용 미니 툴로 완성되는 4단계',
        diagSub: '불편 포착 → DO/SKIP 범위 절단 → 단일 HTML 제작 → 1주일 실사용 검수 순으로 진행합니다.',
        svgNodes: [
          { top: '소재 발굴', mono: '주 3회 이상 반복', title: '1. 작은 불편 1개', sub: '계산·점검·양식 정리' },
          { top: '범위 자르기', mono: 'DO 2개 / SKIP 과감히', title: '2. MVP 범위 고정', sub: '로그인·DB 제외', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '1시간 제작', mono: '단일 HTML + CSV BOM', title: '3. 프로토타입 완성', sub: '오프라인 실행 확인' },
          { top: '현장 검증', mono: '1주일 직접 사용', title: '4. 검수 · 7-7 확장', sub: '절감 시간 실측' }
        ],
        cmpTitle: '거대한 시스템 발주 vs 1시간 미니 툴 프로토타이핑 비교',
        cmpHead: ['구분', '대형 사내 시스템 발주', '1시간 미니 툴 (MVP)'],
        cmpRows: [
          ['완성까지 기간', '기획·품의·개발 수개월', '핵심 기능만 추려 1~2시간 내 시안 완성'],
          ['수정 유연성', '요구사항 변경 시 추가 비용·지연', '내가 직접 써보며 불편한 버튼 바로 수정'],
          ['적합한 역할', '전사 결재·회계·고객 개인정보 관리', '개인·소팀 반복 계산·점검표·양식 보조']
        ],
        qas: [
          ['Q. 웹 도구에서 CSV로 내려받았는데 엑셀로 열면 한글이 다 깨져요!', '윈도우 엑셀은 UTF-8 파일 맨 앞에 <strong>BOM 표시(<code>\\uFEFF</code>)</strong>가 없으면 한글 인코딩을 오인식합니다. AI에게 "CSV 다운로드 Blob 맨 앞에 <code>\\uFEFF</code>를 붙여 줘"라고 한 줄만 지시하면 깔끔하게 해결됩니다.'],
          ['Q. 만든 HTML 미니 툴을 팀원들에게 바로 배포해도 되나요?', '먼저 <strong>본인이 1주일 써보며 계산 검산과 빈칸 예외를 확인</strong>하세요. 사내 공식 업무에 공유할 때는 회사 보안 규정(외부 통신 여부 · IT 승인)을 확인하고, 개인 학습 도구는 가상 데이터로 테스트하세요.']
        ],
        labDesc: '교육용 MVP 범위 설계기입니다. 카페·사무 실전 미니 툴 4종을 눌러 DO(넣을 기능) · SKIP(뺄 기능)과 바로 시작 프롬프트를 복사해 써 보세요.',
        summary: [
          '<strong>1시간 미니 툴(MVP)</strong>은 로그인·결제·DB를 과감히 빼고(SKIP) 반복 불편 1~2개(DO)에만 집중할 때 성공합니다.',
          '단일 HTML + <code>localStorage</code> + <strong>UTF-8 BOM(<code>\\uFEFF</code>) CSV 내보내기</strong> 조합이 가장 가볍고 안전합니다.',
          '본인이 1주일 써보며 검산과 예외를 확인한 뒤, 7-7처럼 실제 절감 시간을 재어 팀 확산을 검토하세요.'
        ],
        refs: [
          { name: 'MDN Window.localStorage 공식 문서', url: 'https://developer.mozilla.org/ko/docs/Web/API/Window/localStorage' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>실전 미니 툴 아이디어 4종</span><span style="color:var(--blue);">MVP SCOPE</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(TOOL_IDEAS_6_7).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.idea === k ? 'active' : '') + '" onclick="wikiAct(\'6-7\',\'setIdea\',\'' + k + '\')">' + wiki.esc(TOOL_IDEAS_6_7[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<pre class="code-pre" style="color:#30D158;">[DO · 1단계에 꼭 넣을 기능]\n' + wiki.esc(cur.doList) + '</pre>' +
              '<pre class="code-pre" style="color:#FF9F0A;">[SKIP · 1단계에서 과감히 뺄 기능]\n' + wiki.esc(cur.skipList) + '</pre>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>바로 시작 프롬프트</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'6-7\',\'copyPrompt\')">프롬프트 복사</button></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(cur.prompt) + '</pre>' +
              '<div class="tip-box"><strong>현장 팁:</strong> 먼저 위 프롬프트로 1단계가 정상 동작하는지 확인하고, Git 커밋을 1개 찍은 뒤 필요한 기능을 하나씩 추가하세요.</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 6-8: 유지보수와 기능 확장 체크리스트 (P1-28 N/5 충족, P2-1 대화 흔적 제거)
  // ===========================================================================
  var HEALTH_ITEMS_6_8 = [
    { key: 'gitBackup', label: '1. 수정 전 Git 커밋(백업) 1개 남기기', desc: '새 기능을 넣다 화면이 망가져도 1초 만에 직전 정상본으로 되돌릴 수 있습니다.' },
    { key: 'modular', label: '2. 파일이 커지면 역할별 모듈(.js)로 분리하기', desc: '한 파일이 너무 길어지면 AI 응답이 중간에 끊기거나 누락이 생기기 쉬우므로 1개 파일씩 작업합니다.' },
    { key: 'oneStep', label: '3. 한 번에 기능 1개씩만 요청 · 확인하기', desc: '여러 기능을 한꺼번에 고치면 어느 변경에서 오류가 났는지 추적이 어려워집니다.' },
    { key: 'cacheVer', label: '4. 배포 시 버전 파라미터(`?v=`)와 시크릿 창 검증', desc: '브라우저에 옛 스크립트가 섞여 보이지 않도록 버전 숫자를 올리고 F12 오류 0건을 확인합니다.' },
    { key: 'security', label: '5. 기밀 · API 키 · 모바일 375px 최종 점검', desc: '공개 저장소에 민감정보가 없는지, 모바일 화면에서 표·버튼이 깨지지 않는지 배포 전 확인합니다.' }
  ];

  function buildChecklistMd6_8(s) {
    var lines = ['# 웹앱 유지보수 · 배포 전 건강 체크리스트'];
    HEALTH_ITEMS_6_8.forEach(function (it) {
      lines.push((s[it.key] ? '- [x] ' : '- [ ] ') + it.label);
    });
    return lines.join('\n');
  }

  W.registerUnit('6-8', {
    analogy: {
      tag: '6-8 역할 비유 · 건물을 짓고 끝내지 않고 정기 점검과 수리 이력을 남기는 "건물 유지보수 대장"',
      text: '바이브 코딩 앱이 처음엔 잘 되다가 기능이 늘어나며 갑자기 무너지는 이유는 대개 ① 백업 없는 수정 ② 너무 거대해진 단일 파일 ③ 한 번에 너무 많은 변경 3가지 때문입니다. 5가지 유지보수 습관으로 앱을 오래 건강하게 키웁니다.'
    },
    videos: [
      { id: '6Z6Le3Xwqdg', title: '찐 개발자의 바이브 코딩은 다릅니다 - 클로드코드 바이브코딩 실전 워크플로우 모두 공개', ch: '김플립 - LLM 코딩 · 12분' }
    ],
    popups: [
      { step: '습관 1 · 작업 전 세이브', title: '수정 시작 전 `git commit` 1회', desc: '기능을 추가하기 전 "지금 상태가 정상"이라는 스냅샷을 찍어두면, AI 수정이 꼬였을 때 고민 없이 원복할 수 있습니다.', ex: '유지보수 대장: 수리 시작 전 현재 정상 상태를 사진으로 남겨 두는 기본 절차입니다.' },
      { step: '습관 2 · 작은 파일 유지', title: '한 파일이 너무 길어지기 전에 모듈 분리', desc: '수천 줄짜리 단일 파일을 AI에게 계속 수정시키면 출력 토큰 한도 때문에 코드가 중간에 끊기거나 일부 함수가 생략될 수 있습니다. 역할별 파일로 나누어 한 번에 1개 파일만 고치세요.', ex: '핵심 원칙: 고정 엔진(`index.html`) + 독립 데이터/기능 모듈(`units/*.js`) 구조가 관리에 매우 강합니다.' },
      { step: '습관 3 · 한 번에 하나씩', title: '기능 1개 추가 → 테스트 → 커밋 → 다음 기능', desc: '디자인 변경, 기능 추가, 버그 수정을 한 프롬프트에 몰아넣지 마세요. 1개씩 확인해야 문제가 생겨도 원인이 바로 보입니다.', ex: '실전 리듬: "이번에는 버튼 정렬만 고쳐 줘" → 확인 → 커밋 → "이제 복사 기능 추가해 줘."' },
      { step: '습관 4 · 회귀 테스트 & 캐시', title: '기존 기능 정상 확인 + 시크릿 창 + 모바일 375px', desc: '새 기능을 고치다 원래 잘 되던 기존 버튼이 깨지는 일(회귀 오류)이 흔합니다. 배포 전 핵심 버튼 3개, 시크릿 창, 모바일 폭, F12 콘솔 0에러를 꼭 확인하세요.', ex: '캐시 방지: `index.html`에서 JS를 부를 때 `?v=20261228` 숫자를 함께 올려 옛 파일 혼용을 막으세요.' }
    ],
    tools: [
      mkTool('버전 백업 · 되돌리기 표준', 'Git & GitHub Desktop', ['유지보수 1순위', '완전 무료', '윈도우 실행 가능'],
        '수정 전 커밋, 브랜치 실험, 변경 줄(Diff) 눈으로 검수, 실수 시 원클릭 되돌리기까지 유지보수의 모든 기반을 제공합니다.',
        '기능을 확장하면서 예전 정상 버전으로 안전하게 돌아갈 보험을 챙길 때',
        '매 기능 수정이 끝나고 F12 콘솔 0에러를 확인한 직후 "feat: 무엇 추가"처럼 짧은 메모로 커밋하세요.',
        '변경 줄(Diff)에서 내가 요청하지 않은 함수가 통째로 지워지지 않았는지 훑어보는 습관이 대형 사고를 막습니다.'),
      mkTool('변경 기록 문서', '`CHANGELOG.md` + `PRD.md`', ['문서화 추천', '완전 무료', '윈도우 실행 가능'],
        '날짜별로 무엇을 고쳤는지 3줄씩 적어 두면, 몇 주 뒤에 다시 열어 AI에게 수정을 부탁할 때도 맥락을 빠르게 전달할 수 있습니다.',
        '며칠·몇 주 간격으로 업무 도구를 조금씩 개선해 나갈 때',
        '프로젝트 폴더에 `CHANGELOG.md`를 만들고 "2026-12-28: 할인율 음수 경고 추가"처럼 짧게 기록하세요.',
        '새 채팅창에서 AI에게 `PRD.md`와 수정할 파일 1개만 보여주면 일관되게 확장할 수 있습니다.'),
      mkTool('자동 코드 검사 · 포맷터', 'Prettier / ESLint / Ruff (Python)', ['품질 자동화', '오픈소스 무료', '윈도우 실행 가능'],
        '들여쓰기, 사용하지 않는 변수, 문법 실수를 저장할 때마다 자동으로 잡아주는 정적 분석 도구입니다.',
        '파일이 여러 개로 늘어나면서 사소한 오타나 문법 실수를 사전에 막고 싶을 때',
        '웹 파일은 VS Code Prettier를, 파이썬 파일은 Ruff 확장을 설치해 저장 시 자동 점검을 켜두세요.',
        '자동 줄맞춤이 실패한다면 괄호나 태그가 안 닫혔다는 즉시 경보 역할을 합니다.')
    ],
    initialState: { gitBackup: true, modular: true, oneStep: true, cacheVer: false, security: false },
    handlers: {
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); },
      copyMd: function (s, wiki) { wiki.copyText(buildChecklistMd6_8(s), '유지보수 체크리스트 마크다운이 복사되었습니다.'); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('6-8');
      var cnt = HEALTH_ITEMS_6_8.filter(function (it) { return !!s[it.key]; }).length;
      var col = cnt === 5 ? 'var(--green)' : (cnt >= 3 ? 'var(--blue)' : 'var(--amber)');
      var md = buildChecklistMd6_8(s);
      return buildUnitPage(u, wiki, {
        headline: '바이브 코딩 앱이 커져도 무너지지 않는 비결은<br/>"커밋 백업 · 파일 분리 · 1개씩 수정 · 회귀 검증" 4박자입니다.',
        sub: '처음 만드는 것보다 중요한 것이 고장 내지 않고 오래 키우는 일입니다. 유지보수 5대 건강 체크리스트로 내가 만든 도구를 안전하게 확장하는 습관을 익힙니다.',
        heroRows: [
          { k: '왜 기능이 늘어날수록 앱이 잘 망가질까?', v: '한 파일이 너무 길어지거나, 백업 없이 여러 기능을 한꺼번에 수정시키면 AI가 일부 코드를 생략하거나 기존 기능을 건드리기 쉽기 때문입니다.' },
          { k: '가장 안전한 확장 리듬', v: '<strong>Git 커밋 → 파일 1개·기능 1개만 수정 → Diff 확인 → 시크릿 창·F12·모바일 375px 검증 → 커밋</strong> 순서로 반복하세요.' },
          { k: '배포 캐시 혼용 방지', v: '모듈 파일을 고쳐 올릴 때는 <code>index.html</code>의 스크립트 주소 뒤 <code>?v=날짜</code> 숫자를 함께 올려 방문자 브라우저에 옛 파일이 섞이지 않게 합니다.' }
        ],
        terms: ['Git', '커밋', '브랜치', 'HTML'],
        diagTitle: '앱이 커져도 건강하게 유지되는 4단계 유지보수 사이클',
        diagSub: '수정 전 백업과 수정 후 회귀 점검(기존 기능 정상 여부)을 습관화하면 앱 수명이 길어집니다.',
        svgNodes: [
          { top: '1. 수정 전 보험', mono: 'git commit (정상본)', title: '사전 백업', sub: '언제든 1초 원복 확보' },
          { top: '2. 범위 좁히기', mono: '파일 1개 · 기능 1개', title: '최소 단위 수정', sub: '긴 파일은 모듈 분리', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '3. Diff · 회귀 점검', mono: '기존 버튼 + F12 + 375px', title: '회귀 테스트', sub: '기존 정상 기능 확인' },
          { top: '4. 안전한 배포', mono: '?v=버전 갱신 · 시크릿창', title: '버전 배포 · 기록', sub: 'CHANGELOG 3줄 기록' }
        ],
        cmpTitle: '금방 망가지는 습관 vs 오래 가는 유지보수 습관',
        cmpHead: ['구분', '금방 무너지는 방식', '오래 가는 유지보수 방식'],
        cmpRows: [
          ['파일 크기', '단일 파일에 수천 줄을 계속 덧붙임', '공통 엔진 + 역할별 작은 모듈 파일로 분리'],
          ['수정 지시', '기능 4개를 한 프롬프트에 동시 요청', '기능 1개씩 수정 → 확인 → Git 커밋'],
          ['배포 확인', '내 브라우저 F5만 눌러보고 끝', '캐시 버전(`?v=`) 갱신 + 시크릿 창 + F12·375px 점검']
        ],
        qas: [
          ['Q. 코드를 고쳤는데 어제까지 잘 되던 다른 버튼이 갑자기 안 눌려요!', '대표적인 <strong>회귀 오류(Regression)</strong>입니다. Git 변경 줄(Diff)을 열어 이번에 의도치 않게 지워지거나 바뀐 줄이 없는지 확인하고, 원인이 바로 안 잡히면 직전 정상 커밋으로 되돌린 뒤 범위를 더 좁혀 다시 수정하세요.'],
          ['Q. 혼자 쓰는 작은 도구인데도 매번 Git 커밋과 체크리스트를 챙겨야 하나요?', '혼자 쓸수록 더 필요합니다! 몇 주 뒤에 다시 열어 고칠 때 백업이 없으면 잘 쓰던 도구 전체를 처음부터 다시 만들어야 하기 때문입니다. GitHub Desktop 클릭 2번이면 10초 안에 보험을 들 수 있습니다.']
        ],
        labDesc: '교육용 유지보수 점검기입니다. 5개 건강 습관 스위치를 체크해 보고, 내 프로젝트 폴더의 `CHECKLIST.md`에 붙여넣을 마크다운을 복사해 보세요.',
        summary: [
          '큰 수정을 시작하기 전 항상 <strong>Git 커밋 백업</strong>을 남기고, 파일이 커지면 <strong>역할별 작은 모듈</strong>로 나누세요.',
          '<strong>한 번에 기능 1개씩</strong> 수정하고 Diff(변경 줄)에서 의도치 않은 삭제가 없는지 눈으로 확인합니다.',
          '배포 전 <strong>캐시 버전(`?v=`) 갱신 · 시크릿 창 · F12 콘솔 0에러 · 모바일 375px · 기밀 0건</strong>을 최종 점검하세요.'
        ],
        refs: [
          { name: 'GitHub Desktop 공식 가이드', url: 'https://docs.github.com/ko/desktop' },
          { name: 'Ruff (파이썬 초고속 린터·포맷터)', url: 'https://docs.astral.sh/ruff/' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>유지보수 5대 건강 체크리스트</span><span style="color:' + col + ';">항목 충족 ' + cnt + ' / 5</span></div>' +
            '<div class="lab-body">' +
              HEALTH_ITEMS_6_8.map(function (it) {
                return '<label class="ios-toggle-row"><span><strong>' + wiki.esc(it.label) + '</strong><br/><span style="font-size:12px;color:var(--text-2);">' + wiki.esc(it.desc) + '</span></span><input type="checkbox" class="ios-switch" ' + (s[it.key] ? 'checked' : '') + ' onchange="wikiAct(\'6-8\',\'toggle\',\'' + it.key + '\')" /></label>';
              }).join('') +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>프로젝트용 CHECKLIST.md 미리보기</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'6-8\',\'copyMd\')">마크다운 복사</button></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(md) + '</pre>' +
              '<div class="tip-box"><strong>다음 단계:</strong> 이제 6장까지 익힌 도구와 안전 습관을 바탕으로 <strong>CHAPTER 07 실무·엔지니어링 AI 적용(7-1~7-8)</strong> 실습을 직접 완성해 보세요!</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });
})(window.WIKI);