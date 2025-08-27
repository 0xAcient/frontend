'use client';

import { EmployeeProvider } from '@/contexts/EmployeeContext';
import { Toaster } from '@/components/ui/sonner';

export default function EmployeeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <EmployeeProvider>
      {children}
      <Toaster />
    </EmployeeProvider>
  );
}
