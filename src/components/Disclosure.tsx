import { ChevronDown } from 'lucide-react';
import type { ReactNode } from 'react';
import {
  Disclosure as AriaDisclosure,
  Button,
  DisclosurePanel,
  Heading,
} from 'react-aria-components';
import { cn } from '../utils';

export type DisclosureProps = {
  title: ReactNode;
  children: ReactNode;
  className?: string;
  defaultExpanded?: boolean;
  isExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
};

export function Disclosure({
  title,
  children,
  className,
  ...props
}: DisclosureProps) {
  return (
    <AriaDisclosure className={cn('group min-w-0', className)} {...props}>
      <Heading>
        <Button
          slot="trigger"
          className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 rounded border-b border-white/10 py-2 text-left font-display text-base font-bold uppercase tracking-[0.04em] text-foreground outline-none transition-colors hover:text-accent focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="min-w-0 flex-1">{title}</span>
          <ChevronDown
            aria-hidden
            size={16}
            className="shrink-0 text-muted transition-transform group-data-[expanded]:rotate-180 group-data-[expanded]:text-accent"
          />
        </Button>
      </Heading>
      <DisclosurePanel className="min-w-0 pt-3">{children}</DisclosurePanel>
    </AriaDisclosure>
  );
}
