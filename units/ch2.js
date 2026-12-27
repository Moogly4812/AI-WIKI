/**
 * 나만의 IT·AI 백과사전 — CHAPTER 02 모듈 (units/ch2.js)
 * 포함 단원: 2-1 ~ 2-9 (CHAPTER 02 전체 풀버전 완료)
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

  // ===========================================================================
  // UNIT 2-6: 환각(Hallucination) 원인과 방지
  // ===========================================================================
  function evalHallucination2_6(s) {
    var risk = 90 - (s.attachDoc ? 35 : 0) - (s.sayUnknown ? 25 : 0) - (s.citeSource ? 18 : 0) - (s.lowTemp ? 10 : 0);
    if (risk < 2) risk = 2;
    var color = risk <= 15 ? 'var(--green)' : (risk <= 45 ? 'var(--amber)' : 'var(--red)');
    var label = risk <= 15 ? '매우 안전 (위험도 ' + risk + '%)' : (risk <= 45 ? '주의 필요 (위험도 ' + risk + '%)' : '환각 고위험 (위험도 ' + risk + '%)');

    var answer = '';
    if (!s.attachDoc && !s.sayUnknown) {
      answer =
        '[환각 발생 예시 — 존재하지 않는 규격 지어냄!]\n' +
        '"당사 신형 패드 SP-999의 내열 한계는 ISO-99881 규격에 따라 165℃이며, 2025년 3월 개정판 14페이지에 명시되어 있습니다."\n\n' +
        '→ 실제 검증: SP-999 규격서도, ISO-99881 번호도 모두 LLM이 그럴듯하게 지어낸 가짜 정보입니다!';
    } else if (!s.attachDoc && s.sayUnknown) {
      answer =
        '[환각 차단 성공 — 솔직한 거절]\n' +
        '"제공된 자료에 SP-999 부품의 내열 한계 정보가 없어 확인 불가합니다. 사내 시험 성적서나 규격서 원문을 첨부해 주시면 정확히 정리해 드리겠습니다."';
    } else if (s.attachDoc && !s.citeSource) {
      answer =
        '[근거 기반 답변 (출처 미표기)]\n' +
        '"첨부된 사내 규격서 기준, SP-999(EPDM 특수배합)의 연속 내열 한계는 135℃입니다."\n\n' +
        '→ 개선 여지: 수치는 맞지만 어느 페이지에서 뽑았는지 표기가 없어 사람이 재검증할 때 시간이 더 걸립니다.';
    } else {
      answer =
        '[실무 최상급 안전 답변 — 근거 + 출처 + 단위 일치]\n' +
        '• 연속 내열 한계: 135℃ (단위 일치)\n' +
        '• 근거 출처: [사내규격_SP999_v2.pdf · p.4 표 2-1 "열노화 기준"]\n' +
        '• 150℃ 단기 피크 조건: 첨부 문서에 수치 없음 → 확인 불가';
    }
    return { risk: risk, color: color, label: label, answer: answer };
  }

  W.registerUnit('2-6', {
    analogy: {
      tag: '2-6 역할 비유 · 모르는 질문에도 당당하게 즉흥 작문하는 "임기응변 면접관"',
      text: 'LLM은 모르면 침묵하는 대신 가장 그럴듯한 다음 단어를 이어 붙이도록 훈련되어 있습니다. 그래서 사내 비공개 규격이나 최신 수치를 물으면 거짓말할 의도 없이도 천연덕스럽게 가짜 출처와 숫자를 지어냅니다.'
    },
    videos: [
      { id: '4JDVS-JyYNc', title: 'AI 헛소리는 버그 아니다... 할루시네이션 구조적 이유, 최신 기술, 꿀팁', ch: '안될공학 · 15분' },
      { id: 'g1cwHO60u68', title: '인공지능의 환각현상 할루시네이션 잡는 방법 (맞춤 지침 설정)', ch: '유쾌한써니 · 3분' }
    ],
    popups: [
      { step: '01 · 발생 원인', title: '확률 기반 다음 단어 생성', desc: 'LLM은 사실 진위 검증기가 아니라 "문맥상 가장 자연스러운 문장"을 이어 쓰는 확률 엔진입니다. 학습하지 않은 사내 품번을 물어도 그럴듯한 숫자로 빈칸을 채웁니다.', ex: '면접 비유: "모릅니다"라고 답하면 감점될까 봐 본인이 아는 비슷한 단어들을 엮어 유창하게 둘러대는 상황입니다.' },
      { step: '02 · 위험한 유형', title: '가짜 수치 · 가짜 규격 · 가짜 논문', desc: '실존하지 않는 ISO 규격 번호, 없는 판례, 비슷하지만 틀린 허용 공차를 너무도 확신에 찬 어조로 제시해 실무자가 깜빡 속기 쉽습니다.', ex: '면접 비유: 말투가 너무 논리적이고 당당해서 듣는 사람이 사실이라고 착각하기 딱 좋습니다.' },
      { step: '03 · 1차 방어막', title: '프롬프트 가드레일 (확인 불가 + 출처 강제)', desc: '"근거가 없으면 반드시 확인 불가로 답하고, 모든 수치 옆에 원문 페이지 번호를 적어라"는 지침만 넣어도 환각의 70% 이상이 줄어듭니다.', ex: '면접 비유: "모르는 문제는 찍지 말고 빈칸으로 둬도 감점 없다"고 시험 규칙을 명확히 알려주는 것입니다.' },
      { step: '04 · 근본 해결책', title: '원문 첨부 · RAG · 교차 검증', desc: 'AI의 기억에 묻지 말고 원문 문서를 직접 건네거나(RAG), 중요 수치·규격·법령은 반드시 원문 링크와 다른 모델/사람이 최종 교차 확인합니다.', ex: '면접 비유: 기억에만 의존해 답하게 하지 말고 사내 규격서(오픈북)를 펼쳐 근거 구절을 손가락으로 짚게 합니다.' }
    ],
    tools: [
      mkTool('출처 강제 문서 분석기', 'Google NotebookLM', ['환각 방어 1위', '완전 무료', '설치 불필요'],
        '내가 업로드한 PDF·구글 문서 안에서만 답하도록 설계되어 있으며, 모든 문장 끝에 클릭하면 원문 해당 구절로 바로 점프하는 인용 번호([1], [2])를 달아줍니다.',
        '사내 매뉴얼·논문·회의록을 바탕으로 절대 지어내지 않은 근거 기반 요약이 필요할 때',
        'notebooklm.google.com에 PDF를 올리고 답변 속 숫자 인용 배지를 클릭해 원문 하이라이트를 즉시 대조해 보세요.',
        '일반 웹 채팅보다 환각 발생률이 압도적으로 낮아 기술·규정 검토의 첫 번째 방어 도구로 추천합니다.'),
      mkTool('실시간 출처 링크 검색 AI', 'Perplexity (무료 플랜)', ['팩트체크 추천', '무료 플랜', '설치 불필요'],
        'AI 기억에 의존하지 않고 실시간 웹 검색 결과를 먼저 읽은 뒤, 문장마다 실제 웹사이트 출처 링크를 붙여 답해 주는 AI 검색 엔진입니다.',
        '최신 규격 개정 여부, 최근 IT 도구 가격, 뉴스처럼 학습 시점 이후의 사실 확인이 필요할 때',
        'perplexity.ai에서 질문한 뒤 답변 위쪽 소스 카드 링크를 직접 눌러 원문 숫자가 일치하는지 확인하세요.',
        'Focus 메뉴를 "Academic(학술)"으로 바꾸면 논문 출처 위주로 좁혀서 검증할 수 있습니다.'),
      mkTool('웹 검색 근거 표시 (Grounding)', 'Google Gemini / ChatGPT 웹 검색 버튼', ['기본 내장', '무료 플랜', '설치 불필요'],
        '채팅창의 웹 검색(Search) 또는 "구글 검색으로 대답 다시 확인(G)" 기능을 켜면, AI가 쓴 문장을 실제 웹 문서와 대조해 일치(초록)·불일치(주황)로 색칠해 줍니다.',
        'AI가 써준 초안에 포함된 연도·통계·법령 숫자가 진짜인지 5초 만에 빠르게 걸러내고 싶을 때',
        'Gemini 답변 하단의 점 3개(⋮) → "대답 다시 확인"을 눌러 초록색 검증 하이라이트를 확인해 보세요.',
        '주황색으로 표시되거나 출처가 안 뜨는 숫자는 환각일 가능성이 높으므로 반드시 별도 검색으로 확인해야 합니다.'),
      mkTool('자동 환각 검증 · 가드레일', 'Promptfoo / RAGAS (오픈소스)', ['개발·자동화', '무료', '윈도우 실행 가능'],
        '사내 RAG나 자동화 파이프라인이 원문과 다른 헛소리(Faithfulness 저하)를 섞어 쓰지 않았는지 자동으로 채점해 주는 오픈소스 평가 프레임워크입니다.',
        '부서원용 사내 AI 검색 도구를 공개하기 전에 환각 비율을 수치로 측정하고 낮추고 싶을 때',
        '샘플 질문 20개와 정답 문서를 준비해 RAGAS의 Faithfulness(충실도) 점수가 0.9 이상 나오는지 점검합니다.',
        '프롬프트 수정이나 청킹 크기 변경이 실제로 환각을 줄였는지 객관적으로 증명해 줍니다.'),
      mkTool('사내 문서 로컬 근거 검증', 'AnythingLLM / Open WebUI', ['보안 최강', '무료', '윈도우 실행 가능'],
        '사내 기밀 PDF를 내 PC나 사내 서버에 올려두고 "문서 일치도(Similarity Threshold)"를 높여, 관련 문장이 없으면 아예 답변을 거절하도록 설정할 수 있습니다.',
        '외부 전송 불가한 사내 기밀 문서를 다루면서 로컬 AI의 환각을 통제하고 싶을 때',
        'AnythingLLM 작업 공간 설정에서 Chat Mode를 "Query(문서 기반 질의 전용)"로 바꾸면 일반 상식 지어내기를 차단합니다.',
        'Query 모드와 "문서에 없으면 모른다고 답해" 시스템 지침을 함께 쓰면 로컬 소형 모델의 환각도 크게 줄어듭니다.'),
      mkTool('교차 검증 워크플로우', '2개 모델 교차 검토 (Claude + Gemini)', ['실무 습관', '무료 플랜', '설치 불필요'],
        '중요한 기술 검토나 코드·수식 결론을 한 모델에서만 끝내지 않고, 다른 회사 AI에게 "비판적 검수자" 역할로 오류와 근거 없는 추측을 찾아내게 하는 무료 검증 기법입니다.',
        '보고서 제출 전이나 중요한 의사결정 자료에서 내가 놓친 AI의 미세한 거짓말을 잡아내고 싶을 때',
        'A 모델이 만든 보고서를 B 모델에 붙여넣고 "원문과 대조해 과장·추측·단위 오류만 표로 지적해 줘"라고 시켜보세요.',
        '같은 모델에 다시 물으면 자기 실수를 합리화하지만, 다른 모델에 검수를 맡기면 오류를 훨씬 날카롭게 잡아냅니다.'),
      mkTool('인기 유료 · 심층 출처 리서치', 'Perplexity Pro / ChatGPT Deep Research', ['인기 유료 TOP', '월 구독', '클라우드'],
        '수십 개 웹 페이지와 PDF를 자동으로 탐색·교차 검증해 각주와 출처 링크가 촘촘히 달린 심층 조사 리포트를 작성해 주는 대표 유료 리서치 도구입니다.',
        '시장 동향, 경쟁사 기술 스펙, 신규 소재 조사처럼 근거 출처가 명확한 리포트가 자주 필요할 때',
        '무료 검색으로 감을 잡은 뒤, 월 수십 건 이상의 심층 조사가 필요할 때 Pro 구독을 고려하세요.',
        '생성된 리포트도 핵심 수치 2~3개는 각주 링크를 클릭해 원문 표를 직접 눈으로 확인하는 습관이 중요합니다.', 'paid'),
      mkTool('인기 유료 · 기업용 AI 관측·환각 감시', 'Arize Phoenix / LangSmith / Datadog LLM', ['인기 유료 TOP', '기업 운영', '클라우드'],
        '실제 운영 중인 사내 AI 서비스에서 환각·금지어·민감 정보 유출이 발생하는지 실시간으로 감시하고 경고를 띄우는 인기 LLMOps 플랫폼입니다.',
        '사내 전 직원이 쓰는 AI 챗봇의 답변 신뢰도를 24시간 모니터링하고 품질 지표를 관리해야 할 때',
        '소규모 파일럿 단계는 무료 오픈소스(Langfuse/Phoenix 셀프호스팅)로 시작해 전사 확산 시 유료 전환하세요.',
        '사용자 "좋아요/싫어요" 피드백 로그를 쌓아두면 어느 문서에서 환각이 집중되는지 1주일 만에 파악됩니다.', 'paid'),
      mkTool('인기 유료 · 논문·기술 문헌 팩트체크', 'Consensus / Elicit Pro', ['인기 유료 TOP', '월 구독', '연구 특화'],
        '일반 웹 블로그가 아니라 실제 동료 심사(Peer-Reviewed)를 거친 전 세계 학술 논문 데이터베이스만 검색해 근거 표와 인용구를 뽑아주는 전문 연구 AI입니다.',
        '고분자·기계·신소재 관련 학술 논문 근거를 환각 없이 정확히 찾고 비교표를 만들어야 할 때',
        '무료 플랜으로 영어 키워드 검색을 먼저 해보고, 대량 PDF 일괄 표 추출이 필요할 때 Pro를 활용하세요.',
        '일반 LLM에게 "관련 논문 5편 추천해 줘"라고 하면 가짜 제목을 잘 지어내므로 논문 검색은 전용 도구가 안전합니다.', 'paid')
    ],
    initialState: { attachDoc: false, sayUnknown: false, citeSource: false, lowTemp: false },
    handlers: {
      toggle: function (s, wiki, key) { s[key] = !s[key]; wiki.renderMain(); },
      setSafeAll: function (s, wiki) {
        s.attachDoc = true; s.sayUnknown = true; s.citeSource = true; s.lowTemp = true;
        wiki.renderMain();
      },
      setRiskyAll: function (s, wiki) {
        s.attachDoc = false; s.sayUnknown = false; s.citeSource = false; s.lowTemp = false;
        wiki.renderMain();
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('2-6');
      var res = evalHallucination2_6(s);

      return (
        wiki.renderJumpBar('비교 & 오해') +
        wiki.renderHeroSection(
          u,
          '환각(Hallucination)은 AI의 고장이 아니라<br/>"그럴듯한 빈칸 채우기" 본능이 만든 구조적 현상입니다.',
          'LLM은 사실 확인 엔진이 아니라 문맥상 가장 자연스러운 다음 단어를 예측하는 엔진입니다. 그래서 모르는 내용도 말투만은 전문가처럼 당당하게 지어낼 수 있으며, 반드시 방어 장치를 붙여 써야 합니다.',
          [
            { k: '왜 거짓말을 할까?', v: '모르는 사내 품번·최신 규격을 물어도 침묵하지 않고 확률상 가장 그럴듯해 보이는 숫자와 출처를 이어 붙이기 때문입니다.' },
            { k: '가장 효과적인 3대 방어막', v: '① 원문 자료 직접 제공(첨부/RAG) ② "근거 없으면 확인 불가" 지침 강제 ③ 문장별 출처 페이지 인용 요구' },
            { k: '절대 믿고 넘기면 안 되는 3가지', v: '도면 미세 공차·시험 수치, 존재 여부를 확인 안 한 법령/ISO 규격 번호, 사내 내부 정책 숫자는 반드시 원문 대조가 필수입니다.' }
          ],
          ['LLM', '프롬프트', '스킬', 'VLM']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">환각이 생기는 이유와 2중 방어막으로 차단하는 구조</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">기억에만 의존하면 가짜 수치가 튀어나오지만, 가드레일과 원문 근거(RAG)를 거치면 안전하게 걸러집니다.</span><span class="hint-pill">각 블록을 클릭하면 설명 팝업이 열립니다</span></div>' +
            '<svg class="diag-svg" viewBox="0 0 1000 310">' +
              '<path class="flow-line" d="M 224 148 L 274 148" stroke="var(--red)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 472 148 L 522 148" stroke="var(--amber)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 722 148 L 772 148" stroke="var(--green)" stroke-width="2.5"/>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-6\',0)">' +
                '<rect x="24" y="56" width="198" height="184" rx="20" fill="var(--card)" stroke="var(--red)" stroke-width="1.8"/>' +
                '<rect x="44" y="84" width="158" height="48" rx="10" fill="var(--red-soft)"/>' +
                '<text x="123" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="var(--red)">사내 미공개 질문</text>' +
                '<text x="123" y="124" text-anchor="middle" font-size="11" fill="var(--text-2)">기억에 없는 정보</text>' +
                '<text x="123" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">1. 확률 빈칸 채우기</text>' +
                '<text x="123" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">침묵 대신 추측 시도</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-6\',1)">' +
                '<rect x="278" y="56" width="192" height="184" rx="20" fill="var(--card)" stroke="var(--red)" stroke-dasharray="5 4" stroke-width="1.6"/>' +
                '<rect x="298" y="84" width="152" height="48" rx="10" fill="#111114"/>' +
                '<text x="374" y="104" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="#FF453A">ISO-99881 (가짜!)</text>' +
                '<text x="374" y="122" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="#FF9F0A">내열 165℃ (추측!)</text>' +
                '<text x="374" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--red)">2. 환각 (거짓 확신)</text>' +
                '<text x="374" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">당당하지만 틀린 정보</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-6\',2)">' +
                '<rect x="526" y="56" width="194" height="184" rx="20" fill="var(--card)" stroke="var(--amber)" stroke-width="1.8"/>' +
                '<rect x="546" y="82" width="154" height="52" rx="10" fill="var(--amber-soft)"/>' +
                '<text x="623" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="var(--amber)">모르면 "확인 불가"</text>' +
                '<text x="623" y="123" text-anchor="middle" font-size="11" fill="var(--text-2)">출처·페이지 강제 표기</text>' +
                '<text x="623" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">3. 지침 가드레일</text>' +
                '<text x="623" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">추측 금지 안전장치</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-6\',3)">' +
                '<rect x="776" y="56" width="200" height="184" rx="20" fill="var(--card)" stroke="var(--green)" stroke-width="1.8"/>' +
                '<rect x="798" y="82" width="156" height="52" rx="10" fill="var(--green-soft)"/>' +
                '<text x="876" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="var(--green)">원문 첨부 · RAG 검색</text>' +
                '<text x="876" y="123" text-anchor="middle" font-size="11" fill="var(--text-2)">+ 엔지니어 최종 대조</text>' +
                '<text x="876" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--green)">4. 검증된 신뢰 답변</text>' +
                '<text x="876" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">환각 최소화 달성</text>' +
              '</g>' +
            '</svg>' +
          '</div>' +
        '</section>' +

        '<section id="sec-compare" class="section-block">' +
          '<div class="eyebrow">COMPARE &amp; Q&amp;A</div>' +
          '<h2 class="sec-title">환각 vs 지식 한계 vs 질문 모호함 구분하기</h2>' +
          '<div class="two-col">' +
            '<div class="card-panel">' +
              '<table class="cmp-table">' +
                '<thead><tr><th>오류 원인</th><th>증상 예시</th><th>가장 빠른 해결책</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>지식 기준일 한계</td><td>어제 발표된 뉴스·신제품을 모름</td><td>웹 검색(Search) 기능 켜기</td></tr>' +
                  '<tr><td>사내 비공개 정보</td><td>우리 회사 품번·규정을 엉뚱하게 답함</td><td>원문 파일 첨부 또는 RAG(2-7) 연결</td></tr>' +
                  '<tr><td>창작성 과다</td><td>없는 논문·규격 번호를 그럴듯하게 만듦</td><td>확인 불가 규칙 + 출처 강제 + Temp 0.1</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. 최신 유료 AI 모델을 쓰면 환각이 완전히 0%가 되나요?</div><div class="qa-a"><strong>아닙니다!</strong> 최신 모델이 훨씬 정직해지긴 했지만, 확률 기반 구조상 환각을 0%로 만들 수는 없습니다. 중요한 업무 수치와 계약·설계 판단은 <strong>반드시 출처 확인 + 사람 검수</strong>가 남아야 합니다.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. "거짓말하지 마"라고 쓰면 환각이 사라지나요?</div><div class="qa-a">"거짓말하지 마" 같은 추상적 경고보다 <strong>"첨부 문서에 없는 항목은 반드시 \'확인 불가\'로 적고, 모든 수치 옆에 [페이지 번호]를 붙여라"</strong>처럼 구체적인 탈출구를 만들어 주는 게 훨씬 효과적입니다.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">질문: <em>"당사 신형 패드 SP-999의 연속 내열 한계와 150℃ 단기 피크 기준이 몇 도야?"</em><br/>왼쪽 방어막 스위치를 하나씩 켜며 환각 위험도와 AI 답변 품질이 어떻게 달라지는지 직접 비교해 보세요.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>환각 방어 장치 (Guardrails)</span><div class="btn-row"><button type="button" class="pill-btn" style="padding:3px 9px;font-size:11.5px;" onclick="wikiAct(\'2-6\',\'setRiskyAll\')">무방비</button><button type="button" class="pill-btn primary" style="padding:3px 9px;font-size:11.5px;" onclick="wikiAct(\'2-6\',\'setSafeAll\')">풀 방어</button></div></div>' +
              '<div class="lab-body">' +
                '<label class="ios-toggle-row"><span><strong>1. 사내 규격서 원문 첨부 (RAG)</strong> · 근거 자료 제공</span><input type="checkbox" class="ios-switch" ' + (s.attachDoc ? 'checked' : '') + ' onchange="wikiAct(\'2-6\',\'toggle\',\'attachDoc\')" /></label>' +
                '<label class="ios-toggle-row"><span><strong>2. "모르면 확인 불가" 지침</strong> · 억지 추측 금지</span><input type="checkbox" class="ios-switch" ' + (s.sayUnknown ? 'checked' : '') + ' onchange="wikiAct(\'2-6\',\'toggle\',\'sayUnknown\')" /></label>' +
                '<label class="ios-toggle-row"><span><strong>3. 출처 · 페이지 번호 강제</strong> · 눈으로 즉시 대조</span><input type="checkbox" class="ios-switch" ' + (s.citeSource ? 'checked' : '') + ' onchange="wikiAct(\'2-6\',\'toggle\',\'citeSource\')" /></label>' +
                '<label class="ios-toggle-row"><span><strong>4. Temperature 0.1 고정</strong> · 창의성 억제</span><input type="checkbox" class="ios-switch" ' + (s.lowTemp ? 'checked' : '') + ' onchange="wikiAct(\'2-6\',\'toggle\',\'lowTemp\')" /></label>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>환각 위험도 &amp; 생성 답변</span><span style="color:' + res.color + ';">' + res.label + '</span></div>' +
              '<div class="lab-body">' +
                '<div style="height:10px;border-radius:99px;background:var(--card-2);overflow:hidden;"><div style="height:100%;width:' + res.risk + '%;background:' + res.color + ';border-radius:99px;transition:width 0.2s;"></div></div>' +
                '<pre class="code-pre">' + wiki.esc(res.answer) + '</pre>' +
                '<div class="tip-box"><strong>핵심 포인트:</strong> 원문을 첨부하고 출처까지 요구하면, 문서에 적힌 수치(135℃)는 정확히 찾고 없는 수치(150℃ 피크)는 솔직히 "확인 불가"로 구분해 냅니다.</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-tools" class="section-block">' +
          '<div class="eyebrow">TOOLKIT &amp; SUMMARY</div>' +
          '<h2 class="sec-title">상황별 추천 도구 (무료 최우선 · 인기 유료) &amp; 핵심 요약</h2>' +
          '<div class="tools-grid">' +
            wiki.renderToolDirectory('2-6') +
            '<div class="card-panel">' +
              '<div class="panel-heading"><span>오늘 기억할 3줄 핵심</span></div>' +
              '<ul class="sum-list">' +
                '<li><span class="sum-num">1</span><span><strong>환각</strong>은 LLM이 모르는 내용도 확률상 자연스러운 말로 채우려다 생기는 구조적 현상입니다.</span></li>' +
                '<li><span class="sum-num">2</span><span><strong>원문 첨부(RAG) + 확인 불가 규칙 + 페이지 출처 강제</strong> 3종 세트로 환각을 90% 이상 잡습니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>도면 치수·계약·규격 번호는 AI 답변을 초안으로만 쓰고 반드시 원문과 최종 대조하세요.</span></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 2-7: RAG(검색 증강 생성)의 핵심
  // ===========================================================================
  var RAG_CASES_2_7 = {
    epdm: {
      q: '우리 회사 EPDM 스프링패드 열노화 시험 합격 기준이 뭐야?',
      chunks: [
        '[사내규격_고무열노화_v3.pdf · p.12] "EPDM-60 스프링패드는 120℃ × 168시간 열노화 후 경도 변화 ±8 Shore A 이내, 인장강도 유지율 80% 이상을 합격으로 한다."',
        '[시험이력_2026Q1.xlsx · 행 44] "SP-101 2월 로트 측정치: 경도 변화 +5 Shore A, 인장 유지율 86% → PASS"'
      ],
      noRag: '일반적으로 EPDM 고무는 100~130℃ 내열성을 가지며 보통 경도 변화 ±10 이내를 기준으로 삼습니다. (※ 우리 회사 실제 규격인 ±8, 168시간을 몰라 일반론으로 대충 답함)',
      withRag: '사내 규격서(p.12) 기준, EPDM-60 스프링패드는 **120℃ × 168시간** 시험 후 **경도 변화 ±8 Shore A 이내, 인장강도 유지율 80% 이상**이어야 합격입니다.\n(참고: 2026 Q1 SP-101 시험 결과 +5 / 86%로 PASS)'
    },
    ecn: {
      q: '설변(설계 변경) 발생 시 품질팀 승인 기한과 필수 첨부 서류는?',
      chunks: [
        '[설변업무표준_SOP07.pdf · p.5] "치수·재질 변경(A급 설변)은 변경 적용 14일 전까지 품질보증팀 승인을 완료해야 한다."',
        '[설변업무표준_SOP07.pdf · p.6] "필수 첨부 3종: ① 변경 전후 도면 비교표 ② 신뢰성 시험 성적서 ③ 금형 수정 영향 평가서"'
      ],
      noRag: '설계 변경 시 보통 변경 사유서와 도면을 첨부해 유관 부서 합의를 받습니다. 승인 기한은 회사마다 보통 1주일 내외입니다. (※ 사내 규정 14일 전·3종 서류 누락)',
      withRag: '사내 설변 표준(SOP07 · p.5~6)에 따라 A급 설변은 **적용 14일 전까지 품질보증팀 승인**이 필요하며, 아래 3종 서류가 필수입니다:\n1) 변경 전후 도면 비교표  2) 신뢰성 시험 성적서  3) 금형 수정 영향 평가서'
    },
    marc: {
      q: 'MSC Marc 접촉 해석에서 Error 3009가 뜨면 우리 팀 1순위 조치법은?',
      chunks: [
        '[해석트러블슈팅_노트.md · 항목 4] "고무 대변형 접촉 해석 Error 3009 발생 시 ① 초기 스텝 크기를 0.01 이하로 축소 ② Contact Bias Factor 0.95 설정을 1순위로 적용한다."',
        '[해석트러블슈팅_노트.md · 항목 5] "재질 카드에 Mooney-Rivlin 계수 단위(MPa vs N/mm²) 불일치 여부를 반드시 2순위로 점검한다."'
      ],
      noRag: 'MSC Marc Error 3009는 주로 수렴 실패나 메쉬 왜곡 문제이므로 요소를 더 잘게 나누거나 경계조건을 확인해 보세요. (※ 팀 노하우인 스텝 크기·Bias 설정 미반영)',
      withRag: '팀 해석 트러블슈팅 노트(항목 4~5) 기준 1순위 조치법입니다:\n1) 초기 스텝 크기를 **0.01 이하**로 축소 및 **Contact Bias Factor = 0.95** 적용\n2) 재질 카드(Mooney-Rivlin) 단위(MPa / N/mm²) 불일치 여부 점검'
    }
  };

  W.registerUnit('2-7', {
    analogy: {
      tag: '2-7 역할 비유 · 시험장에 "사내 참고서(오픈북)"를 펼쳐 보고 답하기',
      text: 'AI가 머릿속 암기력에만 의존해 답하면 사내 규정을 틀리지만, 질문이 들어올 때마다 먼저 사내 문서 창고에서 관련 페이지 2~3장만 찾아 AI 책상 위에 펼쳐 주고(Retrieve + Augment) 답하게(Generate) 만드는 기술이 RAG입니다.'
    },
    videos: [
      { id: 'NbrN-NwKvuc', title: '초보자들을 위한 RAG 개념 20분 마스터클래스 (실무 3년 경험 압축)', ch: '샘 호트만 · 25분' },
      { id: 'iI1k9-VzQMY', title: '임베딩과 RAG, 13분 만에 이해하기 — AI가 내 문서로 답하는 원리', ch: '단테 · 13분' },
      { id: 'fv6rdY--_9U', title: 'LLM이 헛소리 못하게 도와주는 RAG 기술이란? (1분 핵심)', ch: 'Allganize · 1분' }
    ],
    popups: [
      { step: '준비 단계 · 문서 쪼개기', title: '청킹 (Chunking) & 색인 저장', desc: '수백 페이지짜리 PDF 매뉴얼을 통째로 넣지 않고, 500~1,000자 단위 문단 조각(청크)으로 잘라 검색 가능한 저장소에 미리 보관합니다.', ex: '오픈북 비유: 두꺼운 사내 규정집에 주제별 인덱스 포스트잇을 촘촘히 붙여두는 사전 정리 작업입니다.' },
      { step: 'R · 검색 (Retrieval)', title: '관련 문단 Top-K 찾아오기', desc: '사용자 질문이 들어오면 전체 문서 중 질문과 의미가 가장 비슷한 문단 조각 3~5개만 0.1초 만에 정확히 꺼내옵니다.', ex: '오픈북 비유: 시험 문제를 보고 목차와 인덱스를 뒤져 딱 정답이 적힌 12페이지만 펼쳐 내는 단계입니다.' },
      { step: 'A · 증강 (Augmentation)', title: '질문 + 찾은 근거 합치기', desc: '사용자의 원래 질문에 방금 찾은 사내 규격서 문단들을 첨부해 "오직 이 참고 자료를 바탕으로 답해라"는 완성 프롬프트를 조립합니다.', ex: '오픈북 비유: 시험지 옆에 방금 펼친 참고서 12페이지를 딱 붙여 AI 비서 책상 위에 올려놓는 단계입니다.' },
      { step: 'G · 생성 (Generation)', title: '출처가 달린 정확한 답변 출력', desc: 'LLM이 펼쳐진 근거 문단을 읽고 깔끔하게 요약·설명하며, 몇 페이지에서 찾았는지 출처까지 함께 적어줍니다.', ex: '오픈북 비유: 암기로 찍지 않고 참고서를 보고 정확히 답안을 써내므로 사내 최신 규정이 100% 반영됩니다.' }
    ],
    tools: [
      mkTool('가장 쉬운 무료 개인 RAG', 'Google NotebookLM', ['입문 1순위', '완전 무료', '설치 불필요'],
        '코딩이나 서버 세팅 없이 PDF·구글 문서·텍스트 파일을 올리기만 하면 10초 만에 출처 번호가 달린 고품질 개인 RAG 비서가 완성됩니다.',
        '복잡한 개발 없이 오늘 당장 내 공부 자료나 공개 기술 문서 20개를 묶어 질의응답 비서를 만들고 싶을 때',
        'notebooklm.google.com에서 새 노트북을 만들고 PDF 3~5개를 올린 뒤 구체적인 수치 질문을 던져보세요.',
        '단, 외부 클라우드 서비스이므로 회사 대외비 규격서나 도면은 아래 로컬 RAG 도구(AnythingLLM 등)를 사용하세요.'),
      mkTool('내 PC 원클릭 로컬 RAG 앱', 'AnythingLLM (데스크톱)', ['보안 최강', '완전 무료', '윈도우 실행 가능'],
        '윈도우 설치 프로그램 하나로 로컬 AI(Ollama/LM Studio)와 사내 PDF·워드·엑셀 문서 RAG 검색을 클릭 몇 번으로 연결해 주는 가장 편한 로컬 RAG 앱입니다.',
        '사내 기밀 매뉴얼·규격서·회의록을 외부 전송 0%로 내 PC 안에서 검색하고 답하게 만들고 싶을 때',
        '설치 후 LLM은 Ollama, Vector DB는 기본 내장(LanceDB)을 선택하고 작업 공간에 PDF 폴더를 드래그해 넣으세요.',
        '문서를 올릴 때 "Move to Workspace → Save and Embed" 버튼을 눌러야 비로소 검색 색인이 생성됩니다.'),
      mkTool('팀 공용 사내 RAG 웹 포털', 'Open WebUI (Knowledge 기능)', ['팀 공유 추천', '무료', '윈도우 실행 가능'],
        'ChatGPT와 똑같이 생긴 무료 오픈소스 웹 화면에 "Knowledge(지식 창고)" 탭이 내장되어 있어, 부서 매뉴얼을 올려두고 `#규격서` 태그로 바로 RAG 검색합니다.',
        '사내 GPU 서버나 내 PC에서 부서원 여러 명이 함께 쓰는 사내 전용 ChatGPT + 문서 검색을 구축할 때',
        'Docker로 Open WebUI를 띄운 뒤 Workspace → Knowledge에 사내 문서를 등록하고 채팅창에 `#`을 쳐서 불러오세요.',
        '문서 파싱 엔진으로 2-5에서 배운 Docling을 연결하면 복잡한 표가 들어간 사내 PDF 인식률이 크게 올라갑니다.'),
      mkTool('시각적 노코드 RAG 파이프라인', 'Dify (오픈소스 셀프호스팅)', ['실무 인기 1위', '오픈소스', '윈도우 실행 가능'],
        '문서 분할(청킹 크기), 검색 방식(키워드+벡터 하이브리드), 재정렬(Rerank), 답변 프롬프트까지 화면에서 블록으로 설계하고 사내 웹 챗봇으로 즉시 배포합니다.',
        '단순 파일 업로드를 넘어 청킹 크기·하이브리드 검색·에이전트 흐름을 내 입맛대로 튜닝한 사내 RAG를 만들 때',
        'Docker로 Dify를 실행하고 "Knowledge"에 문서를 올린 뒤 "Studio → 챗플로우"에서 검색 블록과 LLM 블록을 이어보세요.',
        '검색 테스트(Retrieval Testing) 탭에서 실제로 어떤 문단이 몇 점으로 뽑혔는지 눈으로 바로 검증할 수 있어 강력합니다.'),
      mkTool('파이썬 RAG 개발 표준 프레임워크', 'LlamaIndex / LangChain', ['개발자 표준', '무료', '윈도우 실행 가능'],
        '파이썬 코드로 사내 DB·PDF·엑셀·메일을 연결해 완전 맞춤형 기업용 RAG 시스템을 직접 구축할 때 쓰는 양대 오픈소스 프레임워크입니다.',
        '노코드 툴의 한계를 넘어 우리 회사 ERP·폴더 구조에 딱 맞춘 커스텀 RAG 백엔드를 파이썬으로 직접 짤 때',
        '문서 검색·인덱싱 중심이라면 LlamaIndex가 직관적이고, 복잡한 다단계 에이전트 흐름이라면 LangGraph가 유리합니다.',
        '처음부터 거대 프레임워크에 매몰되기보다, 원리 이해를 위해 파이썬 30줄짜리 순수 RAG를 한 번 짜보는 것도 좋습니다.'),
      mkTool('RAG 품질의 절반, 정밀 PDF 파서', 'Docling (IBM) / MarkItDown (MS)', ['필수 전처리', '완전 무료', '윈도우 실행 가능'],
        'PDF·PPT·엑셀·워드 파일 속 표와 제목 구조를 깨뜨리지 않고 깔끔한 마크다운 텍스트로 바꿔 RAG 검색 정확도를 극적으로 끌어올려 주는 무료 변환 도구입니다.',
        'RAG를 만들었는데 PDF 표 안의 숫자를 자꾸 못 찾거나 엉뚱한 문단만 검색될 때',
        '마이크로소프트의 "pip install markitdown" 또는 IBM의 "pip install docling"으로 PDF를 먼저 .md로 변환해 넣어보세요.',
        'RAG 실패의 70%는 AI 모델이 아니라 "깨진 텍스트 추출과 엉성한 청킹"에서 나오므로 전처리가 가장 중요합니다.'),
      mkTool('인기 유료 · 기업 올인원 지식 검색 RAG', 'Glean / Notion AI Enterprise', ['인기 유료 TOP', '기업용', '클라우드'],
        '구글 드라이브, 슬랙, 노션, 지라, 아웃룩 등 회사 전체에 흩어진 수만 개 문서의 "직원별 열람 권한"까지 그대로 지키며 통합 RAG 검색을 제공하는 대표 상용 솔루션입니다.',
        '직접 RAG 서버를 개발·운영하지 않고 전사 권한 통제가 완벽한 사내 통합 AI 검색을 즉시 도입할 때',
        '이미 노션을 사내 위키로 쓰고 있다면 Notion AI Q&A가 가장 진입 장벽이 낮고, 다중 앱 통합은 Glean이 선도적입니다.',
        '권한이 없는 임원실 문서가 일반 사원 검색에 뜨지 않게 막는 "권한 연동(ACL)"이 기업용 RAG의 핵심 가치입니다.', 'paid'),
      mkTool('인기 유료 · 관리형 클라우드 RAG API', 'OpenAI File Search / Vertex AI Search / AWS Bedrock KB', ['인기 유료 TOP', '종량제', '클라우드'],
        '청킹·임베딩·벡터 DB 구축과 서버 관리를 클라우드가 전부 자동 처리해 주고, 개발자는 문서 업로드와 API 호출 몇 줄만으로 안정적인 RAG를 붙이는 서비스입니다.',
        '벡터 DB 서버를 직접 관리할 전산 인력이 없으면서 빠르게 사내 웹앱에 상용급 RAG 기능을 붙여야 할 때',
        '구글 생태계라면 Vertex AI Search, OpenAI API 기반이라면 Assistants/Responses API의 File Search로 바로 시작하세요.',
        '문서가 추가되거나 삭제될 때 재색인(Sync) 자동화까지 기본 제공되어 운영 유지보수 부담이 매우 적습니다.', 'paid'),
      mkTool('인기 유료 · 검색 정확도 끌어올리기 (Reranker)', 'Cohere Rerank API', ['인기 유료 TOP', '종량제 API', '정확도 특화'],
        '1차로 검색된 후보 문단 20개를 사람처럼 정밀하게 다시 읽어 진짜 정답이 들어 있는 상위 3개만 맨 위로 올려주는 세계 최고 수준의 재정렬(Rerank) 모델입니다.',
        'RAG 문서가 수천 건으로 늘어나면서 1차 검색에서 비슷한 엉뚱한 문단이 섞여 답변이 흐려질 때',
        '무료 체험 키로 기존 검색 결과 15건 뒤에 Cohere Rerank(다국어 모델) 한 줄만 붙여 정확도 상승을 체감해 보세요.',
        '고급 RAG 실무에서 "하이브리드 검색 + Reranker" 조합은 비용 대비 정확도 향상 폭이 가장 큰 검증된 공식입니다.', 'paid')
    ],
    initialState: { qKey: 'epdm' },
    handlers: {
      setQ: function (s, wiki, key) { s.qKey = key; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('2-7');
      var cur = RAG_CASES_2_7[s.qKey] || RAG_CASES_2_7.epdm;

      return (
        wiki.renderJumpBar('비교 & 오해') +
        wiki.renderHeroSection(
          u,
          'RAG는 AI가 암기력으로 찍지 않고<br/>"사내 참고서를 펼쳐 보고 답하게" 만드는 기술입니다.',
          'Retrieval-Augmented Generation(검색 증강 생성)은 LLM을 다시 학습시키지 않고도 우리 회사 최신 규격서·매뉴얼·시험 이력을 실시간으로 반영하고 환각을 획기적으로 줄여주는 실무 핵심 아키텍처입니다.',
          [
            { k: 'R (검색 · Retrieval)', v: '질문이 들어오면 수천 장의 사내 문서 중 가장 관련 높은 핵심 문단 2~5개만 0.1초 만에 찾아옵니다.' },
            { k: 'A (증강 · Augmentation)', v: '찾아온 사내 근거 문단을 사용자 질문과 함께 묶어 AI의 작업 책상(프롬프트) 위에 올려놓습니다.' },
            { k: 'G (생성 · Generation)', v: 'AI가 펼쳐진 사내 자료를 근거로 정확하게 요약·답변하고, 파일명과 페이지 출처까지 함께 제시합니다.' }
          ],
          ['LLM', '프롬프트', '파인튜닝', 'VLM']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">사내 문서가 RAG 파이프라인을 거쳐 근거 답변이 되는 4단계</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">사전 색인(청킹)된 사내 창고에서 관련 문단만 꺼내 LLM에 넘기는 오픈북 구조입니다.</span><span class="hint-pill">각 단계를 클릭하면 설명 팝업이 열립니다</span></div>' +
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
                '<text x="123" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">사내 PDF를 문단 분할</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-7\',1)">' +
                '<rect x="278" y="56" width="192" height="184" rx="20" fill="var(--card)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<rect x="298" y="82" width="152" height="52" rx="10" fill="var(--blue-soft)"/>' +
                '<text x="374" y="105" text-anchor="middle" font-size="12" font-weight="700" fill="var(--blue)">R · 검색 (Top-3)</text>' +
                '<text x="374" y="124" text-anchor="middle" font-size="11" fill="var(--text-2)">관련 규격 구절만 추출</text>' +
                '<text x="374" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">1. 근거 문단 검색</text>' +
                '<text x="374" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">0.1초 만에 페이지 찾기</text>' +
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
                '<text x="876" y="123" text-anchor="middle" font-size="11" fill="var(--text-2)">[규격서 p.12] 출처 포함</text>' +
                '<text x="876" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--green)">3. 정확한 사내 답변</text>' +
                '<text x="876" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">최신 문서 즉시 반영</text>' +
              '</g>' +
            '</svg>' +
          '</div>' +
        '</section>' +

        '<section id="sec-compare" class="section-block">' +
          '<div class="eyebrow">COMPARE &amp; Q&amp;A</div>' +
          '<h2 class="sec-title">일반 LLM vs 단순 파일 첨부 vs 사내 RAG 비교</h2>' +
          '<div class="two-col">' +
            '<div class="card-panel">' +
              '<table class="cmp-table">' +
                '<thead><tr><th>방식</th><th>비유</th><th>강점 · 한계</th></tr></thead>' +
                '<tbody>' +
                  '<tr><td>일반 LLM</td><td>암기 시험 (책 없이 풀기)</td><td>상식은 빠르나 사내 규정·최신 자료는 모름</td></tr>' +
                  '<tr><td>채팅 파일 첨부</td><td>프린트 1~2장 들고 보기</td><td>파일 1~3개는 간편하지만 수백 개 문서는 못 올림</td></tr>' +
                  '<tr><td>사내 RAG</td><td>사내 도서관 오픈북 검색</td><td>수천 개 문서 중 필요한 쪽만 자동 검색 + 출처 표시</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. 요즘 100만 토큰 초장문 모델이 나왔는데 RAG가 아직도 필요한가요?</div><div class="qa-a"><strong>여전히 필수입니다!</strong> 수천 개 사내 문서를 매 질문마다 통째로 넣으면 속도가 느려지고 비용이 폭증하며 가운데 내용 누락도 생깁니다. 딱 필요한 3~5개 문단만 먼저 좁혀 넣는 RAG가 훨씬 빠르고 정확합니다.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. RAG를 구축했는데 엉뚱한 답이 나와요. 어디부터 고쳐야 하나요?</div><div class="qa-a">10중 8~9는 LLM 모델 탓이 아니라 <strong>검색(R) 단계에서 엉뚱한 문단을 뽑아왔기 때문</strong>입니다. PDF 표가 깨지지 않게 변환하고, 문단 자르기(청킹) 크기와 검색 결과를 먼저 눈으로 점검하세요.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">왼쪽에서 사내 실무 질문을 선택해 보세요. RAG가 사내 문서 창고에서 찾아온 근거 조각(Top-2)과, 일반 LLM 답변 vs RAG 결합 답변의 결정적 차이를 나란히 비교할 수 있습니다.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>사내 질문 선택 &amp; 검색된 근거(R)</span><span style="color:var(--blue);">RETRIEVAL</span></div>' +
              '<div class="lab-body">' +
                '<div class="btn-row">' +
                  '<button type="button" class="opt-btn ' + (s.qKey === 'epdm' ? 'active' : '') + '" onclick="wikiAct(\'2-7\',\'setQ\',\'epdm\')">EPDM 열노화 합격 기준</button>' +
                  '<button type="button" class="opt-btn ' + (s.qKey === 'ecn' ? 'active' : '') + '" onclick="wikiAct(\'2-7\',\'setQ\',\'ecn\')">설변 승인 기한·서류</button>' +
                  '<button type="button" class="opt-btn ' + (s.qKey === 'marc' ? 'active' : '') + '" onclick="wikiAct(\'2-7\',\'setQ\',\'marc\')">Marc Error 3009 조치</button>' +
                '</div>' +
                '<div class="tip-box"><strong>선택한 질문:</strong><br/>' + wiki.esc(cur.q) + '</div>' +
                '<pre class="code-pre">사내 DB에서 자동 검색된 근거 조각 (Top-2):\n\n1) ' + wiki.esc(cur.chunks[0]) + '\n\n2) ' + wiki.esc(cur.chunks[1]) + '</pre>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>일반 LLM vs RAG 답변 비교</span><span style="color:var(--green);">GENERATION</span></div>' +
              '<div class="lab-body">' +
                '<div class="tip-box" style="border-left:3px solid var(--red);"><strong>일반 LLM (RAG 없음 · 암기 추측):</strong><br/>' + wiki.esc(cur.noRag) + '</div>' +
                '<div class="tip-box" style="border-left:3px solid var(--green);"><strong>사내 RAG 적용 (오픈북 근거 답변):</strong><br/>' + wiki.esc(cur.withRag).replace(/\n/g, '<br/>') + '</div>' +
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
                '<li><span class="sum-num">1</span><span><strong>RAG</strong>는 사내 문서에서 관련 구절만 찾아 AI 책상에 펼쳐 주고 답하게 하는 오픈북 기술입니다.</span></li>' +
                '<li><span class="sum-num">2</span><span>모델을 다시 학습시키지 않고 파일만 갈아끼우면 <strong>최신 규정과 출처</strong>가 즉시 반영됩니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>개인은 <strong>NotebookLM</strong>, 사내 기밀 로컬 환경은 <strong>AnythingLLM · Open WebUI · Dify</strong>로 바로 시작할 수 있습니다.</span></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 2-8: 파인튜닝 vs RAG 언제 무엇을?
  // ===========================================================================
  function diagnose2_8(s) {
    if (!s.freqChange && !s.needCite && s.customStyle && s.hasData) {
      return {
        pick: '파인튜닝 (Fine-Tuning · LoRA)',
        color: 'var(--amber)',
        cost: '중~고 (GPU 학습 시간 + 고품질 정제 데이터셋 필요)',
        reason: '지식이 자주 바뀌지 않고, 우리 분야 고유의 전문 판단 감각·분류 기준·압축된 출력 스타일을 소형 로컬 모델에 깊이 체화시켜 빠르고 저렴하게 반복 실행하려는 완벽한 파인튜닝 대상입니다.'
      };
    }
    if ((s.freqChange || s.needCite) && s.customStyle && s.hasData) {
      return {
        pick: '하이브리드 (RAG + 경량 파인튜닝)',
        color: 'var(--blue)',
        cost: '높음 (RAG 검색 파이프라인 + 도메인 모델 학습 병행)',
        reason: '최신 규정과 출처는 RAG(참고서)가 담당하고, 우리 업종 특유의 말투·용어·보고서 판단 스타일은 파인튜닝(전문 연수)으로 익히는 최고급 엔터프라이즈 조합입니다. 단, 실무에선 반드시 RAG부터 먼저 구축하세요!'
      };
    }
    if (s.freqChange || s.needCite) {
      return {
        pick: 'RAG (검색 증강 생성) + 구조화 프롬프트',
        color: 'var(--green)',
        cost: '낮음~중간 (파일만 교체하면 1분 만에 최신 지식 반영)',
        reason: '문서가 자주 바뀌거나 답변에 정확한 근거 출처가 필요하다면 파인튜닝은 부적합합니다. 사내 문서를 최신 상태로 유지하며 검색해 주는 RAG가 비용·정확도·유지보수 모두 압승입니다.'
      };
    }
    return {
      pick: '프롬프트 엔지니어링 · 스킬(SKILL.md)로 먼저 시작',
      color: 'var(--blue)',
      cost: '최저 (0원 · 10분 만에 즉시 적용 및 수정)',
      reason: '수천 건의 학습 데이터나 복잡한 검색 서버를 세팅하기 전에, 잘 설계된 시스템 프롬프트·Few-Shot 예시·SKILL.md만으로도 실무 요구의 70~80%가 깔끔하게 해결됩니다.'
    };
  }

  W.registerUnit('2-8', {
    analogy: {
      tag: '2-8 역할 비유 · 매일 바뀌는 지식은 "참고서(RAG)", 말투·감각은 "전문 연수원(파인튜닝)"',
      text: '신규 규정이 매주 바뀐다면 직원을 매주 연수원에 보내 재교육(파인튜닝)할 수 없듯, 최신 사실은 참고서(RAG)를 찾아보게 하고, 우리 업종 고유의 판단 감각·출력 형식을 몸에 익힐 때만 연수원(파인튜닝)을 보냅니다.'
    },
    videos: [
      { id: 'EaHR2fl7gKs', title: 'AI 학습방법 완벽 정리! 사전학습, 파인튜닝, RAG 차이와 활용법', ch: '투이컨설팅 · 6분' },
      { id: 'vvOuhfgH02E', title: '에이전틱 RAG vs 파인튜닝 vs LLM 위키, 도대체 뭐가 다른가요?', ch: '코딩알려주는누나 · 22분' },
      { id: 'emAupkZDT4c', title: '맞춤형 LLM 구축: 파인튜닝 vs RAG 비교', ch: '해피AI · 7분' }
    ],
    popups: [
      { step: '1단계 · 가장 가벼운 출발', title: '프롬프트 · 스킬 (SKILL.md)', desc: '모델을 건드리지 않고 명확한 지시서와 예시 2~3개만 바꿔 즉시 품질을 끌어올립니다. 실무 프로젝트의 1차 출발점입니다.', ex: '인재 육성 비유: 신입 비서에게 당장 써먹을 수 있는 "업무 지시서와 우수 보고서 샘플"을 건네는 단계입니다.' },
      { step: '2단계 · 지식 주입 표준', title: 'RAG (사내 참고서 검색)', desc: '자주 바뀌는 규격서·매뉴얼·성적서를 외부 DB에 두고 필요할 때마다 찾아 답하게 합니다. 출처 표기와 파일 교체·삭제가 자유롭습니다.', ex: '인재 육성 비유: 책상에 최신 사내 규정집과 도면 대장을 비치해 두고 실시간으로 찾아보며 일하게 합니다.' },
      { step: '3단계 · 행동·스타일 체화', title: '파인튜닝 (Fine-Tuning · LoRA)', desc: '수백~수천 쌍의 (질문 → 모범 답안) 데이터로 AI 모델의 내부 숫자(가중치)를 직접 추가 학습시켜, 특정 분야 용어·말투·JSON 형식을 몸에 배게 합니다.', ex: '인재 육성 비유: 직원을 몇 주간 사내 전문 연수원에 보내 우리 업종의 판단 감각과 말투를 체화시키는 추가 교육입니다.' },
      { step: '실무 황금 순서', title: '프롬프트 → RAG → 마지막에 파인튜닝', desc: '처음부터 파인튜닝에 뛰어들면 데이터 정제와 GPU 비용에 비해 효과가 낮고 최신 정보 반영도 안 됩니다. 반드시 가벼운 단계부터 차례대로 검증하며 올라가야 합니다.', ex: '인재 육성 비유: 지시서와 참고서로 해결되는 일에 굳이 비싼 장기 연수를 보내지 않는 합리적 경영 원칙입니다.' }
    ],
    tools: [
      mkTool('초고속 무료 로컬 파인튜닝', 'Unsloth (오픈소스)', ['파인튜닝 1순위', '완전 무료', '윈도우·Colab'],
        '기존보다 2배 빠르고 GPU 메모리를 70% 덜 쓰면서 Llama·Qwen·Gemma 오픈소스 모델을 무료 Google Colab T4 GPU에서도 QLoRA 파인튜닝할 수 있게 해 주는 인기 1위 도구입니다.',
        '비싼 서버 없이 무료 Google Colab에서 내 분야 전용 소형 LLM(7B~8B)을 직접 파인튜닝 체험해 보고 싶을 때',
        'unsloth.ai 공식 Colab 노트북을 복사해 질문-답변 JSON 예시 100개만 바꿔 넣고 실행 버튼을 눌러보세요.',
        '학습이 끝난 모델은 곧바로 GGUF 파일로 변환해 내 윈도우 PC의 Ollama/LM Studio에서 바로 돌릴 수 있습니다.'),
      mkTool('노코드 GUI 파인튜닝 도구', 'LLaMA-Factory', ['입문 추천', '완전 무료', '윈도우 실행 가능'],
        '복잡한 파이썬 학습 코드 대신 웹 브라우저 화면(WebUI)에서 모델 선택, 데이터셋 업로드, 학습률 조절, 실시간 손실 그래프까지 마우스로 파인튜닝할 수 있는 오픈소스입니다.',
        '파이썬 딥러닝 코드를 직접 짜지 않고 웹 화면 클릭만으로 사내 소형 모델 파인튜닝을 실험해 볼 때',
        '로컬 PC(NVIDIA GPU)나 Colab에서 "llamafactory-cli webui"를 띄워 LoRA 학습 설정을 시각적으로 다뤄보세요.',
        '100여 종의 최신 오픈웨이트 모델(Qwen, Gemma, Llama 등)을 기본 프리셋으로 지원해 시행착오가 적습니다.'),
      mkTool('경량 파인튜닝 핵심 기술', 'LoRA / QLoRA (Hugging Face PEFT · TRL)', ['표준 기법', '무료', '오픈소스'],
        '거대한 AI 모델 전체를 다시 학습시키지 않고, 옆에 아주 작은 보조 어댑터(전체의 1% 미만 용량)만 덧붙여 학습시켜 일반 PC GPU에서도 파인튜닝을 가능하게 만든 표준 기법입니다.',
        '수천만 원짜리 대형 서버 없이 12GB~24GB 그래픽카드 1장으로 우리 팀 전용 어댑터를 만들고 싶을 때',
        'Hugging Face의 TRL 라이브러리와 PEFT(LoRA) 조합이 전 세계 튜토리얼의 표준 코드입니다.',
        '본체 모델 1개에 "해석용 LoRA", "메일용 LoRA"처럼 업무별 작은 어댑터만 갈아끼워 쓰는 응용도 가능합니다.'),
      mkTool('파인튜닝용 데이터셋 정제', 'Argilla / Lilac / 엑셀 CSV', ['데이터 품질', '무료', '오픈소스'],
        '파인튜닝 성공의 90%는 알고리즘이 아니라 "깨끗하고 일관된 질문-모범답안 쌍"입니다. 중복과 오류를 검수해 JSONL 학습 파일로 다듬는 도구들입니다.',
        '파인튜닝을 시작하기 전, 사내 Q&A 500~1,000건을 일관된 품질의 모범 답안으로 검수·정제할 때',
        '초기 200~500건 정도는 구글 시트나 엑셀에서 [입력 | 모범답안] 2열로 정리해 파이썬으로 JSONL 변환하는 게 가장 확실합니다.',
        '"쓰레기를 넣으면 쓰레기가 나온다(Garbage In, Garbage Out)" — 엉성한 1만 건보다 완벽한 300건이 훨씬 잘 학습됩니다.'),
      mkTool('RAG 우선 검증 조합', 'AnythingLLM / Dify / NotebookLM', ['1차 권장', '무료', '윈도우 실행 가능'],
        '파인튜닝을 결정하기 전에 "혹시 RAG와 프롬프트만으로 이미 95% 해결되지 않을까?"를 하루 만에 먼저 검증해 볼 수 있는 무료 RAG 도구들입니다.',
        '경영진이나 팀에서 "우리도 사내 AI 파인튜닝 하자"고 제안했을 때, 실제로 RAG로 해결되는지 먼저 증명할 때',
        '동일한 사내 문서와 평가 질문 20개를 RAG에 먼저 돌려 합격률을 측정한 뒤 부족한 부분만 파인튜닝으로 보완하세요.',
        '대부분의 사내 Q&A·규정 검색 프로젝트는 이 단계에서 이미 충분한 정확도를 달성해 수개월의 비용을 아낍니다.'),
      mkTool('인기 유료 · 원클릭 클라우드 파인튜닝', 'OpenAI Fine-Tuning / Google Vertex AI Tuning', ['인기 유료 TOP', '종량제', '클라우드'],
        'GPU 서버를 직접 다루지 않고 JSONL 학습 파일만 웹 콘솔에 업로드하면, 수십 분 안에 나만의 맞춤형 GPT/Gemini 전용 모델을 만들어 API 주소로 바로 띄워줍니다.',
        '인프라 관리 없이 안정적인 상용 모델(GPT-4o-mini, Gemini Flash 등)을 우리 회사 출력 형식에 딱 맞게 특화할 때',
        '대형 모델보다 가볍고 빠른 경량 모델(Flash/Mini)을 파인튜닝하면, 대형 모델급 품질을 1/10 비용과 초고속으로 뽑을 수 있습니다.',
        '업로드한 기업 API 학습 데이터는 기본적으로 공용 모델 학습에 쓰이지 않지만, 계약 약관을 항상 확인하세요.', 'paid'),
      mkTool('인기 유료 · 오픈소스 파인튜닝 전문 클라우드', 'Together AI / Fireworks AI / AWS Bedrock', ['인기 유료 TOP', '종량제', '클라우드'],
        'Llama·Qwen 같은 오픈웨이트 모델을 초고속 클라우드 GPU로 저렴하게 파인튜닝하고, 완성된 모델을 초당 수백 토큰의 쾌속 API로 호스팅해 주는 대표 플랫폼입니다.',
        '오픈소스 모델을 파인튜닝해 소유권을 확보하면서도 사내 GPU 서버 구매·운영 부담을 덜고 싶을 때',
        '학습이 끝난 LoRA 가중치 파일을 직접 다운로드해 추후 사내 온프레미스 서버로 이전할 수도 있습니다.', 'paid'),
      mkTool('인기 유료 · 학습 실험 추적 대시보드', 'Weights & Biases (W&B)', ['인기 유료 TOP', '개인 무료·팀 유료', 'MLOps'],
        '파인튜닝을 여러 번 돌릴 때 어느 설정에서 오차(Loss)가 가장 예쁘게 떨어지고 과적합(외우기만 함)이 안 생겼는지 실시간 그래프로 기록·비교하는 업계 표준 도구입니다.',
        '본격적으로 여러 버전의 파인튜닝 모델을 실험하며 최적 학습 횟수(Epoch)와 품질을 관리할 때',
        '개인 연구·학습 용도는 무료 플랜이 넉넉하며, 팀 공용 모델 레지스트리와 협업 기능에서 유료 전환합니다.', 'paid')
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
          '사내 AI 도입 회의에서 가장 많이 나오는 질문이 "파인튜닝 해야 하나요, RAG 해야 하나요?"입니다. 둘은 경쟁 관계가 아니라 목적이 완전히 다른 도구이며, 실무에서는 무조건 가벼운 단계부터 시작합니다.',
          [
            { k: 'RAG가 정답인 경우 (실무 80%)', v: '사내 규정·도면·시험 이력처럼 수시로 업데이트되는 지식을 검색하고, 답변에 정확한 파일·페이지 출처를 남겨야 할 때' },
            { k: '파인튜닝이 정답인 경우', v: '반복되는 특수 분류 기준, 사내 고유 보고서 문체, 좁은 도메인 지식을 가벼운 소형 모델에 깊이 체화시켜 빠르고 싸게 돌릴 때' },
            { k: '실무 도입 황금 순서', v: '① 프롬프트·SKILL.md (10분) → ② RAG (며칠) → ③ 그래도 부족한 스타일·속도만 파인튜닝 (수주)' }
          ],
          ['파인튜닝', 'LLM', '프롬프트', '스킬']
        ) +

        '<section id="sec-diagram" class="section-block">' +
          '<div class="eyebrow">GRAPHIC ILLUSTRATION</div>' +
          '<h2 class="sec-title">실무 AI 맞춤화 3단계 사다리 (가벼움 → 깊음)</h2>' +
          '<div class="diag-box">' +
            '<div class="diag-top"><span style="font-size:14px;color:var(--text-2);">왼쪽에서 오른쪽으로 갈수록 비용과 난이도가 올라갑니다. 항상 1단계부터 검증하며 넘어가세요.</span><span class="hint-pill">각 단계를 클릭하면 설명 팝업이 열립니다</span></div>' +
            '<svg class="diag-svg" viewBox="0 0 1000 310">' +
              '<path class="flow-line" d="M 224 148 L 274 148" stroke="var(--blue)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 472 148 L 522 148" stroke="var(--green)" stroke-width="2.5"/>' +
              '<path class="flow-line" d="M 722 148 L 772 148" stroke="var(--amber)" stroke-width="2.5"/>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-8\',0)">' +
                '<rect x="24" y="56" width="198" height="184" rx="20" fill="var(--card)" stroke="var(--blue)" stroke-width="1.8"/>' +
                '<rect x="44" y="84" width="158" height="44" rx="10" fill="var(--blue-soft)"/>' +
                '<text x="123" y="111" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--blue)">비용 0원 · 10분</text>' +
                '<text x="123" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">1. 프롬프트 · 스킬</text>' +
                '<text x="123" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">업무 지시서 전달</text>' +
              '</g>' +
              '<g class="svg-node" onclick="openNodePopup(\'2-8\',1)">' +
                '<rect x="278" y="56" width="192" height="184" rx="20" fill="var(--card)" stroke="var(--green)" stroke-width="1.8"/>' +
                '<rect x="298" y="84" width="152" height="44" rx="10" fill="var(--green-soft)"/>' +
                '<text x="374" y="111" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--green)">최신 지식 · 출처 OK</text>' +
                '<text x="374" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--text-1)">2. RAG (참고서)</text>' +
                '<text x="374" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">실무 80% 표준 정답</text>' +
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
                  '<tr><td>최신 문서 반영</td><td>파일 교체 즉시 1분 내 반영</td><td>문서 바뀔 때마다 재학습 필요</td></tr>' +
                  '<tr><td>출처 표기</td><td>원문 파일명·페이지 정확히 제시</td><td>어디서 배웠는지 출처 추적 불가</td></tr>' +
                  '<tr><td>권한·문서 삭제</td><td>파일만 지우면 즉시 삭제 완료</td><td>모델 속에 섞여 특정 기억만 삭제 곤란</td></tr>' +
                  '<tr><td>가장 큰 강점</td><td>사내 규정·최신 사실·환각 억제</td><td>고유 말투·복잡한 분류 감각·소형 고속화</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. 파인튜닝을 하면 사내 매뉴얼 내용을 AI가 다 외워서 환각이 없어지나요?</div><div class="qa-a"><strong>오히려 반대인 경우가 많습니다!</strong> 파인튜닝은 "새로운 사실을 정확히 암기시키는 용도"보다 "특정 행동·말투·형식을 익히는 용도"에 강합니다. 정확한 사내 수치와 규정은 RAG가 훨씬 안전합니다.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. 파인튜닝하려면 데이터가 최소 얼마나 필요한가요?</div><div class="qa-a">LoRA 같은 경량 기법으로 스타일·형식을 맞추는 데는 깨끗하게 정제된 <strong>질문-답변 쌍 수백~수천 건</strong>이 필요합니다. PDF 10권만 그냥 던져 넣는다고 좋은 파인튜닝이 되지 않습니다.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">우리 팀이 추진하려는 AI 과제의 조건에 맞춰 왼쪽 스위치 4개를 눌러보세요. 오른쪽에서 과투자 없이 가장 성공 확률이 높은 접근 전략을 진단해 드립니다.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>사내 AI 과제 조건 체크</span><span style="color:var(--blue);">DECISION MATRIX</span></div>' +
              '<div class="lab-body">' +
                '<label class="ios-toggle-row"><span><strong>1. 참고 문서·규정이 자주 바뀜</strong> (주·월 단위 업데이트)</span><input type="checkbox" class="ios-switch" ' + (s.freqChange ? 'checked' : '') + ' onchange="wikiAct(\'2-8\',\'toggle\',\'freqChange\')" /></label>' +
                '<label class="ios-toggle-row"><span><strong>2. 답변에 원문 출처·페이지 필수</strong> (감사·검증 필요)</span><input type="checkbox" class="ios-switch" ' + (s.needCite ? 'checked' : '') + ' onchange="wikiAct(\'2-8\',\'toggle\',\'needCite\')" /></label>' +
                '<label class="ios-toggle-row"><span><strong>3. 사내 전용 판단 감각·특수 분류 스타일</strong> 고정 필요</span><input type="checkbox" class="ios-switch" ' + (s.customStyle ? 'checked' : '') + ' onchange="wikiAct(\'2-8\',\'toggle\',\'customStyle\')" /></label>' +
                '<label class="ios-toggle-row"><span><strong>4. 정제된 모범 Q&amp;A 수백~수천 건 + GPU</strong> 보유</span><input type="checkbox" class="ios-switch" ' + (s.hasData ? 'checked' : '') + ' onchange="wikiAct(\'2-8\',\'toggle\',\'hasData\')" /></label>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>최적 구축 전략 진단</span><span style="color:' + res.color + ';">STRATEGY</span></div>' +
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
                '<li><span class="sum-num">1</span><span><strong>RAG</strong>는 최신 지식과 출처 제공(참고서), <strong>파인튜닝</strong>은 말투와 판단 스타일 체화(연수원)가 목적입니다.</span></li>' +
                '<li><span class="sum-num">2</span><span>사내 문서 Q&amp;A의 80%는 파인튜닝 없이 <strong>프롬프트 + RAG</strong>만으로 더 싸고 정확하게 해결됩니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>파인튜닝을 할 때도 모델 전체가 아닌 <strong>LoRA/QLoRA</strong>와 고품질 정제 데이터가 핵심입니다.</span></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });

  // ===========================================================================
  // UNIT 2-9: 임베딩과 벡터 데이터베이스
  // ===========================================================================
  var VEC_QUERIES_2_9 = {
    crack: {
      query: '고무가 딱딱해지고 표면이 갈라져요',
      kwNote: '문서에 "딱딱해지고", "갈라져요"라는 정확히 일치하는 글자가 없어 검색 결과 0건!',
      docs: [
        { title: 'EPDM 열노화 경화 및 크랙 발생 원인 분석', kw: 0, vec: 94, hyb: 94 },
        { title: '오존 노출에 따른 고무 탄성 저하·균열 대책', kw: 0, vec: 89, hyb: 89 },
        { title: '스프링패드 품번 SP-101 도면 치수표', kw: 0, vec: 24, hyb: 24 }
      ]
    },
    code: {
      query: 'SP-101 내열 온도 기준',
      kwNote: '품번 "SP-101" 글자가 정확히 일치하므로 키워드 검색이 매우 강합니다! 반면 벡터만 쓰면 비슷한 다른 품번(SP-102)과 헷갈릴 수 있습니다.',
      docs: [
        { title: '스프링패드 품번 SP-101 열노화 120℃ 규격서', kw: 100, vec: 82, hyb: 98 },
        { title: '스프링패드 품번 SP-102 열노화 135℃ 규격서', kw: 25, vec: 84, hyb: 52 },
        { title: 'EPDM 열노화 경화 및 크랙 발생 원인 분석', kw: 15, vec: 63, hyb: 38 }
      ]
    },
    conv: {
      query: '해석 돌리는데 계산이 중간에 멈추고 에러나요',
      kwNote: '문서에는 "수렴 실패(Convergence Error)", "Cutback" 같은 전문 용어로 적혀 있어 일반 키워드 검색은 놓치지만, 벡터 임베딩은 뜻이 같음을 바로 알아챕니다.',
      docs: [
        { title: 'MSC Marc 접촉 해석 수렴 실패(Error 3009) 조치법', kw: 0, vec: 92, hyb: 92 },
        { title: '비선형 대변형 해석 Auto Cutback 반복 해결 가이드', kw: 0, vec: 85, hyb: 85 },
        { title: '신규 입사자 사내 VPN 설치 매뉴얼', kw: 0, vec: 12, hyb: 12 }
      ]
    }
  };

  W.registerUnit('2-9', {
    analogy: {
      tag: '2-9 역할 비유 · 뜻이 비슷한 책끼리 같은 서가에 꽂아두는 "의미 지도 도서관"',
      text: '문장의 의미를 숫자 좌표로 바꾸는 번역기가 임베딩(Embedding)이고, 그 좌표를 저장해 "딱딱해지고 갈라짐"이라고 물어도 같은 구역에 꽂힌 "경화 및 크랙" 문서를 찾아내는 도서관이 벡터 데이터베이스입니다.'
    },
    videos: [
      { id: 'RJnX-TZTWbo', title: '5-2. 개념 설명 - VectorDB, 임베딩 쉽게 이해하기', ch: '조코딩 · 10분' },
      { id: 'N28xpgWvNRU', title: '임베딩이랑 벡터DB 어떻게 쓰고 계세요? (실무 활용)', ch: '모두의AI · 27분' },
      { id: 'dUERkOdm8_s', title: '벡터 데이터베이스 (Vector Database) 핵심 원리', ch: '도리의 디지털라이프 · 8분' }
    ],
    popups: [
      { step: '01 · 문장의 좌표화', title: '임베딩 (Embedding · 의미 좌표 변환)', desc: '임베딩 전용 AI 모델이 문장을 [0.82, -0.14, 0.45, ...] 같은 수백~수천 차원의 숫자 좌표(벡터)로 바꿉니다. 뜻이 비슷할수록 좌표가 가까이 찍힙니다.', ex: '도서관 비유: "고무 경화·크랙"과 "딱딱해지고 갈라짐"은 글자는 달라도 같은 주제 좌표(예: 3층 A구역 12번)를 부여받습니다.' },
      { step: '02 · 의미 거리 계산', title: '코사인 유사도 (Cosine Similarity)', desc: '질문 좌표와 저장된 문서 좌표 사이의 각도(거리)를 계산해 0~100%로 "뜻이 얼마나 가까운지" 점수를 매깁니다.', ex: '도서관 비유: 내 질문 좌표에서 걸어서 가장 가까운 서가에 꽂힌 책 3권을 순식간에 집어 오는 원리입니다.' },
      { step: '03 · 초고속 의미 도서관', title: '벡터 데이터베이스 (Vector DB)', desc: '수백만 개의 문단 좌표(벡터)와 원본 텍스트를 저장하고, 수천 차원 공간에서 가장 가까운 이웃(ANN)을 0.01초 만에 찾아주는 전용 DB입니다.', ex: '도서관 비유: 일반 DB(SQL)가 품번 바코드로 찾는 창고라면, 벡터 DB는 "뜻과 분위기"로 찾아주는 의미 지도 도서관입니다.' },
      { step: '04 · 실무 최강 검색 공식', title: '하이브리드 검색 (키워드 + 벡터)', desc: '벡터 검색은 "뜻"을 잘 찾지만 "SP-101" 같은 고유 품번·에러 코드에 약할 수 있습니다. 그래서 전통 키워드(BM25) + 벡터 검색을 섞어 쓰는 하이브리드가 실무 정석입니다.', ex: '도서관 비유: 제목·바코드 정밀 검색(키워드)과 주제 서가 탐색(벡터)을 동시에 써서 어떤 질문도 놓치지 않습니다.' }
    ],
    tools: [
      mkTool('PostgreSQL 통합 벡터 DB', 'pgvector (PostgreSQL 확장)', ['실무 1순위', '완전 무료', '윈도우 실행 가능'],
        '1-7에서 배운 관계형 DB(PostgreSQL)에 확장 기능 하나만 켜면 일반 표(SQL)와 AI 벡터 검색을 한 DB에서 동시에 처리할 수 있는 가장 실용적인 선택입니다.',
        '새 벡터 DB를 따로 관리하기 부담스럽고, 부품 표(SQL) + 사내 매뉴얼 RAG(벡터)를 한 곳에서 통합 운영할 때',
        'Supabase 무료 프로젝트에서 "vector" 확장 스위치만 켜면 10초 만에 pgvector를 바로 실습할 수 있습니다.',
        '품번·부서·날짜 같은 정확한 SQL 필터와 의미 벡터 검색을 쿼리 한 줄로 결합할 수 있어 기업 실무에서 대세입니다.'),
      mkTool('입문자 최애 로컬 벡터 DB', 'Chroma / LanceDB', ['입문 추천', '완전 무료', '윈도우 실행 가능'],
        '별도 서버 설치 없이 SQLite처럼 내 PC 폴더 안에 파일 형태로 바로 저장되어, 파이썬 5줄이나 AnythingLLM 안에서 즉시 RAG 검색을 돌리는 초경량 벡터 DB입니다.',
        '복잡한 Docker 서버 없이 내 윈도우 PC에서 가볍게 파이썬 RAG 프로토타입이나 개인 문서 검색을 만들 때',
        '파이썬에서 "pip install chromadb" 설치 후 폴더 경로만 지정하면 바로 문서를 넣고 의미 검색을 실행할 수 있습니다.',
        'AnythingLLM의 기본 내장 DB가 바로 LanceDB여서 설치 즉시 파일 기반 벡터 검색이 작동합니다.'),
      mkTool('고성능 오픈소스 전용 벡터 DB', 'Qdrant / Milvus', ['고성능 표준', '오픈소스', '윈도우 실행 가능'],
        '수백만~수억 개 문단에서도 0.01초 만에 하이브리드 검색(키워드+벡터)과 메타데이터 필터링을 쾌속 처리하는 대표 오픈소스 벡터 데이터베이스입니다.',
        '사내 문서가 수만 건 이상으로 커져서 빠르고 안정적인 전용 벡터 검색 엔진이 필요할 때',
        'Docker로 Qdrant 컨테이너를 띄우면 localhost:6333/dashboard에서 내 문서들이 벡터 공간에 어떻게 모였는지 그림으로 볼 수 있습니다.',
        'Rust로 개발된 Qdrant는 메모리 효율이 뛰어나고 웹 시각화 대시보드가 깔끔해 중·대규모 RAG에서 인기가 높습니다.'),
      mkTool('한국어 최강 무료 로컬 임베딩', 'BGE-M3 / nomic-embed-text (Ollama)', ['한국어 강추', '완전 무료', '윈도우 실행 가능'],
        '한국어·영어·전문 용어가 섞인 사내 문서를 매우 정밀한 의미 좌표로 바꿔주는 대표 오픈소스 임베딩 모델입니다. Ollama로 내 PC에서 무료·오프라인 실행됩니다.',
        '사내 기밀 문서를 외부 API로 보내지 않고 한국어 기술 문서의 의미 검색 정확도를 최대로 끌어올리고 싶을 때',
        '터미널에서 "ollama pull bge-m3"를 입력하면 한국어·영문 혼용 문서에 최상위 성능을 내는 로컬 임베딩이 준비됩니다.',
        '특히 BGE-M3는 1개 모델로 밀집 벡터(의미)와 희소 벡터(키워드)를 동시에 지원해 한국어 하이브리드 RAG에 매우 강력합니다.'),
      mkTool('벡터 공간 3D 눈으로 보기', 'TensorFlow Embedding Projector', ['원리 시각화', '완전 무료', '설치 불필요'],
        '수백 차원의 임베딩 좌표를 3차원 우주 공간으로 펼쳐서, 실제로 뜻이 비슷한 단어와 문장들이 구름처럼 가까이 뭉쳐 있는 모습을 마우스로 돌려보며 체험합니다.',
        '"글자가 숫자 좌표로 바뀌어 가까이 모인다"는 임베딩 개념을 1분 만에 눈으로 직관적으로 이해하고 싶을 때',
        'projector.tensorflow.org에 접속해 오른쪽 검색창에 단어 하나를 치면 가장 가까운 이웃 단어들이 거리순으로 뜹니다.',
        '임베딩이 추상적인 수학이 아니라 실제로 "의미 지도"라는 점을 단번에 체감할 수 있습니다.'),
      mkTool('초고속 메모리 검색 엔진', 'FAISS (Meta 오픈소스)', ['연구·속도', '무료', '윈도우 실행 가능'],
        '메타(Meta)가 공개한 초고속 벡터 유사도 계산 라이브러리입니다. DB 서버 기능은 없지만 파이썬 스크립트 안에서 수십만 건 벡터를 순식간에 검색할 때 가볍게 쓰입니다.',
        '정적인 고정 문서 묶음을 파이썬 스크립트 안에서 가장 빠른 속도로 검색해 실험할 때',
        '문서가 자주 추가·삭제되고 부서별 필터가 필요하다면 FAISS보다 Chroma·Qdrant·pgvector를 선택하세요.',
        '내부적으로 많은 상용 벡터 검색 엔진의 알고리즘 교과서 역할을 하는 핵심 오픈소스입니다.'),
      mkTool('인기 유료 · 서버리스 관리형 벡터 DB', 'Pinecone', ['인기 유료 TOP', '클라우드', '서버리스'],
        '서버 관리·인덱스 튜닝 없이 API 키 하나로 수억 건의 벡터를 자동 확장 저장하고 하이브리드 검색까지 제공하는 전 세계 1위 관리형 벡터 DB 클라우드입니다.',
        '전산 서버 운영 부담 없이 대규모 상용 RAG 서비스에 안정적인 클라우드 벡터 검색을 바로 붙일 때',
        '무료 Starter 플랜으로 수십만 개 문단까지 충분히 테스트한 뒤 트래픽에 따라 종량제(Serverless)로 확장합니다.',
        '네임스페이스(Namespace) 기능으로 고객사·부서별 문서 공간을 깔끔하게 격리해 관리하기 좋습니다.', 'paid'),
      mkTool('인기 유료 · 초고품질 다국어 임베딩 API', 'OpenAI text-embedding-3 / Cohere Embed / Upstage Solar Embed', ['인기 유료 TOP', '초저가 종량제', 'API'],
        '한국어 문맥과 전문 기술 문장의 미세한 뉘앙스까지 정밀하게 좌표화하는 상용 임베딩 API입니다. 100만 토큰당 몇십~몇백 원 수준으로 LLM보다 훨씬 저렴합니다.',
        '로컬 PC 사양이 부족하거나, 최고 수준의 한국어 검색 정확도가 필요한 클라우드 RAG 파이프라인을 구축할 때',
        '주의: 임베딩 모델을 중간에 바꾸면 좌표 체계가 완전히 달라지므로, 기존 문서를 새 모델로 전부 다시 임베딩해야 합니다!',
        '한국어 기술 문서에는 Upstage·Cohere(다국어)나 오픈소스 BGE-M3가 영어 중심 모델보다 좋은 결과를 내는 경우가 많습니다.', 'paid'),
      mkTool('인기 유료 · 통합 검색+벡터 플랫폼', 'Elasticsearch / Elastic Cloud', ['인기 유료 TOP', '기업 표준', '하이브리드'],
        '전 세계 기업 검색 엔진의 표준인 Elasticsearch에 최신 벡터 검색이 통합되어, 품번·로그(키워드)와 자연어(벡터)를 합친 대규모 엔터프라이즈 하이브리드 검색에 최강입니다.',
        '이미 사내에 구축된 로그·문서 검색 인프라를 그대로 확장해 대규모 사내 하이브리드 AI 검색으로 발전시킬 때',
        '소규모 프로젝트엔 무거우므로 pgvector나 Qdrant로 시작하고, 전사 통합 검색 단계에서 검토하는 것이 정석입니다.', 'paid')
    ],
    initialState: { qKey: 'crack', mode: 'hybrid' },
    handlers: {
      setQ: function (s, wiki, key) { s.qKey = key; wiki.renderMain(); },
      setMode: function (s, wiki, m) { s.mode = m; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('2-9');
      var cur = VEC_QUERIES_2_9[s.qKey] || VEC_QUERIES_2_9.crack;
      var m = s.mode;
      var modeLabel = m === 'kw' ? '전통 키워드 (Ctrl+F)' : (m === 'vec' ? '벡터 의미 검색' : '하이브리드 (키워드+벡터)');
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
          '기존 검색(Ctrl+F)은 글자가 토씨 하나라도 다르면 문서를 못 찾습니다. RAG가 "딱딱해지고 갈라짐"이라는 질문으로 "경화 및 크랙" 보고서를 찾아내는 비밀이 바로 임베딩과 벡터 DB입니다.',
          [
            { k: '임베딩 (Embedding) = 의미 좌표 변환', v: '글자와 문장을 수백~수천 개 숫자로 이루어진 좌표로 바꿉니다. 글자가 달라도 뜻이 비슷하면 지도 위 아주 가까운 곳에 찍힙니다.' },
            { k: '벡터 DB = 초고속 의미 지도 도서관', v: '수백만 개의 문단 좌표를 저장해 두고, 질문 좌표와 거리가 가장 가까운 문서 조각을 0.01초 만에 찾아냅니다.' },
            { k: '실무 최강 = 하이브리드 검색', v: '의미로 찾는 벡터 검색 + 품번(SP-101)·에러 코드(3009)를 정확히 잡는 키워드 검색을 합쳐야 사내 검색이 완벽해집니다.' }
          ],
          ['LLM', 'API', 'JSON', '로컬']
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
                '<text x="123" y="102" text-anchor="middle" font-size="11" fill="#F5F5F7">"딱딱해지고 갈라짐"</text>' +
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
                '<text x="876" y="123" text-anchor="middle" font-size="11" fill="var(--text-2)">품번·자연어 모두 적중</text>' +
                '<text x="876" y="180" text-anchor="middle" font-size="16.5" font-weight="700" fill="var(--green)">4. 하이브리드 완성</text>' +
                '<text x="876" y="203" text-anchor="middle" font-size="12" fill="var(--text-2)">RAG 최고 정확도 달성</text>' +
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
                  '<tr><td>키워드 (Ctrl+F)</td><td>글자 철자가 똑같이 일치</td><td>품번(SP-101)·에러코드 최강 / 동의어는 못 찾음</td></tr>' +
                  '<tr><td>벡터 (임베딩)</td><td>문장 의미·좌표 거리 유사도</td><td>자연어·동의어 최강 / 숫자 코드 1자리 차이에 약함</td></tr>' +
                  '<tr><td>하이브리드</td><td>키워드 점수 + 벡터 점수 합산</td><td>품번과 자연어 질문 모두 정확하게 잡는 실무 정석</td></tr>' +
                '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="qa-stack">' +
              '<div class="qa-item"><div class="qa-q">Q. 일반 SQL 데이터베이스(1-7)와 벡터 DB는 무엇이 다른가요?</div><div class="qa-a">SQL DB는 <code>WHERE temp &gt;= 120</code>처럼 <strong>정확히 일치하는 조건</strong>을 찾는 데 최적화되었고, 벡터 DB는 <strong>"이 문장과 뜻이 가장 비슷한 문서 3개"</strong>를 찾는 데 특화되었습니다. 요즘은 <code>pgvector</code>로 둘을 하나로 합쳐 많이 씁니다.</div></div>' +
              '<div class="qa-item"><div class="qa-q">Q. 임베딩 모델을 나중에 더 좋은 걸로 바꾸면 바로 적용되나요?</div><div class="qa-a"><strong>주의하세요!</strong> 모델마다 좌표 지도 체계가 완전히 다르므로 임베딩 모델을 바꾸면 기존에 저장해 둔 사내 문서를 <strong>처음부터 다시 임베딩(재색인)</strong>해야 합니다.</div></div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<section id="sec-lab" class="section-block">' +
          '<div class="eyebrow">INTERACTIVE LAB</div>' +
          '<h2 class="sec-title">체험하기</h2>' +
          '<p class="sec-desc">왼쪽에서 질문 유형과 검색 엔진 방식을 바꿔보세요. 동의어 질문에서는 벡터 검색이, 품번(SP-101) 질문에서는 키워드·하이브리드 검색이 왜 압도적인지 점수 막대로 바로 비교할 수 있습니다.</p>' +
          '<div class="lab-grid">' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>검색어 &amp; 엔진 선택</span><span style="color:var(--blue);">SEARCH SIM</span></div>' +
              '<div class="lab-body">' +
                '<div>' +
                  '<div class="field-lbl">1. 사내 검색 질문 선택</div>' +
                  '<div class="btn-row">' +
                    '<button type="button" class="opt-btn ' + (s.qKey === 'crack' ? 'active' : '') + '" onclick="wikiAct(\'2-9\',\'setQ\',\'crack\')">"딱딱해지고 갈라짐" (동의어)</button>' +
                    '<button type="button" class="opt-btn ' + (s.qKey === 'code' ? 'active' : '') + '" onclick="wikiAct(\'2-9\',\'setQ\',\'code\')">"SP-101 내열 기준" (고유 품번)</button>' +
                    '<button type="button" class="opt-btn ' + (s.qKey === 'conv' ? 'active' : '') + '" onclick="wikiAct(\'2-9\',\'setQ\',\'conv\')">"계산 멈추고 에러" (구어체)</button>' +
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
                '<div class="tip-box"><strong>검색 특성 해설:</strong> ' + wiki.esc(cur.kwNote) + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="lab-card">' +
              '<div class="lab-head"><span>검색 적중률 · 유사도 순위</span><span style="color:var(--green);">' + wiki.esc(modeLabel) + '</span></div>' +
              '<div class="lab-body">' +
                '<div style="font-size:13px;color:var(--text-2);">입력 질문: <strong style="color:var(--text-1);">"' + wiki.esc(cur.query) + '"</strong></div>' +
                '<div style="display:flex;flex-direction:column;gap:12px;">' +
                  ranked.map(function (d, idx) {
                    var score = m === 'kw' ? d.kw : (m === 'vec' ? d.vec : d.hyb);
                    var col = score >= 80 ? 'var(--green)' : (score >= 40 ? 'var(--amber)' : 'var(--red)');
                    return '<div>' +
                      '<div style="display:flex;justify-content:space-between;gap:8px;font-size:13px;margin-bottom:4px;"><span>' + (idx + 1) + '위. ' + wiki.esc(d.title) + '</span><strong style="color:' + col + ';flex-shrink:0;">' + score + '%</strong></div>' +
                      '<div style="height:8px;border-radius:99px;background:var(--card-2);overflow:hidden;"><div style="height:100%;width:' + Math.max(2, score) + '%;background:' + col + ';border-radius:99px;transition:width 0.2s;"></div></div>' +
                    '</div>';
                  }).join('') +
                '</div>' +
                '<div class="tip-box"><strong>실무 결론:</strong> [SP-101] 질문에서 "벡터만"과 "하이브리드"를 번갈아 눌러보면, 왜 실무 RAG에서 하이브리드 검색이 필수인지 단번에 보입니다!</div>' +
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
                '<li><span class="sum-num">1</span><span><strong>임베딩</strong>은 글자의 의미를 숫자 좌표로 바꿔, 표현이 달라도 뜻이 비슷한 문서를 가깝게 묶습니다.</span></li>' +
                '<li><span class="sum-num">2</span><span><strong>벡터 DB</strong>는 이 좌표를 저장해 의미가 가장 가까운 문단을 0.01초 만에 꺼내는 도서관입니다.</span></li>' +
                '<li><span class="sum-num">3</span><span>고유 품번·에러 코드까지 놓치지 않으려면 <strong>키워드 + 벡터 하이브리드 검색</strong>이 정답입니다.</span></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
        '</section>' +
        wiki.renderArticleFooter(u)
      );
    }
  });
})(window.WIKI);