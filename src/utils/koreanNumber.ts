/**
 * 숫자를 한글 금액으로 변환
 */

/**
 * 만원 단위 숫자를 한글 금액으로 변환
 * @param manwon 만원 단위 숫자
 * @returns 한글 금액 (예: "1억", "5천만원", "10억 5천만원")
 */
export function numberToKorean(manwon: number): string {
  if (manwon === 0) return '0원';
  if (isNaN(manwon)) return '';

  const won = manwon * 10000; // 원 단위로 변환

  // 조 단위
  const jo = Math.floor(won / 1000000000000);
  const remainder1 = won % 1000000000000;

  // 억 단위
  const eok = Math.floor(remainder1 / 100000000);
  const remainder2 = remainder1 % 100000000;

  // 만 단위
  const man = Math.floor(remainder2 / 10000);
  const remainder3 = remainder2 % 10000;

  // 원 단위 (천, 백, 십, 일)
  const cheon = Math.floor(remainder3 / 1000);
  const baek = Math.floor((remainder3 % 1000) / 100);
  const sip = Math.floor((remainder3 % 100) / 10);
  const il = remainder3 % 10;

  let result = '';

  // 조
  if (jo > 0) {
    result += `${jo}조`;
  }

  // 억
  if (eok > 0) {
    if (result) result += ' ';
    result += `${eok}억`;
  }

  // 만
  if (man > 0) {
    if (result) result += ' ';
    result += `${man}만`;
  }

  // 천, 백, 십, 일
  let wonPart = '';
  if (cheon > 0) wonPart += `${cheon}천`;
  if (baek > 0) wonPart += `${baek}백`;
  if (sip > 0) wonPart += `${sip}십`;
  if (il > 0) wonPart += `${il}`;

  if (wonPart) {
    if (result) result += ' ';
    result += wonPart;
  }

  // 단위 추가
  if (result) {
    result += '원';
  }

  return result;
}

/**
 * 만원 단위 숫자를 간단한 한글 금액으로 변환
 * @param manwon 만원 단위 숫자
 * @returns 간단한 한글 금액 (예: "1억원", "10억원")
 */
export function numberToSimpleKorean(manwon: number): string {
  if (manwon === 0) return '0원';
  if (isNaN(manwon)) return '';

  const won = manwon * 10000;

  // 조 단위
  if (won >= 1000000000000) {
    const jo = Math.floor(won / 1000000000000);
    const remainder = Math.floor((won % 1000000000000) / 100000000);
    if (remainder === 0) {
      return `${jo}조원`;
    } else {
      return `${jo}조 ${remainder}억원`;
    }
  }

  // 억 단위
  if (won >= 100000000) {
    const eok = won / 100000000;
    const remainder = (won % 100000000) / 10000;
    if (remainder === 0) {
      return `${eok}억원`;
    } else if (remainder >= 1000) {
      return `${Math.floor(eok)}억 ${Math.floor(remainder)}만원`;
    } else {
      return `${eok}억원`;
    }
  }

  // 만 단위
  if (won >= 10000) {
    const man = won / 10000;
    return `${man}만원`;
  }

  // 원 단위
  return `${won}원`;
}
