/**
 * 개별 소득 항목 컴포넌트
 */

import { useState, useEffect } from 'react';
import type { IncomeItem as IncomeItemType } from '../types/calculator.types';

interface IncomeItemProps {
  item: IncomeItemType;
  onUpdate: (id: string, amount: number) => void;
  onDelete: (id: string) => void;
}

export default function IncomeItem({ item, onUpdate, onDelete }: IncomeItemProps) {
  // 로컬 표시 상태 (사용자가 입력하는 값)
  const [displayValue, setDisplayValue] = useState('');

  // item.amount가 변경되면 displayValue 업데이트
  useEffect(() => {
    const manwon = item.amount / 10000;
    setDisplayValue(manwon > 0 ? manwon.toLocaleString('ko-KR') : '');
  }, [item.amount]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setDisplayValue(value); // 입력값 즉시 반영

    const cleaned = value.replace(/,/g, '');
    const num = parseFloat(cleaned);

    if (!isNaN(num) && num >= 0) {
      // 만원을 원으로 변환
      onUpdate(item.id, num * 10000);
    } else if (cleaned === '') {
      onUpdate(item.id, 0);
    }
  };

  const handleDelete = () => {
    onDelete(item.id);
  };

  return (
    <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition-colors">
      {/* 소득 유형 */}
      <div className="flex-shrink-0 w-32">
        <div className="flex items-center gap-2">
          <span className="text-2xl">💼</span>
          <span className="font-medium text-gray-700">{item.name}</span>
        </div>
      </div>

      {/* 금액 입력 */}
      <div className="flex-1">
        <div className="relative">
          <input
            type="text"
            value={displayValue}
            onChange={handleChange}
            className="w-full pl-4 pr-16 py-2 text-right text-lg font-semibold border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="0"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
            <span className="text-gray-400 text-sm">만원</span>
          </div>
        </div>

        {/* 한글 금액 표시 */}
        {item.amount > 0 && (
          <div className="mt-2 px-3 py-1.5 bg-blue-50 rounded-md border border-blue-200">
            <div className="flex items-center gap-2">
              <span className="text-blue-600 text-xs font-medium">💰</span>
              <span className="text-blue-800 text-sm font-semibold">
                {formatKoreanAmount(item.amount)}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* 삭제 버튼 */}
      {!item.isPreset && (
        <button
          onClick={handleDelete}
          className="flex-shrink-0 p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
          title="삭제"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}

      {/* 프리셋 항목은 자물쇠 아이콘 */}
      {item.isPreset && (
        <div className="flex-shrink-0 p-2 text-gray-400" title="기본 항목">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
      )}
    </div>
  );
}

/**
 * 금액을 한글로 변환 (간단 버전)
 */
function formatKoreanAmount(won: number): string {
  if (won === 0) return '0원';

  const eok = Math.floor(won / 100000000);
  const man = Math.floor((won % 100000000) / 10000);

  let result = '';

  if (eok > 0) {
    result += `${eok}억`;
  }

  if (man > 0) {
    if (result) result += ' ';
    result += `${man}만원`;
  } else if (eok > 0) {
    result += '원';
  }

  return result;
}
