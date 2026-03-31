// Email sending modal component

import React, { useState } from 'react';

interface EmailModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSend: (email: string, message: string) => Promise<void>;
  invoiceNumber: string;
  recipientEmail: string;
  isPremium: boolean;
}

export const EmailModal: React.FC<EmailModalProps> = ({
  isOpen,
  onClose,
  onSend,
  invoiceNumber,
  recipientEmail,
  isPremium,
}) => {
  const [email, setEmail] = useState(recipientEmail);
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSending(true);

    try {
      await onSend(email, message);
      setSuccess(true);
      setTimeout(() => {
        onClose();
        setSuccess(false);
        setMessage('');
      }, 2000);
    } catch (err) {
      setError('이메일 전송에 실패했습니다. 다시 시도해주세요.');
    } finally {
      setIsSending(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 card-shadow">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">이메일 전송</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        {success ? (
          <div className="text-center py-8">
            <div className="text-5xl mb-4">✅</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              이메일이 전송되었습니다!
            </h3>
            <p className="text-gray-600">
              인보이스 #{invoiceNumber}이(가) 성공적으로 전송되었습니다.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSend}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                수신자 이메일
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="recipient@email.com"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                메시지 (선택사항)
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="인보이스와 함께 보낼 메시지를 입력하세요..."
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              />
            </div>

            <div className="mb-6 p-4 bg-gray-50 rounded-xl">
              <div className="text-sm text-gray-600">
                <div className="flex justify-between mb-1">
                  <span>인보이스 번호:</span>
                  <span className="font-medium">{invoiceNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span>첨부 파일:</span>
                  <span className="font-medium">PDF</span>
                </div>
              </div>
            </div>

            {error && (
              <p className="text-red-500 text-sm mb-4">{error}</p>
            )}

            {!isPremium && (
              <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-xl text-sm text-yellow-700">
                ⚠️ 이메일 전송은 프리미엄 회원만 사용할 수 있습니다.
              </div>
            )}

            <button
              type="submit"
              disabled={isSending || !isPremium}
              className="w-full btn-gradient py-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSending ? '전송 중...' : '📧 이메일 전송'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
