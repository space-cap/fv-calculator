/**
 * 포매터 유틸리티 테스트
 */

import { describe, it, expect } from 'vitest';
import {
  formatCurrency,
  formatCurrencyDetailed,
  formatPercentage,
  formatPeriod,
  formatNumber,
  parsePercentage,
  parseCurrency,
} from '../formatter';

describe('formatCurrency - 금액 포매팅', () => {
  it('억 단위 포매팅', () => {
    expect(formatCurrency(100000000)).toBe('1.00억원');
    expect(formatCurrency(500000000)).toBe('5.00억원');
    expect(formatCurrency(1234567890)).toBe('12.35억원');
  });

  it('만원 단위 포매팅', () => {
    expect(formatCurrency(10000)).toBe('1만원');
    expect(formatCurrency(50000)).toBe('5만원');
    expect(formatCurrency(123456)).toBe('12만원');
  });

  it('원 단위 포매팅', () => {
    expect(formatCurrency(1000)).toBe('1000원');
    expect(formatCurrency(5000)).toBe('5000원');
  });

  it('음수 처리', () => {
    expect(formatCurrency(-100000000)).toBe('-1.00억원');
    expect(formatCurrency(-50000)).toBe('-5만원');
  });

  it('0원', () => {
    expect(formatCurrency(0)).toBe('0원');
  });
});

describe('formatCurrencyDetailed - 상세 금액 포매팅', () => {
  it('억 + 만원 조합', () => {
    expect(formatCurrencyDetailed(123450000)).toBe('1억 2345만원');
    expect(formatCurrencyDetailed(500000000)).toBe('5억원');
  });

  it('만원만', () => {
    expect(formatCurrencyDetailed(12340000)).toBe('1234만원');
  });

  it('음수', () => {
    expect(formatCurrencyDetailed(-123450000)).toBe('-1억 2345만원');
  });
});

describe('formatPercentage - 퍼센트 포매팅', () => {
  it('기본 퍼센트', () => {
    expect(formatPercentage(0.08)).toBe('8.00%');
    expect(formatPercentage(0.1)).toBe('10.00%');
    expect(formatPercentage(0.125)).toBe('12.50%');
  });

  it('소수점 자리수 지정', () => {
    expect(formatPercentage(0.08, 1)).toBe('8.0%');
    expect(formatPercentage(0.08, 3)).toBe('8.000%');
  });

  it('음수 퍼센트', () => {
    expect(formatPercentage(-0.05)).toBe('-5.00%');
  });

  it('0%', () => {
    expect(formatPercentage(0)).toBe('0.00%');
  });
});

describe('formatPeriod - 기간 포매팅', () => {
  it('정수 년', () => {
    expect(formatPeriod(5)).toBe('5년');
    expect(formatPeriod(10)).toBe('10년');
  });

  it('년 + 월', () => {
    expect(formatPeriod(5.5)).toBe('5년 6개월');
    expect(formatPeriod(10.25)).toBe('10년 3개월');
  });

  it('월만', () => {
    expect(formatPeriod(0.5)).toBe('6개월');
    expect(formatPeriod(0.25)).toBe('3개월');
  });
});

describe('formatNumber - 숫자 포매팅', () => {
  it('천단위 콤마', () => {
    expect(formatNumber(1000)).toBe('1,000');
    expect(formatNumber(1000000)).toBe('1,000,000');
  });

  it('소수점', () => {
    expect(formatNumber(1234.56, 2)).toBe('1,234.56');
  });
});

describe('parsePercentage - 퍼센트 파싱', () => {
  it('기본 퍼센트 파싱', () => {
    expect(parsePercentage('8%')).toBe(0.08);
    expect(parsePercentage('10%')).toBe(0.1);
    expect(parsePercentage('12.5%')).toBe(0.125);
  });

  it('% 기호 없이', () => {
    expect(parsePercentage('8')).toBe(0.08);
    expect(parsePercentage('10')).toBe(0.1);
  });

  it('공백 처리', () => {
    expect(parsePercentage('8 %')).toBe(0.08);
    expect(parsePercentage(' 10% ')).toBe(0.1);
  });

  it('잘못된 입력', () => {
    expect(parsePercentage('abc')).toBeNull();
    expect(parsePercentage('')).toBeNull();
  });
});

describe('parseCurrency - 금액 파싱', () => {
  it('억 단위 파싱', () => {
    expect(parseCurrency('1억')).toBe(100000000);
    expect(parseCurrency('5억')).toBe(500000000);
    expect(parseCurrency('10억')).toBe(1000000000);
  });

  it('만원 단위 파싱', () => {
    expect(parseCurrency('100만원')).toBe(1000000);
    expect(parseCurrency('50만')).toBe(500000);
  });

  it('억 + 만원 조합', () => {
    expect(parseCurrency('1억 5000만원')).toBe(150000000);
    expect(parseCurrency('2억 3000만')).toBe(230000000);
  });

  it('숫자만', () => {
    expect(parseCurrency('100000000')).toBe(100000000);
    expect(parseCurrency('1000000')).toBe(1000000);
  });

  it('콤마 있는 숫자', () => {
    expect(parseCurrency('1,000,000')).toBe(1000000);
    expect(parseCurrency('100,000,000')).toBe(100000000);
  });

  it('원 단위', () => {
    expect(parseCurrency('1000원')).toBe(1000);
    expect(parseCurrency('100원')).toBe(100);
  });

  it('소수점', () => {
    expect(parseCurrency('1.5억')).toBe(150000000);
    expect(parseCurrency('2.3억')).toBeCloseTo(230000000, 0);
  });

  it('공백 처리', () => {
    expect(parseCurrency(' 1억 ')).toBe(100000000);
    expect(parseCurrency('1 억')).toBe(100000000);
  });

  it('잘못된 입력', () => {
    expect(parseCurrency('abc')).toBeNull();
    expect(parseCurrency('')).toBeNull();
  });
});
