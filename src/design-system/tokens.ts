/** Design system token constants for use in TypeScript (e.g. Recharts color props). */

export const CHART_COLORS = {
  series: ['#826af9', '#d2b0ff', '#f8d3ff'],
  donut:  ['#fdd835', '#32baff', '#ffa1a1', '#7367f0', '#29dac7'],
  area:   ['#ab7efd', '#b992fe', '#e0cffe'],
  analytics: {
    requirement:      '#7367f0',
    childRequirement: '#29dac7',
    testcase:         '#26c6f9',
    architecture:     '#e83e8c',
  },
} as const;

export const Z_INDEX = {
  base:    0,
  raised:  10,
  overlay: 100,
  modal:   200,
  toast:   300,
  tooltip: 400,
} as const;

export const BREAKPOINTS = {
  sm:    640,
  md:    768,
  lg:    1024,
  xl:    1280,
  '2xl': 1536,
} as const;
