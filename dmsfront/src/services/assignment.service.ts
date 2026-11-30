/**
 * Assignment Service
 * Provides data access for task assignments.
 * TODO: Replace mock implementation with `apiClient` and `API_ENDPOINTS.assignments.list`.
 */

import type { AssignmentItem } from '@/types';
import { MOCK_ASSIGNMENTS } from '@/mocks/assignmentOptions.mock';

export async function getAssignments(
  filter?: string | string[]
): Promise<AssignmentItem[]> {
  await new Promise<void>((resolve) => setTimeout(resolve, 350));

  if (!filter || filter === 'All') {
    return [...MOCK_ASSIGNMENTS];
  }

  if (Array.isArray(filter)) {
    if (filter.length === 0) return [];
    return MOCK_ASSIGNMENTS.filter((item) => filter.includes(item.category));
  }

  return MOCK_ASSIGNMENTS.filter(
    (item) => item.category === filter || item.status === filter
  );
}
