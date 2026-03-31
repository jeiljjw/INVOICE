// Custom hook for Firebase authentication with magic link

import { useState, useEffect } from 'react';
import {
  sendSignInLinkToEmail,
  isSignInWithEmailLink,
  signInWithEmailLink,
  onAuthStateChanged,
  signOut,
} from 'firebase/auth';
import type { User } from 'firebase/auth';
import { auth } from '../utils/firebase';

const ACTION_CODE_SETTINGS = {
  // URL you want to redirect back to. The domain (www.example.com) for this
  // URL must be in the authorized domains list in the Firebase Console.
  url: window.location.origin,
  handleCodeInApp: true,
};

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Listen to auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setIsLoading(false);

      // Check if this is a sign-in link
      if (isSignInWithEmailLink(auth, window.location.href)) {
        let email = window.localStorage.getItem('emailForSignIn');
        if (!email) {
          // User opened the link on a different device. Prompt for email.
          email = window.prompt('이메일을 입력해주세요:');
        }

        if (email) {
          signInWithEmailLink(auth, email, window.location.href)
            .then(() => {
              window.localStorage.removeItem('emailForSignIn');
              // Clear the URL
              window.history.replaceState({}, document.title, window.location.pathname);
            })
            .catch((err) => {
              console.error('Sign in error:', err);
              setError('로그인에 실패했습니다. 다시 시도해주세요.');
            });
        }
      }
    });

    return () => unsubscribe();
  }, []);

  // Send magic link email
  const sendMagicLink = async (email: string): Promise<void> => {
    setError(null);
    try {
      await sendSignInLinkToEmail(auth, email, ACTION_CODE_SETTINGS);
      // Save the email locally to complete sign-in on return
      window.localStorage.setItem('emailForSignIn', email);
    } catch (err) {
      console.error('Send magic link error:', err);
      setError('이메일 전송에 실패했습니다. 다시 시도해주세요.');
      throw err;
    }
  };

  // Sign out
  const logout = async (): Promise<void> => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error('Sign out error:', err);
      setError('로그아웃에 실패했습니다.');
    }
  };

  return {
    user,
    isLoading,
    error,
    sendMagicLink,
    logout,
    isLoggedIn: !!user,
    userEmail: user?.email,
  };
};
