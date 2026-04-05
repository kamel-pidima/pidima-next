/// <reference types="@testing-library/jest-dom" />
import { render, screen } from '@testing-library/react';

import StatusBadge from '../StatusBadge';

describe('StatusBadge', () => {
  it('renders ACTIVE with success colors', () => {
    const { container } = render(<StatusBadge status="ACTIVE" />);
    expect(container.firstChild).toHaveClass('bg-success/10', 'text-success');
  });

  it('renders FAILED with danger colors', () => {
    const { container } = render(<StatusBadge status="FAILED" />);
    expect(container.firstChild).toHaveClass('bg-danger/10', 'text-danger');
  });

  it('renders unknown status with info colors', () => {
    const { container } = render(<StatusBadge status="UNKNOWN_STATUS" />);
    expect(container.firstChild).toHaveClass('bg-info/10', 'text-info');
  });

  it('replaces underscores with spaces in display text', () => {
    render(<StatusBadge status="IN_PROGRESS" />);
    expect(screen.getByText('IN PROGRESS')).toBeInTheDocument();
  });
});
