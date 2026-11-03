/**
 * 계산 입력 컴포넌트
 * UX: 스마트 입력, 실시간 검증, 도움말 제공
 */

import { useState, useEffect } from 'react';
import type { CalculationMode, CalculatorInput } from '../types/calculator.types';
import { numberToKorean } from '../utils/koreanNumber';

interface Props {
  mode: CalculationMode;
  values: CalculatorInput;
  onChange: (values: CalculatorInput) => void;
}

// 필드 정의
interface Field {
  key: keyof CalculatorInput;
  label: string;
  icon: string;
  placeholder: string;
  tooltip: string;
  unit?: string;
  type: 'currency' | 'percentage' | 'years';
  min?: number;
  max?: number;
  step?: number;
  average?: string; // 평균값 가이드
}

const FIELDS: Record<string, Field> = {
  FV: {
    key: 'FV',
    label: '목표 금액',
    icon: '🎯',
    placeholder: '예: 10000 (1억), 100000 (10억)',
    tooltip: '달성하고 싶은 목표 금액을 만원 단위로 입력하세요',
    unit: '만원',
    type: 'currency',
    average: '일반적으로 50000 ~ 200000만원 (5억 ~ 20억)',
  },
  PV: {
    key: 'PV',
    label: '현재 자산',
    icon: '💰',
    placeholder: '예: 10000 (1억), 5000 (5천만원)',
    tooltip: '현재 가지고 있는 투자 가능한 자산을 만원 단위로 입력하세요',
    unit: '만원',
    type: 'currency',
    average: '중위 자산: 약 10000 ~ 30000만원 (1억 ~ 3억)',
  },
  R: {
    key: 'R',
    label: '예상 수익률',
    icon: '📈',
    placeholder: '예: 8%',
    tooltip: '투자로 기대하는 연 수익률',
    unit: '%',
    type: 'percentage',
    min: 0,
    max: 30,
    step: 0.5,
    average: 'S&P 500 장기 평균: 약 10%',
  },
  n: {
    key: 'n',
    label: '투자 기간',
    icon: '⏰',
    placeholder: '예: 10',
    tooltip: '목표 달성까지의 기간 (년)',
    unit: '년',
    type: 'years',
    min: 1,
    max: 50,
    step: 1,
    average: '일반적으로 10 ~ 30년',
  },
  CF: {
    key: 'CF',
    label: '월 투자금액',
    icon: '💸',
    placeholder: '예: 100 (100만원)',
    tooltip: '매월 투자할 수 있는 금액을 만원 단위로 입력하세요',
    unit: '만원',
    type: 'currency',
    average: '평균 저축액: 50 ~ 150만원',
  },
  G: {
    key: 'G',
    label: '투자금액 증가율',
    icon: '📊',
    placeholder: '예: 3%',
    tooltip: '매년 투자금액이 증가하는 비율 (선택사항)',
    unit: '%',
    type: 'percentage',
    min: 0,
    max: 15,
    step: 0.5,
    average: '일반적으로 연봉 상승률과 비슷 (3 ~ 5%)',
  },
};

// 모드별 필요한 입력 필드
const REQUIRED_FIELDS: Record<CalculationMode, (keyof CalculatorInput)[]> = {
  findR: ['FV', 'PV', 'n', 'CF', 'G'],
  findCF: ['FV', 'PV', 'R', 'n', 'G'],
  findN: ['FV', 'PV', 'R', 'CF', 'G'],
  findFV: ['PV', 'R', 'n', 'CF', 'G'],
  findPV: ['FV', 'R', 'n', 'CF', 'G'],
};

