/**
 * Request Service
 * Unified data access for submitting, querying, and filtering document requests.
 * TODO: Replace mock implementations with real API calls using `apiClient` and `API_ENDPOINTS`.
 */

import type {
  MyRequestItem,
  OfficerDirectoryItem,
  SubmitRequestFormState,
  SubmitResult,
} from '@/types';
import { MY_REQUESTS_MOCK } from '@/mocks/myRequests.mock';
import { ALL_REQUESTS_MOCK, DGI_OFFICERS_DIRECTORY } from '@/mocks/allRequests.mock';
// import { apiClient } from './apiClient';
// import { API_ENDPOINTS } from './endpoints';

export interface RequestFilters {
  dateFrom?: string;
  dateTo?: string;
  categories?: string[];
  officerCodes?: string[];
  statuses?: string[];
  searchQuery?: string;
}

/** Shared client-side filter helper (used while mock data is active and for local refinement) */
export function filterRequests(
  items: MyRequestItem[],
  filters?: RequestFilters
): MyRequestItem[] {
  if (!filters) return items;

  const query = filters.searchQuery?.trim().toLowerCase();

  return items.filter((item) => {
    const itemDate = item.created.replaceAll('/', '-');
    if (filters.dateFrom && itemDate < filters.dateFrom) return false;
    if (filters.dateTo && itemDate > filters.dateTo) return false;

    if (
      filters.categories &&
      filters.categories.length > 0 &&
      !filters.categories.includes(item.mainCategory)
    ) {
      return false;
    }

    if (
      filters.officerCodes &&
      filters.officerCodes.length > 0 &&
      !filters.officerCodes.includes(item.assignTo.code)
    ) {
      return false;
    }

    if (
      filters.statuses &&
      filters.statuses.length > 0 &&
      !filters.statuses.includes(item.status)
    ) {
      return false;
    }

    if (query) {
      return (
        item.reference.toLowerCase().includes(query) ||
        item.title.toLowerCase().includes(query) ||
        item.mainCategory.toLowerCase().includes(query) ||
        item.assignTo.designation.toLowerCase().includes(query) ||
        item.assignTo.code.toLowerCase().includes(query) ||
        item.assignTo.name.toLowerCase().includes(query) ||
        item.assignFrom.designation.toLowerCase().includes(query) ||
        item.assignFrom.code.toLowerCase().includes(query) ||
        item.assignFrom.name.toLowerCase().includes(query) ||
        item.turnaroundText.toLowerCase().includes(query)
      );
    }

    return true;
  });
}

/**
 * Submit a new document request.
 * TODO: Build FormData and replace with `apiClient.upload<ApiResponse<SubmitResult>>(API_ENDPOINTS.requests.submit, formData)`
 */
export async function submitRequest(
  data: SubmitRequestFormState
): Promise<SubmitResult> {
  await new Promise<void>((resolve) => setTimeout(resolve, 1200));
  void data;

  const today = new Date();
  const datePart = today.toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = Math.floor(100000 + Math.random() * 900000).toString();

  return { requestNumber: `REQ-${datePart}-${randomPart}` };
}

/**
 * Fetch the current user's submitted requests.
 * TODO: Replace with `apiClient.get<ApiResponse<MyRequestItem[]>>(API_ENDPOINTS.requests.mine)`
 */
export async function getMyRequests(
  filters?: RequestFilters
): Promise<MyRequestItem[]> {
  await new Promise<void>((resolve) => setTimeout(resolve, 400));
  return filterRequests([...MY_REQUESTS_MOCK], filters);
}

/**
 * Compute summary KPI statistics for a set of requests.
 */
export function getRequestStats(data: MyRequestItem[]) {
  return {
    totalCount: data.length,
    completedCount: data.filter((i) => i.status === 'Completed' || i.status === 'Done').length,
    pendingCount: data.filter((i) => i.status === 'Pending').length,
    overdueCount: data.filter((i) => i.isOverdue).length,
  };
}

/**
 * Fetch all departmental requests.
 * TODO: Replace with `apiClient.get<ApiResponse<MyRequestItem[]>>(API_ENDPOINTS.requests.all)`
 */
export async function getAllRequests(
  filters?: RequestFilters
): Promise<MyRequestItem[]> {
  await new Promise<void>((resolve) => setTimeout(resolve, 400));
  return filterRequests([...ALL_REQUESTS_MOCK], filters);
}

/**
 * Fetch the departmental officer directory for filter dropdowns.
 * TODO: Replace with `apiClient.get<ApiResponse<OfficerDirectoryItem[]>>(API_ENDPOINTS.officers.directory)`
 */
export async function getOfficerDirectory(): Promise<OfficerDirectoryItem[]> {
  await new Promise<void>((resolve) => setTimeout(resolve, 100));
  return [...DGI_OFFICERS_DIRECTORY];
}
