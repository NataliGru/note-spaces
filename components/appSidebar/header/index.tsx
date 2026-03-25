'use client';

import {
  buttonVariants,
  SidebarHeader,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui';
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
    <SidebarHeader
      className={cn(
        isCollapsed ? 'px-0' : 'px-2',
        'flex flex-row items-center border-[0.5px]',
      )}
    >
      <MenuItem
        text={currentWorkspace}
        className={cn(
          isCollapsed ? 'w-0' : 'w-full',
          'transition-width duration-300',
        )}
      />

      <SidebarTrigger
        className={cn(
          buttonVariants({ variant: 'outline' }),
          'hidden w-8 md:flex',
        )}
      />
    </SidebarHeader>
  );
};
