// Premium badge and upgrade button component

import React from 'react';
import { Crown, Sparkles, Check, Loader2 } from 'lucide-react';

interface PremiumBadgeProps {
  isPremium: boolean;
  onUpgrade: () => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export const PremiumBadge: React.FC<PremiumBadgeProps> = ({
  isPremium,
  onUpgrade,
  onCancel,
  isLoading = false,
}) => {
  if (isPremium) {
    return (
      <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl border border-purple-200">
        <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
          <Crown size={20} className="text-purple-600" strokeWidth={1.5} />
        </div>
        <div className="flex-1">
          <div className="font-semibold text-purple-700">프리미엄 회원</div>
          <div className="text-sm text-purple-600">모든 기능을 사용할 수 있습니다</div>
        </div>
        <button
          onClick={onCancel}
          className="text-sm text-gray-500 hover:text-gray-700 underline"
        >
          구독 취소
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-200">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
          <Sparkles size={20} className="text-amber-600" strokeWidth={1.5} />
        </div>
        <div className="flex-1">
          <div className="font-semibold text-gray-800">프리미엄으로 업그레이드</div>
          <div className="text-sm text-gray-600 mt-1">
            이메일 전송, 인보이스 저장, 자동 리마인더 기능을 사용해보세요!
          </div>
          <ul className="text-sm text-gray-600 mt-2 space-y-1">
            <li className="flex items-center gap-2">
              <Check size={14} className="text-green-500" strokeWidth={2} />
              <span>이메일로 인보이스 전송</span>
            </li>
            <li className="flex items-center gap-2">
              <Check size={14} className="text-green-500" strokeWidth={2} />
              <span>인보이스 저장 및 재발행</span>
            </li>
            <li className="flex items-center gap-2">
              <Check size={14} className="text-green-500" strokeWidth={2} />
              <span>미납 알림 자동 전송</span>
            </li>
          </ul>
        </div>
      </div>
      <button
        onClick={onUpgrade}
        disabled={isLoading}
        className="w-full mt-4 btn-gradient py-3 disabled:opacity-50 flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            <span>처리 중...</span>
          </>
        ) : (
          <span>5/월로 시작하기</span>
        )}
      </button>
      <p className="text-xs text-center text-gray-500 mt-2">
        언제든지 취소 가능합니다
      </p>
    </div>
  );
};
