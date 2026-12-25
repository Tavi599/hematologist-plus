import {
  G9,
  GL,
  PERCENT,
  check,
  num,
  number,
  on,
  pmc,
  pubmed,
  select,
  source,
  t,
  verdict,
} from './build'
import type { Score, Text2, Values } from './types'

/*
 * Response to treatment, step by step: Lugano for lymphoma, IMWG for myeloma, ELN for acute and
 * chronic myeloid leukaemia. Progression is always looked for first: one new lesion outweighs any
 * shrinkage elsewhere.
 */

const MG24 = t('мг/24 год', 'mg/24 h')
const MGL = t('мг/л', 'mg/L')
const MM2 = t('мм²', 'mm²')

const shown = (value: number): string => String(Math.round(value * 10) / 10)

/** "−62 %" of the baseline, in both languages. */
const change = (uk: string, en: string, from: number, to: number): Text2 => {
  const percent = ((to - from) / from) * 100
  const sign = percent < 0 ? '−' : percent > 0 ? '+' : ''
  const size = shown(Math.abs(percent))
  return t(`${uk}: ${sign}${size.replace('.', ',')} %`, `${en}: ${sign}${size}%`)
}

const LUGANO = source(
  'Cheson B.D. et al. The Lugano classification. J Clin Oncol, 2014',
  pubmed(25113753),
  'Категорії відповіді за ПЕТ-КТ і за КТ; таблицю звірено з передруком у NCCN B-Cell Lymphomas 4.2026 (NHODG-C)',
  'Response categories by PET-CT and by CT; checked against the reprint in NCCN B-Cell Lymphomas 4.2026 (NHODG-C)',
)

const luganoPet: Score = {
  id: 'lugano-pet-response',
  section: 'risk',
  title: t('Відповідь лімфоми за ПЕТ-КТ (Lugano)', 'Lymphoma response by PET-CT (Lugano)'),
  purpose: t(
    'Метаболічна відповідь для лімфом, що накопичують ФДГ. Порівнюють із вихідним ПЕТ-КТ.',
    'Metabolic response in FDG-avid lymphoma, compared with the baseline PET-CT.',
  ),
  fields: [
    select(
      'deauville',
      'Найвищий бал Довіль у колишніх вогнищах',
      'Highest Deauville score at the original sites',
      [
        ['1', '1: накопичення немає', '1: no uptake'],
        ['2', '2: не вище за середостіння', '2: no more than mediastinum'],
        [
          '3',
          '3: вище за середостіння, але не вище за печінку',
          '3: above mediastinum, no more than liver',
        ],
        ['4', '4: помірно вище за печінку', '4: moderately above liver'],
        ['5', '5: значно вище за печінку', '5: markedly above liver'],
      ],
    ),
    select(
      'uptake',
      'Накопичення порівняно з вихідним',
      'Uptake compared with baseline',
      [
        ['less', 'Зменшилося', 'Lower'],
        ['same', 'Суттєво не змінилося', 'No significant change'],
        ['more', 'Посилилося', 'Higher'],
      ],
      t('Потрібно лише для балів 4 і 5', 'Needed only for scores 4 and 5'),
    ),
    check(
      'newLesion',
      'Нові вогнища, схожі на лімфому',
      'New foci consistent with lymphoma',
      t('Не інфекція і не запалення', 'Not infection or inflammation'),
    ),
    check(
      'marrow',
      'Нові або повторні вогнища в кістковому мозку',
      'New or recurrent foci in the bone marrow',
    ),
  ],
  compute: (values) => {
    if (on(values, 'newLesion') || on(values, 'marrow')) {
      return verdict(
        'Метаболічне прогресування',
        'Progressive metabolic disease',
        'red',
        t(
          'Причина: нові вогнища. Якщо їхня природа сумнівна, потрібна біопсія або повторне дослідження.',
          'Because of new foci. If their nature is uncertain, a biopsy or an interval scan is needed.',
        ),
      )
    }
    const score = Number(values.deauville)
    if (!(score >= 1)) return null
    if (score <= 3) {
      return verdict(
        'Повна метаболічна відповідь',
        'Complete metabolic response',
        'green',
        t(
          'Залишкове утворення на КТ цьому не суперечить.',
          'A residual mass on CT does not contradict it.',
        ),
        ...(score === 3
          ? [
              t(
                'Бал 3 зазвичай означає добрий прогноз при стандартному лікуванні. Якщо за результатом планують скоротити лікування, його обережніше вважати недостатньою відповіддю.',
                'A score of 3 usually carries a good prognosis with standard treatment. If treatment would be de-escalated on it, it is safer to call the response inadequate.',
              ),
            ]
          : []),
      )
    }
    switch (values.uptake) {
      case 'less':
        return verdict(
          'Часткова метаболічна відповідь',
          'Partial metabolic response',
          'yellow',
          t(
            'Посеред лікування це означає, що пухлина відповідає. Після завершення лікування це може бути залишкова хвороба.',
            'During treatment it means the disease is responding. At the end of treatment it may be residual disease.',
          ),
        )
      case 'same':
        return verdict('Метаболічної відповіді немає', 'No metabolic response', 'orange')
      case 'more':
        return verdict('Метаболічне прогресування', 'Progressive metabolic disease', 'red')
      default:
        return null
    }
  },
  sources: [
    LUGANO,
    source(
      'Lugano classification and FDG-PET/CT, brief review. Blood Res, 2022',
      pmc(9057662),
      'Таблиця 3: метаболічна відповідь за шкалою Довіль',
      'Table 3: metabolic response by the Deauville scale',
    ),
  ],
  caveat: t(
    'Після хіміотерапії та факторів росту кістковий мозок і селезінка можуть накопичувати ФДГ дифузно: це не прогресування.',
    'After chemotherapy and growth factors the marrow and spleen may take up FDG diffusely: this is not progression.',
  ),
}

