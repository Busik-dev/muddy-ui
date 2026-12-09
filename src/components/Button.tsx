import {
  Button as AriaButton,
  type ButtonProps as AriaButtonProps,
  Tooltip,
  TooltipTrigger,
} from 'react-aria-components';
import { cn } from '../utils';

export type ButtonVariant = 'danger' | 'ghost' | 'primary' | 'secondary';
export type ButtonSize = 'sm' | 'md';

export type ButtonProps = AriaButtonProps & {
  fullWidth?: boolean;
  iconOnly?: boolean;
  size?: ButtonSize;
  title?: string;
  variant?: ButtonVariant;
};

export const buttonVariantClassNames: Record<ButtonVariant, string> = {
  danger:
    'border-danger/40 bg-danger text-accent-foreground hover:bg-danger/90 shadow-[0_0_20px_-8px_rgba(255,92,138,0.65)]',
  ghost: 'border-transparent bg-transparent text-foreground hover:bg-white/10',
  primary:
    'border-accent/40 bg-accent text-accent-foreground hover:bg-accent-hover shadow-[0_0_22px_-8px_rgba(254,116,167,0.7)]',
  secondary:
    'border-white/15 bg-surface-elevated/90 text-foreground hover:border-white/30 hover:bg-white/12',
};

export function Button({
  className,
  fullWidth,
  iconOnly,
  size = 'md',
  title,
  variant = 'primary',
  ...props
}: ButtonProps) {
  const button = (
    <AriaButton
      className={(renderProps) =>
        cn(
          'inline-flex cursor-pointer items-center justify-center gap-2 rounded border font-display font-bold uppercase tracking-[0.06em] transition-all [&>svg]:shrink-0',
          size === 'sm'
            ? iconOnly
              ? 'min-h-9 min-w-9 px-0 text-sm'
              : 'min-h-9 px-3 py-1.5 text-sm'
            : iconOnly
              ? 'min-h-11 min-w-11 px-0 text-base'
              : 'min-h-11 px-4 py-2 text-base',
          'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          'disabled:cursor-not-allowed disabled:opacity-45',
          buttonVariantClassNames[variant],
          fullWidth && 'w-full',
          typeof className === 'function' ? className(renderProps) : className,
        )
      }
      {...props}
    />
  );

  return title ? (
    <TooltipTrigger delay={350}>
      {button}
      <Tooltip className="muddy-glass-panel rounded border border-white/12 px-2.5 py-1.5 text-xs text-foreground shadow-lg">
        {title}
      </Tooltip>
    </TooltipTrigger>
  ) : (
    button
  );
}
