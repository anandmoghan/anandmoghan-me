import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Spinner } from '@anandmoghan/global-design/react';
import { LoginForm } from '@/components/account/LoginForm';

export const metadata: Metadata = {
  title: 'Sign in',
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <Suspense fallback={<Spinner text="Loading" />}>
      <LoginForm />
    </Suspense>
  );
}
