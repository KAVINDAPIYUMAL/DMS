/**
 * Centralized API Endpoints Registry
 * Single source of truth for backend REST endpoints.
 */

export const API_ENDPOINTS = {
  auth: {
    login: '/auth/login',
    logout: '/auth/logout',
  },
  dashboard: {
    summary: '/dashboard/summary',
    recentTasks: '/dashboard/recent-tasks',
  },
  requests: {
    submit: '/requests',
    mine: '/requests/mine',
    all: '/requests/all',
  },
  assignments: {
    list: '/assignments',
  },
  officers: {
    directory: '/officers',
  },
} as const;
