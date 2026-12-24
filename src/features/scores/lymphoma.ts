import {
  G9,
  GL,
  YEARS,
  check,
  group,
  num,
  number,
  on,
  pmc,
  pointScore,
  pubmed,
  select,
  source,
  t,
  tick,
  verdict,
} from './build'
import type { Outcome, Score, Text2 } from './types'

/* Staging and response common to all lymphomas, and the scores of single lymphomas and CLL. */

const NCCN_B = source(
  'NCCN Guidelines: B-Cell Lymphomas, 4.2026',
  'https://www.nccn.org/professionals/physician_gls/pdf/b-cell.pdf',
  'Таблиця',
  'The table',
)
const NCCN_CLL = source(
  'NCCN Guidelines: Chronic Lymphocytic Leukemia / Small Lymphocytic Lymphoma',
  'https://www.nccn.org/professionals/physician_gls/pdf/cll.pdf',
  'Таблиця стадій',
  'The staging table',
)
const NCCN_HODGKIN = source(
  'NCCN Guidelines: Hodgkin Lymphoma',
  'https://www.nccn.org/professionals/physician_gls/pdf/hodgkins.pdf',
  'Таблиця',
  'The table',
)

// ── Every lymphoma ───────────────────────────────────────────────────────────────────────────

const LUGANO_STAGES: Record<string, () => Outcome> = {
  one: () => verdict('Стадія I — обмежена', 'Stage I, limited', 'green'),
  oneE: () => verdict('Стадія IE — обмежена', 'Stage IE, limited', 'green'),
  two: () => verdict('Стадія II — обмежена', 'Stage II, limited', 'yellow'),
  twoE: () => verdict('Стадія IIE — обмежена', 'Stage IIE, limited', 'yellow'),
  three: () => verdict('Стадія III — поширена', 'Stage III, advanced', 'orange'),
  four: () => verdict('Стадія IV — поширена', 'Stage IV, advanced', 'red'),
}

const lugano: Score = {
  id: 'lugano-stage',
  section: 'risk',
  title: t(
    'Стадія лімфоми (Ann Arbor, перегляд Lugano 2014)',
    'Lymphoma stage (Ann Arbor, Lugano 2014)',
  ),
  purpose: t(
    'Наскільки поширилася лімфома за позитронно-емісійною або комп’ютерною томографією',
    'How far the lymphoma has spread on PET-CT or CT',
  ),
  fields: [
    select(
      'extent',
      'Де є ураження',
      'Where the disease is',
      [
        [
          'one',
          'Один лімфатичний вузол або одна група сусідніх вузлів',
          'One node or one group of adjacent nodes',
        ],
        [
          'oneE',
          'Одне вогнище поза лімфатичними вузлами, вузли не уражені',
          'A single extranodal lesion without nodal involvement',
        ],
        [
          'two',
          'Дві групи вузлів або більше по один бік діафрагми',
          'Two or more nodal groups on the same side of the diaphragm',
        ],
        [
          'twoE',
          'Вузли по один бік діафрагми й сусідній орган, куди лімфома проросла з них',
          'Nodes on one side of the diaphragm with limited contiguous extranodal involvement',
        ],
        [
          'three',
          'Вузли по обидва боки діафрагми або вузли над діафрагмою й селезінка',
          'Nodes on both sides of the diaphragm, or above it with spleen involvement',
        ],
        [
          'four',
          'Орган поза лімфатичною системою, не суміжний з ураженими вузлами',
          'Non-contiguous extralymphatic involvement',
        ],
      ],
      t(
        'Мигдалики, кільце Вальдеєра й селезінку вважають лімфатичною тканиною',
        'Tonsils, Waldeyer’s ring and the spleen count as nodal tissue',
      ),
    ),
    check(
      'bulky',
      'Є велика пухлинна маса',
      'Bulky disease',
      t(
        'Для лімфоми Ходжкіна — 10 см або більше чи понад третину ширини грудної клітки; для інших лімфом єдиної межі немає',
        'In Hodgkin lymphoma 10 cm or more, or over a third of the chest width; no single limit for the others',
      ),
    ),
  ],
  compute: (values) => {
    const stage = typeof values.extent === 'string' ? LUGANO_STAGES[values.extent] : undefined
    if (!stage) return null
    const outcome = stage()
    const notes: Text2[] = []
    if (on(values, 'bulky') && (values.extent === 'two' || values.extent === 'twoE')) {
      notes.push(
        t(
          'Стадія II з великою масою: лікувати її як обмежену чи як поширену, вирішують за типом лімфоми й чинниками прогнозу.',
          'Stage II bulky: whether to treat it as limited or advanced depends on the histology and prognostic factors.',
        ),
      )
    }
    return { ...outcome, notes }
  },
  sources: [
    source(
      'Cheson BD et al. Recommendations for initial evaluation, staging, and response assessment of Hodgkin and non-Hodgkin lymphoma: the Lugano classification. J Clin Oncol 2014;32:3059–68',
      pubmed(25113753),
      'Таблиця стадій за відтворенням у NCCN B-Cell Lymphomas 4.2026 (ST-5)',
      'The staging table as reproduced in NCCN B-Cell Lymphomas 4.2026 (ST-5)',
    ),
  ],
  caveat: t(
    'Літери A і B залишили тільки для лімфоми Ходжкіна. B означає гарячку понад 38 °C, рясну нічну пітливість або втрату понад 10% маси за 6 місяців. Для лімфом шкіри й шлунка є власні системи стадій.',
    'The letters A and B are kept only for Hodgkin lymphoma. B means fever above 38 °C, drenching night sweats or loss of over 10% of weight in 6 months. Skin and gastric lymphomas have their own staging.',
  ),
}

