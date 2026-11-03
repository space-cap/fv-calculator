# FV Calculator 구현 계획서

## 프로젝트 개요

미래가치(FV) 계산기 - 재무 목표 달성을 위한 계산 도구

사용자가 재무 목표(예: 10년 안에 100억 모으기)를 설정하고, 필요한 수익률이나 투입금액 등을 역산할 수 있는 계산기를 구현합니다.

## 핵심 공식

```
FV = PV × (1+R)^n + CF × (1+G)^n × (1+R)^n
```

**변수 설명:**
- `FV`: 미래가치 (목표금액)
- `PV`: 현재가치 (현재 순자산)
- `R`: 연 수익률
- `n`: 기간 (년)
- `CF`: 정기 투입금액 (월 또는 연)
- `G`: 투입금액 증가율

## 주요 기능 요구사항

### 1. 계산 모드 (역산 기능)

사용자가 원하는 변수를 선택하여 역산할 수 있어야 합니다:

- **모드 1**: 필요 수익률(R) 계산
  - 입력: FV, PV, n, CF, G
  - 출력: 목표 달성에 필요한 연 수익률

- **모드 2**: 필요 투입금액(CF) 계산
  - 입력: FV, PV, R, n, G
  - 출력: 목표 달성에 필요한 정기 투입금액

- **모드 3**: 필요 기간(n) 계산
  - 입력: FV, PV, R, CF, G
  - 출력: 목표 달성에 필요한 기간

- **모드 4**: 미래가치(FV) 계산
  - 입력: PV, R, n, CF, G
  - 출력: 도달 가능한 미래가치

- **모드 5**: 필요 초기자본(PV) 계산
  - 입력: FV, R, n, CF, G
  - 출력: 목표 달성에 필요한 현재 순자산

### 2. 소득 입력 시스템

사용자의 다양한 소득원을 입력받아 CF(정기 투입금액)를 계산합니다.

**기본 소득 유형 (프리셋):**
1. 사업소득
2. 근로소득
3. 이자소득
4. 배당소득
5. 임대소득
6. 연금소득

**커스텀 소득 유형:**
- 사용자가 자유롭게 소득 항목 추가/삭제 가능
- 예: 프리랜서 수입, 부업, 로열티, 기타 수입 등
- 각 항목별 이름을 직접 지정 가능

**소득 입력 프로세스:**
- 각 소득 유형별 월 소득 입력
- 프리셋 소득 유형 선택 또는 커스텀 항목 추가
- 생활비 및 세금 공제
- 투자 가능 금액(CF) 자동 계산
- 소득 증가율(G) 예상 입력

## 기술 구현 계획

### Phase 1: 핵심 계산 로직 구현

**파일 구조:**
```
src/
  utils/
    fvCalculator.ts          # 미래가치 계산 유틸리티
    solvers.ts               # 각 변수 역산 함수들
  types/
    calculator.types.ts      # 타입 정의
```

**구현 내용:**
1. 기본 FV 계산 함수
2. 각 변수별 역산 함수 (Newton-Raphson 또는 이분 탐색법 사용)
3. 입력값 검증 로직
4. 결과값 포매팅 유틸리티

### Phase 2: UI/UX 설계 및 구현

**컴포넌트 구조:**
```
src/
  components/
    CalculatorModeSelector.tsx    # 계산 모드 선택
    InputForm.tsx                 # 입력 폼 컨테이너
    IncomeInputSection.tsx        # 소득 입력 섹션
      ├─ IncomeItem.tsx           # 개별 소득 항목
      └─ AddIncomeButton.tsx      # 소득 항목 추가 버튼
    CalculationInputs.tsx         # 계산 변수 입력
    ResultDisplay.tsx             # 결과 표시
    VisualizationChart.tsx        # 그래프 시각화 (선택)
```

**UI 흐름:**
1. 계산 모드 선택 (무엇을 구하고 싶은지)
2. 소득 정보 입력 (선택사항)
3. 필수 변수 입력
4. 계산 실행
5. 결과 및 시나리오 표시

### Phase 3: 추가 기능

1. **시나리오 비교**
   - 여러 시나리오를 저장하고 비교
   - 예: 수익률 5% vs 10% 비교

2. **시각화**
   - 자산 성장 그래프
   - 수익률별 시뮬레이션

3. **로컬 저장**
   - 계산 결과 로컬스토리지에 저장
   - 최근 계산 이력 표시

## 데이터 타입 정의

