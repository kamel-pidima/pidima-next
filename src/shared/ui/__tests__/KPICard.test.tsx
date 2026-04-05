/// <reference types="@testing-library/jest-dom" />
import { render, screen } from '@testing-library/react';

import KPICard from '../KPICard';

describe('KPICard', () => {
  it('renders label and value', () => {
    render(<KPICard label="Total Requirements" value={42} />);
    expect(screen.getByText('Total Requirements')).toBeInTheDocument();
    expect(screen.getByText('42')).toBeInTheDocument();
  });

  it('renders skeleton when isLoading=true', () => {
    const { container } = render(<KPICard label="Total" value={0} isLoading />);
    expect(container.querySelector('.animate-pulse')).toBeInTheDocument();
    expect(screen.queryByText('Total')).not.toBeInTheDocument();
  });

  it('renders trend up indicator with success color', () => {
    const { container } = render(
      <KPICard label="Coverage" value="80%" trend={{ value: 5, direction: 'up' }} />
    );
    expect(screen.getByText('5%')).toBeInTheDocument();
    expect(container.querySelector('.text-success')).toBeInTheDocument();
  });

  it('renders trend down indicator with danger color', () => {
    const { container } = render(
      <KPICard label="Coverage" value="60%" trend={{ value: 3, direction: 'down' }} />
    );
    expect(container.querySelector('.text-danger')).toBeInTheDocument();
  });

  it('renders without trend when trend prop is omitted', () => {
    const { container } = render(<KPICard label="Total" value={10} />);
    expect(container.querySelector('.text-success')).not.toBeInTheDocument();
    expect(container.querySelector('.text-danger')).not.toBeInTheDocument();
  });
});
