# 🤝 Multi-Agent Task Integration Guide

## 1. 협업 프로세스 및 Phase 정의

충돌 방지와 효율적인 개발을 위해, 프로젝트를 **순차적 단계(Phase 1)**와 **병렬적 단계(Phase 2)**로 나눕니다.

### 🛑 Phase 1: Foundation (Sequential)
- **담당**: Foundation Agent
- **목표**: 프로젝트 골격 및 공통 자원 생성.
- **규칙**: 이 단계가 완료되기 전까지 다른 Agent는 코드를 작성하지 않습니다. (설계 리뷰는 가능)
- **완료 기준**:
    - Git Repository에 Next.js 프로젝트 세팅 완료.
    - Supabase 테이블 생성 완료.
    - 인증(Auth) 시스템 동작 확인.

### 🚀 Phase 2: Feature Implementation (Parallel)
- **담당**: Intake Agent, Report Agent, History Agent
- **목표**: 각 기능 단위 병렬 개발.
- **규칙**:
    1. **공통 파일 수정 금지**: `app/layout.tsx`, `globals.css` 등은 원칙적으로 수정하지 않습니다. 꼭 필요하면 Foundation Agent에게 요청하거나, 별도 격리된 스타일 모듈을 사용합니다.
    2. **서로 다른 폴더 사용**:
        - Intake: `components/features/intake/`, `actions/intake.ts`
        - Report: `components/features/report/`, `actions/report.ts`
        - History: `components/features/history/`
    3. **DB 스키마 변경 금지**: 이미 `schema.sql`로 정의된 테이블 구조를 준수합니다.

---

## 2. Agent별 프롬프트 가이드

각 Agent에게 작업을 지시할 때 다음 프롬프트를 서두에 붙여주세요.

### 🏗️ Foundation Agent Prompt
```markdown
당신은 **Foundation Agent**입니다. 프로젝트의 초기 세팅과 핵심 인프라를 담당합니다.
참고해야 할 문서는 다음과 같습니다:
1. `docs/PRD.md`: 전체 제품의 목적 이해
2. `docs/software_design.md`: 기술 스택 및 DB 스키마 정의 (반드시 준수)
3. `docs/task-foundation-plan.md`: 당신이 수행해야 할 구체적인 작업 체크리스트

**주의사항**:
- 공통 레이아웃과 전역 스타일(Tailwind 설정)을 견고하게 잡아주세요.
- 다른 Agent들이 작업을 시작할 수 있도록 폴더 구조(`components/features/`, `actions/` 등)를 미리 생성해두세요.
```

### 💧 Intake Agent Prompt
```markdown
당신은 **Intake Feature Agent**입니다. 물 섭취 기록 기능을 담당합니다.
Phase 1에서 생성된 프로젝트 위에서 작업합니다.
참고해야 할 문서는 다음과 같습니다:
1. `docs/software_design.md`: UI 컨셉 및 데이터 흐름
2. `docs/task-intake-plan.md`: 당신의 작업 체크리스트

**주의사항**:
- `components/features/intake/` 폴더 내에서 컴포넌트를 작업하세요.
- `actions/intake.ts` 외의 다른 서버 액션 파일은 건드리지 마세요.
- 메인 페이지(`app/(main)/page.tsx`) 수정 시, 다른 섹션(History 등) 영역을 침범하지 않도록 주의하세요 (컴포넌트 단위로 분리).
```

### 🧠 Report Agent Prompt
```markdown
당신은 **Report Agent**입니다. Gemini API를 연동하고 리포트를 생성/조회하는 기능을 담당합니다.
참고해야 할 문서는 다음과 같습니다:
1. `docs/software_design.md`: AI 파이프라인 구조 및 리포트 테이블 정의
2. `docs/task-report-plan.md`: 당신의 작업 체크리스트

**주의사항**:
- API Key는 환경 변수로 관리하세요.
- `components/features/report/` 폴더를 사용하세요.
- AI 리포트 생성은 시간이 걸릴 수 있으므로, 로딩 처리를 고려하세요.
```

### 📅 History Agent Prompt
```markdown
당신은 **History Agent**입니다. 과거 기록의 시각화(타임라인/캘린더)를 담당합니다.
참고해야 할 문서는 다음과 같습니다:
1. `docs/software_design.md`: 타임라인 디자인 컨셉
2. `docs/task-history-plan.md`: 당신의 작업 체크리스트

**주의사항**:
- 데이터를 읽기(Read)만 수행하고, 쓰기(Write) 작업은 하지 않는 것이 원칙입니다.
- `components/features/history/` 폴더를 사용하세요.
- 날짜 계산 라이브러리가 필요하면 `date-fns`를 권장합니다 (설치 전 확인).
```

---

## 3. 충돌 방지 전략 (Conflict Resolution)

1. **폴더 격리 (Folder Isolation)**: 기능별로 `features/{feature_name}` 폴더를 엄격히 구분합니다.
2. **파일명 컨벤션**:
    - 컴포넌트: `PascalCase.tsx`
    - 유틸/액션: `camelCase.ts`
3. **공통 의존성**:
    - `shadcn/ui` 컴포넌트 추가가 필요한 경우, `Foundation Agent`가 선행 설치했는지 확인하고, 없다면 설치하되 `components/ui` 폴더 내 파일 변경을 최소화합니다.
