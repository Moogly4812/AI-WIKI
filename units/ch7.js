/**
 * 나만의 IT·AI 백과사전 — CHAPTER 07 모듈 (units/ch7.js)
 * 포함 단원: 7-1 ~ 7-8 (실무·엔지니어링 AI 적용 전체 8개 단원 풀버전 완료)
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
  // UNIT 7-1: 엑셀·CSV 데이터 파이썬 자동 정리
  // ===========================================================================
  var EXCEL_RECIPES_7_1 = {
    merge: {
      label: '폴더 안 엑셀 30개 파일 3초 병합',
      saved: '매주 수작업 40분 → 실행 2초 (99% 단축)',
      code:
        'import glob, pandas as pd\n\n' +
        '# 1) raw_data 폴더 안의 모든 .xlsx 파일 목록 수집\n' +
        'files = sorted(glob.glob("raw_data/*.xlsx"))\n' +
        'dfs = []\n' +
        'for f in files:\n' +
        '    df = pd.read_excel(f)\n' +
        '    df["원본파일"] = f.split("\\\\")[-1]\n' +
        '    dfs.append(df)\n\n' +
        '# 2) 하나로 합쳐 중복 제거 후 새 엑셀 저장 (원본 보존!)\n' +
        'merged = pd.concat(dfs, ignore_index=True).drop_duplicates()\n' +
        'merged.to_excel("output/통합_시험데이터.xlsx", index=False)\n' +
        'print(f"병합 완료: {len(files)}개 파일 / 총 {len(merged)}행")',
      out: '병합 완료: 30개 파일 / 총 4,820행\n→ output/통합_시험데이터.xlsx 저장 성공 (소요시간 1.8초)'
    },
    outlier: {
      label: '규격 이탈(NG) · 이상치 자동 필터링',
      saved: '눈으로 조건부 서식 검수 25분 → 0.5초 정밀 판정',
      code:
        'import pandas as pd\n\n' +
        'df = pd.read_csv("test_log.csv", encoding="utf-8-sig")\n\n' +
        '# 기준: 인장강도 12.0 MPa 미만 OR 경도 변화 ±8 초과 시 NG 판정\n' +
        'df["판정"] = df.apply(\n' +
        '    lambda r: "NG" if (r["인장강도_MPa"] < 12.0 or abs(r["경도변화"]) > 8) else "PASS",\n' +
        '    axis=1\n' +
        ')\n' +
        'ng_only = df[df["판정"] == "NG"]\n' +
        'ng_only.to_excel("output/NG_이상치_목록.xlsx", index=False)\n' +
        'print(f"전체 {len(df)}건 중 NG {len(ng_only)}건 자동 추출 완료")',
      out: '전체 1,240건 중 NG 7건 자동 추출 완료\n• LOT-042: 인장 10.8 MPa (기준 12.0 미달)\n• LOT-109: 경도변화 +9.5 (기준 ±8 초과)'
    },
    chart: {
      label: '시험 데이터 평균·표준편차 표 + 자동 그래프',
      saved: '엑셀 피벗·차트 서식 맞추기 30분 → 1초 PNG+엑셀 동시 출력',
      code:
        'import pandas as pd\n' +
        'import matplotlib.pyplot as plt\n\n' +
        'plt.rcParams["font.family"] = "Malgun Gothic"  # 윈도우 한글 깨짐 방지\n' +
        'df = pd.read_excel("output/통합_시험데이터.xlsx")\n\n' +
        'summary = df.groupby("재질")["인장강도_MPa"].agg(["count", "mean", "std"]).round(2)\n' +
        'summary.to_excel("output/재질별_요약표.xlsx")\n\n' +
        'summary["mean"].plot(kind="bar", yerr=summary["std"], capsize=4, color="#0A84FF")\n' +
        'plt.title("재질별 평균 인장강도 (MPa)")\n' +
        'plt.ylabel("MPa")\n' +
        'plt.tight_layout()\n' +
        'plt.savefig("output/인장강도_비교그래프.png", dpi=200)',
      out: '재질별 요약: EPDM(14.2±0.4 MPa), FKM(16.8±0.5 MPa), NR(18.1±0.6 MPa)\n→ output/인장강도_비교그래프.png (200 DPI) 생성 완료!'
    }
  };

  W.registerUnit('7-1', {
    analogy: {
      tag: '7-1 역할 비유 · 매주 똑같은 엑셀 복사·필터·차트 작업을 손으로 하지 않고, "3초 만에 대신 해주는 전용 파이썬 로봇 팔"',
      text: '엑셀은 눈으로 보고 수정하기엔 최고지만, 파일 30개 합치기·수만 행 CSV 분석·매주 반복되는 NG 필터링은 손으로 하면 실수도 잦고 시간도 오래 걸립니다. 코드를 AI에게 짜달라고 해서 한 번만 저장해 두면 평생 클릭 한 번으로 끝납니다.'
    },
    videos: [
      { id: 'EjTGSYCWmEo', title: '사무직 칼퇴 필수 기술 파이썬 엑셀 업무 자동화 배우기', ch: '스타트코딩 · 19분' },
      { id: 'cCZchUbeGpI', title: '하루만에 끝내는 엑셀 자동화! 파이썬 업무 자동화 실전 입문', ch: '스타트코딩 · 104분' },
      { id: 'qGWRHEtB40A', title: '엑셀 자동화 | 바이브코딩으로 3분 만에 자동 정리 스크립트 만들기', ch: '과잉해석 · 3분' }
    ],
    popups: [
      { step: '01 · 원본 절대 보존', title: '입력 폴더(`raw_data/`)와 출력 폴더(`output/`) 분리', desc: '자동화 스크립트가 원본 엑셀을 직접 덮어쓰면 실수했을 때 복구가 어렵습니다. 항상 원본은 읽기 전용 폴더에 두고, 가공 결과는 `output/`에 새 파일로 저장합니다.', ex: '안전 철칙: "원본 파일은 절대 건드리지 말고 새 이름으로 저장해 줘"를 AI 프롬프트에 꼭 넣으세요!' },
      { step: '02 · 데이터 적재 & 정제', title: '`pandas`로 30개 파일·10만 행을 1초 만에 읽기', desc: '엑셀은 10만 행만 넘어도 버벅이지만 파이썬 `pandas`는 수십만 행 CSV·엑셀을 순식간에 불러와 빈칸(NaN)·중복·공백 오타를 일괄 청소합니다.', ex: '한글 팁: 윈도우 CSV는 `encoding="cp949"` 또는 `utf-8-sig`로 읽고 저장해야 한글이 안 깨집니다.' },
      { step: '03 · 규칙 판정 & 집계', title: '오타 0%의 자동 NG 판정 · `groupby` 요약', desc: 'LLM에게 숫자 계산을 맡기면 환각 오차가 생기지만, AI가 짜준 파이썬 코드가 계산하면 1,000만 건을 돌려도 오차가 정확히 0%입니다!', ex: '황금 조합: "계산과 필터링은 파이썬 코드가, 최종 3줄 보고 문장 작성만 AI가!"' },
      { step: '04 · 보고서 양식·그래프 출력', title: '`openpyxl` 서식 + `matplotlib` 고해상도 그래프', desc: '정리된 표에 빨간색 NG 셀 강조 서식을 입히거나(openpyxl), 보고서 PPT에 바로 붙일 200 DPI 그래프 PNG까지 한 번에 자동 출력합니다.', ex: '실무 쾌감: 매주 월요일 아침 폴더에 새 파일만 넣고 더블클릭 1번이면 주간 분석 표와 차트가 완성됩니다.' }
    ],
    tools: [
      mkTool('파이썬 엑셀·CSV 최강 콤비', 'pandas + openpyxl', ['실무 1순위', '완전 무료', '윈도우 실행 가능'],
        '전 세계 데이터 정리의 표준인 `pandas`(병합·필터·집계)와 엑셀 서식·색상·열 너비를 다루는 `openpyxl` 조합입니다. AI가 코드를 가장 정확히 짜주는 라이브러리입니다.',
        '매주 반복되는 여러 엑셀 시트 병합, 조건 필터링, 품목별 평균/표준편차 표 생성을 자동화할 때',
        '가상환경에서 `pip install pandas openpyxl` 설치 후 아래 체험실 코드를 복사해 샘플 파일로 바로 돌려보세요.',
        '기존 엑셀에 예쁜 서식(로고·병합셀)이 그대로 유지돼야 한다면 `openpyxl`로 특정 셀 값만 채워 넣는 방식이 깔끔합니다.'),
      mkTool('초대용량 CSV 초고속 처리', 'DuckDB / Polars', ['대용량 강추', '완전 무료', '윈도우 실행 가능'],
        '엑셀이 아예 열리지도 않는 500MB~수 GB짜리 시험기·센서 로그 CSV 파일을 메모리 부족 없이 1~2초 만에 집계·필터링해 주는 차세대 초고속 도구입니다.',
        '수백만 행 시험기 원시 로그(Raw CSV)를 열 때마다 엑셀이 멈춰버릴 때',
        'SQL이 편하다면 `duckdb`, 파이썬 체이닝이 편하다면 `polars`를 AI에게 지정해 스크립트를 짜달라고 하세요.',
        'pandas로 40초 걸리던 대용량 시험 데이터 전처리가 DuckDB/Polars로 바꾸면 1초로 줄어듭니다.'),
      mkTool('보고서용 고해상도 그래프', 'matplotlib / plotly', ['시각화 필수', '완전 무료', '윈도우 실행 가능'],
        '`matplotlib`은 논문·보고서용 깔끔한 PNG 그래프를 일괄 저장하고, `plotly`는 마우스를 올리면 정확한 수치가 뜨는 인터랙티브 HTML 차트를 만들어 줍니다.',
        '시험 결과 비교 막대그래프, 온도-응력 곡선 수십 장을 매번 엑셀에서 손으로 그리기 지칠 때',
        '윈도우에서 한글 제목이 네모(□□)로 깨지면 코드 맨 위에 `plt.rcParams["font.family"] = "Malgun Gothic"` 2줄만 넣으세요.',
        '음수(-) 기호 깨짐 방지용 `plt.rcParams["axes.unicode_minus"] = False`도 함께 넣어두는 게 정석입니다.'),
      mkTool('노코드 엑셀 내장 자동화', 'Excel Power Query (데이터 가져오기)', ['설치 불필요', '엑셀 기본 내장', '윈도우 실행 가능'],
        '파이썬 설치가 막힌 회사 PC에서도 엑셀 상단 [데이터 → 파일에서 → 폴더에서] 기능만으로 폴더 안 30개 엑셀을 자동 병합하고 [모두 새로 고침] 버튼 1개로 갱신합니다.',
        '회사 보안 규정상 파이썬을 깔 수 없지만 매주 반복되는 폴더 엑셀 합치기를 자동화해야 할 때',
        '엑셀 [데이터] 탭 → [데이터 가져오기] → [폴더에서]를 선택하고 "결합 및 변환"을 한 번만 설정해 두세요.',
        '다음 주에 새 파일이 들어오면 폴더에 넣고 엑셀에서 [모두 새로 고침]만 누르면 끝나는 숨은 사기 기능입니다!'),
      mkTool('인기 유료 · 채팅창 즉시 파이썬 분석', 'ChatGPT Plus (데이터 분석) / Claude Analysis', ['인기 유료 TOP', '월 구독', '설치 불필요'],
        '내 PC에 파이썬을 깔지 않아도 CSV/엑셀 파일을 채팅창에 던지고 "이상치 뽑고 그래프 그려줘"라고 하면, 클라우드 샌드박스에서 AI가 직접 파이썬을 돌려 완성 파일까지 내려받게 해 줍니다.',
        '기밀이 아닌 공개/마스킹 엑셀 데이터를 급하게 1회성으로 분석하고 차트 이미지를 뽑아야 할 때',
        '사내 기밀 원가·배합·고객 데이터는 절대 올리지 말고, 대신 "컬럼 이름만 알려줄 테니 내 PC에서 돌릴 파이썬 코드를 짜줘"로 쓰세요!', 'paid'),
      mkTool('인기 유료 · 엑셀 내부 통합 AI', 'Microsoft 365 Copilot in Excel (Python in Excel)', ['인기 유료 TOP', '기업용', '윈도우 실행 가능'],
        '엑셀 화면 오른쪽 사이드바에서 자연어로 수식·피벗·파이썬 분석을 바로 지시하고, 사내 보안 경계 안에서 시트에 즉시 결과를 반영합니다.',
        '회사에서 M365 Copilot 라이선스를 지원받을 때, 기존 엑셀 시트 안에서 벗어나지 않고 자동화할 때',
        '엑셀 수식 칸에 `=PY(`를 입력해 쓰는 "Python in Excel" 기능도 M365에 순차 통합되어 활용도가 높습니다.', 'paid')
    ],
    initialState: { recipe: 'merge' },
    handlers: {
      setRecipe: function (s, wiki, k) { s.recipe = k; wiki.renderMain(); },
      copyCode: function (s, wiki) {
        var cur = EXCEL_RECIPES_7_1[s.recipe] || EXCEL_RECIPES_7_1.merge;
        wiki.copyText(cur.code, '파이썬 엑셀 자동화 코드가 클립보드에 복사되었습니다.');
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('7-1');
      var cur = EXCEL_RECIPES_7_1[s.recipe] || EXCEL_RECIPES_7_1.merge;
      return buildUnitPage(u, wiki, {
        headline: '숫자 계산을 AI에게 직접 시키지 마세요 —<br/>"AI가 짜준 파이썬 코드"가 엑셀을 정리하면 오차 0%, 속도 100배입니다.',
        sub: 'LLM에게 엑셀 수천 행의 합계·필터링을 바로 시키면 환각으로 숫자를 틀리지만, 파이썬(`pandas`) 코드를 대신 짜서 내 PC에서 실행하면 기밀 유출 0% · 계산 오차 0%로 평생 재사용합니다.',
        heroRows: [
          { k: '가장 안전한 실무 공식', v: '기밀 엑셀을 AI에 올리지 말고, <strong>컬럼 이름 1줄(예: 품번, 재질, 인장강도)만 알려주고 파이썬 코드를 받아</strong> 내 PC에서 실행하세요!' },
          { k: '가장 체감 효과가 큰 3대 작업', v: '① 폴더 안 엑셀 30개 1초 병합 ② 규격 이탈(NG) 자동 필터·색상 강조 ③ 재질별 평균·표준편차 표 + 200 DPI 그래프 일괄 생성' },
          { k: '실수 방지 절대 규칙', v: '원본 파일(`raw_data/`)은 절대 덮어쓰지 말고 항상 새 폴더(`output/`)에 저장하며, 첫 실행 시 기존 엑셀 정답 2~3건과 검산하세요.' }
        ],
        terms: ['로컬', '프롬프트', 'JSON', 'Git'],
        diagTitle: '기밀 엑셀을 유출 없이 파이썬으로 3초 자동 정리하는 4단계',
        diagSub: '데이터는 내 PC 밖으로 한 글자도 나가지 않고, AI가 작성해 준 파이썬 코드만 내려받아 실행합니다.',
        svgNodes: [
          { top: '컬럼 구조만 전달', mono: '헤더 1줄 + 요구조건', title: '1. AI에 코드 요청', sub: '실제 사내 수치 노출 0%' },
          { top: '로컬 폴더 적재', mono: 'pandas.read_excel()', title: '2. 원본 안전 읽기', sub: 'raw_data/ 30개 일괄 로드', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '오차 0% 정밀 연산', mono: '필터 · 집계 · 그래프', title: '3. 자동 정제 · 계산', sub: 'NG 판정 · 평균·표준편차' },
          { top: '완성 파일 출력', mono: 'output/*.xlsx + .png', title: '4. 보고서 재료 완성', sub: '매주 클릭 1번 재사용' }
        ],
        cmpTitle: '수작업 엑셀 vs Excel Power Query vs 파이썬(pandas) 비교',
        cmpHead: ['구분', '속도 · 대용량 한계', '가장 잘 맞는 상황'],
        cmpRows: [
          ['수작업 엑셀', '10만 행↑ 버벅임 · 매주 반복 실수', '1회성 소규모 표 수정, 눈으로 보는 서식 작업'],
          ['Excel Power Query', '설치 불필요 · 엑셀 내장 버튼 갱신', '파이썬 설치가 막힌 PC에서 정형 폴더 병합'],
          ['파이썬 (pandas)', '수십만 행 2초 · 그래프·메일 연계 가능', '매주 반복 시험 데이터 집계·NG 추출·차트 일괄 제작']
        ],
        qas: [
          ['Q. 엑셀 파일을 파이썬으로 읽었는데 한글 컬럼이나 숫자가 깨져요!', 'CSV 파일이라면 <code>encoding="utf-8-sig"</code> 또는 윈도우 엑셀 기본 인코딩인 <code>encoding="cp949"</code>를 지정하면 99% 해결됩니다. 또 엑셀 위쪽에 제목 줄이 2~3줄 있다면 <code>skiprows=2</code> 옵션을 붙이면 표 머리글부터 깔끔히 읽습니다.'],
          ['Q. 파이썬 코드를 한 번 만들어 두면 매번 VS Code를 열어서 실행해야 하나요?', '아니요! 폴더에 <code>실행.bat</code> 텍스트 파일 하나를 만들어 <code>.venv\\Scripts\\python.exe run.py</code> 한 줄만 적어두면, 다음 주부터는 <strong>바탕화면 아이콘 더블클릭 1번</strong>으로 끝납니다!']
        ],
        labDesc: '왼쪽에서 현장에서 가장 자주 반복되는 엑셀·CSV 자동화 3가지 레시피를 눌러보세요. 내 PC에서 바로 복사해 실행할 수 있는 파이썬 코드와 실행 결과를 확인할 수 있습니다.',
        summary: [
          '엑셀 숫자를 AI 채팅창에 직접 맡기지 말고 <strong>컬럼 이름만 알려줘 파이썬(`pandas`) 코드를 받아 로컬 실행</strong>하세요.',
          '<strong>원본 폴더(`raw_data`) 보존 · 출력 폴더(`output`) 분리 · 한글 인코딩(`utf-8-sig` / `Malgun Gothic`)</strong> 3가지만 챙기면 에러가 없습니다.',
          '완성된 스크립트는 <strong>`.bat` 더블클릭 파일</strong>로 묶어두면 매주 40분 걸리던 반복 정리가 2초로 줄어듭니다.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>실전 엑셀 자동화 레시피 선택</span><span style="color:var(--green);">' + wiki.esc(cur.saved) + '</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(EXCEL_RECIPES_7_1).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.recipe === k ? 'active' : '') + '" onclick="wikiAct(\'7-1\',\'setRecipe\',\'' + k + '\')">' + wiki.esc(EXCEL_RECIPES_7_1[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<pre class="code-pre" style="color:#30D158;">실행 결과 미리보기:\n' + wiki.esc(cur.out) + '</pre>' +
              '<div class="tip-box"><strong>AI 요청 팁:</strong> "내 엑셀 컬럼은 [품번, 재질, 인장강도_MPa, 경도변화]야. 원본은 건드리지 말고 output 폴더에 저장하는 파이썬 코드 짜줘."</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>바로 실행하는 Python (pandas) 코드</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'7-1\',\'copyCode\')">코드 복사</button></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(cur.code) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 7-2: 회의록·주간보고서 자동 초안 파이프라인
  // ===========================================================================
  function buildReport7_2(s) {
    var src = [];
    if (s.audio) src.push('회의 음성 녹취(STT)');
    if (s.memo) src.push('거친 업무 메모');
    if (s.prevPlan) src.push('지난주 계획 대비 실적');
    var header = '# 입력 재료: ' + (src.length ? src.join(' + ') : '(입력 재료를 1개 이상 선택하세요)') + '\n';
    if (s.outType === 'meeting') {
      return header +
        '\n[AI 자동 생성 회의록 초안]\n' +
        '1. 핵심 결정 사항 (3줄)\n' +
        '- SP-101 볼트홀 Ø8.0→Ø8.5 설변(Rev.4) 확정, 금주 금요일 T1 시사출 진행\n' +
        '- EPDM 120℃ 열노화 시험 결과 PASS 확인 → 양산 이관 승인\n' +
        '- 150℃ 고온 조건 모델은 FKM 대체 배합 2차 시험 진행 결정\n\n' +
        '2. Action Items (할 일 표)\n' +
        '| 담당자 | 실행 항목 | 마감일 | 비고 |\n' +
        '|---|---|---|---|\n' +
        '| 김수석 | SP-101 Rev.4 도면 비교표 배포 | 수요일 11:00 | 협력사 공유 |\n' +
        '| 박대리 | FKM 시편 5종 열노화 시험 의뢰 | 목요일 17:00 | 시험실 예약 |';
    }
    if (s.outType === 'weekly') {
      return header +
        '\n[팀장 보고용 주간업무보고 초안]\n' +
        '■ 이번 주 주요 실적' + (s.prevPlan ? ' (지난주 계획 대비 달성률 100%)' : '') + '\n' +
        '  1) SP-101 Rev.4 설변 검토 완료 및 협력사 금형 수정 착수\n' +
        '  2) 고무 열노화 시험 데이터 파이썬 자동 정리 도입 (주 40분→2초 단축)\n\n' +
        '■ 다음 주 핵심 계획\n' +
        '  1) SP-101 T1 시사출 초물 치수 검수 (목)\n' +
        '  2) FKM 고온 대체 배합 인장·경도 시험 중간 리뷰 (금)\n\n' +
        '■ 주요 이슈 · 지원 요청\n' +
        '  - [지연 위험] 금형 수정 확정 지연 시 T1 일정 2일 순연 가능 → 수요일 오전 사전 점검 예정';
    }
    return header +
      '\n[협력사 · 유관부서 공유용 5줄 요약]\n' +
      '안녕하세요, 오늘 협의된 핵심 사항 공유드립니다.\n' +
      '1) 확정 사양: SP-101 Rev.4 (볼트홀 Ø8.5 변경)\n' +
      '2) 목표 일정: 금주 금요일 T1 시사출\n' +
      '3) 당사 조치: 수요일 오전 최종 도면 비교표 송부 예정\n' +
      '4) 확인 요청: 금형 수정 소요 일정 및 이상 유무 회신 부탁드립니다.';
  }

  W.registerUnit('7-2', {
    analogy: {
      tag: '7-2 역할 비유 · 거친 메모와 녹음 파일을 넣으면 표준 보고서 초안으로 찍어내는 "자동 편집 데스크"',
      text: '금요일 오후마다 "이번 주에 내가 뭘 했더라?" 기억을 쥐어짜고 회의록을 처음부터 타이핑할 필요가 없습니다. [음성 받아쓰기(STT) + 일일 거친 메모 → 고정 보고서 템플릿(SKILL) → 1분 검수] 파이프라인을 한 번만 만들어 두면 보고서 작성 시간이 1/5로 줄어듭니다.'
    },
    videos: [
      { id: 'DjttMQ8b4U0', title: '[클로바노트] AI 회의록 자동 생성 및 실무 활용법', ch: '네이버웍스 · 9분' },
      { id: 'CxM-awWH57E', title: 'AI로 회의록 · 속기 · 주간보고서 초안까지 한 번에 자동화하기', ch: '오은환의 하이라이트 · 14분' },
      { id: 'SCojMjk39tI', title: '회의 끝나자마자 회의록 자동 완성! Clova Note + AI 실전편', ch: '초코AI · 5분' }
    ],
    popups: [
      { step: '01 · 재료 수집 (Zero Friction)', title: '음성 녹취(STT) + 매일 3줄 거친 메모', desc: '회의 중엔 완벽히 적으려 애쓰지 말고 음성 녹취(클로바노트·Whisper 로컬)나 키워드만 던져 둡니다. 주간보고는 매일 퇴근 전 메모장 3줄만 쌓아두는 게 비결입니다.', ex: '수집 팁: 문장을 다듬지 말고 "SP-101 홀 8.5 확정, 금욜 T1, 박대리 FKM 의뢰"처럼 거칠게만 적어두면 AI가 완벽히 엮어줍니다.' },
      { step: '02 · 보안 점검 (로컬 vs 클라우드)', title: '대외비 회의는 오프라인 로컬 Whisper + 로컬 LLM!', desc: '신차 설계·단가 협상 같은 대외비 회의를 외부 클라우드 녹취 앱에 올리면 보안 규정 위반이 됩니다. 기밀 회의는 내 PC에서 인터넷 없이 도는 `Whisper` + `Ollama` 조합을 씁니다.', ex: '보안 구분: 일반 세미나·공개 회의 = 클로바노트/Teams, 1급 대외비 회의 = 오프라인 로컬 Whisper!' },
      { step: '03 · 고정 양식(SKILL.md) 적용', title: '우리 팀 표준 양식 + "담당자·마감일 표" 강제', desc: '단순 요약은 뜬구름 잡는 글이 됩니다. 반드시 ① 핵심 결정 3줄 ② [담당자 | 할 일 | 마감일] 표 ③ 미결 이슈/리스크 3구역 템플릿을 고정해 매번 똑같은 보고서를 뽑습니다.', ex: '팀장 취향 반영: 과거에 팀장님께 칭찬받았던 우수 주간보고서 1개를 예시(Few-Shot)로 넣어두면 말투까지 똑같이 씁니다!' },
      { step: '04 · 사람 2분 최종 검수', title: '고유명사(품번·사람 이름·숫자)만 콕 짚어 확인', desc: '음성 인식(STT)은 전문 용어("EPDM" → "이피디엠", "SP-101" → "에스피 백일")를 자주 오인식합니다. 초안에서 품번·숫자·담당자 이름만 2분 검수하고 발송합니다.', ex: '속도 혁신: 백지 작성 40분 → AI 초안 15초 + 사람 숫자 검수 2분 = 95% 시간 절약!' }
    ],
    tools: [
      mkTool('사내 대외비 완전 오프라인 녹취(STT)', 'Whisper (faster-whisper / Vibe 앱)', ['보안 1순위', '완전 무료', '윈도우 실행 가능'],
        'OpenAI가 공개한 최강 음성인식 모델을 내 윈도우 PC 안에서 인터넷 연결 0%로 돌려, 대외비 회의 녹음 파일(.m4a/.mp3)을 한국어 텍스트로 무료 변환합니다.',
        '외부 클라우드 앱(클로바노트 등)에 올릴 수 없는 사내 대외비 기술 회의를 안전하게 텍스트화할 때',
        '코딩 없이 쓰려면 무료 오픈소스 앱 "Vibe(thewh1teagle/vibe)"를 설치해 녹음 파일을 드래그하고 `large-v3-turbo` 모델을 고르세요.',
        '변환된 텍스트를 로컬 Ollama(Qwen 14B)에 넘기면 사내 유출 0%의 완벽한 오프라인 회의록 파이프라인이 완성됩니다.'),
      mkTool('한국어 화자 분리 최강 무료 녹취', '네이버 클로바노트 (CLOVA Note)', ['한국어 1위', '무료 플랜', '설치 불필요'],
        '한국어 회의 음성 인식과 "참석자 1 / 참석자 2" 화자 분리 정확도가 국내 최상위권이며, 무료 플랜에서도 매월 넉넉한 녹음 변환 시간과 기본 AI 요약을 제공합니다.',
        '보안 등급이 낮은 일반 스터디·세미나·공개 미팅을 스마트폰으로 녹음해 빠르게 텍스트로 뽑을 때',
        '녹음 종료 후 "자주 쓰는 단어(사내 용어·부품명)"를 미리 등록해 두면 전문 용어 오타가 확 줄어듭니다.',
        '텍스트를 내려받아 우리 팀 전용 회의록 프롬프트/스킬에 넣으면 훨씬 깔끔한 Action Item 표로 재가공됩니다.'),
      mkTool('주간보고서 무료 자동 축적 노트', 'Obsidian / Notion / 일일 메모 폴더', ['습관 1순위', '무료', '윈도우 실행 가능'],
        '월~금 매일 퇴근 전 1분씩 한 줄 메모(`2026-04-20.md`)만 쌓아두고, 금요일 오후 4시에 5일 치 메모와 지난주 보고서를 함께 AI에 넣어 10초 만에 주간보고 초안을 뽑습니다.',
        '금요일 오후마다 이번 주에 했던 일을 기억해 내느라 30분씩 낭비하는 패턴을 끊고 싶을 때',
        '폴더에 지난주 보고서 1개 + 이번 주 거친 메모 5줄을 붙여넣고 "지난주 양식·어조 그대로 이번 주 주간보고 작성해 줘"라고 시켜보세요.',
        '전주 계획과 금주 실적을 함께 넣으면 "계획 대비 달성 현황"과 "이월 항목"까지 AI가 놓치지 않고 챙겨줍니다.'),
      mkTool('Teams 사내 회의 기본 전사', 'Microsoft Teams 회의 기록 · 전사', ['회사 기본', 'M365 포함', '윈도우 실행 가능'],
        '회사에서 Microsoft Teams로 화상 회의를 한다면 별도 앱 없이 회의 중 [기록 → 전사 시작]을 켜두는 것만으로 누가 무슨 말을 했는지 타임스탬프와 함께 저장됩니다.',
        '사내 온라인·하이브리드 회의에서 별도 녹음기 없이 사내 보안 환경 안에서 대화록을 확보할 때',
        '회의 종료 후 생성된 `.vtt` / `.docx` 전사 파일을 내려받아 우리 팀 회의록 스킬로 3줄 요약과 할 일 표를 뽑으세요.',
        '사전 동의 없이 몰래 녹음하지 않도록 항상 회의 시작 시 "회의록 정리용 전사 켜겠습니다" 한 마디 안내하는 매너가 중요합니다.'),
      mkTool('인기 유료 · 올인원 AI 미팅·위키 노트', 'Notion AI (미팅노트) / Microsoft 365 Copilot', ['인기 유료 TOP', '월 구독', '팀 협업'],
        'Notion AI 미팅노트는 회의 녹음·요약·할 일 DB 자동 등록을 한 페이지에서 끝내고, M365 Copilot은 Teams 회의 종료 직후 참석자별 할 일을 자동 배정합니다.',
        '개인 정리를 넘어 팀 전체가 회의록과 주간보고를 실시간 공유 DB로 통합 관리할 때',
        'Notion 무료 플랜 + 클로바노트/Whisper 조합으로 먼저 팀 양식을 표준화한 뒤, 편의성이 절실할 때 유료를 검토하세요.', 'paid'),
      mkTool('인기 유료 · 다중 화상회의 자동 봇', 'Daglo (다글로) / Otter.ai / tl;dv', ['인기 유료 TOP', '월 구독', '클라우드'],
        'Zoom·Google Meet·Teams에 자동 참석해 다국어(한/영) 기술 미팅을 실시간 번역·요약하고 핵심 발언 구간 영상 클립까지 자동으로 잘라줍니다.',
        '해외 고객사·글로벌 본사와 영문 화상 회의를 자주 하며 정확한 영문/한글 병기 회의록이 필요할 때',
        '외부 고객사와의 미팅에서는 녹취 봇 입장 전 반드시 상대방의 녹음 동의를 먼저 받으세요.', 'paid')
    ],
    initialState: { audio: true, memo: true, prevPlan: true, outType: 'meeting' },
    handlers: {
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); },
      setOut: function (s, wiki, t) { s.outType = t; wiki.renderMain(); },
      copyDraft: function (s, wiki) { wiki.copyText(buildReport7_2(s), '자동 생성된 보고서 초안이 복사되었습니다.'); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('7-2');
      var draft = buildReport7_2(s);
      return buildUnitPage(u, wiki, {
        headline: '회의록과 주간보고서는 처음부터 쓰지 마세요 —<br/>"거친 메모 · 녹취 → 표준 템플릿(스킬) → 2분 검수"로 끝냅니다.',
        sub: '직장인이 매주 가장 많은 시간을 쓰는 글쓰기 업무인 회의록과 주간보고서를 1/5 시간으로 줄이는 파이프라인 설계법과, 대외비 회의를 위한 오프라인 로컬 녹취(Whisper) 전략을 익힙니다.',
        heroRows: [
          { k: '주간보고서 10초 완성 비결', v: '금요일에 기억을 쥐어짜지 말고, 매일 퇴근 전 <strong>3줄 거친 메모 + 지난주 보고서 양식</strong>을 AI에 함께 던지면 말투까지 100% 맞춰 써줍니다.' },
          { k: '좋은 회의록의 3대 필수 요소', v: '긴 줄글 요약은 아무도 안 읽습니다. 무조건 <strong>① 결정 사항 3줄 ② [담당자·할 일·마감일] 표 ③ 미결 리스크</strong> 구조로 고정하세요.' },
          { k: '대외비 회의 보안 철칙', v: '신차 설계·단가 회의는 외부 녹취 앱 대신 내 PC에서 인터넷 없이 도는 <strong>로컬 Whisper + 로컬 LLM</strong>을 쓰세요.' }
        ],
        terms: ['스킬', '프롬프트', '로컬', 'LLM'],
        diagTitle: '거친 회의·업무 메모가 완성형 보고서 초안이 되는 4단계 파이프라인',
        diagSub: '입력(STT·메모)을 표준 템플릿(SKILL)에 통과시켜 초안을 뽑고, 사람은 고유명사와 숫자만 2분 검수합니다.',
        svgNodes: [
          { top: '재료 자동 수집', mono: 'Whisper · Clova · 일일메모', title: '1. 녹취 · 거친 메모', sub: '문장 다듬지 않고 기록' },
          { top: '보안 경로 분기', mono: '로컬 LLM vs 기업 AI', title: '2. 보안 등급 분리', sub: '대외비 회의는 오프라인', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '표준 양식 적용', mono: 'SKILL.md + 전주 샘플', title: '3. 템플릿 초안 생성', sub: '결정 3줄 · Action 표 고정' },
          { top: '2분 정밀 검수', mono: '품번 · 수치 · 담당자 확인', title: '4. 최종 확인 · 배포', sub: '전문용어 오타만 교정' }
        ],
        cmpTitle: '회의·보고서 유형별 추천 파이프라인 조합',
        cmpHead: ['업무 상황', '추천 도구 조합', '핵심 장점'],
        cmpRows: [
          ['대외비 설계·단가 회의', '로컬 Vibe(Whisper) + Ollama', '외부 서버 전송 0% · 무료 무제한 오프라인 변환'],
          ['일반 사내 Teams 미팅', 'Teams 기본 전사 + 팀 회의록 스킬', '별도 앱 설치 불필요 · 화자별 발언 자동 기록'],
          ['금요일 주간업무보고', '일일 3줄 메모 + 전주 보고서 + 스킬', '지난주 계획 대비 실적·어조까지 10초 자동 일치']
        ],
        qas: [
          ['Q. 회의 녹음에서 전문 용어("EPDM", "MSC Marc", "SP-101")가 자꾸 엉뚱한 한글로 받아적혀요!', '① 녹취 후 AI에게 <strong>"우리 팀 전문 용어 사전: [이피디엠→EPDM, 마크→MSC Marc, 에스피백일→SP-101]을 먼저 교정한 뒤 회의록을 써줘"</strong>라고 용어 치환표 5줄만 프롬프트에 넣으면 95% 깔끔히 바로잡힙니다!'],
          ['Q. AI가 쓴 주간보고서가 너무 과장되거나 "혁신적인 성과를 달성함"처럼 어색한 말투로 나와요.', '프롬프트에 <strong>"미사여구·감탄사·과장 표현 절대 금지! 개조식(~완료, ~진행 중, ~예정)으로 담백하게 작성하고, 아래 내 과거 보고서 문체를 그대로 따라 해"</strong>라고 실제 샘플 1개를 붙이면 완벽히 고쳐집니다.']
        ],
        labDesc: '왼쪽에서 입력 재료(회의 녹취 · 거친 메모 · 지난주 계획)와 출력 문서 형태(회의록 · 주간보고서 · 협력사 요약)를 골라보세요. 같은 재료가 목적별 표준 양식으로 즉시 변환되는 파이프라인을 체험할 수 있습니다.',
        summary: [
          '<strong>매일 퇴근 전 3줄 거친 메모 + 지난주 보고서 샘플</strong>만 있으면 금요일 주간보고서 초안이 10초 만에 완성됩니다.',
          '회의록은 줄글이 아니라 <strong>결정 사항 3줄 + [담당자·할 일·마감일] 표 + 미결 이슈</strong> 구조로 고정하세요.',
          '기밀 회의는 반드시 <strong>오프라인 로컬 Whisper(Vibe) + 로컬 LLM</strong>을 쓰고, 최종 배포 전 <strong>품번·수치·담당자 2분 검수</strong>를 거치세요.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>입력 재료 &amp; 출력 문서 양식 선택</span><span style="color:var(--blue);">PIPELINE</span></div>' +
            '<div class="lab-body">' +
              '<label class="ios-toggle-row"><span><strong>회의 음성 녹취(STT)</strong> 포함</span><input type="checkbox" class="ios-switch" ' + (s.audio ? 'checked' : '') + ' onchange="wikiAct(\'7-2\',\'toggle\',\'audio\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>일일 3줄 거친 메모</strong> 포함</span><input type="checkbox" class="ios-switch" ' + (s.memo ? 'checked' : '') + ' onchange="wikiAct(\'7-2\',\'toggle\',\'memo\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>지난주 계획 대비 실적</strong> 대조</span><input type="checkbox" class="ios-switch" ' + (s.prevPlan ? 'checked' : '') + ' onchange="wikiAct(\'7-2\',\'toggle\',\'prevPlan\')" /></label>' +
              '<div><div class="field-lbl">출력 문서 종류</div><div class="btn-row">' +
                '<button type="button" class="opt-btn ' + (s.outType === 'meeting' ? 'active' : '') + '" onclick="wikiAct(\'7-2\',\'setOut\',\'meeting\')">회의록 + 할 일 표</button>' +
                '<button type="button" class="opt-btn ' + (s.outType === 'weekly' ? 'active' : '') + '" onclick="wikiAct(\'7-2\',\'setOut\',\'weekly\')">팀장용 주간보고서</button>' +
                '<button type="button" class="opt-btn ' + (s.outType === 'partner' ? 'active' : '') + '" onclick="wikiAct(\'7-2\',\'setOut\',\'partner\')">협력사 5줄 공유</button>' +
              '</div></div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>자동 생성된 표준 초안</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'7-2\',\'copyDraft\')">초안 복사</button></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(draft) + '</pre>' +
              '<div class="tip-box"><strong>검수 체크:</strong> 발송 전 ① 품번(SP-101) ② 치수(Ø8.5) ③ 마감일(수요일 11:00) 3가지 숫자만 30초 눈으로 확인하세요.</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 7-3: 사내 기술 문서·매뉴얼 RAG 구축
  // ===========================================================================
  var RAG_ARCHS_7_3 = {
    pc: {
      label: '1인 파일럿 · 내 윈도우 PC (폐쇄망 OK)',
      stack: 'Docling(표 변환) → AnythingLLM(내장 LanceDB) + Ollama(Qwen 14B + bge-m3)',
      time: '구축 시간 약 1시간 · 추가 비용 0원',
      tip: '부서 전체 규격서 500개를 한 번에 넣지 말고, 가장 자주 찾는 핵심 규격서 PDF 10~20개만 먼저 깨끗이 정제해 검증하세요!'
    },
    team: {
      label: '부서 공용 사내 서버 (10~40명 공유)',
      stack: 'Docling 전처리 → Dify 또는 Open WebUI + Qdrant/pgvector(하이브리드) + vLLM(32B)',
      time: '구축 시간 1~2주 · 사내 GPU 서버 1대',
      tip: '문서마다 메타데이터(품목·버전·개정일·부서권한)를 달아두면 옛날 폐기 규격(Rev.1)과 최신 규격(Rev.4)이 섞여 답하는 사고를 막습니다!'
    },
    cloud: {
      label: '공개·비기밀 팀 자료 (가장 빠른 클라우드)',
      stack: 'Google NotebookLM 또는 Notion AI / Vertex AI Search',
      time: '구축 시간 10분 · 서버 관리 0',
      tip: '공개 ISO 표준이나 교육 매뉴얼처럼 대외비가 아닌 문서 묶음은 서버 구축 없이 NotebookLM으로 10분 만에 띄우는 게 최고 가성비입니다.'
    }
  };

  W.registerUnit('7-3', {
    analogy: {
      tag: '7-3 역할 비유 · 창고에 쌓인 종이 규격서 수백 권을 "표 정리 → 최신본 분류 → 인덱스 태깅"해 3초 만에 페이지째 찾아주는 사내 전문 사서',
      text: '2-7에서 배운 RAG 이론을 실제 제조·엔지니어링 현장에 적용할 때 가장 많이 실패하는 이유는 "구버전 PDF와 깨진 표를 그대로 통째로 밀어 넣기 때문"입니다. 깨끗한 전처리·메타데이터·하이브리드 검색 3박자가 사내 RAG의 승패를 가릅니다.'
    },
    videos: [
      { id: 'Z9QGElmoa7g', title: '사내 문서 검색 AI, 외부 API 0개로 완전 로컬 구축하기', ch: '젊은오빠 | AI 치트키 · 15분' },
      { id: 'UTyY3bnyw8A', title: 'LLM RAG 성능의 90%는 여기서 결정됩니다: 정교한 데이터 청킹 전략', ch: '달핀챗 TV · 14분' },
      { id: 'ycSLHc6Pb20', title: 'MCP로 사내 파일서버 연결하기 | 사내 AI 구축 실전편', ch: '젊은오빠 | AI 치트키 · 9분' }
    ],
    popups: [
      { step: '01 · 문서 선별 & 버전 청소', title: '폐기 문서(구버전)부터 걸러내기!', desc: '공용 폴더에 섞여 있는 `규격서_2019_구버전.pdf`와 `2026_최신.pdf`를 함께 넣으면 AI가 옛날 기준을 정답처럼 답합니다. 투입 전 최신 유효 문서만 골라내는 게 1순위입니다.', ex: '사서 비유: 도서관 서가에 폐기된 구판 법전과 개정 법전을 섞어 꽂아두면 아무리 똑똑한 사서도 헷갈립니다!' },
      { step: '02 · 표 보존 파싱 & 청킹', title: 'Docling 마크다운 변환 + 제목 유지 청킹', desc: '엔지니어링 문서의 핵심 수치는 80%가 "표" 안에 있습니다. Docling으로 표를 마크다운으로 살리고, 문단을 자를 때 상위 제목(예: `[EPDM 열노화 기준]`)을 모든 조각 맨 위에 붙여 맥락을 지킵니다.', ex: '청킹 비유: 책 페이지를 찢어 보관할 때 쪽지 맨 위에 "어느 책 몇 장인지" 제목 꼬리표를 달아두는 것입니다.' },
      { step: '03 · 하이브리드 + 메타데이터', title: '키워드(품번·규격번호) + 벡터(의미) 동시 검색', desc: '사내 기술 검색은 "SP-101", "ISO 188" 같은 정확한 코드 검색과 "고온 경화 대책" 같은 자연어 검색이 섞여 있습니다. 하이브리드 검색 + `status=유효` 필터가 필수입니다.', ex: '검색 정석: 2-9에서 배운 BGE-M3 + 하이브리드 검색 + Reranker 조합이 한국어 기술 문서에서 가장 정확합니다.' },
      { step: '04 · 골든 Q&A 20문항 평가', title: '오픈 전 반드시 "정답지 20개"로 채점!', desc: '느낌으로 "잘 되네" 하고 팀에 풀면 첫날 엉뚱한 답이 나와 신뢰를 잃습니다. 현장 엔지니어가 자주 묻는 질문 20개와 정답 페이지를 미리 만들어 적중률 85% 이상을 검증한 뒤 공개하세요.', ex: '품질 보증: 신제품 출하 전 20개 항목 전수 검사(Golden Evaluation Set)를 통과시키는 것과 똑같습니다.' }
    ],
    tools: [
      mkTool('사내 로컬 RAG 1인 파일럿 1위', 'AnythingLLM + Ollama + Docling', ['1인 파일럿', '완전 무료', '윈도우 실행 가능'],
        '복잡한 코딩 없이 내 윈도우 PC에서 사내 PDF·워드·마크다운 문서를 외부 전송 0%로 임베딩하고, "문서 기반 질의 전용(Query Mode)"으로 환각을 강하게 통제합니다.',
        '부서 전체 도입 전, 내 PC에서 사내 핵심 규격서 20개로 1시간 만에 로컬 RAG 효과를 증명해 보고 싶을 때',
        'Docling으로 표가 많은 PDF를 먼저 `.md` 파일로 깔끔히 변환한 뒤 AnythingLLM 작업 공간에 넣으면 정확도가 2배 뜁니다.',
        '임베딩 모델은 Ollama의 `bge-m3`를 연결하면 한국어·영문·공학 약어 검색이 매우 매끄럽습니다.'),
      mkTool('부서 공용 노코드 RAG 구축 1위', 'Dify (Docker 셀프호스팅)', ['부서 구축 1순위', '오픈소스 무료', '윈도우·리눅스'],
        '문서별 청킹 크기 조절, 부모-자식(Parent-Child) 청킹, 하이브리드 검색, Reranker 연결, 검색 점수 테스트 화면까지 실무 RAG 튜닝 기능을 시각적으로 완벽히 제공합니다.',
        '단순 업로드를 넘어 청킹·하이브리드 검색·출처 표기까지 정밀하게 튜닝한 부서 공용 RAG 웹앱을 띄울 때',
        'Docker Compose로 Dify를 띄우고 [지식 → 검색 설정]에서 "하이브리드 검색"을 켜고 검색 테스트를 돌려보세요.',
        'Dify로 만든 RAG 챗봇은 웹 링크로 바로 공유하거나 사내 인트라넷 페이지에 삽입(iframe)할 수 있습니다.'),
      mkTool('사내 ChatGPT + 지식창고 포털', 'Open WebUI (Knowledge + Docling 연동)', ['팀 포털 추천', '무료 오픈소스', '도커'],
        '일반 사내 AI 채팅과 부서별 기술 매뉴얼 RAG(`#규격서`, `#해석매뉴얼`)를 하나의 익숙한 ChatGPT 스타일 화면에서 함께 쓰는 가장 대중적인 사내 구축 스택입니다.',
        '직원들이 별도 RAG 툴을 새로 배우지 않고 사내 AI 포털 안에서 `#문서묶음`만 불러 자연스럽게 검색하게 할 때',
        '관리자 설정 → 문서(Documents)에서 PDF 추출 엔진으로 Docling을 연결하고 청킹 크기와 겹침(Overlap)을 조정하세요.',
        '문서 묶음(Collection)마다 열람 권한 그룹을 나눌 수 있어 팀별 기밀 경계를 지키기 좋습니다.'),
      mkTool('RAG 정확도 수치 평가 프레임워크', 'RAGAS / Promptfoo', ['품질 검증 필수', '완전 무료', '윈도우 실행 가능'],
        '준비해 둔 골든 질문 20개에 대해 ① 정답 문단을 제대로 찾았는가(Context Recall) ② 원문에 없는 헛소리를 안 썼는가(Faithfulness)를 자동 채점합니다.',
        '청킹 크기나 임베딩 모델을 바꿨을 때 실제로 사내 RAG 정확도가 몇 % 올랐는지 보고서 수치로 증명할 때',
        '처음엔 엑셀 표에 [질문 | 정답 페이지 | AI 답변 | O/X] 20줄만 적어 수동 채점해도 훌륭한 평가 체계가 됩니다.',
        '측정 없는 튜닝은 감에 불과합니다 — 20문항 정답지가 사내 RAG 품질을 60%에서 90%로 끌어올리는 핵심 무기입니다.'),
      mkTool('인기 유료 · 기업 전사 통합 RAG 검색', 'Glean / Amazon Q Business / Azure AI Search', ['인기 유료 TOP', '기업 보안', '권한 연동(ACL)'],
        '사내 SharePoint, 파일서버, 아웃룩, 위키에 쌓인 수십만 개 문서의 기존 사원별 접근 권한을 그대로 유지하면서 대규모 하이브리드 RAG를 관리형으로 제공합니다.',
        '부서 파일럿이 성공해 수백~수천 명 전사 규모로 확장하며, 직급·부서별 문서 접근 권한 통제가 필수일 때',
        '직접 서버를 관리할 전산 인력이 충분하다면 오픈소스(Dify/Open WebUI + Qdrant)가, 운영 위탁이 필요하면 관리형 클라우드가 유리합니다.', 'paid'),
      mkTool('인기 유료 · 한국어 고정밀 문서 파싱·임베딩', 'Upstage Document Parse + Solar / Cohere Rerank', ['인기 유료 TOP', '정확도 특화', 'API'],
        '오픈소스 파서로도 깨지는 복잡한 한국어 스캔 규격서·다단 표를 최상급으로 파싱하고(Upstage), 검색 후보 상위 20개를 정밀 재정렬(Cohere Rerank)해 정답률을 극대화합니다.',
        '사내 보안 허용 범위(클라우드/온프레미스 라이선스) 내에서 한국어 기술 문서 RAG 정확도를 최상위로 끌어올릴 때',
        'Upstage는 폐쇄망 기업을 위한 온프레미스(사내 설치형) 컨테이너 라이선스도 별도 제공합니다.', 'paid')
    ],
    initialState: { env: 'pc', docling: true, meta: true, hybrid: true, eval20: true },
    handlers: {
      setEnv: function (s, wiki, e) { s.env = e; wiki.renderMain(); },
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('7-3');
      var cur = RAG_ARCHS_7_3[s.env] || RAG_ARCHS_7_3.pc;
      var acc = 52 + (s.docling ? 14 : 0) + (s.meta ? 11 : 0) + (s.hybrid ? 13 : 0) + (s.eval20 ? 8 : 0);
      var col = acc >= 88 ? 'var(--green)' : (acc >= 70 ? 'var(--amber)' : 'var(--red)');
      return buildUnitPage(u, wiki, {
        headline: '사내 기술 문서 RAG 성공의 80%는 AI 모델이 아니라<br/>"구버전 청소 · 표 보존 파싱 · 하이브리드 검색" 전처리에 달려 있습니다.',
        sub: '기술 규격서, 시험 표준, 과거 트러블슈팅 노트는 일반 블로그 글과 달리 표·품번·개정 버전이 생명입니다. 실무에서 진짜 쓸 만한 사내 기술 RAG를 구축하는 4단계 정석을 정리합니다.',
        heroRows: [
          { k: '가장 흔한 실패 원인 1위', v: '옛날 폐기 문서(Rev.1)와 최신본(Rev.4)을 구분 없이 통째로 밀어 넣고, PDF 표가 깨진 채로 검색해서 엉뚱한 수치가 나옵니다.' },
          { k: '엔지니어링 RAG 필수 3종 세트', v: '① <strong>Docling</strong> 표 보존 마크다운 변환 ② <strong>버전·품목 메타데이터</strong> 태깅 ③ <strong>키워드(품번)+벡터(의미) 하이브리드 검색</strong>!' },
          { k: '출시 전 반드시 할 일 = 20문항 채점', v: '우리 팀이 실제로 자주 묻는 질문 20개와 정답 페이지를 모아 <strong>적중률 85% 이상</strong>을 확인한 뒤 부서에 공개하세요.' }
        ],
        terms: ['OCR', 'VLM', '로컬', '도커'],
        diagTitle: '사내 기술 규격서 · 매뉴얼 RAG 실전 구축 4단계 파이프라인',
        diagSub: '깨끗한 데이터 전처리와 20문항 품질 검증을 거치면 신입사원도 10년 차 베테랑처럼 사내 규격을 3초 만에 찾습니다.',
        svgNodes: [
          { top: '1차 문서 청소', mono: '최신 유효본만 선별', title: '1. 버전 정리 · 분류', sub: '폐기 규격(Rev.구판) 제거' },
          { top: '표 · 제목 보존', mono: 'Docling → Markdown', title: '2. 정밀 파싱 · 청킹', sub: '병합 표·상위 제목 유지', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '이중 검색 + 필터', mono: 'BM25 + BGE-M3 + 메타', title: '3. 하이브리드 색인', sub: '품번·자연어 동시 적중' },
          { top: '정답지 검증 출시', mono: '골든 Q&A 20건 채점', title: '4. 평가 · 부서 배포', sub: '출처 페이지 클릭 대조' }
        ],
        cmpTitle: '엉성한 데모 RAG vs 실무에서 살아남는 기술 RAG 비교',
        cmpHead: ['구분', '1주일 만에 버려지는 RAG', '팀이 매일 쓰는 실무 RAG'],
        cmpRows: [
          ['문서 관리', '공용 폴더 PDF 500개 무작정 업로드', '핵심 최신 유효 문서 20~50건 엄선 + 개정일 태깅'],
          ['표 · 도면', '기본 PDF 추출로 표 숫자가 한 줄로 뭉개짐', 'Docling/파서로 마크다운 표 완벽 복원'],
          ['검색 · 검증', '단순 벡터만 사용 · 출처 없음', '하이브리드 검색 + [파일명·p.12] 출처 + 20문항 검증']
        ],
        qas: [
          ['Q. 매달 새 규격서가 올라오고 옛 규격이 폐기되는데, 매번 벡터 DB를 처음부터 다시 만들어야 하나요?', '<strong>아니요!</strong> 파일 이름·고유 ID 기준으로 바뀐 문서 1개만 기존 청크를 삭제하고 새 버전만 다시 임베딩(증분 업데이트)하면 됩니다. Dify·Open WebUI·AnythingLLM 모두 파일 단위 교체 버튼을 지원합니다.'],
          ['Q. 문서가 너무 많아서 어디서부터 RAG를 시작해야 할지 막막해요.', '전사 규정을 다 넣으려 하지 마세요! <strong>"신입사원이나 동료가 나에게 일주일에 3번 이상 물어보는 핵심 매뉴얼·규격서 딱 10개"</strong>만 먼저 넣어서 성공시키는 것이 최고의 시작입니다.']
        ],
        labDesc: '왼쪽에서 우리 회사 환경(1인 로컬 PC · 부서 사내 서버 · 클라우드)과 RAG 품질 핵심 4요소 스위치를 켜고 꺼보며, 예상 검색 정확도와 추천 기술 스택을 확인해 보세요.',
        summary: [
          '사내 기술 RAG는 문서 수량보다 <strong>최신 유효본 선별 · 표 보존 파싱(Docling) · 하이브리드 검색</strong> 품질이 승부를 가릅니다.',
          '처음엔 <strong>가장 자주 찾는 핵심 문서 10~20건</strong>으로 내 PC(AnythingLLM)에서 1시간 파일럿을 성공시킨 뒤 부서 서버(Dify/Open WebUI)로 키우세요.',
          '공개 전 <strong>현장 단골 질문 20개 정답지</strong>로 정확도와 출처 표기를 검증하면 팀 신뢰도가 단번에 올라갑니다.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>구축 환경 &amp; 품질 4대 요소 선택</span><span style="color:var(--blue);">RAG DESIGN</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(RAG_ARCHS_7_3).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.env === k ? 'active' : '') + '" onclick="wikiAct(\'7-3\',\'setEnv\',\'' + k + '\')">' + wiki.esc(RAG_ARCHS_7_3[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<label class="ios-toggle-row"><span><strong>1. Docling 정밀 표 파싱</strong> (PDF 병합 표 복원)</span><input type="checkbox" class="ios-switch" ' + (s.docling ? 'checked' : '') + ' onchange="wikiAct(\'7-3\',\'toggle\',\'docling\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>2. 구버전 제외 + 메타데이터</strong> (개정일·품목 태깅)</span><input type="checkbox" class="ios-switch" ' + (s.meta ? 'checked' : '') + ' onchange="wikiAct(\'7-3\',\'toggle\',\'meta\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>3. 하이브리드 검색 + 출처 강제</strong> (품번·의미 동시 적중)</span><input type="checkbox" class="ios-switch" ' + (s.hybrid ? 'checked' : '') + ' onchange="wikiAct(\'7-3\',\'toggle\',\'hybrid\')" /></label>' +
              '<label class="ios-toggle-row"><span><strong>4. 골든 Q&amp;A 20문항 사전 채점</strong> (품질 검증)</span><input type="checkbox" class="ios-switch" ' + (s.eval20 ? 'checked' : '') + ' onchange="wikiAct(\'7-3\',\'toggle\',\'eval20\')" /></label>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>예상 정확도 &amp; 사내 RAG 청사진</span><span style="color:' + col + ';">예상 적중률 ' + acc + '%</span></div>' +
            '<div class="lab-body">' +
              '<div style="height:10px;border-radius:99px;background:var(--card-2);overflow:hidden;"><div style="height:100%;width:' + acc + '%;background:' + col + ';border-radius:99px;transition:width 0.2s;"></div></div>' +
              '<pre class="code-pre">추천 스택:\n' + wiki.esc(cur.stack) + '\n\n예상 일정·비용:\n' + wiki.esc(cur.time) + '</pre>' +
              '<div class="tip-box"><strong>현장 핵심 팁:</strong> ' + wiki.esc(cur.tip) + '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 7-4: 도면·설변 비교 검토 AI 워크플로우
  // ===========================================================================
  var ECN_CASES_7_4 = {
    dim: {
      label: '치수 · 볼트홀 변경 (Ø8.0 → Ø8.5)',
      diff:
        '| 구역 | 항목 | Rev.3 (변경 전) | Rev.4 (변경 후) | 영향도 · 체크 |\n' +
        '|---|---|---|---|---|\n' +
        '| 단면 A-A | 상부 볼트홀 지름 | Ø8.0 ±0.1 mm | Ø8.5 ±0.1 mm | [높음] 금형 코어핀 수정 필수 |\n' +
        '| 단면 A-A | 주변 최소 살두께 | 3.2 mm | 2.95 mm | [주의] 찢어짐·강성 재해석 필요 |\n' +
        '| 표제란 | 도면 버전 / 일자 | Rev.3 / 2025-11 | Rev.4 / 2026-04 | 정상 갱신 확인 |',
      action: '① 이미지 픽셀 오버레이(빨강/파랑 겹침)로 변경 구역 100% 포착 → ② 확대 크롭 이미지를 VLM으로 읽어 비교표 초안 생성 → ③ 엔지니어가 공차(±0.1)와 최소 살두께(2.95mm) 원도면 최종 날인!'
    },
    mat: {
      label: '재질 · 경도 변경 (EPDM 60 → FKM 70)',
      diff:
        '| 구역 | 항목 | Rev.3 (변경 전) | Rev.4 (변경 후) | 영향도 · 체크 |\n' +
        '|---|---|---|---|---|\n' +
        '| 표제란 | 재질 규격 | EPDM 60 Shore A | FKM 70 Shore A | [치명] 수축률 차이 → 금형 치수 재검토! |\n' +
        '| 주석 3 | 연속 내열 기준 | 120℃ × 168h | 200℃ × 168h | [높음] 신뢰성 재시험·성적서 필수 |\n' +
        '| 원가 | 재료비 영향 | 기준 100% | 약 3~4배 상승 예상 | [주의] 구매·견적팀 사전 공유 |',
      action: '표제란과 주석 텍스트 변화는 VLM과 OCR이 매우 정확히 잡아냅니다. 특히 고무 재질 변경 시 수축률 변화에 따른 금형 치수 영향을 체크리스트에 자동 띄우도록 스킬에 넣어두면 대형 사고를 막습니다!'
    },
    note: {
      label: '주석(Note) · 일반공차 표 미세 변경',
      diff:
        '| 구역 | 항목 | Rev.3 (변경 전) | Rev.4 (변경 후) | 영향도 · 체크 |\n' +
        '|---|---|---|---|---|\n' +
        '| 주석 5 | 버(Burr) 허용 한계 | 0.5 mm 이하 | 0.3 mm 이하 | [높음] 사상 공정·검사 지그 강화 |\n' +
        '| 일반공차 | ISO 3302-1 등급 | M3 등급 | M2 등급 (강화) | [주의] 전 치수 공정능력(Cpk) 재확인 |\n' +
        '| 형상 | 외곽 치수 | 변동 없음 | 변동 없음 | 형상 오버레이 차이 0% 확인 |',
      action: '형상 선은 1mm도 안 바뀌었는데 구석 주석 숫자 1글자(`M3 → M2`, `0.5 → 0.3`)가 바뀌는 설변은 사람이 눈으로 가장 많이 놓칩니다! AI 주석 전문 대조가 진가를 발휘하는 구간입니다.'
    }
  };

  var ECN_PROMPT_7_4 =
    '# 설변(ECN) 도면 비교 검토 지시서\n' +
    '첨부한 [Rev.3(변경 전)]과 [Rev.4(변경 후)] 확대 이미지를 비교해 아래 표로 정리해 줘.\n' +
    '1) 표제란(품번·버전·재질·경도·일자) 차이\n' +
    '2) 주석(Note) 및 일반공차 등급 문구 변경 사항\n' +
    '3) 치수·공차·형상 변경 의심 항목\n' +
    '# 안전 규칙\n' +
    '- 흐리거나 작아서 100% 확신할 수 없는 숫자는 절대 추측하지 말고 "[육안 확인 필요]"로 표기한다.\n' +
    '- 단위는 mm, Shore A, ℃로 고정하고, 금형·시험·원가 영향 체크리스트를 맨 아래 추가한다.';

  W.registerUnit('7-4', {
    analogy: {
      tag: '7-4 역할 비유 · 틀린 그림 찾기를 "픽셀 겹치기(빨강·파랑) + 확대 돋보기(VLM) + 수석 엔지니어 최종 날인" 3중 안전망으로 돌리기',
      text: '설변(ECN) 도면 비교를 AI에게 통째로 던져놓고 "알아서 다 찾아줘" 하면 작은 공차 숫자를 놓칠 수 있습니다. 파이썬 픽셀 겹침(Diff)으로 변경 위치를 100% 시각 하이라이트하고, 그 구역만 확대해 VLM으로 표를 뽑은 뒤 사람이 최종 확인하는 하이브리드 워크플로우가 정답입니다.'
    },
    videos: [
      { id: 'iWa89MFVYy0', title: 'PLM에서 설계변경(ECN) 비교와 보고 준비를 AI로 정리하는 방법', ch: 'AI PLM·PMS 인사이트 · 1분' },
      { id: 'o1244SK03NE', title: '설계변경 유형별 AI 비교·분석으로 도면 검토 정리하기', ch: 'AI PLM·PMS 인사이트 · 1분' },
      { id: 'QH1SDJtY5a4', title: '[AI 자동화 활용] 1편. 제조 설계 및 엔지니어링 현장 적용', ch: 'Onfleeks · 1분' }
    ],
    popups: [
      { step: '01 · 100% 놓침 방지 (픽셀 Diff)', title: '파이썬/PDF 오버레이 (빨강 · 파랑 겹침)', desc: 'AI(VLM)보다 먼저, 파이썬(OpenCV/PyMuPDF)이나 CAD 툴로 구도면(빨강)과 신도면(파랑)을 픽셀 단위로 겹칩니다. 선이나 글자가 1픽셀이라도 달라지면 색이 튀어나와 육안 누락이 0%가 됩니다!', ex: '핵심 통찰: 변경 "위치 찾기"는 결정론적 픽셀 비교가 100% 정확하고, 변경 "의미 요약과 표 작성"은 VLM이 최고입니다!' },
      { step: '02 · 3구역 고해상도 분할', title: '① 표제란 ② 주석(Note) ③ 변경 구역 확대 크롭', desc: 'A3 전체 도면 1장을 VLM에 넣으면 2mm짜리 공차 숫자가 뭉개집니다. 파이썬으로 표제란·주석란·픽셀 차이가 뜬 구역만 300 DPI로 잘라내어 VLM에 넘깁니다.', ex: '돋보기 비유: 전체 지도를 멀리서 보지 않고, 빨간불이 뜬 교차로 3곳만 돋보기로 확대해서 정밀 판독합니다.' },
      { step: '03 · VLM 비교표 & 영향도 초안', title: '로컬 VLM(Qwen2.5-VL)으로 비교표 + 체크리스트 생성', desc: '사내 기밀 도면이므로 오프라인 로컬 VLM에 확대 이미지와 설변 스킬을 넣어 [변경 전 | 변경 후 | 금형·시험·원가 영향] 비교표 초안을 30초 만에 뽑습니다.', ex: '가드레일: "글씨가 흐리면 절대 추측 말고 [육안 확인 필요] 표시" 규칙을 반드시 걸어 오독을 막습니다.' },
      { step: '04 · 엔지니어 최종 승인 (HITL)', title: '치수·공차·금형 영향 최종 날인은 반드시 사람!', desc: 'AI가 만든 비교표는 초안 작성 시간을 80% 줄여주는 보조 도구입니다. 실제 금형 수정 발주와 고객 승인 전에는 반드시 담당 엔지니어가 원도면과 대조해 서명합니다.', ex: '책임 원칙: AI는 "빠뜨리지 않게 짚어주는 2중 눈"이며, 최종 공학적 책임과 판단은 엔지니어의 영역입니다.' }
    ],
    tools: [
      mkTool('오프라인 도면 픽셀 겹침 · 분할', 'Python (PyMuPDF + OpenCV)', ['누락 0% 핵심', '완전 무료', '윈도우 실행 가능'],
        'Rev.3과 Rev.4 도면 PDF를 300 DPI 이미지로 변환해 빨강/파랑 오버레이 비교 이미지를 만들고, 픽셀 차이가 발생한 사각형 구역만 자동 크롭해 저장하는 30줄 파이썬 스크립트입니다.',
        '사내 기밀 도면을 외부로 보내지 않고, 선 1픽셀·글자 1자 차이도 100% 시각적으로 찾아내고 싶을 때',
        'AI에게 "PyMuPDF와 OpenCV로 두 PDF 도면의 픽셀 차이를 빨강/파랑으로 겹쳐 PNG로 저장하는 코드 짜줘"라고 요청해 바로 쓰세요.',
        '도면 위치가 미세하게 틀어져 있을 땐 OpenCV 특징점 정렬(ORB/ECC Align)을 5줄 추가하면 겹침이 칼같이 맞습니다.'),
      mkTool('사내 보안용 로컬 도면 VLM', 'Qwen2.5-VL (Ollama · LM Studio)', ['도면 보안 1위', '완전 무료', '윈도우 실행 가능'],
        '인터넷 없는 내 PC에서 표제란·주석란·확대된 치수 구역 이미지를 직접 읽고 변경 전후 비교표 마크다운을 만들어 주는 오픈소스 최강 문서·도면 VLM입니다.',
        '대외비 2D 도면의 표제란 재질·버전과 긴 주석(Note) 문구 변경을 로컬 PC에서 자동 대조할 때',
        '12~16GB VRAM PC라면 `qwen2.5vl:7b`가 매우 빠르며, 확대 크롭 이미지를 Rev.3·Rev.4 나란히 붙여 1장으로 넘기면 비교가 훨씬 정확합니다.',
        '절대 A3 전체 도면 1장만 던지지 말고 반드시 표제란/주석/변경구역 확대 컷으로 나눠 넘기세요!'),
      mkTool('무료 PDF 도면 시각 비교 앱', 'DiffPDF / PDF24 Creator (오프라인)', ['입문 1순위', '완전 무료', '윈도우 실행 가능'],
        '파이썬 코딩 없이 윈도우 프로그램에 도면 PDF 2개를 끌어다 놓으면, 바뀐 글자와 도형 선만 형광색으로 하이라이트해 주는 오프라인 무료 유틸리티입니다.',
        '오늘 당장 코딩 없이 내 PC에서 설변 전후 PDF 도면의 미세한 차이를 10초 만에 찾아내고 싶을 때',
        'PDF24 Creator(완전 무료 오프라인 설치형)의 "PDF 비교" 도구를 열어 두 도면을 겹쳐 확인해 보세요.',
        '웹 사이트(온라인 PDF 비교기)에 회사 도면을 올리면 외부 서버에 저장되므로 반드시 "설치형 오프라인 앱"만 쓰세요!'),
      mkTool('CAD 자체 도면 비교 기능', 'AutoCAD DWG Compare / SolidWorks DrawCompare', ['현업 표준', '기존 CAD 내장', '윈도우 실행 가능'],
        '원본 DWG/DXF CAD 파일이 있다면 PDF 이미지로 바꾸기 전, CAD 프로그램 자체의 벡터 선 비교 기능으로 0.001mm 오차 없이 100% 정확한 변경점을 추출합니다.',
        '스캔 PDF가 아니라 원본 DWG·DXF·3D 모델 파일 자체를 보유하고 있을 때',
        'AutoCAD 명령창에 `COMPARE`를 입력해 두 DWG를 겹치고 변경 구름마크(Revision Cloud)를 자동 생성하세요.',
        'CAD에서 뽑은 BOM 엑셀 2개 비교는 7-1 파이썬(`pandas`)으로 돌리면 100% 오차 없이 끝납니다.'),
      mkTool('인기 유료 · 도면 정밀 비교 · 검수 표준', 'Bluebeam Revu / Adobe Acrobat Pro', ['인기 유료 TOP', '엔지니어 표준', '윈도우 실행 가능'],
        '건설·기계·자동차 업계 엔지니어들이 2D PDF 도면 겹치기(Overlay), 치수 교정, 설변 마크업과 검토 체크리스트를 관리하는 세계 표준 유료 도면 도구입니다.',
        '매일 수십 장의 설변 도면을 정밀 비교하고 협력사와 마크업 코멘트를 주고받아야 할 때',
        'Bluebeam Revu의 "Overlay Pages" 기능은 축척이 다른 두 도면도 기준점 3개 클릭으로 정확히 정렬해 비교합니다.', 'paid'),
      mkTool('인기 유료 · 제조 특화 AI 도면 판독·견적', 'Werk24 / CoLab / PLM AI 모듈', ['인기 유료 TOP', '제조 특화', '엔터프라이즈'],
        '기계·부품 2D 도면에서 기하공차(GD&T), 나사 규격, 표면 거칠기, 재질을 AI로 자동 추출해 PLM·견적·설변 검토 시스템에 바로 입력해 주는 산업 전문 솔루션입니다.',
        '개인 보조를 넘어 전사 PLM·견적 프로세스에 수천 장 도면의 자동 치수 추출을 정식 연동할 때',
        '소규모 팀 단계에서는 "오프라인 픽셀 Diff + 확대 크롭 + 로컬 VLM + 체크리스트" 조합이 비용 0원으로 가장 실용적입니다.', 'paid')
    ],
    initialState: { ecn: 'dim' },
    handlers: {
      setEcn: function (s, wiki, k) { s.ecn = k; wiki.renderMain(); },
      copyPrompt: function (s, wiki) { wiki.copyText(ECN_PROMPT_7_4, '설변(ECN) 도면 비교 VLM 프롬프트가 복사되었습니다.'); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('7-4');
      var cur = ECN_CASES_7_4[s.ecn] || ECN_CASES_7_4.dim;
      return buildUnitPage(u, wiki, {
        headline: '도면 설변 비교는 AI 혼자 맡기지 마세요 —<br/>"픽셀 겹치기(위치 100%) + 확대 VLM(표 작성) + 사람 날인"이 정석입니다.',
        sub: '2D 도면의 작은 공차와 구석 주석 변경을 놓치면 금형 수정과 양산 불량으로 직결됩니다. AI의 강점(문구 대조·표 작성)과 컴퓨터 비전의 강점(픽셀 Diff)을 결합한 안전한 설변 검토 파이프라인을 익힙니다.',
        heroRows: [
          { k: '왜 A3 도면 통째로 AI에 넣으면 위험할까?', v: '이미지가 축소되면서 2mm짜리 공차(±0.05)나 지름 기호(Ø)가 흐려져 VLM이 그럴듯한 숫자로 오독할 수 있습니다.' },
          { k: '누락 0% 하이브리드 3단 공식', v: '① <strong>픽셀 오버레이(빨강/파랑)</strong>로 변경 위치를 100% 포착 ② <strong>표제란·주석·변경 구역 확대 크롭</strong> ③ <strong>로컬 VLM</strong>으로 비교표·영향도 초안 생성!' },
          { k: '보안 & 책임 절대 원칙', v: '사내 도면은 외부 웹 비교기·개인 클라우드 AI에 절대 올리지 말고 <strong>오프라인 로컬 도구</strong>를 쓰며, 최종 공차 확인은 엔지니어가 직접 날인합니다.' }
        ],
        terms: ['VLM', 'OCR', '로컬', '스킬'],
        diagTitle: '기밀 누출과 치수 누락을 모두 막는 설변(ECN) 도면 검토 4단계',
        diagSub: '픽셀 Diff가 변경 위치를 잡고, 확대 VLM이 문서화를 대신하며, 엔지니어가 최종 판단을 내립니다.',
        svgNodes: [
          { top: '위치 100% 포착', mono: 'OpenCV / DiffPDF 겹침', title: '1. 픽셀 오버레이', sub: '빨강·파랑 차이점 하이라이트' },
          { top: '돋보기 확대 분할', mono: '300 DPI 구역 크롭', title: '2. 핵심 3구역 분할', sub: '표제란 · 주석 · 변경 단면', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '로컬 VLM 비교표', mono: 'Qwen2.5-VL + 스킬', title: '3. 비교표 · 영향 초안', sub: '금형 · 시험 · 원가 체크' },
          { top: '엔지니어 최종 날인', mono: 'HITL 원도면 대조', title: '4. 최종 검수 · 승인', sub: '미세 공차 육안 최종 확인' }
        ],
        cmpTitle: '설변 변경 유형별 AI 신뢰도와 최적 검토법',
        cmpHead: ['변경 유형', 'AI 단독 신뢰도', '실무 최적 검토 방식'],
        cmpRows: [
          ['표제란 (재질·버전·일자)', '매우 높음 (95%+)', '표제란 확대 크롭 → 로컬 VLM 자동 비교표'],
          ['주석(Note)·일반공차 문구', '매우 높음 (95%+)', '텍스트/VLM 대조 (사람이 가장 많이 놓치는 영역!)'],
          ['형상선·미세 치수(±0.05)', '주의 필요 (오독 위험)', '픽셀 오버레이(또는 CAD Compare) + 확대 VLM + 육안 확인']
        ],
        qas: [
          ['Q. 설변 전후 BOM 엑셀이나 부품 스펙표 비교도 VLM 이미지로 해야 하나요?', '<strong>절대 아닙니다!</strong> 엑셀·텍스트로 존재하는 BOM과 스펙표는 이미지로 바꾸지 말고 <strong>7-1 파이썬(`pandas`)으로 직접 대조</strong>해야 0.001% 오차도 없이 1초 만에 완벽한 변경 목록이 나옵니다.'],
          ['Q. 회사에 GPU가 좋은 PC가 없어서 로컬 VLM을 못 돌리면 어떻게 하죠?', 'GPU가 없어도 <strong>오프라인 픽셀 겹치기(PDF24 / OpenCV / CAD Compare)</strong>는 일반 사무용 노트북에서 1초 만에 돌아갑니다! 이것만 도입해도 도면 비교 시간과 누락 사고가 절반 이하로 줄어듭니다.']
        ],
        labDesc: '왼쪽에서 엔지니어링 현장의 대표 설변(ECN) 유형 3가지를 눌러보세요. AI 설변 비교표 초안, 금형·시험·원가 영향도 체크, 그리고 로컬 VLM에 바로 쓸 수 있는 안전 프롬프트를 확인할 수 있습니다.',
        summary: [
          '도면 설변 비교는 <strong>픽셀 오버레이(위치 100%) + 핵심 구역 확대 크롭 + 로컬 VLM(비교표·주석 대조)</strong> 3단계가 정석입니다.',
          '<strong>표제란 재질 변경과 구석 주석(Note) 문구 변경</strong>에서 AI 비교가 사람이 놓치기 쉬운 실수를 탁월하게 잡아냅니다.',
          '사내 도면은 반드시 <strong>오프라인 로컬 도구</strong>에서만 다루고, 최종 미세 공차 확인과 승인은 엔지니어가 직접 완료하세요.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>설변(ECN) 검토 시나리오 선택</span><span style="color:var(--blue);">ECN DIFF</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(ECN_CASES_7_4).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.ecn === k ? 'active' : '') + '" onclick="wikiAct(\'7-4\',\'setEcn\',\'' + k + '\')">' + wiki.esc(ECN_CASES_7_4[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="tip-box" style="border-left:3px solid var(--green);"><strong>추천 워크플로우 포인트:</strong><br/>' + wiki.esc(cur.action) + '</div>' +
              '<pre class="code-pre">' + wiki.esc(ECN_PROMPT_7_4) + '</pre>' +
              '<button type="button" class="pill-btn primary" onclick="wikiAct(\'7-4\',\'copyPrompt\')">설변 비교 프롬프트 복사</button>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>AI 생성 Rev.3 vs Rev.4 비교표 초안</span><span style="color:var(--amber);">HITL 검수 대기</span></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(cur.diff) + '</pre>' +
              '<div class="tip-box"><strong>엔지니어 최종 날인 체크리스트:</strong><br/>☐ 표제란 Rev·재질·일자 원도면 대조 완료<br/>☐ 변경 치수 공차(±) 및 인접 간섭 확인<br/>☐ 금형 수정·신뢰성 시험·단가 영향 유관부서 공유</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 7-5: 해석·시험 에러 로그 자동 요약 스킬
  // ===========================================================================
  var LOG_CASES_7_5 = {
    marc: {
      label: 'MSC Marc 고무 접촉 수렴 실패 (Error 3009)',
      raw:
        'increment 142, cycle 12: residual force ratio = 0.482 > tol 0.05\n' +
        'auto cutback triggered: dt reduced to 1.25e-5 (min_dt = 1.0e-5)\n' +
        'element 48291 (EPDM_Pad): inside-out / excessive distortion detected\n' +
        '*** FATAL ERROR 3009: Maximum number of cutbacks reached at load 68.4% ***',
      summary:
        '[3줄 핵심 결론]\n' +
        '1) 하중 68.4% 구간(increment 142)에서 EPDM 패드 요소 48291의 과도한 뒤틀림(distortion)으로 수렴 실패(Error 3009) 종료됨.\n' +
        '2) 잔차력 비(0.482)가 허용치(0.05)를 크게 초과해 최소 시간 간격(cutback) 한계에 도달함.\n' +
        '3) 접촉 경계 초기 스텝 축소, 요소 48291 부근 리메쉬(Remesh), 초탄성 물성 대변형 구간 점검이 우선 필요함.\n\n' +
        '| 우선순위 | 의심 원인 | 즉시 확인 · 조치 방안 |\n' +
        '|---|---|---|\n' +
        '| 1순위 | 요소 48291 국부 과변형 (접촉 모서리) | 접촉부 필렛(R) 메쉬 세분화 또는 Global Remeshing 적용 |\n' +
        '| 2순위 | 초기 하중 스텝 과대 | 초기 스텝 0.01 이하 축소 + Contact Bias Factor 0.95 설정 |\n' +
        '| 3순위 | 고변형률 구간 물성 불안정 | Mooney-Rivlin/Ogden 커브 50%↑ 변형률 피팅 안정성 확인 |'
    },
    unit: {
      label: '물성 단위 불일치로 인한 비정상 발산',
      raw:
        'Job: Mount_Static_Test_v3.out\n' +
        'Material: NR_55 (C10 = 3.8e5, C01 = 1.1e5)  # ※ 모델 길이는 mm!\n' +
        'Applied Force: 1500 N -> Max Displacement: 0.00014 mm (expected ~8.5 mm)\n' +
        'Warning: Stiffness matrix ill-conditioned (ratio 1.4e12)',
      summary:
        '[3줄 핵심 결론]\n' +
        '1) 하중 1,500 N 인가 시 변위가 0.00014 mm로 비정상적으로 작게 계산됨(강성이 100만 배 과대 입력됨).\n' +
        '2) 모델 길이 단위는 mm(응력 MPa = N/mm²)인데, 고무 물성 계수 C10이 Pa(N/m²) 단위로 입력되어 단위계가 충돌함.\n' +
        '3) C10·C01 값을 1e-6배(0.38, 0.11 MPa)로 환산 후 재해석하면 정상 변위(~8.5 mm) 범위로 회복 예상.\n\n' +
        '| 항목 | 현재 입력값 | 추정 오류 | 권장 수정값 (mm-N-MPa 기준) |\n' +
        '|---|---|---|---|\n' +
        '| C10 계수 | 3.8e5 (Pa 단위 의심) | 10^6배 과대 | 0.38 MPa |\n' +
        '| C01 계수 | 1.1e5 (Pa 단위 의심) | 10^6배 과대 | 0.11 MPa |'
    },
    sensor: {
      label: '내구 시험기 로그 · 센서 노이즈 이상치 진단',
      raw:
        'Cycle 48,200: Load=1210 N, Disp=6.42 mm, Temp=119.8 C\n' +
        'Cycle 48,201: Load=-9999 N, Disp=0.00 mm, Temp=119.9 C  <-- SPIKE\n' +
        'Cycle 48,202: Load=1208 N, Disp=6.43 mm, Temp=120.1 C\n' +
        'ALARM: Load cell threshold exceeded -> Rig auto-stopped at 48,201',
      summary:
        '[3줄 핵심 결론]\n' +
        '1) 48,201 사이클에서 하중이 단 1프레임만 -9,999 N(더미 에러값)으로 튀며 시험기가 자동 정지함.\n' +
        '2) 직전(1,210 N)·직후(1,208 N)와 온도(119.8→120.1℃)가 완전히 정상이므로 부품 파손이 아닌 로드셀 신호 끊김/노이즈로 추정됨.\n' +
        '3) 커넥터 접촉 점검 및 -9999 더미값 필터링 후 잔여 사이클(50,000까지) 재개 여부 판단 필요.\n\n' +
        '| 확인 항목 | 근거 수치 | 판단 |\n' +
        '|---|---|---|\n' +
        '| 시편 파손 여부 | 전후 하중 1210 → 1208 N 정상 | 시편 파손 가능성 낮음 (육안 확인 권장) |\n' +
        '| 정지 직접 원인 | -9999 N 단일 프레임 스파이크 | 로드셀 케이블·DAQ 통신 순단 의심 |'
    }
  };

  var CAE_SKILL_7_5 =
    '---\n' +
    'name: cae-error-log-triage\n' +
    'description: MSC Marc, Abaqus, ANSYS 해석 에러 로그(.out/.log)나 시험기 정지 로그를 3줄 요약과 원인 후보 표로 진단할 때 사용합니다.\n' +
    '---\n\n' +
    '# 사전 규칙\n' +
    '- 50MB 이상 대형 로그는 파이썬으로 FATAL / ERROR / WARNING / cutback 앞뒤 20줄만 추출한 뒤 분석한다.\n' +
    '- 모든 공학 단위는 mm, N, kgf, mm², MPa, ℃로 통일하며 단위계 불일치(Pa vs MPa) 여부를 항상 1차 점검한다.\n\n' +
    '# 출력 형식\n' +
    '1. 3줄 핵심 결론 (언제·어디서·왜 멈췄는지)\n' +
    '2. [우선순위 | 의심 원인 | 즉시 확인·조치 방안] 표 (최대 3건)\n' +
    '3. 로그에 근거가 없는 항목은 절대 추측하지 말고 "확인 불가 (추가 로그 필요)"로 표기';

  W.registerUnit('7-5', {
    analogy: {
      tag: '7-5 역할 비유 · 수만 줄짜리 해석 로그 더미에서 에러 구간만 칼같이 뽑아 진단 차트를 써주는 "CAE 트러블슈팅 전담 닥터(SKILL)"',
      text: '해석이나 내구 시험이 밤새 돌다 에러로 멈추면, 10만 줄짜리 텍스트 로그를 맨 아래부터 스크롤하며 원인을 찾느라 1시간이 날아갑니다. [파이썬 에러 구간 자동 발췌 → 전용 `SKILL.md` 진단 → 사내 과거 해결 노트(RAG) 매칭]으로 1분 만에 원인을 좁힙니다.'
    },
    videos: [
      { id: 'wKIQbRMZ4Cs', title: '스킬(SKILL.md)로 나만의 반복 분석 매뉴얼 자동화하기', ch: '짐코딩 · 19분' },
      { id: 'Gx6DmUrmg6g', title: '코딩 에이전트와 스킬로 회사 반복 업무 80% 자동화 실전 사례', ch: '텐빌더 · 5분' }
    ],
    popups: [
      { step: '01 · 10만 줄 통째로 넣지 마라!', title: '파이썬 10줄로 에러 구간만 앞뒤 30줄 발췌', desc: '수십 MB짜리 `.out`/`.log` 파일을 통째로 AI에 넣으면 컨텍스트 한도를 넘기거나 핵심을 놓칩니다. 파이썬으로 `ERROR`, `FATAL`, `cutback`, `diverged` 키워드 주변 줄만 뽑아내는 게 1단계입니다.', ex: '의사 비유: 환자 일생 기록 1만 장 대신 "심박수가 튄 사고 전후 5분 심전도"만 딱 잘라 보여주는 것입니다.' },
      { step: '02 · 단위계·경계조건 전용 SKILL', title: '우리 팀 해석 노하우를 `SKILL.md`에 심기', desc: '일반 AI는 교과서적인 뻔한 말만 합니다. 우리 팀이 자주 겪는 "Pa↔MPa 단위 실수", "고무 접촉 Bias 설정", "요소 뒤틀림 리메쉬" 체크순서를 `SKILL.md`에 넣어두면 시니어처럼 짚어냅니다.', ex: '스킬 비유: 10년 차 해석 선배의 머릿속 트러블슈팅 체크리스트를 AI 매뉴얼로 옮겨 적은 것입니다.' },
      { step: '03 · 과거 실패 노트(RAG) 결합', title: '우리 팀 과거 해결 사례 자동 매칭', desc: '이번에 해결한 에러와 수정값을 `references/solved_cases.md`에 3줄씩만 누적해 두면, 6개월 뒤 똑같은 Error 3009가 떴을 때 "작년 11월 SP-101에서도 이렇게 풀었습니다!"라고 알려줍니다.', ex: '지식 자산화: 담당자가 바뀌어도 팀의 해석·시험 실패 해결 노하우가 영구적으로 쌓입니다.' },
      { step: '04 · 기밀 보호 & 마스킹', title: '프로젝트명 제거 또는 로컬 AI 실행', desc: '해석 로그 안에는 고객사 프로젝트명과 물성 계수(배합 노하우)가 담겨 있습니다. 로컬 AI(Ollama)에서 돌리거나 파일명·물성 숫자를 가린 뒤 분석하세요.', ex: '보안 팁: 로그 발췌 파이썬 스크립트에 고객사명 자동 마스킹 2줄을 같이 넣어두면 완벽히 안전합니다!' }
    ],
    tools: [
      mkTool('대용량 로그 즉시 발췌 (파이썬)', 'Python `re` / Notepad++ 모두 찾기', ['필수 1단계', '완전 무료', '윈도우 실행 가능'],
        '수백 MB짜리 해석 결과 파일(`.out`, `.log`, `.msg`)에서도 0.2초 만에 `ERROR`, `WARNING`, `FATAL`, 마지막 100줄만 깔끔히 잘라 AI 입력용 미니 로그로 만듭니다.',
        '파일이 너무 커서 AI 채팅창에 안 올라가거나, 수만 줄 중 어느 구간이 문제인지 빠르게 추릴 때',
        'Notepad++의 Ctrl+F → "현재 문서에서 모두 찾기" 또는 파이썬 10줄 추출 스크립트를 작업 폴더에 저장해 두세요.',
        '해석 완료 시 자동으로 이 스크립트가 돌아 에러 요약만 내 메신저로 보내게 연결하면 야간 해석 모니터링이 끝납니다.'),
      mkTool('전용 트러블슈팅 스킬 규격', 'Agent Skills (`cae-error-log-triage/SKILL.md`)', ['실무 핵심', '완전 무료', '윈도우 실행 가능'],
        'Cursor, Claude Code, Gemini CLI, Open WebUI(시스템 프롬프트) 어디서나 쓸 수 있는 표준 매뉴얼로, 단위(mm·N·MPa) 고정과 원인 후보 3순위 표 출력을 강제합니다.',
        'MSC Marc, Abaqus, ANSYS, 시험기 에러가 날 때마다 매번 같은 기준으로 일관된 진단 보고를 받고 싶을 때',
        '오른쪽 체험실의 `SKILL.md`를 복사해 `.cursor/skills/cae-error-log-triage/SKILL.md`에 저장하고 로그를 던져보세요.',
        '같은 폴더의 `references/past_errors.md`에 내가 해결한 에러를 3줄씩 추가할수록 AI가 우리 팀 맞춤형으로 똑똑해집니다.'),
      mkTool('기밀 해석 로그용 로컬 AI 조합', 'Ollama (`qwen2.5:14b`) + Cline / Open WebUI', ['보안 1순위', '완전 무료', '윈도우 실행 가능'],
        '물성 계수(Mooney-Rivlin·Ogden)나 신차 프로젝트명이 담긴 해석 로그를 외부 서버 전송 0%로 내 해석 워크스테이션 PC에서 직접 진단합니다.',
        '고무 물성 계수와 해석 파일이 대외비라 외부 클라우드 AI에 절대 올릴 수 없을 때',
        '해석 워크스테이션에는 이미 고성능 GPU와 넉넉한 RAM이 있는 경우가 많아 로컬 AI 실행에 최적입니다!',
        '해석 솔버가 CPU를 쓰는 동안 GPU로 로컬 AI를 돌리거나, 해석 종료 직후에만 로컬 AI를 호출하도록 배치하세요.'),
      mkTool('해석 완료·에러 자동 알림', 'Python Watchdog + Teams/Slack Webhook', ['야간 꿀팁', '완전 무료', '윈도우 실행 가능'],
        '밤새 돌려둔 해석이 새벽 2시에 에러로 멈추거나 완료되면, 파이썬이 로그 끝을 읽어 3줄 요약과 함께 내 스마트폰 메신저로 즉시 알림을 쏴줍니다.',
        '다음 날 아침 출근해서야 "어젯밤 9시에 에러로 멈춰 있었네!" 하며 하루를 통째로 날리는 비극을 막고 싶을 때',
        '해석 실행 배치 파일(`.bat`) 맨 마지막 줄에 `python notify_log_summary.py` 한 줄만 덧붙이면 즉시 구현됩니다.',
        '해석 종료 알림 1개만 붙여도 엔지니어의 야간·주말 해석 효율이 체감 2배 이상 올라갑니다.'),
      mkTool('인기 유료 · 고난도 물리·수치 추론 AI', 'Claude Pro / ChatGPT Plus (추론 모델)', ['인기 유료 TOP', '월 구독', '고난도 추론'],
        '단순 에러 코드 해석을 넘어 비선형 접촉 수렴 이론, 초탄성 물성 피팅 수식, 복잡한 경계조건 디버깅에서 추론(Thinking) 모델이 매우 깊은 공학 인사이트를 제공합니다.',
        '프로젝트명·물성 기밀을 마스킹한 순수 수치해석 에러 원리를 최상위 추론 AI와 깊이 토론할 때',
        '반드시 프로젝트명·품번·정밀 배합 수치는 가명 처리한 뒤 순수 솔버 에러 메시지만 질문하세요.', 'paid'),
      mkTool('인기 유료 · CAE 전용 엔터프라이즈 AI 코파일럿', 'AnsysGPT / Altair PhysicsAI / Simcenter AI', ['인기 유료 TOP', 'CAE 벤더 공식', '기업용'],
        '각 상용 CAE 해석 소프트웨어 제작사가 공식 매뉴얼과 수십 년 치 기술 지원 사례를 학습시켜 제공하는 전용 AI 어시스턴트 및 대리 모델(Surrogate AI)입니다.',
        '회사에서 정식 유지보수 계약 중인 상용 CAE 툴의 공식 기술 문서·에러 코드 지원을 사내 환경에서 바로 받을 때',
        '현재 사용 중인 CAE 벤더 포털 계정에 공식 AI 매뉴얼 Q&A 기능이 기본 포함되었는지 먼저 확인해 보세요.', 'paid')
    ],
    initialState: { logKey: 'marc' },
    handlers: {
      setLog: function (s, wiki, k) { s.logKey = k; wiki.renderMain(); },
      copySkill: function (s, wiki) { wiki.copyText(CAE_SKILL_7_5, '해석·시험 에러 진단 SKILL.md가 복사되었습니다.'); }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('7-5');
      var cur = LOG_CASES_7_5[s.logKey] || LOG_CASES_7_5.marc;
      return buildUnitPage(u, wiki, {
        headline: '10만 줄짜리 해석·시험 에러 로그를 눈으로 뒤지지 마세요 —<br/>"파이썬 발췌 + 전용 SKILL.md"로 1분 만에 원인을 좁힙니다.',
        sub: '해석(CAE)과 내구 시험 현장에서 매일 마주치는 수렴 실패, 단위 불일치, 센서 이상치 로그를 일관된 3줄 결론과 우선순위 조치표로 정리해 주는 엔지니어링 특화 스킬 구축법입니다.',
        heroRows: [
          { k: '대용량 로그 처리 핵심 = 먼저 자르기', v: '수십 MB 로그 전체를 AI에 넣지 말고, 파이썬으로 <strong>FATAL·ERROR·cutback 주변 30줄만 발췌</strong>해 넣어야 정확하고 빠릅니다.' },
          { k: '팀 노하우의 영구 자산화', v: '해결한 에러 사례를 스킬 폴더의 `references/solved_cases.md`에 3줄씩 쌓아두면, 6개월 뒤 같은 에러가 떠도 1초 만에 과거 해법을 찾아냅니다.' },
          { k: '가장 효과가 큰 보너스 자동화', v: '해석 배치 파일(`.bat`) 맨 끝에 에러 요약 알림 1줄만 붙이면, 밤새 에러로 멈춘 해석을 즉시 알아채고 대응할 수 있습니다.' }
        ],
        terms: ['SKILL.md', '스킬', '로컬', '프롬프트'],
        diagTitle: '대용량 해석·시험 에러 로그가 1분 진단 리포트로 바뀌는 4단계',
        diagSub: '파이썬이 에러 구간만 깔끔히 오려내고, 전용 스킬과 과거 해결 사례를 결합해 우선순위 조치표를 뽑습니다.',
        svgNodes: [
          { top: '대형 로그 발췌', mono: 'ERROR 주변 30줄 추출', title: '1. 핵심 구간 필터링', sub: '10만 줄 → 핵심 30줄 압축' },
          { top: '보안 · 단위 점검', mono: '마스킹 · mm/N/MPa', title: '2. 보안 · 단위계 체크', sub: '기밀 보호 · Pa/MPa 검산', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '진단 스킬 적용', mono: 'SKILL.md + 과거사례', title: '3. AI 원인 3순위 분석', sub: '우리 팀 해결 노트 매칭' },
          { top: '즉시 리포트 · 알림', mono: '3줄 결론 + 조치표', title: '4. 요약 보고 · 메신저', sub: '야간 해석 종료 즉시 통보' }
        ],
        cmpTitle: '일반 AI 질문 vs 전용 에러 진단 스킬(SKILL.md) 비교',
        cmpHead: ['구분', '일반 채팅에 로그 복붙', '전용 SKILL.md + 과거사례 적용'],
        cmpRows: [
          ['답변 깊이', '"메쉬를 줄여보세요" 교과서적 원론', '단위계(MPa)·Bias 설정·과거 해결 사례까지 구체 지목'],
          ['출력 일관성', '매번 길고 두서없는 영문/한글 혼용', '항상 [3줄 결론 + 3순위 조치표 + mm/N/MPa] 고정'],
          ['팀 지식 축적', '채팅 창 닫으면 해결 노하우 증발', '해결 사례 파일에 누적되어 신입 엔지니어도 즉시 활용']
        ],
        qas: [
          ['Q. 제가 쓰는 해석 프로그램이 마이너한 사내/특수 솔버라 AI가 에러 코드를 모르면 어떡하죠?', '<strong>오히려 스킬이 더 빛나는 상황입니다!</strong> 해당 솔버의 에러 코드 매뉴얼 PDF를 텍스트로 뽑아 <code>references/error_codes.md</code>에 함께 넣어두면 AI가 공식 매뉴얼을 보고 정확히 해석해 줍니다.'],
          ['Q. AI가 제안한 조치(예: 스텝 크기 축소, 물성 수정)를 바로 믿고 해석을 다시 돌려도 되나요?', '스텝 크기나 메쉬 세분화처럼 <strong>수치 수렴 기법</strong>은 바로 시도해 봐도 안전하지만, <strong>경계조건·하중·물성값 변경</strong>은 물리적 의미가 달라지므로 반드시 엔지니어가 공학적 타당성을 확인한 뒤 수정해야 합니다!']
        ],
        labDesc: '왼쪽에서 엔지니어링 현장의 대표 에러 로그 3가지(접촉 수렴 실패 · 단위 불일치 · 시험기 센서 노이즈)를 선택해 보세요. 원시 로그가 전용 `SKILL.md`를 거쳐 어떻게 3줄 결론과 조치표로 정리되는지 확인하고 스킬 파일도 바로 복사할 수 있습니다.',
        summary: [
          '수십 MB 해석·시험 로그는 통째로 넣지 말고 <strong>파이썬으로 ERROR·FATAL 주변 30줄만 먼저 발췌</strong>하세요.',
          '<strong>단위계(mm·N·MPa) 점검 + 3줄 결론 + 원인 3순위 표</strong>를 담은 전용 `SKILL.md`로 진단 품질을 표준화합니다.',
          '해결한 에러를 `references/` 노트에 3줄씩 쌓아두면 팀 전체의 <strong>영구적인 트러블슈팅 지식 자산</strong>이 됩니다.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>현장 에러 로그 선택 &amp; 원문</span><span style="color:var(--red);">RAW LOG</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(LOG_CASES_7_5).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.logKey === k ? 'active' : '') + '" onclick="wikiAct(\'7-5\',\'setLog\',\'' + k + '\')">' + wiki.esc(LOG_CASES_7_5[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<pre class="code-pre" style="color:#FF9F0A;">' + wiki.esc(cur.raw) + '</pre>' +
              '<button type="button" class="pill-btn primary" onclick="wikiAct(\'7-5\',\'copySkill\')">전용 SKILL.md 파일 복사</button>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>스킬 적용 자동 진단 리포트</span><span style="color:var(--green);">3-LINE TRIAGE</span></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(cur.summary) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 7-6: 아웃룩 메일·첨부파일 분류 자동화
  // ===========================================================================
  var OUTLOOK_RECIPES_7_6 = {
    attach: {
      label: '첨부파일(도면·성적서) 날짜·협력사별 자동 저장',
      method: '내 PC 로컬 Python (pywin32) — 사외 전송 0%!',
      code:
        'import os, datetime, win32com.client\n\n' +
        'outlook = win32com.client.Dispatch("Outlook.Application").GetNamespace("MAPI")\n' +
        'inbox = outlook.GetDefaultFolder(6)  # 6 = 받은 편지함\n' +
        'base_dir = r"D:\\Work_Attachments"\n\n' +
        'for msg in list(inbox.Items)[:50]:   # 최근 50통만 빠르게 점검\n' +
        '    if msg.Attachments.Count > 0 and "[설변]" in (msg.Subject or ""):\n' +
        '        day = msg.ReceivedTime.strftime("%Y-%m-%d")\n' +
        '        save_dir = os.path.join(base_dir, day)\n' +
        '        os.makedirs(save_dir, exist_ok=True)\n' +
        '        for att in msg.Attachments:\n' +
        '            if att.FileName.lower().endswith((".pdf", ".xlsx", ".dwg")):\n' +
        '                att.SaveAsFile(os.path.join(save_dir, att.FileName))\n' +
        'print("설변 첨부파일 날짜별 정리 완료!")',
      safety: '읽기 + 내 PC 로컬 폴더 저장만 수행하므로 메일 훼손이나 외부 유출 위험이 0%입니다.'
    },
    brief: {
      label: '오늘 안 읽은 메일 → 로컬 AI(Ollama) 3줄 모닝 브리핑',
      method: '로컬 Outlook(pywin32) + 로컬 Ollama (폐쇄망 완벽 호환)',
      code:
        'import win32com.client\n' +
        'from openai import OpenAI\n\n' +
        'inbox = win32com.client.Dispatch("Outlook.Application").GetNamespace("MAPI").GetDefaultFolder(6)\n' +
        'unread = [f"- [{m.SenderName}] {m.Subject}: {(m.Body or \'\')[:180]}"\n' +
        '          for m in inbox.Items.Restrict("[Unread]=true")][:15]\n\n' +
        'client = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")\n' +
        'res = client.chat.completions.create(\n' +
        '    model="qwen2.5:14b",\n' +
        '    messages=[{"role": "user", "content": "긴급/회신필수/참고로 분류해 3줄 요약:\\n" + "\\n".join(unread)}]\n' +
        ')\n' +
        'print(res.choices[0].message.content)',
      safety: '사내 메일 본문이 외부 인터넷으로 전혀 나가지 않고 내 PC의 Ollama(localhost)에서만 요약됩니다!'
    },
    draft: {
      label: '긴급 메일 답장 초안 → 임시보관함(Drafts)에만 안전 저장',
      method: 'pywin32 `reply.Save()` (※ 절대 `Send()` 쓰지 않음!)',
      code:
        'import win32com.client\n\n' +
        'outlook = win32com.client.Dispatch("Outlook.Application")\n' +
        'inbox = outlook.GetNamespace("MAPI").GetDefaultFolder(6)\n' +
        'target = inbox.Items.GetLast()  # 예시: 최근 수신 메일\n\n' +
        'reply = target.Reply()\n' +
        'reply.Body = (\n' +
        '    "안녕하세요, 전달주신 도면 및 일정 확인했습니다.\\n"\n' +
        '    "내부 검토 후 금일 오후 4시 전까지 확정 회신드리겠습니다.\\n\\n"\n' +
        ') + reply.Body\n' +
        'reply.Save()  # ★ 핵심 안전장치: 발송(Send) 대신 임시보관함 저장만!\n' +
        'print("임시보관함(Drafts)에 회신 초안 저장 완료 — 확인 후 직접 발송하세요!")',
      safety: '`reply.Send()`를 코드에서 아예 배제하고 `reply.Save()`만 써서 오발송 사고를 원천 봉쇄합니다.'
    }
  };

  W.registerUnit('7-6', {
    analogy: {
      tag: '7-6 역할 비유 · 매일 쏟아지는 우편물에서 도면·성적서 봉투는 날짜별 서류함에 꽂고, 중요 편지만 답장 초안을 써두는 "로컬 비서"',
      text: '많은 회사가 보안 때문에 Outlook 클라우드 API 연결을 막아두지만, 윈도우 PC에 켜진 클래식 Outlook(COM)이나 회사 승인 Power Automate를 쓰면 사내 보안 규정을 지키면서도 메일 분류와 첨부파일 정리를 완벽히 자동화할 수 있습니다.'
    },
    videos: [
      { id: 'K3nqt-VZZ5g', title: 'AI 업무 자동화 Power Automate로 아웃룩·문서 자동화 시작하기', ch: '함께하는 미래교육연구소 · 5분' },
      { id: 'JNE96L0D7lQ', title: 'Power Automate Desktop: 아웃룩 첨부파일 자동 다운로드 · 폴더 이동', ch: 'AIP IT Solutions · 17분' },
      { id: 'oyEMi8sDVOM', title: 'Python(win32com)으로 Outlook 메일과 첨부파일 5분 만에 자동 저장하기', ch: 'Sven Bosau · 6분' }
    ],
    popups: [
      { step: '01 · 환경 먼저 확인!', title: '클래식 Outlook(COM) vs 새 Outlook(New)', desc: '윈도우 `pywin32(COM)` 자동화는 기존 "클래식 Outlook" 데스크톱 앱에서 작동합니다. 최신 웹 기반 "새 Outlook(New Outlook)"이나 M365 환경에서는 Microsoft Power Automate가 공식 해법입니다.', ex: '사전 체크: 내 PC 아웃룩 오른쪽 위에 "새 Outlook 사용해 보기" 스위치가 꺼져 있어야 클래식 COM 방식이 돌아갑니다!' },
      { step: '02 · 첨부파일 규칙 저장', title: '확장자(.pdf/.xlsx) + 날짜·품번 폴더 자동화', desc: '메일 본문 서명 이미지(`image001.png` 등)가 같이 저장되지 않도록 `.pdf`, `.xlsx`, `.dwg`처럼 원하는 확장자만 골라 `YYYY-MM-DD/발신자/` 폴더로 깔끔히 저장합니다.', ex: '실무 꿀팁: 파일명 충돌을 막으려면 저장 시 파일명 앞에 수신 날짜(`20260420_`)를 자동으로 붙여두세요.' },
      { step: '03 · 로컬 AI 요약 분류', title: '로컬 Ollama로 긴급 · 회신 필요 · 참고 3분류', desc: '사내 메일에는 고객사 단가와 기밀이 많으므로 외부 클라우드 대신 `localhost:11434`(Ollama)로 안 읽은 메일 15통을 30초 만에 요약해 출근 브리핑으로 받습니다.', ex: '보안 완벽: 사내 메일이 단 한 줄도 회사 방화벽 바깥으로 나가지 않는 100% 사내 완결 자동화입니다.' },
      { step: '04 · 오발송 0% 안전장치', title: '절대 `Send()` 금지 → `Save()`(임시보관함) 전용!', desc: '자동화 코드에서 메일 발송 명령(`Send()`)은 아예 쓰지 말고, 항상 임시보관함 저장(`Save()`)이나 카테고리 색상 태그만 붙이도록 설계해 사고를 0%로 막습니다.', ex: '철칙: 메일 삭제(Delete)도 금지하고, 정리할 메일은 "AI_참고폴더"로 이동(Move)만 하세요!' }
    ],
    tools: [
      mkTool('사내 보안 PC 1순위 · 로컬 Outlook 연동', 'Python `pywin32` (win32com) + Ollama', ['사내 보안 최강', '완전 무료', '윈도우 실행 가능'],
        '관리자 OAuth 승인 없이 내 윈도우 PC에서 실행 중인 클래식 Outlook과 직접 통신해 첨부파일 일괄 저장, 안 읽은 메일 요약, 임시보관함 초안 작성을 수행합니다.',
        '외부 클라우드 연동이 막힌 사내 보안망에서 클래식 Outlook 메일과 첨부파일을 무료·오프라인 자동화할 때',
        '`pip install pywin32` 설치 후 오른쪽 체험실의 15줄 코드를 복사해 테스트 폴더에 저장해 돌려보세요.',
        '윈도우 "작업 스케줄러(Task Scheduler)"에 등록해 두면 매일 오전 8시 25분 출근 전 자동으로 모닝 브리핑이 실행됩니다.'),
      mkTool('사내 M365 공식 노코드 자동화', 'Microsoft Power Automate (클라우드 · 데스크톱)', ['IT 승인 용이', 'M365 기본 포함', '윈도우 실행 가능'],
        '마이크로소프트 공식 도구라 회사 IT 보안팀 승인이 가장 수월하며, "특정 제목 메일 수신 → OneDrive/로컬 폴더에 첨부 저장 → Teams 알림"을 클릭 몇 번으로 만듭니다.',
        '새 Outlook(New)을 쓰거나, 파이썬 설치 없이 사내 승인된 공식 M365 도구로 메일·첨부를 자동 분류할 때',
        'Power Automate 템플릿에서 "Outlook 전자 메일 첨부 파일을 폴더에 저장"을 골라 제목 필터(`[설변]`)만 넣으면 3분 끝!',
        '데스크톱 버전(PAD)은 윈도우 11에 기본 탑재되어 있어 로컬 폴더 저장과 엑셀 연동까지 무료로 가능합니다.'),
      mkTool('Outlook 기본 내장 규칙 · 빠른 단계', 'Outlook 규칙(Rules) & 검색 폴더', ['설정 1분', '기본 내장', '윈도우 실행 가능'],
        'AI나 파이썬을 쓰기 전에, 단순 발신자·제목 키워드별 폴더 이동과 공지사항 분류는 Outlook 자체 규칙(Rules)으로 먼저 정리하면 받은편지함 소음이 50% 줄어듭니다.',
        '자동화 스크립트를 짜기 전 먼저 뉴스레터·시스템 알림·참조(CC) 메일을 깔끔하게 분리해 두고 싶을 때',
        'Outlook 상단 [규칙 → 규칙 및 알림 관리]에서 "내가 참조(CC)에만 있을 때 → [참조함] 이동" 규칙 1개부터 만들어 보세요.',
        '단순 분류는 Outlook 기본 규칙이 맡고, 맥락 파악·요약·첨부 이름 정리만 AI/파이썬에 맡기는 분업이 가장 안정적입니다.'),
      mkTool('로컬 Outlook MCP 커넥터', 'FastMCP + pywin32 커스텀 로컬 MCP', ['에이전트 확장', '완전 무료', '윈도우 실행 가능'],
        '위 `pywin32` 읽기·초안 함수를 4-4에서 배운 FastMCP 20줄로 감싸면, Claude Desktop이나 로컬 에이전트에서 "어제 OO금형에서 온 메일 찾아서 답장 초안 써줘"를 대화로 실행합니다.',
        '고정 배치 실행을 넘어 필요할 때마다 내 AI 비서에게 자연어로 아웃룩 메일을 검색·요약시키고 싶을 때',
        'MCP 도구 목록에는 `search_emails`, `save_reply_draft` 2개만 노출하고 `send_email` 도구는 아예 만들지 않는 것이 정석입니다.',
        '로컬 PC 안에서만 stdio로 동작하므로 사내 보안 위험을 최소화하면서도 비서 체감 효과가 매우 큽니다.'),
      mkTool('인기 유료 · 사내 Outlook 공식 내장 AI', 'Microsoft 365 Copilot (Outlook)', ['인기 유료 TOP', '월 구독', '기업 보안'],
        'Outlook 화면 상단의 [Copilot 요약] 버튼 한 번으로 20통짜리 긴 메일 스레드를 3초 만에 정리하고, [Copilot으로 초안 작성]으로 어조·길이를 조절해 답장을 씁니다.',
        '회사가 M365 Copilot을 도입해 별도 스크립트 관리 없이 가장 편하고 안전하게 메일 업무를 줄일 때',
        '긴 영문 해외 고객사 메일 스레드의 핵심 요구사항과 합의 이력을 10초 만에 파악할 때 특히 강력합니다.', 'paid'),
      mkTool('인기 유료 · 다중 메일·CRM 자동화 허브', 'Make / Zapier (Microsoft 365 Outlook 모듈)', ['인기 유료 TOP', '월 구독', '클라우드'],
        '회사 보안 정책상 M365 클라우드 커넥터 연결이 허용되는 조직에서 Outlook 메일 → AI 요약 → Notion/Slack/Google Sheets까지 5분 만에 시각적으로 자동화합니다.',
        '클라우드 OAuth 연동이 허용된 스타트업·자유로운 조직에서 여러 협업 툴과 아웃룩을 빠르게 묶을 때',
        '대기업·보안 제조사라면 외부 Make/Zapier OAuth가 차단되어 있으므로 위 `pywin32` 또는 `Power Automate`를 쓰세요.', 'paid')
    ],
    initialState: { key: 'attach' },
    handlers: {
      setKey: function (s, wiki, k) { s.key = k; wiki.renderMain(); },
      copyCode: function (s, wiki) {
        var cur = OUTLOOK_RECIPES_7_6[s.key] || OUTLOOK_RECIPES_7_6.attach;
        wiki.copyText(cur.code, '로컬 Outlook 자동화 파이썬 코드가 복사되었습니다.');
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('7-6');
      var cur = OUTLOOK_RECIPES_7_6[s.key] || OUTLOOK_RECIPES_7_6.attach;
      return buildUnitPage(u, wiki, {
        headline: '사내 보안망의 Outlook도 자동화할 수 있습니다 —<br/>로컬 `pywin32` · Power Automate로 첨부 정리와 초안까지 끝내세요.',
        sub: '매일 아침 수십 통의 메일과 흩어진 도면·성적서 첨부파일을 손으로 내려받고 정리하는 시간을 없애는 사내 친화적 Outlook 자동화 3대 패턴과 오발송 0% 안전 원칙을 정리합니다.',
        heroRows: [
          { k: '보안망 돌파 2대 공식 해법', v: '클래식 Outlook이면 내 PC 로컬 <strong>Python `pywin32` + Ollama</strong>(외부 전송 0%), 새 Outlook/M365면 회사 승인 <strong>Power Automate</strong>!' },
          { k: '가장 실속 있는 첫 자동화', v: '제목에 `[설변]`, `[시험]`이 붙은 메일의 `.pdf`/`.xlsx` 첨부파일만 골라 <strong>`날짜별 폴더`에 자동 저장</strong>하는 15줄 스크립트!' },
          { k: '절대 어기면 안 되는 안전 규칙', v: '코드에 발송(`Send`)·영구삭제(`Delete`)는 아예 넣지 말고, 오직 <strong>읽기 · 로컬 저장 · 임시보관함(`Save`)</strong>까지만 자동화하세요.' }
        ],
        terms: ['로컬', 'MCP', 'API', 'LLM'],
        diagTitle: '사내 Outlook 메일과 첨부파일이 안전하게 자동 정리되는 4단계',
        diagSub: '내 PC 안에서 메일을 읽고 첨부파일은 날짜 폴더에 저장하며, 답장은 임시보관함(Draft)까지만 준비합니다.',
        svgNodes: [
          { top: '로컬 메일함 조회', mono: 'pywin32 / Power Automate', title: '1. 안 읽은 메일 수집', sub: '최근 수신 · 키워드 필터' },
          { top: '첨부파일 자동 분류', mono: '.pdf · .xlsx → 날짜폴더', title: '2. 첨부 일괄 저장', sub: '서명 이미지 제외 · 중복 방지', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '로컬 AI 브리핑', mono: 'Ollama (localhost)', title: '3. 긴급도 3분류 요약', sub: '외부 전송 0% 모닝 브리핑' },
          { top: '임시보관함 안전 저장', mono: 'reply.Save() 전용', title: '4. 초안 대기 · 발송', sub: '사람이 확인 후 전송 클릭' }
        ],
        cmpTitle: '사내 Outlook 자동화 방식 3가지 선택 기준',
        cmpHead: ['방식', '지원 Outlook · 보안', '가장 잘 맞는 용도'],
        cmpRows: [
          ['Outlook 기본 규칙', '모든 버전 · 설정 1분', '단순 발신자/CC/공지 메일 폴더 자동 이동'],
          ['Python `pywin32` + Ollama', '클래식 Outlook · 폐쇄망 100%', '첨부파일 정밀 정리, 로컬 AI 요약·임시보관함 초안'],
          ['Power Automate', 'M365 · 새 Outlook 공식 지원', '파이썬 설치 불가 PC, Teams·OneDrive 연계 자동화']
        ],
        qas: [
          ['Q. `pywin32`를 돌렸더니 Outlook에서 "다른 프로그램이 전자 메일에 액세스하려고 합니다" 보안 팝업이 떠요!', '회사 백신 상태나 그룹 정책에 따라 클래식 Outlook COM 접근 시 경고창이 뜰 수 있습니다. 이 경우 IT 보안팀 승인 하에 <strong>Microsoft Power Automate</strong>로 전환하면 팝업 없이 공식 승인 경로로 깔끔히 동작합니다.'],
          ['Q. 서명에 들어 있는 회사 로고 이미지(`image001.png`)까지 첨부파일로 수십 개씩 저장돼요!', '아주 흔한 실수입니다! 오른쪽 코드처럼 반드시 <strong><code>endswith((".pdf", ".xlsx", ".dwg", ".pptx"))</code></strong>처럼 업무용 문서 확장자 화이트리스트만 저장하도록 조건을 걸면 완벽히 걸러집니다.']
        ],
        labDesc: '왼쪽에서 아웃룩 자동화 실전 레시피 3가지(첨부파일 날짜별 정리 · 로컬 AI 모닝 브리핑 · 임시보관함 초안 저장)를 선택해 바로 복사해 쓸 수 있는 안전 코드를 확인해 보세요.',
        summary: [
          '단순 폴더 이동은 <strong>Outlook 기본 규칙</strong>, 첨부 정리·로컬 AI 요약은 <strong>Python `pywin32` + Ollama</strong> 또는 <strong>Power Automate</strong>로 분업하세요.',
          '첨부파일 저장 시 <strong>업무 확장자 화이트리스트(`.pdf`, `.xlsx`, `.dwg`)</strong>를 걸어야 서명 로고 이미지가 안 섞입니다.',
          '회신 자동화는 반드시 <strong>`reply.Save()`(임시보관함 저장)</strong>까지만 구현해 오발송 사고를 원천 차단하세요.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>Outlook 실전 자동화 레시피</span><span style="color:var(--blue);">LOCAL SAFE</span></div>' +
            '<div class="lab-body">' +
              '<div class="btn-row">' +
                Object.keys(OUTLOOK_RECIPES_7_6).map(function (k) {
                  return '<button type="button" class="opt-btn ' + (s.key === k ? 'active' : '') + '" onclick="wikiAct(\'7-6\',\'setKey\',\'' + k + '\')">' + wiki.esc(OUTLOOK_RECIPES_7_6[k].label) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="tip-box"><strong>실행 방식:</strong> ' + wiki.esc(cur.method) + '</div>' +
              '<div class="tip-box" style="border-left:3px solid var(--green);"><strong>보안·안전 보장:</strong> ' + wiki.esc(cur.safety) + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>바로 쓰는 Python Outlook 코드</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'7-6\',\'copyCode\')">코드 복사</button></div>' +
            '<div class="lab-body">' +
              '<pre class="code-pre">' + wiki.esc(cur.code) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 7-7: 사내 파일럿 도입과 ROI 측정
  // ===========================================================================
  function calcRoi7_7(s) {
    var weeklyMin = s.freqPerWeek * s.saveMin * s.people;
    var annualHrs = Math.round((weeklyMin * 48) / 60); // 연 48근무주 기준
    var annualSaveMan = Math.round((annualHrs * s.hourlyWon) / 10000); // 만원 단위
    var roiPct = s.investMan > 0 ? Math.round(((annualSaveMan - s.investMan) / s.investMan) * 100) : 999;
    var paybackMonths = annualSaveMan > 0 ? Math.round((s.investMan / (annualSaveMan / 12)) * 10) / 10 : 0;
    var pitch =
      '[사내 AI 파일럿 1페이지 제안서 초안]\n' +
      '1. 대상 과제: 반복 업무 1종 파일럿 자동화 (참여 인원 ' + s.people + '명)\n' +
      '2. 현재 소요 및 절감: 인당 주 ' + s.freqPerWeek + '회 × 회당 ' + s.saveMin + '분 단축\n' +
      '3. 연간 예상 효과: 총 ' + annualHrs.toLocaleString() + '시간 절감 (약 ' + annualSaveMan.toLocaleString() + '만 원 가치)\n' +
      '4. 초기 투자 및 회수: 초기 예산 ' + s.investMan.toLocaleString() + '만 원 → 예상 투자 회수 기간 약 ' + paybackMonths + '개월 (ROI ' + roiPct + '%)\n' +
      '5. 검증 방식: 4주 소규모 파일럿 운영 후 실제 절감 시간·오류율 로그로 최종 확산 결정';
    return { annualHrs: annualHrs, annualSaveMan: annualSaveMan, roiPct: roiPct, paybackMonths: paybackMonths, pitch: pitch };
  }

  W.registerUnit('7-7', {
    analogy: {
      tag: '7-7 역할 비유 · 처음부터 전 공장 라인을 다 갈아엎지 않고, "가장 병목이 큰 작업대 1곳에 먼저 시범 설치해 숫자로 증명하는 파일럿 테스트"',
      text: '사내 AI 프로젝트가 실패하는 1위 원인은 "거창한 전사 AI 혁신"부터 외치다 6개월 만에 흐지부지되는 것입니다. 가장 확실한 성공 공식은 [작고 아픈 반복 업무 1개 선정 → 4주 무료/저비용 파일럿 → 절감 시간(ROI) 숫자로 보고 → 자연스러운 확산]입니다.'
    },
    videos: [
      { id: 'H4H3sHqy6nY', title: '제조 AI 도입, 87%가 실패하고 성공한 공장이 달랐던 3가지 비밀', ch: '최적화175 · 10분' },
      { id: 'r7DlepCqXs0', title: 'AI 업무 자동화, 실패하지 않고 "맡길 일"부터 찾는 실전 프레임워크', ch: '오빠두엑셀 · 17분' },
      { id: 'snUjmq2YUUE', title: '글로벌 기업의 AI 도입 전략과 ROI 통제 프레임워크 핵심', ch: '매일매일코파일럿 · 3분' }
    ],
    popups: [
      { step: '01 · 1순위 과제 선정 공식', title: '고빈도 × 규칙성 × 낮은 실수 비용', desc: '일 년에 한 번 하는 복잡한 전략 기획보다, "매주 5번 반복하고 형식이 정해져 있으며 초안이 틀려도 사람이 1분 만에 고칠 수 있는 일(엑셀 병합·주간보고·로그 요약)"이 파일럿 1순위입니다.', ex: '선정 공식: ① 주 3회 이상 반복 ② 명확한 입력/출력 ③ 실패해도 큰 사고 없는 초안 업무!' },
      { step: '02 · Before 기준선 측정', title: '도입 전 "지금 몇 분 걸리는지" 스톱워치 측정!', desc: '도입 전에 기존 소요 시간을 안 재두면, 나중에 "그냥 좀 편해진 것 같아요"라는 막연한 말밖에 못 합니다. 도입 전 1주일간 실제 소요 시간과 오류 건수를 숫자로 꼭 기록해 두세요.', ex: '증명 비유: 다이어트 전 체중계 사진(Before)을 찍어둬야 한 달 뒤 감량 성과(After)를 누구나 인정합니다!' },
      { step: '03 · 4주 스몰 파일럿 실행', title: '무료 도구·기존 PC로 4주 안에 작동 시안 증명', desc: '예산 결재부터 3개월 기다리지 말고, 내 PC에서 무료 도구(파이썬·로컬 AI·단일 HTML)로 먼저 돌아가는 시안을 만들어 옆자리 동료 2~3명과 4주 실전 테스트를 돌립니다.', ex: '설득력: 30장짜리 장밋빛 기획서보다 "지난달 우리 팀이 실제로 42시간 아꼈습니다"라는 실측표 1장이 100배 강력합니다.' },
      { step: '04 · 정량 ROI 보고 & 확산', title: '절감 시간 · 오류 감소 · 회수 기간(Payback) 제시', desc: '단순히 "시간 절약"을 넘어 연간 절감 시간, 인건비 환산 가치, 누락·오타 감소율, GPU/구독 예산 회수 기간(예: 4.5개월)을 1장으로 보고해 정식 예산과 서버를 확보합니다.', ex: '확산 전략: 1개 부서 성공 사례가 나오면 다른 팀이 먼저 "우리 팀에도 깔아달라"고 찾아오게 됩니다.' }
    ],
    tools: [
      mkTool('파일럿 성과 측정표 (엑셀 · 노션)', 'Before / After 타임로그 시트', ['필수 1순위', '완전 무료', '윈도우 실행 가능'],
        '파일럿 시작 전 1주일과 도입 후 4주 동안 [작업명 | 기존 소요(분) | AI 적용 후(분) | 수정 필요 여부 | 만족도] 5개 열만 기록해 객관적 ROI 근거를 만듭니다.',
        '팀장님·임원에게 사내 AI 파일럿 성과를 감이 아닌 반박 불가능한 숫자로 보고해야 할 때',
        '엑셀에 5개 열 표를 만들고 참여 팀원 3명이 주 1회 2분씩만 기록하게 운영하세요.',
        '절감 시간뿐 아니라 "신규 담당자 업무 익히는 시간 단축"이나 "도면 주석 누락 0건 달성" 같은 품질 지표도 함께 적으세요.'),
      mkTool('사내 0원 파일럿 무료 스택', 'Python + Ollama + AnythingLLM + 단일 HTML', ['예산 0원 시작', '완전 무료', '윈도우 실행 가능'],
        '결재·품의 없이 오늘 당장 내 PC에서 1차 파일럿을 띄워 실효성을 검증할 수 있는 완전 무료 오픈소스 조합입니다.',
        '아직 정식 예산이 없지만 "된다는 걸 먼저 눈으로 보여주고" 서버·구독 예산을 따내고 싶을 때',
        '7-1(엑셀 정리), 7-5(로그 요약), 6-7(단일 HTML 계산기) 중 딱 1개를 골라 1주일 만에 프로토타입을 완성하세요.',
        '무료 파일럿이 검증되면 그때 "동시 접속 확장을 위해 600만 원 워크스테이션 1대"처럼 구체적 투자를 요청하기 쉽습니다.'),
      mkTool('사용량 · 절감 로그 자동 집계', 'Langfuse (오픈소스) / LiteLLM 사용량 통계', ['운영 측정', '무료 오픈소스', '도커'],
        '사내 파일럿 서버(Open WebUI/Dify)를 띄웠을 때 일별 활성 사용자(DAU), 인기 질문 주제, 부서별 호출 횟수, 좋아요/싫어요 만족도를 자동 집계합니다.',
        '부서 파일럿 4주 후 "직원들이 진짜 매일 쓰고 있는지" 객관적인 활용률 데이터를 뽑아야 할 때',
        '단순 가입자 수가 아니라 "주 3회 이상 반복 사용하는 실사용자 비율(Retention)"이 진짜 성공 지표입니다.',
        '사용률이 떨어지는 주간이 생기면 "무엇이 불편해서 안 쓰게 됐는지" 5분 인터뷰로 병목 1개만 고쳐도 다시 살아납니다.'),
      mkTool('사내 AI 보안·도입 가이드 템플릿', '사내 AI 활용 수칙 1페이지 원페이저', ['보안 합의', '완전 무료', '문서'],
        '파일럿 시작 전 IT 보안팀과 합의할 [1급 기밀 로컬 전용 · 외부 전송 금지 항목 · 사람 최종 승인 원칙]을 1장에 정리해 두면 파일럿 중단 리스크를 없앱니다.',
        '열심히 파일럿을 만들었는데 나중에 보안팀 제동이 걸려 엎어지는 최악의 상황을 예방하고 싶을 때',
        '3-6에서 배운 "데이터 3등급 표"와 4-8의 "HITL 승인 원칙"을 파일럿 제안서 맨 뒷장에 꼭 붙이세요.',
        '보안팀을 적군이 아니라 "안전한 파일럿의 공동 설계자"로 초반에 초대하면 도입 속도가 오히려 빨라집니다.'),
      mkTool('인기 유료 · 기업용 AI ROI·도입 분석 대시보드', 'Microsoft Copilot Analytics / Viva Insights', ['인기 유료 TOP', '기업 관리', 'M365'],
        '전사에 M365 Copilot을 도입했을 때 부서별 메일·회의·엑셀 활용률과 예상 절감 시간을 경영진 대시보드로 자동 리포팅해 줍니다.',
        '수십~수백 명 규모의 유료 AI 라이선스를 운영하면서 갱신 시점 ROI를 객관적으로 평가해야 할 때',
        '전체 직원에게 한 번에 유료 계정을 뿌리지 말고, 적극 활용자(챔피언) 10~20%에게 먼저 배정해 활용률을 검증하는 게 정석입니다.', 'paid'),
      mkTool('인기 유료 · 사내 AI 교육·확산 플랫폼', '기업 맞춤형 AI 실무 워크숍 / 사내 해커톤', ['인기 유료 TOP', '조직 변화관리', '실습 중심'],
        '도구만 깔아두면 90%가 안 씁니다. 실제 우리 부서 엑셀·도면·보고서로 3시간 실습 워크숍과 작은 경진대회를 열어 "나도 써보니 진짜 편하네!" 경험을 확산합니다.',
        '사내 AI 서버나 유료 계정을 도입했는데 일부만 쓰고 나머지 팀원들은 여전히 예전 방식으로 일할 때',
        '외부 강사 특강보다, 파일럿에 성공한 <strong>우리 팀 내부 실무자가 직접 15분 시연</strong>해 주는 게 확산 효과가 5배 높습니다!', 'paid')
    ],
    initialState: { freqPerWeek: 5, saveMin: 25, people: 6, hourlyWon: 45000, investMan: 600 },
    handlers: {
      setNum: function (s, wiki, k, v) {
        var n = parseInt(v, 10);
        if (!isNaN(n) && n >= 0) s[k] = n;
        wiki.renderMain();
      },
      copyPitch: function (s, wiki) {
        var r = calcRoi7_7(s);
        wiki.copyText(r.pitch, '사내 AI 파일럿 1페이지 제안서 초안이 복사되었습니다.');
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('7-7');
      var r = calcRoi7_7(s);
      var roiCol = r.roiPct >= 100 ? 'var(--green)' : (r.roiPct >= 0 ? 'var(--blue)' : 'var(--red)');
      return buildUnitPage(u, wiki, {
        headline: '사내 AI 도입은 거창한 전사 혁신이 아니라<br/>"가장 아픈 반복 업무 1개의 4주 파일럿과 숫자(ROI)"로 증명합니다.',
        sub: '좋은 아이디어가 예산 문턱에서 막히는 이유는 "얼마나 아끼는지" 숫자가 없어서입니다. 1순위 파일럿 과제를 고르는 공식과 경영진 설득용 ROI 계산·제안서 작성법을 정리합니다.',
        heroRows: [
          { k: '파일럿 1순위 과제 3조건', v: '① 주 3회 이상 고빈도 반복 ② 정형화된 입출력 ③ 초안이 틀려도 사람이 1분 검수로 막을 수 있는 낮은 위험 업무!' },
          { k: '반드시 찍어야 할 Before 기준선', v: '파일럿 시작 전 1주일간 기존 소요 시간과 오류 건수를 꼭 기록해 두어야 4주 뒤 반박 불가능한 절감 성과가 나옵니다.' },
          { k: '보안팀을 아군으로 만드는 비결', v: '제안서 1장에 <strong>데이터 3등급 보안 수칙(3-6)</strong>과 <strong>사람 최종 승인(4-8)</strong>을 먼저 담아 가면 결재 속도가 3배 빨라집니다.' }
        ],
        terms: ['로컬', '서버', '스킬', '도커'],
        diagTitle: '예산 0원 파일럿에서 정식 사내 확산까지 이어지는 4단계 로드맵',
        diagSub: '작게 시작해 숫자로 증명하고, 성공한 팀원의 실제 시연으로 자연스럽게 옆 부서로 넓혀 갑니다.',
        svgNodes: [
          { top: '고빈도 과제 1개', mono: 'Before 시간 측정', title: '1. 과제 선정 · 실측', sub: '가장 아픈 반복 업무 1종' },
          { top: '0원 4주 시범 운영', mono: '동료 3~5명 실전 투입', title: '2. 스몰 파일럿', sub: '무료·로컬 도구로 작동 증명', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '정량 성과 수치화', mono: '절감시간 · 회수개월', title: '3. ROI 리포트 작성', sub: '1페이지 경영진 보고서' },
          { top: '정식 예산 · 확산', mono: '사내 서버 · 팀 워크숍', title: '4. 부서 · 전사 확대', sub: '내부 실무자 15분 시연' }
        ],
        cmpTitle: '실패하는 AI 도입 vs 성공하는 AI 파일럿 비교',
        cmpHead: ['구분', '6개월 만에 멈추는 도입', '1개월 만에 성과 내는 파일럿'],
        cmpRows: [
          ['시작 범위', '처음부터 전사 통합 AI 플랫폼·억대 예산', '부서 내 가장 귀찮은 반복 업무 딱 1개 · 0원 시작'],
          ['성과 지표', '"업무 효율이 좋아질 것 같음" (추상적)', '"주 12.5시간 절감 · 투자 4.5개월 회수" (실측)'],
          ['확산 방식', '위에서 내려온 의무 교육 (사용률 저조)', '옆자리 동료가 편해지는 걸 보고 자발적 요청']
        ],
        qas: [
          ['Q. 아낀 시간이 현금 매출로 바로 이어지는 건 아닌데 ROI로 인정받을 수 있나요?', '<strong>충분히 인정받습니다!</strong> 실무 보고에서는 아낀 시간을 ① <strong>인건비 환산 가치</strong>로 보여주고 ② 그 확보된 시간에 <strong>"신차 설계 검토·품질 불량 예방 같은 고부가가치 업무에 재투입"</strong>한다고 연결하면 경영진 설득력이 매우 높습니다.'],
          ['Q. 파일럿을 도입했는데 팀원들이 "원래 하던 엑셀이 더 익숙해"라며 안 써요.', '새 도구에 적응하는 마찰 비용이 커서입니다. <strong>① 클릭 수를 1~2번으로 극단적으로 줄이고(더블클릭 `.bat` / 웹 링크) ② 초기 2주간 옆에서 딱 1번씩 같이 성공 체험을 시켜주면</strong> 그다음부터는 알아서 찾게 됩니다.']
        ],
        labDesc: '왼쪽에서 파일럿 대상 업무의 주당 횟수, 1회 절감 시간, 참여 인원, 예상 초기 예산(서버/구독)을 조절해 보세요. 연간 절감 시간·금액·투자 회수 기간과 1페이지 제안서 초안이 자동 계산됩니다.',
        summary: [
          '<strong>고빈도 · 정형화 · 낮은 실수 비용</strong> 업무 딱 1개를 골라 무료 도구로 4주 파일럿을 먼저 증명하세요.',
          '도입 전 <strong>Before 소요 시간</strong>을 꼭 재두고, 결과는 <strong>연간 절감 시간 · 환산 금액 · 회수 개월 수(ROI)</strong>로 보고합니다.',
          '<strong>데이터 보안 수칙 + 사람 승인(HITL)</strong>을 제안서에 먼저 넣으면 보안 심의와 예산 승인이 훨씬 매끄러워집니다.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>사내 AI 파일럿 ROI 계산기</span><span style="color:var(--blue);">ROI CALC</span></div>' +
            '<div class="lab-body">' +
              '<div><div class="field-lbl">1. 1인당 주간 반복 횟수: <strong style="color:var(--blue);">주 ' + s.freqPerWeek + '회</strong></div>' +
                '<div class="btn-row">' + [2, 5, 10, 20].map(function (n) {
                  return '<button type="button" class="opt-btn ' + (s.freqPerWeek === n ? 'active' : '') + '" onclick="wikiAct(\'7-7\',\'setNum\',\'freqPerWeek\',' + n + ')">주 ' + n + '회</button>';
                }).join('') + '</div></div>' +
              '<div><div class="field-lbl">2. 1회당 절감 시간: <strong style="color:var(--blue);">' + s.saveMin + '분</strong></div>' +
                '<div class="btn-row">' + [10, 25, 45, 60].map(function (n) {
                  return '<button type="button" class="opt-btn ' + (s.saveMin === n ? 'active' : '') + '" onclick="wikiAct(\'7-7\',\'setNum\',\'saveMin\',' + n + ')">' + n + '분</button>';
                }).join('') + '</div></div>' +
              '<div><div class="field-lbl">3. 참여 팀원 수: <strong style="color:var(--blue);">' + s.people + '명</strong></div>' +
                '<div class="btn-row">' + [1, 3, 6, 15, 30].map(function (n) {
                  return '<button type="button" class="opt-btn ' + (s.people === n ? 'active' : '') + '" onclick="wikiAct(\'7-7\',\'setNum\',\'people\',' + n + ')">' + n + '명</button>';
                }).join('') + '</div></div>' +
              '<div><div class="field-lbl">4. 초기 투자 예산 (PC/서버/구독 합계): <strong style="color:var(--amber);">' + s.investMan + '만 원</strong></div>' +
                '<div class="btn-row">' + [0, 100, 600, 2000].map(function (n) {
                  return '<button type="button" class="opt-btn ' + (s.investMan === n ? 'active' : '') + '" onclick="wikiAct(\'7-7\',\'setNum\',\'investMan\',' + n + ')">' + (n === 0 ? '0원 (무료)' : n + '만 원') + '</button>';
                }).join('') + '</div></div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>연간 ROI 분석 &amp; 1페이지 제안서</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'7-7\',\'copyPitch\')">제안서 복사</button></div>' +
            '<div class="lab-body">' +
              '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">' +
                '<div class="tip-box"><div style="font-size:11.5px;color:var(--text-3);font-weight:700;">연간 절감 시간</div><div style="font-size:20px;font-weight:700;color:var(--blue);">' + r.annualHrs.toLocaleString() + ' 시간</div></div>' +
                '<div class="tip-box"><div style="font-size:11.5px;color:var(--text-3);font-weight:700;">연간 환산 가치</div><div style="font-size:20px;font-weight:700;color:var(--green);">' + r.annualSaveMan.toLocaleString() + '만 원</div></div>' +
              '</div>' +
              '<div style="padding:12px 14px;border-radius:12px;background:var(--card-2);border-left:4px solid ' + roiCol + ';font-size:14px;font-weight:700;color:' + roiCol + ';">' +
                (s.investMan === 0 ? '초기 투자 0원 → 즉시 순이익 발생! (최고 가성비 파일럿)' : '예상 투자 회수 기간: 약 ' + r.paybackMonths + '개월 (연간 ROI ' + r.roiPct + '%)') +
              '</div>' +
              '<pre class="code-pre">' + wiki.esc(r.pitch) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });

  // ===========================================================================
  // UNIT 7-8: 나만의 AI 업무 시스템 로드맵
  // ===========================================================================
  var ROADMAP_ITEMS_7_8 = [
    { id: 'p1', phase: '1단계 · 기초 & 프롬프트', title: 'IT·AI 기초 개념 이해 + 나만의 업무 프롬프트 3개 고정 (1~2장)', next: '이번 주에 반복하는 보고서·메일 프롬프트 3개를 Gem이나 메모장에 저장해 보세요.' },
    { id: 'p2', phase: '2단계 · 개발 도구 & 파이썬', title: 'VS Code · Git 백업 + 엑셀/CSV 파이썬 자동 정리 1개 완성 (5장 · 7-1)', next: '매주 가장 귀찮은 엑셀 시트 정리 1개를 AI와 함께 pandas 코드로 만들어 보세요.' },
    { id: 'p3', phase: '3단계 · 로컬 보안 & RAG', title: '내 PC 로컬 AI(Ollama) 세팅 + 핵심 사내 문서 10개 RAG 구축 (3장 · 7-3)', next: '내 PC에 Ollama/LM Studio를 깔고 자주 보는 매뉴얼 5~10개로 로컬 RAG를 체험해 보세요.' },
    { id: 'p4', phase: '4단계 · 스킬 & MCP 에이전트', title: '우리 팀 전용 SKILL.md 2종 작성 + MCP 커넥터(읽기 전용) 연결 (4장 · 7-5)', next: '해석 에러 요약이나 설변 도면 비교용 SKILL.md 파일 1개를 작업 폴더에 저장해 보세요.' },
    { id: 'p5', phase: '5단계 · 나만의 툴 & 사내 확산', title: '단일/모듈 웹앱 배포 + 4주 파일럿 ROI로 팀 업무 시스템 정착 (6장 · 7-7)', next: '지금 완성한 이 백과사전과 업무 계산기를 동료 2명에게 공유하고 피드백을 받아보세요!' }
  ];

  function buildRoadmapSummary7_8(s) {
    var doneList = ROADMAP_ITEMS_7_8.filter(function (it) { return !!s[it.id]; });
    var todoList = ROADMAP_ITEMS_7_8.filter(function (it) { return !s[it.id]; });
    var nextStep = todoList[0] ? todoList[0] : null;
    var md =
      '# 나만의 AI 업무 시스템 마스터 로드맵 (' + doneList.length + ' / 5단계 완료)\n\n' +
      ROADMAP_ITEMS_7_8.map(function (it) {
        return '- [' + (s[it.id] ? 'x' : ' ') + '] ' + it.phase + ': ' + it.title;
      }).join('\n') +
      '\n\n## 다음 주 최우선 실행 액션 (Next Action)\n' +
      (nextStep ? '→ [' + nextStep.phase + '] ' + nextStep.next : '→ 5단계 마스터 완료! 이제 팀 내 AI 챔피언으로 동료의 첫 자동화를 15분 도와주세요!');
    return { done: doneList.length, nextStep: nextStep, md: md };
  }

  W.registerUnit('7-8', {
    analogy: {
      tag: '7-8 역할 비유 · 산발적인 도구 수집(장비병)을 끝내고, "기초 → 로컬·파이썬 → 스킬·MCP → 무인 자동화"로 이어지는 나만의 운영 체제(OS) 완성',
      text: '유튜브에서 매일 새 AI 툴이 쏟아져도 흔들리지 않는 비결은 단 하나 — 지금까지 1장부터 7장까지 배운 원리를 하나의 개인 업무 시스템으로 꿰어, 내 일에서 매주 5시간 이상을 실제로 돌려받는 로드맵을 굴리는 것입니다.'
    },
    videos: [
      { id: 'wP48xJLWuB0', title: 'AI 열심히 써도 달라지는 게 없다면, 이 3단계를 모르는 겁니다 (AI 활용 시스템)', ch: '일잘러 장피엠 · 15분' },
      { id: 'beAoDJc8Mh8', title: '실무 프롬프트에서 업무 자동화까지 — 나만의 AI 시스템 설계 올인원', ch: '미드옵의 AX,DX · 26분' }
    ],
    popups: [
      { step: '1단계 · 1~2주 차 (언어 통일)', title: '기초 원리 + 내 업무 프롬프트 3종 고정', desc: '1~2장의 웹·API·LLM·환각·RAG 원리를 바탕으로, 매일 쓰는 보고서·번역·요약 프롬프트 3개를 Gem/스킬로 고정해 즉시 체감 시간을 줄입니다.', ex: '체감 효과: 코딩 0줄로 매주 2~3시간의 문서 초안 시간을 바로 돌려받습니다.' },
      { step: '2단계 · 3~4주 차 (내 PC 도구화)', title: 'VS Code · Git + 파이썬 엑셀/로그 1개 + 로컬 AI', desc: '3장·5장의 도구로 내 PC에 안전한 로컬 AI(Ollama)와 파이썬 자동화 스크립트 1개를 완성해 "기밀 유출 없는 진짜 내 무기"를 손에 쥡니다.', ex: '전환점: 채팅창 복붙 사용자를 넘어 "내 컴퓨터가 나를 위해 일하게 만드는 제작자"로 넘어가는 순간입니다!' },
      { step: '3단계 · 2개월 차 (표준화·연결)', title: 'SKILL.md 매뉴얼화 + MCP 커넥터 + 나만의 웹 툴', desc: '4장·6장의 지식으로 내 노하우를 `SKILL.md`로 문서화하고, 필요한 폴더·드라이브·아웃룩을 최소 권한으로 연결하며, 나만의 사내 웹 툴과 백과사전을 운영합니다.', ex: '복리 효과: 내가 만든 스킬과 모듈이 쌓일수록 새 업무 자동화 시간이 10배 빨라집니다.' },
      { step: '4단계 · 3개월 차+ (팀 확산)', title: '4주 파일럿 ROI 증명 → 팀 공용 AI 허브 완성', desc: '혼자 편한 단계를 넘어, 검증된 파이썬 도구·RAG·스킬을 팀원들과 나누고 ROI 숫자로 사내 AI 서버와 표준 워크플로우를 정착시킵니다.', ex: '최종 목표: AI에 대체되는 사람이 아니라, AI 에이전트 팀을 지휘하고 검수하는 핵심 엔지니어·리더로 자리 잡습니다!' }
    ],
    tools: [
      mkTool('나만의 AI 지식 베이스 (완성!)', '지금 보고 계신 나만의 IT·AI 백과사전 (GitHub Pages)', ['평생 자산', '완전 무료', '폰·PC 어디서나'],
        '1장부터 7장까지 총 57개 단원, 27개 심화 용어, 클릭 도식과 체험실을 모듈 구조(`index.html` + `units/ch1~7.js`)로 완성해 둔 나만의 영구 레퍼런스입니다.',
        '실무 중 헷갈리는 IT·AI 개념이 나오거나, 새 자동화 도구를 동료에게 쉽게 설명해 주고 싶을 때',
        '앞으로 새로운 사내 노하우나 자주 쓰는 스킬이 생기면 내 GitHub 저장소에 나만의 챕터나 메모로 계속 키워나가세요!',
        '스마트폰 홈 화면에 "바로가기 추가"를 해두면 앱처럼 1초 만에 열어 언제든 검색할 수 있습니다.'),
      mkTool('개인 AI 스킬 · 스크립트 금고', 'GitHub Private 저장소 (`my-ai-toolkit`)', ['필수 자산', '완전 무료', '윈도우 실행 가능'],
        '내가 만든 엑셀 정리 파이썬, 아웃룩 첨부 정리, `SKILL.md` 모음, `docker-compose.yml`을 하나의 비공개 저장소에 폴더별로 모아 평생 버전 관리합니다.',
        'PC를 바꾸거나 부서를 이동해도 내가 쌓아둔 자동화 도구와 스킬을 5분 만에 새 PC에 그대로 복원하고 싶을 때',
        '폴더 예시: `skills/`, `scripts_excel/`, `scripts_outlook/`, `web_tools/` — 단, `.env` 비밀 키와 회사 대외비는 절대 제외!',
        '내가 1년 동안 쌓은 `my-ai-toolkit` 저장소는 어떤 자격증보다 강력한 실무 포트폴리오가 됩니다.'),
      mkTool('최신 AI 흐름 과부하 방지 큐레이션', '월 1회 30분 점검 루틴 (공식 블로그 · 릴리스 노트)', ['번아웃 방지', '완전 무료', '습관'],
        '매일 쏟아지는 자극적인 AI 뉴스에 휘둘려 "장비병"에 빠지지 않고, 한 달에 딱 한 번만 검증된 공식 업데이트(Anthropic·Google·OpenAI·Ollama)를 훑어 내 시스템에 필요한 것 1개만 반영합니다.',
        '매일 새 AI 도구가 나와서 따라가기 벅차고 피로감을 느낄 때',
        '"이 새 도구가 지금 내 업무 시간을 주 30분 이상 줄여주는가?" 질문에 Yes인 것만 테스트하세요.',
        '도구 20개를 얕게 아는 것보다, 검증된 핵심 5개(VS Code · Python · Git · 로컬AI · 스킬/MCP)를 깊게 쓰는 사람이 압도적으로 강합니다.'),
      mkTool('지속 확장용 오픈소스 자동화 코어', 'Ollama + Docker + n8n + Open WebUI', ['개인·팀 표준', '완전 무료', '윈도우·리눅스'],
        '특정 유료 회사에 종속되지 않고, 모델이 바뀌고 세대가 바뀌어도 새 모델 파일만 갈아끼우며 평생 굴릴 수 있는 개방형 AI 업무 인프라 4대 기둥입니다.',
        '유료 구독료 인상이나 서비스 종료에 흔들리지 않는 독립적이고 안전한 나만의 AI 시스템을 구축할 때',
        '필요한 것부터 하나씩(Ollama → 파이썬 → Docker → n8n) 3개월에 걸쳐 차근차근 연결하면 부담 없이 완성됩니다.',
        '모든 구성 요소가 오픈 표준(OpenAI API, MCP, SKILL.md, Docker)이라 언제든 새 부품으로 갈아끼울 수 있습니다.'),
      mkTool('인기 유료 · 내 업무에 딱 맞는 메인 구독 1개', 'Claude Pro / ChatGPT Plus / Gemini Pro 중 택 1', ['인기 유료 TOP', '월 구독', '선택과 집중'],
        '유료 구독을 4~5개씩 결제해 월 20만 원씩 쓰지 말고, 무료로 충분히 비교한 뒤 내 주력 업무(코딩·문서·리서치)에 가장 잘 맞는 1~2개만 집중 투자하는 것이 현명합니다.',
        '무료 한도를 넘어 매일 실무의 핵심 두뇌로 최상위 클라우드 AI를 활용하고 싶을 때',
        '3개월마다 내가 실제로 가장 많이 쓴 구독 1개만 남기고 안 쓰는 구독은 과감히 해지해 비용을 최적화하세요.', 'paid'),
      mkTool('인기 유료 · 올인원 AI 코딩 · 에이전트 환경', 'Cursor Pro / Claude Code', ['인기 유료 TOP', '월 구독', '윈도우 실행 가능'],
        '아이디어가 떠오를 때마다 1시간 안에 나만의 사내 웹 툴, 파이썬 자동화, 백과사전 확장을 직접 만들어 내는 "제작자 역량"을 극대화해 주는 최고의 투자처입니다.',
        '소비자를 넘어 내 업무에 필요한 모든 소프트웨어 도구를 직접 빚어 쓰는 AI 네이티브 실무자로 도약할 때',
        '이미 5~6장에서 익힌 Git 백업, 미니 PRD, 모듈 분리 습관과 결합하면 1인 팀 못지않은 생산성이 나옵니다.', 'paid')
    ],
    initialState: { p1: true, p2: true, p3: false, p4: false, p5: false },
    handlers: {
      toggle: function (s, wiki, k) { s[k] = !s[k]; wiki.renderMain(); },
      copyRoadmap: function (s, wiki) {
        var r = buildRoadmapSummary7_8(s);
        wiki.copyText(r.md, '나만의 AI 업무 시스템 로드맵이 클립보드에 복사되었습니다.');
      }
    },
    render: function (u, wiki) {
      var s = wiki.getLabState('7-8');
      var r = buildRoadmapSummary7_8(s);
      var pct = Math.round((r.done / ROADMAP_ITEMS_7_8.length) * 100);
      var col = pct === 100 ? 'var(--green)' : (pct >= 60 ? 'var(--blue)' : 'var(--amber)');
      return buildUnitPage(u, wiki, {
        headline: '매일 쏟아지는 새 AI 툴을 쫓아가지 마세요 —<br/>"원리 · 보안 · 나만의 5단계 업무 시스템"을 완성하면 끝입니다.',
        sub: 'CHAPTER 01부터 CHAPTER 07까지 총 57개 단원의 여정을 하나로 꿰어, 내 PC와 팀 현장에서 매주 실제로 시간을 돌려받는 나만의 AI 업무 시스템 로드맵을 완성합니다.',
        heroRows: [
          { k: '흔들리지 않는 핵심 5대 기둥', v: '① <strong>구조화 프롬프트·스킬</strong> ② <strong>파이썬 자동화</strong> ③ <strong>로컬 AI·보안</strong> ④ <strong>MCP·HITL 연결</strong> ⑤ <strong>Git·바이브 코딩</strong>' },
          { k: '유행에 안 휘둘리는 기준 1줄', v: '새 도구가 나와도 "이 툴이 내 실제 반복 업무 시간을 주 30분 이상 줄여주는가?"에 Yes인 것만 내 시스템에 편입하세요.' },
          { k: '57개 단원 완주 축하합니다!', v: '이제 단순 AI 사용자가 아니라, 원리를 이해하고 직접 도구를 설계·검수·확산할 수 있는 <strong>AI 네이티브 실무자</strong>의 뼈대가 완성되었습니다.' }
        ],
        terms: ['LLM', 'MCP', '스킬', 'Git', '도커'],
        diagTitle: '기초 이해에서 팀 확산까지 완성하는 나만의 AI 업무 시스템 4단계',
        diagSub: '단발성 채팅을 넘어, 내 PC와 부서 현장에서 매일 자동으로 굴러가는 영구 업무 OS를 구축합니다.',
        svgNodes: [
          { top: '1단계 · 1~2주', mono: '프롬프트 · Gem · 기초', title: '1. 말로 일 시키기', sub: '보고서·요약 시간 절반 단축' },
          { top: '2단계 · 3~4주', mono: 'Python · Ollama · Git', title: '2. 내 PC 무기 장착', sub: '엑셀·로그 로컬 안전 자동화', col: 'var(--amber)', soft: 'var(--amber-soft)' },
          { top: '3단계 · 2개월', mono: 'SKILL.md · MCP · 웹앱', title: '3. 표준화 · 도구 제작', sub: '우리 팀 매뉴얼 · 맞춤 툴' },
          { top: '4단계 · 3개월+', mono: '파일럿 ROI · 팀 허브', title: '4. 팀 확산 · 마스터', sub: 'AI 팀을 지휘하는 리더' }
        ],
        cmpTitle: '일회성 AI 사용자 vs 나만의 AI 시스템 보유자 비교',
        cmpHead: ['구분', '일회성 채팅 사용자', '나만의 AI 시스템 보유자'],
        cmpRows: [
          ['반복 업무', '매주 똑같은 지시를 채팅창에 다시 입력', 'SKILL.md · 파이썬 · 버튼 1번으로 3초 실행'],
          ['사내 보안', '대외비 때문에 결국 손으로 다시 작업', '로컬 AI · 마스킹 · HITL로 안전하게 완결'],
          ['노하우 축적', '대화 창 닫으면 끝 (개인 경험 휘발)', 'Git 백업 · RAG · 백과사전에 복리로 영구 축적']
        ],
        qas: [
          ['Q. 57개 단원을 다 끝냈는데, 내일 출근하자마자 딱 1가지만 실행한다면 무엇이 제일 좋을까요?', '<strong>"이번 주에 내가 가장 귀찮아했던 반복 작업 1개"</strong>를 고르세요! 엑셀 정리면 7-1, 회의록·보고서면 7-2, 에러 로그면 7-5, 아웃룩 첨부 정리면 7-6 코드를 바로 복사해 내일 30분 안에 첫 성공을 맛보는 것이 최고의 시작입니다.'],
          ['Q. 앞으로 새로운 AI 기술이 나오면 이 백과사전은 어떻게 계속 업데이트할까요?', '이미 완벽하게 분리된 모듈 구조(`index.html` + `units/ch1.js~ch7.js`)를 갖추셨습니다! 필요할 때 해당 챕터 파일에 단원이나 도구 1줄만 덧붙여 GitHub에 Push하면 폰과 PC 어디서나 평생 나만의 최신 IT·AI 백과사전으로 자라납니다.']
        ],
        labDesc: '왼쪽에서 내가 현재까지 달성한 단계를 체크해 보세요. 현재 진척도와 다음 주에 바로 실행할 최우선 액션 플랜을 정리해 주고, 마크다운 로드맵으로 복사해 개인 노트에 보관할 수 있습니다.',
        summary: [
          '<strong>도구 수집(장비병)</strong>보다 <strong>내 실제 업무 1개를 매주 30분 줄여주는 작은 파이프라인</strong>을 하나씩 연결하는 것이 진짜 실력입니다.',
          '<strong>프롬프트·스킬 + 파이썬 + 로컬 AI + MCP + Git</strong> 5대 기둥을 비공개 저장소에 모아 평생 나만의 무기庫로 키우세요.',
          '전체 7개 챕터 57개 단원 완주를 축하합니다! 이제 <strong>내일 당장 1가지 작은 자동화</strong>로 첫 ROI를 만들어 보세요.'
        ]
      },
        '<div class="lab-grid">' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>나의 5단계 AI 업무 시스템 체크</span><span style="color:' + col + ';">달성률 ' + pct + '%</span></div>' +
            '<div class="lab-body">' +
              ROADMAP_ITEMS_7_8.map(function (it) {
                return '<label class="ios-toggle-row"><span><strong>' + wiki.esc(it.phase) + '</strong><br/><span style="font-size:12px;color:var(--text-2);">' + wiki.esc(it.title) + '</span></span>' +
                  '<input type="checkbox" class="ios-switch" ' + (s[it.id] ? 'checked' : '') + ' onchange="wikiAct(\'7-8\',\'toggle\',\'' + it.id + '\')" /></label>';
              }).join('') +
            '</div>' +
          '</div>' +
          '<div class="lab-card">' +
            '<div class="lab-head"><span>맞춤 로드맵 &amp; 다음 주 실행 액션</span><button type="button" class="pill-btn primary" style="padding:4px 10px;font-size:12px;" onclick="wikiAct(\'7-8\',\'copyRoadmap\')">로드맵 복사</button></div>' +
            '<div class="lab-body">' +
              '<div style="height:10px;border-radius:99px;background:var(--card-2);overflow:hidden;"><div style="height:100%;width:' + Math.max(4, pct) + '%;background:' + col + ';border-radius:99px;transition:width 0.2s;"></div></div>' +
              '<div class="tip-box" style="border-left:3px solid ' + col + ';"><strong>다음 주 최우선 액션:</strong><br/>' +
                (r.nextStep ? wiki.esc(r.nextStep.phase + ' — ' + r.nextStep.next) : '전 5단계 마스터 완료! 이제 부서 동료의 첫 자동화를 15분 도와 팀 전체의 AI 수준을 끌어올려 보세요!') +
              '</div>' +
              '<pre class="code-pre">' + wiki.esc(r.md) + '</pre>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }
  });
})(window.WIKI);