/**
 * Navigation Types
 * Canonical type definitions for sidebar navigation sections and items.
 */

export type NavIconName =
  | 'dashboard'
  | 'submit'
  | 'my-requests'
  | 'assignments'
  | 'view-all'
  | 'reports'
  | 'staff'
  | 'settings';

export interface NavItem {
  id: string;
  label: string;
  labelSi: string;
  labelTa: string;
  href: string;
  iconName: NavIconName;
  badge?: number;
  badgeVariant?: 'urgent' | 'primary' | 'neutral';
  section?: string;
}

export interface NavSection {
  title: string;
  titleSi: string;
  titleTa: string;
  items: NavItem[];
}
