import { JSX } from 'react';
import Link from 'next/link';

import { ClampTextWithTooltip } from '@/components/clampTextWithTooltip';
import { buttonVariants, SidebarMenuButton } from '@/components/ui';
import { cn } from '@/lib';

interface MainMenuItemProps {
  title: string;
  link: string;
  isActive: boolean;
  icon?: JSX.Element;
}

export const MainMenuItem = ({
  title,
  link,
  isActive,
  icon,
}: MainMenuItemProps) => {
  return (
    <SidebarMenuButton
      asChild
      key={link}
      tooltip={title}
      className={cn(
        buttonVariants({ variant: isActive ? 'outlineActive' : 'outline' }),
        'flex flex-row items-center justify-start',
      )}
    >
      <Link href={link}>
        {icon && icon}

        <ClampTextWithTooltip
          text={title}
          allowHardWrap
          tooltipClassName='max-w-[200px] break-all'
        />
      </Link>
    </SidebarMenuButton>
  );
};
