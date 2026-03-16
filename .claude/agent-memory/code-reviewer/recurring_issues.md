---
name: recurring_issues
description: 2026-03-16 전체 코드 리뷰에서 발견된 반복 이슈 패턴 및 주의 사항
type: project
---

## 반복적으로 발견되는 이슈

### 1. console.log 미제거
- login/page.tsx, register/page.tsx, settings/page.tsx의 onSubmit에 console.log(values) 잔존
- 프로덕션 빌드 전 반드시 제거 또는 로깅 라이브러리로 교체 필요

### 2. 서버 컴포넌트에서 동적 Date 사용
- dashboard/page.tsx: Server Component인데 recentActivities 배열에 `new Date(Date.now() - ...)` 사용
- 빌드 시 정적으로 평가되어 서버/클라이언트 hydration 불일치 또는 stale 데이터 발생 가능
- "use client" 추가 또는 고정 날짜 문자열 사용 권장

### 3. 배열 index를 key로 사용
- dashboard/page.tsx: recentActivities.map에서 key={index} 사용
- 데이터 재정렬/필터링 시 React 렌더링 오류 가능 → 고유 ID 필드 사용 권장

### 4. href="#" 미완성 링크
- login/page.tsx: 비밀번호 찾기 링크가 href="#"로 처리
- footer.tsx: #pricing, #changelog, #blog, #support, #privacy, #terms 등 미구현 앵커 다수

### 5. 로그아웃/네비게이션 기능 미구현
- dashboard-header.tsx: 프로필, 설정, 로그아웃 DropdownMenuItem에 onClick 핸들러 없음

### 6. AppFormField 미사용
- components/forms/form-field.tsx의 AppFormField가 어떤 페이지에서도 실제로 사용되지 않음
- 데드 코드 위험 있음

### 7. useMediaQuery SSR 불일치
- hooks/use-media-query.ts: 초기 상태를 false로 설정, SSR과 CSR 첫 렌더 불일치 가능
- DashboardLayout은 CSS로 처리하므로 현재는 문제없으나, 이 훅을 직접 사용할 때 주의

### 8. DataTable 정렬 버튼 접근성
- data-table.tsx: 정렬 토글 `<button>`에 type 속성 누락 (form 내부에서 submit 트리거 가능)
- aria-label 또는 시각적 레이블 보완 필요

**Why:** 2026-03-16 전체 코드 리뷰 시 발견
**How to apply:** 향후 관련 파일 수정 시 이 이슈들이 해결되었는지 먼저 확인하고 안내한다
