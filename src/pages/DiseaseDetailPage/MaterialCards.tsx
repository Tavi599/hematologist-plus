import { Text, UnstyledButton } from '@mantine/core'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

import { routes } from '../../app/routes'
import { formatDate } from '../../lib/format'
import { currentLanguage, type DynamicTranslate } from '../../lib/i18n'
import type { Material } from '../../lib/materials'
import type { ArticleSection, MaterialKind } from '../../schemas/common'
import classes from './Article.module.css'

/** Kinds that say in a word how they are written; the rest are named by their source alone. */
const HINTED: ReadonlySet<MaterialKind> = new Set(['own', 'nccn', 'uptodate', 'pathway'])

/**
 * The articles and the flowchart of a disease, as buttons right under its name: the switch
 * between the sources used to stand below the whole treatment tree. Each says when the department
 * last checked the text against its source.
 */
export function MaterialCards({
  diseaseId,
  materials,
  selected,
  sectionCounts,
  onSelect,
}: {
  diseaseId: string
  materials: readonly Material[]
  selected: ArticleSection
  /** Sections in each article, known once its text has loaded. */
  sectionCounts: Partial<Record<ArticleSection, number>>
  onSelect: (section: ArticleSection) => void
}) {
  const { t } = useTranslation()
  const tu = t as unknown as DynamicTranslate
  const language = currentLanguage()
  if (materials.length === 0) return null

  return (
    <nav aria-label={t('diseaseDetail.materials')} className={classes.cards}>
      {materials.map((material) => {
        const { kind, reviewed } = material
        const count = kind === 'pathway' ? undefined : sectionCounts[kind]
        const details = [
          HINTED.has(kind) ? tu(`diseaseDetail.materialHint.${kind}`) : '',
          count ? t('diseaseDetail.sectionCount', { count }) : '',
        ].filter(Boolean)
        const content = (
          <>
            <Text component="span" fw={700}>
              {materialName(material, tu)}
            </Text>
            {details.length > 0 && (
              <Text component="span" size="xs" c="dimmed">
                {details.join(' · ')}
              </Text>
            )}
            {reviewed !== undefined && (
              <Text component="span" size="xs">
                {t('diseaseDetail.reviewed', { date: formatDate(reviewed, language) })}
              </Text>
            )}
          </>
        )
        return kind === 'pathway' ? (
          <UnstyledButton
            key={kind}
            component={Link}
            to={routes.pathways(diseaseId)}
            className={classes.card}
          >
            {content}
          </UnstyledButton>
        ) : (
          <UnstyledButton
            key={kind}
            aria-pressed={kind === selected}
            onClick={() => onSelect(kind)}
            className={classes.card}
          >
            {content}
          </UnstyledButton>
        )
      })}
    </nav>
  )
}

function materialName({ kind, reference }: Material, t: DynamicTranslate): string {
  if (kind === 'own') return t('diseaseDetail.sourceOwn')
  if (kind === 'pathway') return t('pathway.title')
  return [t(`referenceName.${kind}`), reference?.version].filter(Boolean).join(' ')
}
