/**
 * FV Calculator 메인 애플리케이션
 * UX: 단계별 진행, 명확한 흐름
 */

import { useState } from 'react';
import type { CalculationMode, CalculatorInput, CalculatorResult } from './types/calculator.types';
import { calculate } from './utils/calculator';
import CalculatorModeSelector from './components/CalculatorModeSelector';
import CalculationInputs from './components/CalculationInputs';
import ResultDisplay from './components/ResultDisplay';
import IncomeInputSection from './components/IncomeInputSection';

// 단계
type Step = 'mode' | 'input' | 'result';

// 입력 탭
type InputTab = 'basic' | 'income';

function App() {
  // 상태 관리
  const [step, setStep] = useState<Step>('mode');
  const [inputTab, setInputTab] = useState<InputTab>('basic');
  const [calculatorInput, setCalculatorInput] = useState<CalculatorInput>({
    mode: 'findR',
    FV: undefined,
    PV: undefined,
    R: undefined,
    n: undefined,
    CF: undefined,
    G: 0, // 기본값 0%
  });
  const [result, setResult] = useState<CalculatorResult | null>(null);

  // 소득 관리에서 계산된 투자 가능 금액 처리
  const handleInvestmentAmountChange = (amount: number) => {
    setCalculatorInput(prev => ({
      ...prev,
      CF: amount,
    }));
  };

  // 모드 선택 핸들러
  const handleModeChange = (mode: CalculationMode) => {
    setCalculatorInput({
      mode,
      FV: undefined,
      PV: undefined,
      R: undefined,
      n: undefined,
      CF: undefined,
      G: 0,
    });
  };

  // 모드 선택 완료
  const handleModeNext = () => {
    setStep('input');
  };

  // 계산 실행
  const handleCalculate = () => {
    const calcResult = calculate(calculatorInput);
    setResult(calcResult);
    setStep('result');

    // 결과로 스크롤
    setTimeout(() => {
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }, 100);
  };

  // 다시 계산
  const handleReset = () => {
    setResult(null);
    setStep('mode');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 입력 단계로 돌아가기
  const handleBackToInput = () => {
    setStep('input');
  };

  // 모드 변경 (입력 단계에서)
  const handleBackToMode = () => {
    setStep('mode');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* 헤더 */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="text-4xl">🏦</div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                미래가치 계산기
              </h1>
              <p className="text-sm text-gray-600">
                재무 목표를 달성하기 위한 계산 도구
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* 진행 상황 표시 */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="flex items-center justify-center gap-2 mb-8">
          {/* 1단계 */}
          <div className="flex items-center">
            <div
              className={`
                w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm
                ${
                  step === 'mode'
                    ? 'bg-blue-600 text-white'
                    : 'bg-blue-100 text-blue-600'
                }
              `}
            >
              {step === 'mode' ? '1' : '✓'}
            </div>
            <div className="ml-2 text-sm font-medium text-gray-700">
              목표 선택
            </div>
          </div>

          {/* 연결선 */}
          <div className="w-12 h-0.5 bg-gray-300"></div>

          {/* 2단계 */}
          <div className="flex items-center">
            <div
              className={`
                w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm
                ${
                  step === 'input'
                    ? 'bg-blue-600 text-white'
                    : step === 'result'
                    ? 'bg-blue-100 text-blue-600'
                    : 'bg-gray-200 text-gray-400'
                }
              `}
            >
              {step === 'result' ? '✓' : '2'}
            </div>
            <div className="ml-2 text-sm font-medium text-gray-700">
              정보 입력
            </div>
          </div>

          {/* 연결선 */}
          <div className="w-12 h-0.5 bg-gray-300"></div>

          {/* 3단계 */}
          <div className="flex items-center">
            <div
              className={`
                w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm
                ${
                  step === 'result'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-400'
                }
              `}
            >
              3
            </div>
            <div className="ml-2 text-sm font-medium text-gray-700">
              결과 확인
            </div>
          </div>
        </div>
      </div>

      {/* 메인 콘텐츠 */}
      <main className="max-w-4xl mx-auto px-4 pb-12">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          {/* 1단계: 모드 선택 */}
          {step === 'mode' && (
            <div>
              <CalculatorModeSelector
                selected={calculatorInput.mode}
                onChange={handleModeChange}
              />

              <div className="mt-8 flex justify-end">
                <button
                  onClick={handleModeNext}
                  className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
                >
                  다음 단계 →
                </button>
              </div>
            </div>
          )}

          {/* 2단계: 입력 */}
          {step === 'input' && (
            <div>
              {/* 탭 네비게이션 */}
              <div className="flex gap-2 mb-6 border-b border-gray-200">
                <button
                  onClick={() => setInputTab('basic')}
                  className={`px-6 py-3 font-semibold transition-colors border-b-2 ${
                    inputTab === 'basic'
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  📊 기본 입력
                </button>
                <button
                  onClick={() => setInputTab('income')}
                  className={`px-6 py-3 font-semibold transition-colors border-b-2 ${
                    inputTab === 'income'
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  💼 소득 관리
                </button>
              </div>

              {/* 탭 콘텐츠 */}
              {inputTab === 'basic' && (
                <CalculationInputs
                  mode={calculatorInput.mode}
                  values={calculatorInput}
                  onChange={setCalculatorInput}
                />
              )}

              {inputTab === 'income' && (
                <div>
                  <IncomeInputSection
                    onInvestmentAmountChange={handleInvestmentAmountChange}
                  />

                  {calculatorInput.CF && calculatorInput.CF > 0 && (
                    <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">✅</span>
                        <div>
                          <p className="font-semibold text-green-800">
                            월 투자 금액이 설정되었습니다
                          </p>
                          <p className="text-sm text-green-600 mt-1">
                            {(calculatorInput.CF / 10000).toLocaleString('ko-KR')} 만원이 자동으로 입력됩니다.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-8 flex gap-3">
                <button
                  onClick={handleBackToMode}
                  className="px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-colors"
                >
                  ← 이전
                </button>
                <button
                  onClick={handleCalculate}
                  className="flex-1 px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
                >
                  계산하기
                </button>
              </div>
            </div>
          )}

          {/* 3단계: 결과 */}
          {step === 'result' && (
            <div>
              <ResultDisplay
                result={result}
                mode={calculatorInput.mode}
                onReset={handleReset}
              />

              <div className="mt-6">
                <button
                  onClick={handleBackToInput}
                  className="w-full px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-colors"
                >
                  ← 입력 수정하기
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 푸터 정보 */}
        <div className="mt-8 text-center text-sm text-gray-600">
          <p>
            💡 이 계산기는 참고용입니다. 실제 투자 결과는 시장 상황에 따라 달라질 수
            있습니다.
          </p>
          <p className="mt-2">
            투자에는 원금 손실 위험이 있으며, 과거 수익률이 미래 수익을 보장하지
            않습니다.
          </p>
        </div>
      </main>
    </div>
  );
}

export default App;
