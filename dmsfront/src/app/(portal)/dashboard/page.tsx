import type { Metadata } from 'next';
import { DashboardView } from '@/features/dashboard/components/DashboardView';

export const metadata: Metadata = {
  title: 'Executive Dashboard | DGI DMS',
  description:
    'Document Tracking & Workflow System — Department of Government Information, Sri Lanka. Executive overview and quick action hub.',
};

export default function DashboardPage() {
  return <DashboardView />;
}
