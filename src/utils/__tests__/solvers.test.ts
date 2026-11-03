/**
 * 역산 함수 정확성 테스트
 * 수치해석 알고리즘의 수렴성과 정확도 검증
 */

import { describe, it, expect } from 'vitest';
import { solveForR, solveForCF, solveForN, solveForPV, solveForG } from '../solvers';
import { calculateFV } from '../fvCalculator';

describe('solveForR - 필요 수익률 계산', () => {
  it('기본 수익률 역산', () => {
    const result = solveForR(
      200000000,  // FV: 2억
      100000000,  // PV: 1억
      10,         // n: 10년
      0,          // CF: 없음
      0           // G: 없음
    );

    expect(result.converged).toBe(true);
    // 2억 = 1억 × (1+R)^10
    // (1+R)^10 = 2
    // R = 2^(1/10) - 1 ≈ 0.0718 (7.18%)
    expect(result.value).toBeCloseTo(0.0718, 2);
  });

  it('정기 투입이 있는 경우', () => {
    const result = solveForR(
      1000000000,  // FV: 10억
      100000000,   // PV: 1억
      10,          // n: 10년
      1000000,     // CF: 100만원
      0.03         // G: 3%
    );

    expect(result.converged).toBe(true);
    expect(result.value).toBeGreaterThan(0);
    expect(result.value).toBeLessThan(1); // 100% 미만

    // 역산된 수익률로 다시 계산하면 목표값이 나와야 함
    const verification = calculateFV({
      PV: 100000000,
      R: result.value,
      n: 10,
      CF: 1000000,
      G: 0.03,
    });
    expect(verification).toBeCloseTo(1000000000, -4); // 10,000원 이내 오차
  });

  it('달성 불가능한 목표 (음수 수익률 필요)', () => {
    const result = solveForR(
      50000000,    // FV: 5천만원 (목표가 현재보다 작음)
      100000000,   // PV: 1억
      10,
      1000000,     // 계속 투입까지 함
      0
    );

    // 음수 수익률이 나와야 함
    expect(result.value).toBeLessThan(0);
  });

  it('매우 높은 목표 (높은 수익률 필요)', () => {
    const result = solveForR(
      10000000000,  // FV: 100억
      10000000,     // PV: 1천만원
      10,
      100000,       // CF: 10만원
      0
    );

    // 높은 수익률이 필요
    expect(result.value).toBeGreaterThan(0.3); // 30% 이상
  });
});

describe('solveForCF - 필요 투입금액 계산', () => {
  it('기본 투입금액 역산', () => {
    const result = solveForCF(
      300000000,  // FV: 3억 (PV만으로는 달성 불가능하도록)
      100000000,  // PV: 1억
      0.08,       // R: 8%
      10,         // n: 10년
      0           // G: 0%
    );

    expect(result.converged).toBe(true);
    expect(result.value).toBeGreaterThan(0);

    // 검증: 역산된 CF로 다시 계산
    const verification = calculateFV({
      PV: 100000000,
      R: 0.08,
      n: 10,
      CF: result.value,
      G: 0,
    });
    expect(verification).toBeCloseTo(300000000, -4);
  });

  it('PV만으로 목표 달성 가능', () => {
    const result = solveForCF(
      100000000,  // FV: 1억
      200000000,  // PV: 2억 (이미 많음)
      0.08,
      10,
      0
    );

    // CF = 0이어야 함
    expect(result.value).toBe(0);
    expect(result.converged).toBe(true);
  });

  it('높은 목표에 필요한 투입금', () => {
    const result = solveForCF(
      1000000000,  // FV: 10억
      0,           // PV: 없음
      0.08,        // R: 8%
      20,          // n: 20년
      0
    );

    expect(result.converged).toBe(true);
    expect(result.value).toBeGreaterThan(0);

    // 월 100만원 이상일 것으로 예상
    expect(result.value).toBeGreaterThan(500000);
  });

  it('증가율이 있는 경우', () => {
    const result = solveForCF(
      500000000,   // FV: 5억
      100000000,   // PV: 1억
      0.08,
      10,
      0.03         // G: 3% 증가
    );

    expect(result.converged).toBe(true);

    // 검증
    const verification = calculateFV({
      PV: 100000000,
      R: 0.08,
      n: 10,
      CF: result.value,
      G: 0.03,
    });
    expect(verification).toBeCloseTo(500000000, -4);
  });
});

describe('solveForN - 필요 기간 계산', () => {
  it('기본 기간 역산', () => {
    const result = solveForN(
      200000000,  // FV: 2억
      100000000,  // PV: 1억
      0.1,        // R: 10%
      0,          // CF: 없음
      0
    );

    expect(result.converged).toBe(true);
    // 2배가 되려면: (1.1)^n = 2
    // n = log(2) / log(1.1) ≈ 7.27년
    expect(result.value).toBeCloseTo(7.27, 1);
  });

  it('정기 투입이 있는 경우', () => {
    const result = solveForN(
      300000000,  // FV: 3억
      100000000,  // PV: 1억
      0.1,        // R: 10%
      500000,     // CF: 50만원
      0
    );

    expect(result.converged).toBe(true);
    expect(result.value).toBeGreaterThan(0);
    expect(result.value).toBeLessThan(50); // 50년 이내

    // 검증
    const verification = calculateFV({
      PV: 100000000,
      R: 0.1,
      n: result.value,
      CF: 500000,
      G: 0,
    });
    expect(verification).toBeCloseTo(300000000, -4);
  });

  it('이미 목표 달성한 경우', () => {
    const result = solveForN(
      100000000,  // FV: 1억
      200000000,  // PV: 2억 (이미 많음)
      0.08,
      0,
      0
    );

    // 음수 또는 매우 작은 값
    expect(result.value).toBeLessThan(1);
  });

  it('높은 수익률로 빠른 달성', () => {
    const result = solveForN(
      200000000,  // FV: 2억
      100000000,  // PV: 1억
      0.5,        // R: 50% (매우 높음)
      0,
      0
    );

    expect(result.converged).toBe(true);
    // 50% 수익률이면 약 2년
    expect(result.value).toBeLessThan(3);
  });
});

