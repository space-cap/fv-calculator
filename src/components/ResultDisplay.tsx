/**
 * 결과 표시 컴포넌트
 * UX: 명확한 결과, 컨텍스트 제공, 실용적 제안
 */

import type { CalculatorResult, CalculationMode } from '../types/calculator.types';

interface Props {
  result: CalculatorResult | null;
  mode: CalculationMode;
  onReset: () => void;
}

// 모드별 제목과 설명
const MODE_INFO: Record<
  CalculationMode,
  { title: string; successIcon: string; unit: string }
> = {
  findR: {
    title: '목표 달성에 필요한 연 수익률',
    successIcon: '📈',
    unit: '%',
  },
  findCF: {
    title: '매월 투자해야 하는 금액',
    successIcon: '💰',
    unit: '원',
  },
  findN: {
    title: '목표 달성까지 걸리는 기간',
    successIcon: '⏰',
    unit: '년',
  },
  findFV: {
    title: '미래에 모을 수 있는 금액',
    successIcon: '🎯',
    unit: '원',
  },
  findPV: {
    title: '필요한 초기 자본',
    successIcon: '🏦',
    unit: '원',
  },
};

// 수익률 평가
function evaluateReturnRate(rate: number): {
  level: string;
  color: string;
  message: string;
} {
  const ratePercent = rate * 100;

  if (ratePercent < 0) {
    return {
      level: '손실',
      color: 'text-red-600',
      message: '계산된 수익률이 음수입니다. 목표를 재검토해주세요.',
    };
  } else if (ratePercent <= 5) {
    return {
      level: '매우 보수적',
      color: 'text-green-600',
      message: '예금이나 채권으로도 충분히 달성 가능한 수익률입니다.',
    };
  } else if (ratePercent <= 10) {
    return {
      level: '보수적',
      color: 'text-green-600',
      message: '장기 인덱스 펀드 투자로 달성 가능한 수익률입니다. (S&P 500 평균: 약 10%)',
    };
  } else if (ratePercent <= 15) {
    return {
      level: '적극적',
      color: 'text-yellow-600',
      message: '개별 주식이나 성장주 투자가 필요한 수익률입니다. 위험도가 높아집니다.',
    };
  } else if (ratePercent <= 25) {
    return {
      level: '매우 적극적',
      color: 'text-orange-600',
      message: '매우 높은 수익률입니다. 레버리지나 고위험 투자가 필요할 수 있습니다.',
    };
  } else {
    return {
      level: '비현실적',
      color: 'text-red-600',
      message: '이 수익률은 달성하기 매우 어렵습니다. 목표 금액을 낮추거나 기간을 늘려보세요.',
    };
  }
}

// 월 투자금액 평가
function evaluateMonthlyInvestment(amount: number): string | null {
  if (amount > 5000000) {
    return '월 500만원 이상은 매우 큰 금액입니다. 실현 가능한지 확인해주세요.';
  } else if (amount > 3000000) {
    return '월 300만원 이상은 고소득자 수준입니다.';
  } else if (amount > 1000000) {
    return '일반적인 투자 금액 범위입니다.';
  }
  return null;
}

// 기간 평가
function evaluatePeriod(years: number): string | null {
  if (years < 1) {
    return '1년 미만은 매우 짧은 기간입니다. 단기 투자는 변동성이 클 수 있습니다.';
  } else if (years > 30) {
    return '30년 이상은 매우 긴 기간입니다. 중간 목표를 설정하는 것이 좋습니다.';
  }
  return null;
}

