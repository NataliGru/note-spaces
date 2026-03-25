import { JSX } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

import { ClampTextWithTooltip } from '@/components/clampTextWithTooltip';
import {
  buttonVariants,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
} from '@/components/ui';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { cn } from '@/lib';

interface CollapsibleMenuItemProps {
  title: string;
  link: string;
  isActive: boolean;
  icon?: JSX.Element;
  items?: CollapsibleMenuItemProps[];
}

export const CollapsibleMenuItem = ({
  title,
  isActive,
  icon,
  items,
}: CollapsibleMenuItemProps) => {
  return (
    <Collapsible
      asChild
      defaultOpen={isActive}
      className={cn('group/collapsible')}
    >
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton
            tooltip={title}
            className={cn(
              buttonVariants({
                variant: isActive ? 'outlineActive' : 'outline',
              }),
            )}
          >
            {icon && icon}
            <span>{title}</span>
            <ChevronRight className='ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90' />
          </SidebarMenuButton>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenuSub>
            {items?.map((subItem) => (
              <SidebarMenuButton
                asChild
                key={subItem.link}
                tooltip={subItem.title}
                className={cn(
                  buttonVariants({
                    variant: subItem.isActive ? 'outlineActive' : 'default',
                  }),
                  'flex flex-row items-center justify-start',
                )}
              >
                <Link href={subItem.link}>
                  {subItem?.icon && subItem.icon}

                  <ClampTextWithTooltip
                    text={subItem.title}
                    allowHardWrap
                    tooltipClassName='max-w-[200px] break-all'
                  />
                </Link>
              </SidebarMenuButton>
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  );
};
