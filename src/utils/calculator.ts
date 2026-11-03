/**
 * 메인 계산기 - 모든 계산 로직 통합
 */

import type { CalculatorInput, CalculatorResult } from '../types/calculator.types';
import { calculateFV } from './fvCalculator';
import { solveForR, solveForCF, solveForN, solveForPV } from './solvers';
import { validateCalculatorInput } from './validation';
import {
  formatCurrency,
  formatPercentage,
  formatPeriod,
} from './formatter';

/**
 * 통합 계산 함수
 */
export function calculate(input: CalculatorInput): CalculatorResult {
  // 입력값 검증
  const validation = validateCalculatorInput(input);
  if (!validation.isValid) {
    return {
      success: false,
      value: 0,
      formatted: '',
      error: validation.errors.join('\n'),
    };
  }

  try {
    switch (input.mode) {
      case 'findR':
        return calculateR(input);
      case 'findCF':
        return calculateCF(input);
      case 'findN':
        return calculateN(input);
      case 'findFV':
        return calculateFVResult(input);
      case 'findPV':
        return calculatePVResult(input);
      default:
        return {
          success: false,
          value: 0,
          formatted: '',
          error: '알 수 없는 계산 모드입니다.',
        };
    }
  } catch (error) {
    return {
      success: false,
      value: 0,
      formatted: '',
      error: error instanceof Error ? error.message : '계산 중 오류가 발생했습니다.',
    };
  }
}

/**
 * 수익률(R) 계산
 */
function calculateR(input: CalculatorInput): CalculatorResult {
  const { FV, PV, n, CF, G } = input;

  const result = solveForR(FV!, PV!, n!, CF!, G!);

  if (!result.converged) {
    return {
      success: false,
      value: 0,
      formatted: '',
      error: result.error || '수익률 계산에 실패했습니다. 목표가 달성 불가능할 수 있습니다.',
    };
  }

  // 음수 수익률 체크
  if (result.value < -0.99) {
    return {
      success: false,
      value: result.value,
      formatted: formatPercentage(result.value),
      error: '계산된 수익률이 너무 낮습니다. 입력값을 확인해주세요.',
    };
  }

  // 비현실적으로 높은 수익률 경고
  let warning: string | undefined;
  if (result.value > 0.5) {
    warning = '계산된 수익률이 매우 높습니다. 현실적인 목표인지 확인해주세요.';
  }

  return {
    success: true,
    value: result.value,
    formatted: formatPercentage(result.value),
    unit: '%',
    iterations: result.iterations,
    error: warning,
  };
}

/**
 * 투입금액(CF) 계산
 */
function calculateCF(input: CalculatorInput): CalculatorResult {
  const { FV, PV, R, n, G } = input;

  const result = solveForCF(FV!, PV!, R!, n!, G!);

  if (!result.converged && result.value > 0) {
    return {
      success: false,
      value: 0,
      formatted: '',
      error: result.error || '투입금액 계산에 실패했습니다.',
    };
  }

  // 음수 체크
  if (result.value < 0) {
    return {
      success: true,
      value: 0,
      formatted: '0원',
      unit: '원',
      error: '현재 자산만으로 목표 달성이 가능합니다.',
    };
  }

  return {
    success: true,
    value: result.value,
    formatted: formatCurrency(result.value),
    unit: '원',
    iterations: result.iterations,
  };
}

/**
 * 기간(n) 계산
 */
function calculateN(input: CalculatorInput): CalculatorResult {
  const { FV, PV, R, CF, G } = input;

  const result = solveForN(FV!, PV!, R!, CF!, G!);

  if (!result.converged) {
    return {
      success: false,
      value: 0,
      formatted: '',
      error: result.error || '기간 계산에 실패했습니다. 목표가 달성 불가능할 수 있습니다.',
    };
  }

  // 음수 또는 너무 긴 기간 체크
  if (result.value < 0) {
    return {
      success: false,
      value: result.value,
      formatted: '',
      error: '목표를 달성할 수 없습니다. 입력값을 확인해주세요.',
    };
  }

  if (result.value > 100) {
    return {
      success: true,
      value: result.value,
      formatted: formatPeriod(result.value),
      unit: '년',
      iterations: result.iterations,
      error: '목표 달성 기간이 매우 깁니다. 목표나 조건을 조정해보세요.',
    };
  }

  return {
    success: true,
    value: result.value,
    formatted: formatPeriod(result.value),
    unit: '년',
    iterations: result.iterations,
  };
}

/**
 * 미래가치(FV) 계산
 */
function calculateFVResult(input: CalculatorInput): CalculatorResult {
  const { PV, R, n, CF, G } = input;

  const fv = calculateFV({
    PV: PV!,
    R: R!,
    n: n!,
    CF: CF!,
    G: G!,
  });

  return {
    success: true,
    value: fv,
    formatted: formatCurrency(fv),
    unit: '원',
  };
}

/**
 * 현재가치(PV) 계산
 */
function calculatePVResult(input: CalculatorInput): CalculatorResult {
  const { FV, R, n, CF, G } = input;

  const result = solveForPV(FV!, R!, n!, CF!, G!);

  // 음수 체크
  if (result.value < 0) {
    return {
      success: true,
      value: 0,
      formatted: '0원',
      unit: '원',
      error: '정기 투입금액만으로 목표 달성이 가능합니다.',
    };
  }

  return {
    success: true,
    value: result.value,
    formatted: formatCurrency(result.value),
    unit: '원',
  };
}

// 내보내기
export { calculateFV } from './fvCalculator';
export * from './validation';
export * from './formatter';
