import { forwardRef } from 'react';

import { linesClasses } from '@/constants';
import { cn } from '@/lib';

interface TextClampProps {
  text: string;
  textClassName?: string;
  lines?: 1 | 2 | 3;
  allowHardWrap?: boolean;
}

export const TextClamp = forwardRef<HTMLParagraphElement, TextClampProps>(
  ({ text, textClassName, lines = 1, allowHardWrap }, ref) => {
    return (
      <p
        ref={ref}
        className={cn(
          'whitespace-pre-wrap',
          allowHardWrap && 'wrap-anywhere [word-break:break-word]',
          linesClasses[lines],
          textClassName,
        )}
      >
        {text}
      </p>
    );
  },
);

TextClamp.displayName = 'TextClamp';