const DEAUVILLE: Record<string, () => Outcome> = {
  '1': () => verdict('1 — повна метаболічна відповідь', '1: complete metabolic response', 'green'),
  '2': () => verdict('2 — повна метаболічна відповідь', '2: complete metabolic response', 'green'),
  '3': () =>
    verdict(
      '3 — зазвичай повна метаболічна відповідь',
      '3: usually a complete metabolic response',
      'yellow',
      t(
        'Після стандартного лікування прогноз зазвичай добрий. Якщо за протоколом лікування планують скоротити, частина досліджень вважає 3 бали недостатньою відповіддю.',
        'The outlook is usually good after standard treatment. Where treatment is to be reduced, some trials count 3 as an inadequate response.',
      ),
    ),
  '4': () =>
    verdict(
      '4 — активна пухлина ймовірна',
      '4: active disease likely',
      'orange',
      t(
        'Порівняйте з початковим дослідженням: якщо накопичення зменшилося, це часткова відповідь. Перш ніж змінювати лікування, за можливості зробіть біопсію.',
        'Compare with baseline: lower uptake means a partial response. Biopsy, if possible, before changing treatment.',
      ),
    ),
  '5': () =>
    verdict(
      '5 — активна пухлина ймовірна',
      '5: active disease likely',
      'red',
      t(
        'Нові вогнища, які може пояснити лімфома, означають прогресування. Перш ніж змінювати лікування, за можливості зробіть біопсію.',
        'New lesions explained by lymphoma mean progression. Biopsy, if possible, before changing treatment.',
      ),
    ),
  X: () =>
    verdict(
      'X — не пов’язано з лімфомою',
      'X: not lymphoma',
      'gray',
      t(
        'Нове накопичення, яке навряд чи спричинене лімфомою: інфекція, запалення, відновлення кісткового мозку.',
        'New uptake unlikely to be lymphoma: infection, inflammation, marrow recovery.',
      ),
    ),
}

