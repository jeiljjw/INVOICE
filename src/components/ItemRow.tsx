// Item row component for invoice line items

import type { InvoiceItem } from '../types/invoice';
import { CURRENCIES } from '../types/invoice';

interface ItemRowProps {
  item: InvoiceItem;
  index: number;
  currency: string;
  onUpdate: (updates: Partial<InvoiceItem>) => void;
  onRemove: () => void;
  canRemove: boolean;
}

export const ItemRow = ({
  item,
  currency,
  onUpdate,
  onRemove,
  canRemove,
}: ItemRowProps) => {
  const currencyInfo = CURRENCIES.find((c) => c.code === currency) || CURRENCIES[0];

  return (
    <div className="flex gap-3 items-start p-3 bg-gray-50 rounded-xl">
      <div className="flex-1">
        <input
          type="text"
          value={item.description}
          onChange={(e) => onUpdate({ description: e.target.value })}
          placeholder="항목 설명 (예: 웹사이트 디자인)"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
        />
      </div>
      <div className="w-20">
        <input
          type="number"
          min="1"
          value={item.quantity}
          onChange={(e) => onUpdate({ quantity: parseInt(e.target.value) || 1 })}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm text-center"
        />
      </div>
      <div className="w-28">
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
            {currencyInfo.symbol}
          </span>
          <input
            type="number"
            min="0"
            step="1"
            value={item.unitPrice}
            onChange={(e) => onUpdate({ unitPrice: parseInt(e.target.value) || 0 })}
            className="w-full pl-7 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          />
        </div>
      </div>
      <div className="w-24 text-right py-2 font-medium text-gray-700">
        {currencyInfo.symbol}{Math.round(item.total).toLocaleString()}
      </div>
      {canRemove && (
        <button
          onClick={onRemove}
          className="text-red-400 hover:text-red-600 p-2 transition-colors"
          title="항목 삭제"
        >
          ✕
        </button>
      )}
    </div>
  );
};
