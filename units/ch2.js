/**
 * 나만의 IT·AI 백과사전 — CHAPTER 02 모듈 (units/ch2.js)
 * 포함 단원: 2-1 ~ 2-5 풀버전 (이어서 2-6 ~ 2-9 추가 예정)
 * 고정 엔진(index.html)의 window.WIKI.registerUnit API에 자동 등록됩니다.
 */
(function (W) {
  'use strict';
  if (!W || typeof W.registerUnit !== 'function') return;

  function mkTool(cat, name, badges, desc, when, start, tip, tier) {
    return { cat: cat, name: name, badges: badges, desc: desc, when: when, start: start, tip: tip, tier: tier || 'free' };
  }

  // ===========================================================================
  // UNIT 2-1: 인공지능·머신러닝·딥러닝 차이
  // ===========================================================================
  var TASKS_2_1 = {
    rule: {
      label: '온도 120℃ 초과 시 알람',
      best: '규칙 기반 프로그램 (if문 · 전통 코딩)',
      layer: '인공지능 이전 · 단순 자동화',
      color: 'var(--text-1)',
      reason: '기준 숫자(120℃)가 이미 100% 명확하므로 AI를 학습시킬 필요가 없습니다. 파이썬이나 엑셀 if문 한 줄이 가장 싸고 정확하며 오차 0%입니다.',
      code: '# AI가 필요 없는 명확한 공식\nif current_temp > 120:\n    trigger_alarm("EPDM 내열 한계 초과")'
    },
    ml: {
      label: '과거 데이터로 공정 불량률 예측',
      best: '머신러닝 (XGBoost · 회귀 · 트리 모델)',
      layer: '머신러닝 (표 데이터 특화)',
      color: 'var(--amber)',
      reason: '온도·압력·배합비·습도 같은 엑셀 표(정형 데이터)에서 숨은 패턴을 찾아 수치를 예측할 때는 무거운 딥러닝보다 머신러닝이 더 빠르고 정확합니다.',
      code: '# 표 데이터(엑셀/CSV) 기반 불량 예측\nfeatures = ["temp", "pressure", "cure_time", "humidity"]\npred_defect_rate = xgboost_model.predict(today_row)'
    },
    dl: {
      label: '고무 부품 표면 미세 크랙 사진 판별',
      best: '딥러닝 (CNN · 비전 신경망)',
      layer: '딥러닝 (이미지·소리·영상 특화)',
      color: 'var(--blue)',
      reason: '미세 균열 모양을 사람이 일일이 숫자로 규칙화할 수 없으므로, 수천 장의 양품/불량 사진을 신경망에 스스로 특징을 익히게 하는 딥러닝이 정답입니다.',
      code: '# 비전 딥러닝 검사 파이프라인\nscore = vision_cnn.inspect("part_surface_042.jpg")\nresult = "불량(크랙 의심)" if score > 0.85 else "양품"'
    },
    genai: {
      label: '시험 결과표 읽고 주간보고서 초안 작성',
      best: '생성형 AI · LLM (딥러닝의 최신 진화)',
      layer: '딥러닝 → 생성형 AI (LLM)',
      color: 'var(--green)',
      reason: '분류나 수치 예측을 넘어 문맥을 이해하고 사람처럼 새로운 문장·요약·코드를 만들어 내야 하므로 트랜스포머 기반 LLM(생성형 AI)이 가장 적합합니다.',
      code: '# 생성형 AI(LLM)에게 요약·초안 요청\nprompt = "첨부 시험표에서 이상치 2건을 뽑아 주간보고서 3줄 초안을 써줘."\ndraft = llm.generate(prompt)'
    }
  };

  W.registerUnit('2-1', {
    analogy: {
      tag: '2-1 역할 비유 · 러시아 마트료시카 인형 (큰 우산 속 단계별 진화)',
      text: '가장 큰 인형이 인공지능(AI), 그 안에 데이터를 스스로 공부하는 머신러닝(ML), 그 안에 사람 뇌처럼 깊은 신경망을 쓰는 딥러닝(DL), 가장 핵심에 글을 창작하는 생성형 AI(LLM)가 겹겹이 들어 있습니다.'
    },
    videos: [
      { id: 'jPs3n9Vou9c', title: "이 영상 하나면 '인공지능', '머신러닝', '딥러닝' 이해가 됩니다 | 서울대 AI박사 6분 정리", ch: '메타코드M · 6분' },
      { id: 'NbLVcMmxSw0', title: '딥러닝?? 머신러닝?? 대체 뭐가 다른거야? 차이점 한 번에 알기', ch: '국가과학기술연구회(NST) · 5분' },
      { id: 'WeHFmpDN_ks', title: '[딥러닝, 머신러닝, 인공지능] 이 영상 하나로 끝내드립니다', ch: '메타코드M · 23분' }
    ],
    popups: [
      { step: '가장 큰 우산 · AI', title: '인공지능 (Artificial Intelligence)', desc: '기계가 사람처럼 판단·추론·대화하게 만드는 모든 기술을 통칭하는 가장 넓은 개념입니다. 예전 규칙 기반 체스 프로그램부터 최신 ChatGPT까지 모두 포함됩니다.', ex: '마트료시카 비유: 겉에서 전체를 감싸고 있는 가장 큰 인형입니다.' },
      { step: '2번째 층 · ML', title: '머신러닝 (Machine Learning)', desc: '사람이 규칙(if문)을 일일이 짜지 않고, 과거 데이터 수천~수만 건을 먹여 기계가 스스로 판단 공식을 찾게 만드는 기술입니다.', ex: '마트료시카 비유: 엑셀 표(온도·압력·불량 여부)에서 핵심 기준을 뽑아내는 데이터 분석 전문가입니다.' },
      { step: '3번째 층 · DL', title: '딥러닝 (Deep Learning)', desc: '머신러닝 중에서도 사람 뇌의 신경세포(뉴런)를 본뜬 다층 신경망을 깊게 쌓아 사진·음성·자연어처럼 복잡한 비정형 데이터를 이해하는 기술입니다.', ex: '마트료시카 비유: 사람이 특징을 안 찍어줘도 사진 속 고양이와 부품 균열을 스스로 구분하는 눈과 귀를 가진 두뇌입니다.' },
      { step: '최신 핵심 · GenAI', title: '생성형 AI · LLM (Generative AI)', desc: '딥러닝(트랜스포머 구조)이 발전해 기존 자료를 분류하는 수준을 넘어, 새로운 글·보고서·코드·이미지까지 직접 창작해 내는 최신 세대입니다.', ex: '마트료시카 비유: 우리가 매일 쓰는 Gemini, Claude, ChatGPT가 바로 이 가장 안쪽의 최신 진화체입니다.' }
    ],
    tools: [
      mkTool('노코드 딥러닝 체험', 'Google Teachable Machine', ['입문 1순위', '완전 무료', '설치 불필요'],
        '코딩 한 줄 없이 웹캠 사진이나 이미지 파일을 드래그해 올리면 1분 만에 나만의 이미지·소리 분류 딥러닝 모델을 직접 학습시켜 볼 수 있는 구글 무료 도구입니다.',
        '머신러닝·딥러닝이 "데이터를 보고 스스로 기준을 학습한다"는 원리를 5분 만에 눈으로 체험하고 싶을 때',
        'teachablemachine.withgoogle.com에서 "이미지 프로젝트"를 열고 양품/불량 예시 사진 10장씩 넣어 학습 버튼을 눌러보세요.',
        '학습이 끝난 모델은 웹(JS)이나 파이썬 코드로 바로 내보내기(Export)할 수 있어 간이 검사 프로토타입도 됩니다.'),
      mkTool('비주얼 머신러닝 실습', 'Orange Data Mining', ['입문 추천', '무료', '윈도우 실행 가능'],
        '파이썬 코딩 없이 블록을 선으로 이어 엑셀·CSV 데이터를 불러오고, 머신러닝 예측·군집 분석·그래프 시각화까지 마우스로 완성하는 오픈소스 도구입니다.',
        '엑셀 시험 데이터를 머신러닝으로 분석해 보고 싶지만 아직 파이썬 코드가 부담스러운 엔지니어·기획자',
        '설치 후 왼쪽에서 "File" 블록으로 CSV를 불러오고 "Data Table"과 "Tree" 블록을 선으로 연결해 보세요.',
        '어떤 변수(온도·경도 등)가 불량에 가장 큰 영향을 미치는지 의사결정 나무 그림으로 한눈에 보여줍니다.'),
      mkTool('파이썬 머신러닝 표준', 'scikit-learn (사이킷런)', ['실무 표준', '무료', '윈도우 실행 가능'],
        '전 세계 데이터 분석가가 엑셀·CSV 표 데이터를 예측·분류할 때 가장 먼저 꺼내는 파이썬 표준 머신러닝 라이브러리입니다.',
        '과거 공정 데이터로 수치 예측(회귀)이나 등급 분류 모델을 파이썬 20줄 이내로 깔끔하게 만들고 싶을 때',
        'Google Colab이나 내 PC 파이썬에서 "pip install scikit-learn" 설치 후 RandomForest 예제를 돌려보세요.',
        '표 형태 사내 데이터에서는 복잡한 딥러닝보다 scikit-learn이나 XGBoost가 더 정확하고 원인 설명도 쉽습니다.'),
      mkTool('딥러닝 핵심 엔진', 'PyTorch (파이토치)', ['업계 1위', '무료', '윈도우 실행 가능'],
        '메타(Meta)가 공개하고 전 세계 AI 연구실·LLM 개발사의 80% 이상이 표준으로 쓰는 오픈소스 딥러닝 프레임워크입니다.',
        '이미지 결함 탐지(비전 AI)나 딥러닝 모델 내부 구조를 본격적으로 학습·수정해 보고 싶을 때',
        '내 PC에 NVIDIA GPU가 없다면 먼저 무료 Google Colab에서 런타임을 T4 GPU로 바꾸고 PyTorch를 실행해 보세요.',
        '최신 오픈소스 AI 모델(Llama, Qwen, YOLO 등)의 대부분이 PyTorch 기반으로 공개됩니다.'),
      mkTool('오픈소스 AI 모델 백화점', 'Hugging Face (허깅페이스)', ['AI 필수', '무료', '설치 불필요'],
        '전 세계의 머신러닝·딥러닝·LLM·비전 모델과 데이터셋이 모여 있는 "AI 분야의 GitHub"입니다. Spaces 메뉴에서는 수많은 최신 AI 데모를 브라우저에서 무료 체험할 수 있습니다.',
        '최신 오픈소스 AI 모델이 실제로 어떤 성능인지 설치 없이 웹 데모로 바로 눌러보고 싶을 때',
        'huggingface.co/spaces에 접속해 인기 있는 OCR·이미지 비교·번역 데모를 클릭해 바로 테스트해 보세요.',
        '사내 로컬 AI로 내려받을 모델의 라이선스(상업적 이용 가능 여부)를 확인하는 공식 기준처이기도 합니다.'),
      mkTool('무료 클라우드 AI 실습실', 'Google Colab / Kaggle Notebooks', ['설치 불필요', '무료 GPU'],
        '내 PC 사양이 낮아도 브라우저에서 무료 클라우드 GPU를 빌려 파이썬 머신러닝·딥러닝 예제를 실행하고, Kaggle의 실제 공개 데이터셋으로 연습할 수 있습니다.',
        '회사 노트북에 GPU가 없거나 설치가 막혀 있을 때 웹에서 안전하게 머신러닝·딥러닝을 실습할 때',
        'kaggle.com/learn의 무료 짧은 실습 코스(Intro to Machine Learning)를 Colab처럼 바로 실행해 보세요.',
        '공개 클라우드 환경이므로 연습용 공개 데이터만 사용하고 사내 기밀 파일은 절대 올리지 마세요.'),
      mkTool('신경망 원리 시각화', 'TensorFlow Playground', ['원리 이해', '무료', '설치 불필요'],
        '딥러닝 신경망의 층(Layer)과 뉴런 개수를 마우스로 늘렸다 줄였다 하면서, AI가 복잡한 점 패턴을 구분하는 경계선을 스스로 찾아가는 과정을 실시간 애니메이션으로 봅니다.',
        '"딥러닝이 층을 깊게 쌓아 학습한다"는 말이 도대체 무슨 뜻인지 1분 만에 직관적으로 이해하고 싶을 때',
        'playground.tensorflow.org에서 왼쪽 나선형 데이터 패턴을 고르고 상단 재생(▶) 버튼만 눌러보세요.',
        '층이 1개일 때는 못 풀던 패턴이 은닉층을 2~3개 늘리는 순간 부드럽게 분류되는 모습을 눈으로 확인할 수 있습니다.'),
      mkTool('인기 유료 · 기업 노코드 머신러닝', 'DataRobot / AWS SageMaker Canvas', ['인기 유료 TOP', '클라우드', '기업용'],
        '엑셀·DB 데이터를 올리면 수십 개 머신러닝 알고리즘을 자동으로 비교 학습(AutoML)해 가장 정확한 예측 모델과 원인 변수 리포트를 만들어 주는 대표 상용 플랫폼입니다.',
        '전담 AI 개발자 없이 현업 부서가 수요 예측·품질 불량 예측 모델을 업무 시스템에 빠르게 적용할 때',
        '먼저 무료 Orange나 파이썬으로 데이터 품질을 검증한 뒤, 전사 자동화 운영 단계에서 도입을 검토합니다.',
        '데이터 자체가 부정확하면 아무리 비싼 AutoML도 엉터리 예측을 내놓으므로 데이터 정제가 항상 1순위입니다.', 'paid'),
      mkTool('인기 유료 · 고성능 클라우드 GPU 노트북', 'Google Colab Pro+ / Kaggle + GCP', ['인기 유료 TOP', '월 구독', 'AI 특화'],
        '무료 티어의 시간·메모리 제한을 풀어 고성능 NVIDIA A100/L4 GPU로 대용량 비전 딥러닝·파인튜닝을 끊김 없이 실행할 수 있는 대표 유료 환경입니다.',
        '수천 장 이상의 도면·제품 사진 학습이나 대형 모델 실험에서 무료 Colab GPU가 자꾸 끊길 때',
        '무료 Colab으로 코드가 에러 없이 도는 것을 확인한 뒤, 본 학습 단계에서만 컴퓨팅 단위를 충전해 쓰면 알뜰합니다.',
        '학습이 끝난 모델 가중치 파일(.pt)은 구글 드라이브에 자동 저장되도록 코드를 짜두어야 날아가지 않습니다.', 'paid'),
      mkTool('인기 유료 · 최신 멀티모달 생성형 AI', 'ChatGPT Plus / Claude Pro / Gemini Advanced', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        '딥러닝의 정점인 최상위 생성형 AI 모델들을 별도 학습 없이 바로 업무에 투입해 데이터 분석, 코딩, 보고서 작성, 이미지 이해까지 처리하는 대표 구독 서비스입니다.',
        '직접 모델을 학습시키는 대신 이미 완성된 최고 성능의 생성형 AI를 매일 실무 비서로 활용하고 싶을 때',
        '무료 버전으로 3대 서비스를 모두 써보고 내 업무(문서·코딩·엑셀)와 가장 잘 맞는 1~2개를 선택하세요.',
        'AI를 직접 만드는 일(ML/DL)보다 잘 만들어진 LLM을 업무 흐름에 연결하는 편이 실무 ROI가 훨씬 빠릅니다.', 'paid')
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
          '뉴스와 회의에서 쏟아지는 인공지능, 머신러닝, 딥러닝, 생성형 AI 용어를 한 장의 포함 관계로 정리하면, 우리 업무에 굳이 무거운 AI가 필요한지 아닌지까지 바로 판단할 수 있습니다.',
          [
            { k: '전통 코딩 vs 머신러닝', v: '전통 코딩은 사람이 규칙(if문)을 직접 적어주고, 머신러닝은 데이터(과거 기록)를 주면 컴퓨터가 스스로 규칙을 찾아냅니다.' },
            { k: '머신러닝 vs 딥러닝', v: '머신러닝은 엑셀 표 같은 정형 데이터에 강하고, 딥러닝은 뇌 신경망을 본떠 사진·음성·문장 같은 복잡한 데이터를 스스로 이해합니다.' },
            { k: '생성형 AI (LLM)의 위치', v: '딥러닝의 최신 분야로, 단순 분류·예측을 넘어 새로운 보고서·코드·이미지를 직접 만들어 내는 세대입니다.' }
          ],
          ['LLM', 'VLM', '파인튜닝', '프롬프트']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">AI ⊃ 머신러닝 ⊃ 딥러닝 ⊃ 생성형 AI 포함 관계 그래픽</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">바깥 큰 원에서 안쪽 핵심 원으로 들어갈수록 더 최신이고 전문화된 기술입니다.</span><span class="hint-pill">각 영역을 클릭하면 설명 팝업이 열립니다</span></div>' +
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
                '<text x="290" y="126" font-size="12.5" fill="var(--text-2)">엑셀 표 · 수치 예측</text>' +
                '<text x="290" y="144" font-size="12.5" fill="var(--text-2)">(회귀 · 트리 · XGBoost)</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-1\',2)">' +
                '<rect x="478" y="68" width="444" height="214" rx="22" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<text x="506" y="102" font-size="12" font-weight="700" fill="var(--blue)">LEVEL 3 · 다층 신경망</text>' +
                '<text x="506" y="128" font-size="18.5" font-weight="700" fill="var(--text-1)">딥러닝 (DL)</text>' +
                '<text x="506" y="152" font-size="12.5" fill="var(--text-2)">사진 · 음성 · 영상</text>' +
                '<text x="506" y="170" font-size="12.5" fill="var(--text-2)">비전 결함 탐지(CNN)</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-1\',3)">' +
                '<rect x="688" y="96" width="210" height="158" rx="20" fill="var(--card)" stroke="var(--green)" stroke-width="2.2"/>' +
                '<text x="793" y="132" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--green)">LEVEL 4 · 최신 핵심</text>' +
                '<text x="793" y="160" text-anchor="middle" font-size="18" font-weight="700" fill="var(--text-1)">생성형 AI</text>' +
                '<text x="793" y="182" text-anchor="middle" font-size="13" font-weight="700" fill="var(--green)">LLM · VLM</text>' +
                '<text x="793" y="210" text-anchor="middle" font-size="12" fill="var(--text-2)">Gemini · Claude · GPT</text>' +
                '<text x="793" y="229" text-anchor="middle" font-size="11.5" fill="var(--text-3)">글 · 코드 · 이미지 창작</text>' +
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
                  '<tr><td>전통 코딩</td><td>사람이 규칙(if/공식)을 직접 작성</td><td>정해진 계산, 기준치 알람, 파일 정리</td></tr>' +
                  '<tr><td>머신러닝</td><td>표 데이터에서 통계 패턴을 자동 학습</td><td>불량률·수요·수명 예측, 이상치 탐지</td></tr>' +
                  '<tr><td>딥러닝</td><td>깊은 신경망으로 비정형 특징 추출</td><td>제품 표면 크랙 검사, 음성 인식, 번역</td></tr>' +
                  '<tr><td>생성형 AI</td><td>초거대 문맥 학습으로 새 결과물 생성</td><td>보고서 초안, 문서 요약, 바이브 코딩</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. 모든 사내 업무에 무조건 딥러닝이나 LLM을 쓰는 게 좋은가요?</div><div class="qa-a"><strong>절대 아닙니다!</strong> 명확한 수식이나 기준치 판정은 일반 파이썬 코드가 비용 0원·오차 0%로 훨씬 낫고, 엑셀 표 수치 예측은 가벼운 머신러닝이 LLM보다 훨씬 정확합니다.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. 머신러닝과 딥러닝의 가장 쉬운 구분 기준은 뭔가요?</div><div class="qa-a"><strong>데이터의 모양</strong>을 보면 쉽습니다. 엑셀 표처럼 행·열로 정리된 데이터는 머신러닝, 사진·도면·음성·긴 문장처럼 표로 표현하기 어려운 데이터는 딥러닝의 무대입니다.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">왼쪽에서 해결하고 싶은 현장 업무 과제를 눌러보세요. 무조건 LLM을 쓰지 않고, 어떤 단계의 기술(코딩 · ML · DL · 생성형 AI)이 최적의 정답인지 바로 비교해 드립니다.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>현장 과제 선택</span><span style="color:var(--blue);">TASK SELECT</span></div>' +
              '<div class="lab-body">' +
                '<div class="btn-row">' +
                  Object.keys(TASKS_2_1).map(function (k) {
                    return '<button type="button" class="opt-btn ' + (s.task === k ? 'active' : '') + '" onclick="wikiAct(\'2-1\',\'setTask\',\'' + k + '\')">' + wiki.esc(TASKS_2_1[k].label) + '</button>';
                  }).join('') +
                '</div>' +
                '<div class="tip-box"><strong>실무 판단 공식:</strong> ① 공식이 명확하면 일반 코딩 → ② 엑셀 표 예측은 머신러닝 → ③ 사진·영상 판별은 딥러닝 → ④ 글·문맥·초안 창작은 생성형 AI(LLM)</div>' +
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
                '<li><span class="sum-num">2</span><span>엑셀 표 예측은 <strong>머신러닝</strong>, 사진·음성·문장은 <strong>딥러닝</strong>, 보고서·코드 창작은 <strong>생성형 AI</strong>가 강합니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>단순한 공식이나 기준치 판정은 AI 없이 일반 코드로 짜는 것이 가장 정확하고 저렴합니다.</span></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 2-2: LLM(거대언어모델)의 작동 원리
  // ===========================================================================
  var LLM_SCENES_2_2 = {
    tech: {
      prompt: 'EPDM 고무 부품이 140℃ 고온에 장시간 노출되면 경도가 급격히 올라가고 결국 [ ? ]',
      cands: [
        { w: '균열(크랙)이 발생한다', low: 76, mid: 58, high: 36 },
        { w: '탄성이 저하된다', low: 19, mid: 28, high: 29 },
        { w: '재질 교체가 필요하다', low: 4, mid: 11, high: 21 },
        { w: '새로운 물성으로 변신한다', low: 1, mid: 3, high: 14 }
      ],
      outLow: '균열(크랙)이 발생한다. 따라서 내열 한계(120℃) 이상 환경에서는 FKM(불소고무) 검토가 필요합니다.',
      outMid: '탄성이 저하된다. 장기 신뢰성 확보를 위해 열노화 시험과 FKM 재질 대안을 함께 검토하세요.',
      outHigh: '새로운 물성으로 변신한다(?) — 창의성(Temperature)이 너무 높아 기술 문서에 맞지 않는 엉뚱한 표현이 섞였습니다!'
    },
    mail: {
      prompt: '안녕하세요 팀장님, 요청하신 스프링패드 설변 검토 자료를 정리하여 [ ? ]',
      cands: [
        { w: '첨부해 드립니다.', low: 78, mid: 56, high: 34 },
        { w: '공유드립니다.', low: 18, mid: 30, high: 28 },
        { w: '송부드립니다.', low: 3, mid: 11, high: 22 },
        { w: '깜짝 선물로 보냅니다!', low: 1, mid: 3, high: 16 }
      ],
      outLow: '첨부해 드립니다. 핵심 변경 사항 3가지를 본문 상단에 요약해 두었으니 확인 부탁드립니다.',
      outMid: '공유드립니다. 변경 전후 치수 비교표와 시험 일정을 함께 정리했습니다.',
      outHigh: '깜짝 선물로 보냅니다! — 높은 Temperature로 인해 업무 메일에 부적절한 장난스러운 어조가 선택되었습니다.'
    }
  };

  W.registerUnit('2-2', {
    analogy: {
      tag: '2-2 역할 비유 · 수만 권을 통달한 초고속 "다음 단어 예측" 비서',
      text: 'LLM은 백과사전 파일을 통째로 검색하는 DB가 아니라, 인류의 방대한 글을 미리 학습해 앞 문맥에 가장 자연스럽게 이어질 "다음 조각(토큰)"을 확률로 계속 이어 붙이는 천재 문장 예측기입니다.'
    },
    videos: [
      { id: 'HnvitMTkXro', title: 'LLM 설명 (요약버전) — 거대언어모델 핵심 직관', ch: '3Blue1Brown 한국어 · 8분' },
      { id: '3dEzMRL5VMk', title: "ChatGPT의 핵심개념인 '생성형 AI'를 쉽게 이해시켜드립니다 (LLM, NLP)", ch: '메타코드M · 7분' },
      { id: 'g38aoGttLhI', title: '트랜스포머, ChatGPT가 트랜스포머로 만들어졌죠 (심화 시각화)', ch: '3Blue1Brown 한국어 · 27분' }
    ],
    popups: [
      { step: '01 · 사전 학습 (Pre-training)', title: '방대한 글로 언어 패턴 습득', desc: '인터넷 문서·논문·코드 수조 단어를 읽으며 "이런 문맥 뒤에는 이런 단어가 온다"는 확률 지도를 수백억 개 숫자(파라미터)로 압축해 기억합니다.', ex: '비서 비유: 수만 권의 전공 서적과 보고서를 미리 통독해 언어 감각과 배경지식을 쌓는 대학 교육 과정입니다.' },
      { step: '02 · 어텐션 (Attention)', title: '문장 속 핵심 단어에 집중', desc: '트랜스포머(Transformer) 엔진이 긴 질문 안에서 "지금 답하려면 앞 문장의 어느 단어와 연결해야 하지?"를 동시에 계산해 문맥을 파악합니다.', ex: '비서 비유: 긴 보고서에서 "그것"이 가리키는 부품이 3줄 앞의 "EPDM 패드"라는 걸 형광펜으로 짚어내는 능력입니다.' },
      { step: '03 · 다음 토큰 확률 예측', title: '가장 그럴듯한 다음 조각 선택', desc: '한 번에 완성 글을 꺼내는 게 아니라, 앞 단어들을 보고 다음 조각 확률을 계산해 한 글자씩(타자기처럼) 이어 붙이며 문장을 완성합니다.', ex: '비서 비유: 휴대폰 키보드 자동완성이 초인적인 지능으로 진화해 보고서 한 편을 술술 써 내려가는 것과 같습니다.' },
      { step: '04 · 정렬 학습 (RLHF · 추론)', title: '사람 의도에 맞게 다듬고 생각하기', desc: '단순 문장 이어쓰기를 넘어 지시를 따르고, 위험한 답변을 거절하며, 최신 모델은 답하기 전 속으로 단계별 추론(Reasoning)까지 수행합니다.', ex: '비서 비유: 대학 졸업 후 사내 OJT와 예절 교육을 받아 상사의 업무 지시를 정확히 따르는 실전 비서로 완성됩니다.' }
    ],
    tools: [
      mkTool('대표 무료 멀티모달 LLM', 'Google Gemini (웹 · 앱)', ['입문 1순위', '무료 플랜', '설치 불필요'],
        '긴 문서·PDF·영상 이해력이 뛰어나고 구글 드라이브·유튜브와 자연스럽게 연동되는 대표 LLM입니다. 무료 티어로도 일상 리서치와 요약에 매우 강력합니다.',
        '긴 PDF 기술 문서 요약, 유튜브 강의 정리, 일상적인 기획과 정보 탐색을 무료로 시작할 때',
        'gemini.google.com에 구글 계정으로 로그인해 문서를 첨부하고 "핵심 3줄과 표로 정리해 줘"부터 시작해 보세요.',
        '구글 AI Studio(aistudio.google.com)를 열면 Temperature와 시스템 프롬프트까지 무료로 직접 조절해 볼 수 있습니다.'),
      mkTool('파라미터 직접 조절 실험실', 'Google AI Studio', ['원리 체험 강추', '무료 티어', '설치 불필요'],
        '일반 채팅창에서는 숨겨져 있는 Temperature(창의성), System Instructions(역할 고정), 토큰 수 카운터를 눈으로 보고 직접 조절할 수 있는 구글 공식 워크벤치입니다.',
        'LLM의 Temperature나 시스템 지시문이 실제 답변 품질을 어떻게 바꾸는지 직접 실험해 보고 싶을 때',
        'aistudio.google.com에 접속해 오른쪽 패널의 Temperature 슬라이더를 0.0과 1.0으로 바꿔 같은 질문을 던져보세요.',
        '무료 티어는 입력 데이터가 품질 개선에 활용될 수 있으므로 테스트 시 사내 기밀 문서는 절대 넣지 마세요.'),
      mkTool('글쓰기 · 코딩 특화 LLM', 'Anthropic Claude (웹)', ['글·코딩 추천', '무료 플랜', '설치 불필요'],
        '한국어 문장 자연스러움과 논리적 구조화, HTML/파이썬 코드 작성 품질이 탁월해 개발자와 기획자에게 인기가 높은 LLM입니다. Artifacts 화면에서 웹앱 미리보기도 바로 띄웁니다.',
        '자연스러운 한국어 보고서 초안, 논리적 문서 검토, 단일 HTML 업무 도구를 깔끔하게 만들고 싶을 때',
        'claude.ai에서 "Artifacts" 기능을 켜두고 간단한 계산기나 차트 화면을 한국어로 요청해 보세요.',
        '무료 플랜은 대화 길이가 길어지면 사용량 제한에 빨리 닿으므로 주제가 바뀔 때마다 "새 채팅"을 여는 게 유리합니다.'),
      mkTool('가장 대중적인 올라운드 LLM', 'OpenAI ChatGPT (무료 플랜)', ['대중 1위', '무료 플랜', '윈도우 실행 가능'],
        '전 세계에서 가장 많은 사용자와 예제를 보유한 대표 LLM입니다. 웹 검색, 이미지 분석, 파이썬 데이터 분석까지 일반인이 쓰기 가장 친숙한 인터페이스를 제공합니다.',
        '다양한 질문, 간단한 엑셀 파일 분석, 이미지 설명, 음성 대화를 가장 쉽게 시작하고 싶을 때',
        'chatgpt.com 설정 → 데이터 제어에서 "모두를 위해 모델 개선" 스위치를 꺼두면 개인 대화 학습을 막을 수 있습니다.',
        '복잡한 논리나 수학·공학 계산이 필요할 때는 추론(Reasoning/Thinking) 모드를 켜면 정확도가 크게 올라갑니다.'),
      mkTool('LLM 모델 블라인드 비교', 'LMArena (Chatbot Arena)', ['비교 추천', '완전 무료', '설치 불필요'],
        '같은 질문을 전 세계 최신 LLM 2개에게 동시에 던져 이름을 가린 채 답변을 비교하고, 실시간 글로벌 순위표(Leaderboard)를 확인할 수 있는 공개 벤치마크 사이트입니다.',
        '"요즘 코딩이나 한국어 요약은 어떤 모델이 제일 잘하지?"를 광고가 아닌 실제 결과로 직접 비교할 때',
        'lmarena.ai의 Side-by-Side 탭에서 내가 비교하고 싶은 모델 2개를 직접 골라 똑같은 업무 프롬프트를 넣어보세요.',
        '코딩·한국어·비전(이미지) 분야별로 1위 모델이 다르므로 분야별 순위표를 참고하면 선택이 쉬워집니다.'),
      mkTool('트랜스포머 내부 시각화', 'Transformer Explainer', ['원리 학습', '무료', '설치 불필요'],
        '내가 입력한 문장이 토큰으로 쪼개지고 어텐션(Attention)을 거쳐 다음 단어 확률 막대그래프로 계산되는 LLM 내부 과정을 브라우저에서 실시간 인터랙티브 그래픽으로 보여줍니다.',
        'LLM 내부에서 어텐션과 Temperature가 실제로 어떻게 숫자로 계산되는지 눈으로 보고 싶을 때',
        'poloclub.github.io/transformer-explainer에 접속해 상단 Temperature 슬라이더를 좌우로 움직여 확률 변화를 관찰하세요.',
        '복잡한 수학 공식을 외우지 않고도 3분 만에 트랜스포머의 핵심 원리를 시각적으로 이해할 수 있습니다.'),
      mkTool('내 PC 무료 로컬 LLM 실행', 'Ollama / LM Studio', ['보안 최강', '완전 무료', '윈도우 실행 가능'],
        '외부 클라우드 서버로 문서를 보내지 않고 Qwen, Gemma, Llama 같은 오픈웨이트 LLM을 내 윈도우 PC에서 직접 실행해 테스트하는 표준 도구입니다.',
        '사내 기밀 보고서나 시험 데이터를 외부 유출 걱정 없이 LLM으로 요약·분류하고 싶을 때',
        'LM Studio에서 7B~9B 크기 모델을 하나 내려받아 대화창을 열고 우측 패널에서 Temperature를 0.2로 맞춰보세요.',
        '3장에서 배울 GPU VRAM과 양자화(4bit) 원리를 알면 내 PC 사양에 딱 맞는 최적 모델을 고를 수 있습니다.'),
      mkTool('인기 유료 · 최상위 추론·코딩 LLM', 'Claude Pro / Max', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        '긴 코드와 복잡한 문서 구조 이해력이 최상위권이며, 프로젝트 지침(Projects)·Claude Code·MCP 생태계를 본격적으로 활용할 수 있는 대표 유료 LLM입니다.',
        '매일 웹앱 제작, 기술 문서 정밀 검토, 긴 맥락 유지가 필요한 엔지니어링·기획 실무에 투입할 때',
        '무료 버전으로 말투와 코딩 감각을 먼저 확인한 뒤, 사용량 제한이 자주 뜰 때 Pro로 업그레이드하세요.',
        '복잡한 문제는 "단계별로 먼저 계획을 세운 뒤 실행해 줘"라고 지시하면 답변 완성도가 훨씬 높아집니다.', 'paid'),
      mkTool('인기 유료 · 올라운드 업무 비서', 'ChatGPT Plus / Team', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        '최신 추론 모델, 딥 리서치(심층 보고서), 파일·엑셀 자동 분석, 이미지 생성, 맞춤 GPTs까지 한 구독에서 가장 폭넓은 기능을 제공하는 대중 1위 유료 서비스입니다.',
        '자료 조사·엑셀 차트 생성·문서 초안·이미지 제작까지 다목적 업무 비서 1개를 두고 싶을 때',
        '사내 업무 용도라면 팀 공용 작업 공간과 기본 학습 제외가 보장되는 Team 플랜을 우선 검토하세요.',
        'Deep Research 기능은 수십 개 웹 자료를 교차 검증해 출처가 달린 보고서 초안을 몇 분 만에 만들어 줍니다.', 'paid'),
      mkTool('인기 유료 · 초장문 · 구글 생태계 통합', 'Google AI Pro (Gemini Advanced)', ['인기 유료 TOP', '월 구독', '클라우드'],
        '100만~200만 토큰급 초대형 컨텍스트 윈도우로 수백 페이지 규격서나 방대한 코드 묶음을 통째로 읽고, Google Workspace(Docs·Gmail·Drive)와 바로 연동됩니다.',
        '책 한 권 분량의 PDF 매뉴얼·코드베이스를 통째로 올려 분석하거나 구글 드라이브 2TB 혜택까지 함께 쓸 때',
        'NotebookLM Plus 혜택까지 묶여 있어 사내 참고 문서를 근거 기반으로 분석하는 용도로 가성비가 매우 좋습니다.',
        '초장문 PDF를 넣을 때는 반드시 "정확한 페이지 번호와 원문 구절을 함께 인용해 줘"라고 요청하세요.', 'paid')
    ],
    initialState: { scene: 'tech', temp: 'low' },
    handlers: {
      setScene: function (s, wiki, key) { s.scene = key; wiki.renderMain(); },
      setTemp: function (s, wiki, val) { s.temp = val; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('2-2');
      var cur = LLM_SCENES_2_2[s.scene] || LLM_SCENES_2_2.tech;
      var tKey = s.temp;
      var outText = tKey === 'low' ? cur.outLow : (tKey === 'mid' ? cur.outMid : cur.outHigh);
      var tNum = tKey === 'low' ? '0.1 (정확·일관)' : (tKey === 'mid' ? '0.7 (균형)' : '1.2 (창의·위험)');
      var tColor = tKey === 'low' ? 'var(--green)' : (tKey === 'mid' ? 'var(--blue)' : 'var(--red)');

      return (
        wiki.renderJumpBar('비교 & 오해') +
        wiki.renderHeroSection(
          u,
          'LLM은 정답 DB를 검색하는 게 아니라<br/>문맥상 가장 그럴듯한 "다음 단어"를 확률로 예측합니다.',
          '거대언어모델(Large Language Model)이 사람처럼 유창하게 답하는 비밀은 단 하나 — 앞선 문장의 맥락을 읽고 그다음에 올 가장 자연스러운 글자 조각을 초고속으로 이어 붙이기 때문입니다.',
          [
            { k: '다음 토큰 예측 (Next Token Prediction)', v: '질문을 받으면 내부 확률표를 계산해 1순위 다음 단어를 뽑고, 그 단어를 다시 입력에 붙여 다음 단어를 뽑는 과정을 반복합니다.' },
            { k: '어텐션 (Attention · 트랜스포머)', v: '긴 글에서 서로 멀리 떨어진 단어들의 관계(예: "그것" = 3줄 앞의 "EPDM")를 한꺼번에 파악하는 현대 LLM의 심장입니다.' },
            { k: 'Temperature (창의성 온도 조절)', v: '0에 가까우면 가장 확실한 1순위 단어만 골라 일관되고(기술·코딩 적합), 높일수록 의외의 단어를 뽑아 창의적(아이디어 적합)이 됩니다.' }
          ],
          ['LLM', '프롬프트', '파인튜닝', 'VLM']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">질문이 LLM 두뇌를 통과해 답변으로 생성되는 4단계</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">사전 학습된 지식 위에 어텐션과 확률 예측이 맞물려 한 조각씩 문장을 완성합니다.</span><span class="hint-pill">각 단계를 클릭하면 설명 팝업이 열립니다</span></div>' +
            '<svg class="diag-svg" viewBox="0 0 1000 310">' +
              '<path class="flow-line" d="M 224 148 L 274 148" stroke="var(--blue)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 472 148 L 522 148" stroke="var(--amber)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 722 148 L 772 148" stroke="var(--green)" stroke-width="2.5"/>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-2\',0)">' +
                '<rect x="24" y="56" width="198" height="184" rx="20" fill="var(--card)" stroke="var(--border-strong)" stroke-width="1.6"/>' +
                '<rect x="44" y="80" width="158" height="58" rx="10" fill="var(--card-2)"/>' +
                '<text x="123" y="105" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-1)">수조 개 단어 사전 학습</text>' +
                '<text x="123" y="125" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="var(--blue)">Parameters (수백억)</text>' +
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
                '<text x="623" y="205" text-anchor="middle" font-size="12" fill="var(--text-2)">Temperature로 선택</text>' +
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
                  '<tr><td>일반 고속 LLM</td><td>질문을 보자마자 즉시 다음 단어 생성</td><td>번역, 짧은 메일 초안, 빠른 요약, 단순 Q&amp;A</td></tr>' +
                  '<tr><td>추론(Thinking) LLM</td><td>답하기 전 속으로 단계별 검증 후 출력</td><td>복잡한 코딩 설계, 수식 검증, 설변 논리 분석</td></tr>' +
                  '<tr><td>검색 엔진 (구글)</td><td>실제 웹 문서 원본 링크를 찾아 나열</td><td>최신 뉴스·공식 홈페이지 원문 확인</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. 같은 질문을 했는데 어제와 오늘 답변이 조금씩 달라요. 고장인가요?</div><div class="qa-a"><strong>정상입니다!</strong> LLM은 확률 주사위(Temperature)를 굴려 다음 단어를 고르기 때문에 매번 표현이 살짝 달라집니다. 기술 분석이나 코딩처럼 일관성이 중요하면 Temperature를 낮추고 출력 양식을 고정하세요.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. LLM은 모든 지식을 정확히 알고 있는데 왜 가끔 거짓말을 하나요?</div><div class="qa-a">사실 데이터베이스를 조회하는 게 아니라 <strong>"가장 그럴듯한 다음 단어"</strong>를 이어 붙이는 구조이기 때문입니다. 모르는 내용도 문장 흐름상 자연스러워 보이면 지어내는 현상이 바로 2-6에서 다룰 <strong>환각(Hallucination)</strong>입니다.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">왼쪽에서 문장과 Temperature(창의성 온도)를 바꿔보세요. 온도가 낮을 때는 1순위 단어에 확률이 몰려 정확해지고, 높을 때는 엉뚱한 후보의 확률이 커지는 LLM 내부 원리를 직접 확인할 수 있습니다.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>문맥 &amp; Temperature 조절</span><span style="color:' + tColor + ';">Temp ' + tNum + '</span></div>' +
              '<div class="lab-body">' +
                '<div>' +
                  '<div class="field-lbl">1. 입력 문장(앞 문맥) 선택</div>' +
                  '<div class="btn-row">' +
                    '<button type="button" class="opt-btn ' + (s.scene === 'tech' ? 'active' : '') + '" onclick="wikiAct(\'2-2\',\'setScene\',\'tech\')">고무 내열 기술 문장</button>' +
                    '<button type="button" class="opt-btn ' + (s.scene === 'mail' ? 'active' : '') + '" onclick="wikiAct(\'2-2\',\'setScene\',\'mail\')">업무 보고 메일 문장</button>' +
                  '</div>' +
                '</div>' +
                '<div class="tip-box"><strong>현재 입력:</strong><br/>' + wiki.esc(cur.prompt) + '</div>' +
                '<div>' +
                  '<div class="field-lbl">2. Temperature(확률 다양성) 선택</div>' +
                  '<div class="btn-row">' +
                    '<button type="button" class="opt-btn ' + (tKey === 'low' ? 'active' : '') + '" onclick="wikiAct(\'2-2\',\'setTemp\',\'low\')">0.1 · 정확/실무</button>' +
                    '<button type="button" class="opt-btn ' + (tKey === 'mid' ? 'active' : '') + '" onclick="wikiAct(\'2-2\',\'setTemp\',\'mid\')">0.7 · 균형/기획</button>' +
                    '<button type="button" class="opt-btn ' + (tKey === 'high' ? 'active' : '') + '" onclick="wikiAct(\'2-2\',\'setTemp\',\'high\')">1.2 · 고창의/위험</button>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>다음 단어 후보 확률 분포 &amp; 출력</span><span style="color:var(--blue);">NEXT TOKEN</span></div>' +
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
                '<pre class="code-pre">생성된 이어쓰기 결과:\n' + wiki.esc(outText) + '</pre>' +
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
                '<li><span class="sum-num">1</span><span><strong>LLM</strong>은 정답을 찾는 검색기가 아니라 문맥에 맞는 <strong>다음 단어 확률 예측기</strong>입니다.</span></li>' +
                '<li><span class="sum-num">2</span><span><strong>어텐션(트랜스포머)</strong> 덕분에 긴 문장 속 단어들의 관계를 한눈에 연결합니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>기술·코딩·요약은 <strong>낮은 Temperature</strong>, 아이디어 발상은 <strong>중간 Temperature</strong>가 유리합니다.</span></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 2-3: 토큰과 컨텍스트 윈도우 이해
  // ===========================================================================
  var SAMPLES_2_3 = {
    koShort: '안녕하세요. EPDM 스프링패드 120℃ 열노화 시험 결과를 3줄로 요약해 주세요.',
    enShort: 'Hello. Please summarize the EPDM spring pad 120C heat aging test results in 3 lines.',
    logLong: 'Step 142: Contact convergence warning on node 48291 (friction=0.35, stiffness=1.4e4).\nStep 143: Residual force exceeded tolerance 0.05 -> auto cutback dt=0.0025s.\nStep 144: Material EPDM-60 Mooney-Rivlin C10=0.42, C01=0.11, strain=42.8%.\n[요청] 위 해석 로그에서 수렴 실패 원인과 수정 후보 3가지를 mm, N 단위로 정리해 주세요.'
  };

  function estimateTokens2_3(text) {
    var s = String(text || '');
    if (!s.trim()) return { tokens: 0, koChars: 0, enWords: 0, chars: 0 };
    var koMatches = s.match(/[가-힣]/g) || [];
    var nonKo = s.replace(/[가-힣]/g, ' ');
    var enParts = nonKo.trim() ? nonKo.trim().split(/\s+/) : [];
    // 실무 경험치: 한글 1음절 ≈ 0.7~1.1토큰, 영문 1단어 ≈ 1.3토큰, 기호/숫자 보정
    var est = Math.ceil(koMatches.length * 0.95 + enParts.length * 1.35);
    return { tokens: est, koChars: koMatches.length, enWords: enParts.length, chars: s.length };
  }

  W.registerUnit('2-3', {
    analogy: {
      tag: '2-3 역할 비유 · 글자 퍼즐 조각(토큰)과 작업 책상 크기(컨텍스트 윈도우)',
      text: 'AI는 글을 한 글자씩 읽지 않고 퍼즐 조각(토큰)으로 잘라 읽으며, 한 번에 눈앞에 펼쳐 두고 기억할 수 있는 작업 책상 크기가 바로 컨텍스트 윈도우입니다. 책상이 꽉 차면 맨 앞 자료가 바닥으로 밀려 떨어집니다.'
    },
    videos: [
      { id: 'eIYdcREmU58', title: '클로드 컨텍스트 관리법 7가지: 컨텍스트 윈도우와 토큰 절약까지 (비개발자용)', ch: '카일스쿨 · 16분' },
      { id: 'qRyIFdedtH0', title: '컨텍스트 윈도우란? AI가 앞 대화를 까먹는 이유, 제대로 이해하기', ch: '아잇 AIT · 4분' },
      { id: 'n498LOQQlDM', title: 'AI가 처음 한 말을 자꾸 놓치는 이유 | 컨텍스트 윈도우 쉽게 이해하기', ch: 'IT도감 · 3분' }
    ],
    popups: [
      { step: '01 · 글자 퍼즐 조각', title: '토큰 (Token)', desc: 'AI가 문장을 쪼개 읽고 계산하는 최소 단위입니다. 영어는 보통 1단어가 1~1.3토큰이지만, 한글은 1~2글자당 1~2토큰이 들어 영어보다 토큰 소모가 많습니다.', ex: '책상 비유: 문서에 적힌 글을 AI 전용 레고 블록(토큰)으로 쪼개 개수대로 요금과 기억 공간을 계산합니다.' },
      { step: '02 · 한 번에 펼치는 공간', title: '컨텍스트 윈도우 (Context Window)', desc: 'AI가 현재 대화에서 "시스템 지침 + 과거 대화 + 첨부 PDF + 지금 내 질문 + AI의 답변"을 모두 합쳐 한 번에 기억할 수 있는 최대 토큰 한도입니다.', ex: '책상 비유: 비서의 작업 책상 넓이(예: 128K 책상, 1M 대형 회의탁자)입니다. 책상 밖으로 밀려난 옛 대화는 즉시 잊어버립니다.' },
      { step: '03 · 가운데 기억 흐림 현상', title: 'Lost in the Middle (중간 누락)', desc: '책상 한도가 100만 토큰이어도 자료를 꽉 채워 넣으면 맨 앞과 맨 끝 내용은 잘 기억하지만 한가운데 파묻힌 지시사항은 놓치는 경향이 생깁니다.', ex: '책상 비유: 서류 500장을 책상에 쌓아두면 맨 위와 맨 아래 장은 잘 보여도 250번째 장의 작은 조건은 놓치기 쉽습니다.' },
      { step: '04 · 실전 관리 습관', title: '새 채팅 분리 · 요약 압축', desc: '주제가 바뀌면 "새 채팅"을 열어 책상을 비우고, 긴 작업 중에는 중간 결론을 5줄로 요약해 새 창에 이어가면 정확도와 속도가 모두 올라갑니다.', ex: '책상 비유: 끝난 프로젝트 서류는 치우고 새 업무 서류만 깔끔하게 올려두는 정리 정돈 습관입니다.' }
    ],
    tools: [
      mkTool('토큰 조각 눈으로 확인', 'Tiktokenizer / OpenAI Tokenizer', ['입문 1순위', '무료', '설치 불필요'],
        '내가 입력한 한글·영어 문장이 실제로 AI 내부에서 어떤 색깔 퍼즐 조각(토큰)으로 쪼개지고 총 몇 토큰을 먹는지 1초 만에 시각화해 주는 공식 연습 도구입니다.',
        '한국어와 영어, 코드, JSON이 각각 토큰을 얼마나 다르게 소비하는지 직접 눈으로 확인하고 싶을 때',
        'tiktokenizer.vercel.app에 접속해 같은 뜻의 한글 문장과 영어 문장을 번갈아 붙여넣어 토큰 수 차이를 비교해 보세요.',
        '표나 불필요한 공백, 반복되는 HTML 태그가 생각보다 엄청난 토큰을 먹는다는 사실을 바로 체감할 수 있습니다.'),
      mkTool('모델별 컨텍스트 · 가격 비교표', 'Artificial Analysis / OpenRouter Models', ['실무 참고', '무료', '설치 불필요'],
        '전 세계 주요 LLM들의 최대 컨텍스트 윈도우 크기(128K · 200K · 1M), 초당 출력 속도, 100만 토큰당 API 비용을 한 표로 비교해 주는 기준 사이트입니다.',
        '긴 문서 요약용으로 어떤 모델이 책상(컨텍스트)이 제일 넓고 가성비가 좋은지 고를 때',
        'openrouter.ai/models에서 "Context" 열을 클릭해 정렬하면 초대형 컨텍스트 지원 모델을 한눈에 찾을 수 있습니다.',
        '입력 토큰 단가보다 출력 토큰 단가가 보통 3~5배 비싸므로 "핵심만 간결히" 요청하면 비용과 속도가 둘 다 좋아집니다.'),
      mkTool('초장문 무료 문서 분석', 'Google NotebookLM', ['장문 최강', '무료', '설치 불필요'],
        'PDF·구글 문서·유튜브 링크를 최대 수십 개까지 한 노트북에 올려두고, AI가 전체 맥락을 유지하면서 정확한 출처 번호를 붙여 답해 주는 구글 무료 도구입니다.',
        '수백 페이지짜리 기술 규격서·매뉴얼 여러 권을 컨텍스트 넘침 걱정 없이 한꺼번에 묻고 정리할 때',
        'notebooklm.google.com에서 새 노트북을 만들고 공부할 PDF나 정리 문서 3~5개를 올려 질문해 보세요.',
        '일반 채팅과 달리 내가 올린 소스 안에서만 답하도록 설계되어 장문 작업 시 환각이 매우 적습니다.'),
      mkTool('로컬 컨텍스트 직접 설정', 'LM Studio / Ollama (num_ctx)', ['보안 유리', '무료', '윈도우 실행 가능'],
        '내 PC 로컬 AI에서는 컨텍스트 윈도우 크기(4K · 8K · 32K)를 직접 지정할 수 있습니다. 책상을 넓힐수록 VRAM 메모리를 더 많이 쓰므로 균형을 맞추는 연습에 좋습니다.',
        '로컬 AI가 긴 로그를 넣었을 때 앞 내용을 자꾸 까먹어서 컨텍스트 한도를 늘려주고 싶을 때',
        'LM Studio 오른쪽 설정의 "Context Length" 값을 4096에서 16384로 올려 VRAM 사용량 변화를 확인해 보세요.',
        'Ollama 기본 컨텍스트는 모델에 따라 작게 잡힐 수 있어 긴 문서 요약 시 num_ctx 설정 확인이 필수입니다.'),
      mkTool('코드베이스 토큰 압축기', 'Repomix (구 Repopack)', ['개발 꿀팁', '무료', '윈도우 실행 가능'],
        '폴더 안의 여러 코드 파일에서 불필요한 캐시·이미지 파일을 빼고 AI가 읽기 좋은 텍스트 1개로 묶어주며, 전체 토큰 수까지 자동 계산해 줍니다.',
        '내 프로젝트 폴더 전체를 AI에게 보여주고 싶은데 토큰 한도를 넘길지 미리 확인하고 싶을 때',
        '터미널에서 "npx repomix"를 실행하면 파일별 토큰 비중 리포트와 통합 파일이 3초 만에 만들어집니다.',
        '지금 이 백과사전처럼 챕터별 .js로 파일을 분리해 두면 딱 필요한 파일 1개만 AI에 넘겨 토큰을 90% 아낄 수 있습니다!'),
      mkTool('토큰 절약 · 컨텍스트 캐싱', 'Claude / Gemini Prompt Caching', ['비용 절감', '개발 표준', 'API 기능'],
        '매번 똑같이 반복해서 보내는 긴 사내 매뉴얼이나 시스템 지침을 AI 서버 메모리에 임시 보관(캐싱)해 두어, 다음 질문부터 입력 토큰 요금을 최대 75~90% 할인받는 기능입니다.',
        '긴 규격서나 대규모 코드 파일을 올려두고 수십 번 연속 질문하는 사내 자동화 도구를 만들 때',
        '같은 문서를 계속 묻는다면 매번 프롬프트 앞부분(고정 영역)을 바꾸지 않고 유지해야 캐싱 적중률이 올라갑니다.',
        '변하지 않는 지침·참고 문서는 프롬프트 맨 앞에, 매번 바뀌는 사용자 질문은 맨 뒤에 배치하는 것이 정석입니다.'),
      mkTool('인기 유료 · 100만~200만 토큰 초장문', 'Google AI Pro / Vertex AI (Gemini)', ['인기 유료 TOP', '초장문 1위', '클라우드'],
        '압도적인 초장문 컨텍스트 윈도우를 제공해 수백 페이지 PDF, 수만 줄 로그, 긴 동영상 파일까지 통째로 책상 위에 올려놓고 분석할 수 있는 대표 유료 플랜입니다.',
        '문서를 쪼개지 않고 방대한 설계 기준서나 장시간 회의 녹화본을 통째로 읽혀야 할 때',
        '초장문을 넣어도 핵심 조건은 프롬프트 맨 앞과 맨 뒤에 한 번 더 강조해 주면 중간 누락을 막을 수 있습니다.', 'paid'),
      mkTool('인기 유료 · 자동 컨텍스트 압축 에이전트', 'Claude Code / Cursor Pro', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        '대화가 길어져 컨텍스트 책상이 80% 이상 차오르면 앞선 작업 핵심을 자동으로 요약 압축(/compact)해 기억력을 유지하며 긴 코딩 작업을 이어갑니다.',
        '대규모 웹앱이나 여러 파일에 걸친 자동화 개발을 끊김 없이 진행할 때',
        '작업 주제가 바뀌면 압축보다 과감히 새 대화(/clear)를 여는 것이 응답 품질과 비용 모두에서 훨씬 유리합니다.', 'paid'),
      mkTool('인기 유료 · API 토큰 비용 모니터링', 'Langfuse / Helicone Pro', ['인기 유료 TOP', '팀 운영', '클라우드'],
        '사내 AI 툴이나 자동화 파이프라인이 하루에 몇 토큰을 쓰고 어느 프롬프트에서 비용이 새는지 대시보드로 추적하는 인기 LLM 관측 플랫폼입니다.',
        '부서원들이 함께 쓰는 사내 AI 도구를 운영하면서 월 토큰 비용을 통제하고 속도를 최적화할 때',
        '오픈소스 무료 셀프호스팅(Langfuse)으로도 시작할 수 있으며 팀 규모가 커지면 유료 클라우드로 확장합니다.', 'paid')
    ],
    initialState: { text: SAMPLES_2_3.koShort, limit: 8192, turns: 1 },
    handlers: {
      setSample: function (s, wiki, key) { s.text = SAMPLES_2_3[key] || ''; wiki.renderMain(); },
      setText: function (s, wiki, val) {
        s.text = val;
        // 입력 포커스가 끊기지 않도록 숫자 영역만 즉시 갱신
        var info = estimateTokens2_3(s.text);
        var total = info.tokens * s.turns;
        var pct = Math.min(100, Math.round((total / s.limit) * 1000) / 10);
        var tokEl = document.getElementById('lab23Tokens');
        var barEl = document.getElementById('lab23Bar');
        var statEl = document.getElementById('lab23Stat');
        if (tokEl) tokEl.textContent = info.tokens.toLocaleString() + ' 토큰 (누적 ' + total.toLocaleString() + ' / ' + s.limit.toLocaleString() + ')';
        if (barEl) {
          barEl.style.width = Math.max(2, pct) + '%';
          barEl.style.background = pct > 80 ? 'var(--red)' : (pct > 50 ? 'var(--amber)' : 'var(--green)');
        }
        if (statEl) statEl.textContent = '글자 ' + info.chars + '자 · 한글 ' + info.koChars + '음절 · 영문/기호 ' + info.enWords + '덩어리 · 점유율 ' + pct + '%';
      },
      setLimit: function (s, wiki, lim) { s.limit = parseInt(lim, 10) || 8192; wiki.renderMain(); },
      setTurns: function (s, wiki, n) { s.turns = parseInt(n, 10) || 1; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('2-3');
      var info = estimateTokens2_3(s.text);
      var total = info.tokens * s.turns;
      var pct = Math.min(100, Math.round((total / s.limit) * 1000) / 10);
      var barCol = pct > 80 ? 'var(--red)' : (pct > 50 ? 'var(--amber)' : 'var(--green)');
      var warnMsg = pct > 80
        ? '책상이 거의 꽉 찼습니다! 맨 앞 대화 내용이 밀려나 잊혀지거나 중간 누락이 발생하므로 지금 "새 채팅"을 여는 것이 좋습니다.'
        : (pct > 50
          ? '책상의 절반 이상을 사용 중입니다. 중요한 규칙은 질문 맨 뒤에 한 번 더 상기시켜 주세요.'
          : '여유로운 상태입니다. AI가 앞선 대화와 핵심 조건을 또렷하게 기억할 수 있습니다.');

      return (
        wiki.renderJumpBar('비교 & 오해') +
        wiki.renderHeroSection(
          u,
          '토큰은 AI가 읽는 글자 조각,<br/>컨텍스트 윈도우는 한 번에 펼치는 "작업 책상 크기"입니다.',
          'AI와 대화가 길어지다 보면 갑자기 맨 처음에 시킨 규칙을 까먹거나 속도가 느려집니다. 이 현상의 원인이 바로 토큰과 컨텍스트 윈도우 한계입니다.',
          [
            { k: '토큰 (Token) = 글자 레고 조각', v: 'AI는 단어 전체가 아니라 조각 단위로 읽고 과금합니다. 같은 뜻이라도 한글이 영어보다 약 1.5~2배 토큰을 더 소비합니다.' },
            { k: '컨텍스트 윈도우 = 작업 책상 넓이', v: '과거 대화 + 첨부 파일 + 현재 질문 + AI 답변까지 모두 합쳐 한 번에 기억하는 최대치입니다. 넘치면 옛날 내용부터 밀려 사라집니다.' },
            { k: '가장 실용적인 습관', v: '대화가 길어지거나 주제가 바뀌면 미련 없이 "새 채팅"을 여세요. 책상이 깨끗할수록 AI는 훨씬 똑똑하고 빨라집니다.' }
          ],
          ['LLM', '프롬프트', '스킬', 'SKILL.md']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">글자 조각(토큰)이 작업 책상(컨텍스트)에 쌓이고 밀려나는 구조</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">대화가 쌓일수록 책상이 차오르고, 한도를 넘으면 가장 오래된 맨 앞 내용부터 기억에서 사라집니다.</span><span class="hint-pill">각 블록을 클릭하면 설명 팝업이 열립니다</span></div>' +
            '<svg class="diag-svg" viewBox="0 0 1000 310">' +
              '<path class="flow-line" d="M 225 148 L 274 148" stroke="var(--blue)" stroke-width="2.5"/>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-3\',0)">' +
                '<rect x="24" y="60" width="200" height="176" rx="20" fill="var(--card)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<rect x="42" y="88" width="48" height="28" rx="6" fill="var(--blue-soft)"/><text x="66" y="106" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--blue)">고무</text>' +
                '<rect x="96" y="88" width="48" height="28" rx="6" fill="var(--green-soft)"/><text x="120" y="106" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--green)">내열</text>' +
                '<rect x="150" y="88" width="56" height="28" rx="6" fill="var(--amber-soft)"/><text x="178" y="106" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--amber)">120℃</text>' +
                '<text x="124" y="176" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">1. 토큰 분해</text>' +
                '<text x="124" y="199" text-anchor="middle" font-size="12" fill="var(--text-2)">문장을 퍼즐 조각화</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-3\',1)">' +
                '<rect x="278" y="38" width="444" height="220" rx="22" fill="var(--card)" stroke="var(--border-strong)" stroke-width="1.8"/>' +
                '<text x="500" y="68" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--blue)">2. 컨텍스트 윈도우 (작업 책상 전체 한도)</text>' +
                '<rect x="298" y="84" width="90" height="72" rx="10" fill="var(--red-soft)" stroke="var(--red)" stroke-dasharray="4 3"/>' +
                '<text x="343" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="var(--red)">옛 대화</text>' +
                '<text x="343" y="134" text-anchor="middle" font-size="10" fill="var(--text-2)">밀려남!</text>' +
                '<rect x="398" y="84" width="106" height="72" rx="10" fill="var(--card-2)"/>' +
                '<text x="451" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-1)">첨부 문서</text>' +
                '<rect x="514" y="84" width="92" height="72" rx="10" fill="var(--blue-soft)"/>' +
                '<text x="560" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--blue)">현재 질문</text>' +
                '<rect x="616" y="84" width="88" height="72" rx="10" fill="var(--green-soft)"/>' +
                '<text x="660" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--green)">AI 답변</text>' +
                '<text x="500" y="196" text-anchor="middle" font-size="12.5" fill="var(--text-2)">입력 + 과거 대화 + 출력까지 모두 합쳐 책상 크기를 공유</text>' +
                '<text x="500" y="220" text-anchor="middle" font-size="11.5" font-family="var(--font-mono)" fill="var(--text-3)">8K (소형 로컬) · 128K~200K (표준) · 1M+ (초장문)</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-3\',2)">' +
                '<rect x="756" y="38" width="220" height="102" rx="18" fill="var(--card)" stroke="var(--amber)" stroke-width="1.6"/>' +
                '<text x="866" y="76" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--amber)">3. 중간 누락 주의</text>' +
                '<text x="866" y="100" text-anchor="middle" font-size="11.5" fill="var(--text-2)">책상이 너무 꽉 차면</text>' +
                '<text x="866" y="118" text-anchor="middle" font-size="11.5" fill="var(--text-2)">가운데 조건을 놓침</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-3\',3)">' +
                '<rect x="756" y="156" width="220" height="102" rx="18" fill="var(--card)" stroke="var(--green)" stroke-width="1.6"/>' +
                '<text x="866" y="194" text-anchor="middle" font-size="14.5" font-weight="700" fill="var(--green)">4. 새 채팅 습관</text>' +
                '<text x="866" y="218" text-anchor="middle" font-size="11.5" fill="var(--text-2)">주제가 바뀌면 책상 비우기</text>' +
                '<text x="866" y="236" text-anchor="middle" font-size="11.5" fill="var(--text-2)">→ 속도·정확도 즉시 회복</text>' +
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
                '<thead><tr><th>컨텍스트 크기</th><th>한국어 A4 체감 분량</th><th>대표 활용처</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>8K (8,192)</td><td>약 A4 5~8장 분량</td><td>가벼운 로컬 AI(PC), 짧은 메일·질답</td></tr>' +
                  '<tr><td>128K ~ 200K</td><td>약 A4 80~150장 (책 반 권)</td><td>일반 클라우드 AI, 보고서·코드 프로젝트</td></tr>' +
                  '<tr><td>1M (100만)</td><td>약 A4 600~800장 (전공서 수 권)</td><td>방대한 규격서, 대규모 코드·영상 통째 분석</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. 아까 긴 HTML 코드를 업데이트할 때 왜 자꾸 끊기고 오류가 났나요?</div><div class="qa-a">한 번에 <strong>출력할 수 있는 최대 토큰 한도(Max Output Tokens)</strong>는 전체 책상 크기보다 훨씬 작기 때문입니다. 그래서 지금처럼 <code>index.html</code>과 <code>units/ch1.js</code>로 쪼개면 출력 한도에 걸리지 않고 안정적으로 확장됩니다!</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. 같은 내용인데 한국어가 영어보다 토큰을 더 많이 먹나요?</div><div class="qa-a"><strong>맞습니다.</strong> 영어는 단어 하나가 보통 1토큰이지만 한글은 음절 단위로 더 잘게 쪼개져 약 1.5~2배 토큰을 소비합니다. 다만 최신 모델들은 한국어 토크나이저가 많이 개선되었습니다.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">왼쪽에 문장을 직접 입력하거나 예시를 고르고, 대화 턴(반복 횟수)과 모델 책상 크기를 바꿔보며 토큰 수와 책상 점유율이 어떻게 변하는지 체험해 보세요.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>문장 입력 &amp; 책상 크기 선택</span><span style="color:var(--blue);">TOKENIZER</span></div>' +
              '<div class="lab-body">' +
                '<div class="btn-row">' +
                  '<button type="button" class="opt-btn" onclick="wikiAct(\'2-3\',\'setSample\',\'koShort\')">한글 문장</button>' +
                  '<button type="button" class="opt-btn" onclick="wikiAct(\'2-3\',\'setSample\',\'enShort\')">같은 뜻 영어</button>' +
                  '<button type="button" class="opt-btn" onclick="wikiAct(\'2-3\',\'setSample\',\'logLong\')">해석 에러 로그</button>' +
                '</div>' +
                '<textarea class="ios-input" rows="4" style="resize:vertical;" oninput="wikiAct(\'2-3\',\'setText\',this.value)">' + wiki.esc(s.text) + '</textarea>' +
                '<div>' +
                  '<div class="field-lbl">모델 책상 크기 (컨텍스트 한도)</div>' +
                  '<div class="btn-row">' +
                    '<button type="button" class="opt-btn ' + (s.limit === 8192 ? 'active' : '') + '" onclick="wikiAct(\'2-3\',\'setLimit\',8192)">8K (로컬 기본)</button>' +
                    '<button type="button" class="opt-btn ' + (s.limit === 128000 ? 'active' : '') + '" onclick="wikiAct(\'2-3\',\'setLimit\',128000)">128K (표준)</button>' +
                    '<button type="button" class="opt-btn ' + (s.limit === 1000000 ? 'active' : '') + '" onclick="wikiAct(\'2-3\',\'setLimit\',1000000)">1M (초장문)</button>' +
                  '</div>' +
                '</div>' +
                '<div>' +
                  '<div class="field-lbl">대화가 누적된 분량 시뮬레이션</div>' +
                  '<div class="btn-row">' +
                    '<button type="button" class="opt-btn ' + (s.turns === 1 ? 'active' : '') + '" onclick="wikiAct(\'2-3\',\'setTurns\',1)">1회 질문</button>' +
                    '<button type="button" class="opt-btn ' + (s.turns === 50 ? 'active' : '') + '" onclick="wikiAct(\'2-3\',\'setTurns\',50)">50회 긴 대화</button>' +
                    '<button type="button" class="opt-btn ' + (s.turns === 200 ? 'active' : '') + '" onclick="wikiAct(\'2-3\',\'setTurns\',200)">200회 대량 누적</button>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>실시간 토큰 &amp; 책상 점유율</span><span style="color:' + barCol + ';">' + pct + '% 사용</span></div>' +
              '<div class="lab-body">' +
                '<div style="padding:16px;border-radius:14px;background:var(--card-2);">' +
                  '<div style="font-size:12px;font-weight:700;color:var(--text-3);margin-bottom:4px;">예상 토큰 수</div>' +
                  '<div id="lab23Tokens" style="font-size:18px;font-weight:700;color:var(--text-1);margin-bottom:10px;">' + info.tokens.toLocaleString() + ' 토큰 (누적 ' + total.toLocaleString() + ' / ' + s.limit.toLocaleString() + ')</div>' +
                  '<div style="height:10px;border-radius:99px;background:var(--bg-elevated);overflow:hidden;margin-bottom:8px;">' +
                    '<div id="lab23Bar" style="height:100%;width:' + Math.max(2, pct) + '%;background:' + barCol + ';border-radius:99px;transition:width 0.2s;"></div>' +
                  '</div>' +
                  '<div id="lab23Stat" style="font-size:12.5px;color:var(--text-2);">글자 ' + info.chars + '자 · 한글 ' + info.koChars + '음절 · 영문/기호 ' + info.enWords + '덩어리 · 점유율 ' + pct + '%</div>' +
                '</div>' +
                '<div class="tip-box"><strong>상태 진단:</strong> ' + wiki.esc(warnMsg) + '</div>' +
                '<div class="tip-box"><strong>비교 팁:</strong> 위쪽에서 [한글 문장]과 [같은 뜻 영어] 버튼을 번갈아 눌러보면 영어보다 한글이 토큰을 더 많이 쓰는 차이를 바로 확인할 수 있습니다.</div>' +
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
                '<li><span class="sum-num">1</span><span><strong>토큰</strong>은 AI가 문장을 쪼개 읽고 비용을 매기는 글자 조각 단위입니다.</span></li>' +
                '<li><span class="sum-num">2</span><span><strong>컨텍스트 윈도우</strong>는 한 번에 기억하는 책상 크기이며, 꽉 차면 앞 대화부터 잊어버립니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>작업 주제가 바뀌면 <strong>새 채팅</strong>을 열고, 긴 파일은 모듈로 쪼개 넘기는 것이 가장 현명합니다.</span></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 2-4: 프롬프트 엔지니어링 실전 원칙
  // ===========================================================================
  function buildPrompt2_4(s) {
    var parts = [];
    if (s.role) parts.push('# 역할\n너는 자동차 고무 부품 설계 및 품질 검토 경력 15년 차 수석 엔지니어다.');
    parts.push('# 작업 목표\n아래 시험 성적서와 에러 메모를 검토해 주간 보고용 핵심 요약과 조치 방안을 작성해 줘.');
    if (s.context) parts.push('# 배경 맥락\n- 대상 부품: 스프링패드 상부 (EPDM 60, 요구 내열 120℃)\n- 보고 대상: 개발팀장 (바쁘므로 결론부터 30초 안에 파악할 수 있어야 함)');
    if (s.format) parts.push('# 출력 형식\n1) 맨 위에 핵심 결론 3줄 요약\n2) [항목 | 기준치 | 측정치 | 판정] 마크다운 표\n3) 즉시 확인해야 할 원인 후보 2가지');
    if (s.guard) parts.push('# 금지 및 안전 규칙\n- 단위는 mm, N, kgf, mm²만 사용한다.\n- 자료에 없는 수치는 절대 추측하지 말고 "확인 불가"라고 명시한다.');
    if (s.fewshot) parts.push('# 출력 예시 (Few-Shot)\n- 예시: [인장강도 | 12.0 MPa 이상 | 10.4 MPa | NG (원인: 가류 시간 부족 의심)]');
    return parts.join('\n\n');
  }

  W.registerUnit('2-4', {
    analogy: {
      tag: '2-4 역할 비유 · 신입 비서에게 건네는 "오해 없는 업무 지시서"',
      text: '"알아서 잘 써줘"라고 말하면 신입 비서가 매번 엉뚱한 보고서를 가져오듯, 역할(누구로서) · 맥락(누구에게) · 형식(어떤 표로) · 금지 규칙(절대 지어내지 말 것) 4가지를 딱 적어주는 기술이 프롬프트 엔지니어링입니다.'
    },
    videos: [
      { id: 'pGByFXOtAh8', title: '챗GPT 실력자 되는 법: 프롬프트 엔지니어링 기술 5가지 | 성능 146% 높이는 법', ch: '커리어해커 알렉스 · 18분' },
      { id: 'hLFnGFYJ3vs', title: '프롬프트 엔지니어링은 끝났습니다. 이제 AI는 "이렇게" 써야합니다.', ch: '커리어해커 알렉스 · 9분' }
    ],
    popups: [
      { step: '요소 1 · 역할과 맥락', title: '역할(Role) & 배경(Context)', desc: 'AI가 어떤 전문가 시각과 독자 눈높이로 답할지 기준선을 잡아줍니다. "팀장 보고용 1분 요약"과 "신입 교육용"은 완전히 다른 글이 나옵니다.', ex: '지시서 비유: "자동차 고무 설계 수석 엔지니어 입장에서 팀장님께 보고할 어조로 정리해 줘."' },
      { step: '요소 2 · 출력 구조 고정', title: '출력 양식 (Format)', desc: '줄글로 길게 늘어놓지 않도록 "3줄 결론 + 4열 마크다운 표 + 체크리스트"처럼 뼈대를 미리 못 박아 줍니다.', ex: '지시서 비유: 빈 종이를 주지 않고 우리 팀 표준 보고서 양식 틀을 먼저 건네는 것입니다.' },
      { step: '요소 3 · 예시 보여주기', title: '퓨샷 (Few-Shot 예시)', desc: '백 마디 설명보다 내가 원하는 결과물 예시 1~2줄을 직접 보여주면 AI가 말투·단위·길이를 95% 이상 똑같이 따라 합니다.', ex: '지시서 비유: "지난주에 잘 통과된 보고서 1장 줄 테니 딱 이 스타일대로 써와!"' },
      { step: '요소 4 · 금지 규칙과 검증', title: '제약 조건 & 단계적 사고', desc: '"모르면 확인 불가로 표기", "답하기 전 근거를 먼저 확인" 같은 안전장치로 그럴듯한 거짓말(환각)을 사전에 차단합니다.', ex: '지시서 비유: "숫자는 절대 임의로 반올림하거나 추정해서 채우지 말고 빈칸은 확인 불가로 적어."' }
    ],
    tools: [
      mkTool('프롬프트 자동 개선기', 'Anthropic Console Prompt Generator', ['입문 1순위', '무료 체험', '설치 불필요'],
        '내가 대충 한 줄로 적은 업무 목적을 넣으면 Anthropic 공식 설계 원칙(역할·XML 태그·예시·출력 규칙)에 맞춰 전문가급 프롬프트로 자동 재작성해 줍니다.',
        '어떻게 프롬프트를 구조화해야 할지 막막할 때 초안을 전문가 수준으로 업그레이드하고 싶을 때',
        'console.anthropic.com의 "Generate a prompt"에 원하는 업무를 한국어로 한 줄 적고 생성된 구조를 공부해 보세요.',
        '한 번 잘 다듬어 둔 프롬프트는 그대로 복사해 4-3에서 배운 SKILL.md로 저장하면 평생 재사용할 수 있습니다.'),
      mkTool('프롬프트 공식 교과서', 'Google / OpenAI / Anthropic 공식 가이드', ['참고 필독', '완전 무료', '웹 문서'],
        'AI 모델을 직접 만든 3대 본사가 공개한 가장 정확한 프롬프트 작성 원칙 문서입니다. 유행하는 과장된 팁 대신 실제로 검증된 기법만 모아두었습니다.',
        '인터넷에 떠도는 낡은 팁 말고 최신 모델에 진짜 통하는 정석 작성법을 확인하고 싶을 때',
        '구글 검색에 "Anthropic Prompt Engineering Overview" 또는 "Google Gemini Prompt Design"을 검색해 보세요.',
        '최신 추론 모델(Reasoning)에는 "단계별로 생각해"를 길게 쓰기보다 목표·제약·성공 기준을 명확히 주는 게 더 효과적입니다.'),
      mkTool('반복 프롬프트 무료 저장소', 'Gemini Gems / ChatGPT 커스텀 지침', ['실무 1순위', '무료 지원', '설치 불필요'],
        '매번 똑같은 긴 프롬프트를 복사·붙여넣기하지 않고, 전용 비서(예: "해석 로그 요약 비서", "영문 메일 교정 비서")로 저장해 클릭 한 번으로 불러옵니다.',
        '매주 반복해서 쓰는 주간보고·번역·로그 분석 프롬프트를 버튼 하나로 꺼내 쓰고 싶을 때',
        'Gemini 왼쪽 메뉴 "Gem 관리자"에서 새 Gem을 만들고 아래 체험실에서 완성한 지시서를 붙여넣어 저장하세요.',
        '팀 공용으로 확장하고 싶다면 같은 본문을 폴더 안의 SKILL.md 파일로 옮기면 됩니다.'),
      mkTool('단축어 프롬프트 자동 입력', 'Espanso / AutoHotkey (윈도우)', ['생산성 꿀팁', '무료', '윈도우 실행 가능'],
        '키보드로 ":요약"처럼 짧은 단축어만 치면 내가 미리 저장해 둔 10줄짜리 완벽한 프롬프트 템플릿이 어느 채팅창에나 0.1초 만에 자동 입력됩니다.',
        'ChatGPT, Gemini, Claude, 로컬 AI를 오가며 내 핵심 프롬프트를 매번 찾아 복사하기 귀찮을 때',
        '무료 오픈소스 Espanso를 윈도우에 깔고 자주 쓰는 프롬프트 3개만 ":sum", ":mail", ":code"로 등록해 보세요.',
        '특정 AI 서비스 하나에 묶이지 않고 메모장·아웃룩·모든 웹 AI 창에서 똑같이 작동하는 만능 무기입니다.'),
      mkTool('프롬프트 품질 자동 테스트', 'Promptfoo (오픈소스)', ['엔지니어 추천', '무료', '윈도우 실행 가능'],
        '내가 고친 프롬프트 v1과 v2를 테스트 케이스 20개에 동시에 돌려보고, 어느 버전이 단위 규칙과 정확도를 더 잘 지켰는지 점수표로 비교해 줍니다.',
        '사내 자동화나 스킬(SKILL.md)을 수정했는데 정말 이전보다 나아졌는지 감이 아니라 수치로 검증할 때',
        '터미널에서 "npx promptfoo@latest init"으로 간단한 YAML 평가표를 만들어 자동 비교를 돌려볼 수 있습니다.',
        '"느낌상 좋아진 것 같은데?"를 객관적 합격률(%)로 바꿔 주는 실무 프롬프트 엔지니어링의 핵심 도구입니다.'),
      mkTool('구분 기호 구조화 도구', 'Markdown / XML 태그 작성법', ['필수 습관', '무료', '설치 불필요'],
        '별도 프로그램이 아니라 `# 제목`, `- 목록`, `<참고자료>...</참고자료>`처럼 마크다운과 XML 태그로 지시문과 입력 데이터를 뚜렷하게 구분하는 기법입니다.',
        '긴 원문 자료를 붙여넣었는데 AI가 지시사항과 원문 내용을 헷갈려 엉뚱하게 답할 때',
        '원문은 항상 `"""` 또는 `<document> ... </document>`로 감싸고, 그 바깥에 내 요구사항을 적어보세요.',
        '특히 Claude와 Gemini는 XML 태그(`<rules>`, `<example>`)로 구역을 나눠주면 지시 이행률이 눈에 띄게 올라갑니다.'),
      mkTool('인기 유료 · 팀 프롬프트 라이브러리', 'Notion AI / Prompts.ai / LangSmith', ['인기 유료 TOP', '월 구독', '팀 협업'],
        '팀원들이 검증한 부서별 베스트 프롬프트(설변 검토·메일·보고서)를 버전별로 관리하고, 실행 결과를 추적·개선하는 상용 프롬프트 운영 플랫폼입니다.',
        '개인 메모장을 넘어 부서 전체가 같은 품질의 검증된 프롬프트를 공유·관리해야 할 때',
        '소규모 팀은 무료 Notion 페이지나 GitHub의 SKILL.md 폴더로 먼저 시작해 규칙이 굳어지면 전용 툴을 검토하세요.',
        '잘 만든 프롬프트 10개를 팀 위키에 모아두는 것만으로도 부서 전체의 AI 활용 격차가 절반으로 줄어듭니다.', 'paid'),
      mkTool('인기 유료 · 프롬프트 비교 · 실험실', 'OpenAI Playground / Anthropic Workbench', ['인기 유료 TOP', '종량제 API', '클라우드'],
        '실제 API 과금 환경에서 시스템 프롬프트, 모델 버전, Temperature, JSON 출력 강제 옵션을 정밀하게 테스트하고 바로 파이썬/JS 코드로 뽑아내는 공식 개발 환경입니다.',
        '채팅창 테스트를 마치고 사내 자동화 파이썬 스크립트나 웹앱에 들어갈 최종 프롬프트를 확정할 때',
        '테스트 용도로 $5 정도만 소액 충전해 두면 수백~수천 번의 프롬프트 실험을 여유롭게 돌릴 수 있습니다.',
        '우측 "View Code" 버튼을 누르면 방금 완성한 프롬프트 설정을 파이썬 코드로 즉시 복사할 수 있습니다.', 'paid'),
      mkTool('인기 유료 · 프롬프트 기반 앱 빌더', 'Lovable / v0 / Bolt.new', ['인기 유료 TOP', '월 구독', '설치 불필요'],
        '구조화된 요구사항 프롬프트를 입력하면 디자인과 코드가 완성된 웹앱을 실시간 미리보기로 즉시 생성·배포해 주는 최신 바이브 코딩 플랫폼입니다.',
        '프롬프트 설계 실력을 바로 눈에 보이는 사내 업무 툴이나 대시보드 시안으로 뽑아보고 싶을 때',
        '무료 일일 크레딧으로 먼저 [목적 · 화면 3구역 · 금지 규칙]을 담은 구조화 프롬프트를 넣어 차이를 체감해 보세요.',
        '프롬프트가 모호할수록 수정 크레딧을 낭비하게 되므로 첫 지시서를 꼼꼼히 쓰는 것이 비용 절감의 지름길입니다.', 'paid')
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
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('2-4');
      var promptText = buildPrompt2_4(s);
      var score = 20 + (s.role ? 15 : 0) + (s.context ? 15 : 0) + (s.format ? 20 : 0) + (s.guard ? 15 : 0) + (s.fewshot ? 15 : 0);
      var gradeColor = score >= 85 ? 'var(--green)' : (score >= 55 ? 'var(--blue)' : 'var(--red)');
      var gradeText = score >= 85 ? '실무 최상급 (' + score + '점)' : (score >= 55 ? '양호 (' + score + '점)' : '모호함 · 재작업 위험 (' + score + '점)');

      return (
        wiki.renderJumpBar('비교 & 오해') +
        wiki.renderHeroSection(
          u,
          '프롬프트는 마법 주문이 아니라<br/>AI 비서에게 건네는 "명확한 업무 지시서"입니다.',
          'AI 결과가 마음에 안 들 때 대부분 모델 성능 탓이 아니라 지시서가 너무 짧고 모호해서 생깁니다. 역할 · 맥락 · 출력 형식 · 금지 규칙 4칸만 채워도 결과 품질이 완전히 달라집니다.',
          [
            { k: '구체적인 4요소 공식', v: '① 누구 입장으로(역할) ② 누구에게 보고할지(맥락) ③ 어떤 표·길이로(형식) ④ 하지 말아야 할 것(금지 규칙)을 분리해 적습니다.' },
            { k: '백 마디 설명보다 1줄 예시 (Few-Shot)', v: '원하는 문체나 표 스타일의 샘플 1개만 붙여주면 AI가 의도를 오해할 확률이 극적으로 줄어듭니다.' },
            { k: '반복 지시서 → 스킬(SKILL.md)', v: '한 번 잘 먹힌 프롬프트는 매번 다시 치지 말고 Gem이나 4-3에서 배운 SKILL.md로 저장해 자산으로 쌓아둡니다.' }
          ],
          ['프롬프트', '스킬', 'SKILL.md', 'LLM']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">고품질 결과를 끌어내는 구조화 프롬프트 4단 조립도</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">막연한 한 줄 질문 대신 4개 블록을 쌓아 주면 AI가 한 번에 원하는 양식을 맞춥니다.</span><span class="hint-pill">각 블록을 클릭하면 설명 팝업이 열립니다</span></div>' +
            '<svg class="diag-svg" viewBox="0 0 1000 310">' +
              '<path class="flow-line" d="M 224 148 L 274 148" stroke="var(--blue)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 472 148 L 522 148" stroke="var(--amber)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 722 148 L 772 148" stroke="var(--green)" stroke-width="2.5"/>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-4\',0)">' +
                '<rect x="24" y="56" width="198" height="184" rx="20" fill="var(--card)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<rect x="44" y="84" width="158" height="44" rx="10" fill="var(--blue-soft)"/>' +
                '<text x="123" y="111" text-anchor="middle" font-size="13" font-weight="700" fill="var(--blue)">15년 차 수석 엔지니어</text>' +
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
                '<text x="623" y="122" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="#F5F5F7">1~2개 미리 보여주기</text>' +
                '<text x="623" y="178" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">3. 퓨샷 예시</text>' +
                '<text x="623" y="201" text-anchor="middle" font-size="12" fill="var(--text-2)">원하는 스타일 100% 복제</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-4\',3)">' +
                '<rect x="776" y="56" width="200" height="184" rx="20" fill="var(--card)" stroke="var(--green)" stroke-width="1.8"/>' +
                '<rect x="798" y="84" width="156" height="48" rx="10" fill="var(--green-soft)"/>' +
                '<text x="876" y="105" text-anchor="middle" font-size="12" font-weight="700" fill="var(--green)">추측 금지 · 단위 고정</text>' +
                '<text x="876" y="123" text-anchor="middle" font-size="11" fill="var(--text-2)">모르면 "확인 불가"</text>' +
                '<text x="876" y="178" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--green)">4. 안전 · 금지 규칙</text>' +
                '<text x="876" y="201" text-anchor="middle" font-size="12" fill="var(--text-2)">거짓말(환각) 사전 차단</text>' +
              '</g>' +
            '</svg>' +
          '</div>' +
        '</section>' +

        '<section id="sec-compare" class="section-block">' +
          '<div class="eyebrow">BEFORE &amp; AFTER · Q&amp;A</div>' +
          '<h2 class="sec-title">나쁜 프롬프트 vs 좋은 프롬프트 실전 비교</h2>' +
          '<div class="two-col">' +
            '<div class="card-panel">' +
              '<table class="cmp-table">' +
                '<thead><tr><th>구분</th><th>아쉬운 지시 (Before)</th><th>실무 지시 (After)</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>문서 요약</td><td>"이거 정리해 줘"</td><td>"팀장 보고용으로 결론 3줄 + 리스크 표로 요약해 줘"</td></tr>' +
                  '<tr><td>수치 검토</td><td>"이상한 거 찾아줘"</td><td>"120℃ 초과 항목만 뽑고 근거 없는 추측은 확인 불가로 써"</td></tr>' +
                  '<tr><td>화면 수정</td><td>"더 예쁘게 고쳐줘"</td><td>"불필요한 테두리 박스를 빼고 단색 아이콘과 여백을 넓혀줘"</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. 프롬프트는 무조건 길게 쓸수록 좋은가요?</div><div class="qa-a"><strong>아닙니다!</strong> 불필요한 미사여구보다 <strong>핵심 목표 · 출력 양식 · 금지 규칙</strong> 3가지를 짧고 명확한 항목(글머리 기호)으로 나누어 적는 것이 훨씬 잘 먹힙니다.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. AI에게 정중하게 부탁하면 답변이 더 좋아지나요?</div><div class="qa-a">예의 여부 자체보다 <strong>지시가 얼마나 명확하고 모순이 없는지</strong>가 핵심입니다. "부탁해"를 붙이는 것보다 "예시 1줄"을 덧붙이는 것이 10배 효과적입니다.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">왼쪽에서 프롬프트 구성 요소를 하나씩 켜고 꺼보세요. 막연한 한 줄 지시가 실무에서 바로 복사해 쓸 수 있는 정밀 업무 지시서로 바뀌는 과정을 확인할 수 있습니다.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>프롬프트 조립 블록</span><div class="btn-row"><button type="button" class="pill-btn" style="padding:3px 9px;font-size:11.5px;" onclick="wikiAct(\'2-4\',\'resetWeak\')">모호한 1줄</button><button type="button" class="pill-btn primary" style="padding:3px 9px;font-size:11.5px;" onclick="wikiAct(\'2-4\',\'setFull\')">풀 옵션</button></div></div>' +
              '<div class="lab-body">' +
                '<label class="ios-toggle-row"><span><strong>1. 역할 지정 (Role)</strong> · 15년 차 수석 엔지니어</span><input type="checkbox" class="ios-switch" ' + (s.role ? 'checked' : '') + ' onchange="wikiAct(\'2-4\',\'toggle\',\'role\')" /></label>' +
                '<label class="ios-toggle-row"><span><strong>2. 배경 맥락 (Context)</strong> · 대상 부품과 보고 대상</span><input type="checkbox" class="ios-switch" ' + (s.context ? 'checked' : '') + ' onchange="wikiAct(\'2-4\',\'toggle\',\'context\')" /></label>' +
                '<label class="ios-toggle-row"><span><strong>3. 출력 형식 (Format)</strong> · 3줄 결론 + 마크다운 표</span><input type="checkbox" class="ios-switch" ' + (s.format ? 'checked' : '') + ' onchange="wikiAct(\'2-4\',\'toggle\',\'format\')" /></label>' +
                '<label class="ios-toggle-row"><span><strong>4. 안전 규칙 (Guardrail)</strong> · 단위 고정 + 확인 불가</span><input type="checkbox" class="ios-switch" ' + (s.guard ? 'checked' : '') + ' onchange="wikiAct(\'2-4\',\'toggle\',\'guard\')" /></label>' +
                '<label class="ios-toggle-row"><span><strong>5. 예시 제공 (Few-Shot)</strong> · 원하는 출력 샘플 1줄</span><input type="checkbox" class="ios-switch" ' + (s.fewshot ? 'checked' : '') + ' onchange="wikiAct(\'2-4\',\'toggle\',\'fewshot\')" /></label>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span style="color:' + gradeColor + ';">' + gradeText + '</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'2-4\',\'copyPrompt\')">프롬프트 복사</button></div>' +
              '<div class="lab-body">' +
                '<pre class="code-pre">' + wiki.esc(promptText) + '</pre>' +
                '<div class="tip-box"><strong>실전 활용:</strong> 지금 복사한 지시서를 4-3에서 배운 <code>SKILL.md</code>나 Gemini Gem에 넣어두면 매주 성적서만 붙여넣어도 동일한 품질의 보고서가 나옵니다.</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-tools" class="section-block">' +
          '<div class="eyebrow">TOOLKIT &amp; SUMMARY</div>' +
          '<h2 class="sec-title">상황별 추천 도구 (무료 최우선 · 인기 유료) &amp; 핵심 요약</h2>' +
          '<div class="tools-grid">' +
            wiki.renderToolDirectory('2-4') +
            '<div class="card-panel">' +
              '<div class="panel-heading"><span>오늘 기억할 3줄 핵심</span></div>' +
              '<ul class="sum-list">' +
                '<li><span class="sum-num">1</span><span>좋은 프롬프트는 <strong>역할 · 맥락 · 출력 형식 · 금지 규칙</strong> 4가지를 깔끔하게 나눈 지시서입니다.</span></li>' +
                '<li><span class="sum-num">2</span><span>설명을 길게 늘이는 것보다 원하는 결과 <strong>예시 1줄(Few-Shot)</strong>을 보여주는 게 훨씬 강력합니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>잘 통하는 프롬프트는 매번 다시 쓰지 말고 <strong>Gem이나 SKILL.md</strong>로 저장해 재사용하세요.</span></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 2-5: VLM과 이미지·도면 이해 원리
  // ===========================================================================
  var INPUTS_2_5 = {
    drawing: {
      label: '설변 전후 2D 도면 비교',
      best: 'VLM + 고해상도 영역 확대(Crop) + 사람 최종 검수',
      textLlm: '처리 불가 (이미지 자체를 볼 수 없음)',
      ocr: '글자와 숫자만 흩어져 뽑히므로 어느 치수가 어느 구멍·단면인지 공간 위치 관계가 깨집니다.',
      vlm: '두 도면을 나란히 보고 "우측 상단 볼트 홀 지름이 Ø8.0 → Ø8.5로 변경, 재질 표기 EPDM→FKM 변경"처럼 위치와 문맥을 함께 비교합니다.',
      caution: '초소형 공차(±0.05)나 흐린 숫자는 VLM도 오독할 수 있으므로 전체 도면 1장만 넣지 말고 "변경 의심 구역을 확대 캡처"해서 함께 넘겨야 정확합니다!'
    },
    table: {
      label: '스캔된 PDF 시험 성적서 표',
      best: 'VLM(또는 레이아웃 OCR) → 마크다운 표/CSV 변환',
      textLlm: '복사되지 않는 스캔 PDF 이미지는 읽지 못합니다.',
      ocr: '글자는 읽지만 병합된 셀(가로·세로 합쳐진 표)의 줄이 밀려 숫자가 엉뚱한 열에 들어가는 오류가 잦습니다.',
      vlm: '표의 선과 병합 구조를 눈으로 그대로 이해해 정확한 행·열 마크다운 표나 엑셀용 CSV로 복원합니다.',
      caution: '변환 후에는 반드시 "행 합계나 주요 핵심 치수 2~3개"를 원본 PDF와 눈으로 대조해 0/O, 1/l 오독을 점검하세요.'
    },
    defect: {
      label: '고무 부품 표면 균열·오염 사진',
      best: '정밀 전수검사는 전용 비전 모델(YOLO/CNN), 초기 분류·설명은 VLM',
      textLlm: '사진을 볼 수 없어 분석 불가',
      ocr: '글자가 없는 제품 표면 사진이므로 전혀 쓸모가 없습니다.',
      vlm: '사진을 보고 "우측 테두리 부근에 약 3mm 길이의 표면 찢어짐 의심 흔적이 보입니다"처럼 자연어로 설명·1차 분류합니다.',
      caution: '0.1초 단위로 수만 개를 검사하는 생산 라인에는 VLM이 느리고 비싸므로 전용 비전 딥러닝(YOLO/CNN)이 적합합니다.'
    },
    ui: {
      label: '에러 화면 캡처 · 웹 UI 디자인 시안',
      best: 'VLM (바이브 코딩·디버깅 최강 활용처)',
      textLlm: '화면이 어떻게 깨졌는지 글로 길게 설명해야 해서 전달이 어렵습니다.',
      ocr: '에러 문장 텍스트는 뽑지만 버튼이 겹쳤거나 여백이 어긋난 시각 레이아웃 문제는 전혀 알지 못합니다.',
      vlm: '스크린샷 한 장만 붙여넣어도 "모바일에서 상단 버튼이 줄바꿈되어 겹쳤네요. CSS flex-wrap을 수정할게요"라고 즉시 원인을 짚습니다.',
      caution: '화면 캡처와 함께 F12 콘솔 에러 문장을 같이 주면 디버깅 성공률이 2배 이상 올라갑니다.'
    }
  };

  W.registerUnit('2-5', {
    analogy: {
      tag: '2-5 역할 비유 · 글만 읽는 비서(LLM)에게 "눈(시각 통역사)"을 달아준 VLM',
      text: '텍스트만 읽던 LLM 두뇌 앞에 사진·도면을 잘게 쪼개 이해하는 시각 인코더(눈)와 통역사(프로젝터)를 연결해, 도면·표·에러 캡처를 직접 보고 대화하게 만든 것이 멀티모달 VLM입니다.'
    },
    videos: [
      { id: '6QxSsul4bN0', title: 'Vision Language Model (VLM) 간단히 알아보기', ch: '코드없는 프로그래밍 · 8분' },
      { id: 'xRNPxMXO3tQ', title: '[인공지능 기초] 멀티모달 LLM의 개념과 기술, AI가 변화를 이끄는 방법', ch: '한국딥러닝 · 7분' },
      { id: '-OTe_LA0kXw', title: '언어 모델은 사진을 어떻게 읽을까? | VLM·LLaVA의 프로젝터 원리', ch: '재밌게배우는코딩 · 6분' }
    ],
    popups: [
      { step: '01 · 이미지를 타일로 쪼개기', title: '비전 인코더 (AI의 눈 · ViT)', desc: '사진이나 도면을 바둑판 모양의 작은 사각형 조각(패치)으로 나누어 선, 도형, 글자 모양, 위치 정보를 숫자 벡터로 뽑아냅니다.', ex: '눈 비유: 눈의 망막이 도면 전체의 선·표·색상 배치를 한꺼번에 포착해 신호로 바꾸는 단계입니다.' },
      { step: '02 · 시각→언어 통역사', title: '프로젝터 (멀티모달 어댑터)', desc: '눈(비전 인코더)이 뽑은 이미지 숫자를 두뇌(LLM)가 이해할 수 있는 "시각 토큰" 언어로 번역해 넘겨주는 핵심 다리입니다.', ex: '눈 비유: 망막의 빛 신호를 뇌의 언어 영역이 알아듣는 신호로 바꿔주는 시신경 통역사입니다.' },
      { step: '03 · 글 + 그림 동시 이해', title: 'LLM 두뇌 결합 (멀티모달 추론)', desc: '번역된 시각 토큰과 내가 타이핑한 질문 토큰을 한 책상(컨텍스트) 위에 함께 놓고 종합적으로 추론해 답합니다.', ex: '눈 비유: 도면을 눈으로 보면서 동시에 옆에 적힌 "공차 변경 여부 확인해 줘" 지시를 머리로 함께 판단합니다.' },
      { step: '04 · 도면 실전 정확도 팁', title: '해상도 한계 & 확대 크롭(Crop)', desc: 'A3 대형 도면 전체를 한 장으로 압축해 넣으면 아주 작은 치수 숫자가 뭉개집니다. 전체 도면 1장 + 핵심 구역 확대 캡처를 함께 넣어야 정확도가 급상승합니다.', ex: '눈 비유: 멀리서 큰 도면 전체를 훑어본 뒤, 중요한 치수 칸은 돋보기로 확대해서 다시 확인하는 것과 같습니다.' }
    ],
    tools: [
      mkTool('이미지 · PDF 표 이해 최상위', 'Google Gemini (멀티모달 무료)', ['입문 1순위', '무료 플랜', '설치 불필요'],
        '복잡한 PDF 시험 성적서 표, 그래프, 도면 캡처, 심지어 짧은 공정 동영상까지 통째로 이해하는 멀티모달 성능이 매우 뛰어납니다.',
        '스캔된 PDF 표를 엑셀용 표로 옮기거나, 두 장의 캡처 화면 차이를 빠르게 비교하고 싶을 때',
        '채팅창에 PDF나 캡처 이미지를 올리고 "병합된 셀 구조를 유지해 마크다운 표로 추출해 줘"라고 입력해 보세요.',
        '도면처럼 글씨가 아주 작은 이미지는 영역을 2~4등분으로 확대 캡처해 올리면 오독이 크게 줄어듭니다.'),
      mkTool('UI 캡처 · 코드 디버깅 강자', 'Claude (비전 분석)', ['UI·도면 추천', '무료 플랜', '설치 불필요'],
        '웹 화면 스크린샷을 보고 디자인 여백·정렬 오류를 짚어내거나, 손으로 그린 화면 스케치를 실제 HTML 코드로 바꿔주는 시각→코드 변환 능력이 탁월합니다.',
        '종이에 대충 그린 업무 툴 화면 스케치를 HTML 코드로 만들거나, 깨진 UI 화면을 캡처해 고치고 싶을 때',
        '화면이 이상한 부분을 윈도우 캡처 도구(Win + Shift + S)로 잘라 채팅창에 Ctrl + V로 바로 붙여넣어 보세요.',
        '스케치 사진에 버튼 이름과 기능을 한글로 또렷하게 적어두면 한 번에 원하는 화면이 나옵니다.'),
      mkTool('사내 기밀용 무료 로컬 VLM', 'Qwen2.5-VL / Gemma 3 (Ollama · LM Studio)', ['보안 최강', '완전 무료', '윈도우 실행 가능'],
        '사내 기밀 도면이나 성적서 이미지를 외부 클라우드로 한 픽셀도 보내지 않고 내 윈도우 PC 안에서 직접 보고 텍스트·표를 뽑아내는 최신 오픈소스 VLM입니다.',
        '외부 전송이 엄격히 금지된 회사 도면, 제품 사진, 시험 성적서를 로컬 PC에서 안전하게 분석할 때',
        'LM Studio 또는 Ollama에서 "qwen2.5vl"이나 "gemma3" 비전 지원 모델을 내려받아 이미지를 첨부해 보세요.',
        '특히 Qwen2.5-VL 계열은 한글·영문 문서 표와 도면 내 작은 글자 판독 성능이 오픈소스 중 최상위권입니다.'),
      mkTool('문서 · 표 정밀 파싱 오픈소스', 'Docling (IBM) / MinerU', ['엔지니어 강추', '완전 무료', '윈도우 실행 가능'],
        '복잡한 2단 편집 기술 문서, 수식, 병합 표가 섞인 PDF를 AI(RAG)가 먹기 좋은 깔끔한 마크다운과 JSON으로 정밀 변환해 주는 최신 오픈소스 문서 파서입니다.',
        '수십~수백 페이지 사내 매뉴얼·규격서 PDF를 일괄 변환해 RAG 검색용 텍스트로 구축할 때',
        '파이썬에서 "pip install docling" 설치 후 5줄 코드로 PDF를 마크다운으로 자동 변환할 수 있습니다.',
        '단순 OCR보다 표 구조 보존력이 월등히 높아 7-3 사내 기술 문서 RAG 구축의 핵심 재료 도구입니다.'),
      mkTool('초경량 무료 다국어 OCR', 'PaddleOCR / EasyOCR', ['오픈소스', '무료', '윈도우 실행 가능'],
        '무거운 VLM 대신 가벼운 PC에서도 초고속으로 수천 장 이미지 속 글자와 좌표(어디에 적힌 글자인지)를 뽑아내는 대표 오픈소스 OCR 엔진입니다.',
        '수백 장의 영수증·성적서·라벨에서 정해진 위치의 글자와 숫자만 빠르게 일괄 추출할 때',
        '파이썬으로 폴더 내 이미지를 순회하며 글자와 박스 좌표를 CSV로 뽑는 자동화 스크립트에 붙입니다.',
        '단순 글자 뽑기는 OCR이 빠르고 싸며, 그림의 의미나 두 도면의 맥락 비교가 필요할 때 VLM을 씁니다.'),
      mkTool('화면 즉시 캡처 (윈도우 내장)', 'Windows 캡처 도구 (Win + Shift + S)', ['기본 내장', '무료', '윈도우 실행 가능'],
        '도면의 특정 치수 구역이나 에러 팝업만 고해상도로 깔끔하게 잘라 클립보드에 복사하고, 자체 텍스트 추출(OCR) 기능까지 내장된 윈도우 필수 도구입니다.',
        '전체 도면 대신 VLM이 정확히 읽을 수 있도록 중요한 공차·표 영역만 확대 캡처해 넘길 때',
        'Win + Shift + S로 구역을 드래그한 뒤 AI 채팅창에서 바로 Ctrl + V를 누르면 파일 저장 없이 즉시 첨부됩니다.',
        '최신 윈도우 11 캡처 도구의 "텍스트 작업" 버튼을 누르면 이미지 속 글자를 오프라인에서 바로 복사할 수도 있습니다.'),
      mkTool('인기 유료 · 고정밀 멀티모달 분석', 'ChatGPT Plus / Claude Pro / Gemini Pro', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        '무료 버전의 이미지 첨부 횟수 제한을 풀고, 최상위 대형 비전 모델로 고해상도 차트·도면·다중 이미지를 연속 비교 분석할 수 있는 대표 유료 플랜입니다.',
        '매일 다수의 성적서·그래프·UI 화면·설변 도면 캡처를 업무에 본격 투입할 때',
        '도면 비교처럼 정밀도가 중요한 작업은 "차이점 표를 만든 뒤, 원본에서 다시 한 번 검증해 줘" 2단계 지시가 효과적입니다.', 'paid'),
      mkTool('인기 유료 · 문서·표 전문 클라우드 파서', 'Upstage Document Parse / LlamaParse', ['인기 유료 TOP', '종량제 API', '한국어 강점'],
        '한국어 공문서·스캔 성적서·복잡한 표와 도표가 섞인 PDF를 HTML/마크다운으로 업계 최고 수준의 정확도로 변환해 주는 전문 문서 AI API입니다.',
        '오픈소스 OCR로 자꾸 표가 깨지는 까다로운 사내 한글 PDF·스캔 보고서를 대량 자동 처리해야 할 때',
        '웹 데모 페이지(Upstage Console 등)에서 샘플 성적서 1장을 무료 테스트해 보고 정확도를 먼저 비교해 보세요.',
        '문서 파싱 품질이 RAG 답변 정확도의 절반 이상을 결정하므로, 문서 자동화 파이프라인에서 투자 가치가 높습니다.', 'paid'),
      mkTool('인기 유료 · 산업용 비전 검사 플랫폼', 'Roboflow / LandingLens', ['인기 유료 TOP', '비전 특화', '클라우드'],
        '제조 현장의 고무·금속 부품 불량 사진에 라벨을 붙이고 전용 비전 딥러닝(YOLO 등) 결함 탐지 모델을 노코드로 학습·배포하는 대표 산업 비전 플랫폼입니다.',
        'VLM이 아닌 0.05초 실시간 생산 라인 외관 결함 자동 검사 시스템을 파일럿 구축할 때',
        'Roboflow 무료 플랜으로 불량 사진 50장에 박스를 쳐서 자동 학습과 실시간 탐지 성능을 먼저 검증해 볼 수 있습니다.',
        '현장 조명과 카메라 각도를 일정하게 고정하는 것이 AI 모델 튜닝보다 검사 정확도를 훨씬 크게 올립니다.', 'paid')
    ],
    initialState: { kind: 'drawing' },
    handlers: {
      setKind: function (s, wiki, key) { s.kind = key; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('2-5');
      var cur = INPUTS_2_5[s.kind] || INPUTS_2_5.drawing;

      return (
        wiki.renderJumpBar('비교 & 오해') +
        wiki.renderHeroSection(
          u,
          'VLM은 글만 읽던 AI 두뇌(LLM)에<br/>사진·표·도면을 직접 보는 "눈"을 연결한 모델입니다.',
          '기존 OCR은 이미지 속 글자만 기계적으로 타이핑해 표 구조나 도면 맥락이 깨지기 쉬웠습니다. VLM(Vision Language Model)은 그림의 공간 배치와 의미를 함께 이해해 비교·설명까지 수행합니다.',
          [
            { k: 'VLM = 눈(비전 인코더) + 통역사 + 두뇌(LLM)', v: '이미지를 작은 타일로 쪼개 시각 토큰으로 번역한 뒤, 내 텍스트 질문과 한꺼번에 이해해 답변합니다.' },
            { k: 'OCR vs VLM 결정적 차이', v: 'OCR은 "적혀 있는 글자 그대로 뽑기"에 특화되고, VLM은 "이 도면 두 장에서 무엇이 바뀌었는지 설명하기"까지 해냅니다.' },
            { k: '엔지니어링 도면 활용 시 핵심 주의', v: '큰 도면을 통째로 넣으면 작은 공차(±0.05)가 흐려져 오독할 수 있습니다. 반드시 핵심 영역을 확대 캡처하고 최종 치수는 사람이 검수하세요.' }
          ],
          ['VLM', 'OCR', 'LLM', '프롬프트']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">사진·도면이 VLM의 눈과 통역사를 거쳐 답변이 되는 4단계</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">이미지가 언어 토큰과 같은 형태로 번역되어 LLM 두뇌 안에서 질문과 합쳐지는 원리입니다.</span><span class="hint-pill">각 단계를 클릭하면 설명 팝업이 열립니다</span></div>' +
            '<svg class="diag-svg" viewBox="0 0 1000 310">' +
              '<path class="flow-line" d="M 224 148 L 274 148" stroke="var(--blue)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 472 148 L 522 148" stroke="var(--amber)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 722 148 L 772 148" stroke="var(--green)" stroke-width="2.5"/>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-5\',0)">' +
                '<rect x="24" y="56" width="198" height="184" rx="20" fill="var(--card)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<rect x="64" y="78" width="118" height="68" rx="8" fill="var(--blue-soft)" stroke="var(--blue)"/>' +
                '<path d="M103 78v68M143 78v68M64 101h118M64 124h118" stroke="var(--blue)" stroke-width="1" opacity="0.6"/>' +
                '<text x="123" y="182" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">1. 비전 인코더</text>' +
                '<text x="123" y="205" text-anchor="middle" font-size="12" fill="var(--text-2)">도면을 타일(패치)로 인식</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-5\',1)">' +
                '<rect x="278" y="56" width="192" height="184" rx="20" fill="var(--card)" stroke="var(--amber)" stroke-width="1.8"/>' +
                '<rect x="304" y="88" width="140" height="46" rx="10" fill="var(--amber-soft)"/>' +
                '<text x="374" y="109" text-anchor="middle" font-size="12" font-weight="700" fill="var(--amber)">시각 → 언어 번역</text>' +
                '<text x="374" y="126" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="var(--text-2)">Projector</text>' +
                '<text x="374" y="182" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">2. 시각 통역사</text>' +
                '<text x="374" y="205" text-anchor="middle" font-size="12" fill="var(--text-2)">시각 토큰으로 변환</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-5\',2)">' +
                '<rect x="526" y="56" width="194" height="184" rx="20" fill="var(--card)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<rect x="546" y="80" width="70" height="48" rx="8" fill="var(--amber-soft)"/><text x="581" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="var(--amber)">그림 토큰</text>' +
                '<rect x="626" y="80" width="74" height="48" rx="8" fill="var(--blue-soft)"/><text x="663" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="var(--blue)">질문 토큰</text>' +
                '<text x="623" y="182" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">3. LLM 통합 추론</text>' +
                '<text x="623" y="205" text-anchor="middle" font-size="12" fill="var(--text-2)">그림과 질문을 함께 판단</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-5\',3)">' +
                '<rect x="776" y="56" width="200" height="184" rx="20" fill="var(--card)" stroke="var(--green)" stroke-width="1.8"/>' +
                '<rect x="798" y="82" width="156" height="52" rx="10" fill="var(--green-soft)"/>' +
                '<text x="876" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="var(--green)">확대 크롭 + 사람 검수</text>' +
                '<text x="876" y="123" text-anchor="middle" font-size="11" fill="var(--text-2)">미세 치수 오독 방지</text>' +
                '<text x="876" y="182" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--green)">4. 도면·표 분석 완료</text>' +
                '<text x="876" y="205" text-anchor="middle" font-size="12" fill="var(--text-2)">비교표 · 마크다운 출력</text>' +
              '</g>' +
            '</svg>' +
          '</div>' +
        '</section>' +

        '<section id="sec-compare" class="section-block">' +
          '<div class="eyebrow">COMPARE &amp; Q&amp;A</div>' +
          '<h2 class="sec-title">OCR vs VLM vs 전용 비전 AI 비교</h2>' +
          '<div class="two-col">' +
            '<div class="card-panel">' +
              '<table class="cmp-table">' +
                '<thead><tr><th>기술</th><th>강점</th><th>한계 · 어울리는 곳</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>OCR</td><td>가볍고 초고속 · 대량 문자 추출</td><td>표 구조·도면 맥락 이해 약함 (영수증·텍스트화)</td></tr>' +
                  '<tr><td>VLM</td><td>표·그래프·도면·UI 맥락을 종합 이해</td><td>초미세 숫자 오독 가능, 실시간 고속 검사엔 느림</td></tr>' +
                  '<tr><td>전용 비전(YOLO)</td><td>0.05초 고속 · 미세 결함 정밀 검출</td><td>직접 불량 사진 라벨링·학습 필요 (생산 라인)</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. CAD 도면 PDF를 VLM에 넣으면 100% 정확하게 치수를 비교해 주나요?</div><div class="qa-a"><strong>아직 100%는 아닙니다!</strong> 굵직한 형상 변화, 표제란(재질·버전), 주석 비교는 매우 잘하지만 아주 작은 공차(±0.02)나 겹친 치수선은 놓칠 수 있어 <strong>1차 체크리스트 보조 + 확대 캡처 + 엔지니어 최종 확인</strong> 조합이 정석입니다.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. 도면이 사내 기밀이라 클라우드 VLM에 올릴 수 없어요.</div><div class="qa-a">3장에서 다룰 <strong>로컬 VLM(Qwen2.5-VL 등)</strong>을 내 PC나 사내 GPU 서버에 띄우면 인터넷 없이도 스캔 표와 도면 캡처를 안전하게 분석할 수 있습니다.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">왼쪽에서 실무 입력 자료를 선택해 보세요. 일반 텍스트 LLM, 전통 OCR, 멀티모달 VLM이 같은 자료를 어떻게 다르게 처리하는지 한눈에 비교할 수 있습니다.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>실무 이미지 · 문서 입력 선택</span><span style="color:var(--blue);">INPUT TYPE</span></div>' +
              '<div class="lab-body">' +
                '<div class="btn-row">' +
                  Object.keys(INPUTS_2_5).map(function (k) {
                    return '<button type="button" class="opt-btn ' + (s.kind === k ? 'active' : '') + '" onclick="wikiAct(\'2-5\',\'setKind\',\'' + k + '\')">' + wiki.esc(INPUTS_2_5[k].label) + '</button>';
                  }).join('') +
                '</div>' +
                '<div style="padding:14px 16px;border-radius:14px;background:var(--card-2);border-left:4px solid var(--green);">' +
                  '<div style="font-size:12px;font-weight:700;color:var(--green);margin-bottom:4px;">실무 추천 접근법</div>' +
                  '<div style="font-size:15.5px;font-weight:700;color:var(--text-1);">' + wiki.esc(cur.best) + '</div>' +
                '</div>' +
                '<div class="tip-box"><strong>현장 주의사항:</strong> ' + wiki.esc(cur.caution) + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>기술별 처리 결과 비교</span><span style="color:var(--green);">VLM vs OCR</span></div>' +
              '<div class="lab-body">' +
                '<div class="tip-box"><strong>일반 텍스트 LLM:</strong><br/>' + wiki.esc(cur.textLlm) + '</div>' +
                '<div class="tip-box"><strong>전통 OCR:</strong><br/>' + wiki.esc(cur.ocr) + '</div>' +
                '<div class="tip-box" style="border-left:3px solid var(--blue);"><strong>멀티모달 VLM:</strong><br/>' + wiki.esc(cur.vlm) + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-tools" class="section-block">' +
          '<div class="eyebrow">TOOLKIT &amp; SUMMARY</div>' +
          '<h2 class="sec-title">상황별 추천 도구 (무료 최우선 · 인기 유료) &amp; 핵심 요약</h2>' +
          '<div class="tools-grid">' +
            wiki.renderToolDirectory('2-5') +
            '<div class="card-panel">' +
              '<div class="panel-heading"><span>오늘 기억할 3줄 핵심</span></div>' +
              '<ul class="sum-list">' +
                '<li><span class="sum-num">1</span><span><strong>VLM</strong>은 비전 인코더(눈)와 통역사를 붙여 사진·표·도면을 글과 함께 이해하는 AI입니다.</span></li>' +
                '<li><span class="sum-num">2</span><span>단순 글자 뽑기는 <strong>OCR</strong>, 표 구조·도면 비교·UI 디버깅은 <strong>VLM</strong>이 훨씬 강력합니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>도면 분석 시에는 <strong>핵심 구역 확대 캡처 + 엔지니어 최종 확인</strong>을 반드시 병행하세요.</span></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });
})(window.WIKI);