const luganoCt: Score = {
  id: 'lugano-ct-response',
  section: 'risk',
  title: t('Відповідь лімфоми за КТ (Lugano)', 'Lymphoma response by CT (Lugano)'),
  purpose: t(
    'Для лімфом, що не накопичують ФДГ, або коли ПЕТ-КТ недоступний.',
    'For lymphoma that is not FDG-avid, or when PET-CT is unavailable.',
  ),
  fields: [
    number(
      'before',
      'Сума добутків діаметрів до лікування',
      'Sum of the products of diameters before treatment',
      MM2,
      1,
      t(
        'До 6 найбільших вогнищ: довгу вісь кожного помножити на коротку й додати',
        'Up to 6 largest lesions: multiply the long axis of each by the short one and add up',
      ),
    ),
    number('now', 'Та сама сума зараз', 'The same sum now', MM2),
    check(
      'nodesNormal',
      'Усі цільові лімфовузли не більші за 1,5 см, позалімфатичних вогнищ немає',
      'All target nodes are 1.5 cm or less and there are no extralymphatic lesions',
    ),
    select(
      'spleen',
      'Селезінка',
      'Spleen',
      [
        ['normal', 'Нормальна', 'Normal'],
        [
          'half',
          'Збільшення зменшилося більш ніж наполовину',
          'The enlargement has shrunk by more than half',
        ],
        [
          'large',
          'Збільшена, зменшилася менше або не змінилася',
          'Enlarged, shrunk less or unchanged',
        ],
        ['worse', 'Знову збільшилася або стала більшою', 'Enlarged again or larger'],
      ],
      t(
        'Прогресування: приріст понад 50 % від попереднього збільшення; якщо селезінка була нормальною — щонайменше 2 см',
        'Progression: growth of more than 50% of the earlier enlargement; if the spleen was normal, at least 2 cm',
      ),
    ),
    select('other', 'Інші, невимірювані вогнища', 'Other, non-measured lesions', [
      ['none', 'Немає', 'None'],
      ['stable', 'Є, але не збільшилися', 'Present but not larger'],
      ['worse', 'Явно збільшилися', 'Clearly larger'],
    ]),
    select('marrow', 'Кістковий мозок', 'Bone marrow', [
      ['clear', 'Не уражений', 'Not involved'],
      ['involved', 'Уражений, як і раніше', 'Involved, as before'],
      ['unknown', 'Був уражений, повторно не досліджено', 'Was involved, not re-examined'],
      ['worse', 'Нове або повторне ураження', 'New or recurrent involvement'],
    ]),
    check(
      'nodeGrowth',
      'Одне з вогнищ виросло',
      'One of the lesions has grown',
      t(
        'Довга вісь понад 1,5 см, добуток діаметрів зріс на 50 % і більше від найменшого, а одна з осей — на 0,5 см (для вогнищ до 2 см) або на 1 см (для більших)',
        'Long axis above 1.5 cm, the product of diameters up by 50% or more from its lowest, and one axis up by 0.5 cm (lesions up to 2 cm) or 1 cm (larger ones)',
      ),
    ),
    check(
      'newLesion',
      'Нове вогнище',
      'A new lesion',
      t(
        'Лімфовузол понад 1,5 см, позавузлове понад 1 см або менше, якщо воно безсумнівно є лімфомою',
        'A node above 1.5 cm, an extranodal lesion above 1 cm, or smaller if it is unequivocally lymphoma',
      ),
    ),
  ],
  compute: (values) => {
    const progression = [
      on(values, 'newLesion') && t('Причина: нове вогнище.', 'Because of a new lesion.'),
      on(values, 'nodeGrowth') &&
        t('Причина: ріст окремого вогнища.', 'Because a lesion has grown.'),
      values.spleen === 'worse' && t('Причина: селезінка.', 'Because of the spleen.'),
      values.other === 'worse' &&
        t('Причина: невимірювані вогнища.', 'Because of the non-measured lesions.'),
      values.marrow === 'worse' && t('Причина: кістковий мозок.', 'Because of the bone marrow.'),
    ].filter((note): note is Text2 => note !== false)
    if (progression.length > 0) {
      return verdict('Прогресування', 'Progressive disease', 'red', ...progression)
    }
    const before = num(values, 'before')
    const now = num(values, 'now')
    const { spleen, other, marrow } = values
    if (before === undefined || before <= 0 || now === undefined) return null
    if (!spleen || !other || !marrow) return null

    const size = change('Сума добутків діаметрів', 'Sum of the products of diameters', before, now)
    if (on(values, 'nodesNormal') && spleen === 'normal' && other === 'none') {
      if (marrow === 'clear') return verdict('Повна відповідь', 'Complete response', 'green', size)
      if (marrow === 'unknown') {
        return verdict(
          'Часткова відповідь, поки не перевірено кістковий мозок',
          'Partial response until the bone marrow is checked',
          'yellow',
          size,
          t(
            'За розмірами вогнищ це повна відповідь. Щоб її підтвердити, потрібен нормальний кістковий мозок.',
            'By lesion size this is a complete response. A normal bone marrow is needed to confirm it.',
          ),
        )
      }
    }
    if (now <= before * 0.5 && spleen !== 'large') {
      return verdict('Часткова відповідь', 'Partial response', 'yellow', size)
    }
    return verdict('Стабілізація', 'Stable disease', 'orange', size)
  },
  sources: [LUGANO],
  caveat: t(
    'Лімфоми, що накопичують ФДГ, оцінюють за ПЕТ-КТ. Прогресування рахують від найменшого розміру за весь час, а не від вихідного.',
    'FDG-avid lymphoma is assessed by PET-CT. Progression is counted from the smallest size ever reached, not from baseline.',
  ),
}

