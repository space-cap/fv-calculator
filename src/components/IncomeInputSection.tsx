/**
 * 소득 입력 섹션 컴포넌트
 * 여러 소득 항목을 관리하고 총 소득 및 투자 가능 금액을 계산
 */

import { useState, useEffect } from 'react';
import type { IncomeItem as IncomeItemType } from '../types/calculator.types';
import IncomeItem from './IncomeItem';
import AddIncomeButton from './AddIncomeButton';

interface IncomeInputSectionProps {
  onInvestmentAmountChange: (amount: number) => void;
}

const STORAGE_KEY_INCOME = 'fv-calculator-income-items';
const STORAGE_KEY_RATE = 'fv-calculator-investment-rate';

export default function IncomeInputSection({ onInvestmentAmountChange }: IncomeInputSectionProps) {
  // localStorage에서 초기값 불러오기
  const [incomeItems, setIncomeItems] = useState<IncomeItemType[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_INCOME);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [investmentRate, setInvestmentRate] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_RATE);
      return saved ? parseInt(saved) : 30;
    } catch {
      return 30;
    }
  });

  // 총 소득 계산
  const totalIncome = incomeItems.reduce((sum, item) => sum + item.amount, 0);

  // 투자 가능 금액 계산
  const investmentAmount = Math.floor((totalIncome * investmentRate) / 100);

  // 소득 항목이 변경될 때마다 localStorage에 저장
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_INCOME, JSON.stringify(incomeItems));
    } catch (error) {
      console.error('Failed to save income items:', error);
    }
  }, [incomeItems]);

  // 투자 비율이 변경될 때마다 localStorage에 저장
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_RATE, investmentRate.toString());
    } catch (error) {
      console.error('Failed to save investment rate:', error);
    }
  }, [investmentRate]);

  // 투자 가능 금액이 변경될 때마다 부모 컴포넌트에 알림 (useEffect 사용)
  useEffect(() => {
    onInvestmentAmountChange(investmentAmount);
  }, [investmentAmount, onInvestmentAmountChange]);

  // 소득 항목 추가
  const handleAddIncome = (name: string) => {
    const newItem: IncomeItemType = {
      id: `income-${Date.now()}-${Math.random()}`,
      name,
      amount: 0,
      isPreset: false,
    };
    setIncomeItems([...incomeItems, newItem]);
  };

  // 소득 금액 업데이트
  const handleUpdateIncome = (id: string, amount: number) => {
    setIncomeItems(incomeItems.map(item =>
      item.id === id ? { ...item, amount } : item
    ));
  };

  // 소득 항목 삭제
  const handleDeleteIncome = (id: string) => {
    setIncomeItems(incomeItems.filter(item => item.id !== id));
  };

  // 투자 비율 변경
  const handleRateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newRate = parseInt(e.target.value);
    setInvestmentRate(newRate);
  };

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">💼 소득 관리</h2>
        <p className="text-gray-600">
          월별 소득을 입력하고 투자 가능 금액을 확인하세요
        </p>
      </div>

      {/* 소득 항목 리스트 */}
      <div className="space-y-3">
        {incomeItems.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
            <div className="text-6xl mb-4">📊</div>
            <p className="text-gray-500 font-medium mb-2">아직 소득 항목이 없습니다</p>
            <p className="text-sm text-gray-400">아래 버튼을 눌러 소득 항목을 추가해보세요</p>
          </div>
        ) : (
          incomeItems.map(item => (
            <IncomeItem
              key={item.id}
              item={item}
              onUpdate={handleUpdateIncome}
              onDelete={handleDeleteIncome}
            />
          ))
        )}
      </div>

      {/* 소득 추가 버튼 */}
      <AddIncomeButton onAdd={handleAddIncome} />

      {/* 총 소득 및 투자 가능 금액 */}
      {totalIncome > 0 && (
        <div className="mt-6 p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
          {/* 총 소득 */}
          <div className="mb-4 pb-4 border-b border-blue-200">
            <div className="flex justify-between items-center">
              <span className="text-gray-700 font-medium">총 월 소득</span>
              <div className="text-right">
                <div className="text-2xl font-bold text-gray-800">
                  {(totalIncome / 10000).toLocaleString('ko-KR')} 만원
                </div>
                <div className="text-sm text-blue-600 font-semibold">
                  {formatKoreanAmount(totalIncome)}
                </div>
              </div>
            </div>
          </div>

          {/* 투자 비율 슬라이더 */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <label className="text-gray-700 font-medium">투자 비율</label>
              <span className="text-xl font-bold text-blue-600">{investmentRate}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={investmentRate}
              onChange={handleRateChange}
              className="w-full h-3 bg-blue-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>0%</span>
              <span>25%</span>
              <span>50%</span>
              <span>75%</span>
              <span>100%</span>
            </div>
          </div>

          {/* 투자 가능 금액 */}
          <div className="p-4 bg-white rounded-lg border-2 border-blue-300">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-2xl">💰</span>
                <span className="text-gray-700 font-medium">월 투자 가능 금액</span>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-blue-600">
                  {(investmentAmount / 10000).toLocaleString('ko-KR')} 만원
                </div>
                <div className="text-sm text-gray-600 font-semibold">
                  {formatKoreanAmount(investmentAmount)}
                </div>
              </div>
            </div>

            {/* 가이드 메시지 */}
            <div className="mt-3 pt-3 border-t border-gray-200">
              <p className="text-xs text-gray-600">
                💡 일반적으로 소득의 20-30%를 투자에 배분하는 것이 권장됩니다.
                본인의 상황에 맞게 조절하세요.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 안내 메시지 */}
      {incomeItems.length > 0 && totalIncome === 0 && (
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-start gap-2">
            <span className="text-xl">⚠️</span>
            <div>
              <p className="text-sm font-medium text-yellow-800">
                소득 금액을 입력해주세요
              </p>
              <p className="text-xs text-yellow-600 mt-1">
                각 소득 항목의 금액을 입력하면 투자 가능 금액이 계산됩니다.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * 금액을 한글로 변환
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
