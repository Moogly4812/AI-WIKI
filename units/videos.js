/**
 * 나만의 IT·AI 백과사전 — 유튜브 추천 영상 재배치 모듈 (units/videos.js)
 * 검수 보고서 7-E 판정표(2026-12 기준) 반영:
 * - 99개 단원 원제목 유지 (P1-33)
 * - 볼 구간(start/end 초) 연동으로 '&t=Ns' 바로 재생 (V-1)
 * - 영어 영상 lang:'en' 명시 (P1-34)
 * - 대표 1개 + 보조/심화 구분 및 단원 간 구간 연결
 */
(function (W) {
  'use strict';
  if (!W || !W.UNITS) return;

  var VIDEO_MAP = {
    '1-1': [
      { id: 'ZeD8yNMYe-o', title: '코딩이란? 프로그래밍 언어? 알고리즘? 기초 개념 정리해드립니다', ch: 'YouTube', start: 28, end: 607, level: '대표', note: '샌드위치 만들기로 코딩과 알고리즘을 쉽게 설명' }
    ],
    '1-2': [
      { id: '6fc9NAQkcv0', title: 'DNS가 뭔가요? + 도메인, A Record, CName', ch: '얄팍한 코딩사전', level: '대표', note: '도메인 이름이 숫자 IP 주소로 바뀌는 과정' },
      { id: 'g-u3voTIIA0', title: 'DNS(Domain Name System)이란? (이론편)', ch: 'IT블루', level: '보조' },
      { id: "cLKkpE6kdQA", title: "딱 이것만 기억하세요. 인터넷 vs 웹 차이, 웹서버, 네트워크, IP, Port | 구글사이트 소스보기 | 바이브코딩 시 꼭 알아야 하는 IT지식 기술노트", ch: "기술노트with 알렉", level: "보조", note: "인터넷과 웹의 차이, IP와 포트까지" }
    ],
    '1-3': [
      { id: 'ffENjt7aEdc', title: 'HTML, CSS, JavaScript가 뭔가요?', ch: '얄팍한 코딩사전', level: '대표', note: '세 언어를 갖다놓고·꾸미고·시킨다로 명확히 구분' },
      { id: 'A4Kapc0cSM4', title: 'HTML CSS JavaScript 란 무엇인가요?', ch: '짐코딩', level: '보조' }
    ],
    '1-4': [
      { id: 'NfJFZ6TgWeI', title: '2편) IT필수 지식 API, 동기/비동기, JSON/XML', ch: '기술노트 with 알렉', level: '대표', note: 'API와 JSON을 한 번에 정리' },
      { id: '1ID6pfTViXo', title: 'JSON은 자바스크립트 문법이 아닙니다', ch: '코딩애플', start: 153, end: 420, level: '보조' },
      { id: '78GKfb3Nxcs', title: 'AI 쓸 때 자꾸 나오는 API키, 초보자를 위해 가장 쉽게 설명해드립니다.', ch: 'AI에서살아남기21', level: '보조', note: '초보자 눈높이로 API와 API 키 개념 정리' }
    ],
    '1-5': [
      { id: '3JjqFeDxkoo', title: '프론트엔드? 백엔드? 초등학생도 이해하는 웹 개발 기초 개념', ch: '원투코딩', level: '대표', note: '1-4와 같은 레스토랑 비유라 이어서 보기 좋음' },
      { id: 'aXi1H_4ncvs', title: '프론트엔드 백엔드란 무엇인가?', ch: '짐코딩', level: '보조' }
    ],
    '1-6': [
      { id: 'exewHoMNjsQ', title: '클라우드 컴퓨팅 한 방 정리 [안될과학-긴급과학 X AWS]', ch: '안될과학', level: '대표', note: '클라우드가 왜 생겼고 어떻게 쓰이는지 정리' },
      { id: 'et8iYuidWuU', title: '온프레미스 vs 클라우드, 어떤 기준으로 선택해야 할까?', ch: '쉐어드IT', level: '보조' }
    ],
    '1-7': [
      { id: 'IAMdPn3YCG4', title: '데이터베이스? SQL? NoSQL? 4분만에 정리해드립니다.', ch: '조코딩', start: 20, end: 190, level: '대표', note: '뒤쪽 행사 안내는 생략하고 핵심 구간만 시청' },
      { id: 'muOKnEIUA8Y', title: '개발 필수 지식 데이터베이스 DB · SQL 개념 한 번에 이해', ch: '기술노트 with 알렉', level: '보조' },
      { id: "Eisi3hnw3l8", title: "클로드 코드 개발부터 배포, 보안까지 이 영상 하나로 끝내줍니다. | AI 제대로 쓰려면 이 정도는 알아야 합니다.", ch: "기술노트with 알렉", start: 4737, end: 5685, level: "심화", note: "데이터베이스 구간" }
    ],
    '1-8': [
      { id: 'gbTknWju8H4', title: 'HTTP와 HTTPS 차이점 (현업에 적용하는 CS 5탄)', ch: 'Code ON 코드온', level: '대표', note: 'HTTP와 HTTPS의 핵심 차이만 짧게 정리' },
      { id: 'VySxqJ_PEb8', title: 'SSL이란? SSL 인증서 알아보기 - http://와 https://의 차이', ch: '미셸의 홈페이지 콘서트', level: '보조' }
    ],

    '2-1': [
      { id: 'jPs3n9Vou9c', title: "이 영상 하나면 '인공지능', '머신러닝', '딥러닝' 이해가 됩니다ㅣ서울대 AI박사 6분 개념정리", ch: '메타코드M', start: 13, end: 372, level: '대표', note: 'AI·머신러닝·딥러닝의 공통점과 차이' },
      { id: 'NbLVcMmxSw0', title: '딥러닝?? 머신러닝?? 대체 뭐가 다른거야?', ch: '국가과학기술연구회(nst)', level: '보조' },
      { id: 'WeHFmpDN_ks', title: '[딥러닝, 머신러닝, 인공지능] 이 영상 하나로 끝내드립니다', ch: '메타코드M', level: '심화' }
    ],
    '2-2': [
      { id: 'HnvitMTkXro', title: 'LLM 설명 (요약버전)', ch: '3Blue1Brown 한국어', level: '대표', note: '다음 단어를 확률로 예측하는 원리를 그림으로 설명' },
      { id: '3dEzMRL5VMk', title: "ChatGPT의 핵심개념인 '생성형 AI'를 쉽게 이해시켜드립니다ㅣ서울대 AI박사", ch: '메타코드M', start: 10, end: 411, level: '보조' },
      { id: 'g38aoGttLhI', title: '트랜스포머, ChatGPT가 트랜스포머로 만들어졌죠. - DL5', ch: '3Blue1Brown 한국어', level: '심화' }
    ],
    '2-3': [
      { id: 'qRyIFdedtH0', title: '컨텍스트 윈도우란? AI가 앞 대화를 까먹는 이유, 제대로 이해하기', ch: '아잇 AIT', start: 40, end: 179, level: '대표', note: '컨텍스트 윈도우를 책상 크기로 직관적 설명' },
      { id: 'n498LOQQlDM', title: 'AI가 처음 한 말을 자꾸 놓치는 이유 | 컨텍스트 윈도우 쉽게 이해하기', ch: 'IT도감', level: '보조' },
      { id: 'eIYdcREmU58', title: 'Claude Code 사용법 5강 : 클로드 컨텍스트 관리법 7가지', ch: '카일스쿨', start: 52, end: 296, level: '심화' },
      { id: "MMXW4rH6wrA", title: "2027년, 상위 1%만 아는 AI 작동 원리 | AI 핵심 용어 15가지 총정리", ch: "네이티", level: "심화", note: "추론, 컷오프, 캐시로 넓혀 보기" }
    ],
    '2-4': [
      { id: 'beAoDJc8Mh8', title: '[구글 AI 프롬프트 올인원 가이드] 실무 프롬프트 3단계 & 업무 자동화를 위한 AI 입·출력 데이터 포맷', ch: '미드옵의 AX,DX', start: 93, end: 348, level: '대표', note: '프롬프트 4대 기둥(역할·작업·맥락·형식)' },
      { id: 'pGByFXOtAh8', title: '챗GPT 실력자 되는 법: 프롬프트 엔지니어링 기술 5가지', ch: '커리어해커 알렉스', start: 45, end: 747, level: '보조' }
    ],
    '2-5': [
      { id: 'xRNPxMXO3tQ', title: '[인공지능 기초] 멀티모달 LLM의 개념과 기술, AI가 변화를 이끄는 방법!', ch: '한국딥러닝', start: 30, end: 304, level: '대표', note: '글과 그림을 함께 읽는 멀티모달 AI 원리' },
      { id: '6QxSsul4bN0', title: 'vision language model 간단히 알아보기 VLM', ch: '코드없는 프로그래밍', level: '보조' },
      { id: '-OTe_LA0kXw', title: '언어 모델은 사진을 어떻게 읽을까?｜VLM·LLaVA의 프로젝터', ch: '재밌게배우는코딩', level: '심화' }
    ],
    '2-6': [
      { id: '4JDVS-JyYNc', title: 'AI 헛소리는 버그 아니다... 할루시네이션 구조적 이유, 최신 기술, 꿀팁', ch: '안될공학', level: '대표', note: '환각이 생기는 구조적 이유와 대응 팁' },
      { id: 'g1cwHO60u68', title: '인공지능의 환각현상 할루시네이션 잡는방법 GPT설정에서 미리 맞춤지침 설정해놓으세요', ch: '유쾌한써니', level: '보조' }
    ],
    '2-7': [
      { id: 'iI1k9-VzQMY', title: '임베딩과 RAG, 13분 만에 이해하기 — AI가 내 문서로 답하는 원리', ch: '단테', start: 296, end: 714, level: '대표', note: '문서를 찾아 붙이고 답하는 흐름과 틀리는 순간 (2-9와 연결)' },
      { id: 'fv6rdY--_9U', title: 'LLM이 헛소리 못하게 도와주는 RAG기술이란 무엇일까요?', ch: 'Allganize', level: '보조' },
      { id: 'NbrN-NwKvuc', title: '초보자들을 위한 RAG 개념 20분 마스터클래스', ch: '샘 호트만', start: 122, end: 597, level: '심화' }
    ],
    '2-8': [
      { id: 'EaHR2fl7gKs', title: '[인공지능 모델 학습방법] AI 학습방법 완벽 정리! 사전학습, 파인튜닝, RAG 차이와 활용법', ch: '투이컨설팅-투이톡', level: '대표', note: '사전학습·파인튜닝·RAG를 나란히 비교' },
      { id: 'vvOuhfgH02E', title: '에이전틱 RAG vs 파인튜닝 vs LLM위키, 도대체 뭐가 다른가요?', ch: '코딩알려주는누나', start: 128, end: 436, level: '보조' },
      { id: 'emAupkZDT4c', title: '맞춤형 LLM 구축: 파인튜닝 vs RAG 비교', ch: '해피AI | 이진규', level: '심화' }
    ],
    '2-9': [
      { id: 'iI1k9-VzQMY', title: '임베딩과 RAG, 13분 만에 이해하기 — AI가 내 문서로 답하는 원리', ch: '단테', start: 64, end: 296, level: '대표', note: '2-7 영상의 바로 앞부분 · 문장을 숫자 지도로 바꾸는 원리' },
      { id: 'RJnX-TZTWbo', title: '5-2.개념 설명 - VectorDB, 임베딩', ch: '조코딩 JoCoding', level: '보조' }
    ],

    '4-1': [
      { id: 'lnuHqoM9c_0', title: '로컬 LLM 이 도대체 뭔데- 세상에서 가장 쉬운 방법으로 설명드리겠습니다', ch: '허수아비(scarecrow)', level: '대표', note: '로컬 AI 기본 개념 (PC 판매 업체 영상이라 제품 홍보가 섞여 있음)' },
      { id: 'KalfC-2x-CQ', title: '로컬 LLM 구축해볼까 고민하고 계세요? 안 하시는 게 웬만하면 좋습니다...', ch: 'ZeroCho TV', level: '보조' }
    ],
    '4-2': [
      { id: 'dcD-5y9cIrY', title: '로컬 LLM, 내 컴퓨터에서 돌아갈까? 개념 쉽게 쏙쏙', ch: 'tilnote - AI, 테크', start: 20, end: 305, level: '대표', note: '모델 이름의 B로 필요한 VRAM 어림하기 (4-4와 연결)' },
      { id: 'R731a4VVqR0', title: 'GPU 성능을 최대로 활용하는 llama.cpp 완전 가이드', ch: '소울시커 Soul Seeker', level: '심화' },
      { id: "QVXWn7_Uw2w", title: "AI하려면 PC 뭘 사야 하죠? 클라우드 vs 에이전트 vs 로컬LLM 총정리", ch: "소울시커 Soul Seeker", level: "심화", note: "내 용도에 그래픽카드가 필요한지 판단하기" }
    ],
    '4-3': [
      { id: 'hVGziS-JFs8', title: '오픈 웨이트 vs 오픈소스 AI: 무료 다운로드가 진짜 오픈소스일까?', ch: 'YouTube', start: 18, end: 213, level: '대표', note: '케이크 비유로 공개 범위와 오픈웨이트 구분' },
      { id: 'q7cqgL3LlAM', title: '고작 27B로 이정도나 된다고? 로컬 AI 리뷰 (QWEN 3.8 27B)', ch: '소울시커 Soul Seeker', start: 26, end: 349, level: '심화' },
      { id: "YOaOLuXYK_A", title: "내가 만든 소스도 오픈 해야 하는 경우 | 무조건 알아야 하는 오픈 소스 정책", ch: "기술노트with 알렉", level: "보조", note: "오픈소스 라이선스와 조건 변경 사례" }
    ],
    '4-4': [
      { id: 'dcD-5y9cIrY', title: '로컬 LLM, 내 컴퓨터에서 돌아갈까? 개념 쉽게 쏙쏙', ch: 'tilnote - AI, 테크', start: 74, end: 179, level: '대표', note: '4-2 영상 중 비트와 바이트(양자화) 부분만 다시 보기' },
      { id: 'F4mGvf-65x4', title: 'LLM 양자화 & 경량화 완벽 가이드: GPTQ, AWQ, GGUF 총정리', ch: 'DoYouKnow', level: '심화' }
    ],
    '4-5': [
      { id: 'BiRm9DdYLMg', title: "컴맹도 가능! '내 컴퓨터'에 진짜 AI 챗봇 설치하는 가장 쉬운 방법", ch: '코드작업실', start: 34, end: 331, level: '대표', note: 'Ollama 설치, 모델 고르기, 인터넷 끊고 확인하기' },
      { id: 'MYivhXl4TF4', title: 'LM Studio 설치부터 실행까지 한 번에! 로컬 AI 시작하기', ch: 'Jinhwan Kim', level: '보조' },
      { id: 'G-zQ9vLtkPk', title: 'LM Studio 설치부터 AI 에이전트 구축까지｜로컬 AI 완전정복', ch: '야몬! 노코드AI', level: '심화' }
    ],
    '4-6': [
      { id: 'vVDIoGS5G9I', title: "챗GPT·제미나이 쓸 때 '이것' 모르면 회사 기밀 다 샙니다", ch: 'YouTube', start: 133, end: 367, level: '대표', note: '입력 최소화, 가명 처리, 입력 금지 정보 정리' },
      { id: 'Cvt4GZayADQ', title: '사내 AI 보안과 데이터 보호 가이드', ch: 'YouTube', start: 196, end: 418, level: '보조' }
    ],
    '4-7': [
      { id: 'NuvwS_VOo28', title: '사내 문서 AI가 PDF 표를 못 읽는 이유 3가지 — 마크다운 변환과 OCR', ch: 'YouTube', start: 60, end: 351, level: '대표', note: '표 구조 보존과 스캔본 OCR · 7-3 준비에 직접 연결' },
      { id: 'W-OYh5Lsi6Y', title: '파이썬으로 PDF 텍스트 원하는대로 뽑아내기', ch: '다비드스튜디오', level: '심화' }
    ],
    '4-8': [
      { id: 'R5yzRFqEGWE', title: 'AI 구독료 월 60만원 내다가, 내 PC에 로컬 LLM 깔았습니다 (Ollama + Open WebUI)', ch: '혼자 굴리는 AI', start: 129, end: 264, level: '대표', note: 'Ollama와 Open WebUI 설치 흐름' },
      { id: 'ULDIMDuDY3A', title: '프라이빗 로컬 AI 구축하기', ch: 'SBNURI', start: 158, end: 366, level: '보조' }
    ],

    '5-1': [
      { id: 'x6PAVM2nkio', title: 'AI 에이전트의 정체 | 챗봇과 뭐가 다를까?', ch: '키핑 스튜디오', start: 0, end: 401, level: '대표', note: '챗봇과 에이전트의 차이, 도구 사용, 반복 (5-2·5-8과 연결)' }
    ],
    '5-2': [
      { id: 'x6PAVM2nkio', title: 'AI 에이전트의 정체 | 챗봇과 뭐가 다를까?', ch: '키핑 스튜디오', start: 147, end: 296, level: '대표', note: '5-1 영상 중 모델에 손 달기(Tool Calling) 부분만 다시 보기' },
      { id: 'KHeoE9_B6jA', title: 'Function Calling(Tool Calling) 원리 쉽게 이해하기', ch: 'YouTube', start: 38, end: 368, level: '보조' }
    ],
    '5-3': [
      { id: 'wKIQbRMZ4Cs', title: '클로드 스킬 이 영상으로 끝! | Subagent, MCP, 스킬 차이', ch: '짐코딩', start: 34, end: 532, level: '대표', note: '스킬이 무엇이고 어떻게 만드는지 (15:18부터는 MCP 비교)' },
      { id: 'B5czLVpDZGA', title: 'AI 에이전트 만들기 전, MCP와 API 차이를 꼭 알아야 하는 이유', ch: 'AI 비밀무기 | 직장인 AI 실전 공략', level: '보조', note: 'MCP가 있어도 API가 사라지지 않는 이유와 Claude 커넥터 연결' },
      { id: 'rGaOM8tpy8w', title: 'Agent Skills랑 MCP랑 뭐가 달라요?', ch: 'ZeroCho TV', level: '보조' },
      { id: "u9fCkcyQJTw", title: "클로드 코드 필수 지식 3가지 MCP 스킬 에이전트", ch: "기술노트with 알렉", level: "보조", note: "MCP, 스킬, 에이전트를 비유로 구분" }
    ],
    '5-4': [
      { id: '46HxP7kO9oY', title: 'AI 시대의 필수 지식 MCP 이 영상 하나로 끝내세요!', ch: '조코딩', start: 460, end: 778, level: '대표', note: 'Claude에 MCP를 연결하는 실제 과정 (7:40부터 시작)' },
      { id: 'ycSLHc6Pb20', title: 'MCP로 사내 파일서버 연결하기 | 사내 AI 구축 5편', ch: '젊은오빠 | AI 치트키', start: 159, end: 469, level: '보조' },
      { id: 'WBwtuUJ7MEw', title: '프롬프트 인젝션 | AI를 속이는 숨겨진 명령어, 시험 부정행위도 막을 수 있을까?', ch: 'IT의 답을 터득하다, 아답터', level: '보조', note: '외부 문서·메일에 숨은 악성 지시(프롬프트 인젝션) 주의점' },
      { id: "PrKBMj2GjAQ", title: "MCP와 API의 차이 | MCP vs API 헤깔린다면 꼭 보세요", ch: "기술노트with 알렉", level: "보조", note: "API는 주문서, MCP는 메뉴판" }
    ],
    '5-5': [
      { id: 'uHZfh8t6pJg', title: '[Anthropic] AI 에이전트가 협업하는 5가지 방법: 언제 어떤 패턴이 유용한가', ch: '반월동 호랭이', level: '대표', note: '협업 패턴 5가지 (AI로 만든 영상이라 일부 오류가 있을 수 있음)' },
      { id: '1n_Kui6B43Y', title: 'AI 에이전트의 원리와 단일, 멀티 에이전트', ch: '모두의AI', start: 272, end: 1662, level: '심화' },
      { id: "wKzayyHKOy4", title: "사람은 나 혼자, AI 직원 16명과 게임 같은 가상 사무실 — Claude Code로 만든 판타지 오피스 | 제리랩", ch: "제리랩", level: "보조", note: "AI 직원 16명을 돌려 본 비용과 사고" }
    ],
    '5-6': [
      { id: '1HPSTeOVkLo', title: '20분만에 끝내는 make 초보자 완벽가이드 | 반복업무 해결하는 AI 자동화 도구', ch: '그린코끼리 AI', start: 40, level: '대표', note: '설문 → 시트 → 메일로 이어지는 첫 자동화' },
      { id: '9UurT0CLmqU', title: '전격 비교 Make와 n8n! 반복업무 탈출! 내게 딱 맞는 자동화는?', ch: 'QJC 퀀텀점프클럽', level: '보조' },
      { id: '5qfhyMjTO5w', title: '초보도 15분 완성! n8n 이메일 자동화', ch: 'QJC 퀀텀점프클럽', start: 45, end: 1178, level: '심화', note: '실무에서는 자동 발송 대신 임시보관함 저장으로 응용' }
    ],
    '5-7': [
      { id: 'DT2ScCMKtMc', title: '클로드가 메일을 대신 정리해준다고?｜Gmail 연결부터 클로드 MCP 실습까지', ch: '고든테', level: '대표', note: '메일 분류와 라벨 · 회사 메일은 반드시 IT 승인 후 연결' },
      { id: 'r7DlepCqXs0', title: "AI 자동화, 무작정 시작하지 마세요 | '맡길 일'부터 찾는 실전 AI 업무 활용법", ch: '오빠두엑셀', start: 485, end: 698, level: '보조' }
    ],
    '5-8': [
      { id: 'x6PAVM2nkio', title: 'AI 에이전트의 정체 | 챗봇과 뭐가 다를까?', ch: '키핑 스튜디오', start: 643, end: 816, level: '대표', note: '오류가 쌓이는 이유와 사람이 확인해야 하는 이유' },
      { id: 'ud4L4lCAGSg', title: '15.Human-in-the-Loop Agents 완벽 가이드', ch: 'Codedeck', level: '심화' },
      { id: "kCQ68CTXQhI", title: "사람은 나 혼자, AI 직원 16명의 가상 사무실은 이렇게 만들었습니다 — Claude Code 제작 과정", ch: "제리랩", level: "보조", note: "불필요한 승인을 줄인 실제 기록" }
    ],

    '3-1': [
      { id: 'vesxpfOAOCw', title: 'VS Code 설치와 실행, 기본 사용방법, 익스텐션(확장 프로그램) 설치', ch: '프로그래머 김플 스튜디오', level: '대표', note: '설치, 한글 언어팩, 파이썬 확장까지 한 번에' },
      { id: '2mBbZG9vVtE', title: '코딩 필수 프로그램! 만능 코드 에디터 Visual Studio Code의 모든 것', ch: '파인데브 FINEDEV', start: 27, end: 477, level: '보조' },
      { id: 'EVxCdenPbFs', title: '비쥬얼 스튜디오 코드 필수 단축키 정리', ch: '드림코딩', start: 63, level: '심화' }
    ],
    '3-2': [
      { id: 'JSKXM2KPui4', title: '터미널 명령어 입문 가이드 영상 - Windows 편', ch: '딥스푼 · DeepSpoon', start: 114, end: 999, level: '대표', note: 'PowerShell 기준 기초 명령어 실습' },
      { id: 'uNF7FmYbzoc', title: '검정 화면이 무서웠다면? 터미널 1분 정리', ch: '짐코딩', level: '보조' },
      { id: 'gzv9drky9e8', title: '[개념 리뷰] AI 도구에 돈 허투루 안 쓰려면 꼭 알아야 하는 터미널? CLI?', ch: '편집자P', start: 36, end: 268, level: '보조' }
    ],
    '3-3': [
      { id: 'o31RQ5KYlOM', title: '초보자를 위한 파이썬 가상환경(venv) 완벽 가이드: 왜 써야 하고, 어떻게 사용해야 할까?', ch: '라이프업AI', start: 0, end: 452, level: '대표', note: '가상환경 필요 이유, 만들기, 켜고 끄기 (3-6과 연결)' },
      { id: '3NGASAWOmfE', title: "파이썬 개발 환경설정, '이것'으로 종결", ch: '원투코딩 OneTwoCoding', level: '심화' }
    ],
    '3-4': [
      { id: 'Fley6IFhlC8', title: 'Git, Github의 개념과 초간단 깃허브 코드 올리기', ch: '조코딩', start: 0, end: 124, level: '대표', note: 'Git과 GitHub의 차이 (3-5와 연결)' },
      { id: 'XFm2qNs30BE', title: '쉽게 설명하는 Git 기초 3. git branch', ch: '코딩애플', start: 0, end: 409, level: '심화' }
    ],
    '3-5': [
      { id: 'Fley6IFhlC8', title: 'Git, Github의 개념과 초간단 깃허브 코드 올리기', ch: '조코딩', start: 124, end: 390, level: '대표', note: '3-4에 이어서 가입하고 코드 올리기' },
      { id: 'HXsKNIz0VRk', title: 'Git과 GitHub 실전 사용법', ch: 'YouTube', start: 2009, level: '보조' },
      { id: 'nCKdihvneS0', title: 'How to create a pull request in 4 min | GitHub for Beginners', ch: 'GitHub', lang: 'en', level: '심화' }
    ],
    '3-6': [
      { id: 'o31RQ5KYlOM', title: '초보자를 위한 파이썬 가상환경(venv) 완벽 가이드: 왜 써야 하고, 어떻게 사용해야 할까?', ch: '라이프업AI', start: 452, end: 770, level: '대표', note: '3-3에 이어서 패키지 설치와 requirements.txt' },
      { id: 'zJoqLKnq7oM', title: '파이썬 pip 패키지 관리 기초', ch: 'YouTube', start: 34, end: 544, level: '보조' }
    ],
    '3-7': [
      { id: 'N567lb0nNd0', title: '환경변수 뜻 모르겠으면 이거 보세요', ch: '1분 뚝딱 바이브코딩', level: '대표', note: '환경변수를 비밀 메모장으로 40초 만에 설명' },
      { id: 'HQYTc-27Vik', title: '깃허브에 올라간 민감한 정보 대처법', ch: 'Kenu Heo', level: '보조' },
      { id: 'glfNqZQGlUA', title: '프로그램 소스에 비번, API키 등의 하드코딩 피하는 법 #환경변수', ch: 'Kenu Heo', level: '심화' }
    ],
    '3-8': [
      { id: 'eRfHp16qJq8', title: '개발자를 위한 쉬운 도커 (2024 NEW) | 컨테이너, 도커, 쿠버네티스의 개념', ch: '인프런 inflearn', level: '대표', note: '컨테이너 개념을 초보자 눈높이로 설명' },
      { id: 'LXJhA3VWXFA', title: '도커 한방에 정리 + 실습', ch: '드림코딩', start: 25, end: 494, level: '보조' }
    ],

    '6-1': [
      { id: 'TImjZnT87ys', title: '바이브코딩 딱 15분만에 전부 알려드립니다 l 개념, 툴, 사용법', ch: '이동훈의 루트AI', start: 21, end: 733, level: '대표', note: '개념, 도구, 성공률을 높이는 원칙' },
      { id: 'HNtS6WGGhNU', title: '바이브코딩 이 지도 한장으로 속시원하게 끝내드립니다', ch: '혼잡스', level: '보조' },
      { id: "tOzYeGSazac", title: "AI 시대, 공부해야 할까? | 30년간 IT업계에서 버텨온 고인물의 솔직한 마음 | 이음오피스 슬롯바운스 보고 느낀 점", ch: "기술노트with 알렉", level: "보조", note: "무엇을 공부할지에 대한 경력자 의견" }
    ],
    '6-2': [
      { id: 'J9M6ChknPyc', title: "AI한테 코딩 시켰더니 괴물 코드가 나오는 이유? 커서·클로드 코드 시대의 '진짜 PRD' 작성법", ch: 'AI Agent 교육', start: 41, end: 355, level: '대표', note: '조건 쪼개기, 하지 않을 일 정하기, 검증 계획' },
      { id: '7_LX2e_-JNg', title: '바이브코딩 EP.02 - 인공지능 친화적 PRD 작성법 (협업의 문법)', ch: 'Beupgo', start: 710, end: 1218, level: '보조' },
      { id: 'XKgHmH3gicI', title: '[패스트캠퍼스] 실무에서 바로 쓰는 AI PRD 작성 가이드', ch: '진용진 Yongjin Jin', start: 433, end: 935, level: '심화' }
    ],
    '6-3': [
      { id: 'Te_bZCtD9Rs', title: '[수동배포꿀팁] 구글 AI 스튜디오 → GitHub → Vercel 수동 배포 방법 | index.html 단일 구조', ch: '한지아 강사', level: '대표', note: '단일 HTML로 만들어 올리는 이유 (자막 없음)' }
    ],
    '6-4': [
      { id: 'ZT1UZQCTj_U', title: '나만 모르고 있는 UI 디자인을 위한 10가지 원칙', ch: 'Madia Designer', level: '대표', note: '바로 적용할 수 있는 UI 원칙 10가지' },
      { id: '4aF_IQJeFpg', title: '앱 디자인 레이아웃과 그리드 시스템 - UXUI 디자인 강좌 2-2', ch: '디자인베이스', start: 8, end: 298, level: '보조' },
      { id: 'f930uBcMj7w', title: "'파운데이션'을 알아야 디자인 시스템을 만들 수 있다", ch: '디자이너 DK', level: '심화' }
    ],
    '6-5': [
      { id: '7lhh1W3iHZE', title: '바이브 코딩의 시작과 끝, 디버깅 | 실력있는 개발자의 필수 무기 | 바이브코딩 7강', ch: '제로원 ZER01NE', level: '대표', note: '되돌리기 → 로그 확인 → 다시 요청하는 순서' },
      { id: 'ZaOZFkHTloM', title: 'Debugging JavaScript in Chrome DevTools | STOP using console log', ch: 'xplodivity', lang: 'en', level: '심화' }
    ],
    '6-6': [
      { id: 'rd1C-LFz8fU', title: 'GitHub Pages로 웹사이트 무료 호스팅하기', ch: '달레의 코드', start: 50, end: 557, level: '대표', note: 'GitHub Pages 켜기부터 주소 확인까지' },
      { id: '9hOLxgW3P10', title: 'AI로 만든 홈페이지 무료로 인터넷에 올리는 방법｜GitHub + Vercel 무료호스팅', ch: '마케터의 시선', start: 58, end: 488, level: '보조' },
      { id: 'XPfUXMsZ-vs', title: 'Vercel로 AI 앱 배포, 이렇게 쉬울 줄이야?! | 바이브코딩 9편', ch: 'GPT PARK의 AI팩트', start: 599, end: 753, level: '보조' },
      { id: "lJ8MyHQGcBw", title: "누구나 쉽게 서비스 배포 | 바이브코딩 시 필요한 IT 기술", ch: "기술노트with 알렉", level: "보조", note: "폴더 끌어 놓기 배포와 도메인" }
    ],
    '6-7': [
      { id: '77ZT6H1Kpa8', title: '코딩이 이렇게 쉬웠나? 바이브 코딩 왕기초로 작은 웹 도구 만들어 배포까지', ch: 'YouTube', start: 950, end: 1447, level: '대표', note: '작은 웹 도구를 직접 만들어 배포까지 완성하는 흐름' }
    ],
    '6-8': [
      { id: '6Z6Le3Xwqdg', title: '찐 개발자의 바이브 코딩은 다릅니다 - 클로드코드 바이브코딩 실전 워크플로우 모두 공개', ch: '김플립 - LLM 코딩', level: '대표', note: '복잡한 작업이 무너지지 않게 관리하는 순서' }
    ],

    '7-1': [
      { id: 'qGWRHEtB40A', title: '엑셀 자동화 | 하루한개 바이브코딩 자동화 1', ch: '과잉해석', start: 23, end: 176, level: '대표', note: '엑셀 구조, 읽을 때 걸리는 함정, 안전한 저장' },
      { id: 'cNf5yANqOZk', title: '여러 엑셀파일을 하나로 합치기 (나중에 추가된 파일도 자동 취합)', ch: '공대녀의엑셀천재', level: '보조', note: '파이썬 없이 엑셀 파워쿼리로 폴더 안 엑셀 파일 합치기' },
      { id: 'EjTGSYCWmEo', title: '사무직 칼퇴 필수 기술 파이썬 엑셀 업무 자동화 배우기', ch: '스타트코딩', level: '보조' },
      { id: 'cCZchUbeGpI', title: '하루만에 끝내는 엑셀 자동화! 파이썬 강의', ch: '스타트코딩', start: 5646, end: 6241, level: '심화' }
    ],
    '7-2': [
      { id: 'jYh-inVe1Hw', title: '회의록 정리 1시간 → 5분: 녹음·메모를 결정사항·할 일 표로', ch: 'YouTube', start: 26, end: 286, level: '대표', note: '녹음 동의, 말하지 않은 건 넣지 않기, 마지막 확인은 사람' },
      { id: 'H0XQfeLPbrc', title: 'AI 회의록 정리 실전 팁', ch: 'YouTube', start: 194, end: 419, level: '보조' }
    ],
    '7-3': [
      { id: '0gVEfw-AgAg', title: 'RAG와 오픈소스로 구축하는 사내 전용 로컬 AI (AnythingLLM)', ch: 'YouTube', start: 118, end: 376, level: '대표', note: 'RAG·문서 자르기·도구 고르기 (영상 속 "100% 안전" 표현은 걸러 듣기)' },
      { id: 'Z9QGElmoa7g', title: '사내 문서 검색 AI 외부 API 0개로 구축', ch: '젊은오빠 | AI 치트키', start: 630, end: 740, level: '보조' },
      { id: 'UTyY3bnyw8A', title: 'LLM RAG 성능의 90%는 여기서 결정됩니다: 정교한 데이터 청킹(Chunking) 전략', ch: '달핀챗 TV', level: '심화' },
      { id: "5gMY3bIvRgo", title: "탐색기 검색 속도 * 100배 빠른 미친 검색 속도의 탐색기! 로컬 LLM과 RAG까지 | 에브리씽 보다 좋음 ㅋㅋㅋ", ch: "기술노트with 알렉", level: "보조", note: "로컬 색인과 RAG 예 (제작자 프로그램 소개)" }
    ],
    '7-4': [
      { id: 'gryyG_ys4bU', title: '두 문서를 비교하여 변경된 내용 쉽게 찾는 방법 - 워드·엑셀 비교', ch: 'YouTube', level: '대표', note: '워드와 엑셀의 변경 전후 비교 · 쉬운 연습용' },
      { id: 'eJRDNYMhvjk', title: 'AutoCAD 도면 비교(COMPARE) 기능 활용법', ch: 'YouTube', level: '보조' },
      { id: 'oSdm1OBEdB8', title: '도면·문서 비교 실무 팁', ch: 'YouTube', start: 176, end: 234, level: '보조' }
    ],
    '7-5': [
      { id: 'RjSZun-tIBA', title: '클로드 스킬의 실체, 에이전트 보다 스킬 사용이 좋을 때, 클로드 스킬 만들기', ch: '기술노트with 알렉', start: 40, end: 472, level: '대표', note: 'SKILL.md를 열어 보고 직접 만들고 시험하기' },
      { id: 'tPwVIxUhddM', title: '파이썬을 이용한 웹 로그 분석 IP 추출과 시각화 with ChatGTP', ch: '보안프로젝트', level: '심화', note: '파이썬으로 로그 파일을 파싱하고 이상 패턴을 추출하는 흐름 참고' }
    ],
    '7-6': [
      { id: 'sMhz4K11NZ0', title: 'Outlook 메일 첨부파일 저장 자동화 (MS Power Automate)', ch: 'YouTube', start: 24, level: '대표', note: '코딩 없이 Outlook 첨부 저장 (2021년 영상이라 화면이 다를 수 있음)' },
      { id: 'l4AxicCAOxE', title: 'Outlook 메일 분류·자동화 보조 가이드', ch: 'YouTube', level: '보조' },
      { id: 'oyEMi8sDVOM', title: 'Download All Messages & Attachments From Outlook Using Python', ch: 'Sven Bosau', lang: 'en', level: '심화' }
    ],
    '7-7': [
      { id: 'r7DlepCqXs0', title: "AI 자동화, 무작정 시작하지 마세요 | '맡길 일'부터 찾는 실전 AI 업무 활용법", ch: '오빠두엑셀', start: 310, end: 816, level: '대표', note: '반복 업무를 찾고 맡길 일을 정하는 기준' },
      { id: '36nCy4kTD64', title: 'AI 업무 도입 효과 측정과 파일럿 전략', ch: 'YouTube', start: 168, end: 348, level: '보조' },
      { id: 'H4H3sHqy6nY', title: '제조AI, 3가지 비밀 풀리다, 성공한 공장은 달랐다', ch: '최적화175', level: '심화' }
    ],
    '7-8': [
      { id: 'wP48xJLWuB0', title: 'AI 열심히 써도 달라지는 게 없다면, 이 3단계를 모르는 겁니다 (2026 AI 활용 개념 잡기)', ch: '일잘러 장피엠', start: 22, end: 571, level: '대표', note: '증강 → 자동화 → 조직화 3단계 로드맵' },
      { id: 'hLFnGFYJ3vs', title: '프롬프트 엔지니어링은 끝났습니다. 이제 AI는 "이렇게" 써야합니다.', ch: '커리어해커 알렉스', level: '보조' }
    ],

    // 8, 9, 11장 (2026-12-29 추가, 메모는 직접 본 뒤 작성)
    '8-1': [
      { id: "bieRrMRc-bg", title: "함수 클래스 모듈 패키지 API OpenAPI | 바이브코딩 하시는 분들 끝까지 들어보세요.", ch: "기술노트with 알렉", level: "대표", note: "함수부터 패키지까지 묶이는 순서" },
      { id: "Eisi3hnw3l8", title: "클로드 코드 개발부터 배포, 보안까지 이 영상 하나로 끝내줍니다. | AI 제대로 쓰려면 이 정도는 알아야 합니다.", ch: "기술노트with 알렉", start: 4110, end: 4737, level: "심화", note: "프로그래밍 기본 구간" }
    ],
    '8-2': [
      { id: "IJMOjJ3I0FY", title: "리액트 vs 리액트 네이티브 | 노드JS vs 스프링부트 프레임워크가 도대체 모야? 라는 생각이 드신다면 바로 보세요! | 바이브코딩 할 때 알아야 하는 필수 IT 지식 기술노트", ch: "기술노트with 알렉", level: "대표", note: "전체 지도로 보기 좋음. 아이폰 앱 언어와 React 분류는 본문의 바로잡기 참고" },
      { id: "Eisi3hnw3l8", title: "클로드 코드 개발부터 배포, 보안까지 이 영상 하나로 끝내줍니다. | AI 제대로 쓰려면 이 정도는 알아야 합니다.", ch: "기술노트with 알렉", start: 3556, end: 4110, level: "심화", note: "프론트엔드 언어 구간" }
    ],
    '8-3': [
      { id: "MDgb7LR8HVk", title: "바이브코딩 시작할 때 꼭 들어야 하는 웹 vs 웹앱 vs 하이브리드앱 vs 네이티브앱 | 처음 잘 못 선택 두고두고 후회합니다..", ch: "기술노트with 알렉", level: "대표", note: "종류별 장단점. Flutter와 React Native 분류는 본문 기준으로 보기" },
      { id: "Eisi3hnw3l8", title: "클로드 코드 개발부터 배포, 보안까지 이 영상 하나로 끝내줍니다. | AI 제대로 쓰려면 이 정도는 알아야 합니다.", ch: "기술노트with 알렉", start: 1061, end: 1759, level: "심화", note: "서비스 유형 구간" }
    ],
    '8-4': [
      { id: "cLKkpE6kdQA", title: "딱 이것만 기억하세요. 인터넷 vs 웹 차이, 웹서버, 네트워크, IP, Port | 구글사이트 소스보기 | 바이브코딩 시 꼭 알아야 하는 IT지식 기술노트", ch: "기술노트with 알렉", level: "대표", note: "인터넷과 웹의 차이, IP와 포트" },
      { id: "Eisi3hnw3l8", title: "클로드 코드 개발부터 배포, 보안까지 이 영상 하나로 끝내줍니다. | AI 제대로 쓰려면 이 정도는 알아야 합니다.", ch: "기술노트with 알렉", start: 6176, end: 7532, level: "심화", note: "네트워크 구간. SSH 기본 포트는 22번으로 기억하기" }
    ],
    '8-5': [
      { id: "Eisi3hnw3l8", title: "클로드 코드 개발부터 배포, 보안까지 이 영상 하나로 끝내줍니다. | AI 제대로 쓰려면 이 정도는 알아야 합니다.", ch: "기술노트with 알렉", start: 4737, end: 5685, level: "대표", note: "데이터베이스 구간: 테이블, 관계, CRUD" }
    ],
    '8-6': [
      { id: "q0sihHc2eLA", title: "AI 브라우저 ego lite로 소셜 로그인 개발 | 콜백 callback 개념 | 바이브코딩하는 분들 꼭 끝까지 보세요~", ch: "기술노트with 알렉", level: "대표", note: "콜백 개념 중심으로 보기. AI 브라우저 홍보가 섞여 있어 계정과 키는 직접 다루기" },
      { id: "Eisi3hnw3l8", title: "클로드 코드 개발부터 배포, 보안까지 이 영상 하나로 끝내줍니다. | AI 제대로 쓰려면 이 정도는 알아야 합니다.", ch: "기술노트with 알렉", start: 8857, level: "심화", note: "보안 구간: 인증과 인가, JWT" }
    ],
    '8-7': [
      { id: "2cuYpywrPZk", title: "서비스 만들 때 필수 클라우드 구성도 바로 이해할 수 있습니다. | 바이브코딩 하시는 분들 꼭 끝까지 보세요.", ch: "기술노트with 알렉", level: "대표", note: "AWS 구성도를 부품별로 설명" },
      { id: "Eisi3hnw3l8", title: "클로드 코드 개발부터 배포, 보안까지 이 영상 하나로 끝내줍니다. | AI 제대로 쓰려면 이 정도는 알아야 합니다.", ch: "기술노트with 알렉", start: 7532, end: 8857, level: "심화", note: "클라우드 구간" }
    ],
    '8-8': [
      { id: "w7scifW4FpY", title: "서비스 설계 및 개발, 서버 배포, 출시 과정 전체를 20분 만에 보여드립니다. | 바이브코딩 하는 분 꼭 끝까지 들어보세요.", ch: "기술노트with 알렉", level: "대표", note: "기획부터 출시까지 한 번에 훑기" }
    ],
    '8-9': [
      { id: "lJ8MyHQGcBw", title: "누구나 쉽게 서비스 배포 | 바이브코딩 시 필요한 IT 기술", ch: "기술노트with 알렉", level: "대표", note: "끌어 놓기 배포와 도메인 연결" }
    ],
    '8-10': [
      { id: "Eisi3hnw3l8", title: "클로드 코드 개발부터 배포, 보안까지 이 영상 하나로 끝내줍니다. | AI 제대로 쓰려면 이 정도는 알아야 합니다.", ch: "기술노트with 알렉", start: 8857, level: "대표", note: "보안 구간. 해시와 암호화 구분은 본문 기준으로 보기" }
    ],
    '9-1': [
      { id: "MMXW4rH6wrA", title: "2027년, 상위 1%만 아는 AI 작동 원리 | AI 핵심 용어 15가지 총정리", ch: "네이티", level: "대표", note: "추론, 컷오프, 캐시 등 핵심 용어 15개" },
      { id: "N3st1ZrB_zc", title: "모르면 따라가기 힘든 Ai 용어정리 12개 딱 한장으로 끝! (바이브코딩 지도 2부)", ch: "혼잡스", level: "보조", note: "용어 12개를 한 장 지도로. 과장된 표현은 본문 참고" }
    ],
    '9-2': [
      { id: "NjeG2Uu6ThA", title: "새로워진 클로드 프로젝트, 제대로 쓰면 정말 엄청납니다 [Claude Project]", ch: "Aiden의 친절한 AI", level: "대표", note: "새 클로드 프로젝트 둘러보기 (베타라 화면이 다를 수 있음)" },
      { id: "EWBjw4iTMrM", title: "AI 직원 만들지 마세요. 올바른 AI 사용법 4가지", ch: "복리부자", level: "보조", note: "지침을 한 줄씩 쌓는 방법" }
    ],
    '9-3': [
      { id: "1fi37Exy-LM", title: "구글 안티그래비티 2.0 총정리", ch: "Jay Choi | 인디해커 라이프", level: "대표", note: "Antigravity 2.0과 하네스 이야기" },
      { id: "ikHsb95BhyQ", title: "구글 안티그래비티 12월 대개편, 폰·웹 배포 무료로 어디까지 되나?", ch: "이안의 AI 연구소", level: "보조", note: "12월 변경점. 배포 조건은 가입 전 직접 확인" }
    ],
    '9-4': [
      { id: "_RYYWmEcwUw", title: "클로드 코드·코덱스 여러 개, 한 화면에서 돌리는 앱 3개 완벽 비교", ch: "AI학과 민둥이 | 요즘 AI 사용법", level: "대표", note: "관리 앱 세 가지 비교" },
      { id: "IoRV8nEj-2A", title: "클로드, 코덱스, 안티그래비티 한 팀으로 굴리는 법 (토큰 3만 달러 쓰고 정착한 앱)", ch: "달비의 작업실 | AI 영상편집", level: "심화", note: "Orca 실제 사용. 승인 끄기와 전체 디스크 허용은 따라 하지 않기" }
    ],
    '9-5': [
      { id: "EWBjw4iTMrM", title: "AI 직원 만들지 마세요. 올바른 AI 사용법 4가지", ch: "복리부자", level: "대표", note: "단순하게 시작하고 결과를 확인하는 법" },
      { id: "kCQ68CTXQhI", title: "사람은 나 혼자, AI 직원 16명의 가상 사무실은 이렇게 만들었습니다 — Claude Code 제작 과정", ch: "제리랩", level: "보조", note: "승인 196건을 분석해 권한을 나눈 과정" },
      { id: "wKzayyHKOy4", title: "사람은 나 혼자, AI 직원 16명과 게임 같은 가상 사무실 — Claude Code로 만든 판타지 오피스 | 제리랩", ch: "제리랩", level: "보조", note: "가상 사무실 운영과 실패 사례" }
    ],
    '9-6': [
      { id: "QVXWn7_Uw2w", title: "AI하려면 PC 뭘 사야 하죠? 클라우드 vs 에이전트 vs 로컬LLM 총정리", ch: "소울시커 Soul Seeker", level: "대표", note: "용도별 PC 구성 (83분). 가격과 단종 전망은 촬영 시점 의견" }
    ],
    '9-7': [
      { id: "tOzYeGSazac", title: "AI 시대, 공부해야 할까? | 30년간 IT업계에서 버텨온 고인물의 솔직한 마음 | 이음오피스 슬롯바운스 보고 느낀 점", ch: "기술노트with 알렉", level: "대표", note: "30년 경력자의 의견. 통계와 전망은 근거를 확인하지 못함" }
    ],
    '11-1': [
      { id: "YOaOLuXYK_A", title: "내가 만든 소스도 오픈 해야 하는 경우 | 무조건 알아야 하는 오픈 소스 정책", ch: "기술노트with 알렉", level: "대표", note: "라이선스별 의무와 조건이 바뀐 사례" }
    ],
    '11-2': [
      { id: "g2z7yuL_eao", title: "이번 주 GitHub 주목해야 할 저장소 7가지 — 주목할 신규 저장소, 꾸준히 인기 있는 저장소, 주의해야 할 저장소 구별 방법 | 제리랩", ch: "제리랩", start: 385, level: "대표", note: "주의할 저장소 구별법은 6분 25초부터" },
      { id: "RuW2BAtTaa8", title: "2026년 12월 결산, 깃허브를 뒤집은 AI 오픈소스 TOP10 (1위 별 34만 개)", ch: "깃잔디", level: "보조", note: "2026년 오픈소스 결산. 별 수는 12월 4일 기준" }
    ],
    '11-3': [
      { id: "9hXzTmxbkp4", title: "로컬 ComfyUI vs 힉스필드, 게임 그래픽을 두 방법으로 만들어 봤습니다 (2D 도트·3D 캐릭터) | 제리랩", ch: "제리랩", level: "대표", note: "ComfyUI와 Higgsfield를 직접 비교 (개인 사용 기록)" },
      { id: "ZmugrBuT4Yc", title: "AI로 영상 제작, 이미지 만들기 쉽게 만들기", ch: "기술노트with 알렉", level: "보조", note: "Claude에 Higgsfield를 연결하는 과정. 홍보 성격 감안" }
    ],
    '11-4': [
      { id: "E1SvCy-xDiY", title: "AI 도트 캐릭터 만들기, 스프라이트 시트까지 무료 도구 10개 — 클로드 코드 · 코덱스 (2026)", ch: "블루오울", level: "대표", note: "도트와 스프라이트 도구 10개" },
      { id: "o4wdTQ1rHvY", title: "내가 클로드로 3D 캐릭터를 만드는 방법", ch: "개발자함", level: "보조", note: "말로 3D 캐릭터를 다듬는 과정" }
    ],
    '11-5': [
      { id: "kyYqzfQasE0", title: "PPT, 웹사이트는 AI 중 최고입니다. | 젠스파크 AI Genspark 실전 활용 사례 3가지 포함", ch: "기술노트with 알렉", level: "대표", note: "젠스파크 사용 예. 광고라고 밝힌 영상" }
    ],
    '11-6': [
      { id: "5gMY3bIvRgo", title: "탐색기 검색 속도 * 100배 빠른 미친 검색 속도의 탐색기! 로컬 LLM과 RAG까지 | 에브리씽 보다 좋음 ㅋㅋㅋ", ch: "기술노트with 알렉", level: "대표", note: "색인 검색과 로컬 AI. 제작자 본인 프로그램 소개" },
      { id: "9fbzQ3pVwBA", title: "각종 파일 읽기 속도 30배 빠름 - 강력하게 돌아온 패스트 서치 2탄 (C드라이브 용량 정리, 핸드폰 파일 검색)", ch: "기술노트with 알렉", level: "보조", note: "C드라이브 정리 참고. APK 경고 무시는 따라 하지 않기" }
    ],
    '11-7': [
      { id: "9kuXwgkKsVg", title: "스팀 게임 출시 댓글 질문 총정리", ch: "상상개발자", level: "대표", note: "스팀 출시 질문 모음. 법률·세무 검토를 받은 내용은 아님" }
    ],

    // 10장 로컬 AI 챗봇 (2026-12-29 추가, 제목·설명란으로 고름)
    '10-1': [
      { id: 'R5yzRFqEGWE', title: 'AI 구독료 월 60만원 내다가, 내 PC에 로컬 LLM 깔았습니다 (Ollama + Open WebUI)', ch: '혼자 굴리는 AI', start: 129, end: 264, level: '대표', note: 'Ollama와 Open WebUI 설치 흐름' },
      { id: "tQu-AroQsPE", title: "deepseek-r1, gemma3, llama3 보안 걱정 없는 '나만의 로컬 AI' 구축 Ollama & Docker & Open WebUI", ch: "알린이월드 알고리즘 + AI", level: "보조", note: "Ollama, Docker, Open WebUI 설치 순서 (7분, 2025년 영상이라 모델은 최신으로 고르기)" }
    ],
    '10-2': [
      { id: 'x6PAVM2nkio', title: 'AI 에이전트의 정체 | 챗봇과 뭐가 다를까?', ch: '키핑 스튜디오', start: 0, end: 401, level: '대표', note: '챗봇과 에이전트의 차이, 도구 사용, 반복 (5-2·5-8과 연결)' },
      { id: "a7sBtD_7Nh8", title: "[풀버전] AI 챗봇 만드는 가장 쉬운 방법 | Chatling", ch: "시현의 모험 Sihyun Adventure", level: "보조", note: "코드 없이 홈페이지에 챗봇 붙이기. 특정 외부 서비스 소개라 회사 자료는 넣지 않기" }
    ],
    '10-3': [
      { id: "fByrnPIfTNM", title: "인터넷이 안되는 환경에서 AI 챗봇 구현의 모든 것을 보여드리겠습니다. [4편] (Ft. Ollama)", ch: "오토코더", level: "대표", note: "Ollama로 로컬 챗봇 코드를 한 줄씩 설명 (2024년 영상, 모델은 최신으로)" },
      { id: "XxvI28YjvOA", title: "인터넷이 안되는 환경에서 AI 챗봇 구현의 모든 것을 보여드리겠습니다. [5편] (Ft. Ollama)", ch: "오토코더", level: "보조", note: "4편에 이어지는 구현" }
    ],
    '10-4': [
      { id: "k8F_KnM8Wu4", title: "LLM은 일을 하지 않는다, 시킬 뿐이다 | 도구 호출 에이전트의 원리", ch: "신성진 · Work by AX", level: "대표", note: "요청 하나가 도구, 스킬, 반복을 거치는 과정 (4분)" },
      { id: "PrKBMj2GjAQ", title: "MCP와 API의 차이 | MCP vs API 헤깔린다면 꼭 보세요", ch: "기술노트with 알렉", level: '보조', note: "API는 주문서, MCP는 메뉴판" }
    ],
    '10-5': [
      { id: 'KHeoE9_B6jA', title: 'Function Calling(Tool Calling) 원리 쉽게 이해하기', ch: 'YouTube', start: 38, end: 368, level: '대표' },
      { id: "WU2IxeXOywc", title: "How LLM Tool Calling Actually Works (The AI Never Runs Your Code)", ch: "Refactorly", level: "보조", note: "영어. Ollama 로컬 모델로 도구 호출을 처음부터 구현 (2분)" }
    ],
    '10-6': [
      { id: "3HB4GZkpw58", title: "[한영자막] 당신은 에이전트 스킬을 제대로 사용하지 못하고 있습니다", ch: "Tech Bridge", level: "대표", note: "설명을 잘 쓰는 법, 참고 자료와 스크립트까지 묶는 법" },
      { id: 'wKIQbRMZ4Cs', title: '클로드 스킬 이 영상으로 끝! | Subagent, MCP, 스킬 차이', ch: '짐코딩', start: 34, end: 532, level: '보조', note: '스킬이 무엇이고 어떻게 만드는지 (15:18부터는 MCP 비교)' }
    ],
    '10-7': [
      { id: "FEBkne7Nyu4", title: "PWA (Progressive Web App) 개념과 따라만들기", ch: "드림코딩", level: "대표", note: "개념부터 실습까지 (2021년 영상, 설치 조건은 본문 기준)" },
      { id: "MDgb7LR8HVk", title: "바이브코딩 시작할 때 꼭 들어야 하는 웹 vs 웹앱 vs 하이브리드앱 vs 네이티브앱 | 처음 잘 못 선택 두고두고 후회합니다..", ch: "기술노트with 알렉", level: '보조', note: "종류별 장단점. Flutter와 React Native 분류는 본문 기준으로 보기" }
    ],
    '10-8': [
      { id: "hloBklvJC88", title: "깃허브 사용법 총정리, 가입부터 푸시까지 이거 하나로 끝", ch: "90% Mind · AI 테스트랩", level: "대표", note: "GitHub Desktop으로 올리기, 되돌리기, 샘플 가져오기" },
      { id: "S1E3zx3Crxk", title: "비개발자를 위한 깃허브(Github) 사용법 | 내가 만든 스킬, 에이전트 공유하기", ch: "비개발자를 위한 클로드 코드 전도사, 클코형", level: "보조", note: "스킬과 에이전트를 팀과 나누는 방법" },
      { id: "6sBNPvxjyt0", title: "GitHub으로 협업하기 1편 - 깃헙 프로젝트 생성, 이슈 생성, 충돌 해결까지", ch: "제주코딩베이스캠프", level: "심화", note: "이슈, 브랜치, 풀리퀘스트 전체 흐름" }
    ],
    '10-9': [
      { id: 'Cvt4GZayADQ', title: '사내 AI 보안과 데이터 보호 가이드', ch: 'YouTube', start: 196, end: 418, level: '대표' },
      { id: 'ULDIMDuDY3A', title: '프라이빗 로컬 AI 구축하기', ch: 'SBNURI', start: 158, end: 366, level: '보조' }
    ],

    // 8장 추가와 12장 (2026-12-29 추가, 제목·설명란으로 고름)
    '8-11': [
      {"id": "6fc9NAQkcv0", "title": "DNS가 뭔가요? + 도메인, A Record, CName", "ch": "얄팍한 코딩사전", "level": "대표", "note": "도메인과 DNS 기록의 원리 (7분)"},
      {"id": "jz-NL6rhLtM", "title": "How to Add a Custom Domain to GitHub Pages (2026 Complete Guide)", "ch": "Noah Does Coding", "lang": "en", "level": "보조", "note": "GitHub Pages에 내 도메인 연결하는 화면 (12분, 해외 등록 업체 기준)"}
    ],
    '8-12': [
      {"id": "5A_NN2u5JJw", "title": "Python exe 파일 만들기! (ChatGPT & PyInstaller)", "ch": "사회조사분석사 2급 1급 사경환", "level": "대표", "note": "파이썬 프로그램을 exe로 묶는 과정 (28분)"},
      {"id": "dFdCUaRcgrg", "title": "파이썬 exe 파일 만들기 pyinstaller 사용하여 파일 변환", "ch": "프로그래머 김플 스튜디오", "level": "보조", "note": "같은 내용을 7분으로. 2019년 영상이라 화면이 다를 수 있음"}
    ],
    '12-1': [
      {"id": "k8F_KnM8Wu4", "title": "LLM은 일을 하지 않는다, 시킬 뿐이다 | 도구 호출 에이전트의 원리", "ch": "신성진", "level": "대표", "note": "LLM이 직접 못 하는 일과 도구의 역할"}
    ],
    '12-2': [
      {"id": "78GKfb3Nxcs", "title": "AI 쓸 때 자꾸 나오는 API키, 초보자를 위해 가장 쉽게 설명해드립니다.", "ch": "AI에서살아남기2", "level": "대표", "note": "API와 API 키가 무엇인지"},
      {"id": "gCFqpFXY578", "title": "100% 무료! Gemini API 키 발급 (Google AI Studio에서 1분 만에 생성하는 방법)", "ch": "AI 연구노트", "level": "보조", "note": "키 만드는 화면 (3분, 2025년 영상). 무료 한도는 바뀔 수 있음"}
    ],
    '12-3': [
      {"id": "PrKBMj2GjAQ", "title": "MCP와 API의 차이 | MCP vs API 헤깔린다면 꼭 보세요", "ch": "기술노트with 알렉", "level": "대표", "note": "MCP와 API를 나눠 이해하기"},
      {"id": "c7cw9VXw14Q", "title": "엑셀·한글 파일도 AI로 뚝딱! Claude Desktop 클로드 데스크탑으로 Excel, hwpx 자동화하기", "ch": "에어맨", "level": "보조", "note": "데스크톱 앱에 MCP를 붙이는 화면 (8분, 2025년 영상)"}
    ],
    '12-4': [
      {"id": "lk8cEj63geU", "title": "클로드 MCP를 이용해서 자연어로 블렌더 3D 모델링 하기 (초보자용 튜토리얼)", "ch": "AZTechnology", "level": "대표", "note": "블렌더를 대화로 움직이는 전 과정 (13분)"},
      {"id": "c7cw9VXw14Q", "title": "엑셀·한글 파일도 AI로 뚝딱! Claude Desktop 클로드 데스크탑으로 Excel, hwpx 자동화하기", "ch": "에어맨", "start": 75, "level": "보조", "note": "엑셀과 한글 파일 다루기 (1:15부터 연결)"}
    ],
    '12-5': [
      {"id": "1JX_8QjWMeI", "title": "클로드·챗GPT·제미나이 하나로 연결하는 방법", "ch": "Ai가 알고싶다", "level": "대표", "note": "팀장 하나와 직원 둘로 나누고 파일로 넘기는 방법 (12분, 2026년 12월)"},
      {"id": "iNCOuMCzzDg", "title": "클로드 코드 + 코덱스 + 제미나이 동시에 굴리는 멀티 에이전트 시스템", "ch": "AI 치트키", "level": "보조", "note": "실제 시연 세 가지 (17분). 내려받는 코드는 내용을 확인하고 실행"}
    ],
    '12-6': [
      {"id": "XYk8R4ElBxs", "title": "Claude Code(클로드 코드) 팀 에이전트! 이제는 AI끼리 알아서 일한다!", "ch": "G-CREATOR", "level": "대표", "note": "세션들이 할 일 목록과 쪽지로 소통하는 에이전트 팀 (41분)"},
      {"id": "ctBT2kb1rqU", "title": "How to Resume a Claude Code Session: --continue, --resume + 4 Traps", "ch": "Prompt Vidya AI", "lang": "en", "level": "보조", "note": "세션 이어가기와 사라진 세션 찾기 (10분)"}
    ],
    '12-7': [
      {"id": "p8459OglDlw", "title": "멀티 에이전트 오케스트레이션: 혼자서 일하는 AI에서 팀으로", "ch": "인공지능 팟캐스트", "level": "대표", "note": "일을 나누고 결과를 모으는 원리 (20분, hermes agent 예시)"},
      {"id": "8i0HYZq98VI", "title": "Orca IDE 완전정복 | Claude·Codex·Grok 동시에 돌리는 멀티 에이전트 오케스트레이션!", "ch": "배움의 달인 (AI·자동화)", "level": "보조", "note": "역할을 나눠 여러 AI를 돌리는 시연 (35분)"}
    ]
  };

  // A-4: 유튜브 원제목·채널명 25건 정확히 복구 (영상 ID → [원제목, 채널])
  var ORIGINAL = {
    'ZeD8yNMYe-o': ['코딩이란? 프로그래밍 언어? 알고리즘? 기초 개념 정리해드립니다 (ft. 샌드위치 코딩)', '조코딩 JoCoding'],
    '1ID6pfTViXo': ['JSON (존슨) 은 자바스크립트 문법이 아닙니다', '코딩애플'],
    'hVGziS-JFs8': ['오픈 웨이트 vs 오픈소스 AI: 무료 다운로드가 진짜 오픈소스가 아닌 이유', '네오바이트 AI'],
    'vVDIoGS5G9I': ["챗GPT·제미나이 쓸 때 '이것' 모르면 회사 기밀 다 샙니다! AI 보안 수칙 가이드", '커리어인'],
    'Cvt4GZayADQ': ['클로드 AI 업무 보안의 정석은 이겁니다 | 회사 AI 도입 시작 가이드', '시스템빌더 개발곰곰'],
    'NuvwS_VOo28': ['사내 문서 AI가 PDF 표를 못 읽는 이유 3가지 — 마크다운·OCR·청킹으로 고치기', '젊은오빠 | AI 치트키'],
    'KHeoE9_B6jA': ['OpenAI Function Calling : 1. Function Calling이란?', '개발자 유미'],
    'WBwtuUJ7MEw': ['프롬프트 인젝션 | AI를 속이는 숨겨진 명령어, 시험 부정행위도 막을 수 있을까?', 'IT의 답을 터득하다, 아답터'],
    'HXsKNIz0VRk': ['Git과 Github 개념 및 코드 관리 사용 설명서 + VScode에서 사용 방법', '딥스푼 · DeepSpoon'],
    'zJoqLKnq7oM': ['파이썬의 패키지 매니저 pip 사용법', '달레의 코드'],
    'LXJhA3VWXFA': ['도커 한방에 정리 (모든 개발자들이 배워보고 싶어 하는 툴!) + 실습', '드림코딩'],
    'Te_bZCtD9Rs': ['구글 AI 스튜디오 → GitHub → Vercel 수동 배포 방법 | index.html 단일 구조로 오류 없이 배포하기', '한지아 강사'],
    '77ZT6H1Kpa8': ['코딩이 이렇게 쉬웠나? 바이브 코딩 왕기초로 평생 무제한 무료 웹 서비스 개발하기', '조코딩 JoCoding'],
    'cNf5yANqOZk': ['여러 엑셀파일을 하나로 합치기 (나중에 추가된 파일도 자동 취합)', '공대녀의엑셀천재'],
    'jYh-inVe1Hw': ['회의록 정리 1시간 → 5분: 녹음·메모를 결정사항·할 일 표로', 'AI에 날개를 달다'],
    'H0XQfeLPbrc': ['AI로 회의록 쓰는 법 총정리 | 클로바노트 무료 받아쓰기 → ChatGPT 회의록·할 일 표', '브릿지AI에듀'],
    '0gVEfw-AgAg': ['RAG와 오픈소스로 구축하는 사내 전용 로컬 AI (AnythingLLM, LlamaIndex, LangChain 완벽 비교)', '알쓸신잡 AI 이야기'],
    'gryyG_ys4bU': ['두 문서를 비교하여 변경된 내용 쉽게 찾는 방법 - 워드 파일/엑셀 통합 문서 간 비교', '엑셀러TV'],
    'eJRDNYMhvjk': ['오토캐드 도면 비교하기 _ 쉽고 정확한 도면 비교하기는 이렇게 하세요! [AutoCAD]', '커피나무설계실'],
    'oSdm1OBEdB8': ['오토캐드스마트 블록 탐지 dwg 도면 비교 | AutoCAD 이렇게 쓰세요!', '오토데스크코리아'],
    'RjSZun-tIBA': ['클로드 스킬의 실체, 에이전트 보다 스킬 사용이 좋을 때, 클로드 스킬 만들기', '기술노트with 알렉'],
    'tPwVIxUhddM': ['파이썬을 이용한 웹 로그 분석 IP 추출과 시각화 with ChatGTP', '보안프로젝트'],
    'sMhz4K11NZ0': ['Outlook 메일 첨부파일 저장 자동화(MS Power Automate Desktop, RPA)', '업무의 잔머리'],
    'l4AxicCAOxE': ['Power Automate - 이메일 첨부 파일 자동으로 저장하기', '유앤더스 아카데미'],
    '36nCy4kTD64': ['AI 도입했는데 왜 성과가 안 보일까? ROI·ROE·ROF로 보는 AI의 진짜 가치', 'AI 전환공식 김건우']
  };

  Object.keys(VIDEO_MAP).forEach(function (uid) {
    VIDEO_MAP[uid].forEach(function (v) {
      if (ORIGINAL[v.id]) {
        v.title = ORIGINAL[v.id][0];
        v.ch = ORIGINAL[v.id][1];
      }
    });
    if (W.UNITS[uid]) {
      W.UNITS[uid].videos = VIDEO_MAP[uid];
    }
  });
})(window.WIKI);