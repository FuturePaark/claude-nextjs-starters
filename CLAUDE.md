# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 개발 명령어

```bash
npm run dev      # 개발 서버 실행 (http://localhost:3000)
npm run build    # 프로덕션 빌드
npm run start    # 프로덕션 서버 실행
npm run lint     # ESLint 실행
```

## 아키텍처 개요

Next.js 16 App Router 기반의 SaaS/대시보드 스타터 템플릿.

### 라우트 구조

| 경로 | 레이아웃 | 설명 |
|------|----------|------|
| `/` | Root | 랜딩 페이지 |
| `/(auth)/login` | 중앙 정렬 | 로그인 폼 |
| `/(auth)/register` | 중앙 정렬 | 회원가입 폼 |
| `/dashboard` | 사이드바+헤더 | 대시보드 메인 |
| `/dashboard/users` | 사이드바+헤더 | 사용자 관리 |
| `/dashboard/analytics` | 사이드바+헤더 | 분석 |
| `/dashboard/settings` | 사이드바+헤더 | 설정 |
| `/examples` | Root | 컴포넌트 쇼케이스 |

라우트 그룹 `(auth)`는 인증 페이지에 별도 레이아웃 적용, `dashboard`는 사이드바 레이아웃 공유.

### 컴포넌트 구조

- `components/ui/` — shadcn/ui 기반 기본 UI 컴포넌트 (버튼, 카드, 다이얼로그 등 27개+)
- `components/layout/` — Header, Footer, Sidebar, DashboardHeader 레이아웃 컴포넌트
- `components/common/` — ThemeProvider, PageHeader 등 공통 컴포넌트
- `components/dashboard/` — StatCard, DataTable 등 대시보드 전용 컴포넌트
- `components/forms/` — PasswordInput, FormField, SearchInput 등 폼 전용 컴포넌트

### 핵심 라이브러리

- **폼**: `react-hook-form` + `zod` (스키마는 `lib/validators.ts`에 정의)
- **스타일**: Tailwind CSS v4 + shadcn/ui (radix-nova 스타일)
- **아이콘**: `lucide-react`
- **테마**: `next-themes` (다크/라이트 모드)
- **알림**: `sonner` (토스트)
- **날짜**: `date-fns`

### 유틸리티

- `lib/utils.ts` — `cn()` 헬퍼 (clsx + tailwind-merge)
- `lib/validators.ts` — Zod 스키마 (`loginSchema`, `registerSchema`, `profileSchema`)
- `lib/format.ts` — 날짜 포맷 유틸리티
- `hooks/` — `useDebounce`, `useMediaQuery`, `useTheme` 커스텀 훅

## 개발 규칙

- shadcn/ui 컴포넌트 추가: `npx shadcn@latest add <component>`
- 새 컴포넌트는 `"use client"` 지시어를 명시적으로 선언
- 클래스 병합은 항상 `cn()` 유틸리티 사용
- 폼 유효성 검사는 `lib/validators.ts`의 Zod 스키마 활용
