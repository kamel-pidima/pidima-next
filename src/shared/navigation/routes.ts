/** Application route configuration — used by sidebar and breadcrumb components. */

export interface RouteConfig {
  key: string;
  path: string;
  labelKey: string;
  icon: string;
  roles?: string[];
  children?: RouteConfig[];
}

export const routes: RouteConfig[] = [
  { key: 'dashboard',       path: '/dashboard',       labelKey: 'nav.dashboard',      icon: 'LayoutDashboard' },
  { key: 'projects',        path: '/projects',        labelKey: 'nav.projects',       icon: 'FolderKanban' },
  { key: 'requirements',    path: '/requirements',    labelKey: 'nav.requirements',   icon: 'FileText' },
  { key: 'testcases',       path: '/testcases',       labelKey: 'nav.testcases',      icon: 'TestTube' },
  { key: 'analytics',       path: '/analytics',       labelKey: 'nav.analytics',      icon: 'BarChart3' },
  { key: 'impact-analysis', path: '/impact-analysis', labelKey: 'nav.impactAnalysis', icon: 'GitBranch' },
  { key: 'traceability',    path: '/traceability',    labelKey: 'nav.traceability',   icon: 'Network' },
  { key: 'architecture',    path: '/architecture',    labelKey: 'nav.architecture',   icon: 'Boxes' },
  { key: 'reports',         path: '/reports',         labelKey: 'nav.reports',        icon: 'FileBarChart' },
  { key: 'jobs',            path: '/jobs',            labelKey: 'nav.jobs',           icon: 'Cpu' },
  { key: 'accounts',        path: '/accounts',        labelKey: 'nav.accounts',       icon: 'Building' },
  { key: 'organizations',   path: '/organizations',   labelKey: 'nav.organizations',  icon: 'Globe' },
  { key: 'admin',           path: '/admin',           labelKey: 'nav.admin',          icon: 'ShieldCheck', roles: ['ADMIN'] },
];
