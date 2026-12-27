/**
 * 나만의 IT·AI 백과사전 — CHAPTER 01 모듈 (units/ch1.js)
 * 포함 단원: 1-1 ~ 1-8 (CHAPTER 01 전체 풀버전 완료)
 * 고정 엔진(index.html)의 window.WIKI.registerUnit API에 자동 등록됩니다.
 */
(function (W) {
  'use strict';
  if (!W || typeof W.registerUnit !== 'function') return;

  // 반복 구조를 깔끔하게 정리하기 위한 내부 헬퍼 함수
  function mkTool(cat, name, badges, desc, when, start, tip, tier) {
    return { cat: cat, name: name, badges: badges, desc: desc, when: when, start: start, tip: tip, tier: tier || 'free' };
  }

  // ===========================================================================
  // UNIT 1-1: IT·코딩·프로그램이란?
  // ===========================================================================
  var LIMITS_1_1 = { NR: 80, EPDM: 120, FKM: 200 };

  function buildCode1_1(mat, temp) {
    var limit = LIMITS_1_1[mat] || 120;
    return 'material = "' + mat + '"\n' +
      'max_temp = ' + limit + '   # 한계 온도(℃)\n' +
      'current_temp = ' + temp + '\n\n' +
      'if current_temp <= max_temp:\n' +
      '    result = "PASS"\n' +
      'else:\n' +
      '    result = "NG (재질 상향 필요)"';
  }

  W.registerUnit('1-1', {
    analogy: {
      tag: '1-1 역할 비유 · 요리와 레시피',
      text: '아이디어(신메뉴 구상)를 정량 레시피(코드)로 적으면, 요리사(브라우저·파이썬 실행기)가 그대로 읽어 완성 요리(프로그램)를 만들어냅니다.'
    },
    videos: [
      { id: 'dKKRwe8DPw8', title: '평생 써먹는 코딩 공부 순서, 코딩 고수는 보지 마세요!', ch: '스파르타 연구소 · 15분' },
      { id: 'NfR_jPZDIwE', title: '환경설정 - 파이썬 설치 및 VS Code 사용법', ch: '스타트코딩 · 16분' }
    ],
    popups: [
      { step: '01단계 · 신메뉴 구상', title: '아이디어 · 요구사항', desc: '컴퓨터에게 시키고 싶은 일을 한국어로 또렷하게 적는 출발점입니다.', ex: '요리 비유: "매콤하지만 덜 짠 신메뉴를 만들자"고 목표를 먼저 정하는 단계입니다.' },
      { step: '02단계 · 정량 레시피', title: '코드 작성 (index.html / .py)', desc: '사람의 생각을 컴퓨터가 오해하지 않는 정확한 수치와 규칙(코드)으로 적어 파일로 저장합니다.', ex: '요리 비유: "소금 약간" 대신 "소금 3g, 120℃에서 2분"처럼 정확히 적은 조리 레시피입니다.' },
      { step: '03단계 · 요리사', title: '실행기 (브라우저 · 파이썬)', desc: '코드 파일은 그냥 글자일 뿐입니다. 크롬·엣지 브라우저나 파이썬이 이 글자를 읽어 실제로 움직이게 합니다.', ex: '요리 비유: 종이 레시피를 그대로 읽고 불을 켜서 요리를 만들어내는 요리사 역할입니다.' },
      { step: '04단계 · 완성 요리', title: '완성 결과물 (웹 · 업무 도구)', desc: '버튼을 누르고 계산 결과를 바로 확인하는 실제 프로그램으로 완성됩니다.', ex: '요리 비유: 식탁에 바로 올라가는 완성 요리이며, 웹에서는 index.html이 첫 대문 파일이 됩니다.' }
    ],
    tools: [
      mkTool('코드 편집기 · 기본 필수', 'VS Code', ['입문 필수', '무료', '윈도우 실행 가능'],
        '전 세계 개발자와 입문자가 가장 많이 쓰는 표준 코드 메모장입니다. 일반 윈도우 메모장과 달리 코드 색상을 구분해 주고 오타가 난 줄에 바로 빨간 밑줄을 띄워줍니다.',
        'index.html 웹 문서, 파이썬 자동화 스크립트, SKILL.md 파일 등 모든 코드 파일을 직접 열어 수정할 때',
        '설치 후 왼쪽 확장(Extensions)에서 "Korean Language Pack"과 "Live Server" 2개만 먼저 설치해 보세요.',
        'Ctrl + ~ (물결표 키)를 누르면 아래쪽 터미널이 열려 파일 실행과 AI 도구를 한 화면에서 다룰 수 있습니다.'),
      mkTool('AI 코드 편집기 · 바이브 코딩', 'Cursor', ['입문 추천', '무료 플랜', '윈도우 실행 가능'],
        'VS Code와 똑같은 화면에 AI가 깊게 통합된 편집기입니다. 코드를 직접 타이핑하지 않아도 채팅창에 한국어로 지시하면 여러 줄을 스스로 찾아 고쳐줍니다.',
        '기존 index.html 백과사전을 다듬거나, 코딩 문법을 외우지 않고 대화만으로 업무용 툴을 만들고 싶을 때',
        '프로젝트 폴더를 연 뒤 Ctrl + L(채팅) 또는 Ctrl + K(선택 영역 수정)로 원하는 변경점을 한글로 적어보세요.',
        'VS Code의 기존 설정과 확장 기능을 그대로 가져올 수 있어 두 프로그램 사이를 부담 없이 오갈 수 있습니다.'),
      mkTool('업무 자동화 언어', 'Python (파이썬)', ['입문 추천', '무료', '윈도우 실행 가능'],
        '문법이 영어 문장처럼 읽기 쉬워 비전공자에게 가장 인기 있는 언어입니다. 엑셀 대량 정리, PDF 텍스트 추출, 폴더 파일 일괄 이름 변경, AI API 호출까지 만능으로 쓰입니다.',
        '매주 반복하는 엑셀 시트 병합, 시험 데이터 그래프 생성, 대량 파일 정리 같은 단순 반복 업무를 3초로 줄일 때',
        'python.org 설치 화면 맨 아래의 "Add Python to PATH" 체크박스를 반드시 켠 상태로 설치하세요.',
        '설치 후 명령 프롬프트(cmd)에서 python --version을 쳐서 숫자가 나오면 정상 준비 완료입니다.'),
      mkTool('웹 실행기 · 내부 점검', 'Chrome / Edge 브라우저', ['기본 내장', '무료', '윈도우 실행 가능'],
        '웹사이트를 보는 도구이자 내가 만든 index.html 코드를 실행해 주는 "요리사(실행기)"입니다. 내부 개발자 도구를 열면 화면 오류 원인과 통신 내역을 실시간으로 볼 수 있습니다.',
        '저장한 index.html을 바로 열어 확인하거나, 버튼이 안 눌릴 때 어느 줄에서 에러가 났는지 확인할 때',
        '브라우저에서 F12를 누르고 상단 "Console(콘솔)" 탭을 열면 빨간색 오류 메시지를 바로 복사할 수 있습니다.',
        '에러 문장 한 줄을 그대로 복사해 AI에게 붙여넣기만 해도 90% 이상의 오류를 즉시 고칠 수 있습니다.'),
      mkTool('브라우저 코딩 연습장', 'Replit', ['설치 불필요', '무료 플랜'],
        'PC에 아무 프로그램도 설치하지 않고 웹 브라우저 안에서 파이썬·HTML·웹앱을 바로 만들고 주소(URL)로 공유까지 할 수 있는 온라인 개발 환경입니다.',
        '회사 보안 정책 때문에 내 PC에 VS Code나 파이썬을 당장 설치하기 어려울 때 빠르게 테스트하고 싶을 때',
        '웹에서 로그인 후 "Create Repl" → HTML 또는 Python 템플릿을 고르고 Run 버튼만 누르면 실행됩니다.',
        '사내 기밀 데이터는 올리지 말고, 공개해도 무방한 개인 학습이나 원리 테스트 용도로만 활용하세요.'),
      mkTool('데이터 · 파이썬 실습 노트', 'Google Colab', ['설치 불필요', '무료'],
        '구글 드라이브 위에서 파이썬 코드를 문단(셀) 단위로 끊어 실행하고, 바로 아래에 표와 그래프 결과를 띄워보는 대화형 노트북입니다. 무료 GPU도 일부 제공합니다.',
        'CSV 시험 데이터를 불러와 평균·표준편차·그래프를 뽑아보거나 AI 모델 예제를 가볍게 실행해 볼 때',
        '구글 계정으로 colab.research.google.com에 접속해 "새 노트"를 열고 print("안녕")을 쳐서 ▶ 버튼을 누르세요.',
        '코드와 설명 메모를 한 문서에 같이 적어둘 수 있어 나만의 파이썬 계산 공식 노트로 쓰기 좋습니다.'),
      mkTool('버전 백업 · 타임머신', 'Git & GitHub Desktop', ['실무 필수', '무료', '윈도우 실행 가능'],
        '복잡한 검은 화면 명령어 대신 마우스 클릭만으로 코드 변경 이력을 저장(커밋)하고, 망가졌을 때 1초 만에 어제 버전으로 되돌려주는 시각 백업 도구입니다.',
        '잘 돌아가던 index.html을 크게 고치기 전에 안전망을 만들어 두고 싶거나, 집과 회사 PC에서 작업을 이어갈 때',
        'GitHub Desktop을 설치하고 작업 폴더를 등록한 뒤, 의미 있는 수정이 끝날 때마다 좌측 하단 Commit 버튼을 누르세요.',
        '"index_최종_진짜최종2.html"처럼 파일을 복사해 쌓는 습관을 완전히 없애주는 최고의 도구입니다.'),
      mkTool('무료 AI 코드 보조', 'Gemini Code Assist (개인 무료)', ['무료', '윈도우 실행 가능'],
        'VS Code에 바로 붙여 쓰는 구글 공식 무료 AI 코딩 확장입니다. 넉넉한 개인 무료 한도로 코드 설명, 자동 완성, 오류 수정을 한국어로 도와줍니다.',
        '유료 결제 없이 VS Code 안에서 AI 자동 완성과 한국어 오류 설명을 마음껏 쓰고 싶을 때',
        'VS Code 확장 마켓에서 "Gemini Code Assist"를 설치하고 구글 계정으로 로그인하면 바로 켜집니다.',
        '에러가 난 줄을 드래그해 우클릭 → "Explain this"를 누르면 초보자 눈높이로 원인을 풀어줍니다.'),
      mkTool('초경량 텍스트 · 코드 뷰어', 'Notepad++', ['가벼움', '무료', '윈도우 실행 가능'],
        '윈도우에서 0.1초 만에 열리는 초경량 코드 메모장입니다. 수십 MB짜리 대형 로그 파일이나 CSV, JSON을 버벅임 없이 열어볼 때 강력합니다.',
        'VS Code를 켜기 번거로운 대용량 해석 로그나 설정 파일 한 줄만 빠르게 확인·수정할 때',
        '설치 후 로그 파일을 우클릭해 "Edit with Notepad++"로 열면 줄 번호와 검색 기능이 바로 보입니다.',
        'Ctrl + F의 "모두 찾기(Find All in Current Document)"로 에러 키워드 줄만 한눈에 모아볼 수 있습니다.'),
      mkTool('인기 유료 · AI 코드 편집기', 'Cursor Pro', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        '현재 바이브 코딩 분야에서 가장 인기 높은 AI 전용 편집기 유료 플랜입니다. 프로젝트 전체 파일을 한 번에 이해하고 여러 파일을 동시에 수정하는 에이전트 기능이 강력합니다.',
        '무료 한도를 넘어 매일 웹앱이나 사내 자동화 도구를 본격적으로 제작·수정할 때',
        '무료 플랜으로 1주일 먼저 써보고, 사용 한도가 부족하다고 느껴질 때 Pro로 전환하세요.',
        '복잡한 수정 전에는 항상 Git 커밋을 찍어두면 AI가 과하게 고쳐도 1초 만에 원복됩니다.', 'paid'),
      mkTool('인기 유료 · 표준 코드 비서', 'GitHub Copilot Pro', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        'VS Code와 가장 매끄럽게 통합되는 전 세계 최다 사용자 기반의 AI 코딩 비서입니다. 다양한 최신 모델(Claude·GPT·Gemini)을 한 구독 안에서 골라 쓸 수 있습니다.',
        '기존 VS Code 환경을 그대로 유지하면서 안정적인 기업·표준 AI 코딩 보조를 원할 때',
        'GitHub 계정에서 Copilot을 활성화한 뒤 VS Code에 로그인하면 우측 채팅창과 자동완성이 열립니다.',
        '월 $10 수준의 합리적인 가격에 여러 모델을 전환해 쓸 수 있어 가성비가 매우 높습니다.', 'paid'),
      mkTool('인기 유료 · 파이썬 전문 IDE', 'JetBrains PyCharm Pro', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        '파이썬 데이터 분석, 엑셀·DB 연동, 웹 백엔드 개발에 특화된 최상위 전문 IDE입니다. 가상환경과 패키지 오류를 자동으로 잡아주는 완성도가 독보적입니다.',
        '단순 스크립트를 넘어 대규모 파이썬 데이터 분석·사내 웹 백엔드를 본격 운영할 때',
        '먼저 무료 버전(Community)이나 VS Code로 시작하고, DB·과학 계산 통합 기능이 필요할 때 업그레이드하세요.',
        '내장 데이터베이스 뷰어와 과학 모드(SciView)로 CSV·표 데이터를 엑셀처럼 바로 확인할 수 있습니다.', 'paid')
    ],
    initialState: { mat: 'EPDM', temp: 110 },
    handlers: {
      setMat: function (s, wiki, mat) {
        s.mat = mat;
        wiki.renderMain();
      },
      setTemp: function (s, wiki, val) {
        s.temp = parseInt(val, 10) || 100;
        // 슬라이더 드래그 시 포커스 유지를 위해 관련 요소만 부드럽게 즉시 갱신
        var limit = LIMITS_1_1[s.mat] || 120;
        var pass = s.temp <= limit;
        var lbl = document.getElementById('lab11TempVal');
        var badge = document.getElementById('lab11Status');
        var box = document.getElementById('lab11ResultBox');
        var pre = document.getElementById('lab11CodePre');
        if (lbl) lbl.textContent = s.temp + ' ℃';
        if (badge) {
          badge.style.color = pass ? 'var(--green)' : 'var(--red)';
          badge.textContent = pass ? 'PASS (적합)' : 'NG (한계 초과)';
        }
        if (box) {
          box.style.background = pass ? 'var(--green-soft)' : 'var(--red-soft)';
          box.style.color = pass ? 'var(--green)' : 'var(--red)';
          box.textContent = pass
            ? 'PASS · ' + s.mat + ' 재질은 ' + s.temp + '℃에서 안전하게 사용 가능합니다.'
            : 'NG · ' + s.mat + ' 한계(' + limit + '℃)를 ' + (s.temp - limit) + '℃ 초과했습니다!';
        }
        if (pre) pre.textContent = buildCode1_1(s.mat, s.temp);
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('1-1');
      var m = s.mat;
      var t = s.temp;
      var limit = LIMITS_1_1[m] || 120;
      var pass = t <= limit;

      return (
        wiki.renderJumpBar('비교 & 가이드') +
        wiki.renderHeroSection(
          u,
          '코딩은 마법이 아니라<br/>컴퓨터에게 일을 시키는 정확한 조리 레시피입니다.',
          '사람은 대충 말해도 알아듣지만 컴퓨터는 조건과 숫자를 정확히 적어주어야 움직입니다. 그 규칙을 적은 글자가 코드이고, 요리사(실행기)가 읽어낸 결과물이 프로그램입니다.',
          [
            { k: '한 줄 정의', v: '코딩 = 컴퓨터가 오해하지 않는 정확한 계량 레시피로 작업 순서를 파일에 적는 일' },
            { k: '실행기의 역할', v: '글자 파일(레시피)을 브라우저·파이썬(요리사)이 읽어 눈앞의 화면과 자동화 도구로 완성합니다.' },
            { k: 'index.html이란?', v: '웹사이트 폴더 안에서 가장 먼저 열리는 "첫 대문 화면" 역할의 표준 파일 이름입니다.' }
          ],
          ['HTML', 'JavaScript', '로컬', '클라우드']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">아이디어가 실제 프로그램으로 완성되는 4단계</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">정량 레시피(코드)가 요리사(실행기)를 거쳐 완성 요리(웹앱)가 되는 흐름입니다.</span><span class="hint-pill">각 일러스트를 클릭하면 설명 팝업이 열립니다</span></div>' +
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
                '<text x="878" y="256" text-anchor="middle" font-size="13" fill="var(--text-2)">웹 화면 · 사내 업무 툴</text>' +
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
                  '<tr><td>코드 파일</td><td>index.html, app.py</td><td>정확한 계량이 적힌 레시피 문서</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="card-panel">' +
              '<div class="panel-heading"><span>VS Code에서 index.html 만드는 4단계</span></div>' +
              '<ol class="sum-list">' +
                '<li><span class="sum-num">1</span><span>바탕화면에 빈 폴더(예: <strong>my-wiki</strong>)를 하나 만듭니다.</span></li>' +
                '<li><span class="sum-num">2</span><span>VS Code에서 <strong>파일 → 폴더 열기</strong>로 그 폴더를 엽니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>왼쪽 탐색기에서 <strong>새 파일</strong> 아이콘을 누르고 이름을 <strong>index.html</strong>로 적습니다.</span></li>' +
                '<li><span class="sum-num">4</span><span>코드를 붙여넣고 <strong>Ctrl + S</strong>로 저장한 뒤, 폴더에서 <strong>index.html</strong>을 더블 클릭하면 크롬·엣지로 바로 열립니다.</span></li>' +
              '</ol>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">왼쪽에서 고무 재질과 사용 온도를 바꿔보며, 프로그램 코드가 조건(if)을 계산해 즉시 합격/불합격을 판정하는 원리를 확인해 보세요.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span><span class="mac-dots"><span style="background:#FF5F57"></span><span style="background:#FEBC2E"></span><span style="background:#28C840"></span></span>입력 조건 선택</span><span style="color:var(--blue);">INPUT</span></div>' +
              '<div class="lab-body">' +
                '<div>' +
                  '<div class="field-lbl">1. 고무 재질 선택 (한계 내열 온도)</div>' +
                  '<div class="btn-row">' +
                    ['NR', 'EPDM', 'FKM'].map(function (x) {
                      return '<button type="button" class="opt-btn ' + (m === x ? 'active' : '') + '" onclick="wikiAct(\'1-1\',\'setMat\',\'' + x + '\')">' + x + ' (최대 ' + LIMITS_1_1[x] + '℃)</button>';
                    }).join('') +
                  '</div>' +
                '</div>' +
                '<div>' +
                  '<div class="field-lbl">2. 실제 작동 온도 조절: <strong id="lab11TempVal" style="color:var(--blue);">' + t + ' ℃</strong></div>' +
                  '<input type="range" min="40" max="240" value="' + t + '" style="width:100%;" oninput="wikiAct(\'1-1\',\'setTemp\',this.value)" />' +
                '</div>' +
                '<div class="tip-box"><strong>원리 포인트:</strong> 사람이 슬라이더를 움직일 때마다 변수 값이 바뀌고, 오른쪽 코드가 0.001초 만에 다시 계산합니다.</div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>실시간 코드 &amp; 판정 결과</span><span id="lab11Status" style="color:' + (pass ? 'var(--green)' : 'var(--red)') + ';">' + (pass ? 'PASS (적합)' : 'NG (한계 초과)') + '</span></div>' +
              '<div class="lab-body">' +
                '<div id="lab11ResultBox" style="padding:16px;border-radius:14px;background:' + (pass ? 'var(--green-soft)' : 'var(--red-soft)') + ';color:' + (pass ? 'var(--green)' : 'var(--red)') + ';font-weight:700;font-size:16.5px;">' +
                  (pass ? 'PASS · ' + m + ' 재질은 ' + t + '℃에서 안전하게 사용 가능합니다.' : 'NG · ' + m + ' 한계(' + limit + '℃)를 ' + (t - limit) + '℃ 초과했습니다!') +
                '</div>' +
                '<pre class="code-pre" id="lab11CodePre">' + wiki.esc(buildCode1_1(m, t)) + '</pre>' +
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
                '<li><span class="sum-num">2</span><span><strong>index.html</strong>은 웹사이트의 첫 대문 파일이며, 브라우저(요리사)가 바로 실행해 보여줍니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>문법을 외우지 말고 <strong>무엇을 만들고 싶은지</strong> 한국어로 정리해 AI와 시작하면 됩니다.</span></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 1-2: 인터넷과 DNS·서버·클라이언트
  // ===========================================================================
  var DOMAINS_1_2 = {
    'naver.com': '223.130.195.200',
    'google.com': '142.250.207.14',
    'intranet.local': '192.168.10.50'
  };

  W.registerUnit('1-2', {
    analogy: {
      tag: '1-2 역할 비유 · 내비게이션과 고속도로',
      text: '운전자(내 PC)가 상호명을 치면 내비게이션 안내소(DNS)가 지번 주소(IP)를 찾아주고, 고속도로(인터넷)를 달려 목적지 물류센터(웹 서버)에서 자료를 받아옵니다.'
    },
    videos: [
      { id: '6fc9NAQkcv0', title: 'DNS가 뭔가요? + 도메인, A Record, CName', ch: '얄팍한 코딩사전 · 7분' },
      { id: 'g-u3voTIIA0', title: 'DNS(Domain Name System)이란? (이론편)', ch: 'IT블루 · 4분' }
    ],
    popups: [
      { step: '1단계 · 운전자', title: '내 PC 브라우저 (클라이언트)', desc: '크롬·엣지 주소창에 naver.com을 치고 엔터를 누르는 출발지입니다.', ex: '도로 비유: 목적지 상호명을 입력해 찾아가려는 운전자입니다.' },
      { step: '2단계 · 내비게이션 안내소', title: 'DNS 서버 (인터넷 아님!)', desc: '사람이 외우기 쉬운 상호명(naver.com)을 실제 지번 숫자 주소(223.130.x.x)로 찾아 알려줍니다.', ex: '도로 비유: 내비게이션에 "OO센터"를 치면 정확한 지번 주소를 알려주는 114 안내소입니다. 도로 자체가 아닙니다!' },
      { step: '3단계 · 실제 고속도로', title: '인터넷 (통신 케이블 · 공유기)', desc: '실제 데이터가 빛 신호로 오가는 전 세계 고속도로입니다. 와이파이·광케이블·통신사가 이 도로를 이룹니다.', ex: '도로 비유: 안내소에서 받은 주소를 보고 운전자와 택배 차량이 실제로 달리는 고속도로망입니다.' },
      { step: '4단계 · 목적지 물류센터', title: '웹 서버 (데이터 보관 컴퓨터)', desc: '요청이 도착하면 보관해 둔 HTML 문서, 이미지, 데이터를 꺼내 응답으로 돌려보냅니다.', ex: '도로 비유: 요청한 물건(웹 파일)을 24시간 보관하다가 즉시 출고해 보내주는 대형 물류센터입니다.' },
      { step: '5단계 · 배송 도착', title: '내 화면에 웹 페이지 완성', desc: '브라우저가 서버에서 받은 문서와 사진을 0.2초 만에 조립해 눈앞에 보여줍니다.', ex: '도로 비유: 물류센터에서 출발한 자료가 도로를 타고 내 집(브라우저)에 도착해 펼쳐지는 순간입니다.' }
    ],
    tools: [
      mkTool('DNS 주소 확인', 'nslookup (윈도우 기본 내장)', ['입문 추천', '기본 내장', '윈도우 실행 가능'],
        '별도 설치 없이 윈도우 명령 프롬프트에서 바로 쓰는 주소 조회 도구입니다. 글자 도메인(naver.com)이 실제로 어떤 숫자 IP 주소로 연결되는지 1초 만에 눈으로 확인합니다.',
        'DNS 안내소가 내 도메인을 어떤 서버 IP로 안내하고 있는지 직접 확인하거나 사내 도메인 연결을 점검할 때',
        '윈도우 키 → cmd 입력 후 실행 → 검은 창에 "nslookup naver.com"을 치고 엔터를 눌러보세요.',
        '출력된 "Address" 옆의 숫자가 바로 그 사이트 물류센터(웹 서버)의 실제 지번 주소입니다.'),
      mkTool('웹 통신 실시간 관찰', 'Chrome DevTools (Network 탭)', ['필수 도구', '무료', '윈도우 실행 가능'],
        '웹페이지 하나가 열릴 때 내 PC와 서버 사이에 오가는 HTML, 사진, API 파일 목록과 응답 시간(ms), 성공 여부(200 OK / 404 에러)를 전부 보여주는 엑스레이 도구입니다.',
        '페이지가 유독 느리게 열리거나, 특정 사진이나 데이터가 화면에 안 뜰 때 원인을 찾고 싶을 때',
        '크롬에서 F12 → 상단 "Network" 탭 클릭 → F5(새로고침)를 누르면 주고받는 파일들이 실시간으로 쌓입니다.',
        '빨간색 글씨로 뜨는 항목(404·500)을 클릭하면 파일 경로가 틀렸는지 서버가 응답을 거부했는지 바로 알 수 있습니다.'),
      mkTool('도로 연결 · 지연 진단', 'ping / tracert (기본 내장)', ['입문 추천', '기본 내장', '윈도우 실행 가능'],
        'ping은 목적지 서버가 살아 있는지와 왕복 시간(ms)을 측정하고, tracert는 내 PC에서 서버까지 인터넷 고속도로의 어느 관문(라우터)을 거쳐 가는지 단계별로 보여줍니다.',
        '사내 서버나 특정 웹사이트가 안 열릴 때 내 PC 인터넷 문제인지, 상대 서버 문제인지 구분하고 싶을 때',
        'cmd 창에서 "ping 8.8.8.8"을 입력해 응답 시간(예: 32ms)이 찍히면 인터넷 도로는 정상 연결된 상태입니다.',
        'ping 8.8.8.8은 되는데 naver.com만 안 열린다면 100% 인터넷이 아니라 DNS 안내소 설정 문제입니다.'),
      mkTool('내 PC 미니 웹 서버', 'VS Code Live Server', ['입문 필수', '무료', '윈도우 실행 가능'],
        '내 PC 안에 임시 웹 서버(127.0.0.1:5500)를 띄워주는 확장입니다. 파일 경로(file://)로 열 때 생기는 보안 차단 문제를 없애고, 코드를 저장할 때마다 브라우저를 자동 새로고침합니다.',
        '로컬 PC에서 만든 index.html이나 JSON 파일 불러오기 기능을 실제 웹사이트처럼 테스트할 때',
        'VS Code에서 Live Server 설치 후, index.html을 열고 오른쪽 맨 아래 "Go Live" 버튼을 클릭하세요.',
        '같은 와이파이에 연결된 스마트폰으로 내 PC IP:5500 주소에 접속해 모바일 화면을 실시간 확인할 수도 있습니다.'),
      mkTool('고속 · 보안 공개 DNS', 'Cloudflare DNS (1.1.1.1)', ['속도 개선', '무료', '윈도우 실행 가능'],
        '통신사 기본 DNS 안내소 대신 쓸 수 있는 전 세계 최상위 속도의 무료 공개 DNS입니다. 도메인 조회 속도가 빠르고 검색 기록을 남기지 않아 개인정보 보호에도 강합니다.',
        '집 인터넷 속도는 빠른데 유독 사이트 첫 화면이 뜨기까지 1~2초씩 뜸을 들이며 답답할 때',
        '윈도우 네트워크 어댑터 설정의 IPv4 DNS 항목에 기본 1.1.1.1, 보조 8.8.8.8(구글 DNS)을 입력하면 적용됩니다.',
        '회사 사내망 PC는 사내 전용 DNS를 써야 인트라넷이 열리므로, 집 개인 PC에서만 변경하는 것이 안전합니다.'),
      mkTool('임시 외부 공유 터널', 'ngrok / Cloudflare Tunnel', ['실무 확장', '무료 플랜', '윈도우 실행 가능'],
        '복잡한 서버 호스팅 없이 내 PC에서 실행 중인 로컬 웹앱(localhost)을 임시 HTTPS 인터넷 주소로 연결해 외부 동료에게 잠시 보여줄 수 있는 터널링 도구입니다.',
        '아직 정식 배포하기 전인 업무 툴 시안이나 테스트 서버를 다른 자리 동료나 모바일에서 잠깐 확인받아야 할 때',
        '로컬 서버를 켠 뒤 터미널에 "ngrok http 5500"을 입력하면 외부 접속용 https://xxxx.ngrok-free.app 주소가 생성됩니다.',
        '테스트가 끝나면 반드시 터미널을 닫아(Ctrl + C) 외부 연결 통로를 끊어두는 보안 습관이 중요합니다.'),
      mkTool('네트워크 패킷 정밀 분석', 'Wireshark', ['오픈소스', '무료', '윈도우 실행 가능'],
        '내 PC 랜카드를 통과하는 DNS 질의, HTTP 요청, 실제 데이터 패킷을 현미경처럼 실시간으로 들여다볼 수 있는 전 세계 표준 네트워크 분석기입니다.',
        '사내 장비나 프로그램 통신이 막혔을 때 실제로 어느 IP와 포트에서 응답이 끊기는지 확인할 때',
        '설치 후 현재 쓰는 Wi-Fi/이더넷을 선택하고 상단 필터 칸에 "dns"만 입력하면 주소 조회가 실시간으로 보입니다.',
        '초보 단계에서는 Chrome Network 탭으로 충분하며, PC 전체 프로그램 통신을 볼 때 보조로 활용하세요.'),
      mkTool('안전한 개인 원격 사설망', 'Tailscale', ['입문 추천', '개인 무료', '윈도우 실행 가능'],
        '복잡한 공유기 포트포워딩 없이 집 PC, 노트북, 스마트폰을 암호화된 나만의 비공개 사설망(VPN)으로 1분 만에 연결해 주는 도구입니다.',
        '집 PC에 띄워둔 로컬 웹앱이나 로컬 AI 서버를 밖에서 스마트폰·노트북으로 안전하게 접속하고 싶을 때',
        '양쪽 기기에 Tailscale을 깔고 같은 구글 계정으로 로그인하면 전용 IP(100.x.x.x)가 자동 발급됩니다.',
        '외부에 공개 주소를 열지 않고 내 기기끼리만 통신하므로 보안 부담이 크게 줄어듭니다.'),
      mkTool('인기 유료 · 글로벌 DNS · 보안', 'Cloudflare Pro / AWS Route 53', ['인기 유료 TOP', '클라우드'],
        '실제 서비스 도메인을 운영할 때 가장 많이 쓰이는 상용 DNS·보안(WAF)·CDN 플랫폼입니다. 전 세계 어디서 접속해도 빠르고 안전하게 트래픽을 분산합니다.',
        '개인 테스트를 넘어 실제 팀·고객 대상 웹사이트에 자체 도메인과 DDoS 방어를 붙일 때',
        'Cloudflare는 무료 플랜도 매우 강력하므로 무료로 도메인 연결을 먼저 익힌 뒤 필요 시 Pro로 올리세요.',
        '도메인 등록부터 HTTPS 보안 인증서 자동 발급까지 한 화면에서 관리할 수 있습니다.', 'paid'),
      mkTool('인기 유료 · HTTP/HTTPS 디버깅', 'Charles Proxy / Proxyman Pro', ['인기 유료 TOP', '윈도우 실행 가능'],
        '브라우저뿐 아니라 스마트폰 앱과 PC 프로그램이 주고받는 암호화(HTTPS) 통신과 API 응답을 깔끔한 화면으로 가로채 분석·테스트하는 대표 유료 디버거입니다.',
        '모바일 앱이나 데스크톱 프로그램이 서버와 어떤 데이터를 주고받는지 정밀 점검해야 할 때',
        '무료 체험판으로 로컬 프록시를 켜고 특정 도메인만 필터링해 통신 흐름을 관찰해 보세요.',
        '네트워크 오류 상황을 인위적으로 재현(응답 지연·에러 코드 주입)해 앱 안정성을 검증할 때 유용합니다.', 'paid')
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
        '4단계: 웹 서버가 HTML과 사진을 출고해 주고, 0.2초 만에 내 화면에 사이트가 완성됩니다!'
      ];

      return (
        wiki.renderJumpBar('비교 & 오해') +
        wiki.renderHeroSection(
          u,
          'DNS 서버는 인터넷 자체가 아니라<br/>상호명을 지번 주소로 찾아주는 "내비게이션 안내소"입니다.',
          '웹사이트를 열 때는 ① 내비게이션 안내소(DNS)에서 숫자 주소를 묻고 ② 고속도로(인터넷)를 달려 ③ 목적지 물류센터(웹 서버)에서 문서를 받아오는 3단계로 움직입니다.',
          [
            { k: '인터넷 = 실제 도로망', v: '전 세계 컴퓨터와 서버를 광케이블·와이파이로 연결해 데이터가 달리는 물리적 고속도로입니다.' },
            { k: 'DNS 서버 = 내비게이션 안내소 (114)', v: '상호명(naver.com)을 실제 지번 숫자 주소(223.130.x.x)로 바꿔 알려주는 안내소입니다.' },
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
                '<text x="922" y="316" text-anchor="middle" font-size="12.5" fill="var(--text-2)">0.2초 만에 조립</text>' +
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
              '<div class="qa-item"><div class="qa-q">Q. DNS 서버가 곧 인터넷인가요?</div><div class="qa-a"><strong>아닙니다!</strong> 위 그림처럼 DNS는 도로 바깥의 안내소입니다. DNS가 고장 나도 도로(인터넷)는 멀쩡하며, 숫자 IP를 직접 치면 접속할 수 있습니다.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. 왜 회사 인트라넷은 집에서 안 열리나요?</div><div class="qa-a">사내 서버는 외부 고속도로 진입로를 막아두고 <strong>사내 전용 도로(로컬 IP)</strong> 안에서만 출입을 허용하기 때문입니다.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB</div>' +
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
                '<div class="tip-box"><strong>현재 목표 주소:</strong> ' + dom + ' (변환될 IP: <code>' + ip + '</code>)</div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>네트워크 추적 로그</span><span style="color:var(--green);">LIVE TRACE</span></div>' +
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
                '<li><span class="sum-num">2</span><span>사람은 상호명(도메인)을 쓰지만 컴퓨터끼리는 반드시 <strong>숫자 IP</strong>로 찾아갑니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>주소창 앞 <strong>HTTPS</strong> 자물쇠는 오가는 데이터를 암호화해 보호한다는 뜻입니다.</span></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 1-3: HTML, CSS, JavaScript의 역할
  // ===========================================================================
  W.registerUnit('1-3', {
    analogy: {
      tag: '1-3 역할 비유 · 집 짓기와 인테리어',
      text: '방 구조와 벽체를 세우는 철근 뼈대(HTML), 벽지와 조명을 꾸미는 인테리어(CSS), 스위치와 가전을 움직이는 전기 설비(JavaScript)가 합쳐져 웹 화면이 완성됩니다.'
    },
    videos: [
      { id: 'ffENjt7aEdc', title: 'HTML, CSS, JavaScript가 뭔가요?', ch: '얄팍한 코딩사전 · 4분' },
      { id: 'A4Kapc0cSM4', title: 'HTML CSS JavaScript 란 무엇인가요? 입문자 추천', ch: '짐코딩 · 5분' }
    ],
    popups: [
      { step: '요소 1 · 철근과 벽체', title: 'HTML · 뼈대와 구조', desc: '제목, 문단, 이미지, 버튼이 어디에 놓이는지 정하는 실제 웹 구조 코드입니다.', ex: '집 짓기 비유: 거실·안방·창문 위치를 잡는 철근 기둥과 벽체 뼈대(설계 기획서 아님!)입니다.' },
      { step: '요소 2 · 벽지와 조명', title: 'CSS · 겉모습과 배치 (UI)', desc: '색상, 글꼴, 여백, 다크 모드, 모바일 반응형 배치를 꾸며주는 디자인 언어입니다.', ex: '집 짓기 비유: 똑같은 콘크리트 뼈대에 벽지, 간접 조명, 깔끔한 가구 배치를 입히는 인테리어입니다.' },
      { step: '요소 3 · 스위치와 전기 설비', title: 'JavaScript · 움직임과 계산 (UX)', desc: '버튼 클릭 시 숫자가 올라가고, 검색어가 걸러지고, 서버에서 데이터를 받아오는 작동 엔진입니다.', ex: '집 짓기 비유: 벽 스위치를 누르면 불이 켜지고 도어록·가전제품이 작동하게 하는 전기 설비입니다.' },
      { step: '완성 · 살 수 있는 집', title: '완성된 브라우저 화면', desc: 'HTML + CSS + JavaScript 세 층이 합쳐져 보기 좋고 클릭에 바로 반응하는 웹사이트가 됩니다.', ex: '집 짓기 비유: 뼈대 + 인테리어 + 전기 설비가 모두 갖춰져 입주할 수 있는 완성된 집입니다.' }
    ],
    tools: [
      mkTool('유틸리티 CSS 프레임워크', 'Tailwind CSS', ['실무 표준', '무료', '윈도우 실행 가능'],
        '별도 CSS 파일을 길게 쓰지 않고 HTML 태그에 짧은 이름표(예: p-6, rounded-2xl, text-blue-500)만 조합해 세련되고 일관된 반응형 UI를 빠르게 완성하는 최신 표준 도구입니다.',
        'AI(바이브 코딩)에게 깔끔한 대시보드·백과사전·업무용 웹 화면 디자인을 빠르고 정확하게 맡기고 싶을 때',
        '단일 HTML 파일 상단에 공식 CDN 스크립트 한 줄만 넣으면 설치 없이 바로 모든 디자인 클래스를 쓸 수 있습니다.',
        'AI에게 "Tailwind 스타일로 여백 넓게, 모바일 반응형으로"라고 요청하면 디자인 완성도가 눈에 띄게 올라갑니다.'),
      mkTool('시각 웹 실험실', 'CodePen', ['입문 추천', '무료', '설치 불필요'],
        'HTML · CSS · JavaScript 세 칸을 나란히 띄워두고 한 글자만 고쳐도 아래 미리보기 화면이 0.1초 만에 바뀌는 온라인 연습장입니다. 전 세계 디자이너의 멋진 UI 예제가 가득합니다.',
        'HTML 뼈대, CSS 디자인, JS 동작이 서로 어떻게 영향을 주는지 직접 지웠다 고쳤다 하며 감을 익히고 싶을 때',
        'codepen.io에서 "Start Coding"을 누르거나 검색창에 "iOS toggle", "glass card"를 쳐서 남의 코드를 뜯어보세요.',
        '마음에 드는 버튼이나 카드 애니메이션을 찾으면 CSS 부분만 참고해 내 프로젝트에 쉽게 응용할 수 있습니다.'),
      mkTool('브라우저 통합 샌드박스', 'StackBlitz / JSFiddle', ['설치 불필요', '무료'],
        '단순 HTML을 넘어 React·TypeScript 같은 현대 웹 프로젝트까지 설치 없이 브라우저 안에서 즉시 실행하고 링크 하나로 동료와 공유할 수 있는 온라인 실행 환경입니다.',
        '복잡한 개발 환경(Node.js 등)을 PC에 깔지 않고 React 컴포넌트나 인터랙티브 화면을 빠르게 시험해 볼 때',
        'stackblitz.com에서 원하는 템플릿(HTML/JS 또는 React)을 클릭하면 3초 만에 전체 프로젝트가 열립니다.',
        '코드가 꼬였을 때 질문용 최소 재현 링크를 만들어 공유하기에도 매우 편리합니다.'),
      mkTool('UI · UX 디자인 표준 툴', 'Figma', ['디자인 필수', '무료 플랜', '윈도우 실행 가능'],
        '코드를 짜기 전에 화면 배치, 버튼 위치, 글자 크기, 색상표를 먼저 스케치하는 업계 표준 UI 디자인 툴입니다. 브라우저에서 바로 열리고 실시간 협업이 가능합니다.',
        '화면이 복잡해져서 글로만 설명하기 어려울 때, 먼저 그림으로 배치를 잡아두고 AI에게 코드 변환을 시키고 싶을 때',
        '무료 계정으로 로그인 후 Frame(F 키)을 하나 만들고 사각형과 텍스트로 원하는 화면 스케치를 배치해 보세요.',
        '원하는 프레임을 우클릭해 "Copy link to selection"으로 링크를 복사해 Figma MCP에 넘기면 코드로 바로 옮겨줍니다.'),
      mkTool('단색 SVG 아이콘 세트', 'Lucide / Heroicons', ['감성 추천', '무료', '오픈소스'],
        '투박한 윈도우 이모지 대신 애플·노션 같은 세련된 단색 선 아이콘을 무료로 제공하는 라이브러리입니다. 선 굵기가 일정해 화면이 단번에 고급스러워집니다.',
        '알록달록한 그림 대신 다크 모드와 라이트 모드 어디서나 깔끔하게 어울리는 아이콘이 필요할 때',
        'lucide.dev에서 영어로 원하는 단어(예: search, mail, cpu)를 검색하고 "Copy SVG"를 눌러 HTML에 바로 붙여넣으세요.',
        'stroke="currentColor" 속성을 유지하면 글자색에 맞춰 다크/라이트 모드 전환 시 아이콘 색상도 자동으로 바뀝니다.'),
      mkTool('코드 자동 줄맞춤', 'Prettier', ['입문 필수', '무료', '윈도우 실행 가능'],
        '들여쓰기와 괄호 간격이 뒤죽박죽된 HTML·CSS·JS 코드를 Ctrl + S로 저장하는 순간 자로 잰 듯 반듯하게 자동 정렬해 주는 필수 정리 도구입니다.',
        '코드를 여기저기 복사·붙여넣기하다가 태그 닫힘 위치가 헷갈리고 화면이 지저분해졌을 때',
        'VS Code 확장에서 Prettier 설치 → 설정(Ctrl+,)에서 "Format On Save"를 체크하고 기본 포매터로 지정하세요.',
        '들여쓰기가 갑자기 어긋난다면 어딘가 div 닫는 태그나 중괄호(})가 빠졌다는 뜻이라 오류 조기 발견에도 좋습니다.'),
      mkTool('가장 정확한 웹 표준 사전', 'MDN Web Docs', ['참고 사전', '무료', '웹 사전'],
        'Mozilla가 운영하는 전 세계에서 가장 공신력 있는 HTML·CSS·JavaScript 공식 백과사전입니다. 한국어 번역과 바로 눌러보는 실습 예제가 잘 정리되어 있습니다.',
        '코드 속에 처음 보는 CSS 속성(grid, sticky 등)이나 JS 함수가 나와서 정확한 원리를 확인하고 싶을 때',
        '구글 검색창에 "mdn position sticky"처럼 앞에 "mdn"만 붙여 검색하면 가장 정확한 설명 페이지가 맨 위에 뜹니다.',
        '블로그마다 설명이 달라 헷갈릴 때 마지막 기준으로 삼으면 틀릴 일이 없는 표준 교과서입니다.'),
      mkTool('무료 웹 폰트 디렉토리', 'Google Fonts / 눈누 (Noonnu)', ['입문 추천', '무료', '상업 무료 다수'],
        'Pretendard, IBM Plex Sans KR, Noto Sans 등 화면 인상을 단번에 세련되게 바꿔주는 한글·영문 웹 폰트를 무료로 찾아 코드 한 줄로 적용할 수 있습니다.',
        '기본 굴림·맑은 고딕의 투박함을 벗어나 애플·토스처럼 또렷한 한글 타이포그래피를 입히고 싶을 때',
        'noonnu.cc나 fonts.google.com에서 폰트를 고르고 제공되는 link 태그 또는 @font-face 코드를 복사해 넣으세요.',
        '본문은 가독성 높은 고딕(Pretendard·IBM Plex), 코드는 고정폭(JetBrains Mono) 조합이 가장 깔끔합니다.'),
      mkTool('색상 팔레트 실시간 미리보기', 'Realtime Colors / Coolors', ['디자인 보조', '무료', '설치 불필요'],
        '배경색·글자색·강조색 조합을 실제 웹사이트 화면 예시 위에 실시간으로 입혀보고, 다크/라이트 모드 가독성 대비까지 한 번에 점검하는 무료 컬러 도구입니다.',
        '색상을 직접 고르면 촌스럽거나 눈이 아파서 검증된 다크/라이트 색상표가 필요할 때',
        'realtimecolors.com에서 스페이스바를 눌러 조합을 탐색하고 마음에 드는 CSS 변수를 그대로 복사하세요.',
        '강조색(Accent)은 1개(예: 블루)로 절제하고 나머지는 무채색 단계로 정리하면 고급스러운 화면이 됩니다.'),
      mkTool('인기 유료 · 협업 UI 디자인', 'Figma Professional', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        '무료 플랜의 페이지 수 제한을 풀고, 팀 공용 디자인 시스템 라이브러리와 개발자용 코드 수치 검사(Dev Mode)를 본격적으로 쓰는 업계 1위 UI 디자인 플랜입니다.',
        '여러 화면의 디자인 시스템을 체계적으로 관리하거나 팀원과 실시간으로 시안을 주고받을 때',
        '개인 학습·단일 화면 스케치는 무료 플랜으로 충분하며, 페이지가 3개를 넘어가면 Pro를 검토하세요.',
        '디자인 토큰(Variables)을 설정해 두면 다크 모드와 라이트 모드 시안을 클릭 한 번으로 전환할 수 있습니다.', 'paid'),
      mkTool('인기 유료 · 노코드 인터랙티브 웹', 'Framer Pro', ['인기 유료 TOP', '월 구독', '설치 불필요'],
        '피그마처럼 마우스로 화면을 디자인하면 부드러운 애플풍 스크롤 애니메이션이 들어간 실제 반응형 웹사이트로 바로 게시해 주는 최신 인기 툴입니다.',
        '코딩을 직접 만지지 않고도 세련된 포트폴리오·제품 소개 사이트를 빠르게 공개하고 싶을 때',
        '무료 플랜으로 템플릿을 고쳐 배포해 본 뒤, 개인 도메인 연결과 배지 제거가 필요할 때 Pro로 올리세요.',
        '피그마에서 만든 시안을 플러그인으로 그대로 붙여넣어 바로 웹사이트로 전환할 수 있습니다.', 'paid'),
      mkTool('인기 유료 · 비주얼 웹 빌더', 'Webflow', ['인기 유료 TOP', '월 구독', '설치 불필요'],
        'HTML 구조와 CSS 박스 모델 원리를 시각 패널로 조작하면서 블로그·문서 DB(CMS)까지 갖춘 상용 수준 웹사이트를 구축하는 대표 노코드 플랫폼입니다.',
        '데이터베이스(CMS)가 연결된 대규모 정보 사이트나 사내 포털을 코딩 없이 정교하게 운영할 때',
        '무료 스타터 플랜에서 Flexbox·Grid 배치 감각을 익히면 실제 CSS 이해도 함께 크게 늘어납니다.',
        '단순히 드래그만 하는 툴이 아니라 실제 HTML/CSS 규칙을 그대로 따르므로 유지보수 품질이 매우 높습니다.', 'paid')
    ],
    initialState: { css: true, js: true, clicks: 0, msg: '버튼을 눌러 검사 수량을 올려보세요.' },
    handlers: {
      toggle: function (s, wiki, key, checked) {
        s[key] = !!checked;
        wiki.renderMain();
      },
      clickBtn: function (s, wiki) {
        // JS 스위치가 꺼지면 버튼 클릭을 완전히 차단
        if (!s.js) return;
        s.clicks += 1;
        s.msg = 'JS가 정상 작동해 검사 횟수가 ' + s.clicks + '회로 갱신되었습니다!';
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
          'HTML은 건물의 뼈대, CSS는 인테리어(UI),<br/>JavaScript는 전기 · 자동화 설비(UX)입니다.',
          '집 한 채가 골조·인테리어·전기 설비로 완성되듯, 우리가 눈으로 보고 클릭하는 모든 웹 화면도 이 세 가지 층이 겹쳐져 작동합니다.',
          [
            { k: 'HTML = 철근·벽체 뼈대 (기획서 X)', v: '기획서 문서가 아니라, 브라우저가 직접 읽고 제목·글·버튼의 방 구조를 세우는 실제 골조 코드입니다.' },
            { k: 'CSS = 벽지·조명 인테리어 (UI 구현)', v: '색상·글꼴·여백·다크 모드처럼 눈에 보이는 공간 분위기(UI)를 꾸미는 스타일 언어입니다.' },
            { k: 'JavaScript = 스위치·가전 전기 설비 (UX 엔진)', v: '버튼 클릭 반응, 숫자 계산, 검색 필터처럼 사용자 조작에 즉시 움직이게 하는 설비(UX)입니다.' }
          ],
          ['HTML', 'CSS', 'JavaScript', '프론트엔드']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">세 가지 층이 겹쳐져 웹 화면이 완성되는 레이어 그래픽</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">건물 뼈대 위에 인테리어를 입히고 전기 설비를 연결하는 3겹 구조입니다.</span><span class="hint-pill">각 레이어를 클릭하면 설명 팝업이 열립니다</span></div>' +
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
                '<text x="136" y="164" font-size="17.5" font-weight="700" fill="var(--text-1)">CSS · 벽지 · 조명 인테리어 (UI)</text>' +
                '<text x="136" y="190" font-size="13" fill="var(--text-2)">색상 · 여백 · 다크모드 · 반응형 레이아웃</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-3\',2)">' +
                '<rect x="28" y="228" width="460" height="86" rx="18" fill="var(--card)" stroke="var(--green)" stroke-opacity="0.8" stroke-width="1.5"/>' +
                '<rect x="46" y="246" width="70" height="50" rx="10" fill="var(--green-soft)" stroke="var(--green)" stroke-width="1.4"/>' +
                '<path d="M84 256l-12 17h10l-4 14 14-18h-10l2-13z" fill="var(--green)"/>' +
                '<text x="136" y="264" font-size="17.5" font-weight="700" fill="var(--text-1)">JavaScript · 스위치 · 전기 설비 (UX)</text>' +
                '<text x="136" y="290" font-size="13" fill="var(--text-2)">버튼 클릭 · 실시간 계산 · 검색 필터 엔진</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-3\',3)">' +
                '<rect x="648" y="54" width="322" height="232" rx="22" fill="var(--card)" stroke="var(--border-strong)" stroke-width="1.8"/>' +
                '<circle cx="672" cy="76" r="4.5" fill="#FF5F57"/><circle cx="687" cy="76" r="4.5" fill="#FEBC2E"/><circle cx="702" cy="76" r="4.5" fill="#28C840"/>' +
                '<rect x="672" y="96" width="274" height="44" rx="12" fill="var(--blue-soft)"/>' +
                '<text x="809" y="123" text-anchor="middle" font-size="15" font-weight="700" fill="var(--blue)">완성된 웹 화면 (살아 있는 집)</text>' +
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
          '<div class="eyebrow">Q&amp;A · 기획서 · UI · UX 관계</div>' +
          '<h2 class="sec-title">HTML이 기획서고 CSS=UI, JS=UX인가요?</h2>' +
          '<div class="two-col">' +
            '<div class="card-panel">' +
              '<table class="cmp-table">' +
                '<thead><tr><th>기술</th><th>집 짓기 비유</th><th>꺼지면 생기는 일</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>HTML</td><td>철근 기둥과 방 구조 뼈대</td><td>화면 구조와 내용 자체가 텅 비어 버림</td></tr>' +
                  '<tr><td>CSS</td><td>벽지 · 조명 · 인테리어 (UI)</td><td>90년대 메모장처럼 글자만 투박하게 나열됨</td></tr>' +
                  '<tr><td>JavaScript</td><td>스위치 · 도어록 · 전기 설비 (UX)</td><td>버튼 스위치가 보여도 눌러도 아무 반응이 없음</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. HTML은 기획서 같은 건가요?</div><div class="qa-a"><strong>아닙니다!</strong> 기획서는 집을 짓기 전에 사람이 쓰는 문서이고, HTML은 브라우저가 직접 읽고 화면을 세우는 <strong>실제 건물 뼈대 코드</strong>입니다.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. CSS가 UI이고 JavaScript가 UX인가요?</div><div class="qa-a">아주 좋은 감각입니다! 정확히는 <strong>CSS가 눈으로 보는 UI를 구현하는 도구</strong>이고, <strong>JavaScript가 매끄러운 반응(UX)을 만드는 엔진</strong>입니다.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">왼쪽에서 CSS와 JavaScript 스위치를 따로 끄고 켜보세요. 특히 <strong>JavaScript를 끄면</strong> 버튼을 아무리 눌러도 숫자와 메시지가 절대 바뀌지 않습니다.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>웹 3요소 스위치 제어</span><span style="color:var(--blue);">SWITCH</span></div>' +
              '<div class="lab-body">' +
                '<label class="ios-toggle-row"><span><strong>HTML (뼈대)</strong> · 기본 구조 유지</span><input type="checkbox" class="ios-switch" checked disabled /></label>' +
                '<label class="ios-toggle-row"><span><strong>CSS (디자인 · UI)</strong> · 예쁜 카드 스타일</span><input type="checkbox" class="ios-switch" ' + (s.css ? 'checked' : '') + ' onchange="wikiAct(\'1-3\',\'toggle\',\'css\',this.checked)" /></label>' +
                '<label class="ios-toggle-row"><span><strong>JavaScript (동작 · UX)</strong> · 버튼 클릭 반응</span><input type="checkbox" class="ios-switch" ' + (s.js ? 'checked' : '') + ' onchange="wikiAct(\'1-3\',\'toggle\',\'js\',this.checked)" /></label>' +
                '<div class="tip-box"><strong>테스트 팁:</strong> CSS는 켠 채로 JS만 꺼보세요. 인테리어는 멀쩡하지만 전기가 끊겨 버튼 스위치가 완전히 먹통이 됩니다!</div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>실시간 브라우저 미리보기</span><span style="color:' + (s.js ? 'var(--green)' : 'var(--red)') + ';">JS ' + (s.js ? 'ON' : 'OFF · 동작 정지') + '</span></div>' +
              '<div class="lab-body">' +
                '<div style="' + previewStyle + '">' +
                  '<div style="font-size:18px;font-weight:700;margin-bottom:8px;">고무 부품 검사 카운터</div>' +
                  '<p style="font-size:14px;opacity:0.85;margin-bottom:14px;">' + wiki.esc(s.msg) + '</p>' +
                  '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">' +
                    '<button type="button" style="' + btnStyle + '" onclick="wikiAct(\'1-3\',\'clickBtn\')">검사 +1 추가</button>' +
                    '<span style="font-weight:700;">누적 횟수: ' + s.clicks + '회</span>' +
                  '</div>' +
                '</div>' +
                '<div style="font-size:13px;color:var(--text-2);">' +
                  (s.js ? '현재 JS가 켜져 있어 버튼 클릭 이벤트가 정상 작동합니다.' : '현재 JS가 꺼져 있습니다. 버튼을 눌러도 이벤트가 완전히 차단되어 숫자가 절대 올라가지 않습니다.') +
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
                '<li><span class="sum-num">2</span><span><strong>CSS</strong>는 인테리어(UI), <strong>JavaScript</strong>는 전기 설비와 동작(UX)을 맡습니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>세 층이 분리되어 있어 디자인만 바꾸거나 기능만 고치기 쉽습니다.</span></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 1-4: API와 JSON 데이터 통신
  // ===========================================================================
  var PARTS_DB_1_4 = {
    'SP-101': { part: 'SP-101', name: '스프링패드 상부', material: 'EPDM 60', max_temp_c: 120, status: '양산 중' },
    'BM-204': { part: 'BM-204', name: '부싱 마운트', material: 'NR 55', max_temp_c: 80, status: '설변 검토' },
    'OS-309': { part: 'OS-309', name: '오일 씰 링', material: 'FKM 70', max_temp_c: 200, status: '양산 중' }
  };

  W.registerUnit('1-4', {
    analogy: {
      tag: '1-4 역할 비유 · 레스토랑 주문 시스템',
      text: '손님(화면)이 메뉴를 주문하면 서빙 직원(API)이 주방(서버)에 전달하고, 주방은 칸마다 이름표가 붙은 표준 트레이(JSON)에 담아 안전하게 내어줍니다.'
    },
    videos: [
      { id: '1ID6pfTViXo', title: 'JSON은 자바스크립트 문법이 아닙니다', ch: '코딩애플 · 7분' },
      { id: 'NfJFZ6TgWeI', title: 'IT 필수 지식 API, 동기/비동기, JSON/XML', ch: '기술노트 with 알렉 · 17분' }
    ],
    popups: [
      { step: '01 · 홀의 손님', title: '클라이언트 (화면 · 업무 앱)', desc: '사용자가 "품번 SP-101 조회" 버튼을 누르면 서버로 보낼 요청을 준비합니다.', ex: '레스토랑 주문 비유: 테이블에 앉아 원하는 메뉴를 고르고 주문하는 손님입니다.' },
      { step: '02 · 서빙 직원', title: 'API 창구 (약속된 요청 주소)', desc: '정해진 주소(GET /api/parts/SP-101)로 안전하게 주문을 전달하는 공식 창구입니다.', ex: '레스토랑 주문 비유: 손님이 주방에 함부로 들어가지 않고 서빙 직원(API)을 통하기 때문에 안전과 보안이 지켜집니다.' },
      { step: '03 · 안쪽 주방', title: '서버 · 데이터베이스', desc: '권한을 확인한 뒤 창고(DB)에서 해당 품번의 재질·경도·내열 온도를 꺼냅니다.', ex: '레스토랑 주문 비유: 식자재 창고(DB)에서 재료를 꺼내 주문대로 요리를 준비하는 안쪽 주방입니다.' },
      { step: '04 · 표준 트레이', title: 'JSON 응답 데이터', desc: '{"part":"SP-101","material":"EPDM"}처럼 이름표와 값 쌍으로 포장해 화면으로 돌려줍니다.', ex: '레스토랑 주문 비유: 칸마다 음식 이름표가 깔끔하게 붙은 표준 트레이여서 어느 직원이 받아도 헷갈리지 않습니다.' }
    ],
    tools: [
      mkTool('VS Code 내장 API 테스트', 'Thunder Client', ['입문 추천', '무료', '윈도우 실행 가능'],
        '별도의 무거운 프로그램을 깔지 않고 VS Code 편집기 안에서 바로 API 주소(URL)를 호출해 JSON 응답 결과를 깔끔하게 확인하는 가벼운 테스트 확장입니다.',
        '코드를 짜다가 "이 API 주소가 진짜 응답을 제대로 주는지" 5초 만에 먼저 확인하고 싶을 때',
        'VS Code에서 Thunder Client 설치 → 왼쪽 번개 아이콘 클릭 → New Request에 주소 넣고 Send 버튼을 누르세요.',
        '로그인 강제가 적어 사내 PC나 빠른 개인 테스트에서 Postman보다 훨씬 가볍고 쾌적합니다.'),
      mkTool('팀 표준 API 클라이언트', 'Postman / Insomnia', ['실무 표준', '무료 플랜', '윈도우 실행 가능'],
        'API 주소, 인증 키(Header), 요청 본문(Body)을 폴더별로 정리해 두고 팀원들과 테스트 세트를 그대로 공유할 수 있는 업계 표준 API 테스트 도구입니다.',
        '사내 ERP, 그룹웨어, AI API 등 여러 개의 API 호출 규칙을 체계적으로 모아두고 반복 테스트해야 할 때',
        '요청 방식(GET/POST)을 고르고 URL과 Authorization 키를 입력한 뒤 Send를 누르면 하단에 JSON 응답이 표시됩니다.',
        '오른쪽 "Code snippet" 기능을 누르면 방금 성공한 API 요청을 파이썬(requests)이나 JS(fetch) 코드로 자동 변환해 줍니다.'),
      mkTool('로컬 보안형 API 툴', 'Bruno / Hoppscotch', ['보안 유리', '무료', '윈도우 실행 가능'],
        '계정 로그인이나 외부 클라우드 동기화 없이 내 PC 로컬 폴더에만 API 테스트 파일을 저장하는 오픈소스 최신 도구입니다. Hoppscotch는 브라우저에서도 즉시 열립니다.',
        '사내 보안망 환경에서 API 키나 사내 서버 주소가 외부 클라우드로 동기화되면 안 될 때',
        'Bruno를 설치해 내 컴퓨터 폴더를 Collection으로 지정하면 모든 요청 기록이 일반 텍스트 파일로 안전하게 남습니다.',
        'Git으로 팀 폴더와 함께 백업·관리할 수 있어 보안이 엄격한 엔지니어링 팀에서 빠르게 인기가 늘고 있습니다.'),
      mkTool('JSON 구조 시각화 도구', 'JSON Crack / JSON Formatter', ['입문 추천', '무료', '설치 불필요'],
        '한 줄로 빽빽하게 뭉쳐 있는 JSON 데이터를 깔끔하게 들여쓰기해 주거나(Formatter), 계층 관계를 마인드맵 트리 그림(JSON Crack)으로 한눈에 펼쳐 보여줍니다.',
        '복잡한 API 응답이나 mcp.json 설정 파일에서 쉼표(,) 하나가 빠져 에러가 났는데 어디가 틀렸는지 안 보일 때',
        'jsoncrack.com에 접속해 JSON 텍스트를 왼쪽 창에 붙여넣으면 오른쪽에 즉시 계층 다이어그램과 오류 줄이 표시됩니다.',
        '사내 기밀 정보가 든 JSON은 웹사이트에 올리지 말고 VS Code 안에서 Shift + Alt + F로 안전하게 정렬하세요.'),
      mkTool('명령줄 즉시 호출', 'curl (윈도우 기본 내장)', ['기본 내장', '무료', '윈도우 실행 가능'],
        '아무 프로그램도 켜지 않고 터미널(cmd/PowerShell)에서 한 줄 명령으로 서버 API를 즉시 찔러보고 응답을 확인하는 전 세계 개발자 공통 도구입니다.',
        '내 PC에 띄운 로컬 AI 서버(Ollama)나 사내 API 서버가 정상 작동 중인지 1초 만에 생존 확인할 때',
        '터미널에 "curl https://jsonplaceholder.typicode.com/todos/1"을 입력하면 JSON 데이터 한 건이 바로 출력됩니다.',
        'AI 문서에 나오는 curl 예제를 그대로 복사해 Postman에 붙여넣으면 요청 설정이 자동으로 채워집니다.'),
      mkTool('연습용 무료 공개 API', 'JSONPlaceholder', ['실습 추천', '무료', '설치 불필요'],
        '서버를 직접 만들거나 API 키를 발급받지 않아도 누구나 무료로 게시글·사용자·할 일 목록 JSON 데이터를 받아 연습할 수 있는 공개 테스트 API입니다.',
        '실제 사내 데이터를 건드리기 전에 API 호출과 JSON 파싱 코드를 실패 부담 없이 처음 연습해 보고 싶을 때',
        '브라우저 주소창에 "jsonplaceholder.typicode.com/users/1"을 쳐보기만 해도 실제 JSON 응답이 그대로 열립니다.',
        '브라우저로도 GET 방식의 공개 API는 바로 열어볼 수 있어 JSON 구조를 눈으로 익히기 가장 좋습니다.'),
      mkTool('API 명세서 · 즉시 테스트', 'Swagger UI (OpenAPI)', ['실무 표준', '무료', '오픈소스'],
        '서버가 어떤 API 주소와 JSON 입력을 받는지 웹 문서로 자동 정리해 주고, 페이지 안에서 바로 "Try it out" 버튼을 눌러 테스트해 볼 수 있는 표준 도구입니다.',
        '사내 개발팀이나 외부 서비스가 제공하는 API 사용 설명서를 읽고 바로 호출 시험을 해볼 때',
        'FastAPI 같은 파이썬 서버를 띄우면 /docs 주소에 Swagger 화면이 자동으로 만들어집니다.',
        '복잡한 문서 대신 Swagger 화면에서 필수 입력 칸(required)만 채워 실행하면 성공 JSON 예시가 바로 나옵니다.'),
      mkTool('터미널 JSON 필터 · 가공', 'jq', ['오픈소스', '무료', '윈도우 실행 가능'],
        '수천 줄짜리 거대한 JSON 파일에서 원하는 키 값만 0.1초 만에 뽑아내거나 표 형태로 걸러주는 초경량 명령줄 JSON 가공 도구입니다.',
        'API 응답이 너무 길어 필요한 품번·온도 항목만 추려내 자동화 스크립트에 넘기고 싶을 때',
        '윈도우 터미널에서 "winget install jqlang.jq"로 설치 후 curl 결과 뒤에 "| jq ."만 붙여 실행해 보세요.',
        'AI에게 "이 JSON에서 status가 NG인 name만 뽑는 jq 명령어 짜줘"라고 물으면 한 줄로 끝납니다.'),
      mkTool('인기 유료 · 팀 API 플랫폼', 'Postman (Basic / Professional)', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        '전 세계에서 가장 유명한 API 협업 플랫폼의 유료 플랜입니다. 무제한 자동 테스트 실행(Collection Runner), 팀 공용 문서 자동 게시, 모의 서버(Mock)를 제공합니다.',
        '팀 단위로 수십 개 API 테스트 시나리오를 공유하고 매일 자동으로 서버 상태를 점검해야 할 때',
        '개인 학습과 기본 테스트는 무료 플랜이나 Thunder Client/Bruno로 충분합니다.',
        '공용 환경변수(개발 서버 / 운영 서버)를 분리해 두면 버튼 하나로 테스트 대상을 안전하게 바꿀 수 있습니다.', 'paid'),
      mkTool('인기 유료 · 글로벌 API 마켓 · 툴', 'RapidAPI / Insomnia Pro', ['인기 유료 TOP', '구독형', '윈도우 실행 가능'],
        'RapidAPI는 날씨·번역·금융·OCR 등 수만 개 외부 상용 API를 하나의 키로 구독·테스트하는 마켓이고, Insomnia Pro는 Git 동기화가 강력한 고급 API 클라이언트입니다.',
        '직접 구축하기 어려운 외부 데이터 API를 빠르게 찾아 붙여보거나(RapidAPI) 팀 Git 기반 API 관리가 필요할 때',
        'RapidAPI에서 무료 티어(Freemium)가 붙은 API 1개를 골라 브라우저 테스트 버튼부터 눌러보세요.',
        '유료 API를 연결할 때는 반드시 월 호출 한도 알림(Billing Alert)을 먼저 설정해 과금 폭탄을 막으세요.', 'paid')
    ],
    initialState: { part: 'SP-101' },
    handlers: {
      setPart: function (s, wiki, p) { s.part = p; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('1-4');
      var cur = PARTS_DB_1_4[s.part] || PARTS_DB_1_4['SP-101'];

      return (
        wiki.renderJumpBar('비교 & 오해') +
        wiki.renderHeroSection(
          u,
          'API는 홀과 주방을 잇는 서빙 직원,<br/>JSON은 이름표가 붙은 표준 트레이입니다.',
          '사용자 화면(손님)이 필요한 데이터를 요청할 때, 안쪽 서버(주방)와 안전하게 주문을 주고받기 위해 사용하는 두 가지 약속입니다.',
          [
            { k: 'API = 서빙 직원 (공식 창구)', v: '손님이 주방에 함부로 들어가지 않고, 서빙 직원을 통해 정해진 주소로 안전하게 데이터를 요청합니다.' },
            { k: 'JSON = 표준 서빙 트레이', v: '{"품번":"SP-101","재질":"EPDM"}처럼 칸마다 이름표를 붙여 어느 프로그램이든 헷갈리지 않고 읽습니다.' },
            { k: 'AI 자동화(4-3)와의 연결', v: 'AI가 외부 앱과 대화하는 MCP 커넥터도 내부적으로는 바로 이 API와 JSON으로 통신합니다.' }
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
                '<text x="125" y="117" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--blue)">품번 SP-101 조회</text>' +
                '<text x="125" y="176" text-anchor="middle" font-size="17" font-weight="700" fill="var(--text-1)">1. 홀의 손님</text>' +
                '<text x="125" y="200" text-anchor="middle" font-size="12.5" fill="var(--text-2)">클라이언트 (화면)</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-4\',1)">' +
                '<rect x="388" y="42" width="192" height="96" rx="18" fill="var(--card)" stroke="var(--amber)" stroke-width="1.8"/>' +
                '<text x="484" y="76" text-anchor="middle" font-size="15.5" font-weight="700" fill="var(--amber)">2. 서빙 직원 (API)</text>' +
                '<text x="484" y="102" text-anchor="middle" font-size="12" font-family="var(--font-mono)" fill="var(--text-2)">GET /api/parts/SP-101</text>' +
                '<text x="484" y="122" text-anchor="middle" font-size="11.5" fill="var(--text-3)">주문 전달 →</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-4\',3)">' +
                '<rect x="388" y="162" width="192" height="106" rx="18" fill="var(--card)" stroke="var(--green)" stroke-width="1.8"/>' +
                '<text x="484" y="194" text-anchor="middle" font-size="15.5" font-weight="700" fill="var(--green)">4. 표준 트레이 (JSON)</text>' +
                '<rect x="406" y="206" width="156" height="44" rx="8" fill="#111114"/>' +
                '<text x="484" y="225" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="#30D158">{"part":"SP-101",</text>' +
                '<text x="484" y="241" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="#F5F5F7"> "mat":"EPDM 60"}</text>' +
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
                '<thead><tr><th>구분</th><th>레스토랑 비유</th><th>실제 역할</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>API</td><td>서빙 직원 (주문 창구)</td><td>주소(URL)와 방식(GET/POST)으로 대화</td></tr>' +
                  '<tr><td>JSON</td><td>이름표 붙은 표준 트레이</td><td>중괄호 {} 안에 "키":"값"으로 포장</td></tr>' +
                  '<tr><td>API 키</td><td>직원 전용 주방 출입증</td><td>허가된 사용자만 호출하게 막는 보안 열쇠</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. JSON은 자바스크립트에서만 쓰나요?</div><div class="qa-a"><strong>아닙니다!</strong> 이름만 자바스크립트에서 유래했을 뿐, 파이썬·엑셀·AI 설정 파일 등 거의 모든 프로그램이 표준 트레이처럼 씁니다.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. API 키를 코드에 그대로 적으면 안 되나요?</div><div class="qa-a">외부에 유출되면 다른 사람이 내 요금으로 AI를 쓸 수 있으므로 반드시 <strong>환경변수(.env)</strong>에 따로 보관해야 합니다.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">왼쪽에서 부품 품번을 눌러 사내 API에 요청을 보내고, 오른쪽에 돌아오는 실제 JSON 응답 형식을 확인해 보세요.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>사내 품번 API 요청 보내기</span><span style="color:var(--blue);">REQUEST</span></div>' +
              '<div class="lab-body">' +
                '<div class="btn-row">' +
                  Object.keys(PARTS_DB_1_4).map(function (p) {
                    return '<button type="button" class="opt-btn ' + (s.part === p ? 'active' : '') + '" onclick="wikiAct(\'1-4\',\'setPart\',\'' + p + '\')">' + p + ' (' + PARTS_DB_1_4[p].name + ')</button>';
                  }).join('') +
                '</div>' +
                '<pre class="code-pre">GET https://intranet.company.local/api/parts/' + cur.part + '\nAuthorization: Bearer ********</pre>' +
                '<div class="tip-box"><strong>확인 포인트:</strong> 요청 주소 끝의 품번만 바뀌어도 주방(서버)이 정확히 그 부품의 JSON 트레이를 골라 내려줍니다.</div>' +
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
                '<li><span class="sum-num">1</span><span><strong>API</strong>는 홀과 주방 사이를 안전하게 잇는 서빙 직원(공식 창구)입니다.</span></li>' +
                '<li><span class="sum-num">2</span><span><strong>JSON</strong>은 키와 값 이름표를 붙여 보내는 전 세계 공통 포장 규격입니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>최신 AI 자동화와 MCP 커넥터도 결국 내부적으로는 API와 JSON 통신입니다.</span></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 1-5: 프론트엔드 vs 백엔드 구조
  // ===========================================================================
  var SCENARIOS_1_5 = {
    login: {
      label: '사내 포털 로그인',
      badge: '프론트 + 백엔드 + DB',
      color: 'var(--blue)',
      steps: [
        '[프론트엔드] 사용자가 아이디·비밀번호를 입력하고 로그인 버튼을 누릅니다.',
        '[API 통신] 입력값을 HTTPS 암호화 채널로 백엔드 서버(/api/login)에 보냅니다.',
        '[백엔드] 비밀번호를 암호화해 검증하고, DB에서 사원 권한을 확인해 출입증(토큰)을 발급합니다.',
        '[프론트엔드] 발급받은 출입증을 받아 관리자 전용 메뉴 화면을 열어줍니다.'
      ],
      why: '비밀번호 확인과 권한 검사를 브라우저(프론트)에서 처리하면 개발자 도구(F12)로 누구나 우회할 수 있어 반드시 뒤쪽 통제실(백엔드)이 맡습니다.'
    },
    filter: {
      label: '화면 목록 검색 · 정렬',
      badge: '프론트엔드 단독 처리',
      color: 'var(--green)',
      steps: [
        '[프론트엔드] 이미 브라우저에 불러온 백과사전 57개 단원 목록을 메모리에서 바로 걸러냅니다.',
        '[프론트엔드] 서버에 묻지 않고 JavaScript가 0.01초 만에 검색 결과와 다크 모드를 즉시 바꿉니다.',
        '[백엔드] 호출 없음 (서버 부담 0 · 인터넷이 잠깐 끊겨도 즉시 동작!)'
      ],
      why: '화면 색상 전환, 글자 크기 조절, 소규모 목록 검색처럼 보안이 필요 없는 빠른 반응은 프론트엔드 혼자 처리하는 것이 가장 쾌적합니다.'
    },
    save: {
      label: '시험 성적서 DB 저장',
      badge: '프론트 + 백엔드 + DB',
      color: 'var(--amber)',
      steps: [
        '[프론트엔드] 고무 경도·인장강도 입력값의 빈칸·숫자 형식을 1차 검사한 뒤 전송합니다.',
        '[백엔드] 작성자 권한과 데이터 무결성(단위·범위)을 2차로 엄격히 검증합니다.',
        '[데이터베이스] 검증을 통과한 기록만 고유 번호(PK)를 붙여 영구 저장합니다.',
        '[프론트엔드] "저장 완료 (201 Created)" 응답을 받아 화면 표에 새 행을 띄웁니다.'
      ],
      why: '여러 명이 동시에 저장해도 자료가 꼬이지 않고, 허가받지 않은 수정 요청을 막으려면 반드시 백엔드를 거쳐 DB에 기록해야 합니다.'
    },
    ai: {
      label: '사내 AI 문서 요약 요청',
      badge: '프론트 + 백엔드 + AI 엔진',
      color: 'var(--blue)',
      steps: [
        '[프론트엔드] 사용자가 PDF 로그를 올리고 "3줄 요약" 버튼을 클릭합니다.',
        '[백엔드] 서버 금고(.env)에 숨겨둔 AI API 키를 꺼내 AI 모델(또는 사내 로컬 LLM)을 안전하게 호출합니다.',
        '[백엔드] 모델 응답을 받아 사내 표준 양식으로 다듬어 프론트엔드로 돌려줍니다.',
        '[프론트엔드] 스트리밍 글자가 타자기처럼 화면에 깔끔하게 출력됩니다.'
      ],
      why: 'AI API 키를 프론트엔드 코드에 넣으면 방문자 누구나 키를 훔쳐 쓸 수 있으므로, 외부/사내 AI 호출은 백엔드 서버가 대행하는 것이 정석입니다.'
    }
  };

  W.registerUnit('1-5', {
    analogy: {
      tag: '1-5 역할 비유 · 건물 로비(전시장)와 뒤쪽 중앙 통제실',
      text: '방문객이 직접 보고 버튼을 누르는 로비·전시장(프론트엔드)과, 뒤쪽에서 출입 권한을 검사하고 창고에서 자료를 꺼내 주는 중앙 통제실(백엔드)의 분업 구조입니다.'
    },
    videos: [
      { id: 'aXi1H_4ncvs', title: '프론트엔드 백엔드란 무엇인가? | 클라이언트 서버란 무엇인가?', ch: '짐코딩 · 8분' },
      { id: '3JjqFeDxkoo', title: '프론트엔드? 백엔드? 초등학생도 이해하는 웹 개발 기초 개념', ch: '원투코딩 · 6분' }
    ],
    popups: [
      { step: '앞쪽 공간 · 로비와 전시장', title: '프론트엔드 (브라우저 화면)', desc: 'HTML·CSS·JavaScript(React 등)로 만들어져 사용자 눈앞에 펼쳐지는 화면과 버튼, 검색 필터 전체를 담당합니다.', ex: '건물 비유: 방문객이 직접 걸어 다니며 안내판을 읽고 버튼을 누르는 깔끔한 로비와 전시장입니다.' },
      { step: '보안 출입문 · 안내 데스크', title: 'API 통신 통로 (HTTP/JSON)', desc: '로비(프론트)에서 들어온 요청을 정해진 규격으로 통제실(백엔드)에 전달하고 결과를 다시 화면으로 보냅니다.', ex: '건물 비유: 방문객이 통제실에 무단 침입하지 못하도록 신분증을 확인하고 요청서만 주고받는 안내 데스크입니다.' },
      { step: '뒤쪽 공간 · 중앙 통제실', title: '백엔드 (서버 비즈니스 로직)', desc: 'Python(FastAPI)·Node.js·Java 등으로 짜여 로그인 검증, 권한 통제, 계산, AI API 호출 등 핵심 규칙을 처리합니다.', ex: '건물 비유: 방문객 눈에 보이지 않지만 건물 전체의 전기·보안·출입 승인을 책임지는 중앙 통제실입니다.' },
      { step: '지하 금고 · 물류 창고', title: '데이터베이스 (영구 저장소)', desc: '회원 정보, 부품 스펙, 시험 성적서처럼 서버가 꺼져도 사라지면 안 되는 데이터를 안전하게 보관합니다.', ex: '건물 비유: 통제실 직원(백엔드)만 열쇠를 가지고 출입할 수 있는 지하 보안 창고입니다.' }
    ],
    tools: [
      mkTool('현대 프론트엔드 표준', 'React / Next.js', ['실무 표준', '무료', '윈도우 실행 가능'],
        '화면을 버튼·카드·메뉴 같은 재사용 부품(컴포넌트)으로 조립해 대규모 웹앱을 만드는 전 세계 1위 프론트엔드 라이브러리(React)와 풀스택 프레임워크(Next.js)입니다.',
        '단일 HTML 파일을 넘어 로그인·여러 페이지·복잡한 상태 관리가 필요한 본격적인 웹 서비스를 만들 때',
        '단순 도구는 HTML로 먼저 익히고, 화면이 복잡해지면 Next.js 공식 템플릿(npx create-next-app)으로 확장해 보세요.',
        'AI 바이브 코딩 도구가 가장 잘 생성하는 코드 스타일이 React + Tailwind CSS 조합입니다.'),
      mkTool('초고속 프론트엔드 빌드', 'Vite', ['입문 추천', '무료', '윈도우 실행 가능'],
        '프론트엔드 코드를 저장하는 순간 0.1초 만에 화면에 반영하고, 배포용으로 가볍게 압축해 주는 차세대 표준 개발 서버입니다.',
        'React나 바닐라 JS 프로젝트를 무거운 설정 없이 빠르고 가볍게 시작하고 싶을 때',
        '터미널에서 "npm create vite@latest" 한 줄만 치면 10초 만에 깨끗한 프론트엔드 프로젝트가 생성됩니다.',
        '옛날 도구(Webpack)보다 수십 배 빨라 현재 거의 모든 신규 프론트엔드 프로젝트의 기본 엔진입니다.'),
      mkTool('파이썬 최강 백엔드 서버', 'Python FastAPI', ['AI 실무 1순위', '무료', '윈도우 실행 가능'],
        '파이썬 문법 몇 줄만으로 초고속 API 서버와 자동 테스트 문서(Swagger UI)를 동시에 만들어 주는 현대 파이썬 백엔드 1위 프레임워크입니다.',
        '엑셀 자동화·로컬 AI(Ollama)·사내 문서 검색(RAG) 파이썬 코드를 웹 화면에서 버튼으로 실행할 수 있게 연결할 때',
        'pip install fastapi uvicorn 설치 후 10줄짜리 main.py를 실행하면 바로 /docs 테스트 페이지가 열립니다.',
        'AI·데이터 분석 생태계가 파이썬 중심이므로 비전공자·엔지니어에게 가장 실용적인 백엔드 도구입니다.'),
      mkTool('자바스크립트 백엔드', 'Node.js / Express', ['실무 표준', '무료', '윈도우 실행 가능'],
        '브라우저에서만 돌던 JavaScript를 서버(백엔드)에서도 실행하게 해 주어, 프론트와 백엔드를 언어 하나로 통일할 수 있게 만든 실행 환경입니다.',
        '프론트엔드와 백엔드를 모두 자바스크립트/타입스크립트 한 언어로 깔끔하게 개발하고 싶을 때',
        'nodejs.org에서 LTS 버전을 설치하면 npm 패키지 관리자와 함께 프론트·백엔드 실행 준비가 끝납니다.',
        '실시간 채팅, 알림 서버, 가벼운 MCP 커넥터 서버를 만들 때 생태계가 압도적으로 넓습니다.'),
      mkTool('백엔드 올인원 무료 플랫폼', 'Supabase', ['입문 추천', '무료 플랜', '설치 불필요'],
        '직접 백엔드 서버를 짜지 않아도 클릭 몇 번으로 데이터베이스(PostgreSQL), 회원가입·로그인 인증, 파일 저장소, 자동 API를 한꺼번에 제공하는 오픈소스 플랫폼입니다.',
        '프론트엔드 화면만 만들고, 복잡한 로그인·DB 서버 구축은 안전하게 검증된 플랫폼에 맡기고 싶을 때',
        '무료 프로젝트 생성 후 제공되는 URL과 공개 키를 프론트엔드에 연결하면 바로 데이터 저장이 가능합니다.',
        '행 수준 보안(RLS) 규칙을 켜두면 로그인한 본인 데이터만 읽고 쓰도록 안전하게 잠글 수 있습니다.'),
      mkTool('구글 실시간 백엔드', 'Firebase (무료 Spark 플랜)', ['빠른 제작', '무료 플랜', '설치 불필요'],
        '구글이 운영하는 백엔드 서비스로, 구글 로그인 연동·실시간 문서 DB(Firestore)·무료 웹 호스팅까지 초보자가 빠르게 붙일 수 있습니다.',
        '소규모 설문 앱, 실시간 메모장, 사내 간이 신청 폼 같은 프로토타입을 하루 만에 완성할 때',
        'Firebase 콘솔에서 웹 앱을 등록하고 Authentication(구글 로그인)과 Firestore 2개만 먼저 켜보세요.',
        '무료 할당량이 넉넉하지만 유료 전환 시 읽기 횟수 기준 과금이므로 예산 알림을 걸어두면 안심됩니다.'),
      mkTool('프론트·백 통신 엑스레이', 'Chrome DevTools (Elements · Network)', ['기본 내장', '무료', '윈도우 실행 가능'],
        '화면 배치(프론트)는 Elements 탭에서, 서버 요청·응답(백엔드)은 Network 탭에서 한 번에 분리 진단할 수 있는 필수 도구입니다.',
        '버튼을 눌렀는데 오류가 났을 때 화면 코드 문제인지(400번대), 서버 장애인지(500번대) 구분할 때',
        'F12 → Network → Fetch/XHR 필터를 누르면 백엔드 API 통신 내역만 깔끔하게 골라 볼 수 있습니다.',
        '상태 코드 401/403은 로그인·권한 문제, 404는 주소 오타, 500은 백엔드 서버 내부 오류라는 신호입니다.'),
      mkTool('백엔드 자동 문서화', 'Swagger / OpenAPI', ['실무 표준', '무료', '오픈소스'],
        '프론트엔드 담당자와 백엔드 담당자가 서로 어떤 주소와 JSON 형식으로 대화할지 자동으로 정리해 주는 표준 명세서 화면입니다.',
        '백엔드 API를 만든 뒤 프론트엔드 화면에 붙이기 전에 요청·응답 형식을 미리 맞춰볼 때',
        'FastAPI를 쓰면 별도 설정 없이 http://localhost:8000/docs 주소에 자동 생성됩니다.',
        'AI에게 Swagger JSON 문서를 통째로 넘겨주면 그에 딱 맞는 프론트엔드 호출 코드를 정확히 짜줍니다.'),
      mkTool('인기 유료 · 프론트·풀스택 배포', 'Vercel Pro', ['인기 유료 TOP', '월 구독', '클라우드'],
        'Next.js와 프론트엔드 웹앱을 전 세계 가장 빠른 속도로 배포하고, 수정할 때마다 미리보기 주소(Preview URL)를 자동 생성해 주는 업계 1위 플랫폼입니다.',
        '개인 무료 한도를 넘어 팀 협업, 상용 트래픽, 서버리스 백엔드 함수까지 안정적으로 운영할 때',
        '개인 프로젝트는 무료 Hobby 플랜으로 시작하고, 팀원과 공동 배포·상업 운영 시 Pro로 전환하세요.',
        'GitHub에 코드를 올리기만 하면 30초 만에 자동 빌드·배포와 HTTPS 자물쇠까지 완료됩니다.', 'paid'),
      mkTool('인기 유료 · 간편 백엔드 호스팅', 'Railway / Render Pro', ['인기 유료 TOP', '월 과금', '클라우드'],
        '복잡한 AWS 서버 세팅 없이 GitHub 저장소만 연결하면 Python FastAPI·Node.js 백엔드와 데이터베이스를 클릭 몇 번으로 24시간 띄워주는 인기 호스팅입니다.',
        '정적 웹(프론트)을 넘어 실제 파이썬 백엔드 서버와 DB를 24시간 안정적으로 돌려야 할 때',
        '무료 체험·소액 종량제($5~)로 파이썬 백엔드 1개를 올려보면 서버 배포의 두려움이 단번에 사라집니다.',
        '자동 재시작, 로그 실시간 조회, 환경변수(.env) 보안 관리 화면이 초보자도 이해하기 쉽게 잘 되어 있습니다.', 'paid'),
      mkTool('인기 유료 · 프론트·풀스택 전문 IDE', 'JetBrains WebStorm', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        'JavaScript·TypeScript·React·Node.js 대규모 프로젝트를 다룰 때 강력한 코드 추적, 리팩토링, 내장 디버거를 제공하는 프리미엄 전문 IDE입니다.',
        '수십~수백 개 파일로 커진 프론트·백엔드 통합 프로젝트를 체계적으로 관리하고 싶을 때',
        '비상업적 개인 학습·오픈소스 용도는 무료 라이선스도 제공하므로 먼저 직접 체험해 보세요.',
        '함수 이름을 바꿀 때 연결된 모든 프론트·백엔드 파일을 놓치지 않고 한 번에 안전하게 고쳐줍니다.', 'paid')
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
            { k: '백엔드 = 중앙 통제실 (서버)', v: 'Python·Node.js 등으로 서버 안에서만 돌아갑니다. 로그인 인증, 권한 확인, DB 저장, AI API 키 관리를 안전하게 처리합니다.' },
            { k: '왜 둘을 나눌까?', v: '보안(열쇠 숨기기), 성능(화면은 빠르게), 협업(디자인과 서버 로직 분리) 세 마리 토끼를 모두 잡기 위해서입니다.' }
          ],
          ['프론트엔드', '백엔드', 'API', '서버', '클라이언트']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">앞면(프론트)과 뒷면(백엔드)이 보안 경계를 두고 협력하는 구조</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">가운데 점선(보안 경계선) 왼쪽은 누구나 볼 수 있는 영역, 오른쪽은 서버만 접근하는 보호 영역입니다.</span><span class="hint-pill">각 영역을 클릭하면 설명 팝업이 열립니다</span></div>' +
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
                  '<tr><td>풀스택</td><td>프론트 + 백엔드 모두</td><td>기획부터 화면·서버·DB 배포까지 1인/소팀 완결</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. 왜 브라우저(프론트)에서 바로 DB에 접속하면 안 되나요?</div><div class="qa-a">브라우저 코드는 <strong>F12 개발자 도구로 누구나 100% 훔쳐볼 수 있기 때문</strong>입니다. DB 비밀번호가 노출되면 누군가 회사 데이터를 통째로 지울 수 있습니다.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. 지금 보고 있는 이 백과사전은 프론트엔드인가요?</div><div class="qa-a"><strong>맞습니다!</strong> 로그인이나 공용 DB 저장이 필요 없는 읽기·체험용 도구이므로 프론트엔드(HTML/JS)만으로 가볍고 무료(GitHub Pages)로 운영할 수 있습니다.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">왼쪽에서 실제 업무 상황을 클릭해 보세요. 어떤 작업은 프론트엔드 혼자 0.01초 만에 끝내고, 어떤 작업은 반드시 백엔드 통제실을 거치는지 흐름을 비교할 수 있습니다.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>업무 시나리오 선택</span><span style="color:var(--blue);">SCENARIO</span></div>' +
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
                '<li><span class="sum-num">2</span><span><strong>백엔드</strong>는 뒤쪽 통제실(서버)로, 로그인 검증·DB 저장·API 키 보호를 전담합니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>백과사전·계산기처럼 비밀 데이터가 없다면 프론트엔드만으로 무료 배포가 가능합니다.</span></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 1-6: 로컬 환경과 클라우드 서버
  // ===========================================================================
  function diagnose1_6(s) {
    if (s.offline) {
      return {
        env: '완전 로컬 환경 (내 PC 단독 실행)',
        color: 'var(--green)',
        stack: '내 PC index.html + Python 로컬 실행 + Ollama / LM Studio',
        reason: '인터넷이 끊긴 폐쇄망 환경이므로 외부 클라우드는 연결 자체가 불가능합니다. 내 컴퓨터 안에서 100% 독립 실행되는 로컬 도구가 유일하고 가장 안전한 정답입니다.'
      };
    }
    if (s.secret && s.share) {
      return {
        env: '사내 온프레미스 서버 (또는 사내망 하이브리드)',
        color: 'var(--amber)',
        stack: '회사 전산실 GPU/웹 서버 + Docker + Open WebUI (사내 IP 전용)',
        reason: '대외비 자료를 외부 클라우드에 올릴 수 없으면서 팀원들과 함께 접속해야 하므로, 회사 내부망에만 열리는 전용 서버(온프레미스) 구성이 정석입니다.'
      };
    }
    if (s.secret && !s.share) {
      return {
        env: '로컬 환경 (내 책상 PC 작업실)',
        color: 'var(--green)',
        stack: '내 윈도우 PC 로컬 폴더 + VS Code + Ollama 로컬 AI',
        reason: '사내 기밀 데이터를 혼자 안전하게 다루는 목적이므로, 사외 유출 위험 0% · 서버 유지비 0원인 내 PC 로컬 환경이 가장 적합합니다.'
      };
    }
    if (s.share && s.zeroCost) {
      return {
        env: '무료 정적 클라우드 (GitHub Pages · Cloudflare Pages)',
        color: 'var(--blue)',
        stack: 'GitHub Pages / Cloudflare Pages / Vercel Hobby (월 0원)',
        reason: '기밀이 없는 자료를 폰·PC 어디서나 무료 주소(URL)로 열어보고 공유하려면 지금 이 백과사전처럼 정적 클라우드 호스팅이 최고 가성비입니다.'
      };
    }
    return {
      env: '하이브리드 · 관리형 클라우드 (AWS · Vercel · Supabase)',
      color: 'var(--blue)',
      stack: 'Vercel(화면) + Railway/Supabase(서버·DB) + 클라우드 AI API',
      reason: '여러 사용자가 24시간 접속해 데이터를 주고받고 최신 AI 성능까지 활용해야 하므로, 쓴 만큼만 내고 확장되는 클라우드 서버가 가장 효율적입니다.'
    };
  }

  W.registerUnit('1-6', {
    analogy: {
      tag: '1-6 역할 비유 · 내 책상 개인 작업실과 대형 전문 센터',
      text: '자료가 사외로 한 글자도 나가지 않는 내 책상 개인 작업실(로컬 PC), 회사 안에 꾸린 팀 전용 보안 연구실(온프레미스), 필요할 때마다 초대형 설비를 빌려 쓰는 전문 센터(클라우드)의 선택 기준입니다.'
    },
    videos: [
      { id: 'exewHoMNjsQ', title: '클라우드 컴퓨팅 한 방 정리 [안될과학-긴급과학 X AWS]', ch: '안될과학 · 9분' },
      { id: 'et8iYuidWuU', title: '온프레미스 vs 클라우드, 어떤 기준으로 선택해야 할까?', ch: '쉐어드IT · 9분' }
    ],
    popups: [
      { step: '내 책상 작업실', title: '로컬 환경 (내 PC · localhost)', desc: '내 컴퓨터의 CPU·GPU·SSD 안에서 프로그램과 AI가 직접 돌아갑니다. 인터넷이 끊겨도 작동하며 파일이 사외로 한 글자도 나가지 않습니다.', ex: '작업실 비유: 문 걸어 잠근 내 책상 개인 작업실입니다. 내 PC의 index.html과 Ollama 로컬 AI가 대표적입니다.' },
      { step: '사내 공용 작업실', title: '온프레미스 (사내 자체 서버)', desc: '회사 전산실에 직접 컴퓨터(GPU 서버)를 사서 설치하고, 사내 인트라넷에 연결된 직원들만 접속해 쓰는 중간 형태입니다.', ex: '작업실 비유: 우리 회사 건물 안에 따로 차려 둔 팀 전용 보안 연구실입니다. 초기 장비비가 들지만 사내 기밀 통제력이 완벽합니다.' },
      { step: '대형 전문 센터', title: '클라우드 환경 (AWS · Vercel · 웹 AI)', desc: '아마존·구글·마이크로소프트가 운영하는 전 세계 데이터센터의 서버와 저장 공간을 인터넷으로 필요한 만큼만 빌려 씁니다.', ex: '작업실 비유: 비싼 장비를 직접 사지 않고 필요할 때마다 최첨단 공용 센터의 공간과 계산력을 빌려 쓰는 방식입니다.' },
      { step: '현실적 선택 전략', title: '하이브리드 (보안 + 편의 조합)', desc: '사내 기밀 도면·시험 데이터는 로컬/온프레미스에서 처리하고, 일반 리서치·공개 웹앱 배포는 클라우드를 쓰는 혼합 전략이 가장 실용적입니다.', ex: '작업실 비유: 대외비 도면은 내 작업실 금고에서 다루고, 외부에 알릴 전시 자료는 대형 센터에 올려 공유하는 방식입니다.' }
    ],
    tools: [
      mkTool('무료 정적 웹 클라우드', 'GitHub Pages', ['입문 1순위', '완전 무료', '설치 불필요'],
        'HTML·CSS·JS로 만든 내 백과사전이나 업무 가이드를 GitHub 저장소에 올리기만 하면 전 세계 어디서나 열리는 HTTPS 웹사이트로 무료 배포해 주는 서비스입니다.',
        '기밀이 없는 나만의 백과사전·포트폴리오·문서 사이트를 서버비 0원으로 폰과 PC에서 열어보고 싶을 때',
        '저장소 Settings → Pages → main 브랜치 선택 후 Save만 누르면 1분 만에 https://내아이디.github.io 주소가 생깁니다.',
        '단일 파일뿐 아니라 지금처럼 index.html + units/ch1.js~ch7.js 분리 구조도 완벽하게 지원합니다.'),
      mkTool('비공개 무료 정적 클라우드', 'Cloudflare Pages', ['보안 추천', '무료 플랜', '설치 불필요'],
        'GitHub 저장소를 비공개(Private)로 숨겨둔 상태에서도 무료로 웹사이트를 배포하고, 원하면 내 이메일 인증 잠금(Access)까지 무료로 씌울 수 있는 클라우드입니다.',
        '코드는 남에게 공개하지 않으면서 나만 아는 주소(원하는이름.pages.dev)로 백과사전을 열어보고 싶을 때',
        'Cloudflare 가입 → Workers & Pages → GitHub 비공개 저장소 연결만 누르면 수정할 때마다 자동 배포됩니다.',
        '트래픽 대역폭 제한이 사실상 무제한이라 이미지나 단원이 많아져도 매우 빠르고 안정적입니다.'),
      mkTool('프론트·풀스택 클라우드', 'Vercel (Hobby 무료)', ['입문 추천', '무료 플랜', '설치 불필요'],
        '정적 사이트뿐 아니라 가벼운 백엔드 API 함수까지 무료 플랜에서 함께 띄울 수 있는 현대 웹 개발자 최애 배포 플랫폼입니다.',
        '단순 HTML을 넘어 간단한 서버 API나 React/Next.js 웹앱을 가장 편하게 클라우드에 올리고 싶을 때',
        'GitHub 계정으로 로그인해 저장소를 Import하면 30초 안에 원하는이름.vercel.app 주소가 생성됩니다.',
        '코드를 수정해 올릴 때마다 이전 버전으로 1초 만에 되돌리는 롤백(Instant Rollback) 기능이 매우 편리합니다.'),
      mkTool('내 PC 로컬 AI 엔진', 'Ollama / LM Studio', ['보안 최강', '무료', '윈도우 실행 가능'],
        '인터넷이나 외부 클라우드 서버로 자료를 전혀 보내지 않고, 내 윈도우 PC 안에서 직접 최신 오픈소스 AI 모델(Qwen·Llama·Gemma)을 돌리는 대표 로컬 도구입니다.',
        '사내 도면·시험 성적서·고객 메일처럼 외부 클라우드 AI에 절대 올리면 안 되는 기밀 문서를 다룰 때',
        'GUI 화면이 편하면 LM Studio를, 자동화 도구·MCP와 연결하려면 Ollama를 설치해 7B~8B 모델부터 돌려보세요.',
        '로컬 실행은 전기료 외 API 사용료가 0원이므로 대량 문서 분류나 반복 테스트에 압도적으로 유리합니다.'),
      mkTool('로컬·서버 통일 상자', 'Docker Desktop', ['실무 필수', '개인 무료', '윈도우 실행 가능'],
        '내 PC(로컬)에서 테스트한 자동화 툴(n8n)이나 사내 AI 화면(Open WebUI)을 컨테이너 상자째로 회사 서버(온프레미스)나 클라우드로 그대로 옮겨 실행합니다.',
        '"내 PC에서는 잘 됐는데 사내 서버에 옮기니 안 돼요" 문제를 없애고 AI 도구를 깔끔하게 띄울 때',
        '윈도우에서 WSL2를 켠 뒤 Docker Desktop을 설치하면 명령어 한 줄로 수백 개 오픈소스 서버를 띄울 수 있습니다.',
        '기업(대규모 사업장) 사내 PC에서는 Docker Desktop 유료 라이선스 기준을 확인하고 Podman/WSL 리눅스 도커를 대안으로 씁니다.'),
      mkTool('윈도우 속 리눅스 작업실', 'WSL2 (Windows Subsystem for Linux)', ['기본 내장', '무료', '윈도우 실행 가능'],
        '윈도우 PC 안에 진짜 리눅스 환경을 가볍게 띄워, 클라우드 서버와 거의 동일한 환경에서 파이썬·도커·AI 도구를 로컬 테스트할 수 있게 해 줍니다.',
        '윈도우 경로 오류나 패키지 설치 충돌 없이 클라우드 서버와 똑같은 리눅스 명령어를 연습하고 싶을 때',
        '윈도우 PowerShell(관리자)에서 "wsl --install" 한 줄만 치고 재부팅하면 Ubuntu 리눅스가 자동 설치됩니다.',
        'VS Code의 "WSL" 확장을 깔면 윈도우 화면 그대로 리눅스 폴더 속 코드를 쾌적하게 편집할 수 있습니다.'),
      mkTool('내 PC 비공개 원격 접속', 'Tailscale', ['실무 꿀팁', '개인 무료', '윈도우 실행 가능'],
        '클라우드에 서버를 빌리지 않고, 집에 켜둔 내 로컬 PC나 로컬 AI 서버를 밖에서 스마트폰·노트북으로 암호화해 접속하게 해 주는 개인 사설망입니다.',
        '집 데스크톱 GPU에 띄워둔 로컬 AI나 사내 테스트 서버를 외부에서도 내 기기만으로 안전하게 접속할 때',
        'PC와 스마트폰에 각각 앱을 설치하고 같은 계정으로 로그인하면 내 기기끼리만 통하는 전용 IP가 생깁니다.',
        '외부 해커에게는 포트 자체가 보이지 않아 공유기 포트포워딩보다 보안성이 월등히 높습니다.'),
      mkTool('클라우드 평생 무료 체험', 'Oracle Cloud Free / AWS Free Tier', ['실습 추천', '무료 티어', '클라우드'],
        '실제 리눅스 클라우드 서버(가상 머신)를 직접 빌려 켜보고 SSH 접속, 웹 서버 띄우기, 도커 실행을 무료 범위 안에서 실습할 수 있는 클라우드 입문 티어입니다.',
        '대기업 전산실과 스타트업이 쓰는 실제 클라우드 가상 서버(EC2 등)의 동작 방식을 직접 만져보고 싶을 때',
        '가입 직후 반드시 "Billing Alert(예산 1달러 초과 시 메일 알림)"를 먼저 설정하고 무료 등급 사양만 선택하세요.',
        '클라우드 서버를 안 쓸 때는 "중지(Stop)" 또는 "종료(Terminate)"를 눌러두어야 의도치 않은 과금을 막습니다.'),
      mkTool('인기 유료 · 글로벌 3대 클라우드', 'AWS / Microsoft Azure / Google Cloud', ['인기 유료 TOP', '종량제', '기업 표준'],
        '전 세계 기업 IT 인프라의 70% 이상을 차지하는 3대 초대형 클라우드 플랫폼입니다. 서버, DB, 사내 전용 AI(Bedrock·Azure OpenAI·Vertex AI)까지 모두 제공합니다.',
        '실제 기업 서비스 운영이나, 학습 제외와 보안 규정이 법적으로 보장되는 기업용 클라우드 AI를 도입할 때',
        '마이크로소프트 365(아웃룩·팀즈)를 쓰는 회사라면 Azure, 데이터·AI 분석은 GCP, 범용 인프라는 AWS를 많이 채택합니다.',
        '클라우드는 수도세처럼 켜둔 시간과 트래픽만큼 과금되므로 비용 대시보드와 자동 종료 스케줄 관리가 핵심입니다.', 'paid'),
      mkTool('인기 유료 · 엣지 클라우드 · 보안', 'Cloudflare Pro / Workers Paid', ['인기 유료 TOP', '월 구독', '클라우드'],
        '전 세계 300개 이상 도시에 분산된 서버에서 초저지연 웹 호스팅, API 처리, DDoS 방어를 아주 합리적인 고정 요금으로 제공하는 최신 인기 클라우드입니다.',
        '트래픽 급증으로 인한 AWS 요금 폭탄 걱정 없이 예측 가능한 비용으로 빠른 글로벌 웹 서비스를 운영할 때',
        '무료 플랜으로 먼저 사이트를 올려본 뒤, 추가 실행 시간이나 고급 보안 방화벽이 필요할 때 $5~$20 플랜으로 올리세요.',
        '데이터 송신 요금(Egress Fee)이 무료인 R2 파일 저장소 덕분에 이미지·문서가 많은 서비스에 가성비가 뛰어납니다.', 'paid'),
      mkTool('인기 유료 · 클라우드 GPU 임대', 'RunPod / Google Colab Pro', ['인기 유료 TOP', '시간·월 과금', 'AI 특화'],
        '수백만~수천만 원짜리 고가 GPU를 직접 사지 않고, AI 모델 학습이나 대형 오픈소스 LLM 테스트가 필요할 때만 시간당 몇백~몇천 원으로 클라우드 GPU를 빌려 씁니다.',
        '내 PC 그래픽카드 VRAM이 부족해 대형 모델(32B·70B)이나 이미지·도면 파인튜닝을 잠깐 돌려봐야 할 때',
        '가벼운 파이썬 실험은 Colab Pro로, Ollama·vLLM 같은 서버형 GPU 임대는 RunPod에서 시간제로 시작해 보세요.',
        '실험이 끝나면 반드시 인스턴스를 "Terminate(종료)"해야 켜둔 채 방치되어 요금이 새는 일을 막을 수 있습니다.', 'paid')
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
          '프로그램이나 AI를 "어디서 실행할 것인가"에 따라 보안 수준, 비용, 공유 편의성이 완전히 달라집니다. 내 업무 조건에 맞춰 로컬·온프레미스·클라우드를 현명하게 골라야 합니다.',
          [
            { k: '로컬 (Local · localhost)', v: '내 컴퓨터(PC) 안에서 직접 실행합니다. 인터넷이 없어도 작동하고 파일이 외부로 나가지 않아 보안이 최강이지만, 내 PC가 꺼지면 남이 접속 못 합니다.' },
            { k: '온프레미스 (On-Premise)', v: '회사 건물 전산실에 서버 장비를 직접 사서 운영하는 방식입니다. 사내 기밀 통제와 팀 공유를 동시에 해결합니다.' },
            { k: '클라우드 (Cloud)', v: '아마존·구글·깃허브 같은 대형 데이터센터 서버를 빌려 씁니다. 24시간 전 세계 어디서나 링크 하나로 접속하고 즉시 확장할 수 있습니다.' }
          ],
          ['로컬', '클라우드', '서버', '도커', 'GitHub']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">보안(내부 통제) ↔ 공유(외부 확장) 스펙트럼 4단계</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">왼쪽으로 갈수록 기밀 통제가 강하고, 오른쪽으로 갈수록 어디서나 접근·확장이 쉬워집니다.</span><span class="hint-pill">각 환경 카드를 클릭하면 설명 팝업이 열립니다</span></div>' +
            '<svg class="diag-svg" viewBox="0 0 1000 310">' +
              '<path class="flow-line" d="M 225 148 L 270 148 M 472 148 L 518 148 M 720 148 L 766 148" stroke="var(--blue)" stroke-width="2.4"/>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-6\',0)">' +
                '<rect x="24" y="56" width="200" height="186" rx="20" fill="var(--card)" stroke="var(--green)" stroke-width="1.8"/>' +
                '<rect x="74" y="82" width="100" height="62" rx="10" fill="var(--green-soft)" stroke="var(--green)" stroke-width="1.5"/>' +
                '<text x="124" y="118" text-anchor="middle" font-size="12" font-weight="700" font-family="var(--font-mono)" fill="var(--green)">localhost</text>' +
                '<text x="124" y="184" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">1. 로컬 PC</text>' +
                '<text x="124" y="206" text-anchor="middle" font-size="12" fill="var(--text-2)">내 책상 개인 작업실</text>' +
                '<text x="124" y="226" text-anchor="middle" font-size="11" fill="var(--green)">유출 0% · 서버비 0원</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-6\',1)">' +
                '<rect x="274" y="56" width="196" height="186" rx="20" fill="var(--card)" stroke="var(--amber)" stroke-width="1.8"/>' +
                '<rect x="326" y="78" width="92" height="70" rx="10" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="1.5"/>' +
                '<path d="M342 98h60M342 114h60M342 130h40" stroke="var(--amber)" stroke-width="2.4" stroke-linecap="round"/>' +
                '<text x="372" y="184" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">2. 온프레미스</text>' +
                '<text x="372" y="206" text-anchor="middle" font-size="12" fill="var(--text-2)">사내 전산실 보안 서버</text>' +
                '<text x="372" y="226" text-anchor="middle" font-size="11" fill="var(--amber)">팀 공유 + 폐쇄망 보호</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-6\',2)">' +
                '<rect x="522" y="56" width="196" height="186" rx="20" fill="var(--card)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<path d="M582 132h78a20 20 0 0 0 2-40 28 28 0 0 0-54-6 18 18 0 0 0-26 16 16 16 0 0 0 0 30z" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.6"/>' +
                '<text x="620" y="184" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">3. 클라우드</text>' +
                '<text x="620" y="206" text-anchor="middle" font-size="12" fill="var(--text-2)">대형 전문 데이터센터</text>' +
                '<text x="620" y="226" text-anchor="middle" font-size="11" fill="var(--blue)">24시간 전 세계 접속</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-6\',3)">' +
                '<rect x="770" y="56" width="206" height="186" rx="20" fill="var(--card)" stroke="var(--border-strong)" stroke-width="1.6"/>' +
                '<rect x="796" y="84" width="66" height="56" rx="10" fill="var(--green-soft)" stroke="var(--green)" stroke-width="1.3"/>' +
                '<text x="829" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="var(--green)">기밀</text>' +
                '<rect x="884" y="84" width="66" height="56" rx="10" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.3"/>' +
                '<text x="917" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="var(--blue)">공유</text>' +
                '<text x="873" y="184" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">4. 하이브리드</text>' +
                '<text x="873" y="206" text-anchor="middle" font-size="12" fill="var(--text-2)">로컬 + 클라우드 혼합</text>' +
                '<text x="873" y="226" text-anchor="middle" font-size="11" fill="var(--text-3)">실무 최적 균형 전략</text>' +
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
                  '<tr><td>로컬 PC</td><td>완벽한 기밀 보호, 추가 유지비 0원</td><td>내 PC가 꺼지면 접속 불가, 사양 한계</td></tr>' +
                  '<tr><td>온프레미스</td><td>사내망 팀 공유, 데이터 외부 반출 0%</td><td>초기 서버 구매비·전산 관리 인력 필요</td></tr>' +
                  '<tr><td>클라우드</td><td>폰·PC 어디서나 24시간 접속, 즉시 확장</td><td>기밀 문서 업로드 시 사내 보안 규정 확인</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. 내 PC에서 연 index.html 주소를 동료에게 보내도 안 열려요!</div><div class="qa-a">주소창이 <code>file:///C:/...</code> 또는 <code>localhost</code>라면 <strong>내 책상(로컬) 전용 주소</strong>이기 때문입니다. 동료나 폰에서 열려면 GitHub Pages 같은 클라우드에 올려야 합니다.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. 클라우드를 쓰면 요금 폭탄을 맞을까 봐 걱정돼요.</div><div class="qa-a">GitHub Pages·Cloudflare Pages 같은 <strong>정적 호스팅은 카드 등록조차 필요 없는 완전 무료</strong>입니다. 유료 클라우드(AWS 등)를 쓸 때만 월 예산 알림을 먼저 걸어두면 안전합니다.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">내 업무 상황에 맞게 왼쪽 4개 스위치를 켜고 꺼보세요. 오른쪽에서 가장 안전하고 비용 효율적인 실행 환경과 추천 도구 조합을 실시간으로 진단해 줍니다.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>내 업무 조건 스위치</span><span style="color:var(--blue);">CONDITIONS</span></div>' +
              '<div class="lab-body">' +
                '<label class="ios-toggle-row"><span><strong>사내 대외비 · 기밀 도면 포함</strong> (외부 전송 금지)</span><input type="checkbox" class="ios-switch" ' + (s.secret ? 'checked' : '') + ' onchange="wikiAct(\'1-6\',\'toggle\',\'secret\',this.checked)" /></label>' +
                '<label class="ios-toggle-row"><span><strong>여러 기기(폰·PC) · 동료와 링크 공유</strong> 필요</span><input type="checkbox" class="ios-switch" ' + (s.share ? 'checked' : '') + ' onchange="wikiAct(\'1-6\',\'toggle\',\'share\',this.checked)" /></label>' +
                '<label class="ios-toggle-row"><span><strong>인터넷 끊긴 폐쇄망</strong>에서 오프라인 실행</span><input type="checkbox" class="ios-switch" ' + (s.offline ? 'checked' : '') + ' onchange="wikiAct(\'1-6\',\'toggle\',\'offline\',this.checked)" /></label>' +
                '<label class="ios-toggle-row"><span><strong>고정 서버 유지비 0원</strong> 최우선</span><input type="checkbox" class="ios-switch" ' + (s.zeroCost ? 'checked' : '') + ' onchange="wikiAct(\'1-6\',\'toggle\',\'zeroCost\',this.checked)" /></label>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>최적 실행 환경 진단 결과</span><span style="color:' + res.color + ';">RECOMMENDED</span></div>' +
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
                '<li><span class="sum-num">1</span><span><strong>로컬(localhost)</strong>은 내 PC 안에서만 돌아 보안이 최강이지만 남과 링크 공유는 안 됩니다.</span></li>' +
                '<li><span class="sum-num">2</span><span><strong>클라우드</strong>는 대형 센터 서버를 빌려 24시간 폰·PC 어디서나 접속하게 해 줍니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>실무에서는 <strong>기밀은 로컬/온프레미스, 공유 웹·리서치는 클라우드</strong>로 섞어 쓰는 것이 정답입니다.</span></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 1-7: 데이터베이스(DB)와 SQL 기초
  // ===========================================================================
  var LAB1_7_ROWS = [
    { part_code: 'SP-101', name: '스프링패드 상부', material: 'EPDM', max_temp: 120, status: '양산 중' },
    { part_code: 'BM-204', name: '부싱 마운트', material: 'NR', max_temp: 80, status: '설변 검토' },
    { part_code: 'OS-309', name: '오일 씰 링', material: 'FKM', max_temp: 200, status: '양산 중' },
    { part_code: 'GS-412', name: '배터리 가스켓', material: 'EPDM', max_temp: 135, status: '양산 중' },
    { part_code: 'DM-508', name: '방진 댐퍼 패드', material: 'NR', max_temp: 85, status: '양산 중' },
    { part_code: 'HT-602', name: '고온 호스 씰', material: 'FKM', max_temp: 220, status: '시제품' }
  ];

  function buildSql1_7(l) {
    var selectPart = l.cols === 'all' ? '*' : 'part_code, name, material, max_temp';
    var whereClause = '';
    if (l.filter === 'epdm') whereClause = "\nWHERE material = 'EPDM'";
    else if (l.filter === 'hot') whereClause = '\nWHERE max_temp >= 120';
    else if (l.filter === 'prod') whereClause = "\nWHERE status = '양산 중'";
    var orderClause = l.sort === 'temp_desc' ? '\nORDER BY max_temp DESC;' : '\nORDER BY part_code ASC;';
    return 'SELECT ' + selectPart + '\nFROM rubber_parts' + whereClause + orderClause;
  }

  W.registerUnit('1-7', {
    analogy: {
      tag: '1-7 역할 비유 · 자동화 물류 창고와 창고 지시서',
      text: '수만 개 부품이 구역별 선반(테이블)과 고유 바코드(기본키)로 정리된 자동화 물류 창고(DB)에서, 직원(DBMS)에게 정확한 지시서(SQL)를 건네면 원하는 기록만 0.01초 만에 찾아 꺼내줍니다.'
    },
    videos: [
      { id: 'IAMdPn3YCG4', title: '데이터베이스? SQL? NoSQL? 4분만에 정리해드립니다.', ch: '조코딩 · 4분' },
      { id: 'z9chRlD1tec', title: '아직도 SQL을 모른다고해서 5분 설명해드림', ch: '노마드 코더 · 7분' },
      { id: 'muOKnEIUA8Y', title: '개발 필수 지식 데이터 베이스 DB · SQL 개념 한 번에 이해', ch: '기술노트 with 알렉 · 10분' }
    ],
    popups: [
      { step: '01 · 창고 지시서', title: 'SQL 질문 작성 (SELECT · WHERE)', desc: '사람이 읽기 쉬운 영어 문장 형태(SQL)로 "어느 선반에서, 어떤 조건의 자료를, 어떤 순서로 꺼내줘"라고 요청합니다.', ex: '창고 비유: "고무부품 선반(FROM)에서 내열 120℃ 이상(WHERE) 품목만 온도순(ORDER BY)으로 꺼내와!"라고 적는 표준 지시서입니다.' },
      { step: '02 · 자동화 창고 관리자', title: 'DBMS 엔진 (PostgreSQL · SQLite)', desc: '지시서(SQL)를 받아 문법과 권한을 확인하고, 수백만 건 중 가장 빠른 길(인덱스)을 찾아 데이터를 꺼내오는 관리 프로그램입니다.', ex: '창고 비유: 여러 직원이 동시에 물건을 찾거나 고쳐도 자료가 꼬이지 않게 교통정리해 주는 스마트 창고 관리 시스템입니다.' },
      { step: '03 · 규격 선반과 바코드', title: '테이블 · 행(Row) · 열(Col) · 기본키(PK)', desc: '엑셀 시트처럼 가로(행=데이터 1건)와 세로(열=항목)로 정리되며, 각 행을 절대 중복 없이 구분하는 고유 번호가 기본키(PK)입니다.', ex: '창고 비유: 부품마다 찍힌 고유 품번 바코드(PK) 덕분에 이름이 비슷한 부품이 수천 개 있어도 절대 헷갈리지 않습니다.' },
      { step: '04 · 정제된 출고 결과', title: '조회 표 · JSON 응답 반환', desc: '조건에 딱 맞는 행들만 추려 표 형태로 돌려주며, 웹앱이나 AI(SQL MCP)는 이 결과를 받아 화면·보고서로 바로 보여줍니다.', ex: '창고 비유: 창고 전체를 통째로 들고 오지 않고, 지시서에 적힌 부품 3개만 깔끔하게 추려 출고대에 올려줍니다.' }
    ],
    tools: [
      mkTool('초경량 로컬 파일 DB', 'SQLite & DB Browser for SQLite', ['입문 1순위', '무료', '윈도우 실행 가능'],
        '복잡한 DB 서버 설치 없이 단일 파일(.db) 하나로 관계형 데이터베이스와 SQL을 바로 실습·운영할 수 있는 전 세계 최다 보급 DB입니다. 파이썬에도 기본 내장되어 있습니다.',
        '복잡한 서버 세팅 없이 내 PC에서 SQL을 처음 연습하거나, 소규모 사내 업무 도구의 데이터 저장소가 필요할 때',
        'DB Browser for SQLite를 설치해 CSV 엑셀 파일을 그대로 불러온 뒤 "SQL 실행" 탭에서 SELECT 문을 쳐보세요.',
        '엑셀 시트가 10만 행을 넘어 버벅일 때 SQLite로 옮겨 조회하면 0.05초 만에 필터링이 끝납니다.'),
      mkTool('오픈소스 관계형 DB 최강자', 'PostgreSQL', ['실무 표준', '무료', '윈도우 실행 가능'],
        '안정성·확장성·AI 벡터 검색(pgvector) 확장까지 모두 갖춘 현대 오픈소스 관계형 데이터베이스 1위입니다. 일반 표 데이터와 AI 임베딩 검색을 한 DB에서 함께 다룰 수 있습니다.',
        '팀 공용 사내 백엔드 서버를 운영하거나, 추후 사내 문서 AI 검색(RAG)용 벡터 데이터베이스까지 함께 쓰고 싶을 때',
        '직접 PC에 깔기 부담스럽다면 아래 Supabase 무료 플랜을 쓰면 PostgreSQL이 1분 만에 자동으로 준비됩니다.',
        'SQL 표준을 가장 정직하게 지키며 JSON 컬럼 저장까지 강력해 신규 프로젝트의 사실상 기본 선택지입니다.'),
      mkTool('만능 무료 DB 관리 GUI', 'DBeaver Community', ['실무 필수', '무료', '윈도우 실행 가능'],
        'SQLite, PostgreSQL, MySQL, Oracle, MS SQL까지 수십 종의 데이터베이스를 하나의 깔끔한 윈도우 프로그램에서 엑셀 표처럼 들여다보고 SQL을 실행하는 대표 관리 도구입니다.',
        '사내 ERP·시험 DB나 내가 만든 SQLite·PostgreSQL 안의 표와 관계를 눈으로 보며 SQL 쿼리를 작성할 때',
        '설치 후 왼쪽 상단 플러그(+) 버튼으로 DB를 연결하고, 자동 생성되는 ER 다이어그램 탭으로 테이블 연결 구조를 확인해 보세요.',
        '실제 사내 운영 DB에 연결할 때는 반드시 연결 설정에서 "Read-Only(읽기 전용)" 옵션을 켜두어 실수 삭제를 원천 차단하세요.'),
      mkTool('설치 없는 무료 SQL 연습장', 'SQLiteOnline / W3Schools SQL Tryit', ['입문 추천', '무료', '설치 불필요'],
        '내 PC에 아무것도 설치하지 않고 웹 브라우저에서 샘플 고객·주문 표를 대상으로 SELECT, WHERE, GROUP BY, JOIN을 즉시 눌러보며 익히는 온라인 실습장입니다.',
        '회사 PC에 프로그램을 깔지 않고 점심시간 10분 만에 SQL 문법 감각을 직접 손으로 익히고 싶을 때',
        'w3schools.com/sql에서 "Try it Yourself" 버튼을 누르고 숫자나 조건을 바꿔가며 Run SQL을 클릭해 보세요.',
        '실습 데이터가 망가져도 새로고침 한 번이면 초기화되므로 DELETE나 UPDATE도 마음 놓고 실험해 볼 수 있습니다.'),
      mkTool('CSV · 엑셀 초고속 SQL 분석기', 'DuckDB', ['데이터 분석 강추', '무료', '윈도우 실행 가능'],
        '수백 MB~수 GB짜리 거대한 CSV·엑셀·Parquet 시험 데이터 파일을 DB에 옮겨 담을 필요도 없이, 파일 경로에 바로 SQL을 날려 1초 만에 집계하는 최신 분석 전용 DB입니다.',
        '엑셀이 열리지도 않는 대용량 센서·시험·해석 로그 CSV 파일을 파이썬이나 SQL 한 줄로 초고속 통계 처리할 때',
        '파이썬에서 "pip install duckdb" 설치 후 duckdb.sql("SELECT * FROM \'data.csv\' LIMIT 10") 한 줄로 바로 조회됩니다.',
        '엔지니어링 시험 데이터 분석에서 Pandas보다 수 배~수십 배 빠르고 메모리 사용량도 훨씬 적습니다.'),
      mkTool('클라우드 무료 PostgreSQL', 'Supabase / Neon (무료 플랜)', ['무료 플랜', '설치 불필요'],
        '내 PC에 DB 서버를 띄우지 않아도 클릭 한 번으로 클라우드 PostgreSQL 데이터베이스, 웹 표 편집기, SQL 에디터, API 주소까지 무료로 제공하는 최신 서버리스 DB입니다.',
        '웹앱 프로젝트에 여러 사람이 함께 접속해 데이터를 저장·조회할 클라우드 DB가 당장 필요할 때',
        'Supabase에서 새 프로젝트를 만들고 Table Editor로 엑셀처럼 컬럼을 만든 뒤 AI SQL 어시스턴트로 쿼리를 만들어 보세요.',
        'PostgreSQL MCP와 바로 연결하면 AI에게 한국어로 질문해 표 데이터를 뽑아오는 실습까지 쉽게 이어집니다.'),
      mkTool('문서형 NoSQL 대표', 'MongoDB Community', ['오픈소스', '무료', '윈도우 실행 가능'],
        '고정된 표(행·열) 대신 1-4에서 배운 JSON과 거의 똑같은 문서 형태로 데이터를 유연하게 저장하는 대표 NoSQL 데이터베이스입니다.',
        '항목 구조가 수시로 바뀌는 로그 데이터, 비정형 설문, JSON 응답 원문을 표 변환 없이 그대로 쌓아두고 싶을 때',
        'MongoDB Compass(무료 GUI)를 함께 설치하면 JSON 문서 묶음을 시각적으로 검색·필터링할 수 있습니다.',
        '항목이 정해진 부품·재고·회계 데이터는 SQL(PostgreSQL/SQLite)이, 구조가 제각각인 비정형 로그는 NoSQL이 유리합니다.'),
      mkTool('자연어 → SQL 변환 연습', 'PostgreSQL / SQLite MCP', ['AI 연동', '무료', '윈도우 실행 가능'],
        '복잡한 SQL 문법을 다 외우지 않아도 "내열 온도 120도 이상 EPDM 품번만 뽑아줘"라고 한국어로 말하면 AI가 SQL을 대신 짜서 조회해 주는 커넥터입니다.',
        'SQL 기초 원리만 이해한 상태에서 실무 통계·조건 조회를 AI와 대화하며 10배 빠르게 처리하고 싶을 때',
        '연습용 SQLite .db 파일 1개에 읽기 전용 MCP를 붙여 AI가 생성한 SQL 쿼리 문장을 함께 보며 검증해 보세요.',
        'AI가 짠 SQL을 그대로 믿지 말고, SELECT·WHERE 조건이 내 의도와 맞는지 한 번 눈으로 훑는 습관이 핵심입니다.'),
      mkTool('인기 유료 · 개발자 최애 DB 도구', 'JetBrains DataGrip', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        '전 세계 데이터베이스 전문가들이 가장 선호하는 프리미엄 SQL IDE입니다. 오타 자동 교정, 테이블 이름 자동 완성, 느린 쿼리 속도 진단 기능이 독보적입니다.',
        '매일 수십 개의 복잡한 사내 DB 테이블을 조인(JOIN)하고 대용량 SQL 쿼리를 전문적으로 작성·분석할 때',
        '초보·일반 실무는 무료 DBeaver로 충분하며, 대형 SQL 자동 완성과 리팩토링이 절실할 때 30일 무료 체험 후 결정하세요.',
        '실행 전 위험한 UPDATE/DELETE 문에 WHERE 조건이 빠졌을 때 자동으로 경고 팝업을 띄워 대형 사고를 막아줍니다.', 'paid'),
      mkTool('인기 유료 · 기업 관리형 클라우드 DB', 'AWS RDS / Supabase Pro', ['인기 유료 TOP', '클라우드', '월 과금'],
        '하드디스크 고장 대비 이중화, 매시간 자동 백업, 보안 패치, 트래픽 증가 시 무중단 용량 확장까지 클라우드가 대신 책임져 주는 상용 관리형 DB 서비스입니다.',
        '절대 데이터가 유실되면 안 되는 팀·고객 대상 실제 서비스의 데이터베이스를 24시간 무중단으로 운영할 때',
        '소규모 팀 서비스는 Supabase Pro($25/월)가 관리가 가장 쉽고, 기업 전산 인프라는 AWS RDS가 표준입니다.',
        '특정 시점 복구(PITR) 기능을 켜두면 실수로 표를 지워도 사고 발생 1분 전 상태로 완벽하게 되돌릴 수 있습니다.', 'paid'),
      mkTool('인기 유료 · 초대용량 데이터 창고', 'Snowflake / Google BigQuery', ['인기 유료 TOP', '사용량 과금', '분석 특화'],
        '수억~수십억 행 규모의 전사 매출·공정 센서·품질 데이터를 수 초 만에 SQL로 집계하고 대시보드와 연결하는 대표 클라우드 데이터 웨어하우스입니다.',
        '일반 DB로는 몇 분씩 걸리는 수년 치 전사 빅데이터 통계 분석을 순식간에 뽑아 BI 대시보드에 연결할 때',
        'Google BigQuery는 매월 1TB 조회까지 무료 샌드박스를 제공해 대형 SQL 분석을 부담 없이 체험해 볼 수 있습니다.',
        'BigQuery는 스캔한 데이터 용량만큼 과금되므로 "SELECT *" 대신 필요한 컬럼 이름만 콕 집어 조회하는 습관이 비용을 아낍니다.', 'paid')
    ],
    initialState: { cols: 'core', filter: 'all', sort: 'temp_desc' },
    handlers: {
      setOpt: function (s, wiki, key, val) { s[key] = val; wiki.renderMain(); },
      copySql: function (s, wiki) { wiki.copyText(buildSql1_7(s), '생성된 SQL 쿼리가 복사되었습니다.'); }
    },
    render: function (u, wiki) {
      var l = wiki.getLabState('1-7');
      var sqlText = buildSql1_7(l);
      var rows = LAB1_7_ROWS.filter(function (r) {
        if (l.filter === 'epdm') return r.material === 'EPDM';
        if (l.filter === 'hot') return r.max_temp >= 120;
        if (l.filter === 'prod') return r.status === '양산 중';
        return true;
      }).slice();
      rows.sort(function (a, b) {
        if (l.sort === 'temp_desc') return b.max_temp - a.max_temp;
        return a.part_code.localeCompare(b.part_code);
      });

      return (
        wiki.renderJumpBar('비교 & 오해') +
        wiki.renderHeroSection(
          u,
          '데이터베이스는 자동화 물류 창고,<br/>SQL은 원하는 물건만 0.01초 만에 꺼내는 지시서입니다.',
          '엑셀 파일 하나로는 여러 명이 동시에 고치거나 수십만 건을 빠르게 찾기 어렵습니다. 데이터를 안전하게 쌓아두는 창고가 데이터베이스(DB), 그 창고 직원에게 말을 거는 표준 언어가 SQL입니다.',
          [
            { k: '데이터베이스(DB) = 자동화 물류 창고', v: '여러 사람이 동시에 접속해도 데이터가 깨지지 않게 표(테이블) 단위로 수백만 건을 안전하게 영구 보관합니다.' },
            { k: '기본키(PK) = 절대 중복 없는 고유 바코드', v: '품번(SP-101)이나 사번처럼 각 행을 유일하게 구분해 주는 식별 번호로, 엉뚱한 기록이 수정되는 사고를 막습니다.' },
            { k: 'SQL 4대 핵심 동사 (CRUD)', v: '조회(SELECT) · 추가(INSERT) · 수정(UPDATE) · 삭제(DELETE) 4가지만 알면 실무 DB 구조의 90%가 읽힙니다.' }
          ],
          ['백엔드', '서버', 'API', 'JSON', '로컬']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">SQL 지시서가 창고(DB)에서 원하는 표만 꺼내오는 4단계</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">사람·웹앱·AI가 보낸 SQL 문장이 DBMS 관리자를 거쳐 정확한 행만 추려 나오는 흐름입니다.</span><span class="hint-pill">각 일러스트를 클릭하면 설명 팝업이 열립니다</span></div>' +
            '<svg class="diag-svg" viewBox="0 0 1000 310">' +
              '<path class="flow-line" d="M 224 148 L 274 148" stroke="var(--blue)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 468 148 L 518 148" stroke="var(--amber)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 738 148 L 784 148" stroke="var(--green)" stroke-width="2.5"/>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-7\',0)">' +
                '<rect x="24" y="60" width="198" height="176" rx="20" fill="var(--card)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<rect x="42" y="82" width="162" height="62" rx="10" fill="#111114"/>' +
                '<text x="54" y="102" font-size="11" font-family="var(--font-mono)" fill="#0A84FF">SELECT *</text>' +
                '<text x="54" y="118" font-size="11" font-family="var(--font-mono)" fill="#F5F5F7">FROM parts</text>' +
                '<text x="54" y="134" font-size="11" font-family="var(--font-mono)" fill="#30D158">WHERE temp&gt;=120</text>' +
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
                '<text x="629" y="84" text-anchor="middle" font-size="11" font-weight="700" font-family="var(--font-mono)" fill="var(--blue)">PK | 품명 | 재질 | 온도</text>' +
                '<rect x="540" y="98" width="178" height="22" rx="5" fill="var(--green-soft)"/>' +
                '<text x="629" y="113" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="var(--green)">SP-101 | 패드 | EPDM | 120</text>' +
                '<rect x="540" y="125" width="178" height="22" rx="5" fill="var(--card-2)"/>' +
                '<text x="629" y="140" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="var(--text-3)">BM-204 | 부싱 | NR | 80</text>' +
                '<rect x="540" y="152" width="178" height="22" rx="5" fill="var(--green-soft)"/>' +
                '<text x="629" y="167" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="var(--green)">OS-309 | 씰링 | FKM | 200</text>' +
                '<text x="629" y="206" text-anchor="middle" font-size="16" font-weight="700" fill="var(--text-1)">3. 테이블 선반 (DB)</text>' +
                '<text x="629" y="228" text-anchor="middle" font-size="12" fill="var(--text-2)">행 · 열 · 고유 바코드(PK)</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-7\',3)">' +
                '<rect x="788" y="60" width="188" height="176" rx="20" fill="var(--card)" stroke="var(--green)" stroke-width="1.8"/>' +
                '<rect x="808" y="84" width="148" height="24" rx="6" fill="var(--green-soft)"/>' +
                '<text x="882" y="100" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--green)">조건 일치 2건 추출</text>' +
                '<rect x="808" y="116" width="148" height="14" rx="4" fill="var(--card-2)"/>' +
                '<rect x="808" y="136" width="118" height="14" rx="4" fill="var(--card-2)"/>' +
                '<text x="882" y="182" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--green)">4. 결과 반환</text>' +
                '<text x="882" y="205" text-anchor="middle" font-size="12" fill="var(--text-2)">웹 화면 · 엑셀 · AI 요약</text>' +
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
                  '<tr><td>엑셀 · CSV</td><td>누구나 바로 눈으로 보고 편집 가능</td><td>소규모 표 계산, 개인 분석 보고서</td></tr>' +
                  '<tr><td>SQL (관계형)</td><td>정확한 표 구조 · 다중 접속 · 고속 검색</td><td>부품 스펙, 시험 이력, 사내 ERP·회원</td></tr>' +
                  '<tr><td>NoSQL (문서형)</td><td>JSON처럼 항목이 자유롭게 변함</td><td>로그 수집, 비정형 문서, 채팅 기록</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. AI 시대에도 SQL을 직접 다 외워야 하나요?</div><div class="qa-a"><strong>외울 필요 없습니다!</strong> 단, AI가 짜준 SQL에서 <code>SELECT</code>(무엇을) · <code>FROM</code>(어디서) · <code>WHERE</code>(어떤 조건)가 내 의도와 맞는지 읽고 검증할 줄 알면 충분합니다.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. 실무에서 가장 위험한 SQL 실수는 무엇인가요?</div><div class="qa-a"><code>UPDATE</code>나 <code>DELETE</code> 뒤에 <strong><code>WHERE</code> 조건을 빼먹는 것</strong>입니다! 조건을 안 적으면 창고 선반 전체 행이 한 번에 바뀌거나 지워지므로 항상 <code>SELECT</code>로 먼저 확인하세요.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">왼쪽에서 조회할 열(SELECT), 필터 조건(WHERE), 정렬 기준(ORDER BY)을 클릭해 보세요. 오른쪽 SQL 지시서와 실제 창고 조회 표가 실시간으로 바뀝니다.</p>' +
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
                    '<button type="button" class="opt-btn ' + (l.filter === 'all' ? 'active' : '') + '" onclick="wikiAct(\'1-7\',\'setOpt\',\'filter\',\'all\')">전체 부품</button>' +
                    '<button type="button" class="opt-btn ' + (l.filter === 'epdm' ? 'active' : '') + '" onclick="wikiAct(\'1-7\',\'setOpt\',\'filter\',\'epdm\')">EPDM 재질만</button>' +
                    '<button type="button" class="opt-btn ' + (l.filter === 'hot' ? 'active' : '') + '" onclick="wikiAct(\'1-7\',\'setOpt\',\'filter\',\'hot\')">내열 120℃ 이상</button>' +
                    '<button type="button" class="opt-btn ' + (l.filter === 'prod' ? 'active' : '') + '" onclick="wikiAct(\'1-7\',\'setOpt\',\'filter\',\'prod\')">양산 중 품목</button>' +
                  '</div>' +
                '</div>' +
                '<div>' +
                  '<div class="field-lbl">3. 정렬 순서 (ORDER BY)</div>' +
                  '<div class="btn-row">' +
                    '<button type="button" class="opt-btn ' + (l.sort === 'temp_desc' ? 'active' : '') + '" onclick="wikiAct(\'1-7\',\'setOpt\',\'sort\',\'temp_desc\')">내열 온도 높은순 (DESC)</button>' +
                    '<button type="button" class="opt-btn ' + (l.sort === 'code_asc' ? 'active' : '') + '" onclick="wikiAct(\'1-7\',\'setOpt\',\'sort\',\'code_asc\')">품번 가나다순 (ASC)</button>' +
                  '</div>' +
                '</div>' +
                '<div class="tip-box"><strong>읽는 법:</strong> SQL은 위에서부터 "<strong>무엇을(SELECT) · 어디서(FROM) · 어떤 조건으로(WHERE) · 어떻게 정렬(ORDER BY)</strong>" 4줄 구조로 읽으면 끝입니다.</div>' +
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
                    '<thead><tr><th>품번(PK)</th><th>품명</th><th>재질</th><th>내열(℃)</th>' + (l.cols === 'all' ? '<th>상태</th>' : '') + '</tr></thead>' +
                    '<tbody>' +
                      rows.map(function (r) {
                        return '<tr><td>' + wiki.esc(r.part_code) + '</td><td>' + wiki.esc(r.name) + '</td><td>' + wiki.esc(r.material) + '</td><td>' + r.max_temp + '℃</td>' + (l.cols === 'all' ? '<td>' + wiki.esc(r.status) + '</td>' : '') + '</tr>';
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
                '<li><span class="sum-num">2</span><span><strong>SQL</strong>은 SELECT · FROM · WHERE · ORDER BY 4줄로 원하는 데이터만 꺼내는 지시서입니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>운영 DB를 조회할 때는 항상 <strong>읽기 전용(Read-Only)</strong>과 WHERE 조건 확인을 습관화하세요.</span></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 1-8: HTTP/HTTPS와 보안 인증서
  // ===========================================================================
  var PAYLOADS_1_8 = {
    login: { label: '사내 포털 로그인', plain: 'POST /login\nid=kim_eng&pw=Rubber2026!#', enc: 'TLSv1.3 AES-256-GCM:\n8f3a9c10e7b241d9a4c601f8e2b7934c51a0...' },
    api: { label: 'AI API 키 호출', plain: 'GET /v1/models\nAuthorization: Bearer sk-proj-9xK2mP7...', enc: 'TLSv1.3 AES-256-GCM:\n4c19d7e02b88f16a3e5509bc71d4e8a209ff...' },
    report: { label: '시험 성적서 업로드', plain: 'POST /upload\npart=SP-101&result=PASS&temp=120C', enc: 'TLSv1.3 AES-256-GCM:\n9a72b4f18c03d5e6712a8b40f9c12e34a8d1...' }
  };

  W.registerUnit('1-8', {
    analogy: {
      tag: '1-8 역할 비유 · 투명 엽서 vs 공증 도장이 찍힌 자물쇠 보안 가방',
      text: '누구나 중간에서 내용을 읽을 수 있는 일반 엽서(HTTP)와 달리, 공인 기관(CA)의 진품 보증서(SSL/TLS 인증서)를 확인한 뒤 자물쇠로 잠가 배송하는 보안 가방(HTTPS)으로 정보를 지킵니다.'
    },
    videos: [
      { id: 'gbTknWju8H4', title: 'HTTP와 HTTPS 차이점 (현업에 적용하는 CS 5탄)', ch: 'Code ON 코드온 · 4분' },
      { id: 'VySxqJ_PEb8', title: 'SSL이란? SSL 인증서 알아보기 - http://와 https://의 차이', ch: '미셸의 홈페이지 콘서트 · 8분' },
      { id: '0cfUVrQW_yg', title: 'HTTPS와 SSL이란 무엇인가 (생활코딩 기초)', ch: '생활코딩 · 12분' }
    ],
    popups: [
      { step: '01 · 보안 연결 요청', title: '브라우저 접속 (https://)', desc: '사용자가 주소창에 웹사이트를 입력하면 브라우저가 먼저 "안전한 자물쇠(TLS)로 대화하자"고 서버에 신호를 보냅니다.', ex: '우편 비유: 중요한 계약서를 보내기 전에 "자물쇠 달린 보안 가방으로 주고받읍시다"라고 먼저 확인하는 단계입니다.' },
      { step: '02 · 진품 보증서 확인', title: 'SSL/TLS 인증서 & 공인 기관(CA)', desc: '서버가 자신의 신분증(인증서)을 보내면, 브라우저는 믿을 수 있는 공인 기관(CA)이 발급한 진짜 사이트인지 0.05초 만에 검증합니다.', ex: '우편 비유: "이곳은 진짜 OO은행이 맞습니다"라고 국가 공인 공증 기관(CA)이 도장을 찍어준 진품 보증서를 확인합니다.' },
      { step: '03 · 1회용 자물쇠 열쇠 교환', title: 'TLS 핸드셰이크 (암호화 키 합의)', desc: '신원이 확인되면 브라우저와 서버 둘만 아는 1회용 암호화 열쇠(세션 키)를 안전하게 나눠 갖습니다.', ex: '우편 비유: 오직 발신자와 수신자 둘만 열 수 있는 특수 자물쇠 비밀번호를 사전에 안전하게 맞추는 과정입니다.' },
      { step: '04 · 자물쇠 잠긴 통신', title: 'HTTPS 암호화 데이터 전송', desc: '이제부터 오가는 비밀번호, 사내 문서, API 키가 전부 알 수 없는 난수(암호문)로 잠겨 전송됩니다. 공용 Wi-Fi에서 가로채도 읽을 수 없습니다.', ex: '우편 비유: 투명 엽서(HTTP) 대신 튼튼한 자물쇠 보안 가방(HTTPS)에 넣어 보내므로 중간 배달부도 내용을 절대 볼 수 없습니다.' }
    ],
    tools: [
      mkTool('브라우저 내장 보안 인증서 검사', 'Chrome / Edge 자물쇠 & Security 탭', ['입문 1순위', '기본 내장', '윈도우 실행 가능'],
        '지금 접속한 사이트가 안전한 HTTPS 암호화 통신 중인지, 누가 발급한 인증서인지, 만료일은 언제인지 1초 만에 확인할 수 있는 브라우저 기본 보안 점검 도구입니다.',
        '처음 들어가는 사이트나 사내 웹페이지가 안전한 HTTPS 연결인지, 피싱·만료 인증서는 아닌지 확인할 때',
        '주소창 왼쪽 아이콘 → "이 연결은 안전합니다" → "인증서가 유효함"을 누르면 발급 기관(CA)과 만료일을 바로 볼 수 있습니다.',
        'F12 → Security 탭을 열면 최신 암호화 규격(TLS 1.3)이 정상 적용되었는지도 한눈에 확인됩니다.'),
      mkTool('전 세계 무료 HTTPS 인증서 발급', "Let's Encrypt (Certbot)", ['실무 표준', '완전 무료', '오픈소스'],
        '과거에는 매년 수십만 원씩 내야 했던 HTTPS 보안 인증서(SSL/TLS)를 전 세계 누구나 무료로 발급받고 90일마다 자동 갱신하게 만들어 준 비영리 공인 인증 기관입니다.',
        '내 개인 서버나 사내 외부 공개 서버에 돈을 들이지 않고 정식 자물쇠(HTTPS)를 달아주고 싶을 때',
        '리눅스 서버나 도커에서 Certbot 또는 Caddy 웹 서버를 쓰면 도메인 입력 한 번으로 인증서 발급과 갱신이 자동화됩니다.',
        "GitHub Pages, Vercel, Cloudflare Pages를 쓰면 내부적으로 Let's Encrypt 등이 자동 적용되어 직접 만질 필요도 없습니다."),
      mkTool('클릭 한 번 무료 HTTPS · 보안 방패', 'Cloudflare (무료 SSL/TLS)', ['입문 추천', '무료 플랜', '설치 불필요'],
        '내 도메인을 연결하기만 하면 전 세계 엣지 서버에서 자동으로 무료 HTTPS 보안 인증서와 악성 트래픽 차단(DDoS 방어)을 씌워주는 가장 간편한 웹 보안 서비스입니다.',
        '복잡한 인증서 설정 없이 내 웹사이트 도메인에 5분 만에 안정적인 HTTPS 자물쇠와 속도 향상을 적용하고 싶을 때',
        '도메인을 Cloudflare에 등록하고 SSL/TLS 메뉴에서 암호화 모드를 "Full (strict)"로 맞추는 것이 보안 정석입니다.',
        '"Always Use HTTPS" 스위치를 켜두면 방문자가 http://로 들어와도 자동으로 안전한 https://로 안내합니다.'),
      mkTool('웹사이트 HTTPS 보안 등급 진단', 'Qualys SSL Labs (SSL Server Test)', ['보안 점검', '무료', '설치 불필요'],
        '웹사이트 도메인 주소만 입력하면 인증서 유효성, 구형 취약 암호화(TLS 1.0/1.1) 차단 여부 등을 정밀 검사해 A+부터 F까지 보안 성적표를 매겨주는 표준 진단 사이트입니다.',
        '내가 배포한 웹 서비스나 사내 외부 포털의 HTTPS 보안 설정에 허점이 없는지 객관적으로 점검하고 싶을 때',
        'ssllabs.com/ssltest에 접속해 점검할 도메인을 입력하고 1분 정도 기다리면 상세 리포트와 등급이 표시됩니다.',
        'TLS 1.2 이상과 TLS 1.3이 활성화되어 있고 인증서 체인이 정상이라면 A 또는 A+ 등급을 받게 됩니다.'),
      mkTool('내 PC 로컬 개발용 HTTPS 인증서', 'mkcert', ['개발 추천', '무료', '윈도우 실행 가능'],
        '내 PC(localhost)에서 마이크·카메라·클립보드·로그인 쿠키처럼 HTTPS에서만 작동하는 웹 기능을 테스트할 때, 빨간 경고 없이 신뢰되는 로컬 인증서를 10초 만에 만들어 줍니다.',
        '로컬 개발 환경(localhost)에서 실제 HTTPS 사이트와 동일한 조건으로 보안 기능을 테스트해야 할 때',
        '윈도우에서 mkcert를 설치하고 터미널에 "mkcert -install" 후 "mkcert localhost"만 입력하면 인증서 파일 2개가 생성됩니다.',
        '내 PC 안에서만 통하는 개인용 CA 인증서이므로, 생성된 비밀키 파일은 절대 외부나 GitHub에 올리지 마세요.'),
      mkTool('자동 HTTPS 내장 웹 서버', 'Caddy / Nginx Proxy Manager', ['오픈소스', '무료', '윈도우 실행 가능'],
        '도커(Docker)로 띄운 사내 AI 화면(Open WebUI)이나 n8n 앞에 세워두면, 복잡한 설정 파일 없이 자동으로 HTTPS 인증서를 발급·갱신해 주는 최신 리버스 프록시입니다.',
        '사내 서버나 개인 VPS에 띄운 여러 웹앱에 각각 깔끔한 https:// 도메인과 자물쇠를 붙여주고 싶을 때',
        'GUI 화면이 편하다면 Nginx Proxy Manager를, 3줄짜리 초간단 설정 파일이 좋다면 Caddy를 Docker로 띄워보세요.',
        '인증서 만료일을 잊어버려 사이트가 먹통이 되는 사고를 자동 갱신 기능으로 원천 예방해 줍니다.'),
      mkTool('터미널 인증서 · TLS 정밀 확인', 'OpenSSL / curl -vI (기본 내장)', ['실무 도구', '무료', '윈도우 실행 가능'],
        '브라우저 없이 터미널 명령 한 줄로 서버가 보내는 HTTP 상태 코드(200/301/403), TLS 버전, 인증서 만료 날짜를 즉시 텍스트로 확인하는 표준 보안 유틸리티입니다.',
        '사내 폐쇄망 서버나 API 서버에서 갑자기 "SSL Certificate Error"가 뜰 때 어느 인증서가 만료됐는지 바로 확인할 때',
        '윈도우 cmd에서 "curl -vI https://www.google.com"을 입력하면 위쪽 줄에 TLS 핸드셰이크와 인증서 만료일이 출력됩니다.',
        '사내 방화벽(프록시)이 HTTPS를 중간 검사하는 회사 PC에서는 사내 루트 인증서를 파이썬/Git에 등록해야 오류가 풀립니다.'),
      mkTool('웹 헤더 보안 점수 점검', 'Mozilla Observatory / SecurityHeaders', ['보안 진단', '무료', '설치 불필요'],
        '단순 HTTPS 적용을 넘어 HSTS(강제 HTTPS), 클릭재킹 방지 등 브라우저 보안 헤더 설정이 잘 되어 있는지 한 번에 검사해 주는 무료 진단 도구입니다.',
        '공개 웹사이트나 사내 외부 웹앱을 정식 오픈하기 전에 기본 웹 보안 체크리스트를 최종 검수할 때',
        'securityheaders.com에 내 사이트 주소를 넣고 스캔하면 빠진 보안 헤더와 추가 방법을 안내해 줍니다.',
        '단일 정적 사이트라도 HSTS와 기본 보안 헤더를 챙기면 모의 해킹 점검에서 높은 점수를 받을 수 있습니다.'),
      mkTool('인기 유료 · 기업용 상용 인증서(CA)', 'DigiCert / Sectigo (OV · EV 인증서)', ['인기 유료 TOP', '연간 구독', '기업 인증'],
        '도메인 소유만 확인하는 무료 인증서를 넘어, 실제 법인 실체와 사업자 등록까지 엄격히 심사해 보증(OV/EV)하고 손해배상 보험까지 포함하는 기업·금융권 표준 인증서입니다.',
        '은행, 쇼핑몰, 대기업 공식 포털처럼 법인 신원 보증과 전담 기술 지원·배상 보증이 필수인 서비스를 운영할 때',
        "개인·사내 테스트는 Let's Encrypt 무료로 충분하며, 고객 신뢰와 컴플라이언스가 필요한 공식 대외 서비스에 도입합니다.",
        '서브도메인(*.company.com)이 많다면 개별 구매 대신 "와일드카드(Wildcard) 인증서" 1장으로 묶는 게 관리가 편합니다.', 'paid'),
      mkTool('인기 유료 · 기업 웹 방화벽 · SSL 관리', 'Cloudflare Business / AWS Certificate Manager', ['인기 유료 TOP', '클라우드', '엔터프라이즈'],
        '수십~수백 개 사내 도메인의 SSL 인증서 자동 발급·갱신부터 악성 봇 차단(WAF), 제로 트러스트 사내망 접근 통제까지 한 번에 관리하는 대표 상용 웹 보안 플랫폼입니다.',
        '여러 서비스 도메인을 동시에 운영하면서 인증서 만료 장애 예방과 실시간 해킹 방어(WAF)가 함께 필요할 때',
        'AWS 인프라 안에서는 ACM(인증서 자체 무료 + 로드밸런서 연동)을, 멀티 클라우드 통합 보안은 Cloudflare를 주로 씁니다.',
        '기업 장애의 의외로 흔한 원인이 "인증서 만료 미갱신"이므로 반드시 자동 갱신 + 만료 30일 전 알림을 걸어두세요.', 'paid'),
      mkTool('인기 유료 · 웹 보안 점검 · 금고', 'Burp Suite Pro / 1Password Business', ['인기 유료 TOP', '보안 전문가', '윈도우 실행 가능'],
        'Burp Suite Pro는 HTTPS 통신과 웹 앱의 보안 허점을 직접 진단하는 세계 1위 웹 보안 테스트 도구이며, 1Password는 팀의 인증서 키·비밀번호·API 키를 금고 보관합니다.',
        '사내 웹앱 출시 전 취약점을 직접 점검하거나(Burp Suite), 팀원 간 API 키와 서버 비밀번호를 안전하게 관리할 때(1Password)',
        '입문자라면 먼저 Burp Suite Community 무료판으로 HTTP 요청 구조를 관찰해 보고, 팀 비밀번호 관리는 전용 금고 앱부터 도입하세요.',
        '아무리 강력한 HTTPS를 달아도 비밀번호를 메신저나 엑셀에 평문으로 공유하면 무용지물이므로 금고 습관이 필수입니다.', 'paid')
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
        ? 'http://portal.company.com  ·  주의 요함 (암호화 없음)'
        : (isBadCert ? 'https://portal.company.com  ·  연결이 비공개로 설정되어 있지 않음 (차단)' : 'https://portal.company.com  ·  안전함 (TLS 1.3 인증서 유효)');
      var barColor = isHttp ? 'var(--amber)' : (isBadCert ? 'var(--red)' : 'var(--green)');
      var barBg = isHttp ? 'var(--amber-soft)' : (isBadCert ? 'var(--red-soft)' : 'var(--green-soft)');

      var sniffText = isHttp
        ? '[경고 · 공용 Wi-Fi 도청 성공! 평문 그대로 노출됨]\n\n' + pay.plain
        : (isBadCert
          ? '[브라우저 전송 차단 · SSL_ERROR_CERT_EXPIRED]\n\n인증서가 만료되었거나 가짜 사칭 사이트일 위험이 있어 브라우저가 데이터 전송을 사전에 막았습니다.'
          : '[안전 · 중간에서 가로채도 해독 불가능한 암호문]\n\n' + pay.enc);

      return (
        wiki.renderJumpBar('비교 & 오해') +
        wiki.renderHeroSection(
          u,
          'HTTP는 누구나 읽는 투명 엽서,<br/>HTTPS는 진품 보증서로 잠근 보안 가방입니다.',
          '웹 브라우저와 서버가 문서를 주고받는 약속이 HTTP이고, 여기에 암호화 자물쇠(SSL/TLS)와 사이트 신분증(보안 인증서)을 더한 현대 인터넷 필수 표준이 HTTPS입니다.',
          [
            { k: 'HTTP (암호화 없음 · 구형)', v: '로그인 아이디·비밀번호와 문서를 평문 그대로 보냅니다. 카페 공용 Wi-Fi 같은 중간 경로에서 누구나 내용을 엿볼 수 있습니다.' },
            { k: 'HTTPS = HTTP + TLS 암호화 자물쇠', v: '오가는 모든 데이터를 강력한 암호문으로 잠그고, 중간에 누군가 내용을 몰래 변조하면 즉시 탐지해 차단합니다.' },
            { k: 'SSL/TLS 인증서 & CA (공인 공증 기관)', v: '단순 암호화뿐 아니라 "내가 접속한 곳이 가짜 피싱 사이트가 아니라 진짜 공식 서버"임을 공인 기관이 보증해 줍니다.' }
          ],
          ['HTTP/HTTPS', 'DNS', 'API', '서버', '클라이언트']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">브라우저가 자물쇠(HTTPS)를 채우고 암호화 통신을 여는 4단계</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">페이지가 열리기 전 0.05초 사이에 신분증 확인(인증서)과 1회용 열쇠 교환이 자동으로 끝납니다.</span><span class="hint-pill">각 단계를 클릭하면 설명 팝업이 열립니다</span></div>' +
            '<svg class="diag-svg" viewBox="0 0 1000 310">' +
              '<path class="flow-line" d="M 224 148 L 274 148" stroke="var(--blue)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 472 148 L 522 148" stroke="var(--amber)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 722 148 L 772 148" stroke="var(--green)" stroke-width="2.5"/>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-8\',0)">' +
                '<rect x="24" y="60" width="198" height="176" rx="20" fill="var(--card)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<rect x="44" y="88" width="158" height="32" rx="8" fill="var(--blue-soft)"/>' +
                '<text x="123" y="108" text-anchor="middle" font-size="11.5" font-weight="700" font-family="var(--font-mono)" fill="var(--blue)">https://site.com</text>' +
                '<text x="123" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">1. 보안 접속 요청</text>' +
                '<text x="123" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">TLS 암호화 대화 제안</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-8\',1)">' +
                '<rect x="278" y="60" width="192" height="176" rx="20" fill="var(--card)" stroke="var(--amber)" stroke-width="1.8"/>' +
                '<rect x="336" y="78" width="76" height="62" rx="10" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="1.5"/>' +
                '<text x="374" y="106" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--amber)">CA 보증</text>' +
                '<text x="374" y="124" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="var(--text-2)">SSL/TLS</text>' +
                '<text x="374" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">2. 인증서 검증</text>' +
                '<text x="374" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">진짜 서버 신분 확인</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-8\',2)">' +
                '<rect x="526" y="60" width="194" height="176" rx="20" fill="var(--card)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<circle cx="602" cy="108" r="18" fill="none" stroke="var(--blue)" stroke-width="2.2"/>' +
                '<path d="M620 108h42M648 108v12M658 108v8" stroke="var(--blue)" stroke-width="2.4" stroke-linecap="round"/>' +
                '<text x="623" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">3. 암호 키 교환</text>' +
                '<text x="623" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">1회용 자물쇠 열쇠 합의</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'1-8\',3)">' +
                '<rect x="776" y="60" width="200" height="176" rx="20" fill="var(--card)" stroke="var(--green)" stroke-width="1.8"/>' +
                '<rect x="844" y="96" width="64" height="46" rx="10" fill="var(--green-soft)" stroke="var(--green)" stroke-width="1.8"/>' +
                '<path d="M858 96v-12a18 18 0 0 1 36 0v12" fill="none" stroke="var(--green)" stroke-width="2.2"/>' +
                '<text x="876" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--green)">4. 암호화 통신</text>' +
                '<text x="876" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">도청 · 변조 원천 차단</text>' +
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
                  '<tr><td>HTTP</td><td>80번 포트 · 평문 전송</td><td>공용망 도청·변조 위험 (로그인 절대 금지)</td></tr>' +
                  '<tr><td>HTTPS</td><td>443번 포트 · TLS 암호화</td><td>전 구간 암호화 + 서버 신원 보증 (표준)</td></tr>' +
                  '<tr><td>사내 인증서</td><td>사내망 전용 CA 발급</td><td>회사 PC에 사내 루트 인증서 등록 시 신뢰</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. 주소창에 HTTPS 자물쇠만 있으면 무조건 믿을 수 있는 사이트인가요?</div><div class="qa-a"><strong>아닙니다!</strong> 자물쇠는 "통신 구간이 암호화되었다"는 뜻이지 사이트 주인이 착하다는 보증이 아닙니다. 피싱 사이트도 무료 HTTPS를 달 수 있으므로 <strong>도메인 철자(예: naver.com)</strong>를 꼭 확인하세요.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. 집 PC에선 잘 되던 파이썬/Git이 왜 회사 PC에서만 SSL 오류가 나나요?</div><div class="qa-a">대부분 회사 보안 방화벽(프록시)이 악성코드 검사를 위해 <strong>사내 자체 인증서</strong>로 통신을 중계하기 때문입니다. 이때 파이썬·Git 설정에 회사 루트 인증서를 등록하면 깔끔히 해결됩니다.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">왼쪽에서 통신 방식(HTTP vs HTTPS), 인증서 상태, 전송 데이터를 바꿔보세요. 오른쪽에서 브라우저 주소창 반응과 카페 공용 Wi-Fi 도청자가 보게 되는 실제 패킷 차이를 확인할 수 있습니다.</p>' +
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
                    '<button type="button" class="opt-btn ' + (l.cert === 'valid' ? 'active' : '') + '" onclick="wikiAct(\'1-8\',\'setOpt\',\'cert\',\'valid\')">정상 공인 인증서 (유효)</button>' +
                    '<button type="button" class="opt-btn ' + (l.cert === 'expired' ? 'active' : '') + '" onclick="wikiAct(\'1-8\',\'setOpt\',\'cert\',\'expired\')">만료 · 위조 인증서</button>' +
                  '</div>' +
                '</div>' +
                '<div>' +
                  '<div class="field-lbl">3. 전송할 민감 데이터</div>' +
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
                '<div class="tip-box"><strong>핵심 체크:</strong> GitHub Pages·Cloudflare Pages 같은 무료 호스팅도 정식 HTTPS 인증서를 자동 발급하므로 개인 사이트도 보안 걱정 없이 운영할 수 있습니다.</div>' +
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
                '<li><span class="sum-num">1</span><span><strong>HTTPS</strong>는 통신 구간을 암호화하고 사이트가 진짜임을 증명하는 현대 웹 필수 보안입니다.</span></li>' +
                '<li><span class="sum-num">2</span><span>자물쇠가 떠도 <strong>도메인 철자</strong>를 꼭 확인해야 피싱 사이트를 피할 수 있습니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>무료 호스팅(GitHub Pages)과 Let\'s Encrypt 덕분에 누구나 비용 0원으로 HTTPS를 적용합니다.</span></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });
})(window.WIKI);