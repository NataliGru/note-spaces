'use client';

import { SidebarContent } from '@/components/ui';
import { generateAppSidebarLinks } from '@/constants';
import { useActiveSidebarItems } from '@/hooks/useDetectActiveLink';

import { MainMenuItem } from '../mainMenuItem';

export const AppSidebarMenu = () => {
  const sidebarItems = useActiveSidebarItems(generateAppSidebarLinks('1'));

  return (
    <SidebarContent className='gap-2 overflow-x-hidden overflow-y-auto p-2'>
      {sidebarItems.map((item) => (
        <MainMenuItem
          key={item.link}
          title={item.title}
          link={item.link}
          icon={item?.icon}
          isActive={item.isActive}
        />
      ))}
    </SidebarContent>
  );
};