const deauville: Score = {
  id: 'deauville',
  section: 'risk',
  title: t(
    'Відповідь лімфоми на позитронно-емісійній томографії (Deauville)',
    'Lymphoma response on PET (Deauville)',
  ),
  purpose: t(
    'Порівнює накопичення радіоактивної глюкози у вогнищі з накопиченням у середостінні й печінці',
    'Compares uptake of radioactive glucose in the lesion with the mediastinum and liver',
  ),
  fields: [
    select('uptake', 'Накопичення в найяскравішому вогнищі', 'Uptake in the brightest lesion', [
      ['1', '1 — накопичення немає', '1: no uptake'],
      ['2', '2 — не вище, ніж у середостінні', '2: no higher than the mediastinum'],
      [
        '3',
        '3 — вище, ніж у середостінні, але не вище, ніж у печінці',
        '3: above the mediastinum but no higher than the liver',
      ],
      ['4', '4 — помірно вище, ніж у печінці', '4: moderately higher than the liver'],
      [
        '5',
        '5 — значно вище, ніж у печінці, або є нові вогнища',
        '5: markedly higher than the liver, or new lesions',
      ],
      [
        'X',
        'X — нове накопичення, навряд чи пов’язане з лімфомою',
        'X: new uptake unlikely to be lymphoma',
      ],
    ]),
  ],
  compute: (values) =>
    typeof values.uptake === 'string' ? (DEAUVILLE[values.uptake]?.() ?? null) : null,
  sources: [
    source(
      'Barrington SF et al. Role of imaging in the staging and response assessment of lymphoma. J Clin Oncol 2014;32:3048–58',
      pubmed(25113771),
      'Шкала за відтворенням у NCCN Hodgkin Lymphoma (HODG-A)',
      'The scale as reproduced in NCCN Hodgkin Lymphoma (HODG-A)',
    ),
  ],
  caveat: t(
    'Після імунотерапії та CAR-T накопичення може тимчасово зрости через запалення, а не через ріст пухлини.',
    'After immunotherapy or CAR T cells uptake may rise for a time from inflammation, not tumour growth.',
  ),
}

// ── Follicular ───────────────────────────────────────────────────────────────────────────────

const GELF: [key: string, uk: string, en: string][] = [
  [
    'threeSites',
    'Три ділянки вузлів або більше, кожна від 3 см',
    'Three or more nodal sites, each 3 cm or more',
  ],
  ['mass', 'Будь-яке вогнище 7 см або більше', 'Any mass of 7 cm or more'],
  [
    'symptoms',
    'Гарячка, рясна нічна пітливість або схуднення',
    'Fever, drenching night sweats or weight loss',
  ],
  ['spleen', 'Збільшена селезінка', 'Enlarged spleen'],
  ['effusion', 'Плевральний випіт або асцит', 'Pleural effusion or ascites'],
  [
    'cytopenia',
    'Лейкоцити менше 1×10⁹/л або тромбоцити менше 100×10⁹/л',
    'White cells below 1×10⁹/L or platelets below 100×10⁹/L',
  ],
  [
    'leukaemia',
    'Понад 5×10⁹/л пухлинних клітин у крові',
    'More than 5×10⁹/L malignant cells in the blood',
  ],
]

const gelf: Score = {
  id: 'gelf',
  section: 'risk',
  title: t(
    'Чи час лікувати фолікулярну лімфому (критерії GELF)',
    'Is it time to treat follicular lymphoma (GELF criteria)',
  ),
  purpose: t(
    'Відрізняє велику пухлинну масу, яку треба лікувати, від малої, за якою можна спостерігати',
    'Tells a high tumour burden that needs treatment from a low one that can be watched',
  ),
  fields: GELF.map(([key, uk, en]) => check(key, uk, en)),
  compute: (values) =>
    GELF.some(([key]) => on(values, key))
      ? verdict(
          'Велика пухлинна маса',
          'High tumour burden',
          'orange',
          t(
            'Виконано щонайменше один критерій: обговоріть початок лікування.',
            'At least one criterion is met: discuss starting treatment.',
          ),
        )
      : verdict(
          'Мала пухлинна маса',
          'Low tumour burden',
          'green',
          t(
            'Якщо скарг немає, при поширеній хворобі прийнятне спостереження без лікування.',
            'Without symptoms, observation without treatment is acceptable in advanced disease.',
          ),
        ),
  sources: [
    source(
      'Brice P et al. Comparison in low-tumor-burden follicular lymphomas between an initial no-treatment policy, prednimustine, or interferon alfa. J Clin Oncol 1997;15:1110–7',
      pubmed(9060552),
      'Першоджерело (резюме)',
      'The original publication (abstract)',
    ),
    NCCN_B,
  ],
}

