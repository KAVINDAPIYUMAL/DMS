import type { NavSection } from '@/types';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface RouteMeta {
  pageTitle: string;
  breadcrumbs: BreadcrumbItem[];
}

export const NAVIGATION_SECTIONS: NavSection[] = [
  {
    title: 'Overview',
    titleSi: 'දළ විශ්ලේෂණය',
    titleTa: 'கண்ணோட்டம்',
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        labelSi: 'ප්‍රධාන පුවරුව',
        labelTa: 'முகப்பு பலகை',
        href: '/dashboard',
        iconName: 'dashboard',
      },
      {
        id: 'reports',
        label: 'Analysis & Reports',
        labelSi: 'විශ්ලේෂණ සහ වාර්තා',
        labelTa: 'பகுப்பாய்வு மற்றும் அறிக்கைகள்',
        href: '/reports',
        iconName: 'reports',
      },
    ],
  },
  {
    title: 'Request Management',
    titleSi: 'ඉල්ලීම් කළමනාකරණය',
    titleTa: 'கோரிக்கை மேலாண்மை',
    items: [
      {
        id: 'submit-request',
        label: 'Submit New Request',
        labelSi: 'නව ඉල්ලීමක් ඉදිරිපත් කිරීම',
        labelTa: 'புதிய கோரிக்கை சமர்ப்பிக்கவும்',
        href: '/requests/new',
        iconName: 'submit',
      },
      {
        id: 'my-requests',
        label: 'My Requests',
        labelSi: 'මගේ ඉල්ලීම්',
        labelTa: 'எனது கோரிக்கைகள்',
        href: '/requests/mine',
        iconName: 'my-requests',
        badge: 5,
        badgeVariant: 'primary',
      },
      {
        id: 'my-assignments',
        label: 'My Assignments',
        labelSi: 'මගේ පැවරුම්',
        labelTa: 'எனது பணிகள்',
        href: '/requests/assignments',
        iconName: 'assignments',
        badge: 12,
        badgeVariant: 'urgent',
      },
      {
        id: 'view-requests',
        label: 'View All Requests',
        labelSi: 'සියලු ඉල්ලීම් බැලීම',
        labelTa: 'அனைத்து கோரிக்கைகளையும் பார்க்கவும்',
        href: '/requests/all',
        iconName: 'view-all',
      },
    ],
  },
  {
    title: 'Administration',
    titleSi: 'පරිපාලනය',
    titleTa: 'நிர்வாகம்',
    items: [
      {
        id: 'staff-directory',
        label: 'Staff Directory',
        labelSi: 'කාර්ය මණ්ඩල නාමාවලිය',
        labelTa: 'பணியாளர் அடைவு',
        href: '#',
        iconName: 'staff',
      },
      {
        id: 'settings',
        label: 'Settings',
        labelSi: 'සැකසුම්',
        labelTa: 'அமைப்புகள்',
        href: '/settings',
        iconName: 'settings',
      },
    ],
  },
];

export const ROUTE_META: Record<string, RouteMeta> = {
  '/dashboard': {
    pageTitle: 'Executive Dashboard',
    breadcrumbs: [
      { label: 'Home', href: '/dashboard' },
      { label: 'Overview', href: '/dashboard' },
      { label: 'Dashboard' },
    ],
  },
  '/requests/new': {
    pageTitle: 'Submit New Request',
    breadcrumbs: [
      { label: 'Home', href: '/dashboard' },
      { label: 'Request Management', href: '/requests/all' },
      { label: 'Submit New Request' },
    ],
  },
  '/requests/mine': {
    pageTitle: 'My Requests',
    breadcrumbs: [
      { label: 'Home', href: '/dashboard' },
      { label: 'Request Management', href: '/requests/all' },
      { label: 'My Requests' },
    ],
  },
  '/requests/assignments': {
    pageTitle: 'My Assignments',
    breadcrumbs: [
      { label: 'Home', href: '/dashboard' },
      { label: 'Request Management', href: '/requests/all' },
      { label: 'My Assignments' },
    ],
  },
  '/requests/all': {
    pageTitle: 'View All Requests',
    breadcrumbs: [
      { label: 'Home', href: '/dashboard' },
      { label: 'Request Management' },
      { label: 'View All Requests' },
    ],
  },
  '/reports': {
    pageTitle: 'Analysis & Reports',
    breadcrumbs: [
      { label: 'Home', href: '/dashboard' },
      { label: 'Overview', href: '/dashboard' },
      { label: 'Analysis & Reports' },
    ],
  },
  '/settings': {
    pageTitle: 'Settings',
    breadcrumbs: [
      { label: 'Home', href: '/dashboard' },
      { label: 'Administration' },
      { label: 'Settings' },
    ],
  },
  '/profile': {
    pageTitle: 'Edit Profile',
    breadcrumbs: [
      { label: 'Home', href: '/dashboard' },
      { label: 'Edit Profile' },
    ],
  },
};
