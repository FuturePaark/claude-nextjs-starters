---
description: 'Next.js 프로젝트 컨벤션 기준으로 변경된 코드를 리뷰합니다'
allowed-tools:
  [
    'Bash(git diff:*)',
    'Bash(git status:*)',
    'Bash(git log:*)',
    'Read',
    'Glob',
    'Grep',
    'mcp__ide__getDiagnostics',
  ]
---

# Claude 명령어: Review

현재 변경된 코드를 Next.js / 프로젝트 컨벤션 기준으로 분석하고 리뷰합니다.

## 사용법

```
/review
```

## 프로세스

1. `git diff` 로 스테이지되지 않은 변경사항, `git diff --staged` 로 스테이지된 변경사항 수집
2. IDE 진단 정보(`getDiagnostics`)로 타입/린트 오류 확인
3. 아래 체크리스트 기준으로 분석
4. 카테고리별로 리뷰 결과 출력

## 체크리스트

### Next.js App Router

- [ ] `"use client"` 가 불필요하게 추가된 Server Component는 없는지
- [ ] Server Component에서 브라우저 전용 API(window, document 등)를 직접 사용하지 않는지
- [ ] Client Component에서 async/await를 직접 사용하지 않는지
- [ ] `use server` 액션은 별도 파일 또는 함수 상단에 선언되었는지
- [ ] `loading.tsx`, `error.tsx`, `not-found.tsx` 누락 여부

### 컴포넌트 품질

- [ ] className 병합에 `cn()` 유틸리티를 사용하는지 (문자열 직접 연결 금지)
- [ ] Props에 TypeScript 타입/인터페이스가 명시되어 있는지
- [ ] 불필요한 `useEffect`, `useState` 사용은 없는지 (파생 상태 등)
- [ ] 컴포넌트가 단일 책임 원칙을 지키는지 (너무 많은 역할 수행 여부)

### 폼 & 유효성 검사

- [ ] 폼에 `react-hook-form` + `zod` 스키마가 적용되었는지
- [ ] 스키마는 `lib/validators.ts`에 정의되어 있는지 (컴포넌트 내부 인라인 정의 금지)
- [ ] 에러 메시지가 사용자 친화적으로 작성되었는지

### 성능

- [ ] 큰 컴포넌트나 라이브러리에 `dynamic()` 동적 임포트가 적용되었는지
- [ ] 이미지에 Next.js `<Image>` 컴포넌트를 사용하는지 (`<img>` 태그 직접 사용 금지)
- [ ] 불필요한 리렌더링을 유발하는 패턴은 없는지 (인라인 객체/함수 props 등)

### 접근성 (a11y)

- [ ] 인터랙티브 요소에 적절한 aria 속성이 있는지
- [ ] 이미지에 `alt` 속성이 있는지
- [ ] 폼 입력 필드에 `label`이 연결되어 있는지
- [ ] 키보드 포커스가 논리적 순서로 동작하는지

### 보안

- [ ] `dangerouslySetInnerHTML` 사용 여부 (XSS 위험)
- [ ] 환경변수에 민감한 값이 클라이언트에 노출되지 않는지 (`NEXT_PUBLIC_` 접두사 주의)
- [ ] API 라우트에 입력값 유효성 검사가 있는지

### 코드 스타일

- [ ] 들여쓰기 2칸 준수
- [ ] 컴포넌트/파일명 PascalCase, 유틸/훅 camelCase 준수
- [ ] 사용하지 않는 import, 변수, 함수가 없는지

## 출력 형식

리뷰 결과는 아래 형식으로 출력합니다:

```
## 코드 리뷰 결과

### ✅ 잘된 점
- ...

### ⚠️ 개선 권장
- [파일명:라인] 문제 설명 → 제안 내용

### 🚨 반드시 수정
- [파일명:라인] 문제 설명 → 수정 방법

### 📋 요약
전체 변경사항에 대한 한 줄 총평
```

## 참고사항

- 변경사항이 없으면 `git status` 기준으로 현재 상태만 안내
- 리뷰는 지적이 아닌 개선 제안 형태로 작성
- 심각도: 🚨 반드시 수정 → ⚠️ 개선 권장 → 💡 참고 사항
