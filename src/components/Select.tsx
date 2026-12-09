import { ChevronDown } from 'lucide-react';
import {
  Select as AriaSelect,
  type SelectProps as AriaSelectProps,
  Button,
  Label,
  ListBox,
  ListBoxItem,
  Popover,
  SelectValue,
  Text,
} from 'react-aria-components';
import { cn } from '../utils';

export type SelectItem = {
  id: number | string;
  label: string;
};

export type SelectProps = Omit<AriaSelectProps<SelectItem>, 'children'> & {
  description?: string;
  fullWidth?: boolean;
  items: SelectItem[];
  triggerClassName?: string;
  label?: string;
};

export function Select({
  className,
  description,
  fullWidth = true,
  items,
  triggerClassName,
  label,
  ...props
}: SelectProps) {
  return (
    <AriaSelect
      className={(renderProps) =>
        cn(
          'inline-flex flex-col gap-1.5',
          fullWidth && 'w-full',
          typeof className === 'function' ? className(renderProps) : className,
        )
      }
      {...props}
    >
      {label ? (
        <Label className="font-display text-sm font-bold uppercase tracking-[0.05em] text-muted">
          {label}
        </Label>
      ) : null}
      <Button
        className={cn(
          'flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded border border-white/15 bg-background/85 px-3 py-2 text-left text-sm text-foreground shadow-sm transition-colors',
          'hover:border-white/25 focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/45',
          'disabled:cursor-not-allowed disabled:opacity-45',
          fullWidth && 'w-full',
          triggerClassName,
        )}
      >
        <SelectValue className="truncate" />
        <ChevronDown aria-hidden className="shrink-0 text-muted" size={16} />
      </Button>
      {description ? (
        <Text slot="description" className="text-xs leading-5 text-muted">
          {description}
        </Text>
      ) : null}
      <Popover className="muddy-glass-panel min-w-(--trigger-width) rounded border border-white/15 p-1 text-foreground shadow-xl">
        <ListBox className="max-h-72 overflow-auto outline-none">
          {items.map((item) => (
            <ListBoxItem
              className={({ isFocused, isSelected }) =>
                cn(
                  'flex cursor-pointer items-center rounded-xs px-3 py-2 text-sm outline-none transition-colors',
                  isFocused && !isSelected && 'bg-white/10',
                  isSelected && 'muddy-active-row font-semibold',
                )
              }
              id={item.id}
              key={item.id}
              textValue={item.label}
            >
              {item.label}
            </ListBoxItem>
          ))}
        </ListBox>
      </Popover>
    </AriaSelect>
  );
}
