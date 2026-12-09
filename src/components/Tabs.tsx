import type { ReactNode } from 'react';
import {
  Tabs as AriaTabs,
  Tab,
  TabList,
  TabPanel,
} from 'react-aria-components';
import { cn } from '../utils';

export type TabItem = {
  id: string;
  label: string;
  content: ReactNode;
};

export type TabsProps = {
  items: TabItem[];
  label: string;
  onSelectionChange?: (id: string) => void;
  selectedKey?: string;
  className?: string;
};

export function Tabs({
  items,
  label,
  onSelectionChange,
  selectedKey,
  className,
}: TabsProps) {
  return (
    <AriaTabs
      className={cn('min-w-0', className)}
      defaultSelectedKey={selectedKey === undefined ? items[0]?.id : undefined}
      selectedKey={selectedKey}
      onSelectionChange={(key) => onSelectionChange?.(String(key))}
    >
      <TabList
        aria-label={label}
        className="flex gap-7 overflow-x-auto border-b border-white/12"
      >
        {items.map((item) => (
          <Tab
            key={item.id}
            id={item.id}
            className="group relative shrink-0 cursor-pointer py-3 font-display text-lg font-bold uppercase tracking-[0.06em] text-foreground/80 outline-none transition-colors hover:text-foreground data-[selected]:text-accent data-[focus-visible]:ring-2 data-[focus-visible]:ring-ring"
          >
            <span>{item.label}</span>
            <span
              aria-hidden
              className="muddy-tab-indicator pointer-events-none absolute inset-x-0 -bottom-px h-0.5 opacity-0 transition-opacity group-data-[selected]:opacity-100"
            />
          </Tab>
        ))}
      </TabList>
      {items.map((item) => (
        <TabPanel
          key={item.id}
          id={item.id}
          shouldForceMount
          className="pt-6 outline-none data-[inert]:hidden"
        >
          {item.content}
        </TabPanel>
      ))}
    </AriaTabs>
  );
}

/** Drop-in alias for apps migrating from WorkspaceTabs */
export type WorkspaceTab = TabItem;
export const WorkspaceTabs = Tabs;
