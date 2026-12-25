import type { Guide } from './types'

/** Every file in `entries/` is one guide and is picked up by itself. */
const modules = import.meta.glob<{ default: Guide }>('./entries/*.ts', { eager: true })

export const GUIDE_FILES: readonly { file: string; guide: Guide }[] = Object.entries(modules).map(
  ([path, module]) => ({ file: path.replace(/^.*\/(.+)\.ts$/, '$1'), guide: module.default }),
)

export const GUIDES: readonly Guide[] = GUIDE_FILES.map(({ guide }) => guide)

export const guideById = (id: string): Guide | undefined => GUIDES.find((guide) => guide.id === id)
