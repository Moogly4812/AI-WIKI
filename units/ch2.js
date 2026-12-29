/**
 * 나만의 IT·AI 백과사전 — CHAPTER 02 모듈 (units/ch2.js)
 * 포함 단원: 2-1 ~ 2-9 (AI·LLM 핵심 원리 전체 9개 단원)
 * 6회차 검수 반영(2026-12 기준): P0-19, P0-22, E-7~E-14, P1-1, P1-3, P1-9~12, P1-28, P2-1, P2-2, 8-C 저작권·출처·과장 표현 정정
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
  // UNIT 2-1: 인공지능·머신러닝·딥러닝 차이 (E-7 카페 예시 교체)
  // ===========================================================================
  var TASKS_2_1 = {
    rule: {
      label: '원두·우유 재고 10개 미만 알림',
      best: '규칙 기반 프로그램 (if문 · 전통 코딩)',
      layer: '인공지능 이전 · 단순 자동화',
      color: 'var(--text-1)',
      reason: '기준 숫자(10개 미만)가 이미 명확하므로 AI를 학습시킬 필요가 없습니다. 파이썬이나 엑셀 if문 한 줄이 가장 저렴하고 일관됩니다(단, 코드 조건식 검증은 필수).',
      code: '# AI가 필요 없는 명확한 기준 판정\nif stock_count < 10:\n    send_alert("우유 재고 부족 — 발주 필요")'
    },
    ml: {
      label: '날씨와 요일로 내일 음료 판매량 예측',
      best: '머신러닝 (XGBoost · 회귀 · 트리 모델)',
      layer: '머신러닝 (표 데이터 특화)',
      color: 'var(--amber)',
      reason: '기온·강수량·요일·공휴일 같은 엑셀 표(정형 데이터)에서 패턴을 찾아 숫자를 예측할 때는 무거운 딥러닝보다 머신러닝이 빠르고 해석하기 쉽습니다.',
      code: '# 표 데이터(엑셀/CSV) 기반 판매량 예측\nfeatures = ["temp_c", "rain_mm", "weekday", "is_holiday"]\npred_cups = xgboost_model.predict(tomorrow_row)'
    },
    dl: {
      label: '택배로 온 찌그러진 상자 사진 구분',
      best: '딥러닝 (CNN · 비전 신경망)',
      layer: '딥러닝 (이미지·소리·영상 특화)',
      color: 'var(--blue)',
      reason: '찌그러지거나 젖은 상자 모양을 사람이 일일이 숫자 규칙으로 적기 어렵습니다. 정상/파손 상자 사진을 신경망에 학습시켜 특징을 스스로 익히게 하는 딥러닝이 적합합니다.',
      code: '# 비전 딥러닝 분류 파이프라인\nscore = vision_cnn.inspect("box_delivery_042.jpg")\nresult = "파손 의심(확인 필요)" if score > 0.85 else "정상"'
    },
    genai: {
      label: '주간 매출표 읽고 운영 보고서 초안 작성',
      best: '생성형 AI · LLM (딥러닝의 최신 진화)',
      layer: '딥러닝 → 생성형 AI (LLM)',
      color: 'var(--green)',
      reason: '분류나 수치 예측을 넘어 표의 맥락을 읽고 사람처럼 문장·요약·할 일 초안을 만들어 내야 하므로 생성형 AI(LLM)가 적합합니다(숫자 계산은 코드에 맡기고 문장 정리만 AI 활용).',
      code: '# 생성형 AI(LLM)에게 요약·초안 요청\nprompt = "매출표에서 기준 미달 메뉴 2건을 중심으로 주간보고 초안 3줄을 써줘."\ndraft = llm.generate(prompt)'
    }
  };

  W.registerUnit('2-1', {
    analogy: {
      tag: '2-1 역할 비유 · 러시아 마트료시카 인형 (큰 우산 속 단계별 진화)',
      text: '가장 큰 인형이 인공지능(AI), 그 안에 데이터를 스스로 공부하는 머신러닝(ML), 그 안에 깊은 신경망을 쓰는 딥러닝(DL), 가장 핵심에 글을 창작하는 생성형 AI(LLM)가 겹겹이 들어 있습니다.'
    },
    videos: [
      { id: 'jPs3n9Vou9c', title: "이 영상 하나면 '인공지능', '머신러닝', '딥러닝' 이해가 됩니다 | 서울대 AI박사 6분 정리", ch: '메타코드M · 6분' },
      { id: 'NbLVcMmxSw0', title: '딥러닝?? 머신러닝?? 대체 뭐가 다른거야? 차이점 한 번에 알기', ch: '국가과학기술연구회(NST) · 5분' },
      { id: 'WeHFmpDN_ks', title: '[딥러닝, 머신러닝, 인공지능] 이 영상 하나로 끝내드립니다', ch: '메타코드M · 23분' }
    ],
    popups: [
      { step: '가장 큰 우산 · AI', title: '인공지능 (Artificial Intelligence)', desc: '기계가 사람처럼 판단·추론·대화하게 만드는 모든 기술을 통칭하는 가장 넓은 개념입니다. 규칙 기반 프로그램부터 최신 생성형 AI까지 모두 포함됩니다.', ex: '마트료시카 비유: 겉에서 전체를 감싸고 있는 가장 큰 인형입니다.' },
      { step: '2번째 층 · ML', title: '머신러닝 (Machine Learning)', desc: '사람이 규칙(if문)을 일일이 짜지 않고, 과거 데이터(날씨·요일·판매량)를 주면 기계가 스스로 예측 공식을 찾게 만드는 기술입니다.', ex: '마트료시카 비유: 엑셀 표(정형 데이터)에서 숨은 규칙을 찾아내는 데이터 분석가입니다.' },
      { step: '3번째 층 · DL', title: '딥러닝 (Deep Learning)', desc: '머신러닝 중에서도 다층 신경망을 깊게 쌓아 사진·음성·자연어처럼 표로 표현하기 어려운 비정형 데이터를 이해하는 기술입니다.', ex: '마트료시카 비유: 사람이 특징을 일일이 지정하지 않아도 찌그러진 상자 사진이나 음성을 구분하는 눈과 귀를 가진 두뇌입니다.' },
      { step: '최신 핵심 · GenAI', title: '생성형 AI · LLM (Generative AI)', desc: '딥러닝(트랜스포머 구조)이 발전해 기존 자료를 분류하는 수준을 넘어, 새로운 글·보고서 초안·코드·이미지까지 직접 생성해 내는 최신 세대입니다.', ex: '마트료시카 비유: 우리가 매일 쓰는 Gemini, Claude, ChatGPT가 바로 이 안쪽의 최신 진화체입니다.' }
    ],
    tools: [
      mkTool('노코드 딥러닝 체험', 'Google Teachable Machine', ['입문 1순위', '완전 무료', '외부 통신'],
        '코딩 없이 웹캠 사진이나 이미지 파일을 올려 몇 분 만에 나만의 이미지·소리 분류 딥러닝 모델을 직접 학습시켜 볼 수 있는 구글 무료 도구입니다.',
        '머신러닝·딥러닝이 "데이터를 보고 스스로 기준을 학습한다"는 원리를 눈으로 체험하고 싶을 때',
        'teachablemachine.withgoogle.com에서 "이미지 프로젝트"를 열고 정상/찌그러진 상자 사진 10장씩 넣어 학습을 눌러보세요.',
        '학습이 끝난 모델은 웹(JS)이나 파이썬 코드로 내보내기(Export)할 수 있습니다.'),
      mkTool('비주얼 머신러닝 실습', 'Orange Data Mining', ['입문 추천', '오픈소스 무료', '윈도우 실행 가능'],
        '파이썬 코딩 없이 블록을 선으로 이어 엑셀·CSV 데이터를 불러오고, 머신러닝 예측·군집 분석·그래프 시각화까지 마우스로 해보는 오픈소스 도구입니다. (로컬 실행)',
        '매장 매출 CSV 데이터를 머신러닝으로 분석해 보고 싶지만 아직 파이썬 코드가 부담스러울 때',
        '설치 후 왼쪽에서 "File" 블록으로 CSV를 불러오고 "Data Table"과 "Tree" 블록을 선으로 연결해 보세요.',
        '어떤 변수(날씨·요일 등)가 판매량에 가장 큰 영향을 미치는지 나무 그림으로 한눈에 보여줍니다.'),
      mkTool('파이썬 머신러닝 표준', 'scikit-learn (사이킷런)', ['실무 표준', '오픈소스 무료', '윈도우 실행 가능'],
        '엑셀·CSV 표 데이터를 예측·분류할 때 가장 먼저 쓰는 파이썬 표준 머신러닝 라이브러리입니다. (로컬 실행)',
        '과거 매출·운영 기록으로 수치 예측(회귀)이나 등급 분류 모델을 파이썬으로 가볍게 만들고 싶을 때',
        'Google Colab이나 내 PC 파이썬에서 `pip install scikit-learn` 설치 후 RandomForest 예제를 돌려보세요.',
        '표 형태 데이터에서는 복잡한 딥러닝보다 scikit-learn이나 XGBoost가 더 빠르고 원인 설명도 쉽습니다.'),
      mkTool('딥러닝 핵심 엔진', 'PyTorch (파이토치)', ['업계 표준', '오픈소스 무료', '윈도우 실행 가능'],
        '전 세계 AI 연구실과 오픈웨이트 모델 개발에서 표준으로 쓰이는 오픈소스 딥러닝 프레임워크입니다. (로컬 실행)',
        '이미지 분류나 딥러닝 모델 내부 구조를 본격적으로 학습·수정해 보고 싶을 때',
        '내 PC에 NVIDIA GPU가 없다면 무료 Google Colab에서 런타임을 GPU로 바꾸고 PyTorch 예제를 실행해 보세요.',
        '최신 오픈웨이트 AI 모델 상당수가 PyTorch 기반으로 공개됩니다.'),
      mkTool('오픈소스 AI 모델 백화점', 'Hugging Face (허깅페이스)', ['AI 필수', '무료 플랫폼', '외부 통신'],
        '머신러닝·딥러닝·LLM·비전 모델과 공개 데이터셋이 모여 있는 "AI 분야의 GitHub"입니다. Spaces에서 설치 없이 데모를 체험할 수 있습니다.',
        '최신 오픈소스 AI 모델이 실제로 어떤 성능인지 설치 없이 웹 데모로 확인하고 싶을 때',
        'huggingface.co/spaces에서 OCR·번역·분류 데모를 클릭해 바로 테스트해 보세요.',
        '4-3에서 다룰 모델 라이선스 확인의 공식 기준처이기도 합니다.'),
      mkTool('신경망 원리 시각화', 'TensorFlow Playground', ['원리 학습', '완전 무료', '웹 실행'],
        '딥러닝 신경망의 층(Layer)과 뉴런 개수를 늘리고 줄이면서, AI가 복잡한 점 패턴 경계선을 스스로 찾아가는 과정을 실시간 애니메이션으로 봅니다.',
        '"딥러닝이 층을 깊게 쌓아 학습한다"는 말이 무슨 뜻인지 직관적으로 이해하고 싶을 때',
        'playground.tensorflow.org에서 왼쪽 나선형 패턴을 고르고 상단 재생(▶) 버튼을 눌러보세요.',
        '층이 1개일 때는 못 풀던 패턴이 은닉층을 늘리는 순간 부드럽게 분류되는 모습을 확인할 수 있습니다.'),
      mkTool('인기 유료 · 최신 생성형 AI 구독', 'ChatGPT Plus / Claude Pro / Google AI Pro', ['인기 유료 TOP', '월 구독', '외부 통신'],
        '직접 모델을 학습시키지 않고 이미 완성된 대형 생성형 AI를 문서 정리·코딩·데이터 분석 보조로 바로 활용하는 대표 구독 서비스입니다.',
        '가상·비기밀 업무에서 높은 품질의 생성형 AI를 매일 활용하고 싶을 때',
        '무료 버전으로 먼저 써보고, 사내 기밀 자료를 다룰 때는 4장의 로컬 AI를 함께 준비하세요.', 'paid'),
      mkTool('인기 유료 · 기업 노코드 머신러닝', 'AWS SageMaker Canvas / DataRobot', ['인기 유료 TOP', '클라우드', '기업용'],
        '엑셀·DB 데이터를 올리면 여러 머신러닝 알고리즘을 자동 비교 학습(AutoML)해 예측 모델과 변수 중요도를 만들어 주는 상용 플랫폼입니다.',
        '전담 AI 개발자 없이 현업 부서가 수요·판매량 예측 모델을 운영 시스템에 적용할 때',
        '데이터 자체에 빈칸과 오류가 많으면 아무리 좋은 AutoML도 엉터리 예측을 내므로 데이터 정제가 항상 1순위입니다.', 'paid')
    ],
    initialState: { task: 'rule' },
    handlers: {
      setTask: function (s, wiki, key) { s.task = key; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('2-1');
      var cur = TASKS_2_1[s.task] || TASKS_2_1.rule;
      return (
        wiki.renderJumpBar('비교 & 오해') +
        wiki.renderHeroSection(
          u,
          'AI · 머신러닝 · 딥러닝은 서로 다른 기술이 아니라<br/>포함 관계로 진화한 "마트료시카 인형"입니다.',
          '인공지능, 머신러닝, 딥러닝, 생성형 AI의 관계를 한 장으로 정리하면, 내 업무에 굳이 무거운 AI가 필요한지 아니면 단순 파이썬 코드가 더 나은지까지 정확히 판단할 수 있습니다.',
          [
            { k: '전통 코딩 vs 머신러닝', v: '전통 코딩은 사람이 규칙(if문)을 직접 적어주고, 머신러닝은 과거 데이터(표)를 주면 컴퓨터가 스스로 규칙을 찾아냅니다.' },
            { k: '머신러닝 vs 딥러닝', v: '머신러닝은 매출·재고 표 같은 정형 데이터에 강하고, 딥러닝은 사진·음성·문장 같은 비정형 데이터를 스스로 이해합니다.' },
            { k: '생성형 AI (LLM)의 위치', v: '딥러닝의 최신 분야로, 단순 분류·예측을 넘어 보고서 초안·코드·요약을 직접 만들어 내는 세대입니다.' }
          ],
          ['LLM', 'VLM', '파인튜닝', '프롬프트']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">AI ⊃ 머신러닝 ⊃ 딥러닝 ⊃ 생성형 AI 포함 관계 그래픽</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">바깥 큰 상자에서 안쪽 핵심으로 들어갈수록 더 최신이고 특화된 기술입니다.</span><span class="hint-pill">각 영역을 클릭하면 설명 팝업이 열립니다</span></div>' +
            '<svg class="diag-svg" viewBox="0 0 1000 350">' +
              '<g class="svg-node" onclick="openNodePopup(\'2-1\',0)">' +
                '<rect x="30" y="18" width="940" height="314" rx="28" fill="var(--card)" stroke="var(--border-strong)" stroke-width="1.8"/>' +
                '<text x="64" y="54" font-size="13" font-weight="700" fill="var(--text-3)">LEVEL 1 · 가장 큰 우산</text>' +
                '<text x="64" y="80" font-size="20" font-weight="700" fill="var(--text-1)">인공지능 (AI)</text>' +
                '<text x="64" y="104" font-size="13" fill="var(--text-2)">기계가 지능적으로 행동하는</text>' +
                '<text x="64" y="122" font-size="13" fill="var(--text-2)">모든 기술 (규칙 기반 포함)</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-1\',1)">' +
                '<rect x="260" y="42" width="686" height="266" rx="24" fill="var(--amber-soft)" stroke="var(--amber)" stroke-width="1.6"/>' +
                '<text x="290" y="76" font-size="12.5" font-weight="700" fill="var(--amber)">LEVEL 2 · 데이터로 스스로 학습</text>' +
                '<text x="290" y="102" font-size="19" font-weight="700" fill="var(--text-1)">머신러닝 (ML)</text>' +
                '<text x="290" y="126" font-size="12.5" fill="var(--text-2)">엑셀 표 · 판매량 예측</text>' +
                '<text x="290" y="144" font-size="12.5" fill="var(--text-2)">(회귀 · 트리 · XGBoost)</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-1\',2)">' +
                '<rect x="478" y="68" width="444" height="214" rx="22" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<text x="506" y="102" font-size="12" font-weight="700" fill="var(--blue)">LEVEL 3 · 다층 신경망</text>' +
                '<text x="506" y="128" font-size="18.5" font-weight="700" fill="var(--text-1)">딥러닝 (DL)</text>' +
                '<text x="506" y="152" font-size="12.5" fill="var(--text-2)">사진 · 음성 · 영상</text>' +
                '<text x="506" y="170" font-size="12.5" fill="var(--text-2)">파손 상자 판별 (CNN)</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-1\',3)">' +
                '<rect x="688" y="96" width="210" height="158" rx="20" fill="var(--card)" stroke="var(--green)" stroke-width="2.2"/>' +
                '<text x="793" y="132" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--green)">LEVEL 4 · 최신 핵심</text>' +
                '<text x="793" y="160" text-anchor="middle" font-size="18" font-weight="700" fill="var(--text-1)">생성형 AI</text>' +
                '<text x="793" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="var(--green)">LLM · VLM</text>' +
                '<text x="793" y="210" text-anchor="middle" font-size="12" fill="var(--text-2)">Gemini · Claude · GPT</text>' +
                '<text x="793" y="229" text-anchor="middle" font-size="11.5" fill="var(--text-3)">글 · 코드 · 보고 초안</text>' +
              '</g>' +
            '</svg>' +
          '</div>' +
        '</section>' +

        '<section id="sec-compare" class="section-block">' +
          '<div class="eyebrow">COMPARE &amp; Q&amp;A</div>' +
          '<h2 class="sec-title">상황별 기술 비교 &amp; 실무에서 자주 하는 오해</h2>' +
          '<div class="two-col">' +
            '<div class="card-panel">' +
              '<table class="cmp-table">' +
                '<thead><tr><th>구분</th><th>핵심 작동 방식</th><th>가장 잘하는 업무</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>전통 코딩</td><td>사람이 규칙(if/공식)을 직접 작성</td><td>재고 알림, 명확한 기준 판정, 엑셀 병합(7-1)</td></tr>' +
                  '<tr><td>머신러닝</td><td>표 데이터에서 통계 패턴을 자동 학습</td><td>날씨·요일별 판매량 예측, 이상치 탐지</td></tr>' +
                  '<tr><td>딥러닝</td><td>깊은 신경망으로 비정형 특징 추출</td><td>찌그러진 상자 사진 구분, 음성 인식(STT)</td></tr>' +
                  '<tr><td>생성형 AI</td><td>대규모 문맥 학습으로 새 글·코드 생성</td><td>주간보고 초안(7-2), 문서 요약, 바이브 코딩</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. 모든 업무에 무조건 딥러닝이나 LLM을 쓰는 게 좋은가요?</div><div class="qa-a"><strong>아닙니다!</strong> 재고 10개 미만 알림이나 기준치 판정은 일반 파이썬 코드가 비용도 적고 훨씬 일관됩니다. 엑셀 표 수치 예측도 머신러닝이 LLM보다 더 정확합니다.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. 머신러닝과 딥러닝의 가장 쉬운 구분 기준은 뭔가요?</div><div class="qa-a"><strong>데이터의 모양</strong>을 보면 쉽습니다. 엑셀 표처럼 행·열로 정리된 데이터는 머신러닝, 사진·음성·긴 문장처럼 표로 표현하기 어려운 데이터는 딥러닝의 무대입니다.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB · 교육용 시뮬레이션 (연습용 가상 자료)</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">왼쪽에서 카페 운영 과제 4가지를 눌러보세요. 무조건 LLM을 쓰지 않고, 어떤 단계의 기술(전통 코딩 · 머신러닝 · 딥러닝 · 생성형 AI)이 가장 알맞은지 비교할 수 있습니다.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>카페 운영 과제 선택</span><span style="color:var(--blue);">TASK SELECT</span></div>' +
              '<div class="lab-body">' +
                '<div class="btn-row">' +
                  Object.keys(TASKS_2_1).map(function (k) {
                    return '<button type="button" class="opt-btn ' + (s.task === k ? 'active' : '') + '" onclick="wikiAct(\'2-1\',\'setTask\',\'' + k + '\')">' + wiki.esc(TASKS_2_1[k].label) + '</button>';
                  }).join('') +
                '</div>' +
                '<div class="tip-box"><strong>실무 판단 공식:</strong> ① 기준이 명확하면 일반 코딩 → ② 엑셀 표 예측은 머신러닝 → ③ 사진·음성 판별은 딥러닝 → ④ 글·문맥·초안 정리는 생성형 AI(LLM)</div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>최적 기술 진단</span><span style="color:' + cur.color + ';">' + wiki.esc(cur.layer) + '</span></div>' +
              '<div class="lab-body">' +
                '<div style="padding:14px 16px;border-radius:14px;background:var(--card-2);border-left:4px solid ' + cur.color + ';">' +
                  '<div style="font-size:12px;font-weight:700;color:' + cur.color + ';margin-bottom:4px;">가장 알맞은 기술</div>' +
                  '<div style="font-size:17.5px;font-weight:700;color:var(--text-1);">' + wiki.esc(cur.best) + '</div>' +
                '</div>' +
                '<p style="font-size:14px;color:var(--text-2);line-height:1.58;">' + wiki.esc(cur.reason) + '</p>' +
                '<pre class="code-pre">' + wiki.esc(cur.code) + '</pre>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-tools" class="section-block">' +
          '<div class="eyebrow">TOOLKIT &amp; SUMMARY</div>' +
          '<h2 class="sec-title">상황별 추천 도구 (무료 최우선 · 인기 유료) &amp; 핵심 요약</h2>' +
          '<div class="tools-grid">' +
            wiki.renderToolDirectory('2-1') +
            '<div class="card-panel">' +
              '<div class="panel-heading"><span>오늘 기억할 3줄 핵심</span></div>' +
              '<ul class="sum-list">' +
                '<li><span class="sum-num">1</span><span><strong>AI ⊃ 머신러닝 ⊃ 딥러닝 ⊃ 생성형 AI</strong>는 서로 포함되는 진화 관계입니다.</span></li>' +
                '<li><span class="sum-num">2</span><span>엑셀 표 예측은 <strong>머신러닝</strong>, 사진·음성은 <strong>딥러닝</strong>, 보고서 초안·요약은 <strong>생성형 AI</strong>가 잘합니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>명확한 기준 판정과 숫자 계산은 AI 없이 <strong>일반 파이썬 코드</strong>로 짜는 것이 더 저렴하고 일관됩니다.</span></li>' +
              '</ul>' +
              renderRefs([
                { name: 'Google Machine Learning Crash Course', url: 'https://developers.google.com/machine-learning/crash-course' },
                { name: 'scikit-learn 공식 문서', url: 'https://scikit-learn.org/stable/' }
              ], wiki) +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 2-2: LLM(거대언어모델)의 작동 원리 (E-8 카페 문장 교체, P1-9 Temperature 일관성·추론모델 제한 정정)
  // ===========================================================================
  var LLM_SCENES_2_2 = {
    cafe: {
      prompt: '날씨가 더워지면 아이스 음료가 [ ? ]',
      cands: [
        { w: '더 많이 팔립니다.', low: 76, mid: 58, high: 36 },
        { w: '인기가 높아집니다.', low: 19, mid: 28, high: 29 },
        { w: '재고 소진이 빨라집니다.', low: 4, mid: 11, high: 21 },
        { w: '우주로 날아갑니다.', low: 1, mid: 3, high: 14 }
      ],
      outLow: '더 많이 팔립니다. 따라서 여름철에는 얼음과 시럽 재고를 평소보다 넉넉히 준비하는 편이 좋습니다.',
      outMid: '인기가 높아집니다. 아이스 아메리카노와 레몬에이드를 앞쪽에 배치해 추천해 보세요.',
      outHigh: '우주로 날아갑니다(?) — Temperature가 너무 높아 문맥에 맞지 않는 엉뚱한 표현이 선택되었습니다!'
    },
    mail: {
      prompt: '안녕하세요 고객님, 올겨울 신메뉴 딸기라떼 출시 안내 메일을 [ ? ]',
      cands: [
        { w: '보내드립니다.', low: 78, mid: 56, high: 34 },
        { w: '공유드립니다.', low: 18, mid: 30, high: 28 },
        { w: '전해드립니다.', low: 3, mid: 11, high: 22 },
        { w: '몰래 숨겨 놓았습니다!', low: 1, mid: 3, high: 16 }
      ],
      outLow: '보내드립니다. 매장에서 바로 주문하실 수 있으며 가격은 6,500원입니다.',
      outMid: '공유드립니다. 제철 딸기를 사용한 한정 메뉴를 이번 주부터 만나보세요.',
      outHigh: '몰래 숨겨 놓았습니다! — 높은 Temperature로 인해 공지 메일에 어울리지 않는 장난스러운 문장이 선택되었습니다.'
    }
  };

  W.registerUnit('2-2', {
    analogy: {
      tag: '2-2 역할 비유 · 수만 권을 읽고 문맥에 자연스럽게 이어질 "다음 조각(토큰)"을 확률로 예측하는 비서',
      text: 'LLM은 정답 파일을 검색하는 DB가 아니라, 방대한 글을 미리 학습해 앞 문맥 뒤에 올 가장 자연스러운 다음 조각(토큰)을 확률로 계산해 계속 이어 붙이는 문장 예측기입니다.'
    },
    videos: [
      { id: 'HnvitMTkXro', title: 'LLM 설명 (요약버전) — 거대언어모델 핵심 직관', ch: '3Blue1Brown 한국어 · 8분' },
      { id: '3dEzMRL5VMk', title: "ChatGPT의 핵심개념인 '생성형 AI'를 쉽게 이해시켜드립니다 (LLM, NLP)", ch: '메타코드M · 7분' },
      { id: 'g38aoGttLhI', title: '트랜스포머, ChatGPT가 트랜스포머로 만들어졌죠 (심화 시각화)', ch: '3Blue1Brown 한국어 · 27분' }
    ],
    popups: [
      { step: '01 · 사전 학습 (Pre-training)', title: '방대한 글로 언어 패턴 습득', desc: '수많은 문서와 코드를 읽으며 "이런 문맥 뒤에는 이런 단어가 온다"는 확률 지도를 수많은 숫자(파라미터)로 압축해 기억합니다.', ex: '비서 비유: 수만 권의 책과 안내문을 미리 통독해 언어 감각과 배경지식을 쌓는 과정입니다.' },
      { step: '02 · 어텐션 (Attention)', title: '문장 속 핵심 단어에 집중', desc: '트랜스포머(Transformer) 엔진이 긴 글 안에서 "지금 답하려면 앞 문장의 어느 단어와 연결해야 하지?"를 동시에 계산해 문맥을 파악합니다.', ex: '비서 비유: 긴 메모에서 "그 메뉴"가 3줄 앞의 "딸기라떼(M-204)"를 가리킨다는 걸 형광펜으로 짚어내는 능력입니다.' },
      { step: '03 · 다음 토큰 확률 예측', title: '가장 그럴듯한 다음 조각 선택', desc: '한 번에 완성 글을 꺼내는 게 아니라, 앞 단어들을 보고 다음 조각 확률을 계산해 한 조각씩 이어 붙이며 문장을 완성합니다.', ex: 'Temperature의 정확한 역할: 낮은 값은 <strong>일관성(같은 답이 반복될 확률)</strong>을 높일 뿐, 사실 여부를 검증해 주지는 않습니다!' },
      { step: '04 · 정렬 학습 (RLHF · 추론)', title: '사람 의도에 맞게 다듬고 생각하기', desc: '단순 문장 이어쓰기를 넘어 지시를 따르고 위험한 요청을 거절하며, 추론(Reasoning) 모델은 답하기 전 단계별 사고 과정을 거칩니다. (※ 일부 추론 모델은 Temperature 조절을 지원하지 않음)', ex: '실제 앱 참고: 일반 웹 채팅 앱에는 Temperature 조절 메뉴가 없고, API·AI Studio·LM Studio 등 개발자 화면에서 주로 조절합니다.' }
    ],
    tools: [
      mkTool('대표 무료 멀티모달 LLM', 'Google Gemini (웹 · 앱)', ['입문 1순위', '무료 플랜', '외부 통신'],
        '긴 문서·PDF·이미지 이해력이 뛰어나고 무료 티어로도 일상 요약과 학습에 널리 쓰이는 대표 LLM입니다.',
        '기밀이 없는 공개 문서 요약, 가상 연습 자료 정리, 일상 기획을 무료로 시작할 때',
        'gemini.google.com에 로그인해 가상 메모를 붙여넣고 "핵심 3줄과 표로 정리해 줘"부터 시작해 보세요.',
        '일반 웹 채팅창에는 Temperature 슬라이더가 없으며, 파라미터 조절 실험은 아래 Google AI Studio를 사용합니다.'),
      mkTool('파라미터 직접 조절 실험실', 'Google AI Studio', ['원리 체험 추천', '무료 티어', '외부 통신'],
        '일반 채팅창에 숨겨져 있는 Temperature(응답 변동성), System Instructions, 토큰 카운터를 직접 조절해 볼 수 있는 구글 공식 워크벤치입니다.',
        'Temperature가 실제 답변의 일관성과 문장 다양성을 어떻게 바꾸는지 직접 실험해 보고 싶을 때',
        'aistudio.google.com 오른쪽 패널의 Temperature를 0.0과 1.0으로 바꿔 같은 질문을 여러 번 실행해 보세요.',
        '무료 티어는 입력 데이터가 서비스 개선에 활용될 수 있으므로 실제 사내 기밀 문서는 절대 넣지 마세요.'),
      mkTool('글쓰기 · 코딩 특화 LLM', 'Anthropic Claude (웹)', ['글·코딩 추천', '무료 플랜', '외부 통신'],
        '한국어 문장 자연스러움과 구조화, HTML/파이썬 코드 작성 품질이 좋아 문서 검토와 코딩 학습에 인기가 높습니다.',
        '자연스러운 한국어 안내문 초안, 코드 설명, 단일 HTML 도구 제작을 연습할 때',
        'claude.ai에서 주제가 바뀔 때마다 "새 채팅"을 열면 무료 사용량 한도를 훨씬 효율적으로 쓸 수 있습니다.',
        '기밀 자료가 포함된 실제 업무 파일은 4장의 로컬 AI를 사용하세요.'),
      mkTool('가장 대중적인 올라운드 LLM', 'OpenAI ChatGPT (무료 플랜)', ['대중 1위', '무료 플랜', '외부 통신'],
        '다양한 질문, 이미지 설명, 웹 검색까지 일반인이 쓰기 가장 친숙한 인터페이스를 제공합니다.',
        '기밀이 없는 일반 질문과 간단한 연습용 초안 작성을 시작할 때',
        '설정 → 데이터 제어에서 "모두를 위해 모델 개선" 스위치를 꺼두면 재학습 참여를 막을 수 있습니다(단, 임시 보존 정책은 별도).',
        '복잡한 논리 검증이 필요할 때는 추론(Thinking/Reasoning) 모드를 활용하면 도움이 됩니다.'),
      mkTool('트랜스포머 내부 시각화', 'Transformer Explainer', ['원리 학습', '완전 무료', '웹 실행'],
        '내가 입력한 문장이 토큰으로 쪼개지고 어텐션을 거쳐 다음 단어 확률 막대로 계산되는 LLM 내부 과정을 브라우저에서 실시간으로 보여줍니다.',
        'LLM 내부에서 어텐션과 Temperature가 실제로 어떻게 확률 분포를 바꾸는지 눈으로 보고 싶을 때',
        'poloclub.github.io/transformer-explainer에서 상단 Temperature 슬라이더를 좌우로 움직여 막대 변화를 관찰하세요.',
        'Temperature가 "정확도"가 아니라 "확률 분포의 뾰족함(일관성 vs 다양성)"을 바꾼다는 점이 한눈에 보입니다.'),
      mkTool('내 PC 무료 로컬 LLM 실행', 'Ollama / LM Studio', ['보안 유리', '무료', '윈도우 실행 가능'],
        '외부 AI 서버로 데이터를 보내지 않고 내 윈도우 PC 안에서 오픈웨이트 LLM을 직접 실행하며 Temperature 등 파라미터도 자유롭게 조절합니다.',
        '실제 업무 자료를 다루거나 로컬에서 파라미터 변화를 실험해 보고 싶을 때',
        'LM Studio 우측 설정에서 Temperature를 조절하고, Ollama 사용 시 기밀 PC는 `OLLAMA_NO_CLOUD=1`을 설정하세요.',
        '4-2·4-3 단원에서 내 GPU VRAM 체급에 맞는 최신 모델을 고르는 법을 익힙니다.'),
      mkTool('인기 유료 · 최상위 추론·코딩 LLM', 'Claude Pro / ChatGPT Plus / Google AI Pro', ['인기 유료 TOP', '월 구독', '외부 통신'],
        '긴 문맥과 복잡한 추론·코딩 작업을 높은 품질로 지원하는 대표 유료 구독 서비스입니다.',
        '기밀이 없는 일반 업무와 코딩에서 무료 한도를 넘어 매일 활용할 때',
        '각 서비스의 최신 요금과 한도는 2026-12 기준 공식 가격 페이지를 확인하세요.', 'paid')
    ],
    initialState: { scene: 'cafe', temp: 'low' },
    handlers: {
      setScene: function (s, wiki, key) { s.scene = key; wiki.renderMain(); },
      setTemp: function (s, wiki, val) { s.temp = val; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('2-2');
      var cur = LLM_SCENES_2_2[s.scene] || LLM_SCENES_2_2.cafe;
      var tKey = s.temp;
      var outText = tKey === 'low' ? cur.outLow : (tKey === 'mid' ? cur.outMid : cur.outHigh);
      var tNum = tKey === 'low' ? '0.1 (일관·안정)' : (tKey === 'mid' ? '0.7 (균형)' : '1.2 (변동 큼·주의)');
      var tColor = tKey === 'low' ? 'var(--green)' : (tKey === 'mid' ? 'var(--blue)' : 'var(--red)');

      return (
        wiki.renderJumpBar('비교 & 오해') +
        wiki.renderHeroSection(
          u,
          'LLM은 정답 DB를 검색하는 게 아니라<br/>문맥상 가장 그럴듯한 "다음 단어"를 확률로 예측합니다.',
          '거대언어모델(Large Language Model)은 앞 문장의 맥락을 읽고 그다음에 올 가장 자연스러운 글자 조각(토큰)을 확률로 계산해 이어 붙이는 구조입니다.',
          [
            { k: '다음 토큰 예측 (Next Token Prediction)', v: '질문을 받으면 내부 확률표를 계산해 다음 조각을 뽑고, 그 조각을 다시 입력에 붙여 이어 나가는 과정을 반복합니다.' },
            { k: '어텐션 (Attention · 트랜스포머)', v: '긴 글에서 서로 멀리 떨어진 단어들의 관계(예: "그 메뉴" = 3줄 앞의 "딸기라떼")를 한꺼번에 파악합니다.' },
            { k: 'Temperature의 정확한 역할 (오해 주의)', v: 'Temperature는 <strong>답변의 일관성(변동성)</strong>을 조절할 뿐 사실 여부를 확인하지 않습니다. 일반 채팅 앱에는 조절 메뉴가 없고, 일부 추론 모델은 값 변경을 지원하지 않습니다.' }
          ],
          ['LLM', '토큰', '프롬프트', '환각']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">질문이 LLM 두뇌를 통과해 답변으로 생성되는 4단계</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">사전 학습된 패턴 위에 어텐션과 다음 토큰 확률 선택이 맞물려 문장을 완성합니다.</span><span class="hint-pill">각 단계를 클릭하면 설명 팝업이 열립니다</span></div>' +
            '<svg class="diag-svg" viewBox="0 0 1000 310">' +
              '<path class="flow-line" d="M 224 148 L 274 148" stroke="var(--blue)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 472 148 L 522 148" stroke="var(--amber)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 722 148 L 772 148" stroke="var(--green)" stroke-width="2.5"/>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-2\',0)">' +
                '<rect x="24" y="56" width="198" height="184" rx="20" fill="var(--card)" stroke="var(--border-strong)" stroke-width="1.6"/>' +
                '<rect x="44" y="80" width="158" height="58" rx="10" fill="var(--card-2)"/>' +
                '<text x="123" y="105" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-1)">방대한 텍스트 사전 학습</text>' +
                '<text x="123" y="125" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="var(--blue)">Parameters</text>' +
                '<text x="123" y="182" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">1. 사전 학습 두뇌</text>' +
                '<text x="123" y="205" text-anchor="middle" font-size="12" fill="var(--text-2)">언어 패턴 압축 기억</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-2\',1)">' +
                '<rect x="278" y="56" width="192" height="184" rx="20" fill="var(--card)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<circle cx="332" cy="108" r="14" fill="var(--blue-soft)" stroke="var(--blue)"/>' +
                '<circle cx="416" cy="108" r="14" fill="var(--blue-soft)" stroke="var(--blue)"/>' +
                '<path d="M346 108 L402 108" stroke="var(--blue)" stroke-width="2.4"/>' +
                '<text x="374" y="142" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="var(--blue)">Self-Attention</text>' +
                '<text x="374" y="182" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">2. 문맥 집중</text>' +
                '<text x="374" y="205" text-anchor="middle" font-size="12" fill="var(--text-2)">핵심 단어 관계 계산</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-2\',2)">' +
                '<rect x="526" y="56" width="194" height="184" rx="20" fill="var(--card)" stroke="var(--amber)" stroke-width="1.8"/>' +
                '<rect x="546" y="80" width="128" height="14" rx="4" fill="var(--green)"/>' +
                '<rect x="546" y="102" width="84" height="14" rx="4" fill="var(--blue)"/>' +
                '<rect x="546" y="124" width="38" height="14" rx="4" fill="var(--amber)"/>' +
                '<text x="623" y="182" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">3. 다음 단어 확률</text>' +
                '<text x="623" y="205" text-anchor="middle" font-size="12" fill="var(--text-2)">Temperature로 변동성 조절</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-2\',3)">' +
                '<rect x="776" y="56" width="200" height="184" rx="20" fill="var(--card)" stroke="var(--green)" stroke-width="1.8"/>' +
                '<rect x="798" y="82" width="156" height="54" rx="10" fill="var(--green-soft)"/>' +
                '<text x="876" y="105" text-anchor="middle" font-size="12" font-weight="700" fill="var(--green)">지시 준수 · 단계 추론</text>' +
                '<text x="876" y="125" text-anchor="middle" font-size="11" fill="var(--text-2)">한 조각씩 스트리밍 출력</text>' +
                '<text x="876" y="182" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--green)">4. 완성 답변 출력</text>' +
                '<text x="876" y="205" text-anchor="middle" font-size="12" fill="var(--text-2)">사람 의도에 맞춘 응답</text>' +
              '</g>' +
            '</svg>' +
          '</div>' +
        '</section>' +

        '<section id="sec-compare" class="section-block">' +
          '<div class="eyebrow">COMPARE &amp; Q&amp;A</div>' +
          '<h2 class="sec-title">일반 모델 vs 추론(Reasoning) 모델 &amp; 흔한 오해</h2>' +
          '<div class="two-col">' +
            '<div class="card-panel">' +
              '<table class="cmp-table">' +
                '<thead><tr><th>구분</th><th>작동 방식</th><th>어울리는 업무</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>일반 고속 LLM</td><td>질문을 보자마자 바로 다음 단어 생성</td><td>번역, 짧은 안내 메일, 빠른 요약, 단순 Q&amp;A</td></tr>' +
                  '<tr><td>추론(Thinking) LLM</td><td>답하기 전 속으로 단계별 검증 후 출력</td><td>복잡한 코딩 설계, 논리 비교 (※ 일부 모델은 Temperature 조절 미지원)</td></tr>' +
                  '<tr><td>검색 엔진 (구글)</td><td>실제 웹 문서 원본 링크를 찾아 나열</td><td>최신 뉴스·공식 홈페이지 원문 확인</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. Temperature를 낮추면 AI가 거짓말(환각)을 안 하고 정확해지나요?</div><div class="qa-a"><strong>오해하기 쉬운 포인트입니다!</strong> Temperature를 낮추면 매번 비슷한 1순위 단어를 골라 <strong>일관성</strong>이 높아질 뿐, 사실 여부를 검증해 주지는 않습니다. 틀린 지식이라면 낮은 온도에서도 매번 똑같이 틀리게 답합니다.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. 일반 채팅 앱에서 Temperature 설정이 안 보여요.</div><div class="qa-a">일반 웹 채팅 앱(ChatGPT, Claude, Gemini 웹)에는 조절 메뉴가 숨겨져 있습니다. 개발자용 워크벤치(Google AI Studio), API 호출, 또는 로컬 AI(LM Studio · Ollama)에서 주로 조절하며 일부 추론 모델은 아예 변경을 지원하지 않습니다.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. AI가 최근 소식을 모르는 이유는 무엇인가요?</div><div class="qa-a">모델은 정해진 날짜(<strong>지식 컷오프</strong>)까지의 자료로 학습합니다. 그 뒤의 가격, 법령, 버전은 검색을 켜거나 자료를 직접 줘야 합니다. 모른다고 말하지 않고 옛 정보를 답할 수도 있습니다.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB · 교육용 시뮬레이션 (연습용 가상 자료)</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">왼쪽에서 문장과 Temperature(확률 다양성)를 바꿔보세요. 온도가 낮을수록 1순위 단어에 확률이 몰려 일관된 표현이 나오고, 높을수록 엉뚱한 단어가 뽑힐 가능성이 커지는 원리를 확인할 수 있습니다.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>문맥 &amp; Temperature 조절</span><span style="color:' + tColor + ';">Temp ' + tNum + '</span></div>' +
              '<div class="lab-body">' +
                '<div>' +
                  '<div class="field-lbl">1. 입력 문장(앞 문맥) 선택</div>' +
                  '<div class="btn-row">' +
                    '<button type="button" class="opt-btn ' + (s.scene === 'cafe' ? 'active' : '') + '" onclick="wikiAct(\'2-2\',\'setScene\',\'cafe\')">날씨 · 아이스 음료 문장</button>' +
                    '<button type="button" class="opt-btn ' + (s.scene === 'mail' ? 'active' : '') + '" onclick="wikiAct(\'2-2\',\'setScene\',\'mail\')">신메뉴 안내 메일 문장</button>' +
                  '</div>' +
                '</div>' +
                '<div class="tip-box"><strong>현재 입력:</strong><br/>' + wiki.esc(cur.prompt) + '</div>' +
                '<div>' +
                  '<div class="field-lbl">2. Temperature(응답 일관성 vs 다양성) 선택</div>' +
                  '<div class="btn-row">' +
                    '<button type="button" class="opt-btn ' + (tKey === 'low' ? 'active' : '') + '" onclick="wikiAct(\'2-2\',\'setTemp\',\'low\')">0.1 · 일관/안정</button>' +
                    '<button type="button" class="opt-btn ' + (tKey === 'mid' ? 'active' : '') + '" onclick="wikiAct(\'2-2\',\'setTemp\',\'mid\')">0.7 · 균형/기획</button>' +
                    '<button type="button" class="opt-btn ' + (tKey === 'high' ? 'active' : '') + '" onclick="wikiAct(\'2-2\',\'setTemp\',\'high\')">1.2 · 다양/변동 큼</button>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>다음 단어 후보 확률 예시 &amp; 출력</span><span style="color:var(--blue);">NEXT TOKEN</span></div>' +
              '<div class="lab-body">' +
                '<div style="display:flex;flex-direction:column;gap:10px;">' +
                  cur.cands.map(function (c, idx) {
                    var pct = c[tKey];
                    var barCol = idx === 0 ? 'var(--green)' : (idx === 1 ? 'var(--blue)' : (idx === 2 ? 'var(--amber)' : 'var(--red)'));
                    return '<div>' +
                      '<div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px;"><span>' + wiki.esc(c.w) + '</span><strong style="color:' + barCol + ';">' + pct + '%</strong></div>' +
                      '<div style="height:8px;border-radius:99px;background:var(--card-2);overflow:hidden;"><div style="height:100%;width:' + pct + '%;background:' + barCol + ';border-radius:99px;"></div></div>' +
                    '</div>';
                  }).join('') +
                '</div>' +
                '<pre class="code-pre">생성된 이어쓰기 예시:\n' + wiki.esc(outText) + '</pre>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-tools" class="section-block">' +
          '<div class="eyebrow">TOOLKIT &amp; SUMMARY</div>' +
          '<h2 class="sec-title">상황별 추천 도구 (무료 최우선 · 인기 유료) &amp; 핵심 요약</h2>' +
          '<div class="tools-grid">' +
            wiki.renderToolDirectory('2-2') +
            '<div class="card-panel">' +
              '<div class="panel-heading"><span>오늘 기억할 3줄 핵심</span></div>' +
              '<ul class="sum-list">' +
                '<li><span class="sum-num">1</span><span><strong>LLM</strong>은 정답 DB 검색기가 아니라 문맥에 맞는 <strong>다음 단어 확률 예측기</strong>입니다.</span></li>' +
                '<li><span class="sum-num">2</span><span><strong>어텐션(트랜스포머)</strong> 덕분에 긴 글 속 단어들의 관계를 연결해 이해합니다.</span></li>' +
                '<li><span class="sum-num">3</span><span><strong>Temperature</strong>는 사실 검증이 아니라 <strong>답변의 일관성 vs 다양성</strong>을 조절하며, 일반 채팅 앱에는 숨겨져 있습니다.</span></li>' +
              '</ul>' +
              renderRefs([
                { name: 'Transformer Explainer (시각화)', url: 'https://poloclub.github.io/transformer-explainer/' },
                { name: 'Google AI Studio 공식 문서', url: 'https://ai.google.dev/gemini-api/docs' }
              ], wiki) +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 2-3: 토큰과 컨텍스트 윈도우 이해 (E-9 카페 매출/키오스크 로그, P1-3 Ollama 공식 컨텍스트, P1-10, P2-1)
  // ===========================================================================
  var SAMPLES_2_3 = {
    koShort: '안녕하세요. 지난주 카페 매출 결과를 3줄로 요약해 주세요.',
    enShort: 'Hello. Please summarize last week cafe sales results in 3 lines.',
    logLong: '2026-12-01 09:02:19 INFO 주문 1139 결제 완료 (M-101 아메리카노 4,500원)\n2026-12-01 09:02:20 WARN 프린터 응답 지연 3.2초\n2026-12-01 09:02:21 WARN 프린터 응답 지연 8.9초\n2026-12-01 09:02:22 ERROR 영수증 출력 실패: 용지 없음 (code P-07)\n[요청] 위 키오스크 로그에서 오류 원인과 확인할 방법 3가지를 표로 정리해 주세요.'
  };

  function estimateTokens2_3(text) {
    var s = String(text || '');
    if (!s.trim()) return { tokens: 0, koChars: 0, enWords: 0, chars: 0 };
    var koMatches = s.match(/[가-힣]/g) || [];
    var nonKo = s.replace(/[가-힣]/g, ' ');
    var enParts = nonKo.trim() ? nonKo.trim().split(/\s+/) : [];
    var est = Math.ceil(koMatches.length * 0.95 + enParts.length * 1.35);
    return { tokens: est, koChars: koMatches.length, enWords: enParts.length, chars: s.length };
  }

  W.registerUnit('2-3', {
    analogy: {
      tag: '2-3 역할 비유 · 글자 퍼즐 조각(토큰)과 작업 책상 크기(컨텍스트 윈도우)',
      text: 'AI는 글을 퍼즐 조각(토큰)으로 잘라 읽으며, 한 번에 펼쳐 두고 기억하는 작업 책상 크기가 컨텍스트 윈도우입니다. 책상이 꽉 차면 서비스에 따라 오류가 나거나, 앞부분이 요약되거나, 옛 대화가 밀려납니다.'
    },
    videos: [
      { id: 'qRyIFdedtH0', title: '컨텍스트 윈도우란? AI가 앞 대화를 까먹는 이유, 제대로 이해하기', ch: '아잇 AIT · 4분' },
      { id: 'n498LOQQlDM', title: 'AI가 처음 한 말을 자꾸 놓치는 이유 | 컨텍스트 윈도우 쉽게 이해하기', ch: 'IT도감 · 3분' },
      { id: 'eIYdcREmU58', title: '클로드 컨텍스트 관리법 7가지: 컨텍스트 윈도우와 토큰 절약까지', ch: '카일스쿨 · 16분' }
    ],
    popups: [
      { step: '01 · 글자 퍼즐 조각', title: '토큰 (Token)', desc: 'AI가 문장을 쪼개 읽고 계산하는 최소 단위입니다. 영어는 보통 1단어가 1~1.3토큰이지만, 한글은 음절 단위로 더 잘게 나뉘어 같은 뜻이라도 토큰을 더 소비하는 편입니다.', ex: '책상 비유: 문서에 적힌 글을 AI 전용 블록(토큰)으로 쪼개 개수대로 기억 공간과 비용을 계산합니다.' },
      { step: '02 · 한 번에 펼치는 공간', title: '컨텍스트 윈도우 (Context Window)', desc: 'AI가 현재 대화에서 "시스템 지침 + 과거 대화 + 첨부 파일 + 지금 내 질문 + AI 답변"을 모두 합쳐 한 번에 다루는 최대 토큰 한도입니다. 한도를 넘기면 서비스에 따라 오류가 나거나, 앞부분을 자동 요약하거나, 옛 내용이 밀려납니다.', ex: '책상 비유: 비서의 작업 책상 넓이(예: 4K~32K 로컬 책상, 128K~1M 클라우드 대형 탁자)입니다.' },
      { step: '03 · 가운데 기억 흐림 현상', title: 'Lost in the Middle (중간 누락)', desc: '책상 한도가 커도 문서를 꽉 채워 넣으면 맨 앞과 맨 끝 내용은 잘 챙기지만 한가운데 파묻힌 작은 조건은 놓치는 경향이 생깁니다.', ex: '책상 비유: 서류 수백 장을 책상에 쌓아두면 맨 위와 맨 아래 장은 잘 보여도 중간 장의 조건은 놓치기 쉽습니다.' },
      { step: '04 · 실전 관리 습관', title: '새 채팅 분리 · 긴 로그는 오류 줄만 발췌', desc: '주제가 바뀌면 "새 채팅"을 열어 책상을 비우고, 7-5처럼 긴 키오스크·해석 로그는 통째로 넣지 말고 오류 주변 줄만 먼저 잘라 넘기면 정확도와 속도가 모두 좋아집니다.', ex: '정리 습관: 끝난 작업 서류는 치우고 지금 할 서류만 책상에 올리는 습관입니다.' }
    ],
    tools: [
      mkTool('토큰 조각 눈으로 확인', 'Tiktokenizer / OpenAI Tokenizer', ['입문 1순위', '완전 무료', '웹 실행'],
        '내가 입력한 한글·영어 문장이 실제로 AI 내부에서 어떤 색깔 퍼즐 조각(토큰)으로 쪼개지고 총 몇 토큰인지 시각화해 줍니다.',
        '같은 뜻의 한국어와 영어 문장이 토큰을 얼마나 다르게 소비하는지 직접 눈으로 확인하고 싶을 때',
        'tiktokenizer.vercel.app에 같은 뜻의 한글과 영어 문장을 번갈아 붙여넣어 토큰 수 차이를 비교해 보세요.',
        '불필요한 공백, 반복되는 HTML 태그, 긴 로그의 정상 줄이 생각보다 많은 토큰을 소비함을 확인할 수 있습니다.'),
      mkTool('모델별 컨텍스트 · 가격 비교표', 'OpenRouter Models / Artificial Analysis', ['실무 참고', '완전 무료', '웹 조회'],
        '주요 LLM들의 최대 컨텍스트 윈도우 크기와 100만 토큰당 API 단가를 비교해 주는 공개 사이트입니다. (2026-12 기준 수시 갱신)',
        '긴 문서 요약용으로 어떤 모델의 컨텍스트가 넉넉하고 비용이 합리적인지 확인할 때',
        'openrouter.ai/models에서 "Context" 열을 눌러 정렬해 보세요.',
        '보통 출력 토큰 단가가 입력보다 비싸므로 "핵심만 간결히" 요청하면 비용과 응답 시간 모두 유리합니다.'),
      mkTool('로컬 컨텍스트 공식 설정', 'Ollama (`OLLAMA_CONTEXT_LENGTH`) / LM Studio', ['로컬 필수', '무료', '윈도우 실행 가능'],
        'Ollama 공식 문서(2026-12 기준)상 기본 컨텍스트는 VRAM 24GiB 미만 **4k**, 24~48GiB **32k**, 48GiB 이상 **256k**입니다. 앱 설정 슬라이더나 환경변수 `OLLAMA_CONTEXT_LENGTH`로 조절합니다.',
        '로컬 AI에 긴 문서나 로그를 넣었는데 앞내용을 놓쳐서 컨텍스트 한도를 확인·조절하고 싶을 때',
        'Ollama 앱 설정 슬라이더나 `OLLAMA_CONTEXT_LENGTH`, LM Studio의 "Context Length"로 조절하되 VRAM 여유를 함께 확인하세요.',
        '컨텍스트를 크게 늘릴수록 KV Cache가 커져 GPU VRAM 사용량이 급격히 늘어납니다(4-2 참고).'),
      mkTool('초장문 문서 분석 (비기밀용)', 'Google NotebookLM', ['장문 추천', '무료 플랜(한도 있음)', '외부 통신'],
        'PDF·문서 여러 개를 올려두고 전체 맥락과 출처 번호를 유지하며 질문할 수 있는 구글 도구입니다. (무료 플랜으로 시작 가능 · 노트북/소스 수 한도 존재)',
        '기밀이 없는 긴 학습 자료나 공개 매뉴얼 여러 편을 한꺼번에 묻고 정리할 때',
        'notebooklm.google.com에서 가상 연습 문서를 올려 질문하고 인용 번호를 눌러 원문 위치를 확인하세요.',
        '실제 사내 기밀 문서는 외부 클라우드인 NotebookLM 대신 7-3 로컬 RAG를 사용하세요.', 'mix'),
      mkTool('코드베이스 토큰 집계 도구', 'Repomix', ['개발 팁', '오픈소스 무료', '윈도우 실행 가능'],
        '폴더 안의 코드 파일들을 묶어 전체 토큰 수가 얼마인지 미리 계산해 주는 오픈소스 도구입니다. (로컬 실행)',
        '내 프로젝트 폴더를 AI에게 보여주기 전에 토큰 한도를 넘길지 미리 확인하고 싶을 때',
        '터미널에서 `npx repomix`를 실행하면 파일별 토큰 비중 리포트를 바로 확인할 수 있습니다.',
        '큰 파일을 모듈별로 나누어 딱 필요한 파일 1개만 AI에 넘기면 토큰 소모와 끊김을 크게 줄일 수 있습니다.'),
      mkTool('인기 유료 · 초장문 컨텍스트 구독', 'Google AI Pro / Claude Pro', ['인기 유료 TOP', '월 구독', '외부 통신'],
        '긴 문서와 여러 코드 파일을 한 번에 다루는 넓은 컨텍스트 윈도우와 자동 압축 기능을 제공하는 대표 유료 플랜입니다.',
        '기밀이 없는 장문 자료나 큰 프로젝트 코드를 자주 다룰 때',
        '컨텍스트가 넓더라도 중요한 규칙은 프롬프트 맨 앞과 맨 뒤에 한 번 더 적어 두는 것이 안전합니다.', 'paid')
    ],
    initialState: { text: SAMPLES_2_3.koShort, limit: 4096, turns: 1 },
    handlers: {
      setSample: function (s, wiki, key) { s.text = SAMPLES_2_3[key] || ''; wiki.renderMain(); },
      setText: function (s, wiki, val) {
        s.text = val;
        var info = estimateTokens2_3(s.text);
        var total = info.tokens * s.turns;
        var pct = Math.min(100, Math.round((total / s.limit) * 1000) / 10);
        var tokEl = document.getElementById('lab23Tokens');
        var barEl = document.getElementById('lab23Bar');
        var statEl = document.getElementById('lab23Stat');
        if (tokEl) tokEl.textContent = info.tokens.toLocaleString() + ' 추정 토큰 (누적 ' + total.toLocaleString() + ' / ' + s.limit.toLocaleString() + ')';
        if (barEl) {
          barEl.style.width = Math.max(2, pct) + '%';
          barEl.style.background = pct > 80 ? 'var(--red)' : (pct > 50 ? 'var(--amber)' : 'var(--green)');
        }
        if (statEl) statEl.textContent = '글자 ' + info.chars + '자 · 한글 ' + info.koChars + '음절 · 영문/기호 ' + info.enWords + '덩어리 · 추정 점유율 ' + pct + '%';
      },
      setLimit: function (s, wiki, lim) { s.limit = parseInt(lim, 10) || 4096; wiki.renderMain(); },
      setTurns: function (s, wiki, n) { s.turns = parseInt(n, 10) || 1; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('2-3');
      var info = estimateTokens2_3(s.text);
      var total = info.tokens * s.turns;
      var pct = Math.min(100, Math.round((total / s.limit) * 1000) / 10);
      var barCol = pct > 80 ? 'var(--red)' : (pct > 50 ? 'var(--amber)' : 'var(--green)');
      var warnMsg = pct > 80
        ? '책상이 거의 꽉 찼습니다! 서비스에 따라 오류가 나거나 앞 대화가 자동 요약·생략될 수 있으므로 지금 "새 채팅"을 여는 것이 좋습니다.'
        : (pct > 50
          ? '책상의 절반 이상을 사용 중입니다. 중요한 규칙은 질문 맨 뒤에 한 번 더 상기시켜 주세요.'
          : '여유로운 상태입니다. AI가 앞선 대화와 핵심 조건을 또렷하게 기억할 수 있습니다.');

      return (
        wiki.renderJumpBar('비교 & 오해') +
        wiki.renderHeroSection(
          u,
          '토큰은 AI가 읽는 글자 조각,<br/>컨텍스트 윈도우는 한 번에 펼치는 "작업 책상 크기"입니다.',
          'AI와 대화가 길어지면 처음 시킨 규칙을 놓치거나 긴 코드가 중간에 끊길 수 있습니다. 토큰과 컨텍스트 윈도우 한계를 알면 긴 로그(7-5)와 긴 작업을 안정적으로 다룰 수 있습니다.',
          [
            { k: '토큰 (Token) = 글자 조각 단위', v: 'AI는 단어 전체가 아니라 조각 단위로 읽고 계산합니다. 같은 뜻이라도 한글이 영어보다 토큰을 더 소비하는 편입니다.' },
            { k: '컨텍스트 한도 초과 시 동작 (서비스별 상이)', v: '과거 대화 + 첨부 파일 + 질문 + 답변이 한도를 넘으면 서비스마다 다릅니다. <strong>오류를 내는 곳, 앞부분을 자동 요약하는 곳, 옛 내용부터 밀려나는 곳</strong>이 있습니다.' },
            { k: '가장 실용적인 습관', v: '주제가 바뀌면 "새 채팅"을 열고, 긴 로그(7-5)는 통째로 넣지 말고 오류 주변 줄만 먼저 잘라 넘기세요.' }
          ],
          ['토큰', '컨텍스트', 'LLM', '프롬프트']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">글자 조각(토큰)이 작업 책상(컨텍스트)에 쌓이고 관리되는 구조</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">대화와 첨부 파일이 쌓일수록 책상이 차오릅니다. 한도 관리와 새 채팅 분리가 핵심입니다.</span><span class="hint-pill">각 블록을 클릭하면 설명 팝업이 열립니다</span></div>' +
            '<svg class="diag-svg" viewBox="0 0 1000 310">' +
              '<path class="flow-line" d="M 225 148 L 274 148" stroke="var(--blue)" stroke-width="2.5"/>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-3\',0)">' +
                '<rect x="24" y="60" width="200" height="176" rx="20" fill="var(--card)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<rect x="42" y="88" width="48" height="28" rx="6" fill="var(--blue-soft)"/><text x="66" y="106" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--blue)">카페</text>' +
                '<rect x="96" y="88" width="48" height="28" rx="6" fill="var(--green-soft)"/><text x="120" y="106" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--green)">매출</text>' +
                '<rect x="150" y="88" width="56" height="28" rx="6" fill="var(--amber-soft)"/><text x="178" y="106" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--amber)">3줄</text>' +
                '<text x="124" y="176" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">1. 토큰 분해</text>' +
                '<text x="124" y="199" text-anchor="middle" font-size="12" fill="var(--text-2)">문장을 퍼즐 조각화</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-3\',1)">' +
                '<rect x="278" y="38" width="444" height="220" rx="22" fill="var(--card)" stroke="var(--border-strong)" stroke-width="1.8"/>' +
                '<text x="500" y="68" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--blue)">2. 컨텍스트 윈도우 (작업 책상 전체 한도)</text>' +
                '<rect x="298" y="84" width="90" height="72" rx="10" fill="var(--red-soft)" stroke="var(--red)" stroke-dasharray="4 3"/>' +
                '<text x="343" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="var(--red)">옛 대화</text>' +
                '<text x="343" y="132" text-anchor="middle" font-size="9.5" fill="var(--text-2)">요약·생략·오류</text>' +
                '<rect x="398" y="84" width="106" height="72" rx="10" fill="var(--card-2)"/>' +
                '<text x="451" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-1)">첨부 문서</text>' +
                '<rect x="514" y="84" width="92" height="72" rx="10" fill="var(--blue-soft)"/>' +
                '<text x="560" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--blue)">현재 질문</text>' +
                '<rect x="616" y="84" width="88" height="72" rx="10" fill="var(--green-soft)"/>' +
                '<text x="660" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--green)">AI 답변</text>' +
                '<text x="500" y="196" text-anchor="middle" font-size="12.5" fill="var(--text-2)">입력 + 과거 대화 + 출력까지 모두 합쳐 책상 크기를 공유</text>' +
                '<text x="500" y="220" text-anchor="middle" font-size="11.5" font-family="var(--font-mono)" fill="var(--text-3)">4K/32K (로컬 기본) · 128K~200K (표준) · 1M+ (초장문)</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-3\',2)">' +
                '<rect x="756" y="38" width="220" height="102" rx="18" fill="var(--card)" stroke="var(--amber)" stroke-width="1.6"/>' +
                '<text x="866" y="76" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--amber)">3. 중간 누락 주의</text>' +
                '<text x="866" y="100" text-anchor="middle" font-size="11.5" fill="var(--text-2)">책상이 너무 꽉 차면</text>' +
                '<text x="866" y="118" text-anchor="middle" font-size="11.5" fill="var(--text-2)">가운데 조건을 놓침</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-3\',3)">' +
                '<rect x="756" y="156" width="220" height="102" rx="18" fill="var(--card)" stroke="var(--green)" stroke-width="1.6"/>' +
                '<text x="866" y="194" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--green)">4. 새 채팅 · 발췌</text>' +
                '<text x="866" y="218" text-anchor="middle" font-size="11.5" fill="var(--text-2)">주제 바뀔 때 책상 비우기</text>' +
                '<text x="866" y="236" text-anchor="middle" font-size="11.5" fill="var(--text-2)">긴 로그는 오류 줄만 입력</text>' +
              '</g>' +
            '</svg>' +
          '</div>' +
        '</section>' +

        '<section id="sec-compare" class="section-block">' +
          '<div class="eyebrow">COMPARE &amp; Q&amp;A</div>' +
          '<h2 class="sec-title">컨텍스트 크기 체감 분량 &amp; 자주 묻는 질문</h2>' +
          '<div class="two-col">' +
            '<div class="card-panel">' +
              '<table class="cmp-table">' +
                '<thead><tr><th>컨텍스트 크기</th><th>한국어 A4 체감 분량 (추정)</th><th>대표 활용처</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>4K ~ 32K</td><td>약 A4 3장 ~ 25장</td><td>로컬 AI 기본값(Ollama VRAM 24GiB 미만 4k / 24~48GiB 32k)</td></tr>' +
                  '<tr><td>128K ~ 200K</td><td>약 A4 80 ~ 150장</td><td>일반 클라우드 AI, 보고서·코드 프로젝트</td></tr>' +
                  '<tr><td>1M (100만)</td><td>약 A4 수백 장</td><td>방대한 매뉴얼·코드 묶음 분석 (중간 누락 주의)</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. 긴 코드를 AI에게 한 번에 맡기면 왜 중간에 끊기나요?</div><div class="qa-a">AI가 한 번의 응답에서 <strong>출력할 수 있는 최대 토큰 한도(Max Output Tokens)</strong>는 전체 입력 책상 크기보다 훨씬 작기 때문입니다. 그래서 큰 프로젝트는 파일을 역할별 작은 모듈로 나누어 한 번에 1개 파일씩 작업하는 것이 안정적입니다.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. 컨텍스트 한도가 꽉 차면 무조건 맨 앞 대화가 사라지나요?</div><div class="qa-a"><strong>서비스마다 다릅니다!</strong> 옛 대화가 밀려나는 곳도 있지만, 한도 초과 오류를 띄우며 새 대화를 권하는 서비스나 앞 대화를 자동으로 짧게 요약(압축)해 이어가는 코딩 에이전트도 있습니다.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. 같은 문서로 여러 번 질문하면 매번 요금을 다 내나요?</div><div class="qa-a">API에서는 앞부분이 똑같으면 다시 계산하지 않고 할인해 주는 <strong>프롬프트 캐싱</strong>을 쓸 수 있습니다. 문서는 앞에 고정하고 질문만 뒤에서 바꾸세요. 9-1에서 비용 차이를 계산해 볼 수 있습니다.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB · 교육용 추정 계산기 (연습용 가상 자료)</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">왼쪽에서 [한글 문장], [같은 뜻 영어], [키오스크 로그] 예시를 눌러보거나 직접 문장을 입력해 추정 토큰 수와 책상 점유율 변화를 체험해 보세요. (※ 실제 토큰 수는 모델별 토크나이저에 따라 다릅니다)</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>문장 입력 &amp; 책상 크기 선택</span><span style="color:var(--blue);">TOKENIZER EST.</span></div>' +
              '<div class="lab-body">' +
                '<div class="btn-row">' +
                  '<button type="button" class="opt-btn" onclick="wikiAct(\'2-3\',\'setSample\',\'koShort\')">한글 매출 요약</button>' +
                  '<button type="button" class="opt-btn" onclick="wikiAct(\'2-3\',\'setSample\',\'enShort\')">같은 뜻 영어</button>' +
                  '<button type="button" class="opt-btn" onclick="wikiAct(\'2-3\',\'setSample\',\'logLong\')">키오스크 오류 로그</button>' +
                '</div>' +
                '<textarea class="ios-input" rows="4" style="resize:vertical;" oninput="wikiAct(\'2-3\',\'setText\',this.value)">' + wiki.esc(s.text) + '</textarea>' +
                '<div>' +
                  '<div class="field-lbl">모델 책상 크기 (컨텍스트 한도)</div>' +
                  '<div class="btn-row">' +
                    '<button type="button" class="opt-btn ' + (s.limit === 4096 ? 'active' : '') + '" onclick="wikiAct(\'2-3\',\'setLimit\',4096)">4K (Ollama 24GB미만 기본)</button>' +
                    '<button type="button" class="opt-btn ' + (s.limit === 32768 ? 'active' : '') + '" onclick="wikiAct(\'2-3\',\'setLimit\',32768)">32K (로컬 중형)</button>' +
                    '<button type="button" class="opt-btn ' + (s.limit === 128000 ? 'active' : '') + '" onclick="wikiAct(\'2-3\',\'setLimit\',128000)">128K (클라우드 표준)</button>' +
                  '</div>' +
                '</div>' +
                '<div>' +
                  '<div class="field-lbl">대화가 누적된 분량 시뮬레이션</div>' +
                  '<div class="btn-row">' +
                    '<button type="button" class="opt-btn ' + (s.turns === 1 ? 'active' : '') + '" onclick="wikiAct(\'2-3\',\'setTurns\',1)">1회 질문</button>' +
                    '<button type="button" class="opt-btn ' + (s.turns === 30 ? 'active' : '') + '" onclick="wikiAct(\'2-3\',\'setTurns\',30)">30회 긴 대화</button>' +
                    '<button type="button" class="opt-btn ' + (s.turns === 150 ? 'active' : '') + '" onclick="wikiAct(\'2-3\',\'setTurns\',150)">150회 대량 누적</button>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>추정 토큰 &amp; 책상 점유율</span><span style="color:' + barCol + ';">' + pct + '% 사용</span></div>' +
              '<div class="lab-body">' +
                '<div style="padding:16px;border-radius:14px;background:var(--card-2);">' +
                  '<div style="font-size:12px;font-weight:700;color:var(--text-3);margin-bottom:4px;">추정 토큰 수 (교육용 근사치)</div>' +
                  '<div id="lab23Tokens" style="font-size:18px;font-weight:700;color:var(--text-1);margin-bottom:10px;">' + info.tokens.toLocaleString() + ' 추정 토큰 (누적 ' + total.toLocaleString() + ' / ' + s.limit.toLocaleString() + ')</div>' +
                  '<div style="height:10px;border-radius:99px;background:var(--bg-elevated);overflow:hidden;margin-bottom:8px;">' +
                    '<div id="lab23Bar" style="height:100%;width:' + Math.max(2, pct) + '%;background:' + barCol + ';border-radius:99px;transition:width 0.2s;"></div>' +
                  '</div>' +
                  '<div id="lab23Stat" style="font-size:12.5px;color:var(--text-2);">글자 ' + info.chars + '자 · 한글 ' + info.koChars + '음절 · 영문/기호 ' + info.enWords + '덩어리 · 추정 점유율 ' + pct + '%</div>' +
                '</div>' +
                '<div class="tip-box"><strong>상태 진단:</strong> ' + wiki.esc(warnMsg) + '</div>' +
                '<div class="tip-box"><strong>비교 팁:</strong> [한글 매출 요약]과 [같은 뜻 영어]를 번갈아 눌러보면 한글이 영어보다 토큰을 더 많이 쓰는 차이를 바로 볼 수 있습니다.</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-tools" class="section-block">' +
          '<div class="eyebrow">TOOLKIT &amp; SUMMARY</div>' +
          '<h2 class="sec-title">상황별 추천 도구 (무료 최우선 · 인기 유료) &amp; 핵심 요약</h2>' +
          '<div class="tools-grid">' +
            wiki.renderToolDirectory('2-3') +
            '<div class="card-panel">' +
              '<div class="panel-heading"><span>오늘 기억할 3줄 핵심</span></div>' +
              '<ul class="sum-list">' +
                '<li><span class="sum-num">1</span><span><strong>토큰</strong>은 AI가 문장을 쪼개 읽는 조각 단위이며, 한글이 영어보다 토큰을 더 쓰는 편입니다.</span></li>' +
                '<li><span class="sum-num">2</span><span><strong>컨텍스트 윈도우</strong>가 넘치면 서비스에 따라 오류가 나거나, 앞부분이 요약되거나, 옛 내용이 밀려납니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>주제가 바뀌면 <strong>새 채팅</strong>을 열고, 긴 로그(7-5)는 오류 주변 줄만 먼저 발췌해 넘기세요.</span></li>' +
              '</ul>' +
              renderRefs([
                { name: 'Ollama 컨텍스트 길이 공식 문서', url: 'https://docs.ollama.com/context-length' },
                { name: 'OpenAI Tokenizer', url: 'https://platform.openai.com/tokenizer' }
              ], wiki) +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 2-4: 프롬프트 엔지니어링 실전 원칙 (A-13 Claude Console, Claude 5-8 바로 쓰는 업무별 프롬프트 10선)
  // ===========================================================================
  var PROMPTS_2_4 = [
    { job: '요약', text: '아래 글을 [팀장]이 1분 안에 읽도록 결론 1줄, 핵심 3줄, 확인할 점 순서로 정리해 줘. 글에 없는 내용은 쓰지 마.' },
    { job: '회의록', text: '아래 메모를 결정 사항, 할 일(담당자·기한), 미정 사항으로 나눠 줘. 빠진 담당자나 날짜는 "확인 필요"로 적어 줘.' },
    { job: '메일', text: '[거래처]에 [납기 변경]을 알리는 메일을 써 줘. 이유와 부탁할 일을 분명히 적고 8줄 이내로. 보내기 전에 확인할 사실도 따로 알려 줘.' },
    { job: '엑셀', text: '엑셀 열은 [지점, 메뉴코드, 판매수량]이야. [지점별 합계]를 구하는 수식과 넣을 칸, 확인하는 방법을 알려 줘.' },
    { job: '파이썬', text: 'raw_data 폴더의 엑셀을 합치는 코드를 써 줘. 원본은 고치지 말고 output에 저장해. 빈칸은 지우지 말고 따로 표시해. 필요한 설치 명령도 알려 줘.' },
    { job: '오류', text: '아래 오류의 원인을 가능성 높은 순서로 알려 주고, 첫 번째 원인부터 확인할 방법을 한 단계씩 알려 줘. [오류 전체] [직전에 한 일]' },
    { job: '비교', text: '변경 전과 변경 후를 비교해 위치, 전, 후 표로 만들어 줘. 잘 보이지 않는 숫자는 추측하지 말고 "육안 확인"이라고 적어 줘.' },
    { job: '검수', text: '이 초안에서 원본에 없는 내용, 숫자 오류, 빠진 조건만 찾아 줘. 칭찬과 다시 쓰기는 필요 없어.' },
    { job: '학습', text: '[가상환경]을 처음 듣는 사람에게 설명해 줘. 한 줄 뜻, 생활 속 비유, 직접 해볼 것 1개, 확인 문제 1개 순서로.' },
    { job: '시작', text: '[주간보고 자동화]를 만들고 싶어. 바로 만들지 말고, 부족한 정보 5개를 먼저 질문해 줘.' }
  ];

  function buildPrompt2_4(s) {
    var parts = [];
    if (s.role) parts.push('# 역할\n너는 카페 운영 10년 차 매장 관리 매니저다.');
    parts.push('# 작업 목표\n아래 지난주 카페 매출 메모를 검토해 주간 운영 보고용 핵심 요약과 개선 조치 초안을 작성해 줘.');
    if (s.context) parts.push('# 배경 맥락\n- 대상 매장: 강남·홍대·판교 3개 지점 (주요 메뉴: M-101 아메리카노, M-204 딸기라떼, M-309 치즈케이크)\n- 보고 대상: 매장 점주 (결론을 빠르게 파악할 수 있도록 간결하게 작성)');
    if (s.format) parts.push('# 출력 형식\n1) 맨 위에 핵심 결론 3줄 요약\n2) [메뉴명 | 기준 | 측정치 | 판정] 마크다운 표\n3) 즉시 확인해야 할 개선 후보 2가지');
    if (s.guard) parts.push('# 금지 및 안전 규칙\n- 금액은 원, 수량은 개, 평점은 소수점 1자리로 통일한다.\n- 메모에 없는 숫자나 담당자는 절대 추측하지 말고 "확인 불가(미정)"라고 명시한다.');
    if (s.fewshot) parts.push('# 출력 예시 (Few-Shot)\n- 예시: [치즈케이크(M-309) | 판매 20개·평점 4.0 이상 | 18개·3.1점 | 기준미달 (원인 확인 필요)]');
    return parts.join('\n\n');
  }

  W.registerUnit('2-4', {
    analogy: {
      tag: '2-4 역할 비유 · 신입 직원에게 건네는 "오해 없는 업무 지시서"',
      text: '"알아서 잘 써줘"라고 말하면 매번 엉뚱한 보고서가 나오듯, 역할(누구로서) · 맥락(누구에게) · 형식(어떤 표로) · 금지 규칙(없는 건 미정 표기) 4가지를 또렷이 적어주는 기술이 프롬프트 엔지니어링입니다.'
    },
    videos: [
      { id: 'beAoDJc8Mh8', title: '[구글 AI 프롬프트 올인원 가이드] 실무 프롬프트 3단계 & 4대 기둥', ch: '미드옵의 AX,DX · 26분' },
      { id: 'pGByFXOtAh8', title: '챗GPT 실력자 되는 법: 프롬프트 엔지니어링 기술 5가지', ch: '커리어해커 알렉스 · 18분' }
    ],
    popups: [
      { step: '요소 1 · 역할과 맥락', title: '역할(Role) & 배경(Context)', desc: 'AI가 어떤 시각과 독자 눈높이로 답할지 기준선을 잡아줍니다. "점주 보고용 3줄 요약"과 "신입 교육용"은 전혀 다른 글이 나옵니다.', ex: '지시서 비유: "카페 운영 10년 차 매니저 입장에서 점주님께 보고할 어조로 정리해 줘."' },
      { step: '요소 2 · 출력 구조 고정', title: '출력 양식 (Format)', desc: '줄글로 길게 늘어놓지 않도록 "3줄 결론 + 4열 마크다운 표 + 할 일 목록"처럼 뼈대를 미리 못 박아 줍니다.', ex: '지시서 비유: 빈 종이를 주지 않고 우리 매장 표준 주간보고서 양식 틀을 먼저 건네는 것입니다.' },
      { step: '요소 3 · 예시 보여주기', title: '퓨샷 (Few-Shot 예시)', desc: '긴 설명보다 내가 원하는 결과물 예시 1~2줄을 직접 보여주면 AI가 말투·단위·길이를 훨씬 잘 따라 합니다.', ex: '지시서 비유: "지난주 잘 작성된 보고서 1줄 보여줄 테니 딱 이 형식대로 맞춰 써와!"' },
      { step: '요소 4 · 금지 규칙과 검증', title: '제약 조건 ("없으면 확인 불가/미정")', desc: '"메모에 없는 담당자·숫자는 지어내지 말고 미정으로 표기" 같은 안전장치로 환각(2-6)을 줄이는 데 큰 도움이 됩니다.', ex: '자산 연결: 잘 통하는 프롬프트는 5-3에서 배울 `SKILL.md`로 저장해 반복 재사용할 수 있습니다.' }
    ],
    tools: [
      mkTool('프롬프트 자동 개선기', 'Claude Console Prompt Generator (`platform.claude.com`)', ['입문 1순위', '무료 체험·API', '외부 통신'],
        '내가 한 줄로 적은 업무 목적을 넣으면 역할·구조 태그·예시·출력 규칙이 잡힌 구조화 프롬프트 초안으로 다듬어 줍니다. (공식 이름: **Claude Console**, 주소: `platform.claude.com`)',
        '어떻게 프롬프트를 구조화해야 할지 막막할 때 초안을 업그레이드하고 싶을 때',
        '`platform.claude.com`의 프롬프트 생성 도구에 원하는 업무를 한국어로 한 줄 적고 생성된 구조를 참고해 보세요.',
        '잘 다듬은 프롬프트는 5-3에서 배울 `SKILL.md`로 저장해 두면 매번 다시 치지 않고 재사용할 수 있습니다.', 'mix'),
      mkTool('프롬프트 공식 교과서', 'Google / OpenAI / Anthropic 공식 가이드', ['참고 필독', '완전 무료', '웹 문서'],
        'AI 모델을 직접 만든 본사들이 공개한 공식 프롬프트 작성 원칙 문서입니다.',
        '과장된 인터넷 팁 대신 최신 모델에 실제로 통하는 정석 작성법을 확인할 때',
        '구글 검색에 "Anthropic Prompt Engineering Overview" 또는 "Google Gemini Prompt Design"을 찾아보세요.',
        '최신 추론 모델에는 길게 "단계별로 생각해"를 적기보다 목표·제약·성공 기준을 또렷이 주는 편이 효과적입니다.'),
      mkTool('반복 프롬프트 무료 저장소', 'Gemini Gems / ChatGPT 커스텀 지침', ['실무 추천', '무료 지원', '외부 통신'],
        '매주 쓰는 보고서·메모 정리 프롬프트를 전용 비서로 저장해 클릭으로 불러옵니다.',
        '기밀이 없는 반복 문서 양식을 매번 복사·붙여넣기하기 번거로울 때',
        'Gemini "Gem 관리자"에서 새 Gem을 만들고 아래 체험실에서 조립한 지시서를 붙여넣어 저장해 보세요.',
        '로컬 PC나 코딩 에이전트에서 공용으로 쓰려면 5-3에서 배울 `SKILL.md` 파일로 옮기면 됩니다.'),
      mkTool('단축어 프롬프트 자동 입력', 'Espanso (오픈소스)', ['생산성 팁', '완전 무료', '윈도우 실행 가능'],
        '키보드로 `:요약` 같은 짧은 단축어를 치면 저장해 둔 구조화 프롬프트가 어느 창에나 자동 입력됩니다. (로컬 실행)',
        '웹 AI, 로컬 AI, 메모장을 오가며 내 프롬프트 템플릿을 빠르게 불러오고 싶을 때',
        '무료 오픈소스 Espanso를 윈도우에 깔고 자주 쓰는 프롬프트 3개만 등록해 보세요.',
        '특정 AI 서비스 하나에 묶이지 않고 로컬 AI 채팅창에서도 똑같이 작동합니다.'),
      mkTool('프롬프트 품질 자동 비교', 'Promptfoo (오픈소스)', ['엔지니어 추천', '완전 무료', '윈도우 실행 가능'],
        '프롬프트 v1과 v2를 테스트 케이스 여러 개에 동시에 돌려 형식 준수 여부와 정확도를 객관적으로 비교합니다.',
        '프롬프트나 `SKILL.md`를 수정했을 때 정말 이전보다 나아졌는지 직접 검증할 때',
        '터미널에서 `npx promptfoo@latest init`으로 평가표를 만들어 비교해 볼 수 있습니다.',
        '느낌이 아니라 실제 테스트 통과 건수로 프롬프트를 개선하는 실무 습관입니다.'),
      mkTool('인기 유료 · 프롬프트 비교 · 실험실', 'OpenAI Playground / Anthropic Workbench', ['인기 유료 TOP', '종량제 API', '외부 통신'],
        '시스템 프롬프트, 모델 버전, JSON 출력 강제 옵션을 정밀 테스트하고 파이썬/JS 코드로 뽑아내는 공식 개발 환경입니다.',
        '채팅 테스트를 마치고 자동화 파이썬 스크립트에 넣을 최종 프롬프트를 확정할 때',
        '테스트 용도로 소액만 충전해 예산 한도를 걸고 사용하세요.', 'paid')
    ],
    initialState: { role: true, context: true, format: true, guard: true, fewshot: false },
    handlers: {
      toggle: function (s, wiki, key) { s[key] = !s[key]; wiki.renderMain(); },
      resetWeak: function (s, wiki) {
        s.role = false; s.context = false; s.format = false; s.guard = false; s.fewshot = false;
        wiki.renderMain();
      },
      setFull: function (s, wiki) {
        s.role = true; s.context = true; s.format = true; s.guard = true; s.fewshot = true;
        wiki.renderMain();
      },
      copyPrompt: function (s, wiki) {
        wiki.copyText(buildPrompt2_4(s), '구조화된 프롬프트가 클립보드에 복사되었습니다.');
      },
      copyPresetPrompt: function (s, wiki, idx) {
        var item = PROMPTS_2_4[idx];
        if (!item) return;
        wiki.copyText(item.text, '[' + item.job + '] 바로 쓰는 프롬프트가 복사되었습니다. [ ] 안만 바꿔 쓰세요!');
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('2-4');
      var promptText = buildPrompt2_4(s);
      // P1-28: 임의 점수("85점") 대신 구성 요소 충족 개수(N / 5)로 명확히 표시
      var met = (s.role ? 1 : 0) + (s.context ? 1 : 0) + (s.format ? 1 : 0) + (s.guard ? 1 : 0) + (s.fewshot ? 1 : 0);
      var gradeColor = met >= 4 ? 'var(--green)' : (met >= 2 ? 'var(--blue)' : 'var(--red)');
      var gradeText = met >= 4 ? '구성 요소 충분 (' + met + '/5 포함)' : (met >= 2 ? '기본 구성 (' + met + '/5 포함)' : '모호한 1줄 (' + met + '/5 · 보강 필요)');

      return (
        wiki.renderJumpBar('비교 & 오해') +
        wiki.renderHeroSection(
          u,
          '프롬프트는 마법 주문이 아니라<br/>AI 비서에게 건네는 "명확한 업무 지시서"입니다.',
          'AI 결과가 마음에 안 들 때 상당수는 모델 탓이 아니라 지시서가 너무 짧고 모호해서 생깁니다. 역할 · 맥락 · 출력 형식 · 금지 규칙 4칸만 채워도 결과의 일관성이 크게 달라집니다.',
          [
            { k: '구체적인 4요소 공식', v: '① 누구 입장으로(역할) ② 누구에게 보고할지(맥락) ③ 어떤 표·길이로(형식) ④ 하지 말아야 할 것(금지 규칙)을 나누어 적습니다.' },
            { k: '긴 설명보다 1줄 예시 (Few-Shot)', v: '원하는 문체나 표 스타일의 샘플 1줄을 붙여주면 AI가 의도를 오해할 가능성이 크게 줄어듭니다.' },
            { k: '반복 지시서 → 스킬(SKILL.md)', v: '한 번 잘 통하는 프롬프트는 매번 다시 치지 말고 Gem이나 5-3에서 배울 `SKILL.md`로 저장해 자산으로 쌓아둡니다.' }
          ],
          ['프롬프트', '스킬', 'SKILL.md', 'LLM']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">일관된 결과를 끌어내는 구조화 프롬프트 4단 조립도</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">막연한 한 줄 질문 대신 4개 블록을 쌓아 주면 AI가 원하는 양식을 훨씬 잘 맞춥니다.</span><span class="hint-pill">각 블록을 클릭하면 설명 팝업이 열립니다</span></div>' +
            '<svg class="diag-svg" viewBox="0 0 1000 310">' +
              '<path class="flow-line" d="M 224 148 L 274 148" stroke="var(--blue)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 472 148 L 522 148" stroke="var(--amber)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 722 148 L 772 148" stroke="var(--green)" stroke-width="2.5"/>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-4\',0)">' +
                '<rect x="24" y="56" width="198" height="184" rx="20" fill="var(--card)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<rect x="44" y="84" width="158" height="44" rx="10" fill="var(--blue-soft)"/>' +
                '<text x="123" y="111" text-anchor="middle" font-size="13" font-weight="700" fill="var(--blue)">카페 운영 10년 매니저</text>' +
                '<text x="123" y="178" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">1. 역할 · 맥락</text>' +
                '<text x="123" y="201" text-anchor="middle" font-size="12" fill="var(--text-2)">시각과 보고 대상 지정</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-4\',1)">' +
                '<rect x="278" y="56" width="192" height="184" rx="20" fill="var(--card)" stroke="var(--amber)" stroke-width="1.8"/>' +
                '<rect x="300" y="80" width="148" height="16" rx="4" fill="var(--amber-soft)"/>' +
                '<rect x="300" y="102" width="148" height="16" rx="4" fill="var(--card-2)"/>' +
                '<rect x="300" y="124" width="110" height="16" rx="4" fill="var(--card-2)"/>' +
                '<text x="374" y="178" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">2. 출력 형식</text>' +
                '<text x="374" y="201" text-anchor="middle" font-size="12" fill="var(--text-2)">3줄 요약 + 표 뼈대 고정</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-4\',2)">' +
                '<rect x="526" y="56" width="194" height="184" rx="20" fill="var(--card)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<rect x="546" y="82" width="154" height="52" rx="10" fill="#111114"/>' +
                '<text x="623" y="104" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="#30D158">입력 → 출력 샘플</text>' +
                '<text x="623" y="122" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="#F5F5F7">1~2줄 미리 보여주기</text>' +
                '<text x="623" y="178" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">3. 퓨샷 예시</text>' +
                '<text x="623" y="201" text-anchor="middle" font-size="12" fill="var(--text-2)">원하는 스타일 재현</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-4\',3)">' +
                '<rect x="776" y="56" width="200" height="184" rx="20" fill="var(--card)" stroke="var(--green)" stroke-width="1.8"/>' +
                '<rect x="798" y="84" width="156" height="48" rx="10" fill="var(--green-soft)"/>' +
                '<text x="876" y="105" text-anchor="middle" font-size="12" font-weight="700" fill="var(--green)">추측 금지 · 단위 고정</text>' +
                '<text x="876" y="123" text-anchor="middle" font-size="11" fill="var(--text-2)">없으면 "확인 불가(미정)"</text>' +
                '<text x="876" y="178" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--green)">4. 안전 · 금지 규칙</text>' +
                '<text x="876" y="201" text-anchor="middle" font-size="12" fill="var(--text-2)">거짓말(환각) 위험 축소</text>' +
              '</g>' +
            '</svg>' +
          '</div>' +
        '</section>' +

        '<section id="sec-compare" class="section-block">' +
          '<div class="eyebrow">BEFORE &amp; AFTER · Q&amp;A</div>' +
          '<h2 class="sec-title">모호한 프롬프트 vs 구조화된 프롬프트 실전 비교</h2>' +
          '<div class="two-col">' +
            '<div class="card-panel">' +
              '<table class="cmp-table">' +
                '<thead><tr><th>구분</th><th>아쉬운 지시 (Before)</th><th>실무 지시 (After)</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>매출 메모 요약</td><td>"이거 정리해 줘"</td><td>"점주 보고용으로 결론 3줄 + 기준 미달 표로 요약해 줘"</td></tr>' +
                  '<tr><td>수치 검토</td><td>"이상한 거 찾아줘"</td><td>"판매 20개 미만만 뽑고 메모에 없는 내용은 확인 불가로 써"</td></tr>' +
                  '<tr><td>화면 수정</td><td>"더 예쁘게 고쳐줘"</td><td>"불필요한 테두리 박스를 빼고 단색 아이콘과 여백을 넓혀줘"</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. 프롬프트는 무조건 길게 쓸수록 좋은가요?</div><div class="qa-a"><strong>아닙니다!</strong> 불필요한 미사여구보다 <strong>핵심 목표 · 출력 양식 · 금지 규칙</strong> 3가지를 짧고 명확한 항목(글머리 기호)으로 나누어 적는 것이 훨씬 잘 통합니다.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. AI에게 정중하게 부탁하면 답변이 더 좋아지나요?</div><div class="qa-a">예의 표현 자체보다 <strong>지시가 얼마나 구체적이고 모순이 없는지</strong>가 핵심입니다. 길게 부탁하는 것보다 원하는 형식의 <strong>예시 1줄</strong>을 덧붙이는 편이 훨씬 효과적입니다.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB · 교육용 조립기 (연습용 가상 자료)</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">왼쪽에서 프롬프트 구성 요소 5개를 켜고 꺼보세요. 막연한 한 줄 지시가 7-2 회의록·보고서 실습에 바로 응용할 수 있는 구조화 지시서로 바뀌는 과정을 확인할 수 있습니다.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>프롬프트 조립 블록</span><div class="btn-row"><button type="button" class="pill-btn" style="padding:3px 9px;font-size:11.5px;" onclick="wikiAct(\'2-4\',\'resetWeak\')">모호한 1줄</button><button type="button" class="pill-btn primary" style="padding:3px 9px;font-size:11.5px;" onclick="wikiAct(\'2-4\',\'setFull\')">풀 옵션</button></div></div>' +
              '<div class="lab-body">' +
                '<label class="ios-toggle-row"><span><strong>1. 역할 지정 (Role)</strong> · 카페 운영 10년 차 매니저</span><input type="checkbox" class="ios-switch" ' + (s.role ? 'checked' : '') + ' onchange="wikiAct(\'2-4\',\'toggle\',\'role\')" /></label>' +
                '<label class="ios-toggle-row"><span><strong>2. 배경 맥락 (Context)</strong> · 대상 지점·메뉴와 보고 대상</span><input type="checkbox" class="ios-switch" ' + (s.context ? 'checked' : '') + ' onchange="wikiAct(\'2-4\',\'toggle\',\'context\')" /></label>' +
                '<label class="ios-toggle-row"><span><strong>3. 출력 형식 (Format)</strong> · 3줄 결론 + 마크다운 표</span><input type="checkbox" class="ios-switch" ' + (s.format ? 'checked' : '') + ' onchange="wikiAct(\'2-4\',\'toggle\',\'format\')" /></label>' +
                '<label class="ios-toggle-row"><span><strong>4. 안전 규칙 (Guardrail)</strong> · 단위 통일 + 확인 불가(미정)</span><input type="checkbox" class="ios-switch" ' + (s.guard ? 'checked' : '') + ' onchange="wikiAct(\'2-4\',\'toggle\',\'guard\')" /></label>' +
                '<label class="ios-toggle-row"><span><strong>5. 예시 제공 (Few-Shot)</strong> · 원하는 출력 샘플 1줄</span><input type="checkbox" class="ios-switch" ' + (s.fewshot ? 'checked' : '') + ' onchange="wikiAct(\'2-4\',\'toggle\',\'fewshot\')" /></label>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span style="color:' + gradeColor + ';">' + gradeText + '</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'2-4\',\'copyPrompt\')">프롬프트 복사</button></div>' +
              '<div class="lab-body">' +
                '<pre class="code-pre">' + wiki.esc(promptText) + '</pre>' +
                '<div class="tip-box"><strong>실전 연결:</strong> 잘 다듬은 지시서는 5-3에서 배울 <code>SKILL.md</code>나 7-2 회의록·주간보고서 실습에 그대로 응용할 수 있습니다.</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="card-panel" style="margin-top:24px;padding:20px 22px;border:1px solid var(--border-strong);border-radius:18px;background:var(--card);">' +
            '<div class="eyebrow" style="margin-bottom:6px;">READY-TO-USE PROMPTS · 바로 쓰는 업무별 프롬프트 10선</div>' +
            '<h3 style="font-size:18px;font-weight:700;margin-bottom:8px;">복사해서 <code>[ ]</code> 안의 단어만 내 업무로 바꿔 바로 써 보세요</h3>' +
            '<div style="overflow-x:auto;">' +
              '<table class="cmp-table" style="font-size:13.3px;">' +
                '<thead><tr><th>업무</th><th>바로 복사할 프롬프트 (<code>[ ]</code> 안만 교체)</th><th style="width:74px;">복사</th></tr></thead>' +
                '<tbody>' +
                  PROMPTS_2_4.map(function (p, i) {
                    return '<tr><td>' + wiki.esc(p.job) + '</td><td>' + wiki.esc(p.text) + '</td><td><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:11.5px;" onclick="wikiAct(\'2-4\',\'copyPresetPrompt\',' + i + ')">복사</button></td></tr>';
                  }).join('') +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="tip-box" style="margin-top:14px;border-left:3px solid var(--blue);">' +
              '<strong>결과가 마음에 안 들 때 4가지 체크:</strong> ① 원하는 결과 예시 1줄 추가 ② 한 번에 한 가지만 요청 ③ 하지 말아야 할 것(추측 금지·미정 표기) 명시 ④ 대화가 꼬였으면 <strong>새 채팅에서 다시 시작</strong>!' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-tools" class="section-block">' +
          '<div class="eyebrow">TOOLKIT &amp; SUMMARY</div>' +
          '<h2 class="sec-title">상황별 추천 도구 (완전 무료 · 무료 시작 · 유료) &amp; 핵심 요약</h2>' +
          '<div class="tools-grid">' +
            wiki.renderToolDirectory('2-4') +
            '<div class="card-panel">' +
              '<div class="panel-heading"><span>오늘 기억할 3줄 핵심</span></div>' +
              '<ul class="sum-list">' +
                '<li><span class="sum-num">1</span><span><strong>프롬프트</strong>는 마법 주문이 아니라 <strong>역할 · 맥락 · 출력 형식 · 금지 규칙</strong> 4칸으로 적는 업무 지시서입니다.</span></li>' +
                '<li><span class="sum-num">2</span><span>긴 설명보다 원하는 형식의 <strong>예시 1줄(Few-Shot)</strong>과 <strong>"없으면 확인 불가(미정)"</strong> 규칙이 훨씬 잘 통합니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>잘 통하는 업무별 프롬프트는 매번 다시 치지 말고 5-3의 <strong>`SKILL.md`</strong>로 저장해 재사용하세요.</span></li>' +
              '</ul>' +
              renderRefs([
                { name: 'Claude Console 프롬프트 도구 (platform.claude.com)', url: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-tools' },
                { name: 'Google Gemini 프롬프트 설계 가이드', url: 'https://ai.google.dev/gemini-api/docs/prompting-strategies' }
              ], wiki) +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 2-6: 환각(Hallucination) 원인과 방지 (P0-19 면접 지원자, E-12 카페 M-999, P1-9 Temperature, 8-C 저작권)
  // ===========================================================================
  W.registerUnit('2-6', {
    analogy: {
      tag: '2-6 역할 비유 · 모르는 질문에도 침묵하지 않고 즉흥 작문으로 당당히 답하는 "임기응변 면접 지원자"',
      text: '환각(Hallucination)은 버그라기보다 LLM이 사실 검증기가 아니라 "그럴듯한 다음 단어"를 이어 붙이는 구조 때문에 생깁니다. 원문 근거(RAG) + 확인 불가 규칙 + 출처 강제 + 원문 대조로 위험을 줄여야 합니다.'
    },
    videos: [
      { id: '4JDVS-JyYNc', title: 'AI 헛소리는 버그 아니다... 할루시네이션 구조적 이유, 최신 기술, 꿀팁', ch: '안될공학 · 14분' },
      { id: 'g1cwHO60u68', title: '인공지능의 환각현상 할루시네이션 잡는방법 GPT설정에서 미리 맞춤지침 설정해놓으세요', ch: '유쾌한써니 · 8분' }
    ],
    popups: [
      { step: '발생 원인', title: '사실 검색기가 아니라 "확률 문장 생성기"', desc: 'LLM은 "모른다"고 멈추도록 설계되지 않아, 없는 메뉴코드(`M-999`)나 가짜 규정 번호를 물어도 가장 그럴듯한 가격(7,500원)과 조항을 지어내 답합니다.', ex: '면접 비유: 모르는 질문에 침묵 대신 임기응변으로 유창하게 답하는 면접 지원자와 같습니다.' },
      { step: '방어 1 · 원문 근거(RAG)', title: '기억에 맡기지 말고 원문 문서를 책상에 펼쳐 주기', desc: '질문만 던지지 말고 `운영안내_v2.txt`나 메뉴표 원문을 첨부(또는 RAG 검색)해 "오직 이 문서 내용만 근거로 답해"라고 제한합니다.', ex: '효과: 2-7 RAG와 7-3 사내 문서 검색이 환각을 줄이는 가장 강력한 구조적 해법입니다.' },
      { step: '방어 2 · 확인 불가 & 출처 강제', title: '"없으면 확인 불가" + 파일명·쪽수 인용 강제', desc: '프롬프트에 "문서에 없는 가격·담당자·규정은 절대 추측하지 말고 `확인 불가(미정)`로 써라"와 "문장 끝에 출처 파일명과 항목을 적어라"를 함께 넣습니다.', ex: '주의(Temperature): Temperature를 낮추면 답변 일관성은 높아지지만 사실 검증은 하지 않으므로 핵심 방어책이 아닙니다!' },
      { step: '방어 3 · 사람 대조 & 저작권', title: '중요 수치는 원문 대조 · 저작권과 배포 책임 확인', desc: 'AI가 만든 글·이미지·코드를 회사 이름으로 외부에 배포할 때는 사실·수치 오류뿐 아니라 타인 문서 저작권과 상표 침해 여부도 반드시 사람이 확인해야 합니다.', ex: '7장 연결: 7-2 회의록 연습에서 담당자가 안 적힌 항목을 AI가 "미정"으로 남기는지 직접 검수합니다.' }
    ],
    tools: [
      mkTool('출처 클릭 검증형 AI (비기밀용)', 'Google NotebookLM / Perplexity', ['입문 1순위', '무료 플랜(한도 있음)', '외부 통신'],
        '답변 문장마다 출처 번호([1], [2])를 달아주고 클릭하면 원문 문단으로 바로 이동해 거짓 인용 여부를 눈으로 확인할 수 있습니다. (무료 플랜 한도 존재)',
        '기밀이 없는 학습 문서나 공개 웹 자료를 근거 링크와 함께 빠르게 팩트체크할 때',
        '답변 본문만 읽고 믿지 말고, 중요한 숫자 옆의 출처 번호를 최소 1~2번 눌러 원문과 대조하는 습관을 들이세요.',
        '사내 기밀 문서는 외부 클라우드 대신 7-3 로컬 RAG(AnythingLLM)에서 출처를 확인하세요.', 'mix'),
      mkTool('교차 검수 (작성 AI vs 검수 AI)', '새 채팅창 검수자 패턴 (5-5 연계)', ['실무 추천', '무료·로컬 가능', '윈도우 실행 가능'],
        '초안을 쓴 채팅창과 분리된 새 채팅창(또는 로컬 Ollama 파이썬)에 원본과 초안을 함께 넣어 "원본에 없는 숫자·이름·날짜만 찾아 줘"라고 팩트체크를 맡깁니다.',
        '회의록, 주간보고서, 변경 비교표 초안에서 지어낸 내용이 없는지 빠르게 걸러낼 때',
        '2-4의 [검수] 프롬프트("칭찬과 다시 쓰기는 필요 없어. 틀린 숫자·빠진 조건만 찾아 줘")를 그대로 복사해 쓰세요.',
        '기밀 문서는 반드시 4-5 로컬 AI(`OLLAMA_NO_CLOUD=1`)로 교차 검수하세요.'),
      mkTool('인기 유료 · 근거 추적 AI 구독', 'Claude Pro / Perplexity Pro / ChatGPT Plus', ['확장 후보', '월 구독', '외부 통신'],
        '긴 원문 대조와 웹 출처 검색을 폭넓게 지원합니다. 단, 유료 모델도 환각이 0%는 아니므로 중요한 수치와 규정은 반드시 원문과 대조하세요.',
        '기밀이 없는 공개 리서치와 문서 검토를 매일 반복할 때',
        '항상 "근거가 없으면 확인 불가로 표기" 규칙을 시스템 지침이나 프로젝트 지침에 고정해 두세요.', 'paid')
    ],
    initialState: { rag: true, abstain: true, cite: true, lowTemp: false },
    handlers: {
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('2-6');
      // P1-9 & P1-28: Temperature는 핵심 방어 카운트에서 분리, 임의 % 대신 핵심 방어 충족(N/3) 표시
      var coreMet = (s.rag ? 1 : 0) + (s.abstain ? 1 : 0) + (s.cite ? 1 : 0);
      var col = coreMet === 3 ? 'var(--green)' : (coreMet >= 1 ? 'var(--amber)' : 'var(--red)');
      var simAns = coreMet === 3
        ? '[환각 차단 성공 · 근거 기반 답변]\n- 요청한 메뉴코드 M-999는 첨부된 매장 메뉴표(cafe_menus)에 존재하지 않습니다.\n- 확인 불가: 없는 코드이므로 가격과 규정을 안내할 수 없습니다. [출처: cafe_menus 전체 대조]'
        : (coreMet >= 1
          ? '[부분 방어 · 일부 누락/추정 위험 남음]\n- M-999는 메뉴표에서 확인되지 않으나, 일반 시즌 음료 기준으로 약 6,500~7,500원 수준으로 추정됩니다. (※ 원문 근거·확인 불가·출처 3가지를 모두 켜야 추측을 막는 데 유리합니다!)'
          : '[환각 발생! — 그럴듯한 거짓말 출력]\n- M-999(스페셜 바닐라 크림 라떼)의 공식 가격은 7,500원이며, 카페 표준 규정 제14조(가짜 번호)에 따라 판매 중입니다!\n(※ 실제로는 존재하지 않는 메뉴코드와 가격·규정을 유창하게 지어냄!)');
      return (
        wiki.renderJumpBar('비교 & 오해') +
        wiki.renderHeroSection(
          u,
          'AI 환각(Hallucination)은 버그가 아니라<br/>"모르는 질문에도 그럴듯한 단어를 이어 붙이는" LLM의 구조적 특성입니다.',
          '없는 메뉴코드(`M-999`)나 가짜 규정 번호를 물어도 AI는 당당하게 가격과 조항을 지어낼 수 있습니다. 환각을 줄이는 핵심 3대 방어선과 Temperature에 대한 흔한 오해를 정리합니다.',
          [
            { k: '핵심 3대 방어선', v: '① <strong>원문 근거 첨부(RAG)</strong> ② <strong>"없으면 확인 불가" 규칙</strong> ③ <strong>출처(파일명·쪽수) 강제</strong>는 환각을 줄이는 데 큰 도움이 됩니다. 중요한 수치는 반드시 원문과 대조하세요.' },
            { k: 'Temperature 오해 바로잡기 (P1-9)', v: 'Temperature를 0.1로 낮추면 답변의 <strong>일관성</strong>만 높아질 뿐 사실 여부를 확인하지 않습니다. 틀린 지식이라면 낮은 온도에서도 똑같이 틀리게 답합니다.' },
            { k: '저작권 · 생성물 외부 배포 확인', v: '남의 문서를 AI에 넣을 때와 AI가 만든 글·이미지를 회사 이름으로 내보낼 때는 <strong>사실 오류 · 저작권 · 약관 위반</strong> 여부를 반드시 사람이 확인하세요.' }
          ],
          ['환각', 'RAG', 'LLM', '프롬프트']
        ) +
        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">환각(지어낸 답)을 막는 4단계 검증 구조</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">원문 근거를 주고, 모르면 거절하게 하고, 출처를 달아 사람이 대조하는 흐름입니다.</span><span class="hint-pill">각 단계를 클릭하면 설명 팝업이 열립니다</span></div>' +
            '<svg class="diag-svg" viewBox="0 0 1000 310">' +
              '<path class="flow-line" d="M 224 148 L 274 148" stroke="var(--red)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 472 148 L 522 148" stroke="var(--blue)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 722 148 L 772 148" stroke="var(--green)" stroke-width="2.5"/>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-6\',0)">' +
                '<rect x="24" y="56" width="198" height="184" rx="20" fill="var(--card)" stroke="var(--red)" stroke-width="1.8"/>' +
                '<rect x="44" y="84" width="158" height="48" rx="10" fill="var(--red-soft)"/>' +
                '<text x="123" y="105" text-anchor="middle" font-size="12" font-weight="700" fill="var(--red)">없는 코드 M-999 질문</text>' +
                '<text x="123" y="124" text-anchor="middle" font-size="11" fill="var(--text-2)">7,500원·가짜 규정 지어냄</text>' +
                '<text x="123" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">원인 · 확률 작문</text>' +
                '<text x="123" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">임기응변 면접 지원자</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-6\',1)">' +
                '<rect x="278" y="56" width="192" height="184" rx="20" fill="var(--card)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<rect x="298" y="84" width="152" height="48" rx="10" fill="var(--blue-soft)"/>' +
                '<text x="374" y="112" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--blue)">원문 문서 · RAG 첨부</text>' +
                '<text x="374" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">1. 근거 제공</text>' +
                '<text x="374" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">암기 대신 오픈북</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-6\',2)">' +
                '<rect x="526" y="56" width="194" height="184" rx="20" fill="var(--card)" stroke="var(--amber)" stroke-width="1.8"/>' +
                '<rect x="546" y="84" width="154" height="48" rx="10" fill="var(--amber-soft)"/>' +
                '<text x="623" y="105" text-anchor="middle" font-size="12" font-weight="700" fill="var(--amber)">없으면 확인 불가</text>' +
                '<text x="623" y="124" text-anchor="middle" font-size="11" fill="var(--text-2)">+ 파일명·쪽수 출처</text>' +
                '<text x="623" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">2. 규칙 · 출처 강제</text>' +
                '<text x="623" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">추측 금지 안전장치</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-6\',3)">' +
                '<rect x="776" y="56" width="200" height="184" rx="20" fill="var(--card)" stroke="var(--green)" stroke-width="1.8"/>' +
                '<rect x="798" y="84" width="156" height="48" rx="10" fill="var(--green-soft)"/>' +
                '<text x="876" y="105" text-anchor="middle" font-size="12" font-weight="700" fill="var(--green)">원문 대조 · 저작권 확인</text>' +
                '<text x="876" y="124" text-anchor="middle" font-size="11" fill="var(--text-2)">중요 수치 직접 검산</text>' +
                '<text x="876" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--green)">3. 사람 최종 검증</text>' +
                '<text x="876" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">외부 배포 전 확인</text>' +
              '</g>' +
            '</svg>' +
          '</div>' +
        '</section>' +
        '<section id="sec-compare" class="section-block">' +
          '<div class="eyebrow">COMPARE &amp; Q&amp;A</div>' +
          '<h2 class="sec-title">효과적인 환각 방어책 vs 흔한 오해 비교</h2>' +
          '<div class="two-col">' +
            '<div class="card-panel">' +
              '<table class="cmp-table">' +
                '<thead><tr><th>수단</th><th>환각 감소 효과</th><th>한계 · 주의점</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>원문 첨부 · RAG</td><td>매우 큼 (실제 근거 문서 기반 답변)</td><td>구버전 문서가 섞이면 틀린 근거를 인용</td></tr>' +
                  '<tr><td>확인 불가 · 출처 강제</td><td>큼 (모르는 내용을 미정으로 분리)</td><td>가끔 출처 번호를 잘못 달 수 있어 클릭 대조 필수</td></tr>' +
                  '<tr><td>Temperature 낮추기</td><td><strong>사실 검증 기능 없음</strong> (일관성만 조절)</td><td>틀린 지식이면 낮은 온도에서도 똑같이 틀리게 답함</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. 최신 유료 AI를 쓰면 환각이 거의 사라지나요?</div><div class="qa-a"><strong>아닙니다!</strong> 최신 모델도 빈도가 줄어들 뿐, 내부 규정·없는 코드·복잡한 수치에서는 여전히 그럴듯하게 지어낼 수 있습니다. 중요한 숫자·법규·계약 문구는 반드시 원문과 대조하세요.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. AI가 써 준 글이나 이미지를 그대로 회사 홍보물에 써도 되나요?</div><div class="qa-a"><strong>배포 전 확인이 필수입니다!</strong> 사실 오류(환각)는 물론, 입력한 타인 문서의 저작권이나 생성 이미지의 상표·저작권 침해 가능성을 사람이 최종 검토한 뒤 회사 이름으로 내보내야 합니다.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +
        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB · 교육용 시뮬레이션 (연습용 가상 질문)</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">실제 메뉴표에 없는 코드 <code>M-999</code>의 가격을 물었을 때, 핵심 방어 스위치 3개와 Temperature(일관성 옵션)에 따라 AI 응답이 어떻게 달라지는지 확인해 보세요.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>환각 방어 장치 스위치</span><span style="color:' + col + ';">핵심 방어 ' + coreMet + ' / 3</span></div>' +
              '<div class="lab-body">' +
                '<label class="ios-toggle-row"><span><strong>1. 원문 메뉴표 첨부 / RAG</strong> · 실제 자료 제공</span><input type="checkbox" class="ios-switch" ' + (s.rag ? 'checked' : '') + ' onchange="wikiAct(\'2-6\',\'toggle\',\'rag\')" /></label>' +
                '<label class="ios-toggle-row"><span><strong>2. "없으면 확인 불가" 규칙</strong> · 추측 금지 지시</span><input type="checkbox" class="ios-switch" ' + (s.abstain ? 'checked' : '') + ' onchange="wikiAct(\'2-6\',\'toggle\',\'abstain\')" /></label>' +
                '<label class="ios-toggle-row"><span><strong>3. 출처 표기 강제</strong> · 파일명·항목 인용</span><input type="checkbox" class="ios-switch" ' + (s.cite ? 'checked' : '') + ' onchange="wikiAct(\'2-6\',\'toggle\',\'cite\')" /></label>' +
                '<label class="ios-toggle-row"><span><strong>(참고) Temperature 0.1 고정</strong> · 일관성만 조절 (사실 검증 X)</span><input type="checkbox" class="ios-switch" ' + (s.lowTemp ? 'checked' : '') + ' onchange="wikiAct(\'2-6\',\'toggle\',\'lowTemp\')" /></label>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>가상 질문: "M-999 가격과 규정 알려 줘"</span><span style="color:' + col + ';">' + (coreMet === 3 ? 'DEFENDED' : 'HALLUCINATION RISK') + '</span></div>' +
              '<div class="lab-body">' +
                '<pre class="code-pre" style="color:' + (coreMet === 3 ? '#30D158' : (coreMet >= 1 ? '#FF9F0A' : '#FF453A')) + ';">' + wiki.esc(simAns) + '</pre>' +
                '<div class="tip-box"><strong>포인트:</strong> 4번(Temperature)만 켜고 1~3번을 모두 꺼 보세요. Temperature만으로는 없는 메뉴 <code>M-999</code>의 환각을 막지 못한다는 점이 핵심입니다!</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +
        '<section id="sec-tools" class="section-block">' +
          '<div class="eyebrow">TOOLKIT &amp; SUMMARY</div>' +
          '<h2 class="sec-title">상황별 추천 도구 (완전 무료 · 무료 시작 · 유료) &amp; 핵심 요약</h2>' +
          '<div class="tools-grid">' +
            wiki.renderToolDirectory('2-6') +
            '<div class="card-panel">' +
              '<div class="panel-heading"><span>오늘 기억할 3줄 핵심</span></div>' +
              '<ul class="sum-list">' +
                '<li><span class="sum-num">1</span><span><strong>환각</strong>은 LLM이 모르는 질문에도 그럴듯한 단어로 빈칸을 채우려다 생기는 구조적 현상입니다.</span></li>' +
                '<li><span class="sum-num">2</span><span><strong>원문 첨부(RAG) + 확인 불가 규칙 + 출처 강제</strong>는 환각을 줄이는 데 도움이 됩니다. 중요한 수치는 원문과 대조하세요.</span></li>' +
                '<li><span class="sum-num">3</span><span>Temperature는 일관성만 조절하며, 남의 문서 입력과 AI 생성물 외부 배포 시 <strong>저작권과 사실 여부</strong>를 반드시 확인하세요.</span></li>' +
              '</ul>' +
              renderRefs([
                { name: 'OpenAI: Why Language Models Hallucinate', url: 'https://openai.com/research/' },
                { name: 'Anthropic: Reduce Hallucinations 가이드', url: 'https://docs.anthropic.com/en/docs/test-and-evaluate/strengthen-guardrails/reduce-hallucinations' }
              ], wiki) +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 2-5: VLM과 이미지·도면 이해 원리 (E-11 카페 메뉴판·거래명세서·상자·화면 캡처, P1-1 최신 로컬 비전 모델 안내)
  // ===========================================================================
  var INPUTS_2_5 = {
    menu: {
      label: '① 가격이 바뀐 메뉴판 그림',
      prompt: '변경 전/후 메뉴판 그림 2장에서 달라진 메뉴명·가격·표기만 [메뉴코드 | 변경 전 | 변경 후 | 확인 필요] 표로 정리해 줘. 글자가 작거나 흐린 부분은 추측하지 말고 "육안 확인 필요"로 적어 줘.',
      lowRes: '[저해상도 전체 1장 입력 시 오독 위험]\n- M-204 딸기라떼: 6,500원 → 6,300원 (숫자 8을 3으로 오독!)\n- M-309 치즈케이크: 변동 없음 (옆의 작은 "(ICE)" 표기 누락!)',
      highRes: '[고해상도 구역 확대(Crop) + 원본 대조 시]\n| 메뉴코드 | 변경 전 | 변경 후 | 비고 |\n|---|---|---|---|\n| M-204 딸기라떼 | 6,500원 | 6,800원 | 가격 +300원 (원본 대조 완료) |\n| M-309 치즈케이크 | 7,000원 | 7,000원 (ICE) | 옵션 문구 추가 확인 |\n※ 7-4 그림 비교 실습과 직접 연결됩니다.'
    },
    invoice: {
      label: '② 거래명세서 표 사진',
      prompt: '거래명세서 사진의 표를 마크다운 표로 변환하고, 각 행의 단가 × 수량 = 합계가 맞는지 검산할 수 있게 숫자만 정확히 뽑아 줘. 도장이 겹쳐 안 보이는 숫자는 "육안 확인"으로 표시해.',
      lowRes: '[저해상도 전체 촬영 입력 시]\n- 우유 1L: 단가 2,500원 · 수량 20 · 합계 5,000원 (0 하나 누락!)\n- 도장 겹친 행의 칸이 옆 열로 밀려 합계 불일치 발생',
      highRes: '[정면 고해상도 촬영 + 합계 검산 적용]\n| 품목 | 단가(원) | 수량 | 합계(원) | 검산 |\n|---|---|---|---|---|\n| 원두 1kg | 18,000 | 5 | 90,000 | 일치 |\n| 우유 1L | 2,500 | 20 | 50,000 | 일치 |\n※ 도장 겹친 행은 "육안 확인" 표시 후 원본 영수증과 대조!'
    },
    box: {
      label: '③ 찌그러진 택배 상자 사진',
      prompt: '배송 도착 상자 사진에서 파손 의심 부위(모서리 찌그러짐, 젖음, 테이프 뜯김)를 항목별로 정리하고, 개봉 전 확인할 사항을 알려 줘.',
      lowRes: '[어둡고 멀리 찍은 사진 1장 입력 시]\n"전반적으로 상자 상태가 양호해 보입니다." (뒷면 모서리 젖음·찢어짐 놓침)',
      highRes: '[파손 부위 근접 확대 사진 함께 입력 시]\n- 좌측 하단 모서리 약 5cm 압착 흔적 확인\n- 상단 봉인 테이프 들뜸 관찰 → 내용물 파손 여부 개봉 촬영 및 거래처 확인 권장\n※ VLM은 1차 분류 보조이며 최종 클레임 판정은 담당자 육안 확인 필수!'
    },
    screen: {
      label: '④ 오류 화면 스크린샷 캡처',
      prompt: '이 오류 화면 캡처에서 빨간 에러 메시지와 문제가 난 파일명·줄 번호를 읽어 주고, 가장 먼저 확인할 원인 2가지를 초보자 눈높이로 알려 줘.',
      lowRes: '[모니터 전체를 휴대폰으로 비스듬히 찍은 경우]\n"화면이 흐려 에러 줄 번호를 정확히 읽기 어렵습니다. 텍스트를 복사해 주세요."',
      highRes: '[PC 화면 캡처(Win+Shift+S)로 에러 영역 확대 전달 시]\n- 오류 원문: TypeError: Cannot read properties of null (app.js:42)\n- 원인 1: HTML id 철자와 JS getElementById 철자 불일치 확인\n- 원인 2: 스크립트 실행 순서 점검 (6-5 디버깅 실습 연결!)'
    }
  };

  W.registerUnit('2-5', {
    analogy: {
      tag: '2-5 역할 비유 · 글만 읽던 비서(LLM)에게 "눈(비전 인코더)"과 "그림→언어 통역사(프로젝터)"를 붙여 준 멀티모달 비서',
      text: 'VLM(Vision Language Model)은 이미지를 작은 조각으로 읽는 눈(비전 인코더)과, 그 시각 정보를 언어모델이 이해할 수 있게 번역하는 통역사(프로젝터)를 결합해 사진·표·메뉴판·화면 캡처를 글과 함께 이해합니다.'
    },
    videos: [
      { id: 'xRNPxMXO3tQ', title: '[인공지능 기초] 멀티모달 LLM의 개념과 기술, AI가 변화를 이끄는 방법! (0:30 ~ 5:04)', ch: '한국딥러닝 · 8분' },
      { id: '6QxSsul4bN0', title: 'vision language model 간단히 알아보기 VLM', ch: '코드없는 프로그래밍 · 10분' },
      { id: '-OTe_LA0kXw', title: '언어 모델은 사진을 어떻게 읽을까?｜VLM·LLaVA의 프로젝터', ch: '재밌게배우는코딩 · 11분' }
    ],
    popups: [
      { step: '01 · 눈 (Vision Encoder)', title: '이미지를 격자 조각(Patch)으로 분해', desc: '사진이나 메뉴판 그림을 작은 사각형 조각(패치)으로 나누어 선·모양·색·글자 형태를 숫자 특징으로 뽑아냅니다.', ex: '해상도 주의: 큰 그림 전체를 작게 줄여 넣으면 6,800원의 8이 3처럼 뭉개져 오독하기 쉽습니다!' },
      { step: '02 · 통역사 (Projector)', title: '시각 특징을 언어 토큰 공간으로 번역', desc: '눈(비전 인코더)이 본 숫자 특징을 두뇌(LLM)가 이해하는 토큰 언어로 연결해 주는 다리 역할을 합니다.', ex: '멀티모달 원리: 이 통역사 덕분에 "이 메뉴판 그림(시각)"과 "변경점만 표로 뽑아 줘(언어)"를 한꺼번에 처리합니다.' },
      { step: '03 · 두뇌 (LLM 추론)', title: '그림 내용 + 질문 문맥을 함께 판단', desc: '단순히 글자만 뽑는 OCR과 달리 "이 숫자가 어느 메뉴의 가격인지", "에러 창이 어느 버튼 옆에 떴는지" 위치와 맥락을 함께 이해해 표·요약으로 답합니다.', ex: '주의: 그림이 흐리면 VLM도 LLM 특유의 확률 추측(환각)으로 없는 숫자를 그럴듯하게 지어낼 수 있습니다.' },
      { step: '04 · 실무 정확도 핵심', title: '고해상도 구역 확대(Crop) + 사람 육안 대조', desc: '중요한 가격·치수·도면을 다룰 때는 전체 1장을 통째로 던지지 말고 <strong>핵심 구역만 고해상도로 확대 캡처</strong>해 넘기고, 최종 숫자는 반드시 원본과 눈으로 대조하세요.', ex: '기밀 보안: 실제 회사 도면·성적서는 1급 대외비이므로 외부 클라우드 VLM이 아니라 <strong>로컬 VLM(4-3 표 · 4-5 Ollama/LM Studio)</strong>만 사용하세요!' }
    ],
    tools: [
      mkTool('대표 멀티모달 VLM 체험 (비기밀용)', 'Google Gemini / Claude / ChatGPT (무료 플랜)', ['입문 1순위', '무료 플랜', '외부 통신'],
        '화면 캡처(`Win + Shift + S`), 가상 메뉴판, 거래명세서 연습 이미지를 붙여넣어 바로 표 정리와 에러 설명을 체험할 수 있습니다.',
        '기밀이 없는 오류 화면 캡처 디버깅(6-5)이나 가상 메뉴판 비교를 바로 시험해 볼 때',
        '모니터를 휴대폰으로 찍지 말고 `Win + Shift + S`로 선명하게 구역 캡처해 채팅창에 `Ctrl + V`로 붙여넣으세요.',
        '회사 기밀 도면·거래처 단가표는 절대 외부 클라우드에 올리지 말고 아래 로컬 VLM을 쓰세요.', 'mix'),
      mkTool('내 PC 오프라인 로컬 VLM (기밀 자료용)', 'Ollama / LM Studio + 최신 로컬 비전 모델 (4-3 표 참고)', ['1급 보안', '무료', '윈도우 실행 가능'],
        '외부 AI 서버로 이미지를 보내지 않고 내 PC 그래픽카드에서 표·배치도·도면 확대 캡처를 분석합니다. (2026-12 기준 최신 비전 지원 오픈웨이트 모델은 4-3 표 및 Ollama Library `vision` 배지 참고)',
        '실제 회사 도면·성적서처럼 외부 전송이 금지된 이미지를 로컬에서 비교·요약할 때',
        '4-5에서 `OLLAMA_NO_CLOUD=1`을 설정하고, `vision` 지원 로컬 모델을 받아 확대 구역 이미지로 테스트하세요.',
        '비전 모델은 이미지 토큰을 많이 쓰므로 VRAM 여유(4-2)와 컨텍스트 크기를 넉넉히 잡으세요.'),
      mkTool('PDF 표 구조 보존 로컬 파서', 'Docling (IBM 오픈소스)', ['표 추출 추천', '오픈소스 무료', '윈도우 실행 가능'],
        '디지털·스캔 PDF 안의 복잡한 표를 마크다운으로 변환해 VLM·OCR 오독과 줄 밀림을 줄여 줍니다. (로컬 실행)',
        '사진 한 장이 아니라 수십 쪽짜리 PDF 문서의 표를 한꺼번에 RAG 재료(4-7·7-3)로 바꿀 때',
        '`pip install docling` 설치 후 변환된 마크다운 표의 합계가 맞는지 샘플 2~3쪽을 검산하세요.',
        '단순 대량 글자 추출은 OCR/파서가 빠르고, 그림·레이아웃 맥락 비교는 VLM이 유리합니다.'),
      mkTool('유료 · 고해상도 멀티모달 분석 구독', 'ChatGPT Plus / Claude Pro / Google AI Pro', ['확장 후보', '월 구독', '외부 통신'],
        '기밀이 없는 복잡한 차트, UI 시안, 다중 스크린샷 비교에서 높은 시각 추론 정확도를 제공합니다.',
        '비기밀 웹 UI 개선(6-4)이나 공개 그래프·자료 분석을 높은 품질로 반복할 때',
        '유료 모델이라도 흐린 작은 숫자는 오독할 수 있으므로 "안 보이면 육안 확인 표시" 규칙을 꼭 넣으세요.', 'paid')
    ],
    initialState: { kind: 'menu', crop: true },
    handlers: {
      setKind: function (s, wiki, k) { s.kind = k; wiki.renderMain(); },
      toggleCrop: function (s, wiki) { s.crop = !s.crop; wiki.renderMain(); },
      copyPrompt: function (s, wiki) {
        var cur = INPUTS_2_5[s.kind] || INPUTS_2_5.menu;
        wiki.copyText(cur.prompt, 'VLM 이미지 분석 요청 프롬프트가 복사되었습니다.');
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('2-5');
      var cur = INPUTS_2_5[s.kind] || INPUTS_2_5.menu;
      var outText = s.crop ? cur.highRes : cur.lowRes;
      return (
        wiki.renderJumpBar('비교 & 오해') +
        wiki.renderHeroSection(
          u,
          'VLM은 글자만 읽던 AI에게 "눈과 통역사"를 붙여<br/>사진 · 표 · 메뉴판 · 화면 캡처를 문맥까지 이해하게 만든 모델입니다.',
          '단순 글자 뽑기(OCR)와 달리 VLM은 그림 속 위치 관계와 표의 의미를 함께 파악합니다. 단, 작은 숫자 오독을 막기 위한 "구역 확대 캡처 + 원본 대조" 습관이 필수입니다.',
          [
            { k: 'VLM 작동 구조 3요소', v: '<strong>비전 인코더(눈)</strong>가 이미지를 격자 조각으로 읽고 → <strong>프로젝터(통역사)</strong>가 언어 토큰으로 번역하면 → <strong>LLM(두뇌)</strong>이 질문과 함께 추론합니다.' },
            { k: 'OCR vs VLM 역할 구분', v: '수백 장 스캔 글자 대량 추출은 <strong>OCR·PDF 파서(4-7)</strong>가 빠르고, 병합 표·메뉴판/도면 변경 비교·오류 화면 디버깅은 <strong>VLM</strong>이 유리합니다.' },
            { k: '오독 방지 & 보안 2대 철칙', v: '① 전체 저해상도 1장 대신 <strong>핵심 구역 고해상도 확대(Crop) + 원본 대조</strong> ② 실제 회사 도면은 반드시 <strong>로컬 VLM(4-3 · 4-5)</strong>만 사용!' }
          ],
          ['VLM', 'OCR', 'LLM', '환각']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">이미지가 VLM(비전 언어 모델)을 통과해 표·설명으로 나오는 4단계</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">이미지를 선명하게 확대해 넣을수록 비전 인코더가 작은 숫자를 놓치지 않습니다.</span><span class="hint-pill">각 단계를 클릭하면 설명 팝업이 열립니다</span></div>' +
            '<svg class="diag-svg" viewBox="0 0 1000 310">' +
              '<path class="flow-line" d="M 224 148 L 274 148" stroke="var(--blue)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 472 148 L 522 148" stroke="var(--amber)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 722 148 L 772 148" stroke="var(--green)" stroke-width="2.5"/>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-5\',0)">' +
                '<rect x="24" y="56" width="198" height="184" rx="20" fill="var(--card)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<rect x="48" y="82" width="150" height="52" rx="10" fill="var(--blue-soft)"/>' +
                '<text x="123" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="var(--blue)">Vision Encoder</text>' +
                '<text x="123" y="123" text-anchor="middle" font-size="10.8" font-family="var(--font-mono)" fill="var(--text-2)">이미지 격자(Patch) 분해</text>' +
                '<text x="123" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">1. 눈 (시각 인식)</text>' +
                '<text x="123" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">선 · 글자 · 위치 추출</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-5\',1)">' +
                '<rect x="278" y="56" width="192" height="184" rx="20" fill="var(--card)" stroke="var(--amber)" stroke-width="1.8"/>' +
                '<rect x="298" y="82" width="152" height="52" rx="10" fill="var(--amber-soft)"/>' +
                '<text x="374" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="var(--amber)">Projector</text>' +
                '<text x="374" y="123" text-anchor="middle" font-size="10.8" font-family="var(--font-mono)" fill="var(--text-2)">시각 → 언어 토큰 번역</text>' +
                '<text x="374" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">2. 통역사 (결합)</text>' +
                '<text x="374" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">LLM이 읽는 형태로 변환</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-5\',2)">' +
                '<rect x="526" y="56" width="194" height="184" rx="20" fill="var(--card)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<rect x="546" y="82" width="154" height="52" rx="10" fill="var(--blue-soft)"/>' +
                '<text x="623" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="var(--blue)">LLM 두뇌 추론</text>' +
                '<text x="623" y="123" text-anchor="middle" font-size="10.8" fill="var(--text-2)">시각 정보 + 질문 결합</text>' +
                '<text x="623" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">3. 문맥 비교·정리</text>' +
                '<text x="623" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">변경표 · 원인 초안 생성</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-5\',3)">' +
                '<rect x="776" y="56" width="200" height="184" rx="20" fill="var(--card)" stroke="var(--green)" stroke-width="1.8"/>' +
                '<rect x="798" y="82" width="156" height="52" rx="10" fill="var(--green-soft)"/>' +
                '<text x="876" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="var(--green)">확대 Crop + 육안 대조</text>' +
                '<text x="876" y="123" text-anchor="middle" font-size="10.8" fill="var(--text-2)">작은 숫자 오독 최종 차단</text>' +
                '<text x="876" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--green)">4. 사람 검증 확정</text>' +
                '<text x="876" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">기밀은 로컬 VLM만!</text>' +
              '</g>' +
            '</svg>' +
          '</div>' +
        '</section>' +

        '<section id="sec-compare" class="section-block">' +
          '<div class="eyebrow">COMPARE &amp; Q&amp;A</div>' +
          '<h2 class="sec-title">전통 OCR vs 멀티모달 VLM vs 확대 크롭+VLM 비교</h2>' +
          '<div class="two-col">' +
            '<div class="card-panel">' +
              '<table class="cmp-table">' +
                '<thead><tr><th>방식</th><th>강점</th><th>한계 · 주의점</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>전통 OCR</td><td>영수증·단순 글자 대량 추출에 빠르고 가벼움</td><td>병합 표 구조와 그림 위치 맥락이 풀림</td></tr>' +
                  '<tr><td>VLM (전체 1장)</td><td>사진·캡처·표의 전체 흐름과 의도를 파악</td><td>고해상도 도면·메뉴판의 작은 숫자를 오독·누락 가능</td></tr>' +
                  '<tr><td>확대 Crop + VLM + 대조</td><td>핵심 구역 숫자 오독을 크게 줄이고 표 초안 생성</td><td>기밀 이미지는 로컬 VLM 필수 · 최종 숫자는 육안 대조</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. VLM에 큰 도면이나 메뉴판 전체를 올렸는데 왜 숫자를 틀리게 읽나요?</div><div class="qa-a">VLM은 입력 이미지를 내부적으로 정해진 크기로 축소해 격자로 나누기 때문에, 큰 그림 속 작은 숫자(`8` vs `3`, `0.1` vs `0.4`)가 뭉개집니다. <strong>중요한 표·치수 구역만 `Win + Shift + S`로 크게 확대 캡처</strong>해 넘기고, "안 보이면 육안 확인 표시" 지침을 함께 주세요.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. 회사 도면이나 거래처 견적서 사진을 일반 웹 VLM에 올려도 되나요?</div><div class="qa-a"><strong>절대 안 됩니다!</strong> 이미지 파일도 텍스트와 똑같이 외부 서버로 전송됩니다. 실제 기밀 도면·성적서는 <strong>4-3 표의 최신 로컬 비전 모델</strong>을 Ollama/LM Studio(`OLLAMA_NO_CLOUD=1`)에 올려 내 PC 안에서만 처리하세요.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB · 교육용 시뮬레이션 (연습용 가상 이미지)</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">왼쪽에서 카페·실무 이미지 4종을 고르고 <strong>[고해상도 구역 확대(Crop) 적용]</strong> 스위치를 껐다 켜보세요. 저해상도 전체 입력 시 발생하는 숫자 오독과 확대+검산 적용 결과를 비교할 수 있습니다.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>입력 이미지 선택 &amp; 화질 조건</span><span style="color:var(--blue);">VISION LAB</span></div>' +
              '<div class="lab-body">' +
                '<div class="btn-row">' +
                  Object.keys(INPUTS_2_5).map(function (k) {
                    return '<button type="button" class="opt-btn ' + (s.kind === k ? 'active' : '') + '" onclick="wikiAct(\'2-5\',\'setKind\',\'' + k + '\')">' + wiki.esc(INPUTS_2_5[k].label) + '</button>';
                  }).join('') +
                '</div>' +
                '<label class="ios-toggle-row"><span><strong>고해상도 구역 확대(Crop) + 원본 검산 적용</strong></span><input type="checkbox" class="ios-switch" ' + (s.crop ? 'checked' : '') + ' onchange="wikiAct(\'2-5\',\'toggleCrop\')" /></label>' +
                '<div class="tip-box"><strong>권장 프롬프트:</strong><br/>' + wiki.esc(cur.prompt) + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span style="color:' + (s.crop ? 'var(--green)' : 'var(--red)') + ';">' + (s.crop ? '고해상도 확대 + 검산 결과' : '저해상도 전체 입력 (오독 위험)') + '</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'2-5\',\'copyPrompt\')">프롬프트 복사</button></div>' +
              '<div class="lab-body">' +
                '<pre class="code-pre" style="color:' + (s.crop ? '#30D158' : '#FF9F0A') + ';">' + wiki.esc(outText) + '</pre>' +
                '<div class="tip-box"><strong>실무 습관:</strong> 이미지 분석 결과의 가격·수량·치수는 반드시 원본 그림과 눈으로 대조하고, 기밀 이미지는 로컬 VLM만 사용하세요.</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="card-panel" style="margin-top:24px;padding:20px 22px;border:1px solid var(--border-strong);border-radius:18px;background:var(--card);">' +
            '<div class="eyebrow" style="margin-bottom:6px;">BEYOND IMAGES · 오디오 · 음악 · 영상 립싱크 멀티모달 AI (2026-12 기준)</div>' +
            '<h3 style="font-size:18px;font-weight:700;margin-bottom:8px;">글과 그림을 넘어, 이제 AI는 음악 작곡과 다국어 영상 입 모양(립싱크)까지 다룹니다</h3>' +
            '<div style="overflow-x:auto;">' +
              '<table class="cmp-table" style="font-size:13.2px;">' +
                '<thead><tr><th>영역</th><th>대표 도구 (2026-12 기준)</th><th>할 수 있는 일 · 선택 포인트</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>음악 · BGM 생성</td><td><strong>Google Lyria 4</strong> vs <strong>Suno (v6.x)</strong></td><td><strong>Lyria 4</strong>는 깔끔한 배경음·악기 편곡·구간 수정·API 연동에 강하고, <strong>Suno</strong>는 보컬이 들어간 긴 완곡·가사 구조·스템 분리에 강합니다.</td></tr>' +
                  '<tr><td>다국어 더빙 + 립싱크</td><td><strong>ElevenLabs Dubbing v2.5 + Eleven Lipsync</strong></td><td>영상 속 발표자의 목소리 톤을 유지한 채 다른 언어로 번역·더빙하면서, <strong>말하는 사람의 입 모양까지 번역 언어에 맞게 영상으로 동기화</strong>해 교육·홍보 영상 현지화에 활용됩니다.</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="tip-box" style="margin-top:12px;border-left:3px solid var(--red);">' +
              '<strong>필수 윤리 · 저작권 주의:</strong> ① 타인의 얼굴·목소리를 본인 동의 없이 더빙·립싱크(딥페이크)하는 행위는 법적·윤리적 문제가 크므로 반드시 <strong>출연자 사전 동의</strong>를 받으세요. ② AI 생성 음악·더빙을 상업 영상·회사 채널에 쓰기 전에는 <strong>무료/유료 플랜별 상업 이용 권리와 워터마크 정책</strong>을 공식 약관에서 먼저 확인하세요.' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-tools" class="section-block">' +
          '<div class="eyebrow">TOOLKIT &amp; SUMMARY</div>' +
          '<h2 class="sec-title">상황별 추천 도구 (완전 무료 · 무료 시작 · 유료) &amp; 핵심 요약</h2>' +
          '<div class="tools-grid">' +
            wiki.renderToolDirectory('2-5') +
            '<div class="card-panel">' +
              '<div class="panel-heading"><span>오늘 기억할 3줄 핵심</span></div>' +
              '<ul class="sum-list">' +
                '<li><span class="sum-num">1</span><span><strong>VLM</strong>은 비전 인코더(눈) + 프로젝터(통역사) + LLM(두뇌)을 결합해 사진·표·메뉴판·화면 캡처를 문맥까지 이해합니다.</span></li>' +
                '<li><span class="sum-num">2</span><span>큰 그림 전체를 넣으면 작은 숫자를 오독하기 쉬우므로 <strong>핵심 구역 고해상도 확대(Crop) + 원본 육안 대조</strong>가 필수입니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>실제 회사 기밀 도면은 반드시 <strong>로컬 VLM(4-3 · 4-5)</strong>만 쓰고, 음악·음성 립싱크 멀티모달은 <strong>출연자 동의와 상업 약관</strong>을 확인하세요.</span></li>' +
              '</ul>' +
              renderRefs([
                { name: 'Google Gemini 이미지 이해 공식 문서', url: 'https://ai.google.dev/gemini-api/docs/image-understanding' },
                { name: 'Ollama Vision 모델 공식 안내', url: 'https://docs.ollama.com/capabilities/vision' },
                { name: 'ElevenLabs Lipsync 공식 발표 (2026-12)', url: 'https://elevenlabs.io/blog/eleven-lipsync' }
              ], wiki) +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 2-7: RAG(검색 증강 생성)의 핵심 (E-13 카페 운영안내_v2, P0-4 pre 별표 제거, P1-11 재색인, P1-12 문서 많을 때 유리)
  // ===========================================================================
  var RAG_CASES_2_7 = {
    refund: {
      q: '우리 카페 음료·디저트 환불 기준이 며칠 이내야?',
      chunks: [
        '[운영안내_v2.txt · 항목 1] "환불은 구매 후 7일 이내에 가능하며 반드시 영수증을 지참해야 한다. (※ 구버전 v1의 14일 기준은 폐기됨)"',
        '[운영안내_v2.txt · 항목 2] "개봉하거나 섭취한 음료·디저트는 제품 하자가 없는 경우 단순 변심 환불이 불가하다."'
      ],
      noRag: '일반적으로 카페나 소매점 환불은 7일~14일 이내에 영수증을 지참하면 가능합니다. (※ 우리 매장의 정확한 7일 기준과 v1 폐기 사실을 몰라 모호하게 답함)',
      withRag: '매장 안내문(운영안내_v2.txt · 항목 1~2) 기준, 환불은 구매 후 7일 이내 영수증 지참 시 가능합니다.\n단, 제품 하자가 없는 단순 변심 개봉·섭취 상품은 환불이 불가합니다.'
    },
    leave: {
      q: '매장 직원 휴가(연차) 신청 기한과 필수 절차는?',
      chunks: [
        '[운영안내_v2.txt · 항목 5] "정규 휴가 및 교대 근무 변경은 근무표 확정을 위해 사용 예정일 최소 7일 전까지 매니저에게 신청해야 한다."',
        '[운영안내_v2.txt · 항목 6] "긴급 병가·경조사는 당일 오픈 2시간 전까지 유선 연락 후 증빙 서류를 제출한다."'
      ],
      noRag: '보통 아르바이트나 매장 직원은 3~5일 전에 점장에게 미리 말하면 됩니다. (※ 우리 매장의 7일 전 기한·당일 2시간 전 규정 누락)',
      withRag: '운영안내_v2.txt(항목 5~6)에 따라 정규 휴가는 사용 예정일 최소 7일 전까지 매니저에게 신청해야 합니다.\n긴급 병가·경조사는 당일 오픈 2시간 전까지 유선 연락 후 증빙 서류를 제출합니다.'
    },
    kiosk: {
      q: '매장 키오스크에 오류 코드 P-07이 뜨면 어떻게 조치해?',
      chunks: [
        '[운영안내_v2.txt · 항목 9] "키오스크 오류 P-07(영수증 출력 실패) 발생 시, 본사에 전화하기 전에 먼저 전면 커버를 열어 영수증 감열지 용지를 교체한다."',
        '[운영안내_v2.txt · 항목 10] "용지 교체 후에도 P-07이 반복되면 전원을 재부팅하고 고객센터에 장애 로그를 전달한다."'
      ],
      noRag: '키오스크 오류 코드 P-07은 제조사마다 다르므로 고객센터에 먼저 문의해 보세요. (※ 현장 1순위 조치인 영수증 용지 교체 안내 누락)',
      withRag: '운영안내_v2.txt(항목 9~10) 기준 1순위 조치법입니다:\n1) 전면 커버를 열어 영수증 감열지 용지를 먼저 교체합니다.\n2) 교체 후에도 P-07이 반복되면 재부팅 후 고객센터에 장애 로그를 전달합니다.'
    }
  };

  W.registerUnit('2-7', {
    analogy: {
      tag: '2-7 역할 비유 · 시험장에 "우리 매장 안내서(오픈북)"를 펼쳐 보고 답하기',
      text: 'AI가 머릿속 암기력에만 의존해 답하면 매장 규정을 틀리지만, 질문이 들어올 때마다 먼저 문서 창고에서 관련 문단 2~3개만 찾아 AI 책상 위에 펼쳐 주고(Retrieve + Augment) 답하게(Generate) 만드는 기술이 RAG입니다.'
    },
    videos: [
      { id: 'iI1k9-VzQMY', title: '임베딩과 RAG, 13분 만에 이해하기 — AI가 내 문서로 답하는 원리 (4:56 ~ 11:54)', ch: '단테 · 13분' },
      { id: 'fv6rdY--_9U', title: 'LLM이 헛소리 못하게 도와주는 RAG 기술이란? (1분 핵심)', ch: 'Allganize · 1분' },
      { id: 'NbrN-NwKvuc', title: '초보자들을 위한 RAG 개념 마스터클래스', ch: '샘 호트만 · 25분' }
    ],
    popups: [
      { step: '준비 단계 · 문서 쪼개기', title: '청킹 (Chunking) & 색인 저장 (수정 시 재색인 필요!)', desc: '긴 매뉴얼을 500~1,000자 단위 문단 조각(청크)으로 잘라 검색 DB에 색인합니다. <strong>원본 파일을 수정·교체했을 때는 기존 조각을 지우고 다시 색인(증분 업데이트)해야 반영</strong>됩니다(7-3 연결).', ex: '오픈북 비유: 규정집에 주제별 인덱스 포스트잇을 붙여두는 작업이며, 책이 개정되면 인덱스도 새로 붙여야 합니다.' },
      { step: 'R · 검색 (Retrieval)', title: '관련 문단 Top-K 찾아오기', desc: '사용자 질문이 들어오면 전체 문서 중 질문과 가장 관련 높은 문단 조각 3~5개만 빠르게 꺼내옵니다.', ex: '오픈북 비유: "P-07 오류"를 보고 목차와 인덱스를 뒤져 딱 정답이 적힌 9번 항목만 펼쳐 내는 단계입니다.' },
      { step: 'A · 증강 (Augmentation)', title: '질문 + 찾은 근거 합치기', desc: '사용자의 원래 질문에 방금 찾은 안내문 문단들을 첨부해 "이 참고 자료를 바탕으로 답해라"는 프롬프트를 조립합니다.', ex: '오픈북 비유: 질문지 옆에 방금 펼친 운영안내_v2 페이지를 딱 붙여 AI 책상 위에 올려놓습니다.' },
      { step: 'G · 생성 (Generation)', title: '출처가 달린 근거 답변 출력', desc: 'LLM이 펼쳐진 근거 문단을 읽고 깔끔하게 정리하며, 어느 파일 몇 번째 항목에서 찾았는지 출처까지 함께 적어줍니다.', ex: '언제 쓰나: 문서가 몇 개뿐이면 채팅 파일 첨부로 충분하고, 문서가 많거나 자주 바뀔 때 RAG가 유리합니다.' }
    ],
    tools: [
      mkTool('가장 쉬운 개인 RAG (비기밀용)', 'Google NotebookLM', ['입문 1순위', '무료 플랜(한도 있음)', '외부 통신'],
        'PDF·텍스트 파일을 올리면 출처 번호가 달린 개인 RAG 비서를 간편하게 만들어 체험할 수 있습니다. (무료 플랜으로 시작 가능 · 노트북/소스 수 한도 존재)',
        '기밀이 없는 개인 학습 자료나 7-3 쉬운 카페 연습 파일(운영안내 v1/v2)로 RAG를 바로 체험할 때',
        'notebooklm.google.com에 연습 문서를 올려 질문하고 답변 끝 출처 번호를 클릭해 보세요.',
        '사내 기밀 문서는 외부 클라우드에 올리지 말고 아래 로컬 RAG 도구를 사용하세요.', 'mix'),
      mkTool('내 PC 원클릭 로컬 RAG 앱', 'AnythingLLM (데스크톱)', ['보안 1순위', '오픈소스 무료', '윈도우 실행 가능'],
        '로컬 AI(Ollama, `OLLAMA_NO_CLOUD=1`)와 내 문서 검색(내장 LanceDB)을 윈도우 앱 하나로 연결해 외부 전송 없이 RAG를 돌립니다.',
        '실제 업무 매뉴얼이나 기밀 문서를 내 PC 안에서 안전하게 검색·요약하고 싶을 때',
        'LLM과 임베딩을 Ollama로 지정하고 문서를 올려 Save and Embed → Chat Mode를 Query로 설정하세요.',
        '문서를 수정하거나 교체했을 때는 기존 문서를 지우고 새 파일을 다시 임베딩(재색인)해야 반영됩니다.'),
      mkTool('팀 공용 사내 RAG 웹 포털', 'Open WebUI (Knowledge) / Dify', ['부서 확장', '오픈소스 무료', '도커'],
        'Docker로 사내 서버에 띄워 부서원 여러 명이 함께 문서를 검색하고, Dify에서는 검색 점수 테스트와 청킹 튜닝까지 화면에서 할 수 있습니다.',
        '개인 PC 실험을 넘어 팀 공용 사내 매뉴얼 검색 포털을 구축할 때',
        '7-3 단원에서 문서 청소(폐기본 제거) → Docling 파싱 → 실측 채점 4단계 구축법을 자세히 다룹니다.',
        'RAG 오류의 상당수는 모델이 아니라 깨진 PDF 표와 엉성한 청킹에서 생기므로 전처리가 핵심입니다.'),
      mkTool('RAG 전처리 핵심 · 정밀 PDF 파서', 'Docling (IBM) / MarkItDown (MS)', ['필수 전처리', '완전 무료', '윈도우 실행 가능'],
        'PDF·워드·엑셀 속 표와 제목 구조를 깨뜨리지 않고 마크다운으로 변환해 RAG 검색 품질을 높여 줍니다. (로컬 실행)',
        'PDF 표 안의 숫자가 RAG에서 자꾸 누락되거나 엉뚱한 문단이 검색될 때',
        '2-5에서 살펴본 Docling으로 PDF를 `.md`로 먼저 변환한 뒤 RAG에 넣어 차이를 비교해 보세요.',
        '폐기된 구버전(v1)은 폴더에서 먼저 빼고 최신 유효본(v2)만 색인해야 답변 혼선을 막습니다.'),
      mkTool('인기 유료 · 기업 통합 권한 RAG', 'Glean / Notion AI / Azure AI Search', ['인기 유료 TOP', '기업 운영', '외부·전용 클라우드'],
        '여러 협업 앱의 문서와 직원별 열람 권한(ACL)을 유지한 채 사내 통합 RAG 검색을 제공하는 상용 솔루션입니다.',
        '전사 규모에서 권한 통제와 자동 증분 재색인을 관리형으로 운영하고 싶을 때',
        '먼저 소규모 로컬 파일럿(7-3)으로 문서 정비와 실측 정확도를 검증한 뒤 확장하세요.', 'paid')
    ],
    initialState: { qKey: 'refund' },
    handlers: {
      setQ: function (s, wiki, key) { s.qKey = key; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('2-7');
      var cur = RAG_CASES_2_7[s.qKey] || RAG_CASES_2_7.refund;
      return (
        wiki.renderJumpBar('비교 & 오해') +
        wiki.renderHeroSection(
          u,
          'RAG는 AI가 암기력으로 찍지 않고<br/>"최신 참고서를 펼쳐 보고 답하게" 만드는 기술입니다.',
          'Retrieval-Augmented Generation(검색 증강 생성)은 모델을 재학습하지 않고도 내 최신 매뉴얼과 안내문에서 관련 문단만 찾아 출처와 함께 답하게 만드는 오픈북 방식입니다.',
          [
            { k: 'R (검색) · A (증강) · G (생성)', v: '질문과 관련된 문단 2~5개만 먼저 찾아(R), 질문에 근거로 붙인 뒤(A), AI가 출처와 함께 답변을 정리합니다(G).' },
            { k: '파일 첨부 vs RAG 언제 쓰나?', v: '문서가 1~3개뿐이면 채팅 파일 첨부로도 충분합니다. <strong>문서가 수십~수천 개로 많거나 자주 바뀔 때</strong> RAG가 훨씬 유리합니다.' },
            { k: '문서 수정 시 반드시 재색인', v: '원본 파일을 고쳤을 때는 벡터 DB에서 <strong>기존 조각을 지우고 다시 색인(증분 업데이트)</strong>해야 최신 내용이 반영됩니다.' }
          ],
          ['RAG', '임베딩', '벡터', 'LLM', '환각']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">문서가 RAG 파이프라인을 거쳐 근거 답변이 되는 4단계</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">사전 색인(청킹)된 문서 창고에서 관련 문단만 꺼내 LLM에 넘기는 오픈북 구조입니다.</span><span class="hint-pill">각 단계를 클릭하면 설명 팝업이 열립니다</span></div>' +
            '<svg class="diag-svg" viewBox="0 0 1000 310">' +
              '<path class="flow-line" d="M 224 148 L 274 148" stroke="var(--blue)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 472 148 L 522 148" stroke="var(--amber)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 722 148 L 772 148" stroke="var(--green)" stroke-width="2.5"/>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-7\',0)">' +
                '<rect x="24" y="56" width="198" height="184" rx="20" fill="var(--card)" stroke="var(--border-strong)" stroke-width="1.6"/>' +
                '<rect x="44" y="80" width="158" height="16" rx="4" fill="var(--blue-soft)"/>' +
                '<rect x="44" y="102" width="158" height="16" rx="4" fill="var(--card-2)"/>' +
                '<rect x="44" y="124" width="120" height="16" rx="4" fill="var(--card-2)"/>' +
                '<text x="123" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">준비 · 청킹 색인</text>' +
                '<text x="123" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">문서 분할 · 수정 시 재색인</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-7\',1)">' +
                '<rect x="278" y="56" width="192" height="184" rx="20" fill="var(--card)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<rect x="298" y="82" width="152" height="52" rx="10" fill="var(--blue-soft)"/>' +
                '<text x="374" y="105" text-anchor="middle" font-size="12" font-weight="700" fill="var(--blue)">R · 검색 (Top-3)</text>' +
                '<text x="374" y="124" text-anchor="middle" font-size="11" fill="var(--text-2)">관련 안내 구절만 추출</text>' +
                '<text x="374" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">1. 근거 문단 검색</text>' +
                '<text x="374" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">필요한 쪽만 빠르게 찾기</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-7\',2)">' +
                '<rect x="526" y="56" width="194" height="184" rx="20" fill="var(--card)" stroke="var(--amber)" stroke-width="1.8"/>' +
                '<rect x="546" y="80" width="72" height="48" rx="8" fill="var(--blue-soft)"/><text x="582" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="var(--blue)">근거 문단</text>' +
                '<rect x="626" y="80" width="74" height="48" rx="8" fill="var(--amber-soft)"/><text x="663" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="var(--amber)">내 질문</text>' +
                '<text x="623" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">2. A · 프롬프트 결합</text>' +
                '<text x="623" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">책상에 참고서 펼치기</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-7\',3)">' +
                '<rect x="776" y="56" width="200" height="184" rx="20" fill="var(--card)" stroke="var(--green)" stroke-width="1.8"/>' +
                '<rect x="798" y="82" width="156" height="52" rx="10" fill="var(--green-soft)"/>' +
                '<text x="876" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="var(--green)">G · 근거 기반 생성</text>' +
                '<text x="876" y="123" text-anchor="middle" font-size="11" fill="var(--text-2)">[운영안내_v2] 출처 포함</text>' +
                '<text x="876" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--green)">3. 정확한 문서 답변</text>' +
                '<text x="876" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">근거 확인·검증 용이</text>' +
              '</g>' +
            '</svg>' +
          '</div>' +
        '</section>' +

        '<section id="sec-compare" class="section-block">' +
          '<div class="eyebrow">COMPARE &amp; Q&amp;A</div>' +
          '<h2 class="sec-title">일반 LLM vs 단순 파일 첨부 vs RAG 비교</h2>' +
          '<div class="two-col">' +
            '<div class="card-panel">' +
              '<table class="cmp-table">' +
                '<thead><tr><th>방식</th><th>비유</th><th>강점 · 한계</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>일반 LLM</td><td>암기 시험 (책 없이 풀기)</td><td>일반 상식은 빠르나 내부 규정·최신 변경은 모름</td></tr>' +
                  '<tr><td>채팅 파일 첨부</td><td>프린트 1~2장 들고 보기</td><td>문서가 몇 개뿐일 때는 가장 간편하고 충분함</td></tr>' +
                  '<tr><td>RAG 구축</td><td>도서관 오픈북 검색</td><td>문서가 많거나 자주 바뀔 때 유리 · 출처 표시</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. 요즘 100만 토큰 초장문 모델이 나왔는데 무조건 RAG를 만들어야 하나요?</div><div class="qa-a"><strong>문서 수에 따라 다릅니다!</strong> 참고할 파일이 1~3개뿐이면 채팅창에 바로 첨부하는 편이 훨씬 간단합니다. 반대로 <strong>문서가 수십~수천 개로 많거나 자주 바뀌어 비용·속도·중간 누락이 부담될 때</strong> RAG가 유리합니다.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. 문서를 고치면 RAG 답변에 바로 반영되나요?</div><div class="qa-a">원본 파일만 바꿔서는 자동 반영되지 않습니다. 벡터 DB에서 <strong>기존 구버전 조각을 지우고 새 문서를 다시 색인(증분 업데이트)</strong>해야 최신 규정이 정확히 검색됩니다(7-3 연결).</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB · 교육용 시뮬레이션 (연습용 가상 자료)</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">왼쪽에서 카페 운영 질문을 선택해 보세요. RAG가 `운영안내_v2.txt`에서 찾아온 근거 조각(Top-2)과, 일반 LLM vs RAG 결합 답변의 차이를 비교할 수 있습니다.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>매장 질문 선택 &amp; 검색된 근거(R)</span><span style="color:var(--blue);">RETRIEVAL</span></div>' +
              '<div class="lab-body">' +
                '<div class="btn-row">' +
                  '<button type="button" class="opt-btn ' + (s.qKey === 'refund' ? 'active' : '') + '" onclick="wikiAct(\'2-7\',\'setQ\',\'refund\')">환불 기준 (7일)</button>' +
                  '<button type="button" class="opt-btn ' + (s.qKey === 'leave' ? 'active' : '') + '" onclick="wikiAct(\'2-7\',\'setQ\',\'leave\')">휴가 신청 기한</button>' +
                  '<button type="button" class="opt-btn ' + (s.qKey === 'kiosk' ? 'active' : '') + '" onclick="wikiAct(\'2-7\',\'setQ\',\'kiosk\')">키오스크 P-07 오류</button>' +
                '</div>' +
                '<div class="tip-box"><strong>선택한 질문:</strong><br/>' + wiki.esc(cur.q) + '</div>' +
                '<pre class="code-pre">문서 DB에서 검색된 근거 조각 (Top-2):\n\n1) ' + wiki.esc(cur.chunks[0]) + '\n\n2) ' + wiki.esc(cur.chunks[1]) + '</pre>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>일반 LLM vs RAG 답변 비교</span><span style="color:var(--green);">GENERATION</span></div>' +
              '<div class="lab-body">' +
                '<div class="tip-box" style="border-left:3px solid var(--red);"><strong>일반 LLM (RAG 없음 · 일반론 추측):</strong><br/>' + wiki.esc(cur.noRag) + '</div>' +
                '<div class="tip-box" style="border-left:3px solid var(--green);"><strong>RAG 적용 (운영안내_v2 근거 답변):</strong><br/>' + wiki.esc(cur.withRag).replace(/\n/g, '<br/>') + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-tools" class="section-block">' +
          '<div class="eyebrow">TOOLKIT &amp; SUMMARY</div>' +
          '<h2 class="sec-title">상황별 추천 도구 (무료 최우선 · 인기 유료) &amp; 핵심 요약</h2>' +
          '<div class="tools-grid">' +
            wiki.renderToolDirectory('2-7') +
            '<div class="card-panel">' +
              '<div class="panel-heading"><span>오늘 기억할 3줄 핵심</span></div>' +
              '<ul class="sum-list">' +
                '<li><span class="sum-num">1</span><span><strong>RAG</strong>는 문서에서 관련 문단만 찾아 AI 책상에 펼쳐 주고 출처와 함께 답하게 하는 오픈북 기술입니다.</span></li>' +
                '<li><span class="sum-num">2</span><span>문서가 몇 개뿐이면 <strong>파일 첨부</strong>로 충분하고, <strong>문서가 많거나 자주 바뀔 때</strong> RAG가 유리합니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>문서를 수정·교체했을 때는 벡터 DB에서 <strong>기존 조각을 지우고 재색인</strong>해야 최신 내용이 반영됩니다.</span></li>' +
              '</ul>' +
              renderRefs([
                { name: 'AnythingLLM 공식 문서', url: 'https://docs.anythingllm.com/' },
                { name: 'LlamaIndex 공식 RAG 개념', url: 'https://docs.llamaindex.ai/' }
              ], wiki) +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 2-8: 파인튜닝 vs RAG 언제 무엇을? (P1-11 재색인 정정, E-33 일반 예시 통일)
  // ===========================================================================
  function diagnose2_8(s) {
    if (!s.freqChange && !s.needCite && s.customStyle && s.hasData) {
      return {
        pick: '파인튜닝 (Fine-Tuning · LoRA)',
        color: 'var(--amber)',
        cost: '중~고 (GPU 학습 시간 + 정제된 Q&A 데이터셋 필요)',
        reason: '지식이 자주 바뀌지 않고, 고유한 분류 기준·말투·압축된 출력 형식을 소형 로컬 모델에 깊이 체화시켜 빠르고 일관되게 반복 실행하려는 전형적인 파인튜닝 대상입니다.'
      };
    }
    if ((s.freqChange || s.needCite) && s.customStyle && s.hasData) {
      return {
        pick: '하이브리드 (RAG 우선 구축 + 필요 시 경량 파인튜닝)',
        color: 'var(--blue)',
        cost: '높음 (RAG 파이프라인 + 도메인 모델 학습 병행)',
        reason: '최신 규정과 출처는 RAG(참고서)가 담당하고, 고유한 말투·분류 스타일은 파인튜닝(연수)으로 익히는 조합입니다. 실무에서는 반드시 RAG부터 먼저 검증하세요.'
      };
    }
    if (s.freqChange || s.needCite) {
      return {
        pick: 'RAG (검색 증강 생성) + 구조화 프롬프트',
        color: 'var(--green)',
        cost: '낮음~중간 (문서 수정 시 기존 조각 삭제 후 재색인으로 반영)',
        reason: '문서가 자주 바뀌거나 답변에 근거 출처가 필요하다면 파인튜닝은 부적합합니다. 최신 문서를 색인해 찾아 주는 RAG가 유지보수와 출처 검증 면에서 훨씬 유리합니다.'
      };
    }
    return {
      pick: '프롬프트 엔지니어링 · 스킬(SKILL.md)로 먼저 시작',
      color: 'var(--blue)',
      cost: '최저 (별도 학습 비용 없음 · 빠른 수정)',
      reason: '수백~수천 건의 학습 데이터나 검색 서버를 세팅하기 전에, 잘 설계된 프롬프트·Few-Shot 예시·`SKILL.md`만으로도 많은 실무 요구가 해결됩니다.'
    };
  }

  W.registerUnit('2-8', {
    analogy: {
      tag: '2-8 역할 비유 · 자주 바뀌는 지식은 "참고서(RAG)", 말투·판단 감각은 "전문 연수원(파인튜닝)"',
      text: '매장 가격과 규정이 자주 바뀐다면 직원을 매주 연수원에 보내 재교육(파인튜닝)할 수 없듯, 최신 사실은 참고서(RAG)를 찾아보게 하고, 우리 분야 고유의 말투·분류 형식을 몸에 익힐 때만 연수원(파인튜닝)을 보냅니다.'
    },
    videos: [
      { id: 'EaHR2fl7gKs', title: 'AI 학습방법 완벽 정리! 사전학습, 파인튜닝, RAG 차이와 활용법', ch: '투이컨설팅 · 6분' },
      { id: 'vvOuhfgH02E', title: '에이전틱 RAG vs 파인튜닝 vs LLM 위키, 도대체 뭐가 다른가요?', ch: '코딩알려주는누나 · 22분' },
      { id: 'emAupkZDT4c', title: '맞춤형 LLM 구축: 파인튜닝 vs RAG 비교', ch: '해피AI · 7분' }
    ],
    popups: [
      { step: '1단계 · 가장 가벼운 출발', title: '프롬프트 · 스킬 (`SKILL.md`)', desc: '모델을 건드리지 않고 명확한 지시서와 예시 2~3줄만 바꿔 결과를 다듬습니다. 모든 AI 프로젝트의 1차 출발점입니다.', ex: '인재 비유: 신입 직원에게 당장 써먹을 "업무 지시서와 우수 보고서 샘플"을 건네는 단계입니다.' },
      { step: '2단계 · 지식 주입 표준', title: 'RAG (참고서 검색 · 재색인 관리)', desc: '자주 바뀌는 안내문·매뉴얼을 외부 벡터 DB에 두고 필요할 때마다 찾아 답하게 합니다. 출처 표기가 가능하며, 문서 수정·삭제 시 기존 조각을 제거하고 재색인해 반영합니다.', ex: '인재 비유: 책상에 최신 운영 안내서를 비치해 두고 실시간으로 찾아보며 일하게 합니다.' },
      { step: '3단계 · 행동·스타일 체화', title: '파인튜닝 (Fine-Tuning · LoRA)', desc: '수백~수천 쌍의 (질문 → 모범 답안) 데이터로 AI 모델 내부 가중치를 추가 학습시켜, 특정 말투·분류 감각·출력 형식을 몸에 배게 합니다.', ex: '인재 비유: 직원을 전문 연수원에 보내 우리 업종의 판단 감각과 말투를 체화시키는 추가 교육입니다.' },
      { step: '실무 도입 순서', title: '프롬프트 → RAG → 마지막에 파인튜닝', desc: '처음부터 파인튜닝에 뛰어들면 데이터 정제와 GPU 비용에 비해 효과가 낮고 최신 정보 반영도 어렵습니다. 가벼운 단계부터 차례대로 검증하며 올라가야 합니다.', ex: '경영 원칙: 지시서와 참고서로 해결되는 일에 굳이 비싼 장기 연수를 보내지 않는 합리적 순서입니다.' }
    ],
    tools: [
      mkTool('경량 무료 파인튜닝 도구', 'Unsloth (오픈소스)', ['파인튜닝 1순위', '완전 무료', '윈도우·Colab'],
        'GPU 메모리를 아끼면서 오픈웨이트 소형 모델을 QLoRA로 파인튜닝하고 GGUF로 내보내 로컬 Ollama에서 실행할 수 있게 해 줍니다.',
        '무료 Google Colab GPU에서 소형 오픈 모델 파인튜닝 과정을 직접 체험해 보고 싶을 때',
        'unsloth.ai 공식 Colab 노트북에 질문-답변 JSON 예시를 넣어 실행해 보세요.',
        '학습이 끝난 파일은 GGUF로 변환해 4-5 로컬 AI에서 바로 테스트할 수 있습니다.'),
      mkTool('노코드 웹 UI 파인튜닝', 'LLaMA-Factory', ['입문 추천', '오픈소스 무료', '윈도우 실행 가능'],
        '파이썬 학습 코드를 직접 짜지 않고 웹 화면(WebUI)에서 모델 선택, 데이터셋 업로드, LoRA 학습 설정을 마우스로 다룹니다.',
        '웹 화면 클릭만으로 소형 오픈 모델 파인튜닝을 실험해 보고 싶을 때',
        '로컬 GPU PC나 Colab에서 `llamafactory-cli webui`를 띄워 학습 과정을 관찰해 보세요.',
        '파인튜닝 품질은 알고리즘보다 깨끗하게 정제된 (입력 → 모범답안) 데이터 품질이 좌우합니다.'),
      mkTool('RAG 우선 검증 도구', 'AnythingLLM / Dify / NotebookLM', ['1차 권장', '무료', '윈도우 실행 가능'],
        '파인튜닝을 결정하기 전에 프롬프트와 RAG만으로 목표 품질이 나오는지 하루 만에 먼저 검증해 보는 도구입니다.',
        '팀에서 "우리도 AI 파인튜닝 하자"고 제안했을 때 RAG로 먼저 해결되는지 검증할 때',
        '정답 질문 10~20개를 RAG에 먼저 돌려 실측 통과율을 본 뒤 부족한 영역만 다음 단계를 검토하세요.',
        '대부분의 내부 문서 Q&A 프로젝트는 이 단계에서 이미 충분한 결과를 얻어 큰 비용을 아낍니다.'),
      mkTool('인기 유료 · 관리형 파인튜닝 API', 'OpenAI Fine-Tuning / Vertex AI Tuning / Together AI', ['인기 유료 TOP', '종량제', '외부 통신'],
        'GPU 서버를 직접 다루지 않고 JSONL 학습 파일만 올려 맞춤형 경량 모델 API를 생성합니다.',
        '인프라 관리 없이 특정 출력 형식·분류 작업에 특화된 경량 상용 모델이 필요할 때',
        '기밀 데이터 업로드 전 반드시 기업 계약 약관과 데이터 보존 정책을 확인하세요.', 'paid')
    ],
    initialState: { freqChange: true, needCite: true, customStyle: false, hasData: false },
    handlers: {
      toggle: function (s, wiki, key) { s[key] = !s[key]; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('2-8');
      var res = diagnose2_8(s);
      return (
        wiki.renderJumpBar('비교 & 오해') +
        wiki.renderHeroSection(
          u,
          '자주 바뀌는 지식은 "참고서(RAG)",<br/>말투와 전문 판단 감각은 "전문 연수(파인튜닝)"입니다.',
          '사내 AI 도입 시 가장 많이 나오는 질문이 "파인튜닝 vs RAG"입니다. 둘은 목적이 전혀 다른 도구이며, 실무에서는 반드시 가벼운 단계부터 차례대로 검증합니다.',
          [
            { k: 'RAG가 유리한 경우', v: '운영 안내·가격·규정처럼 자주 바뀌는 문서를 검색하고, 답변에 정확한 파일·쪽수 출처를 남겨야 할 때' },
            { k: '파인튜닝이 유리한 경우', v: '고정된 특수 분류 기준, 고유한 보고서 문체·말투를 가벼운 소형 모델에 깊이 체화시켜 빠르게 반복 처리할 때' },
            { k: '실무 도입 순서', v: '① 프롬프트·`SKILL.md` → ② RAG(문서 수정 시 기존 조각 삭제 후 재색인) → ③ 그래도 부족한 스타일·속도만 파인튜닝' }
          ],
          ['파인튜닝', 'RAG', 'LLM', '프롬프트']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">실무 AI 맞춤화 3단계 사다리 (가벼움 → 깊음)</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">왼쪽에서 오른쪽으로 갈수록 비용과 난이도가 올라갑니다. 항상 1단계부터 검증하세요.</span><span class="hint-pill">각 단계를 클릭하면 설명 팝업이 열립니다</span></div>' +
            '<svg class="diag-svg" viewBox="0 0 1000 310">' +
              '<path class="flow-line" d="M 224 148 L 274 148" stroke="var(--blue)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 472 148 L 522 148" stroke="var(--green)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 722 148 L 772 148" stroke="var(--amber)" stroke-width="2.5"/>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-8\',0)">' +
                '<rect x="24" y="56" width="198" height="184" rx="20" fill="var(--card)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<rect x="44" y="84" width="158" height="44" rx="10" fill="var(--blue-soft)"/>' +
                '<text x="123" y="111" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--blue)">가장 가벼운 출발</text>' +
                '<text x="123" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">1. 프롬프트 · 스킬</text>' +
                '<text x="123" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">업무 지시서 전달</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-8\',1)">' +
                '<rect x="278" y="56" width="192" height="184" rx="20" fill="var(--card)" stroke="var(--green)" stroke-width="1.8"/>' +
                '<rect x="298" y="84" width="152" height="44" rx="10" fill="var(--green-soft)"/>' +
                '<text x="374" y="111" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--green)">최신 지식 · 출처 OK</text>' +
                '<text x="374" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">2. RAG (참고서)</text>' +
                '<text x="374" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">문서 Q&amp;A 실무 표준</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-8\',2)">' +
                '<rect x="526" y="56" width="194" height="184" rx="20" fill="var(--card)" stroke="var(--amber)" stroke-width="1.8"/>' +
                '<rect x="546" y="84" width="154" height="44" rx="10" fill="var(--amber-soft)"/>' +
                '<text x="623" y="111" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--amber)">스타일 · 판단 체화</text>' +
                '<text x="623" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">3. 파인튜닝 (연수)</text>' +
                '<text x="623" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">LoRA 추가 가중치 학습</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-8\',3)">' +
                '<rect x="776" y="56" width="200" height="184" rx="20" fill="var(--card)" stroke="var(--border-strong)" stroke-width="1.6"/>' +
                '<rect x="798" y="84" width="156" height="44" rx="10" fill="var(--card-2)"/>' +
                '<text x="876" y="111" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-1)">지식(RAG)+스타일(FT)</text>' +
                '<text x="876" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">4. 단계적 하이브리드</text>' +
                '<text x="876" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">필요할 때만 결합 확장</text>' +
              '</g>' +
            '</svg>' +
          '</div>' +
        '</section>' +

        '<section id="sec-compare" class="section-block">' +
          '<div class="eyebrow">COMPARE &amp; Q&amp;A</div>' +
          '<h2 class="sec-title">RAG vs 파인튜닝 항목별 정면 비교</h2>' +
          '<div class="two-col">' +
            '<div class="card-panel">' +
              '<table class="cmp-table">' +
                '<thead><tr><th>비교 항목</th><th>RAG (참고서 검색)</th><th>파인튜닝 (추가 학습)</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>최신 문서 반영</td><td>기존 조각 삭제 후 재색인(증분 업데이트)으로 반영</td><td>문서가 바뀔 때마다 재학습 필요</td></tr>' +
                  '<tr><td>출처 표기</td><td>원문 파일명·쪽수 제시 가능</td><td>어디서 배웠는지 출처 추적 불가</td></tr>' +
                  '<tr><td>문서 삭제</td><td>벡터 DB에서 해당 문서 조각 삭제·재색인</td><td>모델 가중치에 섞여 특정 내용만 제거 곤란</td></tr>' +
                  '<tr><td>가장 큰 강점</td><td>최신 사실 반영 · 출처 제공 · 환각 억제</td><td>고유 말투 · 특수 분류 감각 · 소형 모델 최적화</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. 파인튜닝을 하면 사내 매뉴얼을 AI가 다 외워서 환각이 없어지나요?</div><div class="qa-a"><strong>오히려 반대인 경우가 많습니다!</strong> 파인튜닝은 새로운 사실을 암기시키기보다 <strong>특정 말투·출력 형식·분류 감각</strong>을 익히는 데 강합니다. 정확한 최신 규정과 수치는 RAG가 훨씬 안전합니다.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. 파인튜닝을 하려면 데이터가 얼마나 필요한가요?</div><div class="qa-a">LoRA 같은 경량 기법으로도 깨끗하게 정제된 <strong>질문-모범답안 쌍 수백~수천 건</strong>이 필요합니다. PDF 몇 권을 그냥 던져 넣는다고 좋은 파인튜닝이 되지 않습니다.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB · 교육용 시뮬레이션</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">추진하려는 AI 과제의 조건에 맞춰 왼쪽 스위치 4개를 눌러보세요. 과투자 없이 가장 알맞은 접근 전략을 비교해 볼 수 있습니다.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>AI 과제 조건 체크</span><span style="color:var(--blue);">DECISION MATRIX</span></div>' +
              '<div class="lab-body">' +
                '<label class="ios-toggle-row"><span><strong>1. 참고 문서·규정이 자주 바뀜</strong> (주·월 단위 개정)</span><input type="checkbox" class="ios-switch" ' + (s.freqChange ? 'checked' : '') + ' onchange="wikiAct(\'2-8\',\'toggle\',\'freqChange\')" /></label>' +
                '<label class="ios-toggle-row"><span><strong>2. 답변에 원문 출처·쪽수 필수</strong> (검증 필요)</span><input type="checkbox" class="ios-switch" ' + (s.needCite ? 'checked' : '') + ' onchange="wikiAct(\'2-8\',\'toggle\',\'needCite\')" /></label>' +
                '<label class="ios-toggle-row"><span><strong>3. 전용 말투·특수 분류 형식</strong> 모델 자체 고정 필요</span><input type="checkbox" class="ios-switch" ' + (s.customStyle ? 'checked' : '') + ' onchange="wikiAct(\'2-8\',\'toggle\',\'customStyle\')" /></label>' +
                '<label class="ios-toggle-row"><span><strong>4. 정제된 모범 Q&amp;A 수백~수천 건 + GPU</strong> 보유</span><input type="checkbox" class="ios-switch" ' + (s.hasData ? 'checked' : '') + ' onchange="wikiAct(\'2-8\',\'toggle\',\'hasData\')" /></label>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>추천 구축 전략 진단</span><span style="color:' + res.color + ';">STRATEGY</span></div>' +
              '<div class="lab-body">' +
                '<div style="padding:16px;border-radius:14px;background:var(--card-2);border-left:4px solid ' + res.color + ';">' +
                  '<div style="font-size:12px;font-weight:700;color:' + res.color + ';margin-bottom:4px;">추천 전략</div>' +
                  '<div style="font-size:18px;font-weight:700;color:var(--text-1);">' + wiki.esc(res.pick) + '</div>' +
                '</div>' +
                '<div class="tip-box"><strong>예상 비용 · 난이도:</strong> ' + wiki.esc(res.cost) + '</div>' +
                '<div class="tip-box"><strong>선택 근거:</strong> ' + wiki.esc(res.reason) + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-tools" class="section-block">' +
          '<div class="eyebrow">TOOLKIT &amp; SUMMARY</div>' +
          '<h2 class="sec-title">상황별 추천 도구 (무료 최우선 · 인기 유료) &amp; 핵심 요약</h2>' +
          '<div class="tools-grid">' +
            wiki.renderToolDirectory('2-8') +
            '<div class="card-panel">' +
              '<div class="panel-heading"><span>오늘 기억할 3줄 핵심</span></div>' +
              '<ul class="sum-list">' +
                '<li><span class="sum-num">1</span><span><strong>RAG</strong>는 최신 지식과 출처 제공(참고서), <strong>파인튜닝</strong>은 말투와 분류 스타일 체화(연수원)가 목적입니다.</span></li>' +
                '<li><span class="sum-num">2</span><span>내부 문서 Q&amp;A 대부분은 파인튜닝 없이 <strong>프롬프트 + RAG</strong>로 더 저렴하고 안전하게 해결됩니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>RAG도 문서가 바뀌면 <strong>기존 조각을 지우고 재색인</strong>해야 최신 내용이 반영됩니다.</span></li>' +
              '</ul>' +
              renderRefs([
                { name: 'Unsloth 공식 문서 (경량 파인튜닝)', url: 'https://docs.unsloth.ai/' },
                { name: 'OpenAI Fine-Tuning 가이드', url: 'https://platform.openai.com/docs/guides/fine-tuning' }
              ], wiki) +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 2-9: 임베딩과 벡터 데이터베이스 (P0-22 방식별 설명 3개 분리, E-14 카페 예시 교체)
  // ===========================================================================
  var VEC_QUERIES_2_9 = {
    bitter: {
      query: '커피가 너무 써요',
      kwNote: '키워드 검색(Ctrl+F): 문서에 "써요"라는 글자가 정확히 일치하지 않아 관련 안내서를 놓쳤습니다(0%).',
      vecNote: '벡터 의미 검색: 글자가 달라도 "커피가 써요 ↔ 추출 시간이 길면 쓴맛이 강해짐"의 뜻이 가까워 1위로 찾아냈습니다!',
      hybNote: '하이브리드 검색: 벡터 의미 점수가 살아 있어 "추출 시간이 길면 쓴맛이 강해짐" 문서를 1위로 정확히 찾아냅니다.',
      docs: [
        { title: '에스프레소 추출 시간이 길면 쓴맛이 강해짐 — 분쇄도 조절 가이드', kw: 0, vec: 94, hyb: 94 },
        { title: '원두 로스팅 강도별 향미·산미 특성 안내', kw: 0, vec: 86, hyb: 86 },
        { title: '매장 메뉴판 M-204 딸기라떼 가격표', kw: 0, vec: 22, hyb: 22 }
      ]
    },
    code: {
      query: 'M-204 가격과 판매 상태',
      kwNote: '키워드 검색(Ctrl+F): 정확한 메뉴코드 "M-204"를 딱 집어 1위로 찾습니다! 코드·품번 검색에 매우 강합니다.',
      vecNote: '벡터 의미 검색 주의: "M-204"와 "M-205"는 뜻이 비슷해 보여 순위가 뒤바뀌거나 헷갈릴 수 있습니다!',
      hybNote: '하이브리드 검색(추천): 키워드 정확도(M-204 일치)와 의미 점수를 합산해 M-204를 압도적 1위로 정확히 구분합니다.',
      docs: [
        { title: 'M-204 딸기라떼 — 6,500원 (계절 한정)', kw: 100, vec: 81, hyb: 98 },
        { title: 'M-205 레몬에이드 — 6,000원 (판매 중)', kw: 25, vec: 83, hyb: 51 },
        { title: '에스프레소 추출 시간과 쓴맛 조절 가이드', kw: 10, vec: 48, hyb: 29 }
      ]
    },
    kiosk: {
      query: '기계가 멈췄어요',
      kwNote: '키워드 검색(Ctrl+F): 문서에는 "키오스크 응답 없음 · P-07"로 적혀 있어 "기계가 멈췄어요"와 글자가 안 맞아 놓쳤습니다.',
      vecNote: '벡터 의미 검색: 구어체 질문("기계가 멈췄어요")과 공식 문서 표현("키오스크 응답 없음")이 같은 뜻임을 알아챕니다!',
      hybNote: '하이브리드 검색: 구어체 질문도 벡터 점수로 살려 내어 키오스크 장애 대응 문서를 1위로 찾아냅니다.',
      docs: [
        { title: '운영안내_v2 — 키오스크 응답 없음 및 P-07 오류 조치법', kw: 0, vec: 92, hyb: 92 },
        { title: '매장 영수증 프린터 용지 교체·재부팅 매뉴얼', kw: 0, vec: 84, hyb: 84 },
        { title: '신메뉴 치즈케이크(M-309) 보관 온도 안내', kw: 0, vec: 12, hyb: 12 }
      ]
    }
  };

  W.registerUnit('2-9', {
    analogy: {
      tag: '2-9 역할 비유 · 뜻이 비슷한 책끼리 같은 서가에 꽂아두는 "의미 지도 도서관"',
      text: '문장의 의미를 숫자 좌표로 바꾸는 번역기가 임베딩(Embedding)이고, 그 좌표를 저장해 "커피가 너무 써요"라고 물어도 같은 구역에 꽂힌 "추출 시간이 길면 쓴맛이 강해짐" 문서를 찾아내는 도서관이 벡터 데이터베이스입니다.'
    },
    videos: [
      { id: 'iI1k9-VzQMY', title: '임베딩과 RAG, 13분 만에 이해하기 — 문장을 숫자 지도로 바꾸는 원리 (1:04 ~ 4:56)', ch: '단테 · 13분' },
      { id: 'RJnX-TZTWbo', title: '5-2. 개념 설명 - VectorDB, 임베딩 쉽게 이해하기', ch: '조코딩 · 10분' }
    ],
    popups: [
      { step: '01 · 문장의 좌표화', title: '임베딩 (Embedding · 의미 좌표 변환)', desc: '임베딩 전용 모델이 문장을 [0.82, -0.14, 0.45, ...] 같은 수백~수천 차원의 숫자 좌표(벡터)로 바꿉니다. 뜻이 비슷할수록 좌표가 가까이 찍힙니다.', ex: '도서관 비유: "커피가 너무 써요"와 "추출 시간이 길면 쓴맛이 강해짐"은 글자는 달라도 같은 주제 서가 좌표를 받습니다.' },
      { step: '02 · 의미 거리 계산', title: '코사인 유사도 (Cosine Similarity)', desc: '질문 좌표와 저장된 문서 좌표 사이의 각도(거리)를 계산해 뜻이 얼마나 가까운지 점수를 매깁니다.', ex: '도서관 비유: 내 질문 좌표에서 걸어서 가장 가까운 서가에 꽂힌 안내문 3장을 집어 오는 원리입니다.' },
      { step: '03 · 초고속 의미 도서관', title: '벡터 데이터베이스 (Vector DB)', desc: '문단 좌표(벡터)와 원본 텍스트를 저장하고, 다차원 공간에서 가장 가까운 이웃을 빠르게 찾아주는 전용 DB입니다.', ex: '도서관 비유: 일반 SQL DB가 메뉴코드로 정확히 찾는 창고라면, 벡터 DB는 "뜻과 상황"으로 찾는 의미 지도 도서관입니다.' },
      { step: '04 · 실무 검색 공식', title: '하이브리드 검색 (키워드 + 벡터)', desc: '벡터 검색은 "뜻"을 잘 찾지만 "M-204" vs "M-205" 같은 1자리 코드 차이에 약할 수 있습니다. 전통 키워드(BM25) + 벡터 검색을 섞어 쓰는 하이브리드가 실무 정석입니다.', ex: '도서관 비유: 코드 정밀 검색(키워드)과 주제 서가 탐색(벡터)을 함께 써서 양쪽 약점을 보완합니다.' }
    ],
    tools: [
      mkTool('PostgreSQL 통합 벡터 DB', 'pgvector (PostgreSQL 확장)', ['실무 1순위', '오픈소스 무료', '윈도우 실행 가능'],
        '1-7에서 배운 관계형 DB(PostgreSQL)에 확장 하나만 켜면 일반 표(SQL)와 AI 벡터 검색을 한 DB에서 함께 처리합니다.',
        '별도 벡터 DB를 따로 관리하기 부담스럽고, 메뉴·주문 표(SQL)와 운영안내 RAG(벡터)를 한 곳에 두고 싶을 때',
        'Supabase 무료 프로젝트나 로컬 PostgreSQL에서 `vector` 확장을 켜면 바로 실습할 수 있습니다.',
        '정확한 SQL 필터(카테고리·날짜)와 의미 벡터 검색을 쿼리 한 줄로 결합할 수 있어 실무 활용도가 높습니다.'),
      mkTool('입문자용 로컬 파일 벡터 DB', 'LanceDB / Chroma', ['입문 추천', '오픈소스 무료', '윈도우 실행 가능'],
        '별도 서버 없이 내 PC 폴더 안에 파일 형태로 저장되어, AnythingLLM이나 파이썬 몇 줄로 가볍게 RAG 검색을 돌립니다.',
        '복잡한 Docker 서버 없이 내 윈도우 PC에서 가볍게 문서 검색을 시작하고 싶을 때',
        'AnythingLLM의 기본 내장 DB가 LanceDB여서 별도 설정 없이 바로 로컬 벡터 검색이 동작합니다.',
        '임베딩 모델을 나중에 바꾸면 기존 문서를 새 모델로 전부 다시 임베딩(재색인)해야 합니다.'),
      mkTool('오픈소스 전용 벡터 DB', 'Qdrant / Milvus', ['고성능 표준', '오픈소스 무료', '도커'],
        '키워드+벡터 하이브리드 검색과 메타데이터 필터링을 빠르게 처리하는 대표 오픈소스 전용 벡터 DB입니다.',
        '문서가 수만 건 이상으로 커져 빠르고 안정적인 전용 벡터 검색 엔진이 필요할 때',
        '3-8에서 배울 Docker로 Qdrant를 띄우면 `127.0.0.1:6333/dashboard`에서 벡터 분포를 시각화해 볼 수 있습니다.',
        '로컬 개인 테스트 시에는 `127.0.0.1` 포트 잠금을 걸어 안전하게 사용하세요.'),
      mkTool('한국어 로컬 임베딩 추천', 'BGE-M3 / nomic-embed-text (Ollama)', ['한국어 추천', '오픈소스 무료', '윈도우 실행 가능'],
        '한국어·영어가 섞인 문서를 정밀한 의미 좌표로 바꿔주는 오픈소스 임베딩 모델입니다. Ollama로 내 PC에서 오프라인 실행됩니다.',
        '기밀 문서를 외부 API로 보내지 않고 한국어 의미 검색 품질을 높이고 싶을 때',
        '터미널에서 `ollama pull bge-m3`를 실행한 뒤 AnythingLLM·Open WebUI 임베딩 설정에서 선택하세요.',
        'BGE-M3는 한국어와 영문 코드가 섞인 운영 매뉴얼 검색에서 안정적인 성능을 보여줍니다.'),
      mkTool('벡터 공간 3D 시각화', 'TensorFlow Embedding Projector', ['원리 시각화', '완전 무료', '웹 실행'],
        '수백 차원의 임베딩 좌표를 3차원 공간에 펼쳐 비슷한 뜻의 단어들이 가까이 뭉쳐 있는 모습을 마우스로 돌려보며 확인합니다.',
        '"글자가 숫자 좌표로 바뀌어 가까이 모인다"는 임베딩 개념을 눈으로 직접 보고 싶을 때',
        'projector.tensorflow.org 오른쪽 검색창에 단어 하나를 치면 가장 가까운 이웃 단어들이 거리순으로 뜹니다.',
        '임베딩이 추상적인 수학이 아니라 실제로 "의미 지도"라는 점을 직관적으로 이해할 수 있습니다.'),
      mkTool('인기 유료 · 관리형 벡터 DB · 임베딩 API', 'Pinecone / OpenAI · Cohere · Upstage Embed', ['인기 유료 TOP', '클라우드', '외부 통신'],
        '서버 관리 없는 클라우드 벡터 DB(Pinecone)와 다국어 상용 임베딩 API를 제공합니다.',
        '전산 운영 인력 없이 대규모 비기밀(또는 승인된) 클라우드 RAG를 빠르게 운영할 때',
        '임베딩 모델을 바꾸면 좌표 체계가 달라지므로 기존 문서를 반드시 전체 재색인해야 합니다.', 'paid')
    ],
    initialState: { qKey: 'bitter', mode: 'hybrid' },
    handlers: {
      setQ: function (s, wiki, key) { s.qKey = key; wiki.renderMain(); },
      setMode: function (s, wiki, m) { s.mode = m; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('2-9');
      var cur = VEC_QUERIES_2_9[s.qKey] || VEC_QUERIES_2_9.bitter;
      var m = s.mode;
      var modeLabel = m === 'kw' ? '전통 키워드 (Ctrl+F)' : (m === 'vec' ? '벡터 의미 검색' : '하이브리드 (키워드+벡터)');
      // P0-22: 현재 선택된 검색 방식에 딱 맞는 설명 문구를 따로 출력!
      var activeNote = m === 'kw' ? cur.kwNote : (m === 'vec' ? cur.vecNote : cur.hybNote);
      var ranked = cur.docs.slice().sort(function (a, b) {
        var va = m === 'kw' ? a.kw : (m === 'vec' ? a.vec : a.hyb);
        var vb = m === 'kw' ? b.kw : (m === 'vec' ? b.vec : b.hyb);
        return vb - va;
      });

      return (
        wiki.renderJumpBar('비교 & 오해') +
        wiki.renderHeroSection(
          u,
          '임베딩은 문장의 뜻을 숫자로 바꾼 "의미 좌표",<br/>벡터 DB는 뜻이 가까운 문서를 찾는 "의미 지도 도서관"입니다.',
          '기존 검색(Ctrl+F)은 글자가 다르면 문서를 놓칩니다. RAG가 "커피가 너무 써요"라는 질문으로 "추출 시간이 길면 쓴맛이 강해짐" 안내문을 찾아내는 비밀이 바로 임베딩과 벡터 DB입니다.',
          [
            { k: '임베딩 (Embedding) = 의미 좌표 변환', v: '글자와 문장을 수백~수천 개 숫자로 이루어진 좌표로 바꿉니다. 글자가 달라도 뜻이 비슷하면 지도 위 아주 가까운 곳에 찍힙니다.' },
            { k: '벡터 DB = 의미 지도 도서관', v: '문단 좌표를 저장해 두고, 질문 좌표와 거리가 가장 가까운 문서 조각을 빠르게 찾아냅니다.' },
            { k: '실무 정석 = 하이브리드 검색', v: '의미로 찾는 벡터 검색 + 정확한 코드(`M-204`, `P-07`)를 잡는 키워드 검색을 합쳐야 양쪽 약점을 모두 보완합니다.' }
          ],
          ['임베딩', '벡터', 'RAG', '로컬']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">문장이 의미 좌표(임베딩)가 되어 벡터 DB에서 검색되는 4단계</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">글자를 숫자로 번역해 공간 거리를 잰 뒤, 가장 가까운 문서 조각을 꺼내는 원리입니다.</span><span class="hint-pill">각 단계를 클릭하면 설명 팝업이 열립니다</span></div>' +
            '<svg class="diag-svg" viewBox="0 0 1000 310">' +
              '<path class="flow-line" d="M 224 148 L 274 148" stroke="var(--blue)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 472 148 L 522 148" stroke="var(--amber)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 722 148 L 772 148" stroke="var(--green)" stroke-width="2.5"/>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-9\',0)">' +
                '<rect x="24" y="56" width="198" height="184" rx="20" fill="var(--card)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<rect x="42" y="80" width="162" height="56" rx="10" fill="#111114"/>' +
                '<text x="123" y="102" text-anchor="middle" font-size="11" fill="#F5F5F7">"커피가 너무 써요"</text>' +
                '<text x="123" y="122" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="#0A84FF">[0.82, -0.14, 0.45...]</text>' +
                '<text x="123" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">1. 임베딩 변환</text>' +
                '<text x="123" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">문장 → 의미 숫자 좌표</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-9\',1)">' +
                '<rect x="278" y="56" width="192" height="184" rx="20" fill="var(--card)" stroke="var(--amber)" stroke-width="1.8"/>' +
                '<circle cx="348" cy="100" r="9" fill="var(--blue)"/><circle cx="378" cy="108" r="9" fill="var(--green)"/>' +
                '<line x1="356" y1="102" x2="370" y2="106" stroke="var(--amber)" stroke-width="2.4"/>' +
                '<circle cx="424" cy="134" r="7" fill="var(--text-3)"/>' +
                '<text x="374" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">2. 의미 거리 계산</text>' +
                '<text x="374" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">코사인 유사도 측정</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-9\',2)">' +
                '<rect x="526" y="56" width="194" height="184" rx="20" fill="var(--card)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<ellipse cx="623" cy="88" rx="42" ry="11" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.6"/>' +
                '<path d="M581 88v42c0 6 19 11 42 11s42-5 42-11v-42" fill="none" stroke="var(--blue)" stroke-width="1.6"/>' +
                '<text x="623" y="118" text-anchor="middle" font-size="10.5" font-weight="700" font-family="var(--font-mono)" fill="var(--blue)">Vector DB</text>' +
                '<text x="623" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">3. 벡터 DB 조회</text>' +
                '<text x="623" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">pgvector · Qdrant</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-9\',3)">' +
                '<rect x="776" y="56" width="200" height="184" rx="20" fill="var(--card)" stroke="var(--green)" stroke-width="1.8"/>' +
                '<rect x="798" y="82" width="156" height="52" rx="10" fill="var(--green-soft)"/>' +
                '<text x="876" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="var(--green)">키워드 + 벡터 결합</text>' +
                '<text x="876" y="123" text-anchor="middle" font-size="11" fill="var(--text-2)">코드·자연어 모두 적중</text>' +
                '<text x="876" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--green)">4. 하이브리드 검색</text>' +
                '<text x="876" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">실무 RAG 정석 방식</text>' +
              '</g>' +
            '</svg>' +
          '</div>' +
        '</section>' +

        '<section id="sec-compare" class="section-block">' +
          '<div class="eyebrow">COMPARE &amp; Q&amp;A</div>' +
          '<h2 class="sec-title">키워드 검색 vs 벡터 검색 vs 하이브리드 검색 비교</h2>' +
          '<div class="two-col">' +
            '<div class="card-panel">' +
              '<table class="cmp-table">' +
                '<thead><tr><th>검색 방식</th><th>찾는 기준</th><th>강점 · 약점</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>키워드 (Ctrl+F)</td><td>글자 철자가 똑같이 일치</td><td>코드(`M-204`, `P-07`) 최강 / 동의어는 못 찾음</td></tr>' +
                  '<tr><td>벡터 (임베딩)</td><td>문장 의미·좌표 거리 유사도</td><td>자연어·구어체 최강 / 1자리 코드 차이에 약함</td></tr>' +
                  '<tr><td>하이브리드</td><td>키워드 점수 + 벡터 점수 합산</td><td>고유 코드와 자연어 질문을 모두 잘 잡는 실무 정석</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. 일반 SQL 데이터베이스(1-7)와 벡터 DB는 무엇이 다른가요?</div><div class="qa-a">SQL DB는 <code>WHERE price &gt;= 6000</code>처럼 <strong>정확히 일치하는 조건</strong>을 찾는 데 최적화되었고, 벡터 DB는 <strong>"이 질문과 뜻이 가장 가까운 문서 3개"</strong>를 찾는 데 특화되었습니다. <code>pgvector</code>로 둘을 한 DB에 합쳐 쓰기도 합니다.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. 임베딩 모델을 나중에 더 좋은 걸로 바꾸면 바로 적용되나요?</div><div class="qa-a"><strong>주의하세요!</strong> 모델마다 좌표 체계가 완전히 다르므로 임베딩 모델을 바꾸면 기존에 저장해 둔 문서를 <strong>처음부터 다시 임베딩(재색인)</strong>해야 합니다.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB · 교육용 시뮬레이션 (연습용 가상 자료)</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">왼쪽에서 질문 유형과 검색 방식을 바꿔보세요. 현재 선택한 검색 방식(키워드 · 벡터 · 하이브리드)에 맞춰 결과 순위와 해설이 함께 바뀝니다. (※ 점수는 원리 설명용 가상 수치)</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>검색어 &amp; 엔진 선택</span><span style="color:var(--blue);">SEARCH SIM</span></div>' +
              '<div class="lab-body">' +
                '<div>' +
                  '<div class="field-lbl">1. 카페 검색 질문 선택</div>' +
                  '<div class="btn-row">' +
                    '<button type="button" class="opt-btn ' + (s.qKey === 'bitter' ? 'active' : '') + '" onclick="wikiAct(\'2-9\',\'setQ\',\'bitter\')">"커피가 너무 써요" (동의어)</button>' +
                    '<button type="button" class="opt-btn ' + (s.qKey === 'code' ? 'active' : '') + '" onclick="wikiAct(\'2-9\',\'setQ\',\'code\')">"M-204 가격" (고유 코드)</button>' +
                    '<button type="button" class="opt-btn ' + (s.qKey === 'kiosk' ? 'active' : '') + '" onclick="wikiAct(\'2-9\',\'setQ\',\'kiosk\')">"기계가 멈췄어요" (구어체)</button>' +
                  '</div>' +
                '</div>' +
                '<div>' +
                  '<div class="field-lbl">2. 검색 방식 전환</div>' +
                  '<div class="btn-row">' +
                    '<button type="button" class="opt-btn ' + (m === 'kw' ? 'active' : '') + '" onclick="wikiAct(\'2-9\',\'setMode\',\'kw\')">키워드만 (Ctrl+F)</button>' +
                    '<button type="button" class="opt-btn ' + (m === 'vec' ? 'active' : '') + '" onclick="wikiAct(\'2-9\',\'setMode\',\'vec\')">벡터 검색만</button>' +
                    '<button type="button" class="opt-btn ' + (m === 'hybrid' ? 'active' : '') + '" onclick="wikiAct(\'2-9\',\'setMode\',\'hybrid\')">하이브리드 (추천)</button>' +
                  '</div>' +
                '</div>' +
                '<div class="tip-box"><strong>선택한 방식 해설:</strong> ' + wiki.esc(activeNote) + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>유사도 순위 (가상 예시)</span><span style="color:var(--green);">' + wiki.esc(modeLabel) + '</span></div>' +
              '<div class="lab-body">' +
                '<div style="font-size:13px;color:var(--text-2);">입력 질문: <strong style="color:var(--text-1);">"' + wiki.esc(cur.query) + '"</strong></div>' +
                '<div style="display:flex;flex-direction:column;gap:12px;">' +
                  ranked.map(function (d, idx) {
                    var score = m === 'kw' ? d.kw : (m === 'vec' ? d.vec : d.hyb);
                    var col = score >= 80 ? 'var(--green)' : (score >= 40 ? 'var(--amber)' : 'var(--red)');
                    return '<div>' +
                      '<div style="display:flex;justify-content:space-between;gap:8px;font-size:13px;margin-bottom:4px;"><span>' + (idx + 1) + '위. ' + wiki.esc(d.title) + '</span><strong style="color:' + col + ';flex-shrink:0;">' + score + '점</strong></div>' +
                      '<div style="height:8px;border-radius:99px;background:var(--card-2);overflow:hidden;"><div style="height:100%;width:' + Math.max(2, score) + '%;background:' + col + ';border-radius:99px;transition:width 0.2s;"></div></div>' +
                    '</div>';
                  }).join('') +
                '</div>' +
                '<div class="tip-box"><strong>비교 포인트:</strong> [M-204 가격] 질문에서 "벡터 검색만"과 "하이브리드"를 번갈아 눌러보면 왜 하이브리드가 필요한지 한눈에 보입니다!</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-tools" class="section-block">' +
          '<div class="eyebrow">TOOLKIT &amp; SUMMARY</div>' +
          '<h2 class="sec-title">상황별 추천 도구 (무료 최우선 · 인기 유료) &amp; 핵심 요약</h2>' +
          '<div class="tools-grid">' +
            wiki.renderToolDirectory('2-9') +
            '<div class="card-panel">' +
              '<div class="panel-heading"><span>오늘 기억할 3줄 핵심</span></div>' +
              '<ul class="sum-list">' +
                '<li><span class="sum-num">1</span><span><strong>임베딩</strong>은 문장의 의미를 숫자 좌표로 바꿔 표현이 달라도 뜻이 가까운 문서를 묶어 줍니다.</span></li>' +
                '<li><span class="sum-num">2</span><span><strong>벡터 DB</strong>는 이 좌표를 저장해 의미가 가장 가까운 문단을 빠르게 찾아냅니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>고유 코드(`M-204`, `P-07`)와 자연어 질문을 모두 놓치지 않으려면 <strong>하이브리드 검색</strong>이 정석입니다.</span></li>' +
              '</ul>' +
              renderRefs([
                { name: 'pgvector 공식 저장소', url: 'https://github.com/pgvector/pgvector' },
                { name: 'Qdrant 공식 문서', url: 'https://qdrant.tech/documentation/' }
              ], wiki) +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });
})(window.WIKI);