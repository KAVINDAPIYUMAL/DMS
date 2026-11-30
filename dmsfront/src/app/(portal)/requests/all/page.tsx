import type { Metadata } from 'next';
import { ViewAllRequestsView } from '@/features/requests/components/all/ViewAllRequestsView';

export const metadata: Metadata = {
  title: 'View All Requests | DGI DMS',
  description:
    'Document Tracking & Workflow System — Department of Government Information, Sri Lanka. Full departmental request register and search.',
};

export default function ViewAllRequestsPage() {
  return <ViewAllRequestsView />;
}
