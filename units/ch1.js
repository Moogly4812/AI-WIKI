/**
 * 나만의 IT·AI 백과사전 — CHAPTER 01 모듈 (units/ch1.js)
 * 포함 단원: 1-1 ~ 1-8 (IT·인터넷·웹 기초 전체 8개 단원)
 * 7회차 검수 반영(2026-12 기준): P0-10, P0-14~16, P0-18, P0-23, P0-27~28, E-1~E-6, P1-4, P1-16, P1-18~19, P1-25~26, 출처·과장 표현 정정
 */
(function (W) {
  'use strict';
  if (!W || typeof W.registerUnit !== 'function') return;

  // A-2 ①: tip 자리에 tier 문자열('paid'/'free'/'mix')이 들어온 경우 자동 보정
  function mkTool(cat, name, badges, desc, when, start, tip, tier) {
    if (tip === 'paid' || tip === 'free' || tip === 'mix') { tier = tip; tip = ''; }
    return { cat: cat, name: name, badges: badges, desc: desc, when: when, start: start, tip: tip, tier: tier || 'free' };
  }

  function renderRefs(refs, wiki) {
    if (!refs || !refs.length) return '';
    return '<div class="tip-box" style="margin-top:16px;"><strong>공식 참고 출처 (2026-12 기준):</strong> ' +
      refs.map(function (r) {
        return '<a href="' + r.url + '" target="_blank" rel="noopener noreferrer" style="color:var(--blue);text-decoration:underline;margin-right:10px;">' + wiki.esc(r.name) + '</a>';
      }).join('') + '</div>';
  }

  // ===========================================================================
  // UNIT 1-1: IT·코딩·프로그램이란? (E-1 택배 상자 무게 한도, P0-23, P0-27, P0-28, P1-26 반영)
  // ===========================================================================
  var LIMITS_1_1 = { '소형': 5, '중형': 10, '대형': 20 };

  function buildCode1_1(box, weight) {
    var limit = LIMITS_1_1[box] || 10;
    return 'box_size = "' + box + '"\n' +
      'max_weight_kg = ' + limit + '   # 상자 최대 무게 한도(kg)\n' +
      'current_weight_kg = ' + weight + '\n\n' +
      'if current_weight_kg <= max_weight_kg:\n' +
      '    result = "PASS"\n' +
      'else:\n' +
      '    result = "NG (더 큰 상자 필요)"';
  }

  W.registerUnit('1-1', {
    analogy: {
      tag: '1-1 역할 비유 · 요리와 정량 레시피',
      text: '아이디어(신메뉴 구상)를 정량 레시피(코드)로 적으면, 요리사(브라우저·파이썬 실행기)가 그대로 읽어 완성 요리(프로그램)를 만들어냅니다.'
    },
    videos: [
      { id: 'ZeD8yNMYe-o', title: '코딩이란? 프로그래밍 언어? 알고리즘? 기초 개념 정리 (0:28 ~ 10:07)', ch: 'YouTube · 10분' }
    ],
    popups: [
      { step: '01단계 · 신메뉴 구상', title: '아이디어 · 요구사항', desc: '컴퓨터에게 시키고 싶은 일을 한국어로 또렷하게 적는 출발점입니다.', ex: '요리 비유: "택배 상자 무게가 한도를 넘으면 경고해 주는 도구를 만들자"고 목표를 먼저 정하는 단계입니다.' },
      { step: '02단계 · 정량 레시피', title: '코드 작성 (`index.html` / `.py`)', desc: '사람의 생각을 컴퓨터가 오해하지 않는 정확한 수치와 규칙(코드)으로 적어 파일로 저장합니다.', ex: '요리 비유: "조금 무거우면" 대신 "10kg 초과 시 NG"처럼 정확한 숫자로 적은 조리 레시피입니다.' },
      { step: '03단계 · 요리사', title: '실행기 (브라우저 · 파이썬)', desc: '코드 파일은 그냥 글자일 뿐입니다. 크롬·엣지 브라우저나 파이썬이 이 글자를 읽어 실제로 움직이게 합니다.', ex: '요리 비유: 종이 레시피를 그대로 읽고 불을 켜서 요리를 만들어내는 요리사 역할입니다.' },
      { step: '04단계 · 완성 요리', title: '완성 결과물 (웹 · 업무 도구)', desc: '버튼을 누르고 계산 결과를 바로 확인하는 실제 프로그램으로 완성됩니다.', ex: '요리 비유: 식탁에 바로 올라가는 완성 요리이며, 웹에서는 `index.html`이 첫 대문 파일이 됩니다.' }
    ],
    tools: [
      mkTool('코드 편집기 · 기본 필수', 'VS Code', ['입문 필수', '무료', '윈도우 실행 가능'],
        '전 세계 개발자와 입문자가 가장 많이 쓰는 표준 코드 편집기입니다. 일반 메모장과 달리 코드 색상을 구분해 주고 문법 오타가 난 줄에 바로 빨간 밑줄을 띄워줍니다. (로컬 실행)',
        '`index.html` 웹 문서, 파이썬 자동화 스크립트(7-1), `SKILL.md` 파일 등 모든 코드 파일을 열어 수정할 때',
        '설치 후 왼쪽 확장(Extensions)에서 "Korean Language Pack", "Python", "Prettier"를 먼저 설치해 보세요.',
        '`Ctrl + \``(물결표 키)를 누르면 아래쪽 통합 터미널이 열려 파일 실행과 도구를 한 화면에서 다룰 수 있습니다.'),
      mkTool('AI 코드 편집기 · 바이브 코딩', 'Cursor', ['입문 추천', '무료 플랜·유료', '윈도우 실행 가능'],
        'VS Code와 거의 같은 화면에 AI가 깊게 통합된 편집기입니다. 채팅창에 한국어로 지시하면 여러 줄을 찾아 수정 초안을 제안합니다. (AI 기능은 외부 통신)',
        '코딩 문법을 외우지 않고 대화하며 작은 업무용 툴이나 웹 화면을 다듬고 싶을 때',
        '프로젝트 폴더를 연 뒤 채팅창에 원하는 변경점을 구체적으로 적어 제안된 변경 줄(Diff)을 검토해 적용하세요.',
        '기밀 자료가 들어 있는 폴더는 외부 전송 여부를 확인하고 3장의 로컬 AI 연동을 우선 검토하세요.'),
      mkTool('업무 자동화 언어 (2026-12 공식 권장 경로)', 'Python (파이썬)', ['입문 추천', '무료', '윈도우 실행 가능'],
        '문법이 읽기 쉬워 비전공자에게 인기 있는 언어입니다. 엑셀 병합(7-1), 그림 비교(7-4), 로그 발췌(7-5) 등 7장 실습의 공통 기반입니다. (로컬 실행)',
        '매주 반복하는 엑셀 시트 병합, 기준 이탈 판정, 파일 정리를 내 PC에서 자동화할 때',
        '① 권장: python.org의 **Python install manager** 설치 후 터미널에 `py --version` 입력 확인 ② 기존 전통 설치 파일(3.16부터 미제공)을 쓸 때만 첫 화면의 `Add python.exe to PATH` 체크!',
        '설치 후 프로젝트 폴더마다 가상환경(`.venv`, 5-3)을 만들어 쓰는 습관이 버전 충돌을 막아줍니다.'),
      mkTool('웹 실행기 · 내부 점검', 'Chrome / Edge 브라우저', ['기본 내장', '무료', '윈도우 실행 가능'],
        '웹사이트를 보는 도구이자 내가 만든 `index.html` 코드를 실행해 주는 실행기입니다. 개발자 도구(`F12`)를 열면 화면 오류 원인과 통신 내역을 바로 볼 수 있습니다.',
        '저장한 `index.html`을 열어 확인하거나, 버튼이 안 눌릴 때 어느 줄에서 에러가 났는지 찾을 때',
        '브라우저에서 `F12`를 누르고 상단 `Console` 탭을 열면 빨간색 오류 메시지를 복사할 수 있습니다.',
        '에러 문장 원문을 그대로 복사해 AI에게 전달하면 많은 오류의 원인을 찾는 데 큰 도움이 됩니다.'),
      mkTool('브라우저 코딩 연습장', 'Replit / Google Colab', ['설치 불필요', '무료 플랜', '외부 통신'],
        'PC에 프로그램을 설치하지 않고 브라우저에서 파이썬·HTML 예제를 바로 실행해 볼 수 있는 온라인 실습 환경입니다.',
        '회사 PC에 당장 설치하기 어려운 자리에서 가상 데이터로 파이썬·HTML 원리를 가볍게 연습할 때',
        'Google Colab에서 새 노트를 열어 `print("안녕")`을 입력하고 실행(▶) 버튼부터 눌러 보세요.',
        '외부 클라우드 환경이므로 사내 기밀 데이터는 절대 올리지 말고 가상 연습 용도로만 사용하세요.'),
      mkTool('버전 백업 · 타임머신', 'Git & GitHub Desktop', ['실무 필수', '무료', '윈도우 실행 가능'],
        '터미널 명령어 대신 마우스 클릭으로 코드 변경 스냅샷을 저장(커밋)하고, 문제가 생기면 직전 정상 버전으로 되돌려주는 시각 백업 도구입니다.',
        '잘 돌아가던 코드를 크게 고치기 전에 안전망을 만들어 두고 싶을 때',
        'GitHub Desktop을 설치해 작업 폴더를 등록하고, 수정이 끝날 때마다 Commit 버튼으로 이력을 남기세요.',
        '"최종_진짜최종2"처럼 파일을 복사해 쌓는 습관을 없애주는 핵심 도구입니다(5-4 상세).'),
      mkTool('구글 AI 코딩 도구 안내 (2026-12 기준)', 'Google Antigravity 제품군 (구 Gemini Code Assist 개인용 중단)', ['2026-12 갱신', '개인 무료(주간 한도)', '외부 통신'],
        '※ 기존 **Gemini Code Assist 개인용(무료·AI Pro·Ultra)**은 2026-06-18 요청 처리가 중단되었으며, 구글은 **Google Antigravity 제품군**으로 이전을 안내하고 있습니다. (개인 무료 플랜은 주간 사용량 한도 적용)',
        'VS Code 등에서 구글 계열 개인 무료 AI 코딩 보조를 찾아볼 때',
        '도입 전 공식 페이지에서 현재 주간 한도와 지원 IDE, 외부 통신 정책을 확인하세요.',
        '완전 오픈소스 무료 확장을 원한다면 VS Code의 **Cline**에 로컬 Ollama 모델을 연결해 쓸 수 있습니다.', 'mix'),
      mkTool('초경량 텍스트 · 로그 뷰어', 'Notepad++', ['가벼움', '무료', '윈도우 실행 가능'],
        '윈도우에서 빠르게 열리는 경량 텍스트 편집기입니다. 수십 MB짜리 대형 로그 파일이나 CSV, JSON을 가볍게 열어볼 때 편리합니다. (로컬 실행)',
        '대용량 키오스크·업무 로그나 설정 파일 한 줄만 빠르게 확인·검색할 때',
        '로그 파일을 우클릭해 "Edit with Notepad++"로 열면 줄 번호와 검색 기능이 바로 보입니다.',
        '`Ctrl + F`의 "현재 문서에서 모두 찾기"로 `ERROR` 키워드 줄만 한눈에 모아볼 수 있습니다.'),
      mkTool('인기 유료 · AI 코드 편집기', 'Cursor Pro', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        '프로젝트 여러 파일을 함께 이해하고 수정 초안을 제안하는 유료 AI 편집기 플랜입니다. (외부 통신)',
        '무료 한도를 넘어 매일 웹앱이나 자동화 도구를 본격적으로 제작·수정할 때',
        '무료 플랜으로 먼저 써보고, 실제 사용 한도가 부족할 때 최신 요금을 확인해 전환하세요.',
        '복잡한 수정 전에는 항상 Git 커밋을 찍어두면 의도치 않은 변경도 쉽게 되돌릴 수 있습니다.', 'paid'),
      mkTool('인기 유료 · 표준 코드 비서', 'GitHub Copilot Pro', ['인기 유료 TOP', '월 $10 · 크레딧 기반', '윈도우 실행 가능'],
        'VS Code와 깊게 통합된 AI 코딩 비서입니다. 월 $10 플랜 기준이지만 **2026-06-01부터 모델·기능별 사용량(AI 크레딧) 기반 과금**이 적용되므로 공식 요금 정책을 확인해야 합니다.',
        '기존 VS Code 환경을 그대로 유지하면서 AI 자동완성과 채팅 보조를 쓰고 싶을 때',
        'GitHub 무료 티어에서 먼저 자동완성과 크레딧 차감 방식을 확인한 뒤 구독 여부를 결정하세요.',
        '고비용 추론 모델을 무제한 쓰는 정액제가 아니므로 단순 질문은 기본 모델, 복잡한 설계만 상위 모델을 고르는 편이 알뜰합니다.', 'paid'),
      mkTool('통합 파이썬 전문 IDE (무료로 시작 가능)', 'JetBrains PyCharm (통합 배포 · 기본 무료 / Pro 유료)', ['무료로 시작 가능', '기본 무료·Pro 구독', '윈도우 실행 가능'],
        '※ 별도 PyCharm Community 배포는 2025.2가 마지막이며, 현재는 **통합 PyCharm** 1종을 설치해 **30일 Pro 체험 후 기본 기능을 무료**로 계속 쓸 수 있습니다.',
        '파이썬 가상환경 자동 연결, 강력한 디버거, DB 통합 기능이 필요한 본격 파이썬 개발을 할 때',
        '통합 PyCharm을 설치해 먼저 써보고, 기본 무료 기능으로 충분하면 그대로 유지하고 Pro 고급 기능이 필요할 때만 구독하세요.',
        '간단한 7장 실습 입문 단계에서는 가벼운 VS Code + Python 확장만으로도 충분합니다.', 'mix')
    ],
    initialState: { box: '중형', weight: 8 },
    handlers: {
      setBox: function (s, wiki, box) {
        s.box = box;
        wiki.renderMain();
      },
      setWeight: function (s, wiki, val) {
        s.weight = parseInt(val, 10) || 1;
        var limit = LIMITS_1_1[s.box] || 10;
        var pass = s.weight <= limit;
        var lbl = document.getElementById('lab11WeightVal');
        var badge = document.getElementById('lab11Status');
        var boxEl = document.getElementById('lab11ResultBox');
        var pre = document.getElementById('lab11CodePre');
        if (lbl) lbl.textContent = s.weight + ' kg';
        if (badge) {
          badge.style.color = pass ? 'var(--green)' : 'var(--red)';
          badge.textContent = pass ? 'PASS (적합)' : 'NG (더 큰 상자 필요)';
        }
        if (boxEl) {
          boxEl.style.background = pass ? 'var(--green-soft)' : 'var(--red-soft)';
          boxEl.style.color = pass ? 'var(--green)' : 'var(--red)';
          boxEl.textContent = pass
            ? 'PASS · ' + s.box + ' 상자(최대 ' + limit + 'kg)에 ' + s.weight + 'kg 물품을 안전하게 담을 수 있습니다.'
            : 'NG (더 큰 상자 필요) · ' + s.box + ' 한도(' + limit + 'kg)를 ' + (s.weight - limit) + 'kg 초과했습니다!';
        }
        if (pre) pre.textContent = buildCode1_1(s.box, s.weight);
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('1-1');
      var b = s.box || '중형';
      var w = typeof s.weight === 'number' ? s.weight : 8;
      var limit = LIMITS_1_1[b] || 10;
      var pass = w <= limit;

      return (
        wiki.renderJumpBar('비교 & 가이드') +
        wiki.renderHeroSection(
          u,
          '코딩은 마법이 아니라<br/>컴퓨터에게 일을 시키는 정확한 조리 레시피입니다.',
          '사람은 대충 말해도 알아듣지만 컴퓨터는 조건과 숫자를 정확히 적어주어야 움직입니다. 그 규칙을 적은 글자가 코드이고, 요리사(실행기)가 읽어낸 결과물이 프로그램입니다.',
          [
            { k: '한 줄 정의', v: '코딩 = 컴퓨터가 오해하지 않는 정확한 계량 레시피로 작업 순서를 파일에 적는 일' },
            { k: '실행기의 역할', v: '글자 파일(레시피)을 브라우저·파이썬(요리사)이 읽어 눈앞의 화면과 7장 엑셀 자동화 도구로 완성합니다.' },
            { k: 'index.html이란?', v: '웹사이트 폴더 안에서 가장 먼저 열리는 "첫 대문 화면" 역할의 표준 파일 이름입니다.' }
          ],
          ['HTML', 'JavaScript', '로컬', '클라우드']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">아이디어가 실제 프로그램으로 완성되는 4단계</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">정량 레시피(코드)가 요리사(실행기)를 거쳐 완성 요리(웹앱·자동화 도구)가 되는 흐름입니다.</span><span class="hint-pill">각 일러스트를 클릭하면 설명 팝업이 열립니다</span></div>' +
            '<svg class="diag-svg" viewBox="0 0 1000 300">' +
              '<defs>' +
                '<linearGradient id="g11a" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0A84FF" stop-opacity="0.22"/><stop offset="100%" stop-color="#0A84FF" stop-opacity="0.03"/></linearGradient>' +
                '<linearGradient id="g11b" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#30D158" stop-opacity="0.22"/><stop offset="100%" stop-color="#30D158" stop-opacity="0.03"/></linearGradient>' +
              '</defs>' +
              '<path class="flow-line" d="M 218 145 C 245 145, 250 145, 274 145" fill="none" stroke="var(--blue)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 468 145 C 495 145, 500 145, 524 145" fill="none" stroke="var(--blue)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 718 145 C 745 145, 750 145, 774 145" fill="none" stroke="var(--green)" stroke-width="2.5"/>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-1\',0)">' +
                '<circle cx="120" cy="118" r="56" fill="url(#g11a)"/>' +
                '<rect x="78" y="64" width="84" height="102" rx="14" fill="var(--card)" stroke="var(--border-strong)" stroke-width="1.5"/>' +
                '<circle cx="120" cy="96" r="16" fill="none" stroke="var(--blue)" stroke-width="2.4"/>' +
                '<path d="M113 118h14M116 124h8" stroke="var(--blue)" stroke-width="2.2" stroke-linecap="round"/>' +
                '<path d="M96 142h48M96 152h34" stroke="var(--text-3)" stroke-width="2.5" stroke-linecap="round"/>' +
                '<text x="120" y="206" text-anchor="middle" font-size="12" font-weight="700" fill="var(--blue)">01 · 신메뉴 구상</text>' +
                '<text x="120" y="232" text-anchor="middle" font-size="18" font-weight="700" fill="var(--text-1)">아이디어 정리</text>' +
                '<text x="120" y="256" text-anchor="middle" font-size="13" fill="var(--text-2)">원하는 목표를 한국어로 작성</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-1\',1)">' +
                '<rect x="282" y="66" width="176" height="114" rx="16" fill="#111114" stroke="var(--border-strong)" stroke-width="1.5"/>' +
                '<circle cx="300" cy="82" r="4" fill="#FF5F57"/><circle cx="313" cy="82" r="4" fill="#FEBC2E"/><circle cx="326" cy="82" r="4" fill="#28C840"/>' +
                '<path d="M298 104h42" stroke="#0A84FF" stroke-width="3.5" stroke-linecap="round"/>' +
                '<path d="M308 120h76" stroke="#30D158" stroke-width="3.5" stroke-linecap="round"/>' +
                '<path d="M308 136h56" stroke="#FF9F0A" stroke-width="3.5" stroke-linecap="round"/>' +
                '<path d="M298 152h94" stroke="#8E8E93" stroke-width="3.5" stroke-linecap="round"/>' +
                '<text x="370" y="206" text-anchor="middle" font-size="12" font-weight="700" fill="var(--green)">02 · 정량 레시피</text>' +
                '<text x="370" y="232" text-anchor="middle" font-size="18" font-weight="700" fill="var(--text-1)">코드 작성</text>' +
                '<text x="370" y="256" text-anchor="middle" font-size="13" font-family="var(--font-mono)" fill="var(--text-2)">index.html / app.py</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-1\',2)">' +
                '<circle cx="620" cy="122" r="56" fill="url(#g11a)" stroke="var(--blue)" stroke-opacity="0.35" stroke-dasharray="6 6"/>' +
                '<circle cx="620" cy="122" r="34" fill="var(--card)" stroke="var(--blue)" stroke-width="2.4"/>' +
                '<polygon points="613,109 635,122 613,135" fill="var(--blue)"/>' +
                '<text x="620" y="206" text-anchor="middle" font-size="12" font-weight="700" fill="var(--amber)">03 · 요리사</text>' +
                '<text x="620" y="232" text-anchor="middle" font-size="18" font-weight="700" fill="var(--text-1)">실행기 동작</text>' +
                '<text x="620" y="256" text-anchor="middle" font-size="13" fill="var(--text-2)">브라우저 · 파이썬 엔진</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-1\',3)">' +
                '<rect x="786" y="60" width="184" height="122" rx="18" fill="url(#g11b)" stroke="var(--green)" stroke-width="1.6"/>' +
                '<rect x="802" y="78" width="152" height="24" rx="8" fill="var(--card)"/>' +
                '<rect x="802" y="112" width="68" height="54" rx="10" fill="var(--card)"/>' +
                '<rect x="880" y="112" width="74" height="24" rx="8" fill="var(--green)" opacity="0.85"/>' +
                '<rect x="880" y="142" width="74" height="24" rx="8" fill="var(--card)"/>' +
                '<text x="878" y="206" text-anchor="middle" font-size="12" font-weight="700" fill="var(--green)">04 · 완성 요리</text>' +
                '<text x="878" y="232" text-anchor="middle" font-size="18" font-weight="700" fill="var(--text-1)">실제 프로그램</text>' +
                '<text x="878" y="256" text-anchor="middle" font-size="13" fill="var(--text-2)">웹 화면 · 업무 자동화 툴</text>' +
              '</g>' +
            '</svg>' +
          '</div>' +
        '</section>' +

        '<section id="sec-compare" class="section-block">' +
          '<div class="eyebrow">COMPARE &amp; GUIDE</div>' +
          '<h2 class="sec-title">헷갈리는 개념 비교 &amp; VS Code로 index.html 만들기</h2>' +
          '<div class="two-col">' +
            '<div class="card-panel">' +
              '<table class="cmp-table">' +
                '<thead><tr><th>구분</th><th>역할</th><th>요리 비유</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>하드웨어</td><td>PC 본체, CPU, GPU, 모니터</td><td>조리대와 가스레인지·주방 기구</td></tr>' +
                  '<tr><td>소프트웨어</td><td>윈도우, 크롬, 엑셀, VS Code</td><td>레시피를 읽고 움직이는 요리사</td></tr>' +
                  '<tr><td>코드 파일</td><td>`index.html`, `app.py`</td><td>정확한 계량이 적힌 레시피 문서</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="card-panel">' +
              '<div class="panel-heading"><span>VS Code에서 index.html 만드는 4단계</span></div>' +
              '<ol class="sum-list">' +
                '<li><span class="sum-num">1</span><span>바탕화면에 빈 폴더(예: <strong>my-practice</strong>)를 하나 만듭니다.</span></li>' +
                '<li><span class="sum-num">2</span><span>VS Code에서 <strong>파일 → 폴더 열기</strong>로 그 폴더를 엽니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>왼쪽 탐색기에서 <strong>새 파일</strong> 아이콘을 누르고 이름을 <strong>index.html</strong>로 적습니다.</span></li>' +
                '<li><span class="sum-num">4</span><span>코드를 붙여넣고 <strong>Ctrl + S</strong>로 저장한 뒤, 폴더에서 <strong>index.html</strong>을 더블 클릭하면 크롬·엣지로 바로 열립니다.</span></li>' +
              '</ol>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB · 교육용 시뮬레이션 (연습용 가상 자료)</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">왼쪽에서 택배 상자 크기와 물품 무게를 바꿔보세요. 코드의 조건문(`if`)이 한도를 비교해 `PASS` 또는 `NG (더 큰 상자 필요)`를 판정하는 원리(7-1 기준 미달 표시의 기초)를 확인할 수 있습니다.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span><span class="mac-dots"><span style="background:#FF5F57"></span><span style="background:#FEBC2E"></span><span style="background:#28C840"></span></span>택배 상자 무게 조건 선택</span><span style="color:var(--blue);">INPUT</span></div>' +
              '<div class="lab-body">' +
                '<div>' +
                  '<div class="field-lbl">1. 택배 상자 크기 선택 (최대 무게 한도)</div>' +
                  '<div class="btn-row">' +
                    ['소형', '중형', '대형'].map(function (x) {
                      return '<button type="button" class="opt-btn ' + (b === x ? 'active' : '') + '" onclick="wikiAct(\'1-1\',\'setBox\',\'' + x + '\')">' + x + ' (최대 ' + LIMITS_1_1[x] + 'kg)</button>';
                    }).join('') +
                  '</div>' +
                '</div>' +
                '<div>' +
                  '<div class="field-lbl">2. 포장할 물품 무게 조절: <strong id="lab11WeightVal" style="color:var(--blue);">' + w + ' kg</strong></div>' +
                  '<input type="range" min="1" max="25" value="' + w + '" style="width:100%;" oninput="wikiAct(\'1-1\',\'setWeight\',this.value)" />' +
                '</div>' +
                '<div class="tip-box"><strong>원리 포인트:</strong> 슬라이더를 움직일 때마다 변수 값이 바뀌고, 오른쪽 `if` 조건문이 즉시 다시 계산합니다. 중형 상자(10kg)에 11kg을 넣어 보세요!</div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>실시간 코드 &amp; 판정 결과</span><span id="lab11Status" style="color:' + (pass ? 'var(--green)' : 'var(--red)') + ';">' + (pass ? 'PASS (적합)' : 'NG (더 큰 상자 필요)') + '</span></div>' +
              '<div class="lab-body">' +
                '<div id="lab11ResultBox" style="padding:16px;border-radius:14px;background:' + (pass ? 'var(--green-soft)' : 'var(--red-soft)') + ';color:' + (pass ? 'var(--green)' : 'var(--red)') + ';font-weight:700;font-size:16px;">' +
                  (pass
                    ? 'PASS · ' + b + ' 상자(최대 ' + limit + 'kg)에 ' + w + 'kg 물품을 안전하게 담을 수 있습니다.'
                    : 'NG (더 큰 상자 필요) · ' + b + ' 한도(' + limit + 'kg)를 ' + (w - limit) + 'kg 초과했습니다!') +
                '</div>' +
                '<pre class="code-pre" id="lab11CodePre">' + wiki.esc(buildCode1_1(b, w)) + '</pre>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-tools" class="section-block">' +
          '<div class="eyebrow">TOOLKIT &amp; SUMMARY</div>' +
          '<h2 class="sec-title">상황별 추천 도구 (무료 최우선 · 인기 유료) &amp; 핵심 요약</h2>' +
          '<div class="tools-grid">' +
            wiki.renderToolDirectory('1-1') +
            '<div class="card-panel">' +
              '<div class="panel-heading"><span>오늘 기억할 3줄 핵심</span></div>' +
              '<ul class="sum-list">' +
                '<li><span class="sum-num">1</span><span><strong>코드</strong>는 컴퓨터에게 일을 시키는 정확한 계량 레시피입니다.</span></li>' +
                '<li><span class="sum-num">2</span><span><strong>`index.html`</strong>은 웹사이트의 첫 대문 파일이며, 브라우저(요리사)가 실행해 화면으로 보여줍니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>문법을 외우기보다 <strong>무엇을 자동화하고 싶은지</strong> 한국어로 정리하고, 7-1 파이썬 환경부터 직접 실행해 보세요.</span></li>' +
              '</ul>' +
              renderRefs([
                { name: 'Python install manager 공식', url: 'https://www.python.org/downloads/latest/pymanager/' },
                { name: 'GitHub Copilot 사용량 요금 안내', url: 'https://docs.github.com/en/copilot/concepts/billing/usage-based-billing-for-individuals' },
                { name: 'JetBrains 통합 PyCharm 문서', url: 'https://www.jetbrains.com/help/pycharm/unified-pycharm.html' }
              ], wiki) +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 1-2: 인터넷과 DNS·서버·클라이언트 (P1-16, P1-18 크롬 아이콘, P1-19 IP 접속 한계 반영)
  // ===========================================================================
  var DOMAINS_1_2 = {
    'naver.com': '223.130.195.200',
    'google.com': '142.250.207.14',
    'intranet.local': '192.168.10.50'
  };

  W.registerUnit('1-2', {
    analogy: {
      tag: '1-2 역할 비유 · 내비게이션 안내소와 고속도로',
      text: '운전자(내 PC)가 상호명을 치면 내비게이션 안내소(DNS)가 지번 주소(IP)를 찾아주고, 고속도로(인터넷)를 달려 목적지 물류센터(웹 서버)에서 자료를 받아옵니다.'
    },
    videos: [
      { id: '6fc9NAQkcv0', title: 'DNS가 뭔가요? + 도메인, A Record, CName', ch: '얄팍한 코딩사전 · 7분' },
      { id: 'g-u3voTIIA0', title: 'DNS(Domain Name System)이란? (이론편)', ch: 'IT블루 · 4분' }
    ],
    popups: [
      { step: '1단계 · 운전자', title: '내 PC 브라우저 (클라이언트)', desc: '크롬·엣지 주소창에 `naver.com`을 치고 엔터를 누르는 출발지입니다.', ex: '도로 비유: 목적지 상호명을 입력해 찾아가려는 운전자입니다.' },
      { step: '2단계 · 내비게이션 안내소', title: 'DNS 서버 (인터넷 아님!)', desc: '사람이 외우기 쉬운 상호명(`naver.com`)을 실제 지번 숫자 주소(`223.130.x.x`)로 찾아 알려줍니다.', ex: '도로 비유: 내비게이션에 상호명을 치면 정확한 지번 주소를 알려주는 안내소(114)입니다. 도로 자체가 아닙니다!' },
      { step: '3단계 · 실제 고속도로', title: '인터넷 (통신 케이블 · 공유기)', desc: '실제 데이터가 오가는 전 세계 고속도로입니다. 와이파이·광케이블·통신사가 이 도로를 이룹니다.', ex: '도로 비유: 안내소에서 받은 주소를 보고 운전자와 택배 차량이 실제로 달리는 고속도로망입니다.' },
      { step: '4단계 · 목적지 물류센터', title: '웹 서버 (데이터 보관 컴퓨터)', desc: '요청이 도착하면 보관해 둔 HTML 문서, 이미지, 데이터를 꺼내 응답으로 돌려보냅니다.', ex: '도로 비유: 요청한 물건(웹 파일)을 24시간 보관하다가 출고해 보내주는 물류센터입니다.' },
      { step: '5단계 · 배송 도착', title: '내 화면에 웹 페이지 완성', desc: '브라우저가 서버에서 받은 문서와 사진을 조립해 눈앞에 보여줍니다.', ex: '도로 비유: 물류센터에서 출발한 자료가 도로를 타고 내 집(브라우저)에 도착해 펼쳐지는 순간입니다.' }
    ],
    tools: [
      mkTool('DNS 주소 확인', 'nslookup (윈도우 기본 내장)', ['입문 추천', '기본 내장', '윈도우 실행 가능'],
        '별도 설치 없이 윈도우 명령 프롬프트에서 바로 쓰는 주소 조회 도구입니다. 글자 도메인(`naver.com`)이 실제로 어떤 숫자 IP 주소로 연결되는지 확인합니다. (로컬 실행)',
        'DNS 안내소가 도메인을 어떤 서버 IP로 안내하고 있는지 직접 확인할 때',
        '윈도우 키 → `cmd` 실행 → 검은 창에 `nslookup naver.com`을 치고 엔터를 눌러 보세요.',
        '출력된 `Address` 옆의 숫자가 바로 그 사이트 웹 서버의 IP 주소입니다.'),
      mkTool('웹 통신 실시간 관찰', 'Chrome DevTools (Network 탭)', ['필수 도구', '무료', '윈도우 실행 가능'],
        '웹페이지가 열릴 때 내 PC와 서버 사이에 오가는 HTML, 사진, API 파일 목록과 응답 시간(ms), 상태 코드(`200 OK` / `404 에러`)를 보여줍니다.',
        '페이지가 느리게 열리거나, 특정 사진이나 JS 파일이 안 뜰 때 원인을 찾을 때',
        '크롬에서 `F12` → 상단 `Network` 탭 클릭 → `F5`(새로고침)를 누르면 통신 파일 목록이 실시간으로 쌓입니다.',
        '빨간색 `404`·`500` 항목을 클릭하면 파일 경로 오타인지 서버 오류인지 바로 구분할 수 있습니다.'),
      mkTool('도로 연결 · 지연 진단', 'ping / tracert (기본 내장)', ['입문 추천', '기본 내장', '윈도우 실행 가능'],
        '`ping`은 대상 서버 응답 여부와 왕복 시간(ms)을, `tracert`는 내 PC에서 서버까지 거치는 네트워크 경로(라우터)를 단계별로 보여줍니다.',
        '웹사이트가 안 열릴 때 내 PC 인터넷 문제인지 DNS 설정 문제인지 구분할 때',
        '`cmd` 창에서 `ping 8.8.8.8`을 입력해 응답 시간이 찍히면 인터넷 연결 자체는 정상입니다.',
        '단, 일부 서버는 보안상 `ping` 응답을 차단해 둘 수 있으므로 응답이 없어도 서버가 꺼진 것은 아닐 수 있습니다.'),
      mkTool('내 PC 미니 웹 서버', 'VS Code Live Server', ['입문 필수', '무료', '윈도우 실행 가능'],
        '내 PC 안에 임시 웹 서버(`127.0.0.1:5500`)를 띄워 `file://` 보안 차단을 피하고, 저장할 때마다 브라우저를 자동 새로고침합니다.',
        '로컬 PC에서 만든 `index.html`이나 JSON 불러오기 기능을 실제 웹사이트처럼 테스트할 때',
        'VS Code에서 Live Server 설치 후 `index.html`을 열고 오른쪽 아래 `Go Live` 버튼을 클릭하세요.',
        '회사 보안망 PC에서 사내 IP 공유가 제한될 수 있으니 로컬(`127.0.0.1`) 테스트 위주로 사용하세요.'),
      mkTool('공개 DNS (개인 PC 참고)', 'Cloudflare DNS (`1.1.1.1`) / Google DNS (`8.8.8.8`)', ['참고 도구', '무료', '윈도우 실행 가능'],
        '통신사 기본 DNS 대신 집 개인 PC에서 사용할 수 있는 공개 DNS 서비스입니다.',
        '개인 PC에서 도메인 조회 응답 속도를 개선하고 싶을 때',
        '집 개인 PC 네트워크 어댑터의 IPv4 DNS 설정에서 변경할 수 있습니다.',
        '회사 PC는 사내 전용 DNS를 써야 인트라넷이 열리므로 회사 장비의 DNS는 임의로 바꾸지 마세요.'),
      mkTool('임시 외부 공유 터널 · 개인 VPN (보안 주의)', 'ngrok / Cloudflare Tunnel / Tailscale', ['개인 학습용', '무료 플랜', '윈도우 실행 가능'],
        '내 PC 로컬 서버를 외부로 임시 연결하거나(`ngrok`), 내 개인 기기끼리 사설망으로 연결(`Tailscale`)하는 도구입니다. (외부 중계 통신)',
        '집 개인 PC에서 만든 학습용 웹앱을 내 스마트폰에서 잠시 열어볼 때',
        '※ **회사 PC에서는 반드시 회사 보안 규정을 확인하고 IT 부서의 승인을 받은 뒤에만** 사용하세요. 사내망 무단 터널링은 보안 정책 위반입니다.',
        '개인 PC 테스트가 끝나면 즉시 `Ctrl + C`로 터널을 닫아 외부 통로를 차단하세요.'),
      mkTool('네트워크 패킷 분석', 'Wireshark', ['오픈소스', '무료', '윈도우 실행 가능'],
        'PC 랜카드를 통과하는 DNS 질의와 통신 패킷을 정밀하게 관찰할 수 있는 표준 네트워크 분석 도구입니다.',
        '특정 프로그램의 네트워크 연결이나 로컬 AI의 외부 통신 차단 여부를 직접 확인해 보고 싶을 때',
        '상단 필터에 `dns`를 입력하면 어떤 도메인으로 주소 조회가 일어나는지 실시간으로 볼 수 있습니다.',
        '초보 단계에서는 브라우저 `F12 Network` 탭만으로도 대부분의 웹 통신 확인이 충분합니다.'),
      mkTool('인기 유료 · 글로벌 DNS · 보안', 'Cloudflare Pro / AWS Route 53', ['인기 유료 TOP', '외부 클라우드'],
        '실제 서비스 도메인 운영에 널리 쓰이는 상용 DNS·보안(WAF)·CDN 플랫폼입니다.',
        '개인 테스트를 넘어 팀·고객 대상 웹사이트에 자체 도메인과 트래픽 방어를 붙일 때',
        'Cloudflare 무료 플랜으로 도메인 연결 원리를 먼저 익힌 뒤 필요 시 Pro를 검토하세요.', 'paid')
    ],
    initialState: { domain: 'naver.com', step: 0 },
    handlers: {
      setDom: function (s, wiki, d) { s.domain = d; s.step = 0; wiki.renderMain(); },
      nextStep: function (s, wiki) { if (s.step < 4) s.step++; wiki.renderMain(); },
      reset: function (s, wiki) { s.step = 0; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('1-2');
      var dom = s.domain;
      var ip = DOMAINS_1_2[dom];
      var step = s.step;
      var logs = [
        '대기 중 — 왼쪽에서 주소를 고르고 [다음 단계 진행] 버튼을 눌러보세요.',
        '1단계: 운전자(브라우저)가 "' + dom + '"의 실제 지번 주소를 내비게이션 안내소(DNS)에 물어봅니다.',
        '2단계: 내비게이션 안내소(DNS)가 "' + dom + ' → ' + ip + '" 숫자 IP 좌표를 찾아 알려줍니다.',
        '3단계: 브라우저가 인터넷 고속도로를 타고 ' + ip + ' 목적지 물류센터(웹 서버)에 도착해 문서를 요청합니다.',
        '4단계: 웹 서버가 HTML과 사진을 출고해 주고, 브라우저가 내 화면에 페이지를 조립해 띄웁니다!'
      ];

      return (
        wiki.renderJumpBar('비교 & 오해') +
        wiki.renderHeroSection(
          u,
          'DNS 서버는 인터넷 자체가 아니라<br/>상호명을 지번 주소로 찾아주는 "내비게이션 안내소"입니다.',
          '웹사이트를 열 때는 ① 내비게이션 안내소(DNS)에서 숫자 주소를 묻고 ② 고속도로(인터넷)를 달려 ③ 목적지 물류센터(웹 서버)에서 문서를 받아오는 3단계로 움직입니다.',
          [
            { k: '인터넷 = 실제 도로망', v: '전 세계 컴퓨터와 서버를 광케이블·와이파이로 연결해 데이터가 달리는 물리적 고속도로입니다.' },
            { k: 'DNS 서버 = 내비게이션 안내소 (114)', v: '상호명(`naver.com`)을 실제 지번 숫자 주소(`223.130.x.x`)로 바꿔 알려주는 안내소입니다.' },
            { k: '클라이언트 vs 서버', v: '자료를 요청하는 내 PC가 운전자(클라이언트), 파일을 보관해 보내주는 컴퓨터가 목적지 물류센터(서버)입니다.' }
          ],
          ['DNS', 'IP 주소', '서버', '클라이언트', 'HTTP/HTTPS']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">운전자(브라우저)가 목적지(웹 서버)에서 자료를 받아오는 5단계 지도</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">DNS(위쪽 안내소)와 인터넷 고속도로가 어떻게 분리되어 작동하는지 한눈에 보세요.</span><span class="hint-pill">각 일러스트를 클릭하면 설명 팝업이 열립니다</span></div>' +
            '<svg class="diag-svg" viewBox="0 0 1020 340">' +
              '<path class="flow-line" d="M 155 170 C 195 95, 255 72, 315 72" fill="none" stroke="var(--amber)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 445 72 C 485 72, 495 145, 495 178" fill="none" stroke="var(--amber)" stroke-width="2.2" opacity="0.7"/>' +
              '<path d="M 210 225 L 800 225" stroke="var(--border-strong)" stroke-width="18" stroke-linecap="round"/>' +
              '<path class="flow-line" d="M 215 225 L 795 225" stroke="var(--blue)" stroke-width="3" stroke-linecap="round"/>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-2\',0)">' +
                '<rect x="38" y="160" width="150" height="96" rx="14" fill="var(--card)" stroke="var(--border-strong)" stroke-width="1.6"/>' +
                '<rect x="52" y="176" width="122" height="22" rx="6" fill="var(--card-2)"/>' +
                '<text x="113" y="191" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="var(--blue)">naver.com</text>' +
                '<rect x="24" y="256" width="178" height="10" rx="5" fill="var(--border-strong)"/>' +
                '<text x="113" y="294" text-anchor="middle" font-size="16" font-weight="700" fill="var(--text-1)">1. 운전자 (내 PC)</text>' +
                '<text x="113" y="316" text-anchor="middle" font-size="12.5" fill="var(--text-2)">상호명(도메인) 입력</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-2\',1)">' +
                '<rect x="305" y="18" width="215" height="114" rx="18" fill="var(--card)" stroke="var(--amber)" stroke-width="2"/>' +
                '<circle cx="342" cy="54" r="16" fill="var(--amber-soft)"/>' +
                '<text x="342" y="59" text-anchor="middle" font-size="12" font-weight="700" fill="var(--amber)">114</text>' +
                '<text x="370" y="52" font-size="14.5" font-weight="700" fill="var(--text-1)">2. DNS 안내소</text>' +
                '<text x="370" y="70" font-size="11.5" font-weight="700" fill="var(--amber)">인터넷 아님 · 주소 변환기</text>' +
                '<rect x="324" y="84" width="176" height="30" rx="8" fill="var(--card-2)"/>' +
                '<text x="412" y="103" text-anchor="middle" font-size="11.5" font-family="var(--font-mono)" fill="var(--text-1)">naver.com → 223.130.x</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-2\',2)">' +
                '<rect x="392" y="196" width="230" height="58" rx="29" fill="var(--card)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<text x="507" y="222" text-anchor="middle" font-size="15.5" font-weight="700" fill="var(--blue)">3. 인터넷 고속도로</text>' +
                '<text x="507" y="241" text-anchor="middle" font-size="11.5" fill="var(--text-2)">와이파이 · 광케이블 통신망</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-2\',3)">' +
                '<rect x="680" y="112" width="132" height="150" rx="16" fill="var(--card)" stroke="var(--border-strong)" stroke-width="1.6"/>' +
                '<rect x="696" y="130" width="100" height="24" rx="6" fill="var(--card-2)"/><circle cx="710" cy="142" r="4" fill="var(--green)"/>' +
                '<rect x="696" y="166" width="100" height="24" rx="6" fill="var(--card-2)"/><circle cx="710" cy="178" r="4" fill="var(--green)"/>' +
                '<rect x="696" y="202" width="100" height="24" rx="6" fill="var(--card-2)"/><circle cx="710" cy="214" r="4" fill="var(--blue)"/>' +
                '<text x="746" y="294" text-anchor="middle" font-size="16" font-weight="700" fill="var(--text-1)">4. 웹 서버</text>' +
                '<text x="746" y="316" text-anchor="middle" font-size="12.5" fill="var(--text-2)">목적지 물류센터</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-2\',4)">' +
                '<rect x="850" y="138" width="144" height="122" rx="16" fill="var(--card)" stroke="var(--green)" stroke-width="1.8"/>' +
                '<rect x="864" y="154" width="116" height="18" rx="5" fill="var(--green-soft)"/>' +
                '<rect x="864" y="182" width="54" height="60" rx="8" fill="var(--card-2)"/>' +
                '<rect x="926" y="182" width="54" height="26" rx="6" fill="var(--card-2)"/>' +
                '<rect x="926" y="216" width="54" height="26" rx="6" fill="var(--card-2)"/>' +
                '<text x="922" y="294" text-anchor="middle" font-size="16" font-weight="700" fill="var(--green)">5. 화면 완성</text>' +
                '<text x="922" y="316" text-anchor="middle" font-size="12.5" fill="var(--text-2)">브라우저가 조립</text>' +
              '</g>' +
            '</svg>' +
          '</div>' +
        '</section>' +

        '<section id="sec-compare" class="section-block">' +
          '<div class="eyebrow">Q&amp;A · 오해 바로잡기</div>' +
          '<h2 class="sec-title">초보자가 가장 많이 헷갈리는 질문</h2>' +
          '<div class="two-col">' +
            '<div class="card-panel">' +
              '<table class="cmp-table">' +
                '<thead><tr><th>용어</th><th>도로 · 내비 비유</th><th>실제 역할</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>인터넷</td><td>목적지로 가는 고속도로망 전체</td><td>데이터가 오가는 통신 선로</td></tr>' +
                  '<tr><td>DNS 서버</td><td>내비게이션 주소 안내소 (114)</td><td>상호명(도메인) → 숫자 IP 변환</td></tr>' +
                  '<tr><td>웹 서버</td><td>목적지 24시간 물류센터</td><td>웹 문서·이미지를 보관 후 발송</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. DNS 서버가 곧 인터넷인가요?</div><div class="qa-a"><strong>아닙니다!</strong> 위 그림처럼 DNS는 도로 바깥의 안내소입니다. DNS에 장애가 나도 도로(인터넷) 자체는 살아 있으며, <strong>일부 서버는</strong> 숫자 IP를 직접 쳐서 접속할 수 있습니다. (단, 요즘 대형 웹사이트는 가상 호스트·HTTPS 인증서 구조 때문에 IP만으로는 안 열리거나 인증서 경고가 뜨는 경우가 많습니다.)</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. 왜 회사 인트라넷은 집에서 안 열리나요?</div><div class="qa-a">사내 서버는 외부 고속도로 진입로를 막아두고 <strong>사내 전용 도로(내부 IP)</strong> 안에서만 출입을 허용하기 때문입니다.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB · 교육용 시뮬레이션</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">왼쪽에서 접속할 주소를 고르고 단계를 넘기며, 내비게이션 안내소(DNS)가 글자 주소를 숫자 IP로 바꿔 서버에 연결하는 흐름을 직접 추적해 보세요.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>접속 주소 선택 &amp; 단계 실행</span><span style="color:var(--blue);">STEP ' + step + ' / 4</span></div>' +
              '<div class="lab-body">' +
                '<div class="btn-row">' +
                  Object.keys(DOMAINS_1_2).map(function (d) {
                    return '<button type="button" class="opt-btn ' + (dom === d ? 'active' : '') + '" onclick="wikiAct(\'1-2\',\'setDom\',\'' + d + '\')">' + d + '</button>';
                  }).join('') +
                '</div>' +
                '<div class="btn-row">' +
                  '<button type="button" class="pill-btn primary" onclick="wikiAct(\'1-2\',\'nextStep\')">다음 단계 진행 →</button>' +
                  '<button type="button" class="pill-btn" onclick="wikiAct(\'1-2\',\'reset\')">처음으로</button>' +
                '</div>' +
                '<div class="tip-box"><strong>현재 목표 주소:</strong> ' + dom + ' (변환될 IP 예시: <code>' + ip + '</code>)</div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>네트워크 추적 로그 (교육용 가상 시뮬레이션)</span><span style="color:var(--green);">TRACE SIM</span></div>' +
              '<div class="lab-body">' +
                '<pre class="code-pre">' + wiki.esc(logs.slice(0, step + 1).join('\n\n')) + '</pre>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-tools" class="section-block">' +
          '<div class="eyebrow">TOOLKIT &amp; SUMMARY</div>' +
          '<h2 class="sec-title">상황별 추천 도구 (무료 최우선 · 인기 유료) &amp; 핵심 요약</h2>' +
          '<div class="tools-grid">' +
            wiki.renderToolDirectory('1-2') +
            '<div class="card-panel">' +
              '<div class="panel-heading"><span>오늘 기억할 3줄 핵심</span></div>' +
              '<ul class="sum-list">' +
                '<li><span class="sum-num">1</span><span><strong>인터넷</strong>은 도로, <strong>DNS</strong>는 주소 안내소, <strong>서버</strong>는 자료를 보관한 물류센터입니다.</span></li>' +
                '<li><span class="sum-num">2</span><span>사람은 상호명(도메인)을 쓰지만 컴퓨터끼리는 <strong>숫자 IP</strong>로 찾아갑니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>크롬 등 브라우저에서는 <strong>주소창 왼쪽 아이콘</strong>을 눌러 HTTPS 연결 보안 상태를 확인할 수 있습니다.</span></li>' +
              '</ul>' +
              renderRefs([
                { name: 'MDN: 인터넷 작동 원리', url: 'https://developer.mozilla.org/ko/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work' },
                { name: 'Chrome 주소창 보안 아이콘 변경 안내', url: 'https://blog.chromium.org/2023/05/an-update-on-lock-icon.html' }
              ], wiki) +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 1-3: HTML, CSS, JavaScript의 역할 (P0-16 UI/UX 오해 정정, E-2 오늘 방문한 손님 수 카운터)
  // ===========================================================================
  W.registerUnit('1-3', {
    analogy: {
      tag: '1-3 역할 비유 · 집 짓기와 인테리어',
      text: '방 구조와 벽체를 세우는 철근 뼈대(HTML), 벽지와 조명을 꾸미는 모양·인테리어(CSS), 스위치와 가전을 움직이는 동작·전기 설비(JavaScript)가 합쳐져 웹 화면이 완성됩니다.'
    },
    videos: [
      { id: 'ffENjt7aEdc', title: 'HTML, CSS, JavaScript가 뭔가요?', ch: '얄팍한 코딩사전 · 4분' },
      { id: 'A4Kapc0cSM4', title: 'HTML CSS JavaScript 란 무엇인가요? 입문자 추천', ch: '짐코딩 · 5분' }
    ],
    popups: [
      { step: '요소 1 · 철근과 벽체', title: 'HTML · 뼈대와 구조', desc: '제목, 문단, 이미지, 버튼이 어디에 놓이는지 정하는 실제 웹 구조 코드입니다.', ex: '집 짓기 비유: 거실·안방·창문 위치를 잡는 철근 기둥과 벽체 뼈대(기획서 아님!)입니다.' },
      { step: '요소 2 · 벽지와 조명', title: 'CSS · 모양과 배치 (스타일)', desc: '색상, 글꼴, 여백, 다크 모드, 모바일 반응형 배치를 꾸며주는 스타일 언어입니다.', ex: '정확한 개념: CSS는 "모양"을 담당하며, UX(사용자 경험)의 한 재료일 뿐 UX 전체와 1:1로 대응되지는 않습니다.' },
      { step: '요소 3 · 스위치와 전기 설비', title: 'JavaScript · 동작과 계산', desc: '버튼 클릭 시 숫자가 올라가고, 검색어가 걸러지고, 서버에서 데이터를 받아오는 동작 엔진입니다.', ex: '정확한 개념: JavaScript는 "동작"을 담당합니다. UX는 HTML·CSS·JS에 안내 문구·속도까지 합친 전체 사용 경험입니다.' },
      { step: '완성 · 살 수 있는 집', title: '완성된 브라우저 화면 & UX', desc: 'HTML(뼈대) + CSS(모양) + JavaScript(동작)에 친절한 문구와 빠른 응답 속도가 더해져 좋은 UX(사용자 경험)가 완성됩니다.', ex: '집 짓기 비유: 뼈대 + 인테리어 + 전기 설비 + 동선 편의가 모두 합쳐져 살기 좋은 집이 됩니다.' }
    ],
    tools: [
      mkTool('유틸리티 CSS 프레임워크', 'Tailwind CSS', ['실무 표준', '무료', '윈도우 실행 가능'],
        '별도 CSS 파일을 길게 쓰지 않고 HTML 태그에 짧은 이름표(`p-6`, `rounded-2xl`)를 조합해 일관된 반응형 화면을 빠르게 만드는 스타일 도구입니다.',
        'AI(바이브 코딩)에게 깔끔한 웹 화면 디자인을 빠르고 일관되게 맡기고 싶을 때',
        '단일 HTML 파일 상단에 공식 CDN 스크립트 한 줄만 넣으면 설치 없이 바로 스타일 클래스를 쓸 수 있습니다.',
        '폐쇄망 오프라인 파일이라면 CDN 대신 `<style>` 태그 안에 직접 CSS를 작성하세요.'),
      mkTool('시각 웹 실험실', 'CodePen', ['입문 추천', '무료', '외부 통신'],
        'HTML · CSS · JavaScript 세 칸을 나란히 띄워두고 고치는 즉시 아래 미리보기 화면이 바뀌는 온라인 연습장입니다.',
        'HTML 뼈대, CSS 모양, JS 동작이 서로 어떻게 영향을 주는지 직접 만져보며 감을 익힐 때',
        'codepen.io에서 "Start Coding"을 눌러 HTML·CSS·JS 칸에 한 줄씩 고쳐보세요.',
        '공개 연습장이므로 사내 기밀 코드는 올리지 말고 학습 용도로만 쓰세요.'),
      mkTool('UI · UX 디자인 표준 툴', 'Figma', ['디자인 필수', '무료 플랜', '윈도우 실행 가능'],
        '코드를 짜기 전에 화면 배치, 버튼 위치, 글자 크기, 색상표를 먼저 스케치하는 표준 UI 디자인 툴입니다.',
        '화면이 복잡해져서 글로만 설명하기 어려울 때 먼저 그림으로 배치를 잡아두고 싶을 때',
        '무료 계정으로 로그인 후 Frame(F 키)을 만들고 사각형과 텍스트로 화면 스케치를 배치해 보세요.',
        '4-3에서 배울 Figma MCP와 연결하면 잡은 시안을 코드로 옮기는 데 도움이 됩니다.'),
      mkTool('단색 SVG 아이콘 세트', 'Lucide / Heroicons', ['감성 추천', '무료', '오픈소스'],
        '알록달록한 이모지 대신 선 굵기가 일정한 단색 SVG 아이콘을 무료로 제공합니다.',
        '다크 모드와 라이트 모드 어디서나 깔끔하게 어울리는 아이콘이 필요할 때',
        'lucide.dev에서 영어로 단어를 검색하고 "Copy SVG"를 눌러 HTML에 붙여넣으세요.',
        '`stroke="currentColor"`를 유지하면 테마 전환 시 아이콘 색상도 글자색에 맞춰 자동 변경됩니다.'),
      mkTool('코드 자동 줄맞춤', 'Prettier', ['입문 필수', '무료', '윈도우 실행 가능'],
        '들여쓰기와 괄호 간격이 흐트러진 HTML·CSS·JS 코드를 저장(`Ctrl + S`)할 때 반듯하게 정렬해 주는 VS Code 확장입니다.',
        '코드를 붙여넣다 태그 닫힘 위치가 헷갈리고 지저분해졌을 때',
        'VS Code 확장에서 Prettier 설치 → 설정에서 "Format On Save"를 켜세요.',
        '자동 정렬이 갑자기 안 된다면 어딘가 닫는 태그나 중괄호(`}`)가 빠졌다는 신호입니다.'),
      mkTool('가장 정확한 웹 표준 사전', 'MDN Web Docs', ['참고 사전', '무료', '웹 사전'],
        'Mozilla가 운영하는 HTML·CSS·JavaScript 공식 참고 문서입니다.',
        '처음 보는 CSS 속성이나 JS 함수의 정확한 동작을 확인할 때',
        '검색창에 `mdn position sticky`처럼 앞에 `mdn`을 붙여 검색하면 공식 문서가 바로 뜹니다.',
        '블로그마다 설명이 다를 때 최종 기준으로 삼기 좋은 표준 교과서입니다.'),
      mkTool('인기 유료 · 협업 UI 디자인 · 웹 빌더', 'Figma Professional / Framer Pro', ['인기 유료 TOP', '월 구독', '외부 통신'],
        '팀 공용 디자인 시스템 라이브러리(Figma Pro)나 코딩 없이 반응형 웹을 제작·게시하는 도구(Framer Pro)입니다.',
        '개인 학습을 넘어 여러 페이지 디자인 시스템이나 상용 웹사이트를 운영할 때',
        '개인 학습·단일 화면 스케치는 무료 플랜으로 충분합니다.', 'paid')
    ],
    initialState: { css: true, js: true, clicks: 0, msg: '버튼을 눌러 오늘 방문한 손님 수를 올려보세요.' },
    handlers: {
      toggle: function (s, wiki, key, checked) {
        s[key] = !!checked;
        wiki.renderMain();
      },
      clickBtn: function (s, wiki) {
        if (!s.js) return;
        s.clicks += 1;
        s.msg = 'JavaScript가 동작해 오늘 방문 손님이 ' + s.clicks + '명으로 갱신되었습니다!';
        wiki.renderMain();
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('1-3');
      var previewStyle = s.css
        ? 'background:linear-gradient(145deg,#1C1C1E,#2C2C2E);color:#F5F5F7;padding:20px;border-radius:18px;border:1px solid rgba(255,255,255,0.14);'
        : 'background:#FFFFFF;color:#000000;padding:8px;border:1px solid #999;font-family:serif;';
      var btnStyle = s.css
        ? 'padding:10px 18px;border-radius:99px;font-weight:700;background:' + (s.js ? '#0A84FF' : '#555558') + ';color:#FFFFFF;'
        : 'padding:4px 8px;border:1px solid #333;background:#eee;color:#000;';

      return (
        wiki.renderJumpBar('비교 & 오해') +
        wiki.renderHeroSection(
          u,
          'HTML은 건물의 뼈대, CSS는 모양(스타일),<br/>JavaScript는 움직임과 동작을 맡습니다.',
          '집 한 채가 골조·인테리어·전기 설비로 완성되듯, 웹 화면도 HTML(뼈대)·CSS(모양)·JavaScript(동작) 세 층이 겹쳐져 작동합니다.',
          [
            { k: 'HTML = 철근·벽체 뼈대 (기획서 X)', v: '기획서 문서가 아니라, 브라우저가 직접 읽고 제목·글·버튼의 구조를 세우는 실제 골조 코드입니다.' },
            { k: 'CSS = 모양 · 인테리어 (스타일)', v: '색상·글꼴·여백·다크 모드·모바일 배치처럼 눈에 보이는 모양을 꾸미는 스타일 언어입니다.' },
            { k: 'JavaScript = 동작 · 전기 설비 (UX와의 차이)', v: '버튼 클릭 반응, 숫자 계산, 검색 필터 같은 동작을 맡습니다. <strong>UX(사용자 경험)</strong>는 특정 언어 하나가 아니라 <strong>HTML·CSS·JS·안내 문구·속도를 모두 합친 전체 사용 경험</strong>입니다.' }
          ],
          ['HTML', 'CSS', 'JavaScript', '프론트엔드']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">세 가지 층이 겹쳐져 웹 화면이 완성되는 레이어 그래픽</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">건물 뼈대(HTML) 위에 모양(CSS)을 입히고 동작(JS)을 연결하는 3겹 구조입니다.</span><span class="hint-pill">각 레이어를 클릭하면 설명 팝업이 열립니다</span></div>' +
            '<svg class="diag-svg" viewBox="0 0 1000 340">' +
              '<path class="flow-line" d="M 495 72 C 565 72, 575 170, 642 170" fill="none" stroke="var(--amber)" stroke-width="2.4"/>' +
              '<path class="flow-line" d="M 495 170 L 642 170" fill="none" stroke="var(--blue)" stroke-width="2.4"/>' +
              '<path class="flow-line" d="M 495 268 C 565 268, 575 170, 642 170" fill="none" stroke="var(--green)" stroke-width="2.4"/>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-3\',0)">' +
                '<rect x="28" y="28" width="460" height="86" rx="18" fill="var(--card)" stroke="var(--amber)" stroke-opacity="0.7" stroke-width="1.5"/>' +
                '<rect x="46" y="46" width="70" height="50" rx="8" fill="none" stroke="var(--amber)" stroke-dasharray="4 3" stroke-width="1.6"/>' +
                '<path d="M56 60h50M56 72h32M56 84h42" stroke="var(--amber)" stroke-width="2.4" stroke-linecap="round"/>' +
                '<text x="136" y="64" font-size="17.5" font-weight="700" fill="var(--text-1)">HTML · 철근 뼈대와 구조</text>' +
                '<text x="136" y="90" font-size="13" fill="var(--text-2)">기획서 X · 브라우저가 읽는 실제 골조 코드</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-3\',1)">' +
                '<rect x="28" y="128" width="460" height="86" rx="18" fill="var(--card)" stroke="var(--blue)" stroke-opacity="0.8" stroke-width="1.5"/>' +
                '<rect x="46" y="146" width="70" height="50" rx="10" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.4"/>' +
                '<circle cx="66" cy="171" r="10" fill="#0A84FF"/><circle cx="84" cy="171" r="10" fill="#5E5CE6" opacity="0.85"/><circle cx="100" cy="171" r="10" fill="#30D158" opacity="0.8"/>' +
                '<text x="136" y="164" font-size="17.5" font-weight="700" fill="var(--text-1)">CSS · 모양 · 인테리어 (스타일)</text>' +
                '<text x="136" y="190" font-size="13" fill="var(--text-2)">색상 · 여백 · 다크모드 · 반응형 레이아웃</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-3\',2)">' +
                '<rect x="28" y="228" width="460" height="86" rx="18" fill="var(--card)" stroke="var(--green)" stroke-opacity="0.8" stroke-width="1.5"/>' +
                '<rect x="46" y="246" width="70" height="50" rx="10" fill="var(--green-soft)" stroke="var(--green)" stroke-width="1.4"/>' +
                '<path d="M84 256l-12 17h10l-4 14 14-18h-10l2-13z" fill="var(--green)"/>' +
                '<text x="136" y="264" font-size="17.5" font-weight="700" fill="var(--text-1)">JavaScript · 동작 · 전기 설비</text>' +
                '<text x="136" y="290" font-size="13" fill="var(--text-2)">버튼 클릭 · 실시간 계산 · 검색 필터 엔진</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-3\',3)">' +
                '<rect x="648" y="54" width="322" height="232" rx="22" fill="var(--card)" stroke="var(--border-strong)" stroke-width="1.8"/>' +
                '<circle cx="672" cy="76" r="4.5" fill="#FF5F57"/><circle cx="687" cy="76" r="4.5" fill="#FEBC2E"/><circle cx="702" cy="76" r="4.5" fill="#28C840"/>' +
                '<rect x="672" y="96" width="274" height="44" rx="12" fill="var(--blue-soft)"/>' +
                '<text x="809" y="123" text-anchor="middle" font-size="15" font-weight="700" fill="var(--blue)">완성된 웹 화면 (+ 문구·속도 = UX)</text>' +
                '<rect x="672" y="152" width="130" height="108" rx="12" fill="var(--card-2)"/>' +
                '<rect x="814" y="152" width="132" height="50" rx="12" fill="var(--green-soft)"/>' +
                '<text x="880" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="var(--green)">버튼 스위치 작동!</text>' +
                '<rect x="814" y="212" width="132" height="48" rx="12" fill="var(--card-2)"/>' +
                '<text x="880" y="241" text-anchor="middle" font-size="12" fill="var(--text-2)">HTML + CSS + JS</text>' +
              '</g>' +
            '</svg>' +
          '</div>' +
        '</section>' +

        '<section id="sec-compare" class="section-block">' +
          '<div class="eyebrow">Q&amp;A · 기획서 · UI · UX 정확한 구분</div>' +
          '<h2 class="sec-title">HTML이 기획서고 CSS=UI, JS=UX인가요?</h2>' +
          '<div class="two-col">' +
            '<div class="card-panel">' +
              '<table class="cmp-table">' +
                '<thead><tr><th>기술</th><th>집 짓기 비유</th><th>꺼지면 생기는 일</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>HTML</td><td>철근 기둥과 방 구조 뼈대</td><td>화면 구조와 내용 자체가 비어 버림</td></tr>' +
                  '<tr><td>CSS</td><td>벽지 · 조명 · 모양 (스타일)</td><td>글자와 버튼만 투박하게 나열됨</td></tr>' +
                  '<tr><td>JavaScript</td><td>스위치 · 도어록 · 동작 설비</td><td>버튼이 보여도 눌러도 아무 반응이 없음</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. HTML은 기획서 같은 건가요?</div><div class="qa-a"><strong>아닙니다!</strong> 기획서는 집을 짓기 전에 사람이 쓰는 문서이고, HTML은 브라우저가 직접 읽고 화면을 세우는 <strong>실제 건물 뼈대 코드</strong>입니다.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. 그럼 "CSS = UI, JavaScript = UX"라고 외우면 되나요?</div><div class="qa-a"><strong>조금 정확히 구분해야 합니다!</strong> <strong>CSS는 모양</strong>, <strong>JavaScript는 동작</strong>을 담당합니다. 반면 <strong>UX(사용자 경험)</strong>는 특정 언어 하나가 아니라 <strong>HTML, CSS, JS, 쉬운 안내 문구, 빠른 로딩 속도를 모두 합쳐 사용자가 느끼는 전체 경험</strong>을 뜻합니다.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB · 교육용 시뮬레이션 (연습용 가상 자료)</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">왼쪽에서 CSS와 JavaScript 스위치를 따로 끄고 켜보세요. 특히 <strong>JavaScript를 끄면</strong> 버튼을 아무리 눌러도 손님 수와 메시지가 바뀌지 않습니다.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>웹 3요소 스위치 제어</span><span style="color:var(--blue);">SWITCH</span></div>' +
              '<div class="lab-body">' +
                '<label class="ios-toggle-row"><span><strong>HTML (뼈대)</strong> · 기본 구조 유지</span><input type="checkbox" class="ios-switch" checked disabled /></label>' +
                '<label class="ios-toggle-row"><span><strong>CSS (모양 · 스타일)</strong> · 깔끔한 카드 디자인</span><input type="checkbox" class="ios-switch" ' + (s.css ? 'checked' : '') + ' onchange="wikiAct(\'1-3\',\'toggle\',\'css\',this.checked)" /></label>' +
                '<label class="ios-toggle-row"><span><strong>JavaScript (동작)</strong> · 버튼 클릭 반응</span><input type="checkbox" class="ios-switch" ' + (s.js ? 'checked' : '') + ' onchange="wikiAct(\'1-3\',\'toggle\',\'js\',this.checked)" /></label>' +
                '<div class="tip-box"><strong>테스트 팁:</strong> CSS는 켠 채로 JS만 꺼보세요. 모양은 그대로지만 동작이 끊겨 버튼이 반응하지 않습니다!</div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>실시간 브라우저 미리보기</span><span style="color:' + (s.js ? 'var(--green)' : 'var(--red)') + ';">JS ' + (s.js ? 'ON' : 'OFF · 동작 정지') + '</span></div>' +
              '<div class="lab-body">' +
                '<div style="' + previewStyle + '">' +
                  '<div style="font-size:18px;font-weight:700;margin-bottom:8px;">오늘 방문한 손님 수 카운터</div>' +
                  '<p style="font-size:14px;opacity:0.85;margin-bottom:14px;">' + wiki.esc(s.msg) + '</p>' +
                  '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">' +
                    '<button type="button" style="' + btnStyle + '" onclick="wikiAct(\'1-3\',\'clickBtn\')">손님 +1 추가</button>' +
                    '<span style="font-weight:700;">오늘 방문 손님: ' + s.clicks + '명</span>' +
                  '</div>' +
                '</div>' +
                '<div style="font-size:13px;color:var(--text-2);">' +
                  (s.js ? '현재 JS가 켜져 있어 버튼 클릭 이벤트가 정상 작동합니다.' : '현재 JS가 꺼져 있습니다. 버튼을 눌러도 이벤트가 차단되어 숫자가 올라가지 않습니다.') +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-tools" class="section-block">' +
          '<div class="eyebrow">TOOLKIT &amp; SUMMARY</div>' +
          '<h2 class="sec-title">상황별 추천 도구 (무료 최우선 · 인기 유료) &amp; 핵심 요약</h2>' +
          '<div class="tools-grid">' +
            wiki.renderToolDirectory('1-3') +
            '<div class="card-panel">' +
              '<div class="panel-heading"><span>오늘 기억할 3줄 핵심</span></div>' +
              '<ul class="sum-list">' +
                '<li><span class="sum-num">1</span><span><strong>HTML</strong>은 기획서가 아니라 건물의 철근·벽체 같은 실제 뼈대 코드입니다.</span></li>' +
                '<li><span class="sum-num">2</span><span><strong>CSS는 모양(스타일)</strong>, <strong>JavaScript는 동작</strong>을 담당합니다.</span></li>' +
                '<li><span class="sum-num">3</span><span><strong>UX(사용자 경험)</strong>는 특정 언어 하나가 아니라 HTML·CSS·JS·안내 문구·속도를 모두 합친 전체 사용 경험입니다.</span></li>' +
              '</ul>' +
              renderRefs([
                { name: 'MDN: HTML · CSS · JS 입문', url: 'https://developer.mozilla.org/ko/docs/Learn_web_development' }
              ], wiki) +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 1-4: API와 JSON 데이터 통신 (E-3 카페 메뉴 조회 GET /api/menus/M-101)
  // ===========================================================================
  var MENUS_DB_1_4 = {
    'M-101': { menu_code: 'M-101', name: '아메리카노', category: '커피', price: 4500, status: '판매 중' },
    'M-204': { menu_code: 'M-204', name: '딸기라떼', category: '음료', price: 6500, status: '계절 한정' },
    'M-309': { menu_code: 'M-309', name: '치즈케이크', category: '디저트', price: 7000, status: '판매 중' }
  };

  W.registerUnit('1-4', {
    analogy: {
      tag: '1-4 역할 비유 · 카페 주문 시스템',
      text: '손님(화면)이 메뉴를 주문하면 직원(API)이 주방(서버)에 전달하고, 주방은 칸마다 이름표가 붙은 표준 트레이(JSON)에 담아 안전하게 내어줍니다.'
    },
    videos: [
      { id: 'NfJFZ6TgWeI', title: '2편) IT 필수 지식 API, 동기/비동기, JSON/XML', ch: '기술노트 with 알렉 · 17분' },
      { id: '1ID6pfTViXo', title: 'JSON은 자바스크립트 문법이 아닙니다 (2:33 ~ 7:00)', ch: '코딩애플 · 7분' }
    ],
    popups: [
      { step: '01 · 홀의 손님', title: '클라이언트 (화면 · 주문 앱)', desc: '사용자가 "메뉴 M-101 조회" 버튼을 누르면 서버로 보낼 요청을 준비합니다.', ex: '카페 주문 비유: 테이블에 앉아 원하는 메뉴 정보를 확인하고 주문하는 손님입니다.' },
      { step: '02 · 주문 직원', title: 'API 창구 (약속된 요청 주소)', desc: '정해진 주소(`GET /api/menus/M-101`)로 안전하게 주문을 전달하는 공식 창구입니다.', ex: '카페 주문 비유: 손님이 주방에 함부로 들어가지 않고 직원(API)을 통하기 때문에 안전과 보안이 지켜집니다.' },
      { step: '03 · 안쪽 주방', title: '서버 · 데이터베이스', desc: '권한을 확인한 뒤 창고(DB)에서 해당 메뉴의 이름·가격·판매 상태를 꺼냅니다.', ex: '카페 주문 비유: 재료 창고(DB)에서 해당 메뉴 정보를 꺼내 주문대로 준비하는 안쪽 주방입니다.' },
      { step: '04 · 표준 트레이', title: 'JSON 응답 데이터', desc: '`{"menu_code":"M-101","name":"아메리카노","price":4500}`처럼 이름표와 값 쌍으로 포장해 화면으로 돌려줍니다.', ex: '카페 주문 비유: 칸마다 이름표가 붙은 표준 트레이여서 어느 프로그램이 받아도 헷갈리지 않습니다.' }
    ],
    tools: [
      mkTool('VS Code 내장 API 테스트', 'Thunder Client', ['입문 추천', '무료 플랜', '윈도우 실행 가능'],
        'VS Code 안에서 바로 API 주소(URL)를 호출해 JSON 응답 결과를 깔끔하게 확인하는 가벼운 테스트 확장입니다.',
        '코드를 짜다가 이 API 주소가 정상 응답을 주는지 빠르게 확인하고 싶을 때',
        'VS Code에서 Thunder Client 설치 → 번개 아이콘 → New Request에 주소를 넣고 Send를 누르세요.',
        '가벼운 테스트에 편리하며, 로컬 전용 파일 저장이 필요하면 아래 Bruno를 고려하세요.'),
      mkTool('로컬 보안형 API 툴', 'Bruno / Hoppscotch', ['보안 유리', '오픈소스 무료', '윈도우 실행 가능'],
        '외부 클라우드 동기화 없이 내 PC 로컬 폴더에만 API 테스트 파일을 저장하는 오픈소스 도구입니다.',
        '사내 보안망 환경에서 API 키나 사내 서버 주소가 외부 클라우드로 동기화되면 안 될 때',
        'Bruno를 설치해 내 컴퓨터 폴더를 Collection으로 지정하면 요청 파일이 로컬 텍스트로 안전하게 남습니다.',
        'Git으로 백업할 때도 비밀번호·API 키는 환경변수 파일로 분리해 제외하세요.'),
      mkTool('팀 표준 API 클라이언트', 'Postman / Insomnia', ['실무 표준', '무료 플랜', '윈도우 실행 가능'],
        'API 주소, 인증 키(Header), 요청 본문(Body)을 폴더별로 정리해 두고 테스트하는 대표 API 클라이언트입니다.',
        '여러 API 호출 규칙을 모아두고 파이썬(`requests`)·JS(`fetch`) 코드로 변환해 쓰고 싶을 때',
        '요청 성공 후 오른쪽 "Code snippet"으로 파이썬 호출 코드를 자동 생성해 참고하세요.',
        '사내 기밀 API 테스트 시 클라우드 동기화(Sync) 설정을 먼저 확인하세요.'),
      mkTool('JSON 구조 시각화 · 정렬', 'VS Code 정렬 (`Shift + Alt + F`) / JSON Crack', ['입문 추천', '무료', '윈도우 실행 가능'],
        '한 줄로 뭉쳐 있는 JSON을 깔끔하게 들여쓰기하거나 계층 트리 그림으로 펼쳐 보여줍니다.',
        '복잡한 API 응답이나 MCP 설정 파일에서 쉼표(,) 하나가 빠져 에러가 났을 때',
        '사내 기밀 정보가 든 JSON은 웹사이트에 올리지 말고 VS Code 안에서 `Shift + Alt + F`로 로컬 정렬하세요.',
        '공개 JSON 구조만 눈으로 보고 싶을 때 jsoncrack.com을 활용하세요.'),
      mkTool('명령줄 즉시 호출', 'curl (윈도우 기본 내장)', ['기본 내장', '무료', '윈도우 실행 가능'],
        '터미널에서 한 줄 명령으로 서버 API나 로컬 Ollama 서버를 찔러보고 응답을 확인하는 기본 도구입니다.',
        '내 PC 로컬 AI 서버(`localhost:11434`)가 정상 작동 중인지 확인할 때',
        '터미널에 `curl https://jsonplaceholder.typicode.com/todos/1`을 입력해 JSON 응답을 바로 볼 수 있습니다.',
        '4장 AI 문서의 `curl` 예제를 읽을 줄 알면 대부분의 API 문서를 이해할 수 있습니다.'),
      mkTool('연습용 무료 공개 API', 'JSONPlaceholder', ['실습 추천', '무료', '외부 통신'],
        'API 키 없이 누구나 무료로 게시글·사용자·할 일 JSON 데이터를 받아 연습할 수 있는 공개 테스트 API입니다.',
        '실제 업무 데이터를 건드리기 전에 API 호출과 JSON 파싱을 처음 연습해 볼 때',
        '브라우저 주소창에 `jsonplaceholder.typicode.com/users/1`을 쳐보면 실제 JSON 응답이 바로 열립니다.',
        'GET 방식 공개 API는 브라우저 주소창만으로도 JSON 구조를 눈으로 익히기 좋습니다.'),
      mkTool('인기 유료 · 팀 API 플랫폼', 'Postman Basic/Pro / RapidAPI', ['인기 유료 TOP', '월 구독', '외부 통신'],
        '팀 공용 API 테스트 자동화(Postman Pro)나 외부 상용 API 마켓(RapidAPI)을 제공합니다.',
        '팀 단위로 다수 API 테스트를 공유하거나 외부 상용 API를 구독해 붙일 때',
        '유료 API 연결 시에는 반드시 월 호출 한도 알림(Billing Alert)을 먼저 설정하세요.', 'paid')
    ],
    initialState: { menu: 'M-101' },
    handlers: {
      setMenu: function (s, wiki, m) { s.menu = m; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('1-4');
      var cur = MENUS_DB_1_4[s.menu] || MENUS_DB_1_4['M-101'];

      return (
        wiki.renderJumpBar('비교 & 오해') +
        wiki.renderHeroSection(
          u,
          'API는 홀과 주방을 잇는 주문 직원,<br/>JSON은 이름표가 붙은 표준 트레이입니다.',
          '사용자 화면(손님)이 필요한 데이터를 요청할 때, 안쪽 서버(주방)와 안전하게 주문을 주고받기 위해 사용하는 두 가지 표준 약속입니다.',
          [
            { k: 'API = 주문 직원 (공식 창구)', v: '손님이 주방에 함부로 들어가지 않고, 직원을 통해 정해진 주소(`GET /api/menus/M-101`)로 안전하게 데이터를 요청합니다.' },
            { k: 'JSON = 표준 서빙 트레이', v: '`{"menu_code":"M-101","name":"아메리카노","price":4500}`처럼 칸마다 이름표를 붙여 어느 프로그램이든 헷갈리지 않고 읽습니다.' },
            { k: 'AI 도구 호출(4-2) · MCP(4-3)와의 연결', v: 'AI가 외부 앱과 대화하는 Tool Calling과 MCP 커넥터도 내부적으로는 바로 이 API와 JSON 형식으로 통신합니다.' }
          ],
          ['API', 'JSON', 'HTTP/HTTPS', '서버', '클라이언트']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">홀(클라이언트)과 주방(서버)을 왕복하는 API · JSON 흐름</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">위쪽 화살표는 주문 요청(API), 아래쪽 화살표는 포장 응답(JSON)입니다.</span><span class="hint-pill">각 일러스트를 클릭하면 설명 팝업이 열립니다</span></div>' +
            '<svg class="diag-svg" viewBox="0 0 1000 300">' +
              '<path class="flow-line" d="M 225 112 L 385 112 M 580 112 L 735 112" stroke="var(--blue)" stroke-width="2.6"/>' +
              '<path class="flow-line" d="M 735 196 L 580 196 M 385 196 L 225 196" stroke="var(--green)" stroke-width="2.6"/>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-4\',0)">' +
                '<rect x="28" y="64" width="194" height="176" rx="22" fill="var(--card)" stroke="var(--border-strong)" stroke-width="1.6"/>' +
                '<rect x="52" y="90" width="146" height="44" rx="10" fill="var(--blue-soft)"/>' +
                '<text x="125" y="117" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--blue)">메뉴 M-101 조회</text>' +
                '<text x="125" y="176" text-anchor="middle" font-size="17" font-weight="700" fill="var(--text-1)">1. 홀의 손님</text>' +
                '<text x="125" y="200" text-anchor="middle" font-size="12.5" fill="var(--text-2)">클라이언트 (화면)</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-4\',1)">' +
                '<rect x="388" y="42" width="192" height="96" rx="18" fill="var(--card)" stroke="var(--amber)" stroke-width="1.8"/>' +
                '<text x="484" y="76" text-anchor="middle" font-size="15.5" font-weight="700" fill="var(--amber)">2. 주문 직원 (API)</text>' +
                '<text x="484" y="102" text-anchor="middle" font-size="12" font-family="var(--font-mono)" fill="var(--text-2)">GET /api/menus/M-101</text>' +
                '<text x="484" y="122" text-anchor="middle" font-size="11.5" fill="var(--text-3)">주문 전달 →</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-4\',3)">' +
                '<rect x="388" y="162" width="192" height="106" rx="18" fill="var(--card)" stroke="var(--green)" stroke-width="1.8"/>' +
                '<text x="484" y="194" text-anchor="middle" font-size="15.5" font-weight="700" fill="var(--green)">4. 표준 트레이 (JSON)</text>' +
                '<rect x="406" y="206" width="156" height="44" rx="8" fill="#111114"/>' +
                '<text x="484" y="225" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="#30D158">{"code":"M-101",</text>' +
                '<text x="484" y="241" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="#F5F5F7"> "price":4500}</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-4\',2)">' +
                '<rect x="740" y="64" width="228" height="176" rx="22" fill="var(--card)" stroke="var(--border-strong)" stroke-width="1.6"/>' +
                '<ellipse cx="854" cy="100" rx="44" ry="12" fill="var(--card-2)" stroke="var(--blue)" stroke-width="1.6"/>' +
                '<path d="M810 100v42c0 7 20 12 44 12s44-5 44-12v-42" fill="none" stroke="var(--blue)" stroke-width="1.6"/>' +
                '<path d="M810 121c0 7 20 12 44 12s44-5 44-12" fill="none" stroke="var(--blue)" stroke-width="1.2" opacity="0.6"/>' +
                '<text x="854" y="186" text-anchor="middle" font-size="17" font-weight="700" fill="var(--text-1)">3. 주방 · 창고</text>' +
                '<text x="854" y="210" text-anchor="middle" font-size="12.5" fill="var(--text-2)">서버 · 데이터베이스</text>' +
              '</g>' +
            '</svg>' +
          '</div>' +
        '</section>' +

        '<section id="sec-compare" class="section-block">' +
          '<div class="eyebrow">COMPARE &amp; Q&amp;A</div>' +
          '<h2 class="sec-title">API와 JSON, 자주 헷갈리는 핵심 비교</h2>' +
          '<div class="two-col">' +
            '<div class="card-panel">' +
              '<table class="cmp-table">' +
                '<thead><tr><th>구분</th><th>카페 비유</th><th>실제 역할</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>API</td><td>주문 직원 (공식 창구)</td><td>주소(URL)와 방식(GET/POST)으로 대화</td></tr>' +
                  '<tr><td>JSON</td><td>이름표 붙은 표준 트레이</td><td>중괄호 `{}` 안에 `"키":"값"`으로 포장</td></tr>' +
                  '<tr><td>API 키</td><td>직원 전용 주방 출입증</td><td>허가된 사용자만 호출하게 막는 보안 열쇠</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. JSON은 자바스크립트에서만 쓰나요?</div><div class="qa-a"><strong>아닙니다!</strong> 이름만 자바스크립트에서 유래했을 뿐, 파이썬·엑셀·AI 설정 파일 등 거의 모든 프로그램이 표준 트레이처럼 씁니다.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. API 키를 코드에 그대로 적으면 안 되나요?</div><div class="qa-a">외부에 유출되면 다른 사람이 내 요금으로 AI를 쓸 수 있으므로 반드시 <strong>환경변수(`.env`, 5-7)</strong>에 따로 보관해야 합니다.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB · 교육용 시뮬레이션 (연습용 가상 자료)</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">왼쪽에서 카페 메뉴코드를 눌러 API에 요청을 보내고, 오른쪽에 돌아오는 표준 JSON 응답(이름·가격·판매 상태)을 확인해 보세요.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>카페 메뉴 API 요청 보내기</span><span style="color:var(--blue);">REQUEST</span></div>' +
              '<div class="lab-body">' +
                '<div class="btn-row">' +
                  Object.keys(MENUS_DB_1_4).map(function (m) {
                    return '<button type="button" class="opt-btn ' + (s.menu === m ? 'active' : '') + '" onclick="wikiAct(\'1-4\',\'setMenu\',\'' + m + '\')">' + m + ' (' + MENUS_DB_1_4[m].name + ')</button>';
                  }).join('') +
                '</div>' +
                '<pre class="code-pre">GET https://api.cafe-demo.example/api/menus/' + cur.menu_code + '\nAuthorization: Bearer ********</pre>' +
                '<div class="tip-box"><strong>확인 포인트:</strong> 요청 주소 끝의 메뉴코드만 바뀌어도 주방(서버)이 정확히 그 메뉴의 JSON 트레이를 골라 내려줍니다(4-2 Tool Calling과 바로 연결됩니다!).</div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>서버 JSON 응답 결과</span><span style="color:var(--green);">200 OK</span></div>' +
              '<div class="lab-body">' +
                '<pre class="code-pre">' + wiki.esc(JSON.stringify(cur, null, 2)) + '</pre>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-tools" class="section-block">' +
          '<div class="eyebrow">TOOLKIT &amp; SUMMARY</div>' +
          '<h2 class="sec-title">상황별 추천 도구 (무료 최우선 · 인기 유료) &amp; 핵심 요약</h2>' +
          '<div class="tools-grid">' +
            wiki.renderToolDirectory('1-4') +
            '<div class="card-panel">' +
              '<div class="panel-heading"><span>오늘 기억할 3줄 핵심</span></div>' +
              '<ul class="sum-list">' +
                '<li><span class="sum-num">1</span><span><strong>API</strong>는 홀과 주방 사이를 안전하게 잇는 주문 직원(공식 창구)입니다.</span></li>' +
                '<li><span class="sum-num">2</span><span><strong>JSON</strong>은 키와 값 이름표를 붙여 보내는 공통 데이터 포장 규격입니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>4장의 AI 함수 호출(Tool Calling)과 MCP 커넥터도 내부적으로는 API와 JSON으로 통신합니다.</span></li>' +
              '</ul>' +
              renderRefs([
                { name: 'MDN: JSON으로 작업하기', url: 'https://developer.mozilla.org/ko/docs/Learn_web_development/Core/Scripting/JSON' }
              ], wiki) +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 1-5: 프론트엔드 vs 백엔드 구조 (P0-18 비밀번호 해시 정정, E-4 손님 주문 저장)
  // ===========================================================================
  var SCENARIOS_1_5 = {
    login: {
      label: '매장 포털 로그인',
      badge: '프론트 + 백엔드 + DB',
      color: 'var(--blue)',
      steps: [
        '[프론트엔드] 사용자가 아이디·비밀번호를 입력하고 로그인 버튼을 누릅니다.',
        '[API 통신] 입력값을 HTTPS 암호화 채널로 백엔드 서버(/api/login)에 보냅니다.',
        '[백엔드] 비밀번호를 되돌릴 수 없는 해시값으로 바꿔 DB에 저장된 해시값과 비교하고, 권한을 확인해 출입증(토큰)을 발급합니다.',
        '[프론트엔드] 발급받은 출입증을 받아 관리자 전용 메뉴 화면을 열어줍니다.'
      ],
      why: '비밀번호 확인과 권한 검사를 브라우저(프론트)에서 처리하면 개발자 도구(F12)로 우회할 수 있어 반드시 뒤쪽 통제실(백엔드)이 맡습니다. 또한 비밀번호 원본을 저장하지 않고 단방향 해시(Hash)값만 비교합니다.'
    },
    filter: {
      label: '화면 목록 검색 · 정렬',
      badge: '프론트엔드 단독 처리',
      color: 'var(--green)',
      steps: [
        '[프론트엔드] 이미 브라우저에 불러온 백과사전 57개 단원 목록을 메모리에서 바로 걸러냅니다.',
        '[프론트엔드] 서버에 묻지 않고 JavaScript가 검색 결과와 다크 모드를 즉시 바꿉니다.',
        '[백엔드] 호출 없음 (서버 부담 없음 · 오프라인에서도 동작)'
      ],
      why: '화면 색상 전환, 글자 크기 조절, 소규모 목록 검색처럼 보안이 필요 없는 빠른 반응은 프론트엔드 혼자 처리하는 것이 쾌적합니다.'
    },
    save: {
      label: '손님 주문 저장 (메뉴 · 수량 · 포장 여부)',
      badge: '프론트 + 백엔드 + DB',
      color: 'var(--amber)',
      steps: [
        '[프론트엔드] 손님이 고른 메뉴(M-101), 수량(2잔), 포장 여부 입력값의 빈칸·숫자 형식을 1차 검사한 뒤 전송합니다.',
        '[백엔드] 현재 판매 상태와 단가(4,500원)를 서버 기준으로 2차 검증해 결제 금액을 안전하게 계산합니다.',
        '[데이터베이스] 검증을 통과한 주문만 고유 주문번호(PK)를 붙여 영구 저장합니다.',
        '[프론트엔드] "주문 접수 완료 (201 Created)" 응답을 받아 화면 대기번호표에 띄웁니다.'
      ],
      why: '프론트엔드에서 보낸 금액을 그대로 믿으면 변조될 수 있고, 여러 직원이 동시에 주문을 넣어도 꼬이지 않게 반드시 백엔드를 거쳐 DB에 기록해야 합니다.'
    },
    ai: {
      label: 'AI 문서 요약 요청',
      badge: '프론트 + 백엔드 + AI 엔진',
      color: 'var(--blue)',
      steps: [
        '[프론트엔드] 사용자가 운영 메모를 입력하고 "3줄 요약" 버튼을 클릭합니다.',
        '[백엔드] 서버 금고(.env)에 숨겨둔 AI API 키를 꺼내 AI 모델(또는 로컬 Ollama)을 안전하게 호출합니다.',
        '[백엔드] 모델 응답을 받아 표준 양식으로 다듬어 프론트엔드로 돌려줍니다.',
        '[프론트엔드] 결과를 화면에 깔끔하게 출력합니다.'
      ],
      why: 'AI API 키를 프론트엔드 코드에 넣으면 방문자 누구나 키를 훔쳐 쓸 수 있으므로, 외부 AI 호출은 백엔드 서버가 대행하는 것이 정석입니다.'
    }
  };

  W.registerUnit('1-5', {
    analogy: {
      tag: '1-5 역할 비유 · 건물 로비(전시장)와 뒤쪽 중앙 통제실',
      text: '방문객이 직접 보고 버튼을 누르는 로비·전시장(프론트엔드)과, 뒤쪽에서 출입 권한을 검사하고 창고에서 자료를 꺼내 주는 중앙 통제실(백엔드)의 분업 구조입니다.'
    },
    videos: [
      { id: '3JjqFeDxkoo', title: '프론트엔드? 백엔드? 초등학생도 이해하는 웹 개발 기초 개념', ch: '원투코딩 · 6분' },
      { id: 'aXi1H_4ncvs', title: '프론트엔드 백엔드란 무엇인가? | 클라이언트 서버란 무엇인가?', ch: '짐코딩 · 8분' }
    ],
    popups: [
      { step: '앞쪽 공간 · 로비와 전시장', title: '프론트엔드 (브라우저 화면)', desc: 'HTML·CSS·JavaScript(React 등)로 만들어져 사용자 눈앞에 펼쳐지는 화면과 버튼, 검색 필터 전체를 담당합니다.', ex: '건물 비유: 방문객이 직접 걸어 다니며 안내판을 읽고 버튼을 누르는 로비와 전시장입니다.' },
      { step: '보안 출입문 · 안내 데스크', title: 'API 통신 통로 (HTTP/JSON)', desc: '로비(프론트)에서 들어온 요청을 정해진 규격으로 통제실(백엔드)에 전달하고 결과를 다시 화면으로 보냅니다.', ex: '건물 비유: 방문객이 통제실에 무단 침입하지 못하도록 요청서만 주고받는 안내 데스크입니다.' },
      { step: '뒤쪽 공간 · 중앙 통제실', title: '백엔드 (서버 비즈니스 로직)', desc: 'Python(FastAPI)·Node.js·Java 등으로 짜여 로그인 해시 검증, 권한 통제, 계산, AI API 호출 등 핵심 규칙을 처리합니다.', ex: '건물 비유: 방문객 눈에 보이지 않지만 보안·출입 승인·창고 관리를 책임지는 중앙 통제실입니다.' },
      { step: '지하 금고 · 물류 창고', title: '데이터베이스 (영구 저장소)', desc: '회원 정보, 메뉴 스펙, 주문 기록처럼 서버가 꺼져도 사라지면 안 되는 데이터를 안전하게 보관합니다.', ex: '건물 비유: 통제실 직원(백엔드)만 열쇠를 가지고 출입할 수 있는 지하 보안 창고입니다.' }
    ],
    tools: [
      mkTool('현대 프론트엔드 표준', 'React / Next.js', ['실무 표준', '오픈소스 무료', '윈도우 실행 가능'],
        '화면을 버튼·카드·메뉴 같은 부품(컴포넌트)으로 조립해 대규모 웹앱을 만드는 프론트엔드 라이브러리(React)와 풀스택 프레임워크(Next.js)입니다.',
        '단일 HTML 파일을 넘어 로그인·여러 페이지·복잡한 상태 관리가 필요한 웹 서비스를 만들 때',
        '단순 도구는 HTML로 먼저 익히고, 화면이 복잡해지면 공식 템플릿으로 확장해 보세요.',
        '6-3 단원에서 단일 HTML vs 모듈 분리 vs React 선택 기준을 비교합니다.'),
      mkTool('파이썬 대표 백엔드 서버', 'Python FastAPI', ['AI 실무 추천', '오픈소스 무료', '윈도우 실행 가능'],
        '파이썬 문법으로 API 서버와 자동 테스트 문서(Swagger UI)를 동시에 만들어 주는 파이썬 백엔드 프레임워크입니다. (로컬·서버 실행)',
        '엑셀 자동화·로컬 AI(Ollama)·문서 검색(RAG) 파이썬 코드를 웹 화면에서 버튼으로 실행하게 연결할 때',
        '`pip install fastapi uvicorn` 설치 후 간단한 `main.py`를 띄우면 `/docs` 테스트 페이지가 열립니다.',
        'AI·데이터 생태계가 파이썬 중심이라 비전공자에게 가장 실용적인 백엔드 선택지입니다.'),
      mkTool('자바스크립트 백엔드', 'Node.js / Express', ['실무 표준', '오픈소스 무료', '윈도우 실행 가능'],
        '브라우저 밖 서버에서도 JavaScript를 실행하게 해 주며, 프론트엔드 빌드와 로컬 MCP 서버(`npx`) 실행의 기반이 됩니다.',
        '프론트엔드와 백엔드를 자바스크립트로 통일하거나 `npx` 기반 도구를 실행할 때',
        'nodejs.org에서 안정판인 **LTS** 버전을 설치하세요.',
        'Node.js를 깔면 5-6의 `npm`/`npx`가 함께 준비됩니다.'),
      mkTool('백엔드 올인원 무료 플랫폼', 'Supabase', ['입문 추천', '무료 플랜', '외부 클라우드'],
        '직접 백엔드 서버를 짜지 않아도 클라우드 PostgreSQL DB, 로그인 인증, 파일 저장소, 자동 API를 제공합니다.',
        '기밀이 없는 학습·사이드 프로젝트에 로그인과 공용 DB를 빠르게 붙이고 싶을 때',
        '행 수준 보안(RLS) 규칙을 반드시 켜서 본인 데이터만 접근하게 잠그세요.',
        '사내 기밀 자료는 외부 클라우드 대신 사내 서버나 로컬 DB를 사용하세요.'),
      mkTool('프론트·백 통신 점검', 'Chrome DevTools (Elements · Network)', ['기본 내장', '무료', '윈도우 실행 가능'],
        '화면 배치(프론트)는 Elements 탭에서, 서버 요청·응답(백엔드)은 Network 탭에서 분리 진단합니다.',
        '오류가 났을 때 화면 코드 문제인지(400번대), 서버 문제인지(500번대) 구분할 때',
        '`F12` → `Network` → `Fetch/XHR` 필터로 백엔드 API 통신 내역만 골라 보세요.',
        '상태 코드 401/403은 로그인·권한 문제, 404는 주소 오타, 500은 백엔드 서버 내부 오류 신호입니다.'),
      mkTool('인기 유료 · 프론트/백엔드 호스팅', 'Vercel Pro / Railway / Render', ['인기 유료 TOP', '월 과금', '외부 클라우드'],
        'GitHub 저장소를 연결해 프론트엔드(Vercel)나 파이썬·노드 백엔드 서버(Railway·Render)를 관리형으로 배포합니다.',
        '정적 웹을 넘어 실제 백엔드 서버와 DB를 24시간 운영해야 할 때',
        '무료 체험·소액 플랜으로 먼저 테스트하고, 환경변수(.env)에 비밀 키를 안전하게 분리해 넣으세요.', 'paid')
    ],
    initialState: { scenario: 'login' },
    handlers: {
      setScenario: function (s, wiki, key) { s.scenario = key; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('1-5');
      var cur = SCENARIOS_1_5[s.scenario] || SCENARIOS_1_5.login;

      return (
        wiki.renderJumpBar('비교 & 오해') +
        wiki.renderHeroSection(
          u,
          '프론트엔드는 방문객이 보는 건물 로비,<br/>백엔드는 뒤쪽에서 통제하는 중앙 통제실입니다.',
          '웹 서비스는 사용자가 보고 클릭하는 앞면(프론트엔드)과, 보안 검사·계산·데이터 저장을 맡는 뒷면(백엔드)이 역할을 나눠 안전하게 협력합니다.',
          [
            { k: '프론트엔드 = 로비 · 전시장 (브라우저)', v: 'HTML·CSS·JS로 화면을 그리고 클릭에 반응합니다. 코드가 사용자 브라우저에 내려오므로 비밀 키를 숨길 수 없습니다.' },
            { k: '백엔드 = 중앙 통제실 (서버)', v: 'Python·Node.js 등으로 서버 안에서만 돌아갑니다. 로그인 해시 검증, 권한 확인, DB 저장, AI API 키 관리를 처리합니다.' },
            { k: '왜 둘을 나눌까?', v: '보안(열쇠 숨기기), 성능(화면은 빠르게), 유지보수(화면과 서버 로직 분리) 세 가지를 함께 지키기 위해서입니다.' }
          ],
          ['프론트엔드', '백엔드', 'API', '서버', '클라이언트']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">앞면(프론트)과 뒷면(백엔드)이 보안 경계를 두고 협력하는 구조</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">가운데 점선(보안 경계선) 왼쪽은 브라우저에 공개되는 영역, 오른쪽은 서버만 접근하는 보호 영역입니다.</span><span class="hint-pill">각 영역을 클릭하면 설명 팝업이 열립니다</span></div>' +
            '<svg class="diag-svg" viewBox="0 0 1000 310">' +
              '<line x1="415" y1="24" x2="415" y2="286" stroke="var(--amber)" stroke-width="2" stroke-dasharray="6 6" opacity="0.7"/>' +
              '<text x="415" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--amber)">보안 경계선 (API 창구)</text>' +
              '<path class="flow-line" d="M 255 150 L 330 150 M 500 150 L 552 150 M 752 150 L 798 150" stroke="var(--blue)" stroke-width="2.5"/>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-5\',0)">' +
                '<rect x="26" y="64" width="226" height="172" rx="20" fill="var(--card)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<rect x="46" y="84" width="186" height="24" rx="7" fill="var(--blue-soft)"/>' +
                '<text x="139" y="100" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--blue)">브라우저 (HTML · CSS · JS)</text>' +
                '<rect x="46" y="118" width="84" height="44" rx="8" fill="var(--card-2)"/>' +
                '<rect x="142" y="118" width="90" height="44" rx="8" fill="var(--card-2)"/>' +
                '<text x="139" y="196" text-anchor="middle" font-size="17" font-weight="700" fill="var(--text-1)">1. 프론트엔드</text>' +
                '<text x="139" y="218" text-anchor="middle" font-size="12" fill="var(--text-2)">방문객이 보는 로비 · 전시장</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-5\',1)">' +
                '<rect x="334" y="102" width="162" height="96" rx="18" fill="var(--card)" stroke="var(--amber)" stroke-width="1.8"/>' +
                '<text x="415" y="140" text-anchor="middle" font-size="15" font-weight="700" fill="var(--amber)">2. API 데스크</text>' +
                '<text x="415" y="164" text-anchor="middle" font-size="11.5" font-family="var(--font-mono)" fill="var(--text-2)">HTTPS · JSON</text>' +
                '<text x="415" y="182" text-anchor="middle" font-size="11" fill="var(--text-3)">요청 · 응답 교환</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-5\',2)">' +
                '<rect x="556" y="64" width="194" height="172" rx="20" fill="var(--card)" stroke="var(--green)" stroke-width="1.8"/>' +
                '<rect x="576" y="86" width="154" height="24" rx="7" fill="var(--green-soft)"/>' +
                '<text x="653" y="102" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--green)">인증 · 계산 · API 키 보관</text>' +
                '<rect x="576" y="120" width="154" height="40" rx="8" fill="#111114"/>' +
                '<text x="653" y="144" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="#30D158">Python / Node.js</text>' +
                '<text x="653" y="196" text-anchor="middle" font-size="17" font-weight="700" fill="var(--text-1)">3. 백엔드 서버</text>' +
                '<text x="653" y="218" text-anchor="middle" font-size="12" fill="var(--text-2)">뒤쪽 중앙 통제실</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-5\',3)">' +
                '<rect x="802" y="64" width="172" height="172" rx="20" fill="var(--card)" stroke="var(--border-strong)" stroke-width="1.6"/>' +
                '<ellipse cx="888" cy="102" rx="38" ry="11" fill="var(--card-2)" stroke="var(--blue)" stroke-width="1.6"/>' +
                '<path d="M850 102v42c0 6 17 11 38 11s38-5 38-11v-42" fill="none" stroke="var(--blue)" stroke-width="1.6"/>' +
                '<text x="888" y="196" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">4. 데이터베이스</text>' +
                '<text x="888" y="218" text-anchor="middle" font-size="12" fill="var(--text-2)">지하 보안 창고</text>' +
              '</g>' +
            '</svg>' +
          '</div>' +
        '</section>' +

        '<section id="sec-compare" class="section-block">' +
          '<div class="eyebrow">COMPARE &amp; Q&amp;A</div>' +
          '<h2 class="sec-title">프론트엔드 · 백엔드 · 풀스택 한눈에 비교</h2>' +
          '<div class="two-col">' +
            '<div class="card-panel">' +
              '<table class="cmp-table">' +
                '<thead><tr><th>영역</th><th>실행 위치</th><th>주요 기술 · 역할</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>프론트엔드</td><td>사용자 브라우저 (PC·폰)</td><td>HTML · CSS · JS · React / 화면·클릭 반응</td></tr>' +
                  '<tr><td>백엔드</td><td>원격 · 사내 서버 컴퓨터</td><td>Python · Node · Java / 인증·DB·AI 키 보호</td></tr>' +
                  '<tr><td>풀스택</td><td>프론트 + 백엔드 모두</td><td>화면·서버·DB 배포까지 함께 구성</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. 왜 브라우저(프론트)에서 바로 DB에 접속하면 안 되나요?</div><div class="qa-a">브라우저 코드는 <strong>F12 개발자 도구로 누구나 그대로 열어볼 수 있기 때문</strong>입니다. DB 비밀번호가 노출되면 타인이 데이터를 함부로 수정하거나 지울 수 있습니다.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. 지금 보고 있는 이 백과사전은 프론트엔드인가요?</div><div class="qa-a"><strong>맞습니다!</strong> 로그인이나 공용 DB 저장이 필요 없는 읽기·체험용 도구이므로 프론트엔드(HTML/JS)만으로 가볍고 무료(GitHub Pages)로 운영할 수 있습니다.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB · 교육용 시뮬레이션 (연습용 가상 자료)</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">왼쪽에서 4가지 상황을 클릭해 보세요. 프론트엔드 혼자 처리하는 작업과 반드시 백엔드 통제실을 거치는 작업의 차이를 비교할 수 있습니다.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>시나리오 선택</span><span style="color:var(--blue);">SCENARIO</span></div>' +
              '<div class="lab-body">' +
                '<div class="btn-row">' +
                  Object.keys(SCENARIOS_1_5).map(function (k) {
                    return '<button type="button" class="opt-btn ' + (s.scenario === k ? 'active' : '') + '" onclick="wikiAct(\'1-5\',\'setScenario\',\'' + k + '\')">' + wiki.esc(SCENARIOS_1_5[k].label) + '</button>';
                  }).join('') +
                '</div>' +
                '<div class="tip-box"><strong>왜 이렇게 나눌까요?</strong><br/>' + wiki.esc(cur.why) + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>요청 처리 경로 시뮬레이션</span><span style="color:' + cur.color + ';">' + wiki.esc(cur.badge) + '</span></div>' +
              '<div class="lab-body">' +
                '<pre class="code-pre">' + wiki.esc(cur.steps.join('\n\n')) + '</pre>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-tools" class="section-block">' +
          '<div class="eyebrow">TOOLKIT &amp; SUMMARY</div>' +
          '<h2 class="sec-title">상황별 추천 도구 (무료 최우선 · 인기 유료) &amp; 핵심 요약</h2>' +
          '<div class="tools-grid">' +
            wiki.renderToolDirectory('1-5') +
            '<div class="card-panel">' +
              '<div class="panel-heading"><span>오늘 기억할 3줄 핵심</span></div>' +
              '<ul class="sum-list">' +
                '<li><span class="sum-num">1</span><span><strong>프론트엔드</strong>는 방문객이 보는 로비(브라우저 화면)이며, 코드가 사용자에게 공개됩니다.</span></li>' +
                '<li><span class="sum-num">2</span><span><strong>백엔드</strong>는 뒤쪽 통제실(서버)로, 비밀번호 해시 검증·DB 저장·API 키 보호를 담당합니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>백과사전·계산기처럼 비밀 데이터가 없다면 프론트엔드만으로 무료 정적 배포가 가능합니다.</span></li>' +
              '</ul>' +
              renderRefs([
                { name: 'FastAPI 공식 문서', url: 'https://fastapi.tiangolo.com/' },
                { name: 'OWASP 비밀번호 저장(해시) 가이드', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html' }
              ], wiki) +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 1-6: 로컬 환경과 클라우드 서버 (P1-4 Ollama NO_CLOUD, P1-25 공개 저장소 주의, 보안 과장 정리)
  // ===========================================================================
  function diagnose1_6(s) {
    if (s.offline) {
      return {
        env: '로컬 환경 (내 PC 단독 실행)',
        color: 'var(--green)',
        stack: '내 PC HTML + Python 로컬 실행 + Ollama(`OLLAMA_NO_CLOUD=1`) / LM Studio',
        reason: '인터넷이 끊긴 폐쇄망 환경이므로 외부 클라우드는 연결할 수 없습니다. 내 PC에서 독립 실행되는 로컬 도구가 적합하며, PC 분실·접근 권한·악성코드는 별도 관리해야 합니다.'
      };
    }
    if (s.secret && s.share) {
      return {
        env: '사내 온프레미스 서버 (사내 내부망 전용)',
        color: 'var(--amber)',
        stack: '회사 전산실 GPU/웹 서버 + Docker + Open WebUI (사내 IP 전용)',
        reason: '대외비 자료를 외부 클라우드에 올릴 수 없으면서 팀원들과 함께 써야 하므로, 회사 내부망에만 열리는 온프레미스 서버 구성이 정석입니다.'
      };
    }
    if (s.secret && !s.share) {
      return {
        env: '로컬 환경 (내 책상 PC 작업실)',
        color: 'var(--green)',
        stack: '내 윈도우 PC 로컬 폴더 + VS Code + Ollama 로컬 AI(`OLLAMA_NO_CLOUD=1`)',
        reason: '기밀 데이터를 혼자 안전하게 다루는 목적이므로, 외부 AI 서버로 전송하지 않는 로컬 환경이 적합합니다. (단, Ollama 클라우드 모델 비활성화와 PC 자체 보안 관리는 필수)'
      };
    }
    if (s.share && s.zeroCost) {
      return {
        env: '무료 정적 클라우드 (GitHub Pages · Cloudflare Pages)',
        color: 'var(--blue)',
        stack: 'GitHub Pages(공개 저장소) / Cloudflare Pages(비공개 저장소 가능)',
        reason: '기밀이 없는 자료를 폰·PC 어디서나 주소(URL)로 열어보려면 정적 클라우드 호스팅이 효율적입니다. 단, GitHub Pages 무료 배포는 저장소와 과거 커밋까지 공개되므로 기밀 파일은 절대 올리지 마세요.'
      };
    }
    return {
      env: '하이브리드 · 관리형 클라우드 (AWS · Vercel · Supabase)',
      color: 'var(--blue)',
      stack: 'Vercel(화면) + Railway/Supabase(서버·DB) + 승인된 클라우드 AI API',
      reason: '여러 사용자가 24시간 접속해 데이터를 주고받아야 하므로 클라우드 서버가 효율적입니다. 회사 업무 도입 시 보안 규정과 비용 한도를 먼저 확인하세요.'
    };
  }

  W.registerUnit('1-6', {
    analogy: {
      tag: '1-6 역할 비유 · 내 책상 개인 작업실과 대형 전문 센터',
      text: '외부 서버로 자료를 보내지 않고 내 책상에서 다루는 개인 작업실(로컬 PC), 회사 안에 꾸린 팀 전용 보안실(온프레미스), 필요할 때 빌려 쓰는 대형 전문 센터(클라우드)의 선택 기준입니다.'
    },
    videos: [
      { id: 'exewHoMNjsQ', title: '클라우드 컴퓨팅 한 방 정리 [안될과학-긴급과학 X AWS]', ch: '안될과학 · 9분' },
      { id: 'et8iYuidWuU', title: '온프레미스 vs 클라우드, 어떤 기준으로 선택해야 할까?', ch: '쉐어드IT · 9분' }
    ],
    popups: [
      { step: '내 책상 작업실', title: '로컬 환경 (내 PC · `localhost`)', desc: '내 컴퓨터의 CPU·GPU·SSD 안에서 프로그램과 AI가 직접 돌아갑니다. 외부 AI 서버로 데이터를 보내지 않으며 인터넷 없이도 동작합니다. (단, PC 분실·악성코드·접근 권한·Ollama 클라우드 모델 설정은 별도 관리 필요)', ex: '작업실 비유: 내 책상 위 개인 작업실입니다. 내 PC의 파이썬 스크립트와 로컬 Ollama가 대표적입니다.' },
      { step: '사내 공용 작업실', title: '온프레미스 (사내 자체 서버)', desc: '회사 전산실에 직접 서버를 설치하고 사내 인트라넷에 연결된 직원들만 접속해 쓰는 형태입니다.', ex: '작업실 비유: 회사 건물 안에 차려 둔 팀 전용 보안실입니다. 초기 장비비와 관리 인력이 들지만 내부 통제력이 높습니다.' },
      { step: '대형 전문 센터', title: '클라우드 환경 (AWS · GitHub Pages · 웹 AI)', desc: '대형 데이터센터 서버와 저장 공간을 인터넷으로 빌려 씁니다. 단, GitHub Pages 무료 배포는 저장소가 공개되어 소스와 과거 커밋까지 누구나 보며, 비공개 저장소라도 외부 클라우드임을 기억하세요.', ex: '작업실 비유: 장비를 직접 사지 않고 필요할 때마다 외부 공용 센터의 공간과 계산력을 빌려 쓰는 방식입니다.' },
      { step: '현실적 선택 전략', title: '하이브리드 (보안 + 편의 조합)', desc: '대외비 자료는 로컬/온프레미스에서 다루고, 공개해도 되는 웹 문서나 가상 학습 자료만 클라우드를 쓰는 혼합 전략이 실용적입니다.', ex: '작업실 비유: 대외비 자료는 내 작업실에서 다루고, 외부 공유 자료만 대형 센터에 올리는 방식입니다.' }
    ],
    tools: [
      mkTool('무료 정적 웹 클라우드 (공개 저장소 주의)', 'GitHub Pages', ['입문 1순위', '무료', '외부 클라우드'],
        'HTML·CSS·JS 웹앱을 GitHub에 올리면 HTTPS 웹사이트로 무료 배포해 줍니다. **※ 무료 배포는 저장소가 공개(Public)되어 소스 코드와 과거 커밋 이력까지 누구나 볼 수 있으므로 기밀·API 키 업로드 절대 금지!**',
        '기밀이 없는 개인 백과사전·가이드·가상 연습 사이트를 무료로 폰과 PC에서 열어보고 싶을 때',
        '저장소 Settings → Pages → `main` 브랜치 선택 후 Save를 누르면 HTTPS 주소가 생성됩니다.',
        '코드를 숨기고 싶다면 비공개 저장소를 지원하는 아래 Cloudflare Pages를 쓰세요(단, 비공개 저장소도 외부 클라우드).'),
      mkTool('비공개 저장소 정적 클라우드', 'Cloudflare Pages', ['무료 플랜', '비공개 저장소 지원', '외부 클라우드'],
        'GitHub 비공개(Private) 저장소와 무료 연결해 웹을 배포하고, 이메일 인증 잠금(Access)까지 설정할 수 있습니다.',
        '소스를 공개하지 않고 내 개인 학습용 웹사이트를 띄우고 싶을 때',
        'Workers & Pages에서 GitHub 비공개 저장소를 연결하면 수정할 때마다 자동 배포됩니다.',
        '비공개 저장소라도 외부 클라우드 서버이므로 회사 대외비 파일은 올리지 마세요.'),
      mkTool('내 PC 로컬 AI 엔진 (클라우드 OFF 필수)', 'Ollama / LM Studio', ['보안 유리', '무료', '윈도우 실행 가능'],
        '내 윈도우 PC 안에서 오픈웨이트 AI 모델(3-3 표 참고)을 직접 실행합니다. **※ 기밀 자료를 다룰 PC에서는 Ollama 설정에서 Cloud를 끄거나 `OLLAMA_NO_CLOUD=1`을 설정하고, 이름에 `cloud`가 붙은 모델은 쓰지 마세요.**',
        '실제 업무 자료처럼 외부 AI 서버에 보내면 안 되는 문서를 로컬 PC에서 처리할 때',
        'GUI가 편하면 LM Studio를, 파이썬·자동화(7장)와 연결하려면 Ollama를 설치하세요.',
        '로컬 AI는 API 호출비가 0원이지만 GPU 장비비·전기료·PC 자체 보안 관리는 별도로 필요합니다.'),
      mkTool('로컬·서버 통일 상자', 'Docker Desktop / Podman', ['실무 필수', '개인 무료·오픈소스', '윈도우 실행 가능'],
        '내 PC에서 테스트한 자동화 툴(n8n)이나 사내 AI 화면(Open WebUI)을 컨테이너로 묶어 서버로 그대로 옮깁니다.',
        'PC와 서버 환경 차이로 생기는 실행 오류를 줄이고 싶을 때',
        '대기업 사내 PC에서는 Docker Desktop 유료 라이선스 기준을 확인하고 Podman이나 WSL 순정 엔진을 대안으로 씁니다.',
        '개인 PC 실행 시 `127.0.0.1` 포트 잠금을 걸어 같은 네트워크 무단 접속을 막으세요(5-8).'),
      mkTool('윈도우 속 리눅스 작업실', 'WSL2 (Windows Subsystem for Linux)', ['기본 내장', '무료', '윈도우 실행 가능'],
        '윈도우 PC 안에 리눅스 환경을 띄워 클라우드 서버와 유사한 환경에서 로컬 테스트를 수행합니다.',
        '리눅스 기준 서버 명령어나 도커를 윈도우에서 연습할 때',
        'PowerShell(관리자)에서 `wsl --install` 실행 후 재부팅하면 Ubuntu가 설치됩니다.',
        'VS Code의 WSL 확장으로 리눅스 폴더 코드를 편하게 편집할 수 있습니다.'),
      mkTool('인기 유료 · 글로벌 클라우드 · GPU 임대', 'AWS / Azure / Google Cloud / RunPod', ['인기 유료 TOP', '종량제', '외부 클라우드'],
        '기업용 클라우드 인프라·전용 AI(Bedrock·Azure OpenAI·Vertex AI) 또는 시간제 클라우드 GPU(RunPod)를 제공합니다.',
        '기업 보안 계약 하에 대규모 클라우드 서비스를 운영하거나 임시 대형 GPU 테스트가 필요할 때',
        '클라우드 서버·GPU는 켜둔 시간만큼 과금되므로 예산 알림(Billing Alert)과 작업 후 종료(Terminate) 습관이 필수입니다.', 'paid')
    ],
    initialState: { secret: true, share: false, offline: false, zeroCost: true },
    handlers: {
      toggle: function (s, wiki, key, checked) { s[key] = !!checked; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('1-6');
      var res = diagnose1_6(s);

      return (
        wiki.renderJumpBar('비교 & 오해') +
        wiki.renderHeroSection(
          u,
          '로컬은 내 책상 개인 작업실,<br/>클라우드는 필요할 때 빌려 쓰는 대형 전문 센터입니다.',
          '프로그램이나 AI를 "어디서 실행할 것인가"에 따라 보안 범위, 비용 구조, 공유 편의성이 달라집니다. 로컬·온프레미스·클라우드의 차이와 공개 저장소 주의사항을 익힙니다.',
          [
            { k: '로컬 (Local · `localhost`)', v: '내 PC 안에서 직접 실행해 외부 AI 서버로 데이터를 보내지 않습니다. 단, PC 분실·악성코드·권한 관리와 <strong>Ollama `OLLAMA_NO_CLOUD=1`</strong> 설정은 별도로 챙겨야 합니다.' },
            { k: '온프레미스 (On-Premise)', v: '회사 건물 전산실에 서버 장비를 직접 설치해 운영하는 방식입니다. 사내 내부망 공유와 기밀 통제에 유리합니다.' },
            { k: '클라우드 & 공개 저장소 주의', v: 'GitHub Pages 무료 배포는 <strong>저장소가 공개되어 소스 코드와 과거 커밋까지 누구나 볼 수 있습니다.</strong> 비공개 저장소라도 외부 클라우드임을 유의하세요.' }
          ],
          ['로컬', '클라우드', '서버', '도커', 'GitHub']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">내부 통제(로컬) ↔ 외부 공유(클라우드) 스펙트럼 4단계</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">왼쪽으로 갈수록 내부 통제가 강하고, 오른쪽으로 갈수록 어디서나 접근·확장이 쉬워집니다.</span><span class="hint-pill">각 환경 카드를 클릭하면 설명 팝업이 열립니다</span></div>' +
            '<svg class="diag-svg" viewBox="0 0 1000 310">' +
              '<path class="flow-line" d="M 225 148 L 270 148 M 472 148 L 518 148 M 720 148 L 766 148" stroke="var(--blue)" stroke-width="2.4"/>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-6\',0)">' +
                '<rect x="24" y="56" width="200" height="186" rx="20" fill="var(--card)" stroke="var(--green)" stroke-width="1.8"/>' +
                '<rect x="74" y="82" width="100" height="62" rx="10" fill="var(--green-soft)" stroke="var(--green)" stroke-width="1.5"/>' +
                '<text x="124" y="118" text-anchor="middle" font-size="12" font-weight="700" font-family="var(--font-mono)" fill="var(--green)">localhost</text>' +
                '<text x="124" y="184" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">1. 로컬 PC</text>' +
                '<text x="124" y="206" text-anchor="middle" font-size="12" fill="var(--text-2)">내 책상 개인 작업실</text>' +
                '<text x="124" y="226" text-anchor="middle" font-size="11" fill="var(--green)">외부 AI 서버 미전송</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-6\',1)">' +
                '<rect x="274" y="56" width="196" height="186" rx="20" fill="var(--card)" stroke="var(--amber)" stroke-width="1.8"/>' +
                '<rect x="326" y="78" width="92" height="70" rx="10" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="1.5"/>' +
                '<path d="M342 98h60M342 114h60M342 130h40" stroke="var(--amber)" stroke-width="2.4" stroke-linecap="round"/>' +
                '<text x="372" y="184" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">2. 온프레미스</text>' +
                '<text x="372" y="206" text-anchor="middle" font-size="12" fill="var(--text-2)">사내 전산실 보안 서버</text>' +
                '<text x="372" y="226" text-anchor="middle" font-size="11" fill="var(--amber)">사내망 팀 공유</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-6\',2)">' +
                '<rect x="522" y="56" width="196" height="186" rx="20" fill="var(--card)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<path d="M582 132h78a20 20 0 0 0 2-40 28 28 0 0 0-54-6 18 18 0 0 0-26 16 16 16 0 0 0 0 30z" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.6"/>' +
                '<text x="620" y="184" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">3. 클라우드</text>' +
                '<text x="620" y="206" text-anchor="middle" font-size="12" fill="var(--text-2)">대형 전문 데이터센터</text>' +
                '<text x="620" y="226" text-anchor="middle" font-size="11" fill="var(--blue)">24시간 원격 접속</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-6\',3)">' +
                '<rect x="770" y="56" width="206" height="186" rx="20" fill="var(--card)" stroke="var(--border-strong)" stroke-width="1.6"/>' +
                '<rect x="796" y="84" width="66" height="56" rx="10" fill="var(--green-soft)" stroke="var(--green)" stroke-width="1.3"/>' +
                '<text x="829" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="var(--green)">기밀</text>' +
                '<rect x="884" y="84" width="66" height="56" rx="10" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.3"/>' +
                '<text x="917" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="var(--blue)">공유</text>' +
                '<text x="873" y="184" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">4. 하이브리드</text>' +
                '<text x="873" y="206" text-anchor="middle" font-size="12" fill="var(--text-2)">로컬 + 클라우드 혼합</text>' +
                '<text x="873" y="226" text-anchor="middle" font-size="11" fill="var(--text-3)">실무 균형 전략</text>' +
              '</g>' +
            '</svg>' +
          '</div>' +
        '</section>' +

        '<section id="sec-compare" class="section-block">' +
          '<div class="eyebrow">COMPARE &amp; Q&amp;A</div>' +
          '<h2 class="sec-title">로컬 vs 온프레미스 vs 클라우드 핵심 비교</h2>' +
          '<div class="two-col">' +
            '<div class="card-panel">' +
              '<table class="cmp-table">' +
                '<thead><tr><th>환경</th><th>장점</th><th>한계 · 주의점</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>로컬 PC</td><td>외부 AI 서버 미전송, API 비용 0원</td><td>PC 꺼지면 타인 접속 불가, PC 자체 보안·장비 사양 관리 필요</td></tr>' +
                  '<tr><td>온프레미스</td><td>사내망 팀 공유, 내부 보안 통제</td><td>초기 서버 구매비·전력·전산 관리 인력 필요</td></tr>' +
                  '<tr><td>클라우드</td><td>폰·PC 어디서나 접속, 즉시 확장</td><td>외부 서버 전송·공개 저장소 노출 주의, 규정 확인 필수</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. GitHub Pages 무료 배포에 올린 파일은 누구까지 볼 수 있나요?</div><div class="qa-a">무료 GitHub Pages는 <strong>공개(Public) 저장소</strong> 기반이므로 웹사이트 화면뿐 아니라 <strong>소스 코드와 과거 커밋 이력까지 전 세계 누구나 볼 수 있습니다.</strong> API 키나 사내 기밀·실제 시험 데이터는 절대 올리면 안 됩니다.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. 로컬 AI(Ollama)를 쓰면 인터넷으로 아무 데이터도 안 나가나요?</div><div class="qa-a"><strong>주의할 점이 있습니다!</strong> Ollama에는 외부 서버에서 도는 `cloud` 모델이 포함되어 있습니다. 기밀 자료를 다룰 PC에서는 설정에서 Cloud를 끄거나 <strong>`OLLAMA_NO_CLOUD=1`</strong>을 설정하고 `cloud`가 붙은 모델은 쓰지 마세요(3-5 상세).</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB · 교육용 시뮬레이션</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">업무 조건에 맞게 왼쪽 4개 스위치를 켜고 꺼보세요. 오른쪽에서 알맞은 실행 환경과 주의사항을 비교할 수 있습니다.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>업무 조건 스위치</span><span style="color:var(--blue);">CONDITIONS</span></div>' +
              '<div class="lab-body">' +
                '<label class="ios-toggle-row"><span><strong>사내 대외비 · 기밀 자료 포함</strong> (외부 전송 금지)</span><input type="checkbox" class="ios-switch" ' + (s.secret ? 'checked' : '') + ' onchange="wikiAct(\'1-6\',\'toggle\',\'secret\',this.checked)" /></label>' +
                '<label class="ios-toggle-row"><span><strong>여러 기기(폰·PC) · 동료와 링크 공유</strong> 필요</span><input type="checkbox" class="ios-switch" ' + (s.share ? 'checked' : '') + ' onchange="wikiAct(\'1-6\',\'toggle\',\'share\',this.checked)" /></label>' +
                '<label class="ios-toggle-row"><span><strong>인터넷 끊긴 폐쇄망</strong>에서 오프라인 실행</span><input type="checkbox" class="ios-switch" ' + (s.offline ? 'checked' : '') + ' onchange="wikiAct(\'1-6\',\'toggle\',\'offline\',this.checked)" /></label>' +
                '<label class="ios-toggle-row"><span><strong>고정 서버 임대비 0원</strong> 우선</span><input type="checkbox" class="ios-switch" ' + (s.zeroCost ? 'checked' : '') + ' onchange="wikiAct(\'1-6\',\'toggle\',\'zeroCost\',this.checked)" /></label>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>추천 실행 환경 진단</span><span style="color:' + res.color + ';">RECOMMENDED</span></div>' +
              '<div class="lab-body">' +
                '<div style="padding:16px;border-radius:14px;background:var(--card-2);border-left:4px solid ' + res.color + ';">' +
                  '<div style="font-size:12px;font-weight:700;color:' + res.color + ';margin-bottom:4px;">추천 아키텍처</div>' +
                  '<div style="font-size:18px;font-weight:700;color:var(--text-1);">' + wiki.esc(res.env) + '</div>' +
                '</div>' +
                '<pre class="code-pre">추천 도구 조합:\n' + wiki.esc(res.stack) + '</pre>' +
                '<div class="tip-box"><strong>진단 근거:</strong> ' + wiki.esc(res.reason) + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-tools" class="section-block">' +
          '<div class="eyebrow">TOOLKIT &amp; SUMMARY</div>' +
          '<h2 class="sec-title">상황별 추천 도구 (무료 최우선 · 인기 유료) &amp; 핵심 요약</h2>' +
          '<div class="tools-grid">' +
            wiki.renderToolDirectory('1-6') +
            '<div class="card-panel">' +
              '<div class="panel-heading"><span>오늘 기억할 3줄 핵심</span></div>' +
              '<ul class="sum-list">' +
                '<li><span class="sum-num">1</span><span><strong>로컬(`localhost`)</strong>은 외부 AI 서버로 데이터를 보내지 않지만 PC 보안과 <strong>`OLLAMA_NO_CLOUD=1`</strong> 설정은 따로 챙겨야 합니다.</span></li>' +
                '<li><span class="sum-num">2</span><span><strong>GitHub Pages 무료 배포</strong>는 저장소가 공개되어 소스·과거 커밋까지 누구나 보므로 기밀 자료를 절대 올리지 마세요.</span></li>' +
                '<li><span class="sum-num">3</span><span>실무에서는 <strong>기밀 업무=로컬/온프레미스, 공개 웹·가상 학습=클라우드</strong>로 나누어 쓰는 것이 안전합니다.</span></li>' +
              '</ul>' +
              renderRefs([
                { name: 'Ollama FAQ (클라우드 비활성화)', url: 'https://docs.ollama.com/faq' },
                { name: 'GitHub Pages 공개 범위 안내', url: 'https://docs.github.com/ko/pages/getting-started-with-github-pages/about-github-pages' }
              ], wiki) +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 1-7: 데이터베이스(DB)와 SQL 기초 (E-5 cafe_menus 6종 교체, P0-10 SQLite MCP 보안 경고)
  // ===========================================================================
  var LAB1_7_ROWS = [
    { menu_code: 'M-101', name: '아메리카노', category: '커피', price: 4500, status: '판매 중' },
    { menu_code: 'M-102', name: '카페라떼', category: '커피', price: 5000, status: '판매 중' },
    { menu_code: 'M-204', name: '딸기라떼', category: '음료', price: 6500, status: '계절 한정' },
    { menu_code: 'M-205', name: '레몬에이드', category: '음료', price: 6000, status: '판매 중' },
    { menu_code: 'M-309', name: '치즈케이크', category: '디저트', price: 7000, status: '판매 중' },
    { menu_code: 'M-310', name: '말차쿠키', category: '디저트', price: 3500, status: '출시 준비' }
  ];

  function buildSql1_7(l) {
    var selectPart = l.cols === 'all' ? '*' : 'menu_code, name, category, price';
    var whereClause = '';
    if (l.filter === 'coffee') whereClause = "\nWHERE category = '커피'";
    else if (l.filter === 'price6k') whereClause = '\nWHERE price >= 6000';
    else if (l.filter === 'selling') whereClause = "\nWHERE status = '판매 중'";
    var orderClause = l.sort === 'price_desc' ? '\nORDER BY price DESC;' : '\nORDER BY menu_code ASC;';
    return 'SELECT ' + selectPart + '\nFROM cafe_menus' + whereClause + orderClause;
  }

  W.registerUnit('1-7', {
    analogy: {
      tag: '1-7 역할 비유 · 자동화 물류 창고와 창고 지시서',
      text: '수만 건의 기록이 구역별 선반(테이블)과 고유 바코드(기본키)로 정리된 자동화 물류 창고(DB)에서, 관리자(DBMS)에게 정확한 지시서(SQL)를 건네면 원하는 기록만 빠르게 찾아 꺼내줍니다.'
    },
    videos: [
      { id: 'IAMdPn3YCG4', title: '데이터베이스? SQL? NoSQL? 4분만에 정리해드립니다 (0:20 ~ 3:10)', ch: '조코딩 · 4분' },
      { id: 'muOKnEIUA8Y', title: '개발 필수 지식 데이터베이스 DB · SQL 개념 한 번에 이해', ch: '기술노트 with 알렉 · 10분' }
    ],
    popups: [
      { step: '01 · 창고 지시서', title: 'SQL 질문 작성 (`SELECT` · `WHERE`)', desc: '사람이 읽기 쉬운 영어 문장 형태(SQL)로 "어느 선반에서, 어떤 조건의 자료를, 어떤 순서로 꺼내줘"라고 요청합니다.', ex: '창고 비유: "카페 메뉴 선반(`FROM cafe_menus`)에서 6,000원 이상(`WHERE price >= 6000`)만 가격순(`ORDER BY`)으로 꺼내와!"' },
      { step: '02 · 자동화 창고 관리자', title: 'DBMS 엔진 (PostgreSQL · SQLite)', desc: '지시서(SQL)를 받아 문법과 권한을 확인하고, 인덱스(색인)를 활용해 조건에 맞는 데이터를 빠르게 찾아오는 관리 프로그램입니다.', ex: '창고 비유: 여러 직원이 동시에 조회·수정해도 자료가 꼬이지 않게 교통정리해 주는 창고 관리 시스템입니다.' },
      { step: '03 · 규격 선반과 바코드', title: '테이블 · 행(Row) · 열(Col) · 기본키(PK)', desc: '엑셀 시트처럼 가로(행=데이터 1건)와 세로(열=항목)로 정리되며, 각 행을 중복 없이 구분하는 고유 번호가 기본키(PK)입니다.', ex: '창고 비유: 메뉴마다 찍힌 고유 코드(`M-101`) 덕분에 이름이 비슷한 메뉴가 많아도 헷갈리지 않습니다.' },
      { step: '04 · 정제된 출고 결과', title: '조회 표 · JSON 응답 반환', desc: '조건에 맞는 행들만 추려 표 형태로 돌려주며, 웹앱이나 파이썬 스크립트가 이 결과를 받아 화면·보고서로 보여줍니다.', ex: '창고 비유: 창고 전체를 들고 오지 않고, 지시서에 적힌 메뉴 몇 개만 깔끔하게 추려 출고대에 올려줍니다.' }
    ],
    tools: [
      mkTool('초경량 로컬 파일 DB', 'SQLite & DB Browser for SQLite', ['입문 1순위', '오픈소스 무료', '윈도우 실행 가능'],
        '복잡한 DB 서버 설치 없이 단일 파일(`.db`) 하나로 관계형 DB와 SQL을 바로 실습할 수 있습니다. 파이썬에도 기본 내장되어 있습니다. (로컬 실행)',
        '복잡한 서버 세팅 없이 내 PC에서 SQL을 처음 연습하거나 소규모 로컬 도구 저장소가 필요할 때',
        'DB Browser for SQLite를 설치해 CSV 파일을 불러온 뒤 "SQL 실행" 탭에서 `SELECT` 문을 쳐보세요.',
        '엑셀 시트가 수십만 행을 넘어 무거워질 때 SQLite로 옮겨 조회하면 훨씬 쾌적하게 필터링됩니다.'),
      mkTool('오픈소스 관계형 DB 표준', 'PostgreSQL', ['실무 표준', '오픈소스 무료', '윈도우 실행 가능'],
        '안정성·확장성과 AI 벡터 검색(`pgvector`) 확장까지 갖춘 대표 오픈소스 관계형 데이터베이스입니다.',
        '팀 공용 백엔드 서버를 운영하거나 일반 표(SQL)와 RAG 벡터 검색을 한 DB에서 다루고 싶을 때',
        '로컬 설치 또는 Supabase 무료 플랜으로 PostgreSQL을 바로 체험해 볼 수 있습니다.',
        '운영 DB 연결 시에는 반드시 `SELECT`만 허용한 읽기 전용 계정(`readonly_user`)을 분리해 쓰세요.'),
      mkTool('만능 무료 DB 관리 GUI', 'DBeaver Community', ['실무 필수', '오픈소스 무료', '윈도우 실행 가능'],
        'SQLite, PostgreSQL, MySQL, Oracle, MS SQL까지 여러 DB를 하나의 윈도우 프로그램에서 표처럼 조회하고 SQL을 실행합니다.',
        '내가 만든 SQLite·PostgreSQL 안의 표와 관계를 눈으로 보며 SQL 쿼리를 작성할 때',
        '운영 DB에 연결할 때는 연결 설정에서 반드시 `Read-Only(읽기 전용)` 옵션을 켜 실수 삭제를 예방하세요.',
        'ER 다이어그램 탭으로 테이블 간 연결 관계를 그림으로 한눈에 볼 수 있습니다.'),
      mkTool('설치 없는 무료 SQL 연습장', 'SQLiteOnline / W3Schools SQL Tryit', ['입문 추천', '무료', '웹 실행'],
        '프로그램 설치 없이 웹 브라우저에서 샘플 표를 대상으로 `SELECT`, `WHERE`, `ORDER BY`를 눌러보며 익힙니다.',
        'PC에 프로그램을 깔지 않고 10분 만에 SQL 문법 감각을 손으로 익히고 싶을 때',
        'w3schools.com/sql에서 "Try it Yourself"를 눌러 조건 숫자를 바꿔가며 실행해 보세요.',
        '새로고침하면 샘플 데이터가 초기화되므로 부담 없이 실험할 수 있습니다.'),
      mkTool('CSV · 엑셀 초고속 SQL 분석기', 'DuckDB', ['데이터 분석 추천', '오픈소스 무료', '윈도우 실행 가능'],
        '대용량 CSV·엑셀·Parquet 파일을 DB로 옮길 필요 없이 파일 경로에 바로 SQL을 날려 빠르게 집계하는 분석 전용 로컬 DB입니다.',
        '엑셀이 버벅이는 대용량 로그·매출 CSV 파일을 파이썬이나 SQL 한 줄로 집계할 때',
        '`pip install duckdb` 설치 후 `duckdb.sql("SELECT * FROM \'data.csv\' LIMIT 10")` 한 줄로 바로 조회됩니다.',
        '7-1 파이썬 자동화에서 데이터가 수십만 행 이상 커졌을 때 좋은 대안입니다.'),
      mkTool('복사본 DB 직접 조회 · 나만의 읽기 전용 MCP (4-4 연계)', 'DB Browser for SQLite 직접 조회 / 직접 만든 읽기 전용 서버', ['보안 안전', '오픈소스 무료', '윈도우 실행 가능'],
        '운영 DB 원본에 AI를 바로 연결하지 말고, 먼저 복사본 파일을 **DB Browser for SQLite**로 직접 확인하거나 4-4 실습처럼 조회 함수만 넣은 **나만의 읽기 전용 파이썬 서버(`my_menu_server.py`)**를 연결하는 것이 안전합니다. (※ 옛 예제 DB MCP 서버들은 보관 처리되고 보안 약점이 알려져 새로 설치하지 마세요)',
        'SQL 기초를 익힌 뒤 연습용 복사본 표를 안전하게 조회하거나 AI와 연동해 볼 때',
        '1단계로 복사본 파일을 DB Browser로 직접 열어 `SELECT`를 실행해 보고, AI 연동이 필요하면 4-4의 30줄 읽기 전용 서버 실습으로 이어가세요.',
        'AI가 만든 SQL 문장의 `SELECT`·`WHERE` 조건이 내 의도와 맞는지 실행 전 눈으로 확인하세요.', 'free'),
      mkTool('인기 유료 · 전문 SQL IDE · 관리형 클라우드 DB', 'JetBrains DataGrip / AWS RDS / BigQuery', ['인기 유료 TOP', '구독·종량제', '기업 표준'],
        '전문 SQL 편집기(DataGrip), 자동 백업 관리형 DB(AWS RDS), 대용량 데이터 창고(BigQuery)입니다.',
        '개인 실습을 넘어 팀·기업 규모 데이터베이스를 안정적으로 운영하거나 대용량 빅데이터를 집계할 때',
        'BigQuery는 스캔 용량 기준 과금이므로 `SELECT *` 대신 필요한 열 이름만 지정하는 습관이 중요합니다.', 'paid')
    ],
    initialState: { cols: 'core', filter: 'all', sort: 'price_desc' },
    handlers: {
      setOpt: function (s, wiki, key, val) { s[key] = val; wiki.renderMain(); },
      copySql: function (s, wiki) { wiki.copyText(buildSql1_7(s), '생성된 SQL 쿼리가 복사되었습니다.'); }
    },
    render: function (u, wiki) {
      var l = wiki.getLabState('1-7');
      var sqlText = buildSql1_7(l);
      var rows = LAB1_7_ROWS.filter(function (r) {
        if (l.filter === 'coffee') return r.category === '커피';
        if (l.filter === 'price6k') return r.price >= 6000;
        if (l.filter === 'selling') return r.status === '판매 중';
        return true;
      }).slice();
      rows.sort(function (a, b) {
        if (l.sort === 'price_desc') return b.price - a.price;
        return a.menu_code.localeCompare(b.menu_code);
      });

      return (
        wiki.renderJumpBar('비교 & 오해') +
        wiki.renderHeroSection(
          u,
          '데이터베이스는 자동화 물류 창고,<br/>SQL은 원하는 기록만 정확히 꺼내는 지시서입니다.',
          '엑셀 파일 하나로는 여러 명이 동시에 고치거나 수십만 건을 빠르게 찾기 어렵습니다. 데이터를 체계적으로 보관하는 창고가 데이터베이스(DB), 그 창고에 요청하는 표준 언어가 SQL입니다.',
          [
            { k: '데이터베이스(DB) = 자동화 물류 창고', v: '여러 사람이 동시에 접속해도 데이터가 깨지지 않게 표(테이블) 단위로 대량 기록을 보관합니다.' },
            { k: '기본키(PK) = 중복 없는 고유 바코드', v: '메뉴코드(`M-101`)나 주문번호처럼 각 행을 유일하게 구분해 주는 식별 번호로, 엉뚱한 행이 수정되는 사고를 막습니다.' },
            { k: 'SQL 4대 핵심 동사 (CRUD)', v: '조회(`SELECT`) · 추가(`INSERT`) · 수정(`UPDATE`) · 삭제(`DELETE`) 4가지만 알면 실무 SQL 구조의 핵심이 읽힙니다.' }
          ],
          ['백엔드', '서버', 'API', 'JSON', '로컬']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">SQL 지시서가 창고(DB)에서 원하는 표만 꺼내오는 4단계</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">사람·웹앱·AI가 보낸 SQL 문장이 DBMS 관리자를 거쳐 조건에 맞는 행만 추려 나오는 흐름입니다.</span><span class="hint-pill">각 일러스트를 클릭하면 설명 팝업이 열립니다</span></div>' +
            '<svg class="diag-svg" viewBox="0 0 1000 310">' +
              '<path class="flow-line" d="M 224 148 L 274 148" stroke="var(--blue)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 468 148 L 518 148" stroke="var(--amber)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 738 148 L 784 148" stroke="var(--green)" stroke-width="2.5"/>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-7\',0)">' +
                '<rect x="24" y="60" width="198" height="176" rx="20" fill="var(--card)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<rect x="42" y="82" width="162" height="62" rx="10" fill="#111114"/>' +
                '<text x="54" y="102" font-size="11" font-family="var(--font-mono)" fill="#0A84FF">SELECT *</text>' +
                '<text x="54" y="118" font-size="11" font-family="var(--font-mono)" fill="#F5F5F7">FROM cafe_menus</text>' +
                '<text x="54" y="134" font-size="11" font-family="var(--font-mono)" fill="#30D158">WHERE price&gt;=6000</text>' +
                '<text x="123" y="182" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">1. SQL 지시서</text>' +
                '<text x="123" y="205" text-anchor="middle" font-size="12" fill="var(--text-2)">조건 · 정렬 규칙 요청</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-7\',1)">' +
                '<rect x="278" y="60" width="188" height="176" rx="20" fill="var(--card)" stroke="var(--amber)" stroke-width="1.8"/>' +
                '<circle cx="372" cy="112" r="30" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="1.8"/>' +
                '<text x="372" y="117" text-anchor="middle" font-size="12.5" font-weight="700" font-family="var(--font-mono)" fill="var(--amber)">DBMS</text>' +
                '<text x="372" y="182" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">2. 창고 관리자</text>' +
                '<text x="372" y="205" text-anchor="middle" font-size="12" fill="var(--text-2)">PostgreSQL · SQLite</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-7\',2)">' +
                '<rect x="522" y="48" width="214" height="200" rx="20" fill="var(--card)" stroke="var(--border-strong)" stroke-width="1.6"/>' +
                '<rect x="540" y="68" width="178" height="24" rx="6" fill="var(--blue-soft)"/>' +
                '<text x="629" y="84" text-anchor="middle" font-size="11" font-weight="700" font-family="var(--font-mono)" fill="var(--blue)">PK | 메뉴명 | 분류 | 가격</text>' +
                '<rect x="540" y="98" width="178" height="22" rx="5" fill="var(--card-2)"/>' +
                '<text x="629" y="113" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="var(--text-3)">M-101 | 아메리카노 | 4500</text>' +
                '<rect x="540" y="125" width="178" height="22" rx="5" fill="var(--green-soft)"/>' +
                '<text x="629" y="140" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="var(--green)">M-204 | 딸기라떼 | 6500</text>' +
                '<rect x="540" y="152" width="178" height="22" rx="5" fill="var(--green-soft)"/>' +
                '<text x="629" y="167" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="var(--green)">M-309 | 치즈케이크 | 7000</text>' +
                '<text x="629" y="206" text-anchor="middle" font-size="16" font-weight="700" fill="var(--text-1)">3. 테이블 선반 (DB)</text>' +
                '<text x="629" y="228" text-anchor="middle" font-size="12" fill="var(--text-2)">행 · 열 · 고유 바코드(PK)</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-7\',3)">' +
                '<rect x="788" y="60" width="188" height="176" rx="20" fill="var(--card)" stroke="var(--green)" stroke-width="1.8"/>' +
                '<rect x="808" y="84" width="148" height="24" rx="6" fill="var(--green-soft)"/>' +
                '<text x="882" y="100" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--green)">조건 일치 3건 추출</text>' +
                '<rect x="808" y="116" width="148" height="14" rx="4" fill="var(--card-2)"/>' +
                '<rect x="808" y="136" width="118" height="14" rx="4" fill="var(--card-2)"/>' +
                '<text x="882" y="182" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--green)">4. 결과 반환</text>' +
                '<text x="882" y="205" text-anchor="middle" font-size="12" fill="var(--text-2)">웹 화면 · 엑셀 · 요약</text>' +
              '</g>' +
            '</svg>' +
          '</div>' +
        '</section>' +

        '<section id="sec-compare" class="section-block">' +
          '<div class="eyebrow">COMPARE &amp; Q&amp;A</div>' +
          '<h2 class="sec-title">엑셀 vs 관계형 DB(SQL) vs 문서형 DB(NoSQL) 비교</h2>' +
          '<div class="two-col">' +
            '<div class="card-panel">' +
              '<table class="cmp-table">' +
                '<thead><tr><th>구분</th><th>장점 · 구조</th><th>어울리는 업무</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>엑셀 · CSV</td><td>누구나 바로 눈으로 보고 편집 가능</td><td>소규모 표 계산, 개인 분석 보고서(7-1)</td></tr>' +
                  '<tr><td>SQL (관계형)</td><td>정확한 표 구조 · 다중 접속 · 고속 검색</td><td>매장 메뉴·주문, 재고, 회원, 사내 ERP</td></tr>' +
                  '<tr><td>NoSQL (문서형)</td><td>JSON처럼 항목이 자유롭게 변함</td><td>로그 수집, 비정형 문서, 채팅 기록</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. AI 시대에도 SQL을 직접 다 외워야 하나요?</div><div class="qa-a"><strong>외울 필요 없습니다!</strong> 단, AI가 짜준 SQL에서 <code>SELECT</code>(무엇을) · <code>FROM</code>(어디서) · <code>WHERE</code>(어떤 조건)가 내 의도와 맞는지 읽고 검증할 줄 알면 충분합니다.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. 실무에서 가장 위험한 SQL 실수는 무엇인가요?</div><div class="qa-a"><code>UPDATE</code>나 <code>DELETE</code> 뒤에 <strong><code>WHERE</code> 조건을 빼먹는 것</strong>입니다! 조건을 안 적으면 표 전체 행이 한 번에 바뀌거나 지워지므로 항상 <code>SELECT</code>로 먼저 대상 행을 확인하세요.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB · 교육용 시뮬레이션 (연습용 가상 자료)</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">왼쪽에서 카페 메뉴 표(`cafe_menus`)의 조회 열(`SELECT`), 필터 조건(`WHERE`), 정렬(`ORDER BY`)을 클릭해 보세요. 오른쪽 SQL 지시서와 조회 결과가 실시간으로 바뀝니다.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>SQL 지시서 조립기</span><span style="color:var(--blue);">QUERY BUILDER</span></div>' +
              '<div class="lab-body">' +
                '<div>' +
                  '<div class="field-lbl">1. 꺼낼 항목 선택 (SELECT)</div>' +
                  '<div class="btn-row">' +
                    '<button type="button" class="opt-btn ' + (l.cols === 'core' ? 'active' : '') + '" onclick="wikiAct(\'1-7\',\'setOpt\',\'cols\',\'core\')">핵심 4개 열만</button>' +
                    '<button type="button" class="opt-btn ' + (l.cols === 'all' ? 'active' : '') + '" onclick="wikiAct(\'1-7\',\'setOpt\',\'cols\',\'all\')">전체 열 (SELECT *)</button>' +
                  '</div>' +
                '</div>' +
                '<div>' +
                  '<div class="field-lbl">2. 필터 조건 (WHERE)</div>' +
                  '<div class="btn-row">' +
                    '<button type="button" class="opt-btn ' + (l.filter === 'all' ? 'active' : '') + '" onclick="wikiAct(\'1-7\',\'setOpt\',\'filter\',\'all\')">전체 메뉴</button>' +
                    '<button type="button" class="opt-btn ' + (l.filter === 'coffee' ? 'active' : '') + '" onclick="wikiAct(\'1-7\',\'setOpt\',\'filter\',\'coffee\')">커피만</button>' +
                    '<button type="button" class="opt-btn ' + (l.filter === 'price6k' ? 'active' : '') + '" onclick="wikiAct(\'1-7\',\'setOpt\',\'filter\',\'price6k\')">6,000원 이상</button>' +
                    '<button type="button" class="opt-btn ' + (l.filter === 'selling' ? 'active' : '') + '" onclick="wikiAct(\'1-7\',\'setOpt\',\'filter\',\'selling\')">판매 중만</button>' +
                  '</div>' +
                '</div>' +
                '<div>' +
                  '<div class="field-lbl">3. 정렬 순서 (ORDER BY)</div>' +
                  '<div class="btn-row">' +
                    '<button type="button" class="opt-btn ' + (l.sort === 'price_desc' ? 'active' : '') + '" onclick="wikiAct(\'1-7\',\'setOpt\',\'sort\',\'price_desc\')">가격 높은순 (DESC)</button>' +
                    '<button type="button" class="opt-btn ' + (l.sort === 'code_asc' ? 'active' : '') + '" onclick="wikiAct(\'1-7\',\'setOpt\',\'sort\',\'code_asc\')">메뉴코드순 (ASC)</button>' +
                  '</div>' +
                '</div>' +
                '<div class="tip-box"><strong>읽는 법:</strong> SQL은 위에서부터 "<strong>무엇을(SELECT) · 어디서(FROM) · 어떤 조건으로(WHERE) · 어떻게 정렬(ORDER BY)</strong>" 4줄 구조로 읽으면 됩니다.</div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head">' +
                '<span>실행 SQL &amp; 조회 결과 (' + rows.length + '건)</span>' +
                '<button type="button" class="pill-btn" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'1-7\',\'copySql\')">SQL 복사</button>' +
              '</div>' +
              '<div class="lab-body">' +
                '<pre class="code-pre">' + wiki.esc(sqlText) + '</pre>' +
                '<div style="overflow-x:auto;">' +
                  '<table class="cmp-table" style="font-size:13px;">' +
                    '<thead><tr><th>메뉴코드(PK)</th><th>이름</th><th>분류</th><th>가격</th>' + (l.cols === 'all' ? '<th>상태</th>' : '') + '</tr></thead>' +
                    '<tbody>' +
                      rows.map(function (r) {
                        return '<tr><td>' + wiki.esc(r.menu_code) + '</td><td>' + wiki.esc(r.name) + '</td><td>' + wiki.esc(r.category) + '</td><td>' + r.price.toLocaleString() + '원</td>' + (l.cols === 'all' ? '<td>' + wiki.esc(r.status) + '</td>' : '') + '</tr>';
                      }).join('') +
                    '</tbody>' +
                  '</table>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-tools" class="section-block">' +
          '<div class="eyebrow">TOOLKIT &amp; SUMMARY</div>' +
          '<h2 class="sec-title">상황별 추천 도구 (무료 최우선 · 인기 유료) &amp; 핵심 요약</h2>' +
          '<div class="tools-grid">' +
            wiki.renderToolDirectory('1-7') +
            '<div class="card-panel">' +
              '<div class="panel-heading"><span>오늘 기억할 3줄 핵심</span></div>' +
              '<ul class="sum-list">' +
                '<li><span class="sum-num">1</span><span><strong>데이터베이스(DB)</strong>는 여러 명이 동시에 안전하게 쓰는 자동화 물류 창고입니다.</span></li>' +
                '<li><span class="sum-num">2</span><span><strong>SQL</strong>은 `SELECT · FROM · WHERE · ORDER BY` 4줄로 원하는 데이터만 꺼내는 지시서입니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>운영 DB를 조회할 때는 항상 <strong>DB 복사본 또는 읽기 전용 계정</strong>을 쓰고, `UPDATE`/`DELETE` 전 `WHERE` 조건을 확인하세요.</span></li>' +
              '</ul>' +
              renderRefs([
                { name: 'SQLite 공식 문서', url: 'https://www.sqlite.org/docs.html' },
                { name: 'PostgreSQL 공식 문서', url: 'https://www.postgresql.org/docs/' }
              ], wiki) +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 1-8: HTTP/HTTPS와 보안 인증서 (P0-14, P0-15, P1-18 크롬 아이콘, E-6 Cafe2026!#/M-101)
  // ===========================================================================
  var PAYLOADS_1_8 = {
    login: { label: '매장 포털 로그인', plain: 'POST /login\nid=cafe_mgr&pw=Cafe2026!#', enc: 'TLSv1.3 AES-256-GCM:\n8f3a9c10e7b241d9a4c601f8e2b7934c51a0...' },
    api: { label: 'AI API 키 호출', plain: 'GET /v1/models\nAuthorization: Bearer sk-demo-9xK2mP7...', enc: 'TLSv1.3 AES-256-GCM:\n4c19d7e02b88f16a3e5509bc71d4e8a209ff...' },
    report: { label: '매장 메뉴 정보 업로드', plain: 'POST /upload\nmenu=M-101&price=4500&status=selling', enc: 'TLSv1.3 AES-256-GCM:\n9a72b4f18c03d5e6712a8b40f9c12e34a8d1...' }
  };

  W.registerUnit('1-8', {
    analogy: {
      tag: '1-8 역할 비유 · 누구나 읽는 투명 엽서(HTTP) vs 도메인 소유 확인 후 잠근 보안 가방(HTTPS)',
      text: '중간에서 내용을 읽을 수 있는 일반 엽서(HTTP)와 달리, 브라우저가 신뢰하는 인증 기관(CA)의 인증서로 도메인 소유를 확인한 뒤 암호화해 배송하는 보안 가방(HTTPS)으로 통신 구간을 보호합니다.'
    },
    videos: [
      { id: 'gbTknWju8H4', title: 'HTTP와 HTTPS 차이점 (현업에 적용하는 CS 5탄)', ch: 'Code ON 코드온 · 4분' },
      { id: 'VySxqJ_PEb8', title: 'SSL이란? SSL 인증서 알아보기 - http://와 https://의 차이', ch: '미셸의 홈페이지 콘서트 · 8분' }
    ],
    popups: [
      { step: '01 · 보안 연결 요청', title: '브라우저 접속 (`https://`)', desc: '사용자가 주소창에 웹사이트를 입력하면 브라우저가 먼저 "암호화(TLS)로 대화하자"고 서버에 신호를 보냅니다.', ex: '우편 비유: 중요한 서류를 보내기 전에 "자물쇠 달린 보안 가방으로 주고받읍시다"라고 확인하는 단계입니다.' },
      { step: '02 · 도메인 소유 확인 (오해 주의!)', title: 'SSL/TLS 인증서 & 브라우저 신뢰 인증 기관(CA)', desc: '브라우저와 운영체제가 신뢰 목록에 넣은 민간·비영리 **인증 기관(CA)**이 발급한 인증서로 **"이 서버가 해당 도메인의 주인임"**을 확인합니다. <strong>단, 사이트 운영자가 믿을 만한지(피싱 여부)까지는 보증하지 않습니다.</strong>', ex: '주의: 피싱 사이트도 비슷한 도메인으로 무료 HTTPS 인증서를 달 수 있으므로 주소창의 도메인 철자를 꼭 확인해야 합니다.' },
      { step: '03 · 1회용 열쇠 교환', title: 'TLS 핸드셰이크 (암호화 키 합의)', desc: '인증서 확인이 끝나면 브라우저와 서버 둘만 아는 1회용 암호화 열쇠(세션 키)를 안전하게 나눠 갖습니다.', ex: '우편 비유: 오직 발신자와 수신자 둘만 열 수 있는 특수 비밀번호를 사전에 맞추는 과정입니다.' },
      { step: '04 · 암호화 데이터 전송', title: 'HTTPS 통신 구간 보호', desc: '오가는 비밀번호, 문서, API 키가 암호문으로 잠겨 전송되므로 공용 Wi-Fi 중간 경로에서 가로채기·변조 위험을 크게 줄입니다.', ex: '우편 비유: 투명 엽서(HTTP) 대신 잠긴 보안 가방(HTTPS)에 넣어 전송하는 단계입니다.' }
    ],
    tools: [
      mkTool('브라우저 내장 보안 인증서 검사', 'Chrome / Edge 주소창 왼쪽 아이콘 & Security 탭', ['입문 1순위', '기본 내장', '윈도우 실행 가능'],
        '크롬(117 버전~)은 기존 자물쇠 대신 **설정 모양(조절) 아이콘**으로 바뀌었습니다. 주소창 왼쪽 아이콘을 누르면 연결 보안 상태와 인증서 발급 기관·만료일을 바로 확인할 수 있습니다.',
        '접속한 사이트가 HTTPS 암호화 연결인지, 인증서 만료일은 정상인지 확인할 때',
        '주소창 왼쪽 아이콘 클릭 → "이 연결은 안전합니다" → "인증서가 유효함"에서 발급 기관(CA)과 만료일을 확인하세요.',
        '`F12` → `Security` 탭에서도 TLS 버전과 인증서 상태를 볼 수 있습니다.'),
      mkTool('무료 HTTPS 인증서 발급', "Let's Encrypt (Certbot)", ['실무 표준', '무료', '오픈소스'],
        'HTTPS 보안 인증서(SSL/TLS)를 누구나 무료로 발급받고 자동 갱신할 수 있게 해 주는 비영리 인증 기관(CA)입니다.',
        '개인 서버나 사내 외부 공개 서버에 정식 HTTPS를 적용할 때',
        'GitHub Pages, Vercel, Cloudflare Pages를 쓰면 내부적으로 무료 HTTPS가 자동 발급·갱신됩니다.',
        '피싱 사이트도 무료 인증서를 받을 수 있으므로 HTTPS 여부와 별개로 도메인 철자를 항상 확인하세요.'),
      mkTool('무료 HTTPS · 웹 보안', 'Cloudflare (무료 SSL/TLS)', ['입문 추천', '무료 플랜', '외부 클라우드'],
        '내 도메인을 연결하면 자동으로 무료 HTTPS 인증서와 기본 트래픽 보호를 적용해 줍니다.',
        '개인 도메인 웹사이트에 간편하게 HTTPS를 적용하고 싶을 때',
        'SSL/TLS 암호화 모드는 가급적 `Full (strict)`로 맞추는 것이 안전합니다.',
        '`Always Use HTTPS`를 켜두면 `http://` 접속을 자동으로 `https://`로 전환합니다.'),
      mkTool('웹사이트 HTTPS 등급 진단', 'Qualys SSL Labs (SSL Server Test)', ['보안 점검', '무료', '웹 실행'],
        '도메인을 입력하면 인증서 유효성과 구형 취약 암호화(TLS 1.0/1.1) 차단 여부를 점검해 등급을 매겨 줍니다.',
        '배포한 공개 웹 서비스의 HTTPS 설정에 허점이 없는지 객관적으로 점검할 때',
        'ssllabs.com/ssltest에 공개 도메인을 입력해 리포트를 확인하세요.',
        'TLS 1.2 이상과 TLS 1.3 지원 여부를 우선 확인합니다.'),
      mkTool('로컬 개발용 HTTPS 인증서', 'mkcert', ['개발 추천', '오픈소스 무료', '윈도우 실행 가능'],
        '내 PC(`localhost`)에서 HTTPS가 필요한 기능을 테스트할 때 로컬 신뢰 인증서를 생성해 줍니다.',
        '로컬 개발 환경에서 HTTPS 전용 브라우저 기능을 테스트할 때',
        '생성된 개인 비밀키 파일은 절대 외부나 GitHub에 올리지 마세요.',
        '일반적인 정적 HTML 백과사전·파이썬 실습에는 굳이 필요하지 않습니다.'),
      mkTool('터미널 인증서 확인', 'OpenSSL / `curl -vI` (기본 내장)', ['실무 도구', '무료', '윈도우 실행 가능'],
        '터미널 한 줄로 HTTP 상태 코드, TLS 버전, 인증서 만료일을 텍스트로 확인합니다.',
        '회사 PC 파이썬/Git에서 `SSL Certificate Error`가 뜰 때 원인을 확인할 때',
        '`cmd`에서 `curl -vI https://www.google.com`을 쳐서 TLS 핸드셰이크 정보를 볼 수 있습니다.',
        '사내 보안 방화벽(프록시)이 HTTPS를 중간 검사하는 회사 PC에서는 IT팀 안내에 따라 사내 루트 인증서를 등록해야 오류가 풀립니다.'),
      mkTool('인기 유료 · 기업 상용 인증서 · 비밀번호 금고', 'DigiCert / 1Password Business', ['인기 유료 TOP', '기업 보안', '구독형'],
        '법인 실체를 심사하는 기업용 인증서(OV/EV)나 팀 비밀번호·API 키를 안전하게 관리하는 금고 서비스입니다.',
        '금융·공식 기업 포털 운영 또는 팀 비밀번호·키를 안전하게 공유·관리할 때',
        'HTTPS 통신을 적용해도 비밀번호를 메신저나 엑셀 평문으로 공유하면 취약하므로 전용 금고 습관이 중요합니다.', 'paid')
    ],
    initialState: { protocol: 'https', cert: 'valid', payload: 'login' },
    handlers: {
      setOpt: function (s, wiki, key, val) { s[key] = val; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var l = wiki.getLabState('1-8');
      var pay = PAYLOADS_1_8[l.payload] || PAYLOADS_1_8.login;
      var isHttp = l.protocol === 'http';
      var isBadCert = !isHttp && l.cert === 'expired';

      var barText = isHttp
        ? 'http://portal.cafe-demo.example  ·  주의 요함 (암호화 없음)'
        : (isBadCert ? 'https://portal.cafe-demo.example  ·  연결이 비공개로 설정되어 있지 않음 (차단)' : 'https://portal.cafe-demo.example  ·  연결 보안 정상 (TLS 1.3 인증서 유효)');
      var barColor = isHttp ? 'var(--amber)' : (isBadCert ? 'var(--red)' : 'var(--green)');
      var barBg = isHttp ? 'var(--amber-soft)' : (isBadCert ? 'var(--red-soft)' : 'var(--green-soft)');

      var sniffText = isHttp
        ? '[경고 · 공용 Wi-Fi 도청 시 평문 그대로 노출됨]\n\n' + pay.plain
        : (isBadCert
          ? '[브라우저 전송 차단 · SSL_ERROR_CERT_EXPIRED]\n\n인증서가 만료되었거나 신뢰할 수 없어 브라우저가 데이터 전송을 사전에 막았습니다.'
          : '[암호화 전송 · 중간에서 가로채도 내용을 읽기 어려운 암호문]\n\n' + pay.enc);

      return (
        wiki.renderJumpBar('비교 & 오해') +
        wiki.renderHeroSection(
          u,
          'HTTP는 누구나 읽는 투명 엽서,<br/>HTTPS는 도메인 소유 확인 후 암호화한 보안 가방입니다.',
          '웹 브라우저와 서버가 문서를 주고받는 약속이 HTTP이고, 여기에 암호화(SSL/TLS)와 도메인 소유 확인 인증서를 더한 표준이 HTTPS입니다.',
          [
            { k: 'HTTP (암호화 없음 · 구형)', v: '아이디·비밀번호와 문서를 평문 그대로 보냅니다. 공용 Wi-Fi 같은 중간 경로에서 엿보거나 변조당할 위험이 큽니다.' },
            { k: 'HTTPS = HTTP + TLS 암호화', v: '통신 구간의 데이터를 암호문으로 보호하고 중간 변조를 탐지합니다. 크롬 등에서는 <strong>주소창 왼쪽 아이콘</strong>을 눌러 연결 보안 상태를 확인합니다.' },
            { k: 'SSL/TLS 인증서 & CA의 정확한 의미', v: '브라우저가 신뢰하는 인증 기관(CA)이 <strong>"이 서버가 그 도메인의 주인임"을 확인해 줄 뿐, 사이트 운영자가 믿을 만한지(피싱 여부)까지는 보증하지 않습니다.</strong>' }
          ],
          ['HTTP/HTTPS', 'DNS', 'API', '서버', '클라이언트']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">브라우저가 인증서를 확인하고 HTTPS 암호화 통신을 여는 4단계</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">페이지가 열리기 직전에 도메인 소유 인증서 확인과 1회용 열쇠 교환이 자동으로 진행됩니다.</span><span class="hint-pill">각 단계를 클릭하면 설명 팝업이 열립니다</span></div>' +
            '<svg class="diag-svg" viewBox="0 0 1000 310">' +
              '<path class="flow-line" d="M 224 148 L 274 148" stroke="var(--blue)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 472 148 L 522 148" stroke="var(--amber)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 722 148 L 772 148" stroke="var(--green)" stroke-width="2.5"/>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-8\',0)">' +
                '<rect x="24" y="60" width="198" height="176" rx="20" fill="var(--card)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<rect x="44" y="88" width="158" height="32" rx="8" fill="var(--blue-soft)"/>' +
                '<text x="123" y="108" text-anchor="middle" font-size="11.5" font-weight="700" font-family="var(--font-mono)" fill="var(--blue)">https://site.example</text>' +
                '<text x="123" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">1. 보안 접속 요청</text>' +
                '<text x="123" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">TLS 암호화 대화 제안</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-8\',1)">' +
                '<rect x="278" y="60" width="192" height="176" rx="20" fill="var(--card)" stroke="var(--amber)" stroke-width="1.8"/>' +
                '<rect x="336" y="78" width="76" height="62" rx="10" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="1.5"/>' +
                '<text x="374" y="106" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--amber)">CA 확인</text>' +
                '<text x="374" y="124" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="var(--text-2)">SSL/TLS</text>' +
                '<text x="374" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">2. 인증서 검증</text>' +
                '<text x="374" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">도메인 주인 여부 확인</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-8\',2)">' +
                '<rect x="526" y="60" width="194" height="176" rx="20" fill="var(--card)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<circle cx="602" cy="108" r="18" fill="none" stroke="var(--blue)" stroke-width="2.2"/>' +
                '<path d="M620 108h42M648 108v12M658 108v8" stroke="var(--blue)" stroke-width="2.4" stroke-linecap="round"/>' +
                '<text x="623" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">3. 암호 키 교환</text>' +
                '<text x="623" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">1회용 세션 키 합의</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-8\',3)">' +
                '<rect x="776" y="60" width="200" height="176" rx="20" fill="var(--card)" stroke="var(--green)" stroke-width="1.8"/>' +
                '<rect x="844" y="96" width="64" height="46" rx="10" fill="var(--green-soft)" stroke="var(--green)" stroke-width="1.8"/>' +
                '<path d="M858 96v-12a18 18 0 0 1 36 0v12" fill="none" stroke="var(--green)" stroke-width="2.2"/>' +
                '<text x="876" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--green)">4. 암호화 통신</text>' +
                '<text x="876" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">중간 도청 · 변조 방어</text>' +
              '</g>' +
            '</svg>' +
          '</div>' +
        '</section>' +

        '<section id="sec-compare" class="section-block">' +
          '<div class="eyebrow">COMPARE &amp; Q&amp;A</div>' +
          '<h2 class="sec-title">HTTP · HTTPS · 사내 보안 인증서 핵심 비교</h2>' +
          '<div class="two-col">' +
            '<div class="card-panel">' +
              '<table class="cmp-table">' +
                '<thead><tr><th>구분</th><th>포트 · 특징</th><th>보안 수준</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>HTTP</td><td>80번 포트 · 평문 전송</td><td>공용망 도청·변조 위험 (로그인 금지)</td></tr>' +
                  '<tr><td>HTTPS</td><td>443번 포트 · TLS 암호화</td><td>통신 구간 암호화 + 도메인 소유 확인 (표준)</td></tr>' +
                  '<tr><td>사내 인증서</td><td>사내망 전용 CA 발급</td><td>회사 PC에 사내 루트 인증서 등록 시 신뢰</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. 주소창에 HTTPS 연결이 정상으로 뜨면 무조건 믿을 수 있는 사이트인가요?</div><div class="qa-a"><strong>아닙니다!</strong> HTTPS는 "통신 구간이 암호화되었고 이 서버가 해당 도메인의 주인"이라는 뜻이지, <strong>사이트 운영자가 믿을 만하다는 보증이 아닙니다.</strong> 피싱 사이트도 무료 HTTPS를 달 수 있으므로 반드시 <strong>도메인 철자(예: `naver.com`)</strong>를 확인하세요.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. 집 PC에선 잘 되던 파이썬/Git이 왜 회사 PC에서만 SSL 오류가 나나요?</div><div class="qa-a">회사 보안 방화벽(프록시)이 악성코드 검사를 위해 <strong>사내 자체 인증서</strong>로 통신을 중계하는 경우가 많습니다. 이때 IT팀 안내에 따라 파이썬·Git에 사내 루트 인증서를 등록하면 해결됩니다.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB · 교육용 시뮬레이션 (연습용 가상 자료)</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">왼쪽에서 통신 방식(HTTP vs HTTPS), 인증서 상태, 전송 데이터를 바꿔보세요. 오른쪽에서 주소창 반응과 공용 Wi-Fi 도청자가 보게 되는 패킷 차이를 비교할 수 있습니다.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>통신 보안 조건 설정</span><span style="color:var(--blue);">SIMULATOR</span></div>' +
              '<div class="lab-body">' +
                '<div>' +
                  '<div class="field-lbl">1. 프로토콜 선택</div>' +
                  '<div class="btn-row">' +
                    '<button type="button" class="opt-btn ' + (l.protocol === 'https' ? 'active' : '') + '" onclick="wikiAct(\'1-8\',\'setOpt\',\'protocol\',\'https\')">HTTPS (암호화 보안 가방)</button>' +
                    '<button type="button" class="opt-btn ' + (l.protocol === 'http' ? 'active' : '') + '" onclick="wikiAct(\'1-8\',\'setOpt\',\'protocol\',\'http\')">HTTP (암호화 없는 엽서)</button>' +
                  '</div>' +
                '</div>' +
                '<div>' +
                  '<div class="field-lbl">2. 서버 인증서 상태 (HTTPS 적용 시)</div>' +
                  '<div class="btn-row">' +
                    '<button type="button" class="opt-btn ' + (l.cert === 'valid' ? 'active' : '') + '" onclick="wikiAct(\'1-8\',\'setOpt\',\'cert\',\'valid\')">신뢰 CA 정상 인증서 (유효)</button>' +
                    '<button type="button" class="opt-btn ' + (l.cert === 'expired' ? 'active' : '') + '" onclick="wikiAct(\'1-8\',\'setOpt\',\'cert\',\'expired\')">만료 · 신뢰 불가 인증서</button>' +
                  '</div>' +
                '</div>' +
                '<div>' +
                  '<div class="field-lbl">3. 전송할 가상 데이터</div>' +
                  '<div class="btn-row">' +
                    Object.keys(PAYLOADS_1_8).map(function (k) {
                      return '<button type="button" class="opt-btn ' + (l.payload === k ? 'active' : '') + '" onclick="wikiAct(\'1-8\',\'setOpt\',\'payload\',\'' + k + '\')">' + wiki.esc(PAYLOADS_1_8[k].label) + '</button>';
                    }).join('') +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>주소창 상태 &amp; 중간 도청자 화면</span><span style="color:' + barColor + ';">' + (isHttp ? 'EXPOSED' : (isBadCert ? 'BLOCKED' : 'ENCRYPTED')) + '</span></div>' +
              '<div class="lab-body">' +
                '<div style="padding:12px 14px;border-radius:12px;background:' + barBg + ';color:' + barColor + ';font-size:13px;font-weight:700;font-family:var(--font-mono);">' + wiki.esc(barText) + '</div>' +
                '<pre class="code-pre" style="color:' + (isHttp ? '#FF453A' : (isBadCert ? '#FF9F0A' : '#30D158')) + ';">' + wiki.esc(sniffText) + '</pre>' +
                '<div class="tip-box"><strong>확인 습관:</strong> 크롬 등 최신 브라우저에서는 <strong>주소창 왼쪽 아이콘</strong>을 눌러 연결 보안 상태와 인증서 정보를 확인하고, 도메인 철자도 함께 살피세요.</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-tools" class="section-block">' +
          '<div class="eyebrow">TOOLKIT &amp; SUMMARY</div>' +
          '<h2 class="sec-title">상황별 추천 도구 (무료 최우선 · 인기 유료) &amp; 핵심 요약</h2>' +
          '<div class="tools-grid">' +
            wiki.renderToolDirectory('1-8') +
            '<div class="card-panel">' +
              '<div class="panel-heading"><span>오늘 기억할 3줄 핵심</span></div>' +
              '<ul class="sum-list">' +
                '<li><span class="sum-num">1</span><span><strong>HTTPS</strong>는 통신 구간을 암호화하고, 브라우저가 신뢰하는 <strong>CA</strong>를 통해 서버가 해당 도메인의 주인임을 확인합니다.</span></li>' +
                '<li><span class="sum-num">2</span><span>HTTPS는 사이트 운영자의 신뢰성(피싱 여부)까지 보증하지 않으므로 <strong>도메인 철자</strong>를 꼭 확인해야 합니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>크롬 등 브라우저에서는 <strong>주소창 왼쪽 아이콘</strong>을 눌러 연결 보안 상태와 인증서를 확인할 수 있습니다.</span></li>' +
              '</ul>' +
              renderRefs([
                { name: 'Let\'s Encrypt 공식 안내', url: 'https://letsencrypt.org/ko/about/' },
                { name: 'Chrome 주소창 보안 아이콘 변경 안내', url: 'https://blog.chromium.org/2023/05/an-update-on-lock-icon.html' }
              ], wiki) +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });
})(window.WIKI);