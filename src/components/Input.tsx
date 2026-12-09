import {
  Input as AriaInput,
  type InputProps as AriaInputProps,
} from 'react-aria-components';
import { cn } from '../utils';

export type InputProps = AriaInputProps & {
  fullWidth?: boolean;
};

export function Input({ className, fullWidth = true, ...props }: InputProps) {
  return (
    <AriaInput
      className={(renderProps) =>
        cn(
          'h-11 rounded border border-white/15 bg-background/85 px-3 text-base text-foreground shadow-sm transition-colors sm:text-sm',
          'placeholder:text-muted/80 hover:border-white/25 focus:border-accent focus:outline-none focus:ring-2 focus:ring-ring/45',
          'disabled:cursor-not-allowed disabled:opacity-45',
          fullWidth && 'w-full',
          typeof className === 'function' ? className(renderProps) : className,
        )
      }
      {...props}
    />
  );
}
