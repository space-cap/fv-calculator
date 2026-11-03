/**
 * 계산기 테스트 (간단한 검증용)
 */

import { calculate } from './calculator';
import type { CalculatorInput } from '../types/calculator.types';

console.log('=== FV Calculator 테스트 시작 ===\n');

// 테스트 1: 미래가치 계산
console.log('테스트 1: 미래가치 계산');
console.log('조건: 현재 1억원, 연 8% 수익, 10년, 월 100만원 투입, 증가율 3%');
const test1: CalculatorInput = {
  mode: 'findFV',
  PV: 100000000, // 1억
  R: 0.08,       // 8%
  n: 10,         // 10년
  CF: 1000000,   // 100만원
  G: 0.03,       // 3%
};
const result1 = calculate(test1);
console.log('결과:', result1);
console.log('');

// 테스트 2: 필요 수익률 계산
console.log('테스트 2: 필요 수익률 계산');
console.log('조건: 10년 안에 10억 모으기, 현재 1억원, 월 100만원 투입, 증가율 3%');
const test2: CalculatorInput = {
  mode: 'findR',
  FV: 1000000000, // 10억
  PV: 100000000,  // 1억
  n: 10,
  CF: 1000000,
  G: 0.03,
};
const result2 = calculate(test2);
console.log('결과:', result2);
console.log('');

// 테스트 3: 필요 투입금액 계산
console.log('테스트 3: 필요 투입금액 계산');
console.log('조건: 10년 안에 5억 모으기, 현재 1억원, 연 8% 수익, 증가율 0%');
const test3: CalculatorInput = {
  mode: 'findCF',
  FV: 500000000, // 5억
  PV: 100000000, // 1억
  R: 0.08,
  n: 10,
  G: 0,
};
const result3 = calculate(test3);
console.log('결과:', result3);
console.log('');

// 테스트 4: 필요 기간 계산
console.log('테스트 4: 필요 기간 계산');
console.log('조건: 3억 모으기, 현재 1억원, 연 10% 수익, 월 50만원 투입, 증가율 0%');
const test4: CalculatorInput = {
  mode: 'findN',
  FV: 300000000, // 3억
  PV: 100000000, // 1억
  R: 0.10,
  CF: 500000,
  G: 0,
};
const result4 = calculate(test4);
console.log('결과:', result4);
console.log('');

// 테스트 5: 필요 초기자본 계산
console.log('테스트 5: 필요 초기자본 계산');
console.log('조건: 10년 후 5억, 연 7% 수익, 월 30만원 투입, 증가율 0%');
const test5: CalculatorInput = {
  mode: 'findPV',
  FV: 500000000, // 5억
  R: 0.07,
  n: 10,
  CF: 300000,
  G: 0,
};
const result5 = calculate(test5);
console.log('결과:', result5);
console.log('');

// 테스트 6: 에러 케이스 - 입력값 누락
console.log('테스트 6: 에러 케이스 - 입력값 누락');
const test6: CalculatorInput = {
  mode: 'findR',
  FV: 1000000000,
  // PV 누락
  n: 10,
  CF: 1000000,
  G: 0.03,
};
const result6 = calculate(test6);
console.log('결과:', result6);
console.log('');

console.log('=== 테스트 완료 ===');
