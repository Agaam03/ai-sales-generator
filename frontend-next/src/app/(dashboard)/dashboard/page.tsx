'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { FileText, ArrowRight, Clock, Loader2, Sparkles, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';
import { getSalesPages } from '@/lib/db';
import type { SalesPage } from '@/types';

export default function DashboardPage() {
  const { user } = useAuth();
  const [pages, setPages] = useState<SalesPage[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetch = async () => {
      try {
        const data = await getSalesPages(user.uid);
        setPages(data);
      } catch (err) {
        console.error('Failed to fetch:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetch();
  }, [user]);

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-[#0e1311]">
            Welcome back, {user?.displayName?.split(' ')[0] || 'there'}
          </h1>
          <p className="mt-1 text-xs md:text-sm text-[#505050]">
            Here&apos;s an overview of your generated sales pages.
          </p>
        </div>
        <Link href="/generate">
          <Button className="gap-2 w-full sm:w-auto">
            <Sparkles className="h-4 w-4" />
            Generate New Page
          </Button>
        </Link>
      </div>


      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div className="bg-white rounded-2xl shadow-sm border border-[#C0E1D2] p-6">
          <div className="flex items-center gap-4">
            <div className="bg-[#7DA78C]/10 p-3 rounded-xl">
              <FileText className="h-6 w-6 text-[#7DA78C]" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#505050]">Total Pages</p>
              <p className="text-3xl font-bold text-[#0e1311]">
                {isLoading ? (
                  <Loader2 className="h-6 w-6 animate-spin text-[#C0E1D2]" />
                ) : (
                  pages.length
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-[#C0E1D2] p-6">
          <div className="flex items-center gap-4">
            <div className="bg-[#7DA78C]/10 p-3 rounded-xl">
              <TrendingUp className="h-6 w-6 text-[#7DA78C]" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#505050]">This Month</p>
              <p className="text-3xl font-bold text-[#0e1311]">
                {isLoading ? (
                  <Loader2 className="h-6 w-6 animate-spin text-[#C0E1D2]" />
                ) : (
                  pages.filter((p) => {
                    const now = Date.now();
                    const thirtyDays = 30 * 24 * 60 * 60 * 1000;
                    return now - (p.createdAt || 0) < thirtyDays;
                  }).length
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-[#7DA78C] rounded-2xl shadow-sm p-6 text-white relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all"></div>
          <div className="flex items-center gap-4 relative z-10">
            <div className="bg-white/20 p-3 rounded-xl">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-white/80">Groq Cloud</p>
              <p className="text-lg font-bold">Llama 3.3 70B</p>
              <p className="text-[10px] text-white/60 mt-1">High-speed AI inference for instant generation.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Pages */}
      <div>
        <h2 className="text-lg font-semibold text-[#0e1311] mb-4">
          Recent Pages
        </h2>
        <div className="bg-white rounded-2xl shadow-sm border border-[#C0E1D2] overflow-hidden">
          <ul role="list" className="divide-y divide-[#C0E1D2]/50">
            {isLoading ? (
              <li className="px-6 py-12 text-center text-[#505050]">
                <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2" />
                Loading...
              </li>
            ) : pages.length === 0 ? (
              <li className="px-6 py-12 text-center">
                <FileText className="h-10 w-10 text-[#C0E1D2] mx-auto mb-3" />
                <p className="text-[#505050] font-medium">No pages yet</p>
                <p className="text-sm text-[#505050]/70 mt-1">
                  Start by generating your first sales page!
                </p>
              </li>
            ) : (
              pages.slice(0, 5).map((page) => (
                <li key={page.id}>
                  <Link
                    href={`/preview/${page.id}`}
                    className="flex items-center px-6 py-4 hover:bg-[#E5EEE4] transition-colors group"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-[#0e1311] truncate">
                        {page.productName}
                      </p>
                      <div className="mt-1 flex items-center text-sm text-[#505050] gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {new Date(page.createdAt).toLocaleDateString()}
                        {page.templateUsed && (
                          <span className="ml-2 px-2 py-0.5 rounded-full bg-[#7DA78C]/10 text-[#7DA78C] text-xs border border-[#7DA78C]/30">
                            {page.templateUsed}
                          </span>
                        )}
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-[#C0E1D2] group-hover:text-[#7DA78C] transition-colors" />
                  </Link>
                </li>
              ))
            )}
          </ul>
          {pages.length > 0 && (
            <div className="border-t border-[#C0E1D2]/50 bg-[#E5EEE4]/50 px-6 py-3">
              <Link
                href="/history"
                className="text-sm font-medium text-[#7DA78C] hover:text-[#6B9579]"
              >
                View all history →
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
