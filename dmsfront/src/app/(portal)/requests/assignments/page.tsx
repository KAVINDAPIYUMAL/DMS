import type { Metadata } from 'next';
import { MyAssignmentsView } from '@/features/requests/components/assignments/MyAssignmentsView';

export const metadata: Metadata = {
  title: 'My Assignments | DGI DMS',
  description:
    'Document Tracking & Workflow System — Department of Government Information, Sri Lanka. Task and assignment management portal.',
};

export default function MyAssignmentsPage() {
  return <MyAssignmentsView />;
}
