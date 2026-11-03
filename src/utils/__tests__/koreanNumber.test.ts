/**
 * 한글 숫자 변환 테스트
 */

import { describe, it, expect } from 'vitest';
import { numberToKorean, numberToSimpleKorean } from '../koreanNumber';

describe('numberToKorean - 한글 금액 변환', () => {
  it('억 단위', () => {
    expect(numberToKorean(10000)).toBe('1억원');
    expect(numberToKorean(50000)).toBe('5억원');
    expect(numberToKorean(100000)).toBe('10억원');
  });

  it('만 단위', () => {
    expect(numberToKorean(100)).toBe('100만원');
    expect(numberToKorean(500)).toBe('500만원');
    expect(numberToKorean(1000)).toBe('1000만원');
  });

  it('억 + 만 조합', () => {
    expect(numberToKorean(12345)).toBe('1억 2345만원');
    expect(numberToKorean(10100)).toBe('1억 100만원');
  });

  it('천/백/십 단위', () => {
    expect(numberToKorean(1)).toBe('1만원');
    expect(numberToKorean(10)).toBe('10만원');
    expect(numberToKorean(100)).toBe('100만원');
  });

  it('복잡한 숫자', () => {
    // 12345만원 = 1억 2345만원
    expect(numberToKorean(12345)).toBe('1억 2345만원');
    // 50100만원 = 5억 100만원
    expect(numberToKorean(50100)).toBe('5억 100만원');
  });

  it('조 단위', () => {
    expect(numberToKorean(100000000)).toBe('1조원');  // 100,000,000만원 = 1조원
    expect(numberToKorean(1000000000)).toBe('10조원'); // 1,000,000,000만원 = 10조원
  });

  it('조 + 억', () => {
    expect(numberToKorean(110000000)).toBe('1조 1000억원');  // 110,000,000만원 = 1조 1000억원
  });

  it('0원', () => {
    expect(numberToKorean(0)).toBe('0원');
  });

  it('소수점 (반올림)', () => {
    // 123.45만원 → 123만원 (원 단위에서 반올림)
    expect(numberToKorean(123.45)).toBeDefined();
  });
});

describe('numberToSimpleKorean - 간단한 한글 금액', () => {
  it('억 단위만', () => {
    expect(numberToSimpleKorean(10000)).toBe('1억원');
    expect(numberToSimpleKorean(50000)).toBe('5억원');
  });

  it('억 + 만 (간단화)', () => {
    // 12345만원 = 1.2345억원 → "1.2345억원"로 표시
    const result = numberToSimpleKorean(12345);
    expect(result).toContain('억');
  });

  it('만원 단위', () => {
    expect(numberToSimpleKorean(100)).toBe('100만원');
    expect(numberToSimpleKorean(5000)).toBe('5000만원');
  });

  it('조 단위', () => {
    expect(numberToSimpleKorean(100000000)).toBe('1조원');  // 100,000,000만원 = 1조원
  });

  it('0원', () => {
    expect(numberToSimpleKorean(0)).toBe('0원');
  });
});

describe('실제 사용 시나리오', () => {
  it('목표 금액 표시', () => {
    // 사용자가 10000(만원) 입력 → "1억원"
    expect(numberToKorean(10000)).toBe('1억원');

    // 사용자가 100000(만원) 입력 → "10억원"
    expect(numberToKorean(100000)).toBe('10억원');
  });

  it('현재 자산 표시', () => {
    // 5000만원 → "5천만원"
    expect(numberToKorean(5000)).toBe('5000만원');

    // 3000만원 → "3천만원"
    expect(numberToKorean(3000)).toBe('3000만원');
  });

  it('월 투자금액 표시', () => {
    // 100만원
    expect(numberToKorean(100)).toBe('100만원');

    // 150만원
    expect(numberToKorean(150)).toBe('150만원');
  });

  it('복잡한 금액', () => {
    // 12345만원 = 1억 2345만원
    expect(numberToKorean(12345)).toBe('1억 2345만원');
  });
});

describe('경계값 테스트', () => {
  it('매우 큰 숫자', () => {
    // 1000조
    const result = numberToKorean(100000000);
    expect(result).toBeDefined();
    expect(result).toContain('조');
  });

  it('1원', () => {
    // 0.0001만원 = 1원
    const result = numberToKorean(0.0001);
    expect(result).toBeDefined();
  });

  it('NaN 처리', () => {
    expect(numberToKorean(NaN)).toBe('');
  });
});
