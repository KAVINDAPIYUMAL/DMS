'use client';

import { useState, useMemo, useCallback } from 'react';
import type { AssignmentItem, AssignmentActionType } from '@/types';
import { ASSIGNMENT_CATEGORIES } from '@/mocks/assignmentOptions.mock';
import { getAssignments } from '@/services/assignment.service';

export function useMyAssignments() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [dropdownSearch, setDropdownSearch] = useState('');

  const [assignments, setAssignments] = useState<AssignmentItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [validationMessage, setValidationMessage] = useState<string | null>(null);

  const [tableSearch, setTableSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const filteredCategories = useMemo(() => {
    if (!dropdownSearch.trim()) return ASSIGNMENT_CATEGORIES;
    const q = dropdownSearch.toLowerCase().trim();
    return ASSIGNMENT_CATEGORIES.filter((cat) => cat.toLowerCase().includes(q));
  }, [dropdownSearch]);

  const handleToggleCategory = useCallback((cat: string) => {
    setValidationMessage(null);
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  }, []);

  const handleSelectAll = useCallback(() => {
    setValidationMessage(null);
    setSelectedCategories((prev) => Array.from(new Set([...prev, ...ASSIGNMENT_CATEGORIES])));
  }, []);

  const handleDeselectAll = useCallback(() => {
    setSelectedCategories([]);
  }, []);

  const handleViewTasks = useCallback(async () => {
    if (selectedCategories.length === 0) {
      setValidationMessage('Please select an option before loading tasks.');
      return;
    }

    setValidationMessage(null);
    setIsLoading(true);
    setError(null);
    setHasSearched(true);
    setCurrentPage(1);

    try {
      const data = await getAssignments(selectedCategories);
      setAssignments(data);
    } catch {
      setError('Error loading assignments. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [selectedCategories]);

  const filteredAssignments = useMemo(() => {
    if (!tableSearch.trim()) return assignments;
    const q = tableSearch.toLowerCase().trim();
    return assignments.filter(
      (item) =>
        item.reference.toLowerCase().includes(q) ||
        item.created.toLowerCase().includes(q) ||
        item.requestFrom.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.status.toLowerCase().includes(q)
    );
  }, [assignments, tableSearch]);

  const totalEntries = filteredAssignments.length;
  const totalPages = Math.max(1, Math.ceil(totalEntries / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedData = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredAssignments.slice(start, start + pageSize);
  }, [filteredAssignments, safePage, pageSize]);

  const handleAction = useCallback((action: AssignmentActionType, reference: string) => {
    return `${action} action triggered for ${reference}`;
  }, []);

  return {
    assignments,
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
    currentPage: safePage,
    setCurrentPage,
    pageSize,
    totalEntries,
    totalPages,
  };
}
