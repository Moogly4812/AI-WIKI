// ... existing code ...
(function (W) {
  'use strict';
  if (!W || typeof W.registerUnit !== 'function') return;

  // A-2 ①: tip 자리에 tier 문자열('paid'/'free'/'mix')이 들어온 경우 자동 보정
  function mkTool(cat, name, badges, desc, when, start, tip, tier) {
    if (tip === 'paid' || tip === 'free' || tip === 'mix') { tier = tip; tip = ''; }
    return { cat: cat, name: name, badges: badges, desc: desc, when: when, start: start, tip: tip, tier: tier || 'free' };
  }

  function svgFlow4(uid, nodes) {
// ... existing code ...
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
        '모델 학습 제외(Opt-out)를 켜도 서비스 운영·보안을 위한 임시 데이터 보존 정책(Retention)이 존재할 수 있음을 기억하세요.'),
// ... existing code ...
        qas: [
          ['Q. 로컬 AI를 깔면 보안이 자동으로 완벽하게 보장되나요?', '<strong>아닙니다!</strong> 로컬 AI는 "외부 AI 회사 서버로 데이터가 넘어가는 위험"을 없애줄 뿐입니다. 공용 PC 접근 권한, 악성코드, 백업 유출, 그리고 <strong>Ollama의 `cloud` 모델 오사용</strong> 같은 위험은 별도로 통제해야 합니다.'],
          ['Q. 클라우드 설정에서 "모델 학습 제외"를 켜면 서버에 내 자료가 전혀 안 남나요?', '<strong>서로 다른 개념입니다!</strong> ① <strong>학습 제외(Opt-out)</strong>는 재학습만 안 한다는 뜻이고, ② <strong>데이터 보존(Retention)</strong> 정책에 따라 오남용 감시용으로 일정 기간(예: 30일) 서버 로그에 남을 수 있습니다. 로그까지 남기지 않으려면 ③ <strong>ZDR(Zero Data Retention)</strong> 계약이 별도로 필요합니다.']
        ],
// ... existing code ...
      mkTool('로컬 추론 핵심 엔진', 'llama.cpp', ['핵심 엔진', '오픈소스 무료', '윈도우 실행 가능'],
        'Ollama와 LM Studio 등 많은 로컬 AI 앱의 내부에서 돌아가는 대표 C++ 추론 엔진입니다. NVIDIA CUDA, AMD ROCm/Vulkan, Apple Metal, CPU 실행을 폭넓게 지원합니다.',
        'VRAM 여유가 빠듯할 때 Flash Attention이나 KV 캐시 양자화 같은 고급 메모리 절약 옵션을 이해하고 싶을 때',
        '일반 사용자는 Ollama나 LM Studio를 쓰면 모델과 환경에 따라 `llama.cpp` 또는 Apple Silicon용 `MLX` 엔진이 자동으로 선택·실행됩니다.',
        'KV 캐시 양자화를 켜면 긴 문서를 넣을 때 VRAM 증가 폭을 줄이는 데 도움이 됩니다.'),
// ... existing code ...
        cmpTitle: 'VRAM 체급별 권장 로컬 모델 크기 (Q4_K_M · 기본 컨텍스트 대략값)',
        cmpHead: ['내 PC VRAM', '적재 가능한 모델 체급', '참고 사항 (3-4 · 아래 계산기와 동일 대략값)'],
        cmpRows: [
          ['8 GB', '8B급 (가중치 약 5.0 GB)', '총 약 6.8 GB 필요(대략값) · 요약·번역·가벼운 로컬 RAG 적합'],
          ['12 ~ 16 GB', '14B급 (가중치 약 8.7 GB)', '총 약 11.0 GB 필요(대략값) · 한국어 문서 요약·코드 보조 균형'],
          ['24 ~ 32 GB', '32B급 (가중치 약 19.8 GB)', '총 약 22.8 GB 필요(대략값) · 고난도 추론·로컬 VLM 활용'],
          ['48 GB (64GB+ 권장)', '70B급 (가중치 약 43.4 GB)', '총 약 47.6 GB 필요(대략값) · 48GB는 짧은 컨텍스트 한정, 장문은 64GB+ 권장']
        ],
// ... existing code ...
      { step: '컨텍스트 길이 (공식 기준)', title: 'VRAM별 자동 기본값 & 조절 방법', desc: 'Ollama 공식 문서(2026-12) 기준 기본 컨텍스트는 VRAM <strong>24GiB 미만 4k</strong>, <strong>24GiB 이상 48GiB 미만 32k</strong>, <strong>48GiB 이상 256k</strong>입니다. 실제 적용값은 앱 설정에서 확인하고 슬라이더나 환경변수 `OLLAMA_CONTEXT_LENGTH`로 조절하세요.', ex: '저장 경로 팁: 모델 파일이 크므로 C 드라이브가 좁다면 `OLLAMA_MODELS` 환경변수로 D 드라이브에 저장하세요.' },
// ... existing code ...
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
      mkTool('인기 유료 · 기업 중앙 관리 배포', 'LM Studio Enterprise / Ollama 기업 지원', ['인기 유료 TOP', '기업 배포', '사내 통제'],
        '사내 임직원 PC에 승인된 모델만 중앙 배포하고 외부 클라우드 연결 차단·감사 로그·업데이트를 관리하는 기업용 플랜입니다.',
        '개인 테스트를 넘어 다수 임직원 PC에 사내 보안 규정에 맞춰 로컬 AI를 일괄 보급할 때',
        '먼저 개인·소팀 파일럿으로 효용을 검증한 뒤 전사 배포 시 기업용 라이선스 조건을 확인하세요.', 'paid')
    ],
// ... existing code ...
          { k: '보안 필수: Ollama 클라우드 끄기', v: 'Ollama에는 외부 서버에서 도는 <code>cloud</code> 모델이 있습니다. 기밀 자료를 다룰 PC에서는 설정에서 Cloud를 끄거나 <strong><code>OLLAMA_NO_CLOUD=1</code></strong>을 설정하고 `cloud` 모델을 쓰지 마세요. (단, 이 설정은 다른 앱의 외부 통신까지 막지는 않으므로 방화벽 점검을 병행하세요.)' },
          { k: 'Ollama 기본 컨텍스트 (2026-12 공식)', v: 'VRAM <strong>24GiB 미만 4k</strong>, <strong>24GiB 이상 48GiB 미만 32k</strong>, <strong>48GiB 이상 256k</strong>가 기본입니다. 실제 값은 앱 설정에서 확인하고 슬라이더나 <code>OLLAMA_CONTEXT_LENGTH</code>로 조절합니다.' }
        ],
