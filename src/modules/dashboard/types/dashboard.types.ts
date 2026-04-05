/** Dashboard module domain types — mirrors Java backend response shapes exactly. */

export interface KpiMetric {
  total: number;
  percentageChange: number;
  periodDescription: string;
}

export interface TotalRequirements extends KpiMetric {}
export interface TotalTestcases    extends KpiMetric {}
export interface TotalCoverage     extends KpiMetric { total: number; }
export interface TotalCoverageRate extends KpiMetric { total: number; }

export interface TotalCoverageByDomain   { coverage: Record<string, TotalCoverage>; }
export interface TotalCoverageByPriority { coverage: Record<string, TotalCoverage>; }
export interface TotalCoverageByStatus   { coverage: Record<string, TotalCoverage>; }

export interface ActivityUser {
  id: string;
  name: string;
  email: string;
}

export interface ActivityProject {
  id: string;
  name: string;
}

export interface UserActivity {
  date: string;
  formattedDate: string;
  user: ActivityUser;
  description: Record<string, string>;
  project: ActivityProject;
}

export interface DashboardFilter {
  accountId?: string;
  projectId?: string;
  levelId?: string;
}