describe('solveForPV - 필요 초기자본 계산', () => {
  it('기본 초기자본 역산', () => {
    const result = solveForPV(
      200000000,  // FV: 2억
      0.1,        // R: 10%
      10,         // n: 10년
      0,          // CF: 없음
      0
    );

    expect(result.converged).toBe(true);
    // PV = 2억 / (1.1)^10
    const expected = 200000000 / Math.pow(1.1, 10);
    expect(result.value).toBeCloseTo(expected, 0);
  });

  it('정기 투입이 있는 경우', () => {
    const result = solveForPV(
      500000000,  // FV: 5억
      0.08,       // R: 8%
      10,
      1000000,    // CF: 100만원
      0
    );

    expect(result.converged).toBe(true);
    expect(result.value).toBeGreaterThan(0);

    // 검증
    const verification = calculateFV({
      PV: result.value,
      R: 0.08,
      n: 10,
      CF: 1000000,
      G: 0,
    });
    expect(verification).toBeCloseTo(500000000, -4);
  });

  it('CF만으로 달성 가능', () => {
    const result = solveForPV(
      100000000,  // FV: 1억
      0.1,
      10,
      2000000,    // CF: 많음
      0
    );

    // PV가 음수이거나 0일 수 있음 (CF만으로 가능)
    expect(result.value).toBeLessThanOrEqual(0);
  });
});

describe('solveForG - 투입금액 증가율 계산', () => {
  it('기본 증가율 역산', () => {
    const result = solveForG(
      500000000,  // FV: 5억
      100000000,  // PV: 1억
      0.08,       // R: 8%
      10,         // n: 10년
      1000000     // CF: 100만원
    );

    expect(result.converged).toBe(true);
    expect(result.value).toBeGreaterThanOrEqual(0);

    // 검증
    const verification = calculateFV({
      PV: 100000000,
      R: 0.08,
      n: 10,
      CF: 1000000,
      G: result.value,
    });
    expect(verification).toBeCloseTo(500000000, -4);
  });

  it('증가율 불필요한 경우', () => {
    const result = solveForG(
      150000000,  // FV: 낮은 목표
      100000000,  // PV: 1억
      0.1,
      10,
      100000      // CF: 적음
    );

    // 증가율이 0 또는 음수
    expect(result.value).toBeLessThanOrEqual(0.05);
  });
});

describe('수렴성 테스트', () => {
  it('모든 솔버가 합리적인 반복 내에 수렴', () => {
    const resultR = solveForR(500000000, 100000000, 10, 1000000, 0);
    const resultCF = solveForCF(500000000, 100000000, 0.08, 10, 0);
    const resultN = solveForN(500000000, 100000000, 0.08, 1000000, 0);

    expect(resultR.iterations).toBeLessThan(50);
    expect(resultCF.iterations).toBeLessThan(50);
    expect(resultN.iterations).toBeLessThan(50);
  });

  it('극단적 값에서도 안전하게 실패', () => {
    // 불가능한 목표
    const result = solveForR(
      1000000000000,  // 1조
      1000000,        // 100만원
      1,              // 1년
      0,
      0
    );

    // 수렴하지 않거나 매우 높은 값
    expect(Number.isFinite(result.value)).toBe(true);
  });
});

describe('정확도 검증 - 왕복 테스트', () => {
  it('수익률 역산 후 재계산', () => {
    const targetFV = 500000000;
    const PV = 100000000;
    const n = 15;
    const CF = 500000;
    const G = 0.02;

    const solvedR = solveForR(targetFV, PV, n, CF, G);
    expect(solvedR.converged).toBe(true);

    const recalculatedFV = calculateFV({
      PV,
      R: solvedR.value,
      n,
      CF,
      G,
    });

    // 1만원 이내 오차
    expect(Math.abs(recalculatedFV - targetFV)).toBeLessThan(10000);
  });

  it('투입금 역산 후 재계산', () => {
    const targetFV = 800000000;
    const PV = 200000000;
    const R = 0.07;
    const n = 12;
    const G = 0.03;

    const solvedCF = solveForCF(targetFV, PV, R, n, G);
    expect(solvedCF.converged).toBe(true);

    const recalculatedFV = calculateFV({
      PV,
      R,
      n,
      CF: solvedCF.value,
      G,
    });

    expect(Math.abs(recalculatedFV - targetFV)).toBeLessThan(10000);
  });

  it('기간 역산 후 재계산', () => {
    const targetFV = 300000000;
    const PV = 100000000;
    const R = 0.09;
    const CF = 800000;
    const G = 0;

    const solvedN = solveForN(targetFV, PV, R, CF, G);
    expect(solvedN.converged).toBe(true);

    const recalculatedFV = calculateFV({
      PV,
      R,
      n: solvedN.value,
      CF,
      G,
    });

    expect(Math.abs(recalculatedFV - targetFV)).toBeLessThan(10000);
  });
});
