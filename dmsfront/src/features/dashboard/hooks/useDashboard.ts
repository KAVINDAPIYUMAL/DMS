'use client';

import { useState, useEffect, useCallback } from 'react';
import type { DashboardSummary, RecentTask } from '@/types';
import { getDashboardSummary, getRecentTasks } from '@/services/dashboard.service';

export function useDashboard() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [recentTasks, setRecentTasks] = useState<RecentTask[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDashboard = useCallback(async () => {
    const [summaryData, tasksData] = await Promise.all([
      getDashboardSummary(),
      getRecentTasks(),
    ]);
    return { summaryData, tasksData };
  }, []);

  const refetch = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { summaryData, tasksData } = await loadDashboard();
      setSummary(summaryData);
      setRecentTasks(tasksData);
    } catch {
      setError('Failed to load dashboard data. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [loadDashboard]);

  useEffect(() => {
    let active = true;
    loadDashboard()
      .then(({ summaryData, tasksData }) => {
        if (!active) return;
        setSummary(summaryData);
        setRecentTasks(tasksData);
      })
      .catch(() => {
        if (!active) return;
        setError('Failed to load dashboard data. Please try again.');
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [loadDashboard]);

  return {
    summary,
    recentTasks,
    isLoading,
    error,
    refetch,
  };
}
