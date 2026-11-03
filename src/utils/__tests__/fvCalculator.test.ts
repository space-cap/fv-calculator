/**
 * FV 계산기 정확성 테스트
 * 금융 계산이므로 정확도가 매우 중요함
 */

import { describe, it, expect } from 'vitest';
import { calculateFV, calculatePV, estimateCF } from '../fvCalculator';

describe('calculateFV - 미래가치 계산', () => {
  it('단순 복리 계산 (투입금 없음)', () => {
    const result = calculateFV({
      PV: 10000000, // 1천만원
      R: 0.1,       // 10%
      n: 10,        // 10년
      CF: 0,        // 투입 없음
      G: 0,
    });

    // 10,000,000 × (1.1)^10 = 25,937,424.60
    expect(result).toBeCloseTo(25937424.6, 0);
  });

  it('정기 투입금만 있는 경우 (PV=0)', () => {
    const result = calculateFV({
      PV: 0,
      R: 0.08,      // 8%
      n: 10,        // 10년
      CF: 1000000,  // 월 100만원
      G: 0,         // 증가율 없음
    });

    // 연금의 미래가치 = CF × 12 × [(1+R)^n - 1] / R
    // 1,000,000 × 12 × [(1.08)^10 - 1] / 0.08
    const expected = 1000000 * 12 * ((Math.pow(1.08, 10) - 1) / 0.08);
    expect(result).toBeCloseTo(expected, 0);
  });

  it('PV와 정기 투입금 모두 있는 경우', () => {
    const result = calculateFV({
      PV: 100000000,  // 1억
      R: 0.08,        // 8%
      n: 10,          // 10년
      CF: 1000000,    // 월 100만원
      G: 0,
    });

    // PV 부분 + CF 부분
    const pvPart = 100000000 * Math.pow(1.08, 10);
    const cfPart = 1000000 * 12 * ((Math.pow(1.08, 10) - 1) / 0.08);
    const expected = pvPart + cfPart;

    expect(result).toBeCloseTo(expected, 0);
  });

  it('증가율이 있는 경우', () => {
    const result = calculateFV({
      PV: 100000000,  // 1억
      R: 0.08,        // 8%
      n: 5,           // 5년 (짧게)
      CF: 1000000,    // 월 100만원
      G: 0.03,        // 3% 증가
    });

    // 복잡한 계산이지만 값이 양수여야 함
    expect(result).toBeGreaterThan(100000000);
    // PV만 있을 때보다 커야 함
    const pvOnly = 100000000 * Math.pow(1.08, 5);
    expect(result).toBeGreaterThan(pvOnly);
  });

  it('수익률 0%인 경우', () => {
    const result = calculateFV({
      PV: 10000000,
      R: 0,           // 0% 수익
      n: 10,
      CF: 1000000,
      G: 0,
    });

    // 수익률 0%면 단순 합
    const expected = 10000000 + (1000000 * 12 * 10);
    expect(result).toBe(expected);
  });

  it('음수 수익률 (손실) 처리', () => {
    const result = calculateFV({
      PV: 10000000,
      R: -0.05,       // -5% (손실)
      n: 5,
      CF: 0,
      G: 0,
    });

    // 손실이므로 초기값보다 작아야 함
    expect(result).toBeLessThan(10000000);
    // 정확한 값: 10,000,000 × (0.95)^5
    expect(result).toBeCloseTo(10000000 * Math.pow(0.95, 5), 0);
  });

  it('매우 큰 금액 처리', () => {
    const result = calculateFV({
      PV: 10000000000,  // 100억
      R: 0.1,
      n: 20,
      CF: 10000000,     // 월 1천만원
      G: 0,
    });

    // 오버플로우 없이 계산되어야 함
    expect(result).toBeGreaterThan(10000000000);
    expect(Number.isFinite(result)).toBe(true);
  });

  it('소수점 기간 처리', () => {
    const result = calculateFV({
      PV: 10000000,
      R: 0.1,
      n: 5.5,         // 5년 6개월
      CF: 0,
      G: 0,
    });

    const expected = 10000000 * Math.pow(1.1, 5.5);
    expect(result).toBeCloseTo(expected, 0);
  });
});

