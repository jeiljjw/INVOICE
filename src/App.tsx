// Main App component for 3초 인보이스

import { useState, useRef, lazy, Suspense } from 'react';
import { Download, Save, RotateCcw, Loader2 } from 'lucide-react';
import { Header } from './components/Header';
import { InvoiceForm } from './components/InvoiceForm';
import { InvoicePreview } from './components/InvoicePreview';
import { useInvoiceStore } from './store/invoiceStore';
import { useAuth } from './hooks/useAuth';
import { useInvoices } from './hooks/useInvoices';
import { useSubscription } from './hooks/useSubscription';
import { useEmailSender } from './hooks/useEmailSender';
import type { Invoice } from './types/invoice';

// Lazy load heavy components
const LoginModal = lazy(() => import('./components/LoginModal').then(m => ({ default: m.LoginModal })));
const EmailModal = lazy(() => import('./components/EmailModal').then(m => ({ default: m.EmailModal })));
const InvoiceList = lazy(() => import('./components/InvoiceList').then(m => ({ default: m.InvoiceList })));
const PremiumBadge = lazy(() => import('./components/PremiumBadge').then(m => ({ default: m.PremiumBadge })));

// Lazy load PDF generator
const generatePDF = async (element: HTMLElement, filename: string) => {
  const { generatePDF: genPDF } = await import('./utils/pdfGenerator');
  return genPDF(element, filename);
};

