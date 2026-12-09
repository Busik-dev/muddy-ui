import {
  Group,
  type GroupProps,
  Heading,
  type HeadingProps,
  Text,
  type TextProps,
} from 'react-aria-components';
import { cn } from '../utils';

export type CardGlow = 'none' | 'pink' | 'cyan';

export type CardProps = GroupProps & {
  glow?: CardGlow;
};

const glowClassNames: Record<CardGlow, string> = {
  cyan: 'muddy-glow-cyan border-mint/30',
  none: 'border-white/12',
  pink: 'muddy-glow-pink border-accent/35',
};

function CardRoot({ className, glow = 'none', ...props }: CardProps) {
  return (
    <Group
      className={groupClassName(
        cn(
          'overflow-hidden rounded border bg-surface/95 text-foreground shadow-sm transition-shadow',
          glowClassNames[glow],
        ),
        className,
      )}
      {...props}
    />
  );
}

function CardHeader({
  className,
  elevated = false,
  ...props
}: GroupProps & { elevated?: boolean }) {
  return (
    <Group
      className={groupClassName(
        cn(
          'flex flex-col gap-1.5 p-5 sm:p-6',
          elevated && 'muddy-card-header border-b border-white/10',
        ),
        className,
      )}
      {...props}
    />
  );
}

function CardTitle({ className, level = 2, ...props }: HeadingProps) {
  return (
    <Heading
      className={cn(
        'font-display text-xl font-bold uppercase tracking-[0.04em] leading-tight text-foreground',
        className,
      )}
      level={level}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }: TextProps) {
  return (
    <Text
      className={cn('text-sm text-muted', className)}
      elementType="p"
      {...props}
    />
  );
}

function CardContent({ className, ...props }: GroupProps) {
  return (
    <Group
      className={groupClassName('p-5 pt-0 sm:p-6 sm:pt-0', className)}
      {...props}
    />
  );
}

function CardFooter({ className, ...props }: GroupProps) {
  return (
    <Group
      className={groupClassName(
        'flex items-center gap-3 p-5 pt-0 sm:p-6 sm:pt-0',
        className,
      )}
      {...props}
    />
  );
}

function groupClassName(base: string, className: GroupProps['className']) {
  return (
    renderProps: Parameters<
      Exclude<NonNullable<GroupProps['className']>, string>
    >[0],
  ) =>
    cn(
      base,
      typeof className === 'function' ? className(renderProps) : className,
    );
}

export const Card = Object.assign(CardRoot, {
  Content: CardContent,
  Description: CardDescription,
  Footer: CardFooter,
  Header: CardHeader,
  Title: CardTitle,
});
