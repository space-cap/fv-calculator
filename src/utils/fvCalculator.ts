/**
 * 미래가치(FV) 계산 유틸리티
 *
 * 공식: FV = PV × (1+R)^n + CF × (1+G)^n × (1+R)^n
 *
 * 변수:
 * - FV: 미래가치 (목표금액)
 * - PV: 현재가치 (현재 순자산)
 * - R: 연 수익률
 * - n: 기간 (년)
 * - CF: 정기 투입금액 (월)
 * - G: 투입금액 증가율
 */

import type { FVParams } from '../types/calculator.types';

/**
 * 미래가치(FV) 계산
 * @param params FV 계산 파라미터
 * @returns 미래가치
 */
export function calculateFV(params: FVParams): number {
  const { PV, R, n, CF, G } = params;

  // 현재가치의 미래가치 부분: PV × (1+R)^n
  const pvComponent = PV * Math.pow(1 + R, n);

  // 정기 투입금액의 미래가치 부분
  // CF를 월 단위로 받으므로 연 단위로 변환: CF × 12
  // 증가율을 고려한 연금의 미래가치
  let cfComponent = 0;

  if (CF > 0) {
    if (G === 0) {
      // 증가율이 0인 경우: 일반 연금 공식
      // FV_annuity = CF × 12 × [(1+R)^n - 1] / R
      if (R === 0) {
        // 수익률도 0인 경우
        cfComponent = CF * 12 * n;
      } else {
        cfComponent = (CF * 12) * ((Math.pow(1 + R, n) - 1) / R);
      }
    } else {
      // 증가율이 있는 경우: 증가하는 연금 공식
      // 매년 CF × (1+G)^t 만큼 투입하고, 각각이 (1+R)^(n-t) 만큼 성장
      for (let t = 0; t < n; t++) {
        const yearlyContribution = CF * 12 * Math.pow(1 + G, t);
        const growth = Math.pow(1 + R, n - t);
        cfComponent += yearlyContribution * growth;
      }
    }
  }

  return pvComponent + cfComponent;
}

/**
 * 월 투입금액을 연 단위로 변환하여 FV 계산 (연금 방식)
 * @param params FV 계산 파라미터
 * @returns 미래가치
 */
export function calculateFVWithMonthlyContribution(params: FVParams): number {
  const { PV, R, n, CF, G } = params;

  // 현재가치의 미래가치
  const pvComponent = PV * Math.pow(1 + R, n);

  // 월 단위 계산 (더 정확한 계산)
  let cfComponent = 0;
  const totalMonths = n * 12;
  const monthlyRate = Math.pow(1 + R, 1 / 12) - 1; // 월 수익률
  const monthlyGrowth = Math.pow(1 + G, 1 / 12) - 1; // 월 증가율

  for (let month = 0; month < totalMonths; month++) {
    const monthlyContribution = CF * Math.pow(1 + monthlyGrowth, month);
    const remainingMonths = totalMonths - month;
    const growth = Math.pow(1 + monthlyRate, remainingMonths);
    cfComponent += monthlyContribution * growth;
  }

  return pvComponent + cfComponent;
}

/**
 * 현재가치(PV) 역산
 * FV = PV × (1+R)^n + CF 부분
 * PV = (FV - CF부분) / (1+R)^n
 */
export function calculatePV(FV: number, params: Omit<FVParams, 'PV'>): number {
  const { R, n, CF } = params;

  // CF 부분 계산 (PV = 0으로 설정)
  const cfComponent = calculateFV({ PV: 0, R, n, CF, G: params.G });

  // PV 역산
  const pv = (FV - cfComponent) / Math.pow(1 + R, n);

  return pv;
}

/**
 * 정기 투입금액(CF) 역산 - 단순화된 버전
 * 정확한 계산은 solvers.ts에서 수치해석적 방법 사용
 */
export function estimateCF(FV: number, params: Omit<FVParams, 'CF'>): number {
  const { PV, R, n } = params;

  // PV의 미래가치
  const pvComponent = PV * Math.pow(1 + R, n);
  const remaining = FV - pvComponent;

  if (remaining <= 0) {
    return 0; // PV만으로도 목표 달성 가능
  }

  // 단순화: G = 0, 월 복리 무시
  if (R === 0) {
    return remaining / (12 * n);
  }

  // 연금 공식 역산
  const annuityFactor = ((Math.pow(1 + R, n) - 1) / R);
  const annualCF = remaining / annuityFactor;
  return annualCF / 12; // 월 단위로 변환
}
