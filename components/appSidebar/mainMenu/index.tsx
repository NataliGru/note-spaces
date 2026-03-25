'use client';

import Link from 'next/link';

import { ClampTextWithTooltip } from '@/components/clampTextWithTooltip';
import {
  buttonVariants,
  SidebarContent,
  SidebarMenuButton,
} from '@/components/ui';
import { APP_SIDEBAR_LINKS } from '@/constants';
import { cn } from '@/lib';

export const AppSidebarMenu = () => {
  return (
    <SidebarContent className='gap-2 overflow-x-hidden overflow-y-auto p-2'>
      {APP_SIDEBAR_LINKS.map((item) => (
        <SidebarMenuButton
          asChild
          key={item.link}
          tooltip={item.title}
          className={cn(
            buttonVariants({ variant: 'outline' }),
            'justify-start',
          )}
        >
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