/** What is left of the baseline, rounded so that exactly a tenth is not missed by a float. */
const share = (now: number, before: number): number => Math.round((now / before) * 1e6) / 1e6

/** Below these the marker is too low to follow, and the next one is used instead. */
const MEASURABLE = { serum: 10, urine: 200, flc: 100 }

function myelomaProgression(values: Values): Text2[] {
  const found: Text2[] = []
  const rise = (key: string) => {
    const now = num(values, `${key}Now`)
    // Without a separate lowest value the baseline is the only one there is to compare with.
    const lowest = num(values, `${key}Low`) ?? num(values, `${key}Before`)
    if (now === undefined || lowest === undefined) return undefined
    return { by: now - lowest, lowest, quarter: now >= lowest * 1.25 }
  }
  const serum = rise('serum')
  if (serum && ((serum.quarter && serum.by >= 5) || (serum.lowest >= 50 && serum.by >= 10))) {
    found.push(t('Причина: ріст М-білка в крові.', 'Because serum M-protein has risen.'))
  }
  const urine = rise('urine')
  if (urine && urine.quarter && urine.by >= 200) {
    found.push(t('Причина: ріст М-білка в сечі.', 'Because urine M-protein has risen.'))
  }
  const flc = rise('flc')
  if (
    flc &&
    flc.quarter &&
    flc.by > 100 &&
    (num(values, 'serumBefore') ?? 0) < MEASURABLE.serum &&
    (num(values, 'urineBefore') ?? 0) < MEASURABLE.urine
  ) {
    found.push(
      t(
        'Причина: ріст різниці вільних легких ланцюгів.',
        'Because the free light chain difference has risen.',
      ),
    )
  }
  if (values.plasmacytoma === 'worse') {
    found.push(
      t(
        'Причина: нове або більше вогнище чи плазмоцитома.',
        'Because of a new or larger lesion or plasmacytoma.',
      ),
    )
  }
  return found
}

