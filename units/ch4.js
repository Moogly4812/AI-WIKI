/**
 * 나만의 IT·AI 백과사전 — CHAPTER 04 모듈 (units/ch4.js)
 * 포함 단원: 4-1 ~ 4-8 (로컬 AI·보안·하드웨어 전체 8개 단원 완전판)
 * 2차 검수 반영(2026-12 기준): P0-12, P0-21, P0-29, A-2, A-8, A-10, A-14, A-16, B-1, E-15~17, GPT #1-6/#5, Claude 5-1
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
  // UNIT 4-1: 클라우드 AI vs 로컬 AI 비교 (A-10, A-14, GPT P0-1~3, P1-4 반영)
  // ===========================================================================
  function evalChoice3_1(s) {
    if (s.secret || s.offline) {
      return {
        pick: '로컬 AI (내 PC 또는 사내 온프레미스 서버)',
        color: 'var(--green)',
        stack: 'LM Studio (첫 체험) / Ollama (`OLLAMA_NO_CLOUD=1`) + 로컬 문서 RAG',
        reason: '대외비 자료나 오프라인 환경에서는 데이터가 외부 AI 서버로 나가지 않도록 로컬 실행이 원칙입니다. 단, 로컬 AI도 PC 분실·접근 권한·악성코드와 Ollama `cloud` 모델 차단은 별도로 관리해야 합니다.'
      };
    }
    if (s.maxBrain && !s.secret) {
      return {
        pick: '클라우드 AI (ChatGPT · Claude · Gemini)',
        color: 'var(--blue)',
        stack: '승인된 클라우드 AI + 학습 제외(Opt-out) 설정 + 필요 시 ZDR 기업 계약',
        reason: '기밀이 없는 일반 기획·학습·가상 데이터 분석은 최신 대형 클라우드 모델이 PC 사양 부담 없이 가장 높은 추론 품질을 냅니다.'
      };
    }
    return {
      pick: '하이브리드 전략 (기밀은 로컬 · 일반 학습은 클라우드)',
      color: 'var(--amber)',
      stack: '기밀 문서 = 내 PC Ollama/LM Studio · 공개 문법/연습 = 클라우드 AI',
      reason: '실무에서는 한쪽만 고집하지 않고 자료의 보안 등급(4-6)에 따라 도구를 나누어 쓰는 것이 가장 현실적입니다.'
    };
  }

  W.registerUnit('4-1', {
    analogy: {
      tag: '4-1 역할 비유 · 외부 대형 연구소 위탁(클라우드 AI) vs 내 책상 전용 작업실 직접 운영(로컬 AI)',
      text: '최고 성능의 대형 외부 연구소에 자료를 보내 빠르게 맡기는 것이 클라우드 AI, 외부 AI 서버로 자료를 보내지 않고 내 PC 그래픽카드 안에서 직접 AI 모델을 돌리는 것이 로컬 AI입니다.'
    },
    videos: [
      { id: 'lnuHqoM9c_0', title: '로컬 LLM 이 도대체 뭔데- 세상에서 가장 쉬운 방법으로 설명드리겠습니다', ch: '허수아비(scarecrow) · 12분' },
      { id: 'KalfC-2x-CQ', title: '로컬 LLM 구축해볼까 고민하고 계세요? 안 하시는 게 웬만하면 좋습니다...', ch: 'ZeroCho TV · 10분' }
    ],
    popups: [
      { step: '클라우드 AI', title: '최고 지능 · 설치 불필요 · 외부 전송', desc: 'OpenAI·Anthropic·Google 데이터센터의 초대형 모델을 웹/API로 빌려 씁니다. 내 PC 사양이 낮아도 뛰어난 성능을 쓰지만, 입력 내용이 외부 서버로 전송됩니다.', ex: '약관 구분: ① <strong>학습 제외(Opt-out)</strong> ② <strong>임시 데이터 보존(Retention)</strong> ③ <strong>즉시 삭제(ZDR)</strong>는 서로 다른 개념이므로 계약 조건을 구분해 확인하세요.' },
      { step: '로컬 AI', title: '외부 AI 서버 미전송 · PC 사양 의존', desc: '모델 파일을 내 PC에 내려받아 CPU/GPU로 직접 추론합니다. API 호출비가 들지 않고 오프라인에서도 작동합니다.', ex: '보안 주의: 로컬 AI라고 보안이 자동으로 완벽하지 않습니다. <strong>PC 분실·악성코드·접근 권한</strong>과 <strong>Ollama의 `cloud` 모델 비활성화(`OLLAMA_NO_CLOUD=1`)</strong>를 별도로 챙겨야 합니다.' },
      { step: '비용 구조 차이', title: 'API 호출비 vs 전체 운영비(TCO)', desc: '로컬 AI는 토큰당 API 과금이 0원이지만, 고사양 GPU 구매비·전기료·유지보수 시간까지 포함한 <strong>총운영비(TCO)</strong> 관점으로 클라우드 구독료와 비교해야 현실적입니다.', ex: '실무 판단: 가끔 쓰는 일반 작업은 클라우드가 저렴하고, 기밀 보호나 대량 반복 실행이 필요할 때 로컬이 유리합니다.' },
      { step: '실무 균형 전략', title: '보안 등급별 하이브리드 이원화', desc: '1급 대외비(도면·단가·개인정보)는 로컬·사내 서버에서만 처리하고, 기밀이 없는 공개 문법·가상 연습은 클라우드 AI를 쓰는 이원화가 표준입니다.', ex: '7장 연결: 가상 카페 자료 연습은 어떤 AI도 가능하지만, 실제 업무 자료를 넣기 전에는 반드시 로컬 AI(4-5)를 먼저 준비합니다.' }
    ],
    tools: [
      mkTool('로컬 AI 원클릭 채팅 앱', 'LM Studio', ['입문 1순위', '무료(업무용 포함)', '윈도우 실행 가능'],
        '터미널 명령어 없이 윈도우 설치 파일 하나로 모델을 검색·다운로드하고 대화하며, 내 PC VRAM 체급에 맞는지도 미리 안내해 줍니다. 2025년 7월부터 회사 업무용으로도 별도 라이선스 없이 무료로 쓸 수 있습니다(오픈소스는 아님 · 오프라인 실행 지원).',
        '검은 화면 명령어 없이 오늘 당장 내 윈도우 PC에서 로컬 AI의 속도와 품질을 처음 체험해 보고 싶을 때',
        'lmstudio.ai 설치 후 검색창에서 내 VRAM 체급(8GB급/16GB급)에 맞는 최신 모델을 내려받아 대화를 시작해 보세요.',
        '모델 다운로드가 끝난 뒤 Wi-Fi를 잠시 끄고 질문해 보면 외부 서버 연결 없이 내 PC에서 답하는 원리가 체감됩니다.'),
      mkTool('자동화 · 개발용 로컬 AI 엔진', 'Ollama', ['실무 표준', '오픈소스 무료', '윈도우 실행 가능'],
        '명령 한 줄로 모델을 실행하고 로컬 API 서버(`localhost:11434`)를 띄워 Python, n8n, Open WebUI, AnythingLLM과 연결합니다. (로컬 전용 설정 확인 필수)',
        '단순 채팅을 넘어 사내 자동화(n8n), 로컬 RAG, 파이썬 반복 분류에 로컬 AI를 연결할 때',
        'ollama.com 설치 후 기밀 PC에서는 설정에서 Cloud 기능을 끄거나 환경변수 `OLLAMA_NO_CLOUD=1`을 먼저 지정하세요.',
        '이름에 `cloud`가 붙은 모델은 외부 서버에서 실행되므로 기밀 자료를 다룰 때는 반드시 로컬 다운로드 모델만 사용하세요.'),
      mkTool('로컬 AI + 내 문서 검색', 'AnythingLLM / Open WebUI', ['보안 추천', '무료(자체 라이선스 포함)', '윈도우 실행 가능'],
        'Ollama 위에 웹/데스크톱 채팅 화면과 PDF·텍스트 로컬 RAG 검색 기능을 얹어, 외부 AI 서버 전송 없이 내 문서를 검색·요약할 수 있습니다. (※ AnythingLLM은 MIT 오픈소스, Open WebUI는 상표 표시 제거 제한이 있는 자체 라이선스 · 50명 미만 예외)',
        '로컬 AI에 매장 운영 안내문이나 사내 매뉴얼 PDF를 연결해 나만의 오프라인 문서 비서로 쓰고 싶을 때',
        '개인 PC는 설치형 AnythingLLM이 간편하고, 팀원과 사내망에서 공유할 서버는 Docker 기반 Open WebUI가 많이 쓰입니다.',
        '소형 로컬 모델은 일반 상식이 클라우드보다 약할 수 있지만, 문서를 검색해 펼쳐 주고(RAG) 요약시키면 실무 활용도가 크게 올라갑니다.'),
      mkTool('클라우드 무료 3대 AI', 'Gemini / Claude / ChatGPT (무료 플랜)', ['클라우드 입문', '무료 플랜', '외부 통신'],
        '기밀이 없는 일반 코딩, 번역, 연습용 가상 데이터 분석에서 PC 사양과 무관하게 높은 성능을 무료로 써볼 수 있는 클라우드 서비스입니다.',
        '사내 기밀이 전혀 없는 일반 학습, 공개 파이썬 문법, 가상 연습 자료로 실습할 때',
        '개인 계정 설정에서 "모델 학습에 대화 사용" 옵션을 먼저 끄고, 실제 회사 기밀 문서는 올리지 마세요.',
        '모델 학습 제외(Opt-out)를 켜도 서비스 운영·보안을 위한 임시 데이터 보존 정책(Retention)이 존재할 수 있음을 기억하세요.', 'mix'),
      mkTool('유료 · 기업 보안 클라우드 AI', 'ChatGPT Enterprise / Claude Enterprise / Azure OpenAI', ['확장 후보', '기업 계약', '외부·전용 클라우드'],
        '학습 제외, 감사 로그, 별도 계약 시 ZDR(Zero Data Retention)과 사내 SSO 인증을 지원하는 기업용 클라우드 AI입니다.',
        '전산팀·보안팀 승인 하에 고성능 클라우드 모델을 회사 업무에 공식 도입할 때',
        '개인 카드로 임의 구독하지 말고, 회사 보안 정책과 데이터 보존 약관(DPA)을 먼저 확인하세요.', 'paid')
    ],
    initialState: { secret: true, offline: false, maxBrain: false },
    handlers: {
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('4-1');
      var res = evalChoice3_1(s);
      return buildUnitPage(u, wiki, {
        headline: '클라우드 AI는 최고 지능의 외부 위탁,<br/>로컬 AI는 외부 AI 서버 전송을 막는 내 PC 직접 실행입니다.',
        sub: '7장 실습에 실제 회사 자료를 넣기 전 반드시 이해해야 할 선택 기준입니다. 클라우드 약관 3개념(학습 제외·보존·ZDR)과 로컬 AI의 현실적 보안·운영비(TCO)를 함께 정리합니다.',
        heroRows: [
          { k: '로컬 AI도 보안이 자동 100%는 아니다', v: '외부 AI 회사 서버로 전송되지 않을 뿐, <strong>PC 분실 · 악성코드 · 접근 권한 · Ollama `cloud` 모델 차단(`OLLAMA_NO_CLOUD=1`)</strong>은 별도로 관리해야 합니다.' },
          { k: '클라우드 보안 3개념 정확히 분리하기', v: '① <strong>학습 제외(Opt-out)</strong>: 재학습 미사용 ② <strong>보존 정책(Retention)</strong>: 오남용 감시용 임시 로그 보관 ③ <strong>ZDR</strong>: 처리 직후 서버 로그 미보존(별도 계약).' },
          { k: 'API 비용 0원 ≠ 전체 운영비 0원', v: '로컬 AI는 토큰당 과금이 없지만 GPU 구매비·전기료·유지보수 시간(TCO)을 함께 따져 업무 성격별로 하이브리드 조합을 택하는 것이 합리적입니다.' }
        ],
        terms: ['로컬', '클라우드', '추론 엔진', 'VRAM'],
        diagTitle: '클라우드 AI vs 로컬 AI 데이터 이동 경로 비교',
        diagSub: '내 질문과 문서가 어느 서버를 거쳐 처리되는지 경로 차이를 한눈에 확인합니다.',
        svgNodes: [
          { top: '클라우드 경로', mono: 'HTTPS → 외부 AI 서버', title: '1. 클라우드 AI', sub: '초대형 지능 · 약관 확인 필수' },
          { top: '로컬 경로', mono: '127.0.0.1 (내 PC 내부)', title: '2. 로컬 AI 실행', sub: '외부 AI 미전송 · GPU 의존', col: 'var(--green)', soft: 'var(--green-soft)' },
          { top: '주의 · 숨은 경로', mono: 'OLLAMA_NO_CLOUD=1', title: '3. 클라우드 모델 차단', sub: 'cloud 태그 모델 사용 금지', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '실무 운영 원칙', mono: '1급=로컬 / 3급=클라우드', title: '4. 하이브리드 분업', sub: '자료 등급별 안전한 선택' }
        ],
        cmpTitle: '클라우드 AI vs 로컬 AI 핵심 항목 정면 비교',
        cmpHead: ['비교 항목', '클라우드 AI (웹 · API)', '로컬 AI (내 PC · 사내 서버)'],
        cmpRows: [
          ['데이터 이동', '외부 AI 사업자 서버로 전송', '외부 AI 서버로 보내지 않음 (※ PC 보안 별도)'],
          ['추론 품질', '최상위 초대형 모델 즉시 사용', '내 GPU VRAM 체급(8B~70B)에 비례'],
          ['비용 구조', '월 구독료 또는 토큰 종량제', 'API 비용 0원 · 단, GPU 장비·전기·관리비(TCO) 발생'],
          ['오프라인 작동', '인터넷 필수', '모델 다운로드 후 오프라인 작동 가능']
        ],
        qas: [
          ['Q. 로컬 AI를 깔면 보안이 자동으로 완벽하게 보장되나요?', '<strong>아닙니다!</strong> 로컬 AI는 "외부 AI 회사 서버로 데이터가 넘어가는 위험"을 없애줄 뿐입니다. 공용 PC 접근 권한, 악성코드, 백업 유출, 그리고 <strong>Ollama의 `cloud` 모델 오사용</strong> 같은 위험은 별도로 통제해야 합니다.'],
          ['Q. 클라우드 설정에서 "모델 학습 제외"를 켜면 서버에 내 자료가 전혀 안 남나요?', '<strong>서로 다른 개념입니다!</strong> ① <strong>학습 제외(Opt-out)</strong>를 켜도 재학습만 안 한다는 뜻이고, ② <strong>데이터 보존(Retention)</strong> 정책에 따라 오남용 감시용으로 일정 기간(예: 30일) 서버 로그에 남을 수 있습니다. 로그까지 남기지 않으려면 ③ <strong>ZDR(Zero Data Retention)</strong> 계약이 별도로 필요합니다.']
        ],
        labDesc: '교육용 선택 진단기입니다. 내 업무 조건 3가지를 켜고 꺼보며 클라우드 AI · 로컬 AI · 하이브리드 중 알맞은 구성을 비교해 보세요.',
        summary: [
          '<strong>로컬 AI</strong>는 외부 AI 서버 전송을 막아주지만, PC 자체 보안과 <strong>`OLLAMA_NO_CLOUD=1`</strong> 설정은 별도로 관리해야 합니다.',
          '클라우드 AI의 <strong>학습 제외(Opt-out) · 임시 보존(Retention) · 즉시 삭제(ZDR)</strong>는 서로 다른 개념이므로 기밀 투입 전 약관을 구분해 확인하세요.',
          '실무에서는 API 호출비와 장비·유지보수비(TCO)를 함께 따져 <strong>기밀=로컬, 공개 학습=클라우드</strong> 하이브리드로 운용합니다.'
        ],
        refs: [
          { name: 'Ollama FAQ (Cloud 비활성화)', url: 'https://docs.ollama.com/faq' },
          { name: 'LM Studio 업무용 무료 공식 안내', url: 'https://www.lmstudio.ai/blog/free-for-work' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>내 업무 조건 스위치</span><span style="color:var(--blue);">DECISION</span></div>' +
            '<div class="lab-body">' +
              '<label class="ios-toggle-row"><span><strong>1. 사내 대외비 · 고객 정보 포함</strong> (외부 전송 금지)</span><input type="checkbox" class="ios-switch" ' + (s.secret ? 'checked' : '') + ' onchange="wikiAct(\'4-1\',\'toggle\',\'secret\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>2. 인터넷이 끊긴 폐쇄망 환경</strong>에서 실행</span><input type="checkbox" class="ios-switch" ' + (s.offline ? 'checked' : '') + ' onchange="wikiAct(\'4-1\',\'toggle\',\'offline\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>3. 최상위 추론·복잡한 코딩 품질</strong> 최우선</span><input type="checkbox" class="ios-switch" ' + (s.maxBrain ? 'checked' : '') + ' onchange="wikiAct(\'4-1\',\'toggle\',\'maxBrain\')" /></label>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>추천 실행 전략</span><span style="color:' + res.color + ';">RESULT</span></div>' +
            '<div class="lab-body">' +
              '<div style="padding:15px;border-radius:14px;background:var(--card-2);border-left:4px solid ' + res.color + ';"><div style="font-size:12px;font-weight:700;color:' + res.color + ';margin-bottom:4px;">추천 환경</div><div style="font-size:17.5px;font-weight:700;color:var(--text-1);">' + wiki.esc(res.pick) + '</div></div>' +
              '<pre class="code-pre">권장 구성:\n' + wiki.esc(res.stack) + '</pre>' +
              '<div class="tip-box"><strong>판단 근거:</strong> ' + wiki.esc(res.reason) + '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 4-2: GPU·VRAM과 AI 실행 속도 (A-16 14B 11.0GB 통일, 4-4 수치 일치, P1-5/P1-6)
  // ===========================================================================
  var VRAM_MODELS_3_2 = {
    '8B':  { label: '8B급 (경량 · Q4_K_M)',  weights: 5.0, kvBase: 0.8, runtime: 1.0 },
    '14B': { label: '14B급 (표준 · Q4_K_M)', weights: 8.7, kvBase: 1.3, runtime: 1.0 },
    '32B': { label: '32B급 (고성능 · Q4_K_M)', weights: 19.8, kvBase: 1.8, runtime: 1.2 },
    '70B': { label: '70B급 (대형 · Q4_K_M)', weights: 43.4, kvBase: 2.7, runtime: 1.5 }
  };

  function calcVram3_2(s) {
    var m = VRAM_MODELS_3_2[s.model] || VRAM_MODELS_3_2['14B'];
    var kvMult = s.ctx === '4k' ? 1 : (s.ctx === '16k' ? 2.2 : 3.8);
    var kv = Math.round(m.kvBase * kvMult * 10) / 10;
    var total = Math.round((m.weights + kv + m.runtime) * 10) / 10;
    var fit = total <= s.vram;
    var near = !fit && total <= s.vram + 2.5;
    return { m: m, kv: kv, total: total, fit: fit, near: near };
  }

  W.registerUnit('4-2', {
    analogy: {
      tag: '4-2 역할 비유 · 계산원 수천 명(GPU 코어)이 모델 책(가중치)과 대화 메모(KV 캐시)를 펼쳐 두는 초고속 작업대(VRAM)',
      text: '로컬 AI가 쾌적하게 돌아가려면 모델 파일 크기뿐 아니라 긴 대화 기억(KV 캐시)과 실행 엔진 여유까지 모두 GPU의 초고속 작업대(VRAM) 안에 들어가야 합니다. 책상이 넘쳐 일반 RAM으로 밀려나면(오프로드) 속도가 크게 떨어집니다.'
    },
    videos: [
      { id: 'dcD-5y9cIrY', title: '로컬 LLM, 내 컴퓨터에서 돌아갈까? 개념 쉽게 쏙쏙 (0:20 ~ 5:05)', ch: 'tilnote - AI, 테크 · 8분' },
      { id: 'R731a4VVqR0', title: 'GPU 성능을 최대로 활용하는 llama.cpp 완전 가이드', ch: '소울시커 Soul Seeker · 18분' }
    ],
    popups: [
      { step: '메모리 요소 1', title: '모델 가중치 (Model Weights)', desc: '디스크에서 불러오는 모델 파일 본체 크기입니다(Q4_K_M 기준 대략 8B 약 5.0GB · 14B 약 8.7GB · 32B 약 19.8GB · 70B 약 43.4GB).', ex: '4-4 일치: 같은 4비트 양자화(Q4_K_M) 모델 파일 크기를 기준으로 4-2와 4-4 숫자를 맞췄습니다.' },
      { step: '메모리 요소 2', title: 'KV Cache (대화 기억 · 컨텍스트 메모리)', desc: '컨텍스트 길이를 4k에서 32k로 늘리면 모델 파일 크기는 그대로여도 대화 중간 계산을 담아두는 KV Cache가 크게 늘어납니다.', ex: '주의: 파일 크기가 VRAM보다 살짝 작더라도 긴 문서를 넣는 순간 KV Cache 때문에 VRAM이 넘칠 수 있습니다!' },
      { step: '메모리 요소 3', title: '런타임 오버헤드 (추론 엔진 작업 공간)', desc: 'CUDA/Metal/Vulkan 실행 엔진과 화면 출력이 사용하는 기본 메모리(대략 1.0~1.5GB)입니다.', ex: '합산 원칙: 필요 VRAM ≈ 모델 가중치 + KV Cache + 런타임 여유(대략값).' },
      { step: '속도의 진짜 결정 요소', title: 'VRAM 용량만이 아니라 "메모리 대역폭(GB/s)"', desc: '같은 12GB GPU라도 RTX 3060(360 GB/s)과 RTX 4070(504 GB/s)은 토큰 생성 속도가 크게 다릅니다. VRAM 용량은 "모델이 올라가느냐", 대역폭은 "얼마나 빠르게 글자가 나오느냐"를 결정합니다.', ex: '오프로드 경고: VRAM을 초과해 메인 RAM(DDR4/5)으로 넘어가면 대역폭이 몇 배 이상 낮아져 속도가 급감합니다.' }
    ],
    tools: [
      mkTool('내 윈도우 GPU VRAM 3초 확인', 'Windows 작업 관리자 (`Ctrl + Shift + Esc`)', ['기본 내장', '완전 무료', '윈도우 실행 가능'],
        '별도 프로그램 없이 내 PC에 NVIDIA/AMD 그래픽카드가 있는지, 전용 GPU 메모리(VRAM)가 몇 GB인지 바로 확인합니다.',
        '로컬 AI 모델을 받기 전에 내 PC에서 어느 체급(8B / 14B / 32B)까지 돌릴 수 있는지 확인할 때',
        '`Ctrl + Shift + Esc` → 성능 탭 → GPU 클릭 → 아래 "전용 GPU 메모리" 용량을 확인하세요.',
        '로컬 AI 추론 중에 이 그래프가 95% 이상 꽉 차고 공유 GPU 메모리가 올라가면 VRAM 초과(오프로드) 상태입니다.'),
      mkTool('NVIDIA GPU 실시간 상태 명령', '`nvidia-smi` (드라이버 기본 내장)', ['실무 표준', '무료 내장', '윈도우 실행 가능'],
        '터미널에 `nvidia-smi` 한 줄만 치면 현재 VRAM 점유량(MiB), GPU 온도, 실행 중인 Ollama 프로세스를 정확히 보여줍니다.',
        '모델을 올렸을 때 실제로 VRAM을 몇 GB 쓰는지 실측 확인하고 싶을 때',
        'PowerShell에 `nvidia-smi`를 입력해 `Memory-Usage` 항목을 확인하세요.',
        '모델 로딩 전후의 숫자 차이를 보면 해당 모델의 실제 VRAM 사용량을 정확히 알 수 있습니다.'),
      mkTool('로컬 추론 핵심 엔진', 'llama.cpp', ['핵심 엔진', '오픈소스 무료', '윈도우 실행 가능'],
        'Ollama와 LM Studio 등 많은 로컬 AI 앱의 내부에서 돌아가는 대표 C++ 추론 엔진입니다. NVIDIA CUDA, AMD ROCm/Vulkan, Apple Metal, CPU 실행을 폭넓게 지원합니다.',
        'VRAM 여유가 빠듯할 때 Flash Attention이나 KV 캐시 양자화 같은 고급 메모리 절약 옵션을 이해하고 싶을 때',
        '일반 사용자는 Ollama나 LM Studio를 쓰면 모델과 환경에 따라 `llama.cpp` 또는 Apple Silicon용 `MLX` 엔진이 자동으로 선택·실행됩니다.',
        'KV 캐시 양자화를 켜면 긴 문서를 넣을 때 VRAM 증가 폭을 줄이는 데 도움이 됩니다.'),
      mkTool('유료 · 시간제 클라우드 GPU 대여', 'RunPod / Vast.ai (비기밀 테스트용)', ['확장 후보', '시간 과금', '외부 클라우드'],
        '고가 GPU를 사기 전에 32B·70B 모델 품질이 우리 업무에 맞는지 가상 데이터로 몇 시간만 먼저 시험해 볼 수 있는 대여 서비스입니다.',
        '수백만 원짜리 GPU 구매 결정을 내리기 전 대형 오픈 모델 성능을 미리 테스트할 때',
        '절대 회사 기밀 데이터는 올리지 말고, 테스트가 끝나면 즉시 인스턴스를 Stop/Terminate 하세요.', 'paid')
    ],
    initialState: { vram: 12, model: '14B', ctx: '4k' },
    handlers: {
      setVram: function (s, wiki, v) { s.vram = parseInt(v, 10) || 8; wiki.renderMain(); },
      setModel: function (s, wiki, m) { s.model = m; wiki.renderMain(); },
      setCtx: function (s, wiki, c) { s.ctx = c; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('4-2');
      var r = calcVram3_2(s);
      var col = r.fit ? 'var(--green)' : (r.near ? 'var(--amber)' : 'var(--red)');
      var verdict = r.fit
        ? 'GPU VRAM 내 적재 가능 (대략값 기준 · 쾌적 실행 기대)'
        : (r.near
          ? 'VRAM 빠듯함 (일부 CPU/RAM 오프로드 가능 · 컨텍스트 축소 권장)'
          : 'VRAM 초과 (메인 RAM 오프로드 발생 · 한 체급 작은 모델 권장)');
      return buildUnitPage(u, wiki, {
        headline: '로컬 AI 실행 가능 여부는 "모델 가중치 + KV Cache + 런타임"이<br/>내 GPU VRAM 안에 들어가느냐로 결정됩니다.',
        sub: '모델 파일 크기만 보고 골랐다가 긴 문서를 넣는 순간 멈칫거리는 이유가 바로 KV Cache입니다. VRAM 용량과 메모리 대역폭(속도)의 차이를 명확히 구분합니다.',
        heroRows: [
          { k: '필요 VRAM 3요소 분해 (대략값)', v: '<strong>① 모델 가중치(파일 크기) + ② KV Cache(컨텍스트 기억) + ③ 런타임 여유(약 1~1.5GB)</strong>를 모두 합쳐 내 VRAM과 비교해야 합니다.' },
          { k: '용량(GB) vs 대역폭(GB/s) 구분', v: 'VRAM 용량만으로 토큰 속도를 단정할 수 없습니다. <strong>용량</strong>은 적재 가능 여부, <strong>GPU 메모리 대역폭</strong>이 실제 글자 생성 속도를 좌우합니다.' },
          { k: 'Apple Silicon (Mac 통합 메모리) 참고', v: 'Mac(M1~M4)은 CPU와 GPU가 통합 메모리를 공유하고 MLX 엔진을 쓸 수 있어, 같은 가격대 윈도우 PC보다 대용량 모델 적재에 유리한 면이 있습니다.' }
        ],
        terms: ['VRAM', '양자화', '추론 엔진', '컨텍스트'],
        diagTitle: '로컬 AI가 GPU VRAM을 채우는 3요소와 속도 결정 원리',
        diagSub: '3가지 메모리 합이 내 VRAM을 넘지 않아야 일반 RAM으로 밀려나는 속도 저하를 피할 수 있습니다.',
        svgNodes: [
          { top: '① 모델 본체', mono: '8B:5.0 / 14B:8.7 GB', title: '1. 모델 가중치', sub: 'Q4_K_M 파일 크기(대략값)' },
          { top: '② 대화 기억 공간', mono: '컨텍스트 비례 증가', title: '2. KV Cache', sub: '긴 문서일수록 크게 증가', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '③ 엔진 작업 공간', mono: '약 1.0 ~ 1.5 GB', title: '3. 런타임 오버헤드', sub: 'CUDA · Metal 실행 여유' },
          { top: '적재 & 대역폭', mono: 'GB/s = 실제 속도', title: '4. VRAM 적재 판정', sub: '넘치면 RAM 오프로드 감속' }
        ],
        cmpTitle: 'VRAM 체급별 권장 로컬 모델 크기 (Q4_K_M · 기본 컨텍스트 대략값)',
        cmpHead: ['내 PC VRAM', '적재 가능한 모델 체급', '참고 사항 (4-4 · 아래 계산기와 동일 대략값)'],
        cmpRows: [
          ['8 GB', '8B급 (가중치 약 5.0 GB)', '총 약 6.8 GB 필요(대략값) · 요약·번역·가벼운 로컬 RAG 적합'],
          ['12 ~ 16 GB', '14B급 (가중치 약 8.7 GB)', '총 약 11.0 GB 필요(대략값) · 한국어 문서 요약·코드 보조 균형'],
          ['24 ~ 32 GB', '32B급 (가중치 약 19.8 GB)', '총 약 22.8 GB 필요(대략값) · 고난도 추론·로컬 VLM 활용'],
          ['48 GB (64GB+ 권장)', '70B급 (가중치 약 43.4 GB)', '총 약 47.6 GB 필요(대략값) · 48GB는 짧은 컨텍스트 한정, 장문은 64GB+ 권장']
        ],
        qas: [
          ['Q. 내 PC에 12GB GPU가 있는데 무조건 초당 몇 토큰이 나오나요?', '<strong>VRAM 용량만으로 속도를 확정할 수 없습니다!</strong> 실제 토큰 생성 속도는 GPU의 <strong>메모리 대역폭(GB/s)</strong>, 모델 구조(일반형 vs MoE), 컨텍스트 길이, 양자화 형식에 따라 크게 달라지므로 내 PC에서 직접 실행해 체감 속도를 확인하는 것이 정확합니다.'],
          ['Q. 그래픽카드(GPU)가 아예 없고 일반 RAM 16~32GB만 있는 사무용 PC는 불가능한가요?', '불가능하지는 않습니다! CPU + 메인 RAM으로 4B~8B급 소형 모델을 돌릴 수 있지만, 전용 GPU보다 답변 속도가 느립니다. 가벼운 텍스트 요약은 가능하며, 본격적인 사내 활용은 GPU PC나 팀 공용 서버(4-8)가 쾌적합니다.'],
          ['Q. Claude Code 같은 에이전트를 쓰려면 좋은 그래픽카드가 필요한가요?', '아닙니다. 판단은 업체 서버가 하고 내 PC는 명령과 파일 작업만 합니다. <strong>그래픽카드보다 메모리(32GB면 여유)와 SSD</strong>가 중요합니다. 용도별 기준은 9-6에 정리했습니다.']
        ],
        labDesc: '교육용 대략값 계산기입니다(실제 모델 구조·엔진에 따라 차이 발생). 내 GPU VRAM, 모델 체급, 컨텍스트 길이를 바꿔보며 가중치·KV Cache·런타임 합산을 확인하세요.',
        summary: [
          '필요 VRAM은 모델 파일 크기만이 아니라 <strong>모델 가중치 + KV Cache(컨텍스트) + 런타임 여유</strong> 3요소를 모두 더해야 합니다.',
          '<strong>VRAM 용량</strong>은 모델 적재 가능 여부를, <strong>GPU 메모리 대역폭(GB/s)</strong>은 실제 답변 생성 속도를 결정합니다.',
          '모델을 올린 뒤 <strong>`nvidia-smi`</strong>나 작업 관리자로 실제 VRAM 사용량이 넘치지 않는지 직접 확인하세요.'
        ],
        refs: [
          { name: 'Ollama 공식 GPU·하드웨어 안내', url: 'https://docs.ollama.com/gpu' },
          { name: 'llama.cpp 공식 저장소', url: 'https://github.com/ggml-org/llama.cpp' },
          { name: 'Magnitude 공식 저장소 (GPU+RAM+SSD)', url: 'https://github.com/magnitudedev/magnitude' },
          { name: 'Rapid-MLX 공식 저장소 (--ssd-offload)', url: 'https://github.com/raullenchai/Rapid-MLX' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>내 PC VRAM · 모델 · 컨텍스트 선택</span><span style="color:var(--blue);">VRAM EST.</span></div>' +
            '<div class="lab-body">' +
              '<div><div class="field-lbl">1. 내 GPU 전용 VRAM 용량</div><div class="btn-row">' +
                [8, 12, 16, 24, 48, 64].map(function (v) {
                  return '<button type="button" class="opt-btn ' + (s.vram === v ? 'active' : '') + '" onclick="wikiAct(\'4-2\',\'setVram\',' + v + ')">' + v + ' GB</button>';
                }).join('') +
              '</div></div>' +
              '<div><div class="field-lbl">2. 모델 체급 (Q4_K_M 기준)</div><div class="btn-row">' +
                Object.keys(VRAM_MODELS_3_2).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.model === k ? 'active' : '') + '" onclick="wikiAct(\'4-2\',\'setModel\',\'' + k + '\')">' + wiki.esc(VRAM_MODELS_3_2[k].label) + '</button>';
                }).join('') +
              '</div></div>' +
              '<div><div class="field-lbl">3. 대화 컨텍스트 길이 (KV Cache 영향)</div><div class="btn-row">' +
                [['4k', '4K (짧은 질문)'], ['16k', '16K (긴 문서 요약)'], ['32k', '32K (초장문 · KV 큼)']].map(function (pair) {
                  return '<button type="button" class="opt-btn ' + (s.ctx === pair[0] ? 'active' : '') + '" onclick="wikiAct(\'4-2\',\'setCtx\',\'' + pair[0] + '\')">' + pair[1] + '</button>';
                }).join('') +
              '</div></div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>메모리 3요소 분해 (대략값)</span><span style="color:' + col + ';">총 약 ' + r.total.toFixed(1) + ' GB / ' + s.vram + ' GB</span></div>' +
            '<div class="lab-body">' +
              '<div style="padding:14px 16px;border-radius:14px;background:var(--card-2);border-left:4px solid ' + col + ';font-size:14.2px;font-weight:700;color:' + col + ';">' + wiki.esc(verdict) + '</div>' +
              '<pre class="code-pre">1) 모델 가중치 (Q4_K_M) : 약 ' + r.m.weights.toFixed(1) + ' GB\n2) KV Cache (' + s.ctx.toUpperCase() + ')       : 약 ' + r.kv.toFixed(1) + ' GB\n3) 런타임 오버헤드      : 약 ' + r.m.runtime.toFixed(1) + ' GB\n----------------------------------------\n합계 필요 VRAM (대략값) : 약 ' + r.total.toFixed(1) + ' GB\n\n※ 실제 답변 속도는 VRAM 용량이 아니라 GPU 메모리 대역폭(GB/s)과 모델 구조에 따라 크게 달라집니다.</pre>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="card-panel" style="margin-top:24px;padding:18px 20px;border:1px solid var(--border-strong);border-radius:18px;background:var(--card);">' +
          '<div class="eyebrow" style="margin-bottom:6px;">2026 ADVANCED HARDWARE · MoE + SSD 오프로딩 (VRAM 부족 돌파 기법)</div>' +
          '<h3 style="font-size:17.5px;font-weight:700;margin-bottom:8px;">메모리가 모자라는 일반 Mac · PC에서 대형 MoE 모델을 돌리는 3계층 분산 방식</h3>' +
          '<p style="font-size:13.6px;color:var(--text-2);line-height:1.6;margin-bottom:12px;">' +
            '질문마다 일부 전문가만 깨워 계산하는 <strong>MoE(Mixture of Experts)</strong> 모델은 전체 파일은 커도 한 번에 쓰는 가중치가 작습니다. 이를 활용해 <strong>GPU VRAM(공유 층·핵심 전문가) → 시스템 RAM → 고속 NVMe SSD</strong> 3단계로 나눠 싣는 최신 추론 엔진이 등장했습니다.' +
          '</p>' +
          '<div class="two-col">' +
            '<div class="tip-box" style="border-left:3px solid var(--blue);">' +
              '<strong>Magnitude (<code>magnitudedev/magnitude</code> · Apache 2.0)</strong><br/>' +
              'Windows·Mac·Linux에서 GPU·RAM·NVMe SSD로 MoE 모델을 자동 분산·예측 프리패치해 실행합니다. 읽기 전용 스트리밍 방식이라 SSD 쓰기 수명 소모가 없습니다.' +
            '</div>' +
            '<div class="tip-box" style="border-left:3px solid var(--green);">' +
              '<strong>Rapid-MLX (<code>raullenchai/Rapid-MLX</code> · Apple Silicon)</strong><br/>' +
              '32GB Mac에서 48GB가 필요한 대형 MoE 모델(예: Qwen 4 계열)이 거부될 때 <code>--ssd-offload</code> 옵션으로 메모리 부담을 낮춰 실행할 수 있게 돕습니다.' +
            '</div>' +
          '</div>' +
          '<div class="tip-box" style="margin-top:10px;border-left:3px solid var(--amber);">' +
            '<strong>현실적 한계(과장 주의):</strong> 고속 NVMe SSD(최대 약 7 GB/s)도 GPU VRAM(수백 GB/s)보다 훨씬 느립니다. 따라서 <strong>활성 파라미터가 적은 MoE 모델</strong>에서는 실용적일 수 있지만, 일반 밀집(Dense) 70B 모델을 SSD로 돌리면 여전히 크게 느려집니다. 실제 토큰 속도는 내 PC의 RAM·NVMe 사양에서 직접 측정해 판단하세요!' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 4-3: 오픈소스·오픈웨이트 모델 생태계 (2026-12 기준 Qwen 3.x/4 · Gemma 4 · Llama · DeepSeek)
  // ===========================================================================
  var MODEL_MATRIX_3_3 = {
    v8: {
      label: '8 GB VRAM (입문 · 경량 PC)',
      text: 'Qwen 3.5~3.8 (소형 4B~8B) · Gemma 4 (소형)',
      code: 'Qwen 3.5~3.8 Coder 소형',
      vision: 'Gemma 4 / Qwen VL 소형 (Ollama Library vision 배지 확인)',
      license: 'Apache 2.0 중심 — 상업·사내 이용에 비교적 자유로우나 모델 카드 원문 재확인 필수',
      note: '빠른 한국어 요약·분류·가벼운 로컬 RAG(7-3)에 알맞습니다.'
    },
    v16: {
      label: '12 ~ 16 GB VRAM (실무 표준)',
      text: 'Qwen 3.5~3.8 (중형 14B급) · Gemma 4 (중형)',
      code: 'Qwen 3.5~3.8 Coder 14B급',
      vision: 'Qwen VL / Gemma 4 Vision 중형',
      license: 'Apache 2.0 중심 — 14B Q4_K_M 기준 가중치 약 8.7GB(총 약 11GB 필요)',
      note: '한국어 보고서 초안(7-2), 로그 요약(7-5), 코드 보조까지 균형이 가장 좋은 구간입니다.'
    },
    v24: {
      label: '24 ~ 32 GB VRAM (고성능 개인 · Mac 32GB)',
      text: 'Qwen 3.8 (27B~32B급) · Qwen 4 MoE 계열 · Gemma 4 (대형)',
      code: 'Qwen 3.8 / 4 Coder 중대형',
      vision: 'Qwen VL 대형 (확대 도면·표 분석에 유리)',
      license: 'Apache 2.0 중심 (※ 32GB Mac에서 48GB급 대형 MoE는 4-2 SSD 오프로딩 참고)',
      note: '복잡한 다단계 추론, 로컬 멀티 에이전트(5-5), 표 분석 품질이 크게 올라갑니다.'
    },
    v48: {
      label: '48 ~ 64 GB+ VRAM (팀 공용 사내 서버)',
      text: 'Qwen 3.x/4 대형 · Llama 3.3/4 대형 · DeepSeek 계열',
      code: 'Qwen / DeepSeek 대형 코딩·추론 모델',
      vision: '대형 멀티모달 VLM + Docling 전처리 병행',
      license: 'Llama는 커스텀 약관(월간 활성 사용자 상한 등), Qwen·DeepSeek은 모델별 MIT/Apache 2.0 확인 필수',
      note: '4-8 사내 서버(vLLM · Open WebUI)로 팀원 여러 명이 동시 접속해 쓰기에 적합합니다.'
    }
  };

  W.registerUnit('4-3', {
    analogy: {
      tag: '4-3 역할 비유 · 재료·조리법까지 다 공개한 "완전 오픈소스" vs 완성된 소스 통만 무료 공개한 "오픈웨이트"',
      text: '무료로 내려받아 내 PC에서 돌릴 수 있다고 모두 같은 "오픈소스"가 아닙니다. 학습 데이터·코드까지 공개한 완전 오픈소스와 가중치 파일만 공개한 오픈웨이트의 차이를 알고, 사내 도입 전 라이선스를 확인해야 합니다.'
    },
    videos: [
      { id: 'hVGziS-JFs8', title: '오픈 웨이트 vs 오픈소스 AI: 무료 다운로드가 진짜 오픈소스가 아닌 이유', ch: '네오바이트 AI · 4분' },
      { id: 'q7cqgL3LlAM', title: '고작 27B로 이정도나 된다고? 로컬 AI 리뷰 (QWEN 3.8 27B)', ch: '소울시커 Soul Seeker · 7분' }
    ],
    popups: [
      { step: '개념 1 · 정확한 용어', title: '오픈소스(Open Source) vs 오픈웨이트(Open Weights)', desc: '대부분의 인기 로컬 모델(Qwen, Gemma, Llama 등)은 학습 데이터와 전체 학습 코드 대신 <strong>학습이 끝난 가중치 파일(Weights)만 공개한 "오픈웨이트"</strong> 모델입니다.', ex: '케이크 비유: 밀가루 출처·오븐 레시피 전체 공개(오픈소스)가 아니라, 완성된 맛있는 소스 통(가중치)을 자유롭게 쓰게 나눠 주는 방식입니다.' },
      { step: '개념 2 · 라이선스 3대 유형', title: 'Apache 2.0 · MIT vs 커스텀 약관 vs 비상업(NC)', desc: '<strong>Apache 2.0 / MIT</strong>는 사내·상업 이용에 가장 자유롭습니다. 반면 <strong>Llama 계열</strong>은 커스텀 라이선스(대규모 서비스 상한 등), 일부 연구용 모델은 <strong>비상업(CC-BY-NC)</strong> 제한이 걸려 있으므로 회사 업무 전 라이선스 파일을 꼭 읽으세요.', ex: '실무 체크: Hugging Face 모델 페이지 오른쪽 상단 `License` 배지를 클릭해 원문 조건을 1분만 확인하세요.' },
      { step: '개념 3 · 2026-12 모델 세대 지도', title: 'Dense(밀집) 모델 vs MoE(혼합 전문가) 모델', desc: '일반 Dense 모델은 질문마다 파라미터 전체를 쓰지만, <strong>Qwen 4 MoE · DeepSeek 같은 MoE 모델</strong>은 관련 전문가 모듈 일부만 활성화해 속도·메모리 효율을 높입니다.', ex: '수명 주의: 모델 세대는 몇 달마다 바뀌므로 특정 단일 모델명을 암기하지 말고 VRAM 체급별 공식 라이브러리(Ollama · Hugging Face)에서 최신판을 고르세요.' },
      { step: '개념 4 · 모델 ≠ 실행 도구', title: '모델(Qwen·Gemma)과 추론 엔진(Ollama·LM Studio) 구분', desc: 'Qwen 4나 Gemma 4는 답을 만드는 <strong>AI 모델(두뇌)</strong>이고, Ollama·LM Studio·vLLM·Magnitude는 그 모델을 불러와 실행하는 <strong>추론 엔진(플레이어)</strong>입니다.', ex: '주의: 실행 도구(Ollama)가 MIT 오픈소스여도 그 위에 올려 쓰는 개별 모델의 라이선스는 별도입니다!' }
    ],
    tools: [
      mkTool('오픈웨이트 모델 공식 라이브러리', 'Ollama Library (`ollama.com/library`)', ['입문 1순위', '완전 무료', '웹 조회'],
        '내 VRAM 체급에 맞는 최신 오픈웨이트 모델과 `vision`(이미지)·`tools`(함수 호출)·`thinking`(추론) 지원 배지를 한눈에 확인합니다.',
        '4-5에서 Ollama로 내려받을 최신 로컬 모델 이름과 용량(GB)을 고를 때',
        '기밀 PC에서는 반드시 이름에 `cloud`가 없는 로컬 다운로드 태그만 고르세요.',
        '같은 모델명이라도 `:8b`, `:14b`, `:32b` 태그에 따라 필요한 VRAM이 크게 달라집니다.'),
      mkTool('전 세계 AI 모델·라이선스 원천 저장소', 'Hugging Face Model Hub', ['실무 표준', '완전 무료', '웹 조회'],
        '모델 제작사가 직접 올린 공식 가중치, `LICENSE` 원문, 벤치마크, GGUF 배포본을 확인하는 표준 저장소입니다.',
        '사내 업무 도입 전 특정 오픈웨이트 모델의 상업 이용 허용 여부와 원문 약관을 검증할 때',
        '모델 카드 상단의 `License` 배지와 공식 조직(Qwen, google, meta-llama 등) 인증 마크를 확인하세요.',
        '출처 불명의 개인 재업로드 파일보다 공식 조직이나 검증된 배포본을 선택하는 것이 보안상 안전합니다.'),
      mkTool('한국어 · 다국어 오픈웨이트 대표 계열', 'Qwen 3.x / 4 · Gemma 4 (Apache 2.0 중심)', ['한국어 추천', '오픈웨이트 무료', '윈도우 실행 가능'],
        '2026-12 기준 한국어 요약·문서 정리·코딩·로컬 VLM 실무에서 가장 널리 쓰이는 대표 오픈웨이트 모델 계열입니다. (모델별 세부 라이선스 확인 필수)',
        '내 PC GPU에서 한국어 문서 요약(7-2)과 로컬 RAG(7-3)를 안정적으로 돌릴 모델을 고를 때',
        '8~16GB VRAM은 8B~14B급, 24~32GB VRAM은 27B~32B급 또는 MoE 계열로 직접 3~5개 업무 질문을 비교해 보세요.',
        '새 세대가 수시로 나오므로 "특정 버전 1개 고집"보다 내 업무 테스트 질문 5개로 직접 비교하는 습관이 좋습니다.'),
      mkTool('유료 · 관리형 오픈웨이트 API 호스팅', 'Together AI / Fireworks AI / DeepInfra', ['확장 후보', '종량제 API', '외부 통신'],
        '내 PC에 고가 GPU를 사기 전에 Qwen 4·Llama·DeepSeek 대형 오픈웨이트 모델을 저렴한 토큰 단가로 테스트해 볼 수 있는 클라우드 API입니다.',
        '기밀이 없는 가상 자료로 32B~70B+ 대형 오픈웨이트 모델 품질을 미리 비교해 볼 때',
        '외부 클라우드 서버로 전송되므로 회사 기밀 문서는 절대 넣지 말고, 도입 전 데이터 미보존(ZDR) 정책을 확인하세요.', 'paid')
    ],
    initialState: { vram: 'v16', task: 'text' },
    handlers: {
      setVram: function (s, wiki, k) { s.vram = k; wiki.renderMain(); },
      setTask: function (s, wiki, t) { s.task = t; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('4-3');
      var cur = MODEL_MATRIX_3_3[s.vram] || MODEL_MATRIX_3_3.v16;
      var picked = s.task === 'code' ? cur.code : (s.task === 'vision' ? cur.vision : cur.text);
      return buildUnitPage(u, wiki, {
        headline: '무료 다운로드라고 모두 같은 오픈소스가 아닙니다 —<br/>"오픈웨이트 라이선스"와 "내 VRAM 체급" 2가지를 먼저 확인하세요.',
        sub: '오픈소스와 오픈웨이트의 정확한 차이, 사내 업무 투입 전 꼭 확인해야 할 라이선스 조건, 그리고 2026-12 기준 VRAM 체급별 대표 로컬 모델 선택 기준을 정리합니다.',
        heroRows: [
          { k: '오픈소스 ≠ 오픈웨이트', v: '인기 로컬 모델 대부분은 가중치 파일만 공개한 <strong>오픈웨이트</strong>입니다. 무료 다운로드 가능 여부와 <strong>회사·상업 이용 허용 여부</strong>는 반드시 따로 확인하세요.' },
          { k: '실행 엔진(Ollama) 라이선스 ≠ 모델 라이선스', v: 'Ollama가 MIT 무료라도 그 위에서 실행하는 개별 모델(Apache 2.0 · Llama 커스텀 · 비상업 NC)의 이용 조건은 각각 별도입니다.' },
          { k: '2026-12 체급별 선택 원칙', v: '특정 단일 모델명을 외우기보다 <strong>내 PC VRAM 체급 + 한국어·도구 호출(tools)·비전(vision) 지원 여부</strong>를 보고 업무 질문 5개로 직접 비교해 고릅니다.' }
        ],
        terms: ['오픈웨이트', '추론 엔진', 'MoE', 'VRAM'],
        diagTitle: '내 PC와 회사 규정에 맞는 로컬 오픈웨이트 모델을 고르는 4단계',
        diagSub: '내 VRAM 확인 → 용도(텍스트·코딩·비전) 결정 → 공식 라이선스 검토 → 업무 질문 5개로 직접 비교 순으로 선택합니다.',
        svgNodes: [
          { top: '1. 하드웨어 확인', mono: '8 / 16 / 24 / 48GB+', title: 'VRAM 체급 파악', sub: '4-2 작업관리자 확인' },
          { top: '2. 기능 배지 확인', mono: 'text · code · vision', title: '용도별 후보 선정', sub: 'Qwen · Gemma · Llama' },
          { top: '3. 약관 1분 검증', mono: 'Apache 2.0 / MIT / NC', title: '라이선스 확인', sub: '비상업(NC) 사내 금지', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '4. 내 업무 실측', mono: '가상 질문 5개 대조', title: '최종 모델 확정', sub: '4-5 Ollama/LM Studio' }
        ],
        cmpTitle: '2026-12 기준 VRAM 체급별 오픈웨이트 모델 참고표 (세대 갱신 시 이 표만 수정)',
        cmpHead: ['VRAM 체급', '대표 오픈웨이트 계열 (2026-12 기준)', '라이선스 · 특징'],
        cmpRows: [
          ['8GB급 (경량)', 'Qwen 3.5~3.8 (소형) · Gemma 4 (소형)', 'Apache 2.0 중심 · 빠른 요약·분류·가벼운 로컬 RAG'],
          ['16GB급 (표준)', 'Qwen 3.5~3.8 (중형 14B급) · Gemma 4 (중형)', 'Apache 2.0 중심 · 한국어 보고서 초안·코드 보조 균형'],
          ['24GB~32GB급', 'Qwen 3.8 (27B~32B급) · Qwen 4 MoE 계열 · Gemma 4 (대형)', 'Apache 2.0 중심 · 고난도 추론·VLM (메모리 부족 시 4-2 SSD 오프로딩 참고)'],
          ['48GB~64GB+ (서버)', 'Llama 3.3/4 대형 · Qwen 3.x/4 대형 · DeepSeek 계열', 'Llama 커스텀 약관 / Apache 2.0 · 사내 공용 팀 서버용']
        ],
        qas: [
          ['Q. "오픈소스 AI"라고 뉴스에 나오면 회사 업무에 아무 조건 없이 써도 되나요?', '<strong>반드시 라이선스 원문을 확인하세요!</strong> 뉴스에서는 오픈웨이트를 통칭해 오픈소스라고 부르는 경우가 많습니다. 일부 연구용 모델은 <strong>비상업(Non-Commercial)</strong> 조건이 걸려 있어 사내 업무에 쓰면 약관 위반이 될 수 있습니다. <strong>Apache 2.0이나 MIT</strong> 라이선스가 가장 안전합니다.'],
          ['Q. 한국어 성능이 가장 좋은 로컬 모델은 무엇인가요?', '2026-12 기준으로는 <strong>Qwen 3.x/4 계열과 Gemma 4 계열</strong>이 한국어 요약·표 정리에서 고른 평가를 받습니다. 단, 세대가 매우 빠르게 바뀌므로 고정된 소문을 믿기보다 <strong>7-2 회의록 연습 메모 같은 내 실제 질문 3~5개를 후보 모델 2개에 직접 넣어 비교</strong>하는 것이 가장 정확합니다.'],
          ['Q. 코드가 MIT 라이선스면 모델 파일도 자유롭게 써도 되나요?', '따로 확인해야 합니다. 실행 코드와 모델 파일(가중치)의 조건이 다른 경우가 많습니다. 상업 이용, 사용자 수, 금지 용도를 각각 보세요. 라이선스 읽는 법은 11-1에 있습니다.']
        ],
        labDesc: '교육용 모델 체급 선택기입니다. 내 PC VRAM 체급과 주 용도(문서 요약 · 코딩 · 이미지/도면 VLM)를 눌러 알맞은 오픈웨이트 계열과 라이선스 체크포인트를 확인해 보세요.',
        summary: [
          '대부분의 로컬 AI 모델은 가중치만 공개한 <strong>오픈웨이트</strong>이며, 사내 업무 투입 전 <strong>Apache 2.0 / MIT / 커스텀 / 비상업(NC)</strong> 라이선스를 반드시 확인해야 합니다.',
          '<strong>모델(Qwen·Gemma)</strong>과 <strong>추론 엔진(Ollama·LM Studio)</strong>은 별개이며 라이선스도 따로 확인해야 합니다.',
          '특정 모델명을 외우기보다 <strong>내 VRAM 체급에 맞는 최신 후보 2개를 업무 질문 5개로 직접 비교</strong>해 선택하세요.'
        ],
        refs: [
          { name: 'Ollama 공식 모델 라이브러리', url: 'https://ollama.com/library' },
          { name: 'Hugging Face Model Hub', url: 'https://huggingface.co/models' },
          { name: 'Open Source Initiative (오픈소스 AI 정의)', url: 'https://opensource.org/ai' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>내 VRAM 체급 &amp; 주 용도 선택</span><span style="color:var(--blue);">MODEL FINDER</span></div>' +
            '<div class="lab-body">' +
              '<div><div class="field-lbl">1. 내 PC GPU VRAM 체급</div><div class="btn-row">' +
                Object.keys(MODEL_MATRIX_3_3).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.vram === k ? 'active' : '') + '" onclick="wikiAct(\'4-3\',\'setVram\',\'' + k + '\')">' + wiki.esc(MODEL_MATRIX_3_3[k].label) + '</button>';
                }).join('') +
              '</div></div>' +
              '<div><div class="field-lbl">2. 주된 실무 용도</div><div class="btn-row">' +
                '<button type="button" class="opt-btn ' + (s.task === 'text' ? 'active' : '') + '" onclick="wikiAct(\'4-3\',\'setTask\',\'text\')">한국어 문서 요약 · RAG</button>' +
                '<button type="button" class="opt-btn ' + (s.task === 'code' ? 'active' : '') + '" onclick="wikiAct(\'4-3\',\'setTask\',\'code\')">파이썬 · 코딩 보조</button>' +
                '<button type="button" class="opt-btn ' + (s.task === 'vision' ? 'active' : '') + '" onclick="wikiAct(\'4-3\',\'setTask\',\'vision\')">표 · 도면 확대 VLM</button>' +
              '</div></div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>추천 오픈웨이트 계열 (2026-12 기준)</span><span style="color:var(--green);">CANDIDATES</span></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">[추천 모델 계열]\n' + wiki.esc(picked) + '\n\n[라이선스 확인 포인트]\n' + wiki.esc(cur.license) + '\n\n[실무 활용 안내]\n' + wiki.esc(cur.note) + '</pre>' +
              '<div class="tip-box"><strong>안전 설치 팁:</strong> Ollama Library에서 모델을 고를 때 기밀 PC는 이름에 <code>cloud</code>가 없는 로컬 태그만 내려받고, <code>OLLAMA_NO_CLOUD=1</code>을 함께 설정하세요.</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 4-4: 양자화(GGUF·4bit) 쉽게 이해하기 (P0-12 FP16=16비트 부동소수점, P1-5/P1-7 정성 평가, GPT P0-4 보안 한계)
  // ===========================================================================
  var QUANT_LEVELS_3_4 = {
    fp16: {
      label: 'FP16 (16비트 원본)',
      bpe: 2.0,
      quality: '원본 기준 품질 (압축 없음)',
      use: '대형 서버 GPU 전용 (일반 PC VRAM으로는 14B도 부담)',
      color: 'var(--blue)'
    },
    q8: {
      label: 'Q8_0 (8비트 경량 압축)',
      bpe: 1.06,
      quality: '원본에 매우 근접 (체감 차이 거의 없음)',
      use: 'VRAM 여유가 넉넉할 때 (14B 기준 가중치 약 14.8 GB)',
      color: 'var(--green)'
    },
    q4: {
      label: 'Q4_K_M (4비트 표준 · 추천)',
      bpe: 0.62,
      quality: '품질 손실이 비교적 작다고 알려져 있으나 모델·작업에 따라 다름',
      use: '일반 PC 로컬 AI 표준 선택 (14B 기준 가중치 약 8.7 GB · 4-2와 일치)',
      color: 'var(--green)'
    },
    q2: {
      label: 'Q2_K (2비트 극단 압축)',
      bpe: 0.38,
      quality: '품질 저하가 뚜렷함 (반복·한국어 어색함·논리 오류 증가)',
      use: '특수 저사양 실험 외 실무 비권장 — 차라리 한 체급 작은 모델의 Q4_K_M 권장',
      color: 'var(--red)'
    }
  };

  W.registerUnit('4-4', {
    analogy: {
      tag: '4-4 역할 비유 · 무거운 원본 RAW 사진을 실용적인 고화질 JPEG로 용량을 줄여 다루는 "정밀도 조절(양자화)"',
      text: '원래 AI 모델은 숫자 하나를 16비트(2바이트) 부동소수점 형식(FP16)으로 저장해 매우 무겁습니다. 양자화는 이 숫자를 8비트나 4비트(Q4_K_M)로 표현 비트를 줄여 일반 PC 그래픽카드에서도 돌아가게 만드는 압축 기술입니다.'
    },
    videos: [
      { id: 'dcD-5y9cIrY', title: '로컬 LLM, 내 컴퓨터에서 돌아갈까? — 비트와 바이트(양자화) 구간 (1:14 ~ 2:59)', ch: 'tilnote - AI, 테크 · 8분' },
      { id: 'F4mGvf-65x4', title: 'LLM 양자화 & 경량화 완벽 가이드: GPTQ, AWQ, GGUF 총정리', ch: 'DoYouKnow · 14분' }
    ],
    popups: [
      { step: '원본 정밀도 (FP16)', title: '16비트(2바이트) 부동소수점 형식', desc: 'FP16은 "소수점 16자리"가 아니라 <strong>숫자 하나를 16비트(2바이트)로 저장하는 부동소수점 형식</strong>입니다(십진 유효숫자는 약 3~4자리 수준). 파라미터 14B(140억 개) 모델은 FP16만으로 약 28GB가 필요합니다.', ex: '정확한 정의: 16비트 = 2바이트 × 140억 개 ≈ 28 GB!' },
      { step: '4비트 표준 (Q4_K_M)', title: '용량 대폭 절감 · 실무 기본 균형점', desc: '숫자 하나를 평균 4~5비트 수준으로 줄여 14B 모델을 약 8.7GB(4-2 표와 동일)까지 줄입니다. 품질 손실이 비교적 작다고 알려져 있으나, 모델과 작업(코딩·정밀 수치·한국어)에 따라 체감 차이는 다릅니다.', ex: '주의: "지능 96% 보존" 같은 근거 없는 고정 숫자를 믿지 말고 내 업무 문서로 직접 품질을 확인하세요.' },
      { step: '파일 형식 비교', title: 'GGUF vs Safetensors', desc: '<strong>GGUF</strong>는 Ollama·LM Studio·llama.cpp용 단일 파일 양자화 표준이고, <strong>Safetensors</strong>는 PyTorch·vLLM·Hugging Face에서 파이썬 코드 실행 위험(pickle)을 줄이기 위해 만든 안전한 텐서 저장 형식입니다.', ex: '실무 구분: 개인 PC(Ollama·LM Studio) = GGUF, 팀 GPU 서버(vLLM) = Safetensors(AWQ/FP8 등).' },
      { step: '파일 형식 보안 한계!', title: 'GGUF · Safetensors라고 무조건 안전한 것은 아니다', desc: '기존 파이썬 `pickle(.bin)`보다는 안전하지만, <strong>GGUF/Safetensors도 파서(실행기) 메모리 취약점, 채팅 템플릿(Jinja) 악용, 출처 불명 변조 가중치(백도어)</strong> 위험이 완전히 0은 아닙니다.', ex: '보안 수칙: 반드시 공식 제작사·검증된 저장소 파일만 받고, 추론 엔진(Ollama·LM Studio)을 최신 보안 패치로 유지하세요.' }
    ],
    tools: [
      mkTool('GGUF 단일 파일 실행 표준', 'Ollama / LM Studio (GGUF 지원)', ['입문 1순위', '무료', '윈도우 실행 가능'],
        'Ollama에서 모델을 받을 때 별도 지정이 없으면 보통 `Q4_K_M` 4비트 GGUF 버전을 자동으로 받아 줍니다. LM Studio에서는 `Q4_K_M`, `Q6_K`, `Q8_0`을 클릭으로 비교 선택할 수 있습니다.',
        '복잡한 변환 작업 없이 내 PC VRAM에 맞는 4비트/8비트 양자화 모델을 바로 실행할 때',
        '14B급을 12~16GB VRAM에서 돌릴 때는 `Q4_K_M`으로 시작하고, VRAM이 남으면 `Q6_K`나 `Q8_0`을 시도해 보세요.',
        '2비트(`Q2_K`)로 무리하게 큰 모델을 우겨넣기보다 한 체급 작은 모델의 `Q4_K_M`이 보통 더 안정적입니다.'),
      mkTool('공식 GGUF 변환 배포처', 'Hugging Face 공식 · Unsloth / Bartowski GGUF', ['실무 참고', '완전 무료', '웹 조회'],
        '새 오픈웨이트 모델이 나오면 공식 제작사나 검증된 커뮤니티(Unsloth 등)가 `Q4_K_M`, `Q8_0` GGUF 파일과 파일 크기(GB)를 정리해 올려줍니다.',
        'LM Studio에서 원하는 양자화 등급의 파일 용량을 미리 확인하고 내려받을 때',
        '출처 불명의 개인 업로더 파일은 피하고, 공식 조직 계정이나 평판이 검증된 배포본과 해시값을 확인하세요.',
        '파일 이름의 `K_M`은 중요 층은 정밀도를 높이고 덜 중요한 층은 더 줄이는 혼합 양자화(Medium)라는 뜻입니다.'),
      mkTool('서버 GPU용 고속 양자화', 'vLLM (AWQ · FP8 · GPTQ)', ['사내 서버용', '오픈소스 무료', '리눅스 GPU'],
        '다수 직원이 동시 접속하는 팀 GPU 서버(4-8)에서는 GGUF 대신 GPU 병렬 처리에 최적화된 AWQ나 FP8 Safetensors 모델을 vLLM으로 올립니다.',
        '사내 공용 GPU 서버에서 동시 응답 속도와 처리량을 높여야 할 때',
        '최신 NVIDIA GPU(RTX 40/50 계열·L40S·H100 등)는 하드웨어 FP8 가속을 지원해 속도·품질 균형이 뛰어납니다.',
        '개인 PC 혼자 쓰는 단계에서는 GGUF(Ollama·LM Studio)로 충분합니다.')
    ],
    initialState: { sizeB: 14, q: 'q4' },
    handlers: {
      setSize: function (s, wiki, b) { s.sizeB = parseInt(b, 10) || 14; wiki.renderMain(); },
      setQ: function (s, wiki, q) { s.q = q; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('4-4');
      var cur = QUANT_LEVELS_3_4[s.q] || QUANT_LEVELS_3_4.q4;
      var fp16Gb = Math.round(s.sizeB * 2.0 * 10) / 10;
      var estGb = Math.round(s.sizeB * cur.bpe * 10) / 10;
      var savedPct = Math.max(0, Math.round((1 - estGb / fp16Gb) * 100));
      return buildUnitPage(u, wiki, {
        headline: '양자화는 숫자 하나를 16비트(FP16)에서 4비트(Q4_K_M)로 줄여<br/>일반 PC VRAM에서도 AI 모델을 돌리게 만드는 압축 기술입니다.',
        sub: 'FP16의 정확한 기술 정의(16비트 부동소수점)와 Q4_K_M · Q8_0의 용량 절감 원리, 그리고 GGUF·Safetensors 파일 형식의 보안 한계까지 정확히 이해합니다.',
        heroRows: [
          { k: 'FP16의 정확한 정의 (오해 정정)', v: '소수점 16자리가 아니라 <strong>숫자 하나를 16비트(2바이트)로 저장하는 부동소수점 형식</strong>입니다. 파라미터 14B 모델은 FP16 원본으로 약 28GB가 필요합니다.' },
          { k: 'Q4_K_M (4비트) 실무 표준', v: '14B 원본(약 28GB)을 <strong>약 8.7GB(4-2 표와 일치)</strong>로 줄여 12~16GB GPU에서도 실행합니다. 품질 손실은 비교적 작다고 알려져 있으나 모델·작업에 따라 달라 직접 검증해야 합니다.' },
          { k: 'GGUF · Safetensors 보안 한계', v: '구형 파이썬 pickle 파일보다 안전하지만 <strong>파서 취약점 · 채팅 템플릿 악용 · 변조된 출처 불명 파일</strong> 위험은 남으므로 공식 출처와 엔진 최신 패치가 필수입니다.' }
        ],
        terms: ['양자화', 'VRAM', '오픈웨이트', '추론 엔진'],
        diagTitle: '16비트 원본 모델이 양자화(GGUF)를 거쳐 내 PC VRAM에 들어가는 4단계',
        diagSub: '표현 비트 수를 낮춰 용량을 줄이되, 과도한 2비트 압축과 출처 불명 파일은 피하는 것이 핵심입니다.',
        svgNodes: [
          { top: '원본 가중치 (FP16)', mono: '16비트 = 2바이트/숫자', title: '1. 무거운 원본', sub: '14B 기준 약 28.0 GB' },
          { top: '비트 정밀도 축소', mono: 'Q8_0 / Q4_K_M', title: '2. 양자화 압축', sub: '표현 비트 수 조절', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '단일 파일 패키징', mono: 'GGUF / Safetensors', title: '3. 안전한 출처 확인', sub: '공식 저장소·최신 엔진' },
          { top: '일반 PC 실행', mono: '14B Q4 ≈ 8.7 GB', title: '4. 내 GPU 적재', sub: 'KV Cache 여유 포함' }
        ],
        cmpTitle: 'FP16 vs Q8_0 vs Q4_K_M vs Q2_K 양자화 등급 비교 (14B 모델 가중치 기준 대략값)',
        cmpHead: ['양자화 등급', '14B 가중치 크기 (대략값)', '품질 경향 · 권장 용도'],
        cmpRows: [
          ['FP16 (16비트 원본)', '약 28.0 GB', '압축 없는 원본 기준 · 서버 대형 GPU용'],
          ['Q8_0 (8비트)', '약 14.8 GB', '원본에 매우 근접 · 24GB 이상 VRAM 여유가 넉넉할 때'],
          ['Q4_K_M (4비트 표준)', '약 8.7 GB (4-2와 일치)', '품질 손실이 비교적 작다고 알려진 실무 기본 균형점 (직접 검증 권장)'],
          ['Q2_K (2비트 극단)', '약 5.3 GB', '한국어·논리 저하 뚜렷 · 차라리 한 체급 작은 모델의 Q4_K_M 권장']
        ],
        qas: [
          ['Q. 인터넷에 "Q4_K_M은 지능을 96% 보존한다"는 표가 많던데 정확한가요?', '<strong>출처와 측정 기준이 없는 어림 표현입니다!</strong> 양자화 손실은 모델 크기, 아키텍처, 한국어·코딩·추론 작업 종류마다 다르게 나타납니다. 고정 퍼센트를 믿지 말고 내 실제 업무 질문 3~5개로 Q4와 Q8 결과를 직접 비교해 보세요.'],
          ['Q. GGUF나 Safetensors 파일만 쓰면 악성코드 걱정이 전혀 없나요?', '<strong>완전 무결은 아닙니다!</strong> 옛 `.bin`(pickle)처럼 파일 열자마자 파이썬 코드가 자동 실행되는 취약점은 막아주지만, 추론 엔진의 파서 버그, 악의적 채팅 템플릿, 변조된 가중치 위험은 여전히 존재합니다. 반드시 <strong>공식 저장소</strong> 파일만 쓰세요.']
        ],
        labDesc: '교육용 용량 대략값 계산기입니다(4-2 단원과 동일한 가중치 기준). 모델 체급과 양자화 등급을 바꿔보며 파일 크기 절감과 품질 경향을 확인하세요.',
        summary: [
          '<strong>FP16</strong>은 소수점 16자리가 아니라 <strong>숫자 하나를 16비트(2바이트)로 저장하는 부동소수점 형식</strong>입니다.',
          '<strong>Q4_K_M(4비트)</strong>은 용량을 대폭 줄이면서 품질 손실이 비교적 작은 실무 표준이며, 정확한 품질은 내 업무 문서로 직접 검증하세요.',
          '<strong>GGUF · Safetensors</strong>도 파서 취약점과 출처 변조 위험이 있으므로 반드시 공식 저장소와 최신 엔진 패치를 유지하세요.'
        ],
        refs: [
          { name: 'Hugging Face Safetensors 보안 문서', url: 'https://huggingface.co/docs/safetensors/index' },
          { name: 'llama.cpp GGUF 양자화 안내', url: 'https://github.com/ggml-org/llama.cpp/tree/master/tools/quantize' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>모델 체급 &amp; 양자화 등급 선택</span><span style="color:var(--blue);">QUANT SIM</span></div>' +
            '<div class="lab-body">' +
              '<div><div class="field-lbl">1. 모델 파라미터 체급</div><div class="btn-row">' +
                [8, 14, 32, 70].map(function (b) {
                  return '<button type="button" class="opt-btn ' + (s.sizeB === b ? 'active' : '') + '" onclick="wikiAct(\'4-4\',\'setSize\',' + b + ')">' + b + 'B급</button>';
                }).join('') +
              '</div></div>' +
              '<div><div class="field-lbl">2. 양자화 등급</div><div class="btn-row">' +
                Object.keys(QUANT_LEVELS_3_4).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.q === k ? 'active' : '') + '" onclick="wikiAct(\'4-4\',\'setQ\',\'' + k + '\')">' + wiki.esc(QUANT_LEVELS_3_4[k].label) + '</button>';
                }).join('') +
              '</div></div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>가중치 파일 크기 (대략값) &amp; 품질 경향</span><span style="color:' + cur.color + ';">약 ' + estGb.toFixed(1) + ' GB (' + savedPct + '% 절감)</span></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">원본 FP16 (16비트) : 약 ' + fp16Gb.toFixed(1) + ' GB\n선택 등급 (' + s.q.toUpperCase() + ')     : 약 ' + estGb.toFixed(1) + ' GB  (가중치만 기준 · 4-2 KV Cache 별도!)\n\n품질 경향: ' + cur.quality + '\n권장 용도: ' + cur.use + '</pre>' +
              '<div class="tip-box"><strong>4-2 연계:</strong> 실제 GPU 실행 시에는 위 가중치 용량에 <strong>KV Cache + 런타임(약 1~3GB 이상)</strong>을 더해 VRAM 여유를 잡으세요.</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 4-5: Ollama와 LM Studio 활용법 (A-8, A-14, P1-3, P1-4, GPT #1-6, E-15, Claude 5-1 도구표)
  // ===========================================================================
  var OLLAMA_RECIPES_3_5 = {
    noCloud: {
      label: '① 보안 필수: Ollama 클라우드 끄기 & 모델 경로',
      cmd: '# [윈도우 PowerShell] 기밀 자료 PC 필수 보안 설정\n# 1) Ollama 클라우드 모델 연결 차단 (재부팅/재실행 후 적용)\nsetx OLLAMA_NO_CLOUD 1\n\n# 2) 대용량 모델 파일을 C 대신 D 드라이브에 저장\nsetx OLLAMA_MODELS "D:\\Ollama_Models"\n\n# 3) 컨텍스트 길이 필요 시 수동 지정 (예: 8192)\nsetx OLLAMA_CONTEXT_LENGTH 8192\n\n# ★ 주의: 이름에 "cloud"가 붙은 모델은 외부 서버에서 실행되므로 금지!',
      tip: '기밀 PC에서는 반드시 Ollama 앱 설정에서 Cloud를 끄거나 `OLLAMA_NO_CLOUD=1`을 설정하세요. 단, 이 설정은 Ollama에만 적용되므로 다른 앱의 외부 통신은 방화벽으로 별도 점검해야 합니다.'
    },
    run: {
      label: '② 로컬 모델 설치 · 목록 확인 · 첫 질문 (카페 예시)',
      cmd: '# 1) 내 PC에 설치된 모델 이름 확인\nollama list\n\n# 2) 내 VRAM 체급에 맞는 로컬 모델 1개 실행 (모델명은 4-3 표 참고)\n#    예: ollama pull <내_체급에_맞는_로컬_모델명>\nollama run <설치한_모델명> "우리 카페 환불 기준을 손님에게 안내하는 1줄 문장으로 정리해 줘"',
      tip: '모델을 받은 뒤 Wi-Fi/랜선을 잠시 끊고 `ollama run`을 실행해 답이 나오면 오프라인 로컬 실행 준비 완료! (7-8 통합 실습 `run_all.py`의 `MODEL` 칸에 `ollama list`에 뜬 이름을 그대로 적습니다.)'
    },
    api: {
      label: '③ 파이썬에서 내 PC 로컬 Ollama 호출 (7-8 연계)',
      cmd: 'import json, urllib.request\n\n# 추가 패키지 설치 없이 파이썬 기본 라이브러리로 내 PC Ollama 호출!\nMODEL = "여기에_ollama_list_모델명"   # cloud 붙은 모델 금지!\nbody = json.dumps({\n    "model": MODEL,\n    "prompt": "환불은 구매 후 7일 이내 영수증 지참 시 가능합니다. 이 내용을 1줄로 요약해 줘.",\n    "stream": False,\n}).encode("utf-8")\n\nreq = urllib.request.Request(\n    "http://127.0.0.1:11434/api/generate",\n    data=body,\n    headers={"Content-Type": "application/json"},\n)\nwith urllib.request.urlopen(req, timeout=180) as r:\n    print(json.loads(r.read())["response"])',
      tip: '외부 API 키 없이 `http://127.0.0.1:11434` 주소로 내 PC 모델과 통신합니다. OpenAI 호환 엔드포인트(`/v1`)도 지원하지만 제품마다 세부 옵션 차이는 공식 문서를 확인하세요.'
    }
  };

  W.registerUnit('4-5', {
    analogy: {
      tag: '4-5 역할 비유 · 마우스로 바로 써보는 "데스크톱 플레이어(LM Studio)" vs 파이썬·자동화에 연결하는 "백그라운드 엔진(Ollama)"',
      text: '음원 파일(AI 모델)을 재생하는 플레이어(추론 엔진)가 필요하듯, 처음 클릭으로 체험할 때는 LM Studio, 7장 파이썬·n8n 자동화에 연결할 때는 Ollama를 씁니다.'
    },
    videos: [
      { id: 'BiRm9DdYLMg', title: "컴맹도 가능! '내 컴퓨터'에 진짜 AI 챗봇 설치하는 가장 쉬운 방법 (0:34 ~ 5:31)", ch: '코드작업실 · 7분' },
      { id: 'MYivhXl4TF4', title: 'LM Studio 설치부터 실행까지 한 번에! 로컬 AI 시작하기', ch: 'Jinhwan Kim · 12분' },
      { id: 'G-zQ9vLtkPk', title: 'LM Studio 설치부터 AI 에이전트 구축까지｜로컬 AI 완전정복', ch: '야몬! 노코드AI · 20분' }
    ],
    popups: [
      { step: 'GUI 첫 체험 · LM Studio', title: '클릭으로 모델 검색·실행 (업무용 포함 무료)', desc: '설치 후 클릭만으로 내 VRAM에 맞는 모델을 내려받아 대화할 수 있으며, 2025년 7월부터 회사 업무용으로도 별도 라이선스 없이 무료입니다(오픈소스는 아님). 환경에 따라 `llama.cpp` 또는 Apple Silicon `MLX`를 사용합니다.', ex: '추천 활용: 첫 오프라인 체험, 모델 품질 비교, 로컬 MCP 연결 실험.' },
      { step: '자동화 엔진 · Ollama', title: '7장 파이썬 · n8n · Open WebUI 표준 엔진', desc: '로컬 API(`http://127.0.0.1:11434`)를 열어 두어 7-8 통합 실습(`run_all.py`), 5-5 로컬 멀티 에이전트, 5-6 Docker n8n과 가장 쉽게 연결됩니다.', ex: '보안 필수: 기밀 PC에서는 반드시 설정에서 Cloud를 끄거나 `OLLAMA_NO_CLOUD=1`을 설정하고 `cloud` 모델을 쓰지 마세요.' },
      { step: '컨텍스트 길이 (공식 기준)', title: 'VRAM별 자동 기본값 & 조절 방법 (2026-12)', desc: 'Ollama 공식 문서 기준 기본 컨텍스트는 VRAM <strong>24GiB 미만 4k</strong>, <strong>24GiB 이상 48GiB 미만 32k</strong>, <strong>48GiB 이상 256k</strong>입니다. 실제 적용값은 앱 설정에서 확인하고 슬라이더나 `OLLAMA_CONTEXT_LENGTH`로 조절하세요.', ex: '저장 경로 팁: C 드라이브가 좁다면 `OLLAMA_MODELS` 환경변수로 D 드라이브에 모델을 저장하세요.' },
      { step: '개인용 vs 사내용 확장', title: '혼자 쓰기 → 팀 공용 서버(4-8) 연결', desc: '개인 PC는 LM Studio·Ollama·Jan·AnythingLLM으로 충분하고, 팀원 여러 명이 동시 접속하는 사내 서버는 Open WebUI + Ollama(소규모) 또는 vLLM/SGLang(다중 접속)으로 확장합니다.', ex: '종료 도구 주의: Continue(2026-06 종료), ChatRTX(2026-01 중단), GPT4All(업데이트 정체)은 새로 설치하지 마세요.' }
    ],
    tools: [
      mkTool('가장 쉬운 윈도우 로컬 AI 앱', 'LM Studio', ['입문 1순위', '무료(업무용 포함)', '윈도우 실행 가능'],
        '검색·호환 표시·채팅·파일 첨부·Context Length 슬라이더·원클릭 로컬 서버(포트 1234)까지 입문자가 로컬 AI를 시작하기 가장 편한 앱입니다. 회사 업무용도 별도 라이선스 없이 무료이며(2025-07~), 오픈소스는 아닙니다.',
        '터미널 명령어 없이 마우스 클릭으로 모델을 비교하며 채팅과 문서 요약을 바로 체험할 때',
        '설치 후 모델 검색 → 내 VRAM에 맞는 모델 다운로드 → 상단에서 모델 로드만 누르면 시작됩니다. (환경에 따라 llama.cpp 또는 MLX 사용)',
        '우측 패널에서 Context Length를 필요에 맞게 조절하되, 너무 높이면 KV 캐시 때문에 VRAM이 넘칠 수 있습니다.'),
      mkTool('자동화 · 파이썬 표준 엔진', 'Ollama', ['실무 1순위', '오픈소스 무료', '윈도우 실행 가능'],
        '간단한 명령(`ollama run`)과 로컬 API(`localhost:11434`)로 파이썬·7장 통합 실습·n8n·Open WebUI와 연동되는 표준 엔진입니다.',
        '내 PC에 띄운 로컬 AI를 파이썬 자동화, 로컬 RAG, n8n과 연결해 쓰고 싶을 때',
        '설치 직후 기밀 작업 PC라면 설정에서 Cloud 비활성화(또는 `OLLAMA_NO_CLOUD=1`)와 `OLLAMA_MODELS`(D 드라이브)를 먼저 잡아두세요.',
        '주의: `OLLAMA_NO_CLOUD=1`은 Ollama에만 적용되며 다른 앱의 외부 통신까지 통제하지 않습니다. 보안 검증 시 방화벽·네트워크 기록을 함께 점검하세요.'),
      mkTool('로컬 AI용 웹 채팅 UI', 'Open WebUI / Chatbox', ['UI 추천', '무료(자체 라이선스)', '윈도우 실행 가능'],
        'Ollama 엔진에 대화 목록, 문서 첨부(RAG), 마크다운 표 화면을 붙여주는 프론트엔드 앱입니다. (※ Open WebUI는 상표 표시 제거에 제한이 있는 자체 라이선스 · 50명 미만 예외)',
        'Ollama로 여러 로컬 모델을 관리하면서 편리한 대화창과 문서 검색 기능을 함께 쓰고 싶을 때',
        'Docker가 있다면 Open WebUI를, 단순 설치형 앱이 편하다면 Chatbox나 AnythingLLM을 연결하세요.',
        '연결 주소를 반드시 `http://127.0.0.1:11434` 또는 `localhost`로 확인해 외부 서버가 아닌 내 PC와 통신하는지 점검하세요.'),
      mkTool('완전 오픈소스 데스크톱 앱', 'Jan (Jan.ai)', ['오픈소스 UI', '완전 무료', '윈도우 실행 가능'],
        'LM Studio처럼 직관적인 데스크톱 화면을 제공하면서도 Apache 2.0 오픈소스로 공개되어 내부 투명성이 중요한 환경에서 대안으로 쓰입니다.',
        '오픈소스 기반 데스크톱 로컬 AI 채팅 앱을 선호할 때',
        'jan.ai에서 윈도우 설치 파일을 받아 실행하고 로컬 모델만 활성화해 사용해 보세요.',
        '클라우드 API 연결 기능도 함께 들어 있으므로 기밀 PC에서는 로컬 모델만 선택되어 있는지 확인하세요.'),
      mkTool('VS Code 로컬 코딩 연결', 'Cline (VS Code 오픈소스 확장)', ['로컬 코딩 추천', '오픈소스 무료', '윈도우 실행 가능'],
        'VS Code 안에서 내 PC의 Ollama·LM Studio 로컬 API 주소를 연결해 외부 전송 없이 코드 설명과 수정을 보조받습니다. (※ 기존 추천 도구였던 Continue는 2026년 6월 Cursor 인수 후 개발 종료됨)',
        '회사 소스코드나 업무 스크립트를 외부 코딩 AI에 보내지 않고 자동완성·설명을 받고 싶을 때',
        'VS Code 확장에서 Cline을 설치하고 API Provider를 Ollama 또는 LM Studio로 지정한 뒤 로컬 모델을 연결하세요.',
        '확장은 무료이지만 클라우드 AI API를 연결하면 별도 요금이 발생하며 외부로 전송되므로 기밀 폴더에서는 로컬 연결만 쓰세요.'),
      mkTool('유료 · 기업 중앙 관리 배포', 'LM Studio Enterprise / Ollama 기업 지원', ['확장 후보', '기업 배포', '사내 통제'],
        '사내 임직원 PC에 승인된 모델만 중앙 배포하고 외부 클라우드 연결 차단·감사 로그·업데이트를 관리하는 기업용 플랜입니다.',
        '개인 테스트를 넘어 다수 임직원 PC에 사내 보안 규정에 맞춰 로컬 AI를 일괄 보급할 때',
        '먼저 개인·소팀 파일럿으로 효용을 검증한 뒤 전사 배포 시 기업용 라이선스 조건을 확인하세요.', 'paid')
    ],
    initialState: { recipe: 'noCloud' },
    handlers: {
      setRecipe: function (s, wiki, k) { s.recipe = k; wiki.renderMain(); },
      copyCmd: function (s, wiki) {
        var cur = OLLAMA_RECIPES_3_5[s.recipe] || OLLAMA_RECIPES_3_5.noCloud;
        wiki.copyText(cur.cmd, '선택한 Ollama 명령어/코드가 복사되었습니다.');
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('4-5');
      var cur = OLLAMA_RECIPES_3_5[s.recipe] || OLLAMA_RECIPES_3_5.noCloud;
      return buildUnitPage(u, wiki, {
        headline: '첫 체험은 클릭 한 번 "LM Studio",<br/>7장 파이썬 자동화 연결은 "Ollama"로 시작하세요.',
        sub: '실제 업무 자료를 다루기 전 반드시 준비해야 하는 로컬 AI 실행 단계입니다. Ollama 클라우드 차단(`OLLAMA_NO_CLOUD=1`), 공식 컨텍스트 기준, 개인용·사내용 도구 선택표까지 한 번에 정리합니다.',
        heroRows: [
          { k: '둘 다 깔 필요는 없습니다 (역할 분담)', v: '<strong>LM Studio</strong>는 클릭으로 모델을 고르는 첫 체험(업무용 무료 · API 기능도 지원), <strong>Ollama</strong>는 7장 파이썬·n8n·Open WebUI 자동화 엔진으로 알맞습니다.' },
          { k: '보안 필수: Ollama 클라우드 끄기', v: 'Ollama에는 외부 서버에서 도는 <code>cloud</code> 모델이 있습니다. 기밀 자료를 다룰 PC에서는 설정에서 Cloud를 끄거나 <strong><code>OLLAMA_NO_CLOUD=1</code></strong>을 설정하고 `cloud` 모델을 쓰지 마세요. (단, 다른 앱의 외부 통신까지 막지는 않으므로 방화벽 점검을 병행하세요.)' },
          { k: 'Ollama 기본 컨텍스트 (2026-12 공식)', v: 'VRAM <strong>24GiB 미만 4k</strong>, <strong>24GiB 이상 48GiB 미만 32k</strong>, <strong>48GiB 이상 256k</strong>가 기본입니다. 실제 값은 앱 설정에서 확인하고 슬라이더나 <code>OLLAMA_CONTEXT_LENGTH</code>로 조절합니다.' }
        ],
        terms: ['추론 엔진', '로컬', 'VRAM', '컨텍스트'],
        diagTitle: '내 PC에 로컬 AI를 안전하게 설치하고 자동화까지 연결하는 4단계',
        diagSub: '보안 설정(Cloud OFF) → 체급별 모델 내려받기 → 오프라인 테스트 → 파이썬·n8n API 연결 순으로 진행합니다.',
        svgNodes: [
          { top: '보안 초기 설정', mono: 'OLLAMA_NO_CLOUD=1', title: '1. 클라우드 차단', sub: '저장 경로(D:) 함께 지정', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '모델 설치 · 확인', mono: 'ollama list / LM Studio', title: '2. 로컬 모델 받기', sub: 'cloud 없는 태그만 선택' },
          { top: '네트워크 차단 시험', mono: 'Wi-Fi 끄고 가상 요약', title: '3. 오프라인 검증', sub: '방화벽 기록 병행 점검' },
          { top: '7장 자동화 연결', mono: '127.0.0.1:11434', title: '4. 파이썬 · n8n 연동', sub: '7-8 run_all.py 연결' }
        ],
        cmpTitle: 'LM Studio vs Ollama 핵심 비교',
        cmpHead: ['구분', 'LM Studio', 'Ollama'],
        cmpRows: [
          ['사용 방식', '마우스 클릭 GUI 중심 (로컬 API도 지원)', '터미널 명령어 + 백그라운드 로컬 API'],
          ['실행 엔진', '환경에 따라 `llama.cpp` 또는 `MLX`(Mac)', '내부 추론 엔진 (`llama.cpp` 등)'],
          ['라이선스', '무료(업무용 포함, 2025-07~) · 오픈소스 아님', '오픈소스(MIT) · Cloud 모델만 별도 차단 주의'],
          ['추천 시작', '처음 로컬 AI를 체험하고 모델을 비교할 때', '7장 파이썬·멀티 에이전트·Docker n8n 연동 시']
        ],
        qas: [
          ['Q. LM Studio에서 오프라인으로 답이 나오면 통신이 전혀 없는 건가요?', '<strong>오프라인에서 답이 나오는 것과 평상시 네트워크 통신이 0건인 것은 별개입니다!</strong> 업데이트 확인·모델 검색·외부 검색·원격 MCP·클라우드 모델 기능이 켜져 있을 수 있으므로, 회사 기밀 PC에서는 설정 점검과 함께 승인된 네트워크 기록 점검을 병행하세요.'],
          ['Q. Ollama로 띄운 로컬 서버는 OpenAI 파이썬 코드와 100% 똑같이 호환되나요?', '기본 채팅(`/v1/chat/completions`)은 호환되지만, 세부 파라미터·응답 형식·스트리밍·도구 호출 옵션은 제품과 모델별로 차이가 있습니다. 단순 연동은 위 3번 코드처럼 Ollama 기본 주소(`/api/generate` · `/api/chat`)나 공식 문서를 확인해 쓰세요.']
        ],
        labDesc: '실전 설정·호출 명령어 복사기입니다. ① 보안 설정 → ② 로컬 모델 실행 → ③ 파이썬 API 호출 순으로 복사해 사용해 보세요. 바로 아래에 [개인용·사내용 전체 로컬 AI 도구 선택표]도 함께 정리되어 있습니다.',
        summary: [
          '<strong>LM Studio</strong>는 마우스 클릭 첫 체험(업무용 무료), <strong>Ollama</strong>는 파이썬·자동화·7장 통합 실습 엔진, <strong>Open WebUI·vLLM</strong>은 팀 공용 사내 서버(4-8)로 이어집니다.',
          '기밀 PC에서는 <strong>`OLLAMA_NO_CLOUD=1`</strong>을 설정하고 `cloud` 모델을 쓰지 마세요. 또한 오프라인 응답과 "네트워크 통신 0건"은 별개이므로 보안 검증 시 방화벽 기록을 함께 확인하세요.',
          '기본 컨텍스트는 VRAM별(<strong>24 미만 4k / 24 이상 48 미만 32k / 48 이상 256k</strong>)로 다르며, <strong>Continue(2026-06 종료) · ChatRTX(2026-01 중단)</strong> 같은 구도구는 새로 설치하지 마세요.'
        ],
        refs: [
          { name: 'Ollama 공식 컨텍스트 길이 문서', url: 'https://docs.ollama.com/context-length' },
          { name: 'Ollama FAQ (Cloud 비활성화)', url: 'https://docs.ollama.com/faq' },
          { name: 'LM Studio 업무용 무료 공식 안내', url: 'https://www.lmstudio.ai/blog/free-for-work' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>로컬 AI 실전 작업 선택</span><span style="color:var(--blue);">RECIPE</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(OLLAMA_RECIPES_3_5).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.recipe === k ? 'active' : '') + '" onclick="wikiAct(\'4-5\',\'setRecipe\',\'' + k + '\')">' + wiki.esc(OLLAMA_RECIPES_3_5[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="tip-box"><strong>활용 · 호환 팁:</strong> ' + wiki.esc(cur.tip) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>Ollama 명령어 · 코드 예시</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'4-5\',\'copyCmd\')">코드 복사</button></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(cur.cmd) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="card-panel" style="margin-top:24px;padding:18px 20px;border:1px solid var(--border);border-radius:18px;background:var(--card);">' +
          '<div class="eyebrow" style="margin-bottom:6px;">TOOL SELECTION GUIDE · 로컬 AI 도구 한눈에 고르기</div>' +
          '<h3 style="font-size:18px;font-weight:700;margin-bottom:8px;">왜 Ollama·LM Studio부터 배우나요? (개인용 vs 사내용 전체 비교)</h3>' +
          '<p style="font-size:13.8px;color:var(--text-2);line-height:1.6;margin-bottom:14px;">' +
            '<strong>LM Studio</strong>는 클릭만으로 모델을 내려받고 대화할 수 있어 첫 체험에 가장 쉽고(회사 업무용도 무료), <strong>Ollama</strong>는 파이썬·n8n·Open WebUI와 연결하기 쉬워 7장 자동화의 표준 엔진으로 알맞습니다. 많은 로컬 AI 앱이 속으로는 같은 추론 엔진(<code>llama.cpp</code> 또는 Mac <code>MLX</code>)을 쓰므로 하나를 익히면 다른 도구로 옮겨 가기 쉽습니다. (※ <strong>로컬은 연산 위치</strong>이고, <strong>개인용·사내용은 운영 방식</strong>입니다 — 회사 지급 PC 1대도 사내 보안 정책 관리 대상!)' +
          '</p>' +
          '<div class="tip-box" style="margin-bottom:14px;border-left:3px solid var(--blue);">' +
            '<strong>4단계 고르는 순서:</strong> ① 내 PC에서 혼자 써 볼 것인가 → <strong>LM Studio</strong> · ② 파이썬으로 반복 자동화(7장)할 것인가 → <strong>Ollama</strong> · ③ 팀원 몇 명이 함께 쓸 것인가 → <strong>Ollama + Open WebUI</strong> · ④ 열 명 이상이 동시에 쓸 것인가 → <strong>vLLM + Open WebUI</strong> (전산팀 협업 · 4-8 상세)' +
          '</div>' +
          '<details open style="margin-bottom:12px;">' +
            '<summary style="cursor:pointer;font-weight:700;font-size:14.2px;color:var(--text-1);padding:6px 0;">① 개인용 도구 비교 (내 PC에서 혼자 사용 · 클릭해 접기/펼치기)</summary>' +
            '<div style="overflow-x:auto;margin-top:8px;">' +
              '<table class="cmp-table" style="font-size:13.2px;">' +
                '<thead><tr><th>도구</th><th>이런 분에게 추천</th><th>비용 · 라이선스 (2026-12)</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>LM Studio</td><td>클릭으로 시작 · 첫 오프라인 체험</td><td>무료(업무용 포함), 오픈소스 아님</td></tr>' +
                  '<tr><td>Ollama</td><td>파이썬·7장 통합 실습 자동화 엔진</td><td>무료, 오픈소스(MIT) · Cloud OFF 설정 권장</td></tr>' +
                  '<tr><td>Jan (Jan.ai)</td><td>LM Studio 같은 GUI를 오픈소스로 사용</td><td>무료, 오픈소스(Apache 2.0)</td></tr>' +
                  '<tr><td>AnythingLLM</td><td>내 문서를 넣고 출처와 함께 묻고 답하기(7-3)</td><td>무료, 오픈소스(MIT)</td></tr>' +
                  '<tr><td>llama.cpp</td><td>GGUF 실행·메모리 옵션을 직접 정밀 제어</td><td>무료, 오픈소스(MIT)</td></tr>' +
                  '<tr><td>Magnitude</td><td>GPU·RAM·NVMe SSD 3계층 분산으로 큰 MoE 모델 실행(4-2)</td><td>무료, 오픈소스(Apache 2.0)</td></tr>' +
                  '<tr><td>Rapid-MLX (Mac 전용)</td><td>Apple Silicon Mac에서 <code>--ssd-offload</code>로 대형 MoE 실행</td><td>무료, 오픈소스 (Mac 전용)</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
          '</details>' +
          '<details style="margin-bottom:12px;">' +
            '<summary style="cursor:pointer;font-weight:700;font-size:14.2px;color:var(--text-1);padding:6px 0;">② 사내용 도구 비교 (여러 명이 함께 사용 · 4-8 연결 · 클릭해 펼치기)</summary>' +
            '<div style="overflow-x:auto;margin-top:8px;">' +
              '<table class="cmp-table" style="font-size:13.2px;">' +
                '<thead><tr><th>역할</th><th>도구</th><th>설명 · 도입 포인트</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>직원이 보는 화면</td><td>Open WebUI</td><td>브라우저 접속 · 계정·권한·문서 공유 (자체 라이선스: 상표 제거 제한, 50명 미만 예외)</td></tr>' +
                  '<tr><td>소규모 엔진 (동시 1~3명)</td><td>Ollama</td><td>관리가 쉬워 팀 파일럿 시범 운영에 적합</td></tr>' +
                  '<tr><td>다중 접속 엔진</td><td>vLLM, SGLang</td><td>여러 요청 동시 병렬 처리 · 리눅스 GPU 서버 필요</td></tr>' +
                  '<tr><td>사용량 · 권한 관리</td><td>LiteLLM</td><td>부서별 호출 한도, 모델 라우팅, 감사 로그 기록</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
          '</details>' +
          '<div class="tip-box" style="border-left:3px solid var(--red);">' +
            '<strong>새로 추천하지 않는 종료·정체 도구 (2026-12 기준):</strong> <strong>GPT4All</strong>(2025년 2월 이후 새 버전 없음) · <strong>NVIDIA ChatRTX</strong>(2026년 1월 지원 중단) · <strong>Continue</strong>(2026년 6월 Cursor 인수 후 개발 종료 → 대안은 무료 오픈소스 <code>Cline</code>)' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 4-6: 폐쇄망·사내 보안과 데이터 보호 (P0-21, P0-29, E-16, P2-11, GPT P0-3 마스킹 한계)
  // ===========================================================================
  var DOCS_3_6 = {
    lv1: {
      label: '1급 대외비 · 거래처 단가/배합표 (가상)',
      grade: '1급 대외비 (외부 클라우드 AI 절대 금지)',
      color: 'var(--red)',
      raw: '[가상 대외비 예시]\n고객사: 가상상사 A\n납품 단가: 1,000원(가상)\n배합비: 원료A 60%, 원료B 40%(가상)\n담당자: 홍길동 (010-0000-0000)',
      masked: '[마스킹 참고 — 그래도 1급은 외부 클라우드 금지!]\n고객사: [고객A] / 단가: [금액] / 비율: [원료비율]\n※ 핵심 수치·구조가 문맥으로 역추정될 수 있어 마스킹만으로 기밀 보호가 완벽하지 않습니다.',
      rule: '원칙: 로컬 AI(`OLLAMA_NO_CLOUD=1`) 또는 사내 온프레미스 서버만 허용. 예외 시 반드시 회사 보안팀의 서면 승인을 받으세요.'
    },
    lv2: {
      label: '2급 사내 한정 · 장애 로그/회의 메모 (가상)',
      grade: '2급 사내 한정 (마스킹 + 회사 정책 확인)',
      color: 'var(--amber)',
      raw: '[사내 한정 예시]\n파일명: kiosk_store03.log\n담당자 이메일: staff@example.com\n내용: 09:02:22 ERROR 영수증 출력 실패 (code P-07)',
      masked: '[가명·마스킹 처리 예시]\n파일명: store_log.txt\n담당자: [담당자A]\n내용: 09:02:22 ERROR 영수증 출력 실패 (code P-07)',
      rule: '고유명사·이메일·전화번호·파일명을 가린 뒤, 회사 보안 규정이 허용하는 로컬 AI 또는 승인된 사내 환경에서만 처리하세요.'
    },
    lv3: {
      label: '3급 공개 자료 · 매장 영업시간 안내문 (가상)',
      grade: '3급 공개 가능 (일반 클라우드 AI 활용 가능)',
      color: 'var(--green)',
      raw: '[공개 안내문 예시]\n매장 영업시간: 평일 08:00 ~ 21:00 / 주말 09:00 ~ 20:00\n문의: 매장 공식 안내 페이지 참고',
      masked: '(기밀·개인정보가 없으므로 원문 그대로 번역·다듬기 요청 가능 · 단, 학습 제외 설정 권장)',
      rule: '공개된 매장 안내문·파이썬 문법 질문·가상 연습 데이터는 일반 클라우드 AI를 자유롭게 쓸 수 있습니다. (※ 유료 ISO 규격 원문은 저작권·열람 약관상 3급 공개 자료가 아니므로 주의!)'
    }
  };

  W.registerUnit('4-6', {
    analogy: {
      tag: '4-6 역할 비유 · 회사 문서를 "1급 금고 / 2급 사내 열람 / 3급 공개 안내" 3칸 서류함으로 먼저 분류하기',
      text: '무조건 AI를 막거나 반대로 아무 자료나 클라우드에 올리는 것 모두 위험합니다. 자료를 3등급으로 나누고, 1급은 로컬/사내 서버만 허용하며, 마스킹의 한계와 유료 규격(ISO) 저작권까지 정확히 지키는 것이 실무 보안입니다.'
    },
    videos: [
      { id: 'vVDIoGS5G9I', title: "챗GPT·제미나이 쓸 때 '이것' 모르면 회사 기밀 다 샙니다! (2:13 ~ 6:07)", ch: '커리어인 · 8분' },
      { id: 'Cvt4GZayADQ', title: '클로드 AI 업무 보안의 정석은 이겁니다 | 회사 AI 도입 가이드 (3:16 ~ 6:58)', ch: '시스템빌더 개발곰곰 · 10분' }
    ],
    popups: [
      { step: '1급 · 대외비 원칙 (통일)', title: '로컬 AI 또는 사내 온프레미스 서버만 허용', desc: '거래처 단가, 배합비, 도면, 고객·직원 개인정보는 외부 클라우드 AI에 절대 입력하지 마세요. <strong>1급은 로컬 AI(`OLLAMA_NO_CLOUD=1`) 또는 사내 서버만 허용</strong>되며, 예외는 반드시 회사 보안팀의 서면 승인이 필요합니다.', ex: '일관 기준: 본문 표와 Q&A, 요약 모두 동일한 1급 기준을 적용합니다.' },
      { step: '마스킹의 현실적 한계', title: '마스킹은 "위험 감소"이지 "완벽 보호"가 아니다', desc: '고객명과 전화번호를 `[고객A]`로 가리면 유출 위험을 줄이는 데 도움이 됩니다. 하지만 고유 수치 조합이나 문맥으로 특정 제품·거래처가 역추정될 수 있으므로 <strong>마스킹만 믿고 1급 기밀을 외부 클라우드에 올려서는 안 됩니다.</strong>', ex: '원칙: 마스킹은 2급 자료의 보조 수단이며, 1급은 로컬 처리가 원칙입니다.' },
      { step: '저작권 · 유료 ISO 규격 주의', title: 'ISO 규격 원문은 "공개 자료"가 아니다!', desc: 'ISO·KS 등 유료 표준 규격 문서는 저작권이 보호되며, ISO 온라인 열람 약관은 별도 허가 없는 AI 활용·재가공을 제한합니다. <strong>규격 원문을 AI에 넣기 전 반드시 라이선스와 회사 구매 약관을 확인</strong>하세요.', ex: '주의: 3급(자유 활용) 예시는 매장 영업시간 안내문·가상 연습 자료처럼 권리 문제가 없는 문서만 해당합니다.' },
      { step: '망분리 · 방화벽 검증', title: '설정은 "회사 정책 + 실제 통신 검증"이 전제', desc: 'Ollama 클라우드 차단(`OLLAMA_NO_CLOUD=1`)을 켰더라도 다른 프로그램이나 브라우저 확장이 외부와 통신할 수 있습니다. 사내 폐쇄망 도입은 IT 보안팀의 네트워크 점검을 거쳐야 합니다.', ex: '실무 태도: "보안망 우회"가 아니라 "규정 확인 → IT 승인 → 안전한 로컬 자동화" 순서로 진행하세요.' }
    ],
    tools: [
      mkTool('개인정보 자동 탐지 · 마스킹', 'Microsoft Presidio (오픈소스)', ['보안 전처리', '완전 무료', '윈도우 실행 가능'],
        '문서나 로그에서 이메일, 전화번호, 이름 같은 개인정보 패턴을 로컬 파이썬으로 탐지해 가명 처리합니다. (로컬 실행)',
        '2급 사내 로그·메모에서 개인정보를 일괄 가린 뒤 처리할 때',
        '정규식이나 Presidio로 1차 마스킹한 뒤에도 사람이 눈으로 고유명사 잔존 여부를 한 번 더 확인하세요.',
        '마스킹은 유출 위험을 줄여주지만 문맥 역추정 한계가 있으므로 1급 대외비는 로컬 AI에서만 다루세요.'),
      mkTool('사내 오프라인 로컬 AI 스택', 'Ollama (`OLLAMA_NO_CLOUD=1`) + AnythingLLM', ['1급 기밀 표준', '오픈소스 무료', '윈도우 실행 가능'],
        '외부 AI 서버로 전송하지 않고 내 PC 안에서 문서를 요약·검색할 수 있는 로컬 조합입니다.',
        '1급 대외비 문서를 회사 보안 규정 안에서 로컬 처리할 때',
        '4-5에서 배운 `OLLAMA_NO_CLOUD=1` 설정과 `cloud` 태그 제외 원칙을 반드시 함께 적용하세요.',
        '오프라인 PC라도 분실 방지 암호화(BitLocker)와 화면 잠금, 백업 관리는 필수입니다.'),
      mkTool('유료 · 기업 DLP · AI 보안 게이트웨이', 'Microsoft Purview / Cloudflare Gateway / Prompt Security', ['확장 후보', '기업 보안', '전사 통제'],
        '사내 직원이 웹 AI에 기밀 문서나 개인정보를 붙여넣으려 할 때 자동 감지·차단하고 감사 로그를 남기는 기업 보안 솔루션입니다.',
        '전사 차원에서 Shadow AI(미승인 AI 사용)를 예방하고 안전한 AI 가이드라인을 정착시킬 때',
        '기술 차단과 함께 사내에서 합법적으로 쓸 수 있는 안전한 로컬·승인 AI 대안을 함께 제공해야 실효성이 높습니다.', 'paid')
    ],
    initialState: { doc: 'lv1', showMask: false },
    handlers: {
      setDoc: function (s, wiki, k) { s.doc = k; s.showMask = false; wiki.renderMain(); },
      toggleMask: function (s, wiki) { s.showMask = !s.showMask; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('4-6');
      var cur = DOCS_3_6[s.doc] || DOCS_3_6.lv1;
      return buildUnitPage(u, wiki, {
        headline: 'AI 보안의 첫걸음은 문서를 1·2·3급으로 나누는 것입니다 —<br/>1급은 로컬/사내 서버만, 마스킹만 믿고 기밀을 올리지 마세요.',
        sub: '실무에서 가장 흔한 실수는 "이름만 지우면 안전하겠지" 또는 "ISO 규격은 공개 자료겠지"라는 오해입니다. 3등급 분류 기준과 마스킹·저작권 한계를 명확히 정리합니다.',
        heroRows: [
          { k: '1급 대외비 원칙 (일관 기준)', v: '단가·배합비·도면·고객 개인정보는 <strong>로컬 AI(`OLLAMA_NO_CLOUD=1`) 또는 사내 온프레미스 서버만 허용</strong>합니다. 예외는 회사 보안팀의 서면 승인 시에만 가능합니다.' },
          { k: '마스킹의 한계 정확히 알기', v: '고유명사를 가리면 유출 위험을 줄이지만, 문맥·수치 조합으로 추정될 수 있어 <strong>마스킹만으로 기밀 보호가 완벽하지 않습니다.</strong> 반드시 회사 규정을 확인하세요.' },
          { k: '유료 ISO 규격 · 저작권 주의', v: 'ISO 규격은 저작권이 있는 유료 문서이며 열람 약관상 무단 AI 활용이 제한됩니다. 규격 원문은 반드시 라이선스를 확인한 뒤 다루세요.' }
        ],
        terms: ['로컬', '클라우드', '환경변수', 'HITL'],
        diagTitle: '업무 자료 3등급 분류 및 안전한 AI 투입 절차',
        diagSub: '자료를 AI 창에 붙여넣기 전 10초만 멈춰 등급과 저작권을 확인하면 대형 사고를 막을 수 있습니다.',
        svgNodes: [
          { top: '1급 · 대외비', mono: '단가·배합비·도면·PII', title: '1. 로컬/사내 서버만', sub: '예외 시 보안팀 서면 승인', col: 'var(--red)', soft: 'var(--red-soft)' },
          { top: '2급 · 사내 한정', mono: '로그 · 일반 메모', title: '2. 마스킹 + 규정 확인', sub: '고유명사 제거(한계 인지)', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '3급 · 공개 자료', mono: '안내문 · 가상 연습', title: '3. 클라우드 활용', sub: '유료 ISO 원문은 제외!', col: 'var(--green)', soft: 'var(--green-soft)' },
          { top: '지속 점검', mono: 'OLLAMA_NO_CLOUD=1', title: '4. 실제 통신 검증', sub: 'PC 권한 · 방화벽 관리' }
        ],
        cmpTitle: '업무 자료 3등급 보안 판정표 (가상 예시 기준)',
        cmpHead: ['보안 등급', '해당 자료 예시 (가상)', '허용 AI 환경'],
        cmpRows: [
          ['1급 대외비', '거래처 단가(가상상사 A), 배합비, 도면, 개인정보', '<strong>로컬 AI / 사내 온프레미스 서버만 허용</strong> (예외 시 보안팀 서면 승인)'],
          ['2급 사내 한정', '장애 로그(`kiosk_store03.log`), 일반 회의 메모', '이름·이메일 마스킹 후 회사 정책이 허용하는 환경 사용'],
          ['3급 공개 자료', '매장 영업시간 안내문, 공개 문법, 가상 연습 자료', '일반 클라우드 AI 활용 가능 (학습 제외 권장 · ※ 유료 ISO 원문 제외)']
        ],
        qas: [
          ['Q. 고객 이름과 숫자를 조금 바꿔서 마스킹하면 1급 자료도 개인 ChatGPT에 올려도 되나요?', '<strong>위험합니다!</strong> 마스킹은 유출 위험을 줄여 줄 뿐 완벽한 보호 장치가 아닙니다. 문맥과 고유 수치 구조로 특정 프로젝트가 추정될 수 있으므로 <strong>1급 대외비는 로컬 AI나 사내 서버만 사용</strong>하고, 예외는 회사 보안팀의 서면 승인을 받으세요.'],
          ['Q. 국제 표준인 ISO 규격 PDF는 다들 아는 공개 기준이니 무료 AI에 올려도 되지 않나요?', '<strong>아닙니다!</strong> ISO 규격은 저작권이 있는 유료 판매 문서이며, ISO 온라인 열람 약관(OBP Terms)은 별도 허가 없는 AI 학습·활용을 금지하고 있습니다. 규격 원문은 라이선스와 사내 구매 약관을 먼저 확인하세요.']
        ],
        labDesc: '교육용 보안 등급 판정 연습기입니다(모든 이름·단가·비율은 가상 자료). 3개 등급 문서를 눌러 원문과 마스킹 처리·허용 환경을 비교해 보세요.',
        summary: [
          '<strong>1급 대외비는 로컬 AI(`OLLAMA_NO_CLOUD=1`) 또는 사내 온프레미스 서버만 허용</strong>하며, 예외는 회사 보안팀 서면 승인이 필요합니다.',
          '<strong>마스킹</strong>은 유출 위험을 줄이는 보조 수단일 뿐 문맥 역추정 한계가 있으므로 회사 규정을 우선 확인하세요.',
          '<strong>유료 ISO 규격 원문</strong>은 공개 3급 자료가 아니므로 AI 입력 전 저작권과 열람 약관을 반드시 확인하세요.'
        ],
        refs: [
          { name: 'ISO 온라인 열람 약관 (AI 활용 제한)', url: 'https://www.iso.org/home/store/iso-obp-terms.html' },
          { name: 'Microsoft Presidio (오픈소스 PII 마스킹)', url: 'https://microsoft.github.io/presidio/' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>가상 문서 등급 선택</span><span style="color:var(--blue);">CLASSIFY</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(DOCS_3_6).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.doc === k ? 'active' : '') + '" onclick="wikiAct(\'4-6\',\'setDoc\',\'' + k + '\')">' + wiki.esc(DOCS_3_6[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<label class="ios-toggle-row"><span><strong>가명 · 마스킹 비교 보기</strong></span><input type="checkbox" class="ios-switch" ' + (s.showMask ? 'checked' : '') + ' onchange="wikiAct(\'4-6\',\'toggleMask\')" /></label>' +
              '<div class="tip-box" style="border-left:3px solid ' + cur.color + ';"><strong>허용 기준:</strong> ' + wiki.esc(cur.rule) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>등급 판정 &amp; 문서 미리보기</span><span style="color:' + cur.color + ';">' + wiki.esc(cur.grade) + '</span></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(s.showMask ? cur.masked : cur.raw) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 4-7: OCR과 문서·도면 자동 텍스트화 (E-17 거래명세서/매장 배치도/영수증, GPT P1 역할·한계)
  // ===========================================================================
  var OCR_DOCS_3_7 = {
    invoice: {
      label: '스캔 PDF 거래명세서 (복잡한 표)',
      best: 'PDF 구조 파서(Docling) + 로컬 OCR',
      rawOcr: '품목 단가 수량 합계 아메리카노 원두 1kg 18000 5 90000 우유 1L 2500 20 50000 (※ 줄·칸이 풀려 어느 숫자가 단가인지 뒤섞임)',
      structured: '| 품목 | 단가(원) | 수량 | 합계(원) |\n|---|---|---|---|\n| 아메리카노 원두 1kg | 18,000 | 5 | 90,000 |\n| 우유 1L | 2,500 | 20 | 50,000 |\n※ 추출 후 단가×수량=합계 검산 및 원본 대조 필수!',
      limit: '스캔이 흐리거나 도장이 숫자 위에 찍히면 `0`과 `O`, `1`과 `7`을 오독할 수 있어 반드시 합계 검산과 육안 확인이 필요합니다.'
    },
    layout: {
      label: '매장 배치도 · 공간 평면도 (그림 + 치수)',
      best: '고해상도 확대 크롭 + VLM(시각 이해) + 사람 대조',
      rawOcr: '카운터 3200 테이블 A 테이블 B 출입구 1100 창고 (※ 글자 위치 관계가 사라져 어느 구역 치수인지 알 수 없음)',
      structured: '[구역별 확대 검토 초안]\n- 카운터 전면 길이: 3,200 mm (우측 상단 표기)\n- 출입구 유효 폭: 1,100 mm (하단 중앙)\n- 주의: 작은 주석이나 겹친 치수선은 "육안 확인 필요"로 표시',
      limit: '도면·배치도는 단순 텍스트 추출(OCR)만으로 공간 관계를 알 수 없으며, VLM도 전체 저해상도 1장만 보면 숫자를 자주 틀리므로 구역 확대 + 사람 검수가 필수입니다.'
    },
    receipt: {
      label: '스마트폰으로 찍은 영수증 사진',
      best: '경량 OCR (PaddleOCR / EasyOCR) + 정규식 파싱',
      rawOcr: '가상카페 강남점\n2026-12-01 09:15\n아메리카노 4,500\n딸기라떼 6,500\n합계 11,000원',
      structured: '{\n  "store": "가상카페 강남점",\n  "date": "2026-12-01",\n  "total_krw": 11000\n}',
      limit: '구겨지거나 그림자가 진 영수증은 숫자 누락이 잦으므로 밝은 곳에서 정면 촬영하고 총액 일치 여부를 코드로 검산하세요.'
    }
  };

  W.registerUnit('4-7', {
    analogy: {
      tag: '4-7 역할 비유 · 글자만 받아 적는 속기사(OCR) · 표 구조를 살려 정리하는 편집자(PDF 파서) · 그림 맥락까지 보는 눈(VLM)',
      text: '마우스로 드래그되지 않는 스캔 PDF나 사진은 일반 AI나 RAG에 그냥 넣으면 빈 문서처럼 읽힙니다. 문서 종류에 맞춰 PDF 파서 · OCR · VLM의 역할과 한계를 알고 전처리해야 7-3 사내 문서 검색 품질이 살아납니다.'
    },
    videos: [
      { id: 'NuvwS_VOo28', title: '사내 문서 AI가 PDF 표를 못 읽는 이유 3가지 — 마크다운·OCR·청킹 (1:00 ~ 5:51)', ch: '젊은오빠 | AI 치트키 · 9분' },
      { id: 'W-OYh5Lsi6Y', title: '파이썬으로 PDF 텍스트 원하는대로 뽑아내기', ch: '다비드스튜디오 · 11분' }
    ],
    popups: [
      { step: '도구 1 · PDF 파서', title: '디지털 PDF · 워드 · 표 구조 보존 (Docling · MarkItDown)', desc: '이미지가 아니라 텍스트가 살아 있는 디지털 PDF에서 제목·단락·표(Markdown) 구조를 유지한 채 추출합니다. 표 칸이 무너지지 않아 RAG(7-3) 전처리의 핵심입니다.', ex: '한계: 마우스로 글자가 선택되지 않는 스캔 PDF는 파서 단독으로 읽지 못해 OCR을 함께 켜야 합니다.' },
      { step: '도구 2 · 전통/딥러닝 OCR', title: '이미지 속 글자 추출 (PaddleOCR · Tesseract)', desc: '스캔 PDF나 영수증 사진 속 글자를 문자 데이터로 바꿉니다. 빠르고 가볍지만 복잡한 병합 셀 표나 도면 위치 관계는 흐트러지기 쉽습니다.', ex: '한계: 손글씨, 기울어진 스캔, 도장 겹침, 저해상도 숫자는 오인식이 잦습니다.' },
      { step: '도구 3 · VLM (멀티모달 비전)', title: '표 · 배치도 · 그래프의 문맥 이해', desc: '글자뿐 아니라 그림 속 위치와 표 헤더 관계를 함께 이해합니다. 복잡한 병합 표나 매장 배치도·도면 해석 초안에 강합니다.', ex: '한계: 처리 속도가 느리고, 흐린 숫자를 그럴듯하게 추측(환각)할 수 있으므로 합계 검산과 육안 확인이 필수입니다.' },
      { step: '현장 검산 원칙', title: '추출 결과를 그대로 믿지 말고 합계·원본 대조', desc: 'OCR·파서·VLM 모두 100% 무오류가 아닙니다. 거래명세서는 "단가×수량=합계" 코드 검산을 걸고, 중요 치수·계약 숫자는 원본과 대조해야 합니다.', ex: '7-3 연결: 깨진 표를 그대로 RAG에 넣으면 AI도 틀린 숫자로 답하므로 전처리 품질이 곧 RAG 품질입니다.' }
    ],
    tools: [
      mkTool('표 구조 보존 PDF 파서 1순위', 'Docling (IBM 오픈소스)', ['실무 1순위', '오픈소스 무료', '윈도우 실행 가능'],
        'PDF·DOCX·PPTX·이미지 속 표와 제목 계층을 마크다운(Markdown)으로 깔끔하게 변환하며, 스캔본은 로컬 OCR까지 자동 연동합니다. (로컬 실행)',
        '7-3 RAG 구축 전 사내 매뉴얼·거래명세서 PDF의 표를 깨뜨리지 않고 마크다운으로 바꿀 때',
        '`pip install docling` 설치 후 `docling sample.pdf` 한 줄로 변환된 `.md` 파일의 표가 맞는지 눈으로 확인하세요.',
        '변환된 마크다운 표에서 병합 셀이나 소수점이 틀린 곳이 없는지 샘플 2~3쪽을 꼭 검수하세요.'),
      mkTool('초경량 다중 문서 마크다운 변환', 'MarkItDown (Microsoft 오픈소스)', ['가벼운 변환', '오픈소스 무료', '윈도우 실행 가능'],
        '워드, 엑셀, 파워포인트, HTML, 디지털 PDF를 가볍고 빠르게 마크다운 텍스트로 변환하는 마이크로소프트 도구입니다. (로컬 실행)',
        '스캔본이 아닌 디지털 오피스 문서 여러 개를 빠르게 텍스트·마크다운으로 뽑을 때',
        '`pip install markitdown` 후 `markitdown report.docx > report.md`로 즉시 변환됩니다.',
        '복잡한 스캔 PDF 표는 Docling이, 가벼운 디지털 워드·엑셀 일괄 변환은 MarkItDown이 편리합니다.'),
      mkTool('한국어 로컬 OCR 엔진', 'PaddleOCR / EasyOCR (오픈소스)', ['오프라인 OCR', '오픈소스 무료', '윈도우 실행 가능'],
        '외부 클라우드로 이미지를 보내지 않고 내 PC에서 한국어·영어·숫자가 섞인 스캔 이미지와 영수증을 텍스트로 추출합니다.',
        '기밀이 포함된 스캔 문서나 영수증 사진을 로컬 파이썬 스크립트로 텍스트화할 때',
        '스캔 해상도는 최소 300 DPI 이상, 기울기가 바른 이미지일수록 인식 오류가 크게 줄어듭니다.',
        '추출 후 숫자 열에는 반드시 합계 일치 여부나 범위 검증 코드를 함께 붙여 오독을 걸러내세요.'),
      mkTool('유료 · 고난도 문서·표 파싱 API', 'Upstage Document Parse / LlamaParse / Azure Document Intelligence', ['확장 후보', '페이지당 과금', '외부·전용 클라우드'],
        '다단 레이아웃, 복잡한 병합 셀, 한글·영문 혼용 스캔 문서를 높은 정확도로 HTML/Markdown으로 파싱하는 상용 서비스입니다.',
        '오픈소스 로컬 파서로 깨지는 난이도 높은 대량 문서를 승인된 보안 환경에서 처리할 때',
        '기밀 문서는 외부 API 전송 전 반드시 회사 보안 규정과 전용 클라우드(Azure 등) 계약 여부를 확인하세요.', 'paid')
    ],
    initialState: { doc: 'invoice' },
    handlers: {
      setDoc: function (s, wiki, k) { s.doc = k; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('4-7');
      var cur = OCR_DOCS_3_7[s.doc] || OCR_DOCS_3_7.invoice;
      return buildUnitPage(u, wiki, {
        headline: '스캔 PDF는 AI 눈에는 그냥 "사진 한 장"입니다 —<br/>PDF 파서 · OCR · VLM의 역할과 인식 한계를 구분해 쓰세요.',
        sub: '7-3 문서 검색(RAG)에서 AI가 표 숫자를 틀리는 가장 흔한 원인은 PDF 전처리 실패입니다. 단순 OCR과 구조 보존 파서(Docling), VLM의 차이와 검산 원칙을 익힙니다.',
        heroRows: [
          { k: '3가지 기술의 정확한 역할 분담', v: '<strong>PDF 파서(Docling)</strong> = 디지털 문서·표 구조 보존 · <strong>OCR</strong> = 스캔 이미지에서 글자 추출 · <strong>VLM</strong> = 배치도·복잡한 표의 시각 맥락 이해.' },
          { k: '인식 한계 명시 (무조건 정확하지 않음)', v: '저해상도 스캔, 기울어짐, 도장 겹침, 병합 셀, 작은 치수 숫자는 어떤 도구도 오독할 수 있습니다.' },
          { k: '실무 필수 후처리 = 검산 + 원본 대조', v: '추출한 표 숫자는 코드로 합계 검산(`단가×수량=합계`)을 돌리고, 중요한 치수·금액은 반드시 원본과 눈으로 대조하세요.' }
        ],
        terms: ['OCR', 'VLM', 'RAG', '로컬'],
        diagTitle: '문서 유형에 따라 전처리 도구를 고르고 검산하는 4단계',
        diagSub: '마우스로 글자가 긁히는지 먼저 확인한 뒤, 표 보존 변환과 검산을 거쳐 RAG·AI에 넘깁니다.',
        svgNodes: [
          { top: '1차 문서 판별', mono: '드래그 복사 가능 여부', title: '1. 디지털 vs 스캔', sub: '텍스트 PDF인지 사진인지' },
          { top: '구조 보존 변환', mono: 'Docling / OCR / VLM', title: '2. 알맞은 도구 선택', sub: '표는 Markdown 유지', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '오독 걸러내기', mono: '합계 검산 · 육안 대조', title: '3. 인식 오류 검증', sub: '흐린 숫자·도장 확인' },
          { top: 'AI · RAG 투입', mono: '.md 파일 색인', title: '4. 7-3 RAG 재료 완성', sub: '깨끗한 표로 검색 정확화' }
        ],
        cmpTitle: 'PDF 파서 vs 전통 OCR vs 멀티모달 VLM 역할·한계 비교',
        cmpHead: ['방식', '잘하는 문서', '대표 한계 · 주의점'],
        cmpRows: [
          ['PDF 파서 (Docling 등)', '디지털 PDF, 보고서, 정형 표', '글자 없는 순수 스캔본은 OCR 옵션 병행 필요'],
          ['전통 OCR (PaddleOCR)', '영수증, 단순 스캔 글자 대량 추출', '복잡한 표 줄·칸 구조와 그림 위치 관계가 풀림'],
          ['비전 모델 (VLM)', '매장 배치도, 복잡한 병합 표, 그래프', '속도 느림 · 흐린 숫자를 그럴듯하게 추측(환각) 가능']
        ],
        qas: [
          ['Q. PDF를 마우스로 드래그했는데 글자가 선택되지 않아요. 왜 그런가요?', '스캐너로 종이를 찍어 만든 <strong>이미지(스캔) PDF</strong>이기 때문입니다. 일반 텍스트 추출기나 RAG에 그대로 올리면 빈 문서로 처리되므로 반드시 OCR 기능이 켜진 Docling이나 OCR 도구로 먼저 글자를 뽑아야 합니다.'],
          ['Q. Docling이나 VLM으로 뽑은 표 숫자는 바로 보고서에 써도 되나요?', '<strong>반드시 검산해야 합니다!</strong> 스캔 화질이나 도장·선 겹침에 따라 `8`을 `3`으로, `0`을 `O`로 오인식할 수 있습니다. 합계 행을 파이썬으로 검산하고 핵심 수치는 원본 PDF와 꼭 대조하세요.']
        ],
        labDesc: '교육용 전처리 비교 시뮬레이션입니다(연습용 가상 문서). 거래명세서·매장 배치도·영수증을 눌러 단순 OCR과 구조 보존 추출의 차이 및 인식 한계를 비교해 보세요.',
        summary: [
          '<strong>PDF 파서(표 구조) · OCR(이미지 글자) · VLM(시각 문맥)</strong>은 역할과 한계가 다르므로 문서 형태에 맞춰 선택하세요.',
          '7-3 RAG에 넣기 전 <strong>Docling</strong> 같은 도구로 표를 마크다운으로 살려 두면 검색 품질이 크게 좋아집니다.',
          '모든 추출 기술에는 오독 가능성이 있으므로 <strong>합계 코드 검산과 원본 육안 대조</strong>를 반드시 거치세요.'
        ],
        refs: [
          { name: 'IBM Docling 공식 문서', url: 'https://docling-project.github.io/docling/' },
          { name: 'Microsoft MarkItDown 저장소', url: 'https://github.com/microsoft/markitdown' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>가상 문서 유형 선택</span><span style="color:var(--blue);">DOC TYPE</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(OCR_DOCS_3_7).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.doc === k ? 'active' : '') + '" onclick="wikiAct(\'4-7\',\'setDoc\',\'' + k + '\')">' + wiki.esc(OCR_DOCS_3_7[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="tip-box" style="border-left:3px solid var(--blue);"><strong>추천 조합:</strong> ' + wiki.esc(cur.best) + '</div>' +
              '<div class="tip-box" style="border-left:3px solid var(--amber);"><strong>인식 한계 · 검수 포인트:</strong> ' + wiki.esc(cur.limit) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>단순 OCR vs 구조 보존 추출 비교</span><span style="color:var(--green);">OUTPUT DIFF</span></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre" style="color:#FF9F0A;">[단순 텍스트 OCR만 썼을 때]\n' + wiki.esc(cur.rawOcr) + '</pre>' +
              '<pre class="code-pre" style="color:#30D158;">[구조 보존 파싱 / 확대 VLM 적용]\n' + wiki.esc(cur.structured) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 4-8: 온프레미스 사내 AI 서버 구성 (P1-8 시세 변동, GPT #5 로컬=연산위치/사내용=운영방식, B-1 Open WebUI)
  // ===========================================================================
  var SERVER_TIERS_3_8 = {
    solo: {
      label: '1인 개인 PC · 소규모 시범 (동시 1명)',
      hw: '개인 워크스테이션 (GPU VRAM 16~24GB · RAM 32GB+)',
      stack: 'LM Studio 또는 Ollama (`OLLAMA_NO_CLOUD=1`) + AnythingLLM',
      budget: '참고 예시: 기존 PC 활용 또는 워크스테이션 1대 (※ GPU 시세 변동이 크므로 견적 시점 재확인 필수)',
      ops: '개인 PC라도 회사 지급 장비는 사내 보안 규정 관리 대상! 디스크 암호화, 잠금, 방화벽 기록 점검 필요.'
    },
    team: {
      label: '소팀 공용 파일럿 (5~15명 · 동시 1~3명)',
      hw: '팀 공용 GPU 서버 1대 (VRAM 24~48GB급 · 리눅스 권장)',
      stack: 'Docker + Ollama + Open WebUI + Docling (사내망 IP 전용)',
      budget: '참고 예시: 중형 GPU 워크스테이션/서버 1대 + 전기·UPS·백업 비용 (※ 견적 시점 시세 재확인 및 TCO 산정)',
      ops: 'Open WebUI 관리자 가입 승인, 부서별 문서 폴더 권한, 퇴사자 계정 차단, 정기 백업 담당자 지정 필요.'
    },
    dept: {
      label: '부서·전사 다중 접속 (30명+ · 동시 5명 이상)',
      hw: '서버급 멀티 GPU (VRAM 80GB~160GB+ · 리눅스 + 전산실 랙)',
      stack: 'vLLM 또는 SGLang + Open WebUI + LiteLLM(한도/로그) + 사내 SSO/LDAP',
      budget: '참고 예시: 엔터프라이즈 GPU 서버 + 전산실 냉각·전력·유지보수 인건비(TCO) — 전산팀·보안팀 공동 기획 필수',
      ops: '예상 동시 인원으로 지연·메모리·실패율 부하 시험, 사용자별 문서 접근 차단(ACL), 감사 로그 보존 및 복구 절차 필수.'
    }
  };

  W.registerUnit('4-8', {
    analogy: {
      tag: '4-8 역할 비유 · 내 책상 커피머신(개인 로컬 PC)에서 층별 공용 카페 바(사내 온프레미스 서버)로 확장하기',
      text: '혼자 쓸 때는 개인 PC로 충분하지만, 팀원 10명이 각자 비싼 GPU PC를 살 수는 없습니다. 회사 전산실에 공용 GPU 서버 1대를 두고 브라우저(Open WebUI)로 함께 접속해 쓰는 것이 온프레미스 사내 AI 서버입니다.'
    },
    videos: [
      { id: 'R5yzRFqEGWE', title: 'AI 구독료 월 60만원 내다가, 내 PC에 로컬 LLM 깔았습니다 (2:09 ~ 4:24)', ch: '혼자 굴리는 AI · 8분' },
      { id: 'ULDIMDuDY3A', title: '프라이빗 로컬 AI 구축하기 (2:38 ~ 6:06)', ch: 'SBNURI · 10분' }
    ],
    popups: [
      { step: '핵심 구분 (GPT #5)', title: '로컬(연산 위치) vs 사내용(운영 방식)', desc: '로컬은 "어디서 계산하느냐(내 PC/전산실)"이고, 개인용·사내용은 "어떻게 운영하느냐"의 차이입니다. 회사 지급 PC 1대도 사내 보안 정책과 자산 관리 대상입니다.', ex: '운영 필수 5요소: 로그인 · 문서 권한 상속 · 퇴사자 접근 차단 · 로그 보존 · 업데이트/복구 담당자.' },
      { step: '엔진 분기점 (4-5 연결)', title: '동시 1~3명 Ollama vs 다중 접속 vLLM', desc: '팀 파일럿 소규모(동시 1~3명)는 관리가 쉬운 <strong>Ollama</strong>로 충분하지만, 10명 이상이 동시에 질문하면 대기 줄이 길어지므로 병렬 배치 처리에 강한 <strong>vLLM · SGLang</strong>이 필요합니다.', ex: '부하 검증: 본격 오픈 전 예상 동시 접속 인원으로 지연 시간·메모리·실패율을 반드시 실측 시험하세요.' },
      { step: '보안 경로 전수 점검', title: '외부 검색 · 원격 MCP · 클라우드 모델 · 외부 임베딩 점검', desc: '사내 서버를 띄웠더라도 웹 검색 플러그인, 원격 MCP, `cloud` 모델, 외부 임베딩 API가 켜져 있으면 데이터가 밖으로 나갑니다. <strong>승인된 네트워크 방화벽 기록 점검</strong>으로 실제 통신을 검증하세요.', ex: '주의: `OLLAMA_NO_CLOUD=1`은 Ollama에만 적용되며 다른 컨테이너의 외부 통신까지 막지 않습니다.' },
      { step: '예산 · TCO 현실화', title: 'GPU 시세 변동 재확인 + 전체 운영비(TCO) 비교', desc: 'GPU 가격은 시기와 수급에 따라 변동이 큽니다. 장비 구매가뿐 아니라 <strong>전력·냉각·전산 관리 인건비·백업·유지보수(TCO)</strong>를 포함해 기업용 클라우드 구독과 객관적으로 비교하세요.', ex: '단계적 도입: 처음부터 대형 서버를 사지 말고 1인/소팀 파일럿(7-7)으로 효과를 증명한 뒤 확장하세요.' }
    ],
    tools: [
      mkTool('사내 AI 웹 포털 UI 1위', 'Open WebUI (Docker)', ['사내 구축 1순위', '무료(자체 라이선스)', '윈도우·리눅스'],
        '친숙한 채팅 UI, 관리자 가입 승인, 부서별 Knowledge(RAG) 공유, 모델별 권한 관리를 제공하는 사내 AI 포털 대표 프론트엔드입니다. (※ 상표 표시 제거에 제한이 있는 자체 라이선스 · 50명 미만 예외)',
        '사내 GPU 서버 1대에 부서원 모두가 브라우저로 접속해 쓰는 사내 AI 포털을 구축할 때',
        'Docker Compose 파일로 Open WebUI + Ollama/vLLM을 함께 띄우고 사내 IP 방화벽으로 보호하세요.',
        '관리자 패널에서 "신규 가입 시 관리자 승인 필수"를 켜두어 인가된 부서원만 사용하게 통제하세요.'),
      mkTool('다중 접속 고성능 추론 서버', 'vLLM / SGLang (오픈소스)', ['다중 접속 표준', '오픈소스 무료', '리눅스 GPU'],
        '여러 직원이 동시에 질문을 보내도 PagedAttention과 연속 배치(Continuous Batching)로 GPU를 효율적으로 활용해 응답 지연을 줄여주는 서버용 추론 엔진입니다.',
        '동시 접속자가 5~10명 이상으로 늘어나 Ollama 단일 처리에서 대기 시간이 길어질 때',
        '리눅스 GPU 서버에서 공식 Docker 이미지로 띄우고 OpenAI 호환 API 주소를 Open WebUI에 연결하세요.',
        '오픈 전 예상 동시 인원으로 메모리 한도와 지연 시간을 직접 부하 테스트하세요.'),
      mkTool('사내 AI 게이트웨이 · 사용량 통제', 'LiteLLM Proxy (오픈소스)', ['운영 관리', '오픈소스 무료', '도커'],
        '로컬 vLLM/Ollama와 승인된 기업 클라우드 모델을 하나의 창구로 묶어 부서별 사용 한도, 모델 접근 권한, 감사 로그를 관리합니다.',
        '부서별 호출량 기록과 과다 사용 통제, 모델 교체를 중앙에서 관리하고 싶을 때',
        'Open WebUI와 추론 엔진 사이에 LiteLLM Proxy를 두어 키·권한·로그를 한 곳에서 통제하세요.',
        '외부 클라우드 라우팅이 의도치 않게 섞이지 않도록 기밀 전용 모델 그룹을 엄격히 분리하세요.'),
      mkTool('유료 · 기업 턴키 온프레미스 · 전용 클라우드', 'NVIDIA NIM / Azure OpenAI Private Endpoint / AWS Bedrock VPC', ['확장 후보', '기업 계약', '전담 지원'],
        '사내 GPU 서버를 직접 운영할 전산 인력이 부족할 때, 기업 전용 폐쇄 네트워크(VPC/Private Endpoint)나 공식 기술 지원 컨테이너로 안정성을 확보합니다.',
        '자체 리눅스 GPU 서버 장애 대응 인력이 부족하지만 사내 보안 요건이 엄격할 때',
        '하드웨어 직접 구매(TCO)와 전용 클라우드(VPC) 비용·보안 규정을 IT/보안팀과 함께 비교하세요.', 'paid')
    ],
    initialState: { tier: 'team' },
    handlers: {
      setTier: function (s, wiki, k) { s.tier = k; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('4-8');
      var cur = SERVER_TIERS_3_8[s.tier] || SERVER_TIERS_3_8.team;
      return buildUnitPage(u, wiki, {
        headline: '팀 공용 사내 AI 서버는 "공용 GPU 1대 + 브라우저 포털"로<br/>장비 비용은 모으고 보안과 운영 권한은 한곳에서 통제합니다.',
        sub: '개인 PC 시범(LM Studio·Ollama)에서 부서 공용 서버(Open WebUI · vLLM · LiteLLM)로 확장할 때 반드시 챙겨야 할 운영·보안·예산(TCO) 기준을 정리합니다.',
        heroRows: [
          { k: '로컬(연산 위치) vs 사내용(운영 방식)', v: '회사 지급 PC 1대도 사내 운영 대상입니다. 팀 공용 서버라면 <strong>로그인 · 문서 권한 상속 · 퇴사자 접근 차단 · 로그 보존 · 업데이트/복구 담당자</strong>까지 함께 설계해야 합니다.' },
          { k: '규모별 엔진 분기점 (4-5 도구표 연결)', v: '소규모 파일럿(동시 1~3명)은 <strong>Ollama</strong>로 간편하게 시작하고, 동시 접속이 많아지면 병렬 처리 엔진인 <strong>vLLM · SGLang</strong>으로 확장합니다. (전체 개인용/사내용 비교표는 4-5 참고)' },
          { k: '보안 검증 & 총운영비(TCO) 주의', v: '외부 검색·원격 MCP·클라우드 모델·외부 임베딩을 각각 점검하고 승인된 네트워크 기록을 확인하세요. 또한 GPU 시세 변동이 크므로 <strong>견적 시점 재확인 + 전력·관리비(TCO)</strong> 전체를 비교해야 합니다.' }
        ],
        terms: ['로컬', '도커', '추론 엔진', 'VRAM'],
        diagTitle: '개인 로컬 PC에서 사내 공용 AI 서버로 진화하는 4단계 아키텍처',
        diagSub: '사내망 방화벽 안에서 직원 브라우저 → 포털(Open WebUI) → 게이트웨이 → GPU 추론 엔진으로 이어집니다.',
        svgNodes: [
          { top: '사내망 접속', mono: '직원 브라우저 (HTTPS)', title: '1. 사내 SSO · 로그인', sub: '퇴사자 차단 · IP 제한' },
          { top: '공용 웹 포털', mono: 'Open WebUI (Docker)', title: '2. 채팅 · RAG 포털', sub: '부서별 문서 권한 분리', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '통제 · 감사', mono: 'LiteLLM · 방화벽 점검', title: '3. 외부 통신 차단', sub: '로그 보존 · 한도 관리' },
          { top: 'GPU 추론 서버', mono: 'Ollama → vLLM/SGLang', title: '4. 병렬 GPU 엔진', sub: '동시 접속 부하 검증' }
        ],
        cmpTitle: '규모별 사내 온프레미스 서버 스택 비교 (2026-12 기준 · 시세는 견적 시점 재확인)',
        cmpHead: ['규모', '권장 추론 엔진 · UI', '핵심 운영 체크포인트'],
        cmpRows: [
          ['개인 PC (1인)', 'LM Studio / Ollama + AnythingLLM', '`OLLAMA_NO_CLOUD=1`, PC 디스크 암호화·접근 잠금'],
          ['소팀 (동시 1~3명)', 'Ollama + Open WebUI (Docker)', '사내망 IP 제한, 관리자 가입 승인, 정기 백업'],
          ['부서/전사 (다중 접속)', 'vLLM/SGLang + Open WebUI + LiteLLM', '동시 부하 시험, 문서 권한(ACL), 전산팀 운영·복구 체계']
        ],
        qas: [
          ['Q. 서버 견적과 GPU 예산은 어느 정도로 잡으면 되나요?', '<strong>GPU 가격은 시세 변동이 매우 크므로 반드시 견적 시점에 최신 단가를 재확인하세요(2026-12 기준 고정가 표기 지양).</strong> 또한 하드웨어 구매비뿐 아니라 전기료·냉각·백업·유지보수 인건비를 포함한 <strong>총운영비(TCO)</strong>로 기업용 클라우드 비용과 비교해야 정확합니다.'],
          ['Q. 사내 서버에 올리면 외부 통신이 정말 한 건도 안 나가나요?', '자동으로 보장되지 않습니다! 포털 내부의 <strong>웹 검색 기능, 원격 MCP, Ollama `cloud` 모델, 외부 임베딩 API</strong>가 켜져 있으면 데이터가 외부로 나갈 수 있습니다. 반드시 사내 방화벽 아웃바운드 차단과 승인된 네트워크 기록 점검으로 검증하세요.']
        ],
        labDesc: '교육용 사내 서버 규모별 아키텍처 설계 가이드입니다. 예상 사용 인원 규모를 눌러 하드웨어 방향, 권장 소프트웨어 스택, 필수 운영·보안 항목을 확인하세요.',
        summary: [
          '<strong>로컬</strong>은 연산 위치이고 <strong>사내용</strong>은 운영 방식입니다 — 로그인·권한·퇴사자 차단·로그·복구 담당자까지 함께 설계하세요.',
          '소규모 파일럿은 <strong>Ollama + Open WebUI</strong>로 시작하고, 동시 접속이 늘면 <strong>vLLM / SGLang + LiteLLM</strong>으로 확장합니다.',
          '예산은 GPU 시세 변동을 반영해 <strong>견적 시점 재확인 + TCO 전체</strong>로 산정하고, 외부 통신 차단은 <strong>네트워크 기록으로 실측 검증</strong>하세요.'
        ],
        refs: [
          { name: 'vLLM 공식 문서', url: 'https://docs.vllm.ai/en/latest/' },
          { name: 'Open WebUI 공식 문서', url: 'https://docs.openwebui.com/' },
          { name: 'LiteLLM Proxy 공식 문서', url: 'https://docs.litellm.ai/' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>사내 도입 규모 선택</span><span style="color:var(--blue);">SCALE</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(SERVER_TIERS_3_8).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.tier === k ? 'active' : '') + '" onclick="wikiAct(\'4-8\',\'setTier\',\'' + k + '\')">' + wiki.esc(SERVER_TIERS_3_8[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="tip-box"><strong>예산 · TCO 참고:</strong> ' + wiki.esc(cur.budget) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>권장 사내 서버 아키텍처 &amp; 운영 체크</span><span style="color:var(--green);">BLUEPRINT</span></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">[하드웨어 방향]\n' + wiki.esc(cur.hw) + '\n\n[권장 소프트웨어 스택]\n' + wiki.esc(cur.stack) + '</pre>' +
              '<div class="tip-box" style="border-left:3px solid var(--amber);"><strong>필수 운영 · 보안 관리:</strong> ' + wiki.esc(cur.ops) + '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });
})(window.WIKI);