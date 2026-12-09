import { Text, type TextProps } from 'react-aria-components';
import { cn } from '../utils';

export type ChipColor =
  | 'default'
  | 'accent'
  | 'info'
  | 'success'
  | 'warning'
  | 'danger';

export type ChipProps = TextProps & {
  color?: ChipColor;
};

const colorClassNames: Record<ChipColor, string> = {
  accent: 'border-accent/35 bg-accent/15 text-accent',
  danger: 'border-danger/35 bg-danger/15 text-danger',
  default: 'border-white/15 bg-surface-elevated text-foreground',
  info: 'border-cyan/35 bg-cyan/12 text-cyan',
  success: 'border-success/35 bg-success/12 text-success',
  warning: 'border-warning/35 bg-warning/12 text-warning',
};

function ChipRoot({ className, color = 'default', ...props }: ChipProps) {
  return (
    <Text
      className={cn(
        'inline-flex min-h-6 w-fit items-center rounded-xs border px-2.5 py-0.5 font-display text-xs font-bold uppercase tracking-[0.08em]',
        colorClassNames[color],
        className,
      )}
      elementType="span"
      {...props}
    />
  );
}

function ChipLabel({ className, ...props }: TextProps) {
  return (
    <Text
      className={cn('leading-5', className)}
      elementType="span"
      {...props}
    />
  );
}

export const Chip = Object.assign(ChipRoot, {
  Label: ChipLabel,
});
