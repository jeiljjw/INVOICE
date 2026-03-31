// Custom hook for email sending via Resend (server-side)

import { useState } from 'react';
import type { InvoiceFormData } from '../types/invoice';

export const useEmailSender = () => {
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendInvoiceEmail = async (
    to: string,
    message: string,
    formData: InvoiceFormData
  ): Promise<boolean> => {
    setIsSending(true);
    setError(null);

    try {
      // In production, this would call your Firebase Function or backend API
      // For now, we'll simulate the email sending

      const resendApiKey = import.meta.env.VITE_RESEND_API_KEY;

      if (!resendApiKey || resendApiKey === 're_your_resend_api_key') {
        // Demo mode - simulate successful email
        console.log('Demo mode: Email would be sent to:', to);
        console.log('Invoice:', formData.invoiceNumber);
        console.log('Message:', message);

        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 1500));

        return true;
      }

      // Production: Call your backend API
      // This should be a Firebase Function or separate backend
      const response = await fetch('/api/send-invoice', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          to,
          message,
          invoice: formData,
          // PDF would be uploaded separately or included as base64
        }),
      });

      if (!response.ok) {
        throw new Error('Email sending failed');
      }

      return true;
    } catch (err) {
      console.error('Email sending error:', err);
      setError('이메일 전송에 실패했습니다.');
      return false;
    } finally {
      setIsSending(false);
    }
  };

  return {
    sendInvoiceEmail,
    isSending,
    error,
  };
};
