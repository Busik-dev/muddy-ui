import {
  ProgressBar as AriaProgressBar,
  type ProgressBarProps as AriaProgressBarProps,
  Label,
} from 'react-aria-components';
import { cn } from '../utils';

export type ProgressTone = 'pink' | 'cyan' | 'violet' | 'gold';

export type ProgressBarProps = Omit<AriaProgressBarProps, 'children'> & {
  label?: string;
  showValueLabel?: boolean;
  tone?: ProgressTone;
};

const trackToneClassNames: Record<ProgressTone, string> = {
  cyan: 'bg-[#194c54]',
  gold: 'bg-[#4f4421]',
  pink: 'bg-[#5c3645]',
  violet: 'bg-[#362666]',
};

const fillToneClassNames: Record<ProgressTone, string> = {
  cyan: 'bg-mint shadow-[0_0_12px_rgba(124,255,220,0.45)]',
  gold: 'bg-gold shadow-[0_0_12px_rgba(255,238,161,0.4)]',
  pink: 'bg-accent shadow-[0_0_12px_rgba(254,116,167,0.5)]',
  violet: 'bg-violet shadow-[0_0_12px_rgba(128,104,195,0.5)]',
};

export function ProgressBar({
  className,
  label,
  showValueLabel = true,
  tone = 'pink',
  ...props
}: ProgressBarProps) {
  return (
    <AriaProgressBar
      {...props}
      className={(state) =>
        cn(
          'flex w-full flex-col gap-1.5',
          typeof className === 'function' ? className(state) : className,
        )
      }
    >
      {({ percentage, valueText }) => (
        <>
          {label || showValueLabel ? (
            <div className="flex items-baseline justify-between gap-2">
              {label ? (
                <Label className="font-display text-sm font-bold uppercase tracking-[0.05em] text-foreground">
                  {label}
                </Label>
              ) : (
                <span />
              )}
              {showValueLabel ? (
                <span className="font-display text-sm font-bold tabular-nums text-muted">
                  {valueText}
                </span>
              ) : null}
            </div>
          ) : null}
          <div
            className={cn(
              'h-2.5 w-full overflow-hidden border border-black/80',
              trackToneClassNames[tone],
            )}
          >
            <div
              className={cn(
                'h-full transition-[width] duration-300',
                fillToneClassNames[tone],
              )}
              style={{
                width: `${Math.min(100, Math.max(0, percentage ?? 0))}%`,
              }}
            />
          </div>
        </>
      )}
    </AriaProgressBar>
  );
}
