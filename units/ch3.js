/**
 * 나만의 IT·AI 백과사전 — CHAPTER 03 모듈 (units/ch3.js)
 * 포함 단원: 3-1 ~ 3-8 (로컬 AI·보안·하드웨어 전체 8개 단원 풀버전 완료)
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

  // 공통 5섹션 단원 레이아웃 빌더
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
  // UNIT 3-1: 클라우드 AI vs 로컬 AI 비교
  // ===========================================================================
  function diagnose3_1(s) {
    if (s.airgap || (s.secret && !s.topIQ)) {
      return {
        pick: '로컬 AI (Ollama · LM Studio · 사내 GPU)',
        color: 'var(--green)',
        stack: 'Qwen 2.5 / Gemma 3 (로컬 실행) + AnythingLLM (로컬 RAG)',
        reason: '기밀 도면·성적서·폐쇄망 조건이 걸려 있으므로 데이터가 외부로 한 바이트도 나가지 않는 로컬 AI가 유일하고 안전한 정답입니다. 반복 호출 비용도 0원입니다.'
      };
    }
    if (s.secret && s.topIQ) {
      return {
        pick: '하이브리드 (기밀 마스킹/로컬 + 기업 보안 클라우드 API)',
        color: 'var(--amber)',
        stack: '1차 기밀·분류는 로컬 AI / 고난도 추론은 Zero-Data-Retention 기업용 클라우드',
        reason: '최상위 추론 성능과 기밀 보호가 동시에 필요할 때는 ① 기밀 품번·수치를 마스킹해 기업용 클라우드에 묻거나 ② 사내 전용 온프레미스 대형 서버를 검토합니다.'
      };
    }
    if (s.bulkFree) {
      return {
        pick: '로컬 AI (대량 무료 반복 처리 특화)',
        color: 'var(--green)',
        stack: 'Ollama 로컬 API + Python 일괄 처리 스크립트',
        reason: '수천 건의 로그 분류·번역·요약을 매일 반복하면 클라우드 API 요금이 눈덩이처럼 불어납니다. 내 PC GPU로 밤새 돌리는 로컬 AI가 유지비 0원으로 압도적 가성비입니다.'
      };
    }
    return {
      pick: '클라우드 AI (Gemini · Claude · ChatGPT)',
      color: 'var(--blue)',
      stack: '일반 리서치·복잡한 코딩·기획은 최신 상용 클라우드 LLM 활용',
      reason: '사내 기밀이 포함되지 않은 일반 개발·기획·리서치에서는 수천억 파라미터급 최신 클라우드 AI가 고가 장비 구매 없이도 압도적인 지능과 속도를 제공합니다.'
    };
  }

  W.registerUnit('3-1', {
    analogy: {
      tag: '3-1 역할 비유 · 최고급 외부 호텔 셰프(클라우드 AI) vs 내 집 주방 전용 요리사(로컬 AI)',
      text: '외부 호텔 셰프(클라우드 AI)는 최고급 요리를 바로 내오지만 재료를 밖으로 보내야 하고 주문마다 돈을 냅니다. 내 집 요리사(로컬 AI)는 주방 크기(PC 사양) 제한은 있지만 비밀 레시피가 밖으로 절대 새지 않고 추가 요금이 0원입니다.'
    },
    videos: [
      { id: 'lnuHqoM9c_0', title: '로컬 LLM 이 도대체 뭔데 - 세상에서 가장 쉬운 설명', ch: '허수아비 · 15분' },
      { id: 'KalfC-2x-CQ', title: '로컬 LLM 구축해볼까 고민하고 계세요? 현실적인 장단점 1분 정리', ch: 'ZeroCho TV · 2분' }
    ],
    popups: [
      { step: '외부 대형 센터', title: '클라우드 AI (Gemini · Claude · GPT)', desc: '수백억 원대 데이터센터 GPU에서 돌아가는 초대형 모델을 인터넷으로 빌려 씁니다. 지능과 최신성이 압도적이지만 내 입력이 외부 서버를 거칩니다.', ex: '요리 비유: 미슐랭 셰프에게 재료를 택배로 보내 요리를 받아먹는 방식입니다. 최고 품질이지만 사내 대외비 재료는 보낼 수 없습니다.' },
      { step: '내 책상 PC 내부', title: '로컬 AI (Ollama · LM Studio)', desc: '공개된 오픈웨이트 모델을 내 PC 하드디스크에 내려받아 내 그래픽카드(GPU)로 직접 실행합니다. 와이파이를 꺼도 100% 작동합니다.', ex: '요리 비유: 우리 집 주방에서 직접 요리하므로 비밀 레시피(도면·성적서)가 집 밖으로 한 글자도 나가지 않습니다.' },
      { step: '비용 구조 차이', title: '구독·종량 과금 vs 초기 장비(전기료)', desc: '클라우드는 매달 구독료나 토큰당 요금을 내고, 로컬은 PC/GPU만 있으면 몇만 번을 돌려도 추가 API 요금이 0원입니다.', ex: '경제 비유: 택시(클라우드)는 가끔 탈 때 싸고, 자가용(로컬)은 매일 대량으로 굴릴수록 압도적으로 저렴해집니다.' },
      { step: '현업 최강 전략', title: '하이브리드 이원화 운영', desc: '일반 코딩·기획·공개 자료 리서치는 클라우드 AI로, 대외비 도면·시험 데이터·사내 메일은 로컬 AI로 나눠 쓰는 것이 현실적 정답입니다.', ex: '현업 원칙: "무조건 로컬"도 "무조건 클라우드"도 아닌, 데이터의 기밀 등급에 따라 골라 쓰는 이원화가 정석입니다.' }
    ],
    tools: [
      mkTool('로컬 AI 원클릭 채팅 앱', 'LM Studio', ['입문 1순위', '완전 무료', '윈도우 실행 가능'],
        '복잡한 명령어 없이 윈도우 설치 프로그램 하나로 모델을 검색·다운로드하고 ChatGPT처럼 바로 대화하며, 내 PC VRAM에 맞는지도 자동 표시해 줍니다.',
        '터미널 명령어 없이 오늘 당장 내 윈도우 PC에서 로컬 AI 속도와 품질을 처음 체험해 보고 싶을 때',
        'lmstudio.ai 설치 후 검색창에 "Qwen 2.5 7B" 또는 "Gemma 3"를 쳐서 초록색 호환 마크가 뜬 모델을 내려받으세요.',
        '다운로드가 끝난 뒤 인터넷 선(Wi-Fi)을 뽑고 질문해도 답이 나오는 걸 보면 로컬 AI의 보안 원리가 단번에 체감됩니다.'),
      mkTool('자동화 · 개발용 로컬 AI 엔진', 'Ollama', ['실무 표준', '완전 무료', '윈도우 실행 가능'],
        '터미널 한 줄로 모델을 실행하고 백그라운드에서 로컬 API 서버(localhost:11434)를 띄워 Python, n8n, Open WebUI, AnythingLLM과 완벽히 연결됩니다.',
        '단순 채팅을 넘어 사내 자동화(n8n), 로컬 RAG, 파이썬 대량 문서 분류에 로컬 AI를 연결할 때',
        'ollama.com 설치 후 cmd 창에 "ollama run qwen2.5:7b" 한 줄만 치면 모델 다운로드와 대화가 바로 시작됩니다.',
        'OpenAI 호환 API 주소를 기본 제공해 기존 클라우드 AI 코드의 주소 1줄만 바꾸면 로컬 AI로 즉시 전환됩니다.'),
      mkTool('사내 보안 로컬 AI + 문서 검색', 'AnythingLLM / Open WebUI', ['보안 추천', '완전 무료', '윈도우 실행 가능'],
        'Ollama 위에 깔끔한 웹 채팅 화면과 PDF·엑셀 로컬 RAG 검색 기능을 얹어, 사내 기밀 문서를 외부 전송 0%로 질의응답할 수 있습니다.',
        '로컬 AI에 우리 팀 규격서 PDF와 시험 성적서를 물려 사내 전용 비서로 쓰고 싶을 때',
        '개인 PC는 설치형 AnythingLLM이 간편하고, 팀원과 공유할 서버는 Docker 기반 Open WebUI가 정석입니다.',
        '로컬 AI는 크기가 작아 상식은 클라우드보다 약하지만, 문서(RAG)를 펼쳐 주고 요약시키면 실무 품질이 매우 높습니다.'),
      mkTool('클라우드 무료 3대 AI', 'Gemini / Claude / ChatGPT (무료 플랜)', ['클라우드 입문', '무료 플랜', '설치 불필요'],
        '기밀이 없는 일반 코딩, 번역, 기획, 공개 기술 문서 분석에서 내 PC 사양과 무관하게 최상위 성능을 무료로 체험할 수 있는 클라우드 AI입니다.',
        '사내 기밀이 전혀 없는 일반 학습, 공개 코드 작성, 아이디어를 최고 지능의 AI와 논의할 때',
        '회사 자료는 절대 올리지 말고, 공개 기술 개념·일반 파이썬 문법·공개 백과사전 제작 용도로 구분해 쓰세요.',
        '개인 무료 계정은 서비스 개선 학습에 활용될 수 있으므로 설정에서 "모델 학습 제외" 옵션을 먼저 확인하세요.'),
      mkTool('인기 유료 · 기업 보안 클라우드 AI', 'ChatGPT Team/Enterprise · Azure OpenAI · Vertex AI', ['인기 유료 TOP', '학습 제외 계약', '기업 표준'],
        '입력 데이터가 AI 재학습에 절대 쓰이지 않는다는 법적 계약(Zero Data Retention)과 사내 SSO 로그인·감사 로그를 보장하는 기업용 클라우드 AI입니다.',
        '로컬 AI로는 부족한 최상위 추론 성능이 필요하면서도 사내 보안 감사를 통과해야 할 때',
        '일반 개인 Plus 구독이 아니라 반드시 "학습 제외·보안 약관"이 포함된 Team/Enterprise 또는 클라우드 API를 쓰세요.', 'paid'),
      mkTool('인기 유료 · 로컬 AI용 전용 GPU 하드웨어', 'NVIDIA RTX 4090 / 5090 · Apple Mac Studio', ['인기 유료 TOP', '장비 투자', '일시불'],
        '월 구독료 대신 초기 장비 투자 한 번으로 32B~70B급 고성능 오픈소스 모델을 내 책상이나 부서 서버에서 영구 무료·초고속으로 돌리는 대표 하드웨어입니다.',
        '부서 전체가 매일 대량으로 기밀 문서를 처리해 클라우드 구독료보다 전용 장비 구매가 장기적으로 유리할 때',
        '3-2 단원의 VRAM 계산기에서 우리 팀이 돌릴 모델 크기를 먼저 확정한 뒤 그래픽카드 사양을 결정하세요.', 'paid')
    ],
    initialState: { secret: true, airgap: false, topIQ: false, bulkFree: true },
    handlers: {
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('3-1');
      var res = diagnose3_1(s);
      return buildUnitPage(u, wiki, {
        headline: '클라우드 AI는 "최고 지능의 외부 전문가",<br/>로컬 AI는 "기밀 유출 0%의 내 PC 전담 비서"입니다.',
        sub: '사내 기밀 도면과 시험 데이터를 다룰수록 "로컬 AI가 꼭 필요할까, 클라우드가 나을까?" 고민하게 됩니다. 보안·성능·비용 3가지 축으로 명쾌한 선택 기준을 세웁니다.',
        heroRows: [
          { k: '클라우드 AI 강점과 한계', v: 'PC 사양과 무관하게 최상위 추론·코딩 성능을 쓰지만, 사외 전송 보안 검토와 지속적인 구독·토큰 비용이 따릅니다.' },
          { k: '로컬 AI 강점과 한계', v: '인터넷이 끊겨도 작동해 기밀 유출 0% · 반복 실행비 0원이지만, 내 PC GPU 메모리(VRAM) 크기에 따라 모델 지능에 한계가 생깁니다.' },
          { k: '현업 엔지니어의 정답', v: '둘 중 하나만 고집하지 않고 "공개 기획·코딩은 클라우드, 사내 기밀·대량 반복은 로컬"로 이원화해 씁니다.' }
        ],
        terms: ['로컬', '클라우드', 'LLM', '도커'],
        diagTitle: '클라우드 AI와 로컬 AI의 데이터 이동 경로 비교',
        diagSub: '내 질문과 첨부 파일이 회사 담장(방화벽)을 넘는지, 내 PC 안에서 완결되는지가 결정적 차이입니다.',
        svgNodes: [
          { top: '사용자 PC 입력', mono: '도면 · 성적서 · 질문', title: '1. 데이터 분류', sub: '기밀 vs 공개 먼저 판단' },
          { top: '로컬 직행 (0% 유출)', mono: 'localhost:11434', title: '2. 로컬 AI 경로', sub: '내 GPU · 폐쇄망 100% 완결', col: 'var(--green)', soft: 'var(--green-soft)' },
          { top: '외부 전송 (HTTPS)', mono: 'Cloud API Server', title: '3. 클라우드 경로', sub: '초대형 모델 · 최고 추론력', col: 'var(--blue)', soft: 'var(--blue-soft)' },
          { top: '이원화 정착', mono: 'Hybrid Strategy', title: '4. 목적별 최적 조합', sub: '보안·지능·비용 균형 달성' }
        ],
        cmpTitle: '클라우드 AI vs 로컬 AI 항목별 정면 비교',
        cmpHead: ['비교 항목', '클라우드 AI', '로컬 AI (내 PC · 사내 서버)'],
        cmpRows: [
          ['데이터 보안', '외부 서버 전송 (기업 약관 필수)', '외부 전송 0% · 인터넷 차단 시에도 동작'],
          ['추론 지능', '최상위 (초대형 프론티어 모델)', '중상위 (7B~32B급 · 요약/RAG에 매우 실용적)'],
          ['비용 구조', '월 구독료 또는 토큰 종량제', '초기 PC/GPU 비용 후 실행 요금 0원'],
          ['하드웨어 요구', '구형 노트북·스마트폰도 즉시 실행', 'NVIDIA GPU(VRAM 8~24GB+) 권장']
        ],
        qas: [
          ['Q. 로컬 AI를 깔면 ChatGPT나 Claude 유료 구독을 완전히 대체할 수 있나요?', '<strong>업무에 따라 다릅니다.</strong> 사내 문서 요약, 번역, RAG 검색, 로그 분류는 최신 로컬 모델(14B~32B)로도 아주 훌륭하지만, 고난도 웹앱 설계나 복합 추론은 여전히 클라우드 최상위 모델이 한 수 위입니다.'],
          ['Q. 그래픽카드가 없는 일반 회사 사무용 노트북에서도 로컬 AI가 돌아가나요?', '<strong>돌아가긴 하지만 매우 느립니다.</strong> CPU와 일반 RAM으로 소형 모델(3B~8B)을 돌릴 수는 있으나 글자가 느리게 나옵니다. 쾌적한 실무용 로컬 AI는 다음 단원(3-2)의 GPU VRAM 확보가 핵심입니다.']
        ],
        labDesc: '내 업무 환경에 맞춰 왼쪽 스위치 4개를 켜고 꺼보세요. 클라우드 AI, 로컬 AI, 하이브리드 중 가장 안전하고 경제적인 구성을 실시간으로 진단합니다.',
        summary: [
          '<strong>로컬 AI</strong>의 진짜 가치는 "최고 지능"이 아니라 <strong>기밀 유출 0% · 오프라인 동작 · 반복 실행비 0원</strong>입니다.',
          '<strong>클라우드 AI</strong>는 기밀이 없는 고난도 기획·코딩·리서치에서 압도적인 효율을 발휘합니다.',
          '실무에서는 자료 등급에 따라 <strong>기밀=로컬, 일반 고난도=클라우드</strong>로 이원화하는 것이 가장 현명합니다.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>내 업무 조건 선택</span><span style="color:var(--blue);">CRITERIA</span></div>' +
            '<div class="lab-body">' +
              '<label class="ios-toggle-row"><span><strong>사내 대외비 · 도면 · 고객 자료</strong> 포함</span><input type="checkbox" class="ios-switch" ' + (s.secret ? 'checked' : '') + ' onchange="wikiAct(\'3-1\',\'toggle\',\'secret\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>인터넷 차단(폐쇄망)</strong> 환경에서 실행 필수</span><input type="checkbox" class="ios-switch" ' + (s.airgap ? 'checked' : '') + ' onchange="wikiAct(\'3-1\',\'toggle\',\'airgap\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>최상위급 복합 추론 · 대형 코딩</strong> 지능 필수</span><input type="checkbox" class="ios-switch" ' + (s.topIQ ? 'checked' : '') + ' onchange="wikiAct(\'3-1\',\'toggle\',\'topIQ\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>매일 수천 건 대량 반복 처리</strong> (API 과금 부담)</span><input type="checkbox" class="ios-switch" ' + (s.bulkFree ? 'checked' : '') + ' onchange="wikiAct(\'3-1\',\'toggle\',\'bulkFree\')" /></label>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>최적 AI 운영 전략 진단</span><span style="color:' + res.color + ';">RESULT</span></div>' +
            '<div class="lab-body">' +
              '<div style="padding:16px;border-radius:14px;background:var(--card-2);border-left:4px solid ' + res.color + ';">' +
                '<div style="font-size:12px;font-weight:700;color:' + res.color + ';margin-bottom:4px;">추천 방식</div>' +
                '<div style="font-size:17.5px;font-weight:700;color:var(--text-1);">' + wiki.esc(res.pick) + '</div>' +
              '</div>' +
              '<pre class="code-pre">추천 구성:\n' + wiki.esc(res.stack) + '</pre>' +
              '<div class="tip-box"><strong>진단 근거:</strong> ' + wiki.esc(res.reason) + '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 3-2: GPU·VRAM과 AI 실행 속도
  // ===========================================================================
  var MODELS_3_2 = {
    '7B': { label: '7B~8B (경량 실무)', needGb: 5.8, tpsBase: 68 },
    '14B': { label: '14B (중급 고품질)', needGb: 10.2, tpsBase: 42 },
    '32B': { label: '32B (고성능 추론)', needGb: 21.5, tpsBase: 22 },
    '70B': { label: '70B (서버급 대형)', needGb: 43.0, tpsBase: 11 }
  };

  function calcVram3_2(vram, mKey) {
    var m = MODELS_3_2[mKey] || MODELS_3_2['7B'];
    // 컨텍스트 KV 캐시 및 OS 여유분 약 1.2GB 포함 계산
    var totalNeed = Math.round((m.needGb + 1.2) * 10) / 10;
    if (vram >= totalNeed) {
      return {
        status: 'GPU 100% 적재 · 초고속 쾌적!',
        color: 'var(--green)',
        tps: m.tpsBase + ' ~ ' + Math.round(m.tpsBase * 1.25) + ' 토큰/초 (사람 읽기보다 빠름)',
        detail: '모델 전체(' + totalNeed + ' GB)가 그래픽카드 VRAM(' + vram + ' GB) 안에 쏙 들어갑니다. 답답함 없이 실시간 타자기처럼 쾌속 출력됩니다.'
      };
    }
    if (vram >= totalNeed * 0.55) {
      return {
        status: '부분 GPU + 시스템 RAM 오프로드 (느림)',
        color: 'var(--amber)',
        tps: Math.max(4, Math.round(m.tpsBase * 0.18)) + ' ~ ' + Math.max(8, Math.round(m.tpsBase * 0.28)) + ' 토큰/초 (체감 버벅임)',
        detail: 'VRAM(' + vram + ' GB)이 ' + Math.round((totalNeed - vram) * 10) / 10 + ' GB 부족해 일부 층이 느린 메인 RAM(CPU)으로 밀려납니다. 한 단계 작은 모델을 고르면 4~5배 빨라집니다!'
      };
    }
    return {
      status: 'VRAM 대폭 부족 · CPU 의존 (매우 느림/오류)',
      color: 'var(--red)',
      tps: '1 ~ 3 토큰/초 또는 메모리 부족(OOM) 종료',
      detail: '요구 메모리(' + totalNeed + ' GB)가 VRAM(' + vram + ' GB)을 크게 초과합니다. 모델 크기를 낮추거나 다중 GPU·통합 메모리(Mac) 장비가 필요합니다.'
    };
  }

  W.registerUnit('3-2', {
    analogy: {
      tag: '3-2 역할 비유 · 천재 교수 1명(CPU) vs 초고속 계산원 5,000명(GPU)과 전용 작업대(VRAM)',
      text: 'CPU는 복잡한 일을 순서대로 잘 처리하는 교수 1명이고, GPU는 단순 행렬 곱셈을 동시에 처리하는 계산원 수천 명입니다. 그리고 이 계산원들이 책을 펼쳐 두는 초고속 작업대가 VRAM이며, 모델이 VRAM에 다 안 들어가면 속도가 1/5로 급락합니다.'
    },
    videos: [
      { id: 'dcD-5y9cIrY', title: '로컬 LLM, 내 컴퓨터에서 돌아갈까? GPU·VRAM 개념 쉽게 쏙쏙', ch: 'tilnote · 7분' },
      { id: 'R731a4VVqR0', title: 'GPU 성능을 최대로 활용하는 llama.cpp 완전 가이드 (KV캐시·멀티GPU)', ch: '소울시커 · 39분' }
    ],
    popups: [
      { step: '순차 처리 두뇌', title: 'CPU & 시스템 RAM', desc: '윈도우·엑셀·웹 브라우저처럼 복잡한 판단을 순서대로 처리하는 만능 두뇌입니다. 하지만 AI 행렬 연산과 메모리 대역폭(속도)은 GPU보다 10배 이상 느립니다.', ex: '교수 비유: 똑똑한 교수님 1명이 행렬 계산 1만 개를 혼자 한 줄씩 푸는 모습입니다.' },
      { step: '병렬 계산 군단', title: 'GPU (그래픽카드 · CUDA 코어)', desc: '원래 게임 화면의 픽셀 수백만 개를 동시에 칠하던 칩이라, AI의 거대한 숫자 행렬을 한꺼번에 병렬 계산하는 데 완벽하게 최적화되어 있습니다.', ex: '계산원 비유: 단순 곱셈만 전문으로 하는 계산원 5,000명이 동시에 답을 뽑아내는 공장입니다.' },
      { step: 'AI 속도 1순위 결정자', title: 'VRAM (GPU 전용 초고속 메모리)', desc: '로컬 AI에서 가장 중요한 스펙은 GPU 연산력보다도 "VRAM 용량(8GB · 12GB · 16GB · 24GB)"과 대역폭입니다. 모델 파일이 VRAM에 통째로 올라가야 제 속도가 납니다.', ex: '작업대 비유: 책상(VRAM)이 좁아 책을 옆 방 창고(메인 RAM)에서 매번 들고 왔다 갔다 하면 작업 속도가 1/5로 뚝 떨어집니다.' },
      { step: '속도 체감 지표', title: 'Tokens/sec (초당 생성 토큰) & KV 캐시', desc: '초당 15~20토큰 이상이면 사람이 읽는 속도보다 빨라 쾌적합니다. 단, 대화가 길어질수록 기억 공간(KV 캐시)도 VRAM을 추가로 먹으니 여유를 1~2GB 남겨야 합니다.', ex: '속도 기준: 20 tok/s = 쾌적, 5 tok/s 이하 = 답답함. 모델 파일 크기 + 2GB 여유가 황금 공식입니다!' }
    ],
    tools: [
      mkTool('윈도우 내 GPU·VRAM 1초 확인', 'Windows 작업 관리자 (Ctrl + Shift + Esc)', ['기본 내장', '무료', '윈도우 실행 가능'],
        '별도 프로그램 설치 없이 내 윈도우 PC에 어떤 GPU가 달려 있고 전용 VRAM이 몇 GB인지, 로컬 AI 실행 중 VRAM이 얼마나 차오르는지 실시간 그래프로 확인합니다.',
        '내 회사 PC나 집 PC에서 로컬 AI 몇 B 모델까지 돌아갈지 5초 만에 스펙을 확인할 때',
        'Ctrl + Shift + Esc → 왼쪽 [성능] 탭 → 맨 아래 [GPU] 클릭 → "전용 GPU 메모리" 숫자를 확인하세요.',
        '만약 NVIDIA RTX이고 전용 메모리가 8GB면 7B~8B, 12~16GB면 14B, 24GB면 32B(4bit) 모델이 쾌적합니다.'),
      mkTool('GPU 상태 정밀 모니터', 'nvidia-smi (터미널) / GPU-Z', ['실무 필수', '무료', '윈도우 실행 가능'],
        'NVIDIA 그래픽카드 드라이버에 기본 포함된 명령어로, 현재 VRAM 점유율(예: 10240MiB / 12288MiB), GPU 온도, 전력 소모량을 정확히 숫자로 보여줍니다.',
        '로컬 AI가 갑자기 느려졌을 때 GPU가 실제로 일하고 있는지(GPU-Util 90%+) 아니면 CPU로 밀려났는지 확인할 때',
        'cmd 창에 "nvidia-smi"를 치거나 "ollama ps"를 입력하면 모델이 100% GPU에 올라갔는지(100% GPU) 바로 뜹니다.',
        'ollama ps 출력에 "60% GPU / 40% CPU"라고 뜨면 VRAM 부족 신호이므로 모델을 한 단계 줄이거나 컨텍스트를 낮추세요.'),
      mkTool('사양별 호환 모델 계산기', 'LM Studio 호환성 배지 / CanIRunLLM', ['입문 추천', '무료', '윈도우 실행 가능'],
        '내 PC의 GPU VRAM과 RAM을 자동 감지해, 각 오픈소스 모델 옆에 "Full GPU Offload 가능(초록)" 또는 "VRAM 부족(빨강)" 여부를 다운로드 전에 미리 알려줍니다.',
        '수십 GB 모델 파일을 괜히 다운받았다가 메모리 부족 에러로 헛고생하는 일을 막고 싶을 때',
        'LM Studio 검색 화면에서 모델 버전별 크기(GB)와 우측 호환성 아이콘이 초록색인지 먼저 확인하고 내려받으세요.',
        '4bit 양자화(Q4_K_M) 기준 "파라미터 숫자(B) × 0.7 ≈ 필요 VRAM(GB)" 암산 공식만 외워도 평생 써먹습니다.'),
      mkTool('CPU·GPU 하이브리드 고속 엔진', 'llama.cpp', ['핵심 엔진', '오픈소스 무료', '윈도우 실행 가능'],
        'Ollama와 LM Studio의 심장 역할을 하는 C++ 초고속 로컬 추론 엔진입니다. NVIDIA CUDA, AMD ROCm, Apple Metal, 일반 CPU까지 모든 장비를 지원합니다.',
        'VRAM이 살짝 모자랄 때 정확히 몇 개 레이어만 GPU에 올릴지(`-ngl`) 세밀하게 튜닝해 최고 속도를 뽑을 때',
        '일반 사용자는 Ollama나 LM Studio를 쓰면 내부적으로 llama.cpp가 자동 최적화되어 실행됩니다.',
        '최신 Flash Attention과 KV 캐시 양자화 옵션을 켜면 긴 문서 입력 시 VRAM 사용량을 30% 이상 더 아낄 수 있습니다.'),
      mkTool('인기 유료 · 개인용 최강 로컬 AI GPU', 'NVIDIA GeForce RTX 4090 / 5090 (24~32GB)', ['인기 유료 TOP', '소비자 최고봉', '윈도우 실행 가능'],
        '압도적인 CUDA 생태계와 초고속 GDDR 메모리 대역폭으로 32B급 고성능 로컬 모델을 초당 30~50토큰 이상으로 쾌적하게 돌리는 개인·소규모 연구실 최강 GPU입니다.',
        '사내 개인 워크스테이션에서 32B급 코딩·문서·도면 VLM을 클라우드 못지않은 속도로 돌리고 싶을 때',
        '중고/가성비 입문은 RTX 3060(12GB)이나 3090(24GB), 최신 신품 워크스테이션은 16GB~32GB VRAM 기준으로 고르세요.', 'paid'),
      mkTool('인기 유료 · 초대형 통합 메모리 워크스테이션', 'Apple Mac Studio (M Ultra · 64~192GB 통합 메모리)', ['인기 유료 TOP', '저전력·대용량', '조용함'],
        'CPU와 GPU가 최대 128~192GB 고속 메모리를 함께 쓰는 통합 메모리 구조 덕분에, 일반 PC로는 수천만 원이 드는 70B~120B급 초대형 로컬 AI를 책상 위에서 저전력으로 돌립니다.',
        '소음과 전기료가 적은 사무실 책상 위에서 70B급 대형 로컬 모델 여러 개를 동시에 띄워두고 싶을 때',
        '애플 실리콘 전용 MLX 프레임워크(mlx-lm)를 쓰면 같은 Mac에서도 속도가 20~30% 더 빨라집니다.', 'paid')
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
      var needTotal = Math.round((m.needGb + 1.2) * 10) / 10;
      var fillPct = Math.min(100, Math.round((needTotal / s.vram) * 100));
      return buildUnitPage(u, wiki, {
        headline: '로컬 AI 속도의 90%는 CPU가 아니라<br/>"그래픽카드 VRAM에 모델이 통째로 들어가느냐"로 결정됩니다.',
        sub: '비싼 최신 CPU를 달아도 로컬 AI가 거북이처럼 느린 이유는 단 하나 — AI 연산은 병렬 처리 전문인 GPU와 초고속 전용 메모리(VRAM)가 전부 책임지기 때문입니다.',
        heroRows: [
          { k: '왜 GPU가 빠를까?', v: 'AI 두뇌 계산은 단순한 곱셈 수억 번을 동시에 하는 일입니다. 수천 개 코어를 가진 GPU가 CPU보다 10~30배 빠릅니다.' },
          { k: '가장 중요한 스펙 = VRAM 용량', v: '4bit 양자화 기준 "파라미터 수(B) × 0.7 + 여유 1.5GB"가 내 GPU VRAM보다 작아야 100% 제 속도가 나옵니다.' },
          { k: 'VRAM이 넘치면 생기는 일', v: '부족한 조각이 느린 메인 RAM(CPU)으로 밀려나면서(Offload) 응답 속도가 순식간에 1/5 이하로 뚝 떨어집니다.' }
        ],
        terms: ['로컬', 'LLM', 'VLM', '서버'],
        diagTitle: 'AI 모델이 GPU VRAM에 올라가 고속 추론하는 하드웨어 구조',
        diagSub: '디스크(SSD)에 저장된 모델 파일이 VRAM 작업대로 통째로 올라와야 병렬 코어가 막힘없이 계산합니다.',
        svgNodes: [
          { top: '모델 보관 창고', mono: 'SSD (.gguf 파일)', title: '1. 디스크 저장', sub: '실행 전 파일 보관 위치' },
          { top: '초고속 작업대', mono: 'GPU VRAM (8~24GB+)', title: '2. VRAM 적재', sub: '모델 + KV 캐시 전체 수용', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '병렬 계산 군단', mono: 'CUDA / Metal 코어', title: '3. GPU 행렬 연산', sub: '수천 개 코어 동시 계산' },
          { top: '실시간 스트리밍', mono: '20~80 tokens/sec', title: '4. 쾌속 답변 출력', sub: '사람 읽기보다 빠른 속도' }
        ],
        cmpTitle: 'VRAM 사양별 실전 추천 로컬 모델 가이드 (4bit 기준)',
        cmpHead: ['내 PC VRAM', '쾌적하게 도는 모델 크기', '실무 체감 활용 범위'],
        cmpRows: [
          ['8 GB (RTX 4060 등)', '7B ~ 9B 모델', '메일 요약, 번역, 가벼운 로컬 RAG 질답'],
          ['12 ~ 16 GB (3060·4070Ti)', '14B 모델', '한국어 기술 문서 요약, 파이썬 보조, VLM 표 추출'],
          ['24 ~ 32 GB (3090·4090·5090)', '27B ~ 32B 모델', '고난도 추론, 정밀 코딩·도면 분석, 소규모 팀 공용'],
          ['48 GB+ (멀티GPU·Mac Studio)', '70B+ 대형 모델', '부서 공용 사내 AI 서버, 동시 다중 접속 처리']
        ],
        qas: [
          ['Q. 제 PC 메인 메모리(RAM)가 64GB인데 왜 로컬 AI가 느린가요?', '메인 RAM은 CPU용이라 데이터 통로(대역폭)가 GPU VRAM보다 5~15배 좁습니다. 모델이 <strong>그래픽카드 전용 VRAM</strong>에 올라가야 비로소 초고속으로 답합니다.'],
          ['Q. AMD 그래픽카드나 인텔 내장 그래픽으로도 되나요?', '최신 Vulkan·ROCm 지원으로 실행은 되지만, 속도·호환성·최신 AI 도구 지원 면에서 현업 표준은 여전히 <strong>NVIDIA(CUDA) 또는 Apple Silicon(Mac)</strong>입니다.']
        ],
        labDesc: '왼쪽에서 내 PC 그래픽카드 VRAM 크기와 실행해 보고 싶은 모델 크기(4bit 기준)를 골라보세요. GPU 100% 적재 여부와 예상 초당 생성 속도(tokens/sec)를 바로 계산해 줍니다.',
        summary: [
          '로컬 AI 장비 선택의 1순위 기준은 CPU가 아니라 <strong>GPU VRAM 용량과 메모리 대역폭</strong>입니다.',
          '4bit 모델 암산 공식: <strong>필요 VRAM(GB) ≈ 파라미터(B) × 0.7 + 1.5GB(여유·대화기억)</strong>.',
          '모델이 VRAM을 넘겨 CPU로 밀리면 5배 이상 느려지므로, <strong>VRAM 안에 100% 들어가는 최대 모델</strong>을 고르는 게 정답입니다.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>내 GPU VRAM &amp; 모델 크기 선택</span><span style="color:var(--blue);">VRAM CALC</span></div>' +
            '<div class="lab-body">' +
              '<div><div class="field-lbl">1. 내 그래픽카드 전용 VRAM 용량</div><div class="btn-row">' +
                [8, 12, 16, 24, 48].map(function (v) {
                  return '<button type="button" class="opt-btn ' + (s.vram === v ? 'active' : '') + '" onclick="wikiAct(\'3-2\',\'setVram\',' + v + ')">' + v + ' GB</button>';
                }).join('') +
              '</div></div>' +
              '<div><div class="field-lbl">2. 실행할 오픈소스 모델 크기 (Q4_K_M 기준)</div><div class="btn-row">' +
                Object.keys(MODELS_3_2).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.model === k ? 'active' : '') + '" onclick="wikiAct(\'3-2\',\'setModel\',\'' + k + '\')">' + wiki.esc(MODELS_3_2[k].label) + '</button>';
                }).join('') +
              '</div></div>' +
              '<div class="tip-box"><strong>예상 메모리 점유:</strong> 모델 ' + m.needGb + ' GB + 대화 기억(KV 캐시) 1.2 GB = 총 <strong>' + needTotal + ' GB</strong> 필요</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>실행 속도 &amp; 적재 진단</span><span style="color:' + res.color + ';">' + fillPct + '% 점유</span></div>' +
            '<div class="lab-body">' +
              '<div style="padding:14px 16px;border-radius:14px;background:var(--card-2);border-left:4px solid ' + res.color + ';">' +
                '<div style="font-size:16.5px;font-weight:700;color:' + res.color + ';margin-bottom:4px;">' + wiki.esc(res.status) + '</div>' +
                '<div style="font-size:13.5px;font-weight:700;color:var(--text-1);">예상 속도: ' + wiki.esc(res.tps) + '</div>' +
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
  // UNIT 3-3: 오픈웨이트 모델과 라이선스
  // ===========================================================================
  var LICENSES_3_3 = {
    apache: {
      model: 'Qwen 2.5 (일부 제외) · Mistral 7B · DeepSeek R1(MIT)',
      lic: 'Apache 2.0 / MIT (가장 자유로운 상업 허용)',
      color: 'var(--green)',
      internal: '100% 무료·자유 사용 가능 (사내 업무·RAG·자동화 제한 없음)',
      saas: '상용 서비스 판매·파인튜닝 재배포 모두 허용 (저작권 고지 1줄만 유지)',
      warn: '단, Qwen 계열 중 72B·일부 특수 모델은 별도 라이선스가 붙은 경우가 있어 다운로드 전 모델 카드(LICENSE 파일)를 꼭 확인하세요.'
    },
    llama: {
      model: 'Meta Llama 3.1 / 3.2 / 3.3 / 4 계열',
      lic: 'Llama Community License (조건부 무료 상업 허용)',
      color: 'var(--blue)',
      internal: '사내 내부 업무·자동화·로컬 RAG 100% 무료 사용 가능',
      saas: '월 활성 사용자(MAU) 7억 명 미만 기업은 상용 서비스 무료 허용 (단, "Built with Llama" 표기·파생 모델명 규칙 준수)',
      warn: 'Llama 출력 결과로 다른 경쟁 LLM을 학습시키는 행위는 약관상 제한됩니다.'
    },
    gemma: {
      model: 'Google Gemma 2 / Gemma 3 계열',
      lic: 'Gemma Terms of Use (구글 독자 상업 허용 약관)',
      color: 'var(--amber)',
      internal: '사내 업무·로컬 VLM·연구 개발 무료 사용 가능',
      saas: '상용 서비스 및 파인튜닝 배포 허용 (단, 금지 용도 정책 포함 및 재배포 시 약관 사본 첨부 필수)',
      warn: '완전한 OSI 오픈소스(MIT/Apache)가 아니라 구글 약관 동의가 필요한 오픈웨이트 라이선스입니다.'
    },
    ccnc: {
      model: '일부 학술 연구용 공개 모델 (CC-BY-NC)',
      lic: 'Non-Commercial (비상업 연구 전용 · 회사 사용 주의!)',
      color: 'var(--red)',
      internal: '개인 학습·대학 연구는 가능하나 영리 기업 사내 업무 투입 시 라이선스 위반 위험!',
      saas: '상업적 서비스·제품 탑재 엄격 금지 (별도 유료 상용 계약 필요)',
      warn: 'Hugging Face에서 "무료 다운로드 가능"하다고 무조건 회사에 깔면 안 되며, 반드시 NC(비상업) 표시 여부를 확인하세요!'
    }
  };

  W.registerUnit('3-3', {
    analogy: {
      tag: '3-3 역할 비유 · 완성된 요리(가중치)는 무료로 공개하되, 요리책(학습 데이터)과 상업 이용 규칙(라이선스)은 모델마다 다름',
      text: '완전 오픈소스는 재료와 조리법까지 다 공개하지만, 대부분의 공개 AI는 학습이 끝난 "두뇌 숫자 파일(가중치)"만 풀어주는 오픈웨이트(Open-Weights)입니다. 회사에서 쓰려면 상업 이용 가능(Apache/MIT 등) 여부를 확인해야 합니다.'
    },
    videos: [
      { id: 'q7cqgL3LlAM', title: '로컬 AI 오픈웨이트 모델 실전 비교 · Qwen 계열 성능 리뷰', ch: '소울시커 · 77분' },
      { id: 'lnuHqoM9c_0', title: '오픈소스 로컬 LLM 생태계와 주요 모델 한눈에 이해하기', ch: '허수아비 · 15분' }
    ],
    popups: [
      { step: '오픈소스 vs 오픈웨이트', title: '가중치(Weights)만 공개된 모델', desc: '코드와 학습 데이터 전체를 공개하는 진짜 오픈소스와 달리, Llama·Gemma·Qwen 대부분은 학습 완료된 모델 파일(가중치)을 내려받아 자유롭게 돌리게 해 주는 "오픈웨이트"입니다.', ex: '레시피 비유: 비법 재료 목록은 비공개지만, 완성된 만능 소스 통(가중치)을 누구나 가져가 요리하게 풀어준 것입니다.' },
      { step: '한국어 최강자들', title: 'Qwen · Gemma · EXAONE · Llama', desc: '영어만 잘하던 옛날과 달리 Qwen(알리바바), Gemma(구글), EXAONE(LG) 등 최신 오픈웨이트 모델은 한국어 기술 문서 이해와 요약 실력이 놀라울 만큼 발전했습니다.', ex: '모델 선택: 한국어·코딩·도면(VLM)을 두루 잘하는 Qwen과 가벼운 Gemma 3가 사내 로컬 AI 1·2순위입니다.' },
      { step: '기업 필수 확인', title: '라이선스 (Apache 2.0 · MIT vs NC)', desc: 'Apache 2.0과 MIT는 영리 기업 사내 업무와 상용 판매까지 가장 자유롭습니다. 반면 "NC(Non-Commercial)"가 붙은 모델은 회사 업무에 쓰면 법적 문제가 생깁니다.', ex: '법무 체크: 무료 폰트에도 "개인 무료 / 상업 불가"가 있듯, AI 모델도 다운로드 전 라이선스 배지 1줄 확인이 필수입니다.' },
      { step: '검열·안전 · 파생 모델', title: '공식 배포처(Official)에서 받기', desc: 'Hugging Face나 Ollama 공식 페이지에서 원제작사 또는 신뢰받는 양자화 그룹(bartowski, unsloth 등)이 올린 안전한 파일만 내려받습니다.', ex: '보안 수칙: 출처 불명의 개조 파일(특히 구형 .pickle 형식) 대신 안전한 .safetensors와 .gguf 형식만 사용하세요.' }
    ],
    tools: [
      mkTool('오픈웨이트 모델 공식 저장소', 'Hugging Face Model Hub', ['필수 기준처', '완전 무료', '설치 불필요'],
        '전 세계 모든 오픈웨이트 모델의 공식 배포처입니다. 모델 페이지 상단에서 라이선스 종류(apache-2.0, mit, llama 등)와 한국어 지원 여부를 정확히 확인합니다.',
        '사내 로컬 AI에 도입할 후보 모델의 공식 라이선스와 최신 버전을 검증할 때',
        'huggingface.co/models 왼쪽 필터에서 Licenses → "apache-2.0" 또는 "mit"만 체크해 안전한 모델을 골라보세요.',
        '모델 카드(README) 하단에 있는 라이선스 조항을 한 번 훑어 사내 보안·법무 팀에 공유하면 도입 승인이 빨라집니다.'),
      mkTool('오픈소스 모델 성능 순위표', 'Open LLM Leaderboard / LMArena (Open 탭)', ['모델 비교', '완전 무료', '설치 불필요'],
        '수백 개 오픈웨이트 모델의 코딩, 수학, 추론, 한국어 대화 실력을 객관적 점수표로 비교해 내 GPU VRAM에 맞는 최고 가성비 모델을 고르게 해 줍니다.',
        '"내 16GB 그래픽카드에서 지금 제일 똑똑한 14B 오픈 모델이 뭐지?"를 빠르게 찾고 싶을 때',
        'LMArena 순위표에서 "Open" 필터를 켜고 파라미터 크기와 라이선스를 함께 비교해 보세요.',
        '벤치마크 점수 1~2점 차이보다 실제 우리 회사 한글 문서 3개로 직접 테스트해 보는 것이 가장 정확합니다.'),
      mkTool('한국어 특화 오픈 모델군', 'Qwen 2.5 / Gemma 3 / LG EXAONE', ['한국어 강추', '무료 다운로드', '윈도우 실행 가능'],
        '영어 중심 모델과 달리 한국어 어휘와 전문 용어 이해력이 뛰어나, 사내 보고서 요약·번역·코드 생성에서 실무 만족도가 가장 높은 대표 모델군입니다.',
        '로컬 PC에서 한국어 말투가 어색하지 않고 한자·영어 오타가 적은 로컬 모델을 고를 때',
        'Ollama에서 "ollama run qwen2.5:14b" 또는 "ollama run gemma3:12b"로 한국어 요약 품질을 바로 비교해 보세요.',
        'LG AI연구원의 EXAONE 같은 국산 모델은 라이선스(연구용 vs 상용) 조건이 버전별로 다르므로 약관을 꼭 확인하세요.'),
      mkTool('안전한 모델 파일 형식 검사', 'GGUF / Safetensors 표준 포맷', ['보안 기준', '무료', '오픈소스'],
        '예전 파이썬 `.pkl`(Pickle) 모델 파일은 로드할 때 악성 코드가 실행될 위험이 있었으나, 최신 `Safetensors`와 `GGUF` 포맷은 순수 숫자 데이터만 담아 안전합니다.',
        '사내 PC나 서버에 오픈소스 AI 모델 파일을 반입하기 전 보안 점검을 통과시켜야 할 때',
        'Ollama와 LM Studio는 기본적으로 안전한 GGUF 포맷만 사용하므로 별도 걱정 없이 바로 시작할 수 있습니다.',
        '직접 Hugging Face에서 내려받을 때는 반드시 `.gguf` 또는 `.safetensors` 확장자인지 확인하세요.'),
      mkTool('인기 유료 · 기업용 상용 오픈모델 API', 'Together AI / Groq / Fireworks AI', ['인기 유료 TOP', '초저가 종량제', '클라우드'],
        'Qwen·Llama·DeepSeek 같은 오픈웨이트 대형 모델을 초고속 전용 서버에서 GPT/Claude 대비 1/5~1/10 가격으로 API 호출하게 해 주는 인기 플랫폼입니다.',
        '내 PC GPU를 사기 전에 70B급 대형 오픈웨이트 모델의 실력을 몇백 원으로 먼저 테스트해 보고 싶을 때',
        'Groq의 무료 티어는 초당 수백 토큰의 경이로운 속도로 오픈 모델을 체험할 수 있어 테스트에 최고입니다.', 'paid'),
      mkTool('인기 유료 · 기업 맞춤형 오픈모델 보증', 'AWS Bedrock / Azure AI Foundry (오픈모델)', ['인기 유료 TOP', '기업 보안', '클라우드'],
        'Llama·Mistral·DeepSeek 같은 오픈웨이트 모델을 회사 전용 프라이빗 클라우드(VPC) 안에서 법적 보안 보증과 함께 호스팅해 주는 엔터프라이즈 서비스입니다.',
        '오픈웨이트 모델의 자유도는 원하지만 사내 GPU 서버를 직접 사서 유지보수할 인력이 없을 때',
        '클라우드 VPC 격리 환경이라 데이터가 외부 인터넷으로 나가지 않으면서도 필요할 때만 켜서 비용을 아낍니다.', 'paid')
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
        headline: '무료로 내려받는다고 다 회사에서 써도 되는 건 아닙니다 —<br/>"오픈웨이트"의 뜻과 라이선스 1줄 확인이 필수입니다.',
        sub: 'Llama, Qwen, Gemma처럼 누구나 내 PC에 깔 수 있는 공개 모델이 폭발적으로 늘어났습니다. 사내 도입 전 법적 문제 없이 안전하게 모델을 고르는 핵심 기준을 정리합니다.',
        heroRows: [
          { k: '오픈웨이트 (Open-Weights)란?', v: '학습 데이터와 레시피는 비공개라도, 완성된 AI 두뇌 파일(가중치 숫자)을 공개해 누구나 내 PC에서 무료로 돌릴 수 있는 모델입니다.' },
          { k: '기업에서 가장 안전한 라이선스', v: 'Apache 2.0과 MIT 라이선스는 사내 업무·수정·상용 판매까지 사실상 제약이 없어 법무 검토가 가장 빠릅니다.' },
          { k: '절대 주의해야 할 표시 (NC)', v: '라이선스에 NC(Non-Commercial · 비상업)가 붙어 있으면 영리 회사의 업무용으로 무단 사용 시 계약 위반이 됩니다.' }
        ],
        terms: ['LLM', '로컬', '파인튜닝', 'GitHub'],
        diagTitle: '사내 도입용 오픈웨이트 모델을 안전하게 고르는 4단계 체크',
        diagSub: '성능만 보고 덜컥 깔지 말고 라이선스·한국어·포맷 보안 3가지를 순서대로 확인하세요.',
        svgNodes: [
          { top: '라이선스 확인', mono: 'Apache 2.0 / MIT', title: '1. 상업 허용 점검', sub: 'NC(비상업) 모델 제외' },
          { top: '한국어 · 용도 검증', mono: 'Qwen · Gemma · Llama', title: '2. 도메인 적합성', sub: '한글·코딩·VLM 선택' },
          { top: '안전 포맷 선택', mono: '.gguf / .safetensors', title: '3. 파일 보안 확인', sub: '공식 배포처 파일만 사용' },
          { top: '사내 샘플 평가', mono: '우리 문서 3건 테스트', title: '4. 실전 최종 확정', sub: '체감 품질·속도 검증' }
        ],
        cmpTitle: '주요 오픈웨이트 모델 라이선스 한눈에 비교',
        cmpHead: ['라이선스 유형', '대표 모델', '기업 사내 업무 · 상용 판매'],
        cmpRows: [
          ['Apache 2.0 / MIT', 'Qwen 2.5(주력), Mistral, DeepSeek', '사내 업무 · 상용 판매 · 수정 모두 자유 허용'],
          ['Llama Community', 'Meta Llama 3.1 / 3.3 / 4', 'MAU 7억 미만 기업 상용 허용 (표기 규칙 준수)'],
          ['Gemma Terms', 'Google Gemma 2 / 3', '상용 허용 (금지 용도 조항·약관 첨부 필요)'],
          ['CC-BY-NC 등', '일부 연구용·학술 공개 모델', '영리 기업 업무 투입 금지 (별도 라이선스 계약)']
        ],
        qas: [
          ['Q. 중국산 오픈웨이트 모델(Qwen · DeepSeek)을 내 PC에 깔면 중국 서버로 데이터가 넘어가나요?', '<strong>아닙니다!</strong> 웹 사이트나 API로 접속할 때는 해외 서버로 가지만, <strong>모델 파일(.gguf)만 내려받아 내 PC(Ollama)에서 인터넷 끊고 돌리면</strong> 단순 수학 계산 파일일 뿐이라 어느 나라로도 데이터가 나가지 않습니다.'],
          ['Q. 모델 이름 뒤에 붙는 "Instruct", "Base", "Coder", "VL"은 무슨 뜻인가요?', '<strong>Base</strong>는 문장 이어쓰기 원본, <strong>Instruct/Chat</strong>은 질문에 답하게 다듬은 버전(일반 사용자용), <strong>Coder</strong>는 코딩 특화, <strong>VL</strong>은 사진·도면까지 보는 비전 모델입니다.']
        ],
        labDesc: '왼쪽에서 모델 라이선스 유형과 회사의 활용 목적(사내 내부 업무 vs 외부 상용 판매)을 선택해 법적 허용 여부와 주의사항을 확인해 보세요.',
        summary: [
          '공개 AI 모델 대부분은 완성된 두뇌 파일만 풀어주는 <strong>오픈웨이트(Open-Weights)</strong>이며, 내 PC에서 돌리면 해외 전송이 전혀 없습니다.',
          '회사 업무에는 <strong>Apache 2.0 · MIT · Llama · Gemma</strong>처럼 상업 허용 모델을 쓰고, <strong>NC(비상업)</strong> 모델은 피하세요.',
          '다운로드 시 항상 <strong>Instruct(대화용) · VL(이미지용)</strong> 접미사와 안전한 <strong>.gguf / .safetensors</strong> 포맷을 확인하세요.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>모델 라이선스 &amp; 사용 목적 선택</span><span style="color:var(--blue);">LICENSE CHECK</span></div>' +
            '<div class="lab-body">' +
              '<div><div class="field-lbl">1. 모델 라이선스 유형</div><div class="btn-row">' +
                '<button type="button" class="opt-btn ' + (s.lic === 'apache' ? 'active' : '') + '" onclick="wikiAct(\'3-3\',\'setLic\',\'apache\')">Apache 2.0 / MIT</button>' +
                '<button type="button" class="opt-btn ' + (s.lic === 'llama' ? 'active' : '') + '" onclick="wikiAct(\'3-3\',\'setLic\',\'llama\')">Llama 라이선스</button>' +
                '<button type="button" class="opt-btn ' + (s.lic === 'gemma' ? 'active' : '') + '" onclick="wikiAct(\'3-3\',\'setLic\',\'gemma\')">Gemma 약관</button>' +
                '<button type="button" class="opt-btn ' + (s.lic === 'ccnc' ? 'active' : '') + '" onclick="wikiAct(\'3-3\',\'setLic\',\'ccnc\')">CC-BY-NC (비상업)</button>' +
              '</div></div>' +
              '<div><div class="field-lbl">2. 우리 회사 활용 범위</div><div class="btn-row">' +
                '<button type="button" class="opt-btn ' + (s.use === 'internal' ? 'active' : '') + '" onclick="wikiAct(\'3-3\',\'setUse\',\'internal\')">사내 내부 업무 · 로컬 RAG</button>' +
                '<button type="button" class="opt-btn ' + (s.use === 'saas' ? 'active' : '') + '" onclick="wikiAct(\'3-3\',\'setUse\',\'saas\')">외부 고객용 상용 서비스 판매</button>' +
              '</div></div>' +
              '<div class="tip-box"><strong>해당 대표 모델:</strong> ' + wiki.esc(cur.model) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>라이선스 적합성 판정</span><span style="color:' + cur.color + ';">CHECK RESULT</span></div>' +
            '<div class="lab-body">' +
              '<div style="padding:14px 16px;border-radius:14px;background:var(--card-2);border-left:4px solid ' + cur.color + ';">' +
                '<div style="font-size:12px;font-weight:700;color:' + cur.color + ';margin-bottom:4px;">' + wiki.esc(cur.lic) + '</div>' +
                '<div style="font-size:15px;font-weight:700;color:var(--text-1);line-height:1.5;">' + wiki.esc(msg) + '</div>' +
              '</div>' +
              '<div class="tip-box"><strong>실무 주의사항:</strong> ' + wiki.esc(cur.warn) + '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 3-4: 양자화(GGUF·4bit) 쉽게 이해하기
  // ===========================================================================
  var QUANTS_3_4 = {
    fp16: { label: 'FP16 (16bit 원본)', mult: 2.0, iq: 100, speed: '1.0x (기준)', color: 'var(--blue)', note: '원본 무손실 품질이지만 메모리를 4배나 차지해 대형 서버 GPU가 아니면 일반 PC에서 돌리기 어렵습니다.' },
    q8: { label: 'Q8_0 (8bit 고화질)', mult: 1.05, iq: 99, speed: '1.7x 빠름', color: 'var(--green)', note: '원본과 눈으로 차이를 구별하기 어려운 99% 품질이면서 용량을 절반으로 줄입니다. VRAM이 넉넉할 때 최고입니다.' },
    q4: { label: 'Q4_K_M (4bit 실무 표준 ★)', mult: 0.62, iq: 96, speed: '2.8x 빠름', color: 'var(--green)', note: '전 세계 로컬 AI의 황금 표준! 용량을 1/3 이하로 확 줄이면서도 실무 지능의 약 96%를 그대로 유지합니다.' },
    q2: { label: 'Q2_K (2bit 극단 압축)', mult: 0.36, iq: 74, speed: '3.5x 빠름', color: 'var(--red)', note: '너무 과하게 반올림해 같은 말을 반복하거나 엉뚱한 환각이 급증합니다. 차라리 한 체급 작은 모델의 Q4_K_M이 훨씬 똑똑합니다!' }
  };

  W.registerUnit('3-4', {
    analogy: {
      tag: '3-4 역할 비유 · 초대용량 RAW 원본 사진(FP16)을 고화질 JPEG(4bit)로 알뜰하게 압축하기',
      text: '원본 AI 두뇌는 소수점 16자리 정밀 숫자(FP16)로 저장되어 너무 무겁습니다. 이 숫자를 실무에서 티가 거의 안 나는 수준으로 반올림(4bit 양자화)하면 용량이 1/4로 줄어 일반 윈도우 PC에서도 거뜬히 돌아갑니다.'
    },
    videos: [
      { id: 'F4mGvf-65x4', title: 'LLM 양자화 & 경량화 완벽 가이드: 70B 모델을 4GB~40GB로 압축하는 마법 (GGUF·AWQ)', ch: 'DoYouKnow · 8분' },
      { id: 'R731a4VVqR0', title: 'GGUF 양자화와 KV 캐시 최적화로 내 GPU 한계까지 끌어올리기', ch: '소울시커 · 39분' }
    ],
    popups: [
      { step: '원본 가중치 · FP16', title: '초정밀 원본 숫자 (무거움)', desc: '파라미터 1개당 16비트(2바이트)를 써서 14B 모델만 해도 무려 28GB VRAM이 필요합니다. 일반 개인 PC에서는 켜지도 못합니다.', ex: '사진 비유: DSLR로 찍은 50MB짜리 무압축 RAW 원본 파일입니다. 화질은 완벽하지만 너무 무겁습니다.' },
      { step: '정밀도 반올림 · 양자화', title: '4bit 압축 (Q4_K_M 황금 비율)', desc: '숫자 0.4182931...을 핵심 구간 16단계(4bit)로 영리하게 반올림합니다. 중요한 층은 정밀도를 살짝 높게 유지하는 K-Quant(K_M) 덕분에 지능 손실이 3~4%에 불과합니다.', ex: '사진 비유: 육안으로는 RAW 원본과 구분이 안 되는 5MB 고화질 JPEG(품질 95%)으로 변환한 상태입니다.' },
      { step: '단일 실행 포맷 · GGUF', title: 'GGUF (내 PC 로컬 AI 표준 파일)', desc: '압축된 모델 숫자와 설정 정보를 깔끔한 단일 파일(`.gguf`) 1개로 묶은 포맷입니다. Ollama와 LM Studio가 바로 이 GGUF 파일을 읽어 실행합니다.', ex: '파일 비유: 압축 풀 필요 없이 더블클릭 한 번으로 바로 재생되는 표준 MP4 동영상 파일과 같습니다.' },
      { step: '서버용 고속 포맷', title: 'AWQ / EXL2 / FP8 (vLLM 서버용)', desc: '여러 직원이 동시에 접속하는 사내 전용 리눅스 GPU 서버(vLLM)에서는 GGUF 대신 GPU 전용 고속 압축 포맷인 AWQ나 FP8을 주로 씁니다.', ex: '선택 공식: 개인 PC(Ollama·LM Studio) = GGUF(Q4_K_M), 사내 다중 접속 GPU 서버(vLLM) = AWQ / FP8!' }
    ],
    tools: [
      mkTool('검증된 GGUF 변환 배포처', 'Hugging Face (bartowski / unsloth GGUF)', ['다운로드 1순위', '완전 무료', '윈도우 실행 가능'],
        '신규 오픈 모델이 나오면 몇 시간 안에 가장 품질 손실이 적은 정석 GGUF(Q4_K_M, Q5_K_M, Q8_0) 파일을 올려주는 전 세계 로컬 AI 커뮤니티 최애 배포처입니다.',
        'Ollama 기본 목록에 아직 안 올라온 최신 모델이나 세밀한 양자화 버전(Q5_K_M, Q6_K)을 직접 고를 때',
        'LM Studio 검색창에서 "bartowski Qwen2.5 14B GGUF"처럼 검색해 Q4_K_M 파일을 클릭해 받으세요.',
        'Unsloth의 Dynamic 2.0 GGUF는 중요 레이어 정밀도를 자동 보존해 같은 4bit에서도 코딩·추론 손실이 더 적습니다.'),
      mkTool('원클릭 양자화 모델 선택', 'Ollama 태그 지정 (`:q4_K_M`, `:q8_0`)', ['입문 추천', '완전 무료', '윈도우 실행 가능'],
        'Ollama는 기본 다운로드 시 자동으로 가장 균형 잡힌 4bit(Q4_K_M) 모델을 내려받으며, VRAM이 남을 때는 태그만 붙여 고화질(Q8_0)을 골라 받을 수 있습니다.',
        '복잡한 파일 이름을 신경 쓰지 않고 가장 검증된 4bit 양자화 버전을 한 줄로 내려받고 싶을 때',
        '터미널에 "ollama run qwen2.5:14b-instruct-q4_K_M"처럼 뒤에 원하는 양자화 태그를 붙여 실행해 보세요.',
        'VRAM이 아주 넉넉하다면 Q4_K_M 대신 Q5_K_M이나 Q6_K를 쓰면 한국어 미세 뉘앙스와 코딩 정확도가 소폭 더 올라갑니다.'),
      mkTool('직접 GGUF 변환·양자화 도구', 'llama.cpp (`llama-quantize`)', ['개발·커스텀', '오픈소스 무료', '윈도우 실행 가능'],
        '내가 직접 파인튜닝(2-8)한 사내 전용 모델을 원하는 비트 수(Q4_K_M, Q8_0 등)의 GGUF 파일로 직접 압축 변환해 주는 공식 툴킷입니다.',
        'Unsloth나 Hugging Face에서 파인튜닝한 나만의 모델을 내 PC Ollama/LM Studio용 GGUF로 뽑아낼 때',
        'Unsloth를 쓰면 마지막 한 줄 `model.save_pretrained_gguf("out", quantization_method="q4_k_m")`로 자동 변환됩니다.',
        '양자화는 1회만 수행해 두면 이후엔 평생 가벼운 GGUF 파일 하나로 어디서나 빠르게 실행할 수 있습니다.'),
      mkTool('서버용 초고속 양자화 엔진', 'vLLM (AWQ · FP8 · GPTQ 지원)', ['사내 서버 표준', '완전 무료', '리눅스·도커'],
        '부서 공용 GPU 서버에서 수십 명 동시 요청을 처리할 때 AWQ·FP8 양자화 모델을 GPU 연산 유닛에 맞춰 초고속 일괄 처리(Continuous Batching)합니다.',
        '개인 PC용 Ollama를 넘어 사내 공용 GPU 서버에서 여러 직원의 동시 접속 속도를 극대화할 때',
        '최신 NVIDIA Ada/Hopper(RTX 4090/5090, L40S, H100) GPU에서는 FP8 양자화가 속도와 정확도 균형이 가장 뛰어납니다.',
        '단일 사용자 개인 PC에서는 vLLM보다 Ollama/LM Studio(GGUF)가 설치와 메모리 관리가 훨씬 간편합니다.'),
      mkTool('인기 유료 · 고성능 양자화 API 클라우드', 'Fireworks AI / Together AI / DeepInfra', ['인기 유료 TOP', '종량제 API', '클라우드'],
        '자체 개발한 초정밀 FP8/INT4 양자화 엔진으로 초대형 오픈 모델을 품질 저하 거의 없이 압도적인 속도와 초저가로 API 제공하는 대표 서비스입니다.',
        '내 PC에서 양자화 품질 저하를 걱정하지 않고 대형 오픈 모델을 저렴한 클라우드 API로 바로 호출할 때',
        '무료 크레딧으로 같은 모델의 FP8 API 결과와 내 PC Q4_K_M 로컬 결과를 비교해 보면 품질 차이를 정확히 알 수 있습니다.', 'paid'),
      mkTool('인기 유료 · 클라우드 GPU 양자화 테스트', 'RunPod / Lambda Cloud', ['인기 유료 TOP', '시간 과금', 'GPU 임대'],
        '고용량 FP16 원본 모델과 Q8/Q4 양자화 버전의 품질 차이를 직접 벤치마크하거나, 대규모 모델을 직접 AWQ/GGUF로 변환할 때 잠깐 빌려 쓰는 GPU 클라우드입니다.',
        '내 PC에 없는 48GB~80GB 대형 GPU가 1~2시간만 필요할 때 장비 구매 없이 저렴하게 작업할 때',
        '변환이 끝난 GGUF 파일은 내 PC나 Hugging Face 비공개 저장소로 내려받은 뒤 즉시 인스턴스를 종료하세요.', 'paid')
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
        headline: '양자화(4bit)는 "원본 사진을 고화질 JPEG로 압축"하듯<br/>AI 용량을 1/4로 줄여 내 PC에서도 돌게 만드는 마법입니다.',
        sub: '원본 대형 AI는 수십~수백 GB 메모리를 먹어 슈퍼컴퓨터만 돌릴 수 있었습니다. 실무 지능은 96% 지키면서 용량과 속도를 혁신한 양자화(Quantization)와 GGUF의 핵심을 익힙니다.',
        heroRows: [
          { k: '양자화(Quantization) 원리', v: 'AI 두뇌 속 정밀한 16bit 소수점 숫자를 4bit·8bit로 알뜰하게 반올림해 메모리 사용량과 읽기 시간을 3~4배 줄입니다.' },
          { k: '가장 많이 쓰는 황금 기준', v: '고민될 때는 무조건 <strong>Q4_K_M (4bit 중간 크기)</strong>! 용량 절감과 지능 보존(약 96%)의 밸런스가 가장 완벽합니다.' },
          { k: '절대 피해야 할 함정', v: '2bit(Q2_K) 이하 극단 압축은 AI가 횡설수설합니다. 32B를 2bit로 억지 압축하느니 14B의 Q4_K_M을 쓰는 게 훨씬 똑똑합니다!' }
        ],
        terms: ['로컬', 'LLM', '파인튜닝', '서버'],
        diagTitle: '무거운 원본 모델(FP16)이 가벼운 내 PC용 파일(GGUF 4bit)이 되는 과정',
        diagSub: '정밀도를 살짝 낮춰 메모리 병목을 없애면 용량이 줄어들 뿐 아니라 답변 생성 속도까지 2~3배 빨라집니다.',
        svgNodes: [
          { top: '원본 가중치', mono: 'FP16 (소수점 16bit)', title: '1. 무거운 원본', sub: '14B 기준 28 GB 필요' },
          { top: '지능형 반올림', mono: 'K-Quant (Q4_K_M)', title: '2. 4bit 양자화', sub: '핵심 층은 정밀도 보존', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '단일 파일 포장', mono: 'model-Q4_K_M.gguf', title: '3. GGUF 패키징', sub: '약 8.7 GB로 대폭 축소' },
          { top: '일반 PC 쾌속 실행', mono: '지능 96% · 속도 2.8배', title: '4. 내 PC에서 동작', sub: '12GB GPU에서도 쾌적!' }
        ],
        cmpTitle: '양자화 등급별(FP16 · Q8 · Q4 · Q2) 실무 선택표',
        cmpHead: ['등급 이름', '용량 (14B 기준)', '실무 추천도 · 특징'],
        cmpRows: [
          ['FP16 (원본)', '약 28 GB', '연구·학습 원본 (개인 PC 추론에는 비효율)'],
          ['Q8_0 (8bit)', '약 14.7 GB', '원본과 거의 동일(99%) · VRAM 여유 시 최고'],
          ['Q4_K_M (4bit)', '약 8.7 GB', '★ 전 세계 로컬 AI 기본 표준 (가성비 최강)'],
          ['Q2_K (2bit)', '약 5.0 GB', '비추천 · 지능 급락 및 환각·반복 오류 급증']
        ],
        qas: [
          ['Q. "Q4_K_M"에서 K와 M은 도대체 무슨 약자인가요?', '<strong>Q4</strong>는 4비트, <strong>K</strong>는 중요 가중치에 더 높은 정밀도를 배분하는 K-Quant 방식, <strong>M</strong>은 크기(S=Small, M=Medium, L=Large)입니다. 그냥 <strong>"Q4_K_M = 가장 균형 잡힌 4비트 표준"</strong>으로 기억하시면 끝입니다!'],
          ['Q. 큰 모델의 2bit vs 작은 모델의 4bit 중 무엇이 더 똑똑한가요?', '<strong>대부분 작은 모델의 4bit(Q4_K_M)나 6bit가 훨씬 안정적이고 똑똑합니다.</strong> 2~3bit 이하로 과압축하면 코딩 문법과 숫자 정확도가 눈에 띄게 망가집니다.']
        ],
        labDesc: '왼쪽에서 모델 크기(8B · 14B · 32B)와 양자화 등급(FP16 ~ Q2_K)을 바꿔보세요. 원본 대비 얼마나 메모리가 줄어드는지, 지능과 속도가 어떻게 균형을 이루는지 바로 비교할 수 있습니다.',
        summary: [
          '<strong>양자화(Quantization)</strong>는 모델 숫자의 소수점 정밀도를 낮춰 메모리 사용량을 1/3~1/4로 줄이고 속도를 높이는 기술입니다.',
          '내 PC용 로컬 AI 파일 포맷은 <strong>GGUF</strong>, 고민 없이 고르는 황금 표준 등급은 <strong>Q4_K_M</strong>입니다.',
          '<strong>2bit(Q2) 극압축은 지능이 크게 망가지므로</strong>, 내 VRAM에 맞는 체급 모델의 Q4_K_M~Q8_0을 쓰세요.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>모델 크기 &amp; 양자화 등급 선택</span><span style="color:var(--blue);">QUANT SIM</span></div>' +
            '<div class="lab-body">' +
              '<div><div class="field-lbl">1. 원본 모델 체급</div><div class="btn-row">' +
                [8, 14, 32].map(function (sz) {
                  return '<button type="button" class="opt-btn ' + (s.size === sz ? 'active' : '') + '" onclick="wikiAct(\'3-4\',\'setSize\',' + sz + ')">' + sz + 'B 모델</button>';
                }).join('') +
              '</div></div>' +
              '<div><div class="field-lbl">2. 양자화 압축 등급</div><div class="btn-row">' +
                Object.keys(QUANTS_3_4).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.quant === k ? 'active' : '') + '" onclick="wikiAct(\'3-4\',\'setQuant\',\'' + k + '\')">' + wiki.esc(QUANTS_3_4[k].label) + '</button>';
                }).join('') +
              '</div></div>' +
              '<div class="tip-box"><strong>특성 해설:</strong> ' + wiki.esc(q.note) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>용량 · 지능 보존 · 속도 비교</span><span style="color:' + q.color + ';">' + (savePct > 0 ? savePct + '% 절감' : '원본 무압축') + '</span></div>' +
            '<div class="lab-body">' +
              '<div style="display:flex;flex-direction:column;gap:12px;">' +
                '<div><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px;"><span>필요 메모리 (원본 ' + origGb + 'GB 대비)</span><strong style="color:var(--blue);">' + curGb + ' GB</strong></div>' +
                  '<div style="height:8px;border-radius:99px;background:var(--card-2);overflow:hidden;"><div style="height:100%;width:' + Math.round((curGb / origGb) * 100) + '%;background:var(--blue);border-radius:99px;"></div></div></div>' +
                '<div><div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px;"><span>원본 대비 지능 보존율</span><strong style="color:' + q.color + ';">' + q.iq + '%</strong></div>' +
                  '<div style="height:8px;border-radius:99px;background:var(--card-2);overflow:hidden;"><div style="height:100%;width:' + q.iq + '%;background:' + q.color + ';border-radius:99px;"></div></div></div>' +
              '</div>' +
              '<pre class="code-pre">파일명 예시: qwen2.5-' + s.size + 'b-instruct-' + s.quant + '.gguf\n예상 파일 크기: ' + curGb + ' GB (원본 ' + origGb + ' GB)\n상대 생성 속도: ' + q.speed + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 3-5: Ollama와 LM Studio 활용법
  // ===========================================================================
  var OLLAMA_RECIPES_3_5 = {
    chat: {
      label: '한국어 대화 · 보고서 요약 시작',
      cmd: '# 1) 모델 내려받기 + 즉시 대화 시작\nollama run qwen2.5:14b\n\n# 2) 현재 VRAM에 잘 올라갔는지 확인\nollama ps',
      tip: '8GB 그래픽카드라면 qwen2.5:7b, 12~16GB라면 qwen2.5:14b로 바꿔 입력하면 됩니다.'
    },
    vlm: {
      label: '로컬 도면 · 표 이미지 분석 (VLM)',
      cmd: '# 1) 한국어·표 판독 최강 로컬 VLM 받기\nollama pull qwen2.5vl:7b\n\n# 2) 이미지 파일 경로를 던져 표 추출\nollama run qwen2.5vl:7b "이 성적서 표를 마크다운으로 정리해줘 ./test_sheet.png"',
      tip: 'LM Studio 채팅창에 이미지를 Ctrl+V로 바로 붙여넣고 Qwen2.5-VL을 선택하면 더 직관적입니다.'
    },
    rag: {
      label: '사내 문서 RAG용 로컬 임베딩 준비',
      cmd: '# 한국어·영어 혼용 최강 로컬 임베딩 모델\nollama pull bge-m3\n\n# 설치된 모델 목록 확인\nollama list',
      tip: 'bge-m3를 받아두고 AnythingLLM이나 Open WebUI 임베딩 설정에서 선택하면 오프라인 RAG 완성!'
    },
    api: {
      label: '파이썬에서 내 PC 로컬 AI 호출 (API)',
      cmd: '# OpenAI 호환 로컬 주소(localhost:11434/v1) 호출 예시\nfrom openai import OpenAI\n\nclient = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")\nres = client.chat.completions.create(\n    model="qwen2.5:7b",\n    messages=[{"role": "user", "content": "EPDM 내열 한계를 1줄로 설명해 줘"}]\n)\nprint(res.choices[0].message.content)',
      tip: 'API 키가 필요 없고 요금이 0원입니다! n8n·Cline·Cursor에서도 이 로컬 주소만 넣으면 바로 연결됩니다.'
    }
  };

  W.registerUnit('3-5', {
    analogy: {
      tag: '3-5 역할 비유 · 마우스로 편하게 쓰는 "스마트 가전(LM Studio)" vs 어디든 연결하는 "표준 엔진(Ollama)"',
      text: 'LM Studio는 처음 켜자마자 마우스 클릭으로 모델을 고르고 대화하는 완성형 앱이고, Ollama는 가볍게 백그라운드에서 돌아가며 파이썬·n8n·Open WebUI·VS Code 등 모든 자동화 도구의 엔진이 되어줍니다.'
    },
    videos: [
      { id: 'G-zQ9vLtkPk', title: 'LM Studio 설치부터 AI 에이전트 구축까지 | 로컬 AI 완전정복', ch: '야몬! 노코드AI · 16분' },
      { id: 'BiRm9DdYLMg', title: "컴맹도 가능! '내 컴퓨터'에 진짜 AI 챗봇 설치하는 가장 쉬운 방법 (Ollama)", ch: '코드작업실 · 7분' },
      { id: 'MYivhXl4TF4', title: 'LM Studio 설치부터 실행까지 한 번에! 로컬 AI 시작하기', ch: 'Jinhwan Kim · 11분' }
    ],
    popups: [
      { step: 'GUI 입문 최강', title: 'LM Studio (클릭 몇 번으로 완료)', desc: '모델 검색, VRAM 호환 체크, 채팅창, 시스템 프롬프트, Temperature 조절, 로컬 서버 켜기까지 깔끔한 윈도우 앱 화면 안에서 전부 해결합니다.', ex: '가전 비유: 설치하고 버튼만 누르면 바로 작동하는 올인원 스마트 가전입니다.' },
      { step: '자동화 표준 엔진', title: 'Ollama (터미널 · 백그라운드 API)', desc: '설치 용량이 가볍고 윈도우 트레이에 상주하면서 `localhost:11434` 로컬 API를 띄워줍니다. 파이썬·n8n·Open WebUI·Cline과 가장 완벽하게 호환됩니다.', ex: '엔진 비유: 겉모습은 단순하지만 어떤 업무 자동화 도구에도 꽂아 쓸 수 있는 표준 모터 엔진입니다.' },
      { step: '핵심 설정 1개', title: '컨텍스트 길이(num_ctx) & 모델 경로', desc: '모델 파일은 1개당 5~20GB로 크므로 C 드라이브가 좁다면 저장 폴더(`OLLAMA_MODELS`)를 D 드라이브로 옮기고, 긴 문서용 컨텍스트 길이를 16K 이상으로 늘려 씁니다.', ex: '관리 팁: 기본 C 드라이브에 모델 5개만 받아도 금방 50GB가 차므로 처음에 D 드라이브로 경로를 잡아두면 쾌적합니다.' },
      { step: 'OpenAI 호환 규격', title: '주소 한 줄만 바꾸면 로컬 전환', desc: 'Ollama와 LM Studio 모두 OpenAI API와 똑같은 규격(`/v1/chat/completions`)을 제공하므로, 기존 자동화 도구에서 주소만 `localhost`로 바꾸면 무료 로컬 AI로 돌아갑니다.', ex: '호환성: 전기 콘센트 규격이 같아 클라우드 코드와 로컬 코드를 1초 만에 갈아끼울 수 있습니다.' }
    ],
    tools: [
      mkTool('가장 쉬운 윈도우 로컬 AI 앱', 'LM Studio', ['입문 1순위', '완전 무료', '윈도우 실행 가능'],
        '직관적인 검색·다운로드·채팅 UI, PDF 파일 첨부, 내 PC VRAM 호환 표시, 원클릭 로컬 API 서버(포트 1234)까지 입문자가 로컬 AI를 시작하는 최고의 앱입니다.',
        '검은 터미널 창이 부담스럽고, 마우스 클릭으로 모델을 비교하며 바로 채팅·파일 요약을 해보고 싶을 때',
        '설치 후 모델 검색 → 초록색 호환 모델 다운로드 → Chat 탭 상단에서 모델 로드만 누르면 즉시 대화 가능합니다.',
        '상단 우측 설정에서 Context Length를 8192~16384로 올려두면 긴 회의록이나 로그도 잘리지 않고 읽습니다.'),
      mkTool('자동화 · 개발자 표준 엔진', 'Ollama', ['실무 1순위', '완전 무료', '윈도우 실행 가능'],
        '단 한 줄 명령(`ollama run`)으로 모델을 실행하고, 백그라운드 로컬 서버로 Open WebUI·AnythingLLM·n8n·Cline·Python과 매끄럽게 연결되는 로컬 AI 표준입니다.',
        '내 PC에 띄운 로컬 AI를 파이썬 자동화, n8n, VS Code 코딩 에이전트(Cline)와 연결해 쓰고 싶을 때',
        '설치 후 윈도우 환경변수에 `OLLAMA_MODELS = D:\\ollama_models`를 미리 추가해 두면 C 드라이브 용량 걱정이 없습니다.',
        '최신 Ollama 윈도우 앱에는 자체 깔끔한 채팅 창도 기본 내장되어 있어 터미널 없이도 바로 대화할 수 있습니다.'),
      mkTool('로컬 AI용 ChatGPT 스타일 화면', 'Open WebUI / Chatbox', ['UI 추천', '무료 오픈소스', '윈도우 실행 가능'],
        'Ollama 엔진에 ChatGPT처럼 세련된 대화 목록, PDF RAG, 마크다운 표, 웹 검색 토글 화면을 붙여주는 대표 프론트엔드 앱입니다.',
        'Ollama로 여러 모델을 관리하면서 예쁜 대화창과 문서 첨부(RAG) 기능을 함께 쓰고 싶을 때',
        'Docker가 있다면 Open WebUI를, 단순 설치형 데스크톱 앱이 편하다면 Chatbox나 AnythingLLM을 연결하세요.',
        'Chatbox 앱에서 Model Provider → Ollama만 고르면 자동으로 내 PC 모델 목록이 1초 만에 뜹니다.'),
      mkTool('완전 오프라인 오픈소스 UI', 'Jan (Jan.ai)', ['오픈소스 UI', '완전 무료', '윈도우 실행 가능'],
        'LM Studio처럼 예쁜 데스크톱 화면을 제공하면서도 100% 오픈소스(AGPL)로 공개되어, 기업 내부에서 투명하게 검증해 쓰기 좋은 로컬 AI 앱입니다.',
        'LM Studio의 깔끔한 화면은 좋지만 사내 보안 규정상 100% 오픈소스 앱만 설치해야 할 때',
        'jan.ai에서 윈도우 설치 파일을 내려받아 실행하고 내장 허브에서 Qwen/Gemma GGUF를 클릭해 받으세요.',
        '로컬 모델뿐 아니라 원하면 클라우드 API 키도 한 앱에 함께 등록해 탭만 바꿔가며 쓸 수 있습니다.'),
      mkTool('인기 유료 · 기업용 LM Studio / 원격 관리', 'LM Studio Enterprise / Ollama Enterprise', ['인기 유료 TOP', '기업 배포', '사내 통제'],
        '회사 전체 직원의 PC에 승인된 사내 모델만 중앙 배포하고, 인터넷 다운로드 차단(폐쇄망)·감사 로그·보안 업데이트를 중앙 관리하는 기업용 라이선스입니다.',
        '개인 PC 테스트를 넘어 수십~수백 명 임직원 PC에 로컬 AI 환경을 안전하게 일괄 보급할 때',
        '소규모 파일럿은 무료 개인/업무 버전으로 시작하고, 전사 IT 관리 정책 연동이 필요할 때 기업용을 검토합니다.', 'paid'),
      mkTool('인기 유료 · 프라이빗 로컬 코딩 IDE 연동', 'Continue / Cursor + 사내 로컬 서버', ['인기 유료 TOP', '팀 협업', '윈도우 실행 가능'],
        '사내 GPU 서버에 띄운 Ollama/vLLM 주소를 직원들의 VS Code(Continue)나 팀 코딩 환경에 연결해 소스코드 유출 0%의 자동완성 환경을 운영합니다.',
        '회사 기밀 소스코드나 해석 매크로를 외부 코딩 AI에 보낼 수 없어 사내 전용 코딩 비서를 띄울 때',
        'Continue 확장은 개인 무료로 Ollama와 완벽 연동되며, 팀 중앙 규칙 관리 시 기업 플랜을 선택합니다.', 'paid')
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
        headline: '마우스로 바로 써보려면 LM Studio,<br/>자동화·파이썬과 연결하려면 Ollama가 정답입니다.',
        sub: '복잡한 파이썬 딥러닝 설정 없이 5분 만에 내 윈도우 PC에서 로컬 AI를 띄우는 양대 표준 도구 — Ollama와 LM Studio의 차이와 실전 활용 공식을 익힙니다.',
        heroRows: [
          { k: 'LM Studio (시각 올인원 앱)', v: '검색·VRAM 호환 표시·채팅·파일 첨부·파라미터 조절이 마우스 클릭으로 끝나 입문자와 모델 비교 테스트에 최고입니다.' },
          { k: 'Ollama (가벼운 백그라운드 엔진)', v: '명령어 한 줄(`ollama run`)로 실행되고 OpenAI 호환 API를 띄워 파이썬·n8n·Open WebUI·Cline과 가장 잘 붙습니다.' },
          { k: '둘 다 깔아도 괜찮을까?', v: '물론입니다! LM Studio로 여러 모델을 눈으로 비교해 본 뒤, 마음에 든 모델을 Ollama에 올려 자동화 파이프라인에 연결하는 흐름이 가장 좋습니다.' }
        ],
        terms: ['로컬', 'API', 'LLM', 'VLM'],
        diagTitle: '내 PC에 로컬 AI(Ollama · LM Studio)를 세팅하고 연결하는 4단계',
        diagSub: '한 번만 내려받아 두면 인터넷 없이도 채팅창과 파이썬·n8n 자동화가 모두 로컬 주소로 연결됩니다.',
        svgNodes: [
          { top: '원클릭 설치', mono: 'Ollama / LM Studio', title: '1. 런타임 설치', sub: '윈도우 설치 파일 실행' },
          { top: '모델 다운로드', mono: 'qwen2.5 / bge-m3', title: '2. GGUF 내려받기', sub: '내 VRAM에 맞는 4bit 선택' },
          { top: '로컬 서버 가동', mono: 'localhost:11434', title: '3. 로컬 API 열기', sub: 'OpenAI 호환 규격 제공' },
          { top: '업무 앱 연결', mono: 'Python · n8n · WebUI', title: '4. 채팅 · 자동화', sub: '요금 0원 · 외부 유출 0%' }
        ],
        cmpTitle: 'Ollama vs LM Studio 실무 비교표',
        cmpHead: ['비교 항목', 'LM Studio', 'Ollama'],
        cmpRows: [
          ['사용 방식', '완성형 데스크톱 GUI 앱 (초보자 친화)', '경량 CLI + 기본 채팅앱 + 백그라운드 서비스'],
          ['모델 탐색', 'Hugging Face 수만 개 GGUF 직접 검색', '검증된 공식 라이브러리 위주 (간편 설치)'],
          ['외부 도구 연동', '개발자 탭에서 서버 켜기 (포트 1234)', '기본 상주 실행 (포트 11434 · 생태계 1위)'],
          ['추천 대상', '입문자, 모델 비교, 파라미터 직접 튜닝', '파이썬 자동화, n8n, Open WebUI, 사내 서버']
        ],
        qas: [
          ['Q. Ollama로 받은 모델 파일이 C 드라이브 용량을 너무 많이 먹어요!', '윈도우 검색 → "시스템 환경 변수 편집" → 새로 만들기에 변수명 <code>OLLAMA_MODELS</code>, 값에 <code>D:\\ollama_models</code>를 넣고 Ollama를 재시작하면 D 드라이브에 깔끔하게 저장됩니다.'],
          ['Q. Ollama로 긴 문서를 넣었더니 앞부분 내용을 자꾸 잊어버려요.', 'Ollama는 메모리 절약을 위해 기본 컨텍스트가 작게(예: 2048~4096) 잡히는 경우가 있습니다. Modelfile이나 API 호출 시 <code>num_ctx: 16384</code>로 늘려주면 긴 문서도 또렷이 기억합니다.']
        ],
        labDesc: '왼쪽에서 내 PC 로컬 AI로 해보고 싶은 작업 4가지를 눌러보세요. 바로 복사해 윈도우 터미널이나 파이썬에 붙여넣어 실행할 수 있는 실전 명령어 레시피가 만들어집니다.',
        summary: [
          '<strong>LM Studio</strong>는 마우스 클릭으로 모델을 고르고 바로 대화하는 입문·테스트 최강 앱입니다.',
          '<strong>Ollama</strong>는 `localhost:11434` OpenAI 호환 API를 띄워 파이썬·n8n·RAG 도구와 연결하는 실무 표준 엔진입니다.',
          '모델 용량이 크므로 <strong>저장 경로(D 드라이브)</strong>와 <strong>컨텍스트 길이(num_ctx)</strong> 2가지만 챙기면 막힘없이 쓸 수 있습니다.'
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
              '<div class="tip-box"><strong>활용 팁:</strong> ' + wiki.esc(cur.tip) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>바로 실행하는 Ollama 명령어 · 코드</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'3-5\',\'copyCmd\')">코드 복사</button></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(cur.cmd) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 3-6: 폐쇄망·사내 보안과 데이터 보호
  // ===========================================================================
  var DOCS_3_6 = {
    drawing: {
      label: '신차용 고무 부품 도면·단가표 (극비)',
      level: '1급 대외비 (사외 전송 절대 금지)',
      raw: '고객사: 현대차 신차 프로젝트 NE-26\n품번: SP-901-REV4 (공급 단가: 4,850원)\n핵심 배합비: EPDM 62%, 카본블랙 N550 28%, 가교제 1.8%\n담당자: 김OO 수석 (010-1234-5678)',
      masked: '고객사: [고객사A] 신규 프로젝트\n품번: [부품X] (공급 단가: [금액 비공개])\n핵심 배합비: EPDM 계열 일반 배합\n담당자: [담당자] ([연락처 삭제])'
    },
    log: {
      label: '해석 에러 로그 (프로젝트명 포함)',
      level: '2급 사내 한정 (마스킹 후 외부 가능)',
      raw: 'Job: Hyundai_SP101_Mount_v7.dat\nError 3009: Contact convergence failed at increment 142 (max strain 42.8%).\nAuthor: park_cae@company.co.kr',
      masked: 'Job: [PROJECT_PART].dat\nError 3009: Contact convergence failed at increment 142 (max strain 42.8%).\nAuthor: [USER_EMAIL]'
    },
    public: {
      label: '공개 ISO 규격·파이썬 문법 질문',
      level: '3급 공개 자료 (클라우드 자유 활용)',
      raw: '파이썬 pandas로 CSV 파일에서 온도가 120 이상인 행만 추려 엑셀로 저장하는 예제 코드 알려줘.',
      masked: '(민감 정보 없음 — 원문 그대로 클라우드 AI 사용 가능)'
    }
  };

  W.registerUnit('3-6', {
    analogy: {
      tag: '3-6 역할 비유 · 사내 기밀 서류는 "검은 매직(마스킹)"으로 가리고 내보내거나, "사내 보안실(폐쇄망)" 안에서만 열람하기',
      text: '클라우드 AI에 사내 문서를 그대로 붙여넣는 것은 대외비 도면을 외부 복사집에 맡기는 것과 같습니다. 자료를 3등급으로 나누고, 개인정보·품번·배합비는 마스킹하거나 인터넷이 끊긴 폐쇄망 로컬 AI로만 처리해야 안전합니다.'
    },
    videos: [
      { id: 'ULDIMDuDY3A', title: '외부 유출 걱정 없는 프라이빗 로컬 AI 구축하기', ch: 'SBNURI · 8분' },
      { id: 'et8iYuidWuU', title: '보안 규정과 온프레미스 vs 클라우드 선택 기준 정리', ch: '쉐어드IT · 9분' }
    ],
    popups: [
      { step: '1단계 · 등급 분류', title: '데이터 3등급 보안 분류', desc: '① 1급 극비(배합비·도면·단가·고객명 → 로컬/폐쇄망 전용) ② 2급 사내 한정(에러 로그·일반 초안 → 마스킹 후 기업용) ③ 3급 공개(문법·공개 지식 → 자유).', ex: '분류 습관: 복사·붙여넣기 전 "이 문장이 외부 뉴스에 실리면 큰일 날까?" 3초만 멈춰 점검합니다.' },
      { step: '2단계 · 가명·마스킹', title: '민감 정보 자동 가리기 (PII Masking)', desc: '어쩔 수 없이 클라우드 AI의 도움을 받아야 할 때는 고객사명→A사, 품번→Part-X, 실명·전화번호·단가는 반드시 지우고 순수 기술 문제만 묻습니다.', ex: '검은 매직 비유: 신원·단가·배합비는 검은 펜으로 가리고 "접촉 해석 에러 3009 해결법"만 묻는 것입니다.' },
      { step: '3단계 · 폐쇄망 반입', title: '오프라인(Air-Gap) 모델 반입 절차', desc: '인터넷이 완전히 끊긴 사내망에서는 외부 PC에서 설치 파일(Ollama)·GGUF 모델·파이썬 패키지(`.whl`)를 미리 받아 사내 보안 반입 절차를 거쳐 옮겨 설치합니다.', ex: '반입 비유: 인터넷이 안 되는 연구실에 백과사전 책(GGUF)과 도구 상자(.whl)를 보안 검사 후 직접 들고 들어갑니다.' },
      { step: '4단계 · 섀도우 AI 금지', title: '학습 제외 설정 & 기업 승인 도구 준수', desc: '개인 무료 계정에 회사 문서를 몰래 넣는 "섀도우 AI"가 가장 큰 보안 사고 원인입니다. 무료 계정 학습 제외 옵션과 사내 보안 가이드라인을 반드시 지키세요.', ex: '보안 원칙: 편리함 때문에 개인 계정에 대외비 PDF를 올리는 순간 사내 보안 규정 위반이 됩니다.' }
    ],
    tools: [
      mkTool('민감 정보 자동 마스킹 (오픈소스)', 'Microsoft Presidio', ['보안 1순위', '완전 무료', '윈도우 실행 가능'],
        '텍스트를 AI에 보내기 전 이름, 전화번호, 이메일, 주민번호, 계좌번호, 사내 키워드를 자동으로 탐지해 `[PERSON]`, `[PHONE]`으로 가려주는 마이크로소프트 오픈소스입니다.',
        '사내 자동화 파이프라인에서 문서를 클라우드 AI로 보내기 전 개인정보·고객정보를 자동 제거하고 싶을 때',
        '파이썬에서 `presidio-analyzer`와 사내 품번·고객사 사전(Custom Recognizer)을 붙여 자동 전처리 필터를 만듭니다.',
        '단순 수동 작업이라면 텍스트 편집기의 "모두 바꾸기(Ctrl+H)"로 고객사명·품번만 바꿔도 큰 사고를 막습니다.'),
      mkTool('폐쇄망 모델 · 패키지 오프라인 반입', 'Ollama / pip download (오프라인 .whl)', ['폐쇄망 필수', '완전 무료', '윈도우 실행 가능'],
        '인터넷이 되는 PC에서 GGUF 모델 파일과 파이썬 패키지(`pip download -r requirements.txt`)를 폴더로 묶어 폐쇄망 PC에 복사해 오프라인 설치하는 표준 기법입니다.',
        '인터넷이 완전히 차단된 회사 연구소 PC에 로컬 AI와 파이썬 업무 자동화를 구축해야 할 때',
        '외부 PC에서 `ollama pull`로 받은 모델 폴더나 Hugging Face `.gguf` 파일을 사내 망연계 보안 반입으로 옮깁니다.',
        'Docker 환경이라면 `docker save -o image.tar`로 컨테이너를 통째로 파일 저장해 폐쇄망에서 `docker load`로 띄웁니다.'),
      mkTool('사내 네트워크 차단 검증', 'Windows 방화벽 아웃바운드 규칙', ['보안 검증', '기본 내장', '윈도우 실행 가능'],
        '로컬 AI 앱(Ollama·LM Studio·AnythingLLM)이 혹시라도 외부 인터넷으로 통신하는지 확인하고, 아예 외부 연결을 OS 차원에서 100% 차단 잠금할 수 있습니다.',
        '사내 정보보안팀에 "이 로컬 AI 프로그램은 외부 통신을 아예 차단했다"는 기술적 증빙을 제시할 때',
        '고급 보안이 포함된 Windows Defender 방화벽 → 아웃바운드 규칙에서 해당 실행 파일의 외부 통신을 차단 설정하세요.',
        '차단 후에도 `localhost`(127.0.0.1) 내부 통신은 정상 동작하므로 오프라인 로컬 AI와 RAG가 완벽히 돌아갑니다.'),
      mkTool('무료 계정 학습 제외 체크', 'ChatGPT · Claude · Gemini 데이터 제어 설정', ['기본 습관', '무료 설정', '웹 설정'],
        '개인 무료/유료 계정을 쓸 때도 내 대화가 AI 모델 재학습에 사용되지 않도록 10초 만에 꺼두는 필수 프라이버시 설정입니다.',
        '일반 업무 참고 질문을 하면서도 내 대화 기록이 타인 답변 학습에 섞이지 않게 막고 싶을 때',
        'ChatGPT(설정→데이터 제어→모두를 위한 모델 개선 OFF), Claude(Privacy 설정 OFF), Gemini(활동 보관 설정 확인).',
        '주의: 학습 제외를 꺼도 회사의 대외비 1급 문서는 개인 계정이 아니라 반드시 로컬 AI 또는 승인된 기업용 AI만 쓰세요.'),
      mkTool('인기 유료 · 기업용 AI 보안 게이트웨이(DLP)', 'Cloudflare AI Gateway / Lakera Guard / Zscaler', ['인기 유료 TOP', '기업 보안', '실시간 차단'],
        '임직원이 외부 AI로 보내는 프롬프트에 소스코드·도면·개인정보·금지 키워드가 섞여 있으면 실시간으로 전송을 차단하거나 자동 마스킹하고 감사 로그를 남깁니다.',
        '전사 직원의 안전한 클라우드 AI 활용을 허용하면서도 기밀 유출 사고를 시스템적으로 원천 차단할 때',
        'Cloudflare AI Gateway는 무료 티어로도 요청 로깅·속도 제한·캐싱 기능을 체험해 볼 수 있습니다.', 'paid'),
      mkTool('인기 유료 · 기업 보안 보장 AI 플랜', 'Microsoft 365 Copilot / ChatGPT Enterprise / Claude Enterprise', ['인기 유료 TOP', '기업 계약', '보안 인증'],
        '사내 보안 등급(ISO 27001, SOC 2), Zero Data Retention(즉시 삭제), 기존 사내 파일 권한(ACL) 연동을 법적으로 보증하는 기업 표준 유료 플랜입니다.',
        '사내 보안 심의를 정식으로 통과해 전 직원이 안심하고 업무 문서를 다룰 수 있는 클라우드 AI를 도입할 때',
        '이미 Microsoft 365(아웃룩·팀즈·엑셀)를 전사 사용 중이라면 사내 보안팀 승인 절차가 가장 빠른 편입니다.', 'paid')
    ],
    initialState: { doc: 'drawing', mask: true, localOnly: true },
    handlers: {
      setDoc: function (s, wiki, k) { s.doc = k; wiki.renderMain(); },
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('3-6');
      var cur = DOCS_3_6[s.doc] || DOCS_3_6.drawing;
      var safe = s.doc === 'public' || s.localOnly || (s.doc === 'log' && s.mask);
      var statusTxt = safe
        ? (s.localOnly ? '안전 · 로컬/폐쇄망 완결 (외부 유출 0%)' : '안전 · 보안 규칙 준수')
        : (s.doc === 'drawing' ? '치명적 위험 · 1급 대외비 외부 전송 금지!' : '주의 · 고객사/이메일 마스킹 필요!');
      var stCol = safe ? 'var(--green)' : (s.doc === 'drawing' ? 'var(--red)' : 'var(--amber)');
      return buildUnitPage(u, wiki, {
        headline: 'AI 보안의 핵심은 "무조건 금지"가 아니라<br/>기밀 등급 분류 · 마스킹 · 폐쇄망 로컬 실행 3단계입니다.',
        sub: '사내 기밀 유출 사고의 대부분은 해킹이 아니라 직원이 편하자고 대외비 문서를 개인 AI 채팅창에 붙여넣으면서 발생합니다. 안전하게 AI를 쓰는 실무 보안 수칙을 익힙니다.',
        heroRows: [
          { k: '절대 외부에 넣으면 안 되는 1급 자료', v: '배합비·도면 치수·단가·고객사 신차 프로젝트명·개인 연락처·사내 API 키는 오직 로컬/폐쇄망에서만 다룹니다.' },
          { k: '마스킹(가명화) 습관', v: '해석 에러 로그처럼 기술 원리만 물어볼 때는 프로젝트명·이메일을 `[PART_A]`로 바꾼 뒤 질문하면 100% 안전합니다.' },
          { k: '폐쇄망(Air-Gap) 구축 방법', v: '외부 PC에서 GGUF 모델·Docker 이미지·파이썬 패키지를 미리 묶어 보안 반입하면 인터넷 없는 연구실에서도 AI가 돌아갑니다.' }
        ],
        terms: ['로컬', 'HTTP/HTTPS', '도커', '서버'],
        diagTitle: '사내 문서가 보안 사고 없이 AI를 통과하는 4단계 방어선',
        diagSub: '문서 등급을 먼저 나누고, 외부로 나갈 자료는 마스킹을, 1급 기밀은 로컬 AI로 격리합니다.',
        svgNodes: [
          { top: '기밀 등급 판단', mono: '1급 · 2급 · 3급', title: '1. 문서 등급 분류', sub: '배합비·단가·고객명 확인' },
          { top: '민감 정보 제거', mono: '고객사→[A사] 마스킹', title: '2. 자동 가명화', sub: '이름·품번·이메일 가리기', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '안전 경로 분기', mono: '로컬 AI vs 기업 클라우드', title: '3. 실행 환경 격리', sub: '1급 기밀은 폐쇄망 직행' },
          { top: '감사 · 안전 완료', mono: '유출 0% · 규정 준수', title: '4. 안전한 업무 활용', sub: '사내 보안 심의 통과' }
        ],
        cmpTitle: '자료 등급별 AI 사용 허용 가이드라인',
        cmpHead: ['보안 등급', '대표 자료 예시', '허용되는 AI 환경'],
        cmpRows: [
          ['1급 극비', '배합비, 신차 도면, 단가, 인사·급여', '로컬 AI (내 PC) · 사내 온프레미스 서버만 허용'],
          ['2급 사내 한정', '해석 에러 로그, 일반 회의 메모', '로컬 AI 또는 민감 정보 마스킹 후 기업 승인 클라우드'],
          ['3급 공개 자료', '파이썬 문법, 공개 ISO 규격, 일반 IT 공부', '일반 클라우드 AI 자유 활용 (학습 제외 권장)']
        ],
        qas: [
          ['Q. ChatGPT 유료(Plus) 계정은 돈을 내니까 회사 도면을 올려도 안전한가요?', '<strong>주의하세요!</strong> 개인 Plus 계정은 회사 보안 통제(감사 로그·퇴사자 권한 회수·DPA 법적 계약) 밖에 있어 대부분 대기업·중견기업 보안 규정상 대외비 업로드가 금지됩니다. 1급 자료는 반드시 로컬 AI나 회사 승인 Enterprise를 쓰세요.'],
          ['Q. 인터넷이 아예 안 되는 폐쇄망 PC에 Ollama 모델을 어떻게 옮기나요?', '외부 PC에서 Hugging Face의 `.gguf` 파일 1개와 Modelfile을 다운받아 사내 보안 반입(USB/망연계)으로 옮긴 뒤, 폐쇄망 PC에서 `ollama create mymodel -f Modelfile` 명령 한 줄로 등록하면 끝납니다!']
        ],
        labDesc: '왼쪽에서 사내 문서 유형을 고르고 마스킹·로컬 전용 스위치를 조작해 보세요. 보안 위험 판정과 클라우드 전송 전 마스킹 변환 결과를 실시간으로 확인할 수 있습니다.',
        summary: [
          '<strong>1급 기밀(배합비·도면·단가·고객정보)</strong>은 개인 클라우드 AI에 절대 넣지 말고 로컬/폐쇄망에서만 처리합니다.',
          '기술 에러·문서 표현 교정 등 외부 AI를 쓸 때는 <strong>고객사·품번·이메일 마스킹</strong>을 3초 습관으로 만드세요.',
          '인터넷이 끊긴 폐쇄망도 <strong>GGUF 파일 + Docker tar + pip 오프라인 패키지</strong> 반입으로 완벽한 로컬 AI 구축이 가능합니다.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>사내 문서 &amp; 보안 조치 선택</span><span style="color:var(--blue);">SECURITY CHECK</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(DOCS_3_6).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.doc === k ? 'active' : '') + '" onclick="wikiAct(\'3-6\',\'setDoc\',\'' + k + '\')">' + wiki.esc(DOCS_3_6[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="tip-box"><strong>문서 등급:</strong> ' + wiki.esc(cur.level) + '</div>' +
              '<label class="ios-toggle-row"><span><strong>민감 정보 마스킹 적용</strong> (고객사·품번·이메일 가림)</span><input type="checkbox" class="ios-switch" ' + (s.mask ? 'checked' : '') + ' onchange="wikiAct(\'3-6\',\'toggle\',\'mask\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>폐쇄망 로컬 AI에서만 실행</strong> (외부 전송 차단)</span><input type="checkbox" class="ios-switch" ' + (s.localOnly ? 'checked' : '') + ' onchange="wikiAct(\'3-6\',\'toggle\',\'localOnly\')" /></label>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>보안 판정 &amp; 전송 텍스트</span><span style="color:' + stCol + ';">' + (safe ? 'SAFE' : 'BLOCK') + '</span></div>' +
            '<div class="lab-body">' +
              '<div style="padding:12px 14px;border-radius:12px;background:var(--card-2);border-left:4px solid ' + stCol + ';font-size:14.5px;font-weight:700;color:' + stCol + ';">' + wiki.esc(statusTxt) + '</div>' +
              '<pre class="code-pre">' + wiki.esc(s.mask ? cur.masked : cur.raw) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 3-7: OCR과 문서·도면 자동 텍스트화
  // ===========================================================================
  var OCR_DOCS_3_7 = {
    scanTable: {
      label: '스캔된 PDF 시험 성적서 (병합 표)',
      best: '문서 레이아웃 파서 (Docling · Upstage Parse) 또는 로컬 VLM',
      rawOcr: '항목 기준 측정 판정 인장강도 12.0 이상 13.4 합격 경도 60 +-5 61 합격 (표 칸이 전부 한 줄로 무너짐!)',
      smartOut: '| 시험 항목 | 규격 기준 | 측정치 | 판정 |\n|---|---|---|---|\n| 인장강도 | 12.0 MPa 이상 | 13.4 MPa | PASS |\n| 경도 | 60 ± 5 Shore A | 61 Shore A | PASS |',
      cmd: '# Docling으로 스캔 PDF 표를 마크다운으로 정밀 추출\npip install docling\ndocling test_report.pdf --to md'
    },
    cad2d: {
      label: '구형 스캔 2D 도면 (치수·표제란)',
      best: '표제란 크롭 OCR + 영역 확대 로컬 VLM (Qwen2.5-VL)',
      rawOcr: 'Ø8.5 R2.0 EPDM-60 ±0.1 SP-101 (어느 구멍 치수인지 위치 맥락 소실)',
      smartOut: '[표제란 추출] 품번: SP-101 / 재질: EPDM-60 / 일반공차: ±0.1 mm\n[단면 A-A 확대 분석] 상단 볼트홀 지름 Ø8.5 mm, 코너 필렛 R2.0 mm\n※ 미세 공차 최종 확인은 엔지니어 원도면 대조 권장',
      cmd: '# 1) PDF 도면을 300 DPI 고해상도 PNG로 변환 후 표제란/핵심구역 크롭\n# 2) 로컬 VLM(qwen2.5vl)에 확대 이미지를 전달해 비교표 생성'
    },
    receipt: {
      label: '부품 라벨 · 영수증 대량 스캔 (1,000장)',
      best: '고속 오픈소스 OCR (PaddleOCR · EasyOCR)',
      rawOcr: 'LOT: 20260318-A04 / PART: SP-101 / QTY: 500 EA / PASS',
      smartOut: '{"lot": "20260318-A04", "part": "SP-101", "qty": 500, "status": "PASS"} (장당 0.1초 고속 일괄 CSV 저장)',
      cmd: '# PaddleOCR 한국어 고속 일괄 추출\npip install paddleocr\n# 폴더 내 이미지 1,000장을 2분 안에 CSV로 자동 정리'
    }
  };

  W.registerUnit('3-7', {
    analogy: {
      tag: '3-7 역할 비유 · 종이 사진 속 글자만 받아 적는 "속기사(전통 OCR)" vs 표와 도표 구조까지 복원하는 "문서 편집 디자이너(최신 파서·VLM)"',
      text: '스캔된 PDF는 컴퓨터 눈에 그냥 "사진"일 뿐이라 복사도 검색도 안 됩니다. 이 사진에서 글자와 표 구조를 뽑아 AI와 엑셀이 읽을 수 있는 마크다운·CSV 재료로 바꿔주는 첫 관문이 바로 OCR과 문서 파싱입니다.'
    },
    videos: [
      { id: '_UhBFDRj2TA', title: 'OCR로 스캔 PDF 글자 추출하는 3가지 방법 | PDF 글자 인식 해결법', ch: 'Tenorshare Korea · 4분' },
      { id: 'W-OYh5Lsi6Y', title: '파이썬으로 PDF 텍스트 원하는 대로 뽑아내기', ch: '다비드스튜디오 · 11분' },
      { id: 'RI9_Oh9vO4o', title: 'PDF 속 이미지와 텍스트, OCR로 추출하는 원리 1분 정리', ch: '어도비코리아 · 1분' }
    ],
    popups: [
      { step: '01 · 이미지 vs 디지털 PDF', title: '마우스 드래그가 되는지 먼저 확인', desc: '워드에서 바로 저장한 디지털 PDF는 OCR 없이 0.01초 만에 완벽한 텍스트 추출이 됩니다. 반면 스캐너로 찍은 이미지 PDF는 글자가 그림이라 반드시 OCR이 필요합니다.', ex: '1초 판별법: PDF에서 글자를 마우스로 드래그해 복사가 안 되면 100% 스캔 이미지 PDF입니다!' },
      { step: '02 · 해상도 전처리', title: '300 DPI 변환 · 기울기 보정', desc: '흐릿하거나 삐뚤게 스캔된 서류는 OCR 오독률(0↔O, 1↔l, 6↔8)이 급증합니다. PDF를 최소 300 DPI 고해상도 이미지로 렌더링하고 기울기를 바로 잡아야 정확도가 확 올라갑니다.', ex: '안경 비유: 안경이 뿌연 상태로 작은 도면 숫자를 읽으면 8을 3으로 착각하는 것과 같습니다.' },
      { step: '03 · 레이아웃 + 표 복원', title: '전통 OCR → 레이아웃 파서(Docling) & VLM', desc: '글자만 줄줄이 뽑던 옛 OCR을 넘어, 최신 문서 파서(Docling·MinerU)와 VLM은 제목 계층, 2단 편집, 병합된 셀 표를 마크다운 표로 온전히 살려냅니다.', ex: 'RAG 핵심: 사내 기술 문서 RAG의 성패는 AI 모델보다 "표가 깨지지 않게 OCR·파싱했느냐"에 달려 있습니다.' },
      { step: '04 · 사후 정제 & 검수', title: '단위 · 합계 교차 검증', desc: '추출된 텍스트를 로컬 LLM에 넘겨 오타를 정리하고 JSON/엑셀로 구조화한 뒤, 중요 수치·공차는 원본과 교차 검증해 자동화 신뢰도를 완성합니다.', ex: '품질 관리: 자동 추출 후 숫자 합계나 범위(예: 경도 30~95) 이상치만 자동 체크해도 오독을 99% 잡습니다.' }
    ],
    tools: [
      mkTool('복잡한 PDF 표 파싱 1위 오픈소스', 'Docling (IBM 오픈소스)', ['실무 1순위', '완전 무료', '윈도우 실행 가능'],
        'PDF·DOCX·PPTX·스캔 이미지 속 2단 편집과 복잡한 병합 표를 깔끔한 마크다운·JSON으로 오프라인 로컬 변환해 주는 현재 가장 인기 있는 오픈소스 문서 파서입니다.',
        '사내 기밀 PDF 성적서·매뉴얼을 외부 유출 없이 로컬 PC에서 RAG용 마크다운으로 일괄 변환할 때',
        '파이썬에서 `pip install docling` 설치 후 명령줄에 `docling 문서.pdf --to md` 한 줄만 치면 변환됩니다.',
        'Open WebUI와 바로 연동되어 사내 PDF 업로드 시 표 인식률을 비약적으로 끌어올릴 수 있습니다.'),
      mkTool('초고속 다국어 오픈소스 OCR', 'PaddleOCR / EasyOCR', ['대량 고속', '완전 무료', '윈도우 실행 가능'],
        '한국어·영어·숫자 인식률이 뛰어나며, 가벼운 PC에서도 수천 장의 스캔 영수증·라벨·단순 문서 글자와 위치 좌표를 초고속으로 뽑아냅니다.',
        '수백~수천 장의 정형 이미지(부품 라벨, 영수증, 단순 스캔본)를 비용 0원으로 대량 텍스트화할 때',
        '파이썬에서 `pip install paddleocr` 설치 후 `lang="korean"` 옵션으로 폴더 내 이미지를 일괄 처리합니다.',
        '복잡한 표 구조나 도면 맥락 해석은 Docling이나 로컬 VLM(Qwen2.5-VL)이 훨씬 강합니다.'),
      mkTool('로컬 도면·표 비전 OCR', 'Qwen2.5-VL / Marker / MinerU', ['도면·수식 강추', '완전 무료', '윈도우 실행 가능'],
        '글자뿐 아니라 공학 수식, 그래프, 도면 주석까지 통째로 보고 마크다운·LaTeX·JSON으로 바꿔주는 최신 오픈소스 VLM 및 학술·기술 문서 파서입니다.',
        '수학 공식·물성 그래프·도면 표제란이 섞인 엔지니어링 기술 문서를 오프라인으로 텍스트화할 때',
        '가벼운 테스트는 LM Studio/Ollama에 `qwen2.5vl:7b`를 띄워 캡처 이미지를 붙여넣는 것이 가장 빠릅니다.',
        '도면 전체를 통째로 넣지 말고 표제란·공차 구역을 나눠 크롭(Crop)해 넘기면 작은 숫자 오독이 확 줄어듭니다.'),
      mkTool('디지털 PDF 초고속 추출', 'PyMuPDF (fitz) / MarkItDown (MS)', ['초경량 필수', '완전 무료', '윈도우 실행 가능'],
        '스캔 사진이 아닌 일반 디지털 PDF·워드·엑셀·PPT를 0.05초 만에 텍스트와 마크다운으로 뽑아내는 초고속 파이썬 라이브러리입니다.',
        '이미 글자 복사가 되는 디지털 PDF 보고서 수백 개에서 필요한 문단만 순식간에 파이썬으로 모을 때',
        '`pip install pymupdf` 또는 `pip install markitdown` 설치 후 5줄 코드로 폴더 전체를 텍스트화할 수 있습니다.',
        '항상 먼저 PyMuPDF로 텍스트가 뽑히는지 확인하고, 글자가 0자인 스캔 페이지에만 무거운 OCR/VLM을 돌리면 속도가 20배 빨라집니다.'),
      mkTool('인기 유료 · 한국어 최강 문서 파싱 API', 'Upstage Document Parse / NAVER CLOVA OCR', ['인기 유료 TOP', '한국어 1위', '클라우드 API'],
        '까다로운 한국어 공문서·손글씨·기울어진 스캔 시험 성적서와 복잡한 병합 표를 업계 최고 정확도의 HTML/JSON으로 변환하는 대표 국산 문서 AI입니다.',
        '오픈소스 OCR로 자꾸 표와 한글 숫자가 깨지는 까다로운 문서를 높은 정확도로 대량 처리해야 할 때',
        '웹 콘솔 무료 크레딧으로 가장 까다로운 샘플 성적서 2~3장을 먼저 테스트해 오픈소스와 정확도를 비교해 보세요.', 'paid'),
      mkTool('인기 유료 · PDF 종합 편집·OCR 툴', 'Adobe Acrobat Pro / ABBYY FineReader', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        '코딩 없이 윈도우 프로그램에서 스캔 PDF 수백 페이지를 클릭 한 번으로 "검색 가능한 PDF", 편집 가능한 Word·Excel 표로 깔끔하게 변환합니다.',
        '파이썬 자동화 없이 사무실에서 스캔 서류를 바로 엑셀이나 워드로 고쳐 써야 하는 일반 실무자',
        '변환된 엑셀 파일의 소수점과 합계 수식은 마지막에 SUM 검산 한 번으로 오독 여부를 빠르게 확인하세요.', 'paid')
    ],
    initialState: { doc: 'scanTable' },
    handlers: {
      setDoc: function (s, wiki, k) { s.doc = k; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('3-7');
      var cur = OCR_DOCS_3_7[s.doc] || OCR_DOCS_3_7.scanTable;
      return buildUnitPage(u, wiki, {
        headline: '스캔된 PDF와 도면은 컴퓨터 눈에 그냥 "사진"입니다 —<br/>OCR과 문서 파서로 표와 글자를 살려내야 AI가 읽습니다.',
        sub: '사내에 쌓인 과거 시험 성적서와 구형 도면 PDF를 AI(RAG)와 엑셀 자동화의 재료로 바꾸는 핵심 기술 — 전통 OCR과 최신 레이아웃 파서·VLM의 차이를 익힙니다.',
        heroRows: [
          { k: '가장 먼저 확인할 1초 테스트', v: 'PDF 글자를 마우스로 드래그해 복사되면 "디지털 PDF"(초고속 추출), 드래그 안 되면 "스캔 사진"(OCR/VLM 필수)입니다.' },
          { k: '전통 OCR vs 최신 파서(Docling·VLM)', v: '전통 OCR은 글자만 한 줄로 뭉개져 표가 깨지지만, 최신 레이아웃 파서와 VLM은 병합 셀과 제목 구조까지 마크다운으로 살립니다.' },
          { k: '정확도를 2배 올리는 2가지 비결', v: '① 스캔 PDF는 300 DPI 고해상도 렌더링 ② 대형 도면은 표제란·치수 구역을 확대 크롭(Crop)해서 인식!' }
        ],
        terms: ['OCR', 'VLM', '로컬', 'JSON'],
        diagTitle: '스캔 PDF · 도면이 AI가 읽는 구조화 데이터로 바뀌는 4단계',
        diagSub: '전처리(해상도)와 레이아웃 복원을 거치면 흩어진 사진 글자가 완벽한 마크다운 표와 JSON으로 변합니다.',
        svgNodes: [
          { top: '원본 유형 판별', mono: '디지털 vs 스캔 PDF', title: '1. 문서 판별', sub: '드래그 복사 가능 여부 체크' },
          { top: '이미지 전처리', mono: '300 DPI · 영역 크롭', title: '2. 해상도 보정', sub: '작은 치수 뭉개짐 방지', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '구조화 추출', mono: 'Docling / Paddle / VLM', title: '3. OCR · 표 복원', sub: '병합 셀 · 문단 계층 유지' },
          { top: 'AI · 엑셀 투입', mono: 'Markdown / CSV / RAG', title: '4. 자동화 활용', sub: '사내 검색 · 수치 집계 완료' }
        ],
        cmpTitle: '문서 유형별 최적 텍스트 추출 도구 선택표',
        cmpHead: ['문서 유형', '추천 1순위 도구', '선택 이유'],
        cmpRows: [
          ['디지털 PDF (복사 가능)', 'PyMuPDF / MarkItDown', 'OCR 불필요 · 0.05초 초고속 100% 정확'],
          ['스캔 PDF 성적서 (표)', 'Docling (로컬) / Upstage Parse', '병합 셀과 행·열 표 구조를 마크다운으로 보존'],
          ['구형 2D 도면 · 그래프', '영역 크롭 + 로컬 VLM (Qwen2.5-VL)', '그림 맥락과 주석 위치 관계까지 종합 이해'],
          ['라벨·영수증 수천 장', 'PaddleOCR (오픈소스)', '가볍고 빠름 · 대량 일괄 CSV 저장에 최적']
        ],
        qas: [
          ['Q. 스캔 PDF를 그대로 RAG(2-7)에 넣었는데 AI가 아무것도 못 찾아요!', '스캔 PDF는 내부 텍스트가 0글자이기 때문입니다! 반드시 <strong>Docling이나 OCR 엔진을 먼저 통과시켜 텍스트·마크다운으로 바꾼 뒤</strong> RAG 벡터 DB에 넣어야 검색됩니다.'],
          ['Q. 숫자 0과 알파벳 O, 숫자 6과 8 오독을 어떻게 줄이나요?', '① 해상도를 300 DPI 이상으로 올리고 ② 추출 직후 파이썬이나 LLM으로 <strong>품번 규칙(예: 영문2자-숫자3자)과 허용 수치 범위</strong>를 자동 검산하면 오독을 대부분 걸러낼 수 있습니다.']
        ],
        labDesc: '왼쪽에서 스캔 문서 유형 3가지를 선택해 보세요. 단순 전통 OCR의 깨진 결과와, 최신 레이아웃 파서·VLM의 구조화 결과 및 실전 실행 명령어를 나란히 비교할 수 있습니다.',
        summary: [
          '드래그 복사가 안 되는 <strong>스캔 PDF·도면</strong>은 반드시 OCR·문서 파서를 거쳐야 엑셀과 RAG가 읽을 수 있습니다.',
          '단순 대량 글자는 <strong>PaddleOCR</strong>, 복잡한 표는 <strong>Docling</strong>, 도면·그래프 맥락은 <strong>로컬 VLM</strong>이 정답입니다.',
          '<strong>300 DPI 고해상도 + 도면 핵심 구역 확대 크롭 + 수치 검산</strong> 3단계로 현장 정확도를 크게 끌어올리세요.'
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
              '<div class="tip-box" style="border-left:3px solid var(--blue);"><strong>최적 추천 엔진:</strong><br/>' + wiki.esc(cur.best) + '</div>' +
              '<div class="tip-box" style="border-left:3px solid var(--red);"><strong>전통 단순 OCR 결과 (구조 붕괴):</strong><br/>' + wiki.esc(cur.rawOcr) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>최신 구조화 추출 결과 &amp; 실행법</span><span style="color:var(--green);">STRUCTURED</span></div>' +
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
  // UNIT 3-8: 온프레미스 사내 AI 서버 구성
  // ===========================================================================
  var SERVERS_3_8 = {
    small: {
      label: '소규모 팀 (3~10명 · 파일럿)',
      hw: '워크스테이션 1대 · RTX 4090 / 5090 (24~32GB VRAM) + RAM 64GB',
      engine: 'Ollama + Open WebUI (Docker) + Docling RAG',
      models: 'Qwen 2.5 14B~32B (Q4_K_M) + BGE-M3 임베딩',
      budget: '약 500만 ~ 800만 원 (일시불 · 추가 월 구독료 0원)',
      note: '가장 적은 예산으로 부서 파일럿을 1주일 만에 띄우기 좋은 구성입니다. 동시 접속 2~3명이 쾌적하게 사용합니다.'
    },
    mid: {
      label: '중규모 부서 (15~40명 · 정식 운영)',
      hw: '랙 서버 1대 · RTX 5090/L40S × 2장 (64~96GB VRAM) + RAM 128GB+',
      engine: 'vLLM (다중 동시 처리) + Open WebUI + pgvector DB + Nginx HTTPS',
      models: 'Qwen 2.5 32B (FP8) + Qwen2.5-VL (도면/표 전용) 동시 상주',
      budget: '약 2,000만 ~ 4,000만 원 (사내 전산실 랙 설치)',
      note: 'Ollama 대신 vLLM 엔진을 써야 5~10명이 동시에 질문해도 줄 서서 기다리지 않고 병렬(Continuous Batching) 처리됩니다!'
    },
    ent: {
      label: '전사 도입 (50~200명+ · 고가용성)',
      hw: '엔터프라이즈 GPU 서버 · NVIDIA H100/H200/L40S 4~8장 클러스터',
      engine: 'vLLM + LiteLLM 게이트웨이 + 사내 SSO(AD) 인증 + 감사 로그/권한 연동',
      models: '70B+ 추론 모델 + 부서별 전용 RAG 지식창고 + n8n 자동화 연계',
      budget: '1억 원 이상 (또는 프라이빗 VPC 클라우드 하이브리드 병행 검토)',
      note: '전사 규모에서는 GPU 성능 못지않게 부서별 문서 열람 권한(ACL), SSO 로그인, 사용량 모니터링 설계가 성패를 가릅니다.'
    }
  };

  W.registerUnit('3-8', {
    analogy: {
      tag: '3-8 역할 비유 · 각자 책상 위 커피머신(개인 PC 로컬) 대신, "부서 라운지 공용 에스프레소 머신(사내 AI 서버)" 1대 설치하기',
      text: '직원 20명에게 전부 비싼 GPU PC를 사줄 필요는 없습니다. 회사 전산실에 고성능 AI 서버 1대만 띄우고 브라우저 웹 주소(Open WebUI)를 열어주면, 일반 저사양 사무용 노트북으로도 전 직원이 안전하게 사내 AI를 씁니다.'
    },
    videos: [
      { id: 'R5yzRFqEGWE', title: '내 PC·사내 서버에 로컬 LLM 구축하기 (Ollama + Open WebUI 10분)', ch: '혼자 굴리는 AI · 8분' },
      { id: 'ULDIMDuDY3A', title: '프라이빗 로컬 AI 서버 구축 실전 가이드', ch: 'SBNURI · 8분' }
    ],
    popups: [
      { step: '01 · 사내 접속 화면', title: 'Open WebUI (직원용 웹 포털)', desc: '직원들은 복잡한 설치 없이 크롬·엣지로 사내 주소(`https://ai.company.local`)에만 접속하면 ChatGPT와 거의 똑같은 화면으로 사내 AI와 문서를 씁니다.', ex: '라운지 비유: 사원증으로 로그인해 버튼만 누르면 바로 이용할 수 있는 깔끔한 사내 공용 포털입니다.' },
      { step: '02 · 인증 · 리버스 프록시', title: 'Nginx / Caddy + 사내 SSO · HTTPS', desc: '사내 IP 대역에서만 접속을 허용하고, 부서별 계정(LDAP/AD)과 HTTPS 암호화 자물쇠를 붙여 누가 어떤 모델을 쓰는지 안전하게 관리합니다.', ex: '출입 통제: 회사 건물 출입증(사내 계정)이 있는 직원만 들어올 수 있는 보안 게이트입니다.' },
      { step: '03 · 고성능 추론 엔진', title: 'Ollama(소규모) vs vLLM(다중 접속)', desc: '직원 1~3명은 Ollama로 충분하지만, 10명 이상이 동시에 질문하면 한 번에 여러 요청을 묶어 처리하는 `vLLM` 엔진으로 바꿔야 대기 시간이 사라집니다.', ex: '머신 비유: 한 잔씩 내리는 가정용 머신(Ollama) vs 동시에 8잔을 뽑아내는 업소용 머신(vLLM)입니다.' },
      { step: '04 · 공용 지식 창고', title: '사내 RAG · 자동화(n8n) 통합', desc: '서버 안에 부서 공용 규격서·매뉴얼 벡터 DB(pgvector/Qdrant)와 n8n 자동화를 함께 묶으면 전 팀원이 최신 사내 표준을 공유하는 AI 허브가 완성됩니다.', ex: '중앙 도서관: 부서원 누구나 최신 규정집을 검색하고 같은 양식으로 보고서를 뽑는 지식 허브입니다.' }
    ],
    tools: [
      mkTool('사내 AI 포털 UI 1위', 'Open WebUI (Docker)', ['사내 구축 1순위', '무료 오픈소스', '윈도우·리눅스'],
        'ChatGPT와 흡사한 세련된 UI, 사내 계정/관리자 승인, 부서별 Knowledge(RAG) 공유, 모델별 권한 통제까지 사내 AI 서버 프론트엔드의 압도적 표준입니다.',
        '사내 GPU 서버 1대에 부서원 모두가 브라우저로 접속해 쓰는 사내 전용 ChatGPT를 10분 만에 띄울 때',
        'Docker Compose 파일 1개로 Open WebUI + Ollama를 묶어 띄우면 즉시 사내 웹 포털이 완성됩니다.',
        '관리자 패널에서 "신규 가입 시 관리자 승인 필수"를 켜두면 허가된 부서원만 접속하도록 깔끔히 통제됩니다.'),
      mkTool('다중 접속 고속 추론 엔진', 'vLLM (오픈소스)', ['중·대규모 표준', '완전 무료', '리눅스·도커'],
        'PagedAttention과 Continuous Batching 기술로 수십 명이 동시에 질문해도 GPU 활용률을 100%로 끌어올려 대기 시간을 극소화하는 기업용 추론 엔진 1위입니다.',
        '부서원 10명 이상이 동시에 사내 AI 서버에 접속하는데 Ollama가 순차 대기하느라 느려질 때',
        '리눅스 GPU 서버에서 공식 Docker 이미지(`vllm/vllm-openai`)로 띄우고 Open WebUI에 OpenAI 호환 주소로 연결합니다.',
        'OpenAI API와 완벽 호환되어 기존 자동화 스크립트와 n8n·Cline에서도 주소만 연결해 바로 쓸 수 있습니다.'),
      mkTool('통합 AI 모델 라우터 · 사용량 관리', 'LiteLLM Proxy (오픈소스)', ['운영 관리 필수', '완전 무료', '도커'],
        '사내 로컬 모델(vLLM/Ollama)과 승인된 클라우드 API를 하나의 단일 주소로 묶고, 부서·직원별 가상 API 키 발급, 월 예산 한도, 호출 로그 감사를 제공합니다.',
        '사내 여러 AI 모델과 부서별 사용량·예산을 중앙에서 한눈에 통제하고 대시보드로 보고할 때',
        'Open WebUI와 추론 엔진 사이에 LiteLLM Proxy를 두면 모델 교체나 장애 시 자동 우회(Fallback)가 매끄럽습니다.',
        '나중에 새 오픈 모델로 갈아끼워도 직원들이 쓰는 API 주소와 앱 설정은 단 한 줄도 고칠 필요가 없습니다.'),
      mkTool('원클릭 컨테이너 배포 관리', 'Docker Compose + Portainer', ['인프라 필수', '완전 무료', '윈도우·리눅스'],
        'Open WebUI, vLLM/Ollama, Qdrant(벡터DB), n8n, Nginx 5개 서비스를 YAML 설정 파일 1개로 한 번에 켜고 끄며 웹 화면에서 상태를 모니터링합니다.',
        '전담 인프라 엔지니어가 없어도 사내 AI 서버 구성을 깔끔하게 문서화하고 장애 시 10초 만에 재시작할 때',
        '모든 데이터 폴더(볼륨)를 매일 야간 사내 NAS로 자동 백업하도록 스케줄을 걸어두면 디스크 고장도 안심입니다.',
        'Portainer 무료 커뮤니티 버전을 깔면 브라우저에서 컨테이너 재시작과 로그 확인을 마우스 클릭으로 할 수 있습니다.'),
      mkTool('인기 유료 · 기업용 AI 서버 하드웨어', 'NVIDIA DGX / Dell·Supermicro AI 서버', ['인기 유료 TOP', '엔터프라이즈', '기술 보증'],
        '24시간 365일 풀로드 AI 추론을 견디는 서버 전용 냉각·전원 이중화·ECC 메모리와 공식 하드웨어 A/S를 제공하는 기업 전산실 표준 AI 서버입니다.',
        '일반 조립 PC의 발열·고장 위험을 없애고 전사 정식 서비스용으로 3~5년 안정 운영할 장비가 필요할 때',
        '초기 파일럿은 일반 워크스테이션(RTX 4090/5090)으로 ROI를 증명한 뒤, 전사 확산 시 랙 서버 예산을 신청하세요.', 'paid'),
      mkTool('인기 유료 · 기업용 올인원 프라이빗 AI 플랫폼', 'Open WebUI Enterprise / NVIDIA AI Enterprise / Cohere Private', ['인기 유료 TOP', '연간 구독', '전담 지원'],
        '오픈소스 스택 위에 기업 전용 SLA 기술 지원, 보안 취약점 패치 보증, 사내 ERP·권한 시스템(ACL) 정밀 연동을 패키지로 제공하는 상용 솔루션입니다.',
        '전산실 운영 인력이 부족해 오픈소스 보안 패치와 장애 대응을 전문 벤더 보증 계약으로 해결해야 할 때',
        '무료 오픈소스(Open WebUI + vLLM)로 실제 직원 활용도와 절감 시간을 먼저 검증하면 도입 설득력이 압도적입니다.', 'paid')
    ],
    initialState: { tier: 'small' },
    handlers: {
      setTier: function (s, wiki, k) { s.tier = k; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('3-8');
      var cur = SERVERS_3_8[s.tier] || SERVERS_3_8.small;
      return buildUnitPage(u, wiki, {
        headline: '직원마다 비싼 GPU PC를 살 필요 없습니다 —<br/>전산실 공용 서버 1대로 전 부서가 브라우저에서 안전하게 씁니다.',
        sub: '개인 PC 로컬 AI 실험이 성공했다면 다음 단계는 팀 전체가 함께 쓰는 온프레미스 사내 AI 서버입니다. 인원 규모별 GPU 사양과 Docker 구축 청사진을 한눈에 설계합니다.',
        heroRows: [
          { k: '온프레미스 AI 서버의 장점', v: '직원 노트북 사양이 낮아도 브라우저로 사내 주소에 접속해 32B~70B급 고성능 로컬 AI와 공용 RAG를 외부 유출 0%로 씁니다.' },
          { k: '소규모 vs 중규모 핵심 분기점', v: '동시 접속 1~3명은 <strong>Ollama</strong>로 간편하게, 10명 이상 동시 접속은 병렬 처리 엔진인 <strong>vLLM</strong>으로 올리는 게 정석입니다.' },
          { k: '성공하는 사내 도입 순서', v: '① 500만 원대 파일럿 워크스테이션 1대로 팀 성과(ROI) 증명 → ② 사내 규격서 RAG 탑재 → ③ 전사 랙 서버 확장!' }
        ],
        terms: ['서버', '로컬', '도커', 'HTTP/HTTPS'],
        diagTitle: '사내 온프레미스 AI 서버 표준 4계층 아키텍처',
        diagSub: '직원 브라우저에서 들어온 요청이 사내 보안 게이트를 거쳐 GPU 추론 엔진과 사내 문서 DB로 연결됩니다.',
        svgNodes: [
          { top: '직원 접속 화면', mono: 'Open WebUI (브라우저)', title: '1. 사내 AI 포털', sub: '일반 노트북에서 바로 접속' },
          { top: '보안 · 사용량 통제', mono: 'Nginx HTTPS · LiteLLM', title: '2. 사내 보안 게이트', sub: '사내 IP · 계정 인증 · 감사', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: 'GPU 추론 엔진', mono: 'Ollama / vLLM (GPU)', title: '3. 고속 AI 엔진', sub: 'Qwen 32B · VLM 병렬 실행' },
          { top: '지식 · 자동화 허브', mono: 'pgvector RAG · n8n', title: '4. 사내 지식 결합', sub: '부서 규격서 · 업무 자동화' }
        ],
        cmpTitle: '개인 로컬 PC vs 사내 온프레미스 서버 vs 기업 클라우드',
        cmpHead: ['구분', '초기 투자 · 운영', '가장 어울리는 단계'],
        cmpRows: [
          ['개인 PC 로컬 AI', '기존 PC 활용 · 관리 0', '엔지니어 개인 학습·파일럿·소규모 자동화'],
          ['사내 온프레미스 서버', '초기 GPU 투자 · 월 과금 0원', '폐쇄망 제조/연구소, 부서 공용 기밀 문서 RAG'],
          ['기업 보안 클라우드', '초기 0원 · 인원당 월 구독', '전산 인프라 인력 부족, 최상위 추론 성능 최우선']
        ],
        qas: [
          ['Q. 회사에 남는 고사양 해석(CAE)용 워크스테이션 PC를 사내 AI 파일럿 서버로 써도 되나요?', '<strong>최고의 출발점입니다!</strong> 해석용 워크스테이션에 NVIDIA GPU(VRAM 16~24GB)가 이미 있다면, 추가 구매 0원으로 Docker에 Ollama + Open WebUI를 올려 1주일 만에 팀 파일럿을 증명할 수 있습니다.'],
          ['Q. 사내 AI 서버를 24시간 켜두면 전기료가 엄청 많이 나오나요?', 'AI GPU는 질문이 없을 때(대기 상태) 전력을 20~40W만 씁니다. 1대 워크스테이션 기준 실제 사무실 업무 시간(일 8시간 간헐 사용) 전기료는 월 몇만 원 수준으로 클라우드 팀 구독료보다 훨씬 저렴합니다.']
        ],
        labDesc: '왼쪽에서 우리 팀·회사의 예상 사용자 규모를 선택해 보세요. 그 규모에 딱 맞는 GPU 하드웨어 사양, 추천 소프트웨어 스택, 예상 예산과 핵심 설계 팁을 즉시 제안해 드립니다.',
        summary: [
          '<strong>Open WebUI + Ollama/vLLM + Docker</strong> 조합이면 사내 전산실에 ChatGPT급 프라이빗 AI 포털을 무료 소프트웨어로 구축합니다.',
          '동시 접속이 적은 파일럿은 <strong>Ollama</strong>, 10명 이상 다중 접속은 <strong>vLLM</strong> 엔진을 선택하세요.',
          '처음부터 억대 서버를 사지 말고, <strong>소규모 워크스테이션 파일럿</strong>으로 부서 실무 효과를 먼저 입증하는 것이 성공 공식입니다.'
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
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>맞춤 사내 AI 서버 청사진</span><span style="color:var(--green);">BLUEPRINT</span></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">• 권장 하드웨어:\n  ' + wiki.esc(cur.hw) + '\n\n• 소프트웨어 스택:\n  ' + wiki.esc(cur.engine) + '\n\n• 추천 로컬 모델:\n  ' + wiki.esc(cur.models) + '\n\n• 예상 초기 예산:\n  ' + wiki.esc(cur.budget) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });
})(window.WIKI);