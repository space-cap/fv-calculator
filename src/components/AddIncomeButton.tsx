/**
 * 소득 항목 추가 버튼 컴포넌트
 */

import { useState } from 'react';
import { PRESET_INCOME_TYPES } from '../types/calculator.types';

interface AddIncomeButtonProps {
  onAdd: (name: string) => void;
}

export default function AddIncomeButton({ onAdd }: AddIncomeButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [customName, setCustomName] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);

  const handlePresetSelect = (presetType: string) => {
    onAdd(presetType);
    setIsOpen(false);
  };

  const handleCustomAdd = () => {
    if (customName.trim()) {
      onAdd(customName.trim());
      setCustomName('');
      setShowCustomInput(false);
      setIsOpen(false);
    }
  };

  const handleCancel = () => {
    setShowCustomInput(false);
    setCustomName('');
  };

  return (
    <div className="relative">
      {/* 추가 버튼 */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        <span className="font-semibold">소득 항목 추가</span>
      </button>

      {/* 드롭다운 메뉴 */}
      {isOpen && (
        <>
          {/* 배경 오버레이 */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => {
              setIsOpen(false);
              setShowCustomInput(false);
              setCustomName('');
            }}
          />

          {/* 메뉴 */}
          <div className="absolute left-0 right-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-200 z-20 max-h-96 overflow-y-auto">
            {/* 프리셋 소득 유형 */}
            {!showCustomInput && (
              <>
                <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
                  <p className="text-sm font-semibold text-gray-700">소득 유형 선택</p>
                  <p className="text-xs text-gray-500 mt-1">프리셋 또는 직접 입력</p>
                </div>

                <div className="py-2">
                  {PRESET_INCOME_TYPES.map((type) => (
                    <button
                      key={type}
                      onClick={() => handlePresetSelect(type)}
                      className="w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors flex items-center gap-3 group"
                    >
                      <span className="text-2xl group-hover:scale-110 transition-transform">💼</span>
                      <span className="font-medium text-gray-700 group-hover:text-blue-600">
                        {type}
                      </span>
                    </button>
                  ))}

                  {/* 커스텀 입력 버튼 */}
                  <button
                    onClick={() => setShowCustomInput(true)}
                    className="w-full px-4 py-3 text-left hover:bg-green-50 transition-colors flex items-center gap-3 border-t border-gray-200 group mt-2"
                  >
                    <span className="text-2xl group-hover:scale-110 transition-transform">✏️</span>
                    <span className="font-medium text-green-600 group-hover:text-green-700">
                      직접 입력하기
                    </span>
                  </button>
                </div>
              </>
            )}

            {/* 커스텀 입력 폼 */}
            {showCustomInput && (
              <div className="p-4">
                <div className="mb-3">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    소득 유형 이름
                  </label>
                  <input
                    type="text"
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleCustomAdd();
                      } else if (e.key === 'Escape') {
                        handleCancel();
                      }
                    }}
                    placeholder="예: 프리랜서 수입, 용돈 등"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    autoFocus
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    원하는 소득 유형 이름을 입력하세요
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={handleCustomAdd}
                    disabled={!customName.trim()}
                    className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed font-medium"
                  >
                    추가
                  </button>
                  <button
                    onClick={handleCancel}
                    className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                  >
                    취소
                  </button>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