// ── Early Hodgkin lymphoma ───────────────────────────────────────────────────────────────────

const earlyHodgkin: Score = {
  id: 'hodgkin-early',
  section: 'risk',
  title: t(
    'Чинники ризику при лімфомі Ходжкіна I–II стадії (GHSG, EORTC, NCCN)',
    'Risk factors in stage I–II Hodgkin lymphoma (GHSG, EORTC, NCCN)',
  ),
  purpose: t(
    'Від групи залежить кількість циклів хіміотерапії й потреба в променевій терапії. Три організації рахують по-різному',
    'The group sets the number of chemotherapy cycles and the need for radiotherapy. Three groups count differently',
  ),
  fields: [
    number('ageYears', 'Вік', 'Age', YEARS),
    number(
      'esr',
      'Швидкість осідання еритроцитів',
      'Erythrocyte sedimentation rate',
      t('мм/год', 'mm/h'),
    ),
    number(
      'areas',
      'Кількість уражених ділянок лімфатичних вузлів',
      'Number of involved nodal areas',
    ),
    number(
      'ratio',
      'Відношення ширини пухлини середостіння до ширини грудної клітки',
      'Ratio of mediastinal mass width to chest width',
      undefined,
      0.01,
      t('Якщо пухлини в середостінні немає, введіть 0', 'Enter 0 if there is no mediastinal mass'),
    ),
    check(
      'symptoms',
      'Гарячка, рясна нічна пітливість або схуднення (симптоми B)',
      'Fever, drenching night sweats or weight loss (B symptoms)',
    ),
    check('extranodal', 'Ураження поза лімфатичними вузлами', 'Extranodal disease'),
    check('bulky', 'Вогнище понад 10 см', 'A mass above 10 cm'),
  ],
  compute: (values) => {
    const age = num(values, 'ageYears')
    const esr = num(values, 'esr')
    const areas = num(values, 'areas')
    const ratio = num(values, 'ratio')
    if (age === undefined || esr === undefined || areas === undefined || ratio === undefined)
      return null
    const symptoms = on(values, 'symptoms')
    const esrHigh = esr >= (symptoms ? 30 : 50)
    const verdicts: [name: string, unfavourable: boolean][] = [
      ['GHSG', esrHigh || ratio > 1 / 3 || areas >= 3 || on(values, 'extranodal')],
      ['EORTC', age >= 50 || esrHigh || ratio >= 0.35 || areas >= 4],
      ['NCCN', esr >= 50 || symptoms || ratio > 0.33 || areas >= 4 || on(values, 'bulky')],
    ]
    const count = verdicts.filter(([, bad]) => bad).length
    return {
      group:
        count === 0
          ? { label: t('Сприятлива за всіма трьома', 'Favourable by all three'), tone: 'green' }
          : count === 3
            ? { label: t('Несприятлива за всіма трьома', 'Unfavourable by all three'), tone: 'red' }
            : { label: t('Системи розходяться', 'The systems disagree'), tone: 'orange' },
      notes: verdicts.map(([name, bad]) =>
        t(
          `${name}: ${bad ? 'несприятлива' : 'сприятлива'}.`,
          `${name}: ${bad ? 'unfavourable' : 'favourable'}.`,
        ),
      ),
    }
  },
  sources: [
    NCCN_HODGKIN,
    source(
      'Maco M et al. Circulating tumor DNA in Hodgkin lymphoma. Ann Hematol 2022;101:2393-2403',
      pmc(9546971),
      'Повний текст: межі обох систем',
      'Full text: the limits of both systems',
    ),
  ],
  caveat: t(
    'Беріть групу за тією системою, на якій побудовано обраний протокол лікування. Ділянки вузлів системи ділять по-різному. За GHSG стадія IIB з великою пухлиною середостіння чи ураженням поза вузлами вже належить до поширеної. EORTC рахує пухлину середостіння від 0,35, а NCCN друкує для EORTC «понад 0,35».',
    'Use the system on which the chosen protocol was built. The systems divide nodal areas differently. In GHSG, stage IIB with a large mediastinal mass or extranodal disease already counts as advanced. EORTC counts a mediastinal mass from 0.35, while NCCN prints “above 0.35” for EORTC.',
  ),
}

