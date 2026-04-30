'use client';

import { Bell, Menu as MenuIcon } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

interface NavbarProps {
  onMenuClick?: () => void;
}

export function Navbar({ onMenuClick }: NavbarProps) {
  const { user, logout } = useAuth();

  return (
    <header className="h-16 flex items-center px-4 lg:px-6 border-b border-[#C0E1D2] bg-white gap-4">
      <button 
        onClick={onMenuClick}
        className="p-2 text-[#505050] hover:bg-[#E5EEE4] rounded-lg lg:hidden"
      >
        <MenuIcon className="h-6 w-6" />
      </button>

      <div className="flex-1" />

      <div className="flex items-center space-x-4">
        <button className="rounded-xl p-2 text-[#505050] hover:bg-[#E5EEE4] hover:text-[#0e1311] focus:outline-none focus:ring-2 focus:ring-[#7DA78C] transition-colors">
          <span className="sr-only">View notifications</span>
          <Bell className="h-5 w-5" />
        </button>

        {user && (
          <div className="relative flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-[#0e1311] truncate max-w-[140px]">
                {user.displayName || 'User'}
              </p>
              <p className="text-xs text-[#505050] truncate max-w-[140px]">
                {user.email}
              </p>
            </div>
            <button
              onClick={logout}
              className="flex items-center rounded-full focus:outline-none focus:ring-2 focus:ring-[#7DA78C] focus:ring-offset-2"
              title="Sign out"
            >
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName || 'User'}
                  className="h-9 w-9 rounded-full border-2 border-[#C0E1D2] hover:border-[#7DA78C] transition-colors"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#7DA78C]/20 text-[#7DA78C] border border-[#7DA78C]/50 text-sm font-bold">
                  {(user.displayName || 'U')[0].toUpperCase()}
                </div>
              )}
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
