// Invoice types and interfaces

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  
  // Sender info
  senderName: string;
  senderEmail: string;
  senderAddress: string;
  
  // Recipient info
  recipientName: string;
  recipientEmail: string;
  recipientAddress: string;
  
  // Items
  items: InvoiceItem[];
  
  // Totals
  subtotal: number;
  taxRate: number;
  taxAmount: number;
  total: number;
  
  // Currency
  currency: string;
  
  // Metadata
  createdAt: string;
  updatedAt: string;
  userId?: string;
}

export interface InvoiceFormData {
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  senderName: string;
  senderEmail: string;
  senderAddress: string;
  recipientName: string;
  recipientEmail: string;
  recipientAddress: string;
  items: InvoiceItem[];
  taxRate: number;
  currency: string;
}

export const CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'US Dollar' },
  { code: 'EUR', symbol: '€', name: 'Euro' },
  { code: 'KRW', symbol: '₩', name: 'Korean Won' },
  { code: 'GBP', symbol: '£', name: 'British Pound' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
  { code: 'CNY', symbol: '¥', name: 'Chinese Yuan' },
] as const;

export type CurrencyCode = (typeof CURRENCIES)[number]['code'];
