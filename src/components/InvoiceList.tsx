// Invoice list component for logged-in users

import React from 'react';
import type { Invoice } from '../types/invoice';
import { CURRENCIES } from '../types/invoice';

interface InvoiceListProps {
  invoices: Invoice[];
  onLoad: (invoice: Invoice) => void;
  onDelete: (invoiceId: string) => void;
  isLoading: boolean;
}

export const InvoiceList: React.FC<InvoiceListProps> = ({
  invoices,
  onLoad,
  onDelete,
  isLoading,
}) => {
  const getCurrencySymbol = (code: string): string => {
    const currency = CURRENCIES.find((c) => c.code === code);
    return currency?.symbol || '$';
  };

  const formatDate = (dateStr: string): string => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl p-6 card-shadow">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">저장된 인보이스</h2>
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
        </div>
      </div>
    );
  }

  if (invoices.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-6 card-shadow">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">저장된 인보이스</h2>
        <div className="text-center py-8 text-gray-500">
          <p className="text-4xl mb-2">📭</p>
          <p>아직 저장된 인보이스가 없습니다.</p>
          <p className="text-sm mt-1">인보이스를 저장하면 여기에 표시됩니다.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-6 card-shadow">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">
        저장된 인보이스 ({invoices.length})
      </h2>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {invoices.map((invoice) => (
          <div
            key={invoice.id}
            className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-medium text-gray-800 truncate">
                  {invoice.invoiceNumber}
                </span>
                <span className="text-xs text-gray-400">
                  {formatDate(invoice.createdAt)}
                </span>
              </div>
              <div className="text-sm text-gray-600 truncate">
                {invoice.recipientName || '수신자 미입력'}
              </div>
            </div>

            <div className="flex items-center gap-2 ml-4">
              <span className="font-semibold text-purple-600">
                {getCurrencySymbol(invoice.currency)}{Math.round(invoice.total).toLocaleString()}
              </span>

              <button
                onClick={() => onLoad(invoice)}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                title="불러오기"
              >
                📄
              </button>

              <button
                onClick={() => {
                  if (confirm('이 인보이스를 삭제하시겠습니까?')) {
                    onDelete(invoice.id);
                  }
                }}
                className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition-colors"
                title="삭제"
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
