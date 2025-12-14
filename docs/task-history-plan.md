# 📅 Task Unit: History & Dashboard (Phase 2 - Feature C)

**Role**: Frontend/Visualization Agent
**Objective**: 과거 기록을 시각적으로 확인하는 타임라인/캘린더 뷰 구현.

## 1. 개요
Google Calendar 스타일의 타임라인을 통해 사용자가 자신의 패턴을 직관적으로 파악하게 합니다.

## 2. 선행 조건
- **Phase 1 (Foundation)** 완료 필수.
- **Phase 2 (Intake)** 기능과 병렬 진행 가능하나, 데이터 구조 합의 필요.

## 3. 세부 작업 목록 (Checklist)

### 3.1 UI 컴포넌트 (`components/features/history`)
- [ ] `TimelineView`: 하루 24시간 축에 섭취 시점을 아이콘으로 배치.
- [ ] `CalendarView`: 월간 달력에 섭취 빈도를 히트맵 등 간략 정보로 표시.

### 3.2 Data Fetching (`lib/data/history.ts`)
- [ ] 날짜 범위(주간/월간)에 따른 `intake_logs` 조회 쿼리 최적화.

### 3.3 대시보드 통합 (`app/(main)/page.tsx` or `app/history/page.tsx`)
- [ ] 메인화면 중앙에 타임라인 뷰 배치 (오늘 날짜).
- [ ] 날짜 네비게이션 (< 어제 | 오늘 | 내일 >) 구현.

## 4. 참고 문서
- `docs/software_design.md` (4.1 디자인 컨셉, 4.2 화면 구성)
- `docs/user_stories.md` (US 3.x 기록 조회)
