import { Sidebar } from '@/components/ui';

import { AppSidebarFooter } from './footer';
import { AppSidebarHeader } from './header';
import { AppSidebarMenu } from './mainMenu';

export const AppSidebar = () => {
  return (
    <Sidebar
      collapsible='icon'
      className='flex h-full flex-col justify-between gap-2'
    >
      {/* TODO: add fetched data */}
      <AppSidebarHeader currentWorkspace='New Space' />

      <AppSidebarMenu />

      <AppSidebarFooter />
    </Sidebar>
  );
};
