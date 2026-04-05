'use client';

/** Confirmation popup dialog — prompts the user to confirm or cancel an action. */

import * as Dialog from '@radix-ui/react-dialog';
import { AlertTriangle } from 'lucide-react';

interface ConfirmationPopupProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'default' | 'destructive';
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmationPopup({
  isOpen,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'default',
  onConfirm,
  onCancel,
}: ConfirmationPopupProps) {
  const iconColor = variant === 'destructive' ? 'var(--color-danger)' : 'var(--color-warning)';

  const confirmClass =
    variant === 'destructive'
      ? 'px-5 py-2 rounded-lg bg-danger text-white text-label-md hover:bg-danger/90 transition-colors'
      : 'px-5 py-2 rounded-lg bg-primary-600 text-white text-label-md hover:bg-primary-800 transition-colors';

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onCancel()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40 z-[var(--z-modal)]" />
        <Dialog.Content
          className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card rounded-xl shadow-lg p-6 w-full max-w-md z-[var(--z-modal)] focus:outline-none"
          aria-modal="true"
        >
          <div className="flex flex-col items-center gap-4 text-center">
            <AlertTriangle size={24} style={{ color: iconColor }} />
            <Dialog.Title className="text-heading-sm" style={{ color: 'var(--color-heading)' }}>
              {title}
            </Dialog.Title>
            <Dialog.Description className="text-body-md" style={{ color: 'var(--color-body-text)' }}>
              {message}
            </Dialog.Description>
            <div className="flex gap-3 mt-2">
              <button
                onClick={onCancel}
                className="px-5 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-label-md hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                {cancelLabel}
              </button>
              <button onClick={onConfirm} className={confirmClass}>
                {confirmLabel}
              </button>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
