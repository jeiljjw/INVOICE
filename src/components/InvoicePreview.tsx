// Invoice preview component - Clean alignment + larger fonts

import { forwardRef } from 'react';
import { FileText, Calendar, MapPin, Mail, User, Building2 } from 'lucide-react';
import type { InvoiceFormData } from '../types/invoice';
import { CURRENCIES } from '../types/invoice';

interface InvoicePreviewProps {
  formData: InvoiceFormData;
  subtotal: number;
  taxAmount: number;
  total: number;
}

export const InvoicePreview = forwardRef<HTMLDivElement, InvoicePreviewProps>(
  ({ formData, subtotal, taxAmount, total }, ref) => {
    const currencyInfo = CURRENCIES.find((c) => c.code === formData.currency) || CURRENCIES[0];

    const formatCurrency = (amount: number) => {
      return `${currencyInfo.symbol}${Math.round(amount).toLocaleString()}`;
    };

    const formatDate = (dateStr: string) => {
      if (!dateStr) return '';
      const date = new Date(dateStr);
      return date.toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    };

    return (
      <div
        ref={ref}
        className="bg-white card-shadow overflow-hidden rounded-lg flex flex-col"
        id="invoice-preview"
        style={{ 
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
          padding: '24px'
        }}
      >
        {/* Header */}
        <div className="border-b border-gray-200 pb-5 mb-5">
          <div className="flex justify-between items-start">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <FileText size={22} className="text-gray-400" strokeWidth={1.5} />
                <span className="text-[13px] font-medium text-gray-400 uppercase tracking-widest">
                  Invoice
                </span>
              </div>
              <p className="text-xl font-semibold text-gray-900">
                {formData.invoiceNumber || 'INV-000000-000'}
              </p>
            </div>
            <div className="text-right">
              <div className="flex items-center justify-end gap-1.5 mb-1">
                <Calendar size={13} className="text-gray-400" strokeWidth={1.5} />
                <span className="text-[11px] text-gray-500">발행일</span>
              </div>
              <p className="text-[13px] text-gray-700">{formatDate(formData.issueDate)}</p>
              <div className="flex items-center justify-end gap-1.5 mt-2 mb-1">
                <Calendar size={13} className="text-gray-400" strokeWidth={1.5} />
                <span className="text-[11px] text-gray-500">만기일</span>
              </div>
              <p className="text-[13px] text-gray-700">{formatDate(formData.dueDate)}</p>
            </div>
          </div>
        </div>

        {/* From / To - Clean aligned */}
        <div className="grid grid-cols-2 gap-8 mb-6">
          {/* To (Recipient) */}
          <div>
            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-100">
              <User size={14} className="text-gray-400" strokeWidth={1.5} />
              <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide">
                To (수신자)
              </span>
            </div>
            <div className="space-y-1.5">
              <p className="text-[14px] font-medium text-gray-900">
                {formData.recipientName || '수신자 이름'}
              </p>
              <div className="flex items-center gap-2 text-[12px] text-gray-600">
                <Mail size={12} className="text-gray-400 flex-shrink-0" strokeWidth={1.5} />
                <span>{formData.recipientEmail || 'recipient@email.com'}</span>
              </div>
              <div className="flex items-start gap-2 text-[12px] text-gray-600">
                <MapPin size={12} className="text-gray-400 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                <span className="whitespace-pre-line">{formData.recipientAddress || '주소를 입력하세요'}</span>
              </div>
            </div>
          </div>

          {/* From (Sender) */}
          <div>
            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-100">
              <Building2 size={14} className="text-gray-400" strokeWidth={1.5} />
              <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide">
                From (발신자)
              </span>
            </div>
            <div className="space-y-1.5">
              <p className="text-[14px] font-medium text-gray-900">
                {formData.senderName || '발신자 이름'}
              </p>
              <div className="flex items-center gap-2 text-[12px] text-gray-600">
                <Mail size={12} className="text-gray-400 flex-shrink-0" strokeWidth={1.5} />
                <span>{formData.senderEmail || 'sender@email.com'}</span>
              </div>
              <div className="flex items-start gap-2 text-[12px] text-gray-600">
                <MapPin size={12} className="text-gray-400 mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                <span className="whitespace-pre-line">{formData.senderAddress || '주소를 입력하세요'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Items Table */}
        <div className="flex-grow">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-300">
                <th className="text-left py-2.5 text-[12px] font-semibold text-gray-600 uppercase">
                  설명
                </th>
                <th className="text-center py-2.5 text-[12px] font-semibold text-gray-600 uppercase w-20">
                  수량
                </th>
                <th className="text-right py-2.5 text-[12px] font-semibold text-gray-600 uppercase w-28">
                  단가
                </th>
                <th className="text-right py-2.5 text-[12px] font-semibold text-gray-600 uppercase w-28">
                  합계
                </th>
              </tr>
            </thead>
            <tbody>
              {[0, 1, 2, 3, 4].map((rowIndex) => {
                const item = formData.items[rowIndex];
                return (
                  <tr key={rowIndex} className="border-b border-gray-100">
                    <td className="py-3 text-[14px] text-gray-800">
                      {item ? (item.description || `항목 ${rowIndex + 1}`) : '\u00A0'}
                    </td>
                    <td className="py-3 text-center text-[14px] text-gray-600 tabular-nums">
                      {item ? item.quantity : ''}
                    </td>
                    <td className="py-3 text-right text-[14px] text-gray-600 tabular-nums">
                      {item ? formatCurrency(item.unitPrice) : ''}
                    </td>
                    <td className="py-3 text-right text-[14px] font-medium text-gray-900 tabular-nums">
                      {item ? formatCurrency(item.total) : ''}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="flex justify-end mt-auto pt-4">
          <div className="w-52 bg-gray-50 rounded-lg p-4">
            <div className="flex justify-between py-1.5 text-[13px] text-gray-600">
              <span>소계</span>
              <span className="tabular-nums">{formatCurrency(subtotal)}</span>
            </div>
            {formData.taxRate > 0 && (
              <div className="flex justify-between py-1.5 text-[13px] text-gray-600">
                <span>세금 ({formData.taxRate}%)</span>
                <span className="tabular-nums">{formatCurrency(taxAmount)}</span>
              </div>
            )}
            <div className="flex justify-between py-2.5 mt-2 border-t-2 border-gray-300">
              <span className="text-[15px] font-bold text-gray-900">합계</span>
              <span className="text-[15px] font-bold text-gray-900 tabular-nums">
                {formatCurrency(total)}
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-5 pt-4 border-t border-gray-200">
          <p className="text-[12px] text-gray-400 text-center">
            Thank you for your business.
          </p>
        </div>
      </div>
    );
  }
);

InvoicePreview.displayName = 'InvoicePreview';