```typescript
// 계산 모드
type CalculationMode = 'findR' | 'findCF' | 'findN' | 'findFV' | 'findPV';

// 개별 소득 항목
interface IncomeItem {
  id: string;           // 고유 ID
  name: string;         // 소득 유형 이름 (예: "사업소득", "프리랜서 수입")
  amount: number;       // 월 소득 금액
  isPreset: boolean;    // 프리셋 항목 여부
}

// 소득 정보 (배열 형태로 변경)
interface IncomeInfo {
  items: IncomeItem[];  // 소득 항목 배열
  totalMonthly: number; // 총 월 소득
  expenses: number;     // 월 생활비
  taxes: number;        // 월 세금
  availableForInvestment: number; // 투자 가능 금액 (CF)
}

// 프리셋 소득 유형
const PRESET_INCOME_TYPES = [
  '사업소득',
  '근로소득',
  '이자소득',
  '배당소득',
  '임대소득',
  '연금소득',
] as const;

// 계산 입력값
interface CalculatorInput {
  mode: CalculationMode;
  FV?: number;
  PV?: number;
  R?: number;           // 소수점 형태 (0.08 = 8%)
  n?: number;
  CF?: number;
  G?: number;           // 소수점 형태
}

// 계산 결과
interface CalculatorResult {
  success: boolean;
  value: number;
  formatted: string;
  iterations?: number;  // 수렴에 필요한 반복 횟수
  error?: string;
}
```

## 수학적 고려사항

### 역산 알고리즘

복잡한 비선형 방정식을 풀기 위한 방법:

1. **Newton-Raphson Method**
   - 빠른 수렴 속도
   - 미분 가능한 함수에 적합
   - 초기값 선정이 중요

2. **이분 탐색법 (Bisection Method)**
   - 안정적인 수렴
   - 범위 기반 탐색
   - Newton-Raphson 실패 시 대안으로 사용

### 예외 처리

- 수렴하지 않는 경우 (불가능한 목표)
- 음수 값 처리
- 매우 긴 기간 또는 높은 수익률
- 부동소수점 오차 처리

## UI/UX 고려사항

### 입력 편의성
- 금액은 억/만원 단위 입력 지원
- 퍼센트는 % 기호와 함께 표시
- 슬라이더와 텍스트 입력 병행

### 소득 입력 UI
- 프리셋 소득 유형을 빠른 선택으로 제공
- "+" 버튼으로 커스텀 소득 항목 추가
- 각 항목별 삭제 버튼 제공 (커스텀 항목만)
- 항목별 금액 입력 필드
- 실시간으로 총 소득 및 투자 가능 금액 계산 표시
- 드래그 앤 드롭으로 항목 순서 변경 (선택사항)

### 결과 표시
- 명확한 단위 표시 (억원, 만원)
- 달성 가능성 피드백
- 현실적인 수익률 가이드 제공 (예: 시장 평균 수익률 참고)

### 반응형 디자인
- 모바일 우선 설계
- Tailwind CSS를 활용한 반응형 레이아웃

## 개발 단계별 체크리스트

### Phase 1: 계산 로직
- [ ] FV 계산 함수 구현
- [ ] 각 변수별 역산 함수 구현
- [ ] 단위 테스트 작성
- [ ] 엣지 케이스 처리

### Phase 2: 기본 UI
- [ ] 계산 모드 선택 UI
- [ ] 입력 폼 구현
- [ ] 결과 표시 컴포넌트
- [ ] 소득 입력 섹션

### Phase 3: 고급 기능
- [ ] 시각화 차트
- [ ] 시나리오 비교
- [ ] 로컬 저장 기능
- [ ] 계산 이력

### Phase 4: 최적화 및 배포
- [ ] 성능 최적화
- [ ] 접근성 개선
- [ ] 반응형 디자인 검증
- [ ] 배포

## 기술 스택 확인

현재 프로젝트 구성:
- ✅ React 19 + TypeScript
- ✅ Vite (빠른 개발 환경)
- ✅ Tailwind CSS v4 (스타일링)

추가 고려 라이브러리:
- `recharts` 또는 `chart.js` (그래프 시각화)
- `zod` (입력 검증 강화, 선택사항)
- `react-hook-form` (폼 관리, 선택사항)

## 다음 단계

1. 계산 로직 구현 (utils 폴더)
2. 타입 정의 (types 폴더)
3. 기본 UI 컴포넌트 구현
4. 단계별 테스트 및 검증
