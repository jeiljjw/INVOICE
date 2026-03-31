// Invoice form component with dynamic item rows

import React from 'react';
import { FileText, UserPlus, Building2, ListPlus, DollarSign } from 'lucide-react';
import { useInvoiceStore } from '../store/invoiceStore';
import { CURRENCIES } from '../types/invoice';
import { ItemRow } from './ItemRow';

export const InvoiceForm: React.FC = () => {
  const { formData, updateFormField, addItem, removeItem, updateItem } = useInvoiceStore();

  return (
    <div className="space-y-6">
      {/* Invoice Info */}
      <div className="bg-white rounded-2xl p-6 card-shadow">
        <div className="flex items-center gap-2 mb-4">
          <FileText size={18} className="text-gray-500" strokeWidth={1.5} />
          <h2 className="text-lg font-semibold text-gray-800">인보이스 정보</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              인보이스 번호
            </label>
            <input
              type="text"
              value={formData.invoiceNumber}
              onChange={(e) => updateFormField('invoiceNumber', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              발행일
            </label>
            <input
              type="date"
              value={formData.issueDate}
              onChange={(e) => updateFormField('issueDate', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              만기일
            </label>
            <input
              type="date"
              value={formData.dueDate}
              onChange={(e) => updateFormField('dueDate', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>
      </div>

      {/* Recipient & Sender Info (Side by Side) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Recipient Info (Left) */}
        <div className="bg-white rounded-2xl p-6 card-shadow">
          <div className="flex items-center gap-2 mb-4">
            <UserPlus size={18} className="text-gray-500" strokeWidth={1.5} />
            <h2 className="text-lg font-semibold text-gray-800">수신자 정보</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                이름/회사명
              </label>
              <input
                type="text"
                value={formData.recipientName}
                onChange={(e) => updateFormField('recipientName', e.target.value)}
                placeholder="김철수 / (주)고객회사"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                이메일
              </label>
              <input
                type="email"
                value={formData.recipientEmail}
                onChange={(e) => updateFormField('recipientEmail', e.target.value)}
                placeholder="recipient@email.com"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                주소
              </label>
              <textarea
                value={formData.recipientAddress}
                onChange={(e) => updateFormField('recipientAddress', e.target.value)}
                placeholder="서울시 서초구 서초대로 456"
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              />
            </div>
          </div>
        </div>

        {/* Sender Info (Right) */}
        <div className="bg-white rounded-2xl p-6 card-shadow">
          <div className="flex items-center gap-2 mb-4">
            <Building2 size={18} className="text-gray-500" strokeWidth={1.5} />
            <h2 className="text-lg font-semibold text-gray-800">발신자 정보</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                이름/회사명
              </label>
              <input
                type="text"
                value={formData.senderName}
                onChange={(e) => updateFormField('senderName', e.target.value)}
                placeholder="홍길동 / (주)회사명"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                이메일
              </label>
              <input
                type="email"
                value={formData.senderEmail}
                onChange={(e) => updateFormField('senderEmail', e.target.value)}
                placeholder="sender@email.com"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                주소
              </label>
              <textarea
                value={formData.senderAddress}
                onChange={(e) => updateFormField('senderAddress', e.target.value)}
                placeholder="서울시 강남구 테헤란로 123"
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Items */}
      <div className="bg-white rounded-2xl p-6 card-shadow">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <ListPlus size={18} className="text-gray-500" strokeWidth={1.5} />
            <h2 className="text-lg font-semibold text-gray-800">
              항목 ({formData.items.length}/5)
            </h2>
          </div>
          {formData.items.length < 5 && (
            <button
              onClick={addItem}
              className="text-purple-600 hover:text-purple-700 font-medium text-sm flex items-center gap-1"
            >
              <span>+</span> 항목 추가
            </button>
          )}
        </div>

        <div className="space-y-3">
          {formData.items.map((item, index) => (
            <ItemRow
              key={item.id}
              item={item}
              index={index}
              currency={formData.currency}
              onUpdate={(updates) => updateItem(item.id, updates)}
              onRemove={() => removeItem(item.id)}
              canRemove={formData.items.length > 1}
            />
          ))}
        </div>
      </div>

      {/* Currency & Tax */}
      <div className="bg-white rounded-2xl p-6 card-shadow">
        <div className="flex items-center gap-2 mb-4">
          <DollarSign size={18} className="text-gray-500" strokeWidth={1.5} />
          <h2 className="text-lg font-semibold text-gray-800">통화 및 세금</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              통화
            </label>
            <select
              value={formData.currency}
              onChange={(e) => updateFormField('currency', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              {CURRENCIES.map((curr) => (
                <option key={curr.code} value={curr.code}>
                  {curr.symbol} {curr.code} - {curr.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              세금 비율 (%)
            </label>
            <input
              type="number"
              min="0"
              max="100"
              step="1"
              value={formData.taxRate}
              onChange={(e) => updateFormField('taxRate', parseInt(e.target.value) || 0)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
