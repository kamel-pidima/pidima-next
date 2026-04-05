'use client';

/** Failure popup dialog — displays an error with optional collapsible detail and retry action. */

import { useState } from 'react';

import * as Dialog from '@radix-ui/react-dialog';
import { XCircle } from 'lucide-react';

interface FailurePopupProps {
  isOpen: boolean;
  title: string;
  message: string;
  detail?: string;
  onRetry?: () => void;
  onClose: () => void;
}

export default function FailurePopup({
  isOpen,
  title,
  message,
  detail,
  onRetry,
  onClose,
}: FailurePopupProps) {
  const [showDetail, setShowDetail] = useState(false);

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/40 z-[var(--z-modal)]" />
        <Dialog.Content
          className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-card rounded-xl shadow-lg p-6 w-full max-w-md z-[var(--z-modal)] focus:outline-none"
          aria-modal="true"
        >
          <div className="flex flex-col items-center gap-4 text-center">
            <XCircle size={24} style={{ color: 'var(--color-danger)' }} />
            <Dialog.Title className="text-heading-sm" style={{ color: 'var(--color-heading)' }}>
              {title}
            </Dialog.Title>
            <Dialog.Description className="text-body-md" style={{ color: 'var(--color-body-text)' }}>
              {message}
            </Dialog.Description>

            {detail && (
              <div className="w-full text-start">
                <button
                  onClick={() => setShowDetail((v) => !v)}
                  className="text-label-sm underline"
                  style={{ color: 'var(--color-body-text)' }}
                >
                  {showDetail ? 'Hide details' : 'Show details'}
                </button>
                {showDetail && (
                  <pre className="mt-2 p-3 rounded-lg bg-gray-100 dark:bg-gray-800 text-code text-start overflow-auto max-h-40">
                    {detail}
                  </pre>
                )}
              </div>
            )}

            <div className="flex gap-3 mt-2">
              {onRetry && (
                <button
                  onClick={onRetry}
                  className="px-5 py-2 rounded-lg bg-primary-600 text-white text-label-md hover:bg-primary-800 transition-colors"
                >
                  Try again
                </button>
              )}
              <button
                onClick={onClose}
                className="px-5 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-label-md hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
