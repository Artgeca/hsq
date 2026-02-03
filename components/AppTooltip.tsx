import type { ReactNode } from 'react';
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip';
import { cn } from '@/lib/utils';

interface Props {
  children: ReactNode;
  title1: string;
  title2?: string;
  side?: 'top' | 'left' | 'right' | 'bottom';
}

const AppTooltip = ({ children, title1, title2, side = 'top' }: Props) => {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent
        side={side}
        className={cn(
          side === 'top' && 'mb-2',
          side === 'bottom' && 'mt-2',
          `[&_svg]:hidden! border border-stone-200 bg-neutral-50 font-semibold text-black`,
        )}
      >
        <div className='flex flex-col items-center justify-center gap-1 p-1'>
          <span>{title1}</span>
          {title2 && <span>{title2}</span>}
        </div>
      </TooltipContent>
    </Tooltip>
  );
};

export default AppTooltip;
