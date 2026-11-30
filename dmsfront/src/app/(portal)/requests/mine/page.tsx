import type { Metadata } from 'next';
import { MyRequestsView } from '@/features/requests/components/mine/MyRequestsView';

export const metadata: Metadata = {
  title: 'My Requests | DGI DMS',
  description:
    'Document Tracking & Workflow System — Department of Government Information, Sri Lanka. Track the status and approvals of your submitted requests.',
};

export default function MyRequestsPage() {
  return <MyRequestsView />;
}
