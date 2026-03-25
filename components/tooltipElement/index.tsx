import type { ComponentProps, ReactNode } from 'react';

import { Tooltip, TooltipContent, TooltipTrigger } from '../ui';

interface TooltipElementProps {
  tooltipContent: ReactNode;
}

type TooltipElementContentProps = TooltipElementProps &
  ComponentProps<typeof TooltipContent>;

export const TooltipElement = ({
  children,
  tooltipContent,
  ...props
}: TooltipElementContentProps) => {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>

      <TooltipContent {...props}>{tooltipContent}</TooltipContent>
    </Tooltip>
  );
};
