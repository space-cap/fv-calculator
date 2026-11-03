# FV Calculator 작업 계획서

## 프로젝트 개요

미래가치(FV) 계산기 웹 애플리케이션 개발

## 전체 개발 단계

### Phase 1: 핵심 계산 로직 구현 ✅ (완료)

**목표**: 백엔드 계산 로직 완성

**완료된 작업:**
- ✅ 타입 정의 (`calculator.types.ts`)
- ✅ FV 계산 함수 (`fvCalculator.ts`)
- ✅ 역산 솔버 - Newton-Raphson, 이분 탐색 (`solvers.ts`)
- ✅ 입력값 검증 (`validation.ts`)
- ✅ 결과 포매팅 유틸리티 (`formatter.ts`)
- ✅ 통합 계산기 (`calculator.ts`)
- ✅ 테스트 및 검증

**구현된 기능:**
- 5가지 계산 모드 모두 작동
  - findR: 필요 수익률 계산
  - findCF: 필요 투입금액 계산
  - findN: 필요 기간 계산
  - findFV: 미래가치 계산
  - findPV: 필요 초기자본 계산
- 억/만원 단위 포매팅
- 퍼센트, 기간 포매팅
- 입력값 검증 및 에러 처리

**파일 구조:**
```
src/
  types/
    calculator.types.ts
  utils/
    calculator.ts
    fvCalculator.ts
    solvers.ts
    validation.ts
    formatter.ts
    test-calculator.ts
```

---

### Phase 2: 기본 UI 구현 (다음 단계)

**목표**: 사용자 인터페이스 구축

**작업 목록:**
- [ ] 계산 모드 선택 컴포넌트
- [ ] 입력 폼 컴포넌트
- [ ] 결과 표시 컴포넌트
- [ ] 기본 레이아웃 및 스타일링
- [ ] App.tsx 통합

**예상 컴포넌트:**
```
src/
  components/
    CalculatorModeSelector.tsx    # 계산 모드 선택
    InputForm.tsx                 # 입력 폼 컨테이너
    CalculationInputs.tsx         # 계산 변수 입력
    ResultDisplay.tsx             # 결과 표시
```

**UI 흐름:**
1. 사용자가 계산 모드 선택 (무엇을 구하고 싶은지)
2. 선택한 모드에 따라 필요한 입력 필드 표시
3. 입력값 입력
4. 계산 버튼 클릭
5. 결과 표시

**디자인 가이드라인:**
- Tailwind CSS v4 사용
- 반응형 디자인 (모바일 우선)
- 명확한 레이블과 단위 표시
- 실시간 입력 검증 및 피드백

---

### Phase 3: 소득 입력 시스템 구현

**목표**: 커스텀 소득 항목 관리

**작업 목록:**
- [ ] 소득 항목 상태 관리
- [ ] IncomeInputSection 컴포넌트
- [ ] IncomeItem 컴포넌트 (개별 소득 항목)
- [ ] AddIncomeButton 컴포넌트
- [ ] 프리셋 소득 유형 빠른 선택
- [ ] 커스텀 소득 항목 추가/삭제
- [ ] 총 소득 및 투자 가능 금액 자동 계산

**데이터 구조:**
```typescript
interface IncomeItem {
  id: string;
  name: string;
  amount: number;
  isPreset: boolean;
}
```

**프리셋 소득 유형:**
- 사업소득
- 근로소득
- 이자소득
- 배당소득
- 임대소득
- 연금소득

**UI 기능:**
- "+" 버튼으로 커스텀 항목 추가
- 각 항목별 삭제 버튼 (커스텀 항목만)
- 생활비, 세금 입력 필드
- 실시간 투자 가능 금액 계산 표시

---

### Phase 4: 고급 기능

**목표**: 사용자 경험 향상

**작업 목록:**
- [ ] 시각화 차트 (그래프)
  - 자산 성장 곡선
  - 시나리오 비교
- [ ] 로컬 저장소 기능
  - 계산 결과 저장
  - 최근 계산 이력
- [ ] 시나리오 비교 기능
  - 여러 조건 비교
  - 테이블 형태 표시
- [ ] 인쇄/PDF 내보내기 (선택사항)

**고려할 라이브러리:**
- `recharts` 또는 `chart.js` (그래프)
- `react-to-print` (인쇄 기능, 선택사항)

---

### Phase 5: 최적화 및 배포

**작업 목록:**
- [ ] 성능 최적화
  - React.memo 적용
  - 불필요한 리렌더링 방지
- [ ] 접근성 개선
  - 키보드 네비게이션
  - ARIA 레이블
  - 스크린 리더 지원
- [ ] 반응형 디자인 검증
  - 모바일 테스트
  - 태블릿 테스트
  - 데스크톱 테스트
- [ ] 빌드 및 배포
  - Vercel/Netlify 배포
  - 도메인 연결 (선택사항)

---

## 현재 상태

**완료된 Phase:** Phase 1 ✅

**현재 작업 중:** Phase 2 준비 중

**다음 작업:** 계산 모드 선택 컴포넌트 구현

---

## 주요 기술 스택

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS v4
- **Language**: TypeScript (strict mode)
- **패키지 매니저**: npm

---

## 개발 가이드

### 로컬 개발 서버 실행
```bash
npm run dev
```

### 빌드
```bash
npm run build
```

### 린트
```bash
npm run lint
```

### 테스트 실행
```bash
npx tsx src/utils/test-calculator.ts
```

---

## 예상 일정

- **Phase 1**: ✅ 완료
- **Phase 2**: 2-3일 (기본 UI)
- **Phase 3**: 2-3일 (소득 입력 시스템)
- **Phase 4**: 2-3일 (고급 기능)
- **Phase 5**: 1-2일 (최적화 및 배포)

**예상 총 개발 기간**: 1-2주

---

## 참고 문서

- [구현 계획서](./implementation-plan.md) - 상세한 기술 구현 계획
- [요구사항](./what_i_want_to_do.md) - 초기 요구사항 문서
- [CLAUDE.md](../CLAUDE.md) - 프로젝트 가이드

---

## 변경 이력

| 날짜 | 내용 |
|------|------|
| 2025-01-06 | Phase 1 완료 - 핵심 계산 로직 구현 |
| 2025-01-06 | 작업 계획서 문서 작성 |