// ── Marginal zone, CNS, Waldenström ──────────────────────────────────────────────────────────

const maltIpi = pointScore({
  id: 'malt-ipi',
  title: t('Прогноз MALT-лімфоми (MALT-IPI)', 'Prognosis of MALT lymphoma (MALT-IPI)'),
  purpose: t(
    'Для позавузлової лімфоми маргінальної зони, зокрема шлунка',
    'For extranodal marginal zone lymphoma, including gastric',
  ),
  items: [
    tick('age', 1, 'Вік 70 років або більше', 'Age 70 or more'),
    tick('stage', 1, 'Стадія III або IV', 'Stage III or IV'),
    tick('ldh', 1, 'Лактатдегідрогеназа вище норми', 'Lactate dehydrogenase above normal'),
  ],
  groups: [
    group(
      0,
      'Низький',
      'Low',
      'green',
      t('За 5 років без подій живуть 70% хворих.', 'Five-year event-free survival 70%.'),
    ),
    group(
      1,
      'Проміжний',
      'Intermediate',
      'yellow',
      t('За 5 років без подій живуть 56% хворих.', 'Five-year event-free survival 56%.'),
    ),
    group(
      3,
      'Високий',
      'High',
      'red',
      t('За 5 років без подій живуть 29% хворих.', 'Five-year event-free survival 29%.'),
    ),
  ],
  sources: [
    source(
      'Thieblemont C et al. A MALT lymphoma prognostic index. Blood 2017;130:1409–17',
      pubmed(28720586),
      'Резюме: три чинники, групи, виживаність',
      'Abstract: three factors, groups, survival',
    ),
  ],
})

const ielsg = pointScore({
  id: 'ielsg-pcnsl',
  title: t(
    'Прогноз первинної лімфоми центральної нервової системи (IELSG)',
    'Prognosis of primary central nervous system lymphoma (IELSG)',
  ),
  purpose: t('П’ять чинників на момент діагнозу', 'Five factors at diagnosis'),
  items: [
    tick('age', 1, 'Вік понад 60 років', 'Age above 60'),
    tick('ecog', 1, 'Загальний стан за ECOG 2 або гірше', 'ECOG performance status 2 or worse'),
    tick(
      'ldh',
      1,
      'Лактатдегідрогеназа в крові вище норми',
      'Serum lactate dehydrogenase above normal',
    ),
    tick(
      'protein',
      1,
      'Білок у спинномозковій рідині вище норми',
      'Cerebrospinal fluid protein above normal',
    ),
    tick(
      'deep',
      1,
      'Уражено глибокі ділянки мозку',
      'Deep brain regions involved',
      t(
        'Навколо шлуночків, базальні ядра, стовбур мозку або мозочок',
        'Periventricular regions, basal ganglia, brainstem or cerebellum',
      ),
    ),
  ],
  groups: [
    group(
      1,
      'Низький',
      'Low',
      'green',
      t('Два роки живуть 80% хворих.', 'Two-year overall survival 80%.'),
    ),
    group(
      3,
      'Проміжний',
      'Intermediate',
      'orange',
      t('Два роки живуть 48% хворих.', 'Two-year overall survival 48%.'),
    ),
    group(
      5,
      'Високий',
      'High',
      'red',
      t('Два роки живуть 15% хворих.', 'Two-year overall survival 15%.'),
    ),
  ],
  sources: [
    source(
      'Ferreri AJ et al. Prognostic scoring system for primary CNS lymphomas: the International Extranodal Lymphoma Study Group experience. J Clin Oncol 2003;21:266–72',
      pubmed(12525518),
      'Резюме: п’ять чинників, групи, виживаність',
      'Abstract: five factors, groups, survival',
    ),
  ],
  caveat: t(
    'Відсотки виживаності отримано до сучасного лікування, тому вони занижені. Якщо білок у спинномозковій рідині не визначали, шкала неповна.',
    'The survival figures predate current treatment and are too low. Without a cerebrospinal fluid protein the score is incomplete.',
  ),
})

