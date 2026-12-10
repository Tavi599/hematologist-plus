import { Alert, Anchor, Badge, Card, Group, Loader, Stack, Text, Title } from '@mantine/core'
import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router'

import { routes } from '../../app/routes'
import { SignInPanel } from '../../features/auth/SignInPanel'
import { CatalogGate } from '../../features/catalog/CatalogGate'
import { TreatmentTree } from '../../features/catalog/TreatmentTree'
import { lineAnchor } from '../../features/catalog/treatment-filter'
import { useDiseaseArticles } from '../../lib/articles'
import { isAuthConfigured, useSessionUser } from '../../lib/auth'
import type { CatalogIndex } from '../../lib/catalog-index'
import type { Disease } from '../../schemas/catalog'
import { ARTICLE_SECTIONS, type ArticleSection } from '../../schemas/common'
import { currentLanguage } from '../../lib/i18n'
import { localize, resolveLocalized } from '../../lib/localized'
import { diseaseMaterials } from '../../lib/materials'
import articleClasses from './Article.module.css'
import { splitArticle } from './article-split'
import { ArticleReader } from './ArticleReader'
import { MaterialCards } from './MaterialCards'
import { SectionNav } from './SectionNav'
import { useArticleView } from './use-article-view'
import { useClosedLines } from './use-closed-lines'
import { scoresForDisease } from '../../features/scores/areas'
import { SECONDARY_IMMUNODEFICIENCY } from '../../features/immunodeficiency/therapy-risks'
import { TherapyRiskSection } from '../../features/immunodeficiency/TherapyRiskSection'
import { IRRADIATION_DISEASES } from '../../features/irradiated/indications'

const ARTICLE_ANCHOR = 'disease-article'

export function DiseaseDetailPage() {
  const { t } = useTranslation()
  const { slug = '' } = useParams()

  return (
    <Stack>
      <Anchor component={Link} to={routes.diseases} size="sm">
        ← {t('diseaseDetail.back')}
      </Anchor>
      <CatalogGate>{(catalog) => <DiseaseDetail catalog={catalog} slug={slug} />}</CatalogGate>
    </Stack>
  )
}

function DiseaseDetail({ catalog, slug }: { catalog: CatalogIndex; slug: string }) {
  const { t } = useTranslation()
  const disease = catalog.diseases.get(slug)

  if (!disease) {
    return <Text c="dimmed">{t('diseaseDetail.placeholder', { slug })}</Text>
  }
  return <DiseaseView key={disease.id} catalog={catalog} disease={disease} />
}

function DiseaseView({ catalog, disease }: { catalog: CatalogIndex; disease: Disease }) {
  const { t } = useTranslation()
  const language = currentLanguage()
  const lines = catalog.rootNodesByDisease.get(disease.id) ?? []
  // Trials and courses for reading only are not what a regimen is chosen from, and on myeloma they
  // run to half the page: they start folded, a click away in the bar.
  const [closed, setClosed] = useClosedLines(
    disease.id,
    lines
      .filter((node) => node.kind === 'trial' || node.kind === 'reference')
      .map((node) => node.id),
  )
  const sections = [
    ...lines.map((node) => ({ id: lineAnchor(node.id), label: localize(node.title, language) })),
    ...(isAuthConfigured ? [{ id: ARTICLE_ANCHOR, label: t('diseaseDetail.article') }] : []),
  ]
  const toggle = (nodeId: string) =>
    setClosed((current) => {
      const next = new Set(current)
      if (!next.delete(nodeId)) next.add(nodeId)
      return next
    })

  const articles = useArticles(
    disease,
    (catalog.pathwaysByDisease.get(disease.id) ?? []).length > 0,
  )
  const view = useArticleView(disease.id)
  const choices = articles.materials.map((item) => item.kind).filter((kind) => kind !== 'pathway')
  // The department's own article stands last and opens first; a disease without one opens
  // whichever it has.
  const section = choices.find((kind) => kind === view.section) ?? choices.at(-1) ?? 'own'
  const read = (kind: ArticleSection) => {
    view.pick(kind)
    requestAnimationFrame(() =>
      document.getElementById(ARTICLE_ANCHOR)?.scrollIntoView({ block: 'start' }),
    )
  }

  const codes = catalog.codesByDisease.get(disease.id) ?? []

  return (
    <Stack>
      <Title order={1}>{localize(disease.name, language)}</Title>
      {codes.length > 0 && (
        <Group gap="xs">
          {codes.map((code) => (
            <Badge key={code.id} variant="light">
              {catalog.classificationSystems.get(code.system_id)?.id === 'icd-10'
                ? code.code
                : `${code.system_id}: ${code.code}`}
            </Badge>
          ))}
        </Group>
      )}
      {disease.summary !== null && <Text>{localize(disease.summary, language)}</Text>}

      <DiseaseScores diseaseId={disease.id} />
      <MaterialCards
        diseaseId={disease.id}
        materials={articles.materials}
        selected={section}
        sectionCounts={articles.sectionCounts}
        onSelect={read}
      />
      {/* Treatment-related immunodeficiency: the therapies, their infections and the prophylaxis. */}
      {disease.id === SECONDARY_IMMUNODEFICIENCY && <TherapyRiskSection />}
      {IRRADIATION_DISEASES[disease.id] && (
        <Alert color="orange" variant="light" title={t('irradiated.link')}>
          <Text size="sm">{IRRADIATION_DISEASES[disease.id]![language]}</Text>
          <Anchor component={Link} to={`${routes.diseases}?section=irradiated`} size="sm">
            {t('irradiated.title')} →
          </Anchor>
        </Alert>
      )}

      {/* One block, so the bar of the treatment leaves the screen with it and gives way to the
          article's own. */}
      <Stack>
        {sections.length > 1 && (
          <SectionNav
            sections={sections}
            // A folded line opens when the reader asks to go to it.
            onSelect={(id) => {
              const line = lines.find((node) => lineAnchor(node.id) === id)
              if (line && closed.has(line.id)) toggle(line.id)
            }}
            allOpen={lines.every((node) => !closed.has(node.id))}
            onToggleAll={() =>
              setClosed((current) =>
                lines.every((node) => !current.has(node.id))
                  ? new Set(lines.map((node) => node.id))
                  : new Set(),
              )
            }
          />
        )}

        <Card withBorder component="section">
          <Stack gap="sm">
            <Title order={2} size="h4">
              {t('diseaseDetail.treatment')}
            </Title>
            <TreatmentTree
              catalog={catalog}
              diseaseId={disease.id}
              closed={closed}
              onToggle={toggle}
            />
          </Stack>
        </Card>
      </Stack>

      {isAuthConfigured && (
        <section id={ARTICLE_ANCHOR} className={articleClasses.article}>
          {articles.status === 'ready' ? (
            <ArticleBody
              key={section}
              resolved={articles.text(section)}
              section={section}
              choices={choices}
              view={view}
              onSelect={read}
            />
          ) : (
            <Card withBorder>
              <Stack gap="sm">
                <Title order={2} size="h4">
                  {t('diseaseDetail.article')}
                </Title>
                {articles.status === 'signed-out' && (
                  <>
                    <Text c="dimmed" size="sm">
                      {t('auth.articleLocked')}
                    </Text>
                    <SignInPanel />
                  </>
                )}
                {articles.status === 'error' && <Alert color="red">{articles.error}</Alert>}
                {articles.status === 'loading' && <Loader size="sm" />}
              </Stack>
            </Card>
          )}
        </section>
      )}
    </Stack>
  )
}

