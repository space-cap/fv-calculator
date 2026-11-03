/**
 * 수치해석적 솔버 - 변수 역산
 *
 * Newton-Raphson Method와 Bisection Method를 사용하여
 * 복잡한 비선형 방정식의 해를 구합니다.
 */

import type { SolverOptions, SolverResult } from '../types/calculator.types';
import { calculateFV } from './fvCalculator';

// 기본 솔버 옵션
const DEFAULT_OPTIONS: Required<SolverOptions> = {
  tolerance: 1e-6,
  maxIterations: 100,
  initialGuess: 0.1,
  lowerBound: -0.99,
  upperBound: 10,
};

/**
 * Newton-Raphson Method
 * f(x) = 0의 해를 구함
 */
function newtonRaphson(
  f: (x: number) => number,
  df: (x: number) => number,
  options: Required<SolverOptions>
): SolverResult {
  let x = options.initialGuess;
  let iterations = 0;

  for (; iterations < options.maxIterations; iterations++) {
    const fx = f(x);

    // 수렴 체크
    if (Math.abs(fx) < options.tolerance) {
      return {
        value: x,
        iterations,
        converged: true,
      };
    }

    const dfx = df(x);

    // 미분값이 0에 가까우면 실패
    if (Math.abs(dfx) < 1e-10) {
      return {
        value: x,
        iterations,
        converged: false,
        error: '미분값이 0에 가까워 수렴 실패',
      };
    }

    // Newton-Raphson 업데이트
    x = x - fx / dfx;

    // 범위 체크
    if (x < options.lowerBound || x > options.upperBound) {
      return {
        value: x,
        iterations,
        converged: false,
        error: '범위를 벗어남',
      };
    }
  }

  return {
    value: x,
    iterations,
    converged: false,
    error: '최대 반복 횟수 초과',
  };
}

/**
 * Bisection Method (이분 탐색법)
 * f(x) = 0의 해를 구함
 */
function bisection(
  f: (x: number) => number,
  options: Required<SolverOptions>
): SolverResult {
  let a = options.lowerBound;
  let b = options.upperBound;
  let iterations = 0;

  const fa = f(a);
  const fb = f(b);

  // 같은 부호면 해가 없을 수 있음
  if (fa * fb > 0) {
    return {
      value: (a + b) / 2,
      iterations: 0,
      converged: false,
      error: '구간 내에 해가 없을 수 있음',
    };
  }

  for (; iterations < options.maxIterations; iterations++) {
    const c = (a + b) / 2;
    const fc = f(c);

    // 수렴 체크
    if (Math.abs(fc) < options.tolerance || Math.abs(b - a) < options.tolerance) {
      return {
        value: c,
        iterations,
        converged: true,
      };
    }

    // 구간 좁히기
    if (fa * fc < 0) {
      b = c;
    } else {
      a = c;
    }
  }

  return {
    value: (a + b) / 2,
    iterations,
    converged: false,
    error: '최대 반복 횟수 초과',
  };
}

/**
 * 수익률(R) 역산
 * FV = PV × (1+R)^n + CF × ... 에서 R 구하기
 */
export function solveForR(
  targetFV: number,
  PV: number,
  n: number,
  CF: number,
  G: number,
  options: Partial<SolverOptions> = {}
): SolverResult {
  const opts = { ...DEFAULT_OPTIONS, ...options };

  // f(R) = calculateFV(PV, R, n, CF, G) - targetFV = 0
  const f = (R: number): number => {
    return calculateFV({ PV, R, n, CF, G }) - targetFV;
  };

  // f'(R) - 수치 미분
  const df = (R: number): number => {
    const h = 1e-8;
    return (f(R + h) - f(R - h)) / (2 * h);
  };

  // Newton-Raphson 먼저 시도
  let result = newtonRaphson(f, df, { ...opts, initialGuess: 0.08 }); // 8% 초기값

  // 실패하면 Bisection 시도
  if (!result.converged) {
    result = bisection(f, { ...opts, lowerBound: -0.5, upperBound: 2 });
  }

  return result;
}

/**
 * 투입금액(CF) 역산
 */
export function solveForCF(
  targetFV: number,
  PV: number,
  R: number,
  n: number,
  G: number,
  options: Partial<SolverOptions> = {}
): SolverResult {
  const opts = { ...DEFAULT_OPTIONS, ...options };

  const f = (CF: number): number => {
    return calculateFV({ PV, R, n, CF, G }) - targetFV;
  };

  const df = (CF: number): number => {
    const h = 1e-8;
    return (f(CF + h) - f(CF - h)) / (2 * h);
  };

  // PV만으로 목표 달성 가능한지 체크
  const fvWithoutCF = calculateFV({ PV, R, n, CF: 0, G });
  if (fvWithoutCF >= targetFV) {
    return {
      value: 0,
      iterations: 0,
      converged: true,
    };
  }

  // 초기 추정값: 단순 계산
  const initialGuess = (targetFV - fvWithoutCF) / (12 * n);

  const result = newtonRaphson(f, df, {
    ...opts,
    initialGuess: Math.max(0, initialGuess),
    lowerBound: 0,
    upperBound: targetFV, // CF는 0 이상이어야 함
  });

  return result;
}

/**
 * 기간(n) 역산
 */
export function solveForN(
  targetFV: number,
  PV: number,
  R: number,
  CF: number,
  G: number,
  options: Partial<SolverOptions> = {}
): SolverResult {
  const opts = { ...DEFAULT_OPTIONS, ...options };

  const f = (n: number): number => {
    return calculateFV({ PV, R, n, CF, G }) - targetFV;
  };

  const df = (n: number): number => {
    const h = 1e-8;
    return (f(n + h) - f(n - h)) / (2 * h);
  };

  // 초기 추정값: 로그 기반 간단한 추정
  let initialGuess = 10;
  if (R > 0 && PV > 0) {
    // 단순화된 추정: CF 무시
    initialGuess = Math.log(targetFV / PV) / Math.log(1 + R);
  }

  const result = newtonRaphson(f, df, {
    ...opts,
    initialGuess: Math.max(1, initialGuess),
    lowerBound: 0.1,
    upperBound: 100, // 최대 100년
  });

  return result;
}

/**
 * 현재가치(PV) 역산
 * 이것은 선형 방정식이므로 직접 계산 가능
 */
export function solveForPV(
  targetFV: number,
  R: number,
  n: number,
  CF: number,
  G: number
): SolverResult {
  // CF 부분만 계산
  const cfComponent = calculateFV({ PV: 0, R, n, CF, G });

  // PV 역산
  const pv = (targetFV - cfComponent) / Math.pow(1 + R, n);

  return {
    value: pv,
    iterations: 0,
    converged: true,
  };
}

/**
 * 투입금액 증가율(G) 역산
 */
export function solveForG(
  targetFV: number,
  PV: number,
  R: number,
  n: number,
  CF: number,
  options: Partial<SolverOptions> = {}
): SolverResult {
  const opts = { ...DEFAULT_OPTIONS, ...options };

  const f = (G: number): number => {
    return calculateFV({ PV, R, n, CF, G }) - targetFV;
  };

  const df = (G: number): number => {
    const h = 1e-8;
    return (f(G + h) - f(G - h)) / (2 * h);
  };

  const result = newtonRaphson(f, df, {
    ...opts,
    initialGuess: 0.03, // 3% 초기값
    lowerBound: -0.5,
    upperBound: 1,
  });

  return result;
}
