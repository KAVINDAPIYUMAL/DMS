'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAVIGATION_SECTIONS } from '@/config/navigation';
import type { NavItem } from '@/types';
import { useLanguage } from '@/providers/LanguageProvider';
import { useAuth } from '@/providers/AuthProvider';
import {
  DashboardIcon,
  SubmitRequestIcon,
  MyRequestsIcon,
  AssignmentsIcon,
  ViewAllIcon,
  ReportsIcon,
  StaffIcon,
  SettingsIcon,
  LogoutIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from '@/components/ui/Icons';

interface SidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  isCollapsed,
  onToggleCollapse,
  isMobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const pathname = usePathname();
  const { getLabel } = useLanguage();
  const { user, logout } = useAuth();

  const renderIcon = (iconName: NavItem['iconName']) => {
    const props = { className: 'w-5 h-5 flex-shrink-0 transition-transform duration-200' };
    switch (iconName) {
      case 'dashboard':
        return <DashboardIcon {...props} />;
      case 'submit':
        return <SubmitRequestIcon {...props} />;
      case 'my-requests':
        return <MyRequestsIcon {...props} />;
      case 'assignments':
        return <AssignmentsIcon {...props} />;
      case 'view-all':
        return <ViewAllIcon {...props} />;
      case 'reports':
        return <ReportsIcon {...props} />;
      case 'staff':
        return <StaffIcon {...props} />;
      case 'settings':
        return <SettingsIcon {...props} />;
      default:
        return <DashboardIcon {...props} />;
    }
  };

  return (
    <>
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-xs lg:hidden transition-opacity"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col transition-all duration-300 ease-in-out
          bg-[var(--sidebar-bg)] border-r border-[var(--sidebar-border)] text-[var(--sidebar-fg)]
          ${isCollapsed ? 'w-20' : 'w-64'}
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-[var(--sidebar-border)]">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 overflow-hidden group focus:outline-hidden"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-[#7f1d1d] dark:bg-gradient-to-br dark:from-red-900 dark:via-rose-950 dark:to-slate-900 border border-amber-400/40 shadow-xs flex-shrink-0 group-hover:scale-105 transition-transform">
              <span className="text-amber-300 font-serif font-black text-xs tracking-wider">
                DGI
              </span>
            </div>

            {!isCollapsed && (
              <div className="flex flex-col min-w-0 transition-opacity duration-200">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white truncate">
                    DMS
                  </span>
                  <span className="px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-amber-700 bg-amber-50 border border-amber-200 dark:text-amber-300 dark:bg-amber-950/60 dark:border-amber-800/60 rounded">
                    PORTAL
                  </span>
                </div>
                <span className="text-[11px] text-[var(--sidebar-muted)] truncate">
                  Central Registry
                </span>
              </div>
            )}
          </Link>

          <button
            onClick={onToggleCollapse}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="hidden lg:flex items-center justify-center w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors focus:outline-hidden cursor-pointer"
          >
            {isCollapsed ? (
              <ChevronRightIcon className="w-4 h-4" />
            ) : (
              <ChevronLeftIcon className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-4 space-y-6 overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-800">
          {NAVIGATION_SECTIONS.map((section, idx) => (
            <div key={idx} className="space-y-1">
              {!isCollapsed && (
                <div className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {getLabel(section.title, section.titleSi, section.titleTa)}
                </div>
              )}

              <div className="space-y-1">
                {section.items.map((item) => {
                  const isPlaceholder = item.href === '#';
                  const isActive =
                    !isPlaceholder &&
                    (pathname === item.href ||
                      (item.href !== '/dashboard' && pathname.startsWith(item.href)));

                  const itemLabel = getLabel(item.label, item.labelSi, item.labelTa);

                  const itemClassName = `relative flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-sm transition-all duration-150 group w-full text-left
                    ${
                      isActive
                        ? 'bg-[#fef2f2] dark:bg-rose-950/45 text-[#881337] dark:text-rose-200 font-semibold'
                        : 'text-slate-600 dark:text-slate-300 font-medium hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-white/6'
                    }
                    ${isCollapsed ? 'justify-center px-0' : ''}
                  `;

                  const itemContent = (
                    <>
                      {isActive && !isCollapsed && (
                        <span className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-[#881337] dark:bg-rose-500 rounded-r-full" />
                      )}

                      <span
                        className={
                          isActive
                            ? 'text-[#881337] dark:text-rose-300'
                            : 'text-slate-400 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200'
                        }
                      >
                        {renderIcon(item.iconName)}
                      </span>

                      {!isCollapsed && (
                        <div className="flex items-center justify-between flex-1 min-w-0">
                          <span className="truncate text-[13px]">{itemLabel}</span>

                          {item.badge !== undefined && (
                            <span
                              className={`px-2 py-0.5 text-[11px] font-bold rounded-md transition-transform group-hover:scale-105 ${
                                item.badgeVariant === 'urgent'
                                  ? 'bg-red-50 text-red-700 border border-red-200/80 dark:bg-rose-950/70 dark:text-rose-300 dark:border-rose-800/60'
                                  : isActive
                                    ? 'bg-[#881337] text-white dark:bg-rose-600 dark:text-white'
                                    : 'bg-slate-100 text-slate-600 border border-slate-200/70 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
                              }`}
                            >
                              {item.badge}
                            </span>
                          )}
                        </div>
                      )}

                      {isCollapsed && item.badge !== undefined && (
                        <span
                          className={`absolute top-1.5 right-2 w-2 h-2 rounded-full ${
                            item.badgeVariant === 'urgent'
                              ? 'bg-rose-500 ring-2 ring-white dark:ring-slate-900 animate-ping'
                              : 'bg-[#881337] dark:bg-rose-400'
                          }`}
                        />
                      )}
                    </>
                  );

                  if (isPlaceholder) {
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={onCloseMobile}
                        title={isCollapsed ? itemLabel : undefined}
                        className={`${itemClassName} cursor-pointer`}
                      >
                        {itemContent}
                      </button>
                    );
                  }

                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={onCloseMobile}
                      title={isCollapsed ? itemLabel : undefined}
                      className={itemClassName}
                    >
                      {itemContent}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* User Footer in Sidebar */}
        <div className="p-3 border-t border-[var(--sidebar-border)]">
          <div
            className={`flex items-center gap-2.5 p-2.5 rounded-xl bg-white dark:bg-white/4 border border-slate-200/90 dark:border-white/10 shadow-2xs ${
              isCollapsed ? 'flex-col justify-center gap-2' : 'justify-between'
            }`}
          >
            <div className={`flex items-center gap-3 min-w-0 ${isCollapsed ? 'justify-center' : 'flex-1'}`}>
              <div className="relative flex-shrink-0">
                <div className="w-9 h-9 rounded-full bg-[#0b1329] dark:bg-slate-800 flex items-center justify-center font-bold text-white text-xs shadow-xs">
                  {user?.name?.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase() || 'U'}
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900" />
              </div>

              {!isCollapsed && (
                <div className="flex flex-col min-w-0 flex-1">
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                    {user?.name || 'User'}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {user?.role || 'Officer'} • DGI Portal
                  </span>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                onCloseMobile();
                logout();
              }}
              aria-label={getLabel('Sign Out', 'පිටවීම', 'வெளியேறு')}
              title={getLabel('Sign Out', 'පිටවීම', 'வெளியேறு')}
              className="p-2 rounded-lg text-slate-400 hover:text-[#881337] hover:bg-red-50 dark:hover:text-rose-300 dark:hover:bg-rose-950/50 border border-transparent hover:border-red-200/70 dark:hover:border-rose-800/60 transition-colors flex-shrink-0 cursor-pointer focus:outline-hidden"
            >
              <LogoutIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
