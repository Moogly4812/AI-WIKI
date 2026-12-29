/**
 * 나만의 IT·AI 백과사전 — CHAPTER 03 모듈 (units/ch3.js)
 * 포함 단원: 3-1 ~ 3-8 (개발 도구·환경·Git 전체 8개 단원 완전판)
 * 1·2차 검수 및 최신 보강 반영(2026-12 기준):
 * P0-6(1·2·3 요약), P0-13(Git 스냅샷), A-2(mkTool), A-11(Devin Desktop), A-17(py 3.13 · pip freeze),
 * B-1(Claude Code 유료 분리 · PyCharm 무료 시작), Claude 5-2(처음 확장 3종), GPT #4(Docker Desktop 조건),
 * 3-7 API 키 1회 표시·만료일·요금 곱셈 공식 및 Hard Budget Cap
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
  // UNIT 3-1: VS Code 화면 구성과 필수 단축키 (A-11 Devin Desktop, Claude 5-2 처음 확장 3개)
  // ===========================================================================
  var VSC_KEYS_5_1 = {
    palette: {
      key: 'Ctrl + Shift + P',
      name: '명령 팔레트 (가장 중요한 1순위 만능 검색!)',
      desc: '메뉴 위치를 외울 필요 없이 "Python: 인터프리터 선택", "한글", "테마", "줄바꿈" 등 모든 VS Code 기능을 글자로 검색해 즉시 실행합니다.',
      scene: '[명령 팔레트 열림]\n> Python: Select Interpreter  (.venv 가상환경 선택!)\n> View: Toggle Word Wrap      (긴 줄 자동 줄바꿈)\n> Preferences: Color Theme    (다크 / 라이트 전환)'
    },
    term: {
      key: 'Ctrl + ` (백틱 · 숫자 1 왼쪽 키)',
      name: '내장 터미널 열기 / 닫기',
      desc: '편집기 아래쪽에 현재 프로젝트 폴더 위치로 맞춰진 PowerShell 터미널을 바로 띄웁니다. 7장 파이썬 실행의 출발점입니다.',
      scene: 'PS D:\\cafe-practice> python make_practice.py\n연습 파일 준비 완료 (raw_data 3개, test_log.csv, 메뉴 이미지 2장, kiosk.log)'
    },
    quickOpen: {
      key: 'Ctrl + P',
      name: '파일 빠른 이동',
      desc: '왼쪽 폴더 트리를 클릭해 내려가지 않고 파일 이름 몇 글자(`judge`, `ch5`)만 쳐서 1초 만에 해당 파일을 엽니다.',
      scene: '[빠른 열기] judge\n-> judge.py (D:\\cafe-practice\\judge.py)  [Enter로 즉시 열기]'
    },
    findAll: {
      key: 'Ctrl + Shift + F',
      name: '폴더 전체 텍스트 통합 검색',
      desc: '열려 있는 프로젝트 폴더 안의 모든 파일에서 특정 변수명, 메뉴코드(`M-204`), 에러 문구가 어디에 들어 있는지 한꺼번에 찾아줍니다.',
      scene: '[전체 검색] M-204\n- make_practice.py (8번 줄)\n- menu.csv (3번 줄)\n- judge.py (참고 주석)'
    },
    comment: {
      key: 'Ctrl + /',
      name: '선택 줄 주석 처리 / 해제',
      desc: '테스트할 때 특정 코드 줄을 지우지 않고 잠시 실행만 꺼두고 싶을 때 `#` 또는 `//` 주석을 한 번에 붙였다 뗍니다.',
      scene: '# 임시로 이메일 초안 줄만 꺼두고 테스트:\n# reply.Save()\nprint("테스트 완료")'
    },
    save: {
      key: 'Ctrl + S',
      name: '파일 저장 (실행 전 습관!)',
      desc: 'VS Code 탭 이름 옆에 하얀 동그라미(●)가 떠 있다면 아직 저장되지 않은 상태입니다. 파이썬 실행 전 반드시 `Ctrl + S`를 누르세요!',
      scene: 'judge.py ●  (수정됨 · 미저장)\n   -- [Ctrl + S] -->\njudge.py    (저장 완료 · 이제 터미널에서 실행!)'
    }
  };

  W.registerUnit('3-1', {
    analogy: {
      tag: '3-1 역할 비유 · 메모장이 "빈 연습장"이라면, VS Code는 폴더·터미널·오류 표시·확장 공구가 한 책상에 놓인 "스마트 작업대"',
      text: 'VS Code는 처음엔 버튼이 많아 보이지만 실제로는 [① 왼쪽 파일 탐색기 ② 가운데 코드 편집기 ③ 아래 터미널 ④ 확장 마켓] 4구역과 `Ctrl + Shift + P` 단축키 하나만 익히면 충분합니다.'
    },
    videos: [
      { id: 'vesxpfOAOCw', title: 'VS Code 설치와 실행, 기본 사용방법, 익스텐션(확장 프로그램) 설치', ch: '프로그래머 김플 스튜디오 · 13분' },
      { id: '2mBbZG9vVtE', title: '코딩 필수 프로그램! 만능 코드 에디터 Visual Studio Code의 모든 것 (0:27 ~ 7:57)', ch: '파인데브 FINEDEV · 11분' },
      { id: 'EVxCdenPbFs', title: '비쥬얼 스튜디오 코드 필수 단축키 정리 (1:03 ~ 끝)', ch: '드림코딩 · 8분' }
    ],
    popups: [
      { step: '구역 1 · 왼쪽 사이드바', title: '파일 탐색기 · 전체 검색 · Git · 확장 마켓', desc: '항상 개별 파일 1개만 열지 말고 <strong>[파일 → 폴더 열기]로 프로젝트 폴더 전체를 여는 것</strong>이 첫 습관입니다. 그러면 터미널과 상대 경로가 자동으로 그 폴더에 맞춰집니다.', ex: '실수 방지: 개별 `.py` 파일만 열면 `raw_data` 폴더를 못 찾아 `FileNotFoundError`가 나기 쉽습니다!' },
      { step: '구역 2 · 가운데 편집기', title: '색상 강조 · 자동 완성 · 미저장 표시(●)', desc: '코드 문법 오류에 빨간 밑줄을 그어 주고, 탭 이름 옆 하얀 점(●)으로 저장 여부를 알려줍니다. 실행 전 항상 `Ctrl + S`를 누르세요.', ex: '자동 저장 팁: [파일 → 자동 저장]을 켜두면 저장을 깜박해 예전 코드가 돌아가는 실수를 줄일 수 있습니다.' },
      { step: '구역 3 · 아래 패널', title: '내장 터미널(`Ctrl + ` `) & 문제(Problems) 탭', desc: '외부 검은 창을 따로 열지 않고 코드 바로 아래에서 `python judge.py`를 실행하고, `Problems` 탭에서 문법 오류 0건인지 확인합니다.', ex: '7장 직결: 7-1 실습의 모든 `pip install`과 `python` 실행을 바로 이 아래쪽 터미널에서 합니다.' },
      { step: '구역 4 · 확장 프로그램 (처음엔 3개만!)', title: 'Korean Language Pack · Python · Rainbow CSV', desc: '확장을 한꺼번에 20개 깔면 느려지고 헷갈립니다. 처음에는 <strong>① 한글 메뉴 ② Python(Microsoft) ③ Rainbow CSV</strong> 딱 3개만 설치하세요! (전체 12종 목록은 5-3 참고)', ex: '보안 3확인: 확장 설치 전 ① 공식 제작사 ② 최근 업데이트 ③ 회사 허용 여부를 확인하세요.' }
    ],
    tools: [
      mkTool('전 세계 표준 무료 코드 편집기', 'Visual Studio Code (VS Code)', ['입문 1순위', '완전 무료', '윈도우 실행 가능'],
        '7장 파이썬 자동화와 6장 웹앱 제작의 기본 작업실입니다. 가볍고 확장이 풍부해 초보자부터 전문가까지 표준으로 씁니다.',
        '파이썬 실습(7-1)과 HTML 웹앱(6장)을 한 곳에서 깔끔하게 편집·실행할 때',
        'code.visualstudio.com 설치 후 [파일 → 폴더 열기]로 새 연습 폴더를 열고, 아래 "처음 확장 3개"만 먼저 설치하세요.',
        '기억이 안 나는 기능은 무조건 `Ctrl + Shift + P`(명령 팔레트)를 눌러 한국어로 검색하면 됩니다.'),
      mkTool('처음 설치할 필수 확장 3종 (5-3 연계)', 'Korean Language Pack / Python (Microsoft) / Rainbow CSV', ['먼저 3개만', '완전 무료', '윈도우 실행 가능'],
        '① 한글 메뉴 전환 ② 파이썬 실행·가상환경(`.venv`) 자동 선택 ③ CSV 엑셀 열을 색깔로 구분(7-1 필수) — 이 3개만 깔아도 7장 실습 준비가 끝납니다.',
        'VS Code를 방금 설치하고 무엇부터 깔아야 할지 고민될 때',
        '왼쪽 블록 아이콘(`Ctrl + Shift + X`)에서 제작사가 `Microsoft`(한글·Python)인지 확인한 뒤 설치하세요.',
        '이름만 비슷한 가짜 확장이 있을 수 있으므로 항상 제작사와 다운로드 수를 확인하세요. (추가 9종은 5-3 참고)'),
      mkTool('AI 기능이 내장된 VS Code 기반 IDE', 'Cursor / Devin Desktop(구 Windsurf)', ['AI IDE 추천', '무료 플랜', '윈도우 실행 가능'],
        'VS Code와 화면·단축키가 거의 같으면서 AI 채팅과 다중 파일 수정(Diff)이 내장된 차세대 편집기입니다. (※ Windsurf는 2026-06 **Devin Desktop**으로 명칭 변경)',
        'VS Code 기본기에 익숙해진 뒤 비기밀 프로젝트에서 AI 코딩 속도를 높이고 싶을 때',
        'VS Code 설정과 확장을 그대로 가져올 수 있어 옮겨 타기 쉽습니다. 기밀 폴더는 로컬 Cline + Ollama를 쓰세요.',
        '단축키와 가상환경 개념은 VS Code와 동일하므로 먼저 3-1~3-3 기초를 익혀 두면 어디서나 통합니다.', 'mix'),
      mkTool('로컬 기밀 코딩 확장', 'Cline (VS Code 오픈소스 + 로컬 Ollama)', ['1급 기밀 코딩', '오픈소스 무료', '윈도우 실행 가능'],
        'VS Code 안에서 내 PC의 Ollama 로컬 모델을 연결해 회사 코드가 외부로 나가지 않게 설명·수정을 보조받습니다.',
        '사내 기밀 스크립트나 업무 자동화 코드를 외부 AI로 보내지 않고 VS Code에서 도움받을 때',
        '4-5에서 Ollama(`OLLAMA_NO_CLOUD=1`)를 세팅한 뒤 VS Code Cline 확장에 로컬 주소를 연결하세요.',
        '자동 승인(Auto-approve)을 켜지 말고 변경 줄을 눈으로 확인한 뒤 수락하세요.'),
      mkTool('유료 · 대표 AI 코딩 IDE 플랜', 'Cursor Pro / Devin Desktop Pro', ['확장 후보', '월 구독', '외부 통신'],
        '비기밀 코딩 작업량이 많을 때 상위 모델과 빠른 자동 완성 한도를 제공하는 상용 플랜입니다.',
        '개인 무료 한도를 넘어 매일 웹앱이나 자동화 프로젝트를 개발할 때',
        '기밀 폴더에서는 회사 보안 규정과 승인 여부를 먼저 확인하세요.', 'paid')
    ],
    initialState: { key: 'palette' },
    handlers: {
      setKey: function (s, wiki, k) { s.key = k; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('3-1');
      var cur = VSC_KEYS_5_1[s.key] || VSC_KEYS_5_1.palette;
      return buildUnitPage(u, wiki, {
        headline: 'VS Code는 메뉴를 다 외우는 게 아니라<br/>"폴더 열기 · 처음 확장 3개 · `Ctrl + Shift + P`"만 알면 바로 시작합니다.',
        sub: '7장 파이썬 실습과 6장 웹앱 제작의 기본 작업대입니다. 화면 4구역의 역할, 초보자가 자주 겪는 미저장(●) 실수, 그리고 꼭 필요한 6가지 단축키를 익힙니다.',
        heroRows: [
          { k: '가장 중요한 첫 습관 = [폴더 열기]', v: '파일 1개만 열지 말고 항상 <strong>[파일 → 폴더 열기]로 작업 폴더 통째로 여세요.</strong> 그래야 내장 터미널과 <code>raw_data/</code> 경로가 자동으로 맞습니다.' },
          { k: '처음 설치할 확장 딱 3개 (5-3 연계)', v: '① <strong>Korean Language Pack</strong>(한글) ② <strong>Python(Microsoft)</strong>(실행·가상환경) ③ <strong>Rainbow CSV</strong>(7-1 열 색 구분) — 먼저 이 3개만 설치하세요!' },
          { k: '만능 치트키 = `Ctrl + Shift + P`', v: '메뉴 위치를 까먹었어도 명령 팔레트를 열어 "인터프리터", "줄바꿈", "테마"를 치면 모든 기능이 바로 나옵니다.' }
        ],
        terms: ['터미널', '가상환경', 'Git', '코드'],
        diagTitle: 'VS Code 작업대 4구역과 필수 실행 흐름',
        diagSub: '왼쪽에서 폴더를 열고, 가운데서 코드를 고쳐 저장(`Ctrl+S`)한 뒤, 아래 터미널에서 실행합니다.',
        svgNodes: [
          { top: '왼쪽 사이드바', mono: '파일 · 검색 · Git · 확장', title: '1. 폴더 탐색기', sub: '항상 [폴더 열기] 시작' },
          { top: '가운데 편집기', mono: 'Ctrl+S (● 미저장 확인)', title: '2. 코드 작성창', sub: '빨간 밑줄 즉시 확인' },
          { top: '아래쪽 패널', mono: 'Ctrl + ` (백틱)', title: '3. 내장 터미널', sub: 'python · pip 바로 실행', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '필수 공구함', mono: '한글 · Python · CSV', title: '4. 먼저 확장 3개', sub: '제작사·안전 확인 필수' }
        ],
        cmpTitle: '메모장 vs VS Code vs AI IDE (Cursor · Devin Desktop) 비교',
        cmpHead: ['도구', '특징', '언제 선택하나요?'],
        cmpRows: [
          ['윈도우 메모장', '단순 글자 편집만 가능 (오류 표시·터미널 없음)', '간단한 `.txt` 메모나 `SKILL.md` 내용 빠르게 읽어 볼 때'],
          ['VS Code (기본 무료)', '폴더·터미널·오류 밑줄·가상환경·확장 완벽 지원', '<strong>입문 1순위</strong> · 7장 파이썬·6장 HTML 학습 표준'],
          ['Cursor / Devin Desktop(구 Windsurf)', 'VS Code 화면 + AI 채팅·다중 수정 기본 내장', 'VS Code에 익숙해진 뒤 비기밀 AI 코딩 속도를 높일 때']
        ],
        qas: [
          ['Q. 코드를 분명히 고쳤는데 실행하면 계속 예전 결과가 나와요!', '편집기 탭 이름 오른쪽에 <strong>하얀 동그라미(●)</strong>가 떠 있는지 보세요! 저장(`Ctrl + S`)을 안 누르고 실행하면 디스크에 저장된 예전 파일이 돌아갑니다. [파일 → 자동 저장]을 켜두면 실수를 예방할 수 있습니다.'],
          ['Q. VS Code와 Cursor, Devin Desktop(구 Windsurf)은 단축키가 다른가요?', '<strong>거의 똑같습니다!</strong> Cursor와 Devin Desktop 모두 VS Code를 기반으로 만들어져서 `Ctrl + Shift + P`, `Ctrl + ` `, `Ctrl + P`, `Ctrl + /` 같은 핵심 단축키와 확장 생태계를 그대로 쓸 수 있습니다.']
        ],
        labDesc: '교육용 단축키 체험기입니다. 실무에서 매일 쓰는 VS Code 핵심 단축키 6개를 눌러 어떤 화면이 열리고 언제 쓰는지 확인해 보세요.',
        summary: [
          'VS Code를 열면 파일 1개가 아니라 항상 <strong>[파일 → 폴더 열기]</strong>로 연습 폴더 전체를 여세요.',
          '확장 프로그램은 처음부터 많이 깔지 말고 <strong>Korean Language Pack · Python(Microsoft) · Rainbow CSV</strong> 딱 3개부터 시작하세요.',
          '<strong>`Ctrl + Shift + P`(명령 팔레트)</strong>, <strong>`Ctrl + ` `(터미널)</strong>, <strong>`Ctrl + S`(저장)</strong> 3개 단축키만 익혀도 7장 실습이 수월해집니다.'
        ],
        refs: [
          { name: 'Visual Studio Code 공식 문서', url: 'https://code.visualstudio.com/docs' },
          { name: 'VS Code Windows 단축키 치트시트', url: 'https://code.visualstudio.com/shortcuts/keyboard-shortcuts-windows.pdf' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>필수 단축키 6선 클릭 체험</span><span style="color:var(--blue);">SHORTCUTS</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(VSC_KEYS_5_1).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.key === k ? 'active' : '') + '" onclick="wikiAct(\'3-1\',\'setKey\',\'' + k + '\')"><code>' + wiki.esc(VSC_KEYS_5_1[k].key) + '</code></button>';
                }).join('') +
              '</div>' +
              '<div class="tip-box"><strong>' + wiki.esc(cur.name) + '</strong><br/>' + wiki.esc(cur.desc) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>실행 화면 미리보기</span><span style="color:var(--green);">PREVIEW</span></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(cur.scene) + '</pre>' +
              '<div class="tip-box"><strong>5-3 확장 목록 연계:</strong> 처음 3개 확장에 익숙해지면 5-3 단원의 전체 12종 확장표(Live Server, Prettier, Error Lens, Cline 등)를 필요할 때 하나씩 더해 보세요.</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 3-2: 터미널·명령줄(CLI) 두려움 없애기 (B-1 Claude Code 유료 분리 · Antigravity CLI 분리)
  // ===========================================================================
  var CLI_CMDS_5_2 = {
    pwd:   { cmd: 'pwd', desc: '지금 내가 어느 폴더에 서 있는지 현재 경로를 확인합니다. (가장 먼저 치는 안전 명령!)', out: 'Path\n----\nD:\\cafe-practice' },
    ls:    { cmd: 'ls', desc: '현재 폴더 안에 들어 있는 파일과 하위 폴더 목록을 보여 줍니다.', out: 'Mode   Name\n----   ----\nd----  raw_data\n-a---  make_practice.py\n-a---  judge.py' },
    cd:    { cmd: 'cd raw_data   (뒤로 가기는 cd ..)', desc: '다른 폴더로 이동합니다. 폴더 이름 앞 2글자만 치고 Tab 키를 누르면 자동 완성됩니다!', out: 'PS D:\\cafe-practice\\raw_data>' },
    mkdir: { cmd: 'mkdir output', desc: '현재 위치에 새 폴더(`output`)를 만듭니다.', out: '새 폴더 D:\\cafe-practice\\output 생성 완료' },
    clear: { cmd: 'clear  (또는 cls)', desc: '복잡해진 터미널 화면의 글자를 깨끗이 지워 눈을 편하게 합니다. (파일은 지워지지 않음!)', out: '(화면이 깔끔하게 비워졌습니다)\nPS D:\\cafe-practice>' }
  };

  W.registerUnit('3-2', {
    analogy: {
      tag: '3-2 역할 비유 · 마우스로 폴더 아이콘을 더블 클릭하는 대신, 글자 5개로 똑같은 일을 하는 "텍스트 조종실"',
      text: '검은 화면이 무섭게 느껴지지만 터미널은 해커 전용 도구가 아닙니다. 탐색기에서 폴더 열고 파일 실행하는 일을 딱 5개 명령(`pwd · ls · cd · mkdir · clear`)과 생존 키 3개(`Tab · ↑ · Ctrl+C`)로 처리하는 창구입니다.'
    },
    videos: [
      { id: 'JSKXM2KPui4', title: '터미널 명령어 입문 가이드 영상 - Windows 편 (1:54 ~ 16:39)', ch: '딥스푼 · DeepSpoon · 18분' },
      { id: 'uNF7FmYbzoc', title: '검정 화면이 무서웠다면? 터미널 1분 정리', ch: '짐코딩 · 1분' },
      { id: 'gzv9drky9e8', title: '[개념 리뷰] AI 도구에 돈 허투루 안 쓰려면 꼭 알아야 하는 터미널? CLI? (0:36 ~ 4:28)', ch: '편집자P · 5분' }
    ],
    popups: [
      { step: '필수 명령 5개', title: '`pwd` · `ls` · `cd` · `mkdir` · `clear`', desc: '① `pwd`(나 어디 있지?) ② `ls`(여기 뭐 있지?) ③ `cd 폴더`(들어가기, `cd ..`는 위로) ④ `mkdir 이름`(폴더 만들기) ⑤ `clear`(화면 지우기) — 이 5개면 7장 실습에 충분합니다.', ex: '공백 주의: 폴더 이름에 띄어쓰기가 있으면 `cd "my folder"`처럼 큰따옴표로 감싸야 합니다!' },
      { step: '생존 키 3개 (필수!)', title: '`Tab`(자동완성) · `↑`(이전 명령) · `Ctrl + C`(강제 중단)', desc: '긴 파일 이름을 다 치다 오타 내지 말고 앞 2글자 후 <strong>`Tab`</strong>을 누르세요. 방금 친 명령은 <strong>`↑` 화살표</strong>, 무한 반복으로 멈출 때는 <strong>`Ctrl + C`</strong>로 안전하게 중단합니다.', ex: '초보자 함정: 터미널에서 `Ctrl + C`는 복사가 아니라 "실행 중단"입니다! 복사할 땐 드래그 후 우클릭을 쓰세요.' },
      { step: '윈도우 터미널 종류', title: 'PowerShell (기본) vs 명령 프롬프트(cmd)', desc: '최신 윈도우와 VS Code 기본 터미널은 **PowerShell**입니다. 프롬프트 맨 앞에 `PS D:\\...>`가 보이면 PowerShell이며 `pwd`·`ls`·`cd`가 모두 깔끔히 통합니다.', ex: '절대 금지 명령: 인터넷에서 본 `rm -rf`나 `Remove-Item -Recurse -Force` 같은 강제 삭제 명령은 뜻을 모른 채 절대 실행하지 마세요!' },
      { step: 'AI 시대 CLI의 부활', title: 'Ollama · Python · Git · 코딩 CLI 에이전트', desc: '로컬 AI(`ollama run`), 파이썬 자동화(`python run_all.py`), Git 백업, 터미널 AI 코딩 에이전트(Google Antigravity CLI · Claude Code)가 모두 터미널 위에서 동작합니다.', ex: '경로 확인 습관: 명령을 치기 전 항상 프롬프트 앞의 폴더 경로가 내가 원하는 연습 폴더인지 1초만 확인하세요.' }
    ],
    tools: [
      mkTool('윈도우 공식 최신 터미널', 'Windows Terminal (PowerShell · 기본 내장)', ['입문 1순위', '기본 내장', '윈도우 실행 가능'],
        '윈도우 11에 기본 포함되어 있으며 여러 탭으로 PowerShell·cmd·WSL을 깔끔하게 전환할 수 있습니다. (VS Code 안에서는 `Ctrl + ` `로 바로 열림)',
        '7장 파이썬 실습과 4-5 Ollama 실행을 깔끔한 한글 지원 터미널에서 진행할 때',
        'VS Code에서 연습 폴더를 열고 `Ctrl + ` `를 누르면 경로가 자동 맞춰진 PowerShell이 바로 열립니다.',
        '오른쪽 클릭으로 붙여넣기가 되며, 이상한 명령이 끝없이 돌면 `Ctrl + C`를 2~3번 눌러 멈추세요.'),
      mkTool('구글 터미널 AI 에이전트', 'Google Antigravity CLI (구 Gemini CLI 이전)', ['CLI 에이전트', '개인 무료(주간 한도)', '윈도우 실행 가능'],
        '터미널 명령어가 기억나지 않을 때 비기밀 연습 폴더에서 자연어로 질문하고 실행을 도움받을 수 있습니다. (※ 개인용 Gemini CLI는 2026-06 중단 후 Antigravity 제품군 개인 무료 주간 한도로 이전)',
        '비기밀 학습 폴더에서 CLI 명령어 도움이나 코딩 작업을 대화형으로 진행할 때',
        '외부 서버로 전송되므로 회사 기밀 폴더에서는 사용하지 말고, 삭제 명령 제안 시 반드시 확인 후 실행하세요.', 'mix'),
      mkTool('유료 · 대표 터미널 코딩 에이전트', 'Claude Code (유료 구독 또는 API 요금 필요)', ['확장 후보', '유료 구독·API', '윈도우 실행 가능'],
        '터미널 안에서 프로젝트 폴더 전체를 읽고 다중 파일 수정·디버깅·테스트까지 수행하는 Anthropic의 상용 CLI 에이전트입니다. (※ 무료 플랜 아님 · 유료 구독 또는 API 요금 필요)',
        '비기밀 개발 프로젝트에서 터미널 기반으로 높은 품질의 코드 작성·수정을 진행할 때',
        '작업 전 항상 Git 커밋으로 백업을 두고, 기밀 폴더에서는 로컬 모델 도구를 사용하세요.', 'paid')
    ],
    initialState: { key: 'pwd' },
    handlers: {
      setKey: function (s, wiki, k) { s.key = k; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('3-2');
      var cur = CLI_CMDS_5_2[s.key] || CLI_CMDS_5_2.pwd;
      return buildUnitPage(u, wiki, {
        headline: '검은 터미널 화면이 무섭다면 딱 8가지만 기억하세요 —<br/>명령어 5개(`pwd · ls · cd · mkdir · clear`) + 생존 키 3개(`Tab · ↑ · Ctrl+C`).',
        sub: '터미널(CLI)은 마우스 클릭을 짧은 글자로 바꾼 것뿐입니다. 7장 파이썬 실습과 4-5 Ollama 실행에서 실제로 쓰이는 필수 명령과 실수 방지 수칙만 콕 집어 익힙니다.',
        heroRows: [
          { k: '필수 명령어 5개 (이게 전부입니다)', v: '<code>pwd</code>(현재 위치) · <code>ls</code>(파일 목록) · <code>cd 폴더</code>(이동 · <code>cd ..</code> 뒤로) · <code>mkdir 이름</code>(새 폴더) · <code>clear</code>(화면 청소).' },
          { k: '생존 단축키 3개', v: '<strong><code>Tab</code></strong>(파일명 자동완성 · 오타 방지) · <strong><code>↑</code></strong>(방금 친 명령 재소환) · <strong><code>Ctrl + C</code></strong>(무한 실행 강제 중단!).' },
          { k: '가장 안전한 터미널 습관', v: '명령을 치기 전 <strong>현재 폴더 경로(`PS D:\\...`)</strong>를 1초 확인하고, 뜻을 모르는 삭제 명령(<code>rm -rf</code> 등)은 절대 복사해 실행하지 마세요.' }
        ],
        terms: ['터미널', '가상환경', 'Git', '도커'],
        diagTitle: '터미널에서 안전하게 파이썬·도구를 실행하는 4단계 루틴',
        diagSub: '위치 확인 → 파일 확인 → Tab 자동완성 실행 → 이상 시 Ctrl+C 중단 순서만 지키면 안전합니다.',
        svgNodes: [
          { top: '1. 현재 위치 확인', mono: 'pwd / 경로 확인', title: '어디에 서 있나?', sub: '엉뚱한 폴더 실행 방지' },
          { top: '2. 파일 목록 확인', mono: 'ls / cd 폴더명', title: '파일 있나 확인', sub: 'Tab 키로 오타 차단' },
          { top: '3. 프로그램 실행', mono: 'python judge.py', title: '명령어 실행', sub: '↑ 키로 재실행 간편' },
          { top: '4. 비상 브레이크', mono: 'Ctrl + C (중단)', title: '안전 통제', sub: '강제 삭제 명령 주의', col: 'var(--amber)', soft: 'var(--amber-soft)' }
        ],
        cmpTitle: '마우스 탐색기(GUI) vs 터미널(CLI) 1:1 번역표',
        cmpHead: ['내가 하고 싶은 일', '윈도우 탐색기 (마우스)', '터미널 PowerShell (글자)'],
        cmpRows: [
          ['지금 어느 폴더인지 보기', '상단 주소창 눈으로 확인', '<code>pwd</code>'],
          ['폴더 안 파일 목록 보기', '창 안의 아이콘 훑어보기', '<code>ls</code>'],
          ['하위/상위 폴더 이동', '폴더 더블클릭 / 뒤로가기', '<code>cd raw_data</code> / <code>cd ..</code>'],
          ['새 폴더 만들기', '우클릭 → 새로 만들기 → 폴더', '<code>mkdir output</code>']
        ],
        qas: [
          ['Q. 터미널에서 `FileNotFoundError: make_practice.py` 오류가 떠요!', '<strong>99%는 현재 서 있는 폴더 위치가 달라서</strong>입니다! <code>pwd</code>와 <code>ls</code>를 쳐서 지금 위치에 그 파일이 정말 있는지 확인하고, 없다면 <code>cd 폴더경로</code>로 이동하거나 VS Code에서 <strong>[파일 → 폴더 열기]</strong>로 해당 폴더를 다시 여세요.'],
          ['Q. 터미널에서 `Ctrl + C`를 눌렀는데 복사가 안 되고 프로그램이 꺼졌어요!', '터미널에서 <code>Ctrl + C</code>는 <strong>"지금 실행 중인 작업을 강제로 중단(Cancel)"</strong>하는 비상 브레이크 키입니다. 텍스트를 복사할 때는 마우스로 드래그한 뒤 우클릭(또는 `Ctrl + Shift + C`)을 사용하세요.']
        ],
        labDesc: '교육용 PowerShell 연습 창입니다. 왼쪽 명령어 5개를 눌러 카페 연습 폴더(`D:\\cafe-practice`)에서 어떤 결과가 나오는지 부담 없이 확인해 보세요.',
        summary: [
          '터미널은 해커 전용 화면이 아니라 <strong>`pwd · ls · cd · mkdir · clear` 5개 명령</strong>으로 폴더를 다루는 텍스트 조종실입니다.',
          '<strong>`Tab`(자동완성) · `↑`(이전 명령) · `Ctrl + C`(비상 중단)</strong> 생존 키 3개를 꼭 손에 익히세요.',
          '명령 실행 전 현재 경로를 확인하고, 뜻을 모르는 <strong>강제 삭제 명령은 절대 붙여넣지 마세요.</strong>'
        ],
        refs: [
          { name: 'Microsoft Windows Terminal 공식 문서', url: 'https://learn.microsoft.com/ko-kr/windows/terminal/' },
          { name: 'PowerShell 기초 명령 공식 안내', url: 'https://learn.microsoft.com/ko-kr/powershell/scripting/overview' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>필수 명령어 5개 눌러 보기</span><span style="color:var(--blue);">POWERSHELL</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(CLI_CMDS_5_2).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.key === k ? 'active' : '') + '" onclick="wikiAct(\'3-2\',\'setKey\',\'' + k + '\')"><code>' + k + '</code></button>';
                }).join('') +
              '</div>' +
              '<div class="tip-box"><strong>역할:</strong> ' + wiki.esc(cur.desc) + '</div>' +
              '<div class="tip-box" style="border-left:3px solid var(--amber);"><strong>생존 키 3개:</strong> <code>Tab</code>(자동완성) · <code>↑</code>(이전 명령) · <code>Ctrl + C</code>(실행 중단)</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>터미널 실행 결과 시뮬레이션</span><span style="color:var(--green);">OUTPUT</span></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">PS D:\\cafe-practice&gt; ' + wiki.esc(cur.cmd) + '\n\n' + wiki.esc(cur.out) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 3-3: Python 설치와 가상환경(venv) (A-17 py install 3.13 · py -V:3.13, B-1 PyCharm mix)
  // ===========================================================================
  var VENV_OS_5_3 = {
    ps: {
      label: 'Windows PowerShell (VS Code 기본 · 추천)',
      cmd:
        '# 1) 파이썬 3.13 설치 및 확인 (Python install manager 권장)\n' +
        'py install 3.13\n' +
        'py -V:3.13 --version\n\n' +
        '# 2) 내 연습 폴더 안에 독립 공구함(.venv) 만들기\n' +
        'py -V:3.13 -m venv .venv\n\n' +
        '# 3) (최초 1회만 · 빨간 보안 오류가 뜰 때) 현재 사용자 스크립트 실행 허용\n' +
        'Set-ExecutionPolicy -Scope CurrentUser RemoteSigned\n\n' +
        '# 4) 가상환경 켜기 — 성공하면 프롬프트 맨 앞에 (.venv) 표시!\n' +
        '.venv\\Scripts\\Activate.ps1\n\n' +
        '# 5) 이제 패키지 설치 (7-1~7-8 공통)\n' +
        'python -m pip install pandas openpyxl pillow matplotlib',
      note: '프롬프트 맨 앞에 `(.venv)`가 떠 있어야 프로젝트 전용 가상환경에 안전하게 설치됩니다. 끌 때는 `deactivate`를 입력합니다.'
    },
    cmd: {
      label: 'Windows 명령 프롬프트 (cmd)',
      cmd:
        'py install 3.13\n' +
        'py -V:3.13 -m venv .venv\n' +
        '.venv\\Scripts\\activate.bat\n' +
        'python -m pip install pandas openpyxl pillow matplotlib',
      note: 'PowerShell 실행 정책 오류가 사내 정책으로 막혀 있다면 VS Code 터미널 `+` 옆 화살표에서 `Command Prompt(cmd)`를 열어 `.venv\\Scripts\\activate.bat`을 쓰면 바로 켜집니다.'
    },
    mac: {
      label: 'macOS / Linux',
      cmd:
        'python3 --version\n' +
        'python3 -m venv .venv\n' +
        'source .venv/bin/activate\n' +
        'python -m pip install pandas openpyxl pillow matplotlib',
      note: 'macOS에서는 `python` 대신 `python3`로 `.venv`를 만들고 `source .venv/bin/activate`로 활성화합니다.'
    }
  };

  W.registerUnit('3-3', {
    analogy: {
      tag: '3-3 역할 비유 · 프로젝트마다 패키지 버전이 섞이지 않게 따로 담아 두는 "작업별 독립 공구함(`.venv`)"',
      text: '하나의 공구함에 모든 프로젝트 라이브러리를 다 던져 넣으면 A 프로젝트 업데이트 때문에 B 프로젝트가 고장 납니다. 폴더마다 `.venv` 독립 공구함을 만들어 켜고 쓰는 것이 파이썬의 가장 중요한 기본 습관입니다.'
    },
    videos: [
      { id: 'o31RQ5KYlOM', title: '초보자를 위한 파이썬 가상환경(venv) 완벽 가이드: 왜 써야 하고, 어떻게 사용해야 할까? (0:00 ~ 7:32)', ch: '라이프업AI · 13분' },
      { id: '3NGASAWOmfE', title: "파이썬 개발 환경설정, '이것'으로 종결", ch: '원투코딩 OneTwoCoding · 12분' }
    ],
    popups: [
      { step: '1단계 · 안정 버전 설치 (A-17)', title: 'Python install manager + `py install 3.13`', desc: '너무 최신 베타/신규 버전을 깔면 일부 데이터 패키지(`pandas` 등)의 사전 빌드 파일이 없어 설치 오류가 날 수 있습니다. 공식 Python install manager에서 <strong>`py install 3.13`</strong>처럼 안정 버전을 지정해 설치하는 것이 안전합니다.', ex: '예전 exe 설치기 참고: 기존 개별 `.exe` 설치 파일을 쓸 때만 첫 화면 아래 `Add python.exe to PATH`를 체크하세요.' },
      { step: '2단계 · 독립 공구함 만들기', title: '`py -V:3.13 -m venv .venv`', desc: '연습 폴더 안에 `.venv`라는 숨김 폴더를 하나 만듭니다. 이 안에 설치하는 `pandas`, `openpyxl`, `mcp`는 오직 이 프로젝트 안에서만 동작해 다른 프로젝트와 절대 충돌하지 않습니다.', ex: 'Git 주의: `.venv` 폴더는 용량이 크고 내 PC 경로에 묶여 있으므로 `.gitignore`에 넣어 GitHub에 올리지 마세요!' },
      { step: '3단계 · 활성화 & `(.venv)` 확인', title: '`.venv\\Scripts\\Activate.ps1` → `(.venv)` 확인!', desc: '가상환경을 만들기만 하고 켜지 않으면 전역 PC에 패키지가 깔립니다. 반드시 활성화 명령을 실행해 터미널 맨 앞에 <strong>`(.venv)`</strong> 표시가 뜬 것을 확인한 뒤 `pip install`을 실행하세요.', ex: '빨간 오류 해결: PowerShell에서 "스크립트를 실행할 수 없으므로..."가 뜨면 `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` 1회 실행 또는 `cmd` 터미널을 쓰세요!' },
      { step: '4단계 · VS Code 인터프리터 연결', title: '`Ctrl + Shift + P` → `Python: Select Interpreter`', desc: 'VS Code 편집기에서 `pandas`에 노란 밑줄이 뜬다면 편집기가 전역 파이썬을 보고 있기 때문입니다. 명령 팔레트에서 현재 폴더의 `.venv`를 골라 주면 즉시 해결됩니다.', ex: '고장 나면?: `.venv`가 꼬였을 때는 `.venv` 폴더만 지우고 `requirements.txt`(3-6)로 1분 만에 다시 만들면 끝!' }
    ],
    tools: [
      mkTool('파이썬 공식 설치 · 기본 가상환경', 'Python install manager + 기본 내장 `venv`', ['입문 1순위', '오픈소스 무료', '윈도우 실행 가능'],
        '추가 도구 없이 파이썬에 기본 내장된 표준 가상환경입니다. `py install 3.13`과 `py -V:3.13 -m venv .venv` 명령으로 깔끔하게 환경을 분리합니다.',
        '7-1 엑셀 자동화와 5-4 내 MCP 서버 실습용 파이썬 환경을 처음 세팅할 때',
        '아래 체험실의 PowerShell 명령 5줄을 순서대로 실행하고 `(.venv)` 표시가 뜨는지 확인하세요.',
        '패키지를 깔 때는 그냥 `pip install`보다 현재 가상환경의 파이썬을 확실히 가리키는 `python -m pip install`이 안전합니다.'),
      mkTool('차세대 초고속 파이썬 패키지·버전 관리자', 'uv (Astral · 오픈소스)', ['실무 인기', '오픈소스 무료', '윈도우 실행 가능'],
        '파이썬 버전 설치, `.venv` 생성, 패키지 설치를 기존 `pip`보다 훨씬 빠르게 한 도구로 처리해 주는 최신 표준 도구입니다.',
        '가상환경과 파이썬 버전을 여러 프로젝트에서 훨씬 빠르고 깔끔하게 관리하고 싶을 때',
        '기본 `venv` 개념을 먼저 익힌 뒤 `uv venv` · `uv pip install`로 넘어가면 원리가 바로 이해됩니다.',
        '사내 보안망 PC에서는 회사 프록시/인증서 설정에 따라 기본 `python -m venv`가 더 호환성이 좋을 수 있습니다.'),
      mkTool('파이썬 전용 통합 개발 환경', '통합 PyCharm (30일 체험 후 기본 기능 무료)', ['무료로 시작 가능', '윈도우 실행 가능'],
        '새 프로젝트를 만들 때 가상환경(`.venv`)을 자동으로 생성·연결해 주어 초보자가 터미널 활성화 실수를 덜 겪습니다. (30일 프로 체험 후에도 핵심 파이썬 기능 계속 무료)',
        '가상환경 자동 생성과 파이썬 전용 디버거가 편리한 IDE를 써 보고 싶을 때',
        '입문은 가벼운 VS Code로 시작하고, 파이썬 프로젝트가 커질 때 통합 PyCharm도 비교해 보세요.', 'mix')
    ],
    initialState: { os: 'ps' },
    handlers: {
      setOs: function (s, wiki, k) { s.os = k; wiki.renderMain(); },
      copyCmd: function (s, wiki) {
        var cur = VENV_OS_5_3[s.os] || VENV_OS_5_3.ps;
        wiki.copyText(cur.cmd, '선택한 OS의 파이썬 가상환경(.venv) 설정 명령이 복사되었습니다.');
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('3-3');
      var cur = VENV_OS_5_3[s.os] || VENV_OS_5_3.ps;
      return buildUnitPage(u, wiki, {
        headline: '파이썬 프로젝트마다 독립 공구함(`.venv`)을 만들어 켜야<br/>패키지 버전 충돌 없이 7장 자동화가 오래 안정적으로 돕니다.',
        sub: '초보자가 가장 많이 막히는 3가지(파이썬 버전 선택 · PowerShell 빨간 실행 정책 오류 · VS Code 인터프리터 선택)를 한 번에 해결합니다.',
        heroRows: [
          { k: '안정 버전 지정 설치 (A-17)', v: '공식 Python install manager에서 <strong><code>py install 3.13</code> → <code>py -V:3.13 -m venv .venv</code></strong>로 버전을 맞추면 패키지 빌드 오류를 크게 줄입니다.' },
          { k: '반드시 확인할 표시 = `(.venv)`', v: '가상환경을 켠 뒤 터미널 맨 앞에 <strong><code>(.venv)</code></strong>가 떠 있어야 합니다. 그 상태에서 <code>python -m pip install ...</code>을 실행하세요.' },
          { k: 'PowerShell 빨간 오류 10초 해결', v: '실행 정책 오류가 뜨면 <code>Set-ExecutionPolicy -Scope CurrentUser RemoteSigned</code>를 1회 실행하거나, VS Code에서 <strong>cmd 터미널</strong>(<code>activate.bat</code>)로 전환하세요.' }
        ],
        terms: ['가상환경', '터미널', '코드', '파이프라인'],
        diagTitle: '파이썬 설치부터 가상환경 활성화 · 패키지 설치까지 4단계',
        diagSub: '프로젝트 폴더 안에서 공구함(`.venv`)을 만들고 켠 뒤 라이브러리를 설치하는 정석 순서입니다.',
        svgNodes: [
          { top: '1. 안정 버전 설치', mono: 'py install 3.13', title: 'Python 설치', sub: 'py --version 확인' },
          { top: '2. 공구함 생성', mono: 'py -V:3.13 -m venv .venv', title: '가상환경 생성', sub: '프로젝트별 독립 격리' },
          { top: '3. 공구함 열기', mono: 'Activate.ps1 → (.venv)', title: '가상환경 활성화', sub: '실행 정책 오류 시 cmd', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '4. 도구 담기', mono: 'python -m pip install', title: '패키지 설치 완료', sub: '7-1 · 5-4 실습 준비' }
        ],
        cmpTitle: '전역 PC 설치 vs 가상환경(`.venv`) 비교',
        cmpHead: ['구분', '전역 PC에 그대로 설치', '프로젝트별 `.venv` 가상환경'],
        cmpRows: [
          ['패키지 버전 충돌', '새 프로젝트 설치 시 옛 자동화가 깨질 위험', '프로젝트마다 독립 격리되어 서로 영향 없음'],
          ['꼬였을 때 복구', 'PC 파이썬 전체를 지우고 재설치해야 함', '`.venv` 폴더만 지우고 1분 만에 재생성'],
          ['팀원·새 PC 복원', '내가 뭘 깔았는지 기억하기 어려움', '`requirements.txt`(3-6)로 똑같이 복원']
        ],
        qas: [
          ['Q. PowerShell에서 `Activate.ps1`을 쳤더니 빨간 글씨로 "스크립트를 실행할 수 없으므로..." 오류가 나요!', '윈도우 PowerShell의 기본 보안 잠금 때문입니다. ① <code>Set-ExecutionPolicy -Scope CurrentUser RemoteSigned</code>를 한 번 입력하고 `Y`를 누르거나, ② 회사 정책으로 막혀 있다면 VS Code 터미널 `+` 옆 화살표에서 <strong>Command Prompt(cmd)</strong>를 열어 <code>.venv\\Scripts\\activate.bat</code>을 치면 바로 켜집니다!'],
          ['Q. `.venv` 폴더를 통째로 복사해서 동료 PC나 GitHub에 올리면 되나요?', '<strong>절대 안 됩니다!</strong> `.venv` 폴더 안에는 내 PC의 절대 경로가 박혀 있어 다른 PC에서는 깨지고 용량도 수백 MB나 됩니다. `.venv`는 `.gitignore`로 빼고, 3-6에서 배우는 <strong>`requirements.txt`</strong> 파일만 공유하세요.']
        ],
        labDesc: '내 PC 운영체제·터미널에 맞는 가상환경 생성 명령을 선택해 복사한 뒤, 빈 연습 폴더에서 `(.venv)` 표시가 뜰 때까지 직접 실행해 보세요.',
        summary: [
          '공식 Python install manager에서 <strong>`py install 3.13` → `py -V:3.13 -m venv .venv`</strong>로 안정 버전 가상환경을 만드세요.',
          '터미널 맨 앞에 <strong>`(.venv)`</strong> 표시가 뜬 것을 확인한 뒤 <code>python -m pip install ...</code>로 패키지를 설치합니다.',
          'PowerShell 보안 오류가 뜨면 <strong>`RemoteSigned` 허용 또는 `cmd` 터미널(`activate.bat`)</strong>을 쓰고, `.venv` 폴더 자체는 Git에 올리지 마세요.'
        ],
        refs: [
          { name: 'Python 공식 venv 문서', url: 'https://docs.python.org/ko/3/library/venv.html' },
          { name: 'Python Windows install manager 안내', url: 'https://docs.python.org/3/using/windows.html' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>내 터미널 환경 선택</span><span style="color:var(--blue);">VENV SETUP</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(VENV_OS_5_3).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.os === k ? 'active' : '') + '" onclick="wikiAct(\'3-3\',\'setOs\',\'' + k + '\')">' + wiki.esc(VENV_OS_5_3[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="tip-box"><strong>확인 포인트:</strong> ' + wiki.esc(cur.note) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>순서대로 실행할 명령어</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'3-3\',\'copyCmd\')">명령어 복사</button></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(cur.cmd) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 3-4: Git 버전 관리와 커밋·브랜치 (P0-13 Git 스냅샷 원리 정정, 5-5 git worktree 연계)
  // ===========================================================================
  var GIT_ACTIONS_5_4 = {
    status: {
      label: '① 상태 확인 (`git status`)',
      cmd: 'git status',
      out: 'On branch main\nChanges not staged for commit:\n  modified:   judge.py\nUntracked files:\n  menu.csv',
      tip: '작업 전후에 가장 자주 치는 안전한 조회 명령입니다. 어떤 파일이 수정되었는지 한눈에 확인합니다.'
    },
    commit: {
      label: '② 스냅샷 저장 (`add` → `commit`)',
      cmd: 'git add judge.py\ngit commit -m "feat: 빈칸과 문자열 형식오류 분리 판정 추가"',
      out: '[main a4c9e12] feat: 빈칸과 문자열 형식오류 분리 판정 추가\n 1 file changed, 14 insertions(+), 2 deletions(-)',
      tip: '커밋은 변경 줄만 따로 저장하는 게 아니라, 이 시점의 전체 폴더 상태를 스냅샷으로 기록합니다(안 바뀐 파일은 이전 스냅샷 참조를 재사용!).'
    },
    branch: {
      label: '③ 안전 실험실 만들기 (`git switch -c`)',
      cmd: 'git switch -c exp/new-chart',
      out: "Switched to a new branch 'exp/new-chart'\n(이제 main 원본은 그대로 둔 채 새 그래프 기능을 마음껏 실험!)",
      tip: '실험이 성공하면 `main`에 합치고(Merge), 망가지면 `git switch main`으로 돌아와 실험 브랜치만 버리면 됩니다.'
    },
    restore: {
      label: '④ 방금 망친 파일 원복 (`git restore`)',
      cmd: 'git restore judge.py',
      out: '(judge.py가 마지막 커밋 시점의 정상 상태로 즉시 복구되었습니다!)',
      tip: 'AI 수정으로 파일이 꼬였을 때 당황하지 말고 마지막 커밋 상태로 1초 만에 되돌리는 구조 버튼입니다.'
    },
    worktree: {
      label: '⑤ 병렬 AI 에이전트용 독립 폴더 (`git worktree`)',
      cmd: 'git worktree add ../cafe-feat-ui -b feat/ui',
      out: "Preparing worktree (new branch 'feat/ui')\nHEAD is now at a4c9e12\n(5-5 멀티 에이전트가 충돌 없이 각자 독립 폴더에서 동시 작업!)",
      tip: '5-5에서 배울 Orca · Agent Orchestrator 같은 병렬 코딩 도구가 충돌을 막기 위해 내부적으로 바로 이 `git worktree`를 사용합니다.'
    }
  };

  W.registerUnit('3-4', {
    analogy: {
      tag: '3-4 역할 비유 · 파일 이름을 `최종_진짜최종_v3.py`로 늘리지 않고, 게임 세이브 포인트처럼 폴더 전체를 사진(스냅샷) 찍어 두는 타임머신',
      text: 'Git은 내 PC 안에서 작동하는 타임머신입니다. AI에게 큰 수정을 시키기 전 커밋(스냅샷) 1개를 찍어 두면, 코드가 망가져도 1초 만에 직전 정상 상태로 돌아올 수 있습니다.'
    },
    videos: [
      { id: 'Fley6IFhlC8', title: 'Git, Github의 개념과 초간단 깃허브 코드 올리기 (0:00 ~ 2:04)', ch: '조코딩 · 7분' },
      { id: 'XFm2qNs30BE', title: '쉽게 설명하는 Git 기초 3. git branch (0:00 ~ 6:49)', ch: '코딩애플 · 7분' }
    ],
    popups: [
      { step: '핵심 원리 (P0-13 정정)', title: '커밋(Commit) = 변경점만 저장 X, "전체 스냅샷"!', desc: 'Git은 수정된 줄(diff)만 이어 붙이는 방식이 아니라 <strong>커밋할 때마다 폴더 전체 상태를 스냅샷(사진)으로 저장</strong>합니다. 이때 안 바뀐 파일은 새로 복사하지 않고 이전 스냅샷 참조를 그대로 재사용해 빠르고 가볍습니다.', ex: '장점: 수십 번 커밋한 뒤에도 어느 과거 시점으로든 즉시 점프해 완벽히 복원할 수 있습니다.' },
      { step: '3개 공간 이해', title: '작업 폴더 → 장바구니(`git add`) → 세이브(`git commit`)', desc: '파일을 고친 뒤 바로 커밋되지 않고, 저장할 파일만 골라 장바구니(Staging Area)에 담고(`git add`) 설명을 적어 확정(`git commit -m "..."`)합니다.', ex: '실수 방지: 장바구니 단계 덕분에 임시 메모나 `.env` 파일이 실수로 커밋에 딸려 들어가는 일을 한 번 더 거를 수 있습니다.' },
      { step: '브랜치 (`git switch -c`)', title: '원본(`main`)을 지키는 평행 우주 실험실', desc: '새 기능을 AI에게 맡길 때 `main`에서 바로 고치지 말고 실험 브랜치(`exp/chart`)를 만들어 작업하면, 실패해도 `main`은 흠집 없이 유지됩니다.', ex: '병렬 확장(5-5): 브랜치마다 별도 폴더를 열어 주는 `git worktree`를 쓰면 여러 코딩 에이전트가 충돌 없이 동시 작업합니다.' },
      { step: 'Git vs GitHub 구분', title: 'Git = 내 PC 프로그램 · GitHub = 인터넷 저장소', desc: '<strong>Git</strong>은 인터넷 없이 내 PC 안에서 버전 이력을 기록하는 도구이고, <strong>GitHub(3-5)</strong>는 그 기록을 온라인 클라우드에 올리고 공유하는 서비스입니다.', ex: '기밀 프로젝트: 회사 기밀 코드는 GitHub(공개/외부 클라우드)에 올리지 않고 내 PC 로컬 Git만으로 안전하게 백업할 수 있습니다!' }
    ],
    tools: [
      mkTool('버전 관리 표준 엔진', 'Git for Windows (`git-scm.com`)', ['필수 1순위', '오픈소스 무료', '윈도우 실행 가능'],
        '내 PC 폴더의 모든 변경 이력을 스냅샷으로 저장하고 1초 만에 과거로 되돌리는 표준 버전 관리 도구입니다. (오프라인 로컬 동작)',
        '바이브 코딩(6장)이나 7장 파이썬 자동화 코드를 안전하게 백업·복구하며 키울 때',
        '설치 후 터미널에 `git config --global user.name "이름"`과 `user.email` 2줄만 1회 등록하면 바로 씁니다.',
        'VS Code 왼쪽의 세 번째 가지 모양 아이콘(Source Control)을 쓰면 명령어를 외우지 않고 클릭으로 커밋·Diff 확인이 됩니다.'),
      mkTool('초보자용 클릭 Git 앱', 'GitHub Desktop / VS Code Source Control', ['입문 추천', '완전 무료', '윈도우 실행 가능'],
        '터미널 명령어 대신 변경된 초록/빨강 줄(Diff)을 눈으로 보며 클릭 2번으로 커밋과 브랜치 전환을 끝냅니다.',
        '터미널 Git 명령이 아직 낯설고 AI가 어느 줄을 바꿨는지 눈으로 꼼꼼히 확인하고 싶을 때',
        'AI 수정 직후 변경된 줄(Diff)에서 내가 시키지 않은 삭제가 없는지 훑어보고 커밋하세요.',
        '로컬 저장소만 만들어 쓰면 GitHub에 올리지 않고 내 PC 안에서만 기밀 코드를 안전하게 버전 관리할 수 있습니다.'),
      mkTool('커밋 그래프 시각화 확장', 'Git Graph (VS Code 확장)', ['시각화 추천', '오픈소스 무료', '윈도우 실행 가능'],
        '브랜치가 어디서 갈라지고 합쳐졌는지 지하철 노선도처럼 한눈에 보여 줍니다.',
        '브랜치와 과거 커밋 시점을 시각적으로 보며 원하는 시점을 찾고 싶을 때',
        'VS Code 확장에서 `Git Graph`를 설치하고 하단 상태바의 `Git Graph` 버튼을 클릭하세요.',
        '여러 실험 브랜치를 오갈 때 현재 어느 브랜치에 있는지 헷갈리지 않게 도와줍니다.')
    ],
    initialState: { act: 'status' },
    handlers: {
      setAct: function (s, wiki, k) { s.act = k; wiki.renderMain(); },
      copyCmd: function (s, wiki) {
        var cur = GIT_ACTIONS_5_4[s.act] || GIT_ACTIONS_5_4.status;
        wiki.copyText(cur.cmd, '선택한 Git 명령어가 복사되었습니다.');
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('3-4');
      var cur = GIT_ACTIONS_5_4[s.act] || GIT_ACTIONS_5_4.status;
      return buildUnitPage(u, wiki, {
        headline: 'Git은 파일 이름을 `최종_v3`로 늘리는 대신<br/>커밋할 때마다 폴더 전체 상태를 "스냅샷"으로 남기는 타임머신입니다.',
        sub: '바이브 코딩과 업무 자동화에서 가장 강력한 안전망이 Git입니다. 스냅샷 원리, 장바구니(`add`)→저장(`commit`), 실험 브랜치, 그리고 5-5 멀티 에이전트용 `git worktree`까지 익힙니다.',
        heroRows: [
          { k: 'Git의 정확한 저장 원리 (P0-13)', v: '커밋할 때마다 변경 줄만 따로 저장하는 게 아니라 <strong>전체 상태를 스냅샷으로 저장</strong>하며, 안 바뀐 파일은 이전 스냅샷을 재사용합니다.' },
          { k: '바이브 코딩 생존 공식', v: 'AI에게 큰 수정을 시키기 직전 <strong><code>git commit</code> 1개</strong> → 꼬이면 미련 없이 <strong><code>git restore</code>로 1초 원복</strong>!' },
          { k: 'Git ≠ GitHub (기밀 프로젝트 핵심)', v: '<strong>Git</strong>은 인터넷 없이 내 PC에서 도는 타임머신입니다. 회사 기밀 폴더는 GitHub에 올리지 말고 <strong>내 PC 로컬 Git만</strong>으로도 완벽히 버전 관리할 수 있습니다.' }
        ],
        terms: ['Git', '커밋', '브랜치', 'git worktree'],
        diagTitle: '파일 수정이 Git 스냅샷(커밋)과 브랜치로 안전하게 기록되는 4단계',
        diagSub: '작업 폴더 → 장바구니(`add`) → 스냅샷 확정(`commit`) → 브랜치 실험 및 원복의 흐름입니다.',
        svgNodes: [
          { top: '작업 폴더', mono: 'judge.py 수정', title: '1. 코드 수정', sub: 'git status로 확인' },
          { top: '장바구니 담기', mono: 'git add (선별)', title: '2. 저장 파일 선별', sub: '.env 등 제외 점검', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '전체 스냅샷 저장', mono: 'git commit -m "..."', title: '3. 세이브 확정', sub: '안 바뀐 파일은 참조' },
          { top: '브랜치 · 원복', mono: 'switch -c / restore', title: '4. 실험 · 1초 복구', sub: 'worktree 병렬 작업' }
        ],
        cmpTitle: '파일 복사 백업 vs Git 로컬 버전 관리 비교',
        cmpHead: ['구분', '`judge_최종_진짜2.py` 복사', 'Git 커밋 · 브랜치'],
        cmpRows: [
          ['변경 이유 추적', '어느 파일에서 뭘 고쳤는지 기억 안 남', '커밋 메시지와 Diff(초록/빨강 줄)로 정확히 기록'],
          ['원복 속도', '옛 파일을 뒤져서 수동 복사', '`git restore` 1줄로 즉시 직전 정상본 복구'],
          ['멀티 에이전트 병렬', '같은 파일을 덮어써 코드 깨짐', '`git worktree`로 브랜치별 독립 폴더 동시 작업(5-5)']
        ],
        qas: [
          ['Q. Git은 커밋할 때마다 파일 전체를 복사해서 하드디스크 용량이 엄청 커지나요?', '<strong>아닙니다!</strong> 개념적으로는 커밋마다 전체 상태를 스냅샷으로 기록하지만, 내부적으로는 <strong>안 바뀐 파일은 새로 저장하지 않고 이전 스냅샷의 참조(링크)만 재사용</strong>하며 압축 보관하므로 용량이 매우 효율적입니다.'],
          ['Q. 회사 기밀 코드를 Git으로 관리하면 외부에 유출되나요?', '<strong>로컬 Git만 쓰면 외부로 한 글자도 나가지 않습니다!</strong> <code>git init</code> · <code>git commit</code>은 내 PC 폴더 안의 숨김 폴더(<code>.git</code>)에만 기록됩니다. 외부 서버(GitHub)로 보내는 <code>git push</code>를 하지 않으면 100% 오프라인으로 안전합니다.']
        ],
        labDesc: '교육용 Git 명령 체험기입니다. 매일 쓰는 핵심 Git 동작 5가지(`status · commit · branch · restore · worktree`)를 눌러 실행 결과와 쓰임새를 확인해 보세요.',
        summary: [
          '<strong>Git 커밋</strong>은 변경 줄만 저장하는 게 아니라 <strong>전체 상태를 스냅샷</strong>으로 기록하며, 안 바뀐 파일은 이전 스냅샷을 재사용합니다.',
          'AI에게 큰 수정을 맡기기 전 항상 커밋 1개를 찍어 두고, 꼬이면 <strong>`git restore`</strong>로 즉시 되돌리세요.',
          '<strong>Git</strong>은 내 PC 오프라인 타임머신이고 <strong>GitHub</strong>는 온라인 클라우드이므로, 회사 기밀은 로컬 Git만으로 안전하게 관리할 수 있습니다.'
        ],
        refs: [
          { name: 'Pro Git 공식 한국어 교과서 (스냅샷 원리)', url: 'https://git-scm.com/book/ko/v2' },
          { name: 'Git Worktree 공식 문서', url: 'https://git-scm.com/docs/git-worktree' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>핵심 Git 명령 5가지 체험</span><span style="color:var(--blue);">GIT BASICS</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(GIT_ACTIONS_5_4).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.act === k ? 'active' : '') + '" onclick="wikiAct(\'3-4\',\'setAct\',\'' + k + '\')">' + wiki.esc(GIT_ACTIONS_5_4[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="tip-box"><strong>실무 포인트:</strong> ' + wiki.esc(cur.tip) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>명령어 &amp; 실행 출력</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'3-4\',\'copyCmd\')">명령어 복사</button></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">$ ' + wiki.esc(cur.cmd) + '\n\n' + wiki.esc(cur.out) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 3-5: GitHub 저장소와 협업(PR) 흐름 (Public 커밋 이력 노출·Private 외부 클라우드 주의)
  // ===========================================================================
  var GH_FLOWS_5_5 = {
    push: {
      label: '① 내 PC 커밋을 GitHub에 올리기 (`push`)',
      cmd: 'git push origin main',
      out: 'Writing objects: 100% (4/4), done.\nTo https://github.com/my-id/cafe-wiki.git\n   3a12b01..a4c9e12  main -> main',
      tip: '공개(Public) 저장소에 `push`하면 이번 코드뿐 아니라 과거 커밋 이력까지 전 세계에 공개됩니다. 올리기 전 `.env`·기밀 파일이 없는지 `git status`로 꼭 확인하세요!'
    },
    pull: {
      label: '② 최신 변경분 내 PC로 내려받기 (`pull`)',
      cmd: 'git pull origin main',
      out: 'Updating a4c9e12..c89f310\nFast-forward\n index.html | 12 ++++++------',
      tip: '집 PC와 다른 PC를 오가며 작업하거나 팀원이 코드를 올렸을 때, 작업을 시작하기 전 가장 먼저 `git pull`을 실행하면 충돌을 예방합니다.'
    },
    pr: {
      label: '③ 검토 후 안전하게 합치기 (Pull Request · PR)',
      cmd: 'git switch -c feat/add-discount\ngit commit -m "feat: 할인 계산기 추가"\ngit push -u origin feat/add-discount\n# -> GitHub 웹에서 [Compare & pull request] 클릭!',
      out: '[PR #12 열림] feat: 할인 계산기 추가\n- 변경 파일: 1개 (+48 / -3)\n- 리뷰어 확인 완료 -> [Merge pull request] 승인!',
      tip: 'PR(Pull Request)은 내 실험 브랜치를 `main`에 바로 덮어쓰지 않고, 변경된 줄(Diff)을 한 번 더 검토·승인한 뒤 안전하게 합치는 협업 표준입니다.'
    },
    clone: {
      label: '④ 공개 오픈소스 내 PC로 복제 (`clone`)',
      cmd: 'git clone https://github.com/owner/repo.git',
      out: "Cloning into 'repo'...\nReceiving objects: 100%, done.",
      tip: 'ZIP 다운로드와 달리 `git clone`으로 받아 오면 나중에 `git pull` 한 줄로 최신 업데이트를 바로 반영할 수 있습니다.'
    }
  };

  W.registerUnit('3-5', {
    analogy: {
      tag: '3-5 역할 비유 · 내 PC 세이브 기록(Git)을 올려 두는 "온라인 코드 도서관(GitHub)"과, 본관 서가에 꽂기 전 검수받는 "반입 신청서(PR)"',
      text: 'GitHub는 내 PC 코드를 클라우드에 백업하고, 6-6 GitHub Pages 무료 웹사이트로 배포하며, 브랜치와 Pull Request(PR)로 안전하게 검토·협업하는 플랫폼입니다.'
    },
    videos: [
      { id: 'Fley6IFhlC8', title: 'Git, Github의 개념과 초간단 깃허브 코드 올리기 (2:04 ~ 6:30)', ch: '조코딩 · 7분' },
      { id: 'HXsKNIz0VRk', title: 'Git과 Github 개념 및 코드 관리 사용 설명서 + VScode에서 사용 방법 (33:29 ~ 끝)', ch: '딥스푼 · DeepSpoon · 40분' },
      { id: 'nCKdihvneS0', title: 'How to create a pull request in 4 min | GitHub for Beginners (영어 영상)', ch: 'GitHub · 4분' }
    ],
    popups: [
      { step: 'Push & Pull', title: '올리기(`git push`) · 내려받기(`git pull`)', desc: '내 PC 로컬 Git에 저장해 둔 커밋을 GitHub 원격 저장소로 동기화하는 명령입니다. 작업 시작 전 `pull`, 작업 완료 후 `push`가 기본 리듬입니다.', ex: '웹 업로드: GitHub 웹 화면의 [Add file → Upload files]나 GitHub Desktop 버튼으로도 똑같이 올릴 수 있습니다.' },
      { step: 'Public vs Private 보안 경계', title: 'Public=과거 커밋까지 전 세계 공개 · Private=외부 클라우드', desc: '<strong>Public(공개)</strong> 저장소는 현재 파일뿐 아니라 실수로 올렸다가 지운 <strong>과거 커밋 기록까지 누구나</strong> 볼 수 있습니다. <strong>Private(비공개)</strong>도 내 PC가 아니라 외부 클라우드 서버이므로 회사 1급 기밀은 사내 전용 Git(GitLab 등)을 써야 합니다.', ex: '필수 확인: 3-7의 `.gitignore`로 `.env`와 기밀 폴더를 처음부터 차단하세요.' },
      { step: 'Pull Request (PR)', title: '본선(`main`) 반영 전 변경 줄(Diff) 최종 검수 관문', desc: '실험 브랜치를 올린 뒤 "이 변경을 `main`에 합쳐도 될까요?"라고 검토를 요청하는 절차입니다. 혼자 작업할 때도 PR을 열어 변경 줄을 훑어보면 실수나 기밀 혼입을 막을 수 있습니다.', ex: '5-8 HITL 연결: 코딩 에이전트가 코드를 고쳤을 때 PR로 띄우고 사람이 Diff를 승인(Merge)하는 것이 안전한 협업 정석입니다.' },
      { step: 'Issue · README · Release', title: '할 일 관리(Issues)와 프로젝트 안내문(`README.md`)', desc: '저장소 대문에 보이는 `README.md`에 설치·실행 방법을 적어 두고, 버그나 아이디어는 `Issues` 탭에 기록하면 몇 달 뒤 다시 열어도 흐름을 바로 떠올릴 수 있습니다.', ex: '6-6 연결: 정적 웹앱을 GitHub에 올리면 Settings → Pages 클릭만으로 무료 HTTPS 사이트가 열립니다.' }
    ],
    tools: [
      mkTool('전 세계 표준 코드 호스팅 · 협업 플랫폼', 'GitHub (무료 계정 · Public/Private 지원)', ['입문 1순위', '무료 플랜', '외부 클라우드'],
        '코드 백업, PR 검토, 이슈 관리, 그리고 6-6 GitHub Pages 무료 정적 웹사이트 배포까지 한 곳에서 제공합니다.',
        '기밀이 없는 개인 학습 프로젝트·웹앱을 백업하고 무료로 배포하거나 오픈소스를 탐구할 때',
        '개인 학습용으로 가입한 뒤 `README.md`와 `.gitignore`를 포함한 첫 연습 저장소를 만들어 보세요.',
        '무료 GitHub Pages는 Public 저장소 기반이라 소스와 과거 커밋까지 공개되므로 API 키·사내 기밀을 절대 올리지 마세요.'),
      mkTool('클릭으로 Push · PR 관리', 'GitHub Desktop', ['초보 강추', '완전 무료', '윈도우 실행 가능'],
        '터미널 인증(토큰) 설정 없이 로그인 한 번으로 Commit → Push → Create Pull Request까지 마우스로 깔끔하게 처리합니다.',
        '터미널에서 GitHub 로그인·푸시 오류가 잦거나 변경 줄을 큰 화면으로 검토하고 싶을 때',
        'desktop.github.com 설치 후 내 연습 폴더를 연결하면 수정한 파일이 자동으로 목록에 뜹니다.',
        'Push 버튼을 누르기 전 변경 파일 목록에 `.env`나 기밀 엑셀이 끼어 있지 않은지 2초만 확인하세요.'),
      mkTool('사내 폐쇄망 자체 구축 Git 서버', 'GitLab CE / Gitea (오픈소스 자체 호스팅)', ['사내 기밀 표준', '오픈소스 무료', '사내 서버'],
        '회사 기밀 소스코드와 자동화 스크립트를 외부 GitHub 대신 회사 내부망 서버에 보관·협업할 때 쓰는 자체 호스팅 Git 플랫폼입니다.',
        '회사 보안 규정상 외부 GitHub 업로드가 금지되어 사내 전용 Git 저장소가 필요할 때',
        '전산팀에 사내 GitLab/Git 서버가 이미 운영 중인지 먼저 문의해 보세요.',
        '로컬 Git 명령어(`add · commit · push · pull`)는 GitHub와 GitLab이 100% 동일합니다.')
    ],
    initialState: { key: 'push' },
    handlers: {
      setKey: function (s, wiki, k) { s.key = k; wiki.renderMain(); },
      copyCmd: function (s, wiki) {
        var cur = GH_FLOWS_5_5[s.key] || GH_FLOWS_5_5.push;
        wiki.copyText(cur.cmd, '선택한 GitHub 협업 명령이 복사되었습니다.');
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('3-5');
      var cur = GH_FLOWS_5_5[s.key] || GH_FLOWS_5_5.push;
      return buildUnitPage(u, wiki, {
        headline: 'GitHub는 내 PC의 Git 기록을 올리는 온라인 도서관이며,<br/>Pull Request(PR)는 본선(`main`) 반영 전 변경 줄을 검수하는 안전 관문입니다.',
        sub: 'Push · Pull · PR 협업 흐름과 함께, Public 저장소의 과거 커밋 공개 위험과 사내 기밀 코드의 보관 원칙을 정확히 정리합니다.',
        heroRows: [
          { k: '기본 동기화 리듬 = Pull → 작업 → Commit → Push', v: '작업을 시작할 때는 <strong><code>git pull</code></strong>로 최신본을 받고, 작업을 마치면 커밋 후 <strong><code>git push</code></strong>로 올립니다.' },
          { k: 'Pull Request(PR) = 변경 줄 검수 관문', v: 'AI나 팀원이 고친 코드를 <code>main</code>에 바로 덮어쓰지 않고, <strong>PR에서 Diff(바뀐 줄)를 눈으로 확인한 뒤 승인(Merge)</strong>합니다.' },
          { k: 'Public vs Private 보안 경계', v: '<strong>Public</strong>은 과거 커밋 이력까지 전 세계에 공개됩니다. <strong>Private</strong>도 외부 클라우드이므로 회사 1급 기밀 코드는 사내 전용 Git(GitLab 등)이나 로컬 Git만 쓰세요.' }
        ],
        terms: ['GitHub', 'Git', '브랜치', '커밋'],
        diagTitle: '내 PC 코드가 GitHub 브랜치와 PR 검수를 거쳐 안전하게 합쳐지는 4단계',
        diagSub: '직접 `main`을 덮어쓰지 않고 브랜치 → PR 검수 → 승인 병합 순서를 거칩니다.',
        svgNodes: [
          { top: '로컬 실험 브랜치', mono: 'feat/add-calc 커밋', title: '1. 로컬 작업 · 커밋', sub: '.env · 기밀 제외 확인' },
          { top: '원격 업로드', mono: 'git push origin', title: '2. GitHub 업로드', sub: 'Public 공개 범위 주의', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '변경 줄 검수', mono: 'Pull Request (Diff)', title: '3. PR 리뷰 관문', sub: '오타·삭제·보안 확인' },
          { top: '본선 안전 병합', mono: 'Merge → Pages 배포', title: '4. main 확정 반영', sub: '6-6 자동 웹 배포 연계' }
        ],
        cmpTitle: '로컬 Git vs GitHub Public vs GitHub Private vs 사내 GitLab 비교',
        cmpHead: ['환경', '접근 범위', '알맞은 프로젝트'],
        cmpRows: [
          ['내 PC 로컬 Git만', '내 컴퓨터 내부만 (외부 전송 0)', '1급 기밀 업무 스크립트 개인 백업'],
          ['GitHub Public (무료)', '현재 코드 + 과거 커밋 전체 전 세계 공개', '공개 학습 백과사전(Pages), 오픈소스 포트폴리오'],
          ['GitHub Private', '허가된 본인·팀원 (※ 외부 클라우드 서버)', '비기밀 개인 프로젝트, Cloudflare Pages 비공개 배포'],
          ['사내 GitLab / Gitea', '회사 내부망 전용 (IT 통제)', '팀 공용 회사 기밀 코드 및 사내 업무 자동화']
        ],
        qas: [
          ['Q. Public 저장소에 API 키나 회사 파일을 실수로 올렸다가 바로 삭제 커밋을 올리면 안전한가요?', '<strong>절대 안전하지 않습니다!</strong> Git은 과거 커밋 스냅샷을 모두 보관하므로 누구나 과거 기록에서 지운 파일과 키를 그대로 볼 수 있습니다. API 키가 올라갔다면 <strong>① 즉시 그 키를 콘솔에서 폐기(Revoke)·재발급</strong>하고, 실제 기밀이 올라갔다면 저장소를 삭제·재생성해야 합니다(3-7 상세).'],
          ['Q. 혼자 공부하는데도 꼭 PR(Pull Request)을 써야 하나요?', '혼자 쓸 때는 `main`에 바로 `push`해도 되지만, 큰 기능을 추가하거나 AI 코딩 에이전트가 여러 파일을 고쳤을 때 PR을 만들어 Diff를 한 번 훑어보면 원치 않는 삭제나 실수를 잡아내는 데 큰 도움이 됩니다.']
        ],
        labDesc: '교육용 GitHub 협업 시뮬레이터입니다. `push`, `pull`, `PR`, `clone` 4가지 핵심 흐름을 눌러 명령어와 실무 주의점을 확인해 보세요.',
        summary: [
          '<strong>Pull(받기) → 작업·Commit → Push(올리기)</strong>가 GitHub 동기화의 기본 리듬입니다.',
          '<strong>Pull Request(PR)</strong>로 변경 줄(Diff)을 검토한 뒤 `main`에 합치면 실수와 코드 훼손을 크게 줄입니다.',
          '<strong>Public 저장소는 과거 커밋까지 전 세계 공개</strong>되며 Private도 외부 클라우드이므로, 사내 1급 기밀은 로컬 Git이나 사내 Git 서버만 쓰세요.'
        ],
        refs: [
          { name: 'GitHub 공식 한국어 시작 가이드', url: 'https://docs.github.com/ko/get-started' },
          { name: 'GitHub Pull Request 공식 안내', url: 'https://docs.github.com/ko/pull-requests' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>GitHub 핵심 협업 흐름 4종</span><span style="color:var(--blue);">GITHUB FLOW</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(GH_FLOWS_5_5).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.key === k ? 'active' : '') + '" onclick="wikiAct(\'3-5\',\'setKey\',\'' + k + '\')">' + wiki.esc(GH_FLOWS_5_5[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="tip-box"><strong>주의 포인트:</strong> ' + wiki.esc(cur.tip) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>명령어 &amp; 결과 예시</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'3-5\',\'copyCmd\')">명령어 복사</button></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">$ ' + wiki.esc(cur.cmd) + '\n\n' + wiki.esc(cur.out) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 3-6: 패키지 관리자(pip · npm) 이해 (A-17 requirements.txt 예시 숫자 · pip freeze 안내)
  // ===========================================================================
  var PKG_RECIPES_5_6 = {
    ch7: {
      label: '① 7장 실습 필수 패키지 설치 (`pip`)',
      cmd: '# 반드시 (.venv) 가상환경이 켜진 상태에서 실행!\npython -m pip install pandas openpyxl pillow matplotlib',
      note: '7-1(엑셀·차트), 7-4(그림 비교), 7-5(로그), 7-8(통합 `run_all.py`)까지 한 번에 준비됩니다.'
    },
    freeze: {
      label: '② 내 PC 패키지 명세서 저장 · 새 PC 복원 (`pip freeze`)',
      cmd:
        '# [내 PC에서] 현재 설치된 정확한 버전 목록 저장하기\n' +
        'pip freeze > requirements.txt\n\n' +
        '# [예시 requirements.txt 내용 — 숫자는 예시이며, 내 PC에서 위 명령으로 생성!]\n' +
        '# pandas==2.x.x\n' +
        '# openpyxl==3.x.x\n' +
        '# pillow==11.x.x\n\n' +
        '# [동료 PC · 새 PC에서] 똑같은 환경 한 번에 복원하기\n' +
        'python -m pip install -r requirements.txt',
      note: 'A-17 주의: 인터넷 블로그의 옛 버전 숫자(`pandas==2.2.3` 등)를 최신 파이썬에 그대로 고정해 쓰면 빌드 오류가 날 수 있습니다. 내 PC에서 먼저 설치해 동작을 확인한 뒤 `pip freeze > requirements.txt`로 명세서를 만드세요!'
    },
    mcp: {
      label: '③ 5-4 나만의 MCP 서버 SDK 설치 (`pip`)',
      cmd: 'python -m pip install "mcp>=2"',
      note: '5-4에서 나만의 읽기 전용 카페 메뉴 커넥터(`my_menu_server.py`)를 실행할 때 필요한 공식 SDK입니다.'
    },
    npx: {
      label: '④ Node.js 도구 설치 없이 1회 실행 (`npx`)',
      cmd: '# Node.js LTS 설치 후 사용 가능 (5-4 MCP Inspector · 5-3 스킬 목록 확인)\nnpx @modelcontextprotocol/inspector\nnpx skills add anthropics/skills --list',
      note: '`npm install`이 영구 설치라면, `npx`는 필요할 때만 최신 도구를 내려받아 1회 실행하는 편리한 명령입니다. 출처가 검증된 공식 패키지명인지 오타(타이포스쿼팅)를 꼭 확인하세요!'
    }
  };

  W.registerUnit('3-6', {
    analogy: {
      tag: '3-6 역할 비유 · 스마트폰의 "앱스토어(pip · npm)"와, 새 폰으로 옮길 때 앱 목록만 적어 두는 "설치 명세서(`requirements.txt`)"',
      text: '엑셀 읽기, 그래프 그리기, PDF 파싱 기능을 처음부터 직접 코딩하지 않습니다. 전 세계 개발자가 만들어 둔 검증된 부품(패키지)을 `pip`(파이썬)와 `npm`/`npx`(자바스크립트)로 한 줄에 받아와 조립합니다.'
    },
    videos: [
      { id: 'o31RQ5KYlOM', title: '초보자를 위한 파이썬 가상환경(venv) 완벽 가이드 — 패키지 설치와 requirements.txt (7:32 ~ 12:50)', ch: '라이프업AI · 13분' },
      { id: 'zJoqLKnq7oM', title: '파이썬의 패키지 매니저 pip 사용법 (0:34 ~ 9:04)', ch: '달레의 코드 · 10분' }
    ],
    popups: [
      { step: 'Python · `pip`', title: '파이썬 공식 패키지 관리자 (PyPI 저장소)', desc: '엑셀(`pandas` · `openpyxl`), 이미지(`pillow`), 그래프(`matplotlib`), MCP(`mcp`) 같은 파이썬 라이브러리를 설치합니다. 항상 `(.venv)`를 켠 뒤 `python -m pip install`로 설치하세요.', ex: '버전 확인: `pip list`를 치면 현재 가상환경에 어떤 부품들이 깔려 있는지 한눈에 보입니다.' },
      { step: '명세서 · `requirements.txt`', title: '내 PC에서 `pip freeze > requirements.txt`로 생성! (A-17)', desc: '옛날 블로그에 적힌 고정 버전 숫자를 최신 파이썬에 그대로 복사하면 설치 오류가 날 수 있습니다. <strong>숫자는 예시일 뿐이며, 내 PC에서 정상 동작을 확인한 뒤 `pip freeze > requirements.txt`로 명세서를 만들어</strong> 새 PC에서 `pip install -r requirements.txt`로 복원하세요.', ex: '이사 비유: 무거운 공구함(`.venv`) 통째로 들고 가지 않고, 부품 목록표 1장만 가져가 새 PC에서 다시 받는 방식입니다.' },
      { step: 'JavaScript · `npm` & `npx`', title: 'Node.js 패키지 설치(`npm`) vs 1회 실행(`npx`)', desc: 'React 앱(6-3)과 많은 로컬 MCP 예제 서버(`@modelcontextprotocol/server-filesystem`)는 Node.js의 `npm`/`npx`로 실행합니다. 설치 명세서 파일은 `package.json`입니다.', ex: '설치 기준: `nodejs.org`에서 최신 실험판 대신 안정적인 **LTS** 버전을 설치하세요.' },
      { step: '패키지 보안 수칙 (오타 주의!)', title: '타이포스쿼팅(비슷한 이름 악성 패키지) 차단', desc: '`pandas`를 `pandass`처럼 1글자 오타 내어 설치하면 해커가 올려 둔 악성 패키지가 깔릴 수 있습니다. 설치 전 철자와 공식 문서 명령어를 반드시 확인하고, 회사 PC에서는 보안 정책을 지키세요.', ex: '사내 프록시 오류: 회사망에서 `SSL: CERTIFICATE_VERIFY_FAILED`가 뜨면 IT팀에 사내 루트 인증서 등록 방법을 문의하세요.' }
    ],
    tools: [
      mkTool('파이썬 표준 패키지 관리자', 'pip (파이썬 기본 내장 · PyPI)', ['입문 1순위', '오픈소스 무료', '윈도우 실행 가능'],
        '7장 파이썬 실습과 5-4 내 MCP 서버에 필요한 모든 라이브러리를 설치·관리합니다.',
        '가상환경(`.venv`)에 `pandas`, `openpyxl`, `pillow`, `matplotlib`, `mcp`를 설치하고 명세서를 남길 때',
        '항상 `(.venv)`가 켜져 있는지 확인한 뒤 `python -m pip install 패키지명`을 사용하세요.',
        '오류가 날 때는 `python -m pip install --upgrade pip`로 pip 자체를 먼저 최신화해 보면 해결되는 경우가 많습니다.'),
      mkTool('JavaScript · MCP 실행 기반', 'Node.js LTS (`npm` + `npx`)', ['필수 런타임', '오픈소스 무료', '윈도우 실행 가능'],
        '6-3 React/Vite 프로젝트와 5-4 Filesystem MCP·MCP Inspector 실행(`npx`)에 반드시 필요한 자바스크립트 런타임입니다.',
        '`npx` 명령어를 실행해야 하거나 웹 프레임워크(Vite/React) 프로젝트를 시작할 때',
        'nodejs.org에서 **LTS** 버전을 설치한 뒤 터미널에 `node -v`와 `npm -v`가 출력되는지 확인하세요.',
        '`node_modules` 폴더 역시 `.venv`와 마찬가지로 용량이 매우 크므로 `.gitignore`에 넣어 Git에 올리지 마세요.'),
      mkTool('초고속 차세대 파이썬 패키지 관리자', 'uv (`docs.astral.sh/uv`)', ['고속 대안', '오픈소스 무료', '윈도우 실행 가능'],
        'Rust로 만들어져 `pip`보다 훨씬 빠르게 가상환경 생성과 의존성 해결을 처리해 줍니다.',
        '패키지가 많은 AI·데이터 프로젝트에서 설치 시간을 대폭 줄이고 싶을 때',
        '기본 `pip`와 `requirements.txt` 원리를 익힌 뒤 `uv pip install`로 자연스럽게 확장해 보세요.',
        '기본 `pip` 명령과 호환되는 인터페이스를 제공해 학습 부담이 적습니다.')
    ],
    initialState: { key: 'ch7' },
    handlers: {
      setKey: function (s, wiki, k) { s.key = k; wiki.renderMain(); },
      copyCmd: function (s, wiki) {
        var cur = PKG_RECIPES_5_6[s.key] || PKG_RECIPES_5_6.ch7;
        wiki.copyText(cur.cmd, '선택한 패키지 설치/복원 명령이 복사되었습니다.');
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('3-6');
      var cur = PKG_RECIPES_5_6[s.key] || PKG_RECIPES_5_6.ch7;
      return buildUnitPage(u, wiki, {
        headline: '`pip`(파이썬)와 `npm · npx`(자바스크립트)는 검증된 코드 부품을<br/>한 줄로 받아오는 "개발자용 앱스토어"입니다.',
        sub: '7장 실습 패키지 설치부터 내 PC 환경을 그대로 복원하는 `pip freeze > requirements.txt`, 그리고 오타로 인한 악성 패키지(타이포스쿼팅) 예방까지 익힙니다.',
        heroRows: [
          { k: 'Python = `pip` · Node.js = `npm / npx`', v: '파이썬 부품(엑셀·차트·MCP SDK)은 <strong><code>python -m pip install</code></strong>, 자바스크립트 부품과 MCP 예제 도구는 <strong><code>npm / npx</code></strong>로 받습니다.' },
          { k: '버전 고정 오해 바로잡기 (A-17)', v: '<code>requirements.txt</code> 안의 버전 숫자는 예시일 뿐입니다. 옛 숫자를 복사하지 말고 <strong>내 PC에서 정상 실행 후 <code>pip freeze &gt; requirements.txt</code>로 직접 생성</strong>하세요.' },
          { k: '패키지 설치 보안 2원칙', v: '① 패키지 이름 <strong>철자 오타(타이포스쿼팅)</strong> 2번 확인 ② 무거운 <code>.venv</code>와 <code>node_modules</code>는 Git에 올리지 말고 <code>requirements.txt</code>·<code>package.json</code>만 공유!' }
        ],
        terms: ['가상환경', '터미널', 'MCP', 'Git'],
        diagTitle: '검증된 오픈소스 패키지를 안전하게 설치하고 다른 PC에 복원하는 4단계',
        diagSub: '가상환경 확인 → 공식 철자 확인 후 설치 → 명세서 추출 → 새 PC 원클릭 복원 순서입니다.',
        svgNodes: [
          { top: '1. 공구함 확인', mono: '(.venv) 활성화 상태', title: '가상환경 체크', sub: '전역 PC 오염 방지' },
          { top: '2. 철자 검증 설치', mono: 'python -m pip install', title: '패키지 설치', sub: '오타·악성 패키지 주의', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '3. 명세서 생성', mono: 'pip freeze > req.txt', title: '목록 파일 저장', sub: '내 PC 기준으로 기록' },
          { top: '4. 새 PC 복원', mono: 'pip install -r req.txt', title: '동일 환경 재현', sub: '동료·서버 빠른 세팅' }
        ],
        cmpTitle: 'Python (`pip`) vs JavaScript (`npm` / `npx`) 핵심 비교',
        cmpHead: ['구분', 'Python (`pip`)', 'JavaScript (`npm` / `npx`)'],
        cmpRows: [
          ['패키지 창고', 'PyPI (`pypi.org`)', 'npm Registry (`npmjs.com`)'],
          ['설치 명세서 파일', '`requirements.txt` (또는 `pyproject.toml`)', '`package.json`'],
          ['Git 제외 대상 폴더', '`.venv/` (가상환경 폴더)', '`node_modules/` (설치 모듈 폴더)'],
          ['주요 활용처', '7장 엑셀·차트·그림·로그·내 MCP 서버', '6-3 React/Vite, 5-4 Filesystem MCP · Inspector']
        ],
        qas: [
          ['Q. `pip install pandas`를 쳤는데 `ModuleNotFoundError`가 계속 떠요!', '<strong>터미널과 VS Code가 서로 다른 파이썬을 쓰고 있기 때문</strong>입니다! ① 터미널 맨 앞에 `(.venv)`가 떠 있는지 확인하고 <code>python -m pip install pandas</code>로 설치한 뒤 ② VS Code에서 `Ctrl + Shift + P` → `Python: Select Interpreter`에서 같은 `.venv`를 선택하세요.'],
          ['Q. `npm`과 `npx`는 무엇이 다른가요?', '<code>npm install</code>은 내 프로젝트나 PC에 패키지를 내려받아 계속 보관하는 명령이고, <code>npx</code>는 <code>@modelcontextprotocol/inspector</code>처럼 가끔 쓰는 도구를 굳이 영구 설치하지 않고 <strong>필요한 순간에만 1회 실행</strong>하는 명령입니다.']
        ],
        labDesc: '실무에서 바로 쓰는 패키지 설치 · `pip freeze` 명세서 추출 · `npx` 실행 명령어 4종을 골라 복사해 보세요.',
        summary: [
          '파이썬 패키지는 <strong>`(.venv)` 안에서 `python -m pip install`</strong>로, 자바스크립트 도구는 <strong>`npm / npx`</strong>로 설치·실행합니다.',
          '<code>requirements.txt</code>의 숫자는 예시이며, 내 PC에서 동작 확인 후 <strong><code>pip freeze &gt; requirements.txt</code></strong>로 만들어 다른 PC에 복원하세요.',
          '설치 전 <strong>패키지 이름 오타(타이포스쿼팅)</strong>를 확인하고, <code>.venv</code>와 <code>node_modules</code>는 절대 Git에 올리지 마세요.'
        ],
        refs: [
          { name: 'Python pip 공식 사용자 가이드', url: 'https://pip.pypa.io/en/stable/' },
          { name: 'Node.js 공식 다운로드 (LTS)', url: 'https://nodejs.org/' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>실전 패키지 명령 4종 선택</span><span style="color:var(--blue);">PIP &amp; NPX</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(PKG_RECIPES_5_6).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.key === k ? 'active' : '') + '" onclick="wikiAct(\'3-6\',\'setKey\',\'' + k + '\')">' + wiki.esc(PKG_RECIPES_5_6[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="tip-box"><strong>활용 포인트:</strong> ' + wiki.esc(cur.note) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>복사해서 실행할 명령어</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'3-6\',\'copyCmd\')">명령어 복사</button></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(cur.cmd) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 3-7: 환경변수(.env)와 API 키 보안 (발급 직후 1회 표시·만료일·요금 곱셈 공식·예산 상한 보강)
  // ===========================================================================
  function buildEnvPack5_7(s) {
    if (s.tab === 'env') {
      return '# [.env] — 절대로 GitHub·블로그·캡처·단톡방에 공유 금지!\n' +
        (s.useAiKey ? 'OPENROUTER_API_KEY=sk-or-여기에_발급직후_복사한_키_입력\nEXAONE_API_KEY=sk-여기에_만료일_확인후_입력\n' : '') +
        (s.useOllama ? '# 내 파이썬 코드가 읽을 Ollama 주소 (클라우드 차단 설정은 여기가 아니라 윈도우 환경변수에!)\nOLLAMA_BASE_URL=http://127.0.0.1:11434\n' : '') +
        'MAX_RETRY_COUNT=2';
    }
    if (s.tab === 'gitignore') {
      return '# [.gitignore] — Git이 절대 업로드하지 않도록 막는 차단 목록\n' +
        '.env\n.env.*\n!.env.example\n.venv/\nnode_modules/\n__pycache__/\noutput/\n*.log';
    }
    if (s.tab === 'python') {
      return '# 사전 설치: python -m pip install python-dotenv\n' +
        'import os\n' +
        'from dotenv import load_dotenv\n\n' +
        'load_dotenv()  # 같은 폴더의 .env 금고에서 비밀 키 읽기\n' +
        'api_key = os.getenv("OPENROUTER_API_KEY")\n' +
        'if not api_key:\n' +
        '    raise SystemExit(".env 파일에 OPENROUTER_API_KEY가 설정되어 있지 않습니다.")\n\n' +
        'print("금고에서 API 키를 안전하게 불러왔습니다. (앞 6글자만 확인:", api_key[:6] + "****)")';
    }
    return '# [응급처치] 실수로 .env나 API 키가 GitHub에 올라갔을 때 순서!\n' +
      '# ★ 1순위 (가장 급함!): 커밋 삭제보다 먼저 AI·클라우드 콘솔에서 그 키를 즉시 폐기(Revoke)하고 새 키를 재발급!\n' +
      '# ★ 2순위: 이미 Git에 추적된 .env의 추적 끊기 (내 PC 파일은 유지)\n' +
      'git rm --cached .env\n' +
      'git commit -m "chore: remove tracked .env"\n' +
      '# ★ 3순위: Public 저장소에 올라갔다면 과거 커밋 이력에도 남으므로 이력 정리(BFG/filter-repo) 또는 저장소 재생성!';
  }

  W.registerUnit('3-7', {
    analogy: {
      tag: '3-7 역할 비유 · 코드(레시피)에는 "금고 1번 칸에서 열쇠를 꺼내라"고만 적고, 진짜 열쇠(API 키)는 내 PC 개인 금고(`.env`)에만 보관하기',
      text: 'API 키(`sk-...`)를 코드에 직접 적어 GitHub에 올리면 자동 수집 봇이 몇 분 만에 훔쳐 요금 폭탄을 만들 수 있습니다. `.env` 분리, `.gitignore` 차단, 그리고 월 예산 상한(Hard Budget Cap) 3중 방어가 필수입니다.'
    },
    videos: [
      { id: 'N567lb0nNd0', title: '환경변수 뜻 모르겠으면 이거 보세요', ch: '1분 뚝딱 바이브코딩 · 1분' },
      { id: 'HQYTc-27Vik', title: '깃허브에 올라간 민감한 정보 대처법', ch: 'Kenu Heo · 8분' },
      { id: 'glfNqZQGlUA', title: '프로그램 소스에 비번, API키 등의 하드코딩 피하는 법 #환경변수', ch: 'Kenu Heo · 7분' }
    ],
    popups: [
      { step: '01 · 하드코딩 절대 금지', title: '코드 안에 `api_key="sk-..."` 직접 적지 않기', desc: '비밀번호나 API 키를 `.py`·`.js` 파일에 직접 적는 것을 하드코딩이라고 합니다. 특히 프론트엔드 HTML/JS 파일은 브라우저에서 누구나 볼 수 있으므로 비밀 API 키를 절대 넣지 마세요.', ex: '공유 금지: API 키는 화면 캡처, 블로그 글, 단체 채팅방에도 절대 붙여넣지 마세요!' },
      { step: '02 · 비밀 금고 파일', title: '`.env` 파일 + `os.getenv()` + 발급 직후 1회 복사!', desc: '대부분의 AI API 키(`sk-...`)는 <strong>발급 직후 딱 1번만</strong> 화면에 표시되며 만료일(예: 30일)이 걸린 경우도 있습니다. 생성 즉시 복사해 `.env`에 보관하고, 코드에는 `os.getenv("키이름")`만 적으세요.', ex: '팀 공유 방법: 진짜 키가 든 `.env`는 빼고, 키 이름 칸만 비워 둔 `.env.example` 파일만 Git에 공유합니다.' },
      { step: '03 · `.gitignore`의 함정', title: '이미 커밋한 `.env`는 `git rm --cached .env` 필요!', desc: '`.env`를 한 번 커밋해 버린 뒤에 `.gitignore`에 추가해도 Git은 계속 추적합니다. 반드시 `git rm --cached .env`로 추적을 끊어야 하며, 원격 저장소에 이미 올렸다면 <strong>먼저 콘솔에서 그 키를 즉시 폐기(Revoke)</strong>하세요!', ex: '1순위 응급처치: 커밋 지우기보다 "유출된 키 즉시 폐기·재발급"이 무조건 1순위입니다.' },
      { step: '04 · 요금 폭탄 곱셈 방지', title: '`사용자 × 요청 × 에이전트 × 재시도` → Hard Budget Cap!', desc: 'API 요금 폭탄은 1회 단가가 아니라 <strong>`사용자 × 요청 × 에이전트 × 재시도`의 곱셈</strong>으로 발생합니다. 자동화 전 반드시 API 콘솔에 <strong>월 최대 지출 한도(Hard Budget Cap)</strong>와 호출 제한을 걸어 두세요.', ex: '로컬 보안 연계: 로컬 AI PC에서는 `OLLAMA_NO_CLOUD=1`을 <strong>윈도우 환경변수</strong>로 설정하고 Ollama를 다시 켜서 클라우드 모델을 차단합니다. (`.env`에 적으면 Ollama 앱에는 적용되지 않습니다.)' }
    ],
    tools: [
      mkTool('파이썬 `.env` 로더 표준', 'python-dotenv (`pip install python-dotenv`)', ['필수 1순위', '오픈소스 무료', '윈도우 실행 가능'],
        '코드 맨 위에 `load_dotenv()` 한 줄만 넣으면 같은 폴더의 `.env` 금고에서 비밀 API 키와 설정을 안전하게 불러옵니다.',
        '파이썬 스크립트에서 API 키나 DB 비밀번호를 코드 밖으로 깔끔히 분리할 때',
        '`.env` 파일을 만든 직후 바로 같은 폴더 `.gitignore`에 `.env` 한 줄부터 적어 두세요.',
        '코드에 `print(api_key)`처럼 키 전체를 출력하는 디버깅 코드는 남기지 마세요.'),
      mkTool('OS 환경변수 & API 월 예산 한도', 'Windows 환경변수 + API Hard Budget Cap', ['필수 안전망', '기본 내장', '윈도우 실행 가능'],
        'API 요금 폭탄은 1회 단가가 아니라 **`사용자 × 요청 × 에이전트 × 재시도`**의 곱셈으로 발생합니다. 자동화 전 반드시 API 콘솔에 **월 최대 지출 한도(Hard Budget Cap)**와 호출 제한(Rate Limit)을 먼저 걸어두세요.',
        '무한 루프나 예기치 않은 키 유출·에이전트 재시도 폭증 시 과금 사고를 이중으로 차단할 때',
        'API 결제 설정에서 월 한도(예: $5~$10)와 이메일 알림을 먼저 설정하고, 코드에도 최대 재시도 횟수 상한을 두세요.',
        '프론트엔드 HTML/JS 파일은 브라우저에 코드가 공개되므로 비밀 API 키를 프론트 코드에 넣지 마세요!'),
      mkTool('커밋 전 비밀 키 자동 탐지기', 'Gitleaks / GitHub Secret Scanning', ['보안 점검', '오픈소스 무료', '윈도우 실행 가능'],
        '실수로 코드나 커밋에 API 키(`sk-...`)가 섞여 들어갔는지 Push 전후로 자동 스캔해 경고해 줍니다.',
        'GitHub에 코드를 올리기 전 비밀 키 누출 실수가 없는지 기계적으로 한 번 더 검증하고 싶을 때',
        'GitHub 저장소 Settings → Code security에서 무료 Push Protection을 켜두면 알려진 API 키 형식이 포함된 푸시를 자동 차단해 줍니다.',
        '자동 차단이 있더라도 사내 전용 비밀번호나 비표준 키는 직접 Diff로 한 번 더 확인하세요.'),
      mkTool('유료 · 팀 비밀번호·API 키 금고', '1Password Business / Doppler', ['확장 후보', '월 구독', '팀 보안'],
        '팀원끼리 메신저나 엑셀로 `.env` 파일을 주고받지 않고 암호화된 금고에서 권한별로 API 키를 안전하게 동기화합니다.',
        '혼자 쓰는 단계를 넘어 팀원 여러 명과 운영 서버의 API 키·만료일을 체계적으로 관리할 때',
        '개인 프로젝트는 로컬 `.env` + `.gitignore`만으로 충분합니다.', 'paid')
    ],
    initialState: { tab: 'env', useAiKey: true, useOllama: true },
    handlers: {
      setTab: function (s, wiki, t) { s.tab = t; wiki.renderMain(); },
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); },
      copyOut: function (s, wiki) { wiki.copyText(buildEnvPack5_7(s), '선택한 보안 설정 파일/코드가 복사되었습니다.'); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('3-7');
      var out = buildEnvPack5_7(s);
      return buildUnitPage(u, wiki, {
        headline: '비밀 API 키는 코드에 적지 말고 내 PC 금고(`.env`)에만 보관하고,<br/>자동화 전에는 "월 예산 상한(Hard Cap)"을 먼저 거세요.',
        sub: 'API 키 발급 직후 1회 복사·만료일 관리, `.gitignore`의 함정, 유출 시 1순위 응급처치(폐기 우선), 그리고 요금 곱셈 폭증을 막는 안전망까지 정리합니다.',
        heroRows: [
          { k: 'API 키 발급 직후 3원칙', v: '① 생성 직후 <code>sk-...</code>는 <strong>딱 1번만 표시</strong>되므로 즉시 <code>.env</code>에 보관(만료일 메모) ② <strong>캡처·블로그·단톡방 공유 절대 금지</strong> ③ 코드에는 <code>os.getenv("키이름")</code>만 기재.' },
          { k: '`.gitignore`의 한계 & 요금 곱셈 방지!', v: '이미 커밋한 <code>.env</code>는 <strong><code>git rm --cached .env</code></strong>로 추적을 끊어야 합니다. 또한 API 과금은 <strong><code>사용자 × 요청 × 에이전트 × 재시도</code></strong> 곱셈으로 폭증하므로 <strong>월 예산 상한(Hard Cap) + 호출 제한</strong>을 먼저 거세요.' },
          { k: '유출 시 1순위 응급처치', v: '실수로 원격 저장소에 키가 올라갔다면 커밋 삭제보다 <strong>먼저 AI·클라우드 콘솔에서 그 키를 즉시 폐기(Revoke)하고 새 키를 재발급</strong>하세요!' }
        ],
        terms: ['환경변수', 'API 키', 'Rate Limit (429)', 'Git'],
        diagTitle: 'API 키 발급부터 안전한 `.env` 보관 · 과금 방어까지 4단계',
        diagSub: '생성 직후 금고 보관 → Git 업로드 차단 → 코드 분리 호출 → 월 예산 상한 4중 방어 구조입니다.',
        svgNodes: [
          { top: '1. 발급 직후 1회', mono: 'sk-... (만료일 메모)', title: '즉시 .env 저장', sub: '캡처·단톡방 공유 금지', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '2. 업로드 차단', mono: '.gitignore (.env)', title: 'Git 제외 잠금', sub: '추적 시 rm --cached' },
          { top: '3. 안전한 읽기', mono: 'os.getenv("KEY")', title: '코드·비밀 분리', sub: '프론트 HTML 노출 금지' },
          { top: '4. 곱셈 과금 차단', mono: 'Hard Cap + 재시도 제한', title: '예산 상한 설정', sub: '유출 시 즉시 Revoke!' }
        ],
        cmpTitle: '위험한 API 키 관리 vs 안전한 `.env` 관리 비교',
        cmpHead: ['상황', '위험한 습관 (사고 유발)', '안전한 실무 표준'],
        cmpRows: [
          ['코드에 키 넣기', '`api_key = "sk-1234..."` 직접 작성', '`.env` 보관 + `os.getenv("MY_KEY")` 호출'],
          ['팀원과 양식 공유', '진짜 키가 든 `.env`를 메신저로 전송', '키 이름 칸만 비운 `.env.example` 공유'],
          ['실수로 GitHub 푸시', '파일만 지우고 새로 커밋 후 안심', '<strong>1순위 콘솔 즉시 폐기(Revoke)·재발급</strong> + 이력 정리']
        ],
        qas: [
          ['Q. HTML 파일 1개짜리 웹앱에서 바로 OpenAI나 Gemini API를 호출하고 싶은데 키를 어디에 넣나요?', '<strong>순수 프론트엔드 HTML/JS에는 비밀 API 키를 넣을 수 없습니다!</strong> 브라우저에 열린 코드는 F12로 누구나 훔쳐 볼 수 있기 때문입니다. ① 내 PC 파이썬 스크립트(`.env`)로 돌리거나 ② 백엔드 서버(1-5)를 중간에 두거나 ③ 키가 필요 없는 내 PC 로컬 Ollama를 사용하세요.'],
          ['Q. 에이전트를 켜 둔 채 퇴근했는데 밤새 API 요금이 수십만 원 나왔다는 이야기가 왜 생기나요?', 'API 요금은 단가가 싸 보여도 <strong>`사용자 × 요청 × 에이전트 × 재시도`의 곱셈</strong>으로 눈덩이처럼 불어나기 때문입니다. 무한 루프 오류 한 번이 밤새 수만 번 재시도를 부르므로, 반드시 <strong>① API 콘솔 월 예산 상한(Hard Cap) ② 코드 내 최대 재시도 횟수(예: 2회)</strong>를 둘 다 걸어 두세요.']
        ],
        labDesc: '내 프로젝트에 바로 붙여 넣을 `.env`, `.gitignore`, 파이썬 `dotenv` 로더, 그리고 키 유출 시 응급처치 명령 4종을 탭으로 확인하고 복사하세요.',
        summary: [
          '발급 직후 1번만 보이는 API 키(`sk-...`)는 즉시 <strong>`.env`</strong>에 저장하고, <strong>캡처·블로그·단톡방·프론트 HTML</strong>에 절대 넣지 마세요.',
          '<strong>`.gitignore`</strong>로 `.env` 업로드를 막되, 이미 커밋했다면 `git rm --cached .env`, 원격 유출 시엔 <strong>무조건 콘솔에서 키 폐기(Revoke)가 1순위</strong>입니다.',
          'API 과금은 <strong>`사용자 × 요청 × 에이전트 × 재시도`</strong> 곱셈이므로 자동화 전 <strong>월 예산 상한(Hard Cap)과 재시도 제한</strong>을 먼저 거세요.'
        ],
        refs: [
          { name: 'GitHub Secret Scanning · Push Protection 안내', url: 'https://docs.github.com/ko/code-security/secret-scanning' },
          { name: 'python-dotenv 공식 문서', url: 'https://saurabh-kumar.com/python-dotenv/' },
          { name: 'Ollama 공식 FAQ (클라우드 끄기 · 윈도우 환경변수)', url: 'https://docs.ollama.com/faq' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>보안 템플릿 4종 선택</span><span style="color:var(--blue);">ENV VAULT</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                '<button type="button" class="opt-btn ' + (s.tab === 'env' ? 'active' : '') + '" onclick="wikiAct(\'3-7\',\'setTab\',\'env\')">① .env 금고 파일</button>' +
                '<button type="button" class="opt-btn ' + (s.tab === 'gitignore' ? 'active' : '') + '" onclick="wikiAct(\'3-7\',\'setTab\',\'gitignore\')">② .gitignore 차단</button>' +
                '<button type="button" class="opt-btn ' + (s.tab === 'python' ? 'active' : '') + '" onclick="wikiAct(\'3-7\',\'setTab\',\'python\')">③ 파이썬 읽기 코드</button>' +
                '<button type="button" class="opt-btn ' + (s.tab === 'emergency' ? 'active' : '') + '" onclick="wikiAct(\'3-7\',\'setTab\',\'emergency\')">④ 유출 응급처치</button>' +
              '</div>' +
              (s.tab === 'env'
                ? '<label class="ios-toggle-row"><span><strong>무료/유료 AI API 키 항목 포함</strong></span><input type="checkbox" class="ios-switch" ' + (s.useAiKey ? 'checked' : '') + ' onchange="wikiAct(\'3-7\',\'toggle\',\'useAiKey\')" /></label>' +
                  '<label class="ios-toggle-row"><span><strong>로컬 Ollama 주소 + 클라우드 차단 방법 포함</strong></span><input type="checkbox" class="ios-switch" ' + (s.useOllama ? 'checked' : '') + ' onchange="wikiAct(\'3-7\',\'toggle\',\'useOllama\')" /></label>' +
                  (s.useOllama
                    ? '<div class="tip-box" style="border-left:3px solid var(--amber);"><strong>주의: 클라우드 차단은 <code>.env</code>에 적어도 소용없습니다!</strong><br/>' +
                        '<code>.env</code>는 <code>load_dotenv()</code>를 쓰는 내 파이썬 코드만 읽는 메모장입니다. 따로 켜져 있는 Ollama 앱은 이 파일을 보지 않으므로 윈도우에 직접 알려 줘야 합니다.<br/>' +
                        '① PowerShell에 아래 한 줄 입력' +
                        '<pre class="code-pre" style="margin:6px 0;">setx OLLAMA_NO_CLOUD 1</pre>' +
                        '② 작업 표시줄 오른쪽 아래의 Ollama 아이콘을 눌러 완전히 종료<br/>' +
                        '③ 시작 메뉴에서 Ollama 다시 실행<br/>' +
                        '④ Ollama 로그에 <code>Ollama cloud disabled: true</code>가 있으면 적용 완료!</div>'
                    : '')
                : '') +
              '<div class="tip-box" style="border-left:3px solid var(--red);"><strong>기억할 공식:</strong> API 요금 = <code>사용자 × 요청 × 에이전트 × 재시도</code> · 자동화 전 콘솔에서 월 예산 상한(Hard Cap) 먼저 설정!</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>생성된 보안 설정 / 코드</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'3-7\',\'copyOut\')">복사</button></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(out) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 3-8: 도커(Docker) 컨테이너 기초 (GPT #4 Docker Desktop 250명 미만 AND 연매출 $10M 미만 · Engine 구분)
  // ===========================================================================
  var DOCKER_APPS_5_8 = {
    openwebui: {
      label: '① Open WebUI (사내 AI 채팅 포털)',
      port: '3000:8080',
      cmdLocal:
        'docker run -d --name open-webui \\\n' +
        '  -p 127.0.0.1:3000:8080 \\\n' +
        '  --add-host=host.docker.internal:host-gateway \\\n' +
        '  -v open-webui:/app/backend/data \\\n' +
        '  --restart always \\\n' +
        '  ghcr.io/open-webui/open-webui:main',
      cmdLan:
        'docker run -d --name open-webui \\\n' +
        '  -p 3000:8080 \\\n' +
        '  --add-host=host.docker.internal:host-gateway \\\n' +
        '  -v open-webui:/app/backend/data \\\n' +
        '  --restart always \\\n' +
        '  ghcr.io/open-webui/open-webui:main',
      note: '내 PC의 Ollama에 연결할 때는 컨테이너 안에서 `http://host.docker.internal:11434` 주소를 사용합니다. `-v` 볼륨 덕분에 컨테이너를 업데이트해도 대화 기록이 유지됩니다.'
    },
    n8n: {
      label: '② n8n (로컬 시각 자동화 · 5-6 연계)',
      port: '5678:5678',
      cmdLocal:
        'docker run -d --name n8n \\\n' +
        '  -p 127.0.0.1:5678:5678 \\\n' +
        '  -v n8n_data:/home/node/.n8n \\\n' +
        '  docker.n8n.io/n8nio/n8n',
      cmdLan:
        'docker run -d --name n8n \\\n' +
        '  -p 5678:5678 \\\n' +
        '  -v n8n_data:/home/node/.n8n \\\n' +
        '  docker.n8n.io/n8nio/n8n',
      note: '5-6 실습 핵심: Docker로 띄운 n8n에서 내 PC Ollama를 연결할 때는 `localhost`가 아니라 **`http://host.docker.internal:11434`**를 입력해야 합니다!'
    },
    qdrant: {
      label: '③ Qdrant (로컬 벡터 DB · 2-9/7-3 연계)',
      port: '6333:6333',
      cmdLocal:
        'docker run -d --name qdrant \\\n' +
        '  -p 127.0.0.1:6333:6333 \\\n' +
        '  -v qdrant_storage:/qdrant/storage \\\n' +
        '  qdrant/qdrant',
      cmdLan:
        'docker run -d --name qdrant \\\n' +
        '  -p 6333:6333 \\\n' +
        '  -v qdrant_storage:/qdrant/storage \\\n' +
        '  qdrant/qdrant',
      note: '실행 후 브라우저에서 `http://127.0.0.1:6333/dashboard`를 열면 내 문서 벡터 저장 상태를 시각적으로 확인할 수 있습니다.'
    }
  };

  W.registerUnit('3-8', {
    analogy: {
      tag: '3-8 역할 비유 · 프로그램과 설정을 표준 규격 상자에 통째로 포장해 어느 PC·서버에서도 똑같이 돌리는 "해상 컨테이너"',
      text: 'Open WebUI, n8n, Qdrant처럼 복잡한 서버 앱을 내 PC에 직접 설치하면 라이브러리 충돌이 잦습니다. 도커는 완성된 설계도(이미지)를 격리된 상자(컨테이너)로 띄워 깔끔하게 실행하고 흔적 없이 지우게 해 줍니다.'
    },
    videos: [
      { id: 'eRfHp16qJq8', title: '개발자를 위한 쉬운 도커 (2024 NEW) | 컨테이너, 도커, 쿠버네티스의 개념', ch: '인프런 inflearn · 11분' },
      { id: 'LXJhA3VWXFA', title: '도커 한방에 정리 (모든 개발자들이 배워보고 싶어 하는 툴!) + 실습 (0:25 ~ 8:14)', ch: '드림코딩 · 14분' }
    ],
    popups: [
      { step: '핵심 3용어', title: '이미지(설계도) · 컨테이너(실행 상자) · 볼륨(영구 보관함)', desc: '<strong>이미지</strong>는 프로그램과 환경이 포장된 읽기 전용 틀, <strong>컨테이너</strong>는 그 틀로 띄운 실행 상자, <strong>볼륨(`-v`)</strong>은 상자를 지워도 데이터가 날아가지 않게 빼 두는 영구 저장함입니다.', ex: '볼륨 필수: `-v` 옵션 없이 컨테이너를 삭제하면 n8n 워크플로우나 Open WebUI 대화 기록이 같이 사라집니다!' },
      { step: '네트워크 2대 실전 팁', title: '① `127.0.0.1` 포트 잠금 ② `host.docker.internal`', desc: '혼자 테스트할 때 `-p 5678:5678`만 적으면 같은 와이파이/사내망 타인이 내 PC에 접속할 수 있습니다. <strong>`-p 127.0.0.1:5678:5678`</strong>로 내 PC 전용 잠금을 거세요! 또 컨테이너 안에서 내 PC Ollama에 접속할 땐 `localhost` 대신 <strong>`host.docker.internal`</strong>을 씁니다.', ex: '5-6 직결: Docker n8n에서 Ollama 연결 실패의 90%는 `localhost`를 적어서 생깁니다.' },
      { step: '라이선스 정확 구분! (GPT #4)', title: 'Docker Desktop (조건부 무료) vs Docker Engine (오픈소스)', desc: '<strong>Docker Desktop</strong>은 개인·교육·오픈소스 및 소기업(<strong>직원 250명 미만 동시에 연매출 미화 1천만 달러 미만</strong> — 두 조건 모두 충족!)에서만 무료입니다. 중견·대기업 사내 PC에서는 유료 구독이 필요하거나, <strong>무료 오픈소스 Docker Engine(WSL2/리눅스) · Podman</strong>을 대안으로 씁니다.', ex: '회사 PC 필수 확인: 사내 PC에 Docker Desktop을 설치하기 전 반드시 회사 규모와 IT 라이선스 정책을 확인하세요!' },
      { step: 'Docker Compose', title: '여러 컨테이너를 `docker-compose.yml` 1파일로 묶기', desc: 'Open WebUI + Qdrant + n8n을 매번 긴 명령어로 하나씩 띄우지 않고, 설계 파일(`docker-compose.yml`) 1장에 적어 `docker compose up -d` 한 줄로 한꺼번에 켜고 끕니다.', ex: '4-8 사내 서버: 팀 공용 AI 서버를 운영할 때 표준으로 쓰는 깔끔한 관리 방식입니다.' }
    ],
    tools: [
      mkTool('윈도우·맥 GUI 컨테이너 앱 (조건부 무료)', 'Docker Desktop (소기업 조건 확인 필수)', ['조건부 무료', '무료로 시작 가능', '윈도우 실행 가능'],
        '윈도우에서 컨테이너 상태, 로그, 볼륨을 마우스로 가장 쉽게 관리합니다. **※ 무료 소기업 조건: 직원 250명 미만 동시에(AND) 연매출 미화 1천만 달러 미만!** 조건을 넘는 회사에서는 유료 구독이 필요합니다.',
        '개인 PC나 소기업 조건에 맞는 환경에서 Open WebUI · n8n · Qdrant를 간편하게 띄울 때',
        '설치 전 반드시 회사 규모·매출 조건을 확인하고, 개인 테스트 시 `-p 127.0.0.1:...` 포트 잠금을 걸어 두세요.',
        '리눅스·WSL2에서 직접 실행하는 오픈소스 **Docker Engine**은 Docker Desktop과 별개입니다.', 'mix'),
      mkTool('대기업 사내 PC 무료 오픈소스 대안', 'Podman Desktop / WSL2 + Docker Engine', ['기업 무료 대안', '오픈소스 무료', '윈도우 실행 가능'],
        'Docker Desktop 유료 조건에 해당하는 중견·대기업 사내 PC에서 라이선스 부담 없이 같은 컨테이너 이미지와 명령어를 실행하는 오픈소스 대안입니다.',
        '직원 250명 이상 또는 연매출 1천만 달러 이상 회사 PC에서 무료로 컨테이너를 써야 할 때',
        'Podman Desktop(Apache 2.0)은 Docker와 명령어가 거의 같으며(`podman run`), 사내 IT 승인 하에 WSL2 순정 Docker Engine을 쓸 수도 있습니다.',
        '사내 보안 규정상 컨테이너 설치 전 IT 부서 확인을 먼저 거치세요.'),
      mkTool('유료 · 기업용 Docker 플랜', 'Docker Business / Docker Team', ['확장 후보', '기업 월 구독', '사내 보안 통제'],
        '대기업 환경에서 사내 승인 이미지 화이트리스트, 보안 취약점 스캔, 중앙 라이선스 관리를 제공하는 공식 상용 플랜입니다.',
        '250명 이상 기업에서 전사 표준으로 Docker Desktop을 공식 도입할 때',
        '개인·소기업 조건에 해당하지 않는 회사에서는 IT 구매 채널을 통해 정식 라이선스를 확인하세요.', 'paid')
    ],
    initialState: { app: 'openwebui', lockLocal: true },
    handlers: {
      setApp: function (s, wiki, k) { s.app = k; wiki.renderMain(); },
      toggleLock: function (s, wiki) { s.lockLocal = !s.lockLocal; wiki.renderMain(); },
      copyCmd: function (s, wiki) {
        var cur = DOCKER_APPS_5_8[s.app] || DOCKER_APPS_5_8.openwebui;
        wiki.copyText(s.lockLocal ? cur.cmdLocal : cur.cmdLan, '선택한 Docker 실행 명령어가 복사되었습니다.');
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('3-8');
      var cur = DOCKER_APPS_5_8[s.app] || DOCKER_APPS_5_8.openwebui;
      var cmd = s.lockLocal ? cur.cmdLocal : cur.cmdLan;
      return buildUnitPage(u, wiki, {
        headline: '도커(Docker)는 복잡한 AI 서버 앱(Open WebUI · n8n · Qdrant)을<br/>격리된 컨테이너 상자로 1줄 만에 띄우고 깔끔하게 지우는 도구입니다.',
        sub: '이미지·컨테이너·볼륨 핵심 개념과 함께, 실무에서 꼭 지켜야 할 `Docker Desktop` 조건부 무료 기준(250명 미만 동시에 연매출 1천만 달러 미만)과 `127.0.0.1` 포트 잠금을 익힙니다.',
        heroRows: [
          { k: '이미지 · 컨테이너 · 볼륨(`-v`) 3요소', v: '<strong>이미지</strong>=설계도, <strong>컨테이너</strong>=실행 상자, <strong>볼륨(<code>-v</code>)</strong>=상자를 지워도 데이터가 남는 영구 보관함입니다.' },
          { k: 'Docker Desktop 조건부 무료 기준 (GPT #4)', v: 'Docker Desktop 무료 소기업 기준은 <strong>직원 250명 미만 <u>동시에</u> 연매출 미화 1천만 달러 미만</strong>입니다. 이를 넘는 기업에서는 유료 구독하거나 무료 오픈소스 <strong>Docker Engine(WSL2/리눅스) · Podman</strong>과 구분해 선택하세요.' },
          { k: '보안·연결 필수 2규칙', v: '① 개인 PC 테스트 시 <strong><code>-p 127.0.0.1:...</code></strong>로 외부 접속 차단 ② 컨테이너 안에서 내 PC Ollama에 붙을 땐 <strong><code>http://host.docker.internal:11434</code></strong> 사용!' }
        ],
        terms: ['도커', '로컬', '서버', '가상환경'],
        diagTitle: 'Docker 이미지가 볼륨·포트 잠금과 함께 안전한 컨테이너로 실행되는 4단계',
        diagSub: '이미지를 받아 볼륨을 연결하고 `127.0.0.1` 잠금으로 띄운 뒤, 필요 없으면 깔끔히 삭제할 수 있습니다.',
        svgNodes: [
          { top: '1. 공식 설계도', mono: 'Docker Image', title: '공식 이미지 확인', sub: '검증된 저장소만 사용' },
          { top: '2. 영구 보관함', mono: '-v volume:/data', title: '볼륨 연결', sub: '업데이트해도 데이터 보존' },
          { top: '3. 안전한 포트 잠금', mono: '127.0.0.1:포트', title: '내 PC 전용 실행', sub: '같은 망 타인 접속 차단', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '4. 내 PC 연동', mono: 'host.docker.internal', title: '로컬 Ollama 연결', sub: '5-6 n8n · 4-8 WebUI' }
        ],
        cmpTitle: 'Docker Desktop vs Docker Engine vs Podman 비교 (2026-12 기준)',
        cmpHead: ['도구', '비용 · 라이선스 조건', '권장 대상'],
        cmpRows: [
          ['Docker Desktop', '<strong>조건부 무료</strong> (소기업: 직원 250명 미만 <strong>동시에</strong> 연매출 $1,000만 미만)', '개인 PC, 교육용, 소기업 윈도우·맥 사용자'],
          ['Docker Engine', '무료 오픈소스 (CLI 기반 · 리눅스/WSL2)', '리눅스 사내 서버(4-8), WSL2 직접 운영'],
          ['Podman Desktop', '무료 오픈소스 (Apache 2.0 · GUI 제공)', '250명 이상 중견·대기업 사내 PC 무료 대안']
        ],
        qas: [
          ['Q. 직원이 150명이지만 연매출이 미화 1,000만 달러를 넘는 회사는 Docker Desktop을 무료로 써도 되나요?', '<strong>안 됩니다!</strong> Docker Desktop 공식 소기업 무료 조건은 <strong>직원 250명 미만 <u>동시에(AND)</u> 연매출 미화 1,000만 달러 미만</strong> 두 가지를 모두 만족해야 합니다. 하나라도 넘으면 유료 플랜을 구매하거나 오픈소스 <strong>Podman Desktop / WSL2 Docker Engine</strong>을 사용하세요.'],
          ['Q. 파이썬 가상환경(`.venv`)과 도커(Docker)는 무엇이 다른가요?', '<strong>가상환경(`.venv`)</strong>은 파이썬 패키지 버전만 격리해 가볍고 빠릅니다(7장 파이썬 실습용). 반면 <strong>도커</strong>는 리눅스 OS 환경·DB·웹서버까지 통째로 포장하므로 Open WebUI·n8n·Qdrant 같은 복합 서버 앱을 1줄로 띄울 때 씁니다.']
        ],
        labDesc: '교육용 Docker 실행 명령 생성기입니다. Open WebUI · n8n · Qdrant 중 하나를 고르고 [내 PC 전용(`127.0.0.1`) 포트 잠금] 스위치를 비교해 안전한 명령을 복사해 보세요.',
        summary: [
          '도커는 <strong>이미지(설계도) · 컨테이너(실행 상자) · 볼륨(`-v` 영구 저장)</strong> 3개념으로 복잡한 AI 서버 앱을 1줄로 실행합니다.',
          '<strong>Docker Desktop</strong> 소기업 무료 조건은 <strong>직원 250명 미만 동시에 연매출 $1,000만 미만</strong>이며, 초과 기업은 오픈소스 <strong>Docker Engine · Podman</strong>과 구분해 선택하세요.',
          '개인 PC에서는 <strong>`-p 127.0.0.1:...` 포트 잠금</strong>을 걸고, 컨테이너 안에서 내 PC Ollama를 부를 땐 <strong>`http://host.docker.internal:11434`</strong>를 쓰세요.'
        ],
        refs: [
          { name: 'Docker Desktop 공식 라이선스 기준', url: 'https://docs.docker.com/subscription/desktop-license/' },
          { name: 'Podman Desktop 공식 문서 (Apache 2.0)', url: 'https://podman-desktop.io/' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>컨테이너 앱 &amp; 보안 포트 설정</span><span style="color:var(--blue);">DOCKER BUILDER</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(DOCKER_APPS_5_8).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.app === k ? 'active' : '') + '" onclick="wikiAct(\'3-8\',\'setApp\',\'' + k + '\')">' + wiki.esc(DOCKER_APPS_5_8[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<label class="ios-toggle-row"><span><strong>내 PC 전용 포트 잠금 (`127.0.0.1` · 개인 테스트 권장!)</strong><br/><span style="font-size:12px;color:var(--text-2);">끄면 같은 네트워크의 다른 PC에서도 접근 가능</span></span><input type="checkbox" class="ios-switch" ' + (s.lockLocal ? 'checked' : '') + ' onchange="wikiAct(\'3-8\',\'toggleLock\')" /></label>' +
              '<div class="tip-box"><strong>실무 팁:</strong> ' + wiki.esc(cur.note) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>생성된 Docker 실행 명령어</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'3-8\',\'copyCmd\')">명령어 복사</button></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(cmd) + '</pre>' +
              '<div class="tip-box" style="border-left:3px solid ' + (s.lockLocal ? 'var(--green)' : 'var(--amber)') + ';">' +
                (s.lockLocal
                  ? '<strong>안전 잠금 켜짐:</strong> <code>127.0.0.1</code>로 묶여 내 PC 브라우저에서만 안전하게 열립니다.'
                  : '<strong>네트워크 개방 상태:</strong> 팀 공용 사내 서버(4-8)가 아니라면 개인 PC에서는 <code>127.0.0.1</code> 잠금을 켜두는 것이 안전합니다!') +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });
})(window.WIKI);