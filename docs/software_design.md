# 🏗️ 소프트웨어 설계 문서 (Software Design Document)

## 1. 기술 스택 (Tech Stack)

| 구분 | 기술 | 설명 |
|---|---|---| 
| **Frontend** | **Next.js 14+ (App Router)** | React 프레임워크, 서버 사이드 렌더링 및 정적 생성 지원 |
| | **Tailwind CSS** | 유틸리티 우선 CSS 프레임워크, 빠르고 일관된 스타일링 |
| | **Lucide React** | 깔끔하고 모던한 아이콘 라이브러리 |
| **Backend** | **Next.js Server Actions** | 별도의 API 서버 없이 백엔드 로직 처리 |
| | **Supabase** | BaaS (Backend as a Service). 인증(Auth), 데이터베이스(Postgres), 스토리지 제공 |
| **AI** | **Google Gemini API** | 비정형 데이터(로그, 컨디션) 해석 및 리포트 생성 (gemini-1.5-flash 권장) |
| **Deployment** | **Vercel** | Next.js 최적화 배포 플랫폼 |

---

## 2. 아키텍처 (Architecture)

### 2.1 시스템 아키텍처 다이어그램

```mermaid
graph TD
    Client["Client (Browser/Mobile)"]
    Server["Next.js Server (Vercel)"]
    DB[("Supabase (PostgreSQL)")]
    Auth["Supabase Auth"]
    Gemini["Google Gemini API"]

    Client -- "1. 요청 (Request)" --> Server
    Client -- "2. 인증 (Auth)" --> Auth
    Server -- "3. 데이터 조회/저장 (Query)" --> DB
    Server -- "4. 리포트 생성 요청 (Prompt)" --> Gemini
    Gemini -- "5. 해석 결과 반환 (Response)" --> Server
    Server -- "6. 응답 (UI Update)" --> Client
```

### 2.2 데이터 흐름
1. **사용자 행동**: 사용자가 클라이언트에서 물 섭취 버튼을 클릭하거나 페이지를 조회합니다.
2. **서버 처리**: Next.js Server Actions가 요청을 받아 Supabase와 통신하여 데이터를 읽거나 씁니다.
3. **AI 분석**: 리포트 생성 요청 시, 서버는 축적된 데이터를 Gemini API에 전송하여 자연어 해석을 요청합니다.
4. **결과 반환**: 생성된 리포트는 DB에 저장되고 사용자에게 보여집니다.

---

## 3. 데이터베이스 설계 (Database Schema)

Supabase PostgreSQL을 사용하며, 주요 테이블은 다음과 같습니다.

### 3.1 ERD (Entity Relationship Diagram)

```mermaid
erDiagram
    users ||--o{ intake_logs : writes
    users ||--o{ condition_logs : writes
    users ||--o{ ai_reports : receives

    users {
        uuid id PK "Supabase Auth ID"
        string email
        timestamp created_at
    }

    intake_logs {
        bigint id PK
        uuid user_id FK
        string amount_level "섭취량 (High/Mid/Low)"
        timestamp created_at "기록 시간"
    }

    condition_logs {
        bigint id PK
        uuid user_id FK
        text content "컨디션/피로도 메모"
        timestamp created_at
    }

    ai_reports {
        bigint id PK
        uuid user_id FK
        text content "AI 해석 결과 Markdown"
        date start_date "분석 시작일"
        date end_date "분석 종료일"
        timestamp created_at
    }
```

### 3.2 테이블 상세
- **users**: Supabase Auth의 `auth.users`와 연동되는 사용자 정보 테이블 (필요 시 `public.users`로 메타데이터 확장).
- **intake_logs**: 버튼 클릭 시 `amount_level` (예: `FULL`, `HALF`, `SIP`)과 타임스탬프만 저장. 수치(ml)는 저장하지 않음.
- **condition_logs**: 사용자가 선택적으로 남기는 짧은 메모. 리포트 생성의 맥락(Context)으로 활용.
- **ai_reports**: Gemini가 생성한 주간/비정기 리포트 텍스트.

---

## 4. 프론트엔드 설계 (Frontend Design)

### 4.1 디자인 컨셉
- **"Google Calendar" 스타일**: 시간의 흐름을 시각적으로 보여주는 타임라인/캘린더 뷰 중심.
- **미니멀리즘**: 불필요한 장식 배제, 데이터와 해석 메시지에 집중.
- **반응형 (Responsive)**: 데스크탑에서는 월간/주간 뷰, 모바일에서는 일간/주간 뷰 최적화.

### 4.2 주요 화면 구성 (Wireframe Concepts)

#### A. 메인 대시보드 (Home)
- **Top**: 날짜 네비게이션, 현재 상태 요약.
- **Center**:
    - **타임라인 뷰**: 하루 일과 중 언제 물을 마셨는지 아이콘/블록으로 표시.
    - **로그 버튼**: 하단 플로팅 버튼(FAB) 또는 눈에 띄는 위치에 '한 잔 마심', '반 잔 마심' 버튼 배치.
- **Interaction**: 버튼 클릭 시 즉각적인 햅틱/애니메이션 피드백 (로딩 없이 Optimistic Update).

#### B. 리포트 페이지 (Reports)
- **Card Layout**: 생성된 AI 리포트들이 카드 형태로 나열.
- **Detail View**: 리포트 클릭 시 상세 내용(텍스트 위주) 표시. 중요한 문장은 **Bold** 처리.

#### C. 로그인/설정 (Auth/Settings)
- 이메일 로그인, 로그아웃.
- 알림 설정 (Opt-in).

### 4.3 컴포넌트 구조 (Components)
- `shared/`
    - `Button`, `Card`, `Modal`: 공통 UI 요소 (Shadcn UI 스타일 권장).
- `features/intake/`
    - `IntakeButton`: 섭취 기록 버튼.
    - `IntakeTimeline`: 하루 섭취 기록 시각화.
- `features/report/`
    - `ReportCard`: 리포트 미리보기 카드.
    - `ReportViewer`: 리포트 상세 뷰어.

---

## 5. 백엔드 설계 (Backend Design)

### 5.1 API / Server Actions
Next.js App Router의 Server Actions를 적극 활용합니다.

- **Intake Actions**
    - `logIntake(amount)`: 물 섭취 기록 추가.
    - `deleteIntake(id)`: 실수로 기록한 내역 삭제.
- **Report Actions**
    - `generateReport()`: (Cron 또는 사용자 요청) 최근 데이터를 조회하여 Gemini API 호출 후 리포트 저장.
    - `getReports()`: 리포트 목록 조회.

### 5.2 AI 파이프라인 (Gemini Integration)
1. **Prompt Engineering**:
    - Role: "너는 친절하고 관찰력 있는 건강 비서야."
    - Input: 최근 7일간의 `intake_logs` (시간대, 빈도), `condition_logs` (텍스트).
    - Constraint: 부정적 단어 사용 금지, 격려와 관찰 위주, ~200자 내외.
2. **Processing**:
    - Gemini 호출 결과를 파싱하여 `ai_reports` 테이블에 저장.
