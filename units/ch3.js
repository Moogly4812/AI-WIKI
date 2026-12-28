/**
 * 나만의 IT·AI 백과사전 — CHAPTER 03 모듈 (units/ch3.js)
 * 포함 단원: 3-1 ~ 3-8 (로컬 AI·보안·하드웨어 전체 8개 단원)
 * 2회차 검수 반영(2026-12 기준): P0-12, P0-21, P0-29, E-15~E-17, E-33, P1-1~P1-8, P2-11, 보안·출처·과장 표현 정정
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
        '<div class="eyebrow">INTERACTIVE LAB · 교육용 시뮬레이션</div>' +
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
  // UNIT 3-1: 클라우드 AI vs 로컬 AI 비교
  // ===========================================================================
  function diagnose3_1(s) {
    if (s.airgap || (s.secret && !s.topIQ)) {
      return {
        pick: '로컬 AI (Ollama · LM Studio · 사내 GPU)',
        color: 'var(--green)',
        stack: '내 GPU VRAM 체급(8GB/16GB/24GB급) 오픈웨이트 모델 + 로컬 RAG(AnythingLLM)',
        reason: '대외비 자료나 폐쇄망 조건이 걸려 있으므로 외부 AI 서버로 데이터를 보내지 않는 로컬 AI가 적합합니다. API 종량 요금은 없지만 초기 PC/GPU 비용과 PC 자체 보안(권한·악성코드·클라우드 모델 비활성화)은 따로 관리해야 합니다.'
      };
    }
    if (s.secret && s.topIQ) {
      return {
        pick: '하이브리드 (1급 기밀은 로컬 + 비기밀/승인 건만 기업 보안 클라우드)',
        color: 'var(--amber)',
        stack: '기밀 요약·분류는 로컬 AI / 고난도 추론은 보안팀 승인을 거친 기업용 클라우드(ZDR 계약)',
        reason: '최상위 추론 성능과 기밀 보호가 동시에 필요할 때는 회사 보안 규정을 확인해 1급 자료는 로컬·사내 서버에 두고, 일반화된 기술 질문이나 승인된 기업 환경에서만 클라우드를 병행합니다.'
      };
    }
    if (s.bulkFree) {
      return {
        pick: '로컬 AI (대량 반복 처리 시 API 비용 절감 유리)',
        color: 'var(--green)',
        stack: 'Ollama 로컬 API(클라우드 비활성화) + Python 일괄 처리 스크립트',
        reason: '수천 건의 로그 분류·요약을 매일 반복하면 클라우드 API 종량 요금이 빠르게 쌓입니다. 기존 GPU PC에서 로컬 AI를 돌리면 API 호출비가 들지 않아(전기료·장비 감가 별도) 반복 작업에 유리합니다.'
      };
    }
    return {
      pick: '클라우드 AI (Gemini · Claude · ChatGPT)',
      color: 'var(--blue)',
      stack: '사내 기밀이 없는 일반 코딩·기획·리서치는 최신 상용 클라우드 LLM 활용',
      reason: '사내 기밀이 포함되지 않은 일반 학습·개발·기획에서는 고가 GPU를 사지 않고도 최신 대형 클라우드 AI의 높은 추론 품질을 바로 활용할 수 있습니다.'
    };
  }

  W.registerUnit('3-1', {
    analogy: {
      tag: '3-1 역할 비유 · 외부 호텔 셰프(클라우드 AI) vs 내 집 주방 요리사(로컬 AI)',
      text: '외부 호텔 셰프(클라우드 AI)는 최고 수준의 요리를 바로 내오지만 재료를 밖으로 보내야 하고 주문마다 비용을 냅니다. 내 집 요리사(로컬 AI)는 주방 크기(PC 사양) 제한은 있지만 재료를 외부 서버로 보내지 않고 직접 조리합니다.'
    },
    videos: [
      { id: 'lnuHqoM9c_0', title: '로컬 LLM 이 도대체 뭔데- 세상에서 가장 쉬운 방법으로 설명드리겠습니다', ch: '허수아비 · 15분' },
      { id: 'KalfC-2x-CQ', title: '로컬 LLM 구축해볼까 고민하고 계세요? 안 하시는 게 웬만하면 좋습니다', ch: 'ZeroCho TV · 2분' }
    ],
    popups: [
      { step: '외부 대형 센터', title: '클라우드 AI (Gemini · Claude · GPT)', desc: '대형 데이터센터 GPU에서 돌아가는 초대형 모델을 인터넷으로 빌려 씁니다. 추론 품질이 높고 PC 사양을 타지 않지만 내 입력이 외부 서버를 거칩니다.', ex: '요리 비유: 외부 전문 주방에 재료를 보내 요리를 받아먹는 방식입니다. 대외비 자료를 보낼 때는 보안 규정과 계약 조건을 확인해야 합니다.' },
      { step: '내 책상 PC 내부', title: '로컬 AI (Ollama · LM Studio)', desc: '오픈웨이트 모델 파일을 내 PC 저장장치에 내려받아 내 GPU·CPU로 직접 실행합니다. 외부 AI 서버로 데이터를 보내지 않으며 인터넷을 끊고도 동작합니다.', ex: '보안 주의: 외부 전송을 막아 주지만 로컬 AI라고 보안이 자동으로 완벽해지지는 않습니다. PC 분실, 악성코드, 공용 PC 접근 권한, Ollama 클라우드 모델 설정은 별도로 관리해야 합니다.' },
      { step: '비용 구조 구분', title: 'API 종량 비용 vs 전체 운영비(TCO)', desc: '클라우드는 월 구독료나 토큰당 비용을 냅니다. 로컬은 API 호출비는 0원이지만, GPU 구매비(감가상각)·전기료·설치 및 유지보수 시간까지 포함한 전체 운영비로 비교해야 정확합니다.', ex: '경제 비유: 택시(클라우드)는 가끔 탈 때 싸고, 자가용(로컬)은 차값·유지비가 들지만 매일 많이 탈수록 유리해집니다.' },
      { step: '기업 보안 3개념', title: '학습 제외 · 데이터 보존 · ZDR 구분', desc: '클라우드 약관의 ① 모델 학습 제외(Opt-out) ② 일정 기간 로그 보관(Retention, 예: 30일 오남용 감시) ③ 즉시 삭제(ZDR, Zero Data Retention)는 서로 다른 개념이므로 계약서를 꼭 구분해 읽어야 합니다.', ex: '현업 원칙: "학습 제외"만 켰다고 서버 로그에 아예 안 남는 것은 아닙니다. 1급 기밀은 로컬·사내 서버가 안전합니다.' }
    ],
    tools: [
      mkTool('로컬 AI 원클릭 채팅 앱', 'LM Studio', ['입문 1순위', '무료(개인·업무 확인)', '윈도우 실행 가능'],
        '터미널 명령어 없이 윈도우 설치 파일 하나로 모델을 검색·다운로드하고 대화하며, 내 PC VRAM 체급에 맞는지도 미리 안내해 줍니다. (오프라인 실행 지원)',
        '검은 화면 명령어 없이 오늘 당장 내 윈도우 PC에서 로컬 AI의 속도와 품질을 처음 체험해 보고 싶을 때',
        'lmstudio.ai 설치 후 검색창에서 내 VRAM 체급(8GB급/16GB급)에 맞는 최신 모델을 내려받아 대화를 시작해 보세요.',
        '모델 다운로드가 끝난 뒤 Wi-Fi를 잠시 끄고 질문해 보면 외부 서버 연결 없이 내 PC에서 답하는 원리가 체감됩니다.'),
      mkTool('자동화 · 개발용 로컬 AI 엔진', 'Ollama', ['실무 표준', '오픈소스 무료', '윈도우 실행 가능'],
        '명령 한 줄로 모델을 실행하고 로컬 API 서버(`localhost:11434`)를 띄워 Python, n8n, Open WebUI, AnythingLLM과 연결합니다. (로컬 전용 설정 확인 필수)',
        '단순 채팅을 넘어 사내 자동화(n8n), 로컬 RAG, 파이썬 반복 분류에 로컬 AI를 연결할 때',
        'ollama.com 설치 후 기밀 PC에서는 설정에서 Cloud 기능을 끄거나 환경변수 `OLLAMA_NO_CLOUD=1`을 먼저 지정하세요.',
        '이름에 `cloud`가 붙은 모델은 외부 서버에서 실행되므로 기밀 자료를 다룰 때는 반드시 로컬 다운로드 모델만 사용하세요.'),
      mkTool('로컬 AI + 내 문서 검색', 'AnythingLLM / Open WebUI', ['보안 추천', '오픈소스 무료', '윈도우 실행 가능'],
        'Ollama 위에 웹/데스크톱 채팅 화면과 PDF·텍스트 로컬 RAG 검색 기능을 얹어, 외부 AI 서버 전송 없이 내 문서를 검색·요약할 수 있습니다.',
        '로컬 AI에 매장 운영 안내문이나 사내 매뉴얼 PDF를 연결해 나만의 오프라인 문서 비서로 쓰고 싶을 때',
        '개인 PC는 설치형 AnythingLLM이 간편하고, 팀원과 사내망에서 공유할 서버는 Docker 기반 Open WebUI가 많이 쓰입니다.',
        '소형 로컬 모델은 일반 상식이 클라우드보다 약할 수 있지만, 문서를 검색해 펼쳐 주고(RAG) 요약시키면 실무 활용도가 크게 올라갑니다.'),
      mkTool('클라우드 무료 3대 AI', 'Gemini / Claude / ChatGPT (무료 플랜)', ['클라우드 입문', '무료 플랜', '외부 통신'],
        '기밀이 없는 일반 코딩, 번역, 연습용 가상 데이터 분석에서 PC 사양과 무관하게 높은 성능을 무료로 써볼 수 있는 클라우드 서비스입니다.',
        '사내 기밀이 전혀 없는 일반 학습, 공개 파이썬 문법, 가상 연습 자료로 실습할 때',
        '개인 계정 설정에서 "모델 학습에 대화 사용" 옵션을 먼저 끄고, 실제 회사 기밀 문서는 올리지 마세요.',
        '학습 제외를 꺼도 서비스 운영·보안을 위한 임시 데이터 보존 정책(Retention)이 존재할 수 있음을 기억하세요.'),
      mkTool('인기 유료 · 기업 보안 클라우드 AI', 'ChatGPT Enterprise · Claude Enterprise · Azure OpenAI · Vertex AI', ['인기 유료 TOP', '기업 계약', '외부 통신'],
        '모델 학습 제외, 데이터 보존 기간 통제(또는 ZDR 계약), 사내 SSO 인증과 감사 로그를 기업 계약(DPA)으로 제공하는 상용 클라우드 AI입니다.',
        '로컬 AI로 부족한 고난도 추론이 필요하면서 회사 보안팀의 공식 심의를 통과한 클라우드 AI를 도입할 때',
        '개인 Plus/Pro 계정이 아니라 반드시 회사 법무·보안팀이 검토한 기업용 약관(학습 제외·보존 정책·ZDR 여부)으로 도입하세요.', 'paid'),
      mkTool('인기 유료 · 로컬 AI용 GPU 워크스테이션', 'NVIDIA RTX 24~32GB급 · Apple Mac Studio', ['인기 유료 TOP', '장비 투자', '일시불'],
        '초기 장비 투자로 24GB급 이상 VRAM 또는 대용량 통합 메모리를 확보해 중·대형 오픈웨이트 모델을 사내 로컬 환경에서 직접 운영합니다. (2026-12 기준 시세 변동 큼)',
        '부서에서 매일 기밀 문서를 반복 처리해 로컬 서버를 직접 보유하는 편이 장기 운영비·보안 면에서 유리할 때',
        '3-2 단원에서 우리 팀 모델 체급과 동시 접속 인원을 먼저 계산한 뒤 장비 견적을 비교하세요.', 'paid')
    ],
    initialState: { secret: true, airgap: false, topIQ: false, bulkFree: true },
    handlers: {
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('3-1');
      var res = diagnose3_1(s);
      return buildUnitPage(u, wiki, {
        headline: '클라우드 AI는 "고성능 외부 전문가",<br/>로컬 AI는 "외부 서버 전송 없는 내 PC 전용 비서"입니다.',
        sub: '실제 업무 자료를 AI에 넣기 전 반드시 이해해야 할 선택 기준입니다. 보안(외부 전송 여부와 PC 관리), 추론 품질, 그리고 API 비용과 전체 운영비(TCO)의 차이를 객관적으로 비교합니다.',
        heroRows: [
          { k: '클라우드 AI 특징과 약관 구분', v: '고성능 모델을 바로 쓰지만 외부 서버를 거칩니다. 약관의 <strong>학습 제외 · 로그 보존(Retention) · 즉시 삭제(ZDR)</strong>는 서로 다른 개념이므로 구분해 확인해야 합니다.' },
          { k: '로컬 AI 특징과 보안 한계', v: '외부 AI 서버로 데이터를 보내지 않으며 오프라인 실행이 가능합니다. 다만 PC 분실·악성코드·접근 권한과 <strong>Ollama 클라우드 모델 비활성화(`OLLAMA_NO_CLOUD=1`)</strong>는 직접 관리해야 합니다.' },
          { k: 'API 비용 vs 전체 운영비(TCO)', v: '로컬 AI는 API 호출비가 0원이지만 GPU 구매비·전기료·유지보수 시간이 듭니다. 사용량과 기밀 등급에 따라 이원화해 쓰는 것이 현실적입니다.' }
        ],
        terms: ['로컬', '클라우드', 'LLM', 'VRAM', '도커'],
        diagTitle: '클라우드 AI와 로컬 AI의 데이터 이동 경로 비교',
        diagSub: '내 입력과 문서가 회사 네트워크 밖으로 나가는지, 내 PC 내부에서 처리되는지가 가장 큰 갈림길입니다.',
        svgNodes: [
          { top: '입력 자료 점검', mono: '기밀 등급 · 가상 여부', title: '1. 데이터 분류', sub: '기밀·공개 여부 먼저 확인' },
          { top: '로컬 처리 경로', mono: 'localhost:11434', title: '2. 로컬 AI 실행', sub: '외부 AI 서버 미전송', col: 'var(--green)', soft: 'var(--green-soft)' },
          { top: '외부 전송 경로', mono: 'HTTPS · Cloud API', title: '3. 클라우드 실행', sub: '대형 모델 · 약관 확인 필수', col: 'var(--blue)', soft: 'var(--blue-soft)' },
          { top: '이원화 운영', mono: 'Hybrid Strategy', title: '4. 목적별 분업', sub: '보안·품질·운영비 균형' }
        ],
        cmpTitle: '클라우드 AI vs 로컬 AI 항목별 정면 비교',
        cmpHead: ['비교 항목', '클라우드 AI', '로컬 AI (내 PC · 사내 서버)'],
        cmpRows: [
          ['외부 서버 전송', '외부 서버로 전송 (학습 제외·보존·ZDR 확인)', '외부 AI 서버로 전송 안 함 (단, PC 보안·클라우드 모드 별도 관리)'],
          ['추론 품질', '최상위 (초대형 프론티어 모델)', 'PC VRAM 체급(8GB/16GB/24GB급)에 비례 · 요약·RAG에 실용적'],
          ['비용 구조', '월 구독료 또는 토큰 종량제', 'API 호출비 0원 (초기 GPU 구매비·전기료·관리비 별도)'],
          ['하드웨어 요구', '저사양 사무용 노트북·스마트폰도 가능', 'NVIDIA GPU(VRAM 8~24GB+) 또는 통합 메모리 Mac 권장']
        ],
        qas: [
          ['Q. 로컬 AI를 깔면 보안이 자동으로 완벽하게 보장되나요?', '<strong>아닙니다!</strong> 로컬 AI는 "외부 AI 회사 서버로 데이터가 넘어가는 위험"을 없애줄 뿐입니다. 공용 PC 접근 권한, 악성코드, 백업 유출, 그리고 <strong>Ollama의 `cloud` 모델 오사용</strong> 같은 위험은 별도로 통제해야 합니다.'],
          ['Q. 클라우드 설정에서 "모델 학습 제외"를 끄면 서버에 내 자료가 전혀 안 남나요?', '<strong>서로 다른 개념입니다!</strong> ① <strong>학습 제외(Opt-out)</strong>는 재학습만 안 한다는 뜻이고, ② <strong>데이터 보존(Retention)</strong> 정책에 따라 오남용 감시용으로 일정 기간(예: 30일) 서버 로그에 남을 수 있습니다. 로그까지 남기지 않으려면 ③ <strong>ZDR(Zero Data Retention)</strong> 계약이 별도로 필요합니다.']
        ],
        labDesc: '교육용 시뮬레이션입니다. 업무 조건 스위치 4개를 조합해 보안·추론 품질·비용 관점에서 어떤 실행 방식이 적합한지 비교해 보세요.',
        summary: [
          '<strong>로컬 AI</strong>는 외부 AI 서버로 데이터를 보내지 않지만, PC 자체 보안과 <strong>`OLLAMA_NO_CLOUD=1`</strong> 설정을 함께 챙겨야 안전합니다.',
          '클라우드 약관은 <strong>학습 제외(Opt-out) · 데이터 보존(Retention) · 즉시 삭제(ZDR)</strong> 3가지를 구분해 확인하세요.',
          '로컬 AI는 API 호출비가 0원이나 장비·전기·관리비(TCO)가 드므로, <strong>기밀/반복=로컬, 비기밀 고난도=클라우드</strong> 이원화가 실용적입니다.'
        ],
        refs: [
          { name: 'Ollama FAQ (클라우드 비활성화)', url: 'https://docs.ollama.com/faq' },
          { name: 'LM Studio 공식 문서', url: 'https://lmstudio.ai/docs' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>업무 조건 선택</span><span style="color:var(--blue);">CRITERIA</span></div>' +
            '<div class="lab-body">' +
              '<label class="ios-toggle-row"><span><strong>사내 대외비 · 고객·단가 자료</strong> 포함</span><input type="checkbox" class="ios-switch" ' + (s.secret ? 'checked' : '') + ' onchange="wikiAct(\'3-1\',\'toggle\',\'secret\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>인터넷 차단(폐쇄망)</strong> 환경에서 실행 필수</span><input type="checkbox" class="ios-switch" ' + (s.airgap ? 'checked' : '') + ' onchange="wikiAct(\'3-1\',\'toggle\',\'airgap\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>최상위급 복합 추론 · 대형 코딩</strong> 품질 필수</span><input type="checkbox" class="ios-switch" ' + (s.topIQ ? 'checked' : '') + ' onchange="wikiAct(\'3-1\',\'toggle\',\'topIQ\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>매일 수천 건 대량 반복 처리</strong> (API 과금 부담)</span><input type="checkbox" class="ios-switch" ' + (s.bulkFree ? 'checked' : '') + ' onchange="wikiAct(\'3-1\',\'toggle\',\'bulkFree\')" /></label>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>권장 AI 운영 전략 (참고 진단)</span><span style="color:' + res.color + ';">RESULT</span></div>' +
            '<div class="lab-body">' +
              '<div style="padding:16px;border-radius:14px;background:var(--card-2);border-left:4px solid ' + res.color + ';">' +
                '<div style="font-size:12px;font-weight:700;color:' + res.color + ';margin-bottom:4px;">추천 방식</div>' +
                '<div style="font-size:17.5px;font-weight:700;color:var(--text-1);">' + wiki.esc(res.pick) + '</div>' +
              '</div>' +
              '<pre class="code-pre">권장 구성:\n' + wiki.esc(res.stack) + '</pre>' +
              '<div class="tip-box"><strong>진단 근거:</strong> ' + wiki.esc(res.reason) + '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 3-2: GPU·VRAM과 AI 실행 속도 (P1-5, P1-6 반영: 3-4와 숫자 통일, KV Cache·런타임 구분, 속도 단정 제거)
  // ===========================================================================
  // Q4_K_M 기준 모델 가중치(Weights) 크기를 3-4 단원(B * 0.62)과 완전히 일치시킴
  var MODELS_3_2 = {
    '8B': { label: '8B급 (경량 실무)', weightsGb: 5.0, kvGb: 1.0, runtimeGb: 0.8 },
    '14B': { label: '14B급 (중급 균형)', weightsGb: 8.7, kvGb: 1.4, runtimeGb: 0.9 },
    '32B': { label: '32B급 (고성능 추론)', weightsGb: 19.8, kvGb: 2.0, runtimeGb: 1.0 },
    '70B': { label: '70B급 (서버급 대형)', weightsGb: 43.4, kvGb: 3.0, runtimeGb: 1.2 }
  };

  function calcVram3_2(vram, mKey) {
    var m = MODELS_3_2[mKey] || MODELS_3_2['8B'];
    var totalNeed = Math.round((m.weightsGb + m.kvGb + m.runtimeGb) * 10) / 10;
    if (vram >= totalNeed) {
      var margin = Math.round((vram - totalNeed) * 10) / 10;
      return {
        status: 'GPU 전체 적재 가능 (여유 ' + margin + ' GB)',
        color: 'var(--green)',
        speedGrade: '빠름 (GPU 메모리 대역폭에 비례 — 읽기 속도 이상 기대)',
        detail: '모델 가중치(' + m.weightsGb + ' GB) + KV 캐시(' + m.kvGb + ' GB) + 런타임(' + m.runtimeGb + ' GB) = 총 ' + totalNeed + ' GB가 VRAM(' + vram + ' GB) 안에 들어갑니다. 단, 같은 VRAM이라도 카드별 메모리 대역폭과 컨텍스트 길이에 따라 실제 초당 토큰 속도는 크게 달라집니다.'
      };
    }
    if (vram >= m.weightsGb * 0.55) {
      return {
        status: '부분 GPU + 시스템 RAM 오프로드 (체감 속도 저하)',
        color: 'var(--amber)',
        speedGrade: '느림 (CPU·메인 RAM 대역폭 병목 발생)',
        detail: '총 필요 메모리(' + totalNeed + ' GB)가 VRAM(' + vram + ' GB)보다 ' + Math.round((totalNeed - vram) * 10) / 10 + ' GB 많아 일부 계층이 느린 시스템 RAM으로 밀립니다. 한 단계 작은 체급 모델을 선택하거나 컨텍스트 길이를 줄이면 훨씬 쾌적해집니다.'
      };
    }
    return {
      status: 'VRAM 대폭 부족 · 실행 곤란(CPU 의존 또는 OOM)',
      color: 'var(--red)',
      speedGrade: '매우 느림 또는 메모리 부족 오류 가능',
      detail: '요구 메모리(' + totalNeed + ' GB)가 VRAM(' + vram + ' GB)을 크게 초과합니다. 작은 체급 모델로 낮추거나 다중 GPU·대용량 통합 메모리(Mac 등) 장비가 필요합니다.'
    };
  }

  W.registerUnit('3-2', {
    analogy: {
      tag: '3-2 역할 비유 · 천재 교수 1명(CPU) vs 계산원 수천 명(GPU)과 전용 작업대(VRAM)',
      text: 'CPU는 복잡한 작업을 순서대로 처리하는 교수 1명이고, GPU는 단순 행렬 곱셈을 동시에 처리하는 계산원 수천 명입니다. 계산원들이 책을 펼쳐 두는 초고속 작업대가 VRAM이며, 모델 가중치와 대화 기억(KV 캐시)이 이 작업대에 다 올라가야 제 속도가 납니다.'
    },
    videos: [
      { id: 'dcD-5y9cIrY', title: '로컬 LLM, 내 컴퓨터에서 돌아갈까? 개념 쉽게 쏙쏙', ch: 'tilnote · 7분' },
      { id: 'R731a4VVqR0', title: 'GPU 성능을 최대로 활용하는 llama.cpp 완전 가이드 | 설치·KV캐시 양자화·멀티GPU 최적화', ch: '소울시커 · 39분' }
    ],
    popups: [
      { step: '순차 처리 두뇌', title: 'CPU & 시스템 RAM', desc: '운영체제·엑셀·브라우저처럼 복잡한 분기 작업을 처리하는 만능 두뇌입니다. 하지만 AI 추론에 필요한 메모리 대역폭(전송 속도)이 GPU VRAM보다 훨씬 좁습니다.', ex: '교수 비유: 똑똑한 교수 1명이 방대한 행렬 계산을 한 줄씩 푸는 모습입니다.' },
      { step: '병렬 계산 군단', title: 'GPU (그래픽카드 · 병렬 연산 칩)', desc: '수천 개 코어가 행렬 곱셈을 동시에 처리하며, 초고속 전용 메모리(VRAM)와 넓은 통로(대역폭)를 갖춰 로컬 AI 실행의 핵심이 됩니다.', ex: '속도 핵심: VRAM "용량"은 모델이 들어갈지 결정하고, VRAM "메모리 대역폭(GB/s)"이 실제 글자 생성 속도를 좌우합니다.' },
      { step: 'VRAM 3대 점유 요소', title: '모델 가중치 + KV Cache + 런타임', desc: 'VRAM을 먹는 것은 모델 파일 크기(가중치)만이 아닙니다. 대화가 길어질수록 커지는 <strong>KV Cache(컨텍스트 기억)</strong>와 실행 엔진·OS 화면용 <strong>런타임 메모리</strong> 여유를 함께 더해야 합니다.', ex: '계산 공식: 필요 VRAM ≈ 실제 모델 파일 크기 + KV Cache(컨텍스트에 비례) + 런타임 여유(1~2GB).' },
      { step: '실측 확인 방법', title: 'VRAM 용량만으로 속도를 단정할 수 없음', desc: '같은 12GB VRAM이라도 구형·보급형 카드와 상위 카드는 메모리 대역폭이 2~3배 차이 납니다. 반드시 `ollama ps`와 직접 질문으로 내 PC 실측 속도를 확인하세요.', ex: '실무 확인: `ollama ps`에서 `100% GPU`로 표시되면 정상 적재, `CPU/GPU` 혼합이면 VRAM 초과 신호입니다.' }
    ],
    tools: [
      mkTool('윈도우 내 GPU·VRAM 확인', 'Windows 작업 관리자 (Ctrl + Shift + Esc)', ['기본 내장', '무료', '윈도우 실행 가능'],
        '별도 설치 없이 내 윈도우 PC의 그래픽카드 모델명과 전용 GPU 메모리(VRAM) 용량, 실행 중 메모리 점유율 그래프를 바로 확인합니다.',
        '내 회사 PC나 집 PC에서 어느 체급(8GB급/16GB급/24GB급) 로컬 AI까지 돌릴 수 있는지 확인할 때',
        'Ctrl + Shift + Esc → [성능] 탭 → [GPU] 클릭 → "전용 GPU 메모리" 숫자를 확인하세요.',
        '공유 GPU 메모리는 느린 시스템 RAM이므로, 반드시 "전용 GPU 메모리" 숫자를 기준으로 판단해야 합니다.'),
      mkTool('GPU 적재 상태 정밀 확인', 'nvidia-smi / ollama ps', ['실무 필수', '무료', '윈도우 실행 가능'],
        '현재 GPU VRAM 사용량, 온도, 전력 및 Ollama 모델이 GPU에 몇 % 올라갔는지를 터미널에서 정확히 숫자로 확인합니다.',
        '로컬 AI 응답이 갑자기 느려졌을 때 GPU 적재 상태인지, CPU(메인 RAM)로 밀렸는지 진단할 때',
        '로컬 AI 실행 중 cmd 창에 `ollama ps` 또는 `nvidia-smi`를 입력해 GPU/CPU 비율을 확인하세요.',
        '컨텍스트 길이를 크게 늘리면 KV Cache가 커져 잘 돌던 모델도 갑자기 CPU로 밀릴 수 있습니다.'),
      mkTool('사양별 호환 표시 앱', 'LM Studio 호환성 배지', ['입문 추천', '무료', '윈도우 실행 가능'],
        '내 PC의 GPU VRAM과 RAM을 자동 감지해, 모델 목록 옆에 GPU 전체 적재 가능 여부를 다운로드 전에 미리 안내해 줍니다.',
        '수 GB~수십 GB 모델 파일을 받기 전에 내 PC VRAM에 맞는지 미리 가늠하고 싶을 때',
        'LM Studio 모델 검색 화면에서 파일 크기(GB)가 내 VRAM보다 최소 1.5~2GB 작은 버전을 우선 고르세요.',
        '실제 실행 속도는 파일 크기뿐 아니라 GPU 메모리 대역폭과 컨텍스트 길이에 따라 달라집니다.'),
      mkTool('로컬 추론 핵심 엔진', 'llama.cpp', ['핵심 엔진', '오픈소스 무료', '윈도우 실행 가능'],
        'Ollama와 LM Studio 내부에서 돌아가는 C++ 추론 엔진입니다. NVIDIA CUDA, AMD ROCm/Vulkan, Apple Metal, CPU 실행을 폭넓게 지원합니다.',
        'VRAM 여유가 빠듯할 때 Flash Attention이나 KV 캐시 양자화 같은 고급 메모리 절약 옵션을 이해하고 싶을 때',
        '일반 사용자는 Ollama나 LM Studio를 쓰면 내부적으로 llama.cpp가 자동 실행됩니다.',
        'KV 캐시 양자화를 켜면 긴 문서를 넣을 때 VRAM 증가 폭을 줄이는 데 도움이 됩니다.'),
      mkTool('인기 유료 · 개인 워크스테이션 GPU', 'NVIDIA RTX 16GB ~ 32GB급', ['인기 유료 TOP', '소비자 표준', '윈도우 실행 가능'],
        '넓은 CUDA 소프트웨어 호환성과 높은 메모리 대역폭 덕분에 로컬 AI·로컬 VLM·RAG 실습에서 가장 널리 쓰이는 그래픽카드 계열입니다.',
        '내 책상 PC에서 14B~32B급 로컬 모델을 쾌적한 속도로 직접 운영하고 싶을 때',
        'VRAM 용량뿐 아니라 메모리 대역폭(GB/s)과 PC 파워서플라이·케이스 크기 호환을 함께 확인하세요.', 'paid'),
      mkTool('인기 유료 · 대용량 통합 메모리 워크스테이션', 'Apple Mac Studio (통합 메모리 64~192GB)', ['인기 유료 TOP', '저전력·대용량', 'macOS'],
        'CPU와 GPU가 고속 통합 메모리를 공유하는 구조 덕분에 저전력·저소음 환경에서도 대형 오픈웨이트 모델을 책상 위에서 실행할 수 있습니다.',
        '일반 그래픽카드 여러 장을 꽂기 어려운 사무실에서 대용량 모델 테스트 환경이 필요할 때',
        'Apple Silicon 전용 MLX 프레임워크를 지원해 로컬 추론 효율이 높습니다.', 'paid')
    ],
    initialState: { vram: 12, model: '14B' },
    handlers: {
      setVram: function (s, wiki, v) { s.vram = parseInt(v, 10) || 12; wiki.renderMain(); },
      setModel: function (s, wiki, m) { s.model = m; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('3-2');
      var res = calcVram3_2(s.vram, s.model);
      var m = MODELS_3_2[s.model];
      var needTotal = Math.round((m.weightsGb + m.kvGb + m.runtimeGb) * 10) / 10;
      var fillPct = Math.min(100, Math.round((needTotal / s.vram) * 100));
      return buildUnitPage(u, wiki, {
        headline: '로컬 AI 실행의 핵심은 CPU가 아니라<br/>"VRAM에 가중치 · KV 캐시 · 런타임이 다 들어가느냐"입니다.',
        sub: '비싼 최신 CPU를 달아도 로컬 AI가 느린 이유는 AI 연산이 GPU 병렬 처리와 VRAM 대역폭에 크게 의존하기 때문입니다. VRAM 3대 점유 요소와 체급 선택 기준을 정확히 이해합니다.',
        heroRows: [
          { k: 'VRAM을 차지하는 3가지', v: '① <strong>모델 가중치(파일 크기)</strong> + ② <strong>KV Cache(대화·문서 기억)</strong> + ③ <strong>런타임·OS 여유분</strong>을 합쳐 내 VRAM보다 작아야 합니다.' },
          { k: '용량 vs 속도(대역폭) 구분', v: 'VRAM <strong>용량(GB)</strong>은 모델이 올라갈 수 있는지 결정하고, 실제 생성 속도는 GPU 모델별 <strong>메모리 대역폭(GB/s)</strong>에 크게 좌우됩니다.' },
          { k: 'VRAM이 부족하면 생기는 일', v: '넘친 계층이 느린 시스템 RAM(CPU)으로 밀려나면서(Offload) 응답 속도가 크게 떨어지므로, 내 VRAM에 맞는 체급을 고르는 게 핵심입니다.' }
        ],
        terms: ['VRAM', '로컬', '양자화', 'LLM'],
        diagTitle: '모델 가중치와 KV 캐시가 GPU VRAM에 적재되는 하드웨어 구조',
        diagSub: '디스크(SSD)에 저장된 모델 파일과 대화 기억(KV Cache)이 VRAM 작업대에 함께 올라와야 GPU가 빠르게 연산합니다.',
        svgNodes: [
          { top: '모델 파일 보관', mono: 'SSD (.gguf 가중치)', title: '1. 디스크 저장', sub: '실행 전 모델 파일 위치' },
          { top: '3요소 통합 적재', mono: '가중치 + KV캐시 + 런타임', title: '2. VRAM 작업대', sub: '컨텍스트 길수록 KV 증가', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '대역폭·병렬 연산', mono: 'GPU 코어 · 대역폭(GB/s)', title: '3. GPU 행렬 계산', sub: '카드별 대역폭이 속도 좌우' },
          { top: '실측 속도 확인', mono: 'ollama ps (100% GPU)', title: '4. 출력 및 점검', sub: 'CPU 밀림 여부 직접 확인' }
        ],
        cmpTitle: 'VRAM 체급별 권장 로컬 모델 크기 (Q4_K_M · 기본 컨텍스트 기준)',
        cmpHead: ['내 PC VRAM', '적재 가능한 모델 체급', '참고 사항 (3-4와 동일 수치)'],
        cmpRows: [
          ['8 GB', '8B급 (가중치 ~5.0 GB)', '총 ~6.8 GB 필요 · 요약·번역·가벼운 로컬 RAG 적합'],
          ['12 ~ 16 GB', '14B급 (가중치 ~8.7 GB)', '총 ~10.7 GB 필요 · 한국어 문서 요약·코드 보조 균형'],
          ['24 ~ 32 GB', '32B급 (가중치 ~19.8 GB)', '총 ~22.8 GB 필요 · 고난도 추론·로컬 VLM 활용'],
          ['48 GB (64GB+ 권장)', '70B급 (가중치 ~43.4 GB)', '총 ~47.6 GB 필요 · 48GB는 짧은 컨텍스트 한정, 장문은 64GB+ 권장']
        ],
        qas: [
          ['Q. VRAM 용량만 같으면 어떤 그래픽카드든 초당 토큰 속도가 똑같나요?', '<strong>아닙니다!</strong> LLM 추론 속도는 매 토큰마다 모델 가중치를 읽어 오는 <strong>GPU 메모리 대역폭(GB/s)</strong>에 크게 비례합니다. 같은 12GB라도 카드 세대·등급에 따라 속도가 2~3배 차이 날 수 있습니다.'],
          ['Q. 대화가 길어지니까 처음엔 빠르던 모델이 갑자기 느려졌어요.', '입력 문서와 대화가 쌓일수록 <strong>KV Cache</strong> 메모리 사용량이 늘어나면서 VRAM 한도를 넘겨 시스템 RAM으로 일부가 밀려났을 가능성이 높습니다. 새 대화를 열거나 컨텍스트 길이를 조정해 보세요.']
        ],
        labDesc: '교육용 추정 시뮬레이션입니다(Q4_K_M 기준 · 3-4 단원 수치와 일치). 모델 가중치, KV 캐시, 런타임 메모리가 합산되어 VRAM에 어떻게 들어가는지 확인해 보세요.',
        summary: [
          '필요 VRAM은 모델 파일 크기만이 아니라 <strong>모델 가중치 + KV Cache(컨텍스트) + 런타임 여유</strong>를 합쳐 계산해야 합니다.',
          'VRAM <strong>용량</strong>은 적재 가능 여부를, GPU <strong>메모리 대역폭</strong>은 실제 생성 속도를 좌우하므로 용량만으로 속도를 확정할 수 없습니다.',
          '실행 후 <strong>`ollama ps`</strong>로 GPU 100% 적재 여부를 확인하고, CPU로 밀린다면 한 체급 작은 모델을 고르세요.'
        ],
        refs: [
          { name: 'Ollama 컨텍스트·VRAM 문서', url: 'https://docs.ollama.com/context-length' },
          { name: 'llama.cpp 공식 저장소', url: 'https://github.com/ggml-org/llama.cpp' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>내 GPU VRAM &amp; 모델 체급 선택</span><span style="color:var(--blue);">VRAM ESTIMATOR</span></div>' +
            '<div class="lab-body">' +
              '<div><div class="field-lbl">1. 내 그래픽카드 전용 VRAM 용량</div><div class="btn-row">' +
                [8, 12, 16, 24, 48, 64].map(function (v) {
                  return '<button type="button" class="opt-btn ' + (s.vram === v ? 'active' : '') + '" onclick="wikiAct(\'3-2\',\'setVram\',' + v + ')">' + v + ' GB</button>';
                }).join('') +
              '</div></div>' +
              '<div><div class="field-lbl">2. 실행할 모델 체급 (Q4_K_M · 기본 컨텍스트 추정치)</div><div class="btn-row">' +
                Object.keys(MODELS_3_2).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.model === k ? 'active' : '') + '" onclick="wikiAct(\'3-2\',\'setModel\',\'' + k + '\')">' + wiki.esc(MODELS_3_2[k].label) + '</button>';
                }).join('') +
              '</div></div>' +
              '<div class="tip-box"><strong>메모리 분해 추정 (이론치):</strong><br/>모델 가중치 ' + m.weightsGb + ' GB + KV Cache ' + m.kvGb + ' GB + 런타임 여유 ' + m.runtimeGb + ' GB = <strong>총 ' + needTotal + ' GB</strong></div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>적재 가능 여부 &amp; 속도 체감 진단</span><span style="color:' + res.color + ';">' + fillPct + '% 점유</span></div>' +
            '<div class="lab-body">' +
              '<div style="padding:14px 16px;border-radius:14px;background:var(--card-2);border-left:4px solid ' + res.color + ';">' +
                '<div style="font-size:16.5px;font-weight:700;color:' + res.color + ';margin-bottom:4px;">' + wiki.esc(res.status) + '</div>' +
                '<div style="font-size:13.5px;font-weight:700;color:var(--text-1);">예상 속도 등급: ' + wiki.esc(res.speedGrade) + '</div>' +
              '</div>' +
              '<div style="height:10px;border-radius:99px;background:var(--card-2);overflow:hidden;"><div style="height:100%;width:' + fillPct + '%;background:' + res.color + ';border-radius:99px;"></div></div>' +
              '<div class="tip-box">' + wiki.esc(res.detail) + '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 3-3: 오픈웨이트 모델과 라이선스 (P0-4 GGUF/Safetensors 한계, P1-1 모델 세대 표, P1-2 Gemma 4 Apache 2.0)
  // ===========================================================================
  var LICENSES_3_3 = {
    apache: {
      model: 'Gemma 4 (2026~) · Qwen 3.5/3.6/3.8 주력 · DeepSeek R1(MIT) · Mistral 일부 (2026-12 기준, 모델별 확인)',
      lic: 'Apache 2.0 / MIT (자유로운 상업 이용 허용)',
      color: 'var(--green)',
      internal: '사내 내부 업무·로컬 RAG·자동화에 무료로 자유롭게 사용 가능',
      saas: '상용 서비스 탑재·파인튜닝 재배포 허용 (저작권·라이선스 고지 유지)',
      warn: '같은 시리즈라도 특정 초대형·특수 변종 모델은 별도 약관이 붙을 수 있으므로 다운로드 전 해당 저장소의 LICENSE 파일을 반드시 확인하세요.'
    },
    llama: {
      model: 'Meta Llama 3.3 / Llama 4 계열 (2026-12 기준)',
      lic: 'Llama Community License (조건부 무료 상업 허용)',
      color: 'var(--blue)',
      internal: '사내 내부 업무·자동화·로컬 RAG 무료 사용 가능 (약관 조항 확인)',
      saas: '월 활성 사용자(MAU) 7억 명 미만 기업은 상용 허용 ("Built with Llama" 표기·파생 명칭 규칙 등 준수 필요)',
      warn: '출력 결과를 다른 경쟁 LLM 학습에 사용하는 행위 등 제한 조항이 있으므로 상용 배포 전 원문 약관을 확인하세요.'
    },
    gemmaOld: {
      model: 'Google Gemma 2 / Gemma 3 계열 (※ Gemma 4부터는 Apache 2.0으로 전환)',
      lic: 'Gemma Terms of Use (구글 독자 약관 · 구버전)',
      color: 'var(--amber)',
      internal: '사내 업무·연구 개발 사용 가능 (구글 금지 용도 정책 준수)',
      saas: '상용 서비스 및 재배포 허용 (금지 용도 조항 및 약관 사본 첨부 필수)',
      warn: '2026년 공개된 Gemma 4부터는 Apache 2.0이 적용되어 라이선스 제약이 크게 완화되었습니다. 신규 도입 시 버전별 라이선스를 확인하세요.'
    },
    ccnc: {
      model: '일부 학술·연구 전용 공개 모델 (CC-BY-NC 등)',
      lic: 'Non-Commercial (비상업 연구 전용 · 기업 업무 주의)',
      color: 'var(--red)',
      internal: '개인 학습·비영리 학술 연구 용도이며, 영리 기업의 사내 업무 투입 시 라이선스 위반 위험이 큽니다.',
      saas: '상업적 서비스·제품 탑재 금지 (별도 유료 상용 라이선스 계약 필요)',
      warn: 'Hugging Face에서 무료로 다운로드할 수 있다고 모두 회사에서 써도 되는 것은 아닙니다. 반드시 NC(비상업) 표시 여부를 확인하세요.'
    }
  };

  W.registerUnit('3-3', {
    analogy: {
      tag: '3-3 역할 비유 · 완성된 소스(가중치)는 무료로 공개하되, 재료·조리법 공개 범위와 상업 이용 규칙(라이선스)은 제각각',
      text: '완전 오픈소스(OSI 기준)는 학습 데이터와 코드까지 공개하지만, 대부분의 공개 AI는 학습이 끝난 숫자 파일(가중치)만 풀어주는 오픈웨이트(Open-Weights)입니다. 무료 소프트웨어·오픈웨이트·오픈소스를 구분하고 상업 이용 조건을 확인해야 합니다.'
    },
    videos: [
      { id: 'hVGziS-JFs8', title: '오픈 웨이트 vs 오픈소스 AI: 무료 다운로드가 진짜 오픈소스일까?', ch: 'YouTube · 4분' },
      { id: 'q7cqgL3LlAM', title: '로컬 AI 오픈웨이트 모델 성능 리뷰 (Qwen 3.8 27B 등)', ch: '소울시커 · 77분' }
    ],
    popups: [
      { step: '개념 3종 구분', title: '오픈소스 vs 오픈웨이트 vs 무료 소프트웨어', desc: '① <strong>오픈소스</strong>: 코드·학습법·재현 자료까지 개방(OSI 정의) ② <strong>오픈웨이트</strong>: 완성된 가중치 파일만 공개 ③ <strong>무료 소프트웨어</strong>: 돈은 안 받지만 소스 비공개·상업 제한 가능.', ex: '레시피 비유: 조리법까지 다 공개(오픈소스) vs 완성 소스 통만 무료 제공(오픈웨이트) vs 시식만 무료(비상업 무료).' },
      { step: '체급별 모델 기준표', title: '2026-12 기준 주요 오픈웨이트 모델군', desc: '모델 세대는 빠르게 바뀌므로 본문은 <strong>8GB급 / 16GB급 / 24GB급</strong> 체급으로 이해하고, 실제 추천 모델은 최신 릴리스(Qwen 3.5~3.8, Gemma 4, Llama 3.3/4 등)에서 고릅니다.', ex: '갱신 원칙: 모델명은 고정하지 않고 도입 시점의 공식 벤치마크와 한국어 샘플 테스트로 확정하세요.' },
      { step: '라이선스 확인', title: 'Apache 2.0 / MIT · Gemma 4 전환 · NC 주의', desc: 'Apache 2.0과 MIT는 기업 사내 업무와 상용 배포 제약이 가장 적습니다. Gemma도 2·3은 독자 약관이었으나 <strong>Gemma 4부터 Apache 2.0</strong>으로 바뀌었습니다. `NC(비상업)` 모델은 회사 업무에서 피하세요.', ex: '법무 체크: 다운로드 전 모델 카드의 `LICENSE` 파일 1줄만 확인해도 분쟁을 예방합니다.' },
      { step: '파일 포맷 보안 한계', title: 'GGUF · Safetensors도 "무조건 안전"은 아님', desc: '구형 파이썬 `.pkl`(Pickle)은 로딩 시 임의 코드 실행 위험이 커 피해야 합니다. `.safetensors`와 `.gguf`는 텐서 데이터 중심이라 훨씬 안전하지만, <strong>파서(로더) 취약점, 챗 템플릿(Jinja) 악용, 출처 불명 파일의 백도어·변조</strong> 위험이 0은 아니므로 공식 배포처와 체크섬(SHA-256) 검증이 필수입니다.', ex: '보안 수칙: 포맷만 믿지 말고 공식 제작사 또는 검증된 저장소에서 받고 실행 엔진을 최신 패치 상태로 유지하세요.' }
    ],
    tools: [
      mkTool('오픈웨이트 공식 저장소', 'Hugging Face Model Hub', ['필수 기준처', '완전 무료', '외부 통신(조회)'],
        '전 세계 오픈웨이트 모델의 공식 배포처입니다. 모델 카드 상단에서 라이선스 종류(`apache-2.0`, `mit` 등), 파일 형식, 해시(SHA-256)를 직접 검증합니다.',
        '사내 로컬 AI에 도입할 후보 모델의 공식 라이선스와 최신 세대 버전을 확인할 때',
        'huggingface.co/models 왼쪽 필터에서 Licenses → `apache-2.0` 또는 `mit`만 체크해 안전한 후보부터 살펴보세요.',
        '같은 모델명이라도 개인이 재업로드한 파일 대신 공식 조직 배지가 붙은 저장소를 우선 선택하세요.'),
      mkTool('오픈 모델 성능 비교표', 'LMArena (Open 탭) / Open LLM Leaderboard', ['모델 비교', '완전 무료', '웹 조회'],
        '오픈웨이트 모델들의 코딩·추론·다국어 성능을 비교해 내 PC VRAM 체급에 맞는 최신 후보를 좁혀 줍니다.',
        '"지금 내 16GB급 GPU에서 한국어 요약과 코드 보조를 제일 잘하는 최신 모델이 뭐지?" 찾을 때',
        '순위표 상위 2~3개 후보를 고른 뒤 반드시 내 실제 연습 문서 3건으로 직접 비교 테스트하세요.',
        '벤치마크 점수보다 실제 한국어 말투와 지시 이행률이 실무 체감에 훨씬 중요합니다.'),
      mkTool('체급별 최신 모델 기준표 (2026-12 기준)', '8GB급 · 16GB급 · 24GB급 대표 오픈웨이트', ['2026-12 기준', '무료 다운로드', '로컬 실행'],
        '• 8GB급(4~9B): Gemma 4 소형 / Qwen 3.5 소형 / Llama 경량 계열\n• 16GB급(12~14B): Qwen 3.5·3.6 중형 / Gemma 4 중형\n• 24GB급(27~32B): Qwen 3.8 27B / Gemma 4 대형 등 (도입 시점 공식 허브 재확인)',
        '구체적인 모델 세대가 헷갈릴 때 내 GPU VRAM 체급에 맞는 최신 후보군을 빠르게 확인할 때',
        '모델명은 수개월마다 새 세대가 나오므로, 이 표를 기준점으로 삼아 도입 시점의 최신 버전을 확인하세요.',
        '라이선스(Apache 2.0/MIT 여부)와 한국어 지원 여부는 새 버전마다 모델 카드에서 다시 체크하세요.'),
      mkTool('모델 파일 보안 점검 원칙', 'GGUF / Safetensors + 공식 출처 · 체크섬 검증', ['보안 기준', '무료', '오픈소스'],
        '구형 `.pkl`(Pickle) 대신 `.safetensors`나 `.gguf` 포맷을 쓰되, 포맷만으로 보안이 100% 보장되지 않으므로 공식 배포처 확인·SHA-256 검증·엔진 최신화를 병행합니다.',
        '사내 PC나 폐쇄망 서버에 오픈소스 AI 모델 파일을 반입하기 전 보안 점검 목록을 작성할 때',
        'Ollama 공식 라이브러리나 Hugging Face 공식 제작사 계정의 파일만 허용 목록(Whitelist)으로 관리하세요.',
        '신뢰할 수 없는 제3자 개조 모델은 챗 템플릿 조작이나 편향·백도어 가중치가 숨겨져 있을 수 있습니다.'),
      mkTool('인기 유료 · 오픈웨이트 대형 모델 API', 'Together AI / Groq / Fireworks AI', ['인기 유료 TOP', '종량제 API', '외부 통신'],
        '대형 오픈웨이트 모델을 고속 클라우드 GPU에서 합리적인 종량 요금으로 호출해 테스트할 수 있는 API 플랫폼입니다.',
        '고가 GPU를 사기 전에 대형 오픈웨이트 모델의 실력을 소액으로 먼저 검증해 보고 싶을 때',
        '기밀이 없는 가상 연습 자료로만 테스트하고, 도입 전 각 서비스의 데이터 보존 정책을 확인하세요.', 'paid'),
      mkTool('인기 유료 · 프라이빗 VPC 오픈모델 호스팅', 'AWS Bedrock / Azure AI Foundry', ['인기 유료 TOP', '기업 보안', '외부 통신(VPC)'],
        '오픈웨이트 모델을 기업 전용 격리 네트워크(VPC) 안에서 법적 보안 보증과 함께 운영하는 관리형 클라우드 서비스입니다.',
        '사내 GPU 서버를 직접 유지보수할 인력은 없지만 오픈웨이트 모델을 기업 보안 기준에 맞춰 쓰고 싶을 때',
        '비용과 보안 요구사항을 비교해 사내 온프레미스 서버(3-8)와 대안 검토를 진행하세요.', 'paid')
    ],
    initialState: { lic: 'apache', use: 'internal' },
    handlers: {
      setLic: function (s, wiki, k) { s.lic = k; wiki.renderMain(); },
      setUse: function (s, wiki, u) { s.use = u; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('3-3');
      var cur = LICENSES_3_3[s.lic] || LICENSES_3_3.apache;
      var msg = s.use === 'internal' ? cur.internal : cur.saas;
      return buildUnitPage(u, wiki, {
        headline: '무료로 내려받는다고 다 회사에서 써도 되는 건 아닙니다 —<br/>"오픈웨이트 · 라이선스 · 파일 출처" 3가지를 꼭 확인하세요.',
        sub: '오픈소스, 오픈웨이트, 무료 소프트웨어의 차이를 구분하고, 2026-12 기준 주요 모델 체급·라이선스(Gemma 4 Apache 2.0 포함) 및 GGUF/Safetensors 보안 한계까지 정확히 정리합니다.',
        heroRows: [
          { k: '오픈소스 vs 오픈웨이트 vs 무료 SW', v: '공개 AI 대부분은 학습 데이터 없이 가중치만 공개한 <strong>오픈웨이트</strong>입니다. "무료 다운로드"가 곧 "사내·상업 무제한 허용"을 뜻하지 않습니다.' },
          { k: '2026-12 라이선스 핵심 변화', v: '<strong>Apache 2.0 / MIT</strong>가 기업 도입에 가장 자유롭습니다. 특히 Google Gemma는 2·3의 독자 약관에서 <strong>Gemma 4부터 Apache 2.0</strong>으로 전환되었습니다.' },
          { k: 'GGUF · Safetensors 보안 한계', v: '구형 `.pkl`보다 안전하지만 파서 취약점·템플릿 조작·백도어 모델 위험이 남아 있으므로 <strong>공식 배포처 확인과 엔진 최신화</strong>가 필수입니다.' }
        ],
        terms: ['LLM', '로컬', '양자화', 'GitHub'],
        diagTitle: '사내 도입용 오픈웨이트 모델을 안전하게 검증하는 4단계',
        diagSub: '성능만 보고 내려받지 말고 라이선스 · 체급 · 파일 출처 · 샘플 검증 순서로 점검하세요.',
        svgNodes: [
          { top: '라이선스 검증', mono: 'Apache 2.0 / MIT 확인', title: '1. 상업 조건 점검', sub: 'NC(비상업) 모델 제외' },
          { top: '체급·언어 선택', mono: '8GB / 16GB / 24GB급', title: '2. 최신 세대 후보', sub: '2026-12 기준 모델 표 참고' },
          { top: '출처 · 해시 확인', mono: '.gguf / .safetensors', title: '3. 파일 보안 점검', sub: '공식 배포처·엔진 최신화', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '실무 샘플 테스트', mono: '내 업무 가상 문서 3건', title: '4. 품질 · 속도 확정', sub: '벤치마크보다 직접 검증' }
        ],
        cmpTitle: '주요 오픈웨이트 라이선스 비교 (2026-12 기준)',
        cmpHead: ['라이선스 유형', '대표 모델 (확인일 2026-12)', '사내 업무 · 상용 이용 조건'],
        cmpRows: [
          ['Apache 2.0 / MIT', 'Gemma 4, Qwen 3.5~3.8 주력, DeepSeek R1', '사내 업무·상용 판매·수정 자유 허용 (고지 유지)'],
          ['Llama Community', 'Meta Llama 3.3 / 4 계열', 'MAU 7억 미만 상용 허용 (표기·파생 규칙 준수)'],
          ['Gemma Terms (구버전)', 'Google Gemma 2 / 3 계열', '상용 허용 (금지 용도 정책·약관 첨부 필요)'],
          ['CC-BY-NC 등', '일부 학술·연구용 공개 모델', '비상업 연구 전용 — 영리 기업 사내 업무 주의']
        ],
        qas: [
          ['Q. 해외 기업이 공개한 오픈웨이트 모델을 내 PC에서 돌리면 해외 서버로 데이터가 가나요?', '웹사이트나 외부 API로 접속하면 해당 서버로 가지만, <strong>모델 파일만 내려받아 로컬 전용 설정(`OLLAMA_NO_CLOUD=1`)과 방화벽 통제 하에 실행</strong>하면 모델 가중치 자체는 외부로 데이터를 보내지 않습니다. 단, 실행 앱과 네트워크 설정은 직접 검증해야 합니다.'],
          ['Q. `.gguf`나 `.safetensors` 파일이면 해킹 위험이 0%인가요?', '<strong>0%라고 단정하면 안 됩니다!</strong> 구형 `.pkl`처럼 로드 즉시 임의 파이썬 코드를 실행하는 위험은 크게 줄었지만, 실행 엔진(파서)의 메모리 취약점이나 악성 챗 템플릿·변조 가중치 위험은 존재합니다. 반드시 공식 배포처와 최신 엔진을 쓰세요.']
        ],
        labDesc: '교육용 시뮬레이션입니다. 모델 라이선스 유형과 회사의 활용 목적을 골라 법적 확인 포인트를 점검해 보세요. (최종 기업 도입 시 법무·보안팀의 원문 약관 확인 권장)',
        summary: [
          '<strong>오픈소스 · 오픈웨이트 · 무료 소프트웨어</strong>를 구분하고, 회사 업무에는 <strong>Apache 2.0 · MIT</strong>(Gemma 4 포함) 등 상업 허용 모델을 우선 검토하세요.',
          '모델 세대는 빠르게 바뀌므로 <strong>8GB/16GB/24GB급 체급 기준</strong>을 먼저 잡고, 도입 시점의 공식 허브에서 최신 모델을 선택하세요.',
          '<strong>GGUF·Safetensors</strong>도 절대 무적은 아니므로 공식 배포처 확인, 체크섬 검증, 실행 엔진 최신 업데이트를 병행하세요.'
        ],
        refs: [
          { name: 'Gemma 4 Apache 2.0 공식 발표 (2026)', url: 'https://opensource.googleblog.com/2026/03/gemma-4-expanding-the-gemmaverse-with-apache-20.html' },
          { name: 'Hugging Face Model Hub', url: 'https://huggingface.co/models' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>모델 라이선스 &amp; 활용 범위 선택</span><span style="color:var(--blue);">LICENSE CHECK</span></div>' +
            '<div class="lab-body">' +
              '<div><div class="field-lbl">1. 모델 라이선스 유형 (2026-12 기준)</div><div class="btn-row">' +
                '<button type="button" class="opt-btn ' + (s.lic === 'apache' ? 'active' : '') + '" onclick="wikiAct(\'3-3\',\'setLic\',\'apache\')">Apache 2.0 / MIT (Gemma 4 등)</button>' +
                '<button type="button" class="opt-btn ' + (s.lic === 'llama' ? 'active' : '') + '" onclick="wikiAct(\'3-3\',\'setLic\',\'llama\')">Llama 라이선스</button>' +
                '<button type="button" class="opt-btn ' + (s.lic === 'gemmaOld' ? 'active' : '') + '" onclick="wikiAct(\'3-3\',\'setLic\',\'gemmaOld\')">Gemma 2/3 구약관</button>' +
                '<button type="button" class="opt-btn ' + (s.lic === 'ccnc' ? 'active' : '') + '" onclick="wikiAct(\'3-3\',\'setLic\',\'ccnc\')">CC-BY-NC (비상업)</button>' +
              '</div></div>' +
              '<div><div class="field-lbl">2. 활용 목적</div><div class="btn-row">' +
                '<button type="button" class="opt-btn ' + (s.use === 'internal' ? 'active' : '') + '" onclick="wikiAct(\'3-3\',\'setUse\',\'internal\')">사내 내부 업무 · 로컬 RAG</button>' +
                '<button type="button" class="opt-btn ' + (s.use === 'saas' ? 'active' : '') + '" onclick="wikiAct(\'3-3\',\'setUse\',\'saas\')">외부 고객용 상용 서비스</button>' +
              '</div></div>' +
              '<div class="tip-box"><strong>대표 모델 예시:</strong> ' + wiki.esc(cur.model) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>라이선스 확인 결과</span><span style="color:' + cur.color + ';">CHECK RESULT</span></div>' +
            '<div class="lab-body">' +
              '<div style="padding:14px 16px;border-radius:14px;background:var(--card-2);border-left:4px solid ' + cur.color + ';">' +
                '<div style="font-size:12px;font-weight:700;color:' + cur.color + ';margin-bottom:4px;">' + wiki.esc(cur.lic) + '</div>' +
                '<div style="font-size:15px;font-weight:700;color:var(--text-1);line-height:1.5;">' + wiki.esc(msg) + '</div>' +
              '</div>' +
              '<div class="tip-box"><strong>주의사항:</strong> ' + wiki.esc(cur.warn) + '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 3-4: 양자화(GGUF·4bit) 쉽게 이해하기 (P0-12 FP16 정정, P1-5 3-2와 숫자 통일, P1-7 근거 없는 99/96/74% 삭제)
  // ===========================================================================
  var QUANTS_3_4 = {
    fp16: {
      label: 'FP16 (16비트 부동소수점 원본)',
      mult: 2.0,
      qualityGrade: '원본 기준 (손실 없음)',
      speedDesc: '기준 속도 (메모리 전송량 최대)',
      color: 'var(--blue)',
      note: '숫자 하나를 16비트(2바이트) 부동소수점으로 저장하는 원본 기준입니다. 품질 손실은 없지만 메모리를 크게 차지해 일반 PC에서는 실행이 어렵습니다.'
    },
    q8: {
      label: 'Q8_0 (8비트 고품질)',
      mult: 1.05,
      qualityGrade: '원본에 매우 근접 (고품질)',
      speedDesc: 'FP16 대비 메모리 약 절반 · 빠름',
      color: 'var(--green)',
      note: '용량을 약 절반으로 줄이면서 원본 대비 품질 차이가 매우 작다고 알려져 있습니다. VRAM 여유가 충분할 때 우선 검토합니다.'
    },
    q4: {
      label: 'Q4_K_M (4비트 실무 권장 균형)',
      mult: 0.62,
      qualityGrade: '품질 손실 비교적 작음 (실무 표준 균형)',
      speedDesc: '메모리 약 1/3 수준 · 일반 PC 쾌적',
      color: 'var(--green)',
      note: '로컬 AI에서 가장 널리 쓰이는 4비트 균형 등급입니다. 품질 손실이 비교적 작다고 알려져 있으나, 모델 세대와 작업(코딩·정밀 수치 등)에 따라 체감 차이는 달라집니다.'
    },
    q2: {
      label: 'Q2_K (2비트 극단 압축)',
      mult: 0.36,
      qualityGrade: '품질 저하 뚜렷 (실무 비추천)',
      speedDesc: '최소 용량이나 출력 오류·반복 위험 큼',
      color: 'var(--red)',
      note: '비트 수를 너무 과하게 줄여 문장 반복이나 지시 누락이 크게 늘어날 수 있습니다. 보통 한 체급 작은 모델의 Q4_K_M을 쓰는 편이 더 안정적입니다.'
    }
  };

  W.registerUnit('3-4', {
    analogy: {
      tag: '3-4 역할 비유 · 무거운 RAW 원본 사진(FP16)을 실용적인 고화질 JPEG(4비트)로 알뜰하게 줄여 다루기',
      text: '원본 모델은 숫자 하나를 16비트(2바이트) 부동소수점(FP16)으로 저장해 일반 PC에 올리기 어렵습니다. 이 숫자의 비트 정밀도를 4비트·8비트로 줄이는 양자화(Quantization)를 거치면 용량이 크게 줄어 개인 PC에서도 실용적으로 실행할 수 있습니다.'
    },
    videos: [
      { id: 'dcD-5y9cIrY', title: '로컬 LLM, 내 컴퓨터에서 돌아갈까? (비트와 바이트 구간)', ch: 'tilnote · 7분' },
      { id: 'F4mGvf-65x4', title: 'LLM 양자화 & 경량화 완벽 가이드: GPTQ, AWQ, GGUF 총정리', ch: 'DoYouKnow · 8분' }
    ],
    popups: [
      { step: '원본 가중치 · FP16', title: '16비트 부동소수점 형식 (2바이트)', desc: 'FP16은 "소수점 16자리"가 아니라 숫자 하나를 <strong>16비트(2바이트)</strong>로 표현하는 부동소수점 형식(십진 유효숫자 약 3~4자리)입니다. 14B 모델만 해도 가중치만으로 약 28GB가 필요합니다.', ex: '사진 비유: 용량이 아주 큰 무압축 RAW 원본 파일이라 일반 노트북에서 바로 열기 무겁습니다.' },
      { step: '비트 압축 · 양자화', title: '4비트(Q4_K_M) · 8비트(Q8_0) 정밀도 조정', desc: '가중치 숫자를 더 적은 비트로 표현해 파일 크기와 VRAM 전송량을 크게 줄입니다. 중요 계층에 비트를 조금 더 배정하는 K-Quant(`Q4_K_M`)가 일반 PC 실무에서 가장 널리 쓰입니다.', ex: '주의: "지능 몇 % 보존" 같은 고정 숫자는 근거가 없습니다. 모델 크기와 작업(요약 vs 코딩)에 따라 손실 체감이 다르므로 직접 테스트하세요.' },
      { step: '로컬 표준 포맷 · GGUF', title: 'GGUF (내 PC 로컬 AI 표준 파일)', desc: '양자화된 가중치와 메타데이터를 단일 파일(`.gguf`)로 묶어 Ollama와 LM Studio에서 바로 실행할 수 있게 만든 포맷입니다.', ex: '파일 비유: 압축을 풀 필요 없이 실행기에서 바로 여는 표준 미디어 파일과 같습니다.' },
      { step: '서버용 포맷', title: 'FP8 / AWQ (다중 접속 GPU 서버용)', desc: '여러 사용자가 동시에 접속하는 사내 리눅스 GPU 서버(vLLM 등)에서는 GPU 하드웨어 가속에 유리한 FP8이나 AWQ 양자화 포맷을 자주 사용합니다.', ex: '선택 기준: 개인 PC(Ollama·LM Studio) = GGUF, 사내 다중 접속 GPU 서버(vLLM) = FP8 / AWQ.' }
    ],
    tools: [
      mkTool('신뢰할 수 있는 GGUF 배포처', 'Hugging Face 공식 제작사 · 검증된 양자화 배포자', ['다운로드 기준', '완전 무료', '윈도우 실행 가능'],
        '새 오픈 모델이 나오면 공식 제작사 또는 검증된 커뮤니티 배포자(예: unsloth, bartowski)가 제공하는 `Q4_K_M`, `Q5_K_M`, `Q8_0` GGUF 파일을 비교해 내려받습니다.',
        'Ollama 기본 태그 외에 Q5_K_M, Q6_K, Q8_0 등 세부 양자화 등급을 직접 선택하고 싶을 때',
        'LM Studio 검색창에서 모델명과 원하는 등급(`Q4_K_M` 또는 `Q8_0`)을 확인하고 공식·검증 배포처 파일을 고르세요.',
        '파일 크기(GB)가 내 GPU VRAM보다 최소 1.5~2GB 작은 등급을 선택해야 KV 캐시 여유가 남습니다.'),
      mkTool('원클릭 양자화 태그 선택', 'Ollama 모델 태그 (`:q4_K_M`, `:q8_0`)', ['입문 추천', '완전 무료', '윈도우 실행 가능'],
        'Ollama는 기본 모델에 균형 잡힌 4비트 양자화를 적용해 두며, 필요 시 뒤에 태그를 붙여 더 높은 비트 등급을 선택할 수 있습니다.',
        '복잡한 파일명 대신 간단한 태그만으로 검증된 양자화 모델을 내려받고 싶을 때',
        'ollama.com/library 모델 페이지의 Tags 탭에서 지원하는 양자화 등급과 정확한 파일 용량(GB)을 먼저 확인하세요.',
        'VRAM이 넉넉하다면 4비트 대신 6비트·8비트 등급을 쓰면 정밀한 코드·표 작업에서 안정성이 올라갈 수 있습니다.'),
      mkTool('직접 GGUF 변환·양자화 도구', 'llama.cpp (`llama-quantize`)', ['개발·커스텀', '오픈소스 무료', '윈도우 실행 가능'],
        '직접 파인튜닝한 오픈웨이트 모델을 원하는 비트 등급의 GGUF 파일로 변환해 내 PC Ollama·LM Studio에서 실행할 수 있게 해 줍니다.',
        '직접 미세조정(LoRA)한 팀 전용 모델을 로컬 실행용 GGUF 파일로 패키징할 때',
        'Unsloth 등 파인튜닝 도구에서도 GGUF 내보내기 기능을 내장해 간편하게 변환할 수 있습니다.',
        '변환 직후에는 반드시 대표 테스트 질문 5~10개로 품질 저하 여부를 원본과 대조하세요.'),
      mkTool('사내 GPU 서버 고속 양자화 엔진', 'vLLM (FP8 · AWQ 지원)', ['사내 서버 표준', '오픈소스 무료', '리눅스·도커'],
        '부서 공용 GPU 서버에서 여러 사용자의 요청을 병렬 처리할 때 FP8·AWQ 양자화 모델을 효율적으로 실행합니다.',
        '개인 PC용 Ollama를 넘어 다중 접속 사내 서버에서 메모리 효율과 처리량을 함께 높일 때',
        'GPU 세대별로 지원하는 하드웨어 가속(FP8 등)이 다르므로 vLLM 공식 문서에서 GPU 호환표를 확인하세요.',
        '단일 사용자 개인 PC에서는 vLLM보다 Ollama·LM Studio(GGUF)가 관리가 훨씬 단순합니다.'),
      mkTool('인기 유료 · 고정밀 오픈모델 API', 'Fireworks AI / Together AI', ['인기 유료 TOP', '종량제 API', '외부 통신'],
        '클라우드 GPU에서 FP8·고정밀 양자화된 대형 오픈 모델을 빠른 속도로 호출해 내 로컬 4비트 결과와 품질을 비교해 볼 수 있습니다.',
        '내 PC 로컬 4비트 모델의 품질이 충분한지 대형 원본급 모델과 비교 검증하고 싶을 때',
        '기밀이 없는 연습 문서로만 비교 테스트해 내 업무에 필요한 최소 체급·비트 등급을 파악하세요.', 'paid'),
      mkTool('인기 유료 · 단기 클라우드 GPU 테스트', 'RunPod / Lambda Cloud', ['인기 유료 TOP', '시간 과금', '외부 통신'],
        '대용량 FP16 원본과 Q8/Q4 양자화 버전을 직접 비교하거나 변환 작업을 잠깐 돌릴 때 시간제로 GPU를 빌려 씁니다.',
        '내 PC에 없는 48GB~80GB VRAM이 몇 시간만 필요할 때',
        '작업 종료 후 인스턴스를 반드시 종료(Terminate)해야 유휴 과금을 막을 수 있습니다.', 'paid')
    ],
    initialState: { size: 14, quant: 'q4' },
    handlers: {
      setSize: function (s, wiki, sz) { s.size = parseInt(sz, 10) || 14; wiki.renderMain(); },
      setQuant: function (s, wiki, q) { s.quant = q; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('3-4');
      var q = QUANTS_3_4[s.quant] || QUANTS_3_4.q4;
      var origGb = Math.round(s.size * 2.0 * 10) / 10;
      var curGb = Math.round(s.size * q.mult * 10) / 10;
      var savePct = Math.round((1 - curGb / origGb) * 100);
      return buildUnitPage(u, wiki, {
        headline: '양자화는 숫자 하나당 비트 수를 줄여<br/>대형 AI 모델을 일반 PC 메모리에 올릴 수 있게 압축하는 기술입니다.',
        sub: 'FP16(16비트 부동소수점) 원본은 용량이 너무 커 일반 PC에서 돌리기 어렵습니다. 4비트(Q4_K_M)·8비트(Q8_0) 양자화의 원리와 체급·등급 선택 시 주의할 점을 정확히 익힙니다.',
        heroRows: [
          { k: 'FP16의 정확한 뜻', v: '"소수점 16자리"가 아니라 <strong>숫자 하나를 16비트(2바이트)로 저장하는 부동소수점 형식</strong>입니다. 이를 4비트·8비트로 줄이는 것이 양자화입니다.' },
          { k: '가장 널리 쓰이는 실무 균형', v: '개인 PC에서는 <strong>Q4_K_M(4비트)</strong>이 용량 대비 품질 손실이 비교적 작아 표준처럼 쓰이며, VRAM 여유가 있으면 <strong>Q8_0(8비트)</strong>을 선택합니다.' },
          { k: '근거 없는 수치 주의 & 2비트 한계', v: '품질 보존율은 모델·작업마다 달라 고정 숫자로 단정할 수 없습니다. 다만 <strong>2비트(Q2) 이하</strong>는 품질 저하가 뚜렷해 보통 한 체급 작은 4비트 모델이 더 낫습니다.' }
        ],
        terms: ['양자화', 'VRAM', '로컬', 'LLM'],
        diagTitle: '16비트 원본 모델(FP16)이 4비트 로컬 파일(GGUF)로 압축되는 과정',
        diagSub: '가중치 비트 수를 줄여 메모리 점유량과 읽기 부담을 크게 낮춥니다. (3-2 VRAM 계산과 동일 기준)',
        svgNodes: [
          { top: '원본 가중치', mono: 'FP16 (16비트 · 2B)', title: '1. 무거운 원본', sub: '14B 기준 가중치 ~28 GB' },
          { top: '비트 정밀도 축소', mono: 'Q4_K_M / Q8_0', title: '2. 양자화 압축', sub: '중요 계층 정밀도 보전', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '단일 파일 포장', mono: 'model-Q4_K_M.gguf', title: '3. GGUF 파일화', sub: '14B 기준 ~8.7 GB (추정)' },
          { top: '내 PC 실행 검증', mono: '가중치 + KV 캐시 확인', title: '4. 내 업무 검증', sub: '직접 샘플로 품질 확인' }
        ],
        cmpTitle: '양자화 등급별(FP16 · Q8 · Q4 · Q2) 실무 비교 (14B 체급 추정)',
        cmpHead: ['등급 이름', '가중치 용량 (14B 추정)', '특징 · 실무 권장도'],
        cmpRows: [
          ['FP16 (16비트)', '약 28.0 GB', '학습·원본 기준 (개인 PC 추론에는 용량 과다)'],
          ['Q8_0 (8비트)', '약 14.7 GB', '원본에 매우 근접 · VRAM 여유 있을 때 우수'],
          ['Q4_K_M (4비트)', '약 8.7 GB', '실무 표준 균형 (품질 손실 비교적 작음 · 작업별 차이 있음)'],
          ['Q2_K (2비트)', '약 5.0 GB', '비추천 · 문장 반복·오류 급증 위험']
        ],
        qas: [
          ['Q. "Q4_K_M"에서 K와 M은 무슨 뜻인가요?', '<strong>Q4</strong>는 4비트, <strong>K</strong>는 중요한 계층에 더 정밀한 비트를 배정하는 K-Quant 방식, <strong>M</strong>은 크기(S/M/L 중 중간)를 뜻합니다. 개인 PC에서 가장 균형 잡힌 기본 선택지입니다.'],
          ['Q. 큰 모델의 2비트 vs 한 체급 작은 모델의 4비트 중 무엇이 더 나은가요?', '대부분 <strong>한 체급 작은 모델의 4비트(Q4_K_M)나 6~8비트</strong>가 지시 이행과 정확도 면에서 훨씬 안정적입니다. 2비트는 극단 압축이라 오류가 급격히 늘어납니다.']
        ],
        labDesc: '교육용 이론 추정 시뮬레이션입니다(가중치 크기만 비교 · 실행 시 KV 캐시와 런타임 메모리가 추가됨). 모델 체급과 양자화 등급에 따른 용량 변화를 확인해 보세요.',
        summary: [
          '<strong>FP16</strong>은 숫자 1개를 <strong>16비트(2바이트)</strong>로 저장하는 부동소수점 형식이며, 이를 4~8비트로 줄이는 것이 <strong>양자화</strong>입니다.',
          '개인 PC 로컬 AI 포맷은 <strong>GGUF</strong>, 기본 권장 균형 등급은 <strong>Q4_K_M</strong>(VRAM 여유 시 Q8_0)입니다.',
          '양자화 품질은 모델과 작업에 따라 다르므로, <strong>2비트 극압축을 피하고 실제 내 문서 샘플로 직접 확인</strong>하세요.'
        ],
        refs: [
          { name: 'llama.cpp Quantization 가이드', url: 'https://github.com/ggml-org/llama.cpp/tree/master/tools/quantize' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>모델 체급 &amp; 양자화 등급 선택</span><span style="color:var(--blue);">QUANT ESTIMATE</span></div>' +
            '<div class="lab-body">' +
              '<div><div class="field-lbl">1. 원본 모델 체급</div><div class="btn-row">' +
                [8, 14, 32].map(function (sz) {
                  return '<button type="button" class="opt-btn ' + (s.size === sz ? 'active' : '') + '" onclick="wikiAct(\'3-4\',\'setSize\',' + sz + ')">' + sz + 'B급 모델</button>';
                }).join('') +
              '</div></div>' +
              '<div><div class="field-lbl">2. 양자화 등급</div><div class="btn-row">' +
                Object.keys(QUANTS_3_4).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.quant === k ? 'active' : '') + '" onclick="wikiAct(\'3-4\',\'setQuant\',\'' + k + '\')">' + wiki.esc(QUANTS_3_4[k].label) + '</button>';
                }).join('') +
              '</div></div>' +
              '<div class="tip-box"><strong>특성 해설:</strong> ' + wiki.esc(q.note) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>이론 가중치 용량 &amp; 품질 등급 비교</span><span style="color:' + q.color + ';">' + (savePct > 0 ? '약 ' + savePct + '% 절감' : '원본 기준') + '</span></div>' +
            '<div class="lab-body">' +
              '<div><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px;"><span>예상 모델 가중치 크기 (FP16 ' + origGb + ' GB 대비)</span><strong style="color:var(--blue);">약 ' + curGb + ' GB</strong></div>' +
                '<div style="height:8px;border-radius:99px;background:var(--card-2);overflow:hidden;"><div style="height:100%;width:' + Math.round((curGb / origGb) * 100) + '%;background:var(--blue);border-radius:99px;"></div></div></div>' +
              '<div style="padding:13px 15px;border-radius:12px;background:var(--card-2);border-left:4px solid ' + q.color + ';">' +
                '<div style="font-size:12px;font-weight:700;color:' + q.color + ';margin-bottom:3px;">품질 등급 (정성 평가)</div>' +
                '<div style="font-size:14.5px;font-weight:700;color:var(--text-1);">' + wiki.esc(q.qualityGrade) + '</div>' +
              '</div>' +
              '<pre class="code-pre">가중치 추정 크기: 약 ' + curGb + ' GB (FP16 원본 약 ' + origGb + ' GB)\n메모리/속도 특징: ' + q.speedDesc + '\n※ 실제 실행 시 KV Cache와 런타임 메모리(1.5~3.5 GB)가 추가됩니다.</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 3-5: Ollama와 LM Studio 활용법 (P1-3 공식 컨텍스트 길이, P1-4 OLLAMA_NO_CLOUD=1, E-15 카페 예시, API 호환 한계)
  // ===========================================================================
  var OLLAMA_RECIPES_3_5 = {
    chat: {
      label: '로컬 전용 설정 + 기본 대화 시작',
      cmd: '# 0) 기밀 PC 필수: 클라우드 모델 비활성화 (PowerShell)\n$env:OLLAMA_NO_CLOUD="1"\n\n# 1) 내 VRAM 체급에 맞는 로컬 모델 실행 (예: 8GB~16GB급, 3-3 표 참고)\nollama run <설치할_로컬_모델명>\n\n# 2) GPU 적재 비율 확인 (100% GPU 권장)\nollama ps',
      tip: '이름에 `cloud`가 붙은 모델은 외부 서버에서 돌므로 기밀 작업에는 절대 사용하지 마세요!'
    },
    vlm: {
      label: '로컬 표 · 메뉴판 이미지 분석 (VLM)',
      cmd: '# 1) 비전 지원 로컬 VLM 모델 내려받기 (예: Gemma 4 / Qwen VL 등)\nollama pull <로컬_VLM_모델명>\n\n# 2) 이미지 파일 경로를 전달해 표 추출\nollama run <로컬_VLM_모델명> "이 거래명세서 표를 마크다운으로 정리해 줘 ./invoice.png"',
      tip: 'LM Studio 채팅창에 이미지를 Ctrl+V로 직접 붙여넣고 비전 지원 모델을 선택하면 더 직관적입니다.'
    },
    rag: {
      label: '내 문서 검색(RAG)용 로컬 임베딩 준비',
      cmd: '# 한국어·영어 혼용 로컬 임베딩 모델 받기\nollama pull bge-m3\n\n# 설치된 로컬 모델 목록 확인\nollama list',
      tip: 'bge-m3를 받아두고 AnythingLLM이나 Open WebUI 임베딩 설정에서 선택하면 오프라인 RAG 검색에 바로 쓸 수 있습니다.'
    },
    api: {
      label: '파이썬에서 내 PC 로컬 AI 호출 (OpenAI 호환 API)',
      cmd: '# OpenAI 호환 로컬 주소(localhost:11434/v1) 호출 예시\nfrom openai import OpenAI\n\nclient = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")\nres = client.chat.completions.create(\n    model="<설치한_로컬_모델명>",\n    messages=[{"role": "user", "content": "환불 기준을 1줄로 설명해 줘"}]\n)\nprint(res.choices[0].message.content)',
      tip: '기본 채팅(`/v1/chat/completions`)은 호환되지만, 일부 고급 기능·파라미터는 OpenAI 클라우드와 동작 차이가 있을 수 있어 공식 문서를 확인하세요.'
    }
  };

  W.registerUnit('3-5', {
    analogy: {
      tag: '3-5 역할 비유 · 마우스로 바로 쓰는 "스마트 가전(LM Studio)" vs 어디든 연결하는 "표준 엔진(Ollama)"',
      text: 'LM Studio는 마우스 클릭으로 모델을 골라 대화하고 설정 슬라이더를 만지는 완성형 앱이고, Ollama는 백그라운드에서 로컬 API를 띄워 파이썬·n8n·Open WebUI·7장 통합 실습과 연결되는 표준 실행 엔진입니다.'
    },
    videos: [
      { id: 'BiRm9DdYLMg', title: "컴맹도 가능! '내 컴퓨터'에 진짜 AI 챗봇 설치하는 가장 쉬운 방법 (Ollama)", ch: '코드작업실 · 7분' },
      { id: 'MYivhXl4TF4', title: 'LM Studio 설치부터 실행까지 한 번에! 로컬 AI 시작하기', ch: 'Jinhwan Kim · 11분' },
      { id: 'G-zQ9vLtkPk', title: 'LM Studio 설치부터 AI 에이전트 구축까지 | 로컬 AI 완전정복', ch: '야몬! 노코드AI · 16분' }
    ],
    popups: [
      { step: 'GUI 입문 최강', title: 'LM Studio (마우스 클릭 중심)', desc: '모델 검색, VRAM 호환 표시, 채팅창, 파일 첨부, Context Length 슬라이더 조절, 로컬 서버 켜기(포트 1234)까지 직관적인 화면에서 처리합니다.', ex: '가전 비유: 설치 후 버튼과 슬라이더만으로 바로 다룰 수 있는 올인원 데스크톱 앱입니다.' },
      { step: '자동화 표준 엔진', title: 'Ollama (경량 CLI · 로컬 API)', desc: '명령 한 줄로 모델을 실행하고 `localhost:11434` 로컬 API를 띄워 파이썬·7장 통합 실습(`run_all.py`)·n8n·Open WebUI와 매끄럽게 연결합니다.', ex: '보안 필수 주의: Ollama에는 외부 서버에서 도는 `cloud` 모델이 있습니다. 기밀 PC에서는 설정에서 Cloud를 끄거나 `OLLAMA_NO_CLOUD=1`을 반드시 설정하세요!' },
      { step: '컨텍스트 길이 (공식 기준)', title: 'VRAM별 자동 기본값 & 조절 방법', desc: 'Ollama 공식 문서(2026-12) 기준 기본 컨텍스트는 VRAM 24GiB 미만 <strong>4k</strong>, 24~48GiB <strong>32k</strong>, 48GiB 이상 <strong>256k</strong>입니다. 변경은 앱 설정 슬라이더 또는 환경변수 `OLLAMA_CONTEXT_LENGTH`로 조절합니다.', ex: '저장 경로 팁: 모델 파일이 크므로 C 드라이브가 좁다면 `OLLAMA_MODELS` 환경변수로 D 드라이브에 저장하세요.' },
      { step: 'API 호환 범위 주의', title: 'OpenAI 호환 규격의 범위와 한계', desc: 'Ollama·LM Studio 모두 기본 채팅 규격(`/v1/chat/completions`)은 OpenAI SDK와 호환됩니다. 다만 제품별 고유 옵션(예: Ollama `num_ctx`), 고급 Tool Calling·비전 세부 파라미터는 차이가 있으므로 공식 문서를 확인해야 합니다.', ex: '호환성: 기본 텍스트 요약 코드는 주소만 바꿔도 잘 돌지만, 특수 기능은 각 엔진 공식 옵션을 함께 확인하세요.' }
    ],
    tools: [
      mkTool('가장 쉬운 윈도우 로컬 AI 앱', 'LM Studio', ['입문 1순위', '무료(개인·업무 확인)', '윈도우 실행 가능'],
        '검색·호환 표시·채팅·파일 첨부·Context Length 슬라이더·원클릭 로컬 서버(포트 1234)까지 입문자가 로컬 AI를 시작하기 가장 편한 앱입니다.',
        '터미널 명령어 없이 마우스 클릭으로 모델을 비교하며 채팅과 문서 요약을 바로 체험할 때',
        '설치 후 모델 검색 → 내 VRAM에 맞는 모델 다운로드 → 상단에서 모델 로드만 누르면 시작됩니다.',
        '우측 패널에서 Context Length를 필요에 맞게 조절하되, 너무 높이면 KV 캐시 때문에 VRAM이 넘칠 수 있습니다.'),
      mkTool('자동화 · 파이썬 표준 엔진', 'Ollama', ['실무 1순위', '오픈소스 무료', '윈도우 실행 가능'],
        '간단한 명령(`ollama run`)과 로컬 API(`localhost:11434`)로 파이썬·7장 통합 실습·n8n·Open WebUI와 연동되는 표준 엔진입니다.',
        '내 PC에 띄운 로컬 AI를 파이썬 자동화, 로컬 RAG, n8n과 연결해 쓰고 싶을 때',
        '설치 직후 기밀 작업 PC라면 설정에서 Cloud 비활성화(또는 `OLLAMA_NO_CLOUD=1`)와 `OLLAMA_MODELS`(D 드라이브)를 먼저 잡아두세요.',
        '긴 문서 요약 시 컨텍스트 길이는 Ollama 앱 설정 슬라이더 또는 `OLLAMA_CONTEXT_LENGTH` 환경변수로 조절합니다.'),
      mkTool('로컬 AI용 웹 채팅 UI', 'Open WebUI / Chatbox', ['UI 추천', '오픈소스 무료', '윈도우 실행 가능'],
        'Ollama 엔진에 대화 목록, 문서 첨부(RAG), 마크다운 표 화면을 붙여주는 오픈소스 프론트엔드 앱입니다.',
        'Ollama로 여러 로컬 모델을 관리하면서 편리한 대화창과 문서 검색 기능을 함께 쓰고 싶을 때',
        'Docker가 있다면 Open WebUI를, 단순 설치형 앱이 편하다면 Chatbox나 AnythingLLM을 연결하세요.',
        '연결 주소를 반드시 `http://127.0.0.1:11434` 또는 `localhost`로 확인해 외부 서버가 아닌 내 PC와 통신하는지 점검하세요.'),
      mkTool('완전 오픈소스 데스크톱 앱', 'Jan (Jan.ai)', ['오픈소스 UI', '완전 무료', '윈도우 실행 가능'],
        'LM Studio처럼 직관적인 데스크톱 화면을 제공하면서도 오픈소스로 공개되어 내부 투명성이 중요한 환경에서 대안으로 쓰입니다.',
        '오픈소스 기반 데스크톱 로컬 AI 채팅 앱을 선호할 때',
        'jan.ai에서 윈도우 설치 파일을 받아 실행하고 로컬 모델만 활성화해 사용해 보세요.',
        '클라우드 API 연결 기능도 함께 들어 있으므로 기밀 PC에서는 로컬 모델만 선택되어 있는지 확인하세요.'),
      mkTool('인기 유료 · 기업 중앙 관리 배포', 'LM Studio Enterprise / Ollama 기업 지원', ['인기 유료 TOP', '기업 배포', '사내 통제'],
        '사내 임직원 PC에 승인된 모델만 중앙 배포하고 외부 클라우드 연결 차단·감사 로그·업데이트를 관리하는 기업용 플랜입니다.',
        '개인 테스트를 넘어 다수 임직원 PC에 사내 보안 규정에 맞춰 로컬 AI를 일괄 보급할 때',
        '먼저 개인·소팀 파일럿으로 효용을 검증한 뒤 전사 배포 시 기업용 라이선스 조건을 확인하세요.', 'paid'),
      mkTool('인기 유료 · 사내 로컬 코딩 IDE 연동', 'Continue / Cursor + 사내 로컬 서버', ['인기 유료 TOP', '팀 협업', '윈도우 실행 가능'],
        '사내 로컬 AI 서버 주소를 VS Code(Continue) 등에 연결해 외부 서버 전송 없이 코드 보조를 받습니다.',
        '회사 소스코드나 업무 스크립트를 외부 코딩 AI에 보내지 않고 자동완성·설명을 받고 싶을 때',
        'Continue 확장은 무료로 Ollama 로컬 연결을 지원하며, 팀 중앙 정책 관리가 필요할 때 유료 플랜을 검토합니다.', 'paid')
    ],
    initialState: { recipe: 'chat' },
    handlers: {
      setRecipe: function (s, wiki, k) { s.recipe = k; wiki.renderMain(); },
      copyCmd: function (s, wiki) {
        var r = OLLAMA_RECIPES_3_5[s.recipe] || OLLAMA_RECIPES_3_5.chat;
        wiki.copyText(r.cmd, 'Ollama 실행 명령어/코드가 복사되었습니다.');
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('3-5');
      var cur = OLLAMA_RECIPES_3_5[s.recipe] || OLLAMA_RECIPES_3_5.chat;
      return buildUnitPage(u, wiki, {
        headline: '마우스로 바로 써보려면 LM Studio,<br/>파이썬·자동화와 연결하려면 Ollama가 표준입니다.',
        sub: '내 윈도우 PC에서 로컬 AI를 실행하는 대표 도구 Ollama와 LM Studio의 차이, 컨텍스트 길이 설정법, 그리고 기밀 PC에서 꼭 챙겨야 할 `OLLAMA_NO_CLOUD=1` 보안 설정까지 정리합니다.',
        heroRows: [
          { k: 'LM Studio vs Ollama 역할 분담', v: '<strong>LM Studio</strong>는 마우스 클릭으로 모델 비교·채팅하기 좋고, <strong>Ollama</strong>는 `localhost:11434` 로컬 API로 파이썬·7장 통합 실습·n8n에 연결하기 좋습니다.' },
          { k: '보안 필수: Ollama 클라우드 끄기', v: 'Ollama에는 외부 서버에서 도는 <code>cloud</code> 모델이 있습니다. 기밀 자료를 다룰 PC에서는 설정에서 Cloud를 끄거나 <strong><code>OLLAMA_NO_CLOUD=1</code></strong>을 설정하고 `cloud` 모델을 쓰지 마세요.' },
          { k: 'Ollama 기본 컨텍스트 (2026-12 공식)', v: 'VRAM 24GiB 미만 <strong>4k</strong>, 24~48GiB <strong>32k</strong>, 48GiB 이상 <strong>256k</strong>가 기본입니다. 변경은 앱 설정 슬라이더나 <code>OLLAMA_CONTEXT_LENGTH</code> 환경변수를 사용합니다.' }
        ],
        terms: ['로컬', 'API', 'VRAM', '컨텍스트'],
        diagTitle: '내 PC에 로컬 AI(Ollama · LM Studio)를 안전하게 세팅하는 4단계',
        diagSub: '설치 → 클라우드 비활성화·경로 설정 → 로컬 모델 다운로드 → 채팅·파이썬 연결 순서로 진행합니다.',
        svgNodes: [
          { top: '런타임 설치', mono: 'Ollama / LM Studio', title: '1. 프로그램 설치', sub: '윈도우 공식 설치 파일' },
          { top: '보안 · 환경 설정', mono: 'OLLAMA_NO_CLOUD=1', title: '2. 로컬 잠금·경로', sub: 'Cloud OFF · D드라이브 저장', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '로컬 모델 받기', mono: '체급별 GGUF · bge-m3', title: '3. 모델 내려받기', sub: 'cloud 없는 로컬 모델만' },
          { top: '업무 도구 연동', mono: 'localhost:11434', title: '4. 채팅 · 파이썬 연결', sub: '7장 실습에 바로 투입' }
        ],
        cmpTitle: 'Ollama vs LM Studio 실무 비교표',
        cmpHead: ['비교 항목', 'LM Studio', 'Ollama'],
        cmpRows: [
          ['사용 방식', '완성형 데스크톱 GUI 앱 (슬라이더 설정)', '경량 CLI + 기본 앱 + 백그라운드 로컬 API'],
          ['모델 탐색', 'Hugging Face GGUF 폭넓게 검색·비교', '공식 라이브러리 위주 간편 실행 (`cloud` 모델 제외 주의)'],
          ['API 호환성', 'OpenAI 기본 채팅 호환 (포트 1234)', 'OpenAI 기본 채팅 호환 (포트 11434) + 자체 옵션'],
          ['추천 대상', '입문자, 모델 비교, 시각적 파라미터 조절', '파이썬 자동화, 7장 통합 실습, n8n, Open WebUI']
        ],
        qas: [
          ['Q. Ollama로 모델을 쓰면 무조건 인터넷 없이 내 PC에서만 도는 것 아닌가요?', '<strong>주의하세요!</strong> 최신 Ollama에는 이름에 `cloud`가 붙은 원격 클라우드 모델이 포함되어 있습니다. 기밀 자료를 다룰 PC에서는 반드시 Ollama 설정에서 Cloud를 끄거나 환경변수 <strong><code>OLLAMA_NO_CLOUD=1</code></strong>을 설정하고 로컬 다운로드 모델만 써야 합니다.'],
          ['Q. Ollama에서 긴 문서를 넣었더니 앞내용을 잊어버려요. 어떻게 늘리나요?', 'VRAM 24GiB 미만 PC에서는 기본 컨텍스트가 <strong>4k</strong>로 잡힙니다. Ollama 앱 설정의 컨텍스트 슬라이더를 올리거나, 시스템 환경변수 <strong><code>OLLAMA_CONTEXT_LENGTH</code></strong>(예: 16384)를 지정해 재시작하면 됩니다. (늘릴수록 KV 캐시 VRAM 사용량도 커집니다.)']
        ],
        labDesc: '실전 명령어 참고 레시피입니다. `<설치할_로컬_모델명>` 자리에 3-3 표에서 고른 내 VRAM 체급 모델을 넣어 윈도우 PowerShell이나 파이썬에서 바로 실행해 보세요.',
        summary: [
          '<strong>LM Studio</strong>는 마우스 클릭으로 모델을 비교·테스트하기 좋고, <strong>Ollama</strong>는 파이썬·자동화·7장 통합 실습과 연결하는 표준 엔진입니다.',
          '기밀 PC에서는 반드시 <strong>Cloud 비활성화(`OLLAMA_NO_CLOUD=1`)</strong>를 설정하고 `cloud`가 붙은 모델은 쓰지 마세요.',
          '기본 컨텍스트는 VRAM별(<strong>4k / 32k / 256k</strong>)로 다르며, 앱 슬라이더나 <strong>`OLLAMA_CONTEXT_LENGTH`</strong>로 조절하고 OpenAI API 고급 기능 호환 차이도 확인하세요.'
        ],
        refs: [
          { name: 'Ollama 공식 컨텍스트 길이 문서', url: 'https://docs.ollama.com/context-length' },
          { name: 'Ollama FAQ (Cloud 비활성화)', url: 'https://docs.ollama.com/faq' },
          { name: 'LM Studio 공식 문서', url: 'https://lmstudio.ai/docs' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>로컬 AI 실전 작업 선택</span><span style="color:var(--blue);">RECIPE</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(OLLAMA_RECIPES_3_5).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.recipe === k ? 'active' : '') + '" onclick="wikiAct(\'3-5\',\'setRecipe\',\'' + k + '\')">' + wiki.esc(OLLAMA_RECIPES_3_5[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="tip-box"><strong>활용 · 호환 팁:</strong> ' + wiki.esc(cur.tip) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>Ollama 명령어 · 코드 예시</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'3-5\',\'copyCmd\')">코드 복사</button></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(cur.cmd) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 3-6: 폐쇄망·사내 보안과 데이터 보호 (P0-29, P0-21, P0-1~3, P1-4, P2-11, E-16 전면 반영)
  // ===========================================================================
  var DOCS_3_6 = {
    secretDoc: {
      label: '거래처 단가·원료 배합표 (1급 가상 예시)',
      level: '1급 대외비 (로컬 또는 사내 서버 전용 · 예외는 보안팀 서면 승인)',
      raw: '고객사: 가상상사 A\n품목: 시그니처 원두 블렌드 (납품 단가: 1,000원, 가상)\n배합비: 원료A 60%, 원료B 40% (가상)\n담당자: 홍길동 (010-0000-0000)',
      masked: '고객사: [거래처A]\n품목: [제품X] (납품 단가: [금액 비공개])\n배합비: [비율 비공개]\n담당자: [담당자] ([연락처 삭제])\n※ 주의: 가려도 문맥·수치 조합으로 추정될 수 있으니 1급 자료는 로컬 AI를 권장합니다.'
    },
    log: {
      label: '매장 키오스크 오류 로그 (2급 사내 한정)',
      level: '2급 사내 한정 (마스킹 후 회사 보안 규정 범위에서 사용)',
      raw: 'File: kiosk_store03.log\n2026-12-01 09:02:22 ERROR 영수증 출력 실패: 용지 없음 (code P-07)\nContact: staff@example.com',
      masked: 'File: [STORE_LOG].log\n2026-12-01 09:02:22 ERROR 영수증 출력 실패: 용지 없음 (code P-07)\nContact: [USER_EMAIL]'
    },
    public: {
      label: '매장 영업시간 안내문 · 파이썬 문법 질문 (3급)',
      level: '3급 공개 자료 (일반 클라우드 AI 자유 활용)',
      raw: '매장 영업시간 안내문(평일 08:00~21:00)을 친절한 3줄 공지로 다듬고, 파이썬 pandas로 CSV 읽는 예제 알려줘.',
      masked: '(민감 정보 없음 — 원문 그대로 클라우드 AI 사용 가능)'
    }
  };

  W.registerUnit('3-6', {
    analogy: {
      tag: '3-6 역할 비유 · 기밀 서류는 "검은 매직(마스킹)"으로 위험을 줄이거나, "사내 보안실(로컬·폐쇄망)" 안에서만 열람하기',
      text: '클라우드 AI에 사내 문서를 그대로 붙여넣는 것은 대외비 문서를 외부 복사집에 맡기는 것과 같습니다. 자료를 3등급으로 나누고, 1급은 로컬/사내 서버에서만 처리하며, 2급도 마스킹과 회사 보안 규정 확인을 거쳐야 합니다.'
    },
    videos: [
      { id: 'vVDIoGS5G9I', title: "챗GPT·제미나이 쓸 때 '이것' 모르면 회사 기밀 다 샙니다 (가명 처리·입력 금지 정보)", ch: 'YouTube · 6분' },
      { id: 'Cvt4GZayADQ', title: '회사에서 AI 안전하게 쓰는 보안 원칙 정리', ch: 'YouTube · 7분' }
    ],
    popups: [
      { step: '1단계 · 등급 분류', title: '데이터 3등급 보안 분류 (통일 기준)', desc: '① <strong>1급 대외비</strong>(배합비·도면·단가·고객명·개인정보 → 로컬 AI 또는 사내 온프레미스 서버만 허용, 예외 시 보안팀 서면 승인) ② <strong>2급 사내 한정</strong>(일반 로그·회의 메모 → 마스킹 후 규정 준수) ③ <strong>3급 공개</strong>(공개 안내문·문법 질문).', ex: '규격서 주의: 유료 ISO 규격 원문은 저작권이 있고 온라인 열람 약관상 무단 AI 활용이 금지되므로 3급 자유 자료에 넣지 말고 라이선스를 먼저 확인하세요.' },
      { step: '2단계 · 마스킹의 한계', title: '마스킹은 "위험 감소"일 뿐 완벽 보호가 아님', desc: '고객사명·연락처·이메일을 가리는 마스킹은 유출 위험을 크게 줄여 줍니다. 하지만 고유명사를 지워도 특수 수치·일정·문맥 조합으로 회사나 프로젝트가 역추정될 수 있어 1급 자료는 마스킹 후에도 외부 전송을 피해야 합니다.', ex: '검은 매직 비유: 이름만 지워도 특유의 수치가 그대로 보이면 누군지 알아볼 수 있습니다.' },
      { step: '3단계 · 폐쇄망 반입 & 로컬 검증', title: '오프라인 반입 + 실제 외부 통신 차단 확인', desc: '인터넷이 끊긴 폐쇄망에서는 외부 PC에서 설치 파일·GGUF 모델·파이썬 패키지(`.whl`)를 보안 반입 절차로 옮겨 설치합니다. 또한 Ollama는 `OLLAMA_NO_CLOUD=1`을 설정하고 방화벽으로 외부 통신 차단을 실제 검증해야 합니다.', ex: '보안 원칙: "로컬이니까 무조건 안전"이 아니라, 설정·방화벽·접근 권한까지 확인해야 비로소 안전합니다.' },
      { step: '4단계 · 섀도우 AI 금지', title: '학습 제외 · 보존 정책 · ZDR 구분 & 규정 준수', desc: '개인 무료/유료 계정은 회사 감사·권한 회수 범위 밖입니다. "학습 제외"를 켜도 일정 기간 로그가 남을 수 있으므로(보존 정책 vs ZDR), 회사 보안 가이드라인을 반드시 먼저 확인하세요.', ex: '현장 체크: 편리함 때문에 개인 계정에 회사 문서를 올리는 "섀도우 AI"가 가장 흔한 보안 사고 원인입니다.' }
    ],
    tools: [
      mkTool('민감 정보 자동 마스킹 (오픈소스)', 'Microsoft Presidio', ['보안 1순위', '완전 무료', '윈도우 실행 가능'],
        '텍스트에서 이름, 전화번호, 이메일, 계좌번호, 사내 키워드를 탐지해 `[PERSON]`, `[PHONE]` 등으로 자동 치환하는 오픈소스 전처리 도구입니다.',
        '2급 로그나 메모에서 개인정보·이메일을 빼먹지 않고 자동으로 가려두고 싶을 때',
        '파이썬에서 `presidio-analyzer`에 사내 금칙어 사전을 붙여 자동 전처리 필터로 구성합니다.',
        '마스킹은 유출 위험을 줄이는 보조 장치이며, 1급 기밀은 마스킹 대신 로컬 AI를 사용하는 것이 원칙입니다.'),
      mkTool('폐쇄망 오프라인 반입 도구', 'Ollama + `pip download` (.whl) + `docker save`', ['폐쇄망 필수', '완전 무료', '윈도우 실행 가능'],
        '인터넷이 되는 PC에서 GGUF 모델, 파이썬 패키지(`.whl`), 도커 이미지(`.tar`)를 묶어 회사 보안 반입 절차를 거쳐 폐쇄망 PC에 오프라인 설치합니다.',
        '인터넷이 차단된 연구소·공장 PC에 로컬 AI와 파이썬 자동화를 구축할 때',
        '반입 전 반드시 회사 정보보안팀의 망연계·반입 심의 절차를 준수해 파일을 옮기세요.',
        '설치 후 `OLLAMA_NO_CLOUD=1`을 설정해 클라우드 모델 오호출을 막아 두세요.'),
      mkTool('외부 통신 차단 실측 검증', 'Windows Defender 방화벽 아웃바운드 규칙', ['보안 검증', '기본 내장', '윈도우 실행 가능'],
        '로컬 AI 실행 파일의 외부 인터넷 통신(아웃바운드)을 OS 차원에서 차단하고, 실제로 외부로 패킷이 나가지 않는지 검증하는 기본 도구입니다.',
        '로컬 AI가 업데이트 확인이나 클라우드 모델 호출로 외부 통신을 하지 않도록 확실히 잠그고 싶을 때',
        '고급 보안이 포함된 Windows Defender 방화벽 → 아웃바운드 규칙에서 해당 실행 파일의 외부 연결을 차단하세요.',
        '외부 통신을 막아도 `localhost`(127.0.0.1) 내부 통신은 정상 동작하므로 오프라인 RAG와 파이썬 연동이 유지됩니다.'),
      mkTool('개인 계정 프라이버시 기본 설정', 'ChatGPT · Claude · Gemini 데이터 제어 메뉴', ['기본 습관', '무료 설정', '외부 통신'],
        '공개 자료(3급)로 학습·연습할 때도 내 입력이 공용 모델 재학습에 쓰이지 않도록 꺼두는 기본 설정입니다.',
        '3급 공개 자료나 가상 연습 데이터를 클라우드 AI에 물어볼 때 최소한의 프라이버시를 챙기고 싶을 때',
        '각 서비스 설정에서 모델 학습 참여 옵션을 끄고, 서비스별 임시 로그 보존 기간(Retention) 정책도 함께 확인하세요.',
        '주의: 이 설정을 꺼도 1급 사내 기밀 자료는 개인 계정에 입력하면 안 됩니다.'),
      mkTool('인기 유료 · 기업용 AI 보안 게이트웨이(DLP)', 'Cloudflare AI Gateway / Lakera Guard / Zscaler', ['인기 유료 TOP', '기업 보안', '실시간 통제'],
        '임직원이 외부 AI로 보내는 프롬프트에 소스코드·개인정보·금지 키워드가 포함되면 전송을 차단하거나 마스킹하고 감사 로그를 남깁니다.',
        '조직 차원에서 AI 활용을 허용하면서 기밀 유출 사고를 시스템적으로 통제·감사해야 할 때',
        '도입 전 회사 정보보안팀·인프라팀과 기존 사내 DLP 정책과의 연동 방식을 먼저 협의하세요.', 'paid'),
      mkTool('인기 유료 · 기업 계약 보안 AI 플랜', 'Microsoft 365 Copilot / ChatGPT Enterprise / Claude Enterprise', ['인기 유료 TOP', '기업 계약', '외부 통신(DPA)'],
        '학습 제외, 데이터 보존 정책 통제(또는 ZDR), 사내 접근 권한(ACL)·감사 로그를 법적 계약으로 보증하는 기업용 플랜입니다.',
        '회사 보안팀의 정식 심의를 거쳐 승인된 클라우드 AI 환경을 전사 도입할 때',
        '계약 시 "학습 제외"뿐 아니라 "데이터 보존 기간 및 ZDR 적용 범위"를 명시적으로 확인하세요.', 'paid')
    ],
    initialState: { doc: 'secretDoc', mask: true, localOnly: true },
    handlers: {
      setDoc: function (s, wiki, k) { s.doc = k; wiki.renderMain(); },
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('3-6');
      var cur = DOCS_3_6[s.doc] || DOCS_3_6.secretDoc;
      var safe = s.doc === 'public' || s.localOnly || (s.doc === 'log' && s.mask);
      var statusTxt = safe
        ? (s.localOnly ? '권장 · 로컬/사내 서버 처리 (외부 AI 서버 미전송 · PC 보안 별도 관리)' : '허용 범위 · 회사 보안 규정 확인 후 사용')
        : (s.doc === 'secretDoc' ? '위험 · 1급 대외비는 로컬 또는 사내 서버만 허용! (예외 시 보안팀 서면 승인)' : '주의 · 파일명·이메일 등 민감 정보 마스킹 필요!');
      var stCol = safe ? 'var(--green)' : (s.doc === 'secretDoc' ? 'var(--red)' : 'var(--amber)');
      return buildUnitPage(u, wiki, {
        headline: 'AI 보안의 핵심은 "무조건 금지"가 아니라<br/>등급 분류 · 로컬 격리 · 회사 규정 준수 3단계입니다.',
        sub: '사내 기밀 유출 사고의 상당수는 대외비 문서를 개인 AI 채팅창에 그대로 붙여넣으면서 발생합니다. 3등급 분류, 마스킹의 한계, 그리고 로컬 보안 검증 수칙을 정확히 익힙니다.',
        heroRows: [
          { k: '1급 대외비 통일 원칙', v: '배합비·도면·단가·고객명·개인정보는 <strong>로컬 AI 또는 사내 온프레미스 서버만 허용</strong>합니다. (예외는 회사 보안팀의 서면 승인 필수)' },
          { k: '마스킹의 역할과 한계', v: '2급 로그·메모에서 고유명사를 가리면 <strong>유출 위험을 줄여 줍니다.</strong> 단, 가려도 문맥·수치 조합으로 추정될 수 있으니 완벽 보호로 과신하지 말고 규정을 확인하세요.' },
          { k: '로컬 보안도 확인이 필요함', v: '외부 AI 서버로 보내지 않더라도 PC 분실·악성코드·접근 권한·<strong>`OLLAMA_NO_CLOUD=1`</strong> 설정과 실제 외부 통신 차단을 함께 관리해야 합니다.' }
        ],
        terms: ['로컬', 'HTTP/HTTPS', '도커', '서버'],
        diagTitle: '사내 문서가 보안 규정을 지키며 AI를 통과하는 4단계 방어선',
        diagSub: '문서 등급을 먼저 확인하고, 1급은 로컬·사내 서버로 격리하며, 2급은 마스킹과 규정 확인을 거칩니다.',
        svgNodes: [
          { top: '기밀 등급 판단', mono: '1급 · 2급 · 3급', title: '1. 문서 등급 분류', sub: '단가·배합·개인정보 확인' },
          { top: '위험 감소 전처리', mono: '고유명사·이메일 마스킹', title: '2. 민감 정보 가림', sub: '문맥 역추정 한계 인지', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '실행 환경 격리', mono: '로컬(NO_CLOUD) vs 승인망', title: '3. 안전 경로 분기', sub: '1급은 로컬·사내 서버만' },
          { top: '규정 · 통신 검증', mono: '방화벽 · 회사 정책 준수', title: '4. 안전한 업무 활용', sub: 'PC 권한·악성코드 관리' }
        ],
        cmpTitle: '자료 등급별 AI 사용 허용 가이드라인 (통일 기준)',
        cmpHead: ['보안 등급', '대표 자료 예시 (가상)', '허용되는 AI 환경'],
        cmpRows: [
          ['1급 대외비', '원료 배합비, 설계 도면, 납품 단가, 개인정보', '로컬 AI(내 PC) 또는 사내 온프레미스 서버만 허용 (예외: 보안팀 서면 승인)'],
          ['2급 사내 한정', '매장·장비 오류 로그, 일반 업무 회의 메모', '로컬 AI 권장 · 외부 사용 시 마스킹 + 회사 보안 규정 확인'],
          ['3급 공개 자료', '매장 영업시간 안내문, 파이썬 문법, 가상 연습 자료', '일반 클라우드 AI 자유 활용 (학습 제외 권장 · 유료 ISO 규격 원문은 약관 확인)']
        ],
        qas: [
          ['Q. 유료 개인 계정(Plus/Pro)은 돈을 내니 1급 사내 자료를 올려도 되나요?', '<strong>안 됩니다!</strong> 개인 유료 계정은 회사 감사 로그·권한 통제·기업 보안 계약(DPA/ZDR) 밖이므로 1급 대외비 업로드가 금지되는 경우가 대부분입니다. <strong>1급은 로컬 AI 또는 사내 온프레미스 서버만</strong> 사용하세요(예외 시 보안팀 서면 승인).'],
          ['Q. 공개된 ISO 규격 PDF는 3급(자유 활용)이니 클라우드 AI에 올려도 되나요?', '<strong>주의하세요!</strong> ISO 규격은 저작권이 있는 유료 문서이며, ISO 온라인 열람 약관(OBP)은 별도 허가 없는 AI 입력·활용을 금지합니다. 규격 원문은 반드시 저작권과 사내 라이선스 조건을 확인한 뒤 다루세요.']
        ],
        labDesc: '교육용 시뮬레이션입니다(연습용 가상 자료). 문서 등급과 보안 조치를 바꿔보며 허용 여부와 마스킹의 한계를 함께 확인해 보세요.',
        summary: [
          '<strong>1급 대외비</strong>는 로컬 AI 또는 사내 온프레미스 서버만 사용하세요(예외는 회사 보안팀 서면 승인).',
          '<strong>마스킹</strong>은 유출 위험을 줄여 주지만 문맥으로 역추정될 수 있어 100% 보호 수단이 아닙니다. 회사 보안 규정을 먼저 확인하세요.',
          '<strong>로컬 AI</strong>도 PC 권한·악성코드·<code>OLLAMA_NO_CLOUD=1</code> 설정과 실제 외부 통신 차단을 함께 관리해야 안전하며, 유료 <strong>ISO 규격 원문</strong>은 저작권·약관을 확인하세요.'
        ],
        refs: [
          { name: 'ISO 온라인 열람 약관 (AI 활용 제한)', url: 'https://www.iso.org/home/store/iso-obp-terms.html' },
          { name: 'Ollama FAQ (Cloud 비활성화)', url: 'https://docs.ollama.com/faq' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>가상 문서 &amp; 보안 조치 선택</span><span style="color:var(--blue);">SECURITY CHECK</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(DOCS_3_6).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.doc === k ? 'active' : '') + '" onclick="wikiAct(\'3-6\',\'setDoc\',\'' + k + '\')">' + wiki.esc(DOCS_3_6[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="tip-box"><strong>문서 등급:</strong> ' + wiki.esc(cur.level) + '</div>' +
              '<label class="ios-toggle-row"><span><strong>민감 정보 마스킹 적용</strong> (이름·연락처·이메일 가림)</span><input type="checkbox" class="ios-switch" ' + (s.mask ? 'checked' : '') + ' onchange="wikiAct(\'3-6\',\'toggle\',\'mask\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>로컬 AI / 사내 서버에서만 실행</strong> (외부 AI 서버 미전송)</span><input type="checkbox" class="ios-switch" ' + (s.localOnly ? 'checked' : '') + ' onchange="wikiAct(\'3-6\',\'toggle\',\'localOnly\')" /></label>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>보안 점검 결과 &amp; 입력 텍스트</span><span style="color:' + stCol + ';">' + (safe ? 'CHECK OK' : 'WARNING') + '</span></div>' +
            '<div class="lab-body">' +
              '<div style="padding:12px 14px;border-radius:12px;background:var(--card-2);border-left:4px solid ' + stCol + ';font-size:14px;font-weight:700;color:' + stCol + ';">' + wiki.esc(statusTxt) + '</div>' +
              '<pre class="code-pre">' + wiki.esc(s.mask ? cur.masked : cur.raw) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 3-7: OCR과 문서·도면 자동 텍스트화 (E-17 거래명세서/매장 배치도/영수증 교체 + OCR·파싱·VLM 한계 명시)
  // ===========================================================================
  var OCR_DOCS_3_7 = {
    invoice: {
      label: '스캔된 PDF 거래명세서 (병합 표)',
      best: 'PDF 레이아웃 파서 (Docling 등) 또는 로컬 VLM + 합계 검산',
      rawOcr: '품목 단가 수량 금액 아메리카노 원두 25,000 10 250,000 우유 3,000 40 120,000 (표 칸이 한 줄로 무너짐)',
      smartOut: '| 품목명 | 단가(원) | 수량 | 공급가액(원) |\n|---|---:|---:|---:|\n| 아메리카노 원두 | 25,000 | 10 | 250,000 |\n| 우유 1L | 3,000 | 40 | 120,000 |\n※ 추출 후 합계(370,000원)를 원본과 반드시 검산하세요.',
      cmd: '# Docling으로 스캔 PDF 거래명세서 표를 마크다운으로 추출\npip install docling\ndocling invoice.pdf --to md'
    },
    floorplan: {
      label: '스캔 매장 배치도 · 안내 그림 (치수·라벨)',
      best: '구역별 확대 크롭(Crop) + 로컬 VLM + 사람 육안 대조',
      rawOcr: '입구 3.2m 카운터 좌석A 4인 화장실 비상구 (어느 글자가 어느 구역인지 공간 관계 소실)',
      smartOut: '[구역 추출 초안]\n- 좌측 상단: 출입구(폭 3.2m 표기) 및 픽업 카운터\n- 중앙: 4인 테이블 좌석A 구역\n- 우측 하단: 비상구 표시\n※ 작은 치수·흐린 글자는 오독 가능 — 반드시 원본 그림과 대조 확인',
      cmd: '# 1) 고해상도(300 DPI) PNG로 변환 후 핵심 구역을 확대 크롭\n# 2) 로컬 VLM에 확대 이미지 전달 후 원본 치수 육안 대조'
    },
    receipt: {
      label: '매장 영수증 · 택배 라벨 대량 스캔 (1,000장)',
      best: '고속 오픈소스 OCR (PaddleOCR · EasyOCR) + 정규식 검산',
      rawOcr: 'DATE: 2026-12-01 / CODE: M-101 / QTY: 12 / TOTAL: 54,000',
      smartOut: '{"date": "2026-12-01", "code": "M-101", "qty": 12, "total": 54000}\n(고속 일괄 CSV 저장 후 빈칸·숫자 범위 이상치만 사람이 검수)',
      cmd: '# PaddleOCR 한국어 고속 일괄 추출 예시\npip install paddleocr\n# 폴더 내 영수증 이미지를 순회해 CSV로 일괄 정리'
    }
  };

  W.registerUnit('3-7', {
    analogy: {
      tag: '3-7 역할 비유 · 글자만 빠르게 받아 적는 "속기사(OCR)" vs 표 구조까지 살리는 "편집자(PDF 파서)" vs 그림 맥락을 읽는 "독해 비서(VLM)"',
      text: '스캔 PDF는 컴퓨터 눈에 그냥 사진이라 검색도 복사도 안 됩니다. 단순 글자 추출(OCR), 표·문단 구조 복원(PDF 파서), 그림·배치 맥락 이해(VLM) 세 기술의 역할과 인식 한계를 구분해 조합해야 합니다.'
    },
    videos: [
      { id: 'NuvwS_VOo28', title: '사내 문서 AI가 PDF 표를 못 읽는 이유 3가지 — 마크다운 변환과 OCR', ch: 'YouTube · 6분' },
      { id: 'W-OYh5Lsi6Y', title: '파이썬으로 PDF 텍스트 원하는 대로 뽑아내기', ch: '다비드스튜디오 · 11분' }
    ],
    popups: [
      { step: '01 · 디지털 vs 스캔 판별', title: 'PDF 파싱 vs OCR 적용 기준', desc: '워드·한글에서 바로 저장한 디지털 PDF는 OCR 없이 PDF 파서(`PyMuPDF` 등)로 빠르고 정확히 텍스트를 뽑습니다. 마우스 드래그 복사가 안 되는 스캔 이미지 PDF만 OCR이나 VLM을 씁니다.', ex: '1초 판별법: PDF에서 글자를 마우스로 드래그해 복사가 안 되면 스캔 사진 PDF입니다.' },
      { step: '02 · OCR의 역할과 한계', title: '빠른 문자 추출 — 단, 표·손글씨·기울기 취약', desc: '전통 OCR은 글자를 빠르게 텍스트로 바꾸지만, 복잡한 병합 표의 열이 밀리거나 흐린 스캔·손글씨·숫자(`0↔O`, `1↔l`, `6↔8`) 오독이 발생하기 쉽습니다.', ex: '보완법: 최소 300 DPI 해상도와 기울기 보정을 먼저 적용하고 추출 후 합계 검산을 붙입니다.' },
      { step: '03 · PDF 파서 · VLM의 역할과 한계', title: '표 구조 복원(Docling) & 시각 이해(VLM)', desc: '레이아웃 파서(Docling 등)는 제목과 병합 표를 마크다운으로 살리고, VLM은 배치도·그래프 맥락을 읽습니다. 단, VLM도 아주 작은 글자·겹친 선·저해상도 이미지는 오독하거나 그럴듯하게 추정할 수 있습니다.', ex: '실무 정석: 큰 그림·배치도는 반드시 핵심 구역을 확대 크롭(Crop)해 넘기고 중요 숫자는 사람이 원본과 대조합니다.' },
      { step: '04 · 검산 파이프라인', title: '자동 범위 체크 + 사람 최종 확인', desc: '단가×수량=금액 일치 여부, 날짜 형식, 빈칸(NaN) 여부를 파이썬으로 자동 검산해 이상한 행만 사람이 확인하면 오독 사고를 크게 줄일 수 있습니다.', ex: '품질 관리: 추출 자동화 뒤에는 항상 "검산 코드 5줄 + 이상치 육안 확인"을 짝지어 두세요.' }
    ],
    tools: [
      mkTool('복잡한 PDF 표 파싱 오픈소스', 'Docling (IBM 오픈소스)', ['실무 1순위', '완전 무료', '윈도우 실행 가능'],
        'PDF·DOCX·PPTX·스캔 문서 속 2단 편집과 병합 표를 깔끔한 마크다운·JSON으로 로컬 변환해 주는 오픈소스 문서 파서입니다.',
        '거래명세서나 사내 매뉴얼 PDF를 외부 전송 없이 로컬 PC에서 RAG용 마크다운으로 변환할 때',
        '파이썬에서 `pip install docling` 설치 후 `docling 문서.pdf --to md` 한 줄로 변환을 시험해 보세요.',
        '복잡하게 겹친 표나 저화질 스캔본은 일부 셀이 어긋날 수 있으므로 변환된 `.md` 표를 눈으로 한 번 점검하세요.'),
      mkTool('고속 다국어 오픈소스 OCR', 'PaddleOCR / EasyOCR', ['대량 고속', '완전 무료', '윈도우 실행 가능'],
        '한국어·영어·숫자를 가벼운 PC에서도 빠르게 뽑아내는 오픈소스 OCR 엔진입니다. 영수증·라벨 같은 대량 정형 이미지 처리에 유리합니다.',
        '수백~수천 장의 영수증·택배 라벨·단순 스캔본에서 글자와 좌표를 빠르게 뽑아 CSV로 정리할 때',
        '파이썬에서 `pip install paddleocr` 설치 후 한국어 옵션으로 폴더 내 이미지를 일괄 처리합니다.',
        '복잡한 표 구조 복원에는 Docling을, 그림·배치 맥락 해석에는 VLM을 쓰는 편이 적합합니다.'),
      mkTool('로컬 비전 텍스트·표 추출', '로컬 VLM (Ollama · LM Studio) / MinerU', ['시각·배치 추천', '완전 무료', '윈도우 실행 가능'],
        '글자뿐 아니라 그래프, 메뉴판, 배치도 이미지의 맥락을 함께 읽어 마크다운·JSON으로 정리합니다.',
        '스캔 표나 매장 배치도·도표 이미지를 외부 전송 없이 로컬 PC에서 분석·정리할 때',
        'LM Studio나 Ollama에서 최신 비전 지원 오픈웨이트 모델을 내려받아 확대 크롭 이미지를 첨부해 보세요.',
        'VLM은 흐린 숫자를 추측해 채울 위험이 있으므로 "불확실한 숫자는 [확인 필요]로 표기" 규칙을 함께 넣으세요.'),
      mkTool('디지털 PDF 초고속 추출', 'PyMuPDF (fitz) / MarkItDown (MS)', ['초경량 필수', '완전 무료', '윈도우 실행 가능'],
        '스캔 사진이 아닌 일반 디지털 PDF·워드·엑셀·PPT에서 OCR 없이 빠르게 텍스트와 마크다운을 추출합니다.',
        '이미 글자 복사가 되는 디지털 PDF 보고서 수백 개에서 필요한 텍스트만 빠르게 모을 때',
        '항상 PyMuPDF로 텍스트가 추출되는지 먼저 확인하고, 글자가 비어 있는 스캔 페이지에만 OCR/VLM을 돌리면 속도가 훨씬 빨라집니다.',
        '디지털 PDF에서도 표 선이 이미지로 그려진 경우가 있으므로 표가 많은 문서는 Docling과 결과를 비교해 보세요.'),
      mkTool('인기 유료 · 한국어 문서 파싱 API', 'Upstage Document Parse / NAVER CLOVA OCR', ['인기 유료 TOP', '한국어 강점', '외부 통신 API'],
        '까다로운 한국어 스캔 서류·기울어진 문서·복잡한 병합 표를 높은 정확도의 HTML/JSON으로 변환하는 전문 문서 AI API입니다.',
        '오픈소스 파서로 표가 자꾸 깨지는 비기밀(또는 보안 승인된) 한글 스캔 서류를 대량 처리할 때',
        '무료 체험 크레딧으로 샘플 서류 2~3장을 먼저 돌려 오픈소스(Docling)와 정확도·비용을 비교해 보세요.', 'paid'),
      mkTool('인기 유료 · 사무용 PDF OCR 편집기', 'Adobe Acrobat Pro / ABBYY FineReader', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        '코딩 없이 윈도우 앱에서 스캔 PDF를 검색 가능한 PDF나 Word·Excel 표로 바로 변환해 주는 사무용 대표 도구입니다.',
        '파이썬 스크립트 없이 사무실에서 스캔 서류를 바로 엑셀·워드로 고쳐 써야 할 때',
        '변환된 엑셀 표의 합계와 소수점은 반드시 원본과 검산해 오독을 걸러내세요.', 'paid')
    ],
    initialState: { doc: 'invoice' },
    handlers: {
      setDoc: function (s, wiki, k) { s.doc = k; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('3-7');
      var cur = OCR_DOCS_3_7[s.doc] || OCR_DOCS_3_7.invoice;
      return buildUnitPage(u, wiki, {
        headline: '스캔 PDF와 이미지는 컴퓨터 눈에 그냥 "사진"입니다 —<br/>PDF 파서 · OCR · VLM의 역할과 한계를 알고 조합해야 합니다.',
        sub: '거래명세서 표, 매장 배치도, 영수증 스캔본처럼 복사되지 않는 문서를 엑셀과 RAG(7-3) 재료로 바꾸는 핵심 기술 3가지의 차이와 인식 오독을 막는 검산 습관을 익힙니다.',
        heroRows: [
          { k: '3가지 기술의 역할 구분', v: '<strong>PDF 파서</strong>(디지털 문서·표 구조 복원) · <strong>OCR</strong>(스캔 이미지 대량 문자 추출) · <strong>VLM</strong>(그림·배치도·표 맥락 이해).' },
          { k: '인식 한계 꼭 기억하기', v: '저해상도, 기울어진 스캔, 손글씨, 아주 작은 숫자(`0/O`, `6/8`)는 어떤 엔진도 오독할 수 있으며 VLM은 흐린 숫자를 추정할 위험이 있습니다.' },
          { k: '정확도를 높이는 3단계 습관', v: '① 300 DPI 고해상도 변환 ② 복잡한 그림은 핵심 구역 확대 크롭 ③ 추출 후 파이썬 합계·범위 검산 + 사람 확인!' }
        ],
        terms: ['OCR', 'VLM', 'RAG', '로컬'],
        diagTitle: '스캔 문서 · 이미지가 검산된 텍스트·표로 바뀌는 4단계',
        diagSub: '디지털 PDF인지 스캔인지 먼저 나누고, 문서 형태에 맞는 엔진과 검산 단계를 연결합니다.',
        svgNodes: [
          { top: '문서 유형 판별', mono: '디지털 vs 스캔 이미지', title: '1. 유형 확인', sub: '드래그 복사 가능 여부 체크' },
          { top: '해상도 · 구역 보정', mono: '300 DPI · 영역 크롭', title: '2. 이미지 전처리', sub: '작은 글자 뭉개짐 완화', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '적합 엔진 선택', mono: 'Docling / OCR / VLM', title: '3. 텍스트·표 추출', sub: '표 구조 · 문단 계층 복원' },
          { top: '오독 방지 검산', mono: '합계 검증 + 사람 대조', title: '4. 검증 후 활용', sub: '엑셀 · RAG(7-3) 투입' }
        ],
        cmpTitle: 'PDF 파서 vs 전통 OCR vs 멀티모달 VLM 비교',
        cmpHead: ['기술', '잘하는 일', '인식 한계 · 주의점'],
        cmpRows: [
          ['PDF 파서 (PyMuPDF·Docling)', '디지털 텍스트 초고속 추출, 병합 표 마크다운 복원', '저화질 스캔·손글씨·그림 맥락 해석에는 한계'],
          ['전통 OCR (PaddleOCR)', '영수증·라벨 등 대량 이미지의 빠른 문자 추출', '복잡한 병합 표 열 밀림, 위치·맥락 이해 약함'],
          ['멀티모달 VLM', '배치도·그래프·메뉴판의 공간 관계와 의미 이해', '속도가 느리고, 아주 작은 글자·숫자 오독 및 추정 위험']
        ],
        qas: [
          ['Q. 스캔 PDF를 그대로 RAG(7-3)에 넣었는데 검색이 전혀 안 돼요!', '스캔 PDF 안에는 텍스트 글자가 0자이기 때문입니다. 반드시 <strong>Docling이나 OCR을 먼저 거쳐 텍스트·마크다운으로 변환한 뒤</strong> RAG 색인을 만들어야 검색됩니다.'],
          ['Q. 숫자 오독(예: 54,000을 54,800으로 읽음)을 막는 가장 확실한 방법은 뭔가요?', '자동화 스크립트 뒤에 <strong>"단가 × 수량 = 공급가액" 같은 수학 검산 규칙</strong>을 붙여 불일치 행만 빨간 표시로 띄우고, 중요 수치는 반드시 원본과 사람이 최종 대조하세요.']
        ],
        labDesc: '교육용 시뮬레이션입니다(연습용 가상 자료). 문서 유형 3가지를 골라 단순 OCR의 한계와 최신 파서·VLM 구조화 결과 및 실행 명령을 비교해 보세요.',
        summary: [
          '<strong>디지털 PDF는 파서</strong>, <strong>대량 영수증은 OCR</strong>, <strong>복잡한 표는 Docling</strong>, <strong>배치도·그림 맥락은 VLM</strong>으로 역할을 나눕니다.',
          '어떤 OCR·VLM도 저해상도·손글씨·미세 숫자에서 오독할 수 있으므로 <strong>300 DPI·확대 크롭</strong>으로 전처리하세요.',
          '추출 결과를 그대로 믿지 말고 <strong>합계·형식 자동 검산 + 사람 원본 대조</strong>를 반드시 거치세요.'
        ],
        refs: [
          { name: 'IBM Docling 공식 문서', url: 'https://docling-project.github.io/docling/' },
          { name: 'PaddleOCR 공식 저장소', url: 'https://github.com/PaddlePaddle/PaddleOCR' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>스캔 문서 유형 선택</span><span style="color:var(--blue);">DOCUMENT TYPE</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(OCR_DOCS_3_7).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.doc === k ? 'active' : '') + '" onclick="wikiAct(\'3-7\',\'setDoc\',\'' + k + '\')">' + wiki.esc(OCR_DOCS_3_7[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="tip-box" style="border-left:3px solid var(--blue);"><strong>권장 접근 방식:</strong><br/>' + wiki.esc(cur.best) + '</div>' +
              '<div class="tip-box" style="border-left:3px solid var(--red);"><strong>전통 단순 OCR 결과 예시 (구조 손실):</strong><br/>' + wiki.esc(cur.rawOcr) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>구조화 추출 예시 &amp; 실행 명령</span><span style="color:var(--green);">STRUCTURED</span></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(cur.smartOut) + '</pre>' +
              '<pre class="code-pre" style="color:#30D158;">' + wiki.esc(cur.cmd) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 3-8: 온프레미스 사내 AI 서버 구성 (P1-1 체급 중심, P1-8 2026-12 시세 재확인·TCO 운영비 명시)
  // ===========================================================================
  var SERVERS_3_8 = {
    small: {
      label: '소규모 팀 (3~10명 · 파일럿)',
      hw: '워크스테이션 1대 · 24~32GB급 GPU 1장 + RAM 64GB',
      engine: 'Ollama(클라우드 OFF) + Open WebUI(Docker) + Docling RAG',
      models: '16GB~24GB급 오픈웨이트 모델(3-3 표 참고) + BGE-M3 임베딩',
      budget: '참고 추정 범위: 수백만 원대 후반 (2026-12 기준 · GPU 시세 변동 커 견적 시점 재확인 필수)',
      tco: 'API 종량비 0원 / 단, 장비 감가상각·전기료·초기 세팅 및 업데이트 관리 인건비 별도 발생',
      note: '소규모 부서 파일럿으로 효용을 먼저 검증하기 좋은 구성입니다. 동시 접속 2~3명 내외에 적합합니다.'
    },
    mid: {
      label: '중규모 부서 (15~40명 · 정식 운영)',
      hw: '랙 서버 1대 · 32~48GB급 GPU × 2장(64~96GB VRAM) + RAM 128GB+',
      engine: 'vLLM (병렬 다중 처리) + Open WebUI + pgvector/Qdrant + 사내 HTTPS',
      models: '24GB급 이상 고성능 추론 모델 + 로컬 VLM 동시 상주',
      budget: '참고 추정 범위: 수천만 원대 (2026-12 기준 · 서버·GPU 시세에 따라 편차 큼, 견적 재확인 필수)',
      tco: 'API 종량비 0원 / 전산실 전력·냉각·백업·장애 대응 운영 인력 고려 필수',
      note: '동시 접속자가 5~10명을 넘으면 Ollama 대신 Continuous Batching을 지원하는 vLLM 엔진이 대기 시간 단축에 유리합니다.'
    },
    ent: {
      label: '전사 도입 (50~200명+ · 고가용성)',
      hw: '엔터프라이즈 GPU 서버 클러스터 (다중 고대역폭 서버 GPU)',
      engine: 'vLLM + LiteLLM 게이트웨이 + 사내 SSO(AD) 인증 + 권한(ACL) · 감사 로그',
      models: '대형 추론 모델 + 부서별 격리 RAG 지식창고 + n8n 자동화 연계',
      budget: '참고 추정 범위: 억 단위 이상 (2026-12 기준 · 견적 시점 재확인, 프라이빗 VPC 클라우드와 TCO 비교 권장)',
      tco: '초기 장비비 + 전담 인프라·보안 운영비 + 하드웨어 유지보수 계약(SLA) 포함 산정 필요',
      note: '전사 규모에서는 GPU 성능 못지않게 부서별 문서 열람 권한(ACL), SSO 로그인, 장애 이중화 설계가 성패를 가릅니다.'
    }
  };

  W.registerUnit('3-8', {
    analogy: {
      tag: '3-8 역할 비유 · 각자 책상 커피머신(개인 PC) 대신, "라운지 공용 에스프레소 머신(사내 AI 서버)" 1대 설치하기',
      text: '팀원 모두에게 고가 GPU PC를 사줄 필요 없이, 사내 전산실에 AI 서버 1대를 띄우고 사내 웹 주소(Open WebUI)를 열어주면 일반 사무용 노트북에서도 브라우저로 안전하게 사내 AI를 함께 쓸 수 있습니다.'
    },
    videos: [
      { id: 'R5yzRFqEGWE', title: 'AI 구독료 월 60만원 내다가, 내 PC에 로컬 LLM 깔았습니다 (Ollama + Open WebUI)', ch: '혼자 굴리는 AI · 8분' },
      { id: 'ULDIMDuDY3A', title: '프라이빗 로컬 AI 구축하기', ch: 'SBNURI · 8분' }
    ],
    popups: [
      { step: '01 · 사내 웹 포털', title: 'Open WebUI (직원용 브라우저 화면)', desc: '직원들은 별도 프로그램 설치 없이 사내 주소(`https://ai.company.local`)로 접속해 친숙한 채팅 화면과 부서 공용 RAG 문서를 사용합니다.', ex: '라운지 비유: 사내 계정으로 로그인해 브라우저에서 바로 쓰는 공용 AI 포털입니다.' },
      { step: '02 · 보안 · 사용량 통제', title: 'Nginx/Caddy HTTPS + 사내 SSO + LiteLLM', desc: '사내 내부망 IP에서만 접속을 허용하고, 사내 계정 인증(LDAP/SSO)·HTTPS 암호화·부서별 사용량 감사 로그를 함께 구성합니다.', ex: '출입 통제: 회사 내부망과 사원증 인증을 통과한 직원만 접근할 수 있는 보안 게이트입니다.' },
      { step: '03 · 동시 접속 엔진', title: 'Ollama(소규모) vs vLLM(다중 접속)', desc: '소규모 팀(동시 1~3명)은 Ollama가 관리가 쉽고, 10명 이상 동시 질문이 몰리면 요청을 병렬 묶음 처리하는 `vLLM`으로 전환해야 대기 시간이 줄어듭니다.', ex: '머신 비유: 한 잔씩 내리는 소형 머신(Ollama) vs 여러 잔을 동시에 추출하는 업소용 머신(vLLM)입니다.' },
      { step: '04 · 전체 운영비(TCO) 비교', title: 'API 비용 0원 ≠ 총운영비 0원', desc: '온프레미스 서버는 외부 API 요금이 없지만 초기 장비비, 감가상각(3~5년), 전산실 전력·냉각비, 업데이트·장애 대응 인건비가 듭니다. 클라우드 기업 플랜과 3년 총운영비(TCO)로 비교해 결정하세요.', ex: '경영 판단: 소규모 파일럿 워크스테이션 1대로 실제 활용률을 먼저 증명한 뒤 확대하는 것이 안전합니다.' }
    ],
    tools: [
      mkTool('사내 AI 웹 포털 UI 1위', 'Open WebUI (Docker)', ['사내 구축 1순위', '오픈소스 무료', '윈도우·리눅스'],
        '친숙한 채팅 UI, 관리자 가입 승인, 부서별 Knowledge(RAG) 공유, 모델별 권한 관리를 제공하는 사내 AI 포털 표준 프론트엔드입니다.',
        '사내 GPU 서버 1대에 부서원 모두가 브라우저로 접속해 쓰는 사내 AI 포털을 구축할 때',
        'Docker Compose 파일로 Open WebUI + Ollama/vLLM을 함께 띄우고 사내 IP 방화벽으로 보호하세요.',
        '관리자 패널에서 "신규 가입 시 관리자 승인 필수"를 켜두어 인가된 부서원만 사용하게 통제하세요.'),
      mkTool('다중 접속 고속 추론 엔진', 'vLLM (오픈소스)', ['중·대규모 표준', '완전 무료', '리눅스·도커'],
        'Continuous Batching과 PagedAttention 기술로 여러 직원이 동시에 질문해도 GPU 처리량을 높여 대기 시간을 줄여 주는 서버용 추론 엔진입니다.',
        '부서원 10명 이상이 동시에 사내 AI 서버에 접속해 Ollama 대기열이 길어질 때',
        '리눅스 GPU 서버에서 공식 Docker 이미지(`vllm/vllm-openai`)로 띄우고 Open WebUI에 연결합니다.',
        'OpenAI 기본 API 규격을 지원해 사내 파이썬·n8n 자동화에서도 동일한 주소로 호출할 수 있습니다.'),
      mkTool('모델 라우터 · 감사 로그', 'LiteLLM Proxy (오픈소스)', ['운영 관리 필수', '완전 무료', '도커'],
        '사내 로컬 엔진(vLLM/Ollama)과 승인된 클라우드 API를 단일 주소로 묶고, 부서별 가상 키·호출 한도·감사 로그를 중앙 관리합니다.',
        '부서별 사내 AI 활용량 통계를 뽑거나 모델을 교체할 때 앱 설정을 건드리지 않고 전환하고 싶을 때',
        'Open WebUI와 추론 엔진 사이에 LiteLLM Proxy를 두면 향후 모델 세대 교체가 매우 매끄러워집니다.',
        '외부 클라우드 모델을 연결하지 않을 경우 사내망 전용 라우터로만 제한해 구성하세요.'),
      mkTool('컨테이너 관리 대시보드', 'Docker Compose + Portainer / Dockge', ['인프라 필수', '무료 오픈소스', '도커'],
        'Open WebUI, vLLM/Ollama, 벡터 DB, n8n을 YAML 설정 1장으로 관리하고 웹 화면에서 로그 확인과 재시작을 처리합니다.',
        '전담 인프라 인력이 적은 팀에서 사내 AI 컨테이너 묶음을 안정적으로 운영·백업할 때',
        '볼륨 데이터(대화·문서 DB)는 사내 NAS 등으로 정기 자동 백업 스케줄을 반드시 걸어두세요.',
        '관리 대시보드 포트는 반드시 관리자 IP에서만 열리도록 방화벽 규칙을 설정하세요.'),
      mkTool('인기 유료 · 기업용 AI 서버 하드웨어', 'NVIDIA 인증 서버 (Dell · Supermicro 등)', ['인기 유료 TOP', '엔터프라이즈', '기술 보증'],
        '24시간 연속 부하를 견디는 서버 전용 냉각·전원 이중화·ECC 메모리와 공식 하드웨어 A/S를 제공하는 전산실 표준 장비입니다.',
        '파일럿을 마치고 전사 정식 서비스용으로 3~5년 안정 운영할 서버 장비를 도입할 때',
        'GPU 가격과 수급 변동이 크므로 도입 시점(2026-12 이후)에 복수 벤더 공식 견적과 3년 TCO를 반드시 재확인하세요.', 'paid'),
      mkTool('인기 유료 · 기업 기술 지원 패키지', 'NVIDIA AI Enterprise / Open WebUI Enterprise', ['인기 유료 TOP', '연간 구독', 'SLA 지원'],
        '오픈소스 스택 위에 기업용 SLA 기술 지원, 보안 패치 보증, 사내 권한 시스템(ACL) 정밀 연동을 패키지로 제공합니다.',
        '내부 전산 인력만으로 오픈소스 보안 패치와 장애 대응을 감당하기 어려울 때',
        '먼저 무료 오픈소스 파일럿으로 실제 부서 활용률과 절감 시간을 검증한 뒤 도입을 판단하세요.', 'paid')
    ],
    initialState: { tier: 'small' },
    handlers: {
      setTier: function (s, wiki, k) { s.tier = k; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('3-8');
      var cur = SERVERS_3_8[s.tier] || SERVERS_3_8.small;
      return buildUnitPage(u, wiki, {
        headline: '직원마다 고가 GPU PC를 살 필요 없습니다 —<br/>공용 사내 AI 서버 1대로 전 부서가 브라우저에서 안전하게 씁니다.',
        sub: '개인 PC 로컬 실험에서 팀 공용 온프레미스 서버로 확장할 때 필요한 4계층 구조, Ollama vs vLLM 분기점, 그리고 GPU 시세 변동과 총운영비(TCO)를 고려한 현실적 설계 기준을 정리합니다.',
        heroRows: [
          { k: '사내 공용 서버의 핵심 장점', v: '직원 노트북 사양이 낮아도 사내 브라우저 주소로 접속해 중·대형 로컬 모델과 부서 공용 RAG를 외부 AI 서버 전송 없이 함께 사용합니다.' },
          { k: '규모별 엔진 분기점', v: '소규모 파일럿(동시 1~3명)은 <strong>Ollama</strong>로 간편하게 시작하고, 동시 접속이 많아지면 병렬 처리 엔진인 <strong>vLLM</strong>으로 확장합니다.' },
          { k: '예산과 전체 운영비(TCO) 주의', v: 'API 호출비는 0원이지만 <strong>장비 구매비(시세 변동 큼 · 견적 시점 재확인) · 전력 · 백업 · 관리 인건비</strong>를 포함해 클라우드 기업 플랜과 비교해야 합니다.' }
        ],
        terms: ['서버', '로컬', '도커', 'HTTP/HTTPS'],
        diagTitle: '사내 온프레미스 AI 서버 표준 4계층 아키텍처',
        diagSub: '사내 브라우저 요청이 보안 게이트를 거쳐 GPU 추론 엔진과 부서 문서 DB로 연결되는 구조입니다.',
        svgNodes: [
          { top: '직원 접속 포털', mono: 'Open WebUI (브라우저)', title: '1. 사내 AI 포털', sub: '일반 노트북에서 접속' },
          { top: '보안 · 감사 통제', mono: 'HTTPS · SSO · LiteLLM', title: '2. 사내 보안 게이트', sub: '사내 IP · 계정 · 사용량', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: 'GPU 추론 엔진', mono: 'Ollama / vLLM', title: '3. 추론 엔진', sub: '규모에 맞춰 병렬 처리' },
          { top: '지식 · 자동화', mono: 'RAG DB · n8n', title: '4. 부서 지식 허브', sub: '공용 매뉴얼 · 자동화 연계' }
        ],
        cmpTitle: '개인 로컬 PC vs 사내 온프레미스 서버 vs 기업 클라우드 비교',
        cmpHead: ['구분', '비용 구조 (TCO 관점)', '가장 어울리는 단계'],
        cmpRows: [
          ['개인 PC 로컬 AI', '기존 PC 활용 · API비 0원', '1인 학습 · 개인 기밀 문서 요약 · 7장 파일럿'],
          ['사내 온프레미스 서버', '초기 장비비 + 전력/운영비 · API비 0원', '폐쇄망 조직, 부서 공용 대외비 문서 RAG 운영'],
          ['기업 보안 클라우드', '초기 장비비 0원 · 인원/사용량 과금', '서버 관리 인력 부족, 최상위 추론 성능 최우선']
        ],
        qas: [
          ['Q. 회사에 남는 고사양 워크스테이션 PC를 팀 파일럿 서버로 써도 되나요?', '<strong>좋은 출발점입니다!</strong> VRAM 16~24GB급 NVIDIA GPU가 이미 있다면 추가 장비 구매 없이 Docker로 Ollama(클라우드 OFF) + Open WebUI를 올려 4주 파일럿 효과를 먼저 검증해 볼 수 있습니다. (단, 사내 IT·보안팀 사전 협의 필수)'],
          ['Q. 여기 적힌 예산 범위만 보고 바로 품의를 올려도 되나요?', '<strong>아니요!</strong> GPU와 서버 부품 가격은 환율과 시장 수급에 따라 변동 폭이 매우 큽니다. 본문의 범위는 <strong>2026-12 기준 대략적 규모 감각</strong>일 뿐이므로, 실제 품의 전 반드시 복수 업체의 최신 견적과 전력·유지보수 비용을 재확인하세요.']
        ],
        labDesc: '교육용 설계 참고 시뮬레이션입니다(2026-12 기준). 예상 사용자 규모를 선택해 권장 하드웨어 방향, 소프트웨어 스택, 총운영비(TCO) 체크포인트를 확인해 보세요.',
        summary: [
          '<strong>Open WebUI + Ollama/vLLM + Docker</strong> 조합으로 사내 내부망 전용 AI 포털을 오픈소스 기반으로 구축할 수 있습니다.',
          '소규모 파일럿은 <strong>Ollama</strong>, 다중 동시 접속은 <strong>vLLM</strong>을 선택하고 사내 IP 제한·HTTPS·정기 백업을 함께 설계하세요.',
          'GPU 가격은 변동이 크므로 <strong>견적 시점에 재확인</strong>하고, API 비용뿐 아니라 <strong>장비·전력·관리 인건비(TCO)</strong> 전체로 도입 타당성을 검토하세요.'
        ],
        refs: [
          { name: 'Open WebUI 공식 문서', url: 'https://docs.openwebui.com/' },
          { name: 'vLLM 공식 문서', url: 'https://docs.vllm.ai/' }
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>사내 AI 서버 규모 선택</span><span style="color:var(--blue);">SIZING</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(SERVERS_3_8).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.tier === k ? 'active' : '') + '" onclick="wikiAct(\'3-8\',\'setTier\',\'' + k + '\')">' + wiki.esc(SERVERS_3_8[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="tip-box"><strong>설계 핵심 포인트:</strong> ' + wiki.esc(cur.note) + '</div>' +
              '<div class="tip-box"><strong>총운영비(TCO) 체크:</strong> ' + wiki.esc(cur.tco) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>사내 AI 서버 참고 청사진 (2026-12 기준)</span><span style="color:var(--green);">BLUEPRINT</span></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">• 권장 하드웨어 방향:\n  ' + wiki.esc(cur.hw) + '\n\n• 소프트웨어 스택:\n  ' + wiki.esc(cur.engine) + '\n\n• 추천 모델 방향:\n  ' + wiki.esc(cur.models) + '\n\n• 예산 안내:\n  ' + wiki.esc(cur.budget) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });
})(window.WIKI);