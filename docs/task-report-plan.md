# 🧠 Task Unit: AI Report (Phase 2 - Feature B)

**Role**: AI Integration Agent
**Objective**: Gemini API 연동 및 해석 리포트 생성/조회 기능 구현.

## 1. 개요
축적된 데이터를 바탕으로 의미 있는 해석을 제공하는 핵심 차별화 기능입니다. 외부 API 연동과 프롬프트 엔지니어링이 필요합니다.

## 2. 선행 조건
- **Phase 1 (Foundation)** 완료 필수.
- **Phase 2 (Intake)** 데이터가 일부 쌓여야 테스트 가능 (Mock 데이터 활용 가능).

## 3. 세부 작업 목록 (Checklist)

### 3.1 Gemini 연동 (`utils/ai/gemini.ts`)
- [ ] Google Gemini API 호출 로직 구현.
- [ ] 프롬프트 템플릿 작성 (톤앤매너: 친절, 관찰, 부정어 금지).

### 3.2 Server Actions (`actions/report.ts`)
- [ ] `generateReport()`: 최근 3~7일 `intake_logs`, `condition_logs` 조회 -> AI 요약 요청 -> `ai_reports` 저장.
- [ ] `getReports()`: 생성된 리포트 목록 조회.

### 3.3 UI 컴포넌트 (`components/features/report`)
- [ ] `ReportList`: 리포트 카드 리스트 뷰.
- [ ] `ReportDetail`: 리포트 상세 내용 뷰어 (Markdown 렌더링).

### 3.4 리포트 페이지 (`app/reports/page.tsx`)
- [ ] 리포트 목록 및 상세 보기 라우팅.
- [ ] (옵션) 컨디션 메모 입력 폼 (`condition_logs` 쓰기) 추가 구현.

## 4. 참고 문서
- `docs/software_design.md` (5.2 AI 파이프라인, 3.1 ERD)
- `docs/user_stories.md` (US 4.x AI 의미 해석)
