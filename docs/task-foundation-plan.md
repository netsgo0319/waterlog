# 🏗️ Task Unit: Foundation & Auth (Phase 1)

**Role**: Lead Architect / Foundation Agent
**Objective**: 프로젝트 초기 설정, DB 스키마 적용, 공통 레이아웃 및 인증 구현.

## 1. 개요
이 작업은 모든 후속 작업의 기반이 됩니다. Next.js 프로젝트를 초기화하고, Supabase와 연동하며, 디자인 시스템(Tailwind)과 기본 레이아웃을 잡습니다.

## 2. 세부 작업 목록 (Checklist)

### 2.1 프로젝트 초기화
- [ ] Next.js 14+ (App Router) 설치 (TypeScript, Tailwind, ESLint 포함).
- [ ] `lucide-react`, `clsx`, `tailwind-merge` 등 필수 라이브러리 설치.
- [ ] 환경 변수 설정 (`.env.local`): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

### 2.2 Database & Supabase 설정
- [ ] `supabase/schema.sql` 작성 (문서 `docs/software_design.md` 참고).
    - `users`, `intake_logs`, `condition_logs`, `ai_reports` 테이블 생성 SQL.
- [ ] Supabase Client 유틸리티 구현 (`utils/supabase/client.ts`, `server.ts`).

### 2.3 인증 (Auth) 구현
- [ ] 로그인 페이지 (`app/login/page.tsx`): 이메일 매직링크 또는 패스워드 로그인.
- [ ] Auth Server Actions (`actions/auth.ts`): 로그인, 회원가입, 로그아웃 처리.
- [ ] 미들웨어 (`middleware.ts`): 세션 관리 및 보호된 라우트 리다이렉션.

### 2.4 공통 레이아웃 및 스타일
- [ ] `app/layout.tsx`: 폰트(Inter/Pretendard 권장), 메타데이터 설정.
- [ ] `components/ui/`: 기본 버튼, 카드, 인풋 등 Shadcn UI 스타일 컴포넌트 세팅.
- [ ] 모바일 대응 레이아웃 확인 (Max-width 제한 등).

## 3. 결과물
- 실행 가능한 Next.js 앱.
- 로그인/로그아웃이 동작하는 상태.
- DB에 테이블이 생성된 상태.

## 4. 참고 문서
- `docs/software_design.md` (기술 스택, DB 스키마)
- `docs/user_stories.md` (US 1.x 인증 관련)
