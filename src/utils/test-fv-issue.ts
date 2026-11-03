/**
 * FV 계산 음수 이슈 테스트
 */

import { calculate } from './calculator';

console.log('=== FV 계산 테스트 ===\n');

// 테스트: 미래가치 계산
const testCase = {
  mode: 'findFV' as const,
  PV: 100000000,  // 1억
  R: 0.08,        // 8%
  n: 10,          // 10년
  CF: 1000000,    // 100만원
  G: 0.03,        // 3%
};

console.log('입력값:', testCase);
const result = calculate(testCase);
console.log('결과:', result);

// 직접 계산 테스트
import { calculateFV } from './fvCalculator';

const directResult = calculateFV({
  PV: 100000000,
  R: 0.08,
  n: 10,
  CF: 1000000,
  G: 0.03,
});

console.log('\n직접 calculateFV 호출 결과:', directResult);

// 간단한 케이스
const simpleCase = {
  mode: 'findFV' as const,
  PV: 10000000,   // 1천만원
  R: 0.05,        // 5%
  n: 5,           // 5년
  CF: 100000,     // 10만원
  G: 0,           // 0%
};

console.log('\n간단한 케이스:', simpleCase);
const simpleResult = calculate(simpleCase);
console.log('결과:', simpleResult);
