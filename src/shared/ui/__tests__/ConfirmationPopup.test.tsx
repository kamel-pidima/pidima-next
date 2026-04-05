/// <reference types="@testing-library/jest-dom" />
import { fireEvent, render, screen } from '@testing-library/react';

import ConfirmationPopup from '@/shared/popups/ConfirmationPopup';

describe('ConfirmationPopup', () => {
  const baseProps = {
    isOpen: true,
    title: 'Are you sure?',
    message: 'This action cannot be undone.',
    onConfirm: jest.fn(),
    onCancel: jest.fn(),
  };

  it('calls onConfirm when confirm button clicked', () => {
    const onConfirm = jest.fn();
    render(<ConfirmationPopup {...baseProps} onConfirm={onConfirm} />);
    fireEvent.click(screen.getByRole('button', { name: /confirm/i }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it('calls onCancel when cancel button clicked', () => {
    const onCancel = jest.fn();
    render(<ConfirmationPopup {...baseProps} onCancel={onCancel} />);
    fireEvent.click(screen.getByRole('button', { name: /cancel/i }));
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it('renders destructive button style when variant=destructive', () => {
    render(<ConfirmationPopup {...baseProps} variant="destructive" />);
    const confirmBtn = screen.getByRole('button', { name: /confirm/i });
    expect(confirmBtn.className).toMatch(/bg-danger/);
  });

  it('uses custom confirmLabel and cancelLabel when provided', () => {
    render(
      <ConfirmationPopup {...baseProps} confirmLabel="Delete" cancelLabel="Go back" />
    );
    expect(screen.getByRole('button', { name: /delete/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /go back/i })).toBeInTheDocument();
  });
});
