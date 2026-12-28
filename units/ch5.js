/**
 * 나만의 IT·AI 백과사전 — CHAPTER 05 모듈 (units/ch5.js)
 * 포함 단원: 5-1 ~ 5-8 (개발 도구·환경·Git 전체 8개 단원 완전판)
 * 1·2차 검수 반영(2026-12 기준): P0-6, P0-13, P0-20, P0-23~24, P0-27~28, A-2, A-11, A-17, B-1, E-33, P1-20~23, P2-1, 8-C, GPT #4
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
              // P0-6: 1, 2, 3 번호가 정상 표시되도록 idx + 1 직접 조립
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
  // UNIT 5-1: VS Code 화면 구성과 필수 단축키 (P1-21, P1-22, P0-23, A-11, Claude 5-2)
  // ===========================================================================
  var SHORTCUTS_5_1 = {
    palette: {
      label: '1. 모든 기능 찾기 (명령 팔레트)',
      win: 'Ctrl + Shift + P',
      mac: 'Cmd + Shift + P',
      zone: '상단 중앙 명령창',
      effect: '메뉴 위치를 외울 필요 없이 "format", "theme", "python"처럼 검색어만 치면 VS Code의 모든 설정과 기능을 바로 실행합니다.',
      demo: '> Format Document (문서 줄맞춤)\n> Python: Select Interpreter (가상환경 선택)\n> Preferences: Color Theme (다크/라이트 전환)'
    },
    quickOpen: {
      label: '2. 파일 이름으로 빠른 이동',
      win: 'Ctrl + P',
      mac: 'Cmd + P',
      zone: '상단 파일 빠른 열기',
      effect: '왼쪽 폴더 트리를 마우스로 일일이 펼치지 않고 "make"나 "index"만 쳐서 원하는 파일을 바로 엽니다.',
      demo: '입력: practice\n  -> make_practice.py  [Enter로 즉시 열기]\n  -> run_all.py'
    },
    findAll: {
      label: '3. 폴더 전체 단어 찾기 · 바꾸기',
      win: 'Ctrl + Shift + F',
      mac: 'Cmd + Shift + F',
      zone: '왼쪽 검색(돋보기) 패널',
      effect: '열려 있는 파일 1개가 아니라 프로젝트 폴더 안의 모든 파일에서 에러 메시지나 메뉴코드를 한 번에 찾아줍니다.',
      demo: '검색: "M-101"\n  raw_data/menu.json (2건 일치)\n  run_all.py (1건 일치)'
    },
    multiCursor: {
      label: '4. 같은 단어 여러 줄 동시 수정',
      win: 'Ctrl + D (반복 누름)',
      mac: 'Cmd + D (반복 누름)',
      zone: '중앙 편집기 영역',
      effect: '고치고 싶은 단어를 선택한 뒤 Ctrl + D를 누를 때마다 아래쪽 같은 단어가 추가로 선택되어, 타이핑 한 번으로 여러 줄을 동시에 바꿉니다.',
      demo: '선택 1: price = 4500\n선택 2: price = 6500\n선택 3: price = 7000\n-> 한 번에 "menu_price"로 동시 치환 완료!'
    },
    terminal: {
      label: '5. 아래쪽 통합 터미널 열기 · 닫기',
      win: 'Ctrl + ` (물결표 키)',
      mac: 'Cmd + ` (또는 Ctrl + `)',
      zone: '하단 터미널 패널',
      effect: '별도 검은 창을 켜고 폴더 이동할 필요 없이, 지금 열려 있는 프로젝트 폴더 위치 그대로 터미널이 열려 python·git을 바로 실행합니다.',
      demo: 'PS D:\\cafe-auto> python make_practice.py\n연습 파일 준비 완료!'
    }
  };

  W.registerUnit('5-1', {
    analogy: {
      tag: '5-1 역할 비유 · 서랍장(탐색기) · 도면판(편집기) · 공구함(터미널) · 확장 툴(익스텐션)이 한 책상에 모인 "표준 공학 작업대"',
      text: '메모장으로도 코드는 열리지만, VS Code는 왼쪽에서 폴더 전체를 보고 중앙에서 문법 색상과 오류를 확인하며 아래 터미널에서 파이썬·Git을 바로 실행할 수 있는 표준 작업대입니다.'
    },
    videos: [
      { id: 'vesxpfOAOCw', title: 'VS Code 설치와 실행, 기본 사용방법, 익스텐션(확장 프로그램) 설치', ch: '프로그래머 김플 스튜디오 · 8분' },
      { id: '2mBbZG9vVtE', title: '코딩 필수 프로그램! 만능 코드 에디터 Visual Studio Code의 모든 것 (0:27 ~ 7:57)', ch: '파인데브 FINEDEV · 8분' },
      { id: 'EVxCdenPbFs', title: '비쥬얼 스튜디오 코드 필수 단축키 정리 (1:03 ~ 끝)', ch: '드림코딩 · 8분' }
    ],
    popups: [
      { step: '구역 1 · 왼쪽 서랍장', title: '활동 막대 & 탐색기 (`Ctrl + B`로 접기/펼치기)', desc: '항상 단일 파일 대신 <strong>[파일 → 폴더 열기]</strong>로 작업 폴더 전체를 여세요. 왼쪽 세로 아이콘으로 파일 탐색기, 전체 검색(`Ctrl+Shift+F`), Git 변경 내역, 확장 마켓을 전환합니다.', ex: '작업대 비유: 필요한 서류와 도구가 정리된 왼쪽 공구 서랍장입니다.' },
      { step: '구역 2 · 중앙 작업판', title: '편집기 탭 & 분할 보기', desc: '코드 색상을 구분해 주고 오타가 난 줄에 빨간 물결선을 표시합니다. 파일 탭을 오른쪽으로 끌어놓으면 두 파일을 좌우로 나란히 비교할 수 있습니다.', ex: '유용한 습관: 긴 줄이 오른쪽으로 넘칠 때는 `Alt + Z`로 자동 줄바꿈을 켜고, 저장은 `Ctrl + S`를 생활화하세요.' },
      { step: '구역 3 · 하단 터미널', title: '통합 터미널 (`Ctrl + ` `)', desc: '현재 열려 있는 작업 폴더 위치 그대로 PowerShell이나 Git Bash가 열립니다. 7장의 `python`, `pip`, `git` 명령을 모두 이 창에서 바로 실행합니다.', ex: '주의: 파일 1개만 열면 터미널이 엉뚱한 경로에서 열릴 수 있으니 반드시 폴더 전체를 여세요.' },
      { step: '구역 4 · 확장 & 상태바', title: '처음에는 확장 3개만 · 하단 상태바 확인', desc: '오른쪽 아래 상태바에서 현재 파이썬 가상환경(`.venv`)과 문자 인코딩(`UTF-8`)을 한눈에 확인합니다. 확장은 처음에 <strong>Korean Language Pack · Python · Rainbow CSV</strong> 3개만 먼저 까세요.', ex: '가짜 확장 주의: 확장 설치 전 ① 공식 제작사 ② 최근 업데이트 ③ 회사 허용 여부를 꼭 확인하세요.' }
    ],
    tools: [
      mkTool('전 세계 표준 코드 편집기', 'Visual Studio Code (VS Code)', ['입문 1순위', '완전 무료', '윈도우 실행 가능'],
        '마이크로소프트가 무료로 제공하는 표준 코드 편집기입니다. 7장 파이썬 실습, 웹앱, Git 관리, 로컬 AI 확장까지 한곳에서 다룹니다. (로컬 실행)',
        '7장 파이썬 자동화 스크립트 작성, HTML/JS 편집, CSV 확인의 기본 작업대로 사용할 때',
        'code.visualstudio.com에서 설치 후 항상 [파일 → 폴더 열기]로 빈 작업 폴더를 열어 시작하세요.',
        '오른쪽 아래 상태바에서 Python 가상환경(`.venv`)과 인코딩(`UTF-8`)이 제대로 잡혔는지 보는 습관이 중요합니다.'),
      mkTool('필수 입문 확장 — 처음에는 딱 3개만!', 'Korean Language Pack · Python · Rainbow CSV', ['필수 확장 3선', '완전 무료', '윈도우 실행 가능'],
        'VS Code를 깔고 처음부터 많이 설치할 필요 없습니다. ① **Korean Language Pack**(한글 메뉴) ② **Python**(7장 실습 실행·가상환경) ③ **Rainbow CSV**(CSV 열 색상 구분) 3개만 먼저 설치하세요! (전체 추천 확장 12선은 4-3 참고)',
        'VS Code를 처음 설치하고 7-1 파이썬·CSV 실습을 막힘 없이 시작할 때',
        '왼쪽 네모 4개 아이콘(`Ctrl + Shift + X`)에서 3개만 검색해 설치하고, 설치 전 ① 공식 제작사 ② 최근 업데이트 ③ 회사 허용 여부 3가지를 꼭 확인하세요.',
        '추가로 웹 미리보기가 필요할 때 Live Server, 코드 줄맞춤에 Prettier, 오류 표시에 Error Lens를 하나씩 더해 쓰세요.'),
      mkTool('VS Code AI 확장', 'Cline (오픈소스) / Google Antigravity 확장', ['AI 보조', '무료·주간 한도', '윈도우 실행 가능'],
        'Cline은 무료 오픈소스 확장으로 로컬 Ollama나 보유한 API 키를 연결해 씁니다. (※ 개인용 Gemini Code Assist는 2026-06-18 중단 → **Google Antigravity** 제품군 개인 무료 주간 한도로 이전 안내됨)',
        '기존 VS Code 화면을 유지하면서 코드 설명과 오류 수정을 AI에게 보조받고 싶을 때',
        '기밀 폴더에서는 외부 통신 확장 대신 로컬 Ollama를 연결한 Cline을 우선 검토하세요.',
        '에러 줄을 드래그해 원인을 먼저 설명받고, 파일 수정은 변경 줄(Diff)을 확인한 뒤 승인하세요.', 'mix'),
      mkTool('설치 없는 웹 브라우저 편집기', '`github.dev` (GitHub에서 `.` 키) & `vscode.dev`', ['설치 불필요', '완전 무료', '웹 실행'],
        'GitHub 저장소 페이지에서 마침표(`.`) 키를 누르면 열리는 것이 **`github.dev`**이고, 브라우저에서 내 PC 로컬 폴더나 저장소를 직접 열어 편집하는 주소가 **`vscode.dev`**입니다.',
        '프로그램 설치가 제한된 자리에서 GitHub 저장소 파일 오타를 급히 고쳐 커밋해야 할 때',
        'GitHub 저장소에서 `.` 키를 눌러 `github.dev`를 열거나, `vscode.dev`에 접속해 로컬 폴더를 열어보세요.',
        '웹 버전은 로컬 터미널(파이썬 실행)이 없으므로 빠른 텍스트·HTML·마크다운 수정 및 커밋 용도로 적합합니다.'),
      mkTool('유료 · AI 네이티브 코드 편집기', 'Cursor Pro / Devin Desktop(구 Windsurf)', ['확장 후보', '월 구독', '윈도우 실행 가능'],
        'VS Code를 기반으로 만들어 화면과 단축키가 거의 같으면서 여러 파일을 함께 다루는 AI 에이전트가 통합된 편집기입니다. (※ Windsurf는 2026-06-02 **Devin Desktop**으로 명칭 변경 · 외부 통신)',
        '단축키와 확장 생태계는 VS Code 그대로 유지하면서 본격적인 AI 중심 웹앱·자동화 개발을 할 때',
        '최초 실행 시 VS Code 설정 가져오기 기능으로 기존 단축키와 테마를 쉽게 옮길 수 있습니다.', 'paid'),
      mkTool('유료 · VS Code 통합 AI 비서', 'GitHub Copilot Pro', ['확장 후보', '월 구독 · 크레딧', '윈도우 실행 가능'],
        'VS Code에 깊게 통합된 대표 AI 코딩 비서입니다. 월 $10 수준이지만 2026-06부터 모델·기능별 사용량(AI 크레딧) 기반 과금이 적용되므로 공식 요금표를 확인하세요.',
        'VS Code 순정 환경에서 안정적인 AI 코딩 보조를 꾸준히 쓰고 싶을 때',
        '먼저 무료 티어로 자동완성과 채팅 흐름을 체험해 본 뒤 사용량에 맞춰 플랜을 고르세요.', 'paid')
    ],
    initialState: { os: 'win', sc: 'palette' },
    handlers: {
      setOs: function (s, wiki, o) { s.os = o; wiki.renderMain(); },
      setSc: function (s, wiki, k) { s.sc = k; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('5-1');
      var cur = SHORTCUTS_5_1[s.sc] || SHORTCUTS_5_1.palette;
      var combo = s.os === 'win' ? cur.win : cur.mac;
      return buildUnitPage(u, wiki, {
        headline: 'VS Code는 단순 메모장이 아니라<br/>파일 탐색 · 코드 편집 · 터미널 · 확장이 합쳐진 표준 작업대입니다.',
        sub: '화면이 복잡해 보여 겁먹기 쉽지만 실제로는 4개 구역과 필수 단축키 5개, 처음 설치할 확장 3개만 알면 충분합니다. 7장 파이썬 실습의 모든 코드 작성과 실행이 이 화면에서 이루어집니다.',
        heroRows: [
          { k: '가장 중요한 첫 습관', v: '파일 1개만 열지 말고 항상 <strong>[파일 → 폴더 열기]</strong>로 프로젝트 폴더 전체를 열어야 검색·터미널·가상환경·Git이 제대로 동작합니다.' },
          { k: '필수 단축키 5개 (본문·체험실 통일)', v: '<strong>Ctrl+Shift+P</strong>(명령 팔레트) · <strong>Ctrl+P</strong>(파일 열기) · <strong>Ctrl+Shift+F</strong>(전체 검색) · <strong>Ctrl+D</strong>(동시 수정) · <strong>Ctrl+`</strong>(터미널)' },
          { k: '처음 설치할 확장 3개 & 호환성', v: '<strong>Korean Language Pack · Python · Rainbow CSV</strong> 3개만 먼저 까세요(전체 12선은 4-3). Cursor · <strong>Devin Desktop(구 Windsurf)</strong>도 VS Code 기반이라 단축키가 그대로 통합니다.' }
        ],
        terms: ['HTML', '터미널', 'Git', '가상환경'],
        diagTitle: 'VS Code 화면을 이루는 4대 핵심 구역',
        diagSub: '파일 열기 → 코드 수정 → 터미널 실행 → 확장 기능 장착이 한 창 안에서 이어집니다.',
        svgNodes: [
          { top: '왼쪽 서랍장', mono: 'Ctrl + B 토글', title: '1. 탐색기 · 검색', sub: '폴더 구조 · Git · 확장' },
          { top: '중앙 작업판', mono: 'Ctrl + P / Ctrl + D', title: '2. 코드 편집기', sub: '문법 색상 · 동시 수정' },
          { top: '하단 공구함', mono: 'Ctrl + ` (물결표)', title: '3. 통합 터미널', sub: 'Python · Git 바로 실행', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '확장 · 상태바', mono: 'Ctrl + Shift + X', title: '4. 확장 · 환경 선택', sub: 'Python · Rainbow CSV · UTF-8' }
        ],
        cmpTitle: '일반 메모장 vs VS Code vs AI IDE 비교',
        cmpHead: ['도구', '핵심 특징', '가장 잘 맞는 상황'],
        cmpRows: [
          ['메모장 / Notepad++', '가볍고 빠른 열림 · 단순 텍스트', '대용량 키오스크·업무 로그 빠르게 훑어보기'],
          ['VS Code', '안정적 · 전 세계 표준 무료 편집기', '7장 파이썬 실습, 웹앱, Git, 무료 확장'],
          ['Cursor / Devin Desktop(구 Windsurf)', 'VS Code 화면 + 다중 파일 AI 에이전트', '자연어로 여러 파일을 함께 수정하는 바이브 코딩']
        ],
        qas: [
          ['Q. 한글이 깨져 보이거나 줄바꿈이 이상하게 저장돼요!', 'VS Code 오른쪽 맨 아래 상태바에서 인코딩이 <strong>UTF-8</strong>인지 확인하세요. 옛 윈도우 파일(EUC-KR/CP949)이 깨져 보이면 상태바 인코딩 글자를 눌러 "인코딩하여 다시 열기 → EUC-KR"로 바꿀 수 있습니다.'],
          ['Q. 코드 줄이 너무 길어서 오른쪽으로 끝없이 스크롤해야 해요.', '<strong>Alt + Z</strong> (Mac: Option + Z)를 한 번 눌러보세요! 자동 줄바꿈(Word Wrap)이 켜져 화면 너비에 맞게 깔끔하게 접혀 보입니다.']
        ],
        labDesc: '교육용 단축키 연습기입니다. 운영체제(Windows / Mac)와 본문에서 정리한 필수 단축키 5개를 눌러 반응 구역과 실제 동작 예시를 확인해 보세요.',
        summary: [
          'VS Code는 항상 단일 파일이 아닌 <strong>작업 폴더 전체 열기(Open Folder)</strong>로 시작하고, 확장은 <strong>Korean Language Pack · Python · Rainbow CSV</strong> 3개만 먼저 까세요.',
          '필수 단축키 5개: <strong>Ctrl+Shift+P · Ctrl+P · Ctrl+Shift+F · Ctrl+D · Ctrl+`</strong> (보너스: <code>Alt+Z</code> 자동 줄바꿈).',
          'VS Code 화면과 단축키는 <strong>Cursor · Devin Desktop(구 Windsurf)</strong> 등 최신 AI 편집기와 대부분 호환되어 한 번 익히면 오래 씁니다.'
        ],
        refs: [
          { name: 'VS Code 공식 문서', url: 'https://code.visualstudio.com/docs' },
          { name: 'GitHub.dev 웹 편집기 안내', url: 'https://docs.github.com/en/codespaces/the-githubdev-web-based-editor' },
          { name: 'Google 개인용 Gemini Code Assist 중단 안내', url: 'https://developers.google.com/gemini-code-assist/docs/deprecations/code-assist-individuals' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>OS &amp; 필수 단축키 5선 선택</span><div class="btn-row">' +
              '<button type="button" class="pill-btn ' + (s.os === 'win' ? 'primary' : '') + '" style="padding:3px 10px;font-size:11.5px;" onclick="wikiAct(\'5-1\',\'setOs\',\'win\')">Windows</button>' +
              '<button type="button" class="pill-btn ' + (s.os === 'mac' ? 'primary' : '') + '" style="padding:3px 10px;font-size:11.5px;" onclick="wikiAct(\'5-1\',\'setOs\',\'mac\')">Mac</button>' +
            '</div></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(SHORTCUTS_5_1).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.sc === k ? 'active' : '') + '" onclick="wikiAct(\'5-1\',\'setSc\',\'' + k + '\')">' + wiki.esc(SHORTCUTS_5_1[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="tip-box"><strong>반응 구역:</strong> ' + wiki.esc(cur.zone) + '<br/>' + wiki.esc(cur.effect) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>단축키 &amp; 화면 동작 시뮬레이션</span><span style="color:var(--green);">SHORTCUT</span></div>' +
            '<div class="lab-body">' +
              '<div style="padding:16px;border-radius:14px;background:var(--blue-soft);text-align:center;font-family:var(--font-mono);font-size:20px;font-weight:700;color:var(--blue);">' + wiki.esc(combo) + '</div>' +
              '<pre class="code-pre">' + wiki.esc(cur.demo) + '</pre>' +
              '<div class="tip-box"><strong>보너스 단축키:</strong> 긴 줄 자동 줄바꿈은 <code>Alt + Z</code>, 문서 자동 줄맞춤은 <code>Shift + Alt + F</code>!</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 5-2: 터미널·명령줄(CLI) 두려움 없애기 (P0-20 Alt+Shift+D, P0-24, P1-20, B-1 Claude Code 유료 분리)
  // ===========================================================================
  var CLI_CMDS_5_2 = {
    pwd: {
      label: '1. pwd (현재 위치)',
      cmd: 'pwd',
      out: 'D:\\cafe-auto\n# 현재 내 터미널이 서 있는 작업 폴더 위치입니다.'
    },
    ls: {
      label: '2. ls (폴더 목록)',
      cmd: 'ls',
      out: 'make_practice.py    raw_data/    run_all.py\n# (CMD에서는 dir, PowerShell·Mac·Linux에서는 ls 사용)'
    },
    cd: {
      label: '3. cd (폴더 이동)',
      cmd: 'cd raw_data\n# 상위 폴더로 한 칸 나가기: cd ..',
      out: 'PS D:\\cafe-auto\\raw_data> ls\n강남점_매출.xlsx  판교점_매출.xlsx  홍대점_매출.xlsx'
    },
    mkdir: {
      label: '4. mkdir (새 폴더)',
      cmd: 'mkdir output',
      out: '디렉터리 생성 완료: D:\\cafe-auto\\output'
    },
    clear: {
      label: '5. clear (화면 비우기)',
      cmd: 'clear',
      out: '# 터미널 화면을 깨끗하게 정리했습니다. (CMD에서는 cls)'
    },
    stop: {
      label: '[생존 키] Ctrl + C (중단)',
      cmd: '^C  (키보드 Ctrl + C 입력)',
      out: '[중단됨] 실행 중이던 서버나 스크립트를 안전하게 종료했습니다!'
    }
  };

  W.registerUnit('5-2', {
    analogy: {
      tag: '5-2 역할 비유 · 마우스로 폴더를 여러 번 클릭하는 대신 "짧은 문자 명령 한 줄"로 지시하는 직통 무전기',
      text: '검은 터미널 화면이 낯설어 보이지만 사실은 윈도우 파일 탐색기와 똑같은 일을 키보드로 하는 창입니다. 필수 명령어 5개(`pwd`, `ls`, `cd`, `mkdir`, `clear`)와 생존 키 3개(`Tab`, `↑`, `Ctrl+C`)만 알면 7장 실습을 무리 없이 따라 할 수 있습니다.'
    },
    videos: [
      { id: 'JSKXM2KPui4', title: '터미널 명령어 입문 가이드 - Windows 편 (PowerShell 기초)', ch: '딥스푼 · 20분' },
      { id: 'uNF7FmYbzoc', title: '검정 화면이 무서웠다면? 터미널 1분 핵심 정리', ch: '짐코딩 · 2분' },
      { id: 'gzv9drky9e8', title: 'AI 도구 제대로 쓰려면 꼭 알아야 하는 터미널 · CLI 정리', ch: '편집자P · 13분' }
    ],
    popups: [
      { step: 'GUI vs CLI', title: '마우스(GUI) vs 글자 명령(CLI)', desc: '탐색기 아이콘을 더블 클릭하는 게 GUI(그래픽), `cd raw_data`처럼 글자로 명령하는 게 CLI(Command Line Interface)입니다. 파이썬·Git·Ollama·도커는 CLI에서 가장 일관되게 실행됩니다.', ex: '비유: 메뉴를 여러 번 누르는 대신 한 문장으로 정확히 주문하는 방식입니다.' },
      { step: '필수 명령어 5개 (통일)', title: 'pwd · ls · cd · mkdir · clear', desc: '현재 위치(`pwd`), 목록 보기(`ls`), 폴더 이동(`cd 폴더명` / `cd ..`), 새 폴더 만들기(`mkdir`), 화면 정리(`clear`) — 딱 이 5개만 익히면 일상 터미널 작업의 상당 부분이 해결됩니다.', ex: '탐색기 대조: `ls` = 폴더 안 보기, `cd ..` = 위 폴더로 나가기 버튼과 같습니다.' },
      { step: '생존 키 3개 (통일)', title: 'Tab(자동완성) · ↑(이전 명령) · Ctrl + C(중단)', desc: '폴더 이름을 끝까지 치지 말고 앞 2글자만 치고 `Tab` 키를 누르면 자동완성됩니다. `↑` 화살표로 방금 친 명령을 불러오고, 멈추고 싶을 땐 `Ctrl + C`로 안전 종료합니다.', ex: '운전 비유: `Tab`은 자동완성, `↑`은 재실행, `Ctrl + C`는 언제든 밟을 수 있는 브레이크입니다.' },
      { step: '윈도우 3형제 구분', title: 'CMD vs PowerShell vs Git Bash', desc: '윈도우에는 옛날 `CMD`, 현대 표준 `PowerShell`, 리눅스 명령어가 거의 동일하게 통하는 `Git Bash` 3종이 있습니다. 초보자는 PowerShell이나 Git Bash를 추천합니다.', ex: '주의점: PowerShell에서 가상환경 스크립트 실행 권한 오류가 나면 `Set-ExecutionPolicy RemoteSigned -Scope CurrentUser`로 허용할 수 있습니다.' }
    ],
    tools: [
      mkTool('윈도우 공식 차세대 터미널', 'Windows Terminal (윈도우 11 기본)', ['입문 1순위', '기본 내장', '윈도우 실행 가능'],
        '여러 탭으로 PowerShell·CMD·Git Bash·WSL 리눅스를 깔끔한 폰트로 한 번에 열어 쓰는 마이크로소프트 공식 터미널입니다. (로컬 실행)',
        '윈도우에서 로컬 AI 서버와 파이썬 실행 창을 깔끔하게 탭으로 관리하고 싶을 때',
        '윈도우 시작 메뉴에서 "터미널" 또는 "Terminal"을 검색해 실행하고 상단 `+` 옆 화살표로 원하는 셸을 골라 보세요.',
        '화면 분할 단축키는 `Alt + Shift + D`(자동 분할), `Alt + Shift + +`(세로 분할)입니다. (※ `Ctrl + Shift + D`는 탭 복제 단축키!)'),
      mkTool('리눅스·Mac 명령어 호환 셸', 'Git Bash (Git 설치 시 자동 포함)', ['호환성 추천', '완전 무료', '윈도우 실행 가능'],
        '개발 가이드 상당수가 Mac/Linux 기준(`ls`, `cat`, `grep`)으로 적혀 있습니다. Git Bash를 쓰면 윈도우에서도 거의 동일한 명령어를 사용할 수 있습니다.',
        '강의 영상의 리눅스·맥 터미널 명령어를 윈도우 PC에서 따라 치고 싶을 때',
        'git-scm.com에서 Git을 설치하면 함께 설치되며, 폴더 우클릭 → "Open Git Bash here"로 열립니다.',
        'VS Code 통합 터미널 오른쪽 `+` 옆 화살표에서도 Git Bash를 선택할 수 있습니다.'),
      mkTool('AI 명령어 추천 터미널', 'Warp Terminal (무료 플랜)', ['AI 터미널', '무료 플랜', '윈도우 실행 가능'],
        '명령어를 블록 단위로 깔끔하게 보여주고, 오류 문장을 클릭해 AI 설명을 보거나 자연어로 터미널 명령어를 물어볼 수 있습니다. (AI 기능은 외부 통신)',
        '명령어 오타가 자주 나거나 출력이 길어 구분이 안 될 때 시각적으로 편한 터미널을 쓰고 싶을 때',
        '기밀 출력이 많은 회사 PC에서는 기본 Windows Terminal을 쓰고, 개인 학습 PC에서 체험해 보세요.',
        'AI가 제안한 명령어는 실행 전 반드시 `rm`·`del` 같은 삭제 명령이 없는지 확인하세요.', 'mix'),
      mkTool('터미널 코딩 에이전트 (구글)', 'Google Antigravity CLI (구 Gemini CLI 이전)', ['CLI 에이전트', '개인 무료(주간 한도)', '윈도우 실행 가능'],
        '터미널에서 대화하면 AI가 파일 검색·수정·명령 실행을 단계별로 돕습니다. (※ 개인용 Gemini CLI는 2026-06-18 요청 처리 중단 → **Google Antigravity CLI**로 이전 안내, 개인 무료 주간 한도 적용)',
        '터미널 기본 개념(`cd`, `Ctrl + C`)을 익힌 뒤 비기밀 연습 폴더에서 CLI 에이전트를 체험해 볼 때',
        '실행 전 AI가 제안한 명령어 중 삭제(`rm`, `del`)나 외부 전송 명령이 없는지 반드시 눈으로 확인 후 승인하세요.',
        '기밀 폴더에서는 외부 클라우드 CLI 대신 로컬 Ollama와 연결된 도구를 우선 검토하세요.', 'mix'),
      mkTool('유료 · 터미널 AI 코딩 에이전트', 'Claude Code (유료 구독 또는 API 요금 필요)', ['확장 후보', '유료 구독·API', '윈도우 실행 가능'],
        '터미널에서 프로젝트 폴더를 통째로 이해하고 코드 수정·테스트·서브에이전트 검수(4-5)까지 수행하는 Anthropic의 CLI 에이전트입니다. (외부 클라우드 통신 · 유료 구독 또는 API 과금 필요)',
        '비기밀 코드 프로젝트에서 반복적인 다중 파일 수정과 디버깅을 터미널에서 자동화할 때',
        '삭제·외부 전송 명령은 승인 모드를 유지하고, 사내 기밀 문서 폴더에서는 사용하지 마세요.', 'paid'),
      mkTool('유료 · 팀 공유 AI 터미널 · 원격 SSH', 'Warp Pro / Termius Pro / MobaXterm Pro', ['확장 후보', '원격 서버 관리', '윈도우 실행 가능'],
        '여러 대의 사내 리눅스 GPU 서버에 SSH·SFTP로 접속해 관리할 때 유용한 원격 관리 도구입니다.',
        '사내 온프레미스 리눅스 서버로 파일 전송과 터미널 관리를 자주 해야 할 때',
        '개인 학습·로컬 작업은 기본 Windows Terminal(무료)만으로 충분합니다.', 'paid')
    ],
    initialState: { history: ['PS D:\\cafe-auto> # 필수 명령어 5개와 생존 키(Ctrl+C)를 눌러 연습해 보세요!'], lastKey: 'pwd' },
    handlers: {
      runCmd: function (s, wiki, k) {
        var c = CLI_CMDS_5_2[k];
        if (!c) return;
        s.lastKey = k;
        if (k === 'clear') {
          s.history = ['PS D:\\cafe-auto> clear', c.out];
        } else {
          s.history = s.history.concat(['\nPS D:\\cafe-auto> ' + c.cmd, c.out]);
          if (s.history.length > 14) s.history = s.history.slice(-14);
        }
        wiki.renderMain();
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('5-2');
      return buildUnitPage(u, wiki, {
        headline: '검은 터미널 화면은 해커 전용이 아닙니다 —<br/>파일 탐색기를 글자로 조종하는 "명령어 5개 + 생존 키 3개" 창구입니다.',
        sub: '파이썬, Git, Ollama, 도커까지 7장 실습의 대부분이 터미널 한 줄 명령으로 시작됩니다. 필수 명령어 5개와 생존 키 3개만 통일해 익혀 두면 두려움이 사라집니다.',
        heroRows: [
          { k: '필수 명령어 5개 (전체 통일)', v: '<code>pwd</code>(현재 위치) · <code>ls</code>(목록 보기) · <code>cd</code>(폴더 이동 / <code>cd ..</code>) · <code>mkdir</code>(새 폴더) · <code>clear</code>(화면 비우기)' },
          { k: '필수 생존 키 3개', v: '<strong>Tab</strong>(폴더·파일 이름 자동완성) · <strong>위 화살표 ↑</strong>(이전 명령 재호출) · <strong>Ctrl + C</strong>(실행 즉시 중단)' },
          { k: 'Windows Terminal 분할 팁', v: 'Windows Terminal에서 화면을 나누려면 <code>Alt + Shift + D</code>(자동 분할) 또는 <code>Alt + Shift + +</code>(세로 분할)을 누르세요.' }
        ],
        terms: ['터미널', '로컬', '가상환경', 'Git'],
        diagTitle: '윈도우 파일 탐색기(마우스) ↔ 터미널 명령어(CLI) 1:1 번역표',
        diagSub: '터미널은 새로운 개념이 아니라 우리가 매일 쓰던 파일 탐색기 동작을 짧은 약자로 적은 창입니다.',
        svgNodes: [
          { top: '현재 주소 보기', mono: 'pwd', title: '1. 내 위치 확인', sub: '지금 어느 폴더인지 출력' },
          { top: '폴더 내용 보기', mono: 'ls (또는 dir)', title: '2. 목록 · 폴더 생성', sub: 'ls(목록) · mkdir(생성)' },
          { top: '폴더 열기 / 뒤로', mono: 'cd 폴더 / cd ..', title: '3. 폴더 이동', sub: 'Tab 키로 이름 자동완성', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '정리 · 긴급정지', mono: 'clear / Ctrl+C', title: '4. 정리 · 안전 중단', sub: '↑ 재호출 · Ctrl+C 정지' }
        ],
        cmpTitle: '윈도우 터미널 3종 (CMD · PowerShell · Git Bash) 구분',
        cmpHead: ['종류', '특징', '초보자 추천 용도'],
        cmpRows: [
          ['CMD (명령 프롬프트)', '옛날 윈도우 기본 (`dir`, `cls`)', '간단한 `ping`, `nslookup`, `ipconfig` 확인'],
          ['PowerShell', '윈도우 11 기본 표준 (`ls`, `clear` 지원)', 'VS Code 기본 터미널, 파이썬·Ollama·도커 실행'],
          ['Git Bash', 'Mac/Linux 명령어와 거의 동일하게 동작', '리눅스·맥 기준 명령어 가이드를 따라 할 때']
        ],
        qas: [
          ['Q. 명령어를 치다 실수해서 내 윈도우 중요 파일이 날아가면 어떡하죠?', '<code>pwd</code>, <code>ls</code>, <code>cd</code>, <code>clear</code> 같은 조회·이동 명령은 파일을 건드리지 않아 안전합니다. 삭제 명령(<code>rm</code>, <code>del</code>)을 칠 때만 반드시 먼저 <code>pwd</code>로 현재 폴더가 맞는지 확인하세요.'],
          ['Q. PowerShell에서 가상환경을 켜려는데 "이 시스템에서 스크립트를 실행할 수 없습니다" 오류가 떠요!', '윈도우 기본 스크립트 실행 제한 때문입니다. PowerShell에 <code>Set-ExecutionPolicy RemoteSigned -Scope CurrentUser</code>를 한 번 입력해 허용하면 해결됩니다.']
        ],
        labDesc: '교육용 가상 PowerShell 연습기입니다. 필수 명령어 5개(`pwd`, `ls`, `cd`, `mkdir`, `clear`)와 생존 키(`Ctrl + C`) 버튼을 눌러 결과를 확인해 보세요.',
        summary: [
          '필수 명령어 5개만 기억하세요: <strong>pwd · ls · cd · mkdir · clear</strong>.',
          '필수 생존 키 3개: <strong>Tab(자동완성) · ↑(이전 명령 재호출) · Ctrl + C(실행 중단)</strong>.',
          'Windows Terminal 화면 분할은 <strong>`Alt + Shift + D`</strong>(자동) 또는 <strong>`Alt + Shift + +`</strong>(세로)입니다.'
        ],
        refs: [
          { name: 'Windows Terminal 화면 분할 공식 문서', url: 'https://learn.microsoft.com/en-us/windows/terminal/panes' },
          { name: 'Windows Terminal 새 탭 단축키 문서', url: 'https://learn.microsoft.com/en-us/windows/terminal/tutorials/new-tab-same-directory' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>필수 명령어 5개 + 생존 키 연습</span><span style="color:var(--blue);">5 CMDS + KEYS</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(CLI_CMDS_5_2).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.lastKey === k ? 'active' : '') + '" onclick="wikiAct(\'5-2\',\'runCmd\',\'' + k + '\')">' + wiki.esc(CLI_CMDS_5_2[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="tip-box"><strong>폴더 이동 꿀팁:</strong> 긴 경로를 치기 귀찮을 때는 <code>cd </code>(띄어쓰기 1칸)를 친 뒤 윈도우 탐색기에서 폴더를 터미널로 <strong>드래그 앤 드롭</strong>하면 경로가 자동 입력됩니다!</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span><span class="mac-dots"><span style="background:#FF5F57"></span><span style="background:#FEBC2E"></span><span style="background:#28C840"></span></span>가상 PowerShell 터미널</span><span style="color:var(--green);">SIMULATION</span></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre" style="min-height:200px;">' + wiki.esc(s.history.join('\n')) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 5-3: Python 설치와 가상환경(venv) (A-17 py install 3.13 / py -V:3.13, B-1 PyCharm mix)
  // ===========================================================================
  function buildVenvCmds5_3(tool) {
    if (tool === 'uv') {
      return '# 차세대 초고속 파이썬 관리자 uv\n# 1) 프로젝트 + 가상환경 생성 (안정 버전 3.13 지정 가능)\nuv init --python 3.13 cafe_excel_tool\ncd cafe_excel_tool\n\n# 2) 패키지 설치 (가상환경 자동 활성화·기록)\nuv add pandas openpyxl pillow matplotlib\n\n# 3) 실행\nuv run make_practice.py';
    }
    return '# 파이썬 공식 install manager + 내장 venv (윈도우 PowerShell 기준)\n# 0) 호환성이 안정적인 Python 3.13 설치 및 확인\npy install 3.13\npy -V:3.13 --version\n\n# 1) 현재 폴더에 3.13 버전 독립 상자(.venv) 만들기\npy -V:3.13 -m venv .venv\n\n# 2) 상자 안으로 들어가기 (활성화)\n.\\.venv\\Scripts\\Activate.ps1\n# -> 프롬프트 앞에 (.venv)가 뜨면 성공!\n\n# 3) 필요한 도구 설치 및 실행\npython -m pip install pandas openpyxl pillow matplotlib\npython make_practice.py';
  }

  W.registerUnit('5-3', {
    analogy: {
      tag: '5-3 역할 비유 · 프로젝트마다 버전이 섞이지 않게 따로 쓰는 "투명 전용 공구함(venv)"',
      text: '매출 분석 프로젝트는 구형 부품(v1.5)이 필요하고, 새 AI 프로젝트는 신형 부품(v2.2)이 필요합니다. PC 공용 서랍에 다 섞어 깔면 한쪽이 고장 나므로, 프로젝트 폴더마다 독립 공구함(venv)을 만들어 쓰는 것이 정석입니다.'
    },
    videos: [
      { id: 'o31RQ5KYlOM', title: '초보자를 위한 파이썬 가상환경(venv) 완벽 가이드: 왜 써야 하고 어떻게 쓰나 (0:00 ~ 7:32)', ch: '라이프업AI · 14분' },
      { id: '3NGASAWOmfE', title: "파이썬 개발 환경설정, 차세대 도구 'uv'로 깔끔하게 관리하기", ch: '원투코딩 · 17분' }
    ],
    popups: [
      { step: '윈도우 설치 2가지 경로', title: '권장: Python install manager (`py install 3.13`)', desc: 'python.org(2026-12 기준)는 윈도우용 **Python install manager** 설치를 권장하며, 설치 후 `py install 3.13` → `py -V:3.13 --version`으로 확인합니다. 기존 전통 설치 파일(3.16부터 미제공)을 쓸 때만 첫 화면의 `Add python.exe to PATH`를 체크하세요.', ex: '안정 버전 팁: 최신 파이썬이 막 나왔을 때는 일부 패키지 설치 파일(wheel)이 늦게 나올 수 있어 3.13 지정이 안전합니다.' },
      { step: '가상환경(venv) 원리', title: '프로젝트 폴더 속 독립 실행 상자', desc: '프로젝트 폴더 안에 `.venv` 폴더를 만들면 그 프로젝트 전용 파이썬과 라이브러리가 격리 설치됩니다. 작업이 끝나면 폴더째 지워도 내 PC가 깨끗합니다.', ex: '공구함 비유: A 프로젝트 상자와 B 프로젝트 상자를 따로 두어 부품 버전이 섞이지 않게 보호합니다.' },
      { step: '활성화 신호', title: '프롬프트 앞 `(.venv)` 확인', desc: '가상환경을 켠(Activate) 상태에서는 터미널 줄 맨 앞에 `(.venv)` 글자가 뜹니다. 이 글자가 보일 때 `pip install`을 해야 안전하게 상자 안에 설치됩니다.', ex: 'VS Code 팁: 오른쪽 아래 파이썬 버전 표시를 눌러 `.venv`를 선택하면 새 터미널마다 자동 활성화됩니다.' },
      { step: '최신 대세 · uv', title: 'venv + pip를 빠르게 통합한 `uv`', desc: '파이썬 버전 설치, 가상환경 생성, 패키지 설치를 매우 빠르게 자동 처리해 주며 MCP 실행 명령(`uvx`)까지 함께 제공합니다.', ex: '진화 비유: 손으로 공구함을 일일이 조립하던 방식(venv)에서 원터치 공구함(uv)으로 진화했습니다.' }
    ],
    tools: [
      mkTool('파이썬 공식 설치 (2026-12 권장)', 'Python install manager (python.org)', ['입문 필수', '완전 무료', '윈도우 실행 가능'],
        'python.org에서 윈도우용 공식 권장 방식인 **Python install manager**를 설치하면 버전 관리가 깔끔합니다. (※ 기존 전통 설치 파일은 3.16부터 제공 중단 예정)',
        '내 윈도우 PC에 파이썬을 처음 설치하고 7-1 엑셀 자동화 실습을 준비할 때',
        '① 권장: Python install manager 설치 후 터미널에 `py install 3.13` → `py -V:3.13 --version` 확인 ② 기존 설치 파일을 쓸 때만 `Add python.exe to PATH` 체크!',
        '가장 최신 버전이 막 나왔을 때는 pandas 등 패키지 설치 파일(wheel)이 늦게 나올 수 있으므로 안정된 3.13 버전을 지정하면 오류가 적습니다.'),
      mkTool('차세대 초고속 파이썬·가상환경 관리자', 'uv (Astral 오픈소스)', ['실무 인기', '완전 무료', '윈도우 실행 가능'],
        '기존 `pip` + `venv`보다 훨씬 빠르며, 파이썬 버전 설치부터 가상환경 자동 관리, MCP 실행(`uvx`)까지 도구 하나로 통합 관리합니다.',
        '매번 `venv` 활성화 명령어가 헷갈리거나 패키지 설치 속도와 버전 관리를 편하게 하고 싶을 때',
        '`uv init --python 3.13` → `uv add pandas openpyxl` → `uv run app.py` 3개 명령만으로 가상환경이 자동 관리됩니다.',
        '기존 `requirements.txt` 프로젝트도 `uv pip install -r requirements.txt`로 호환 실행됩니다.'),
      mkTool('파이썬 기본 내장 가상환경', 'venv (별도 설치 불필요)', ['기본 표준', '무료 내장', '윈도우 실행 가능'],
        '파이썬에 기본 포함되어 있어 추가 도구를 깔기 어려운 회사 PC에서도 `py -V:3.13 -m venv .venv` 한 줄로 독립 환경을 만들 수 있습니다.',
        '사내 보안 PC에서 추가 도구 설치 없이 가장 정석적으로 가상환경을 격리할 때',
        'VS Code 명령 팔레트(`Ctrl + Shift + P`)에서 "Python: Create Environment → Venv"를 클릭하면 마우스로도 만들어집니다.',
        'Git에 코드를 올릴 때는 용량이 큰 `.venv/` 폴더를 반드시 `.gitignore`에 적어 제외하세요.'),
      mkTool('과학 · 수치해석 환경 관리', 'Miniconda (conda-forge)', ['연구·데이터', '무료 채널 확인', '윈도우 실행 가능'],
        'C/C++ 기반 과학 라이브러리나 복잡한 의존성을 함께 격리할 때 쓰이는 환경 관리자입니다.',
        '딥러닝이나 특수 공학 패키지의 시스템 라이브러리 의존성을 묶어 관리해야 할 때',
        '대기업(직원 200인 이상) 사내 업무에서는 Anaconda 기본 채널 상업 약관을 확인하고 무료 `conda-forge` 채널이나 `uv`를 사용하세요.',
        '일반 엑셀·PDF·웹 자동화에는 Miniconda보다 가벼운 `venv`나 `uv`가 훨씬 간편합니다.'),
      mkTool('통합 파이썬 전문 IDE (무료로 시작 가능)', 'JetBrains PyCharm (통합 배포 · 기본 기능 무료 / Pro 유료)', ['무료로 시작 가능', '기본 무료·Pro 구독', '윈도우 실행 가능'],
        '별도 Community 에디션은 2025.2가 마지막이며, 현재는 **통합 PyCharm** 1종을 설치해 30일 Pro 체험 후 유료 결제를 하지 않으면 기본 기능(가상환경·디버거)을 무료로 계속 쓸 수 있습니다.',
        '가상환경 자동 연결과 강력한 파이썬 디버깅·DB 도구가 필요한 본격 파이썬 개발을 할 때',
        '통합 PyCharm 설치 → 30일 Pro 체험 후 기본 기능 무료 유지, DB·웹 고급 기능이 필요할 때만 Pro 구독을 검토하세요.', 'mix'),
      mkTool('유료 · 설치 없는 클라우드 파이썬', 'Google Colab Pro / Replit Core', ['확장 후보', '월 구독', '외부 통신'],
        '내 PC에 파이썬을 설치하지 않고 브라우저에서 파이썬 데이터 분석을 실행하는 클라우드 환경입니다.',
        '기밀이 없는 공개 데이터로 파이썬 문법과 그래프 그리기를 빠르게 연습할 때',
        '무료 Google Colab으로 먼저 시작해 보고, 사내 기밀 파일은 절대 올리지 말고 로컬 파이썬을 쓰세요.', 'paid')
    ],
    initialState: { useVenv: true, tool: 'venv' },
    handlers: {
      toggleVenv: function (s, wiki) { s.useVenv = !s.useVenv; wiki.renderMain(); },
      setTool: function (s, wiki, t) { s.tool = t; wiki.renderMain(); },
      copyCmd: function (s, wiki) { wiki.copyText(buildVenvCmds5_3(s.tool), '파이썬 가상환경 명령어가 복사되었습니다.'); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('5-3');
      var ok = s.useVenv;
      return buildUnitPage(u, wiki, {
        headline: '파이썬 가상환경(venv)은 프로젝트마다 따로 쓰는<br/>"전용 투명 공구함"으로 버전 충돌을 막아줍니다.',
        sub: '7장 실습의 출발점입니다. 윈도우 최신 파이썬 설치 경로(Python install manager · 3.13 지정)와 프로젝트마다 `.venv` 독립 상자를 쓰는 이유를 정확히 익힙니다.',
        heroRows: [
          { k: '윈도우 Python 설치 2가지 경로 (2026-12 기준)', v: '① <strong>권장:</strong> python.org의 <strong>Python install manager</strong> 설치 후 <code>py install 3.13</code> → <code>py -V:3.13 -m venv .venv</code> ② 기존 설치 파일을 쓸 때만 <code>Add python.exe to PATH</code> 체크!' },
          { k: '왜 가상환경(.venv)을 쓰나요?', v: 'A 프로젝트(pandas 1.5)와 B 프로젝트(pandas 2.2)를 각자 `.venv` 상자에 격리해 한쪽 설치가 다른 쪽을 망가뜨리는 충돌을 예방합니다.' },
          { k: '가장 편한 시작법 2가지', v: '① VS Code에서 `Python: Create Environment` 클릭 ② 차세대 도구 <strong>`uv`</strong>로 가상환경과 패키지 자동 관리!' }
        ],
        terms: ['가상환경', '터미널', '로컬', 'Git'],
        diagTitle: '공용 설치(충돌)를 피하고 프로젝트별 가상환경(.venv)으로 격리하는 구조',
        diagSub: '같은 PC 안에서도 프로젝트 폴더마다 서로 다른 버전의 라이브러리를 안전하게 따로 관리합니다.',
        svgNodes: [
          { top: '최신 공식 설치', mono: 'py install 3.13', title: '1. Python 설치', sub: 'py -V:3.13 --version 확인' },
          { top: '독립 상자 생성', mono: 'py -V:3.13 -m venv .venv', title: '2. .venv 상자 분리', sub: '프로젝트별 격리 공간', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '상자 활성화', mono: '(.venv) 프롬프트', title: '3. 상자 안 설치', sub: '충돌 없이 버전별 설치' },
          { top: '다른 PC 복제', mono: 'requirements.txt', title: '4. 목록 공유·재현', sub: '동료 PC에서도 동일 실행' }
        ],
        cmpTitle: '가상환경 관리 도구 3종 (venv · uv · Miniconda) 비교',
        cmpHead: ['도구', '특징', '추천 대상'],
        cmpRows: [
          ['venv (기본 내장)', '추가 설치 불필요 · 정석 표준', '보안이 엄격한 회사 PC, 파이썬 입문자'],
          ['uv (최신 대세)', '매우 빠른 속도 · 자동 관리 + uvx', '현대 파이썬 자동화·AI·MCP 실무자'],
          ['Miniconda', 'C/C++ 과학·공학 라이브러리 관리', '딥러닝 연구, 복잡한 수치해석 패키지 사용자']
        ],
        qas: [
          ['Q. 프로젝트가 5개면 `.venv` 폴더를 5개 다 만들어야 하나요?', '<strong>네, 그게 정석입니다!</strong> 프로젝트 폴더마다 따로 두어야 버전 충돌이 없고, 안 쓰는 프로젝트를 폴더째 지울 때도 내 PC에 찌꺼기가 남지 않습니다.'],
          ['Q. VS Code에서 가상환경을 만들었는데 `ModuleNotFoundError`가 떠요!', 'VS Code가 `.venv` 대신 전역 파이썬으로 실행하고 있어서입니다. 오른쪽 아래 상태바의 Python 버전을 클릭해 <strong><code>.venv</code></strong>를 선택하면 해결됩니다.']
        ],
        labDesc: '교육용 시뮬레이션 및 실전 명령어 복사기입니다. 가상환경 격리 스위치를 끄고 켜보며 충돌 예방 원리를 확인하고, 7-1 실습에 바로 쓸 명령어를 복사해 보세요.',
        summary: [
          '윈도우 파이썬 설치는 <strong>Python install manager(`py install 3.13`)</strong>가 권장이며, 기존 설치 파일을 쓸 때만 `Add Python to PATH`를 체크하세요.',
          '모든 프로젝트는 <strong>가상환경(.venv 또는 uv)</strong>을 켜고 프롬프트 앞에 <strong>`(.venv)`</strong>가 보일 때 패키지를 설치합니다.',
          '통합 <strong>PyCharm</strong>은 기본 기능이 무료이며, 가벼운 실습은 <strong>VS Code + Python 확장</strong>만으로도 충분합니다.'
        ],
        refs: [
          { name: 'Python install manager 공식 다운로드', url: 'https://www.python.org/downloads/latest/pymanager/' },
          { name: 'JetBrains 통합 PyCharm 공식 문서', url: 'https://www.jetbrains.com/help/pycharm/unified-pycharm.html' },
          { name: 'uv 공식 문서', url: 'https://docs.astral.sh/uv/' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>가상환경 격리 실험 &amp; 도구 선택</span><span style="color:' + (ok ? 'var(--green)' : 'var(--red)') + ';">' + (ok ? 'ISOLATED (PASS)' : 'CONFLICT ERROR') + '</span></div>' +
            '<div class="lab-body">' +
              '<label class="ios-toggle-row"><span><strong>프로젝트별 가상환경(.venv) 격리 사용</strong></span><input type="checkbox" class="ios-switch" ' + (ok ? 'checked' : '') + ' onchange="wikiAct(\'5-3\',\'toggleVenv\')" /></label>' +
              '<div style="padding:14px 16px;border-radius:14px;background:' + (ok ? 'var(--green-soft)' : 'var(--red-soft)') + ';color:' + (ok ? 'var(--green)' : 'var(--red)') + ';font-size:13.8px;line-height:1.55;">' +
                (ok
                  ? '<strong>충돌 없음 · 둘 다 정상 작동!</strong><br/>• 폴더 A (.venv): pandas 1.5.3 (기존 매출 정리 스크립트 정상)<br/>• 폴더 B (.venv): pandas 2.2.3 + docling (새 문서 분석 도구 정상)'
                  : '<strong>DependencyConflict 에러 발생!</strong><br/>전역 PC에 최신 pandas 2.2.3을 덮어쓰는 순간, 어제까지 잘 돌던 기존 스크립트(1.5 전용)가 깨졌습니다!') +
              '</div>' +
              '<div><div class="field-lbl">복사할 명령어 스타일 선택</div><div class="btn-row">' +
                '<button type="button" class="opt-btn ' + (s.tool === 'venv' ? 'active' : '') + '" onclick="wikiAct(\'5-3\',\'setTool\',\'venv\')">기본 내장 venv</button>' +
                '<button type="button" class="opt-btn ' + (s.tool === 'uv' ? 'active' : '') + '" onclick="wikiAct(\'5-3\',\'setTool\',\'uv\')">차세대 도구 uv</button>' +
              '</div></div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>바로 따라 치는 가상환경 명령어</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'5-3\',\'copyCmd\')">명령어 복사</button></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(buildVenvCmds5_3(s.tool)) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 5-4: Git 버전 관리와 커밋·브랜치 (P0-13 Git 스냅샷 원리 정정, E-33 카페 예시)
  // ===========================================================================
  W.registerUnit('5-4', {
    analogy: {
      tag: '5-4 역할 비유 · "최종_진짜최종2.py" 파일을 쌓지 않고, 시점마다 전체 스냅샷 사진을 찍어 언제든 되돌리는 "타임머신 백업 일지"',
      text: '바이브 코딩이나 자동화 스크립트를 고치다 갑자기 망가져도 걱정할 필요가 없습니다. Git으로 작업 전 스냅샷(커밋)을 찍어 두거나 실험용 갈래(브랜치)를 따두면 1초 만에 직전 정상 상태로 되돌릴 수 있습니다.'
    },
    videos: [
      { id: 'Fley6IFhlC8', title: 'Git, Github의 개념과 초간단 깃허브 코드 올리기 (0:00 ~ 2:04 Git 기초)', ch: '조코딩 · 6분' },
      { id: 'XFm2qNs30BE', title: '쉽게 설명하는 Git 기초 3. git branch (0:00 ~ 6:49)', ch: '코딩애플 · 10분' }
    ],
    popups: [
      { step: '01 · 작업 폴더 (Working Tree)', title: '현재 내가 수정 중인 파일들', desc: 'VS Code에서 `judge.py`나 `index.html`을 고치고 저장(`Ctrl+S`)한 상태입니다. 아직 Git 타임머신에 기록되기 전 단계입니다.', ex: '확인 명령: `git status`를 치면 어떤 파일이 바뀌었는지 빨간 글씨로 알려줍니다.' },
      { step: '02 · 장바구니 담기 (Staging · `git add`)', title: '이번 스냅샷에 포함할 파일 고르기', desc: '수정한 파일 5개 중 "이번 저장에 넣을 파일"만 장바구니에 담는 단계입니다(`git add .` 또는 VS Code의 `+` 버튼). `.env`처럼 비밀 파일은 절대 담지 않습니다.', ex: '장바구니 비유: 사진 찍기 전에 프레임 안에 들어올 파일만 골라 세워두는 과정입니다.' },
      { step: '03 · 스냅샷 저장 (Commit · P0-13 정정)', title: '전체 상태를 사진처럼 남기는 스냅샷!', desc: 'Git은 달라진 줄만 따로 저장하는 게 아니라, <strong>커밋할 때마다 프로젝트 전체 상태를 사진(스냅샷)처럼 남기고, 안 바뀐 파일은 이전 사진을 재사용(링크)</strong>합니다. 화면에 보이는 바뀐 줄(Diff)은 두 사진을 비교해서 보여주는 것입니다.', ex: '안전 습관: 바이브 코딩으로 크게 고치기 전에 항상 `git commit -m "정상 동작 백업"`을 1개 찍어두세요!' },
      { step: '04 · 평행우주 실험실 (Branch)', title: '원본(`main`) 보존 + 새 갈래 실험', desc: '운영 중인 `main` 브랜치를 건드리지 않고 `git switch -c feat-chart`로 실험 갈래를 따서 새 기능을 시험합니다. 성공하면 합치고(Merge), 망하면 실험실만 지우면 됩니다.', ex: '원복 팁: 방금 고친 파일이 꼬였을 때는 `git restore 파일명`으로 직전 커밋 상태로 깔끔하게 되돌립니다.' }
    ],
    tools: [
      mkTool('Git 핵심 엔진', 'Git for Windows (git-scm.com)', ['필수 설치', '오픈소스 무료', '윈도우 실행 가능'],
        '내 PC에서 버전 관리(`git init`, `add`, `commit`, `branch`)를 실행하는 표준 엔진이며, 설치 시 Git Bash 터미널도 함께 깔립니다.',
        'VS Code, GitHub Desktop, 커맨드라인에서 Git 버전 관리를 시작할 때',
        '설치 후 처음 1회만 `git config --global user.name "이름"`과 `user.email "이메일"`을 등록하면 준비 끝입니다.',
        'VS Code 왼쪽 3번째 "소스 제어(Source Control)" 아이콘을 누르면 명령어 없이 클릭으로도 커밋과 변경 줄(Diff) 비교가 됩니다.'),
      mkTool('초보자용 시각 Git 앱', 'GitHub Desktop', ['입문 1순위', '완전 무료', '윈도우 실행 가능'],
        '터미널 명령어 없이 바뀐 줄(빨간색 삭제 · 초록색 추가)을 눈으로 보면서 클릭 2번으로 Commit · Branch · Push를 수행합니다.',
        'Git 명령어가 아직 낯설어 마우스 클릭으로 안전하게 버전 백업과 GitHub 업로드를 하고 싶을 때',
        'desktop.github.com 설치 → 작업 폴더 추가 → 수정 후 왼쪽 아래 메시지 입력 → Commit to main 클릭!',
        '실수로 망가진 커밋을 되돌릴 때도 History 탭에서 우클릭 → "Revert changes in commit"으로 안전하게 취소합니다.'),
      mkTool('VS Code 이력 시각화 확장', 'Git Graph / GitLens', ['시각화 추천', '무료·무료 시작', '윈도우 실행 가능'],
        '브랜치 갈래와 커밋 이력을 지하철 노선도처럼 그림으로 보여주어 현재 어느 시점에 서 있는지 한눈에 파악합니다.',
        '브랜치를 여러 개 만들었거나 이전 커밋 내용을 비교하고 싶을 때',
        'Git Graph 확장을 설치하면 VS Code 아래 상태바의 "Git Graph" 버튼으로 타임라인을 바로 열어볼 수 있습니다.',
        'GitLens 기본 이력 보기는 무료이며 팀 고급 기능만 유료입니다.', 'mix'),
      mkTool('유료 · 전문가용 GUI Git 클라이언트', 'GitKraken Pro / Fork / Tower', ['확장 후보', '유료 구독·구매', '윈도우 실행 가능'],
        '대규모 협업에서 복잡한 브랜치 충돌 병합(Merge Conflict)을 시각적으로 빠르게 해결해 주는 상용 Git 앱입니다.',
        '여러 개발자와 동시에 같은 파일을 고치며 복잡한 충돌 해결이 잦을 때',
        '1인 학습과 7장 실무 자동화 단계에서는 무료 VS Code 내장 Git + GitHub Desktop으로 충분합니다.', 'paid')
    ],
    initialState: {
      branch: 'main',
      dirty: false,
      staged: false,
      commits: [
        { id: 'a1c902', br: 'main', msg: 'init: 카페 매출 정리 첫 정상본' }
      ],
      lastMsg: '현재 main 브랜치에 정상 스냅샷 1개가 저장되어 있습니다. 아래 버튼을 순서대로 눌러보세요!'
    },
    handlers: {
      editFile: function (s, wiki) {
        s.dirty = true;
        s.lastMsg = '[작업 폴더 수정] judge.py의 기준값을 수정했습니다. (아직 커밋 전 — git status에 빨간 수정 표시)';
        wiki.renderMain();
      },
      stageFile: function (s, wiki) {
        if (!s.dirty) {
          s.lastMsg = '먼저 [1. 파일 수정]을 눌러 변경 사항을 만들어 보세요.';
        } else {
          s.staged = true;
          s.lastMsg = '[git add .] 수정된 파일을 커밋 장바구니(Staging)에 담았습니다.';
        }
        wiki.renderMain();
      },
      commitFile: function (s, wiki) {
        if (!s.staged) {
          s.lastMsg = '먼저 [2. git add (장바구니)]로 변경 파일을 담아 주세요.';
        } else {
          var hash = Math.random().toString(16).slice(2, 8);
          s.commits = s.commits.concat([{
            id: hash,
            br: s.branch,
            msg: (s.branch === 'main' ? 'feat: ' : 'exp: ') + '스냅샷 #' + (s.commits.length + 1) + ' 저장'
          }]);
          s.dirty = false;
          s.staged = false;
          s.lastMsg = '[git commit] 새 스냅샷(' + hash + ')을 ' + s.branch + ' 브랜치에 영구 기록했습니다! (안 바뀐 파일은 이전 스냅샷 재사용)';
        }
        wiki.renderMain();
      },
      toggleBranch: function (s, wiki) {
        s.branch = s.branch === 'main' ? 'feat-chart' : 'main';
        s.dirty = false;
        s.staged = false;
        s.lastMsg = '[git switch ' + s.branch + '] 작업 공간을 "' + s.branch + '" 브랜치로 전환했습니다. (main 원본은 안전하게 분리 유지!)';
        wiki.renderMain();
      },
      restoreFile: function (s, wiki) {
        s.dirty = false;
        s.staged = false;
        s.lastMsg = '[git restore .] 방금 망가뜨린 작업 중 변경 사항을 버리고 직전 커밋 스냅샷으로 깔끔하게 되돌렸습니다!';
        wiki.renderMain();
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('5-4');
      var graph = s.commits.slice().reverse().map(function (c, idx) {
        var mark = idx === 0 ? '● HEAD' : '○';
        return mark + ' [' + c.id + '] (' + c.br + ')  ' + c.msg;
      }).join('\n');
      var statusLine = '현재 브랜치: ' + s.branch + '  |  수정됨: ' + (s.dirty ? 'YES' : 'NO') + '  |  장바구니(add): ' + (s.staged ? 'READY' : 'EMPTY');
      return buildUnitPage(u, wiki, {
        headline: 'Git은 "최종_진짜최종2" 파일 복사를 끝내고<br/>언제든 어제로 되돌리는 코드 타임머신입니다.',
        sub: '바이브 코딩과 7장 실습에서 가장 든든한 보험이 Git입니다. 커밋의 정확한 작동 원리(스냅샷 방식)와 브랜치·실수 원복 흐름을 직접 눌러보며 익힙니다.',
        heroRows: [
          { k: 'Git 커밋의 정확한 원리 (스냅샷 방식)', v: '파일의 바뀐 줄만 따로 저장하는 게 아니라, <strong>커밋할 때마다 전체 상태를 사진(스냅샷)처럼 남기고 안 바뀐 파일은 이전 사진을 재사용</strong>합니다. 화면의 바뀐 줄(Diff)은 두 사진을 비교해서 보여 주는 것입니다.' },
          { k: '매일 쓰는 핵심 3단계', v: '파일 수정 → <code>git add .</code>(장바구니 담기) → <code>git commit -m "메모"</code>(스냅샷 저장) — VS Code에서는 클릭 2번!' },
          { k: '원본 보호 = 브랜치(Branch)', v: '잘 돌아가는 <code>main</code> 원본을 건드리지 않고 <code>feat-chart</code> 같은 새 브랜치에서 실험한 뒤 검증되면 합칩니다.' }
        ],
        terms: ['Git', '커밋', '브랜치', 'GitHub'],
        diagTitle: '수정 → 장바구니(add) → 스냅샷(commit) → 브랜치 실험 4단계',
        diagSub: '한 번 커밋해 두면 실험이 실패해도 `git restore`나 이전 커밋으로 안전하게 돌아갈 수 있습니다.',
        svgNodes: [
          { top: '작업 폴더 수정', mono: 'judge.py 편집', title: '1. 파일 수정', sub: 'git status로 변경 확인' },
          { top: '저장할 파일 선별', mono: 'git add .', title: '2. 장바구니 담기', sub: '비밀 .env는 제외 확인', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '전체 스냅샷 기록', mono: 'git commit -m "..."', title: '3. 스냅샷 저장', sub: '안 바뀐 파일은 이전 재사용' },
          { top: '독립 실험 갈래', mono: 'git switch -c feat', title: '4. 브랜치 · 원복', sub: '원본(main) 안전 보호' }
        ],
        cmpTitle: '파일 복사 백업 vs Git 버전 관리 비교',
        cmpHead: ['구분', '수동 파일 복사 (`최종_v3.py`)', 'Git 버전 관리 (커밋 · 브랜치)'],
        cmpRows: [
          ['변경 이유 추적', '언제 무엇을 고쳤는지 기억 안 남', '커밋 메모와 변경 줄 비교(Diff)로 즉시 확인'],
          ['실수 원복', '어떤 파일이 정상본인지 헷갈림', '직전 스냅샷으로 1초 만에 정확히 복구'],
          ['용량 관리', '복사할 때마다 폴더가 지저분하게 증가', '안 바뀐 파일은 이전 스냅샷 재사용으로 효율적']
        ],
        qas: [
          ['Q. Git은 커밋할 때 바뀐 줄(Diff)만 저장하는 것 아닌가요?', '<strong>공식 Pro Git 교과서의 핵심 구분입니다!</strong> Git은 커밋할 때마다 프로젝트 전체 모습을 사진(스냅샷)으로 기록하며, 이전과 똑같은 파일은 새로 복사하지 않고 이전 사진의 파일을 가리켜(재사용) 용량을 아낍니다. 우리가 보는 "+/- 바뀐 줄"은 두 스냅샷을 실시간 비교해서 보여주는 화면입니다.'],
          ['Q. Git과 GitHub는 같은 프로그램인가요?', '<strong>다릅니다!</strong> <strong>Git</strong>은 내 PC 안에서 오프라인으로 버전을 기록하는 타임머신 도구이고, <strong>GitHub(5-5)</strong>는 그 기록을 온라인에 백업·공유하는 클라우드 도서관입니다. 기밀 프로젝트는 GitHub에 올리지 않고 내 PC Git만 써도 됩니다!']
        ],
        labDesc: '교육용 Git 타임머신 시뮬레이터입니다. [1. 파일 수정] → [2. git add] → [3. git commit] 순서로 스냅샷을 쌓아 보고, [브랜치 전환]과 [실수 원복]도 눌러 보세요.',
        summary: [
          '<strong>Git</strong>은 내 PC에서 오프라인으로 동작하는 버전 관리 도구이며, 커밋할 때마다 <strong>전체 스냅샷</strong>을 기록하고 안 바뀐 파일은 이전 사진을 재사용합니다.',
          '큰 수정을 하기 전 항상 <strong>`git add .` → `git commit -m "정상 백업"`</strong>을 남겨 두면 언제든 안전하게 되돌릴 수 있습니다.',
          '새 기능 실험은 원본(<code>main</code>)을 건드리지 말고 <strong>브랜치(Branch)</strong>를 만들어 진행하세요.'
        ],
        refs: [
          { name: 'Pro Git 공식 한국어판 (Git 스냅샷 원리)', url: 'https://git-scm.com/book/ko/v2/%EC%8B%9C%EC%9E%91%ED%95%98%EA%B8%B0-Git-%EA%B8%B0%EC%B4%88' },
          { name: 'GitHub Desktop 공식 다운로드', url: 'https://desktop.github.com/' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>Git 타임머신 조작 버튼</span><span style="color:var(--blue);">' + wiki.esc(s.branch) + '</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                '<button type="button" class="opt-btn ' + (s.dirty ? 'active' : '') + '" onclick="wikiAct(\'5-4\',\'editFile\')">1. 파일 수정 (judge.py)</button>' +
                '<button type="button" class="opt-btn ' + (s.staged ? 'active' : '') + '" onclick="wikiAct(\'5-4\',\'stageFile\')">2. git add (장바구니)</button>' +
                '<button type="button" class="pill-btn primary" onclick="wikiAct(\'5-4\',\'commitFile\')">3. git commit (스냅샷 저장)</button>' +
              '</div>' +
              '<div class="btn-row">' +
                '<button type="button" class="pill-btn" onclick="wikiAct(\'5-4\',\'toggleBranch\')">브랜치 전환 (main ⇄ feat-chart)</button>' +
                '<button type="button" class="pill-btn" style="color:var(--amber);border-color:var(--amber);" onclick="wikiAct(\'5-4\',\'restoreFile\')">실수 원복 (git restore)</button>' +
              '</div>' +
              '<div class="tip-box">' + wiki.esc(s.lastMsg) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>실시간 Git 상태 &amp; 커밋 그래프</span><span style="color:var(--green);">' + s.commits.length + ' SNAPSHOTS</span></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre" style="color:#0A84FF;">' + wiki.esc(statusLine) + '</pre>' +
              '<pre class="code-pre" style="color:#30D158;">' + wiki.esc(graph) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 5-5: GitHub 저장소와 협업(PR) 흐름 (P2-1 대화 흔적 제거, GPT #9 비공개=외부 클라우드 명시)
  // ===========================================================================
  var GH_FLOWS_5_5 = {
    upload: {
      label: '① 내 프로젝트 처음 올리기 (Push / 웹 업로드)',
      web: '1) GitHub.com 새 저장소 생성 (기밀 없는 학습 프로젝트만!)\n2) [Add file → Upload files]로 폴더·파일 드래그\n3) 하단 [Commit changes] 클릭',
      cli: '# 내 PC 폴더를 GitHub 저장소에 연결해 올리기\ngit init\ngit add .\ngit commit -m "first commit"\ngit branch -M main\ngit remote add origin https://github.com/내아이디/저장소명.git\ngit push -u origin main'
    },
    clone: {
      label: '② 다른 PC에서 내려받기 · 최신 동기화 (Clone / Pull)',
      web: '저장소 초록색 [<> Code] 버튼 → [Download ZIP]으로 단순 다운로드 가능 (단, 추후 업데이트 동기화는 Git Clone이 훨씬 편함)',
      cli: '# 처음 1회 전체 복제해 내려받기\ngit clone https://github.com/아이디/저장소명.git\n\n# 이후 최신 변경분만 1초 만에 동기화하기\ngit pull origin main'
    },
    pr: {
      label: '③ 안전하게 고치고 검수 후 합치기 (Pull Request)',
      web: '1) 새 브랜치(feat-update)를 Push하면 GitHub 상단에 [Compare & pull request] 버튼 등장\n2) [Files changed] 탭에서 바뀐 줄(Diff)을 눈으로 검수\n3) 문제 없으면 [Merge pull request]로 main 반영!',
      cli: '# 새 브랜치에서 수정 후 GitHub로 올려 PR(검수 요청) 만들기\ngit switch -c feat-update\ngit add .\ngit commit -m "feat: 안내 문구 개선"\ngit push -u origin feat-update'
    },
    fork: {
      label: '④ 남의 오픈소스 복사해 내 스타일로 개조 (Fork)',
      web: '유명 오픈소스 저장소 오른쪽 위 [Fork] 버튼 클릭 → 내 GitHub 계정에 독립 사본이 생성되어 원본을 망가뜨리지 않고 마음껏 수정·배포 가능!',
      cli: '# Fork한 내 저장소 주소를 PC로 내려받아 자유롭게 수정\ngit clone https://github.com/내아이디/포크한저장소.git'
    }
  };

  W.registerUnit('5-5', {
    analogy: {
      tag: '5-5 역할 비유 · 내 PC 타임머신(Git)을 올려 백업·공유하고, 변경 줄을 검수(PR)받아 합치는 "글로벌 온라인 코드 도서관(GitHub)"',
      text: '내 PC가 고장 나도 코드가 안전하게 남고, 다른 사람이 공개한 자동화 도구를 받아 쓰거나(Clone/Fork), 변경 내용을 눈으로 확인한 뒤 반영(Pull Request)할 수 있는 표준 플랫폼이 GitHub입니다.'
    },
    videos: [
      { id: 'Fley6IFhlC8', title: 'Git, Github의 개념과 초간단 깃허브 코드 올리기 (2:04 ~ 6:30 업로드 실습)', ch: '조코딩 · 6분' },
      { id: 'HXsKNIz0VRk', title: 'Git과 Github 개념 및 코드 관리 사용 설명서 + VScode 활용 (33:29 ~ 끝)', ch: '딥스푼 · 40분' },
      { id: 'nCKdihvneS0', title: 'How to create a pull request in 4 min | GitHub for Beginners (영어 영상)', ch: 'GitHub · 4분' }
    ],
    popups: [
      { step: '01 · 온라인 보관소 (Repository)', title: 'Public(공개) vs Private(비공개) — 둘 다 외부 클라우드!', desc: '<strong>Public</strong>은 전 세계 누구나 코드와 과거 커밋까지 보며 GitHub Pages 무료 호스팅이 가능합니다. <strong>Private</strong>은 허가된 사람만 보지만, <strong>비공개 저장소 역시 외부(Microsoft/GitHub) 클라우드 서버</strong>이므로 회사 기밀·실제 시험 데이터·API 키는 올리면 안 됩니다!', ex: '보안 원칙: 회사 대외비 코드는 반드시 사내 GitLab/내부망 저장소나 로컬 PC Git만 사용하세요.' },
      { step: '02 · Push & Pull', title: '올리기(`git push`) · 받아오기(`git pull`)', desc: '내 PC에서 커밋한 스냅샷을 GitHub로 보내는 것이 <strong>Push</strong>, 다른 PC나 팀원이 올린 최신 변경본을 내 PC로 받아오는 것이 <strong>Pull</strong>입니다.', ex: '동기화 습관: 집과 다른 PC를 오가며 작업할 때는 시작 전 항상 `git pull`, 끝날 때 `git push`!' },
      { step: '03 · 변경 검수 (Pull Request · PR)', title: '바로 덮어쓰지 않고 바뀐 줄(Diff) 확인 후 병합', desc: '새 브랜치에서 고친 내용을 `main`에 합치기 전 "이 줄들이 바뀌었는데 확인해 주세요"라고 띄우는 검수 요청서가 <strong>PR(Pull Request)</strong>입니다. 4-8의 사람 승인(HITL)을 코드에 적용한 표준 방식입니다.', ex: '1인 활용 팁: 혼자 작업할 때도 PR 화면의 Diff를 훑으면 실수로 넣은 비밀 키나 오타를 사전에 잡을 수 있습니다.' },
      { step: '04 · 오픈소스 활용 (Clone · Fork · Issues)', title: '전 세계 도구를 안전하게 가져다 쓰기', desc: '남의 오픈소스를 내 PC에 그대로 받아 쓸 때는 `Clone`, 내 계정에 사본을 복제해 개조할 때는 `Fork`를 씁니다. `Issues` 탭에서는 버그 제보와 해결법을 검색할 수 있습니다.', ex: '유명 오픈소스 구별법: Star 수, 최근 커밋 날짜(방치 여부), 공식 조직 계정, 라이선스 파일을 함께 확인하세요.' }
    ],
    tools: [
      mkTool('글로벌 코드 보관 · 협업 플랫폼', 'GitHub (무료 플랜)', ['실무 1순위', '무료 플랜', '외부 클라우드'],
        '개인 무제한 공개/비공개 저장소, Pull Request 검수, 무료 정적 웹 배포(GitHub Pages · 공개 저장소), 자동 키 유출 차단(Push Protection)을 무료로 제공합니다.',
        '학습용·개인 자동화 코드 백업, 오픈소스 탐색, 무료 정적 웹페이지 공개(6-6)를 할 때',
        'github.com 가입 후 반드시 2단계 인증(2FA)을 켜고, 첫 커밋 전 `.gitignore`에 `.env`를 넣어 두세요.',
        '비공개(Private) 저장소라도 외부 클라우드 서버이므로 회사 대외비·고객사 자료·실제 시험 데이터는 올리지 마세요.', 'mix'),
      mkTool('사내 폐쇄망 자체 Git 서버', 'GitLab CE / Gitea (온프레미스)', ['사내 보안용', '오픈소스 무료', '도커'],
        '외부 클라우드 GitHub 대신 회사 내부 서버에 Docker로 띄워 사내 기밀 코드와 문서를 관리하는 오픈소스 Git 플랫폼입니다.',
        '회사 보안 규정상 외부 GitHub에 소스코드를 올릴 수 없어 사내망 전용 Git 저장소가 필요할 때',
        '가벼운 소팀 서버는 Gitea가 설치가 매우 쉽고, 중대형 전산 환경은 GitLab CE가 표준입니다.',
        'Git 명령어(`push`, `pull`, `branch`)는 GitHub와 완전히 똑같아 사용법 전환 부담이 없습니다.'),
      mkTool('공식 터미널 GitHub 제어기', 'GitHub CLI (`gh`)', ['생산성 추천', '오픈소스 무료', '윈도우 실행 가능'],
        '브라우저를 열지 않고 터미널에서 `gh pr create`, `gh repo clone` 한 줄로 저장소 생성과 PR 검수를 처리합니다.',
        '터미널 작업 흐름을 끊지 않고 빠르게 PR을 올리고 관리하고 싶을 때',
        '`winget install GitHub.cli` 설치 후 `gh auth login`으로 한 번만 로그인하면 인증이 자동 유지됩니다.',
        '웹 브라우저에서 로그인 인증을 마치므로 복잡한 토큰 복사 없이 안전하게 연결됩니다.'),
      mkTool('유료 · 기업용 GitHub 관리 플랜', 'GitHub Team / Enterprise', ['확장 후보', '기업 월 구독', '외부·전용 클라우드'],
        '비공개 저장소 GitHub Pages, 조직 SSO 로그인, 강제 코드 리뷰 규칙(Branch Protection), 감사 로그를 제공합니다.',
        '팀·기업 단위로 코드 품질 검수 정책과 보안 감사를 공식 운영할 때',
        '개인 학습과 오픈소스 활용은 무료 플랜만으로 충분합니다.', 'paid')
    ],
    initialState: { flow: 'upload' },
    handlers: {
      setFlow: function (s, wiki, k) { s.flow = k; wiki.renderMain(); },
      copyCli: function (s, wiki) {
        var cur = GH_FLOWS_5_5[s.flow] || GH_FLOWS_5_5.upload;
        wiki.copyText(cur.cli, 'GitHub CLI 명령어가 복사되었습니다.');
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('5-5');
      var cur = GH_FLOWS_5_5[s.flow] || GH_FLOWS_5_5.upload;
      return buildUnitPage(u, wiki, {
        headline: 'GitHub는 내 PC의 Git 기록을 온라인에 보관하고<br/>변경 줄을 눈으로 검수(PR)해 안전하게 합치는 협업 공간입니다.',
        sub: 'Push·Pull·Clone·Pull Request(PR)·Fork 5가지 핵심 동작과 함께, "비공개(Private) 저장소도 외부 클라우드"라는 보안 기준을 명확히 익힙니다.',
        heroRows: [
          { k: 'Push(올리기) & Pull(받아오기)', v: '내 PC에서 커밋한 스냅샷을 GitHub로 보내는 것이 <code>git push</code>, 최신 수정본을 내 PC로 가져오는 것이 <code>git pull</code>입니다.' },
          { k: 'Pull Request(PR) = 코드용 사람 승인(HITL)', v: '바로 <code>main</code>에 덮어쓰지 않고 바뀐 줄(Diff)을 눈으로 검토한 뒤 <strong>Merge</strong> 버튼을 눌러 합치는 안전한 협업 표준입니다.' },
          { k: '보안 필수: 비공개 저장소도 외부 클라우드!', v: 'Public은 소스·과거 커밋까지 전 세계 공개이며, <strong>Private 저장소 역시 외부 클라우드</strong>입니다. 회사 대외비·고객 도면·실제 시험 데이터·API 키는 올리지 마세요.' }
        ],
        terms: ['GitHub', 'Git', '브랜치', 'HITL'],
        diagTitle: '내 PC(Git) ↔ GitHub 원격 저장소 ↔ PR 검수 및 배포 4단계',
        diagSub: '내 PC에서 스냅샷을 찍고, 브랜치로 올려 PR 검수를 거친 뒤 main에 병합하는 안전한 흐름입니다.',
        svgNodes: [
          { top: '내 PC 로컬 커밋', mono: 'git commit (5-4)', title: '1. 로컬 스냅샷', sub: '.env 제외 먼저 확인' },
          { top: '원격 업로드', mono: 'git push origin feat', title: '2. GitHub 업로드', sub: 'Public/Private 주의', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '변경 줄 눈으로 검수', mono: 'Pull Request (Diff)', title: '3. PR 검수 · 승인', sub: '오타·비밀 키 사전 차단' },
          { top: 'main 반영 · 배포', mono: 'Merge → Pages/Clone', title: '4. 병합 · 공유 완성', sub: '다른 PC에서도 git pull' }
        ],
        cmpTitle: 'GitHub 핵심 동작 5가지 (Push · Pull · Clone · Fork · PR) 요약',
        cmpHead: ['용어', '한 줄 뜻', '언제 쓰나요?'],
        cmpRows: [
          ['Push', '내 PC 커밋 → GitHub로 올리기', '작업 완료 후 온라인 백업·반영할 때'],
          ['Pull', 'GitHub 최신본 → 내 PC로 동기화', '다른 기기·동료가 올린 최신 수정본을 받을 때'],
          ['Clone', '원격 저장소를 내 PC로 통째 복제', '새 PC에 프로젝트를 처음 내려받을 때'],
          ['Fork', '남의 저장소를 내 GitHub 계정으로 복사', '오픈소스 프로젝트를 내 스타일로 개조할 때'],
          ['PR (Pull Request)', '브랜치 변경 줄(Diff) 검수 후 병합 요청', '안전하게 코드 리뷰를 거쳐 `main`에 합칠 때']
        ],
        qas: [
          ['Q. Private(비공개) GitHub 저장소에 회사 기밀 코드나 실제 시험 데이터를 올려도 되나요?', '<strong>회사 보안 규정이 금지한다면 절대 안 됩니다!</strong> 비공개 저장소라도 내 PC나 회사 전산실이 아니라 <strong>외부 클라우드 서버</strong>에 저장되기 때문입니다. 사내 기밀 코드는 반드시 회사 승인 사내 Git 서버(GitLab/Gitea 등)나 로컬 Git만 사용하세요.'],
          ['Q. 터미널 명령어 없이 GitHub에 파일을 올리고 수정할 수 있나요?', '<strong>가능합니다!</strong> 파일 몇 개를 올릴 때는 GitHub 웹의 [Upload files]나 `github.dev`(`.` 키)로 충분하고, 폴더 전체를 편하게 동기화하려면 무료 <strong>GitHub Desktop</strong> 앱을 쓰면 클릭만으로 끝납니다.']
        ],
        labDesc: '실전 GitHub 상황별 가이드입니다. 4가지 상황을 눌러 웹 브라우저 클릭 방식과 터미널 CLI 명령어를 함께 비교하고 복사해 보세요.',
        summary: [
          '<strong>Push</strong>는 올리기, <strong>Pull</strong>은 최신 받기, <strong>Clone</strong>은 첫 복제, <strong>Fork</strong>는 내 계정 사본 만들기, <strong>PR</strong>은 변경 줄 검수 후 병합입니다.',
          '<strong>Public 저장소</strong>는 과거 커밋까지 전 세계 공개이며, <strong>Private 저장소도 외부 클라우드</strong>이므로 사내 기밀·API 키는 올리지 마세요.',
          '터미널이 부담스럽다면 <strong>GitHub Desktop</strong> 클릭 방식부터 시작해도 모든 기능을 안전하게 쓸 수 있습니다.'
        ],
        refs: [
          { name: 'GitHub 공식 시작 가이드 (한국어)', url: 'https://docs.github.com/ko/get-started' },
          { name: 'GitHub Pull Request 공식 문서', url: 'https://docs.github.com/ko/pull-requests' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>GitHub 협업 상황 선택</span><span style="color:var(--blue);">WORKFLOW</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(GH_FLOWS_5_5).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.flow === k ? 'active' : '') + '" onclick="wikiAct(\'5-5\',\'setFlow\',\'' + k + '\')">' + wiki.esc(GH_FLOWS_5_5[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="tip-box"><strong>웹 브라우저(마우스) 진행 순서:</strong><br/>' + wiki.esc(cur.web).replace(/\n/g, '<br/>') + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>터미널 CLI 명령어</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'5-5\',\'copyCli\')">명령어 복사</button></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(cur.cli) + '</pre>' +
              '<div class="tip-box" style="border-left:3px solid var(--red);"><strong>업로드 전 3초 점검:</strong> 기밀 파일, 실제 시험 데이터, <code>.env</code> 비밀 키가 포함되지 않았는지 <code>git status</code>로 먼저 확인하세요!</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 5-6: 패키지 관리자(pip · npm) 이해 (A-17 버전 숫자는 예시 · pip freeze 안내 추가)
  // ===========================================================================
  var PKG_RECIPES_5_6 = {
    pyExcel: {
      eco: 'Python (pip · uv)',
      label: '7-1 · 7-4 엑셀·그림·차트 실습 (pandas + openpyxl + pillow + matplotlib)',
      install: 'python -m pip install pandas openpyxl pillow matplotlib\n# (uv 사용 시: uv add pandas openpyxl pillow matplotlib)',
      manifestName: 'requirements.txt (※ 아래 버전 숫자는 예시 · 내 PC에서 pip freeze로 생성)',
      manifest: '# 아래 숫자는 예시이며, 실제 파일은 내 PC 가상환경에서\n# pip freeze > requirements.txt 명령으로 직접 생성합니다!\npandas==2.2.3\nopenpyxl==3.1.5\npillow==11.1.0\nmatplotlib==3.10.0',
      reproduce: '# 1) 내 PC에서 현재 설치 목록 저장: pip freeze > requirements.txt\n# 2) 다른 PC에서 일괄 복제 설치:     pip install -r requirements.txt'
    },
    pyAi: {
      eco: 'Python (pip · uv)',
      label: '로컬 PDF 파싱 & MCP 제작 (docling + mcp)',
      install: 'python -m pip install docling "mcp>=2" openai\n# (uv 사용 시: uv add docling "mcp>=2" openai)',
      manifestName: 'requirements.txt (※ 아래 버전 숫자는 예시 · pip freeze로 생성)',
      manifest: '# 버전 숫자는 예시 — 최신 파이썬과 충돌을 막으려면\n# 먼저 설치 후 pip freeze > requirements.txt로 기록하세요.\ndocling>=2.0.0\nmcp>=2.0.0\nopenai>=1.60.0',
      reproduce: 'pip install -r requirements.txt'
    },
    jsWeb: {
      eco: 'JavaScript / Node.js (npm · npx)',
      label: '웹앱·React 프로젝트 (vite + tailwindcss)',
      install: 'npm install tailwindcss lucide-react\n# (설치 없이 1회 실행은 npx)\nnpx create-vite@latest my-app',
      manifestName: 'package.json (부품 명세서)',
      manifest: '{\n  "name": "my-web-app",\n  "dependencies": {\n    "lucide-react": "^0.460.0"\n  },\n  "devDependencies": {\n    "tailwindcss": "^4.0.0"\n  }\n}',
      reproduce: '# GitHub에서 내려받은 프로젝트 부품 일괄 설치\nnpm install'
    },
    jsMcp: {
      eco: 'JavaScript / Node.js (npx)',
      label: 'MCP 서버·디버거 무설치 1회 실행 (npx)',
      install: '# 내 PC에 영구 설치하지 않고 1회 실행\nnpx -y @modelcontextprotocol/server-filesystem D:/AI_Workspace_Copy\nnpx @modelcontextprotocol/inspector',
      manifestName: 'npx 동작 원리 메모',
      manifest: 'npm install = 폴더(node_modules)에 정식 설치\nnpx         = 임시로 내려받아 1회 실행 후 종료',
      reproduce: '# Node.js(LTS)가 설치되어 있으면 npm과 npx를 함께 쓸 수 있습니다.'
    }
  };

  W.registerUnit('5-6', {
    analogy: {
      tag: '5-6 역할 비유 · 나사·모터를 직접 깎지 않고 검증된 부품을 한 줄로 주문하고, 목록표(BOM)로 복제하는 "글로벌 부품 마켓"',
      text: '엑셀 읽기나 PDF 변환 코드를 처음부터 짤 필요 없이, 파이썬 마켓(PyPI)에서는 `pip`, 자바스크립트 마켓(npm)에서는 `npm` 한 줄로 남이 만든 부품을 설치하고, 부품 목록표만 남기면 다른 PC에서도 똑같이 조립됩니다.'
    },
    videos: [
      { id: 'o31RQ5KYlOM', title: '파이썬 가상환경 완벽 가이드 (7:32 ~ 12:50 패키지 설치와 requirements.txt)', ch: '라이프업AI · 14분' },
      { id: 'zJoqLKnq7oM', title: '파이썬의 패키지 매니저 pip 사용법 (0:34 ~ 9:04)', ch: '달레의 코드 · 9분' }
    ],
    popups: [
      { step: '01 · 부품 마켓 (Registry)', title: 'PyPI (파이썬) & npm Registry (자바스크립트)', desc: '전 세계 개발자들이 공개해 둔 수십만 개 오픈소스 라이브러리(부품)가 모여 있는 온라인 공식 앱스토어입니다.', ex: '마켓 비유: 파이썬의 앱스토어가 `PyPI`, 자바스크립트의 앱스토어가 `npm`입니다.' },
      { step: '02 · 주문 배달원', title: 'pip / uv (Python) · npm / pnpm (JS)', desc: '터미널에 `pip install pandas`나 `npm install`을 치면, 필요한 부품뿐 아니라 그 부품이 의존하는 하위 부품까지 버전을 맞춰 함께 설치합니다.', ex: '배달 비유: 책상을 주문하면 필요한 나사와 육각 렌치까지 세트로 챙겨 배달해 줍니다.' },
      { step: '03 · 부품 명세서 (BOM)', title: '`requirements.txt` & `package.json` + Lock 파일', desc: '무거운 설치 폴더(`.venv`, `node_modules`)를 GitHub에 올리지 않고, "무슨 부품 몇 버전을 썼는지" 적은 얇은 명세서(BOM) 파일만 공유합니다. `requirements.txt`는 손으로 버전을 외워 적지 말고 내 PC에서 `pip freeze > requirements.txt`로 만듭니다.', ex: '복제 비유: 완제품 창고를 택배로 보내는 대신 1장짜리 부품 목록표만 보내면 동료 PC가 똑같이 설치합니다.' },
      { step: '04 · 1회용 실행기', title: '`npx` (JS) & `uvx` (Python)', desc: '가끔 쓰는 도구나 MCP 서버를 내 PC에 영구 설치하지 않고, 임시 공간에 내려받아 실행만 하고 깔끔하게 끝내는 명령어입니다.', ex: '렌탈 비유: 일 년에 한 번 쓸 특수 공구는 사지 않고 잠깐 빌려 쓰는 `npx` / `uvx`입니다.' }
    ],
    tools: [
      mkTool('파이썬 공식 패키지 관리자', 'pip & PyPI (pypi.org)', ['파이썬 필수', '기본 내장', '윈도우 실행 가능'],
        '파이썬을 설치하면 기본으로 따라오는 표준 패키지 설치 도구입니다. `pip install 패키지명`과 `pip freeze > requirements.txt` 두 줄이 핵심입니다.',
        '7-1 엑셀(`pandas`, `openpyxl`), 7-4 그림(`pillow`), 차트(`matplotlib`) 등 파이썬 라이브러리를 설치할 때',
        '항상 5-3에서 만든 가상환경 `(.venv)`을 켠 상태에서 `python -m pip install`을 실행하세요.',
        '사내 방화벽 인증서 오류가 나면 회사 IT팀의 사내 프록시·루트 인증서 안내를 먼저 확인하세요.'),
      mkTool('차세대 파이썬 초고속 관리자', 'uv & uvx', ['빠른 속도', '완전 무료', '윈도우 실행 가능'],
        '`pip`보다 훨씬 빠르게 패키지를 설치하고, 버전 충돌을 정밀하게 계산해 `pyproject.toml`과 `uv.lock`으로 일관된 재현성을 돕습니다.',
        '패키지 의존성 충돌을 줄이거나 파이썬 기반 CLI·MCP(`uvx`)를 깔끔하게 실행할 때',
        '`uv add pandas openpyxl` 한 줄이면 가상환경과 명세서 기록까지 함께 처리됩니다.',
        '기존 `requirements.txt`도 `uv pip install -r requirements.txt`로 호환 설치됩니다.'),
      mkTool('자바스크립트 표준 관리자', 'npm & npx (Node.js 기본 포함)', ['웹·MCP 필수', '완전 무료', '윈도우 실행 가능'],
        'Node.js를 설치하면 함께 깔리는 자바스크립트 패키지 관리자입니다. React·Tailwind 같은 웹 도구는 물론 `npx` 기반 로컬 MCP 서버 실행에 쓰입니다.',
        '웹 프론트엔드 프로젝트를 띄우거나 `npx` 기반 로컬 MCP 서버를 실행할 때',
        'nodejs.org에서 안정판인 **LTS** 버전을 설치한 뒤 터미널에서 `npm -v`가 출력되는지 확인하세요.',
        '`node_modules` 폴더는 파일 수가 매우 많으므로 절대로 GitHub에 올리지 말고 `.gitignore`에 넣으세요.'),
      mkTool('디스크 절약 JS 관리자', 'pnpm', ['웹 실무 인기', '완전 무료', '윈도우 실행 가능'],
        '프로젝트마다 같은 `node_modules` 파일을 중복 복사하지 않고 공용 저장소에서 링크로 연결해 설치 속도와 SSD 용량을 아껴줍니다.',
        '웹앱 프로젝트를 여러 개 만들면서 `node_modules` 용량이 부담스러울 때',
        'Node.js가 깔려 있다면 `npm install -g pnpm` 설치 후 `npm` 대신 `pnpm install`로 쓰면 됩니다.',
        '현대 오픈소스 웹 프로젝트(Next.js, Vite 등)에서 폭넓게 지원됩니다.'),
      mkTool('윈도우 앱 한 줄 설치 관리자', 'winget (윈도우 11 기본 내장)', ['윈도우 팁', '기본 내장', '윈도우 실행 가능'],
        '브라우저로 사이트 찾아 들어가 Next를 연타하지 않고, 터미널 한 줄(`winget install Git.Git`)로 VS Code·Git·Docker 등을 설치·업데이트합니다.',
        '새 윈도우 PC에서 필수 개발 도구 여러 개를 빠르게 세팅하고 싶을 때',
        'PowerShell에 `winget upgrade --all`을 치면 설치된 주요 앱을 한꺼번에 최신 보안 버전으로 올릴 수 있습니다.',
        '공식 마이크로소프트 저장소에서 검증된 설치 파일을 받으므로 가짜 광고 다운로드 함정을 피할 수 있습니다.'),
      mkTool('유료 · 기업용 사내 패키지 저장소 · 보안 스캔', 'JFrog Artifactory / Snyk / Socket.dev Pro', ['확장 후보', '기업 보안', '폐쇄망·스캔'],
        '폐쇄망 내부 사설 PyPI·npm 미러 운영(Artifactory)과 악성·취약 패키지 자동 탐지(Snyk·Socket)를 제공합니다.',
        '인터넷이 막힌 기업 내부망 운영이나 외부 공개 서비스 패키지 보안을 상시 감시할 때',
        '개인 프로젝트는 GitHub 무료 기본 기능인 Dependabot만 켜두어도 취약한 부품 알림을 받을 수 있습니다.', 'paid')
    ],
    initialState: { key: 'pyExcel' },
    handlers: {
      setKey: function (s, wiki, k) { s.key = k; wiki.renderMain(); },
      copyInstall: function (s, wiki) {
        var cur = PKG_RECIPES_5_6[s.key] || PKG_RECIPES_5_6.pyExcel;
        wiki.copyText(cur.install, '패키지 설치 명령어가 복사되었습니다.');
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('5-6');
      var cur = PKG_RECIPES_5_6[s.key] || PKG_RECIPES_5_6.pyExcel;
      return buildUnitPage(u, wiki, {
        headline: '패키지 관리자(pip · npm)는 남이 만든 검증 부품을<br/>명령어 한 줄로 설치·조립해 주는 "글로벌 부품 마켓"입니다.',
        sub: '엑셀 읽기, 그림 비교, PDF 파싱, MCP 실행까지 모든 현대 자동화는 오픈소스 부품을 조립해 만듭니다. Python의 `pip/uv`와 JavaScript의 `npm/npx` 원리를 부품 목록표(BOM) 관점으로 이해합니다.',
        heroRows: [
          { k: 'Python = pip(uv) / JS = npm(npx)', v: '파이썬 부품은 `python -m pip install`(또는 `uv add`), 자바스크립트 부품은 `npm install`로 공식 마켓에서 가져옵니다.' },
          { k: '부품 명세서(BOM)만 Git에 올리기', v: '무거운 설치 폴더(`.venv`, `node_modules`)는 빼고 얇은 `requirements.txt`(`pip freeze > requirements.txt`로 생성)·`package.json`만 공유하세요.' },
          { k: '설치 없이 1회 실행 = npx · uvx', v: '4장의 MCP 서버나 디버거(`@modelcontextprotocol/inspector`)는 내 PC를 어지럽히지 않도록 `npx`·`uvx`로 임시 실행합니다.' }
        ],
        terms: ['가상환경', 'Git', 'MCP', 'JSON'],
        diagTitle: '글로벌 마켓에서 부품을 설치하고 목록표(BOM)로 복제하는 4단계',
        diagSub: '부품은 마켓에서 받고, Git에는 1장짜리 명세서만 올려 용량과 호환성을 동시에 챙깁니다.',
        svgNodes: [
          { top: '부품 주문 명령', mono: 'pip / uv / npm', title: '1. 한 줄 설치 요청', sub: '필요한 라이브러리 지정' },
          { top: '공식 부품 마켓', mono: 'PyPI / npm Registry', title: '2. 의존성 자동 해결', sub: '하위 부품까지 세트 설치', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: 'BOM 명세서 기록', mono: 'pip freeze > req.txt', title: '3. 버전 목록 저장', sub: '내 PC 실제 버전 기록' },
          { top: '다른 PC 복제', mono: 'install -r / npm i', title: '4. 동일 환경 재현', sub: '다른 PC에서도 똑같이 실행' }
        ],
        cmpTitle: 'Python (pip · uv) vs JavaScript (npm · npx) 핵심 대응표',
        cmpHead: ['역할', 'Python 생태계', 'JavaScript (Node.js) 생태계'],
        cmpRows: [
          ['부품 마켓', 'PyPI (pypi.org)', 'npm Registry (npmjs.com)'],
          ['설치 명령어', '`pip install` / `uv add`', '`npm install` / `pnpm add`'],
          ['1회 임시 실행', '`uvx 도구명`', '`npx 도구명`'],
          ['BOM 명세서', '`requirements.txt` / `pyproject.toml`', '`package.json` / `package-lock.json`'],
          ['Git 제외 폴더', '`.venv/`', '`node_modules/`']
        ],
        qas: [
          ['Q. 패키지 이름 철자를 한 글자 틀려서 설치하면 위험한가요?', '<strong>주의해야 합니다!</strong> 유명 패키지 철자를 살짝 바꾼 악성 사칭 패키지(Typosquatting)가 올라오는 경우가 있습니다. 항상 <strong>공식 문서의 철자를 복사</strong>해 설치하세요.'],
          ['Q. GitHub에서 남의 파이썬 프로젝트를 받았는데 실행하자마자 모듈이 없다고 떠요!', '정상입니다! GitHub에는 무거운 부품 폴더가 빠져 있으므로, 먼저 가상환경을 켠 뒤 <strong><code>pip install -r requirements.txt</code></strong>(JS는 <strong><code>npm install</code></strong>)를 한 번 실행해 부품을 설치하면 돌아갑니다.']
        ],
        labDesc: '실전 설치 명령어 참고 도구입니다. 7장 실습을 포함한 4가지 목적을 골라 설치 명령어, 부품 명세서, 복제 명령어를 확인하고 복사해 보세요.',
        summary: [
          '<strong>pip/uv</strong>는 파이썬, <strong>npm/npx</strong>는 자바스크립트(Node.js)의 글로벌 오픈소스 부품 관리자입니다.',
          '<strong>`.venv`와 `node_modules`</strong>는 GitHub에 올리지 말고, 내 PC에서 <strong>`pip freeze > requirements.txt`</strong>로 만든 명세서만 공유하세요.',
          '내려받은 프로젝트는 실행 전 항상 <strong>`pip install -r requirements.txt`</strong> 또는 <strong>`npm install`</strong>부터 실행합니다.'
        ],
        refs: [
          { name: 'Python pip 공식 문서', url: 'https://pip.pypa.io/en/stable/' },
          { name: 'npm 공식 문서', url: 'https://docs.npmjs.com/' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>생태계 &amp; 실무 부품 조합 선택</span><span style="color:var(--blue);">' + wiki.esc(cur.eco) + '</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(PKG_RECIPES_5_6).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.key === k ? 'active' : '') + '" onclick="wikiAct(\'5-6\',\'setKey\',\'' + k + '\')">' + wiki.esc(PKG_RECIPES_5_6[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<pre class="code-pre">' + wiki.esc(cur.install) + '</pre>' +
              '<button type="button" class="pill-btn primary" onclick="wikiAct(\'5-6\',\'copyInstall\')">설치 명령어 복사</button>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>' + wiki.esc(cur.manifestName) + '</span><span style="color:var(--green);">BOM FILE</span></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(cur.manifest) + '</pre>' +
              '<pre class="code-pre" style="color:#30D158;">' + wiki.esc(cur.reproduce) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 5-7: 환경변수(.env)와 API 키 보안 (8-C .gitignore 한계 · git rm --cached .env 추가)
  // ===========================================================================
  function buildEnvSnippet5_7(s) {
    var pyCode = s.useEnv
      ? 'import os\nfrom dotenv import load_dotenv\n\nload_dotenv()  # .env 금고 파일에서 안전하게 읽기\nAPI_KEY = os.getenv("MY_AI_API_KEY")\nDB_PASS = os.getenv("LOCAL_DB_PASS")'
      : '# [절대 금지! 하드코딩된 비밀번호 예시]\nAPI_KEY = "sk-EXPOSED_FAKE_SECRET_KEY_1234"\nDB_PASS = "CafeAdmin2026!#"';
    var gitignore = s.inGitignore
      ? '# .gitignore (Git 업로드 제외 목록 — 첫 커밋 전에 반드시 생성!)\n.env\n.env.local\n.venv/\nnode_modules/\n# ※ 이미 커밋해 버린 .env는 아래 명령으로 추적을 끊고 키를 즉시 폐기!\n# git rm --cached .env'
      : '# .gitignore 없음 -> git push 하는 순간 .env 금고가 원격 저장소에 그대로 올라갑니다!';
    var example = s.hasExample
      ? '# .env.example (실제 키를 비운 공유용 양식 — GitHub 업로드 가능)\nMY_AI_API_KEY=여기에_본인_API_키_입력\nLOCAL_DB_PASS=로컬_DB_비밀번호_입력'
      : '# .env.example 없음 (다른 PC에서 어떤 환경변수 이름이 필요한지 코드를 뒤져야 함)';
    return { pyCode: pyCode, gitignore: gitignore, example: example };
  }

  W.registerUnit('5-7', {
    analogy: {
      tag: '5-7 역할 비유 · 설계도(코드)에 금고 비밀번호를 적지 않고, "따로 잠근 금고(.env)"에서 꺼내 쓰며 반출 시 금고는 빼놓기(.gitignore)',
      text: 'API 키나 DB 비밀번호를 코드 안에 그대로 적어(하드코딩) GitHub에 올리면 자동 스캔 봇에 금방 노출되어 과금·보안 사고가 납니다. 비밀 키는 `.env` 금고에 넣고, 첫 커밋 전에 `.gitignore`로 반출을 막아야 합니다.'
    },
    videos: [
      { id: 'N567lb0nNd0', title: '환경변수 뜻 모르겠으면 이거 보세요 (40초 핵심)', ch: '1분 뚝딱 바이브코딩 · 1분' },
      { id: 'HQYTc-27Vik', title: '깃허브에 올라간 민감한 정보(API 키) 긴급 대처법', ch: 'Kenu Heo · 5분' },
      { id: 'glfNqZQGlUA', title: '프로그램 소스에 비번, API 키 하드코딩 피하는 법 (#환경변수)', ch: 'Kenu Heo · 13분' }
    ],
    popups: [
      { step: '01 · 최악의 실수', title: '하드코딩 (코드 안에 열쇠 직접 적기)', desc: '`api_key = "sk-..."`처럼 코드 파일에 진짜 키를 적어두면, 화면 공유·파일 전달·GitHub 업로드 순간 키가 노출됩니다.', ex: '금고 비유: 건물 도면 표지에 금고 비밀번호를 크게 적어 배포하는 것과 같습니다.' },
      { step: '02 · 비밀 금고 파일', title: '`.env` 파일 + `os.getenv()`', desc: '코드와 분리된 `.env` 파일에 `MY_AI_API_KEY=실제키`를 적어두고, 파이썬(`python-dotenv`)이나 Node.js가 실행 시점에만 금고에서 읽어옵니다.', ex: '금고 비유: 코드에는 "금고의 `MY_AI_API_KEY` 칸을 열어라"라는 지시만 적고 진짜 열쇠는 내 PC `.env`에만 둡니다.' },
      { step: '03 · .gitignore의 중요한 한계!', title: '이미 커밋한 `.env`는 `.gitignore`만으로는 안 빠짐!', desc: '프로젝트 첫 커밋 전에 `.gitignore`에 `.env`를 적어야 합니다. 만약 실수로 `.env`를 이미 한 번 커밋했다면, `.gitignore`에 뒤늦게 적어도 계속 추적되므로 반드시 **`git rm --cached .env`**로 추적을 끊고 커밋해야 합니다.', ex: '핵심 주의: `.gitignore`는 "아직 추적되지 않은 새 파일"만 무시합니다!' },
      { step: '04 · 이미 유출됐을 때', title: '삭제 커밋보다 "즉시 키 폐기(Revoke)"가 1순위!', desc: '실수로 GitHub에 API 키를 올렸다면 파일을 지우고 다시 Push해도 과거 커밋 기록에 키가 남습니다. 망설이지 말고 <strong>AI·클라우드 콘솔에서 그 키를 즉시 폐기(Delete/Revoke)하고 새 키를 재발급</strong>하세요.', ex: '응급 수칙: 카드 번호가 유출되면 영수증을 찢는 게 아니라 즉시 카드 정지·재발급하는 것과 똑같습니다.' }
    ],
    tools: [
      mkTool('파이썬 .env 읽기 표준', 'python-dotenv', ['파이썬 필수', '완전 무료', '윈도우 실행 가능'],
        '파이썬 코드 맨 위에 `from dotenv import load_dotenv; load_dotenv()` 두 줄만 넣으면 같은 폴더의 `.env` 비밀 키를 환경변수로 안전하게 불러옵니다.',
        '파이썬 자동화 스크립트나 백엔드에서 API 키와 DB 비밀번호를 코드와 분리할 때',
        '`pip install python-dotenv` 설치 후 `os.getenv("MY_AI_API_KEY")`로 키를 꺼내 쓰세요.',
        'Node.js 최신 버전은 별도 패키지 없이 `node --env-file=.env app.js`로 기본 지원합니다.'),
      mkTool('자동 .gitignore 생성기', 'gitignore.io', ['입문 추천', '완전 무료', '설치 불필요'],
        '쓰는 언어와 도구(`Python`, `Node`, `Windows`, `VisualStudioCode`)만 고르면 `.env`, `.venv`, `node_modules` 등이 담긴 `.gitignore` 초안을 만들어 줍니다.',
        '새 프로젝트를 시작할 때 GitHub에 올리면 안 되는 민감·임시 파일 목록을 첫 커밋 전에 만들 때',
        '생성된 텍스트를 프로젝트 최상위 폴더에 `.gitignore` 파일로 저장하고 맨 위에 `.env`가 있는지 꼭 확인하세요.',
        '이미 커밋된 `.env`가 있다면 `git rm --cached .env`로 추적을 해제하고, 원격에 올라갔다면 즉시 키를 폐기하세요.'),
      mkTool('GitHub 비밀 키 유출 자동 차단', 'GitHub Push Protection (무료 기본)', ['자동 방어', '완전 무료', '외부 클라우드'],
        '실수로 주요 AI·클라우드 API 키 패턴이 코드에 섞인 채 `git push`를 누르면, GitHub가 업로드 직전에 감지해 Push를 막아줍니다.',
        '실수로 키를 커밋해 버리는 사고를 한 겹 더 방어하고 싶을 때',
        'GitHub 저장소 Settings → Code security에서 "Secret scanning & Push protection"이 켜져 있는지 확인하세요.',
        '로컬 PC 커밋 전 단계에서 미리 점검하려면 무료 오픈소스 `gitleaks`를 보조로 쓸 수 있습니다.'),
      mkTool('OS 환경변수 & API 월 예산 한도', 'Windows 환경변수 + API Budget Cap', ['필수 안전망', '기본 내장', '윈도우 실행 가능'],
        'API 키를 OS 환경변수에 등록할 수 있으며, 유료 AI API 콘솔에서는 반드시 **월 최대 지출 한도(Hard Budget Cap)**를 걸어두어 과금 사고를 예방합니다.',
        '무한 루프나 예기치 않은 키 유출 시 과금 폭탄을 이중으로 차단할 때',
        'API 결제 설정에서 월 한도(예: $10)와 알림 메일을 먼저 설정하세요.',
        '프론트엔드 HTML/JS 파일은 브라우저에 코드가 공개되므로 비밀 API 키를 프론트 코드에 넣지 마세요!'),
      mkTool('유료 · 팀 비밀 키 중앙 금고', 'Doppler / Infisical / AWS Secrets Manager', ['확장 후보', '팀 보안', '클라우드·셀프호스팅'],
        '팀원끼리 `.env`를 메신저로 주고받는 위험한 관행을 없애고, 암호화된 중앙 금고에서 권한이 있는 PC와 배포 서버로 환경변수를 주입합니다.',
        '여러 명이 함께 쓰는 프로젝트나 클라우드 배포 서버의 API 키를 안전하게 관리·교체할 때',
        '소규모 팀 무료 플랜이나 오픈소스 Infisical 셀프호스팅으로 먼저 테스트해 볼 수 있습니다.', 'paid')
    ],
    initialState: { useEnv: true, inGitignore: true, hasExample: true },
    handlers: {
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); },
      copyBundle: function (s, wiki) {
        var b = buildEnvSnippet5_7(s);
        wiki.copyText(b.pyCode + '\n\n' + b.gitignore + '\n\n' + b.example, '안전한 .env + .gitignore 템플릿이 복사되었습니다.');
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('5-7');
      var b = buildEnvSnippet5_7(s);
      var safe = s.useEnv && s.inGitignore;
      var statusTxt = safe
        ? (s.hasExample ? '보안 기본 점검 통과 (키 분리 · 반출 차단 · 협업 양식 준비)' : '보안 기본 통과 (.env.example 추가 권장)')
        : (!s.useEnv ? '치명적 유출 위험 · 코드에 실제 키가 평문 노출됨!' : '치명적 유출 위험 · .env가 GitHub에 그대로 올라감!');
      var stCol = safe ? 'var(--green)' : 'var(--red)';
      return buildUnitPage(u, wiki, {
        headline: '코드에 API 키를 적으면 자동 봇에 금방 노출됩니다 —<br/>".env 금고 + 첫 커밋 전 .gitignore + 유출 시 즉시 키 폐기"가 철칙입니다.',
        sub: '초보자가 가장 비싼 수업료를 내는 사고가 "API 키 GitHub 유출"입니다. 3개 파일(`.env`, `.gitignore`, `.env.example`) 규칙과 `.gitignore`의 함정(`git rm --cached`)까지 정확히 익힙니다.',
        heroRows: [
          { k: '절대 금지: 하드코딩', v: '파이썬·JS·HTML 코드 안에 실제 열쇠를 직접 적지 말고 <code>os.getenv("키이름")</code>으로 금고에서 읽어옵니다.' },
          { k: '`.gitignore`의 한계 주의!', v: '`.env`를 <strong>이미 커밋한 뒤</strong> 나중에 `.gitignore`에 추가해도 Git 추적이 계속 남습니다. 반드시 <strong><code>git rm --cached .env</code></strong>로 추적을 끊어야 합니다.' },
          { k: '유출 시 1순위 응급처치', v: '실수로 원격 저장소에 키가 올라갔다면 커밋 삭제보다 <strong>먼저 AI·클라우드 콘솔에서 그 키를 즉시 폐기(Revoke)하고 새 키를 재발급</strong>하세요!' }
        ],
        terms: ['환경변수', 'API', 'Git', 'GitHub'],
        diagTitle: '비밀 키를 코드와 분리해 안전하게 실행·배포하는 4단계 보안 구조',
        diagSub: '내 PC의 `.env` 금고는 차단막(`.gitignore`) 뒤에 남기고, 코드와 빈 양식(`.env.example`)만 공유합니다.',
        svgNodes: [
          { top: '로컬 비밀 금고', mono: '.env (실제 API 키)', title: '1. 열쇠 분리 보관', sub: '내 PC에만 두는 텍스트 금고', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '코드 안전 참조', mono: 'os.getenv("KEY")', title: '2. 코드에 이름만 기재', sub: '평문 비밀번호 노출 방지' },
          { top: '반출 차단 · 한계 주의', mono: '.gitignore / git rm --cached', title: '3. Git 업로드 차단', sub: '첫 커밋 전 등록 필수' },
          { top: '유출 대응 · 과금 한도', mono: '즉시 폐기 + 월 예산 한도', title: '4. 이중 안전망', sub: '유출 시 Revoke가 1순위' }
        ],
        cmpTitle: '파일별 GitHub 업로드 허용 여부 한눈에 보기',
        cmpHead: ['파일 이름', '담겨 있는 내용', 'GitHub에 올려도 되나요?'],
        cmpRows: [
          ['`.env`', '진짜 API 키, DB 비밀번호, 토큰', '절대 금지! (첫 커밋 전 `.gitignore` 등록)'],
          ['`.env.example`', '키 이름표만 있고 값은 비워둔 양식', '올리기 권장 (다른 PC 세팅 가이드)'],
          ['`.gitignore`', 'Git이 무시할 파일·폴더 목록', '반드시 올려서 프로젝트 전체 보호'],
          ['`app.py` (코드)', '`os.getenv("KEY")` 참조 코드', '실제 키가 없으므로 안전하게 공유 가능']
        ],
        qas: [
          ['Q. `.env`를 이미 커밋해 버렸는데 `.gitignore`에 추가하면 해결되나요?', '<strong>아닙니다!</strong> `.gitignore`는 아직 추적되지 않은 새 파일만 무시하므로 이미 커밋된 `.env`는 계속 추적됩니다. ① <strong><code>git rm --cached .env</code></strong> 후 커밋해 추적을 끊고 ② 이미 GitHub에 Push했다면 <strong>즉시 해당 키를 폐기(Revoke)하고 새 키로 교체</strong>해야 합니다.'],
          ['Q. 정적 웹사이트(프론트엔드 HTML/JS)에 내 AI API 키를 넣으면 안 되나요?', '<strong>절대 안 됩니다!</strong> GitHub Pages 같은 프론트엔드 사이트 코드는 방문자 누구나 F12로 그대로 봅니다. AI API 키는 반드시 <strong>백엔드 서버(1-5)</strong>나 <strong>내 PC 로컬 실행</strong>의 환경변수에만 숨겨야 합니다.']
        ],
        labDesc: '교육용 보안 점검 시뮬레이션입니다. 스위치 3개를 켜고 꺼보며 유출 위험과 `.env`·`.gitignore`·`git rm --cached` 템플릿을 확인하고 복사해 보세요.',
        summary: [
          '진짜 API 키와 비밀번호는 코드에 직접 쓰지 말고 <strong>`.env` 파일</strong>에 분리해 `os.getenv()`로 읽어오세요.',
          '<strong>첫 커밋 전 `.gitignore`에 `.env`를 등록</strong>하세요. 이미 커밋했다면 <strong>`git rm --cached .env`</strong>로 추적을 끊어야 합니다.',
          '실수로 GitHub에 키가 올라갔다면 지우기 전에 <strong>무조건 AI 콘솔에서 해당 키부터 즉시 폐기(Revoke)</strong>하고 월 예산 한도를 걸어두세요.'
        ],
        refs: [
          { name: 'GitHub Push Protection 공식 문서', url: 'https://docs.github.com/ko/code-security/secret-scanning/introduction/about-push-protection' },
          { name: 'Git .gitignore 공식 문서', url: 'https://git-scm.com/docs/gitignore' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>API 키 보안 체크리스트 스위치</span><span style="color:' + stCol + ';">' + (safe ? 'SAFE' : 'LEAK DANGER') + '</span></div>' +
            '<div class="lab-body">' +
              '<label class="ios-toggle-row"><span><strong>1. 환경변수 분리 (`os.getenv`)</strong> · 하드코딩 금지</span><input type="checkbox" class="ios-switch" ' + (s.useEnv ? 'checked' : '') + ' onchange="wikiAct(\'5-7\',\'toggle\',\'useEnv\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>2. `.gitignore`에 `.env` 등록</strong> · 반출 차단</span><input type="checkbox" class="ios-switch" ' + (s.inGitignore ? 'checked' : '') + ' onchange="wikiAct(\'5-7\',\'toggle\',\'inGitignore\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>3. `.env.example` 템플릿 작성</strong> · 빈 양식만 공유</span><input type="checkbox" class="ios-switch" ' + (s.hasExample ? 'checked' : '') + ' onchange="wikiAct(\'5-7\',\'toggle\',\'hasExample\')" /></label>' +
              '<div style="padding:13px 15px;border-radius:12px;background:var(--card-2);border-left:4px solid ' + stCol + ';font-size:14px;font-weight:700;color:' + stCol + ';">' + wiki.esc(statusTxt) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>생성된 보안 코드 · .gitignore</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'5-7\',\'copyBundle\')">템플릿 복사</button></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(b.pyCode) + '</pre>' +
              '<pre class="code-pre" style="color:' + (s.inGitignore ? '#30D158' : '#FF453A') + ';">' + wiki.esc(b.gitignore) + '</pre>' +
              '<pre class="code-pre" style="color:#A1A1A6;">' + wiki.esc(b.example) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 5-8: 도커(Docker) 컨테이너 기초 (P1-23, GPT #4 Docker Desktop 소기업 조건)
  // ===========================================================================
  function buildCompose5_8(s) {
    var lines = [
      '# ※ 개인 PC 보안 권장: 포트 앞에 127.0.0.1을 붙여 내 PC에서만 접속되게 잠급니다.',
      '# ※ 이미지 태그는 :latest 대신 도입 시점의 공식 안정 버전 번호로 고정하는 것이 안전합니다.',
      'services:'
    ];
    if (s.webui) {
      lines.push(
        '  open-webui:',
        '    image: ghcr.io/open-webui/open-webui:v0.6.5   # 공식 릴리스 최신 안정 버전으로 고정',
        '    ports: ["127.0.0.1:3000:8080"]                # 내 PC http://localhost:3000 전용',
        '    volumes: ["open-webui-data:/app/backend/data"] # 대화·문서 영구 보존',
        '    restart: unless-stopped'
      );
    }
    if (s.n8n) {
      lines.push(
        '  n8n:',
        '    image: docker.n8n.io/n8nio/n8n:1.82.0         # 공식 릴리스 최신 안정 버전으로 고정',
        '    ports: ["127.0.0.1:5678:5678"]                # 내 PC http://localhost:5678 전용',
        '    volumes: ["n8n-data:/home/node/.n8n"]         # 워크플로우 영구 보존',
        '    restart: unless-stopped'
      );
    }
    if (s.qdrant) {
      lines.push(
        '  qdrant:',
        '    image: qdrant/qdrant:v1.13.4                  # 공식 릴리스 최신 안정 버전으로 고정',
        '    ports: ["127.0.0.1:6333:6333"]                # 내 PC localhost:6333/dashboard 전용',
        '    volumes: ["qdrant-data:/qdrant/storage"]',
        '    restart: unless-stopped'
      );
    }
    if (lines.length === 3) {
      return '# 왼쪽에서 띄울 AI·자동화 컨테이너를 1개 이상 선택해 주세요!';
    }
    var vols = [];
    if (s.webui) vols.push('  open-webui-data:');
    if (s.n8n) vols.push('  n8n-data:');
    if (s.qdrant) vols.push('  qdrant-data:');
    return lines.join('\n') +
      '\n\nvolumes:\n' + vols.join('\n') +
      '\n\n# 실행: docker compose up -d\n# 종료(데이터 유지): docker compose down\n# ★ 주의: docker compose down -v 는 볼륨 데이터까지 모두 삭제합니다!';
  }

  W.registerUnit('5-8', {
    analogy: {
      tag: '5-8 역할 비유 · 프로그램·파이썬·설정을 규격 상자에 통째로 밀봉해 어느 PC·서버에 올려도 똑같이 돌아가는 "국제 표준 화물 컨테이너"',
      text: 'Open WebUI, n8n, Qdrant 같은 최신 AI 도구를 직접 설치하려면 온갖 버전 오류와 싸워야 합니다. 도커(Docker)는 실행 환경까지 밀봉된 완성 상자(이미지)를 내려받아 `docker compose up -d` 한 줄로 띄우고 깔끔히 관리하는 표준 기술입니다.'
    },
    videos: [
      { id: 'eRfHp16qJq8', title: '개발자를 위한 쉬운 도커 | 컨테이너 · 도커 개념 쉽게 이해하기', ch: '인프런 · 7분' },
      { id: 'LXJhA3VWXFA', title: '도커 한 방에 정리 (0:25 ~ 8:14 핵심 개념)', ch: '드림코딩 · 21분' }
    ],
    popups: [
      { step: '01 · 붕어빵 틀 (Image)', title: '도커 이미지 (버전 번호 고정 권장!)', desc: '운영체제 조각 + 파이썬/노드 + 프로그램 코드가 세팅되어 굳어 있는 읽기 전용 원본 패키지입니다. 실무에서는 `:latest` 대신 `:1.82.0`처럼 버전 번호를 고정해야 예기치 않은 업데이트 깨짐을 막습니다.', ex: '화물 비유: 공장에서 출고 직전 버전 번호를 찍어 밀봉한 규격 제품 틀입니다.' },
      { step: '02 · 실행 중인 상자 (Container)', title: '도커 컨테이너 & `127.0.0.1` 포트 잠금', desc: '이미지 틀에서 찍어내 실행 중인 격리 앱입니다. 개인 PC에서는 `"3000:8080"` 대신 <strong>`"127.0.0.1:3000:8080"`</strong>처럼 적어 같은 와이파이의 다른 PC에서 무단 접속하지 못하게 잠그는 것이 안전합니다.', ex: '보안 주의: `127.0.0.1:` 없이 포트만 열면 같은 사내망·카페 와이파이의 다른 기기가 내 컨테이너에 접속할 수 있습니다!' },
      { step: '03 · 데이터 영구 금고 (Volume)', title: '볼륨 마운트 & `down -v` 삭제 경고!', desc: '컨테이너를 지우면 내부 파일도 사라지므로 대화·워크플로우·DB는 반드시 `volumes:`로 영구 보존합니다. 또한 **`docker compose down`**은 데이터를 유지하지만 **`docker compose down -v`**는 볼륨 데이터까지 모두 지우므로 절대 함부로 치지 마세요!', ex: '데이터 보호: `-v` 옵션은 "볼륨(데이터)까지 초기화 삭제"라는 위험한 스위치입니다.' },
      { step: '04 · 다중 상자 한 방 실행', title: 'Docker Compose (`docker-compose.yml`)', desc: 'Open WebUI + n8n + 벡터DB처럼 여러 컨테이너와 포트·볼륨을 YAML 설계도 1장에 적어두고 `docker compose up -d` 한 줄로 함께 켜고 끕니다.', ex: '4-6 연계: Docker 안의 n8n에서 내 PC Ollama에 연결할 때는 `http://host.docker.internal:11434`를 씁니다!' }
    ],
    tools: [
      mkTool('윈도우 입문자 도커 앱 (조건부 무료)', 'Docker Desktop (소기업·개인 조건부 무료 · Docker Engine과 구분)', ['입문 추천', '조건부 무료', '윈도우 실행 가능'],
        '예쁜 윈도우 화면에서 실행 중인 컨테이너 목록, 실시간 로그, 시작·정지 버튼을 클릭으로 관리합니다. **※ 소기업 무료 조건: 직원 250명 미만 "동시에" 연매출 미화 1천만 달러 미만** (둘 중 하나라도 초과 시 유료 구독 필요 · 오픈소스 **Docker Engine**과 구분!).',
        '개인 학습 PC나 소기업 조건을 충족하는 환경에서 Open WebUI, n8n, Qdrant를 화면으로 관리할 때',
        '윈도우에서 WSL2를 켠 뒤 Docker Desktop을 설치하고, 아래 `docker-compose.yml`로 실행해 보세요.',
        '대기업 사내 PC에서는 유료 라이선스 계약 여부를 먼저 확인하거나 아래 무료 대안(Podman · WSL2 순정 Docker Engine)을 쓰세요.', 'mix'),
      mkTool('기업 무료 오픈소스 대안', 'Podman Desktop / WSL2 순정 Docker Engine', ['기업 무료', '오픈소스', '윈도우 실행 가능'],
        'Docker Desktop의 대기업 라이선스 제한 없이 똑같은 컨테이너 이미지와 Compose 파일을 회사 PC·서버에서 무료로 실행하는 표준 대안입니다.',
        '대기업 사내 PC나 회사 전산실 서버에 라이선스 부담 없이 컨테이너를 띄워야 할 때',
        'Podman Desktop은 GUI가 유사하고, WSL2 Ubuntu 안에 순정 Docker Engine을 깔아 쓸 수도 있습니다.',
        '사내 보안 규정에 따라 회사 IT팀의 컨테이너 도구 허용 기준을 먼저 확인하세요.'),
      mkTool('컨테이너 공식 앱스토어', 'Docker Hub (hub.docker.com)', ['이미지 검색', '완전 무료', '웹 조회'],
        'PostgreSQL, Nginx, Qdrant, n8n 등 공식 기업이 올려둔 도커 이미지와 안정 버전 태그 번호를 확인하는 허브입니다.',
        '띄우고 싶은 오픈소스 DB나 AI 도구의 공식 Docker 이미지와 정확한 버전 번호를 찾을 때',
        '반드시 "Docker Official Image" 또는 "Verified Publisher" 인증 마크가 붙은 공식 이미지만 사용하세요.',
        '아래 예시처럼 `:latest` 대신 공식 릴리스 버전 번호(예: `:1.82.0`)를 명시해 두면 업데이트 충돌을 막습니다.'),
      mkTool('사내 서버 웹 관리 대시보드', 'Portainer Community / Dockge', ['운영 관리', '완전 무료', '도커 컨테이너'],
        '사내 리눅스 서버에 띄워둔 Docker Compose 스택을 웹 브라우저에서 재시작·로그 확인하게 해 주는 경량 관리 도구입니다.',
        '사내 리눅스 서버에 매번 SSH로 접속하기 번거로워 웹 화면으로 컨테이너를 관리할 때',
        'Dockge는 `docker-compose.yml` 편집과 재시작에 특화되어 초보자가 다루기 직관적입니다.',
        '관리 웹 포트는 반드시 `127.0.0.1`이나 관리자 IP에서만 열리도록 방화벽으로 잠가두세요.'),
      mkTool('유료 · 대기업 도커 구독 · 클라우드 호스팅', 'Docker Business / Railway / AWS ECS', ['확장 후보', '기업 라이선스·클라우드', '윈도우 실행 가능'],
        '250인 이상 또는 연매출 1천만 달러 초과 조직의 Docker Desktop 정식 상용 라이선스(Docker Business)와 24시간 컨테이너 클라우드 호스팅입니다.',
        '대기업 조직에서 공식 기술 지원과 보안 정책 하에 Docker Desktop을 일괄 운영할 때',
        '사내 IT 자산 관리팀의 라이선스 계약 여부를 먼저 확인하고, 미계약 시 Podman이나 WSL 순정 엔진을 쓰세요.', 'paid')
    ],
    initialState: { webui: true, n8n: true, qdrant: false },
    handlers: {
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); },
      copyYaml: function (s, wiki) { wiki.copyText(buildCompose5_8(s), '보안 바인딩·버전 고정이 반영된 docker-compose.yml이 복사되었습니다.'); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('5-8');
      var yaml = buildCompose5_8(s);
      var cnt = (s.webui ? 1 : 0) + (s.n8n ? 1 : 0) + (s.qdrant ? 1 : 0);
      return buildUnitPage(u, wiki, {
        headline: '도커(Docker)는 "내 PC에선 됐는데 서버에선 안 돼요"를 줄이는<br/>실행 환경 통째 밀봉 화물 컨테이너입니다.',
        sub: '3장의 Open WebUI, 4장의 n8n, 2장의 Qdrant까지 현대 AI 도구의 상당수가 Docker로 배포됩니다. 이미지·컨테이너·볼륨과 함께 개인 PC 포트 잠금(`127.0.0.1`), 버전 태그 고정, `down -v` 데이터 삭제 경고까지 안전하게 익힙니다.',
        heroRows: [
          { k: '이미지(틀) · 컨테이너(실행) · 볼륨(저장)', v: '<strong>이미지</strong>는 원본 틀(버전 번호 고정 권장), <strong>컨테이너</strong>는 실행 중인 상자, <strong>볼륨</strong>은 데이터를 영구 보존하는 디스크 연결입니다.' },
          { k: '개인 PC 포트 보안 (`127.0.0.1:`)', v: '`"3000:8080"`처럼 열면 같은 네트워크의 다른 PC도 접속할 수 있습니다. 개인 PC는 반드시 <strong>`"127.0.0.1:3000:8080"`</strong>으로 내 PC 전용 잠금을 거세요.' },
          { k: '데이터 삭제 주의 (`down` vs `down -v`)', v: '<code>docker compose down</code>은 볼륨 데이터를 안전히 남기지만, <strong><code>docker compose down -v</code>는 볼륨 데이터까지 모두 지우므로</strong> 절대 함부로 실행하지 마세요!' }
        ],
        terms: ['도커', '로컬', '서버', '클라우드'],
        diagTitle: '도커 이미지가 컨테이너로 실행되고 데이터를 안전하게 보존하는 4단계',
        diagSub: '버전 태그를 고정하고 `127.0.0.1` 포트 잠금과 볼륨 마운트를 함께 설계하는 것이 안전한 정석입니다.',
        svgNodes: [
          { top: '원본 틀 받기', mono: '공식 이미지:버전고정', title: '1. 공식 이미지', sub: ':latest 대신 버전 명시' },
          { top: '안전 편성표 작성', mono: '127.0.0.1:포트 + 볼륨', title: '2. Compose 설계', sub: '내 PC 전용 포트 잠금', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '한 줄 격리 가동', mono: 'docker compose up -d', title: '3. 컨테이너 실행', sub: 'PC 충돌 없이 격리 기동' },
          { top: '데이터 영구 보존', mono: 'down OK / down -v 금지', title: '4. 안전 종료 · 보존', sub: '업데이트해도 데이터 생존' }
        ],
        cmpTitle: '가상머신(VM) vs 도커 컨테이너 vs 파이썬 venv 비교',
        cmpHead: ['구분', '격리 범위', '무게 · 대표 용도'],
        cmpRows: [
          ['Python venv', '파이썬 라이브러리만 격리', '초경량 · 내 PC 파이썬 스크립트(7-1 등)'],
          ['Docker 컨테이너', '앱 + 언어 + 리눅스 환경 통째 격리', '가볍고 일관됨 · n8n·Open WebUI·DB·사내 서버'],
          ['가상머신 (VMware 등)', '윈도우/리눅스 OS 전체를 통째 복제', '무거움 · 완전히 다른 OS가 필요할 때만 사용']
        ],
        qas: [
          ['Q. 컨테이너를 끄고 싶을 때 `docker compose down`과 `docker compose down -v`는 뭐가 다른가요?', '<strong>매우 중요합니다!</strong> <code>docker compose down</code>은 컨테이너만 안전하게 끄고 <code>volumes:</code>에 저장된 대화·워크플로우 데이터는 그대로 남깁니다. 반면 뒤에 <strong><code>-v</code>를 붙이면 볼륨 데이터까지 통째로 삭제</strong>되니 정말 초기화할 때가 아니면 `-v`를 절대 붙이지 마세요!'],
          ['Q. Docker Desktop은 회사에서도 무조건 무료인가요?', '<strong>조건부 무료입니다!</strong> 소기업 무료 기준은 <strong>직원 250명 미만 "동시에" 연매출 미화 1천만 달러 미만</strong>입니다. 둘 중 하나라도 넘으면 유료 구독이 필요하며, 오픈소스 <strong>Docker Engine</strong>(WSL2 설치)이나 <strong>Podman Desktop</strong>과는 구분됩니다.']
        ],
        labDesc: '실전 설정 조립기입니다. 내 PC에 띄울 AI·자동화 컨테이너를 선택하면 `127.0.0.1` 포트 잠금과 버전 태그 고정 기준이 반영된 `docker-compose.yml`을 만들어 줍니다.',
        summary: [
          '<strong>도커(Docker)</strong>는 앱과 실행 환경을 컨테이너에 묶어 PC·서버 간 버전 차이를 줄여 줍니다.',
          '개인 PC에서는 <strong>`127.0.0.1:바깥포트:안쪽포트`</strong>로 외부 접속을 막고, 이미지 태그는 <strong>`:latest` 대신 안정 버전 번호</strong>로 고정하세요.',
          '종료할 때는 <strong>`docker compose down`</strong>만 쓰고, 데이터까지 지워버리는 <strong>`down -v`</strong>는 함부로 쓰지 마세요.'
        ],
        refs: [
          { name: 'Docker Compose 공식 문서', url: 'https://docs.docker.com/compose/' },
          { name: 'Docker Desktop 라이선스 공식 기준', url: 'https://docs.docker.com/subscription/desktop-license/' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>띄울 AI · 자동화 컨테이너 조합</span><span style="color:var(--blue);">' + cnt + ' CONTAINERS</span></div>' +
            '<div class="lab-body">' +
              '<label class="ios-toggle-row"><span><strong>Open WebUI</strong> · 사내 AI 웹 포털 (`127.0.0.1:3000`)</span><input type="checkbox" class="ios-switch" ' + (s.webui ? 'checked' : '') + ' onchange="wikiAct(\'5-8\',\'toggle\',\'webui\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>n8n</strong> · 노코드 업무 자동화 허브 (`127.0.0.1:5678`)</span><input type="checkbox" class="ios-switch" ' + (s.n8n ? 'checked' : '') + ' onchange="wikiAct(\'5-8\',\'toggle\',\'n8n\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>Qdrant</strong> · 사내 RAG 전용 벡터 DB (`127.0.0.1:6333`)</span><input type="checkbox" class="ios-switch" ' + (s.qdrant ? 'checked' : '') + ' onchange="wikiAct(\'5-8\',\'toggle\',\'qdrant\')" /></label>' +
              '<div class="tip-box"><strong>안전 실행 팁:</strong> 오른쪽 내용을 빈 폴더에 <code>docker-compose.yml</code>로 저장한 뒤 <code>docker compose up -d</code>로 실행하고, 끌 때는 반드시 <code>-v</code> 없이 <code>docker compose down</code>만 입력하세요!</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>생성된 docker-compose.yml (보안·버전 고정)</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'5-8\',\'copyYaml\')">YAML 복사</button></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(yaml) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });
})(window.WIKI);