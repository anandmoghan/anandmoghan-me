import type { Metadata } from 'next';
import { AccountView } from '@/components/account/AccountView';

export const metadata: Metadata = {
  title: 'Account',
  robots: { index: false, follow: false },
};

// Open to anonymous sessions too: guests see the upgrade options here.
export default function AccountPage() {
  return <AccountView />;
}
