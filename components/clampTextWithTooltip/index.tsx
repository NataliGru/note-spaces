'use client';

import type { ComponentProps, ReactNode } from 'react';

import { useIsMobile } from '@/hooks';

import { TextClamp } from '../clampText';
import { TooltipElement } from '../tooltipElement';
import { TooltipContent } from '../ui';

import { useLineClampDetection } from './useLineClampDetection';

interface ClampTextWithTooltipProps {
  text: string;
  textClassName?: string;
  tooltipClassName?: string;
  lines?: 1 | 2 | 3;
  tooltipContent?: ReactNode;
  allowHardWrap?: boolean;
}

type ClampTextWithTooltipContentProps = ClampTextWithTooltipProps &
  Omit<ComponentProps<typeof TooltipContent>, 'children'>;

export const ClampTextWithTooltip = ({
  text,
  textClassName = '',
  lines = 1,
  tooltipContent,
  allowHardWrap,
  tooltipClassName,
  ...props
}: ClampTextWithTooltipContentProps) => {
  const { isTitleLineClamped, titleRef } = useLineClampDetection();

  const isMobile = useIsMobile();

  const shouldShowTooltip = !isMobile && isTitleLineClamped;

  const textElement = (
    <span className='block'>
      <TextClamp
        ref={titleRef}
        text={text}
        lines={lines}
        allowHardWrap={allowHardWrap}
        textClassName={textClassName}
      />
    </span>
  );

  if (!shouldShowTooltip) {
    return textElement;
  }

  return (
    <TooltipElement
      {...props}
      tooltipContent={tooltipContent ?? text}
      className={tooltipClassName}
    >
      {textElement}
    </TooltipElement>
  );
};
