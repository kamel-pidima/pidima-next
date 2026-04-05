/// <reference types="@testing-library/jest-dom" />
import { screen } from '@testing-library/react';

import { renderWithProviders } from '@/shared/test-utils/renderWithProviders';

import { KpiRow } from '../components/KpiRow';

jest.mock('../hooks/useDashboardKpis', () => ({
  useDashboardKpis: jest.fn(),
}));

const { useDashboardKpis } = jest.requireMock('../hooks/useDashboardKpis') as {
  useDashboardKpis: jest.Mock;
};

const mockLoaded = {
  requirements: { data: { total: 42, percentageChange: 5.2, periodDescription: 'vs last month' }, isLoading: false },
  testcases:    { data: { total: 18, percentageChange: -2.1, periodDescription: 'vs last month' }, isLoading: false },
  coverage:     { data: { total: 76.5, percentageChange: 3.0, periodDescription: 'vs last month' }, isLoading: false },
  coverageRate: { data: { total: 82.0, percentageChange: 1.5, periodDescription: 'vs last month' }, isLoading: false },
  isLoading: false,
};

describe('KpiRow', () => {
  it('renders all 4 KPI labels when loaded', () => {
    useDashboardKpis.mockReturnValue(mockLoaded);
    renderWithProviders(<KpiRow filter={{}} />);
    expect(screen.getByText('Total Requirements')).toBeInTheDocument();
    expect(screen.getByText('Total Test Cases')).toBeInTheDocument();
    expect(screen.getByText('Coverage')).toBeInTheDocument();
    expect(screen.getByText('Coverage Rate')).toBeInTheDocument();
  });

  it('renders correct values', () => {
    useDashboardKpis.mockReturnValue(mockLoaded);
    renderWithProviders(<KpiRow filter={{}} />);
    expect(screen.getByText('42')).toBeInTheDocument();
    expect(screen.getByText('18')).toBeInTheDocument();
  });

  it('renders skeletons when loading', () => {
    useDashboardKpis.mockReturnValue({ ...mockLoaded, isLoading: true,
      requirements: { data: undefined, isLoading: true },
      testcases:    { data: undefined, isLoading: true },
      coverage:     { data: undefined, isLoading: true },
      coverageRate: { data: undefined, isLoading: true },
    });
    const { container } = renderWithProviders(<KpiRow filter={{}} />);
    expect(container.querySelectorAll('.animate-pulse').length).toBeGreaterThan(0);
  });

  it('shows up trend for positive percentageChange', () => {
    useDashboardKpis.mockReturnValue(mockLoaded);
    const { container } = renderWithProviders(<KpiRow filter={{}} />);
    expect(container.querySelector('.text-success')).toBeInTheDocument();
  });

  it('shows down trend for negative percentageChange', () => {
    useDashboardKpis.mockReturnValue(mockLoaded);
    const { container } = renderWithProviders(<KpiRow filter={{}} />);
    expect(container.querySelector('.text-danger')).toBeInTheDocument();
  });
});
