'use client';

import Link from 'next/link';

import { ClampTextWithTooltip } from '@/components/clampTextWithTooltip';
import { SidebarContent, SidebarMenuButton } from '@/components/ui';
import { APP_SIDEBAR_LINKS } from '@/constants';

export const AppSidebarMenu = () => {
  return (
    <SidebarContent className='gap-2 overflow-x-hidden overflow-y-auto'>
      {APP_SIDEBAR_LINKS.map((item) => (
        <SidebarMenuButton asChild key={item.link} tooltip={item.title}>
          <Link href={item.link}>
            {item.icon && item.icon}

            <ClampTextWithTooltip
              text={item.title}
              allowHardWrap
              tooltipClassName='max-w-[200px] break-all'
            />
          </Link>
        </SidebarMenuButton>
      ))}
    </SidebarContent>
  );
};
