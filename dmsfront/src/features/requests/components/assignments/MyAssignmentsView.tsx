'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import type { AssignmentActionType, AssignmentItem } from '@/types';
import { useLanguage } from '@/providers/LanguageProvider';
import { useToast } from '@/hooks/useToast';
import { useMyAssignments } from '@/features/requests/hooks/useMyAssignments';
import {
  copyTableToClipboard,
  downloadTableAsCsv,
  printCurrentView,
} from '@/lib/export';
import {
  FilterIcon,
  EyeIcon,
  ExclamationCircleIcon,
  CopyIcon,
  DownloadIcon,
  PrinterIcon,
  SearchIcon,
  ClockIcon,
  PlusIcon,
  LoadingSpinner,
  ErrorBanner,
  Toast,
} from '@/components/ui';

export function MyAssignmentsView() {
  const { getLabel } = useLanguage();
  const { toastMessage, showToast } = useToast();
  const {
    filteredAssignments,
    paginatedData,
    isLoading,
    error,
    hasSearched,
    validationMessage,
    selectedCategories,
    filteredCategories,
    dropdownSearch,
    setDropdownSearch,
    handleToggleCategory,
    handleSelectAll,
    handleDeselectAll,
    handleViewTasks,
    handleAction,
    tableSearch,
    setTableSearch,
    currentPage,
    setCurrentPage,
    pageSize,
    totalEntries,
    totalPages,
  } = useMyAssignments();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getExportRows = () =>
    filteredAssignments.map((d) => [
      d.reference,
      d.created,
      d.requestFrom,
      d.category,
      d.status,
    ]);

  const handleCopyTable = () => {
    const ok = copyTableToClipboard(
      ['Reference', 'Created', 'Request From', 'Category', 'Current Status'],
      getExportRows()
    );
    showToast(ok ? 'Table copied to clipboard!' : 'No data available to copy');
  };

  const handleExportCSV = (isExcel = false) => {
    const ok = downloadTableAsCsv(
      ['Reference', 'Created', 'Request From', 'Category', 'Current Status'],
      getExportRows(),
      'my_assignments',
      isExcel
    );
    showToast(
      ok
        ? `${isExcel ? 'Excel' : 'CSV'} downloaded successfully!`
        : 'No data available to export'
    );
  };

  const triggerRowAction = (action: AssignmentActionType, reference: string) => {
    const msg = handleAction(action, reference);
    showToast(msg);
  };

  const dropdownLabel = useMemo(() => {
    if (selectedCategories.length === 0) return 'Nothing selected';
    if (selectedCategories.length === 1) return selectedCategories[0];
    if (selectedCategories.length === filteredCategories.length) return 'All Categories';
    return `${selectedCategories.length} items selected`;
  }, [selectedCategories, filteredCategories.length]);

  const totalCount = filteredAssignments.length;
  const pendingCount = filteredAssignments.filter((i) => i.status === 'Pending').length;
  const inProgressCount = filteredAssignments.filter((i) => i.status === 'In Progress').length;
  const completedCount = filteredAssignments.filter((i) => i.status === 'Completed').length;

  const getStatusInfo = (item: AssignmentItem) => {
    if (item.status === 'Completed') {
      const days = Math.abs(item.reference.charCodeAt(item.reference.length - 1) % 6);
      return {
        text: `completed in ${days}`,
        progress: 100,
        isCompleted: true,
      };
    }
    if (item.status === 'In Progress') {
      const days = (item.reference.charCodeAt(item.reference.length - 1) % 4) + 1;
      return {
        text: `${days} days in turnaround`,
        progress: 60,
        isCompleted: false,
      };
    }
    const days = item.reference.charCodeAt(item.reference.length - 1) % 8;
    return {
      text: `${days} days pending`,
      progress: Math.min(100, Math.max(20, days * 12.5)),
      isCompleted: false,
    };
  };

  return (
    <div className="space-y-6">
      <Toast message={toastMessage} />

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-[#881337] dark:text-rose-400">
              Department of Government Information
            </span>
            <span className="text-slate-300 dark:text-slate-700">•</span>
            <span className="text-xs font-medium text-slate-500">Task Management</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            {getLabel('My Assignments', 'මගේ පැවරුම්', 'எனது பணிகள்')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Review, manage, and action departmental workflow tasks assigned to your desk.
          </p>
        </div>
      </div>

      {/* KPI Stats Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xs">
          <div className="text-xs font-medium text-slate-500">Total In Registry</div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">
            {totalCount}
          </div>
          <div className="text-[11px] text-[#881337] dark:text-rose-400 font-semibold mt-1">
            All divisions combined
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xs">
          <div className="text-xs font-medium text-slate-500">Action Pending</div>
          <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400 mt-1">
            {pendingCount}
          </div>
          <div className="text-[11px] text-amber-600 dark:text-amber-400 font-semibold mt-1">
            Awaiting clearance
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xs">
          <div className="text-xs font-medium text-slate-500">In Progress</div>
          <div className="text-2xl font-extrabold text-sky-600 dark:text-sky-400 mt-1">
            {inProgressCount}
          </div>
          <div className="text-[11px] text-sky-600 dark:text-sky-400 font-semibold mt-1">
            Under active review
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xs">
          <div className="text-xs font-medium text-slate-500">Completed & Filed</div>
          <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
            {completedCount}
          </div>
          <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold mt-1">
            Officially endorsed
          </div>
        </div>
      </div>

      {/* Filter Control Card */}
      <section
        aria-label="Assignment Category Filter"
        className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="relative w-full sm:w-80" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setIsDropdownOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={isDropdownOpen}
              className="w-full px-3.5 py-2.5 text-xs font-medium rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800 text-slate-900 dark:text-slate-100 flex items-center justify-between text-left hover:border-rose-300 dark:hover:border-rose-700 focus:outline-none focus:ring-2 focus:ring-[#881337] dark:focus:ring-rose-500 transition-colors shadow-2xs cursor-pointer"
            >
              <span
                className={`truncate ${
                  selectedCategories.length === 0
                    ? 'text-slate-400 dark:text-slate-500'
                    : 'text-slate-800 dark:text-slate-200 font-semibold'
                }`}
              >
                {dropdownLabel}
              </span>
              <svg
                className={`w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform duration-200 ${
                  isDropdownOpen ? 'rotate-180 text-[#881337] dark:text-rose-400' : ''
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </button>

            {isDropdownOpen && (
              <div
                role="listbox"
                className="absolute top-full left-0 mt-1.5 w-full sm:w-80 p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl z-40 space-y-2 animate-fade-in"
              >
                <div className="relative">
                  <input
                    type="text"
                    value={dropdownSearch}
                    onChange={(e) => setDropdownSearch(e.target.value)}
                    placeholder="Search category..."
                    className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#881337] dark:focus:ring-rose-500"
                    autoFocus
                  />
                  <SearchIcon className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2" />
                </div>

                {/* Select All / Deselect All Bar */}
                <div className="flex items-center justify-between px-2 py-1 mb-1.5 border-b border-slate-100 dark:border-slate-800 text-[11px] font-semibold">
                  <button
                    type="button"
                    onClick={handleSelectAll}
                    className="text-[#881337] dark:text-rose-300 hover:underline cursor-pointer"
                  >
                    Select All
                  </button>
                  <span className="text-slate-300 dark:text-slate-700">|</span>
                  <button
                    type="button"
                    onClick={handleDeselectAll}
                    className="text-slate-500 dark:text-slate-400 hover:text-[#881337] dark:hover:text-rose-300 hover:underline cursor-pointer"
                  >
                    Deselect All
                  </button>
                </div>

                <div className="max-h-56 overflow-y-auto space-y-0.5 pr-1">
                  {filteredCategories.length === 0 ? (
                    <div className="py-3 text-center text-xs text-slate-400">
                      No matching categories
                    </div>
                  ) : (
                    filteredCategories.map((cat) => {
                      const isChecked = selectedCategories.includes(cat);
                      return (
                        <label
                          key={cat}
                          className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg hover:bg-[#fef2f2] dark:hover:bg-rose-950/40 cursor-pointer text-xs transition-colors"
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => handleToggleCategory(cat)}
                            className="rounded border-slate-300 accent-[#881337] text-[#881337] focus:ring-[#881337] dark:focus:ring-rose-500 w-3.5 h-3.5 cursor-pointer"
                          />
                          <span
                            className={`text-slate-700 dark:text-slate-300 ${
                              isChecked ? 'font-semibold text-[#881337] dark:text-rose-200' : ''
                            }`}
                          >
                            {cat}
                          </span>
                        </label>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleViewTasks}
            disabled={isLoading}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl border border-[#881337] dark:border-rose-800 bg-[#881337] hover:bg-[#700f2b] dark:bg-[#9f1239] dark:hover:bg-[#881337] text-white text-xs font-bold shadow-xs hover:shadow transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {isLoading ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Loading...</span>
              </>
            ) : (
              <span>View Tasks</span>
            )}
          </button>
        </div>

        {validationMessage && (
          <p className="mt-3 text-xs font-medium text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
            <ExclamationCircleIcon className="w-3.5 h-3.5 shrink-0" />
            <span>{validationMessage}</span>
          </p>
        )}
      </section>

      {error && <ErrorBanner message={error} onRetry={handleViewTasks} />}

      {/* Table Toolbar Strip */}
      <div className="p-3.5 px-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={handleCopyTable}
            title="Copy Table to Clipboard"
            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-[#fef2f2] hover:text-[#881337] hover:border-rose-200 dark:hover:bg-rose-950/45 dark:hover:text-rose-200 dark:hover:border-rose-800/60 text-slate-700 dark:text-slate-300 flex items-center gap-1.5 transition-colors border border-slate-200/70 dark:border-slate-700 cursor-pointer shadow-2xs"
          >
            <CopyIcon className="w-3.5 h-3.5 text-slate-500" />
            <span>Copy</span>
          </button>
          <button
            type="button"
            onClick={() => handleExportCSV(false)}
            title="Export as CSV"
            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-[#fef2f2] hover:text-[#881337] hover:border-rose-200 dark:hover:bg-rose-950/45 dark:hover:text-rose-200 dark:hover:border-rose-800/60 text-slate-700 dark:text-slate-300 flex items-center gap-1.5 transition-colors border border-slate-200/70 dark:border-slate-700 cursor-pointer shadow-2xs"
          >
            <DownloadIcon className="w-3.5 h-3.5 text-slate-500" />
            <span>CSV</span>
          </button>
          <button
            type="button"
            onClick={() => handleExportCSV(true)}
            title="Export as Excel"
            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-[#fef2f2] hover:text-[#881337] hover:border-rose-200 dark:hover:bg-rose-950/45 dark:hover:text-rose-200 dark:hover:border-rose-800/60 text-slate-700 dark:text-slate-300 flex items-center gap-1.5 transition-colors border border-slate-200/70 dark:border-slate-700 cursor-pointer shadow-2xs"
          >
            <DownloadIcon className="w-3.5 h-3.5 text-slate-500" />
            <span>Excel</span>
          </button>
          <button
            type="button"
            onClick={printCurrentView}
            title="Export as PDF"
            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-[#fef2f2] hover:text-[#881337] hover:border-rose-200 dark:hover:bg-rose-950/45 dark:hover:text-rose-200 dark:hover:border-rose-800/60 text-slate-700 dark:text-slate-300 flex items-center gap-1.5 transition-colors border border-slate-200/70 dark:border-slate-700 cursor-pointer shadow-2xs"
          >
            <PrinterIcon className="w-3.5 h-3.5 text-slate-500" />
            <span>PDF</span>
          </button>
          <button
            type="button"
            onClick={printCurrentView}
            title="Print Table"
            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-[#fef2f2] hover:text-[#881337] hover:border-rose-200 dark:hover:bg-rose-950/45 dark:hover:text-rose-200 dark:hover:border-rose-800/60 text-slate-700 dark:text-slate-300 flex items-center gap-1.5 transition-colors border border-slate-200/70 dark:border-slate-700 cursor-pointer shadow-2xs"
          >
            <PrinterIcon className="w-3.5 h-3.5 text-slate-500" />
            <span>Print</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <label
            htmlFor="table-search-input"
            className="text-xs font-semibold text-slate-600 dark:text-slate-400"
          >
            Search:
          </label>
          <div className="relative">
            <input
              id="table-search-input"
              type="text"
              value={tableSearch}
              onChange={(e) => {
                setTableSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search table..."
              className="w-48 sm:w-60 px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#881337] dark:focus:ring-rose-500 focus:border-[#881337]/50 transition-colors"
            />
            {tableSearch && (
              <button
                type="button"
                onClick={() => setTableSearch('')}
                className="absolute right-2 top-2 text-slate-400 hover:text-slate-600 text-xs"
              >
                ×
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Data Table Card */}
      <section
        aria-label="Assignments List"
        className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden"
      >
        <div
          className="overflow-x-auto focus:outline-none"
          tabIndex={0}
          role="region"
          aria-label="Assignments data table"
        >
          <table className="w-full text-left text-xs whitespace-nowrap min-w-[760px]">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 font-bold border-b border-slate-200/90 dark:border-slate-800">
              <tr>
                <th scope="col" className="py-3.5 px-4 w-32">Reference</th>
                <th scope="col" className="py-3.5 px-4 w-28">Created</th>
                <th scope="col" className="py-3.5 px-4 min-w-[220px]">Request From</th>
                <th scope="col" className="py-3.5 px-4 w-32">Main Category</th>
                <th scope="col" className="py-3.5 px-4 min-w-[180px]">Current Status</th>
                <th scope="col" className="py-3.5 px-4 text-center w-28">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {!hasSearched && !isLoading && (
                <tr>
                  <td colSpan={6} className="py-16 text-center text-slate-400">
                    <div className="flex flex-col items-center justify-center gap-2 max-w-sm mx-auto">
                      <div className="p-3 rounded-2xl bg-[#fef2f2] dark:bg-rose-950/45 text-[#881337] dark:text-rose-300">
                        <FilterIcon className="w-6 h-6" />
                      </div>
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                        Select an option and click View Tasks
                      </p>
                      <p className="text-xs text-slate-400 dark:text-slate-500">
                        Choose categories from the filter above to load assigned workflow tasks.
                      </p>
                    </div>
                  </td>
                </tr>
              )}

              {isLoading && (
                <tr>
                  <td colSpan={6} className="py-16 text-center" aria-live="polite" aria-busy="true">
                    <LoadingSpinner message="Loading tasks..." />
                  </td>
                </tr>
              )}

              {hasSearched && !isLoading && paginatedData.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="py-12 text-center text-slate-500 dark:text-slate-400 font-medium"
                  >
                    No data available in table
                  </td>
                </tr>
              )}

              {!isLoading &&
                paginatedData.map((item) => {
                  const statusInfo = getStatusInfo(item);

                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-[#fef2f2]/45 dark:hover:bg-rose-950/20 transition-colors group"
                    >
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-block font-mono font-bold px-2 py-0.5 rounded-md text-[11px] border ${
                            statusInfo.isCompleted
                              ? 'bg-emerald-100/90 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border-emerald-300/80 dark:border-emerald-700'
                              : 'bg-[#fef2f2] text-[#881337] dark:bg-rose-950/70 dark:text-rose-200 border-rose-200/90 dark:border-rose-800/70'
                          }`}
                        >
                          {item.reference}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 font-mono text-slate-600 dark:text-slate-300 font-medium">
                        {item.created}
                      </td>

                      <td className="py-3.5 px-4">
                        <p className="text-slate-800 dark:text-slate-200 font-semibold line-clamp-1">
                          {item.requestFrom}
                        </p>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                          {item.category}
                        </span>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-[11px] font-bold">
                            <span
                              className={
                                statusInfo.isCompleted
                                  ? 'text-emerald-700 dark:text-emerald-400'
                                  : item.status === 'In Progress'
                                    ? 'text-sky-700 dark:text-sky-400'
                                    : 'text-rose-700 dark:text-rose-400'
                              }
                            >
                              {statusInfo.text}
                            </span>
                          </div>
                          <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-300 ${
                                statusInfo.isCompleted
                                  ? 'bg-emerald-500'
                                  : item.status === 'In Progress'
                                    ? 'bg-sky-500'
                                    : 'bg-rose-500'
                              }`}
                              style={{ width: `${statusInfo.progress}%` }}
                            />
                          </div>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => triggerRowAction('View', item.reference)}
                            title="View Task Details"
                            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-[#881337] dark:text-rose-300 hover:bg-[#fef2f2] hover:border-rose-200 dark:hover:bg-rose-950/50 dark:hover:border-rose-800/60 transition-colors shadow-2xs cursor-pointer"
                          >
                            <EyeIcon className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() => triggerRowAction('Update status', item.reference)}
                            title="Audit Trail / Update Status"
                            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-[#881337] hover:bg-[#fef2f2] hover:border-rose-200 dark:hover:text-rose-200 dark:hover:bg-rose-950/45 dark:hover:border-rose-800/60 transition-colors shadow-2xs cursor-pointer"
                          >
                            <ClockIcon className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() => triggerRowAction('Forward', item.reference)}
                            title="Forward Task"
                            className="p-1.5 rounded-lg border border-rose-200 dark:border-rose-800/80 bg-[#fef2f2] dark:bg-rose-950/45 text-[#881337] dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/60 transition-colors shadow-2xs cursor-pointer"
                          >
                            <PlusIcon className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>

        {/* Table Footer & Pagination */}
        <div className="p-3.5 px-5 border-t border-slate-200/90 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400 bg-slate-50/50 dark:bg-slate-900/50">
          <div>
            {totalEntries === 0 ? (
              <span>Showing 0 to 0 of 0 entries</span>
            ) : (
              <span>
                Showing {(currentPage - 1) * pageSize + 1} to{' '}
                {Math.min(currentPage * pageSize, totalEntries)} of {totalEntries} entries
                {tableSearch && ` (filtered from ${filteredAssignments.length} total entries)`}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={currentPage <= 1 || totalEntries === 0}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed font-medium transition-colors shadow-2xs cursor-pointer"
            >
              Previous
            </button>
            {totalPages > 1 &&
              Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-7 h-7 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    currentPage === i + 1
                      ? 'bg-[#881337] text-white dark:bg-rose-700'
                      : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-[#fef2f2] hover:text-[#881337] hover:border-rose-200 dark:hover:bg-rose-950/45 dark:hover:text-rose-200 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            <button
              type="button"
              disabled={currentPage >= totalPages || totalEntries === 0}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed font-medium transition-colors shadow-2xs cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default MyAssignmentsView;
