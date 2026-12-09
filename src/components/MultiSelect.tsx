import { Check, ChevronDown, X } from 'lucide-react';
import { useState } from 'react';
import {
  Button,
  ComboBox,
  ComboBoxValue,
  Group,
  Input,
  Label,
  ListBox,
  ListBoxItem,
  Popover,
  Tag,
  TagGroup,
  TagList,
  Text,
} from 'react-aria-components';

export type MultiSelectOption = { id: string; label: string };

export type MultiSelectProps = {
  label: string;
  value: string[];
  onChange: (value: string[]) => void;
  items?: MultiSelectOption[];
  allowsCustomValue?: boolean;
  isDisabled?: boolean;
  placeholder?: string;
  description?: string;
};

export function MultiSelect({
  label,
  value,
  onChange,
  items = [],
  allowsCustomValue = false,
  isDisabled = false,
  placeholder = 'Search and select…',
  description,
}: MultiSelectProps) {
  const [search, setSearch] = useState('');
  const options = new Map(items.map((item) => [item.id, item]));
  for (const id of value) {
    if (!options.has(id)) options.set(id, { id, label: id });
  }
  const candidate = search.trim();
  const searchLower = search.toLocaleLowerCase();
  const filtered = [...options.values()].filter((item) =>
    item.label.toLocaleLowerCase().includes(searchLower),
  );
  if (allowsCustomValue && candidate && !options.has(candidate)) {
    filtered.push({ id: candidate, label: `Add “${candidate}”` });
  }

  return (
    <ComboBox
      selectionMode="multiple"
      value={value}
      onChange={(keys) => {
        onChange(keys.map(String));
        setSearch('');
      }}
      inputValue={search}
      onInputChange={setSearch}
      items={filtered}
      isDisabled={isDisabled}
      menuTrigger="focus"
      allowsEmptyCollection
      className="grid min-w-0 gap-1.5"
    >
      <Label className="font-display text-sm font-bold uppercase tracking-[0.05em] text-muted">
        {label}
      </Label>
      <Group className="flex min-h-11 flex-wrap items-center gap-2 rounded border border-white/15 bg-background/85 p-2 transition-colors hover:border-white/25 focus-within:border-accent focus-within:ring-2 focus-within:ring-ring/45 data-[disabled]:opacity-45">
        <ComboBoxValue className="empty:hidden">
          {() =>
            value.length > 0 ? (
              <TagGroup
                aria-label={`Selected ${label.toLowerCase()}`}
                onRemove={
                  isDisabled
                    ? undefined
                    : (keys) => onChange(value.filter((id) => !keys.has(id)))
                }
              >
                <TagList className="flex flex-wrap gap-1.5">
                  {value.map((id) => {
                    const tagLabel = options.get(id)?.label ?? id;
                    return (
                      <Tag
                        key={id}
                        id={id}
                        textValue={tagLabel}
                        isDisabled={isDisabled}
                        className="flex max-w-full items-center gap-1 rounded-xs border border-accent/30 bg-accent/12 pl-2 text-sm text-foreground outline-none data-[focus-visible]:ring-2 data-[focus-visible]:ring-ring"
                      >
                        <span className="break-words">{tagLabel}</span>
                        <Button
                          slot="remove"
                          className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-xs text-muted outline-none hover:text-accent focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          <X aria-hidden size={14} />
                        </Button>
                      </Tag>
                    );
                  })}
                </TagList>
              </TagGroup>
            ) : null
          }
        </ComboBoxValue>
        <Input
          placeholder={placeholder}
          onKeyDown={(event) => {
            if (
              event.key === 'Enter' &&
              allowsCustomValue &&
              candidate &&
              !event.nativeEvent.isComposing &&
              !event.currentTarget.getAttribute('aria-activedescendant')
            ) {
              event.preventDefault();
              if (!value.includes(candidate)) onChange([...value, candidate]);
              setSearch('');
            }
          }}
          className="min-w-24 flex-1 bg-transparent px-1 py-1 text-sm text-foreground outline-none placeholder:text-muted/80"
        />
        <Button
          aria-label={`Show ${label.toLowerCase()} options`}
          className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-xs text-muted outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ChevronDown aria-hidden size={16} />
        </Button>
      </Group>
      {description ? (
        <Text slot="description" className="text-xs text-muted">
          {description}
        </Text>
      ) : null}
      <Popover className="muddy-glass-panel w-(--trigger-width) rounded border border-white/15 p-1 text-foreground shadow-xl">
        <ListBox
          className="max-h-64 overflow-auto outline-none"
          renderEmptyState={() => (
            <p className="px-3 py-2 text-sm text-muted">
              {allowsCustomValue
                ? 'Type to add a value.'
                : 'No matching options.'}
            </p>
          )}
        >
          {(item: MultiSelectOption) => (
            <ListBoxItem
              id={item.id}
              textValue={item.label}
              className="flex min-h-10 cursor-pointer items-center justify-between gap-3 rounded-xs px-3 py-2 text-sm outline-none data-[focused]:bg-white/10 data-[selected]:font-medium data-[selected]:text-accent"
            >
              {({ isSelected }) => (
                <>
                  <span className="break-words">{item.label}</span>
                  {isSelected ? (
                    <Check aria-hidden size={16} className="shrink-0" />
                  ) : null}
                </>
              )}
            </ListBoxItem>
          )}
        </ListBox>
      </Popover>
    </ComboBox>
  );
}
