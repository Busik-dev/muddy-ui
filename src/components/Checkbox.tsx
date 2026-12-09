import { Check } from 'lucide-react';
import {
  Checkbox as AriaCheckbox,
  type CheckboxProps as AriaCheckboxProps,
} from 'react-aria-components';
import { cn } from '../utils';

export type CheckboxProps = AriaCheckboxProps;

export function Checkbox({ children, className, ...props }: CheckboxProps) {
  return (
    <AriaCheckbox
      {...props}
      className={(state) =>
        cn(
          'group flex min-h-11 cursor-pointer items-center gap-3 text-sm text-foreground outline-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-45',
          typeof className === 'function' ? className(state) : className,
        )
      }
    >
      {(state) => (
        <>
          <span className="grid size-5 shrink-0 place-items-center rounded-xs border border-white/25 bg-background/80 transition-colors group-data-[selected]:border-accent group-data-[selected]:bg-accent group-data-[focus-visible]:ring-2 group-data-[focus-visible]:ring-ring">
            <Check
              aria-hidden
              size={14}
              strokeWidth={2.75}
              className="text-accent-foreground opacity-0 transition-opacity group-data-[selected]:opacity-100"
            />
          </span>
          {typeof children === 'function' ? children(state) : children}
        </>
      )}
    </AriaCheckbox>
  );
}