/** 4 VGPR, 3 partial, 2 minimal, 0 none; undefined while a needed value is missing. */
function myelomaMarkers(values: Values): { depth: number; notes: Text2[] } | undefined {
  const [serum0, serum] = [num(values, 'serumBefore'), num(values, 'serumNow')]
  const [urine0, urine] = [num(values, 'urineBefore'), num(values, 'urineNow')]
  if (serum0 === undefined || urine0 === undefined) return undefined
  const bySerum = serum0 >= MEASURABLE.serum
  const byUrine = urine0 >= MEASURABLE.urine

  if (!bySerum && !byUrine) {
    const [flc0, flc] = [num(values, 'flcBefore'), num(values, 'flcNow')]
    if (flc0 === undefined || flc0 < MEASURABLE.flc || flc === undefined) return undefined
    const left = share(flc, flc0)
    return {
      depth: left <= 0.1 ? 4 : left <= 0.5 ? 3 : 0,
      notes: [change('Різниця вільних легких ланцюгів', 'Free light chain difference', flc0, flc)],
    }
  }

  if ((bySerum && serum === undefined) || urine === undefined) return undefined
  const notes: Text2[] = []
  if (bySerum) notes.push(change('М-білок у крові', 'Serum M-protein', serum0, serum!))
  if (byUrine) notes.push(change('М-білок у сечі', 'Urine M-protein', urine0, urine))
  const serumLeft = bySerum ? share(serum!, serum0) : 0
  const urineLeft = byUrine ? share(urine, urine0) : 0

  if (serumLeft <= 0.1 && urine < 100) return { depth: 4, notes }
  if (serumLeft <= 0.5 && (!byUrine || urineLeft <= 0.1 || urine < 200)) return { depth: 3, notes }
  if (serumLeft <= 0.75 && urineLeft <= 0.5) return { depth: 2, notes }
  return { depth: 0, notes }
}

const CONFIRM = t(
  'Щоб відповідь вважалася підтвердженою, потрібен ще один такий самий результат аналізів до початку нового лікування. Кістковий мозок повторювати не треба.',
  'For the response to count as confirmed, the blood and urine results must be repeated once more before any new treatment. The bone marrow need not be repeated.',
)