export default function ResultDisplay({ result, mode, onReset }: Props) {
  if (!result) {
    return null;
  }

  const modeInfo = MODE_INFO[mode];

  // 에러 처리
  if (!result.success) {
    return (
      <div className="w-full">
        <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6">
          <div className="flex items-start gap-3">
            <div className="text-3xl">⚠️</div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-red-900 mb-2">
                계산할 수 없습니다
              </h3>
              <p className="text-red-800 whitespace-pre-line">
                {result.error}
              </p>

              <div className="mt-4">
                <h4 className="font-semibold text-red-900 mb-2">💡 해결 방법:</h4>
                <ul className="list-disc list-inside text-sm text-red-800 space-y-1">
                  <li>입력값을 다시 확인해주세요</li>
                  <li>목표 금액을 조정해보세요</li>
                  <li>투자 기간을 늘려보세요</li>
                  <li>월 투자금액을 높여보세요</li>
                </ul>
              </div>

              <button
                onClick={onReset}
                className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                다시 계산하기
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 모드별 특수 평가
  let evaluation = null;

  if (mode === 'findR') {
    const evalResult = evaluateReturnRate(result.value);
    evaluation = (
      <div className={`${evalResult.color}`}>
        <div className="font-semibold mb-1">
          투자 난이도: {evalResult.level}
        </div>
        <div className="text-sm">{evalResult.message}</div>
      </div>
    );
  } else if (mode === 'findCF') {
    const message = evaluateMonthlyInvestment(result.value);
    if (message) {
      evaluation = <div className="text-sm text-blue-600">{message}</div>;
    }
  } else if (mode === 'findN') {
    const message = evaluatePeriod(result.value);
    if (message) {
      evaluation = <div className="text-sm text-yellow-600">{message}</div>;
    }
  }

  return (
    <div className="w-full">
      {/* 성공 결과 */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-8">
        {/* 제목 */}
        <div className="text-center mb-6">
          <div className="text-5xl mb-3">{modeInfo.successIcon}</div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            {modeInfo.title}
          </h3>
        </div>

        {/* 결과값 - 큰 글씨로 강조 */}
        <div className="bg-white rounded-xl p-8 shadow-lg text-center mb-6">
          <div className="text-5xl font-bold text-blue-600 mb-2">
            {result.formatted}
          </div>
          {result.iterations !== undefined && (
            <div className="text-xs text-gray-500">
              {result.iterations}회 반복 계산으로 수렴
            </div>
          )}
        </div>

        {/* 평가 및 피드백 */}
        {evaluation && (
          <div className="bg-white rounded-lg p-4 mb-6 border border-blue-200">
            {evaluation}
          </div>
        )}

        {/* 경고 메시지 */}
        {result.error && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-2">
              <div className="text-xl">⚠️</div>
              <div className="text-sm text-yellow-800">{result.error}</div>
            </div>
          </div>
        )}

        {/* 추가 인사이트 */}
        <div className="bg-white rounded-lg p-4 border border-blue-200">
          <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <span>💡</span>
            <span>알아두면 좋은 정보</span>
          </h4>

          <div className="space-y-2 text-sm text-gray-700">
            {mode === 'findR' && (
              <>
                <p>• S&P 500 장기 평균 수익률: 약 10%</p>
                <p>• 한국 코스피 장기 평균 수익률: 약 8%</p>
                <p>• 예금 금리: 약 3~5%</p>
              </>
            )}

            {mode === 'findCF' && (
              <>
                <p>• 일반 가구 평균 저축액: 월 50~100만원</p>
                <p>• 고소득 가구 평균 저축액: 월 200~300만원</p>
                <p>• 저축률 목표: 소득의 20~30%</p>
              </>
            )}

            {mode === 'findN' && (
              <>
                <p>• 은퇴 자금 목표: 일반적으로 20~30년 투자</p>
                <p>• 주택 구입 자금: 일반적으로 5~10년 투자</p>
                <p>• 복리 효과는 시간이 길수록 커집니다</p>
              </>
            )}

            {mode === 'findFV' && (
              <>
                <p>• 복리의 마법: 시간이 지날수록 가속화됩니다</p>
                <p>• 72의 법칙: 72을 수익률로 나누면 자산이 2배 되는 기간</p>
                <p>• 예: 10% 수익률이면 약 7.2년 후 2배</p>
              </>
            )}

            {mode === 'findPV' && (
              <>
                <p>• 초기 자본이 클수록 복리 효과가 큽니다</p>
                <p>• 정기 투입도 중요하지만 시드머니도 중요합니다</p>
                <p>• 목표의 30~50%는 초기 자본으로 확보하면 유리합니다</p>
              </>
            )}
          </div>
        </div>

        {/* 액션 버튼 */}
        <div className="mt-6 flex gap-3">
          <button
            onClick={onReset}
            className="flex-1 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            다른 조건으로 계산하기
          </button>
        </div>
      </div>
    </div>
  );
}
