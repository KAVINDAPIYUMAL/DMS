'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import type { MyRequestItem, OfficerDirectoryItem } from '@/types';
import {
  REQUEST_CATEGORIES,
  REQUEST_STATUSES,
  DEFAULT_ALL_REQUESTS_FILTERS,
} from '@/config/constants';
import {
  getAllRequests,
  getOfficerDirectory,
  filterRequests,
} from '@/services/request.service';

export function useAllRequests() {
  const [allData, setAllData] = useState<MyRequestItem[]>([]);
  const [officers, setOfficers] = useState<OfficerDirectoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [dateFrom, setDateFromState] = useState(DEFAULT_ALL_REQUESTS_FILTERS.dateFrom);
  const [dateTo, setDateToState] = useState(DEFAULT_ALL_REQUESTS_FILTERS.dateTo);
  const [selectedCategories, setSelectedCategoriesState] = useState<string[]>([]);
  const [selectedOfficerCodes, setSelectedOfficerCodesState] = useState<string[]>([]);
  const [selectedStatuses, setSelectedStatusesState] = useState<string[]>([]);
  const [searchQuery, setSearchQueryState] = useState('');

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const refetch = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [requestData, officerData] = await Promise.all([
        getAllRequests(),
        getOfficerDirectory(),
      ]);
      setAllData(requestData);
      setOfficers(officerData);
    } catch {
      setError('Failed to load requests. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([getAllRequests(), getOfficerDirectory()])
      .then(([requestData, officerData]) => {
        if (!active) return;
        setAllData(requestData);
        setOfficers(officerData);
      })
      .catch(() => {
        if (active) setError('Failed to load requests. Please try again.');
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredData = useMemo(
    () =>
      filterRequests(allData, {
        dateFrom,
        dateTo,
        categories: selectedCategories,
        officerCodes: selectedOfficerCodes,
        statuses: selectedStatuses,
        searchQuery,
      }),
    [allData, dateFrom, dateTo, selectedCategories, selectedOfficerCodes, selectedStatuses, searchQuery]
  );

  const totalEntries = filteredData.length;
  const totalPages = Math.max(1, Math.ceil(totalEntries / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedData = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, safePage, pageSize]);

  const setDateFrom = useCallback((value: string) => {
    setDateFromState(value);
    setCurrentPage(1);
  }, []);

  const setDateTo = useCallback((value: string) => {
    setDateToState(value);
    setCurrentPage(1);
  }, []);

  const setSelectedCategories = useCallback((cats: string[]) => {
    setSelectedCategoriesState(cats);
    setCurrentPage(1);
  }, []);

  const setSelectedOfficerCodes = useCallback((codes: string[]) => {
    setSelectedOfficerCodesState(codes);
    setCurrentPage(1);
  }, []);

  const setSelectedStatuses = useCallback((statuses: string[]) => {
    setSelectedStatusesState(statuses);
    setCurrentPage(1);
  }, []);

  const setSearchQuery = useCallback((query: string) => {
    setSearchQueryState(query);
    setCurrentPage(1);
  }, []);

  const toggleCategory = useCallback((cat: string) => {
    setSelectedCategoriesState((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
    setCurrentPage(1);
  }, []);

  const toggleStatus = useCallback((st: string) => {
    setSelectedStatusesState((prev) =>
      prev.includes(st) ? prev.filter((s) => s !== st) : [...prev, st]
    );
    setCurrentPage(1);
  }, []);

  const resetFilters = useCallback(() => {
    setDateFromState(DEFAULT_ALL_REQUESTS_FILTERS.dateFrom);
    setDateToState(DEFAULT_ALL_REQUESTS_FILTERS.dateTo);
    setSelectedCategoriesState([]);
    setSelectedOfficerCodesState([]);
    setSelectedStatusesState([]);
    setSearchQueryState('');
    setCurrentPage(1);
  }, []);

  return {
    filteredData,
    paginatedData,
    officers,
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
    selectedOfficerCodes,
    setSelectedOfficerCodes,
    selectedStatuses,
    setSelectedStatuses,
    toggleStatus,
    searchQuery,
    setSearchQuery,
    resetFilters,
    allCategories: REQUEST_CATEGORIES,
    allStatuses: REQUEST_STATUSES,

    currentPage: safePage,
    setCurrentPage,
    pageSize,
    setPageSize,
    totalEntries,
    totalPages,
  };
}
