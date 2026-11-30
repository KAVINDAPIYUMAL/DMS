'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { LanguageProvider } from '@/providers/LanguageProvider';
import { usePersistedState } from '@/hooks/usePersistedState';
import { useAuth } from '@/providers/AuthProvider';
import { ROUTE_META, type BreadcrumbItem } from '@/config/navigation';

interface AppShellProps {
  children: React.ReactNode;
  pageTitle?: string;
  breadcrumbs?: BreadcrumbItem[];
}

export function AppShell({
  children,
  pageTitle,
  breadcrumbs,
}: AppShellProps) {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [collapsedStr, setCollapsedStr] = usePersistedState('dms_sidebar_collapsed', 'false');
  const isCollapsed = collapsedStr === 'true';
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const routeMeta = ROUTE_META[pathname];
  const resolvedTitle = pageTitle ?? routeMeta?.pageTitle ?? 'Dashboard';
  const resolvedBreadcrumbs = breadcrumbs ?? routeMeta?.breadcrumbs;

  // Auth guard — redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/');
    }
  }, [authLoading, isAuthenticated, router]);

  const toggleCollapse = () => {
    setCollapsedStr(isCollapsed ? 'false' : 'true');
  };

  return (
    <LanguageProvider>
      {(authLoading || !isAuthenticated) && (
        <div
          className="fixed inset-0 z-[100] bg-[var(--background)] flex items-center justify-center"
          aria-live="polite"
          aria-busy="true"
        >
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-3 border-sky-200 border-t-sky-600 rounded-full animate-spin" />
            <span className="text-xs text-slate-500 font-medium">
              {authLoading ? 'Loading...' : 'Redirecting...'}
            </span>
          </div>
        </div>
      )}

      <div className="fixed inset-0 bg-[var(--background)] text-[var(--foreground)] flex overflow-hidden">
        <Sidebar
          isCollapsed={isCollapsed}
          onToggleCollapse={toggleCollapse}
          isMobileOpen={isMobileOpen}
          onCloseMobile={() => setIsMobileOpen(false)}
        />

        <div
          className={`flex-1 flex flex-col min-w-0 h-full overflow-hidden transition-all duration-300 ease-in-out ${
            isCollapsed ? 'lg:pl-20' : 'lg:pl-64'
          }`}
        >
          <Header
            onOpenMobile={() => setIsMobileOpen(true)}
            pageTitle={resolvedTitle}
            breadcrumbs={resolvedBreadcrumbs}
          />

          <main id="main-content" className="flex-1 overflow-y-auto min-h-0 p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl w-full mx-auto">{children}</div>
          </main>

          <footer className="flex-shrink-0 border-t border-[var(--surface-border)] bg-[var(--surface)]/95 backdrop-blur-md px-6 py-3.5 z-20 transition-colors">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  DGI DMS
                </span>
                <span>•</span>
                <span>Document Tracking and Workflow System</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-sky-50 dark:bg-sky-950 text-sky-700 dark:text-sky-300 text-[11px] font-medium border border-sky-200 dark:border-sky-800">
                  Powered by Sri Lanka Telecom
                </span>
                <span>v2.4 Enterprise</span>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </LanguageProvider>
  );
}