const mskcc: Score = {
  id: 'mskcc-pcnsl',
  section: 'risk',
  title: t(
    'Прогноз первинної лімфоми центральної нервової системи (MSKCC)',
    'Prognosis of primary central nervous system lymphoma (MSKCC)',
  ),
  purpose: t(
    'Лише вік і загальний стан, без пункції',
    'Age and performance status only, no lumbar puncture',
  ),
  fields: [
    number('ageYears', 'Вік', 'Age', YEARS),
    number(
      'karnofsky',
      'Загальний стан за Karnofsky',
      'Karnofsky performance status',
      t('%', '%'),
      10,
    ),
  ],
  compute: (values) => {
    const age = num(values, 'ageYears')
    const karnofsky = num(values, 'karnofsky')
    if (age === undefined || karnofsky === undefined) return null
    if (age < 50)
      return verdict(
        'Клас 1',
        'Class 1',
        'green',
        t('Найкращий прогноз: вік до 50 років.', 'Best outlook: younger than 50.'),
      )
    return karnofsky >= 70
      ? verdict(
          'Клас 2',
          'Class 2',
          'orange',
          t(
            'Вік від 50 років, хворий сам себе обслуговує (Karnofsky 70 або більше).',
            'Age 50 or more and self-caring (Karnofsky 70 or more).',
          ),
        )
      : verdict(
          'Клас 3',
          'Class 3',
          'red',
          t(
            'Вік від 50 років, хворий потребує сторонньої допомоги (Karnofsky менше 70).',
            'Age 50 or more and needing help (Karnofsky below 70).',
          ),
        )
  },
  sources: [
    source(
      'Abrey LE et al. Primary central nervous system lymphoma: the Memorial Sloan-Kettering Cancer Center prognostic model. J Clin Oncol 2006;24:5711–5',
      pubmed(17116938),
      'Резюме: три класи',
      'Abstract: three classes',
    ),
  ],
}

const isswm: Score = {
  id: 'isswm',
  section: 'risk',
  title: t(
    'Прогноз макроглобулінемії Вальденстрема (ISSWM)',
    'Prognosis of Waldenström macroglobulinaemia (ISSWM)',
  ),
  purpose: t(
    'Для хворого, якому вже потрібне лікування. Групу не використовують, щоб вирішити, коли його почати',
    'For a patient who already needs treatment. The group does not decide when to start',
  ),
  fields: [
    check('age', 'Вік понад 65 років', 'Age above 65'),
    check('haemoglobin', 'Гемоглобін 115 г/л або менше', 'Haemoglobin 115 g/L or less'),
    check('platelets', 'Тромбоцити 100×10⁹/л або менше', 'Platelets 100×10⁹/L or less'),
    check('b2m', 'β2-мікроглобулін понад 3 мг/л', 'β2-microglobulin above 3 mg/L'),
    check('protein', 'Моноклональний білок понад 70 г/л', 'Monoclonal protein above 70 g/L'),
  ],
  compute: (values) => {
    const age = on(values, 'age')
    const points = ['age', 'haemoglobin', 'platelets', 'b2m', 'protein'].filter((key) =>
      on(values, key),
    ).length
    const value = { amount: points, decimals: 0, label: t('Чинників', 'Factors') }
    if (points > 2)
      return {
        value,
        ...verdict(
          'Високий',
          'High',
          'red',
          t('П’ять років живуть 36% хворих.', 'Five-year survival 36%.'),
        ),
      }
    if (points === 2 || age)
      return {
        value,
        ...verdict(
          'Проміжний',
          'Intermediate',
          'orange',
          t(
            'Два чинники або лише вік понад 65 років. П’ять років живуть 68% хворих.',
            'Two factors, or age above 65 alone. Five-year survival 68%.',
          ),
        ),
      }
    return {
      value,
      ...verdict(
        'Низький',
        'Low',
        'green',
        t('П’ять років живуть 87% хворих.', 'Five-year survival 87%.'),
      ),
    }
  },
  sources: [
    source(
      'Morel P et al. International prognostic scoring system for Waldenstrom macroglobulinemia. Blood 2009;113:4163–70',
      pubmed(19196866),
      'Резюме: п’ять чинників, групи, виживаність',
      'Abstract: five factors, groups, survival',
    ),
  ],
}

