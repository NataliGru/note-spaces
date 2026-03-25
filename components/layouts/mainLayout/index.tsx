import { ReactNode } from 'react';

import { AppSidebar } from '@/components/appSidebar';
import { SidebarTrigger } from '@/components/ui';
import { AppProviders } from '@/providers';

interface MainLayoutProps {
  children: ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <AppProviders>
      <div className='flex min-h-screen w-full'>
        <AppSidebar />

        <main className='flex min-w-0 flex-1 flex-col'>
          <SidebarTrigger className='md:hidden' />

          <div className='flex-1 p-4'>{children}</div>
        </main>
      </div>
    </AppProviders>
  );
};
