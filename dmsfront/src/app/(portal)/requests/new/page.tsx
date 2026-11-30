import type { Metadata } from 'next';
import SubmitRequestForm from '@/features/requests/components/submit/SubmitRequestForm';
import { SubmitRequestHeader } from '@/features/requests/components/submit/SubmitRequestHeader';

export const metadata: Metadata = {
  title: 'Submit New Request | DGI DMS',
  description:
    'Submit a new document management request to DGI DMS — powered by Sri Lanka Telecom.',
};

export default function SubmitRequestPage() {
  return (
    <div className="space-y-6">
      <SubmitRequestHeader />
      <div>
        <SubmitRequestForm />
      </div>
    </div>
  );
}
