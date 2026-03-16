---
name: project_architecture
description: 프로젝트 아키텍처, 컴포넌트 구조, 설계 결정 사항 요약 (Next.js 16 App Router SaaS 스타터킷)
type: project
---

## 기술 스택
- Next.js 16 App Router + React 19
- TypeScript (strict mode)
- Tailwind CSS v4 + shadcn/ui (radix-nova 스타일)
- react-hook-form + zod (lib/validators.ts에 스키마 중앙 관리)
- @tanstack/react-table v8 (DataTable 컴포넌트)
- next-themes (다크/라이트 모드, ThemeToggle에 mounted 패턴 적용)
- sonner (토스트 알림)
- date-fns v4 (한국어 locale 적용)

## 컴포넌트 구조 결정
- `components/ui/` — shadcn/ui 원본 컴포넌트 (직접 수정 금지)
- `components/layout/` — Header, Footer(Server), Sidebar/MobileSidebar/SidebarNav(Client), DashboardHeader(Client)
- `components/common/` — ThemeProvider, ThemeToggle, PageHeader, LoadingSpinner, EmptyState
- `components/forms/` — PasswordInput, SearchInput (Input 위에 래퍼), AppFormField (범용 FormField 래퍼)
- `components/dashboard/` — StatCard, DataTable
- `lib/` — utils.ts(cn), validators.ts(Zod 스키마), format.ts(date-fns)
- `hooks/` — useDebounce, useMediaQuery, useTheme(re-export)

## 서버/클라이언트 컴포넌트 분리
- 레이아웃(app/layout, dashboard/layout, auth/layout): Server Component
- 폼 포함 페이지(login, register, settings): "use client"
- 데이터 테이블 포함 페이지(users): "use client"
- 아이콘 전용 정적 페이지(home, analytics, dashboard): Server Component

## 알려진 패턴
- Badge 트렌드 색상은 cn()으로 조건부 적용 (emerald/red)
- formatRelative: Dashboard page에서 서버 컴포넌트인데 Date.now() 호출 → 빌드 시점 정적 값 문제 있음
- AppFormField는 현재 실제 폼 페이지에서 미사용 (login/register/settings는 shadcn FormField 직접 사용)

**Why:** 전체 코드 리뷰 2026-03-16에 수행하여 파악한 아키텍처
**How to apply:** 컴포넌트 추가/수정 제안 시 이 구조를 기준으로 적절한 디렉토리와 Server/Client 여부를 판단한다
