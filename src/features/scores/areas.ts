import { GENERAL_SCORES } from './general'
import { RISK_SCORES } from './risk'
import type { Score, Text2 } from './types'

const t = (uk: string, en: string): Text2 => ({ uk, en })

export interface Area {
  id: string
  /** Who the scores of the group are for, as the heading above them and the badge on each. */
  title: Text2
  scoreIds: string[]
  /** Catalog diseases whose page links to these scores. */
  diseases: string[]
  /** For many diseases at once: a disease page lists these after its own scores. */
  shared?: true
}

/**
 * The risk and prognostic scores by the disease they were built on, in the order a
 * haematologist meets the diseases. A score belongs to one group; the general formulas apply to
 * any patient and are not grouped.
 */
export const RISK_AREAS: Area[] = [
  {
    id: 'critical',
    title: t('Тяжкий стан і сепсис', 'Critical illness and sepsis'),
    scoreIds: ['news2', 'qsofa', 'sofa', 'glasgow', 'kdigo-aki'],
    diseases: [],
  },
  {
    id: 'febrile-neutropenia',
    title: t('Фебрильна нейтропенія', 'Febrile neutropenia'),
    scoreIds: ['mascc', 'cisne'],
    diseases: ['febrile-neutropenia'],
  },
  {
    id: 'any',
    shared: true,
    title: t('Будь-яке онкологічне захворювання', 'Any malignancy'),
    scoreIds: ['tls-cairo', 'tls-definition', 'khorana', 'g8'],
    diseases: [
      'aml',
      'apl',
      'acute-lymphoblastic-leukemia',
      'cll',
      'dlbcl',
      'mantle-cell-lymphoma',
      'ptcl-nos',
      'follicular-lymphoma',
      'hodgkin-lymphoma',
      'multiple-myeloma',
    ],
  },
  {
    id: 'haemostasis',
    title: t('Тромбози, кровотечі та низькі тромбоцити', 'Thrombosis, bleeding and low platelets'),
    scoreIds: ['padua', 'wells-dvt', 'wells-pe', 'vte-bleed', '4ts', 'isth-dic', 'plasmic'],
    diseases: ['ttp'],
  },
  {
    id: 'itp',
    title: t('Імунна тромбоцитопенія', 'Immune thrombocytopenia'),
    scoreIds: ['itp-bleeding'],
    diseases: ['immune-thrombocytopenia'],
  },
  {
    id: 'hlh',
    title: t('Гемофагоцитарний лімфогістіоцитоз', 'Haemophagocytic lymphohistiocytosis'),
    scoreIds: ['hscore', 'hlh-2024'],
    diseases: ['hlh'],
  },
  {
    id: 'aplastic',
    title: t('Апластична анемія', 'Aplastic anaemia'),
    scoreIds: ['aplastic-camitta'],
    diseases: ['aplastic-anemia'],
  },
  {
    id: 'cell-therapy',
    shared: true,
    title: t('CAR-T і біспецифічні антитіла', 'CAR T cells and bispecific antibodies'),
    scoreIds: ['crs-astct', 'icans-astct', 'iec-hs', 'car-hematotox'],
    diseases: [
      'dlbcl',
      'hgbl',
      'primary-mediastinal-b-cell-lymphoma',
      'follicular-lymphoma',
      'mantle-cell-lymphoma',
      'acute-lymphoblastic-leukemia',
      'multiple-myeloma',
    ],
  },
  {
    id: 'transplant',
    shared: true,
    title: t(
      'Алогенна трансплантація гемопоетичних клітин',
      'Allogeneic haematopoietic cell transplantation',
    ),
    scoreIds: [
      'hct-ci',
      'disease-risk-index',
      'ebmt-risk',
      'easix',
      'agvhd-magic',
      'cgvhd-nih',
      'vod-ebmt',
      'vod-severity',
      'ta-tma',
    ],
    diseases: ['aml', 'acute-lymphoblastic-leukemia', 'mds', 'primary-myelofibrosis', 'cml'],
  },
  {
    id: 'aml',
    title: t('Гостра мієлоїдна лейкемія', 'Acute myeloid leukaemia'),
    scoreIds: ['eln-2022', 'eln-2024', 'ferrara-fitness', 'eln-aml-response'],
    diseases: ['aml'],
  },
  {
    id: 'apl',
    title: t('Гостра промієлоцитарна лейкемія', 'Acute promyelocytic leukaemia'),
    scoreIds: ['apl-sanz', 'differentiation-syndrome'],
    diseases: ['apl'],
  },
  {
    id: 'mds',
    title: t('Мієлодиспластичні синдроми', 'Myelodysplastic syndromes'),
    scoreIds: ['ipss-m', 'ipss-r', 'ipss', 'wpss'],
    diseases: ['mds'],
  },
  {
    id: 'cmml',
    title: t('Хронічна мієломоноцитарна лейкемія', 'Chronic myelomonocytic leukaemia'),
    scoreIds: ['cpss-mol', 'mayo-cmml'],
    diseases: ['cmml'],
  },
  {
    id: 'cml',
    title: t('Хронічна мієлоїдна лейкемія', 'Chronic myeloid leukaemia'),
    scoreIds: ['elts', 'sokal', 'hasford', 'eutos', 'eln-cml-milestones'],
    diseases: ['cml'],
  },
  {
    id: 'mpn',
    title: t(
      'Істинна поліцитемія й есенціальна тромбоцитемія',
      'Polycythaemia vera and essential thrombocythaemia',
    ),
    scoreIds: [
      'pv-risk',
      'ipset-thrombosis',
      'mpn-tss',
      'mipss-pv',
      'mipss-et',
      'aaa-et',
      'aaa-plus-et',
    ],
    diseases: ['polycythemia-vera', 'essential-thrombocythemia'],
  },
  {
    id: 'myelofibrosis',
    title: t('Мієлофіброз', 'Myelofibrosis'),
    scoreIds: ['dipss', 'dipss-plus', 'mipss70', 'mipss70-plus', 'gipss', 'mysec-pm'],
    diseases: ['primary-myelofibrosis'],
  },
  {
    id: 'mastocytosis',
    title: t('Системний мастоцитоз', 'Systemic mastocytosis'),
    scoreIds: ['mars-mastocytosis'],
    diseases: ['systemic-mastocytosis'],
  },
  {
    id: 'lymphoma',
    shared: true,
    title: t('Будь-яка лімфома', 'Any lymphoma'),
    scoreIds: ['lugano-stage', 'deauville', 'lugano-pet-response', 'lugano-ct-response'],
    diseases: [
      'dlbcl',
      'hgbl',
      'primary-mediastinal-b-cell-lymphoma',
      'burkitt-lymphoma',
      'follicular-lymphoma',
      'mantle-cell-lymphoma',
      'marginal-zone-lymphoma',
      'transformed-indolent-lymphoma',
      'hodgkin-lymphoma',
      'ptcl-nos',
      'aitl',
      'alcl',
      'eatl-meitl',
      'enkl',
    ],
  },
  {
    id: 'aggressive-lymphoma',
    title: t(
      'Дифузна В-великоклітинна та інші агресивні лімфоми',
      'Diffuse large B-cell and other aggressive lymphomas',
    ),
    scoreIds: ['ipi', 'aa-ipi', 'nccn-ipi', 'cns-ipi'],
    diseases: ['dlbcl', 'ptcl-nos', 'aitl', 'alcl', 'eatl-meitl'],
  },
  {
    id: 'burkitt',
    title: t('Лімфома Беркітта', 'Burkitt lymphoma'),
    scoreIds: ['bl-ipi'],
    diseases: ['burkitt-lymphoma'],
  },
  {
    id: 't-cell',
    title: t('Т-клітинні лімфоми', 'T-cell lymphomas'),
    scoreIds: ['pit', 'tcell-score', 'pink', 'atll-modified-pi'],
    diseases: ['ptcl-nos', 'aitl', 'alcl', 'eatl-meitl', 'enkl', 'atll'],
  },
  {
    id: 'follicular',
    title: t('Фолікулярна лімфома', 'Follicular lymphoma'),
    scoreIds: ['flipi', 'flipi2', 'prima-pi', 'gelf'],
    diseases: ['follicular-lymphoma'],
  },
  {
    id: 'mantle',
    title: t('Лімфома з клітин мантії', 'Mantle cell lymphoma'),
    scoreIds: ['mipi', 's-mipi', 'mipi-c'],
    diseases: ['mantle-cell-lymphoma'],
  },
  {
    id: 'marginal-zone',
    title: t('Лімфома маргінальної зони', 'Marginal zone lymphoma'),
    scoreIds: ['malt-ipi'],
    diseases: ['marginal-zone-lymphoma'],
  },
  {
    id: 'pcnsl',
    title: t(
      'Первинна лімфома центральної нервової системи',
      'Primary central nervous system lymphoma',
    ),
    scoreIds: ['ielsg-pcnsl', 'mskcc-pcnsl'],
    diseases: ['primary-cns-lymphoma'],
  },
  {
    id: 'hodgkin',
    title: t('Лімфома Ходжкіна', 'Hodgkin lymphoma'),
    scoreIds: ['hodgkin-early', 'ips-hodgkin'],
    diseases: ['hodgkin-lymphoma'],
  },
  {
    id: 'waldenstrom',
    title: t('Макроглобулінемія Вальденстрема', 'Waldenström macroglobulinaemia'),
    scoreIds: ['isswm', 'mss-wm'],
    diseases: ['waldenstrom'],
  },
  {
    id: 'cll',
    title: t('Хронічна лімфоцитарна лейкемія', 'Chronic lymphocytic leukaemia'),
    scoreIds: ['cll-active-disease', 'rai', 'binet', 'cll-ipi'],
    diseases: ['cll'],
  },
  {
    id: 'myeloma',
    title: t('Множинна мієлома', 'Multiple myeloma'),
    scoreIds: [
      'slim-crab',
      'imwg-response',
      'iss',
      'r-iss',
      'r2-iss',
      'ims-2025-high-risk',
      'durie-salmon',
      'imwg-frailty',
      'simplified-frailty',
      'impede-vte',
      'saved-vte',
    ],
    diseases: ['multiple-myeloma'],
  },
  {
    id: 'pre-myeloma',
    title: t(
      'Моноклональна гамапатія і тліюча мієлома',
      'Monoclonal gammopathy and smouldering myeloma',
    ),
    scoreIds: ['mgus-mayo', 'smm-20-2-20', 'smm-points'],
    diseases: ['multiple-myeloma'],
  },
  {
    id: 'spine',
    shared: true,
    title: t('Пухлинне ураження хребта', 'Tumour in the spine'),
    scoreIds: ['sins'],
    diseases: ['multiple-myeloma'],
  },
  {
    id: 'amyloidosis',
    title: t('AL-амілоїдоз', 'AL amyloidosis'),
    scoreIds: ['al-mayo-2012', 'al-iss-2025', 'al-renal'],
    diseases: ['al-amyloidosis'],
  },
  {
    id: 'poems',
    title: t('Синдром POEMS', 'POEMS syndrome'),
    scoreIds: ['poems-criteria'],
    diseases: [],
  },
]

const BY_ID = new Map([...GENERAL_SCORES, ...RISK_SCORES].map((score) => [score.id, score]))

export function scoreById(id: string): Score | undefined {
  return BY_ID.get(id)
}

export function areaOf(scoreId: string): Area | undefined {
  return RISK_AREAS.find((area) => area.scoreIds.includes(scoreId))
}

/** The scores a disease page points to: those of its groups, the disease's own first. */
export function scoresForDisease(diseaseId: string): Score[] {
  return RISK_AREAS.filter((area) => area.diseases.includes(diseaseId))
    .sort((a, b) => Number(a.shared ?? false) - Number(b.shared ?? false))
    .flatMap((area) => area.scoreIds)
    .map((id) => BY_ID.get(id)!)
}