const imwg: Score = {
  id: 'imwg-response',
  section: 'risk',
  title: t('Відповідь множинної мієломи (IMWG)', 'Multiple myeloma response (IMWG)'),
  purpose: t(
    'Від строгої повної відповіді до прогресування за М-білком, легкими ланцюгами й кістковим мозком.',
    'From stringent complete response to progression, by M-protein, light chains and bone marrow.',
  ),
  fields: [
    number(
      'serumBefore',
      'М-білок у крові до лікування',
      'Serum M-protein before treatment',
      GL,
      0.1,
      t('Немає — 0', 'None: 0'),
    ),
    number('serumNow', 'М-білок у крові зараз', 'Serum M-protein now', GL, 0.1),
    number(
      'serumLow',
      'Найменший М-білок у крові за час лікування',
      'Lowest serum M-protein on treatment',
      GL,
      0.1,
      t('Для прогресування; можна пропустити', 'For progression; optional'),
    ),
    number(
      'urineBefore',
      'М-білок у добовій сечі до лікування',
      '24-hour urine M-protein before treatment',
      MG24,
      1,
      t('Немає — 0', 'None: 0'),
    ),
    number('urineNow', 'М-білок у добовій сечі зараз', '24-hour urine M-protein now', MG24),
    number(
      'urineLow',
      'Найменший М-білок у сечі за час лікування',
      'Lowest urine M-protein on treatment',
      MG24,
      1,
      t('Для прогресування; можна пропустити', 'For progression; optional'),
    ),
    number(
      'flcBefore',
      'Різниця вільних легких ланцюгів до лікування',
      'Free light chain difference before treatment',
      MGL,
      1,
      t(
        'Уражений ланцюг мінус неуражений. Потрібна, лише якщо М-білок у крові менший за 10 г/л, а в сечі менший за 200 мг/24 год',
        'Involved minus uninvolved chain. Needed only if serum M-protein is below 10 g/L and urine below 200 mg/24 h',
      ),
    ),
    number(
      'flcNow',
      'Різниця вільних легких ланцюгів зараз',
      'Free light chain difference now',
      MGL,
    ),
    number(
      'flcLow',
      'Найменша різниця за час лікування',
      'Lowest difference on treatment',
      MGL,
      1,
      t('Для прогресування; можна пропустити', 'For progression; optional'),
    ),
    select('fixation', 'Імунофіксація крові й сечі', 'Serum and urine immunofixation', [
      ['negative', 'Негативна в обох', 'Negative in both'],
      ['positive', 'Позитивна хоча б в одній', 'Positive in at least one'],
      ['unknown', 'Не виконана', 'Not done'],
    ]),
    select(
      'marrow',
      'Плазматичні клітини в аспіраті кісткового мозку',
      'Plasma cells in the marrow aspirate',
      [
        ['low', 'Менше 5 %', 'Below 5%'],
        ['high', '5 % і більше', '5% or more'],
        ['unknown', 'Не досліджено', 'Not examined'],
      ],
    ),
    select('plasmacytoma', 'М’якотканинні плазмоцитоми', 'Soft tissue plasmacytomas', [
      ['none', 'Не було або зникли', 'Never present, or gone'],
      ['half', 'Зменшилися на 50 % і більше', 'Smaller by 50% or more'],
      ['quarter', 'Зменшилися на 25–49 %', 'Smaller by 25–49%'],
      ['same', 'Зменшилися менше або не змінилися', 'Smaller by less, or unchanged'],
      [
        'worse',
        'Нові або більші, чи нове вогнище в кістках',
        'New or larger, or a new bone lesion',
      ],
    ]),
    check(
      'ratio',
      'Співвідношення вільних легких ланцюгів нормальне',
      'The free light chain ratio is normal',
      t('0,26–1,65', '0.26–1.65'),
    ),
    check(
      'clone',
      'У трепанобіоптаті немає клональних клітин за імуногістохімією',
      'No clonal cells on immunohistochemistry of the marrow biopsy',
    ),
  ],
  compute: (values) => {
    const progression = myelomaProgression(values)
    if (progression.length > 0) {
      return verdict(
        'Прогресування',
        'Progressive disease',
        'red',
        ...progression,
        t(
          'Окремо оцініть клінічний рецидив: кальцій, креатинін, гемоглобін, кістки.',
          'Assess clinical relapse separately: calcium, creatinine, haemoglobin, bones.',
        ),
      )
    }
    const { fixation, marrow, plasmacytoma } = values
    const markers = myelomaMarkers(values)
    if (!fixation || !marrow || !plasmacytoma || markers === undefined) return null
    const { depth, notes } = markers

    const byChains =
      num(values, 'serumBefore')! < MEASURABLE.serum &&
      num(values, 'urineBefore')! < MEASURABLE.urine
    const clear =
      fixation === 'negative' &&
      plasmacytoma === 'none' &&
      depth >= 3 &&
      (!byChains || on(values, 'ratio'))
    if (clear && marrow === 'low') {
      return on(values, 'ratio') && on(values, 'clone')
        ? verdict(
            'Строга повна відповідь (sCR)',
            'Stringent complete response (sCR)',
            'green',
            ...notes,
            CONFIRM,
          )
        : verdict('Повна відповідь (CR)', 'Complete response (CR)', 'green', ...notes, CONFIRM)
    }
    const allowed =
      plasmacytoma === 'none' ? 4 : plasmacytoma === 'half' ? 3 : plasmacytoma === 'quarter' ? 2 : 0
    // Electrophoresis without a band is a very good response even if immunofixation still sees one.
    const noBand = !byChains && num(values, 'serumNow') === 0 && num(values, 'urineNow') === 0
    const reached = Math.min(noBand ? 4 : depth, allowed)
    const extra: Text2[] = []
    if (clear && marrow === 'unknown') {
      extra.push(
        t(
          'Імунофіксація негативна. Повну відповідь можна встановити лише після дослідження кісткового мозку.',
          'Immunofixation is negative. A complete response can be stated only after a bone marrow examination.',
        ),
      )
    }
    if (reached < depth) {
      extra.push(
        t(
          'Категорію знизили плазмоцитоми: вони зменшилися менше, ніж М-білок.',
          'The plasmacytomas lower the category: they have shrunk less than the M-protein.',
        ),
      )
    }
    const all = [...notes, ...extra]
    if (reached >= 4) {
      return verdict(
        'Дуже добра часткова відповідь (VGPR)',
        'Very good partial response (VGPR)',
        'green',
        ...all,
        CONFIRM,
      )
    }
    if (reached === 3)
      return verdict('Часткова відповідь (PR)', 'Partial response (PR)', 'yellow', ...all, CONFIRM)
    if (reached === 2)
      return verdict(
        'Мінімальна відповідь (MR)',
        'Minimal response (MR)',
        'orange',
        ...all,
        CONFIRM,
      )
    return verdict('Стабілізація (SD)', 'Stable disease (SD)', 'orange', ...all)
  },
  sources: [
    source(
      'Kumar S. et al. IMWG consensus criteria for response and minimal residual disease. Lancet Oncol, 2016',
      pubmed(27511158),
      'Критерії відповіді та прогресування; таблицю звірено з передруком у NCCN Multiple Myeloma 1.2027 (MYEL-F)',
      'Response and progression criteria; checked against the reprint in NCCN Multiple Myeloma 1.2027 (MYEL-F)',
    ),
  ],
  caveat: t(
    'Даратумумаб та ізатуксимаб самі дають слабку смугу IgG-каппа на імунофіксації. При IgG-каппа мієломі її можна сплутати із залишковим М-білком. Тут не враховано випадок, коли хворобу можна виміряти лише в кістковому мозку.',
    'Daratumumab and isatuximab themselves give a faint IgG kappa band on immunofixation. In IgG kappa myeloma it can be mistaken for residual M-protein. Disease measurable only in the bone marrow is not covered here.',
  ),
}

