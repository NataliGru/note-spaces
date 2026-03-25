'use client';

import dynamic from 'next/dynamic';

import { SidebarFooter } from '@/components/ui';

const ThemeToggle = dynamic(() => import('../../../components/themeToggle'), {
  ssr: false,
});

export const AppSidebarFooter = () => {
  return (
    <SidebarFooter>
      <ThemeToggle />
    </SidebarFooter>
  );
};
