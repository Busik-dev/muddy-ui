import {
  Switch as AriaSwitch,
  type SwitchProps as AriaSwitchProps,
} from 'react-aria-components';
import { cn } from '../utils';

export type SwitchProps = AriaSwitchProps;

export function Switch({ children, className, ...props }: SwitchProps) {
  return (
    <AriaSwitch
      {...props}
      className={(state) =>
        cn(
          'group inline-flex min-h-10 cursor-pointer items-center gap-3 text-sm text-foreground outline-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-45',
          typeof className === 'function' ? className(state) : className,
        )
      }
    >
      {(state) => (
        <>
          <span className="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border border-white/20 bg-surface-elevated p-0.5 transition-colors group-data-[selected]:border-accent/60 group-data-[selected]:bg-accent/25 group-data-[focus-visible]:ring-2 group-data-[focus-visible]:ring-ring">
            <span className="size-4.5 rounded-full bg-muted transition-all group-data-[selected]:translate-x-5 group-data-[selected]:bg-accent group-data-[selected]:shadow-[0_0_12px_rgba(254,116,167,0.8)]" />
          </span>
          {typeof children === 'function' ? children(state) : children}
        </>
      )}
    </AriaSwitch>
  );
}
