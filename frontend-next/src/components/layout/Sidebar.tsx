'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FileText, Clock, LogOut, Zap } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Generate Page', href: '/generate', icon: FileText },
  { name: 'History', href: '/history', icon: Clock },
];

export function Sidebar() {
  const pathname = usePathname();
  const { logout } = useAuth();

  return (
    <div className="flex h-screen w-64 flex-col border-r border-[#C0E1D2] bg-white">
      <div className="flex h-16 items-center px-6 border-b border-[#C0E1D2] gap-2">
        <div className="bg-[#7DA78C] p-1.5 rounded-lg">
          <Zap className="h-4 w-4 text-white fill-white" />
        </div>
        <span className="text-[18px] font-bold text-[#0e1311] tracking-tight">
          SalesGenie
        </span>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-3">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              pathname.startsWith(`${item.href}/`);
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#7DA78C]/10 text-[#7DA78C]'
                    : 'text-[#505050] hover:bg-[#E5EEE4] hover:text-[#0e1311]'
                }`}
              >
                <Icon
                  className={`mr-3 h-5 w-5 shrink-0 ${
                    isActive ? 'text-[#7DA78C]' : 'text-[#505050]/60'
                  }`}
                />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-[#C0E1D2] p-4">
        <button
          onClick={logout}
          className="flex w-full items-center rounded-lg px-3 py-2.5 text-sm font-medium text-[#505050] hover:bg-red-50 hover:text-red-600 transition-colors"
        >
          <LogOut className="mr-3 h-5 w-5 text-[#505050]/60" />
          Sign out
        </button>
      </div>
    </div>
  );
}