export default function CalculationInputs({ mode, values, onChange }: Props) {
  const [displayValues, setDisplayValues] = useState<Record<string, string>>({});
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const requiredFields = REQUIRED_FIELDS[mode];

  // 값이 변경될 때 표시값 업데이트
  useEffect(() => {
    const newDisplayValues: Record<string, string> = {};

    requiredFields.forEach((fieldKey) => {
      const field = FIELDS[fieldKey];
      const value = values[fieldKey];

      if (value !== undefined && value !== null) {
        if (field.type === 'currency') {
          // 만원 단위로 표시 (원 값을 10000으로 나눔)
          const manwonValue = (value as number) / 10000;
          newDisplayValues[fieldKey] = manwonValue.toLocaleString('ko-KR');
        } else if (field.type === 'percentage') {
          newDisplayValues[fieldKey] = ((value as number) * 100).toString();
        } else {
          newDisplayValues[fieldKey] = value.toString();
        }
      }
    });

    setDisplayValues(newDisplayValues);
  }, [mode, values]);

  const handleInputChange = (fieldKey: string, inputValue: string) => {
    const field = FIELDS[fieldKey];
    setDisplayValues((prev) => ({ ...prev, [fieldKey]: inputValue }));

    let parsedValue: number | null = null;

    if (field.type === 'currency') {
      // 콤마 제거 후 숫자로 파싱
      const cleaned = inputValue.replace(/,/g, '');
      const num = parseFloat(cleaned);
      // 만원 단위 입력이므로 10000을 곱해서 원 단위로 저장
      parsedValue = isNaN(num) ? null : num * 10000;
    } else if (field.type === 'percentage') {
      const num = parseFloat(inputValue);
      parsedValue = isNaN(num) ? null : num / 100;
    } else if (field.type === 'years') {
      const num = parseFloat(inputValue);
      parsedValue = isNaN(num) ? null : num;
    }

    if (parsedValue !== null) {
      onChange({
        ...values,
        [fieldKey]: parsedValue,
      });
    }
  };

  const handleSliderChange = (fieldKey: string, value: number) => {
    const field = FIELDS[fieldKey];

    if (field.type === 'percentage') {
      onChange({
        ...values,
        [fieldKey]: value / 100,
      });
    } else {
      onChange({
        ...values,
        [fieldKey]: value,
      });
    }
  };

  const renderField = (fieldKey: keyof CalculatorInput) => {
    const field = FIELDS[fieldKey];
    const value = values[fieldKey];
    const displayValue = displayValues[fieldKey] || '';
    const isFocused = focusedField === fieldKey;

    return (
      <div key={fieldKey} className="mb-6">
        {/* 레이블 */}
        <div className="flex items-center justify-between mb-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
            <span className="text-xl">{field.icon}</span>
            <span>{field.label}</span>
            {field.unit && (
              <span className="text-xs font-normal text-gray-500">
                ({field.unit})
              </span>
            )}
          </label>

          {/* 툴팁 버튼 */}
          <button
            type="button"
            className="text-gray-400 hover:text-gray-600 transition-colors"
            title={field.tooltip}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </button>
        </div>

        {/* 입력 필드 */}
        <input
          type="text"
          value={displayValue}
          onChange={(e) => handleInputChange(fieldKey, e.target.value)}
          onFocus={() => setFocusedField(fieldKey)}
          onBlur={() => setFocusedField(null)}
          placeholder={field.placeholder}
          className={`
            w-full px-4 py-3 text-lg border-2 rounded-lg
            transition-all duration-200
            ${
              isFocused
                ? 'border-blue-500 ring-2 ring-blue-200'
                : 'border-gray-300 hover:border-gray-400'
            }
            focus:outline-none
          `}
        />

        {/* 한글 금액 표시 (currency 타입만) */}
        {field.type === 'currency' && displayValue && (
          <div className="mt-2 px-3 py-2 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center gap-2">
              <span className="text-blue-600 text-sm font-medium">💰</span>
              <span className="text-blue-800 font-semibold">
                {numberToKorean(parseFloat(displayValue.replace(/,/g, '')) || 0)}
              </span>
            </div>
          </div>
        )}

        {/* 슬라이더 (퍼센트와 년도 필드) */}
        {(field.type === 'percentage' || field.type === 'years') &&
          field.min !== undefined &&
          field.max !== undefined && (
            <div className="mt-3">
              <input
                type="range"
                min={field.min}
                max={field.max}
                step={field.step || 1}
                value={
                  field.type === 'percentage'
                    ? ((value as number) || 0) * 100
                    : (value as number) || field.min
                }
                onChange={(e) =>
                  handleSliderChange(fieldKey, parseFloat(e.target.value))
                }
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>
                  {field.min}
                  {field.unit}
                </span>
                <span>
                  {field.max}
                  {field.unit}
                </span>
              </div>
            </div>
          )}

        {/* 평균값 가이드 */}
        {field.average && (
          <p className="mt-2 text-xs text-gray-500">
            💡 {field.average}
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="w-full">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          정보를 입력해주세요
        </h3>
        <p className="text-sm text-gray-600">
          정확한 계산을 위해 아래 정보가 필요합니다
        </p>
      </div>

      <div className="space-y-4">
        {requiredFields.map((fieldKey) => renderField(fieldKey))}
      </div>

      {/* G(증가율)에 대한 추가 설명 */}
      {requiredFields.includes('G') && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <h4 className="text-sm font-semibold text-gray-700 mb-2">
            💡 투자금액 증가율이란?
          </h4>
          <p className="text-sm text-gray-600">
            매년 연봉이 오르면 투자할 수 있는 금액도 늘어나죠. 예를 들어 증가율 3%는
            매년 투자금액이 3%씩 증가한다는 의미입니다. 확실하지 않다면 0%로 설정하세요.
          </p>
        </div>
      )}
    </div>
  );
}
