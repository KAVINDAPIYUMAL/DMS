/**
 * Application Constants
 * Shared domain constants, validation limits, and default filter presets.
 */

export const REQUEST_CATEGORIES: string[] = [
  'Bills',
  'Information',
  'Policy Update',
  'Circulars',
  'Cabinet Papers',
];

export const REQUEST_STATUSES: string[] = ['Completed', 'Pending', 'Done'];

export const MAX_ATTACHMENT_SIZE_BYTES = 10 * 1024 * 1024;

export const ALLOWED_ATTACHMENT_EXTENSIONS = [
  'pdf',
  'doc',
  'docx',
  'xls',
  'xlsx',
  'jpg',
  'jpeg',
  'png',
];

export const MAX_REQUEST_COMMENTS_LENGTH = 200;

export const DEFAULT_MY_REQUESTS_FILTERS = {
  dateFrom: '2025-03-10',
  dateTo: '2026-10-14',
  categories: ['Bills', 'Information', 'Policy Update'],
  statuses: ['Completed', 'Pending', 'Done'],
};

export const DEFAULT_ALL_REQUESTS_FILTERS = {
  dateFrom: '2025-01-01',
  dateTo: '2026-10-15',
};
