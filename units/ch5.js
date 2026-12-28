// ... existing code ...
      { step: '02 · 비밀 금고 파일', title: '`.env` 파일 + `os.getenv()` + 발급 직후 1회 복사!', desc: '대부분의 AI API 키(`sk-...`)는 <strong>발급 직후 딱 1번만</strong> 화면에 표시되며 만료일(예: 30일)이 걸린 경우도 있습니다. 생성 즉시 복사해 `.env`에 보관하고, 화면 캡처·블로그·단톡방에는 절대 붙여넣지 마세요.', ex: '금고 비유: 코드에는 "금고의 `MY_AI_API_KEY` 칸을 열어라"라는 지시만 적고 진짜 열쇠는 내 PC `.env`에만 둡니다.' },
// ... existing code ...
      mkTool('OS 환경변수 & API 월 예산 한도', 'Windows 환경변수 + API Hard Budget Cap', ['필수 안전망', '기본 내장', '윈도우 실행 가능'],
        'API 요금 폭탄은 1회 단가가 아니라 **`사용자 × 요청 × 에이전트 × 재시도`**의 곱셈으로 발생합니다. 자동화 전 반드시 API 콘솔에 **월 최대 지출 한도(Hard Budget Cap)**와 호출 제한(Rate Limit)을 먼저 걸어두세요.',
        '무한 루프나 예기치 않은 키 유출·에이전트 재시도 폭증 시 과금 사고를 이중으로 차단할 때',
        'API 결제 설정에서 월 한도(예: $5~$10)와 이메일 알림을 먼저 설정하고, 코드에도 최대 재시도 횟수 상한을 두세요.',
        '프론트엔드 HTML/JS 파일은 브라우저에 코드가 공개되므로 비밀 API 키를 프론트 코드에 넣지 마세요!'),
// ... existing code ...
        heroRows: [
          { k: 'API 키 발급 직후 3원칙', v: '① 생성 직후 <code>sk-...</code>는 <strong>딱 1번만 표시</strong>되므로 즉시 <code>.env</code>에 보관(만료일 메모) ② <strong>캡처·블로그·단톡방 공유 절대 금지</strong> ③ 코드에는 <code>os.getenv("키이름")</code>만 기재.' },
          { k: '`.gitignore`의 한계 & 요금 곱셈 방지!', v: '이미 커밋한 <code>.env</code>는 <strong><code>git rm --cached .env</code></strong>로 추적을 끊어야 합니다. 또한 API 과금은 <strong><code>사용자 × 요청 × 에이전트 × 재시도</code></strong> 곱셈으로 폭증하므로 <strong>월 예산 상한(Hard Cap) + 호출 제한</strong>을 먼저 거세요.' },
          { k: '유출 시 1순위 응급처치', v: '실수로 원격 저장소에 키가 올라갔다면 커밋 삭제보다 <strong>먼저 AI·클라우드 콘솔에서 그 키를 즉시 폐기(Revoke)하고 새 키를 재발급</strong>하세요!' }
        ],
// ... existing code ...