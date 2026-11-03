/**
 * 계산 모드 선택 컴포넌트
 * UX: 일상 언어로 질문 형태로 제시
 */

import type { CalculationMode } from '../types/calculator.types';

interface Mode {
  id: CalculationMode;
  icon: string;
  question: string;
  description: string;
  example: string;
}

const MODES: Mode[] = [
  {
    id: 'findR',
    icon: '📈',
    question: '목표 달성에 필요한 수익률',
    description: '내가 원하는 금액을 모으려면 연 몇 %의 수익이 필요할까요?',
    example: '예: 10년 안에 10억 모으려면 몇 % 수익이 필요할까?',
  },
  {
    id: 'findCF',
    icon: '💰',
    question: '매월 얼마를 투자해야 하는지',
    description: '목표 금액을 달성하려면 매월 얼마를 투자해야 할까요?',
    example: '예: 10년 안에 5억 모으려면 매월 얼마씩?',
  },
  {
    id: 'findN',
    icon: '⏰',
    question: '목표 달성까지 얼마나 걸리는지',
    description: '현재 조건으로 목표 금액을 모으는데 얼마나 걸릴까요?',
    example: '예: 3억 모으는데 몇 년이 걸릴까?',
  },
  {
    id: 'findFV',
    icon: '🎯',
    question: '미래에 얼마를 모을 수 있는지',
    description: '현재 조건으로 투자하면 미래에 얼마를 모을 수 있을까요?',
    example: '예: 10년 후에 내 자산은 얼마가 될까?',
  },
  {
    id: 'findPV',
    icon: '🏦',
    question: '초기 자본이 얼마나 필요한지',
    description: '목표를 달성하려면 처음에 얼마가 있어야 할까요?',
    example: '예: 10년 후 5억을 만들려면 지금 얼마가 필요할까?',
  },
];

interface Props {
  selected: CalculationMode;
  onChange: (mode: CalculationMode) => void;
}

export default function CalculatorModeSelector({ selected, onChange }: Props) {
  return (
    <div className="w-full">
      {/* 헤더 */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          무엇을 알고 싶으신가요?
        </h2>
        <p className="text-gray-600">
          궁금한 항목을 선택해주세요
        </p>
      </div>

      {/* 모드 선택 카드들 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {MODES.map((mode) => (
          <button
            key={mode.id}
            onClick={() => onChange(mode.id)}
            className={`
              relative p-6 rounded-xl border-2 transition-all duration-200
              text-left hover:shadow-lg
              ${
                selected === mode.id
                  ? 'border-blue-500 bg-blue-50 shadow-md'
                  : 'border-gray-200 bg-white hover:border-blue-300'
              }
            `}
          >
            {/* 선택 표시 */}
            {selected === mode.id && (
              <div className="absolute top-4 right-4">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </div>
            )}

            {/* 아이콘 */}
            <div className="text-4xl mb-3">{mode.icon}</div>

            {/* 제목 */}
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {mode.question}
            </h3>

            {/* 설명 */}
            <p className="text-sm text-gray-600 mb-3">
              {mode.description}
            </p>

            {/* 예시 */}
            <p className="text-xs text-gray-500 italic">
              {mode.example}
            </p>
          </button>
        ))}
      </div>

      {/* 도움말 */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <div className="flex items-start gap-3">
          <div className="text-2xl">💡</div>
          <div>
            <h4 className="font-semibold text-blue-900 mb-1">
              처음 사용하시나요?
            </h4>
            <p className="text-sm text-blue-800">
              가장 많이 사용하는 기능은 <strong>"목표 달성에 필요한 수익률"</strong>과{' '}
              <strong>"매월 얼마를 투자해야 하는지"</strong>입니다.
              재무 목표가 있다면 이 두 가지부터 시작해보세요!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
