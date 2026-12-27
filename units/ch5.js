/**
 * 나만의 IT·AI 백과사전 — CHAPTER 05 모듈 (units/ch5.js)
 * 포함 단원: 5-1 ~ 5-8 (개발 도구·환경·Git 전체 8개 단원 풀버전 완료)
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
                return '<li><span class="sum-num">1</span><span>' + txt + '</span></li>'.replace('>1<', '>' + (idx + 1) + '<');
              }).join('') +
            '</ul>' +
          '</div>' +
        '</div>' +
      '</section>' +
      wiki.renderArticleFooter(u)
    );
  }

  // ===========================================================================
  // UNIT 5-1: VS Code 화면 구성과 필수 단축키
  // ===========================================================================
  var SHORTCUTS_5_1 = {
    palette: {
      label: '모든 기능 즉시 찾기 (명령 팔레트)',
      win: 'Ctrl + Shift + P',
      mac: 'Cmd + Shift + P',
      zone: '상단 중앙 명령창',
      effect: '메뉴 위치를 외울 필요 없이 "format", "theme", "git"처럼 검색어만 치면 VS Code의 모든 설정과 기능을 1초 만에 실행합니다.',
      demo: '> Format Document (문서 줄맞춤)\n> Git: Commit\n> Preferences: Color Theme (다크/라이트 전환)'
    },
    quickOpen: {
      label: '파일 이름으로 0.5초 점프',
      win: 'Ctrl + P',
      mac: 'Cmd + P',
      zone: '상단 파일 빠른 열기',
      effect: '왼쪽 폴더 트리를 마우스로 일일이 펼치지 않고 "ch5"나 "index"만 쳐서 원하는 파일을 즉시 엽니다.',
      demo: '입력: ch5\n  → units/ch5.js  [Enter로 즉시 열기]\n  → index.html'
    },
    findAll: {
      label: '프로젝트 전체 폴더에서 단어 찾기·바꾸기',
      win: 'Ctrl + Shift + F',
      mac: 'Cmd + Shift + F',
      zone: '왼쪽 검색(돋보기) 패널',
      effect: '열려 있는 파일 1개가 아니라 폴더 안의 모든 파일(index.html, ch1.js~ch5.js)에서 에러 메시지나 품번을 한 번에 찾아줍니다.',
      demo: '검색: "registerUnit"\n  units/ch1.js (8건 일치)\n  units/ch2.js (9건 일치)\n  units/ch5.js (8건 일치)'
    },
    multiCursor: {
      label: '똑같은 단어 여러 줄 동시 수정',
      win: 'Ctrl + D (반복 누름)',
      mac: 'Cmd + D (반복 누름)',
      zone: '중앙 편집기 영역',
      effect: '고치고 싶은 단어를 드래그한 뒤 Ctrl + D를 누를 때마다 아래쪽 같은 단어가 추가로 선택되어, 타이핑 한 번으로 10줄을 동시에 바꿉니다.',
      demo: '선택 1: var temp = 120;\n선택 2: var temp = 135;\n선택 3: var temp = 200;\n→ 한 번에 "maxTemp"로 동시 치환 완료!'
    },
    terminal: {
      label: '아래쪽 통합 터미널 열고 닫기',
      win: 'Ctrl + ` (물결표 키)',
      mac: 'Cmd + ` (또는 Ctrl + `)',
      zone: '하단 터미널 패널',
      effect: '별도 검은 cmd 창을 켜고 폴더 이동할 필요 없이, 지금 보고 있는 프로젝트 폴더 경로 그대로 터미널이 열려 python·git을 즉시 실행합니다.',
      demo: 'PS D:\\my-wiki> python --version\nPython 3.12.4\nPS D:\\my-wiki> git status'
    }
  };

  W.registerUnit('5-1', {
    analogy: {
      tag: '5-1 역할 비유 · 서랍(탐색기) · 넓은 작업판(편집기) · 하단 공구함(터미널)이 한 책상에 합쳐진 "프로 엔지니어 작업대"',
      text: '윈도우 메모장은 빈 종이 1장이지만, VS Code는 왼쪽 파일 서랍·가운데 자동 줄맞춤 작업판·아래 터미널·필요한 공구를 꽂는 확장 마켓이 한 화면에 정리된 표준 개발 작업대입니다.'
    },
    videos: [
      { id: 'vesxpfOAOCw', title: 'VS Code 설치와 실행, 기본 사용방법, 확장 프로그램 설치', ch: '김플 스튜디오 · 8분' },
      { id: 'EVxCdenPbFs', title: '비주얼 스튜디오 코드 필수 단축키 정리 (꿀팁 모음)', ch: '드림코딩 · 8분' },
      { id: '2mBbZG9vVtE', title: '만능 코드 에디터 VS Code 설치·세팅·추천 플러그인·단축키', ch: '파인데브 · 8분' }
    ],
    popups: [
      { step: '구역 1 · 왼쪽 사이드바', title: '탐색기 · 검색 · Git · 확장 마켓', desc: '작업 폴더의 파일 구조(탐색기), 전체 폴더 검색, Git 변경 줄 비교(소스 제어), 플러그인 설치(확장) 4개 핵심 아이콘이 모여 있습니다.', ex: '작업대 비유: 필요한 서류와 공구를 1초 만에 꺼내는 왼쪽 멀티 서랍장입니다. (Ctrl + B로 숨겨 화면을 넓힐 수 있습니다)' },
      { step: '구역 2 · 중앙 편집기', title: '코드 작성 · 다중 탭 · 분할 비교', desc: '문법 색상 하이라이트, 오타 빨간 밑줄, 괄호 짝 표시, 두 파일을 좌우로 나란히 열어 비교(Split Editor)하는 핵심 작업 공간입니다.', ex: '작업대 비유: 도면 두 장을 좌우로 나란히 펼쳐 놓고 작업하는 넓은 메인 작업판입니다.' },
      { step: '구역 3 · 하단 패널', title: '통합 터미널 & 문제(Problems) 탭', desc: '현재 프로젝트 폴더에서 바로 `python`, `git`, `npm`을 실행하는 터미널과, 코드의 문법 오류 줄을 목록으로 모아 보여주는 Problems 탭이 있습니다.', ex: '작업대 비유: 작업판 바로 아래에 붙어 있어 허리 굽히지 않고 바로 꺼내 쓰는 전동 공구함입니다.' },
      { step: '구역 4 · 확장 마켓 & 상태바', title: 'Extensions & 하단 상태 표시줄', desc: 'Korean 언어팩, Live Server, Prettier, Python, AI 확장(Gemini/Cline)을 클릭 설치하고, 맨 아래 줄에서 현재 Git 브랜치·인코딩(UTF-8)·줄 번호를 확인합니다.', ex: '작업대 비유: 내 업무(웹·파이썬·AI)에 맞춰 필요한 특수 공구만 골라 끼우는 모듈형 레일입니다.' }
    ],
    tools: [
      mkTool('전 세계 1위 표준 코드 편집기', 'Visual Studio Code (VS Code)', ['입문 1순위', '완전 무료', '윈도우 실행 가능'],
        '마이크로소프트가 만든 무료 오픈소스 기반 편집기입니다. HTML·CSS·JS·Python·Markdown·JSON·SKILL.md까지 모든 IT·AI 작업의 기본 출발점입니다.',
        '코드 파일을 직접 열어 수정하고, 터미널 실행·Git 백업·AI 확장까지 한 창에서 해결하고 싶을 때',
        '설치 후 [파일 → 폴더 열기]로 단일 파일이 아닌 반드시 "작업 폴더 전체"를 여는 습관을 들이세요.',
        '설정(Ctrl+,)에서 "Auto Save(afterDelay)"를 켜두면 저장(Ctrl+S)을 깜빡해 수정이 날아가는 실수를 막습니다.'),
      mkTool('필수 입문 확장 4종 세트', 'Korean Pack · Live Server · Prettier · Python', ['필수 확장', '완전 무료', '윈도우 실행 가능'],
        'VS Code를 깔고 딱 이 4개만 설치하면 한글 메뉴, 실시간 웹 미리보기, 저장 시 자동 줄맞춤, 파이썬 실행 환경이 2분 만에 완성됩니다.',
        'VS Code를 처음 설치했는데 메뉴가 영어이고 HTML 미리보기와 자동 정렬이 안 될 때',
        '왼쪽 네모 4개 아이콘(Ctrl+Shift+X)을 눌러 위 4개 이름을 검색해 파란색 [Install] 버튼만 누르세요.',
        '확장을 30개씩 깔면 VS Code가 무거워지므로 꼭 쓰는 5~8개만 유지하는 것이 쾌적합니다.'),
      mkTool('VS Code 무료 AI 에이전트 확장', 'Gemini Code Assist / Cline', ['AI 코딩 무료', '무료 플랜', '윈도우 실행 가능'],
        '유료 IDE를 따로 깔지 않고도 기존 VS Code 안에서 코드 자동 완성, 한국어 오류 설명(Gemini), 폴더 단위 에이전트 수정(Cline)을 무료로 붙여 씁니다.',
        'VS Code를 그대로 쓰면서 코드 설명과 에러 수정, 자동화 스크립트 작성을 AI에게 맡길 때',
        '확장 마켓에서 "Gemini Code Assist"를 설치하고 구글 로그인하면 개인 무료 한도로 바로 쓸 수 있습니다.',
        '에러 줄을 드래그하고 채팅창에 "이 에러 원인 쉽게 설명하고 고쳐줘"라고 물으면 초보자도 금방 배웁니다.'),
      mkTool('설치 없는 웹 브라우저 VS Code', 'vscode.dev (GitHub에서 점 `.` 키)', ['설치 불필요', '완전 무료', '웹 실행'],
        '아무 프로그램도 설치하지 않고 웹 브라우저에서 VS Code 화면을 그대로 열어 내 GitHub 저장소 파일이나 로컬 폴더를 바로 편집합니다.',
        '외부 PC나 프로그램 설치가 제한된 자리에서 내 백과사전(`index.html`, `ch5.js`) 오타를 급히 고쳐야 할 때',
        '내 GitHub 저장소 페이지에서 키보드 마침표(`.`) 키만 한 번 눌러보세요! 3초 만에 웹 VS Code가 열립니다.',
        '단, 터미널 실행은 안 되므로 빠른 텍스트·HTML·마크다운 수정 및 GitHub 즉시 커밋 용도로 최고입니다.'),
      mkTool('인기 유료 · AI 네이티브 코드 편집기', 'Cursor Pro / Windsurf Pro', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        'VS Code를 기반으로 만들어 화면과 단축키가 100% 똑같으면서, 여러 파일을 동시에 이해하고 고치는 AI 에이전트가 깊게 내장된 바이브 코딩 대표 편집기입니다.',
        '단축키와 확장 생태계는 VS Code 그대로 유지하면서 본격적인 AI 중심 웹앱·자동화 개발을 할 때',
        '최초 실행 시 "Import VS Code Extensions" 버튼 한 번으로 기존 단축키와 테마를 그대로 가져올 수 있습니다.', 'paid'),
      mkTool('인기 유료 · VS Code 공식 AI 비서', 'GitHub Copilot Pro', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        'VS Code 제작사인 마이크로소프트/GitHub가 직접 통합한 AI 코딩 비서로, 여러 최신 모델 전환과 탭(Tab) 자동완성 반응 속도가 매우 매끄럽습니다.',
        'VS Code 순정 환경에서 안정적인 월 $10 수준 가성비 AI 코딩 보조를 꾸준히 쓰고 싶을 때',
        '학생·오픈소스 유지보수자는 무료 혜택이 있으며, 일반 사용자도 무료 티어(월 제한 횟수)로 먼저 체험 가능합니다.', 'paid')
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
        headline: 'VS Code는 단순 메모장이 아니라<br/>파일 탐색 · 코드 편집 · 터미널 · AI가 합쳐진 표준 작업대입니다.',
        sub: '화면이 복잡해 보여 겁먹기 쉽지만 실제로는 딱 4개 구역과 필수 단축키 5개만 알면 됩니다. 단축키 5개만 손에 익혀도 마우스 이동 시간이 절반 이하로 줄어듭니다.',
        heroRows: [
          { k: '가장 중요한 첫 습관', v: '파일 1개만 열지 말고 항상 <strong>[파일 → 폴더 열기]</strong>로 프로젝트 폴더 전체를 열어야 검색·터미널·Git이 제대로 동작합니다.' },
          { k: '메뉴 못 찾을 때 만능 열쇠', v: '<strong>Ctrl + Shift + P</strong>(명령 팔레트) 하나만 기억하면 수백 개 메뉴 위치를 외우지 않아도 검색해서 바로 실행합니다.' },
          { k: 'AI 코딩 도구(Cursor 등)와 100% 호환', v: 'Cursor·Windsurf 같은 최신 AI 편집기 대부분이 VS Code 기반이라, 여기서 익힌 화면과 단축키를 평생 그대로 씁니다.' }
        ],
        terms: ['HTML', 'Git', 'GitHub', '로컬'],
        diagTitle: 'VS Code 화면을 이루는 4대 핵심 구역',
        diagSub: '파일 열기 → 코드 수정 → 터미널 실행 → 확장 기능 장착이 한 창 안에서 끊김 없이 이어집니다.',
        svgNodes: [
          { top: '왼쪽 서랍장', mono: 'Ctrl + B 토글', title: '1. 탐색기 · 검색', sub: '폴더 구조 · Git · 확장' },
          { top: '중앙 작업판', mono: 'Ctrl + P 점프', title: '2. 코드 편집기', sub: '문법 색상 · 분할 비교' },
          { top: '하단 공구함', mono: 'Ctrl + ` (물결표)', title: '3. 통합 터미널', sub: 'Python · Git 즉시 실행', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '모듈형 레일', mono: 'Ctrl + Shift + X', title: '4. 확장 마켓', sub: 'Live Server · Prettier · AI' }
        ],
        cmpTitle: '일반 메모장 vs VS Code vs Cursor(AI IDE) 비교',
        cmpHead: ['도구', '핵심 특징', '가장 잘 맞는 상황'],
        cmpRows: [
          ['메모장 / Notepad++', '0.1초 즉시 열림 · 단순 텍스트', '대용량 해석 로그 빠르게 훑어보기'],
          ['VS Code', '가볍고 안정적 · 전 세계 표준 무료', '모든 코딩·문서·Git·Python·무료 AI 확장'],
          ['Cursor / Windsurf', 'VS Code 화면 + 다중 파일 AI 에이전트', '자연어로 앱 전체를 만들고 수정하는 바이브 코딩']
        ],
        qas: [
          ['Q. 한글이 깨져 보이거나 줄바꿈이 이상하게 저장돼요!', 'VS Code 오른쪽 맨 아래 상태바에서 인코딩이 <strong>UTF-8</strong>로 되어 있는지 확인하세요. 가끔 윈도우 옛 파일(EUC-KR/CP949)을 열었을 때 깨지면 상태바 인코딩 글자를 눌러 "인코딩하여 다시 열기 → EUC-KR"로 바꾸면 즉시 복구됩니다.'],
          ['Q. 코드 줄이 너무 길어서 오른쪽으로 끝없이 스크롤해야 해요.', '<strong>Alt + Z</strong> (Mac: Option + Z) 한 번만 눌러보세요! 자동 줄바꿈(Word Wrap)이 켜져 화면 너비에 맞게 깔끔하게 접혀 보입니다.']
        ],
        labDesc: '왼쪽에서 운영체제(Windows / Mac)와 실무 필수 단축키 5개를 눌러보세요. 오른쪽에서 정확한 단축키 조합, 반응하는 VS Code 구역, 실제 동작 미리보기를 바로 익힐 수 있습니다.',
        summary: [
          'VS Code는 항상 단일 파일이 아닌 <strong>작업 폴더 전체 열기(Open Folder)</strong>로 시작하세요.',
          '<strong>Ctrl+Shift+P(명령 팔레트) · Ctrl+P(파일 열기) · Ctrl+Shift+F(전체 검색) · Ctrl+`(터미널) · Alt+Z(줄바꿈)</strong> 5개면 충분합니다.',
          'VS Code 사용법은 <strong>Cursor·Windsurf</strong> 등 최신 AI 편집기와 100% 같아 한 번 익히면 평생 자산이 됩니다.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>OS &amp; 필수 단축키 선택</span><div class="btn-row">' +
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
              '<div class="tip-box"><strong>보너스 단축키:</strong> 코드가 길어 옆으로 넘칠 땐 <code>Alt + Z</code>(자동 줄바꿈), 저장 시 줄맞춤은 <code>Shift + Alt + F</code>!</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 5-2: 터미널·명령줄(CLI) 두려움 없애기
  // ===========================================================================
  var CLI_CMDS_5_2 = {
    pwd: {
      label: '1. 나 지금 어디 폴더지? (pwd)',
      cmd: 'pwd',
      out: 'D:\\my-wiki\n# (현재 내 터미널이 서 있는 작업 폴더 위치입니다!)'
    },
    ls: {
      label: '2. 이 폴더 안에 뭐 있지? (ls / dir)',
      cmd: 'ls',
      out: 'index.html    README.md    units/\n# (윈도우 cmd에서는 dir, PowerShell·Mac·Linux에서는 ls 사용)'
    },
    cd: {
      label: '3. 하위 폴더로 들어가기 / 나가기 (cd)',
      cmd: 'cd units\n# 상위 폴더로 한 칸 나가기: cd ..',
      out: 'PS D:\\my-wiki\\units> ls\nch1.js  ch2.js  ch3.js  ch4.js  ch5.js'
    },
    mkdir: {
      label: '4. 새 폴더 만들기 (mkdir)',
      cmd: 'mkdir test_scripts',
      out: '디렉터리 생성 완료: D:\\my-wiki\\test_scripts'
    },
    stop: {
      label: '5. 멈추고 빠져나오기! (Ctrl + C)',
      cmd: '^C  (키보드 Ctrl + C 입력)',
      out: '[중단됨] 무한 실행 중이던 서버나 스크립트를 안전하게 즉시 종료했습니다!'
    }
  };

  W.registerUnit('5-2', {
    analogy: {
      tag: '5-2 역할 비유 · 마우스로 폴더를 10번 클릭하는 대신 "짧은 문자 명령 한 줄"로 지시하는 직통 무전기',
      text: '검은 터미널 화면이 무서워 보이지만 사실은 윈도우 파일 탐색기와 똑같은 일을 키보드로 하는 창일 뿐입니다. 위치 확인(`pwd`), 목록(`ls`), 이동(`cd`), 중단(`Ctrl+C`) 딱 5개만 알면 모든 AI·개발 가이드를 따라 할 수 있습니다.'
    },
    videos: [
      { id: 'JSKXM2KPui4', title: '터미널 명령어 입문 가이드 - Windows 편 (기초 명령어 완전 정복)', ch: '딥스푼 · 20분' },
      { id: 'gzv9drky9e8', title: 'AI 도구 제대로 쓰려면 꼭 알아야 하는 터미널 · CLI 10분 정리', ch: '편집자P · 13분' },
      { id: 'uNF7FmYbzoc', title: '검정 화면이 무서웠다면? 터미널 1분 핵심 정리', ch: '짐코딩 · 2분' }
    ],
    popups: [
      { step: 'GUI vs CLI', title: '마우스(GUI) vs 글자 명령(CLI)', desc: '탐색기 아이콘을 더블 클릭하는 게 GUI(그래픽), `cd units`처럼 글자로 직접 명령하는 게 CLI(Command Line Interface)입니다. AI 도구와 자동화는 CLI에서 가장 강력합니다.', ex: '비유: 키오스크 터치(GUI) 대신 직원에게 "아이스 아메리카노 샷 추가 10잔"이라고 한마디로 주문(CLI)하는 속도 차이입니다.' },
      { step: '필수 명령어 5개', title: 'pwd · ls · cd · mkdir · clear', desc: '수백 개 명령어를 외울 필요 없습니다. 현재 위치(`pwd`), 목록(`ls`), 폴더 이동(`cd 폴더명` / `cd ..`), 폴더 생성(`mkdir`), 화면 청소(`clear/cls`) 5개면 90%가 해결됩니다.', ex: '탐색기 대조: `ls` = 폴더 안 보기, `cd ..` = 뒤로(위 폴더) 가기 버튼과 정확히 똑같습니다!' },
      { step: '실수 탈출구 2개', title: 'Tab 자동완성 & Ctrl + C 긴급정지', desc: '폴더 이름을 끝까지 치지 말고 앞 2글자만 치고 `Tab` 키를 누르면 자동완성됩니다. 프로그램이 멈추지 않고 계속 돌 때는 `Ctrl + C`를 누르면 즉시 안전 종료됩니다.', ex: '운전 비유: `Tab`은 내비 자동완성, `Ctrl + C`는 언제든 밟을 수 있는 브레이크 페달입니다.' },
      { step: '윈도우 3형제 구분', title: 'CMD vs PowerShell vs Git Bash', desc: '윈도우에는 옛날 `CMD`, 현대 표준 `PowerShell`(파란/검은 창), 리눅스 명령어가 똑같이 통하는 `Git Bash` 3종이 있습니다. 초보자는 PowerShell이나 Git Bash를 추천합니다.', ex: '주의점: PowerShell에서 스크립트 실행 권한 오류가 나면 `Set-ExecutionPolicy RemoteSigned -Scope CurrentUser` 한 줄로 풀립니다.' }
    ],
    tools: [
      mkTool('윈도우 공식 차세대 터미널', 'Windows Terminal (윈도우 11 기본)', ['입문 1순위', '기본 내장', '윈도우 실행 가능'],
        '예전의 투박한 까만 cmd 창 대신, 크롬처럼 여러 탭으로 PowerShell·CMD·Git Bash·WSL 리눅스를 깔끔한 폰트로 한 번에 열어 쓰는 마이크로소프트 공식 터미널입니다.',
        '윈도우에서 여러 터미널(예: 로컬 AI 서버 + 파이썬 실행 창)을 깔끔하게 탭으로 관리하고 싶을 때',
        '윈도우 시작 메뉴에서 "터미널" 또는 "Terminal"을 검색해 실행하고 상단 `+` 옆 화살표로 원하는 셸을 골라 보세요.',
        'Ctrl + Shift + D를 누르면 터미널 한 창을 좌우로 분할해 왼쪽은 서버, 오른쪽은 명령어 입력용으로 쓸 수 있습니다.'),
      mkTool('리눅스·Mac 명령어 호환 셸', 'Git Bash (Git 설치 시 자동 포함)', ['호환성 추천', '완전 무료', '윈도우 실행 가능'],
        '유튜브나 블로그 개발 가이드 대부분이 Mac/Linux 기준(`ls`, `rm`, `cat`, `grep`)으로 적혀 있습니다. Git Bash를 쓰면 윈도우에서도 똑같은 명령어가 그대로 실행됩니다.',
        '강의 영상의 리눅스·맥 터미널 명령어를 윈도우 PC에서 문법 오류 없이 똑같이 따라 치고 싶을 때',
        'git-scm.com에서 Git을 설치하면 자동으로 따라오며, 폴더 우클릭 → "Open Git Bash here"로 바로 열립니다.',
        'VS Code 통합 터미널 오른쪽 `+` 옆 화살표에서도 Git Bash를 기본 터미널로 선택할 수 있습니다.'),
      mkTool('AI 명령어 자동 추천 터미널', 'Warp Terminal (무료 플랜)', ['AI 터미널', '무료 플랜', '윈도우 실행 가능'],
        '명령어가 기억 안 날 때 터미널에 `# 현재 폴더에서 10MB 넘는 pdf 파일만 찾아줘`처럼 한국어로 치면 정확한 명령어를 AI가 대신 써주는 차세대 스마트 터미널입니다.',
        '명령어 옵션을 외우기 싫고, 일반 문서 편집기처럼 마우스 클릭·복사가 편한 최신 터미널을 쓰고 싶을 때',
        'warp.dev에서 윈도우 버전을 설치해 열어보면 명령어 블록 단위로 출력이 깔끔하게 구분되어 읽기 매우 편합니다.',
        '에러가 빨갛게 뜨면 클릭 한 번으로 AI에게 원인과 해결 명령어를 바로 물어볼 수 있습니다.'),
      mkTool('터미널 속 AI 에이전트', 'Gemini CLI / Claude Code', ['실무 혁신', '무료·유료', '윈도우 실행 가능'],
        '요즘 터미널을 배워야 하는 가장 큰 이유! 검은 터미널에서 한국어로 대화하면 AI가 스스로 `ls`, `git`, `python` 명령어를 대신 실행해 업무를 끝내줍니다.',
        '터미널 명령어를 직접 다 치기보다 AI에게 자연어로 시키고 나는 승인 버튼만 누르며 일하고 싶을 때',
        '터미널 기본 개념(`cd`로 작업 폴더 들어가기 + `Ctrl+C` 중단)만 알면 바로 CLI AI 에이전트를 다룰 수 있습니다.',
        '실행 전 AI가 제안한 명령어 중 `rm -rf` 같은 삭제 명령이 섞여 있는지 눈으로 1초 확인하는 습관이 중요합니다.'),
      mkTool('인기 유료 · 팀 공유 AI 터미널', 'Warp Pro / Termius Pro', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        'Warp Pro는 무제한 AI 명령어 생성과 팀 공용 워크플로우 저장을, Termius Pro는 여러 사내·클라우드 리눅스 서버 SSH 접속 정보를 암호화 동기화해 관리합니다.',
        '여러 대의 사내 GPU 서버나 클라우드 리눅스 서버에 매일 SSH로 접속해 관리해야 할 때',
        '개인 학습·로컬 작업은 Windows Terminal이나 Warp 무료 플랜만으로 100% 충분합니다.', 'paid'),
      mkTool('인기 유료 · 윈도우 올인원 원격 툴', 'MobaXterm Pro / SecureCRT', ['인기 유료 TOP', '엔지니어 인기', '윈도우 실행 가능'],
        '사내 리눅스 해석(CAE) 서버나 GPU 서버에 접속할 때 왼쪽에 파일 탐색기(SFTP 드래그 업로드)와 오른쪽 터미널을 한 창에 띄워주는 엔지니어 최애 툴입니다.',
        '해석 서버나 사내 온프레미스 리눅스 서버로 대용량 결과 파일을 자주 옮기며 명령어를 칠 때',
        'MobaXterm Home(무료 에디션)만으로도 개인·소규모 서버 접속 기능 대부분을 바로 쓸 수 있습니다.', 'paid')
    ],
    initialState: { history: ['PS D:\\my-wiki> # 왼쪽 명령 버튼을 눌러 가상 터미널을 체험해 보세요!'], lastKey: 'pwd' },
    handlers: {
      runCmd: function (s, wiki, k) {
        var c = CLI_CMDS_5_2[k];
        if (!c) return;
        s.lastKey = k;
        s.history = s.history.concat(['\nPS D:\\my-wiki> ' + c.cmd, c.out]);
        if (s.history.length > 14) s.history = s.history.slice(-14);
        wiki.renderMain();
      },
      clearLog: function (s, wiki) {
        s.history = ['PS D:\\my-wiki> clear', '# 화면이 깔끔하게 비워졌습니다!'];
        wiki.renderMain();
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('5-2');
      return buildUnitPage(u, wiki, {
        headline: '검은 터미널 화면은 해커 전용이 아닙니다 —<br/>파일 탐색기를 글자로 조종하는 "5개 명령어 창구"입니다.',
        sub: '파이썬, Git, Ollama, MCP, 도커까지 현대 AI 도구 대부분이 터미널 한 줄 명령으로 시작됩니다. 복잡한 옵션을 외우지 않고 꼭 필요한 핵심 5개와 안전 탈출 키만 익히면 두려움이 사라집니다.',
        heroRows: [
          { k: '터미널이 꼭 필요한 이유', v: '마우스 메뉴는 화면마다 바뀌지만, 터미널 명령 한 줄(`ollama run`, `pip install`)은 어느 PC에서나 복사·붙여넣기로 1초 만에 똑같이 실행됩니다.' },
          { k: '평생 써먹는 명령어 5개', v: '<code>pwd</code>(현재 위치) · <code>ls</code>(목록) · <code>cd 폴더</code>(이동) · <code>cd ..</code>(뒤로) · <code>mkdir</code>(새 폴더)' },
          { k: '초보자 필수 생존 키 3개', v: '<strong>Tab</strong>(자동완성) · <strong>위 화살표 ↑</strong>(방금 친 명령 다시 불러오기) · <strong>Ctrl + C</strong>(실행 강제 중단)' }
        ],
        terms: ['로컬', 'Git', '도커', 'MCP'],
        diagTitle: '윈도우 파일 탐색기(마우스) ↔ 터미널 명령어(CLI) 1:1 번역표',
        diagSub: '터미널은 새로운 개념이 아니라 우리가 매일 쓰던 윈도우 탐색기 동작을 짧은 영어 약자로 적은 것뿐입니다.',
        svgNodes: [
          { top: '현재 주소창 보기', mono: 'pwd', title: '1. 내 위치 확인', sub: '지금 어느 폴더인지 출력' },
          { top: '폴더 내용 보기', mono: 'ls (또는 dir)', title: '2. 파일 목록 조회', sub: '안의 파일·하위폴더 나열' },
          { top: '폴더 열기 / 뒤로', mono: 'cd units / cd ..', title: '3. 폴더 이동', sub: 'Tab 키로 이름 자동완성', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '실행 & 긴급정지', mono: 'python / Ctrl+C', title: '4. 프로그램 실행', sub: '문제 생기면 Ctrl+C 중단' }
        ],
        cmpTitle: '윈도우 터미널 3종 (CMD · PowerShell · Git Bash) 구분',
        cmpHead: ['종류', '특징', '초보자 추천 용도'],
        cmpRows: [
          ['CMD (명령 프롬프트)', '옛날 윈도우 기본 (`dir`, `cls`)', '간단한 `ping`, `nslookup`, `ipconfig` 확인'],
          ['PowerShell', '윈도우 11 기본 표준 (`ls`도 호환)', 'VS Code 기본 터미널, 파이썬·Ollama·도커 실행'],
          ['Git Bash', 'Mac/Linux 명령어 100% 그대로 동작', '유튜브·블로그 리눅스 명령어 따라 할 때 최고']
        ],
        qas: [
          ['Q. 명령어를 치다 실수해서 내 윈도우 중요 파일이 다 날아가면 어떡하죠?', '<code>pwd</code>, <code>ls</code>, <code>cd</code>, <code>python --version</code> 같은 조회 명령은 100% 안전합니다. 오직 삭제 명령(<code>rm -rf</code>, <code>del</code>)만 주의하면 되며, 삭제 전엔 꼭 <code>pwd</code>로 현재 폴더가 맞는지 한 번 확인하세요.'],
          ['Q. PowerShell에서 파이썬 가상환경을 켜려는데 "이 시스템에서 스크립트를 실행할 수 없습니다" 빨간 오류가 떠요!', '윈도우 기본 보안 잠금 때문입니다. PowerShell에 <code>Set-ExecutionPolicy RemoteSigned -Scope CurrentUser</code>를 딱 한 번만 쳐서 승인하면 평생 해결됩니다.']
        ],
        labDesc: '왼쪽의 필수 터미널 명령어 버튼 5개를 차례대로 눌러보세요. 실제 PowerShell 터미널 창에 명령어와 결과가 어떻게 찍히는지 실패 부담 없이 바로 연습할 수 있습니다.',
        summary: [
          '터미널은 파일 탐색기를 키보드로 다루는 창이며, <strong>pwd · ls · cd · mkdir · clear</strong> 5개만 알아도 90%가 해결됩니다.',
          '<strong>Tab(자동완성) · ↑(이전 명령 재호출) · Ctrl+C(긴급 중단)</strong> 3개 단축키를 꼭 기억하세요.',
          '모르는 명령어는 외우지 말고 AI에게 <strong>"윈도우 PowerShell에서 ~하는 한 줄 명령어 알려줘"</strong>라고 물어 복사해 쓰면 됩니다.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>필수 명령어 5개 눌러보기</span><button type="button" class="pill-btn" style="padding:3px 10px;font-size:11.5px;" onclick="wikiAct(\'5-2\',\'clearLog\')">화면 지우기 (clear)</button></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(CLI_CMDS_5_2).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.lastKey === k ? 'active' : '') + '" onclick="wikiAct(\'5-2\',\'runCmd\',\'' + k + '\')">' + wiki.esc(CLI_CMDS_5_2[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="tip-box"><strong>꿀팁:</strong> 터미널에서 폴더 경로를 일일이 치기 귀찮을 때는 <code>cd </code>(띄어쓰기 1칸)를 친 뒤, 윈도우 탐색기에서 폴더를 검은 창으로 <strong>드래그 앤 드롭</strong>하면 경로가 자동 입력됩니다!</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span><span class="mac-dots"><span style="background:#FF5F57"></span><span style="background:#FEBC2E"></span><span style="background:#28C840"></span></span>가상 PowerShell 터미널</span><span style="color:var(--green);">LIVE CLI</span></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre" style="min-height:200px;">' + wiki.esc(s.history.join('\n')) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 5-3: Python 설치와 가상환경(venv)
  // ===========================================================================
  function buildVenvCmds5_3(tool) {
    if (tool === 'uv') {
      return '# 초고속 차세대 파이썬 관리자 uv (강력 추천!)\n# 1) 프로젝트 + 가상환경 0.2초 만에 생성\nuv init my_excel_tool\ncd my_excel_tool\n\n# 2) 패키지 설치 (가상환경 자동 활성화·기록)\nuv add pandas openpyxl\n\n# 3) 실행\nuv run main.py';
    }
    return '# 파이썬 기본 내장 venv (윈도우 PowerShell 기준)\n# 1) 현재 폴더에 독립 상자(.venv) 만들기\npython -m venv .venv\n\n# 2) 상자 안으로 들어가기 (활성화)\n.\\.venv\\Scripts\\Activate.ps1\n# → 프롬프트 앞에 (.venv)가 뜨면 성공!\n\n# 3) 필요한 도구 설치 및 실행\npip install pandas openpyxl\npython main.py';
  }

  W.registerUnit('5-3', {
    analogy: {
      tag: '5-3 역할 비유 · 프로젝트마다 버전이 섞이지 않게 따로 쓰는 "투명 전용 공구함(venv)"',
      text: '엑셀 자동화 프로젝트는 구형 부품(v1.5)이 필요하고, 최신 AI 프로젝트는 신형 부품(v2.2)이 필요합니다. PC 전체 공용 서랍에 다 섞어 깔면 한쪽이 고장 나므로, 프로젝트 폴더마다 독립 공구함(venv)을 만들어 쓰는 것이 철칙입니다.'
    },
    videos: [
      { id: 'o_vKT80BBkw', title: '파이썬 가상환경 사용 방법 (중요) | venv 완전 기초', ch: '나도코딩 · 33분' },
      { id: 'o31RQ5KYlOM', title: '초보자를 위한 파이썬 가상환경(venv) 완벽 가이드: 왜 써야 할까?', ch: '라이프업AI · 14분' },
      { id: '3NGASAWOmfE', title: "파이썬 개발 환경설정, 차세대 도구 'uv'로 종결하기", ch: '원투코딩 · 17분' }
    ],
    popups: [
      { step: '설치 시 1초 철칙', title: 'Add Python to PATH 체크!', desc: '윈도우에서 파이썬을 설치할 때 첫 화면 맨 아래 "Add python.exe to PATH" 체크박스를 반드시 켜야 터미널 어디서나 `python` 명령어가 인식됩니다.', ex: '체크 누락 시: 설치는 됐는데 cmd에 `python`을 치면 "인식할 수 없는 명령" 에러가 뜹니다.' },
      { step: '가상환경(venv) 원리', title: '프로젝트 폴더 속 독립 실행 상자', desc: '프로젝트 폴더 안에 `.venv` 폴더를 만들면 그 프로젝트 전용 파이썬과 라이브러리가 격리 설치됩니다. 프로젝트가 끝나면 폴더째 지워도 내 PC가 깨끗합니다.', ex: '공구함 비유: A 프로젝트 상자와 B 프로젝트 상자를 따로 두어 나사 규격(버전)이 절대 섞이지 않게 보호합니다.' },
      { step: '활성화 신호', title: '프롬프트 앞 `(.venv)` 확인', desc: '가상환경을 켠(Activate) 상태에서는 터미널 줄 맨 앞에 `(.venv)` 글자가 뜹니다. 이 글자가 보일 때 `pip install`을 해야 안전하게 상자 안에 설치됩니다.', ex: 'VS Code 팁: 오른쪽 아래 파이썬 버전 표시를 눌러 `.venv`를 선택하면 터미널을 열 때마다 자동 활성화됩니다!' },
      { step: '최신 대세 · uv', title: 'venv + pip를 10배 빠르게 합친 `uv`', desc: '예전엔 파이썬 설치, venv 생성, 활성화를 일일이 쳤지만, 최근 대세인 `uv`는 파이썬 버전 설치와 가상환경 관리를 0.2초 만에 자동으로 끝내줍니다.', ex: '진화 비유: 손으로 일일이 공구함을 조립하던 방식(venv)에서 원터치 자동 공구함(uv)으로 진화했습니다.' }
    ],
    tools: [
      mkTool('파이썬 공식 설치 파일', 'Python (python.org · 3.11 ~ 3.13)', ['입문 필수', '완전 무료', '윈도우 실행 가능'],
        '엑셀·PDF 자동화, 데이터 분석, 로컬 AI, MCP 서버까지 현대 IT·AI 실무의 공용어입니다. 최신 버전보다 AI 라이브러리 호환이 가장 안정적인 3.11~3.12를 많이 씁니다.',
        '내 윈도우 PC에 파이썬을 처음 설치하고 업무 자동화 스크립트를 직접 실행할 때',
        'python.org에서 64-bit Windows installer를 받아 첫 화면 "Add Python to PATH"를 반드시 체크 후 설치하세요.',
        '너무 갓 나온 최신 마이너 버전(예: 출시 직후 버전)은 일부 AI 패키지가 아직 미지원일 수 있어 1단계 안정 버전이 편합니다.'),
      mkTool('차세대 초고속 파이썬·가상환경 관리자', 'uv (Astral 오픈소스)', ['2026 최강 대세', '완전 무료', '윈도우 실행 가능'],
        'Rust로 만들어 기존 `pip` + `venv`보다 10~100배 빠르며, 파이썬 버전 설치부터 가상환경 자동 관리, MCP 실행(`uvx`)까지 도구 하나로 끝내는 현대 파이썬 표준입니다.',
        '매번 `venv` 활성화 명령어가 헷갈리거나, `pip install` 속도가 느리고 패키지 충돌로 고생할 때',
        'PowerShell에 공식 설치 한 줄 후 `uv init` → `uv add pandas` → `uv run app.py` 3개만 알면 가상환경이 자동 관리됩니다.',
        '4-4에서 본 파이썬 MCP 서버 실행 명령(`uvx`)도 바로 이 `uv`를 설치하면 함께 쓸 수 있습니다.'),
      mkTool('파이썬 기본 내장 가상환경', 'venv (별도 설치 불필요)', ['기본 표준', '무료 내장', '윈도우 실행 가능'],
        '파이썬을 깔면 기본적으로 들어 있어 추가 설치가 막힌 사내 보안 PC에서도 `python -m venv .venv` 한 줄로 바로 독립 환경을 만들 수 있습니다.',
        '외부 도구를 추가로 깔기 어려운 회사 PC에서 가장 정석적인 방법으로 가상환경을 격리할 때',
        'VS Code 명령 팔레트(Ctrl+Shift+P)에서 "Python: Create Environment → Venv"를 클릭하면 명령어 없이도 만들어집니다.',
        'Git에 코드를 올릴 때는 용량이 큰 `.venv/` 폴더는 반드시 `.gitignore`에 적어 제외해야 합니다.'),
      mkTool('데이터 과학 · 연구용 통합 배포판', 'Miniconda (Conda)', ['연구·수치해석', '무료', '윈도우 실행 가능'],
        '파이썬 패키지뿐 아니라 C/C++ 기반 공학·수치해석 라이브러리와 CUDA 드라이버 의존성까지 한꺼번에 격리 관리해 주는 과학 계산용 환경 관리자입니다.',
        'PyTorch 딥러닝, 복잡한 과학·유한요소 수치해석 파이썬 패키지를 충돌 없이 세팅해야 할 때',
        '무거운 Anaconda(수 GB) 대신 가벼운 Miniconda를 설치해 필요한 환경만 `conda create -n ai python=3.11`로 만드세요.',
        '주의: 대기업(직원 200인 이상) 사내 업무에서는 Anaconda 기본 채널 상업 라이선스 정책을 확인하고 conda-forge 또는 uv를 쓰세요.'),
      mkTool('인기 유료 · 파이썬 최상위 전문 IDE', 'JetBrains PyCharm Pro', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        '새 프로젝트를 열 때마다 가상환경(.venv/uv/conda)을 자동 생성·연결해 주고, 누락된 패키지를 마우스 클릭 1번으로 설치해 주는 파이썬 전문 IDE입니다.',
        '대규모 파이썬 데이터 분석·웹 백엔드·사내 자동화 프로젝트를 본격적으로 장기간 개발할 때',
        '개인·초보자는 무료 VS Code + Python 확장 또는 PyCharm Community로도 충분히 훌륭하게 시작할 수 있습니다.', 'paid'),
      mkTool('인기 유료 · 설치 없는 클라우드 파이썬', 'Google Colab Pro / Replit Core', ['인기 유료 TOP', '월 구독', '설치 불필요'],
        '내 PC에 파이썬이나 가상환경을 깔지 않고도 브라우저 안에서 최신 라이브러리와 고성능 CPU/GPU가 세팅된 파이썬 환경을 즉시 실행합니다.',
        '회사 PC 설치 제한을 우회해 개인 학습이나 고성능 GPU가 필요한 파이썬 데이터 분석을 바로 돌릴 때',
        '기밀이 없는 공개 데이터 분석이라면 무료 Colab으로 시작해 필요 시 Pro로 확장하세요.', 'paid')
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
        headline: '파이썬 가상환경(venv)은 프로젝트마다 따로 쓰는<br/>"전용 투명 공구함"으로 버전 충돌을 100% 막아줍니다.',
        sub: '파이썬 입문자가 가장 자주 겪는 악몽이 "어제까지 잘 되던 엑셀 자동화가 오늘 AI 패키지를 깔고 나서 갑자기 에러로 망가졌어요!"입니다. 가상환경 1분 습관으로 이 문제를 영원히 없앱니다.',
        heroRows: [
          { k: '설치 시 딱 하나만 기억할 것', v: '윈도우 파이썬 설치 첫 화면의 <strong>"Add Python to PATH"</strong> 체크박스 켜기!' },
          { k: '왜 가상환경(venv)을 쓰나요?', v: 'A 프로젝트(pandas 1.5)와 B 프로젝트(pandas 2.2)를 각자 `.venv` 상자에 격리해 서로 절대 부딪히지 않게 지킵니다.' },
          { k: '요즘 가장 편한 2가지 방법', v: '① VS Code에서 `Python: Create Environment` 클릭 ② 차세대 초고속 도구 **`uv`**로 0.2초 만에 자동 관리!' }
        ],
        terms: ['로컬', 'Git', '도커', 'API'],
        diagTitle: '공용 설치(충돌)를 피하고 프로젝트별 가상환경(.venv)으로 격리하는 구조',
        diagSub: '같은 PC 안에서도 프로젝트 폴더마다 서로 다른 버전의 라이브러리를 평화롭게 동시에 굴립니다.',
        svgNodes: [
          { top: '기초 설치', mono: 'Add to PATH 체크', title: '1. Python 설치', sub: '윈도우 기본 실행기 준비' },
          { top: '독립 상자 생성', mono: 'venv / uv init', title: '2. .venv 상자 분리', sub: '프로젝트별 격리 공간', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '상자 활성화', mono: '(.venv) 프롬프트', title: '3. 상자 안 설치', sub: '충돌 없이 버전별 설치' },
          { top: '다른 PC 복제', mono: 'requirements.txt', title: '4. 목록 공유·재현', sub: '동료 PC에서도 똑같이 실행' }
        ],
        cmpTitle: '가상환경 관리 도구 3종 (venv · uv · Conda) 비교',
        cmpHead: ['도구', '속도 · 특징', '추천 대상'],
        cmpRows: [
          ['venv (기본 내장)', '추가 설치 불필요 · 정석 표준', '보안이 엄격한 회사 PC, 파이썬 입문자'],
          ['uv (최신 대세)', '10~100배 초고속 · 자동 관리 + uvx', '현대 파이썬 자동화·AI·MCP 실무자 강력 추천'],
          ['Miniconda', 'C/C++ 공학·CUDA 라이브러리 강점', '딥러닝 연구, 복잡한 수치해석 패키지 사용자']
        ],
        qas: [
          ['Q. 프로젝트가 10개면 `.venv` 폴더를 10개 다 만들어야 하나요?', '<strong>네, 그게 정석입니다!</strong> 각 폴더가 수십~수백 MB 정도라 디스크 부담이 적고, 나중에 안 쓰는 프로젝트를 폴더째 지우면 찌꺼기 없이 깔끔하게 사라집니다.'],
          ['Q. VS Code에서 가상환경을 만들었는데 `ModuleNotFoundError`가 떠요!', '코드 실행 시 VS Code가 `.venv` 대신 전역 파이썬을 쓰고 있어서입니다. 오른쪽 아래 상태바의 Python 버전을 클릭해 <strong><code>.venv (Recommended)</code></strong>를 골라주면 즉시 해결됩니다.']
        ],
        labDesc: '왼쪽에서 "가상환경(.venv) 격리" 스위치를 끄고 켜보세요. 구형 엑셀 도구와 신형 AI 도구를 한 PC에 함께 설치할 때 충돌이 어떻게 예방되는지와 바로 복사하는 명령어를 확인할 수 있습니다.',
        summary: [
          '파이썬 설치 시 <strong>Add Python to PATH</strong> 체크를 켜고, 모든 프로젝트는 <strong>가상환경(.venv 또는 uv)</strong> 안에서 시작하세요.',
          '터미널 맨 앞에 <strong><code>(.venv)</code></strong> 표시가 떴을 때 패키지를 설치해야 내 PC 전역 환경이 더러워지지 않습니다.',
          '요즘은 가상환경과 설치를 0.2초 만에 자동 처리해 주는 <strong><code>uv</code></strong>를 익혀두면 MCP(`uvx`)까지 한 번에 해결됩니다.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>가상환경 격리 실험 &amp; 도구 선택</span><span style="color:' + (ok ? 'var(--green)' : 'var(--red)') + ';">' + (ok ? 'ISOLATED (PASS)' : 'CONFLICT ERROR') + '</span></div>' +
            '<div class="lab-body">' +
              '<label class="ios-toggle-row"><span><strong>프로젝트별 가상환경(.venv) 격리 사용</strong></span><input type="checkbox" class="ios-switch" ' + (ok ? 'checked' : '') + ' onchange="wikiAct(\'5-3\',\'toggleVenv\')" /></label>' +
              '<div style="padding:14px 16px;border-radius:14px;background:' + (ok ? 'var(--green-soft)' : 'var(--red-soft)') + ';color:' + (ok ? 'var(--green)' : 'var(--red)') + ';font-size:13.8px;line-height:1.55;">' +
                (ok
                  ? '<strong>충돌 0건 · 둘 다 정상 작동!</strong><br/>• 폴더 A (.venv): pandas 1.5.3 (기존 엑셀 매크로 정상)<br/>• 폴더 B (.venv): pandas 2.2.3 + docling (최신 AI 파서 정상)'
                  : '<strong>DependencyConflict 에러 발생!</strong><br/>전역 PC에 최신 AI용 pandas 2.2.3을 덮어쓰는 순간, 어제까지 잘 돌던 기존 엑셀 자동화(1.5 전용)가 깨졌습니다!') +
              '</div>' +
              '<div><div class="field-lbl">복사할 명령어 스타일 선택</div><div class="btn-row">' +
                '<button type="button" class="opt-btn ' + (s.tool === 'venv' ? 'active' : '') + '" onclick="wikiAct(\'5-3\',\'setTool\',\'venv\')">기본 내장 venv</button>' +
                '<button type="button" class="opt-btn ' + (s.tool === 'uv' ? 'active' : '') + '" onclick="wikiAct(\'5-3\',\'setTool\',\'uv\')">초고속 대세 uv</button>' +
              '</div></div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>바로 따라 치는 가상환경 생성 명령어</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'5-3\',\'copyCmd\')">명령어 복사</button></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(buildVenvCmds5_3(s.tool)) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 5-4: Git 버전 관리와 커밋·브랜치
  // ===========================================================================
  W.registerUnit('5-4', {
    analogy: {
      tag: '5-4 역할 비유 · 파일 복사본 쌓기 대신 게임 세이브(커밋)와 평행우주 실험실(브랜치)을 쓰는 "타임머신 일지"',
      text: '"최종_수정2_진짜최종.html"처럼 파일을 복제하지 않아도, Git은 변경된 줄만 가볍게 스냅샷(커밋)으로 기록하고, 새 기능을 시험할 땐 평행우주(브랜치)에서 안전하게 테스트한 뒤 성공할 때만 본선(main)에 합칩니다.'
    },
    videos: [
      { id: 'Fley6IFhlC8', title: 'Git, GitHub의 개념과 초간단 코드 올리기', ch: '조코딩 · 6분' },
      { id: 'XFm2qNs30BE', title: '쉽게 설명하는 Git 기초 · git branch 개념 잡기', ch: '코딩애플 · 10분' },
      { id: 'EV3FZ3cWBp8', title: '실무 Git 브랜치 협업 방식 한눈에 이해하기', ch: '코딩애플 · 6분' }
    ],
    popups: [
      { step: '01 · 작업 공간 (Working)', title: '파일 수정 & 변경 줄 확인 (`git status`)', desc: 'VS Code에서 코드를 고치면 Git이 어떤 파일의 몇 번째 줄이 추가(+)·삭제(-)되었는지 자동으로 실시간 감지합니다.', ex: '타임머신 비유: 아직 세이브 버튼을 누르기 전, 책상 위에서 문서를 수정하고 있는 상태입니다.' },
      { step: '02 · 장바구니 (Stage · `git add`)', title: '이번 세이브에 담을 파일 고르기', desc: '수정한 파일 5개 중 "이번 저장에 묶어 기록할 파일"만 장바구니(Staging Area)에 골라 담는 중간 단계입니다.', ex: '장바구니 비유: 마트에서 카트에 물건을 먼저 담고(add) 계산대에서 한꺼번에 결제(commit)하는 구조입니다.' },
      { step: '03 · 세이브 스냅샷 (`git commit`)', title: '메모와 함께 영구 시점 기록', desc: '"챕터5 추가", "검색 버그 수정" 같은 한 줄 메모와 함께 현재 상태를 영구 세이브합니다. 망가지면 언제든 1초 만에 이 시점으로 돌아옵니다.', ex: '바이브 코딩 철칙: AI에게 큰 수정을 시키기 전 무조건 커밋 1번! AI가 코드를 망쳐도 1초 만에 완벽 원복됩니다.' },
      { step: '04 · 평행우주 (`git branch` & `merge`)', title: '원본(main) 보호 + 안전 실험실', desc: '잘 돌아가는 본선(`main`)을 건드리지 않고 새 브랜치(`feat/darkmode`)를 따서 실험한 뒤, 완벽히 검증되면 본선에 합칩니다(Merge).', ex: '평행우주 비유: 운영 중인 웹사이트는 멀쩡히 두고, 복사된 평행우주에서 새 디자인을 마음껏 테스트하는 것입니다.' }
    ],
    tools: [
      mkTool('입문자 1순위 시각 Git 앱', 'GitHub Desktop', ['입문 1순위', '완전 무료', '윈도우 실행 가능'],
        '터미널 명령어를 한 글자도 치지 않고, 바뀐 코드 줄(빨강/초록)을 눈으로 보면서 클릭 2번(Commit → Push)만으로 버전 백업과 브랜치 관리를 끝냅니다.',
        '검은 터미널 Git 명령어가 헷갈려서 마우스 클릭으로 안전하게 백업·되돌리기를 쓰고 싶을 때',
        'desktop.github.com 설치 → 로그인 → 내 백과사전 폴더 추가 후, 작업이 끝날 때마다 좌측 하단 요약 적고 Commit만 누르세요.',
        '바이브 코딩으로 AI가 고친 줄이 마음에 안 들 때 "Discard Changes" 우클릭 한 번으로 수정 전으로 즉시 되돌립니다.'),
      mkTool('VS Code 내장 Git & Git Graph', 'VS Code 소스 제어 + Git Graph 확장', ['실무 1순위', '완전 무료', '윈도우 실행 가능'],
        '별도 앱을 열지 않고 VS Code 왼쪽 3번째 갈래길 아이콘에서 변경 줄을 바로 비교·커밋하고, Git Graph 확장으로 브랜치 나무 그림을 한눈에 봅니다.',
        '코드를 고치는 VS Code 화면 안에서 곧바로 커밋하고 이전 버전과 달라진 줄을 좌우 비교하고 싶을 때',
        'VS Code 확장에서 "Git Graph"를 설치하면 상단 버튼 하나로 전체 커밋 타임라인 그래프를 깔끔히 볼 수 있습니다.',
        '커밋 메시지에 "feat: 챕터5 추가", "fix: 버튼 오류 수정"처럼 앞말을 붙이면 나중에 찾기가 훨씬 쉽습니다.'),
      mkTool('Git 원조 핵심 엔진', 'Git for Windows', ['필수 설치', '완전 무료', '윈도우 실행 가능'],
        'VS Code·Cursor·GitHub Desktop 등 모든 도구가 뒤에서 호출하는 표준 Git 본체입니다. 설치 시 `Git Bash` 터미널도 함께 깔립니다.',
        '내 윈도우 PC에 Git 버전 관리 환경을 처음 구축할 때',
        'git-scm.com에서 다운로드해 기본값(Next 연타) 그대로 설치하면 바로 준비가 끝납니다.',
        '최초 설치 후 딱 한 번 `git config --global user.name "이름"`과 `user.email "이메일"`을 등록해 두면 커밋 작성자가 정확히 남습니다.'),
      mkTool('시각적 Git 브랜치 연습 게임', 'Learn Git Branching (웹 게임)', ['학습 강추', '완전 무료', '설치 불필요'],
        '브랜치 생성, 병합(Merge), 되돌리기(Reset)를 게임 스테이지처럼 명령어를 쳐보며 실시간 원형 그래프로 익히는 전 세계 최고의 한국어 무료 Git 학습 사이트입니다.',
        '브랜치와 Merge, Rebase가 머릿속에서 그림으로 잘 안 그려져 15분 만에 감을 잡고 싶을 때',
        'learngitbranching.js.org/?locale=ko 접속 후 기초 레벨 1~4단계만 클리어해도 Git 핵심이 완전히 이해됩니다.',
        '실제 내 파일이 망가질 걱정 없이 가상 나무 위에서 마음껏 실험해 볼 수 있습니다.'),
      mkTool('인기 유료 · 프로 시각 Git 클라이언트', 'GitKraken Pro / Fork / Tower', ['인기 유료 TOP', '시각화 최강', '윈도우 실행 가능'],
        '수십 개 브랜치가 얽힌 대규모 프로젝트에서도 드래그 앤 드롭만으로 병합(Merge)과 충돌(Conflict)을 직관적으로 해결해 주는 프리미엄 Git GUI 도구입니다.',
        '협업 인원이 늘어나 브랜치 충돌 해결과 정교한 커밋 히스토리 관리가 매일 필요할 때',
        '개인 프로젝트·소규모 팀은 무료 GitHub Desktop + VS Code Git Graph 조합으로 100% 충분합니다.', 'paid'),
      mkTool('인기 유료 · 사내 비공개 Git 서버', 'GitLab Ultimate / GitHub Enterprise', ['인기 유료 TOP', '기업 보안', '온프레미스 가능'],
        '외부 클라우드(GitHub.com)에 회사 코드를 올릴 수 없을 때 사내 전산실 내부에 똑같은 Git 플랫폼을 직접 구축해 운영하는 기업 표준 솔루션입니다.',
        '보안상 회사 소스코드와 업무 자동화 스크립트를 사내 폐쇄망 안에서만 팀 공유·버전 관리할 때',
        'GitLab Community Edition(CE)이나 Gitea/Forgejo는 사내 서버에 무료 Docker로도 가볍게 띄울 수 있습니다.', 'paid')
    ],
    initialState: {
      branch: 'main',
      dirty: false,
      staged: false,
      commits: [
        { id: 'c1a0', br: 'main', msg: 'init: 고정 엔진 index.html 분리 완료' },
        { id: 'c2b4', br: 'main', msg: 'feat: 챕터 1~4 모듈 추가' }
      ],
      lastCmd: '# 왼쪽 버튼을 순서대로 눌러 Git 타임머신을 체험해 보세요!'
    },
    handlers: {
      editFile: function (s, wiki) {
        s.dirty = true; s.staged = false;
        s.lastCmd = '# 파일 수정됨 (Working Directory)\n$ git status\nmodified: units/ch5.js';
        wiki.renderMain();
      },
      stageFile: function (s, wiki) {
        if (!s.dirty) { wiki.showToast('먼저 [1. 파일 수정]을 눌러 변경 사항을 만들어 주세요.'); return; }
        s.staged = true;
        s.lastCmd = '$ git add units/ch5.js\n# 장바구니(Staging Area)에 담겼습니다. 이제 Commit 하세요!';
        wiki.renderMain();
      },
      commitFile: function (s, wiki) {
        if (!s.staged) { wiki.showToast('먼저 [2. git add]로 장바구니에 담아주세요.'); return; }
        var id = 'c' + (s.commits.length + 1) + Math.random().toString(16).slice(2, 4);
        s.commits.push({ id: id, br: s.branch, msg: (s.branch === 'main' ? 'feat: ' : 'exp: ') + s.branch + ' 작업 저장 #' + (s.commits.length + 1) });
        s.dirty = false; s.staged = false;
        s.lastCmd = '$ git commit -m "작업 저장"\n[' + s.branch + ' ' + id + '] 스냅샷 영구 기록 완료!';
        wiki.renderMain();
      },
      newBranch: function (s, wiki) {
        s.branch = s.branch === 'main' ? 'feat/new-ui' : 'main';
        s.lastCmd = '$ git switch ' + (s.branch === 'main' ? 'main' : '-c feat/new-ui') + '\nSwitched to branch \'' + s.branch + '\'';
        wiki.renderMain();
      },
      undoWork: function (s, wiki) {
        s.dirty = false; s.staged = false;
        s.lastCmd = '$ git restore .\n# 수정 중이던 실수를 직전 커밋 상태로 1초 만에 완벽 원복했습니다!';
        wiki.renderMain();
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('5-4');
      var statusBadge = s.staged ? 'STAGED (커밋 대기)' : (s.dirty ? 'MODIFIED (수정됨)' : 'CLEAN (안전 저장됨)');
      var stCol = s.staged ? 'var(--blue)' : (s.dirty ? 'var(--amber)' : 'var(--green)');
      return buildUnitPage(u, wiki, {
        headline: 'Git은 "최종_진짜최종2.html" 지옥을 끝내는<br/>코드 전용 타임머신(커밋)과 안전 실험실(브랜치)입니다.',
        sub: '특히 AI 바이브 코딩을 할 때 Git은 생명줄입니다. AI에게 큰 수정을 시키기 전 커밋(세이브) 한 번만 찍어두면, 화면이 망가져도 1초 만에 직전 정상 상태로 되돌릴 수 있습니다.',
        heroRows: [
          { k: '커밋 (Commit) = 게임 세이브 포인트', v: '파일 전체를 복사하지 않고 달라진 줄만 날짜·메모와 함께 가볍게 저장해 언제든 과거 시점으로 복구합니다.' },
          { k: '브랜치 (Branch) = 평행우주 실험실', v: '잘 돌아가는 본선(`main`)은 건드리지 않고 새 가지(`feat/...`)에서 마음껏 실험한 뒤 성공하면 본선에 합칩니다.' },
          { k: 'Git vs GitHub 헷갈리지 마세요!', v: '<strong>Git</strong>은 내 PC 안에서 돌아가는 타임머신 프로그램이고, <strong>GitHub</strong>(5-5)는 그 기록을 백업·공유하는 온라인 사이트입니다.' }
        ],
        terms: ['Git', 'GitHub', '로컬', '클라우드'],
        diagTitle: '파일 수정이 타임머신 세이브(Commit)와 브랜치로 기록되는 4단계',
        diagSub: '수정(Working) → 장바구니(add) → 세이브(commit) 3단계를 거치면 완벽한 이력이 쌓입니다.',
        svgNodes: [
          { top: '작업 중 파일', mono: 'Working Directory', title: '1. 코드 수정', sub: 'VS Code에서 자유 편집' },
          { top: '장바구니 담기', mono: 'git add .', title: '2. 스테이징 (Stage)', sub: '저장할 파일만 선별 담기', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '영구 세이브', mono: 'git commit -m "..."', title: '3. 커밋 스냅샷', sub: '타임머신 복구 지점 생성' },
          { top: '평행우주 분기', mono: 'git switch / merge', title: '4. 브랜치 · 병합', sub: '원본 보호하며 안전 실험' }
        ],
        cmpTitle: '옛날 파일 복사 백업 vs Git 버전 관리 비교',
        cmpHead: ['비교 항목', '파일 복사 (v1, v2, 최종2)', 'Git 버전 관리'],
        cmpRows: [
          ['무엇이 바뀌었나?', '두 파일 열어 눈으로 일일이 비교', '바뀐 줄만 초록(+)/빨강(-) 자동 표시'],
          ['실수 복구 속도', '어느 파일이 정상이었는지 헷갈림', '커밋 번호 클릭 1번으로 1초 만에 원복'],
          ['새 디자인 실험', '폴더 통째로 복사해 용량 낭비', '브랜치 1초 생성 → 실패 시 브랜치만 삭제']
        ],
        qas: [
          ['Q. 터미널 Git 명령어를 전부 외워야 하나요?', '<strong>절대 아닙니다!</strong> 실무에서도 <strong>VS Code 소스 제어 탭</strong>이나 <strong>GitHub Desktop</strong> 버튼 클릭으로 95%를 처리합니다. 개념(Stage · Commit · Branch)만 이해하시면 됩니다.'],
          ['Q. `git add` 없이 바로 `commit` 하면 안 되나요? 왜 굳이 2단계로 나눴나요?', '파일 5개를 고쳤을 때 "로그인 수정 2개"와 "디자인 수정 3개"를 서로 다른 의미 있는 커밋으로 깔끔하게 나눠 저장할 수 있게 장바구니(Stage)를 둔 것입니다!']
        ],
        labDesc: '왼쪽의 [1. 파일 수정 → 2. git add → 3. git commit] 버튼과 브랜치 전환·실수 원복 버튼을 직접 눌러보며 Git 타임머신 히스토리가 어떻게 쌓이는지 체험해 보세요.',
        summary: [
          '<strong>Git</strong>은 내 PC에서 변경 이력을 관리하는 도구이며, <strong>수정 → add(담기) → commit(저장)</strong> 3단계로 작동합니다.',
          '<strong>브랜치(Branch)</strong>는 잘 돌아가는 `main`을 보호하면서 새 기능을 시험하는 평행우주 실험실입니다.',
          '바이브 코딩 전에는 무조건 <strong>커밋 1번</strong> 찍어두세요 — AI가 코드를 망쳐도 1초 만에 완벽 원복됩니다.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>Git 작업 버튼 (현재 브랜치: ' + wiki.esc(s.branch) + ')</span><span style="color:' + stCol + ';">' + statusBadge + '</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                '<button type="button" class="opt-btn ' + (s.dirty && !s.staged ? 'active' : '') + '" onclick="wikiAct(\'5-4\',\'editFile\')">1. 파일 수정</button>' +
                '<button type="button" class="opt-btn ' + (s.staged ? 'active' : '') + '" onclick="wikiAct(\'5-4\',\'stageFile\')">2. git add (담기)</button>' +
                '<button type="button" class="pill-btn primary" onclick="wikiAct(\'5-4\',\'commitFile\')">3. git commit (저장)</button>' +
              '</div>' +
              '<div class="btn-row">' +
                '<button type="button" class="opt-btn" onclick="wikiAct(\'5-4\',\'newBranch\')">브랜치 전환 (' + (s.branch === 'main' ? 'feat/new-ui 생성' : 'main 복귀') + ')</button>' +
                '<button type="button" class="opt-btn" style="color:var(--red);" onclick="wikiAct(\'5-4\',\'undoWork\')">실수 원복 (git restore)</button>' +
              '</div>' +
              '<pre class="code-pre">' + wiki.esc(s.lastCmd) + '</pre>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>커밋 타임라인 (Commit Log)</span><span style="color:var(--green);">' + s.commits.length + ' SNAPSHOTS</span></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(s.commits.slice().reverse().map(function (c, i) {
                return (i === 0 ? '* [HEAD] ' : '|        ') + c.id + ' (' + c.br + ') — ' + c.msg;
              }).join('\n')) + '</pre>' +
              '<div class="tip-box"><strong>원리 포인트:</strong> 새 브랜치(`feat/new-ui`)에서 커밋을 쌓아도 `main` 브랜치는 전혀 망가지지 않고 안전하게 보존됩니다!</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 5-5: GitHub 저장소와 협업(PR) 흐름
  // ===========================================================================
  var GH_FLOWS_5_5 = {
    push: {
      label: '내 백과사전 새 챕터(ch5.js) 사이트에 올리기',
      webWay: 'GitHub 웹 → units 폴더 클릭 → Add file → Upload files → ch5.js 드래그 → 초록색 [Commit changes] 클릭 (1분 후 Pages 자동 반영!)',
      cliWay: '# 내 PC 폴더에서 한 번에 올리기\ngit add units/ch5.js\ngit commit -m "feat: 챕터 5 모듈 추가"\ngit push origin main',
      tip: 'GitHub Desktop을 연결해 두면 파일 저장 후 [Commit to main] → [Push origin] 버튼 2번만으로 끝납니다.'
    },
    clone: {
      label: '집 PC / 회사 PC에 내 저장소 통째로 내려받기',
      webWay: '저장소 상단 초록색 [<> Code] 버튼 → 주소 복사 (또는 Download ZIP)',
      cliWay: '# 처음 한 번 통째로 내려받기 (Clone)\ngit clone https://github.com/내아이디/AI-WIKI.git\n\n# 다음날 최신 변경분만 당겨오기 (Pull)\ngit pull origin main',
      tip: '집에서 작업 후 Push 했다면, 다음날 회사 PC에서는 작업 시작 전 반드시 `git pull`부터 눌러 최신본을 맞추세요!'
    },
    pr: {
      label: '팀원·AI 수정본을 검수 후 반영하기 (Pull Request)',
      webWay: 'GitHub [Pull requests] 탭 → [New pull request] → 바뀐 줄(Files changed) 눈으로 검수 → 초록색 [Merge pull request] 클릭',
      cliWay: '# 1) 새 브랜치에서 작업 후 업로드\ngit switch -c fix/search-bug\ngit add . && git commit -m "fix: 검색 버그 수정"\ngit push -u origin fix/search-bug\n# 2) GitHub 웹에서 PR 생성 → 검토 후 Merge!',
      tip: 'PR(Pull Request)은 4-8에서 배운 Human-in-the-Loop(사람 승인)을 코드에 구현한 전 세계 개발팀 표준 검수 절차입니다.'
    },
    fork: {
      label: '남의 오픈소스 도구 내 계정으로 복사해 개조하기 (Fork)',
      webWay: '오픈소스 저장소 오른쪽 위 [Fork] 클릭 → 내 계정에 똑같은 복사본 생성 → 내 마음대로 수정 및 Pages 배포',
      cliWay: '# 내 계정으로 Fork된 주소를 Clone해 자유롭게 수정\ngit clone https://github.com/내아이디/복사한저장소.git',
      tip: '남의 저장소에 직접 쓰기 권한이 없어도 Fork로 내 계정에 복제하면 마음껏 뜯어고치고 좋은 수정은 원본에 PR로 기여할 수 있습니다.'
    }
  };

  W.registerUnit('5-5', {
    analogy: {
      tag: '5-5 역할 비유 · 내 PC 작업실(로컬 Git)의 결과물을 "온라인 공유 도서관(GitHub)"에 올리고, 검수대(PR)를 거쳐 출판하기',
      text: 'Git이 내 PC 안의 타임머신이라면, GitHub는 그 기록을 클라우드에 안전하게 백업하고 · 집과 회사 PC를 동기화하며 · 검수대(Pull Request)와 무료 웹 출판(GitHub Pages)까지 제공하는 온라인 플랫폼입니다.'
    },
    videos: [
      { id: 'HXsKNIz0VRk', title: 'Git과 GitHub 개념 및 VS Code에서 실전 사용하기', ch: '딥스푼 · 42분' },
      { id: 'nCKdihvneS0', title: '4분 만에 끝내는 GitHub Pull Request 초보자 가이드', ch: 'GitHub 공식 · 4분' },
      { id: 'Fley6IFhlC8', title: 'GitHub 저장소 만들고 내 코드 올리기 6분 완성', ch: '조코딩 · 6분' }
    ],
    popups: [
      { step: '원격 저장소 (Repository)', title: '온라인 코드 금고 & 백업', desc: '내 PC가 고장 나도 GitHub 원격 저장소(Remote Repo)에 올려둔(Push) 모든 코드와 커밋 역사가 그대로 살아 있습니다. 공개(Public)와 비공개(Private)를 고를 수 있습니다.', ex: '도서관 비유: 내 책상 노트를 클라우드 금고에 보관해 집·회사·스마트폰 어디서나 꺼내 보는 것입니다.' },
      { step: 'Push ↔ Pull 동기화', title: '올리기(Push) · 당겨오기(Pull) · 복제(Clone)', desc: '처음 내려받을 땐 `Clone`, 내가 고친 커밋을 올릴 땐 `Push`, 다른 PC나 팀원이 올린 최신본을 받아올 땐 `Pull` 딱 3개 동사만 알면 됩니다.', ex: '동기화 공식: 작업 시작 전엔 항상 `Pull`(최신 받기), 작업 끝나면 `Commit → Push`(올리기)!' },
      { step: '검수대 · Pull Request (PR)', title: '본선(main)에 합치기 전 변경 줄 심사', desc: '새 브랜치에 고친 코드를 바로 `main`에 덮어쓰지 않고 "이 수정본을 main에 당겨(Pull) 합쳐주세요"라고 요청서(PR)를 띄워 바뀐 줄만 훑고 승인(Merge)합니다.', ex: '결재 비유: 보고서 수정본을 결재판에 올려 바뀐 빨간 줄·초록 줄만 검토한 뒤 최종 도장(Merge)을 찍는 과정입니다.' },
      { step: '보너스 무료 혜택', title: 'GitHub Pages · Issues · Actions', desc: '지금 보고 계신 백과사전처럼 무료 웹사이트 배포(Pages), 할 일·버그 목록 관리(Issues), 코드 올릴 때 자동 테스트·배포(Actions)까지 무료로 쓸 수 있습니다.', ex: '만능 허브: 단순 백업을 넘어 1인 개발자와 AI 자동화 프로젝트의 무료 본부 역할을 합니다.' }
    ],
    tools: [
      mkTool('전 세계 1위 코드 호스팅·협업', 'GitHub (무료 플랜 · 무제한 비공개 저장소)', ['입문 1순위', '완전 무료', '설치 불필요'],
        '비공개(Private) 저장소 무제한, 공개 저장소 무료 웹사이트 배포(GitHub Pages), 월 2,000분 무료 자동화(Actions)까지 압도적인 무료 혜택을 제공합니다.',
        '내 백과사전과 업무 자동화 코드를 백업·배포하고 전 세계 오픈소스 AI 도구를 찾아볼 때',
        '개인 비밀 스크립트는 `Private` 저장소에, 지금처럼 GitHub Pages 무료 웹사이트는 `Public` 저장소에 올려 구분하세요.',
        '저장소 첫 화면의 `README.md` 파일에 폴더 구조와 사용법을 적어두면 몇 달 뒤 내가 다시 봐도 1초 만에 기억납니다.'),
      mkTool('터미널 GitHub 공식 도구', 'GitHub CLI (`gh`)', ['실무 꿀팁', '완전 무료', '윈도우 실행 가능'],
        '브라우저를 열지 않고 터미널에서 `gh pr create`, `gh repo clone` 한 줄로 저장소 생성과 Pull Request 결재를 순식간에 끝내는 공식 CLI 도구입니다.',
        'Claude Code·Gemini CLI 같은 코딩 에이전트가 자동으로 이슈를 읽고 PR을 올려주게 연동할 때',
        '윈도우에서 `winget install GitHub.cli` 설치 후 `gh auth login` 한 번만 실행하면 복잡한 토큰 복사가 끝납니다.',
        'GitHub 토큰(PAT) 만료 때문에 `git push`가 막힐 때 `gh auth login`으로 인증하면 가장 깔끔하게 해결됩니다.'),
      mkTool('클릭만으로 GitHub 동기화', 'GitHub Desktop', ['초보자 강추', '완전 무료', '윈도우 실행 가능'],
        '웹에서 파일 하나씩 드래그 업로드할 필요 없이, 내 PC 폴더에 `ch5.js`를 저장하면 앱이 자동 감지해 버튼 2번(Commit → Push)으로 GitHub Pages를 즉시 갱신합니다.',
        '앞으로 챕터 5·6·7 파일을 폴더에 넣을 때마다 웹 업로드 대신 3초 만에 사이트를 업데이트하고 싶을 때',
        'GitHub Desktop에서 `AI-WIKI` 저장소를 Clone해 내 PC 폴더와 연결해 두세요.',
        '작업 전 상단 [Fetch origin / Pull] 버튼 한 번 누르는 습관만 들이면 충돌 없이 매끄럽게 동기화됩니다.'),
      mkTool('브라우저 즉시 클라우드 개발실', 'GitHub Codespaces (월 60시간 무료)', ['설치 불필요', '무료 한도', '클라우드'],
        '회사 보안 PC나 태블릿에서도 브라우저만으로 VS Code + 리눅스 터미널 + 파이썬이 완비된 클라우드 개발 PC를 10초 만에 띄워 쓸 수 있습니다.',
        '내 PC에 개발 도구를 설치할 수 없는 환경에서 잠깐 파이썬·웹 프로젝트를 실행 테스트해야 할 때',
        'GitHub 저장소 초록색 [<> Code] → [Codespaces] 탭에서 무료 생성하고, 다 쓴 뒤 반드시 Stop 하세요.',
        '무료 한도(월 60코어시간)가 넉넉해 가벼운 학습·테스트 용도로는 비용이 전혀 들지 않습니다.'),
      mkTool('인기 유료 · 팀 확장·보호 규칙', 'GitHub Team / Enterprise', ['인기 유료 TOP', '월 구독', '팀 협업'],
        '비공개(Private) 저장소에서도 GitHub Pages 사내 공개, `main` 브랜치 보호 및 필수 승인 인원 지정, 고급 코드 보안 스캔(비밀 키 유출 자동 차단)을 제공합니다.',
        '팀 단위로 비공개 사내 프로젝트에 엄격한 PR 승인 절차와 자동 보안 검사를 적용할 때',
        '비공개 저장소 무료 웹 배포만 필요하다면 GitHub Team 대신 Cloudflare Pages(무료)와 연결하는 게 가성비 최강입니다.', 'paid'),
      mkTool('인기 유료 · AI 자동 코드 리뷰', 'CodeRabbit / GitHub Copilot Code Review', ['인기 유료 TOP', 'PR 자동 검수', '클라우드'],
        'GitHub에 Pull Request를 올리는 순간 30초 안에 AI가 바뀐 코드 줄을 읽고 버그·보안 허점·개선안을 줄별 댓글로 달아주는 최신 인기 협업 도구입니다.',
        '혼자 개발하거나 바쁜 팀에서 내 코드의 실수와 보안 취약점을 PR 단계에서 자동으로 한 번 더 걸러낼 때',
        '오픈소스 공개 저장소에는 CodeRabbit 등 많은 AI 리뷰 도구가 무료 플랜을 제공합니다.', 'paid')
    ],
    initialState: { flow: 'push' },
    handlers: {
      setFlow: function (s, wiki, k) { s.flow = k; wiki.renderMain(); },
      copyCli: function (s, wiki) {
        var cur = GH_FLOWS_5_5[s.flow] || GH_FLOWS_5_5.push;
        wiki.copyText(cur.cliWay, 'GitHub 명령어가 클립보드에 복사되었습니다.');
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('5-5');
      var cur = GH_FLOWS_5_5[s.flow] || GH_FLOWS_5_5.push;
      return buildUnitPage(u, wiki, {
        headline: 'GitHub는 내 코드를 클라우드에 백업하고,<br/>검수대(PR)를 거쳐 무료 웹사이트(Pages)로 출판하는 플랫폼입니다.',
        sub: '이미 우리 백과사전을 GitHub Pages로 띄워 보셨듯, GitHub는 단순 저장소가 아니라 백업·PC 간 동기화·팀 협업(Pull Request)·무료 호스팅의 중심 허브입니다.',
        heroRows: [
          { k: '필수 동사 3개 (Clone · Push · Pull)', v: '처음 PC로 받기 = <code>Clone</code> · 내 수정 올리기 = <code>Push</code> · 최신 수정 받아오기 = <code>Pull</code>!' },
          { k: 'Pull Request (PR)가 왜 중요할까?', v: '팀원이나 AI가 고친 코드를 바로 본선(`main`)에 덮어쓰지 않고, 바뀐 줄만 모아서 눈으로 검수한 뒤 합치는(Merge) 안전장치입니다.' },
          { k: '공개(Public) vs 비공개(Private) 철칙', v: '백과사전처럼 공개할 웹은 Public, 회사 업무 스크립트나 개인 메모는 반드시 <strong>Private</strong>! (절대 API 키는 어디에도 올리지 마세요)' }
        ],
        terms: ['GitHub', 'Git', '클라우드', 'API'],
        diagTitle: '내 PC 작업실(로컬)과 GitHub(온라인)를 오가는 협업 · 배포 흐름',
        diagSub: 'Push로 올리고, PR 검수대에서 확인(Merge)하면, GitHub Pages 웹사이트까지 자동으로 최신화됩니다.',
        svgNodes: [
          { top: '내 PC 저장소', mono: 'git commit (로컬)', title: '1. 로컬 작업 완료', sub: 'ch5.js 저장 · 스냅샷' },
          { top: '클라우드 전송', mono: 'git push origin', title: '2. GitHub 업로드', sub: '원격 저장소 안전 백업', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '변경 줄 검수대', mono: 'Pull Request (PR)', title: '3. 검토 · 병합', sub: 'Diff 확인 후 Merge 승인' },
          { top: '자동 웹 반영', mono: 'GitHub Pages / Pull', title: '4. 배포 · 팀 동기화', sub: '1분 만에 사이트 최신화' }
        ],
        cmpTitle: 'GitHub 필수 용어 4가지 한눈에 정리',
        cmpHead: ['용어', '쉬운 뜻', '언제 쓰나요?'],
        cmpRows: [
          ['Repository (Repo)', '프로젝트 저장소 (온라인 폴더)', '백과사전(`AI-WIKI`)처럼 프로젝트 1개당 1개 생성'],
          ['Clone / Pull / Push', '복제 / 당겨오기 / 밀어 올리기', '집 PC ↔ GitHub ↔ 회사 PC 코드 동기화'],
          ['Pull Request (PR)', '본선(`main`) 병합 검수 요청서', '팀원·AI 수정 내역 눈으로 리뷰 후 합치기'],
          ['Fork / Issue', '남의 저장소 복제 / 할 일 게시판', '오픈소스 개조(Fork), 버그·기능 목록 관리(Issue)']
        ],
        qas: [
          ['Q. 두 PC에서 같은 파일의 같은 줄을 다르게 고쳐서 "Merge Conflict(충돌)"가 났어요!', '고장 난 게 아니라 Git이 <strong>"어느 쪽이 진짜인지 사람이 골라줘!"</strong>라고 안전하게 멈춘 것입니다. VS Code에서 충돌 파일을 열면 위쪽에 [현재 변경 수락 / 수신 변경 수락] 클릭 버튼이 뜨므로 원하는 쪽을 고르고 다시 커밋하면 끝납니다.'],
          ['Q. 무료 비공개(Private) 저장소에 올리면 진짜 남들이 못 보나요?', '<strong>네, 초대하지 않은 외부인은 절대 볼 수 없습니다.</strong> 다만 회사 기밀 코드는 사내 보안 규정상 외부 클라우드(GitHub.com) 비공개 저장소도 금지되는 경우가 있으니 사내 규정을 꼭 확인하세요.']
        ],
        labDesc: '왼쪽에서 실무에서 가장 자주 마주치는 GitHub 상황 4가지를 눌러보세요. 마우스 클릭(웹) 방식과 터미널 명령어(CLI) 방식을 나란히 비교하고 바로 복사할 수 있습니다.',
        summary: [
          '작업 시작 전 <strong>Pull(최신 받기)</strong>, 작업 완료 후 <strong>Commit → Push(올리기)</strong> 순서만 기억하면 집·회사 PC 동기화가 완벽합니다.',
          '<strong>Pull Request(PR)</strong>는 바뀐 줄(Diff)만 모아서 검수하고 합치는 최고의 안전 협업 절차입니다.',
          '<strong>GitHub Desktop</strong>을 연결해 두면 웹 업로드 번거로움 없이 버튼 2번으로 내 백과사전 사이트를 1분 만에 업데이트합니다.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>GitHub 실전 상황 선택</span><span style="color:var(--blue);">WORKFLOW</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(GH_FLOWS_5_5).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.flow === k ? 'active' : '') + '" onclick="wikiAct(\'5-5\',\'setFlow\',\'' + k + '\')">' + wiki.esc(GH_FLOWS_5_5[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="tip-box"><strong>웹 마우스 클릭 방법:</strong><br/>' + wiki.esc(cur.webWay) + '</div>' +
              '<div class="tip-box"><strong>실무 꿀팁:</strong> ' + wiki.esc(cur.tip) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>터미널 명령어 (CLI 방식)</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'5-5\',\'copyCli\')">명령어 복사</button></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(cur.cliWay) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 5-6: 패키지 관리자(pip · npm) 이해
  // ===========================================================================
  var PKG_RECIPES_5_6 = {
    pyExcel: {
      eco: 'Python (pip · uv)',
      label: '엑셀·CSV 자동 정리 (pandas + openpyxl)',
      install: 'pip install pandas openpyxl matplotlib\n# (uv 사용 시: uv add pandas openpyxl matplotlib)',
      manifestName: 'requirements.txt (부품 명세서)',
      manifest: 'pandas==2.2.3\nopenpyxl==3.1.5\nmatplotlib==3.9.2',
      reproduce: '# 다른 PC에서 똑같은 부품 1초 만에 일괄 설치!\npip install -r requirements.txt'
    },
    pyAi: {
      eco: 'Python (pip · uv)',
      label: '로컬 PDF 파싱 & MCP 제작 (docling + fastmcp)',
      install: 'pip install docling fastmcp openai\n# (uv 사용 시: uv add docling fastmcp openai)',
      manifestName: 'requirements.txt (부품 명세서)',
      manifest: 'docling==2.15.0\nfastmcp==2.1.0\nopenai==1.65.0',
      reproduce: 'pip install -r requirements.txt'
    },
    jsWeb: {
      eco: 'JavaScript / Node.js (npm · npx)',
      label: '웹앱·React 프로젝트 (vite + tailwindcss)',
      install: 'npm install tailwindcss lucide-react\n# (설치 없이 1회 실행은 npx!)\nnpx create-vite@latest my-app',
      manifestName: 'package.json (부품 명세서)',
      manifest: '{\n  "name": "my-wiki-app",\n  "dependencies": {\n    "lucide-react": "^0.460.0"\n  },\n  "devDependencies": {\n    "tailwindcss": "^4.0.0"\n  }\n}',
      reproduce: '# GitHub에서 내려받은 프로젝트 부품 한 방 설치!\nnpm install'
    },
    jsMcp: {
      eco: 'JavaScript / Node.js (npx)',
      label: 'MCP 서버·AI 도구 무설치 즉시 실행 (npx)',
      install: '# 내 PC에 영구 설치하지 않고 최신판 바로 1회 실행!\nnpx -y @modelcontextprotocol/server-filesystem D:/AI_Workspace\nnpx @google/gemini-cli',
      manifestName: 'npx 동작 원리 메모',
      manifest: 'npm install = 폴더(node_modules)에 정식 설치\nnpx         = 임시로 내려받아 딱 한 번 깔끔히 실행!',
      reproduce: '# Node.js(LTS)만 설치되어 있으면 npm과 npx가 동시에 생깁니다!'
    }
  };

  W.registerUnit('5-6', {
    analogy: {
      tag: '5-6 역할 비유 · 나사·모터를 직접 깎지 않고 전 세계 검증 부품을 1초 만에 주문하고, BOM 명세서로 복제하는 "글로벌 부품 마켓"',
      text: '엑셀 읽기나 PDF 변환 코드를 처음부터 짤 필요 없이, 파이썬 마켓(PyPI)에서는 `pip`, 자바스크립트 마켓(npm)에서는 `npm` 한 줄로 남이 만든 최고급 부품을 가져다 끼우고, 부품 목록표(BOM)만 남기면 다른 PC에서도 1초 만에 똑같이 조립됩니다.'
    },
    videos: [
      { id: 'GczT9DNtWOM', title: 'Python pip install 패키지 설치 원리 상세 설명', ch: 'Learnz Connect · 9분' },
      { id: 'PzvBx_4X-uQ', title: 'npm vs Yarn vs pnpm 그리고 npx 차이 3분 정리', ch: 'Machine Room · 3분' }
    ],
    popups: [
      { step: '01 · 부품 마켓 (Registry)', title: 'PyPI (파이썬) & npm Registry (자바스크립트)', desc: '전 세계 개발자들이 검증해 무료로 올려둔 수십만 개 라이브러리(부품)가 모여 있는 온라인 공식 앱스토어입니다.', ex: '마켓 비유: 파이썬의 앱스토어가 `PyPI`, 자바스크립트의 앱스토어가 `npm`입니다.' },
      { step: '02 · 주문 배달원', title: 'pip / uv (Python) · npm / pnpm (JS)', desc: '터미널에 `pip install pandas`나 `npm install`을 치면, 필요한 부품뿐 아니라 그 부품이 의존하는 하위 부품까지 알아서 버전을 맞춰 한꺼번에 설치합니다.', ex: '배달 비유: 자동차 시트를 주문하면 맞는 볼트와 브래킷까지 알아서 세트로 챙겨 배달해 줍니다.' },
      { step: '03 · 부품 명세서 (BOM)', title: '`requirements.txt` & `package.json` + Lock 파일', desc: '무거운 설치 폴더(`.venv`, `node_modules`)를 GitHub에 올리지 않고, "무슨 부품 몇 버전을 썼는지" 적은 얇은 명세서(BOM) 파일만 공유합니다.', ex: '엔지니어 비유: 완제품 창고를 택배로 보내는 대신 1장짜리 BOM(부품 목록표)만 보내면 동료 PC가 똑같이 주문·조립합니다!' },
      { step: '04 · 1회용 실행기', title: '`npx` (JS) & `uvx` (Python)', desc: '가끔 쓰는 도구나 MCP 서버를 내 PC에 영구 설치해 어지럽히지 않고, 임시 공간에 잠깐 내려받아 실행만 하고 깔끔하게 끝내는 최신 필수 명령어입니다.', ex: '렌탈 비유: 일 년에 한 번 쓸 특수 공구는 사지 않고 1회용으로 잠깐 빌려 쓰고 돌려주는 `npx` / `uvx`입니다.' }
    ],
    tools: [
      mkTool('파이썬 공식 패키지 관리자', 'pip & PyPI (pypi.org)', ['파이썬 필수', '기본 내장', '윈도우 실행 가능'],
        '파이썬을 설치하면 기본으로 따라오는 표준 패키지 설치 도구입니다. `pip install 패키지명`과 `pip freeze > requirements.txt` 두 줄이 핵심입니다.',
        '엑셀(openpyxl), 데이터(pandas), PDF(pymupdf) 등 파이썬 업무 자동화 라이브러리를 설치할 때',
        '항상 5-3에서 배운 가상환경 `(.venv)`을 켠 상태에서 `pip install`을 실행하세요.',
        '사내 방화벽 인증서 오류가 나면 회사 IT팀의 사내 프록시/인증서 설정(`--trusted-host` 또는 pip.ini)을 확인하세요.'),
      mkTool('차세대 파이썬 초고속 관리자', 'uv & uvx', ['최강 속도', '완전 무료', '윈도우 실행 가능'],
        '`pip`보다 수십 배 빠르게 패키지를 설치하고, 버전 충돌을 정밀하게 계산해 `pyproject.toml`과 `uv.lock`으로 완벽한 재현성을 보장합니다.',
        '패키지 의존성 충돌 에러로 고생하거나, 파이썬 기반 MCP 서버(`uvx`)를 깔끔하게 실행할 때',
        '`pip install pandas` 대신 `uv add pandas`만 치면 가상환경 생성과 명세서 기록까지 동시에 끝납니다.',
        '오래된 `requirements.txt`도 `uv pip install -r requirements.txt` 한 줄로 초고속 설치가 호환됩니다.'),
      mkTool('자바스크립트 표준 관리자', 'npm & npx (Node.js 기본 포함)', ['웹·MCP 필수', '완전 무료', '윈도우 실행 가능'],
        'Node.js를 설치하면 함께 깔리는 전 세계 최대 패키지 관리자입니다. React·Tailwind 같은 웹 도구는 물론 수많은 공식 MCP 서버(`npx`) 실행의 기반입니다.',
        '웹 프론트엔드 프로젝트를 띄우거나 Claude/Cursor에서 `npx` 기반 로컬 MCP 서버를 연결할 때',
        'nodejs.org에서 반드시 안정판인 **LTS** 버전을 설치한 뒤 cmd에서 `npm -v`가 출력되는지 확인하세요.',
        '`node_modules` 폴더는 파일이 수만 개라 용량이 매우 크므로 절대로 GitHub에 올리지 말고 `.gitignore`에 넣으세요.'),
      mkTool('디스크 절약 초고속 JS 관리자', 'pnpm', ['웹 실무 인기', '완전 무료', '윈도우 실행 가능'],
        '프로젝트마다 똑같은 `node_modules` 파일을 중복 복사하는 `npm`의 단점을 해결해, 공용 저장소에서 링크로 연결하여 설치 속도와 SSD 용량을 크게 아껴줍니다.',
        '웹앱 프로젝트를 여러 개 만들면서 `node_modules` 용량이 수 GB씩 쌓이는 게 부담스러울 때',
        'Node.js가 깔려 있다면 `npm install -g pnpm` 설치 후 `npm` 대신 `pnpm install`로 똑같이 쓰면 됩니다.',
        '최신 오픈소스 웹 프로젝트(Next.js, Vite 등)에서 가장 빠르게 점유율이 늘고 있는 표준입니다.'),
      mkTool('윈도우 앱 1줄 설치 관리자', 'winget (윈도우 11 기본 내장)', ['윈도우 꿀팁', '기본 내장', '윈도우 실행 가능'],
        '브라우저로 사이트 찾아 들어가 Next를 연타하지 않고, 터미널 한 줄(`winget install Git.Git`)로 VS Code·Git·Python·Docker·Notepad++를 일괄 설치·업데이트합니다.',
        '새 윈도우 PC를 받았을 때 필수 개발 도구 5~6개를 2분 만에 깔끔하게 세팅하고 싶을 때',
        'PowerShell에 `winget upgrade --all`을 치면 내 PC에 깔린 프로그램들을 한꺼번에 최신 보안 버전으로 올려줍니다.',
        '공식 마이크로소프트 저장소에서 검증된 설치 파일만 받으므로 가짜 광고 다운로드 사이트 함정을 원천 차단합니다.'),
      mkTool('인기 유료 · 기업용 사내 패키지 저장소', 'JFrog Artifactory / Sonatype Nexus Pro', ['인기 유료 TOP', '기업 보안', '폐쇄망 표준'],
        '폐쇄망 회사 내부에 자체 PyPI·npm 미러 서버를 띄워두고, 보안팀이 악성코드 검사를 마친 안전한 패키지 버전만 사내 직원들이 `pip`/`npm`으로 설치하게 통제합니다.',
        '인터넷이 막힌 대기업·연구소 내부에서 수백 명 엔지니어가 안전하게 파이썬·웹 패키지를 써야 할 때',
        '개인·소팀 폐쇄망은 `pip download` 오프라인 폴더 반입으로, 대기업 전산 환경은 사내 사설 레지스트리로 운영합니다.', 'paid'),
      mkTool('인기 유료 · 오픈소스 보안 취약점 감시', 'Snyk / Socket.dev Pro', ['인기 유료 TOP', '보안 스캔', '클라우드'],
        '내가 설치한 `package.json`이나 `requirements.txt` 부품 중에 해킹 취약점이나 오타 사칭 악성 패키지(Typosquatting)가 섞여 있는지 자동 탐지·경고합니다.',
        '실제 외부 공개 웹 서비스나 사내 핵심 자동화 도구의 패키지 공급망 보안을 상시 점검할 때',
        'GitHub의 무료 기본 기능인 **Dependabot**만 켜두어도 취약한 부품이 발견되면 자동 알림과 수정 PR을 보내줍니다.', 'paid')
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
        headline: '패키지 관리자(pip · npm)는 남이 만든 검증 부품을<br/>명령어 한 줄로 주문·조립해 주는 "글로벌 부품 마켓"입니다.',
        sub: '엑셀 읽기, PDF 파싱, 웹 서버, MCP 실행까지 모든 현대 소프트웨어는 오픈소스 부품을 조립해 만듭니다. Python의 `pip/uv`와 JavaScript의 `npm/npx` 원리를 BOM 명세서 관점으로 이해합니다.',
        heroRows: [
          { k: 'Python = pip(uv) / JS = npm(npx)', v: '파이썬 부품은 `pip install`(또는 `uv add`), 자바스크립트·웹 부품은 `npm install`로 전 세계 마켓에서 1초 만에 가져옵니다.' },
          { k: '부품 명세서(BOM)만 Git에 올리기', v: '무거운 설치 폴더(`.venv`, `node_modules`)는 빼고 얇은 `requirements.txt`·`package.json`만 공유하면 동료 PC가 똑같이 조립합니다.' },
          { k: '설치 없이 1회 실행 = npx · uvx', v: '4장에서 본 MCP 서버나 CLI 도구는 내 PC를 어지럽히지 않도록 `npx`·`uvx`로 임시 실행하는 것이 최신 표준입니다.' }
        ],
        terms: ['Git', 'GitHub', 'MCP', 'JSON'],
        diagTitle: '글로벌 마켓에서 부품을 주문하고 BOM 명세서로 복제하는 4단계',
        diagSub: '부품은 마켓에서 받고, Git에는 1장짜리 BOM 명세서만 올려 용량과 호환성을 동시에 잡습니다.',
        svgNodes: [
          { top: '부품 주문 명령', mono: 'pip / uv / npm', title: '1. 한 줄 설치 요청', sub: '필요한 라이브러리 지정' },
          { top: '공식 부품 마켓', mono: 'PyPI / npm Registry', title: '2. 의존성 자동 해결', sub: '하위 부품까지 세트 배달', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: 'BOM 명세서 기록', mono: 'requirements / package.json', title: '3. 버전 목록 저장', sub: '무거운 폴더 대신 목록 공유' },
          { top: '다른 PC 1초 복제', mono: 'install -r / npm i', title: '4. 동일 환경 재현', sub: '동료 PC에서도 똑같이 실행' }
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
          ['Q. 패키지 이름 철자를 한 글자 틀려서 설치하면 어떻게 되나요?', '단순 에러로 끝나기도 하지만, 해커들이 유명 패키지 철자를 살짝 바꾼 악성 패키지(Typosquatting)를 올려두는 경우가 있습니다. 설치 전 <strong>공식 문서의 철자</strong>를 복사해 쓰는 습관이 안전합니다.'],
          ['Q. GitHub에서 남의 파이썬 프로젝트를 받았는데 실행하자마자 모듈이 없다고 떠요!', '정상입니다! GitHub에는 무거운 부품 폴더가 빠져 있으므로, 먼저 가상환경을 켠 뒤 <strong><code>pip install -r requirements.txt</code></strong>(JS는 <strong><code>npm install</code></strong>)를 한 번 실행해 부품을 채워 넣으면 바로 돌아갑니다.']
        ],
        labDesc: '왼쪽에서 실무 목적 4가지(파이썬 엑셀 · AI/MCP · 웹앱 · npx 즉시 실행)를 골라보세요. 설치 명령어, BOM 명세서 파일 내용, 다른 PC 복제 명령어를 한눈에 확인하고 복사할 수 있습니다.',
        summary: [
          '<strong>pip/uv</strong>는 파이썬, <strong>npm/npx</strong>는 자바스크립트(Node.js)의 글로벌 오픈소스 부품 마켓 관리자입니다.',
          '<strong>`.venv`와 `node_modules`</strong>는 GitHub에 올리지 말고, <strong>`requirements.txt` / `package.json`</strong> 명세서만 공유하세요.',
          '남의 프로젝트를 받으면 실행 전 항상 <strong>`pip install -r requirements.txt`</strong> 또는 <strong>`npm install`</strong>부터 실행합니다.'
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
  // UNIT 5-7: 환경변수(.env)와 API 키 보안
  // ===========================================================================
  function buildEnvSnippet5_7(s) {
    var pyCode = s.useEnv
      ? 'import os\nfrom dotenv import load_dotenv\n\nload_dotenv()  # .env 금고 파일에서 안전하게 읽기\nAPI_KEY = os.getenv("GEMINI_API_KEY")\nDB_PASS = os.getenv("INTRANET_DB_PASS")'
      : '# [절대 금지! 하드코딩된 비밀번호]\nAPI_KEY = "AIzaSyD9_EXPOSED_REAL_SECRET_KEY_7721"\nDB_PASS = "CompanyAdmin2026!#"';
    var gitignore = s.inGitignore
      ? '# .gitignore (Git 업로드 자동 제외 목록)\n.env\n.env.local\n.venv/\nnode_modules/'
      : '# .gitignore 없음 → git push 하는 순간 .env 금고가 전 세계에 공개됩니다!';
    var example = s.hasExample
      ? '# .env.example (실제 키를 비운 공유용 템플릿 — GitHub 업로드 OK!)\nGEMINI_API_KEY=여기에_본인_API_키_입력\nINTRANET_DB_PASS=사내_DB_비밀번호_입력'
      : '# .env.example 없음 (동료가 어떤 환경변수 이름이 필요한지 코드를 뒤져야 함)';
    return { pyCode: pyCode, gitignore: gitignore, example: example };
  }

  W.registerUnit('5-7', {
    analogy: {
      tag: '5-7 역할 비유 · 설계도(코드)에 금고 비밀번호를 적지 않고, "따로 잠근 금고(.env)"에서 꺼내 쓰며 반출 시 금고는 빼놓기(.gitignore)',
      text: 'API 키나 DB 비밀번호를 파이썬 코드 안에 그대로 적어(하드코딩) GitHub에 올리면, 전 세계 자동 해킹 봇이 30초 만에 키를 훔쳐 수백만 원의 AI 요금을 써버립니다. 비밀 키는 무조건 `.env` 금고에 넣고 `.gitignore`로 반출을 막아야 합니다.'
    },
    videos: [
      { id: 'glfNqZQGlUA', title: '프로그램 소스에 비번, API 키 하드코딩 피하는 법 (#환경변수)', ch: 'Kenu Heo · 13분' },
      { id: 'HQYTc-27Vik', title: '깃허브에 올라간 민감한 정보(API 키) 긴급 대처법', ch: 'Kenu Heo · 5분' },
      { id: 'N567lb0nNd0', title: '환경변수 뜻 모르겠으면 이거 보세요 (1분 핵심)', ch: '1분 뚝딱 바이브코딩 · 1분' }
    ],
    popups: [
      { step: '01 · 최악의 실수', title: '하드코딩 (코드 안에 열쇠 직접 적기)', desc: '`api_key = "sk-proj-..."`처럼 코드 파일에 진짜 키를 적어두면, 화면 공유·파일 전달·GitHub 업로드 순간 키가 영구 유출됩니다.', ex: '금고 비유: 건물 도면 표지에 전산실 현관 비밀번호를 매직으로 크게 적어 배포하는 것과 같습니다.' },
      { step: '02 · 비밀 금고 파일', title: '`.env` 파일 + `os.getenv()`', desc: '코드와 분리된 `.env` 텍스트 파일에 `GEMINI_API_KEY=실제키`를 적어두고, 파이썬(`python-dotenv`)이나 Node.js가 실행 시점에만 금고에서 몰래 읽어옵니다.', ex: '금고 비유: 코드에는 "금고의 `GEMINI_API_KEY` 칸을 열어라"라는 지시만 적고 진짜 열쇠는 내 PC `.env`에만 둡니다.' },
      { step: '03 · 반출 차단막', title: '`.gitignore`에 `.env` 등록 (절대 필수!)', desc: '`.env` 파일을 만들어 놓고 GitHub에 같이 올려버리면 아무 소용이 없습니다. 프로젝트 맨 첫날 `.gitignore` 파일에 `.env` 한 줄을 넣어 Git이 아예 무시하게 막습니다.', ex: '보안 검색대: 공항 출국장(Git Push)에서 `.env` 비밀 금고만 자동으로 걸러내 내 PC에 남겨둡니다.' },
      { step: '04 · 이미 유출됐을 때', title: '삭제 커밋이 아니라 "즉시 키 폐기(Revoke)"!', desc: '실수로 GitHub에 API 키를 올렸다면 파일을 지우고 다시 Push해도 과거 커밋 기록에 키가 그대로 남습니다! 1초도 망설이지 말고 AI 콘솔에서 **그 키를 즉시 폐기(Delete/Revoke)하고 새 키를 재발급**하세요.', ex: '응급 수칙: 카드 번호가 유출되면 영수증을 찢는 게 아니라 카드사에 전화해 즉시 카드 정지·재발급하는 것과 똑같습니다!' }
    ],
    tools: [
      mkTool('파이썬 .env 읽기 표준', 'python-dotenv', ['파이썬 필수', '완전 무료', '윈도우 실행 가능'],
        '파이썬 코드 맨 위에 `from dotenv import load_dotenv; load_dotenv()` 딱 두 줄만 넣으면 같은 폴더의 `.env` 파일 비밀 키를 환경변수로 안전하게 불러옵니다.',
        '파이썬 자동화 스크립트나 FastAPI 서버에서 AI API 키와 DB 비밀번호를 코드와 분리할 때',
        '`pip install python-dotenv` 설치 후 `os.getenv("OPENAI_API_KEY")`로 키를 꺼내 쓰세요.',
        'Node.js 20.6 이상 최신 버전은 별도 패키지 없이 `node --env-file=.env app.js`로 기본 내장 지원합니다.'),
      mkTool('자동 .gitignore 생성기', 'gitignore.io (toptal.com/developers/gitignore)', ['입문 추천', '완전 무료', '설치 불필요'],
        '내가 쓰는 언어와 도구(`Python`, `Node`, `Windows`, `VisualStudioCode`)만 입력하면 `.env`, `.venv`, `node_modules` 등이 빠짐없이 들어간 완벽한 `.gitignore` 파일을 만들어 줍니다.',
        '새 프로젝트를 시작할 때 GitHub에 올리면 안 되는 민감·임시 파일 목록을 안전하게 만들고 싶을 때',
        '생성된 텍스트를 복사해 프로젝트 최상위 폴더에 `.gitignore`(앞에 점 포함!) 파일로 저장하고 맨 위에 `.env`를 확인하세요.',
        '이미 실수로 커밋된 파일은 나중에 `.gitignore`에 적어도 추적이 안 풀리므로, 반드시 첫 커밋 전에 만들어 두어야 합니다.'),
      mkTool('GitHub 비밀 키 유출 자동 차단', 'GitHub Push Protection (무료 기본)', ['자동 방어', '완전 무료', '클라우드'],
        '실수로 OpenAI·Gemini·Anthropic·AWS API 키가 코드에 섞인 채 `git push`를 누르면, GitHub 서버가 업로드 직전에 키 패턴을 감지해 Push를 자동으로 막아줍니다.',
        '아무리 조심해도 실수로 키를 커밋해 버리는 대형 사고를 시스템적으로 한 번 더 방어하고 싶을 때',
        'GitHub 저장소 Settings → Code security에서 "Secret scanning & Push protection"이 켜져 있는지 확인하세요.',
        '로컬 PC 커밋 단계에서 미리 잡고 싶다면 무료 오픈소스 `gitleaks`나 `trufflehog`를 쓰면 더욱 완벽합니다.'),
      mkTool('윈도우 영구 환경변수 설정', 'Windows 시스템 환경 변수 & API 월 한도 설정', ['필수 안전망', '기본 내장', '윈도우 실행 가능'],
        'API 키를 `.env` 대신 윈도우 OS 환경변수에 등록할 수 있으며, 모든 AI API 콘솔에서 **월 사용 한도(Hard Budget Cap, 예: $10)**를 걸어두면 만일의 사태에도 과금 폭탄을 막습니다.',
        '개인 PC에서 여러 프로젝트가 같은 API 키를 쓰거나, 해킹·무한루프 과금 사고를 이중으로 차단할 때',
        'OpenAI/Anthropic/Google Cloud 결제 설정에서 반드시 "월 최대 지출 한도 + 이메일 알림"을 먼저 걸어두세요.',
        '프론트엔드 HTML/JS 파일은 브라우저에 코드가 100% 공개되므로 절대 비밀 API 키를 프론트 코드에 넣지 마세요!'),
      mkTool('인기 유료 · 팀 비밀 키 중앙 금고', 'Doppler / Infisical / 1Password CLI', ['인기 유료 TOP', '팀 보안', '클라우드·로컬'],
        '팀원끼리 `.env` 파일을 카톡·슬랙·메일로 주고받는 위험한 관행을 없애고, 암호화된 중앙 금고에서 권한이 있는 팀원 PC와 배포 서버로 환경변수를 자동 주입합니다.',
        '개발자·엔지니어 여러 명이 함께 프로젝트의 API 키와 DB 비밀번호를 안전하게 동기화·교체해야 할 때',
        'Doppler와 오픈소스 Infisical은 소규모 팀(최대 5명) 무료 플랜이 매우 탄탄해 먼저 도입해 보기 좋습니다.', 'paid'),
      mkTool('인기 유료 · 클라우드 기업 비밀 관리자', 'AWS Secrets Manager / Vercel Environment Variables', ['인기 유료 TOP', '운영 배포 표준', '클라우드'],
        '실제 웹앱을 Vercel·Railway·AWS에 배포할 때 `.env` 파일을 올리는 대신, 호스팅 관리자 화면의 암호화 입력 칸에 API 키를 안전하게 등록·자동 순환(Rotation)합니다.',
        '내 로컬 PC에서 만든 웹앱이나 파이썬 백엔드를 클라우드에 정식 배포하며 비밀 키를 주입할 때',
        'Vercel·Cloudflare Pages·Railway 모두 무료 플랜에서도 환경변수 암호화 저장 메뉴를 기본 제공합니다.', 'paid')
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
        ? (s.hasExample ? '완벽 통과 (보안 + 협업 100점)' : '안전 통과 (보안 OK · .env.example 추가 권장)')
        : (!s.useEnv ? '치명적 유출 위험 · 코드에 실제 키가 노출됨!' : '치명적 유출 위험 · .env가 GitHub에 그대로 올라감!');
      var stCol = safe ? 'var(--green)' : 'var(--red)';
      return buildUnitPage(u, wiki, {
        headline: '코드에 API 키를 적는 순간 전 세계 봇이 30초 만에 훔쳐갑니다 —<br/>비밀 키는 ".env 금고 + .gitignore 차단"이 절대 철칙입니다.',
        sub: '바이브 코딩과 AI 자동화 초보자가 가장 비싼 수업료를 내는 사고가 "API 키 GitHub 유출"입니다. 단 3개 파일(`.env`, `.gitignore`, `.env.example`) 규칙만으로 보안 사고를 원천 차단합니다.',
        heroRows: [
          { k: '절대 금지: 하드코딩', v: '파이썬·JS·HTML 코드 안에 `"sk-..."` 실제 열쇠를 적지 마세요. 항상 <code>os.getenv("키이름")</code>으로 금고에서 읽어옵니다.' },
          { k: '필수 콤비: `.env` + `.gitignore`', v: '진짜 키는 내 PC의 `.env`에만 두고, `.gitignore`에 `.env`를 적어 GitHub에 절대 올라가지 않게 잠급니다.' },
          { k: '유출 시 1초 응급처치', v: '실수로 올렸다면 커밋 삭제보다 <strong>먼저 AI 콘솔에서 그 키를 즉시 폐기(Revoke/Delete)</strong>하고 새 키를 발급하세요!' }
        ],
        terms: ['API', 'Git', 'GitHub', '백엔드'],
        diagTitle: '비밀 키를 코드와 분리해 안전하게 실행·배포하는 4단계 보안 구조',
        diagSub: '내 PC의 `.env` 금고는 차단막(`.gitignore`) 뒤에 남기고, 코드와 빈 양식(`.env.example`)만 안전하게 공유합니다.',
        svgNodes: [
          { top: '로컬 비밀 금고', mono: '.env (실제 API 키)', title: '1. 열쇠 분리 보관', sub: '내 PC에만 두는 텍스트 금고', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '코드 안전 참조', mono: 'os.getenv("KEY")', title: '2. 코드에 이름만 기재', sub: '실제 비밀번호 노출 0%' },
          { top: '반출 보안검색대', mono: '.gitignore에 .env 등록', title: '3. Git 업로드 차단', sub: 'GitHub에 금고 유출 방지' },
          { top: '이중 과금 방패', mono: '월 예산 한도(Cap)', title: '4. 안전 운영 · 배포', sub: '배포 시 서버 금고에 주입' }
        ],
        cmpTitle: '파일별 GitHub 업로드 허용 여부 한눈에 보기',
        cmpHead: ['파일 이름', '담겨 있는 내용', 'GitHub에 올려도 되나요?'],
        cmpRows: [
          ['`.env`', '진짜 API 키, DB 비밀번호, 토큰', '❌ 절대 금지! (`.gitignore` 등록 필수)'],
          ['`.env.example`', '키 이름표만 있고 값은 비워둔 양식', '✅ 올리기 강력 추천 (동료 세팅 가이드)'],
          ['`.gitignore`', 'Git이 무시할 파일·폴더 목록', '✅ 반드시 올려서 프로젝트 전체 보호'],
          ['`app.py` (코드)', '`os.getenv("KEY")` 참조 코드', '✅ 실제 키가 없으므로 안전하게 공유 OK']
        ],
        qas: [
          ['Q. 지금 보고 있는 단일 HTML 백과사전(프론트엔드)에 내 Gemini API 키를 넣으면 안 되나요?', '<strong>절대 안 됩니다!</strong> GitHub Pages 같은 프론트엔드 사이트의 HTML/JS 코드는 방문자 누구나 F12로 100% 봅니다. AI API 호출이 필요할 땐 반드시 <strong>백엔드 서버(1-5)의 `.env`</strong>나 <strong>내 PC 로컬 실행</strong>에 키를 숨겨야 합니다.'],
          ['Q. 카톡이나 메일로 팀원에게 `.env` 파일 내용을 보내줘도 괜찮나요?', '메신저 대화방에 영구 기록이 남으므로 매우 위험합니다. 일회성 암호화 링크(OneTimeSecret)나 사내 비밀번호 금고(1Password·Bitwarden·Doppler)로 전달하고, 가급적 팀원 각자 개인 키를 발급받아 쓰는 게 정석입니다.']
        ],
        labDesc: '왼쪽의 보안 규칙 스위치 3개를 켜고 꺼보세요. 스위치를 끄는 순간 어떤 치명적 유출 사고가 나는지, 3개를 모두 켰을 때 어떤 코드와 `.gitignore`를 쓰면 되는지 실시간으로 확인하고 복사할 수 있습니다.',
        summary: [
          '진짜 API 키와 비밀번호는 코드에 직접 쓰지 말고 <strong>`.env` 파일</strong>에 분리해 `os.getenv()`로 읽어오세요.',
          '프로젝트 첫날 <strong>`.gitignore`에 `.env`를 등록</strong>하고, AI 콘솔에 <strong>월 예산 한도(Budget Cap)</strong>를 걸어두세요.',
          '실수로 GitHub에 키가 올라갔다면 지우기 전에 <strong>무조건 해당 키부터 즉시 폐기(Revoke)</strong>하는 게 1순위입니다.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>API 키 보안 체크리스트 스위치</span><span style="color:' + stCol + ';">' + (safe ? 'SAFE' : 'LEAK DANGER') + '</span></div>' +
            '<div class="lab-body">' +
              '<label class="ios-toggle-row"><span><strong>1. 환경변수 분리 (`os.getenv`)</strong> · 하드코딩 금지</span><input type="checkbox" class="ios-switch" ' + (s.useEnv ? 'checked' : '') + ' onchange="wikiAct(\'5-7\',\'toggle\',\'useEnv\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>2. `.gitignore`에 `.env` 등록</strong> · GitHub 반출 차단</span><input type="checkbox" class="ios-switch" ' + (s.inGitignore ? 'checked' : '') + ' onchange="wikiAct(\'5-7\',\'toggle\',\'inGitignore\')" /></label>' +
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
  // UNIT 5-8: 도커(Docker) 컨테이너 기초
  // ===========================================================================
  function buildCompose5_8(s) {
    var lines = ['services:'];
    if (s.webui) {
      lines.push(
        '  open-webui:',
        '    image: ghcr.io/open-webui/open-webui:main',
        '    ports: ["3000:8080"]   # 브라우저 http://localhost:3000 접속',
        '    volumes: ["open-webui-data:/app/backend/data"]  # 대화·문서 영구 보존!',
        '    restart: unless-stopped'
      );
    }
    if (s.n8n) {
      lines.push(
        '  n8n:',
        '    image: docker.n8n.io/n8nio/n8n:latest',
        '    ports: ["5678:5678"]   # 브라우저 http://localhost:5678 접속',
        '    volumes: ["n8n-data:/home/node/.n8n"]           # 워크플로우 영구 보존!',
        '    restart: unless-stopped'
      );
    }
    if (s.qdrant) {
      lines.push(
        '  qdrant:',
        '    image: qdrant/qdrant:latest',
        '    ports: ["6333:6333"]   # 벡터 DB 대시보드 localhost:6333/dashboard',
        '    volumes: ["qdrant-data:/qdrant/storage"]',
        '    restart: unless-stopped'
      );
    }
    if (lines.length === 1) {
      return '# 왼쪽에서 띄울 AI·자동화 컨테이너를 1개 이상 선택해 주세요!';
    }
    var vols = [];
    if (s.webui) vols.push('  open-webui-data:');
    if (s.n8n) vols.push('  n8n-data:');
    if (s.qdrant) vols.push('  qdrant-data:');
    return lines.join('\n') + '\n\nvolumes:\n' + vols.join('\n') + '\n\n# 실행 명령 한 줄:\n# docker compose up -d';
  }

  W.registerUnit('5-8', {
    analogy: {
      tag: '5-8 역할 비유 · 프로그램·파이썬·설정을 규격 상자에 통째로 밀봉해 어느 PC·서버에 올려도 똑같이 돌아가는 "국제 표준 화물 컨테이너"',
      text: 'Open WebUI, n8n, Qdrant 같은 최신 AI 도구를 직접 설치하려면 온갖 버전 오류와 싸워야 합니다. 도커(Docker)는 실행 환경까지 밀봉된 완성 상자(이미지)를 내려받아 `docker compose up -d` 한 줄로 10초 만에 띄우고 깔끔하게 치워주는 표준 기술입니다.'
    },
    videos: [
      { id: 'e0koWWAmXSk', title: '도커가 바꾼 개발바닥 — 5분 만에 개념 완전 정복', ch: '코딩애플 · 6분' },
      { id: 'eRfHp16qJq8', title: '개발자를 위한 쉬운 도커 | 컨테이너 · 도커 개념 쉽게 이해하기', ch: '인프런 · 7분' },
      { id: 'LXJhA3VWXFA', title: '도커 한 방에 정리 (개념 + 실전 명령어 실습)', ch: '드림코딩 · 21분' }
    ],
    popups: [
      { step: '01 · 붕어빵 틀 (Image)', title: '도커 이미지 (설치 완료된 설계도 상자)', desc: '운영체제 조각 + 파이썬/노드 + 프로그램 코드가 모두 세팅되어 굳어 있는 읽기 전용 원본 패키지입니다. Docker Hub에서 무료로 내려받습니다.', ex: '화물 비유: 공장에서 출고 직전 완벽히 포장된 규격 제품 모델(원본 틀)입니다.' },
      { step: '02 · 실행 중인 상자 (Container)', title: '도커 컨테이너 (독립 실행 인스턴스)', desc: '이미지 틀에서 찍어내 실제로 메모리에서 돌아가고 있는 격리된 앱입니다. 컨테이너를 지워도 내 윈도우 PC 본체는 전혀 더러워지지 않습니다.', ex: '화물 비유: 항구(내 PC·사내 서버)에 올려져 실제로 전기가 들어와 가동 중인 컨테이너 박스입니다.' },
      { step: '03 · 데이터 영구 금고 (Volume)', title: '볼륨 마운트 (컨테이너 지워도 데이터 생존!)', desc: '컨테이너는 삭제하면 내부 파일도 같이 사라집니다. 그래서 대화 기록·n8n 자동화·DB 데이터는 반드시 내 PC 디스크(Volume)에 연결해 영구 보존합니다.', ex: '주의 철칙: 볼륨 설정 없이 Open WebUI나 n8n을 업데이트하면 소중한 대화와 워크플로우가 통째로 날아갑니다!' },
      { step: '04 · 다중 상자 한 방 실행', title: 'Docker Compose (`docker-compose.yml`)', desc: 'Open WebUI + n8n + 벡터DB처럼 여러 컨테이너와 포트·볼륨을 깔끔한 YAML 설계도 파일 1장에 적어두고 `docker compose up -d` 한 줄로 동시에 켜고 끕니다.', ex: '지휘자 비유: 컨테이너 3~5개를 일일이 명령어로 치지 않고, 1장짜리 편성표로 화물선 전체를 한 번에 띄웁니다.' }
    ],
    tools: [
      mkTool('윈도우 입문자 1순위 도커 앱', 'Docker Desktop (개인 · 소규모 무료)', ['입문 1순위', '개인 무료', '윈도우 실행 가능'],
        '터미널 명령어를 몰라도 예쁜 윈도우 화면에서 실행 중인 컨테이너 목록, 실시간 로그, CPU/RAM 점유율, 시작·정지 버튼을 클릭으로 관리합니다.',
        '내 윈도우 PC에 Open WebUI, n8n, Dify, Qdrant 같은 AI·자동화 도구를 5분 만에 띄워볼 때',
        '윈도우에서 WSL2를 켠 뒤 Docker Desktop을 설치하고, 아래 체험실의 `docker-compose.yml`로 실행해 보세요.',
        '참고: 직원 250명 이상 또는 연매출 1,000만 달러 이상 대기업 사내 PC에서는 Docker Desktop 유료 라이선스 대상이므로 아래 대안(WSL 도커/Podman)을 씁니다.'),
      mkTool('기업 무료 오픈소스 대안', 'Podman Desktop / WSL2 순정 Docker Engine', ['기업 완전 무료', '오픈소스', '윈도우 실행 가능'],
        'Docker Desktop의 대기업 라이선스 제한 없이, 똑같은 `docker-compose.yml`과 컨테이너 이미지를 회사 PC와 사내 서버에서 100% 무료로 실행하는 표준 대안입니다.',
        '대기업 사내 PC나 회사 전산실 서버에 라이선스 비용 걱정 없이 도커 컨테이너를 띄워야 할 때',
        'Podman Desktop은 Docker Desktop과 UI가 거의 같으며, 리눅스(WSL2 Ubuntu) 안에 순정 Docker Engine(무료 오픈소스)을 깔아 쓸 수도 있습니다.',
        '명령어 호환성이 매우 높아 기존 도커 가이드의 명령어를 거의 그대로 사용할 수 있습니다.'),
      mkTool('컨테이너 공식 앱스토어', 'Docker Hub (hub.docker.com)', ['이미지 검색', '완전 무료', '설치 불필요'],
        'PostgreSQL, Redis, Nginx, Qdrant, n8n 등 전 세계 공식 소프트웨어 기업들이 올려둔 검증된 도커 이미지를 검색하고 사용법(포트·환경변수)을 확인하는 허브입니다.',
        '내가 띄우고 싶은 오픈소스 DB나 AI 도구의 공식 Docker 이미지 이름과 설정 옵션을 찾을 때',
        '반드시 "Docker Official Image" 또는 "Verified Publisher" 파란 인증 마크가 붙은 공식 이미지만 사용하세요.',
        '실무에서는 `:latest` 대신 `:1.82.0`처럼 버전 숫자를 고정해 두어야 어느 날 갑자기 업데이트로 깨지는 사고를 막습니다.'),
      mkTool('사내 서버 웹 관리 대시보드', 'Portainer Community / Dockge', ['운영 꿀팁', '완전 무료', '도커 컨테이너'],
        '사내 리눅스 서버에 띄워둔 Docker Compose 스택들을 웹 브라우저에서 깔끔한 버튼으로 재시작·업데이트·로그 확인하게 해 주는 경량 웹 관리 도구입니다.',
        '전산실 리눅스 서버에 매번 SSH 터미널로 접속하기 번거로워 웹 화면으로 사내 AI 컨테이너를 관리할 때',
        'Dockge는 `docker-compose.yml` 편집과 원클릭 재시작에 특화되어 초보자가 쓰기 가장 직관적입니다.',
        '관리 웹 포트(9000/5001)는 반드시 사내 내부망 IP에서만 접속되도록 방화벽으로 잠가두세요.'),
      mkTool('인기 유료 · 대기업 도커 구독', 'Docker Business / Docker Team', ['인기 유료 TOP', '기업 라이선스', '윈도우 실행 가능'],
        '대기업 임직원 PC의 Docker Desktop 정식 상용 라이선스, 사내 승인 이미지 화이트리스트 통제, 취약점 자동 스캔(Docker Scout)을 제공합니다.',
        '250인 이상 기업에서 개발·엔지니어링 팀 전체가 공식 기술 지원과 보안 통제하에 Docker Desktop을 쓸 때',
        '사내 IT 자산 관리팀에 Docker Desktop 라이선스 정책을 먼저 확인하고, 미계약 시 WSL2 순정 엔진이나 Podman을 쓰세요.', 'paid'),
      mkTool('인기 유료 · 클라우드 원클릭 컨테이너 호스팅', 'Railway / Fly.io / AWS ECS', ['인기 유료 TOP', '클라우드', '자동 배포'],
        '내 PC에서 잘 돌아가는 `Dockerfile`이나 도커 이미지를 올리면, 리눅스 서버 관리 없이 24시간 무중단 HTTPS 웹 서비스로 띄워주는 클라우드 컨테이너 플랫폼입니다.',
        '내 PC를 꺼두어도 n8n 자동화나 파이썬 AI 백엔드 컨테이너가 24시간 클라우드에서 계속 돌아야 할 때',
        'Railway에서는 n8n이나 Open WebUI 공식 템플릿을 클릭 1번으로 2분 만에 클라우드에 띄울 수 있습니다.', 'paid')
    ],
    initialState: { webui: true, n8n: true, qdrant: false },
    handlers: {
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); },
      copyYaml: function (s, wiki) { wiki.copyText(buildCompose5_8(s), 'docker-compose.yml 설정이 클립보드에 복사되었습니다.'); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('5-8');
      var yaml = buildCompose5_8(s);
      var cnt = (s.webui ? 1 : 0) + (s.n8n ? 1 : 0) + (s.qdrant ? 1 : 0);
      return buildUnitPage(u, wiki, {
        headline: '도커(Docker)는 "내 PC에선 됐는데 서버에선 안 돼요"를 끝내는<br/>실행 환경 통째 밀봉 화물 컨테이너입니다.',
        sub: '3장의 Open WebUI, 4장의 n8n, 2장의 Qdrant 벡터 DB까지 — 현대 AI 실무 도구 대부분이 Docker 한 줄로 배포됩니다. 이미지·컨테이너·볼륨·Compose 4개 개념만 잡으면 끝입니다.',
        heroRows: [
          { k: '이미지(틀) vs 컨테이너(실행 상자)', v: '<strong>이미지(Image)</strong>는 설치가 끝난 원본 붕어빵 틀이고, 그 틀에서 찍어내 현재 켜져 있는 프로그램이 <strong>컨테이너(Container)</strong>입니다.' },
          { k: '절대 빼먹으면 안 되는 볼륨(Volume)', v: '컨테이너를 지우면 안의 파일도 사라집니다. 대화 기록·워크플로우·DB는 반드시 <strong>`volumes:`</strong>로 내 PC 디스크에 연결하세요.' },
          { k: '실무 최강 = Docker Compose', v: '여러 컨테이너의 포트·볼륨·환경변수를 `docker-compose.yml` 1장에 적어두고 <code>docker compose up -d</code> 한 줄로 띄웁니다.' }
        ],
        terms: ['도커', '로컬', '서버', '클라우드'],
        diagTitle: '도커 이미지가 컨테이너로 실행되고 데이터를 안전하게 보존하는 4단계',
        diagSub: '내 PC가 어지러워지지 않으면서, 똑같은 파일 1장으로 회사 서버에도 100% 동일하게 옮길 수 있습니다.',
        svgNodes: [
          { top: '원본 틀 받기', mono: 'Docker Hub Image', title: '1. 공식 이미지', sub: 'Open WebUI · n8n 원본' },
          { top: '편성표 작성', mono: 'docker-compose.yml', title: '2. Compose 설계', sub: '포트 · 환경변수 · 볼륨 지정', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '한 줄 격리 가동', mono: 'docker compose up -d', title: '3. 컨테이너 실행', sub: 'PC 충돌 없이 10초 기동' },
          { top: '데이터 영구 보존', mono: 'Volumes 마운트', title: '4. 안전 저장 · 이전', sub: '업데이트해도 데이터 생존' }
        ],
        cmpTitle: '가상머신(VM) vs 도커 컨테이너 vs 파이썬 venv 비교',
        cmpHead: ['구분', '격리 범위', '무게 · 대표 용도'],
        cmpRows: [
          ['Python venv', '파이썬 라이브러리만 격리', '초경량 · 내 PC 파이썬 스크립트 작성'],
          ['Docker 컨테이너', '앱 + 언어 + 리눅스 환경 통째 격리', '가볍고 빠름 · n8n·Open WebUI·DB·사내 AI 서버'],
          ['가상머신 (VMware 등)', '윈도우/리눅스 OS 전체를 통째 복제', '무겁고 느림 · 완전히 다른 OS를 띄울 때만 사용']
        ],
        qas: [
          ['Q. 컨테이너를 끄거나 지우고 싶은데 어떻게 하나요?', '<code>docker-compose.yml</code>이 있는 폴더에서 <strong><code>docker compose down</code></strong> 한 줄만 치면 실행 중이던 컨테이너와 네트워크가 깔끔하게 정리됩니다. (`volumes:` 데이터는 안전하게 남아 있습니다!)'],
          ['Q. `ports: ["3000:8080"]`에서 앞 숫자와 뒤 숫자는 무슨 뜻인가요?', '항상 <strong>"바깥(내 PC 브라우저 포트) : 안쪽(컨테이너 내부 포트)"</strong> 순서입니다! 즉 브라우저에서 `localhost:3000`으로 접속하면 도커가 컨테이너 안의 8080번으로 연결해 줍니다.']
        ],
        labDesc: '왼쪽에서 내 PC나 사내 서버에 함께 띄우고 싶은 AI·자동화 컨테이너 스위치를 켜보세요. 오른쪽에서 바로 폴더에 저장해 `docker compose up -d`로 실행할 수 있는 `docker-compose.yml`을 자동 조립해 드립니다.',
        summary: [
          '<strong>도커(Docker)</strong>는 앱과 실행 환경을 컨테이너에 묶어 어느 PC·서버에서도 버전 오류 없이 똑같이 실행합니다.',
          '<strong>이미지(틀) · 컨테이너(실행) · 볼륨(데이터 영구 저장) · 포트(바깥:안쪽)</strong> 4개 용어만 알면 실무 준비 완료입니다.',
          'AI 도구 여러 개를 띄울 땐 <strong>`docker-compose.yml` + `docker compose up -d`</strong> 한 줄로 관리하는 것이 정석입니다.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>띄울 AI · 자동화 컨테이너 조합</span><span style="color:var(--blue);">' + cnt + ' CONTAINERS</span></div>' +
            '<div class="lab-body">' +
              '<label class="ios-toggle-row"><span><strong>Open WebUI</strong> · 사내 ChatGPT 웹 포털 (:3000)</span><input type="checkbox" class="ios-switch" ' + (s.webui ? 'checked' : '') + ' onchange="wikiAct(\'5-8\',\'toggle\',\'webui\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>n8n</strong> · 노코드 업무 자동화 허브 (:5678)</span><input type="checkbox" class="ios-switch" ' + (s.n8n ? 'checked' : '') + ' onchange="wikiAct(\'5-8\',\'toggle\',\'n8n\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>Qdrant</strong> · 사내 RAG 전용 벡터 DB (:6333)</span><input type="checkbox" class="ios-switch" ' + (s.qdrant ? 'checked' : '') + ' onchange="wikiAct(\'5-8\',\'toggle\',\'qdrant\')" /></label>' +
              '<div class="tip-box"><strong>실행 방법:</strong> 오른쪽 내용을 빈 폴더에 <code>docker-compose.yml</code> 이름으로 저장하고 터미널에 <code>docker compose up -d</code>를 치면 선택한 도구들이 한꺼번에 켜집니다!</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>생성된 docker-compose.yml</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'5-8\',\'copyYaml\')">YAML 복사</button></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(yaml) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });
})(window.WIKI);