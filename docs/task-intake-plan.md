# 💧 Task Unit: Intake Feature (Phase 2 - Feature A)

**Role**: Frontend/Feature Agent
**Objective**: 물 섭취 기록 기능 구현 (메인 대시보드의 입력 부분).

## 1. 개요
사용자가 가장 빈번하게 사용하는 물 섭취 기록 기능을 개발합니다. 클릭 한 번으로 기록되어야 하며, 즉각적인 피드백(Optimistic UI)이 중요합니다.

## 2. 선행 조건
- **Phase 1 (Foundation)** 완료 필수. (`users`, `intake_logs` 테이블 존재해야 함).

## 3. 세부 작업 목록 (Checklist)

### 3.1 UI 컴포넌트 개발 (`components/features/intake`)
- [ ] `IntakeButton`: 물 섭취 버튼 (Full/Half/Sip 아이콘 및 라벨).
- [ ] `DailySummary`: 오늘 마신 횟수/빈도 간단 표시.

### 3.2 Server Actions (`actions/intake.ts`)
- [ ] `logIntake(amountLevel)`: Supabase `intake_logs`에 insert.
- [ ] `deleteIntake(logId)`: 실수로 기록한 로그 삭제.

### 3.3 메인 페이지 통합 (`app/(main)/page.tsx`)
- [ ] 메인 화면에 버튼 배치.
- [ ] `useOptimistic` 훅 등을 활용하여 네트워크 지연 없는 UI 반응 구현.
- [ ] 오늘 날짜의 기록을 실시간으로 반영하여 표시.

## 4. 참고 문서
- `docs/software_design.md` (2.2 데이터 흐름, 4.2 메인 대시보드)
- `docs/user_stories.md` (US 2.x 물 섭취 기록)
