/**
 * 결과값 포매팅 유틸리티
 */

/**
 * 금액을 억/만원 단위로 포매팅
 */
export function formatCurrency(amount: number): string {
  const absAmount = Math.abs(amount);

  if (absAmount >= 100000000) {
    // 1억 이상
    const eok = amount / 100000000;
    return `${eok.toFixed(2)}억원`;
  } else if (absAmount >= 10000) {
    // 1만원 이상
    const man = amount / 10000;
    return `${man.toFixed(0)}만원`;
  } else {
    // 1만원 미만
    return `${amount.toFixed(0)}원`;
  }
}

/**
 * 금액을 상세하게 포매팅 (억 + 만원)
 */
export function formatCurrencyDetailed(amount: number): string {
  const absAmount = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';

  if (absAmount >= 100000000) {
    const eok = Math.floor(absAmount / 100000000);
    const man = Math.floor((absAmount % 100000000) / 10000);

    if (man > 0) {
      return `${sign}${eok}억 ${man}만원`;
    } else {
      return `${sign}${eok}억원`;
    }
  } else if (absAmount >= 10000) {
    const man = Math.floor(absAmount / 10000);
    return `${sign}${man}만원`;
  } else {
    return `${sign}${absAmount.toFixed(0)}원`;
  }
}

/**
 * 퍼센트로 포매팅
 */
export function formatPercentage(rate: number, decimals: number = 2): string {
  return `${(rate * 100).toFixed(decimals)}%`;
}

/**
 * 기간을 년/월로 포매팅
 */
export function formatPeriod(years: number): string {
  const wholeYears = Math.floor(years);
  const months = Math.round((years - wholeYears) * 12);

  if (wholeYears === 0) {
    return `${months}개월`;
  } else if (months === 0) {
    return `${wholeYears}년`;
  } else {
    return `${wholeYears}년 ${months}개월`;
  }
}

/**
 * 숫자를 천단위 콤마로 포매팅
 */
export function formatNumber(num: number, decimals: number = 0): string {
  return num.toLocaleString('ko-KR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * 퍼센트 문자열을 숫자로 파싱
 */
export function parsePercentage(str: string): number | null {
  const cleaned = str.replace(/[%\s]/g, '');
  const num = parseFloat(cleaned);

  if (isNaN(num)) {
    return null;
  }

  return num / 100;
}

/**
 * 금액 문자열을 숫자로 파싱 (억, 만원 지원)
 */
export function parseCurrency(str: string): number | null {
  // 쉼표 제거
  let cleaned = str.replace(/[,\s]/g, '');

  // 억/만원 처리
  if (cleaned.includes('억')) {
    const parts = cleaned.split('억');
    const eokPart = parseFloat(parts[0]);
    if (isNaN(eokPart)) return null;

    let result = eokPart * 100000000;

    // 만원 부분 처리
    if (parts[1]) {
      const manPart = parts[1].replace(/[만원]/g, '');
      if (manPart) {
        const man = parseFloat(manPart);
        if (!isNaN(man)) {
          result += man * 10000;
        }
      }
    }

    return result;
  } else if (cleaned.includes('만')) {
    cleaned = cleaned.replace(/[만원]/g, '');
    const num = parseFloat(cleaned);
    if (isNaN(num)) return null;
    return num * 10000;
  } else {
    cleaned = cleaned.replace(/[원]/g, '');
    const num = parseFloat(cleaned);
    if (isNaN(num)) return null;
    return num;
  }
}

/**
 * 계산 모드를 한글로 변환
 */
export function getCalculationModeLabel(mode: string): string {
  const labels: Record<string, string> = {
    findR: '필요 수익률 계산',
    findCF: '필요 투입금액 계산',
    findN: '필요 기간 계산',
    findFV: '미래가치 계산',
    findPV: '필요 초기자본 계산',
  };

  return labels[mode] || mode;
}

/**
 * 결과 단위 반환
 */
export function getResultUnit(mode: string): string {
  const units: Record<string, string> = {
    findR: '%',
    findCF: '원',
    findN: '년',
    findFV: '원',
    findPV: '원',
  };

  return units[mode] || '';
}
