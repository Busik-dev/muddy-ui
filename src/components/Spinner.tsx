import { cn } from '../utils';

export type SpinnerSize = 'sm' | 'md' | 'lg';

export type SpinnerProps = {
  className?: string;
  label?: string;
  size?: SpinnerSize;
};

const sizeClassNames: Record<SpinnerSize, string> = {
  lg: 'size-7 border-[3px]',
  md: 'size-5 border-2',
  sm: 'size-4 border-2',
};

export function Spinner({
  className,
  label = 'Loading',
  size = 'md',
}: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={cn(
        'inline-block animate-spin rounded-full border-white/20 border-t-accent',
        sizeClassNames[size],
        className,
      )}
    />
  );
}
