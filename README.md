# HRD Game

HRD 교육용 미션 스탬프 수집 게임

## 주요 기능

- 로그인 시스템 (관리자/일반 사용자)
- 미션 목록 및 스탬프 수집
- 관리자 대시보드 (미션 승인/관리)
- Google Sheets 연동 (데이터 저장)

## 기술 스택

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Google Sheets API

---

## 환경 설정 (필수)

### 1. 저장소 클론

```bash
git clone git@github.com:Aisahub/HRD_Game.git
cd HRD_Game
npm install
```

### 2. 환경변수 설정

`.env.example` 파일을 복사해서 `.env.local` 생성:

```bash
cp .env.example .env.local
```

`.env.local` 파일에 실제 값 입력:

| 변수명 | 설명 | 받는 곳 |
|--------|------|---------|
| `GOOGLE_SHEET_ID` | Google Spreadsheet ID | 팀 내부 공유 |
| `GOOGLE_SERVICE_ACCOUNT_JSON` | 서비스 계정 JSON | 팀 내부 공유 |

> 환경변수 값은 Slack 또는 팀 노션에서 별도 공유받으세요.

### 3. 개발 서버 실행

```bash
npm run dev
```

http://localhost:3000 접속

---

## Vercel 배포 시 환경변수

Vercel 대시보드 → Settings → Environment Variables에서 동일한 환경변수 설정 필요

---

## 프로젝트 구조

```
src/
├── app/
│   ├── admin/          # 관리자 페이지
│   ├── api/            # API 라우트
│   ├── login/          # 로그인 페이지
│   ├── missions/       # 미션 목록
│   └── my-stamps/      # 내 스탬프
├── components/         # 공통 컴포넌트
└── lib/                # 유틸리티 (Google Sheets, 인증)
```

---

## 문의

문제 발생 시 팀 Slack 채널에서 문의
