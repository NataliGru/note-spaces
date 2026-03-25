'use client';

import { SidebarHeader, SidebarTrigger, useSidebar } from '@/components/ui';
import { cn } from '@/lib';

import { MenuItem } from '../menuItem';

interface AppSidebarHeaderProps {
  currentWorkspace?: string;
}

export const AppSidebarHeader = ({
  currentWorkspace = '',
}: AppSidebarHeaderProps) => {
  const { state } = useSidebar();

  const isCollapsed = state === 'collapsed';

  return (
    <SidebarHeader className='flex flex-row items-center justify-between border-[0.5px]'>
      <MenuItem
        text={currentWorkspace}
        className={cn(
          isCollapsed ? 'w-0' : 'w-full',
          'transition-width duration-300',
        )}
      />

      <SidebarTrigger className='hidden self-end md:flex' />
    </SidebarHeader>
  );
};
