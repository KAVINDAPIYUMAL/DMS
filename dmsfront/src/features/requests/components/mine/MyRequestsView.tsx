'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import type { MyRequestItem } from '@/types';
import { useLanguage } from '@/providers/LanguageProvider';
import { useToast } from '@/hooks/useToast';
import { useMyRequests } from '@/features/requests/hooks/useMyRequests';
import {
  copyTableToClipboard,
  downloadTableAsCsv,
  printCurrentView,
} from '@/lib/export';
import {
  SearchIcon,
  FilterIcon,
  CopyIcon,
  DownloadIcon,
  PrinterIcon,
  EyeIcon,
  PlusIcon,
  ClockIcon,
  ArrowPathIcon,
  LoadingSpinner,
  ErrorBanner,
  Toast,
} from '@/components/ui';
import { RequestDetailModal } from '../RequestDetailModal';
import { RequestActionModal } from '../RequestActionModal';

export function MyRequestsView() {
  const { getLabel } = useLanguage();
  const { toastMessage, showToast } = useToast();
  const {
    filteredData,
    paginatedData,
    isLoading,
    error,
    refetch,
    dateFrom,
    setDateFrom,
    dateTo,
    setDateTo,
    selectedCategories,
    setSelectedCategories,
    toggleCategory,
    selectedStatuses,
    setSelectedStatuses,
    toggleStatus,
    searchQuery,
    setSearchQuery,
    resetFilters,
    allCategories,
    allStatuses,
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    totalEntries,
    totalPages,
    stats,
  } = useMyRequests();

  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [isStatusDropdownOpen, setIsStatusDropdownOpen] = useState(false);

  const [selectedRequest, setSelectedRequest] = useState<MyRequestItem | null>(null);
  const [modalMode, setModalMode] = useState<'overview' | 'timeline' | 'attachments'>('overview');
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isActionModalOpen, setIsActionModalOpen] = useState(false);
  const [actionTargetRequest, setActionTargetRequest] = useState<MyRequestItem | null>(null);

  const { totalCount, completedCount, pendingCount, overdueCount } = stats;

  const getExportRows = () =>
    filteredData.map((d) => [
      d.reference,
      d.created,
      `${d.assignTo.designation} (${d.assignTo.code})`,
      d.mainCategory,
      `${d.assignFrom.designation} (${d.assignFrom.code})`,
      d.turnaroundText,
    ]);

  const handleCopyTable = () => {
    const ok = copyTableToClipboard(
      ['Reference', 'Created', 'Assign To', 'Category', 'Assign From', 'Status'],
      getExportRows()
    );
    showToast(ok ? 'Table copied to clipboard!' : 'No data available to copy');
  };

  const handleExportCSV = (isExcel = false) => {
    const ok = downloadTableAsCsv(
      ['Reference', 'Created', 'Assign To', 'Main Category', 'Assign From', 'Current Status'],
      getExportRows(),
      'my_requests',
      isExcel
    );
    showToast(
      ok
        ? `${isExcel ? 'Excel' : 'CSV'} file downloaded successfully!`
        : 'No data available to export'
    );
  };

  const handleResetFilters = () => {
    resetFilters();
    showToast('Filters reset to default');
  };

  return (
    <div className="space-y-6">
      <Toast message={toastMessage} />

      {/* Top Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              Department of Government Information
            </span>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <span className="text-xs font-medium text-slate-500">Registry Module</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            {getLabel('My Requests', 'මගේ ඉල්ලීම්', 'எனது கோரிக்கைகள்')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Monitor and track departmental documents and workflow tasks initiated by your office.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/requests/new"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--slt-primary)] hover:bg-[var(--slt-primary-hover)] text-white text-xs font-bold shadow-sm hover:shadow transition-all"
          >
            <PlusIcon className="w-4 h-4" />
            <span>Submit New Request</span>
          </Link>
        </div>
      </div>

      {/* KPI Stats Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xs">
          <div className="text-xs font-medium text-slate-500">Total Registry</div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">
            {totalCount}
          </div>
          <div className="text-[11px] text-sky-600 dark:text-sky-400 font-semibold mt-1">
            Active tracking pool
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xs">
          <div className="text-xs font-medium text-slate-500">Action Pending</div>
          <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400 mt-1">
            {pendingCount}
          </div>
          <div className="text-[11px] text-amber-600/80 font-semibold mt-1">
            In review / turnaround
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xs">
          <div className="text-xs font-medium text-slate-500">Completed & Endorsed</div>
          <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
            {completedCount}
          </div>
          <div className="text-[11px] text-emerald-600/80 font-semibold mt-1">
            Closed on schedule
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xs">
          <div className="text-xs font-medium text-slate-500">Overdue SLA Warning</div>
          <div className="text-2xl font-extrabold text-rose-600 dark:text-rose-400 mt-1">
            {overdueCount}
          </div>
          <div className="text-[11px] text-rose-600/80 font-semibold mt-1">
            Requires escalation
          </div>
        </div>
      </div>

      {/* Filter Control Panel */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between mb-3.5">
          <div className="flex items-center gap-2">
            <FilterIcon className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Query & Date Filters
            </span>
          </div>
          <button
            onClick={handleResetFilters}
            className="text-[11px] font-semibold text-slate-500 hover:text-sky-600 flex items-center gap-1 transition-colors"
          >
            <ArrowPathIcon className="w-3.5 h-3.5" />
            Reset Defaults
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
          <div>
            <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
              Date From
            </label>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="w-full px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
              Date To
            </label>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="w-full px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="relative">
            <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
              Main Category
            </label>
            <button
              type="button"
              onClick={() => {
                setIsCategoryDropdownOpen(!isCategoryDropdownOpen);
                setIsStatusDropdownOpen(false);
              }}
              className="w-full px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800 text-slate-900 dark:text-slate-100 flex items-center justify-between text-left"
            >
              <span className="truncate">
                {selectedCategories.length === 0
                  ? 'All Categories'
                  : `${selectedCategories.length} items selected`}
              </span>
              <span className="text-slate-400 text-[10px]">▼</span>
            </button>

            {isCategoryDropdownOpen && (
              <div className="absolute top-full left-0 mt-1.5 w-56 p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl z-30">
                <div className="flex items-center justify-between px-2.5 py-1.5 mb-1 border-b border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setSelectedCategories([...allCategories])}
                    className="text-[11px] font-semibold text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 transition-colors"
                  >
                    Select All
                  </button>
                  <span className="text-slate-300 dark:text-slate-700">|</span>
                  <button
                    type="button"
                    onClick={() => setSelectedCategories([])}
                    className="text-[11px] font-semibold text-rose-500 hover:text-rose-600 dark:text-rose-400 dark:hover:text-rose-300 transition-colors"
                  >
                    Clear All
                  </button>
                </div>
                <div className="space-y-1">
                  {allCategories.map((cat) => (
                    <label
                      key={cat}
                      className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-xs"
                    >
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(cat)}
                        onChange={() => toggleCategory(cat)}
                        className="rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                      />
                      <span className="text-slate-700 dark:text-slate-300">{cat}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
              Current Status
            </label>
            <button
              type="button"
              onClick={() => {
                setIsStatusDropdownOpen(!isStatusDropdownOpen);
                setIsCategoryDropdownOpen(false);
              }}
              className="w-full px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800 text-slate-900 dark:text-slate-100 flex items-center justify-between text-left"
            >
              <span className="truncate">
                {selectedStatuses.length === 0
                  ? 'All Statuses'
                  : `${selectedStatuses.length} items selected`}
              </span>
              <span className="text-slate-400 text-[10px]">▼</span>
            </button>

            {isStatusDropdownOpen && (
              <div className="absolute top-full left-0 mt-1.5 w-52 p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl z-30">
                <div className="flex items-center justify-between px-2.5 py-1.5 mb-1 border-b border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setSelectedStatuses([...allStatuses])}
                    className="text-[11px] font-semibold text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 transition-colors"
                  >
                    Select All
                  </button>
                  <span className="text-slate-300 dark:text-slate-700">|</span>
                  <button
                    type="button"
                    onClick={() => setSelectedStatuses([])}
                    className="text-[11px] font-semibold text-rose-500 hover:text-rose-600 dark:text-rose-400 dark:hover:text-rose-300 transition-colors"
                  >
                    Clear All
                  </button>
                </div>
                <div className="space-y-1">
                  {allStatuses.map((st) => (
                    <label
                      key={st}
                      className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer text-xs"
                    >
                      <input
                        type="checkbox"
                        checked={selectedStatuses.includes(st)}
                        onChange={() => toggleStatus(st)}
                        className="rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                      />
                      <span className="text-slate-700 dark:text-slate-300">{st}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            <button
              id="btn-view-tasks"
              type="button"
              onClick={() => {
                setIsCategoryDropdownOpen(false);
                setIsStatusDropdownOpen(false);
                showToast(`Filtered: ${totalEntries} records found`);
              }}
              className="w-full py-2 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs hover:shadow transition-all flex items-center justify-center gap-2"
            >
              <span>View Tasks</span>
              <span className="px-1.5 py-0.2 rounded-full bg-emerald-800/60 text-[11px]">
                {totalEntries}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Table Toolbar Strip */}
      <div className="p-3.5 px-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-xs font-semibold text-slate-500 mr-1 hidden sm:inline">
            Export:
          </span>
          <button
            onClick={handleCopyTable}
            title="Copy Table to Clipboard"
            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 flex items-center gap-1.5 transition-colors border border-slate-200/70 dark:border-slate-700"
          >
            <CopyIcon className="w-3.5 h-3.5 text-slate-500" />
            <span>Copy</span>
          </button>
          <button
            onClick={() => handleExportCSV(false)}
            title="Export as CSV"
            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 flex items-center gap-1.5 transition-colors border border-slate-200/70 dark:border-slate-700"
          >
            <DownloadIcon className="w-3.5 h-3.5 text-slate-500" />
            <span>CSV</span>
          </button>
          <button
            onClick={() => handleExportCSV(true)}
            title="Export as Excel"
            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 flex items-center gap-1.5 transition-colors border border-slate-200/70 dark:border-slate-700"
          >
            <DownloadIcon className="w-3.5 h-3.5 text-slate-500" />
            <span>Excel</span>
          </button>
          <button
            onClick={printCurrentView}
            title="Export as PDF"
            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 flex items-center gap-1.5 transition-colors border border-slate-200/70 dark:border-slate-700"
          >
            <PrinterIcon className="w-3.5 h-3.5 text-slate-500" />
            <span>PDF</span>
          </button>
          <button
            onClick={printCurrentView}
            title="Print Table"
            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 flex items-center gap-1.5 transition-colors border border-slate-200/70 dark:border-slate-700"
          >
            <PrinterIcon className="w-3.5 h-3.5 text-slate-500" />
            <span>Print</span>
          </button>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <label className="text-xs font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap">
            Search:
          </label>
          <div className="relative flex-1 md:w-64">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search ref, officer, status..."
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <SearchIcon className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </div>

      {error && <ErrorBanner message={error} onRetry={refetch} />}

      {/* Main Data Table Card */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
        {isLoading ? (
          <LoadingSpinner fullPage message="Loading your requests..." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 font-bold border-b border-slate-200/90 dark:border-slate-800">
                <tr>
                  <th className="py-3.5 px-4 w-32">Reference</th>
                  <th className="py-3.5 px-4 w-28">Created</th>
                  <th className="py-3.5 px-4 min-w-[220px]">Assign To</th>
                  <th className="py-3.5 px-4 w-32">Main Category</th>
                  <th className="py-3.5 px-4 min-w-[200px]">Assign from</th>
                  <th className="py-3.5 px-4 min-w-[180px]">Current status</th>
                  <th className="py-3.5 px-4 text-center w-28">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {paginatedData.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-slate-400">
                      <p className="text-sm font-semibold">No requests match your filter criteria</p>
                      <button
                        onClick={handleResetFilters}
                        className="mt-2 text-xs font-semibold text-sky-600 hover:underline"
                      >
                        Clear all filters
                      </button>
                    </td>
                  </tr>
                ) : (
                  paginatedData.map((item) => {
                    const isCompleted = item.statusVariant === 'completed';

                    return (
                      <tr
                        key={item.id}
                        className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors group"
                      >
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-block font-mono font-bold px-2 py-0.5 rounded-md text-[11px] border ${
                              isCompleted
                                ? 'bg-emerald-100/90 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border-emerald-300/80 dark:border-emerald-700'
                                : 'bg-rose-100/80 text-rose-800 dark:bg-rose-950/80 dark:text-rose-300 border-rose-300/80 dark:border-rose-700'
                            }`}
                          >
                            {item.reference}
                          </span>
                        </td>

                        <td className="py-3.5 px-4 font-mono text-slate-600 dark:text-slate-300 font-medium">
                          {item.created}
                        </td>

                        <td className="py-3.5 px-4">
                          <button
                            onClick={() => {
                              setSelectedRequest(item);
                              setModalMode('overview');
                              setIsDetailModalOpen(true);
                            }}
                            className="text-left group/link"
                          >
                            <p className="text-sky-700 dark:text-sky-400 font-semibold hover:underline line-clamp-1">
                              {item.assignTo.designation}
                            </p>
                            <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                              ({item.assignTo.code})
                            </p>
                          </button>
                        </td>

                        <td className="py-3.5 px-4">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                            {item.mainCategory}
                          </span>
                        </td>

                        <td className="py-3.5 px-4">
                          <p className="text-slate-800 dark:text-slate-200 font-semibold line-clamp-1">
                            {item.assignFrom.designation}
                          </p>
                          <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                            ({item.assignFrom.code})
                          </p>
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between text-[11px] font-bold">
                              <span
                                className={
                                  isCompleted
                                    ? 'text-emerald-700 dark:text-emerald-400'
                                    : 'text-rose-700 dark:text-rose-400'
                                }
                              >
                                {item.turnaroundText}
                              </span>
                            </div>
                            <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all duration-300 ${
                                  isCompleted ? 'bg-emerald-500' : 'bg-rose-500'
                                }`}
                                style={{ width: `${item.progress}%` }}
                              />
                            </div>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 text-center">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              onClick={() => {
                                setSelectedRequest(item);
                                setModalMode('overview');
                                setIsDetailModalOpen(true);
                              }}
                              title="View Request Details"
                              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sky-600 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-950 transition-colors shadow-2xs"
                            >
                              <EyeIcon className="w-3.5 h-3.5" />
                            </button>

                            <button
                              onClick={() => {
                                setSelectedRequest(item);
                                setModalMode('timeline');
                                setIsDetailModalOpen(true);
                              }}
                              title="Audit Trail & History"
                              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors shadow-2xs"
                            >
                              <ClockIcon className="w-3.5 h-3.5" />
                            </button>

                            <button
                              onClick={() => {
                                setActionTargetRequest(item);
                                setIsActionModalOpen(true);
                              }}
                              title="Forward or Nudge Officer"
                              className="p-1.5 rounded-lg border border-amber-200 dark:border-amber-800/80 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900/60 transition-colors shadow-2xs"
                            >
                              <PlusIcon className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Table Footer & Pagination */}
        <div className="p-4 px-5 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <span>
              Showing {totalEntries === 0 ? 0 : (currentPage - 1) * pageSize + 1} to{' '}
              {Math.min(currentPage * pageSize, totalEntries)} of {totalEntries} entries
            </span>
            <span className="text-slate-300 dark:text-slate-700">|</span>
            <div className="flex items-center gap-1.5">
              <span>Show</span>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-300"
              >
                <option value={5}>5</option>
                <option value={8}>8</option>
                <option value={10}>10</option>
                <option value={25}>25</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 disabled:opacity-40 transition-colors"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }).map((_, idx) => {
              const p = idx + 1;
              return (
                <button
                  key={p}
                  onClick={() => setCurrentPage(p)}
                  className={`w-8 h-8 rounded-lg font-bold text-xs transition-colors ${
                    currentPage === p
                      ? 'bg-[var(--slt-primary)] text-white'
                      : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {p}
                </button>
              );
            })}
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 disabled:opacity-40 transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      <RequestDetailModal
        request={selectedRequest}
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        defaultTab={modalMode}
      />

      <RequestActionModal
        request={actionTargetRequest}
        isOpen={isActionModalOpen}
        onClose={() => setIsActionModalOpen(false)}
        onSuccess={(msg) => showToast(msg)}
      />
    </div>
  );
}