describe('calculatePV - 현재가치 역산', () => {
  it('기본 현재가치 역산', () => {
    const FV = 20000000;
    const result = calculatePV(FV, {
      R: 0.1,
      n: 10,
      CF: 0,
      G: 0,
    });

    // PV = FV / (1+R)^n
    const expected = FV / Math.pow(1.1, 10);
    expect(result).toBeCloseTo(expected, 0);
  });

  it('정기 투입금이 있는 경우', () => {
    const FV = 300000000;  // 3억
    const result = calculatePV(FV, {
      R: 0.08,
      n: 10,
      CF: 1000000,
      G: 0,
    });

    // CF로 인한 미래가치를 제외한 PV 계산
    expect(result).toBeGreaterThan(0);
  });

  it('CF만으로 목표 달성 가능한 경우', () => {
    const FV = 100000000;
    const result = calculatePV(FV, {
      R: 0.1,
      n: 10,
      CF: 2000000,  // 많은 투입금
      G: 0,
    });

    // CF만으로도 가능하면 PV가 0 이하일 수 있음
    expect(Number.isFinite(result)).toBe(true);
  });
});

describe('estimateCF - 투입금액 추정', () => {
  it('기본 투입금액 추정', () => {
    const FV = 300000000;  // 3억으로 상향 (PV만으로는 달성 불가능하도록)
    const result = estimateCF(FV, {
      PV: 100000000,
      R: 0.08,
      n: 10,
      G: 0,
    });

    // 양수여야 함
    expect(result).toBeGreaterThan(0);
  });

  it('PV만으로 목표 달성 가능', () => {
    const FV = 100000000;
    const result = estimateCF(FV, {
      PV: 200000000,  // 이미 목표보다 많음
      R: 0.08,
      n: 10,
      G: 0,
    });

    // 추가 투입 불필요
    expect(result).toBe(0);
  });

  it('수익률 0%인 경우', () => {
    const FV = 200000000;
    const result = estimateCF(FV, {
      PV: 100000000,
      R: 0,
      n: 10,
      G: 0,
    });

    // (200M - 100M) / (12 * 10) = 약 833,333원
    const expected = (200000000 - 100000000) / (12 * 10);
    expect(result).toBeCloseTo(expected, 0);
  });
});

describe('엣지 케이스 및 경계값 테스트', () => {
  it('매우 짧은 기간 (1년)', () => {
    const result = calculateFV({
      PV: 10000000,
      R: 0.1,
      n: 1,
      CF: 100000,
      G: 0,
    });

    expect(result).toBeGreaterThan(10000000);
    expect(Number.isFinite(result)).toBe(true);
  });

  it('매우 긴 기간 (50년)', () => {
    const result = calculateFV({
      PV: 10000000,
      R: 0.08,
      n: 50,
      CF: 100000,
      G: 0,
    });

    // 복리 효과로 매우 큰 값
    expect(result).toBeGreaterThan(10000000);
    expect(Number.isFinite(result)).toBe(true);
  });

  it('매우 높은 수익률 (50%)', () => {
    const result = calculateFV({
      PV: 10000000,
      R: 0.5,
      n: 10,
      CF: 0,
      G: 0,
    });

    const expected = 10000000 * Math.pow(1.5, 10);
    expect(result).toBeCloseTo(expected, 0);
  });

  it('0원 초기값', () => {
    const result = calculateFV({
      PV: 0,
      R: 0.08,
      n: 10,
      CF: 100000,
      G: 0,
    });

    // CF만으로 계산
    expect(result).toBeGreaterThan(0);
  });
});

describe('정확도 검증 - 실제 금융 시나리오', () => {
  it('시나리오 1: 은퇴 자금 (현실적)', () => {
    // 현재 5천만원, 매월 150만원, 20년, 연 7% 수익
    const result = calculateFV({
      PV: 50000000,
      R: 0.07,
      n: 20,
      CF: 1500000,
      G: 0,
    });

    // 대략적인 예상값 확인
    expect(result).toBeGreaterThan(50000000);
    expect(result).toBeLessThan(2000000000); // 20억 이하 (현실적)
  });

  it('시나리오 2: 주택 구입 자금', () => {
    // 현재 3천만원, 매월 200만원, 5년, 연 5% 수익
    const result = calculateFV({
      PV: 30000000,
      R: 0.05,
      n: 5,
      CF: 2000000,
      G: 0,
    });

    // 5년 후 대략 1억 6천 정도 예상
    expect(result).toBeGreaterThan(100000000);
    expect(result).toBeLessThan(200000000);
  });

  it('시나리오 3: 급여 인상 반영 (증가율)', () => {
    // 현재 1억, 매월 100만원, 10년, 연 8% 수익, 연 3% 투입 증가
    const result = calculateFV({
      PV: 100000000,
      R: 0.08,
      n: 10,
      CF: 1000000,
      G: 0.03,
    });

    // 증가율 없는 경우보다 커야 함
    const noGrowth = calculateFV({
      PV: 100000000,
      R: 0.08,
      n: 10,
      CF: 1000000,
      G: 0,
    });

    expect(result).toBeGreaterThan(noGrowth);
  });
});
