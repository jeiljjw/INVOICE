// Custom hook for Stripe subscription management

import { useState, useEffect } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../utils/firebase';

interface SubscriptionStatus {
  isPremium: boolean;
  subscriptionId: string | null;
  currentPeriodEnd: string | null;
  status: 'active' | 'canceled' | 'past_due' | 'none';
}

export const useSubscription = (userId: string | undefined) => {
  const [subscription, setSubscription] = useState<SubscriptionStatus>({
    isPremium: false,
    subscriptionId: null,
    currentPeriodEnd: null,
    status: 'none',
  });
  const [isLoading, setIsLoading] = useState(true);

  // Fetch subscription status from Firestore
  const fetchSubscription = async () => {
    if (!userId) {
      setSubscription({
        isPremium: false,
        subscriptionId: null,
        currentPeriodEnd: null,
        status: 'none',
      });
      setIsLoading(false);
      return;
    }

    try {
      const subRef = doc(db, 'subscriptions', userId);
      const subSnap = await getDoc(subRef);

      if (subSnap.exists()) {
        const data = subSnap.data();
        setSubscription({
          isPremium: data.status === 'active',
          subscriptionId: data.subscriptionId || null,
          currentPeriodEnd: data.currentPeriodEnd || null,
          status: data.status || 'none',
        });
      } else {
        setSubscription({
          isPremium: false,
          subscriptionId: null,
          currentPeriodEnd: null,
          status: 'none',
        });
      }
    } catch (error) {
      console.error('Error fetching subscription:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Initialize Stripe Checkout
  const startCheckout = async () => {
    if (!userId) {
      alert('로그인이 필요합니다.');
      return;
    }

    // In production, this would call your backend to create a Stripe Checkout session
    // For now, we'll simulate the checkout flow
    const stripePublicKey = import.meta.env.VITE_STRIPE_PUBLIC_KEY;

    if (!stripePublicKey || stripePublicKey === 'pk_test_your_stripe_public_key') {
      // Demo mode - simulate successful subscription
      alert('데모 모드: 프리미엄 구독이 활성화되었습니다!');

      // Save demo subscription to Firestore
      try {
        const subRef = doc(db, 'subscriptions', userId);
        await setDoc(subRef, {
          status: 'active',
          subscriptionId: 'demo_sub_' + Date.now(),
          currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          updatedAt: new Date().toISOString(),
        });

        setSubscription({
          isPremium: true,
          subscriptionId: 'demo_sub_' + Date.now(),
          currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          status: 'active',
        });
      } catch (error) {
        console.error('Error saving demo subscription:', error);
      }

      return;
    }

    // Production Stripe Checkout
    // This would typically redirect to Stripe Checkout
    // For now, show a message
    alert('Stripe Checkout 연동이 필요합니다. .env 파일에 VITE_STRIPE_PUBLIC_KEY를 설정해주세요.');
  };

  // Cancel subscription
  const cancelSubscription = async () => {
    if (!userId || !subscription.subscriptionId) return;

    try {
      // In production, this would call your backend to cancel the subscription
      const subRef = doc(db, 'subscriptions', userId);
      await setDoc(subRef, {
        ...subscription,
        status: 'canceled',
        updatedAt: new Date().toISOString(),
      });

      setSubscription((prev) => ({
        ...prev,
        isPremium: false,
        status: 'canceled',
      }));

      alert('구독이 취소되었습니다.');
    } catch (error) {
      console.error('Error canceling subscription:', error);
      alert('구독 취소 중 오류가 발생했습니다.');
    }
  };

  useEffect(() => {
    fetchSubscription();
  }, [userId]);

  return {
    ...subscription,
    isLoading,
    startCheckout,
    cancelSubscription,
    refreshSubscription: fetchSubscription,
  };
};