const mssWm = pointScore({
  id: 'mss-wm',
  title: t(
    'Прогноз макроглобулінемії Вальденстрема (MSS-WM, 2024)',
    'Prognosis of Waldenström macroglobulinaemia (MSS-WM, 2024)',
  ),
  purpose: t(
    'Новіша й простіша шкала: вік, лактатдегідрогеназа й альбумін',
    'A newer, simpler score: age, lactate dehydrogenase and albumin',
  ),
  items: [
    {
      field: number(
        'ageYears',
        'Вік',
        'Age',
        YEARS,
        1,
        t('66–75 років — 1 бал; понад 75 — 2 бали', '66–75: 1 point; above 75: 2 points'),
      ),
      points: (values) => {
        const age = num(values, 'ageYears')
        return age === undefined ? undefined : age > 75 ? 2 : age > 65 ? 1 : 0
      },
    },
    tick('ldh', 2, 'Лактатдегідрогеназа вище норми', 'Lactate dehydrogenase above normal'),
    tick('albumin', 1, 'Альбумін менше 35 г/л', 'Albumin below 35 g/L'),
  ],
  groups: [
    group(
      0,
      'Низький',
      'Low',
      'green',
      t('П’ять років живуть 93% хворих.', 'Five-year survival 93%.'),
    ),
    group(
      1,
      'Проміжний низький',
      'Low-intermediate',
      'yellow',
      t('П’ять років живуть 82% хворих.', 'Five-year survival 82%.'),
    ),
    group(
      2,
      'Проміжний',
      'Intermediate',
      'orange',
      t('П’ять років живуть 69% хворих.', 'Five-year survival 69%.'),
    ),
    group(
      5,
      'Високий',
      'High',
      'red',
      t('П’ять років живуть 55% хворих.', 'Five-year survival 55%.'),
    ),
  ],
  sources: [
    source(
      'Zanwar S et al. Simplified Risk Stratification Model for Patients With Waldenström Macroglobulinemia. J Clin Oncol 2024',
      pmc(11268554),
      'Повний текст: чинники, бали, виживаність',
      'Full text: factors, points, survival',
    ),
  ],
})

// ── Chronic lymphocytic leukaemia ────────────────────────────────────────────────────────────

