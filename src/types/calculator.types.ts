/**
 * FV Calculator 타입 정의
 */

// 계산 모드
export type CalculationMode = 'findR' | 'findCF' | 'findN' | 'findFV' | 'findPV';

// 개별 소득 항목
export interface IncomeItem {
  id: string;           // 고유 ID
  name: string;         // 소득 유형 이름 (예: "사업소득", "프리랜서 수입")
  amount: number;       // 월 소득 금액
  isPreset: boolean;    // 프리셋 항목 여부
}

// 소득 정보
export interface IncomeInfo {
  items: IncomeItem[];  // 소득 항목 배열
  totalMonthly: number; // 총 월 소득
  expenses: number;     // 월 생활비
  taxes: number;        // 월 세금
  availableForInvestment: number; // 투자 가능 금액 (CF)
}

// 프리셋 소득 유형
export const PRESET_INCOME_TYPES = [
  '사업소득',
  '근로소득',
  '이자소득',
  '배당소득',
  '임대소득',
  '연금소득',
] as const;

export type PresetIncomeType = typeof PRESET_INCOME_TYPES[number];

// 계산 입력값
export interface CalculatorInput {
  mode: CalculationMode;
  FV?: number;          // 미래가치 (목표금액)
  PV?: number;          // 현재가치 (현재 순자산)
  R?: number;           // 연 수익률 (소수점 형태, 0.08 = 8%)
  n?: number;           // 기간 (년)
  CF?: number;          // 정기 투입금액 (월)
  G?: number;           // 투입금액 증가율 (소수점 형태)
}

// 계산 결과
export interface CalculatorResult {
  success: boolean;
  value: number;
  formatted: string;
  unit?: string;        // 단위 (예: "원", "%", "년")
  iterations?: number;  // 수렴에 필요한 반복 횟수
  error?: string;
}

// FV 계산 파라미터
export interface FVParams {
  PV: number;           // 현재가치
  R: number;            // 연 수익률
  n: number;            // 기간 (년)
  CF: number;           // 월 정기 투입금액
  G: number;            // 투입금액 증가율
}

// 솔버 옵션
export interface SolverOptions {
  tolerance?: number;   // 허용 오차 (기본값: 1e-6)
  maxIterations?: number; // 최대 반복 횟수 (기본값: 100)
  initialGuess?: number;  // 초기 추정값
  lowerBound?: number;    // 하한값
  upperBound?: number;    // 상한값
}

// 솔버 결과
export interface SolverResult {
  value: number;
  iterations: number;
  converged: boolean;
  error?: string;
}
