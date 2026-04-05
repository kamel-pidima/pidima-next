/// <reference types="@testing-library/jest-dom" />
import { screen } from '@testing-library/react';

import { renderWithProviders } from '@/shared/test-utils/renderWithProviders';

import { CoverageByDomainChart } from '../components/CoverageByDomainChart';

jest.mock('../hooks/useDashboardCharts', () => ({
  useDashboardCharts: jest.fn(),
}));

const { useDashboardCharts } = jest.requireMock('../hooks/useDashboardCharts') as {
  useDashboardCharts: jest.Mock;
};

describe('CoverageByDomainChart', () => {
  it('renders skeleton while loading', () => {
    useDashboardCharts.mockReturnValue({
      byDomain: { isLoading: true, data: undefined },
      byPriority: { isLoading: false, data: undefined },
      byStatus: { isLoading: false, data: undefined },
      isLoading: true,
    });
    const { container } = renderWithProviders(<CoverageByDomainChart filter={{}} />);
    expect(container.querySelector('.animate-pulse')).toBeInTheDocument();
  });

  it('renders empty state when no data', () => {
    useDashboardCharts.mockReturnValue({
      byDomain: { isLoading: false, data: { coverage: {} } },
      byPriority: { isLoading: false, data: undefined },
      byStatus: { isLoading: false, data: undefined },
      isLoading: false,
    });
    renderWithProviders(<CoverageByDomainChart filter={{}} />);
    expect(screen.getByText(/no data/i)).toBeInTheDocument();
  });

  it('renders section header title', () => {
    useDashboardCharts.mockReturnValue({
      byDomain: { isLoading: false, data: { coverage: { Auth: { total: 80, percentageChange: 2, periodDescription: '' } } } },
      byPriority: { isLoading: false, data: undefined },
      byStatus: { isLoading: false, data: undefined },
      isLoading: false,
    });
    renderWithProviders(<CoverageByDomainChart filter={{}} />);
    expect(screen.getByText('Coverage by Domain')).toBeInTheDocument();
  });
});
