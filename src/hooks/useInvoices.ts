// Custom hook for Firestore invoice operations

import { useState, useEffect } from 'react';
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  orderBy,
  getDocs,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../utils/firebase';
import type { Invoice, InvoiceFormData } from '../types/invoice';

const INVOICES_COLLECTION = 'invoices';

export const useInvoices = (userId: string | undefined) => {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch invoices for the current user
  const fetchInvoices = async () => {
    if (!userId) return;

    setIsLoading(true);
    setError(null);

    try {
      const q = query(
        collection(db, INVOICES_COLLECTION),
        where('userId', '==', userId),
        orderBy('createdAt', 'desc')
      );

      const querySnapshot = await getDocs(q);
      const fetchedInvoices: Invoice[] = [];

      querySnapshot.forEach((doc) => {
        const data = doc.data();
        fetchedInvoices.push({
          id: doc.id,
          ...data,
          createdAt: data.createdAt?.toDate?.()?.toISOString() || data.createdAt,
          updatedAt: data.updatedAt?.toDate?.()?.toISOString() || data.updatedAt,
        } as Invoice);
      });

      setInvoices(fetchedInvoices);
    } catch (err) {
      console.error('Error fetching invoices:', err);
      setError('인보이스를 불러오는데 실패했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  // Save invoice to Firestore
  const saveInvoice = async (formData: InvoiceFormData, subtotal: number, taxAmount: number, total: number): Promise<string | null> => {
    if (!userId) {
      setError('로그인이 필요합니다.');
      return null;
    }

    setError(null);

    try {
      const now = Timestamp.now();

      const invoiceData = {
        ...formData,
        subtotal,
        taxAmount,
        total,
        userId,
        createdAt: now,
        updatedAt: now,
      };

      const docRef = await addDoc(collection(db, INVOICES_COLLECTION), invoiceData);

      // Refresh the list
      await fetchInvoices();

      return docRef.id;
    } catch (err) {
      console.error('Error saving invoice:', err);
      setError('인보이스 저장에 실패했습니다.');
      return null;
    }
  };

  // Update existing invoice
  const updateInvoice = async (invoiceId: string, formData: InvoiceFormData, subtotal: number, taxAmount: number, total: number): Promise<boolean> => {
    if (!userId) {
      setError('로그인이 필요합니다.');
      return false;
    }

    setError(null);

    try {
      const invoiceRef = doc(db, INVOICES_COLLECTION, invoiceId);

      await updateDoc(invoiceRef, {
        ...formData,
        subtotal,
        taxAmount,
        total,
        updatedAt: Timestamp.now(),
      });

      // Refresh the list
      await fetchInvoices();

      return true;
    } catch (err) {
      console.error('Error updating invoice:', err);
      setError('인보이스 수정에 실패했습니다.');
      return false;
    }
  };

  // Delete invoice
  const deleteInvoice = async (invoiceId: string): Promise<boolean> => {
    if (!userId) {
      setError('로그인이 필요합니다.');
      return false;
    }

    setError(null);

    try {
      await deleteDoc(doc(db, INVOICES_COLLECTION, invoiceId));

      // Update local state
      setInvoices((prev) => prev.filter((inv) => inv.id !== invoiceId));

      return true;
    } catch (err) {
      console.error('Error deleting invoice:', err);
      setError('인보이스 삭제에 실패했습니다.');
      return false;
    }
  };

  // Fetch invoices when userId changes
  useEffect(() => {
    if (userId) {
      fetchInvoices();
    } else {
      setInvoices([]);
    }
  }, [userId]);

  return {
    invoices,
    isLoading,
    error,
    fetchInvoices,
    saveInvoice,
    updateInvoice,
    deleteInvoice,
  };
};
