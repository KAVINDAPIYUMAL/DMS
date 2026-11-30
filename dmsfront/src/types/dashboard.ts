/**
 * Dashboard Types
 * Canonical type definitions for executive dashboard metrics and recent tasks.
 */

export interface DashboardSummary {
  activeRequests: number;
  pendingAssignments: number;
  completedThisMonth: number;
  overdueItems: number;
}

export interface RecentTask {
  ref: string;
  title: string;
  category: string;
  requestFrom: string;
  created: string;
  status: string;
  statusVariant: 'urgent' | 'in-progress' | 'approved';
}
