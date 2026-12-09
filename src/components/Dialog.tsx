import { X } from 'lucide-react';
import type { ReactNode } from 'react';
import {
  Dialog as AriaDialog,
  Heading,
  Modal,
  ModalOverlay,
} from 'react-aria-components';
import { cn } from '../utils';
import { Button } from './Button';

export type DialogProps = {
  title: string;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
  isDismissable?: boolean;
  size?: 'md' | 'lg' | 'xl';
};

export function Dialog({
  title,
  isOpen,
  onOpenChange,
  children,
  isDismissable = true,
  size = 'md',
}: DialogProps) {
  return (
    <ModalOverlay
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      isDismissable={isDismissable}
      isKeyboardDismissDisabled={!isDismissable}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080610]/70 p-4 backdrop-blur-sm"
    >
      <Modal
        className={cn(
          'max-h-[90dvh] w-full overflow-y-auto rounded border border-white/15 bg-surface text-foreground shadow-2xl',
          size === 'xl'
            ? 'max-w-5xl'
            : size === 'lg'
              ? 'max-w-3xl'
              : 'max-w-xl',
        )}
      >
        <AriaDialog className="outline-none">
          <div className="muddy-card-header flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
            <Heading
              slot="title"
              className="font-display text-2xl font-bold uppercase tracking-[0.04em] text-gold"
            >
              {title}
            </Heading>
            <Button
              aria-label="Close dialog"
              iconOnly
              size="sm"
              variant="ghost"
              className="shrink-0"
              isDisabled={!isDismissable}
              onPress={() => onOpenChange(false)}
            >
              <X aria-hidden size={17} />
            </Button>
          </div>
          <div className="p-5 sm:p-6">{children}</div>
        </AriaDialog>
      </Modal>
    </ModalOverlay>
  );
}
