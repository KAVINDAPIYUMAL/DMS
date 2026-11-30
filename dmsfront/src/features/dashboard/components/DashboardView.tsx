'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/providers/LanguageProvider';
import { useDashboard } from '@/features/dashboard/hooks/useDashboard';
import {
  SubmitRequestIcon,
  MyRequestsIcon,
  AssignmentsIcon,
  ViewAllIcon,
  SearchIcon,
  DownloadIcon,
  PlusIcon,
  ReportsIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  LoadingSpinner,
  ErrorBanner,
} from '@/components/ui';

export function DashboardView() {
  const { getLabel } = useLanguage();
  const { summary, recentTasks, isLoading, error, refetch } = useDashboard();

  const activeCount = summary?.activeRequests ?? 5;
  const pendingCount = summary?.pendingAssignments ?? 12;
  const completedCount = summary?.completedThisMonth ?? 34;
  const overdueCount = summary?.overdueItems ?? 3;

  const actionCards = [
    {
      id: 'submit',
      title: 'Submit New Request',
      titleSi: 'නව ඉල්ලීමක් ඉදිරිපත් කරන්න',
      titleTa: 'புதிய கோரிக்கையை சமர்ப்பிக்கவும்',
      description: 'Initiate a new document tracking or approval workflow',
      descriptionSi: 'නව ලේඛන ලුහුබැඳීමක් හෝ අනුමැතියක් ආරම්භ කරන්න',
      descriptionTa: 'புதிய ஆவண கண்காணிப்பு அல்லது ஒப்புதல் பணிப்பாய்வு தொடங்கவும்',
      href: '/requests/new',
      badge: 'Create',
      badgeColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
      icon: <SubmitRequestIcon className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />,
      accentColor: 'from-emerald-500/10 to-transparent hover:border-emerald-500/40',
    },
    {
      id: 'my-requests',
      title: 'My Requests',
      titleSi: 'මගේ ඉල්ලීම්',
      titleTa: 'எனது கோரிக்கைகள்',
      description: 'Track the status and approvals of documents you submitted',
      descriptionSi: 'ඔබ ඉදිරිපත් කළ ලේඛනවල තත්ත්වය සහ අනුමත කිරීම් නිරීක්ෂණය කරන්න',
      descriptionTa: 'நீங்கள் சமர்ப்பித்த ஆவணங்களின் நிலை மற்றும் ஒப்புதல்களைக் கண்காணிக்கவும்',
      href: '/requests/mine',
      badge: `${activeCount} Active`,
      badgeColor: 'bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20',
      icon: <MyRequestsIcon className="w-6 h-6 text-sky-600 dark:text-sky-400" />,
      accentColor: 'from-sky-500/10 to-transparent hover:border-sky-500/40',
    },
    {
      id: 'assignments',
      title: 'My Assignments',
      titleSi: 'මගේ පැවරුම්',
      titleTa: 'எனது பணிகள்',
      description: 'Review and act on tasks awaiting your official decision',
      descriptionSi: 'ඔබේ නිල තීරණය අපේක්ෂාවෙන් ඇති කාර්යයන් සමාලෝචනය කර පියවර ගන්න',
      descriptionTa: 'உங்கள் அதிகாரப்பூர்வ முடிவுக்காக காத்திருக்கும் பணிகளை மதிப்பாய்வு செய்யவும்',
      href: '/requests/assignments',
      badge: `${pendingCount} Action Needed`,
      badgeColor: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20 animate-pulse',
      icon: <AssignmentsIcon className="w-6 h-6 text-rose-600 dark:text-rose-400" />,
      accentColor: 'from-rose-500/10 to-transparent hover:border-rose-500/40',
    },
    {
      id: 'view-requests',
      title: 'View Requests',
      titleSi: 'සියලු ඉල්ලීම් බැලීම',
      titleTa: 'அனைத்து கோரிக்கைகளையும் காண்க',
      description: 'Search repository records, departmental logs & archives',
      descriptionSi: 'දෙපාර්තමේන්තු ලේඛනාගාරය සහ වාර්තා සෙවීම',
      descriptionTa: 'திணைக்கள ஆவண காப்பகங்கள் மற்றும் பதிவுகளைத் தேடுங்கள்',
      href: '/requests/all',
      badge: 'Register',
      badgeColor: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
      icon: <ViewAllIcon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />,
      accentColor: 'from-indigo-500/10 to-transparent hover:border-indigo-500/40',
    },
  ];

  const kpiCards = [
    {
      id: 'active-requests',
      label: getLabel('Active Requests', 'ක්‍රියාකාරී ඉල්ලීම්', 'செயலில் உள்ள கோரிக்கைகள்'),
      value: activeCount,
      subtext: getLabel('Active tracking pool', 'සක්‍රීය ලුහුබැඳීම්', 'செயலில் உள்ளவை'),
      subtextClass: 'text-emerald-600 dark:text-emerald-400',
      icon: <ReportsIcon className="w-5 h-5 text-slate-500 dark:text-slate-300" />,
      iconBoxClass: 'bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700',
    },
    {
      id: 'pending-assignments',
      label: getLabel('Pending Assignments', 'පොරොත්තු පැවරුම්', 'நிலுவை பணிகள்'),
      value: pendingCount,
      subtext: getLabel('Awaiting your review', 'සමාලෝචනය අපේක්ෂාවෙන්', 'மதிப்பாய்விற்காக காத்திருக்கிறது'),
      subtextClass: 'text-emerald-600 dark:text-emerald-400',
      icon: <ClockIcon className="w-5 h-5 text-slate-500 dark:text-slate-300" />,
      iconBoxClass: 'bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700',
    },
    {
      id: 'overdue-items',
      label: getLabel('Overdue SLA Items', 'කාලසීමාව ඉක්මවූ', 'காலாவதியானவை'),
      value: overdueCount,
      subtext: getLabel('Requires Immediate Action', 'ක්ෂණික පියවර අවශ්‍යයි', 'உடனடி நடவடிக்கை தேவை'),
      subtextClass: 'text-rose-600 dark:text-rose-400',
      icon: <ExclamationTriangleIcon className="w-5 h-5 text-rose-600 dark:text-rose-400" />,
      iconBoxClass: 'bg-rose-50 dark:bg-rose-950/60 border border-rose-200/80 dark:border-rose-800/60',
    },
    {
      id: 'completed-month',
      label: getLabel('Completed This Month', 'මෙම මස සම්පූර්ණ කළ', 'இந்த மாதம் முடிந்தவை'),
      value: completedCount,
      subtext: getLabel('Officially Endorsed', 'නිල වශයෙන් අනුමතයි', 'அதிகாரப்பூர்வமாக அங்கீகரிக்கப்பட்டது'),
      subtextClass: 'text-slate-500 dark:text-slate-400',
      icon: <CheckCircleIcon className="w-5 h-5 text-slate-500 dark:text-slate-300" />,
      iconBoxClass: 'bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700',
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Top Executive Header Section (aligned with sample UI) */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-1">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#881337] dark:text-rose-400 mb-1">
            {getLabel(
              'Department of Government Information • Sri Lanka',
              'රජයේ ප්‍රවෘත්ති දෙපාර්තමේන්තුව • ශ්‍රී ලංකාව',
              'அரச தகவல் திணைக்களம் • இலங்கை'
            )}
          </p>
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
              {getLabel(
                'Document Tracking & Workflow Dashboard',
                'ලේඛන ලුහුබැඳීමේ සහ කාර්ය ප්‍රවාහ ප්‍රධාන පුවරුව',
                'ஆவண கண்காணிப்பு மற்றும் பணிப்பாய்வு டாஷ்போர்டு'
              )}
            </h1>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/90 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live Portal
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1.5">
            {getLabel(
              'Track incoming government correspondence, route departmental approvals, monitor turnaround SLAs, and audit official document workflows.',
              'ලැබෙන රාජ්‍ය ලිපිගනුදෙනු ලුහුබඳින්න, දෙපාර්තමේන්තු අනුමත කිරීම් යොමු කරන්න, කාලසීමා නිරීක්ෂණය කරන්න, සහ නිල ලේඛන කාර්ය ප්‍රවාහ විගණනය කරන්න.',
              'வரும் அரச கடிதப் பரிமாற்றங்களைக் கண்காணித்து, திணைக்கள ஒப்புதல்களை வழிநடத்தி, கால அளவுகளையும் ஆவண பணிப்பாய்வுகளையும் நிர்வகிக்கவும்.'
            )}
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
          >
            <SearchIcon className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
            <span>{getLabel('Quick Ref Lookup', 'ක්ෂණික යොමු සෙවීම', 'விரைவு குறிப்பு தேடல்')}</span>
          </button>

          <button
            type="button"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
          >
            <DownloadIcon className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
            <span>{getLabel('Export Register', 'ලේඛනය බාගන්න', 'பதிவேட்டை ஏற்றுமதி செய்')}</span>
          </button>

          <Link
            href="/requests/new"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#7f1d1d] hover:bg-[#691616] dark:bg-[#881337] dark:hover:bg-[#700f2b] text-white text-xs font-bold shadow-xs hover:shadow transition-all"
          >
            <PlusIcon className="w-3.5 h-3.5" />
            <span>{getLabel('Submit New Request', 'නව ඉල්ලීමක් ඉදිරිපත් කරන්න', 'புதிய கோரிக்கை சமர்ப்பிக்கவும்')}</span>
          </Link>
        </div>
      </div>

      {/* 4 Core Action Hub */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <span>{getLabel('Quick Action Hub', 'ක්ෂණික ක්‍රියාකාරකම්', 'விரைவு நடவடிக்கை மையம்')}</span>
            <span className="text-xs font-normal text-slate-500">(Request Management)</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {actionCards.map((card) => (
            <Link
              key={card.id}
              href={card.href}
              className={`group relative flex flex-col justify-between p-5 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-xs hover:shadow-lg transition-all duration-200 hover:-translate-y-1 bg-gradient-to-b ${card.accentColor}`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 group-hover:scale-110 transition-transform">
                    {card.icon}
                  </div>
                  <span className={`px-2.5 py-0.5 text-xs font-bold rounded-full border ${card.badgeColor}`}>
                    {card.badge}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-1 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                  {getLabel(card.title, card.titleSi, card.titleTa)}
                </h3>

                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {getLabel(card.description, card.descriptionSi, card.descriptionTa)}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 group-hover:text-sky-600 dark:group-hover:text-sky-400">
                <span>Open Module</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* KPI Summary Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((kpi) => (
          <div
            key={kpi.id}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 shadow-xs flex items-center justify-between gap-4"
          >
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 truncate">
                {kpi.label}
              </p>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-1 tracking-tight">
                {kpi.value}
              </p>
              <p className={`text-[11px] font-semibold mt-1.5 ${kpi.subtextClass}`}>
                {kpi.subtext}
              </p>
            </div>

            <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${kpi.iconBoxClass}`}>
              {kpi.icon}
            </div>
          </div>
        ))}
      </div>

      {error && <ErrorBanner message={error} onRetry={refetch} />}

      {/* Priority Tasks Table Preview */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {getLabel('Recent Priority Tasks', 'මෑත ප්‍රමුඛතා කාර්යයන්', 'அண்மைய முன்னுரிமை பணிகள்')}
            </h3>
            <p className="text-xs text-slate-500">
              Tasks requiring your immediate review and sign-off
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/requests/assignments"
              className="px-3 py-1.5 text-xs font-semibold rounded-xl text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/80 hover:bg-sky-100 border border-sky-200 dark:border-sky-800 transition-colors"
            >
              View All Assignments ({pendingCount}) →
            </Link>
          </div>
        </div>

        {isLoading ? (
          <div className="py-12 flex justify-center">
            <LoadingSpinner message="Loading dashboard tasks..." />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 font-semibold border-b border-slate-200/80 dark:border-slate-800">
                <tr>
                  <th className="py-3 px-4">Reference</th>
                  <th className="py-3 px-4">Document Title</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Submitted By</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Current Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {recentTasks.map((task) => (
                  <tr
                    key={task.ref}
                    className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-3 px-4 font-mono font-bold text-sky-700 dark:text-sky-400">
                      {task.ref}
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200 max-w-xs truncate">
                      {task.title}
                    </td>
                    <td className="py-3 px-4 text-slate-500">{task.category}</td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                      {task.requestFrom}
                    </td>
                    <td className="py-3 px-4 text-slate-500">{task.created}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                          task.statusVariant === 'urgent'
                            ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/80 dark:text-rose-300 border-rose-200 dark:border-rose-800'
                            : task.statusVariant === 'in-progress'
                              ? 'bg-sky-50 text-sky-700 dark:bg-sky-950/80 dark:text-sky-300 border-sky-200 dark:border-sky-800'
                              : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            task.statusVariant === 'urgent'
                              ? 'bg-rose-500 animate-pulse'
                              : task.statusVariant === 'in-progress'
                                ? 'bg-sky-500'
                                : 'bg-emerald-500'
                          }`}
                        />
                        {task.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Link
                        href="/requests/assignments"
                        className="inline-block px-2.5 py-1 text-xs font-semibold rounded-lg bg-[var(--slt-primary)] text-white hover:bg-[var(--slt-primary-hover)] transition-colors shadow-2xs"
                      >
                        Review
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