const cmlMilestones: Score = {
  id: 'eln-cml-milestones',
  section: 'risk',
  title: t(
    'Відповідь ХМЛ на інгібітор тирозинкінази (ELN 2025)',
    'CML response to a kinase inhibitor (ELN 2025)',
  ),
  purpose: t(
    'Чи достатньо знизився BCR::ABL1 на 3, 6 і 12 місяці та пізніше.',
    'Whether BCR::ABL1 has fallen enough at 3, 6 and 12 months and later.',
  ),
  fields: [
    select('month', 'Скільки триває лікування', 'Time on treatment', [
      ['3', '3 місяці', '3 months'],
      ['6', '6 місяців', '6 months'],
      ['12', '12 місяців', '12 months'],
      ['later', 'Понад 12 місяців', 'More than 12 months'],
    ]),
    number(
      'bcr',
      'BCR::ABL1 за міжнародною шкалою',
      'BCR::ABL1 on the International Scale',
      PERCENT,
      0.001,
    ),
    check(
      'confirmed',
      'Понад 10 % підтверджено повторно через 1–3 місяці',
      'Above 10% confirmed again after 1–3 months',
      t('Лише для аналізу на 3 місяці', 'Only for the 3-month result'),
    ),
    check(
      'mutation',
      'Мутація BCR::ABL1, стійка до препарату, або нові хромосомні зміни високого ризику',
      'A resistant BCR::ABL1 mutation or new high-risk chromosome changes',
    ),
    check(
      'lost',
      'Втрачено досягнуту раніше відповідь',
      'A response reached earlier has been lost',
      t(
        'Крім втрати лише великої молекулярної відповіді (понад 0,1 %, але не більше 1 %)',
        'Other than loss of a major molecular response alone (above 0.1% but no more than 1%)',
      ),
    ),
  ],
  compute: (values) => {
    const bcr = num(values, 'bcr')
    const { month } = values
    if (bcr === undefined || !month) return null
    const poor = (...notes: Text2[]) =>
      verdict(
        'Несприятлива: високий ризик резистентності',
        'Unfavourable: high risk of resistance',
        'red',
        ...notes,
        t(
          'Зазвичай краще змінити препарат. Спершу перевірте, чи хворий його приймає, взаємодії та мутації BCR::ABL1.',
          'Switching the drug is usually preferred. First check adherence, interactions and BCR::ABL1 mutations.',
        ),
      )
    if (on(values, 'mutation') || on(values, 'lost')) return poor()
    const warning = (...notes: Text2[]) =>
      verdict(
        'Попередження: можлива резистентність',
        'Warning: possible resistance',
        'yellow',
        ...notes,
        t(
          'Може знадобитися зміна препарату. Перевірте прийом ліків і взаємодії, повторіть аналіз.',
          'A switch may become necessary. Check adherence and interactions and repeat the test.',
        ),
      )
    const good = () =>
      verdict(
        'Сприятлива: лікування продовжити',
        'Favourable: continue treatment',
        'green',
        t(
          'Ризик резистентності низький, змінювати препарат не потрібно.',
          'The risk of resistance is low and no switch is needed.',
        ),
      )

    if (month === '3') {
      if (bcr <= 10) return good()
      return on(values, 'confirmed')
        ? poor()
        : warning(t('Повторіть аналіз через 1–3 місяці.', 'Repeat the test after 1–3 months.'))
    }
    if (month === '6') return bcr <= 1 ? good() : bcr <= 10 ? warning() : poor()
    if (bcr <= 0.1) return good()
    if (bcr <= 1) return warning()
    return bcr <= 10
      ? poor(
          t(
            'При 1–10 % рішення індивідуальне: у частини хворих, зокрема літніх, довгострокова виживаність лишається доброю й без зміни препарату.',
            'At 1–10% the decision is individual: some patients, older ones in particular, keep good long-term survival without a switch.',
          ),
        )
      : poor()
  },
  sources: [
    source(
      '2025 European LeukemiaNet recommendations for the management of chronic myeloid leukaemia. Leukemia, 2025',
      pmc(12310532),
      'Таблиця 4 і пояснення до неї',
      'Table 4 and the text explaining it',
    ),
  ],
  caveat: t(
    'Рубежі показують ризик резистентності. Вони не стосуються заміни препарату через побічну дію. Щоб колись спробувати відмінити лікування, потрібна глибша відповідь: BCR::ABL1 не більше 0,01 %.',
    'The milestones show the risk of resistance. They do not apply to a switch for side effects. An attempt to stop treatment one day needs a deeper response: BCR::ABL1 of 0.01% or less.',
  ),
}