type ArticleStatus = 'loading' | 'signed-out' | 'error' | 'ready'

/** The article texts of a disease, and what the page offers to read while they are not here yet. */
function useArticles(disease: Disease, hasPathway: boolean) {
  const language = currentLanguage()
  const { user, loading } = useSessionUser()
  const signedIn = user !== null
  const { data, error } = useDiseaseArticles(disease.id, signedIn)

  return useMemo(() => {
    const rows = signedIn ? data : undefined
    const text = (section: ArticleSection) =>
      resolveLocalized(
        Object.fromEntries(
          (rows ?? [])
            .filter((row) => row.section === section)
            .map((row) => [row.language, row.body]),
        ),
        language,
      )
    const written = rows ? new Set(rows.map((row) => row.section)) : null
    const sectionCounts: Partial<Record<ArticleSection, number>> = {}
    for (const section of ARTICLE_SECTIONS)
      if (written?.has(section))
        sectionCounts[section] = splitArticle(text(section).text).sections.length

    let status: ArticleStatus = 'loading'
    if (rows) status = 'ready'
    else if (signedIn && error) status = 'error'
    else if (!signedIn && !loading) status = 'signed-out'

    return {
      status,
      error: error?.message,
      text,
      sectionCounts,
      materials: diseaseMaterials(disease, written, hasPathway).filter(
        (material) => isAuthConfigured || material.kind === 'pathway',
      ),
    }
  }, [data, disease, error, hasPathway, language, loading, signedIn])
}

function ArticleBody({
  resolved,
  section,
  choices,
  view,
  onSelect,
}: {
  resolved: ReturnType<typeof resolveLocalized>
  section: ArticleSection
  choices: readonly ArticleSection[]
  view: ReturnType<typeof useArticleView>
  onSelect: (section: ArticleSection) => void
}) {
  const { t } = useTranslation()
  if (resolved.text === '') return <Text c="dimmed">{t('auth.articleEmpty')}</Text>
  return (
    <>
      {resolved.isFallback && (
        <Alert color="gray" variant="light" mb="sm">
          {t('diseaseDetail.otherLanguage')}
        </Alert>
      )}
      <ArticleReader
        markdown={resolved.text}
        section={section}
        choices={choices}
        onSelect={onSelect}
        open={view.openIn(section)}
        onToggle={(id, opened) => view.toggle(section, id, opened)}
        onSetOpen={(ids) => view.setOpen(section, ids)}
      />
    </>
  )
}

/** The scores built on this disease, each a link that opens it on the scores page. */
function DiseaseScores({ diseaseId }: { diseaseId: string }) {
  const { t } = useTranslation()
  const language = currentLanguage()
  const scores = scoresForDisease(diseaseId)
  if (scores.length === 0) return null
  return (
    <Group gap={6} align="center">
      <Text size="sm" fw={500}>
        {t('diseaseDetail.scores')}:
      </Text>
      {scores.map((score) => (
        <Anchor key={score.id} component={Link} to={`${routes.scores}?score=${score.id}`} size="sm">
          <Badge variant="light" color="grape" tt="none" style={{ cursor: 'pointer' }}>
            {score.title[language]}
          </Badge>
        </Anchor>
      ))}
    </Group>
  )
}
