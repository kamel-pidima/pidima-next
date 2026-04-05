/** MSW server instance combining all API handlers for tests. */

import { setupServer } from 'msw/node';

import { authHandlers }         from './handlers/auth.handlers';
import { dashboardHandlers }    from './handlers/dashboard.handlers';
import { projectsHandlers }     from './handlers/projects.handlers';
import { requirementsHandlers } from './handlers/requirements.handlers';
import { testcasesHandlers }    from './handlers/testcases.handlers';

export const server = setupServer(
  ...authHandlers,
  ...requirementsHandlers,
  ...projectsHandlers,
  ...testcasesHandlers,
  ...dashboardHandlers,
);