const amlResponse: Score = {
  id: 'eln-aml-response',
  section: 'risk',
  title: t('Відповідь ГМЛ на лікування (ELN 2022)', 'AML response to treatment (ELN 2022)'),
  purpose: t(
    'Повна ремісія, ремісія з неповним відновленням крові, часткова ремісія чи рецидив.',
    'Complete remission, remission with incomplete recovery, partial remission or relapse.',
  ),
  fields: [
    number(
      'blasts',
      'Бласти в кістковому мозку зараз',
      'Bone marrow blasts now',
      PERCENT,
      0.1,
      t('Щонайменше 200 клітин в аспіраті', 'At least 200 cells in the aspirate'),
    ),
    number(
      'blastsBefore',
      'Бласти до лікування',
      'Blasts before treatment',
      PERCENT,
      0.1,
      t('Лише для часткової ремісії', 'Only for partial remission'),
    ),
    number('anc', 'Нейтрофіли', 'Neutrophils', G9, 0.1),
    number('platelets', 'Тромбоцити', 'Platelets', G9),
    check(
      'disease',
      'Бласти в крові, палички Ауера або позакістковомозкове ураження',
      'Blasts in the blood, Auer rods or extramedullary disease',
    ),
    check('transfusion', 'Потребує трансфузій', 'Needs transfusions'),
    check('hadRemission', 'Раніше вже була повна ремісія', 'Was in complete remission before'),
    select('mrd', 'Мінімальна залишкова хвороба', 'Measurable residual disease', [
      ['unknown', 'Не визначали', 'Not tested'],
      ['negative', 'Негативна', 'Negative'],
      ['positive', 'Позитивна', 'Positive'],
    ]),
  ],
  compute: (values) => {
    const blasts = num(values, 'blasts')
    const anc = num(values, 'anc')
    const platelets = num(values, 'platelets')
    if (blasts === undefined || anc === undefined || platelets === undefined) return null
    const disease = on(values, 'disease')
    if (on(values, 'hadRemission') && (blasts >= 5 || disease)) {
      return verdict(
        'Рецидив',
        'Relapse',
        'red',
        t(
          'Спершу виключіть відновлення кровотворення після хіміотерапії: тоді бластів теж може бути 5 % і більше.',
          'First rule out marrow regeneration after chemotherapy: blasts may then also be 5% or more.',
        ),
      )
    }
    const fullCounts = anc >= 1 && platelets >= 100
    if (blasts < 5 && !disease) {
      const mrd: Text2[] =
        values.mrd === 'negative'
          ? [t('Залишкової хвороби не виявлено.', 'No measurable residual disease.')]
          : values.mrd === 'positive'
            ? [
                t(
                  'Є залишкова хвороба: ризик рецидиву вищий.',
                  'Residual disease is present: the risk of relapse is higher.',
                ),
              ]
            : []
      if (fullCounts && !on(values, 'transfusion')) {
        return verdict('Повна ремісія (CR)', 'Complete remission (CR)', 'green', ...mrd)
      }
      if (anc >= 0.5 && platelets >= 50) {
        return verdict(
          'Повна ремісія з частковим відновленням крові (CRh)',
          'Complete remission with partial haematologic recovery (CRh)',
          'green',
          ...mrd,
        )
      }
      if (!on(values, 'transfusion') && (anc >= 1 || platelets >= 100)) {
        return verdict(
          'Повна ремісія з неповним відновленням крові (CRi)',
          'Complete remission with incomplete recovery (CRi)',
          'green',
          ...mrd,
        )
      }
      return verdict(
        'Морфологічно вільний від лейкемії стан (MLFS)',
        'Morphologic leukaemia-free state (MLFS)',
        'yellow',
        t(
          'Бластів менше 5 %, але кров ще не відновилася. Це ще не ремісія: повторіть загальний аналіз крові.',
          'Blasts are below 5% but the blood has not recovered. This is not yet remission: repeat the blood count.',
        ),
        ...mrd,
      )
    }
    const before = num(values, 'blastsBefore')
    if (!disease && fullCounts && blasts <= 25) {
      if (before === undefined) return null
      if (blasts <= before * 0.5)
        return verdict('Часткова ремісія (PR)', 'Partial remission (PR)', 'yellow')
    }
    return verdict(
      'Ремісії немає',
      'No remission',
      'red',
      t(
        'Первинно резистентною лейкемію називають, якщо ремісії немає після двох курсів інтенсивної індукції.',
        'Leukaemia is called primary refractory when there is no remission after two courses of intensive induction.',
      ),
    )
  },
  sources: [
    source(
      'Döhner H. et al. Diagnosis and management of AML in adults: 2022 ELN recommendations. Blood, 2022',
      pubmed(35797463),
      'Категорії відповіді; звірено з викладом у NCCN Acute Myeloid Leukemia 5.2026 (AML-I)',
      'Response categories; checked against NCCN Acute Myeloid Leukemia 5.2026 (AML-I)',
    ),
  ],
  caveat: t(
    'Критерії створено для інтенсивної хіміотерапії. Для гострої промієлоцитарної лейкемії вони не підходять: там відповідь оцінюють молекулярно після консолідації.',
    'The criteria were made for intensive chemotherapy. They do not suit acute promyelocytic leukaemia, where response is judged by molecular tests after consolidation.',
  ),
}

export const RESPONSE_SCORES: Score[] = [luganoPet, luganoCt, imwg, amlResponse, cmlMilestones]
