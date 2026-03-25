import { ComponentProps, ReactNode } from 'react';

import { ClampTextWithTooltip } from '@/components/clampTextWithTooltip';
import { SidebarMenuItem } from '@/components/ui';
import { cn } from '@/lib';

interface MenuItemProps extends ComponentProps<typeof SidebarMenuItem> {
  text: string;
  icon?: ReactNode;
}

export const MenuItem = ({ text, icon, ...props }: MenuItemProps) => {
  return (
    <SidebarMenuItem
      {...props}
      className={cn(
        props.className,
        icon && 'flex flex-row items-center gap-2',
      )}
    >
      {icon && icon}
      <ClampTextWithTooltip text={text} />
    </SidebarMenuItem>
  );
};