function App() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const previewRef = useRef<HTMLDivElement>(null);
  const {
    formData,
    currentInvoiceId,
    getSubtotal,
    getTaxAmount,
    getTotal,
    resetForm,
    loadInvoice,
  } = useInvoiceStore();

  const { user, isLoggedIn, userEmail: rawUserEmail, sendMagicLink, logout, isLoading } = useAuth();
  const userEmail = rawUserEmail ?? undefined;
  const {
    invoices,
    isLoading: isInvoicesLoading,
    saveInvoice,
    updateInvoice,
    deleteInvoice,
  } = useInvoices(user?.uid);

  const {
    isPremium,
    isLoading: isSubscriptionLoading,
    startCheckout,
    cancelSubscription,
  } = useSubscription(user?.uid);

  const { sendInvoiceEmail } = useEmailSender();

  const handleLogin = async (email: string) => {
    await sendMagicLink(email);
  };

  const handleDownloadPDF = async () => {
    if (!previewRef.current) return;

    setIsGenerating(true);
    try {
      await generatePDF(previewRef.current, formData.invoiceNumber);
    } catch (error) {
      console.error('PDF generation failed:', error);
      alert('PDF 생성 중 오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveInvoice = async () => {
    if (!isLoggedIn) {
      setIsLoginModalOpen(true);
      return;
    }

    setIsSaving(true);
    try {
      const subtotal = getSubtotal();
      const taxAmount = getTaxAmount();
      const total = getTotal();

      if (currentInvoiceId) {
        await updateInvoice(currentInvoiceId, formData, subtotal, taxAmount, total);
        alert('인보이스가 수정되었습니다.');
      } else {
        const invoiceId = await saveInvoice(formData, subtotal, taxAmount, total);
        if (invoiceId) {
          alert('인보이스가 저장되었습니다.');
        }
      }
    } catch (error) {
      console.error('Save failed:', error);
      alert('저장 중 오류가 발생했습니다.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleLoadInvoice = (invoice: Invoice) => {
    loadInvoice(invoice);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteInvoice = async (invoiceId: string) => {
    await deleteInvoice(invoiceId);
  };

  // 이메일 전송 함수 - 주석처리: 나중에 복구용
  // const handleEmailSend = () => {
  //   if (!isLoggedIn) {
  //     setIsLoginModalOpen(true);
  //     return;
  //   }
  //   setIsEmailModalOpen(true);
  // };

  const handleEmailSubmit = async (email: string, message: string) => {
    await sendInvoiceEmail(email, message, formData);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-blue-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">로딩 중...</p>
        </div>
      </div>
    );
  }

  return (
      <div className="min-h-screen bg-gradient-to-br from-purple-100 via-gray-50 to-blue-100">
      <Header
        onLoginClick={() => setIsLoginModalOpen(true)}
        isLoggedIn={isLoggedIn}
        userEmail={userEmail}
        onLogout={logout}
      />

      <main className="container mx-auto px-20 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-20 gap-8">
          {/* Left: Form (55%) */}
          <div className="lg:col-span-11">
            <InvoiceForm />
          </div>

          {/* Right: Preview + Actions (45%) */}
          <div className="lg:col-span-9">
            <div className="sticky top-4 space-y-4">
              {/* Preview - Fixed height */}
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-1 bg-gray-50">
                <div className="text-center py-1 text-[10px] text-gray-400 font-medium tracking-wider uppercase">
                  미리보기
                </div>
                <div className="overflow-auto" style={{ maxHeight: 'calc(100vh - 300px)' }}>
                  <InvoicePreview
                    ref={previewRef}
                    formData={formData}
                    subtotal={getSubtotal()}
                    taxAmount={getTaxAmount()}
                    total={getTotal()}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                {/* PDF Download - Full Width */}
                <button
                  onClick={handleDownloadPDF}
                  disabled={isGenerating}
                  className="w-full btn-gradient py-3 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      <span>생성 중...</span>
                    </>
                  ) : (
                    <>
                      <Download size={18} strokeWidth={1.5} />
                      <span>PDF 다운로드</span>
                    </>
                  )}
                </button>

                {/* Other Buttons - 2 Equal Columns */}
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={resetForm}
                    className="py-3 border-2 border-gray-300 text-gray-600 rounded-xl font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                  >
                    <RotateCcw size={16} strokeWidth={1.5} />
                    <span>초기화</span>
                  </button>

                  <button
                    onClick={handleSaveInvoice}
                    disabled={isSaving}
                    className="py-3 border-2 border-green-600 text-green-600 rounded-xl font-semibold hover:bg-green-50 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isSaving ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        <span>저장 중...</span>
                      </>
                    ) : (
                      <>
                        <Save size={16} strokeWidth={1.5} />
                        <span>저장</span>
                      </>
                    )}
                  </button>

                  {/* 이메일 버튼 - 주석처리: 나중에 복구용
                  <button
                    onClick={handleEmailSend}
                    className="py-3 border-2 border-purple-600 text-purple-600 rounded-xl font-semibold hover:bg-purple-50 transition-colors flex items-center justify-center gap-2"
                  >
                    <Mail size={16} strokeWidth={1.5} />
                    <span>이메일</span>
                  </button>
                  */}
                </div>
              </div>

              {/* Premium Badge for logged-in users */}
              {isLoggedIn && (
                <Suspense fallback={<div className="h-24 bg-gray-100 rounded-xl animate-pulse"></div>}>
                  <PremiumBadge
                    isPremium={isPremium}
                    onUpgrade={startCheckout}
                    onCancel={cancelSubscription}
                    isLoading={isSubscriptionLoading}
                  />
                </Suspense>
              )}

              {/* Invoice List for logged-in users */}
              {isLoggedIn && (
                <Suspense fallback={<div className="h-48 bg-gray-100 rounded-xl animate-pulse"></div>}>
                  <InvoiceList
                    invoices={invoices}
                    onLoad={handleLoadInvoice}
                    onDelete={handleDeleteInvoice}
                    isLoading={isInvoicesLoading}
                  />
                </Suspense>
              )}
            </div>
          </div>
        </div>
      </main>

      <Suspense fallback={null}>
        <LoginModal
          isOpen={isLoginModalOpen}
          onClose={() => setIsLoginModalOpen(false)}
          onLogin={handleLogin}
        />
      </Suspense>

      <Suspense fallback={null}>
        <EmailModal
          isOpen={isEmailModalOpen}
          onClose={() => setIsEmailModalOpen(false)}
          onSend={handleEmailSubmit}
          invoiceNumber={formData.invoiceNumber}
          recipientEmail={formData.recipientEmail}
          isPremium={isPremium}
        />
      </Suspense>

      {/* Footer */}
      <footer className="py-8 text-center text-sm text-gray-400">
        <p>© 2026 Invoice in 3 Seconds. Create professional invoices instantly.</p>
      </footer>
    </div>
  );
}

export default App;
