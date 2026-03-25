import { ReactNode } from 'react';

import { SidebarTrigger } from '@/components/ui';
import { AppProviders } from '@/providers';

import { AppSidebar } from '../appSidebar';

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
