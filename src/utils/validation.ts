/**
 * 입력값 검증 유틸리티
 */

import type { CalculatorInput } from '../types/calculator.types';

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

/**
 * 계산 입력값 검증
 */
export function validateCalculatorInput(input: CalculatorInput): ValidationResult {
  const errors: string[] = [];

  // 모드별 필수 입력값 체크
  switch (input.mode) {
    case 'findR':
      // 수익률 구하기: FV, PV, n, CF, G 필요
      if (input.FV === undefined || input.FV <= 0) {
        errors.push('목표 금액(FV)을 입력해주세요.');
      }
      if (input.PV === undefined || input.PV < 0) {
        errors.push('현재 자산(PV)은 0 이상이어야 합니다.');
      }
      if (input.n === undefined || input.n <= 0) {
        errors.push('기간(n)은 0보다 커야 합니다.');
      }
      if (input.CF === undefined || input.CF < 0) {
        errors.push('월 투입금액(CF)은 0 이상이어야 합니다.');
      }
      if (input.G === undefined) {
        errors.push('투입금액 증가율(G)을 입력해주세요.');
      }
      break;

    case 'findCF':
      // 투입금액 구하기: FV, PV, R, n, G 필요
      if (input.FV === undefined || input.FV <= 0) {
        errors.push('목표 금액(FV)을 입력해주세요.');
      }
      if (input.PV === undefined || input.PV < 0) {
        errors.push('현재 자산(PV)은 0 이상이어야 합니다.');
      }
      if (input.R === undefined) {
        errors.push('예상 수익률(R)을 입력해주세요.');
      }
      if (input.n === undefined || input.n <= 0) {
        errors.push('기간(n)은 0보다 커야 합니다.');
      }
      if (input.G === undefined) {
        errors.push('투입금액 증가율(G)을 입력해주세요.');
      }
      break;

    case 'findN':
      // 기간 구하기: FV, PV, R, CF, G 필요
      if (input.FV === undefined || input.FV <= 0) {
        errors.push('목표 금액(FV)을 입력해주세요.');
      }
      if (input.PV === undefined || input.PV < 0) {
        errors.push('현재 자산(PV)은 0 이상이어야 합니다.');
      }
      if (input.R === undefined) {
        errors.push('예상 수익률(R)을 입력해주세요.');
      }
      if (input.CF === undefined || input.CF < 0) {
        errors.push('월 투입금액(CF)은 0 이상이어야 합니다.');
      }
      if (input.G === undefined) {
        errors.push('투입금액 증가율(G)을 입력해주세요.');
      }
      break;

    case 'findFV':
      // 미래가치 구하기: PV, R, n, CF, G 필요
      if (input.PV === undefined || input.PV < 0) {
        errors.push('현재 자산(PV)은 0 이상이어야 합니다.');
      }
      if (input.R === undefined) {
        errors.push('예상 수익률(R)을 입력해주세요.');
      }
      if (input.n === undefined || input.n <= 0) {
        errors.push('기간(n)은 0보다 커야 합니다.');
      }
      if (input.CF === undefined || input.CF < 0) {
        errors.push('월 투입금액(CF)은 0 이상이어야 합니다.');
      }
      if (input.G === undefined) {
        errors.push('투입금액 증가율(G)을 입력해주세요.');
      }
      break;

    case 'findPV':
      // 현재가치 구하기: FV, R, n, CF, G 필요
      if (input.FV === undefined || input.FV <= 0) {
        errors.push('목표 금액(FV)을 입력해주세요.');
      }
      if (input.R === undefined) {
        errors.push('예상 수익률(R)을 입력해주세요.');
      }
      if (input.n === undefined || input.n <= 0) {
        errors.push('기간(n)은 0보다 커야 합니다.');
      }
      if (input.CF === undefined || input.CF < 0) {
        errors.push('월 투입금액(CF)은 0 이상이어야 합니다.');
      }
      if (input.G === undefined) {
        errors.push('투입금액 증가율(G)을 입력해주세요.');
      }
      break;
  }

  // 범위 검증
  if (input.R !== undefined && (input.R < -0.99 || input.R > 10)) {
    errors.push('수익률(R)은 -99% ~ 1000% 사이여야 합니다.');
  }

  if (input.n !== undefined && (input.n < 0 || input.n > 100)) {
    errors.push('기간(n)은 0 ~ 100년 사이여야 합니다.');
  }

  if (input.G !== undefined && (input.G < -0.99 || input.G > 1)) {
    errors.push('증가율(G)은 -99% ~ 100% 사이여야 합니다.');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * 숫자 형식 검증
 */
export function isValidNumber(value: unknown): value is number {
  return typeof value === 'number' && !isNaN(value) && isFinite(value);
}

/**
 * 양수 검증
 */
export function isPositive(value: number): boolean {
  return value > 0;
}

/**
 * 음수가 아닌지 검증
 */
export function isNonNegative(value: number): boolean {
  return value >= 0;
}