const rai: Score = {
  id: 'rai',
  section: 'risk',
  title: t(
    'Стадія хронічної лімфоцитарної лейкемії за Rai',
    'Rai stage of chronic lymphocytic leukaemia',
  ),
  purpose: t(
    'За оглядом і загальним аналізом крові. Стадію визначає найтяжча з ознак',
    'By examination and blood count. The most severe finding sets the stage',
  ),
  fields: [
    check('nodes', 'Збільшені лімфатичні вузли', 'Enlarged lymph nodes'),
    check('organs', 'Збільшена селезінка або печінка', 'Enlarged spleen or liver'),
    check(
      'anaemia',
      'Гемоглобін менше 110 г/л або гематокрит менше 33%',
      'Haemoglobin below 110 g/L or haematocrit below 33%',
    ),
    check('platelets', 'Тромбоцити менше 100×10⁹/л', 'Platelets below 100×10⁹/L'),
  ],
  compute: (values) =>
    on(values, 'platelets')
      ? verdict('Стадія IV — високий ризик', 'Stage IV, high risk', 'red')
      : on(values, 'anaemia')
        ? verdict('Стадія III — високий ризик', 'Stage III, high risk', 'red')
        : on(values, 'organs')
          ? verdict('Стадія II — проміжний ризик', 'Stage II, intermediate risk', 'orange')
          : on(values, 'nodes')
            ? verdict('Стадія I — проміжний ризик', 'Stage I, intermediate risk', 'yellow')
            : verdict(
                'Стадія 0 — низький ризик',
                'Stage 0, low risk',
                'green',
                t(
                  'Лише збільшена кількість лімфоцитів у крові й кістковому мозку.',
                  'Only a raised lymphocyte count in the blood and marrow.',
                ),
              ),
  sources: [
    source(
      'Rai KR et al. Clinical staging of chronic lymphocytic leukemia. Blood 1975;46:219–34',
      pubmed(1139039),
      'Першоджерело (резюме)',
      'The original publication (abstract)',
    ),
    NCCN_CLL,
  ],
  caveat: t(
    'Анемію й низькі тромбоцити аутоімунного походження для стадії не рахують: їх лікують окремо.',
    'Anaemia and low platelets of autoimmune origin do not count towards the stage: they are treated separately.',
  ),
}

const binet: Score = {
  id: 'binet',
  section: 'risk',
  title: t(
    'Стадія хронічної лімфоцитарної лейкемії за Binet',
    'Binet stage of chronic lymphocytic leukaemia',
  ),
  purpose: t(
    'За гемоглобіном, тромбоцитами й кількістю збільшених ділянок',
    'By haemoglobin, platelets and the number of enlarged areas',
  ),
  fields: [
    number('haemoglobin', 'Гемоглобін', 'Haemoglobin', GL),
    number('platelets', 'Тромбоцити', 'Platelets', G9),
    select(
      'areas',
      'Скільки ділянок збільшено',
      'How many areas are enlarged',
      [
        ['few', 'Менше трьох', 'Fewer than three'],
        ['many', 'Три або більше', 'Three or more'],
      ],
      t(
        'П’ять ділянок: вузли шиї, пахвові, пахвинні (з одного чи обох боків — це одна ділянка), селезінка, печінка',
        'Five areas: neck, axillary and inguinal nodes (one or both sides count once), spleen, liver',
      ),
    ),
  ],
  compute: (values) => {
    const haemoglobin = num(values, 'haemoglobin')
    const platelets = num(values, 'platelets')
    if (haemoglobin === undefined || platelets === undefined || !values.areas) return null
    if (haemoglobin < 100 || platelets < 100) return verdict('Стадія C', 'Stage C', 'red')
    return values.areas === 'many'
      ? verdict('Стадія B', 'Stage B', 'orange')
      : verdict('Стадія A', 'Stage A', 'green')
  },
  sources: [
    source(
      'Binet JL et al. A new prognostic classification of chronic lymphocytic leukemia derived from a multivariate survival analysis. Cancer 1981;48:198–206',
      pubmed(7237385),
      'Першоджерело (резюме)',
      'The original publication (abstract)',
    ),
    NCCN_CLL,
  ],
  caveat: t(
    'Анемію й низькі тромбоцити аутоімунного походження для стадії не рахують.',
    'Anaemia and low platelets of autoimmune origin do not count towards the stage.',
  ),
}

export const LYMPHOMA_SCORES: Score[] = [
  lugano,
  deauville,
  gelf,
  earlyHodgkin,
  maltIpi,
  ielsg,
  mskcc,
  isswm,
  mssWm,
  rai,
  binet,
]
