'use client';

/** Success popup dialog — displays a success message with a green icon. */

import * as Dialog from '@radix-ui/react-dialog';
import { CheckCircle2 } from 'lucide-react';

interface SuccessPopupProps {
  isOpen: boolean;
  title: string;
  message?: string;
  onClose: () => void;
}

export default function SuccessPopup({ isOpen, title, message, onClose }: SuccessPopupProps) {
  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40 z-[var(--z-modal)]" />
        <Dialog.Content
          className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card rounded-xl shadow-lg p-6 w-full max-w-md z-[var(--z-modal)] focus:outline-none"
          aria-modal="true"
        >
          <div className="flex flex-col items-center gap-4 text-center">
            <CheckCircle2 size={24} style={{ color: 'var(--color-success)' }} />
            <Dialog.Title className="text-heading-sm" style={{ color: 'var(--color-heading)' }}>
              {title}
            </Dialog.Title>
            {message && (
              <Dialog.Description className="text-body-md" style={{ color: 'var(--color-body-text)' }}>
                {message}
              </Dialog.Description>
            )}
            <button
              onClick={onClose}
              className="mt-2 px-5 py-2 rounded-lg bg-primary-600 text-white text-label-md hover:bg-primary-800 transition-colors"
            >
              Done
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
