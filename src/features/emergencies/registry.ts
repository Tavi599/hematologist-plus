import { EMERGENCY_GROUPS, type Emergency, type EmergencyGroup } from './types'

/**
 * Every file in `entries/` is one emergency and is picked up by itself: adding one touches no
 * shared file, so several can be written side by side without a conflict.
 */
const modules = import.meta.glob<{ default: Emergency }>('./entries/*.ts', { eager: true })

export const EMERGENCY_FILES: readonly { file: string; entry: Emergency }[] = Object.entries(
  modules,
).map(([path, module]) => ({
  file: path.replace(/^.*\/(.+)\.ts$/, '$1'),
  entry: module.default,
}))

export const EMERGENCIES: readonly Emergency[] = EMERGENCY_FILES.map(({ entry }) => entry)

export const emergencyById = (id: string): Emergency | undefined =>
  EMERGENCIES.find((entry) => entry.id === id)

export function emergenciesByGroup(
  entries: readonly Emergency[],
  language: 'uk' | 'en',
): { group: EmergencyGroup; entries: Emergency[] }[] {
  return EMERGENCY_GROUPS.map((group) => ({
    group,
    entries: entries
      .filter((entry) => entry.group === group)
      .sort((a, b) => a.title[language].localeCompare(b.title[language], language)),
  })).filter(({ entries: found }) => found.length > 0)
}
