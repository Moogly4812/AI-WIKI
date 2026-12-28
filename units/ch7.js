// ... existing code ...
(function (W) {
  'use strict';
  if (!W || typeof W.registerUnit !== 'function') return;

  // A-2 ①: tip 자리에 tier 문자열('paid'/'free'/'mix')이 들어온 경우 자동 보정
  function mkTool(cat, name, badges, desc, when, start, tip, tier) {
    if (tip === 'paid' || tip === 'free' || tip === 'mix') { tier = tip; tip = ''; }
    return { cat: cat, name: name, badges: badges, desc: desc, when: when, start: start, tip: tip, tier: tier || 'free' };
  }

  function safeReadJson(key, fb) {
// ... existing code ...
  // ===========================================================================
  // G-3 공통 연습 파일 생성 스크립트 (7-1, 7-4, 7-5, 7-8 통합 실습 공용 + A-3 test_log.csv 추가)
  // ===========================================================================
  var MAKE_PRACTICE_PY =
    '# 1회 설치: python -m pip install pandas openpyxl pillow matplotlib\n' +
    'from pathlib import Path\n' +
    'import pandas as pd\n' +
    'from PIL import Image, ImageDraw\n\n' +
    'raw = Path("raw_data"); raw.mkdir(exist_ok=True)\n\n' +
    '# 7-1 쉬운 연습: 지점별 매출 엑셀 3개 (빈칸 1건 포함)\n' +
    'rows = {\n' +
    '    "강남점": [("M-101", "아메리카노", 120, 4.6), ("M-204", "딸기라떼", 35, 4.2), ("M-309", "치즈케이크", 18, 3.1)],\n' +
    '    "홍대점": [("M-101", "아메리카노", 98, 4.4), ("M-204", "딸기라떼", None, 4.0), ("M-309", "치즈케이크", 27, 4.5)],\n' +
    '    "판교점": [("M-101", "아메리카노", 143, 4.7), ("M-204", "딸기라떼", 12, 3.9), ("M-309", "치즈케이크", 22, 4.1)],\n' +
    '}\n' +
    'for shop, data in rows.items():\n' +
    '    df = pd.DataFrame(data, columns=["메뉴코드", "메뉴명", "판매수량", "평점"])\n' +
    '    df.insert(0, "지점", shop)\n' +
    '    df.to_excel(raw / f"{shop}_매출.xlsx", index=False)\n\n' +
    '# 7-1 심화 연습: 가상 시험 기록 12줄 (기준 미달 2건, 빈칸 1건 -> test_log.csv)\n' +
    'log = pd.DataFrame({\n' +
    '    "재질": ["A재질"] * 4 + ["B재질"] * 4 + ["C재질"] * 4,\n' +
    '    "인장강도_MPa": [14.2, 13.8, 14.5, 11.6, 16.1, 15.7, None, 16.4, 12.9, 13.1, 12.6, 13.3],\n' +
    '    "경도변화": [2, 3, 1, 4, 5, 4, 3, 5, 6, 9, 5, 7],\n' +
    '})\n' +
    'log.to_csv("test_log.csv", index=False, encoding="utf-8-sig")\n\n' +
    '# 7-4 연습: 메뉴판 변경 전/후 그림 (바뀐 곳 2군데)\n' +
    'def menu(path, latte, cake):\n' +
    '    im = Image.new("RGB", (600, 360), "white")\n' +
    '    d = ImageDraw.Draw(im)\n' +
    '    d.rectangle((10, 10, 590, 350), outline="black", width=3)\n' +
    '    for y, text in ((60, "M-101  AMERICANO   4,500"), (150, f"M-204  LATTE       {latte}"), (240, f"M-309  CAKE        {cake}")):\n' +
    '        d.text((50, y), text, fill="black", font_size=30)\n' +
    '    im.save(path)\n' +
    'menu("menu_before.png", "6,500", "7,000")\n' +
    'menu("menu_after.png", "6,800", "7,000 (ICE)")\n\n' +
    '# 7-5 연습: 키오스크 로그 200줄 (오류 1곳)\n' +
    'lines = [f"2026-12-01 09:{i//60:02d}:{i%60:02d} INFO 주문 {1000+i} 결제 완료" for i in range(200)]\n' +
    'lines[140] = "2026-12-01 09:02:20 WARN 프린터 응답 지연 3.2초"\n' +
    'lines[141] = "2026-12-01 09:02:21 WARN 프린터 응답 지연 8.9초"\n' +
    'lines[142] = "2026-12-01 09:02:22 ERROR 영수증 출력 실패: 용지 없음 (code P-07)"\n' +
    'lines[143] = "2026-12-01 09:02:23 INFO 주문 1143 대기로 전환"\n' +
    'Path("kiosk.log").write_text("\\n".join(lines), encoding="utf-8")\n' +
    'print("연습 파일 준비 완료 (raw_data 3개, test_log.csv, 메뉴 이미지 2장, kiosk.log)")';

  // ===========================================================================
  // UNIT 7-1: 엑셀·CSV 데이터 파이썬 자동 정리 (A-3 + GPT #1-2, #1-3, #2 반영)
  // ===========================================================================
  var EASY_7_1_CODE =
    '# [2단계] judge.py — 먼저 1단계 make_practice.py를 실행한 같은 폴더에서 실행하세요.\n' +
    'import pandas as pd\n' +
    'from pathlib import Path\n\n' +
    'SRC, OUT = Path("raw_data"), Path("output")\n' +
    'OUT.mkdir(exist_ok=True)\n' +
    'REQUIRED = ["지점", "메뉴코드", "메뉴명", "판매수량", "평점"]\n\n' +
    'files = sorted(p for p in SRC.glob("*.xlsx") if not p.name.startswith("~$"))\n' +
    'if not files:\n' +
    '    raise SystemExit("raw_data 폴더에 .xlsx 파일이 없습니다. 먼저 make_practice.py를 실행하세요.")\n\n' +
    'frames = []\n' +
    'for p in files:\n' +
    '    df = pd.read_excel(p)\n' +
    '    missing = sorted(set(REQUIRED) - set(df.columns))\n' +
    '    if missing:\n' +
    '        raise SystemExit(f"필수 열 누락 ({p.name}): {missing}")\n' +
    '    df["원본파일"] = p.name\n' +
    '    frames.append(df)\n\n' +
    'merged = pd.concat(frames, ignore_index=True)\n' +
    'merged.to_excel(OUT / "통합.xlsx", index=False)\n\n' +
    'RULES = {"판매수량": 20, "평점": 4.0}   # 이 값보다 작으면 "기준미달"\n' +
    'cols = list(RULES.keys())\n' +
    'raw = merged[cols].astype("string").apply(lambda c: c.str.strip())\n' +
    'nums = raw.apply(pd.to_numeric, errors="coerce")\n' +
    'blank = raw.isna() | raw.eq("")\n' +
    'bad = (~blank & nums.isna()) | nums.isin([float("inf"), -float("inf")])\n\n' +
    'def judge(idx):\n' +
    '    if bad.loc[idx].any():\n' +
    '        return "형식오류(숫자 아님)"\n' +
    '    if blank.loc[idx].any():\n' +
    '        return "확인필요(빈칸)"\n' +
    '    return "기준미달" if any(nums.loc[idx, c] < lim for c, lim in RULES.items()) else "정상"\n\n' +
    'merged["판정"] = [judge(i) for i in merged.index]\n' +
    'merged.to_excel(OUT / "판정결과.xlsx", index=False)\n' +
    'print(merged["판정"].value_counts().to_string())';

  var EXCEL_RECIPES_7_1 = {
    merge: {
      label: '폴더 안 엑셀 안전 병합 (열 검증 · 임시파일 제외 · 중복 보존)',
      saved: '수작업 반복 병합 → 자동 실행 (원본 보존)',
      code:
        'from pathlib import Path\n' +
        'import pandas as pd\n\n' +
        'SRC = Path("raw_data")\n' +
        'OUT = Path("output")\n' +
        'OUT.mkdir(exist_ok=True)\n' +
        'REQUIRED = ["지점", "메뉴코드", "메뉴명", "판매수량", "평점"]  # 내 업무 열 이름으로 변경\n\n' +
        '# "~$"로 시작하는 파일은 엑셀이 열려 있을 때 생기는 임시 파일이므로 제외\n' +
        'files = sorted(p for p in SRC.glob("*.xlsx") if not p.name.startswith("~$"))\n' +
        'if not files:\n' +
        '    raise SystemExit("raw_data 폴더에 .xlsx 파일이 없습니다.")\n\n' +
        'frames = []\n' +
        'for p in files:\n' +
        '    df = pd.read_excel(p)\n' +
        '    missing = sorted(set(REQUIRED) - set(df.columns))\n' +
        '    if missing:\n' +
        '        raise SystemExit(f"필수 열 누락 ({p.name}): {missing}")\n' +
        '    df["원본파일"] = p.name\n' +
        '    frames.append(df)\n\n' +
        'merged = pd.concat(frames, ignore_index=True)\n' +
        'data_cols = [c for c in merged.columns if c != "원본파일"]\n' +
        'dup = merged[merged.duplicated(subset=data_cols, keep=False)]  # 지우지 않고 따로 분리!\n\n' +
        'merged.to_excel(OUT / "통합_시험데이터.xlsx", index=False)\n' +
        'dup_file = OUT / "중복의심_확인필요.xlsx"\n' +
        'if len(dup):\n' +
        '    dup.to_excel(dup_file, index=False)\n' +
        'elif dup_file.exists():\n' +
        '    dup_file.unlink()  # 이전 실행의 낡은 중복 파일 잔존 방지\n' +
        'print(f"병합 완료: {len(files)}개 파일 / {len(merged)}행 / 중복 의심 {len(dup)}행")',
      out: '병합 완료: 3개 파일 / 9행 / 중복 의심 0행\n(※ 중복 행이 없으면 예전 중복의심 파일이 남지 않도록 정리합니다)'
    },
    outlier: {
      label: '규격 이탈(NG) + 빈칸·문자열("미측정") 안전 판정',
      saved: '결측값·문자열 오류 방지 + test_log.csv 바로 실행',
      code:
        'from pathlib import Path\n' +
        'import pandas as pd\n\n' +
        'OUT = Path("output")\n' +
        'OUT.mkdir(exist_ok=True)\n' +
        'df = pd.read_csv("test_log.csv", encoding="utf-8-sig")\n\n' +
        'cols = ["인장강도_MPa", "경도변화"]\n' +
        'missing = sorted(set(cols) - set(df.columns))\n' +
        'if missing:\n' +
        '    raise SystemExit(f"필수 열 누락 (test_log.csv): {missing}")\n\n' +
        '# ★ 원본은 보존하고, 빈칸(NaN)과 숫자 아닌 문자열("미측정" 등)을 분리 판정!\n' +
        'raw = df[cols].astype("string").apply(lambda c: c.str.strip())\n' +
        'nums = raw.apply(pd.to_numeric, errors="coerce")\n' +
        'blank = raw.isna() | raw.eq("")\n' +
        'bad = (~blank & nums.isna()) | nums.isin([float("inf"), -float("inf")])\n\n' +
        'def judge(idx):\n' +
        '    if bad.loc[idx].any():\n' +
        '        return "형식오류(숫자 아님)"\n' +
        '    if blank.loc[idx].any():\n' +
        '        return "확인필요(측정값 없음)"\n' +
        '    if nums.loc[idx, "인장강도_MPa"] < 12.0 or abs(nums.loc[idx, "경도변화"]) > 8:\n' +
        '        return "NG"\n' +
        '    return "PASS"\n\n' +
        'df["판정"] = [judge(i) for i in df.index]\n' +
        'ng_only = df[df["판정"] != "PASS"]\n' +
        'ng_only.to_excel(OUT / "NG_및_확인필요_목록.xlsx", index=False)\n' +
        'print(df["판정"].value_counts().to_string())',
      out: 'PASS                  9\nNG                    2\n확인필요(측정값 없음)    1\n(make_practice.py가 만든 test_log.csv 12줄 실측 출력)'
    },
    chart: {
      label: '재질별 평균·표준편차 표 + 자동 그래프 (matplotlib)',
      saved: 'test_log.csv 그대로 이어서 200 DPI 차트 생성',
      code:
        '# 사전 설치: python -m pip install matplotlib\n' +
        'from pathlib import Path\n' +
        'import pandas as pd\n' +
        'import matplotlib.pyplot as plt\n\n' +
        'OUT = Path("output")\n' +
        'OUT.mkdir(exist_ok=True)\n' +
        'plt.rcParams["font.family"] = "Malgun Gothic"   # 윈도우 한글 깨짐 방지\n' +
        'plt.rcParams["axes.unicode_minus"] = False\n\n' +
        'df = pd.read_csv("test_log.csv", encoding="utf-8-sig")\n' +
        'df["인장강도_MPa"] = pd.to_numeric(df["인장강도_MPa"], errors="coerce")  # 빈칸·문자열은 평균에서 제외\n' +
        'summary = df.groupby("재질")["인장강도_MPa"].agg(["count", "mean", "std"]).round(2)\n' +
        'summary.to_excel(OUT / "재질별_요약표.xlsx")\n' +
        'print(summary)\n\n' +
        'summary["mean"].plot(kind="bar", yerr=summary["std"], capsize=4, color="#0A84FF")\n' +
        'plt.title("재질별 평균 인장강도 (MPa) — 유효 시편 수 기준")\n' +
        'plt.ylabel("MPa")\n' +
        'plt.tight_layout()\n' +
        'plt.savefig(OUT / "인장강도_비교그래프.png", dpi=200)',
      out: '재질별 유효 개수(count: A=4, B=3, C=4)·평균·표준편차 표와\noutput/인장강도_비교그래프.png (200 DPI) 생성 완료!'
    }
  };

  W.registerUnit('7-1', {
    analogy: {
      tag: '7-1 역할 비유 · 매주 똑같은 엑셀 복사·필터·차트 작업을 손으로 하지 않고 대신해 주는 "전용 파이썬 로봇 팔"',
      text: '엑셀은 눈으로 수정하기 좋지만 파일 여러 개 합치기·빈칸/문자열 점검·매주 반복 NG 판정은 수작업 실수가 잦습니다. 승인된 가상 열 이름과 예시값으로 파이썬 코드를 받아 검토한 뒤 복사본 폴더에서 실행하면 안전하고 일관되게 처리됩니다.'
    },
// ... existing code ...
      return buildUnitPage(u, wiki, {
        showSystemOverview: true,
        headline: '숫자 계산은 AI가 아니라 파이썬 코드에 맡기세요 —<br/>"필수 열 확인 · 빈칸/문자열 분리 · 중복 보존"이 실무 정석입니다.',
        sub: '7장의 첫 번째 권장 실습입니다. 가상 열 이름과 예시값으로 코드를 받아 검토한 뒤 내 PC에서 실행하며, 여기서 만든 파이썬 환경을 7-4·7-5·7-6·7-8에서 그대로 이어 씁니다.',
        heroRows: [
          { k: '가장 안전한 코드 요청 방식 (기밀 주의)', v: '실제 파일이나 고객명·개발 코드가 든 열 이름을 AI에 넣지 말고, <strong>승인된 가상 열 이름과 예시값만 사용</strong>하세요. 받은 코드는 <strong>외부 통신과 파일 변경 범위를 확인한 뒤 복사본에서 시험</strong>합니다.' },
          { k: '현장 코드 4대 필수 방어선', v: '① `output` 폴더 자동 생성 ② 열린 엑셀 임시파일(`~$`) 제외 ③ <strong>파일별 필수 열 누락 검사</strong> ④ <strong>빈칸(`NaN`)과 문자열(`미측정`)을 분리 판정</strong>!' },
          { k: '중복 데이터 & 검산 철칙', v: '시험 데이터는 같은 값이 정상 측정일 수 있어 `drop_duplicates()`로 자동 삭제하지 말고 별도 파일로 분리하세요. 계산은 코드가 일관되지만 논리가 틀릴 수 있으니 <strong>정답 3건으로 검산</strong>하세요.' }
        ],
// ... existing code ...
        labDesc: '아래 순서를 그대로 따라 하세요: ① 빈 연습 폴더 열기 → ② 패키지 설치 → ③ [1단계 make_practice.py] 먼저 실행 → ④ [2단계 judge.py] 실행 → ⑤ 정답 대조!',
        practice: {
          prep: '1) VS Code에서 빈 연습 폴더를 열고 가상환경(5-3) 활성화<br/>2) 터미널에 <code>python -m pip install pandas openpyxl pillow matplotlib</code> 설치<br/>3) 아래 <strong>[1단계 make_practice.py]</strong>를 먼저 복사·실행해 <code>raw_data/</code> 엑셀 3개, <code>test_log.csv</code>, 메뉴 이미지 2장, <code>kiosk.log</code>를 생성하세요.',
          easyDesc: '강남점·홍대점·판교점 매출 엑셀 3개(빈칸 1건 포함)를 합치고, 필수 열과 숫자 형식을 검증한 뒤 판매수량 20개 미만 또는 평점 4.0 미만 행을 표시합니다.',
          easyTitle: '② 쉬운 연습 코드 (judge.py — 1단계 make_practice.py 실행 후 돌리기)',
          easyCode: EASY_7_1_CODE,
          expected: '<code>정상 6</code>, <code>기준미달 2</code> (강남점 치즈케이크 · 판교점 딸기라떼), <code>확인필요(빈칸) 1</code> (홍대점 딸기라떼)이 출력되고 <code>output/판정결과.xlsx</code>가 생성됩니다. (열려 있으면 닫고 실행!)',
          workApply: '아래 ③ 심화 레시피의 <code>test_log.csv</code>(12줄)로 규격 판정과 재질별 그래프까지 바로 실행해 볼 수 있습니다. 내 실제 업무에 쓸 때는 <strong>가상 복사본 폴더에서 먼저 시험</strong>한 뒤 열 이름과 기준값만 바꾸세요.',
          glossary: '경도변화(Shore A) = 열노화 전후 고무 딱딱함 변화량 · NaN = 빈칸(측정값 누락)',
          doneCriteria: '엑셀 여러 개가 한 파일로 합쳐지고 기준 미달·빈칸 행에 표시가 붙었으며, 행 수를 직접 세어 원본과 맞춰 봤다.'
        },
        summary: [
          '엑셀 병합 코드는 반드시 <strong>필수 열 검사 · `~$` 임시파일 제외 · 중복 행 별도 분리(삭제 금지)</strong>를 넣고, <strong>승인된 가상 열 이름</strong>으로 코드를 요청해 복사본에서 시험하세요.',
          'NG 판정 시 <strong>빈칸(`NaN`)과 숫자 아닌 문자열(`미측정`)을 분리</strong>해야 오류가 나거나 PASS로 잘못 통과하는 품질 사고를 막습니다.',
          '계산은 파이썬이 일관되게 처리하지만 <strong>코드 논리가 틀리면 결과도 틀리므로 반드시 정답 3건으로 검산</strong>하세요.'
        ],
        refs: [
          { name: 'pandas 공식 문서 (결측값 처리)', url: 'https://pandas.pydata.org/docs/user_guide/missing_data.html' },
          { name: 'openpyxl 공식 문서', url: 'https://openpyxl.readthedocs.io/' }
        ]
      },
        '<div style="margin-bottom:18px;" class="tip-box" style="border-left:3px solid var(--blue);">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px;">' +
            '<strong>[1단계 · 가장 먼저 실행] 공용 연습 파일 생성기 (`make_practice.py` — 7-1·7-4·7-5·7-8 공통)</strong>' +
            '<button type="button" class="pill-btn primary" style="padding:4px 11px;font-size:12px;" onclick="wikiAct(\'7-1\',\'copySetup\')">① make_practice.py 복사</button>' +
          '</div>' +
          '<pre class="code-pre" style="max-height:220px;">' + wiki.esc(MAKE_PRACTICE_PY) + '</pre>' +
        '</div>' +
// ... existing code ...
      mkTool('사내 Teams 기본 전사', 'Microsoft Teams 회의 전사 (M365)', ['회사 M365 요금제 필요', '윈도우 실행 가능'],
        '회사 보안 경계 안에서 화상 회의 발언을 타임스탬프·화자별로 기록합니다. (시작 시 자동 알림 표시 · 회사 M365 라이선스 조건 확인)',
        '회사에서 공식 승인된 Teams 화상 회의를 정리할 때',
        '전사 텍스트를 내려받아 우리 팀 표준 보고서 프롬프트로 결정사항·할 일 표를 정리하세요.',
        '회사 보안 규정상 Teams 외부 AI 복사 가능 여부를 먼저 확인하세요.', 'mix'),
      mkTool('인기 유료 · 사내 M365 통합 요약', 'Microsoft 365 Copilot / Notion AI', ['인기 유료 TOP', '월 구독', '외부·기업 클라우드'],
// ... existing code ...
      mkTool('사내 웹 포털 + 지식창고', 'Open WebUI (Knowledge + Docling)', ['무료(자체 라이선스)', '도커'],
        '채팅 화면과 `#문서묶음` RAG 검색을 한 포털에서 제공합니다. 자체 라이선스(상표 표시 제거 제한 · 50명 미만 예외) 조건을 확인하세요.',
        '팀원들이 브라우저에서 일반 사내 AI 채팅과 기술 매뉴얼 검색을 함께 쓸 때',
        '관리자 문서 설정에서 Docling 추출기를 연결하고 파일 교체 시 재색인 절차를 정해 두세요.',
        '로컬 PC·사내 서버에 띄울 때는 방화벽으로 사내망 IP만 허용하세요.', 'free'),
      mkTool('RAG 실측 평가 도구', '정답지 엑셀 표 / RAGAS (오픈소스)', ['품질 검증', '완전 무료', '윈도우 실행 가능'],
        '가상 예상 점수가 아니라, 내가 정답을 아는 질문 5~20개를 실제로 물어보고 정답·출처 일치율을 객관적으로 측정합니다.',
        '청킹 크기나 파서를 바꿨을 때 실제로 RAG 정확도가 올랐는지 실측 검증할 때',
        '처음에는 엑셀에 [질문 | 정답 문서·쪽수 | 실제 AI 답변 | 통과(O/X)] 4열만 만들어 직접 채점하세요.',
        '문서에 없는 질문 2~3개를 꼭 섞어 환각 거절 여부까지 함께 채점하세요.'),
      mkTool('인기 유료 · 기업 전사 통합 RAG', 'Glean / Azure AI Search (※ 구 Amazon Q Business 신규 가입 종료)', ['인기 유료 TOP', '기업 보안', '외부·전용 클라우드'],
        '사내 SharePoint·파일서버·위키의 사원별 열람 권한(ACL)을 유지하면서 대규모 RAG 검색을 제공하는 관리형 서비스입니다. (※ Amazon Q Business는 2026-07 말부터 신규 가입 불가, AWS는 Amazon Quick 등으로 안내)',
        '부서 파일럿 이후 전사 규모로 확장하며 권한 연동과 운영 위탁이 필요할 때',
        '도입 전 기존 사내 문서 저작권·보안 등급·운영비(TCO)를 보안팀과 함께 검토하세요.', 'paid')
    ],
// ... existing code ...
      mkTool('원본 CAD 도면 1순위 비교', 'AutoCAD `COMPARE` / SolidWorks DrawCompare', ['AutoCAD 보유 시 추가 비용 없음', '윈도우 실행 가능'],
        '원본 DWG/DXF 파일이 있다면 이미지 변환 없이 벡터 선·문자 기준으로 비교해 스캔 기울기나 해상도 왜곡이 없습니다. (기존 상용 CAD 라이선스 보유 전제)',
        '스캔 PDF가 아닌 원본 CAD 도면 파일 2개의 변경점을 가장 정밀하게 비교할 때',
        'AutoCAD 명령창에 `COMPARE`를 입력해 두 도면을 겹치고 변경 구름마크(Revision Cloud)를 확인하세요.',
        'BOM 엑셀 표 비교는 이미지가 아니라 7-1 파이썬(`pandas`)으로 비교하는 것이 훨씬 정확합니다.', 'mix'),
      mkTool('오프라인 이미지 차이 보조 스크립트', 'Python (`Pillow` / `PyMuPDF` + `OpenCV`)', ['보조 비교', '오픈소스 무료', '윈도우 실행 가능'],
// ... existing code ...
  // ===========================================================================
  // UNIT 7-6: 아웃룩 메일·첨부파일 분류 자동화 (GPT #1-1 EntryID+순번 이력/중복방지, B-1 Power Automate 요금제)
  // ===========================================================================
  var EASY_7_6_GUIDE =
    '# 7-6 쉬운 연습 순서 (테스트 메일 3통으로 덮어쓰기·재실행 안전 검증)\n' +
    '1) 내 메일 주소로 제목에 "[연습]"을 넣고 같은 이름 파일(예: sample.pdf)을 첨부해 3통 보낸다.\n' +
    '2) 아래 코드에서 "[설변]"을 "[연습]"으로, base_dir을 D:\\Test_Attachments로 바꿔 1회 실행한다.\n' +
    '3) 날짜\\보낸사람 폴더에 3개 파일이 서로 덮어쓰이지 않고 모두 저장되었는지 확인한다.\n' +
    '4) 같은 코드를 한 번 더 실행해 기존 파일 수와 내용이 그대로 유지(재실행 건너뜀)되는지 확인한다.\n' +
    '※ 주의: 회사 PC에서 실행 전 반드시 회사 보안 규정과 IT 부서 승인, 클래식 Outlook 여부를 먼저 확인하세요!';

  var OUTLOOK_RECIPES_7_6 = {
    attach: {
      label: '첨부파일 안전 저장 (고유 ID·순번 이력 · 재실행 건너뜀 · 덮어쓰기 방지)',
      method: '클래식 Outlook 전용 Python (`pywin32`) — ※ 실행 전 회사 보안 규정·IT 승인 확인',
      code:
        'import hashlib, json, os, re, win32com.client\n' +
        'from pathlib import Path\n\n' +
        'outlook = win32com.client.Dispatch("Outlook.Application").GetNamespace("MAPI")\n' +
        'items = outlook.GetDefaultFolder(6).Items      # 6 = 받은 편지함\n' +
        'items.Sort("[ReceivedTime]", True)             # ★ 필수: 수신일 기준 최신순 정렬!\n' +
        'base_dir = Path(r"D:\\Work_Attachments")\n' +
        'base_dir.mkdir(parents=True, exist_ok=True)\n' +
        'history_path = base_dir / "processed_attachments.json"\n' +
        'done = set(json.loads(history_path.read_text(encoding="utf-8"))) if history_path.exists() else set()\n\n' +
        'def safe(name):\n' +
        '    return re.sub(r\'[\\\\/:*?"<>|]\', "_", name or "unknown").strip()\n\n' +
        'def unique_path(folder, fname):\n' +
        '    p = folder / fname\n' +
        '    stem, suf, n = p.stem, p.suffix, 2\n' +
        '    while p.exists():                          # ★ 기존 파일 절대 덮어쓰기 금지!\n' +
        '        p = folder / f"{stem}_{n}{suf}"\n' +
        '        n += 1\n' +
        '    return p\n\n' +
        'checked, saved, skipped = 0, 0, 0\n' +
        'for msg in items:\n' +
        '    if checked >= 50:\n' +
        '        break\n' +
        '    if msg.Class != 43:                        # ★ 43 = 일반 메일 (회의 요청 등 제외)\n' +
        '        continue\n' +
        '    checked += 1\n' +
        '    if msg.Attachments.Count == 0 or "[설변]" not in (msg.Subject or ""):\n' +
        '        continue\n' +
        '    save_dir = base_dir / msg.ReceivedTime.strftime("%Y-%m-%d") / safe(msg.SenderName)\n' +
        '    save_dir.mkdir(parents=True, exist_ok=True)\n' +
        '    msg_tag = hashlib.sha1((msg.EntryID or "").encode("utf-8")).hexdigest()[:8]\n' +
        '    stamp = msg.ReceivedTime.strftime("%H%M%S")\n' +
        '    for idx, att in enumerate(msg.Attachments, 1):\n' +
        '        if not att.FileName.lower().endswith((".pdf", ".xlsx", ".dwg")):\n' +
        '            continue\n' +
        '        key = f"{msg.EntryID}#{idx}"           # ★ 메일 고유 ID + 첨부 순번으로 처리 이력 관리\n' +
        '        if key in done:\n' +
        '            skipped += 1\n' +
        '            continue\n' +
        '        target = unique_path(save_dir, f"{stamp}_{msg_tag}_{idx}_{safe(att.FileName)}")\n' +
        '        att.SaveAsFile(str(target))\n' +
        '        done.add(key)\n' +
        '        saved += 1\n\n' +
        'history_path.write_text(json.dumps(sorted(done), ensure_ascii=False, indent=2), encoding="utf-8")\n' +
        'print(f"완료: 새로 저장 {saved}건 / 이미 처리해 건너뜀 {skipped}건")',
      safety: '메일 고유 ID(`EntryID`) + 첨부 순번 이력(`processed_attachments.json`)으로 재실행 중복을 건너뛰고, 같은 초·같은 파일명이 와도 `unique_path()`로 덮어쓰기를 원천 차단합니다.'
    },
// ... existing code ...
      { step: '03 · 덮어쓰기 방지 & 재실행 이력', title: '`EntryID` + 첨부 순번 이력 · 기존 파일 보호', desc: '시분초(`HHMMSS`)만 붙이면 같은 발신자가 같은 초에 같은 파일명을 보내거나 스크립트를 두 번 실행할 때 충돌합니다. <strong>메일 고유 ID(`EntryID`)와 첨부 순번을 이력 파일로 기록</strong>해 재실행은 건너뛰고 새 첨부는 겹치지 않는 경로에 저장해야 합니다.', ex: '보안 설정: 외부 메일 프롬프트 인젝션에 대비해 자동 발송 금지 + Ollama `OLLAMA_NO_CLOUD=1`을 함께 적용하세요.' },
// ... existing code ...
      mkTool('사내 M365 공식 노코드 자동화', 'Microsoft Power Automate (클라우드 · 데스크톱)', ['회사 M365 요금제 필요', '새 Outlook 지원', '윈도우 실행 가능'],
        '새 Outlook(New)과 M365를 공식 지원하며, IT 보안팀 승인을 받아 첨부파일 폴더 저장과 분류를 코딩 없이 구성할 수 있습니다. (클라우드 커넥터는 회사 M365 요금제 필요)',
        '새 Outlook을 쓰거나 회사 공식 승인 도구로 메일 첨부파일 정리를 자동화할 때',
        'Power Automate 템플릿에서 "Outlook 첨부파일 저장"을 골라 테스트 제목 필터(`[연습]`)로 먼저 검증하세요.',
        '자동 발송 액션 대신 "임시보관함 저장"이나 "내게 알림"으로만 구성해 안전을 확보하세요.', 'mix'),
      mkTool('클래식 Outlook 로컬 자동화', 'Python `pywin32` (win32com) + 로컬 Ollama', ['클래식 Outlook 전용', '오픈소스 무료', '윈도우 실행 가능'],
// ... existing code ...
      mkTool('인기 유료 · 기업용 AI 활용 대시보드', 'Microsoft Copilot Analytics', ['인기 유료 TOP', '기업 관리', 'M365'],
        'M365 Copilot 도입 조직에서 부서별 활용률과 추세를 집계해 라이선스 갱신 판단을 돕습니다.',
        '다수 유료 계정을 운영하는 조직에서 활용도를 점검할 때',
        '초기에는 적극 활용자 소수에게 먼저 배정해 효과를 검증한 뒤 확대하는 편이 합리적입니다.', 'paid')
    ],
// ... existing code ...
        summary: [
          '파일럿은 <strong>고빈도 · 정형화 · 낮은 실수 비용</strong> 업무 1개를 골라 회사 보안 규정·IT 승인 범위 안에서 4주간 검증합니다.',
          'ROI 계산에는 <strong>인건비 가정치(45,000원 등 명시) · 사람 검수 시간 · 초기 개발비 · 연간 유지보수비</strong>를 정직하게 반영하세요.',
          '초기 투자금이 0원일 때는 억지 % 대신 <strong>"계산 불가 (초기 투자 0원)"</strong>과 연간 순절감 시간을 제시하고, 확산 시에는 <strong>파일럿 성공 실무자의 15분 내부 시연</strong>이 외부 특강보다 효과적입니다.'
        ],
// ... existing code ...
  var RUN_BAT_7_8 = '@echo off\ncd /d "%~dp0"\nset PYTHONUTF8=1\n".venv\\Scripts\\python.exe" run_all.py >> run_log.txt 2>&1\necho 완료되었습니다. 결과는 output\\업무보고_초안.md와 run_log.txt를 확인하세요.\npause';

  var ROADMAP_ITEMS_7_8 = [
// ... existing code ...
        qas: [
          ['Q. 로컬 AI(Ollama)를 아직 안 깔았는데 통합 실습(`run_all.py`)을 돌려볼 수 있나요?', '<strong>네!</strong> 코드 상단의 <code>MODEL = ""</code>을 비워 둔 그대로 실행하면 AI 없이도 엑셀 판정(9행), 그림 차이(6칸), 로그 오류(3줄)가 담긴 <code>output/업무보고_초안.md</code>가 끝까지 정상 생성됩니다. 나중에 3-5에서 받은 로컬 모델명(`cloud` 제외)만 채우면 3줄 요약이 자동 추가됩니다!'],
          ['Q. 매번 직접 실행하지 않고 매주 금요일에 자동 실행할 수 있나요?', '같은 폴더에 아래 <strong><code>실행.bat</code></strong>(로그 기록 포함)을 저장한 뒤, <strong>4-6 업무 자동화</strong>의 윈도우 기본 <strong>작업 스케줄러</strong>에 등록하면 새 도구 설치 없이 매주 정해진 시간에 자동 실행됩니다! (실행 기록은 <code>run_log.txt</code>에 남습니다)']
        ],
// ... existing code ...