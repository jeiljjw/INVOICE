// Header component with logo

import React from 'react';

interface HeaderProps {
  onLoginClick: () => void;
  isLoggedIn: boolean;
  userEmail?: string;
  onLogout?: () => void;
}

export const Header: React.FC<HeaderProps> = () => {
  return (
    <header className="w-full py-4 px-6 flex items-center justify-between border-b border-gray-200 bg-white">
      {/* Logo */}
      <div className="flex items-center gap-1">
        <img 
          src="/android-chrome-512x512.png" 
          alt="Invoice Maker 로고" 
          className="w-20 h-12"
        />
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
          Invoice Maker
        </h1>
      </div>

      {/* Auth Section - 주석처리: 나중에 복구용
      <div className="flex items-center gap-4">
        {isLoggedIn ? (
          <>
            <span className="text-sm text-gray-600">{userEmail}</span>
            <button
              onClick={onLogout}
              className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition-colors"
            >
              <LogOut size={16} strokeWidth={1.5} />
              <span>로그아웃</span>
            </button>
          </>
        ) : (
          <button
            onClick={onLoginClick}
            className="flex items-center gap-1.5 btn-gradient text-sm"
          >
            <LogIn size={16} strokeWidth={1.5} />
            <span>로그인</span>
          </button>
        )}
      </div>
      */}
    </header>
  );
};