// ... existing code ...
        summary: [
          '<strong>LM Studio</strong>는 마우스 클릭 첫 체험(업무용 무료), <strong>Ollama</strong>는 파이썬·자동화·7장 통합 실습 엔진, <strong>Open WebUI·vLLM</strong>은 팀 공용 사내 서버(3-8)로 이어집니다.',
          '기밀 PC에서는 <strong>`OLLAMA_NO_CLOUD=1`</strong>을 설정하고 `cloud` 모델을 쓰지 마세요. 또한 오프라인 응답과 "네트워크 통신 0건"은 별개이므로 보안 검증 시 방화벽 기록을 함께 확인하세요.',
          '기본 컨텍스트는 VRAM별(<strong>24 미만 4k / 24 이상 48 미만 32k / 48 이상 256k</strong>)로 다르며, <strong>Continue(2026-06 종료) · ChatRTX(2026-01 종료)</strong> 같은 구도구는 새로 설치하지 마세요.'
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
        '</div>' +
        '<div class="card-panel" style="margin-top:24px;padding:18px 20px;border:1px solid var(--border);border-radius:18px;background:var(--card);">' +
          '<div class="eyebrow" style="margin-bottom:6px;">TOOL SELECTION GUIDE · 로컬 AI 도구 한눈에 고르기</div>' +
          '<h3 style="font-size:18px;font-weight:700;margin-bottom:8px;">왜 Ollama·LM Studio부터 배우나요? (개인용 vs 사내용 전체 비교)</h3>' +
          '<p style="font-size:13.8px;color:var(--text-2);line-height:1.6;margin-bottom:14px;">' +
            '<strong>LM Studio</strong>는 클릭만으로 모델을 내려받고 대화할 수 있어 첫 체험에 가장 쉽고(회사 업무용도 무료), <strong>Ollama</strong>는 파이썬·n8n·Open WebUI와 연결하기 쉬워 7장 자동화의 표준 엔진으로 알맞습니다. 많은 로컬 AI 앱이 속으로는 같은 추론 엔진(<code>llama.cpp</code> 또는 Mac <code>MLX</code>)을 쓰므로 하나를 익히면 다른 도구로 옮겨 가기 쉽습니다. (※ <strong>로컬은 연산 위치</strong>이고, <strong>개인용·사내용은 운영 방식</strong>입니다 — 회사 지급 PC 1대도 사내 보안 정책 관리 대상!)' +
          '</p>' +
          '<div class="tip-box" style="margin-bottom:14px;border-left:3px solid var(--blue);">' +
            '<strong>4단계 고르는 순서:</strong> ① 내 PC에서 혼자 써 볼 것인가 → <strong>LM Studio</strong> · ② 파이썬으로 반복 자동화(7장)할 것인가 → <strong>Ollama</strong> · ③ 팀원 몇 명이 함께 쓸 것인가 → <strong>Ollama + Open WebUI</strong> · ④ 열 명 이상이 동시에 쓸 것인가 → <strong>vLLM + Open WebUI</strong> (전산팀 협업 · 3-8 상세)' +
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
                '</tbody>' +
              '</table>' +
            '</div>' +
          '</details>' +
          '<details style="margin-bottom:12px;">' +
            '<summary style="cursor:pointer;font-weight:700;font-size:14.2px;color:var(--text-1);padding:6px 0;">② 사내용 도구 비교 (여러 명이 함께 사용 · 3-8 연결 · 클릭해 펼치기)</summary>' +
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
// ... existing code ...
    tools: [
      mkTool('사내 AI 웹 포털 UI 1위', 'Open WebUI (Docker)', ['사내 구축 1순위', '무료(자체 라이선스)', '윈도우·리눅스'],
        '친숙한 채팅 UI, 관리자 가입 승인, 부서별 Knowledge(RAG) 공유, 모델별 권한 관리를 제공하는 사내 AI 포털 대표 프론트엔드입니다. (※ 상표 표시 제거에 제한이 있는 자체 라이선스 · 50명 미만 예외)',
        '사내 GPU 서버 1대에 부서원 모두가 브라우저로 접속해 쓰는 사내 AI 포털을 구축할 때',
        'Docker Compose 파일로 Open WebUI + Ollama/vLLM을 함께 띄우고 사내 IP 방화벽으로 보호하세요.',
        '관리자 패널에서 "신규 가입 시 관리자 승인 필수"를 켜두어 인가된 부서원만 사용하게 통제하세요.'),
// ... existing code ...
        heroRows: [
          { k: '로컬(연산 위치) vs 사내용(운영 방식)', v: '회사 지급 PC 1대도 사내 운영 대상입니다. 팀 공용 서버라면 <strong>로그인 · 문서 권한 상속 · 퇴사자 접근 차단 · 로그 보존 · 업데이트/복구 담당자</strong>까지 함께 설계해야 합니다.' },
          { k: '규모별 엔진 분기점 (3-5 도구표 연결)', v: '소규모 파일럿(동시 1~3명)은 <strong>Ollama</strong>로 간편하게 시작하고, 동시 접속이 많아지면 병렬 처리 엔진인 <strong>vLLM · SGLang</strong>으로 확장합니다. (전체 개인용/사내용 비교표는 3-5 참고)' },
          { k: '보안 검증 & 총운영비(TCO) 주의', v: '외부 검색·원격 MCP·클라우드 모델·외부 임베딩을 각각 점검하고 승인된 네트워크 기록을 확인하세요. 또한 GPU 시세 변동이 크므로 <strong>견적 시점 재확인 + 전력·관리비(TCO)</strong> 전체를 비교해야 합니다.' }
        ],
// ... existing code ...