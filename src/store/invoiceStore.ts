// Zustand store for invoice state management

import { create } from 'zustand';
import type { InvoiceItem, InvoiceFormData, Invoice } from '../types/invoice';
import { v4 as uuidv4 } from 'uuid';

interface InvoiceStore {
  // Form data
  formData: InvoiceFormData;
  currentInvoiceId: string | null;
  
  // Actions
  updateFormField: <K extends keyof InvoiceFormData>(field: K, value: InvoiceFormData[K]) => void;
  addItem: () => void;
  removeItem: (id: string) => void;
  updateItem: (id: string, updates: Partial<InvoiceItem>) => void;
  resetForm: () => void;
  loadInvoice: (invoice: Invoice) => void;
  
  // Computed values
  getSubtotal: () => number;
  getTaxAmount: () => number;
  getTotal: () => number;
}

const generateInvoiceNumber = (): string => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
  return `INV-${year}${month}-${random}`;
};

const today = new Date().toISOString().split('T')[0];
const dueDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

const initialFormData: InvoiceFormData = {
  invoiceNumber: generateInvoiceNumber(),
  issueDate: today,
  dueDate: dueDate,
  senderName: '',
  senderEmail: '',
  senderAddress: '',
  recipientName: '',
  recipientEmail: '',
  recipientAddress: '',
  items: [
    {
      id: uuidv4(),
      description: '',
      quantity: 1,
      unitPrice: 0,
      total: 0,
    },
  ],
  taxRate: 10,
  currency: 'KRW',
};

export const useInvoiceStore = create<InvoiceStore>((set, get) => ({
  formData: initialFormData,
  currentInvoiceId: null,

  updateFormField: (field, value) =>
    set((state) => ({
      formData: { ...state.formData, [field]: value },
    })),

  addItem: () =>
    set((state) => ({
      formData: {
        ...state.formData,
        items: [
          ...state.formData.items,
          {
            id: uuidv4(),
            description: '',
            quantity: 1,
            unitPrice: 0,
            total: 0,
          },
        ],
      },
    })),

  removeItem: (id) =>
    set((state) => ({
      formData: {
        ...state.formData,
        items: state.formData.items.filter((item) => item.id !== id),
      },
    })),

  updateItem: (id, updates) =>
    set((state) => ({
      formData: {
        ...state.formData,
        items: state.formData.items.map((item) => {
          if (item.id === id) {
            const updated = { ...item, ...updates };
            updated.total = updated.quantity * updated.unitPrice;
            return updated;
          }
          return item;
        }),
      },
    })),

  resetForm: () =>
    set({
      formData: {
        ...initialFormData,
        invoiceNumber: generateInvoiceNumber(),
        issueDate: new Date().toISOString().split('T')[0],
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      },
      currentInvoiceId: null,
    }),

  loadInvoice: (invoice) =>
    set({
      formData: {
        invoiceNumber: invoice.invoiceNumber,
        issueDate: invoice.issueDate,
        dueDate: invoice.dueDate,
        senderName: invoice.senderName,
        senderEmail: invoice.senderEmail,
        senderAddress: invoice.senderAddress,
        recipientName: invoice.recipientName,
        recipientEmail: invoice.recipientEmail,
        recipientAddress: invoice.recipientAddress,
        items: invoice.items,
        taxRate: invoice.taxRate,
        currency: invoice.currency,
      },
      currentInvoiceId: invoice.id,
    }),

  getSubtotal: () => {
    const { items } = get().formData;
    return items.reduce((sum, item) => sum + item.total, 0);
  },

  getTaxAmount: () => {
    const { taxRate } = get().formData;
    const subtotal = get().getSubtotal();
    return subtotal * (taxRate / 100);
  },

  getTotal: () => {
    const subtotal = get().getSubtotal();
    const taxAmount = get().getTaxAmount();
    return subtotal + taxAmount;
  },
}));
