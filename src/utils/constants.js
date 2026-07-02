// Central place for shared constants — avoids "magic strings" scattered
// across components.

export const FILTERS = {
  ALL: 'all',
  ACTIVE: 'active',
  COMPLETED: 'completed',
}

export const FILTER_LABELS = {
  [FILTERS.ALL]: 'All',
  [FILTERS.ACTIVE]: 'Active',
  [FILTERS.COMPLETED]: 'Completed',
}

export const STORAGE_KEYS = {
  TASKS: 'taskflow-tasks',
  THEME: 'taskflow-theme',
}
