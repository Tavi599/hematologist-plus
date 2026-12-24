import {
  GL,
  PERCENT,
  UMOL,
  YEARS,
  check,
  group,
  measure,
  num,
  number,
  on,
  pick,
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

/* Myeloma from MGUS to frailty, thrombosis on treatment, the unstable spine, AL amyloidosis. */

const NCCN_MYELOMA = source(
  'NCCN Guidelines: Multiple Myeloma',
  'https://www.nccn.org/professionals/physician_gls/pdf/myeloma.pdf',
  'Таблиця',
  'The table',
)
const MGL = t('мг/л', 'mg/L')

// ── Before myeloma ───────────────────────────────────────────────────────────────────────────

const mgus = pointScore({
  id: 'mgus-mayo',
  title: t(
    'Ризик прогресування моноклональної гамапатії невизначеного значення (Mayo)',
    'Risk of progression of monoclonal gammopathy of undetermined significance (Mayo)',
  ),
  purpose: t(
    'Як часто спостерігати людину з моноклональним білком, у якої немає мієломи',
    'How often to follow a person with a monoclonal protein and no myeloma',
  ),
  items: [
    tick(
      'protein',
      1,
      'Моноклональний білок 15 г/л або більше',
      'Monoclonal protein 15 g/L or more',
    ),
    tick('type', 1, 'Білок не належить до класу IgG', 'Protein other than IgG'),
    tick(
      'ratio',
      1,
      'Співвідношення вільних легких ланцюгів каппа й лямбда не в нормі',
      'Abnormal kappa to lambda free light chain ratio',
      t('Менше 0,26 або понад 1,65', 'Below 0.26 or above 1.65'),
    ),
  ],
  groups: [
    group(
      0,
      'Низький',
      'Low',
      'green',
      t('За 20 років хвороба прогресує в 5% людей.', 'Progression within 20 years in 5%.'),
    ),
    group(
      1,
      'Проміжний низький',
      'Low-intermediate',
      'yellow',
      t('За 20 років хвороба прогресує у 21% людей.', 'Progression within 20 years in 21%.'),
    ),
    group(
      2,
      'Проміжний високий',
      'High-intermediate',
      'orange',
      t('За 20 років хвороба прогресує в 37% людей.', 'Progression within 20 years in 37%.'),
    ),
    group(
      3,
      'Високий',
      'High',
      'red',
      t('За 20 років хвороба прогресує в 58% людей.', 'Progression within 20 years in 58%.'),
    ),
  ],
  sources: [
    source(
      'Rajkumar SV et al. Serum free light chain ratio is an independent risk factor for progression in monoclonal gammopathy of undetermined significance. Blood 2005;106:812–7',
      pmc(1895159),
      'Резюме: три чинники, межі, ризик за 20 років',
      'Abstract: three factors, limits, 20-year risk',
    ),
  ],
})

const SMM_SOURCE = source(
  'Mateos MV et al. International Myeloma Working Group risk stratification model for smoldering multiple myeloma. Blood Cancer J 2020;10:102',
  pmc(7567803),
  'Повний текст: межі, бали, ризик за 2 роки',
  'Full text: limits, points, two-year risk',
)

const smm: Score = {
  id: 'smm-20-2-20',
  section: 'risk',
  title: t(
    'Ризик прогресування тліючої мієломи (модель 20/2/20)',
    'Risk of progression of smouldering myeloma (20/2/20 model)',
  ),
  purpose: t(
    'Ймовірність, що протягом двох років розвинеться активна мієлома',
    'The chance of active myeloma developing within two years',
  ),
  fields: [
    check(
      'marrow',
      'Плазматичних клітин у кістковому мозку понад 20%',
      'Marrow plasma cells above 20%',
    ),
    check('protein', 'Моноклональний білок понад 20 г/л', 'Monoclonal protein above 20 g/L'),
    check(
      'ratio',
      'Співвідношення вільних легких ланцюгів понад 20',
      'Free light chain ratio above 20',
      t('Поділіть уражений ланцюг на неуражений', 'Involved chain divided by uninvolved'),
    ),
    select(
      'fish',
      'Флуоресцентна гібридизація in situ (FISH)',
      'Fluorescence in situ hybridisation (FISH)',
      [
        ['unknown', 'Не зроблено', 'Not done'],
        ['normal', 'Змін високого ризику немає', 'No high-risk change'],
        [
          'high',
          'Є t(4;14), t(14;16), додаткові копії 1q або втрата 13q',
          't(4;14), t(14;16), gain of 1q or loss of 13q',
        ],
      ],
    ),
  ],
  compute: (values) => {
    if (typeof values.fish !== 'string') return null
    const three = ['marrow', 'protein', 'ratio'].filter((key) => on(values, key)).length
    if (values.fish === 'unknown') {
      const value = { amount: three, decimals: 0, label: t('Чинників із 3', 'Factors of 3') }
      if (three === 0)
        return {
          value,
          ...verdict(
            'Низький',
            'Low',
            'green',
            t('За 2 роки прогресує 6% хворих.', 'Progression within 2 years 6%.'),
          ),
        }
      if (three === 1)
        return {
          value,
          ...verdict(
            'Проміжний',
            'Intermediate',
            'yellow',
            t('За 2 роки прогресує 18% хворих.', 'Progression within 2 years 18%.'),
          ),
        }
      return {
        value,
        ...verdict(
          'Високий',
          'High',
          'red',
          t(
            'За 2 роки прогресує 44% хворих. Обговоріть раннє лікування або клінічне дослідження.',
            'Progression within 2 years 44%. Discuss early treatment or a clinical trial.',
          ),
        ),
      }
    }
    const four = three + (values.fish === 'high' ? 1 : 0)
    const value = { amount: four, decimals: 0, label: t('Чинників із 4', 'Factors of 4') }
    if (four === 0)
      return {
        value,
        ...verdict(
          'Низький',
          'Low',
          'green',
          t('За 2 роки прогресує 6% хворих.', 'Progression within 2 years 6%.'),
        ),
      }
    if (four === 1)
      return {
        value,
        ...verdict(
          'Проміжний низький',
          'Low-intermediate',
          'yellow',
          t('За 2 роки прогресує 23% хворих.', 'Progression within 2 years 23%.'),
        ),
      }
    if (four === 2)
      return {
        value,
        ...verdict(
          'Проміжний',
          'Intermediate',
          'orange',
          t('За 2 роки прогресує 46% хворих.', 'Progression within 2 years 46%.'),
        ),
      }
    return {
      value,
      ...verdict(
        'Високий',
        'High',
        'red',
        t(
          'За 2 роки прогресує 63% хворих. Обговоріть раннє лікування або клінічне дослідження.',
          'Progression within 2 years 63%. Discuss early treatment or a clinical trial.',
        ),
      ),
    }
  },
  sources: [SMM_SOURCE],
}

const smmPoints = pointScore({
  id: 'smm-points',
  title: t(
    'Точніший ризик прогресування тліючої мієломи (бали IMWG)',
    'Finer risk of progression of smouldering myeloma (IMWG points)',
  ),
  purpose: t(
    'Враховує не лише чи перевищено межу, а й наскільки',
    'Counts not only whether a limit is exceeded but by how much',
  ),
  items: [
    measure(
      'ratio',
      'Співвідношення вільних легких ланцюгів',
      'Free light chain ratio',
      undefined,
      0.1,
      (v) => (v > 40 ? 5 : v > 25 ? 3 : v > 10 ? 2 : 0),
      t(
        'Уражений поділити на неуражений. Понад 10 — 2 бали; понад 25 — 3; понад 40 — 5',
        'Involved divided by uninvolved. Above 10: 2 points; above 25: 3; above 40: 5',
      ),
    ),
    measure(
      'protein',
      'Моноклональний білок',
      'Monoclonal protein',
      GL,
      1,
      (v) => (v > 30 ? 4 : v > 15 ? 3 : 0),
      t('Понад 15 — 3 бали; понад 30 — 4 бали', 'Above 15: 3 points; above 30: 4 points'),
    ),
    measure(
      'marrow',
      'Плазматичні клітини в кістковому мозку',
      'Marrow plasma cells',
      PERCENT,
      1,
      (v) => (v > 40 ? 6 : v > 30 ? 5 : v > 20 ? 3 : v > 15 ? 2 : 0),
      t(
        'Понад 15 — 2 бали; понад 20 — 3; понад 30 — 5; понад 40 — 6',
        'Above 15: 2 points; above 20: 3; above 30: 5; above 40: 6',
      ),
    ),
    tick(
      'fish',
      2,
      'Є t(4;14), t(14;16), додаткові копії 1q або втрата 13q',
      't(4;14), t(14;16), gain of 1q or loss of 13q',
    ),
  ],
  groups: [
    group(
      4,
      'Низький',
      'Low',
      'green',
      t('За 2 роки прогресує 3,8% хворих.', 'Progression within 2 years 3.8%.'),
    ),
    group(
      8,
      'Проміжний низький',
      'Low-intermediate',
      'yellow',
      t('За 2 роки прогресує 26% хворих.', 'Progression within 2 years 26%.'),
    ),
    group(
      12,
      'Проміжний',
      'Intermediate',
      'orange',
      t('За 2 роки прогресує 51% хворих.', 'Progression within 2 years 51%.'),
    ),
    group(
      17,
      'Високий',
      'High',
      'red',
      t('За 2 роки прогресує 73% хворих.', 'Progression within 2 years 73%.'),
    ),
  ],
  sources: [SMM_SOURCE],
})

// ── Diagnosis and stage ──────────────────────────────────────────────────────────────────────

const EVENTS: [key: string, uk: string, en: string, hint?: Text2][] = [
  [
    'calcium',
    'Кальцій понад 2,75 ммоль/л або вищий за норму більше ніж на 0,25 ммоль/л',
    'Calcium above 2.75 mmol/L, or more than 0.25 mmol/L above normal',
  ],
  [
    'kidneys',
    'Креатинін понад 177 мкмоль/л або його кліренс менше 40 мл/хв',
    'Creatinine above 177 µmol/L, or clearance below 40 mL/min',
  ],
  [
    'anaemia',
    'Гемоглобін менше 100 г/л або нижчий за норму більше ніж на 20 г/л',
    'Haemoglobin below 100 g/L, or more than 20 g/L below normal',
  ],
  [
    'bones',
    'Щонайменше одне вогнище руйнування кістки',
    'At least one osteolytic lesion',
    t(
      'На рентгенограмі, комп’ютерній або позитронно-емісійній томографії',
      'On radiography, CT or PET-CT',
    ),
  ],
  [
    'sixty',
    'Плазматичних клітин у кістковому мозку 60% або більше',
    'Marrow plasma cells 60% or more',
  ],
  [
    'ratio',
    'Співвідношення вільних легких ланцюгів 100 або більше',
    'Free light chain ratio 100 or more',
    t(
      'Уражений ланцюг при цьому має бути щонайменше 100 мг/л',
      'The involved chain must be at least 100 mg/L',
    ),
  ],
  [
    'mri',
    'Більше одного вогнища від 5 мм на магнітно-резонансній томографії',
    'More than one focal lesion of 5 mm or more on MRI',
  ],
]

const slimCrab: Score = {
  id: 'slim-crab',
  section: 'risk',
  title: t(
    'Чи це мієлома, яку треба лікувати (критерії IMWG 2014, SLiM-CRAB)',
    'Is this myeloma that needs treatment (IMWG 2014, SLiM-CRAB criteria)',
  ),
  purpose: t(
    'Потрібні дві умови: клональні плазматичні клітини й хоча б одна ознака активної хвороби',
    'Two conditions are needed: clonal plasma cells and at least one sign of active disease',
  ),
  fields: [
    check(
      'clone',
      'Клональних плазматичних клітин 10% або більше чи плазмоцитома, підтверджена біопсією',
      'Clonal plasma cells 10% or more, or a biopsy-proven plasmacytoma',
    ),
    ...EVENTS.map(([key, uk, en, hint]) => check(key, uk, en, hint)),
  ],
  compute: (values) => {
    const events = EVENTS.filter(([key]) => on(values, key)).length
    if (!on(values, 'clone')) {
      return verdict(
        'Критерії мієломи не виконано',
        'Myeloma criteria not met',
        'gray',
        t(
          'Без клональних плазматичних клітин від 10% чи плазмоцитоми діагноз мієломи не ставлять. Якщо ознаки ушкодження органів є, шукайте іншу причину, зокрема AL-амілоїдоз.',
          'Without 10% clonal plasma cells or a plasmacytoma myeloma is not diagnosed. If there is organ damage, look for another cause, including AL amyloidosis.',
        ),
      )
    }
    return events > 0
      ? verdict(
          'Активна мієлома',
          'Active myeloma',
          'red',
          t('Критерії виконано: потрібне лікування.', 'The criteria are met: treatment is needed.'),
        )
      : verdict(
          'Ознак активної мієломи немає',
          'No sign of active myeloma',
          'yellow',
          t(
            'Якщо плазматичних клітин 10–59%, це тліюча мієлома: порахуйте ризик прогресування.',
            'With 10–59% plasma cells this is smouldering myeloma: work out the risk of progression.',
          ),
        )
  },
  sources: [
    source(
      'Rajkumar SV et al. International Myeloma Working Group updated criteria for the diagnosis of multiple myeloma. Lancet Oncol 2014;15:e538–48',
      pubmed(25439696),
      'Першоджерело (резюме); межі звірено за NCCN та UpToDate',
      'The original (abstract); limits checked in NCCN and UpToDate',
    ),
    NCCN_MYELOMA,
  ],
  caveat: t(
    'Зміни мають бути спричинені саме плазмоклітинною хворобою. Перевірте, чи немає іншої причини анемії чи ниркової недостатності.',
    'The changes must be due to the plasma cell disorder itself. Check for another cause of anaemia or kidney failure.',
  ),
}

const iss: Score = {
  id: 'iss',
  section: 'risk',
  title: t('Стадія мієломи за ISS', 'Myeloma stage by ISS'),
  purpose: t(
    'Два аналізи крові: β2-мікроглобулін та альбумін. Основа для шкал R-ISS і R2-ISS',
    'Two blood tests: β2-microglobulin and albumin. The base of R-ISS and R2-ISS',
  ),
  fields: [
    number('b2m', 'β2-мікроглобулін', 'β2-microglobulin', MGL, 0.1),
    number('albumin', 'Альбумін', 'Albumin', GL),
  ],
  compute: (values) => {
    const b2m = num(values, 'b2m')
    const albumin = num(values, 'albumin')
    if (b2m === undefined || albumin === undefined) return null
    if (b2m >= 5.5)
      return verdict(
        'Стадія III',
        'Stage III',
        'red',
        t('Медіана виживаності 29 місяців.', 'Median survival 29 months.'),
      )
    return b2m < 3.5 && albumin >= 35
      ? verdict(
          'Стадія I',
          'Stage I',
          'green',
          t('Медіана виживаності 62 місяці.', 'Median survival 62 months.'),
        )
      : verdict(
          'Стадія II',
          'Stage II',
          'orange',
          t('Медіана виживаності 44 місяці.', 'Median survival 44 months.'),
        )
  },
  sources: [
    source(
      'Greipp PR et al. International staging system for multiple myeloma. J Clin Oncol 2005;23:3412–20',
      pubmed(15809451),
      'Резюме: межі й медіани виживаності',
      'Abstract: limits and median survival',
    ),
  ],
  caveat: t(
    'Виживаність отримано до сучасних препаратів, тепер вона довша. β2-мікроглобулін зростає і при нирковій недостатності з будь-якої причини.',
    'The survival figures predate modern drugs and are now longer. β2-microglobulin also rises in kidney failure of any cause.',
  ),
}

const durieSalmon: Score = {
  id: 'durie-salmon',
  section: 'risk',
  title: t('Стадія мієломи за Durie-Salmon', 'Myeloma stage by Durie-Salmon'),
  purpose: t(
    'Старша система, що оцінює масу пухлини. Її досі пишуть у діагнозі поруч з ISS',
    'The older system, which estimates tumour mass. Still written in the diagnosis beside ISS',
  ),
  fields: [
    number('haemoglobin', 'Гемоглобін', 'Haemoglobin', GL),
    number('calcium', 'Кальцій', 'Calcium', t('ммоль/л', 'mmol/L'), 0.01),
    select('bones', 'Кістки', 'Bones', [
      ['0', 'Без змін або одна плазмоцитома', 'Normal, or a solitary plasmacytoma'],
      ['1', 'Є вогнища, але не поширені', 'Lesions, not advanced'],
      ['2', 'Поширене руйнування кісток', 'Advanced lytic lesions'],
    ]),
    select('protein', 'Моноклональний білок', 'Monoclonal protein', [
      [
        '0',
        'Мало: IgG менше 50 г/л, IgA менше 30 г/л, легких ланцюгів у сечі менше 4 г на добу',
        'Low: IgG below 50 g/L, IgA below 30 g/L, urine light chains below 4 g a day',
      ],
      ['1', 'Проміжна кількість', 'In between'],
      [
        '2',
        'Багато: IgG понад 70 г/л, IgA понад 50 г/л, легких ланцюгів у сечі понад 12 г на добу',
        'High: IgG above 70 g/L, IgA above 50 g/L, urine light chains above 12 g a day',
      ],
    ]),
    number('creatinine', 'Креатинін', 'Creatinine', UMOL),
  ],
  compute: (values) => {
    const haemoglobin = num(values, 'haemoglobin')
    const calcium = num(values, 'calcium')
    const creatinine = num(values, 'creatinine')
    if (
      haemoglobin === undefined ||
      calcium === undefined ||
      creatinine === undefined ||
      !values.bones ||
      !values.protein
    )
      return null
    const kidney = creatinine < 177 ? 'A' : 'B'
    const note =
      kidney === 'A'
        ? t('A — креатинін менше 177 мкмоль/л.', 'A: creatinine below 177 µmol/L.')
        : t('B — креатинін 177 мкмоль/л або більше.', 'B: creatinine 177 µmol/L or more.')
    if (haemoglobin < 85 || calcium > 3 || values.bones === '2' || values.protein === '2')
      return verdict(`Стадія III ${kidney}`, `Stage III ${kidney}`, 'red', note)
    return haemoglobin > 100 && values.bones === '0' && values.protein === '0'
      ? verdict(`Стадія I ${kidney}`, `Stage I ${kidney}`, 'green', note)
      : verdict(`Стадія II ${kidney}`, `Stage II ${kidney}`, 'orange', note)
  },
  sources: [
    source(
      'Durie BG, Salmon SE. A clinical staging system for multiple myeloma. Cancer 1975;36:842–54',
      pubmed(1182674),
      'Першоджерело (резюме)',
      'The original publication (abstract)',
    ),
    source(
      'Katagiri D et al. Multiple myeloma and kidney disease. ScientificWorldJournal 2013;2013:487285',
      pmc(3826468),
      'Повний текст: усі межі. Одиниці білка там надруковано як г/дл, тут переведено в г/л',
      'Full text: all limits. Protein is printed in g/dL there and converted to g/L here',
    ),
  ],
}

const ims2025: Score = {
  id: 'ims-2025-high-risk',
  section: 'risk',
  title: t('Мієлома високого ризику (IMS/IMWG 2025)', 'High-risk myeloma (IMS/IMWG 2025)'),
  purpose: t(
    'Чинне означення високого ризику: досить однієї з чотирьох умов',
    'The current definition of high risk: any one of four conditions is enough',
  ),
  fields: [
    check(
      'tp53',
      'Втрата 17p або мутація TP53',
      'Loss of 17p or a TP53 mutation',
      t(
        'Втрату 17p рахують, якщо вона є понад як у 20% відібраних плазматичних клітин',
        'Loss of 17p counts when present in more than 20% of selected plasma cells',
      ),
    ),
    check('igh', 't(4;14), t(14;16) або t(14;20)', 't(4;14), t(14;16) or t(14;20)'),
    check('gain1q', 'Додаткові копії 1q', 'Gain or amplification of 1q'),
    select('del1p32', 'Втрата 1p32', 'Loss of 1p32', [
      ['none', 'Немає', 'None'],
      ['mono', 'Однієї копії', 'One copy'],
      ['bi', 'Обох копій', 'Both copies'],
    ]),
    check(
      'b2m',
      'β2-мікроглобулін 5,5 мг/л або більше, а креатинін менше 106 мкмоль/л',
      'β2-microglobulin 5.5 mg/L or more with creatinine below 106 µmol/L',
    ),
  ],
  compute: (values) => {
    if (typeof values.del1p32 !== 'string') return null
    const gain = on(values, 'gain1q')
    const mono = values.del1p32 === 'mono'
    const loss = mono || values.del1p32 === 'bi'
    const reasons: Text2[] = []
    if (on(values, 'tp53'))
      reasons.push(t('Втрата 17p або мутація TP53.', 'Loss of 17p or a TP53 mutation.'))
    if (on(values, 'igh') && (gain || loss))
      reasons.push(
        t(
          'Транслокація разом із додатковими копіями 1q чи втратою 1p32.',
          'A translocation together with 1q gain or 1p32 loss.',
        ),
      )
    if (values.del1p32 === 'bi')
      reasons.push(t('Втрата обох копій 1p32.', 'Loss of both copies of 1p32.'))
    if (mono && gain)
      reasons.push(
        t(
          'Втрата копії 1p32 разом із додатковими копіями 1q.',
          'Loss of one copy of 1p32 with 1q gain.',
        ),
      )
    if (on(values, 'b2m'))
      reasons.push(
        t(
          'Високий β2-мікроглобулін, який не пояснити нирковою недостатністю.',
          'High β2-microglobulin not explained by kidney failure.',
        ),
      )
    return reasons.length > 0
      ? verdict('Високий ризик', 'High risk', 'red', ...reasons)
      : verdict(
          'Стандартний ризик',
          'Standard risk',
          'green',
          t(
            'Поодинока транслокація або лише додаткові копії 1q за цим означенням ще не є високим ризиком.',
            'A translocation alone or 1q gain alone is not high risk by this definition.',
          ),
        )
  },
  sources: [
    source(
      'Avet-Loiseau H et al. International Myeloma Society/International Myeloma Working Group Consensus Recommendations on the Definition of High-Risk Multiple Myeloma. J Clin Oncol 2025;43:2739-2751',
      pmc(13445576),
      'Повний текст: чотири умови й межа 20% для втрати 17p',
      'Full text: four conditions and the 20% limit for loss of 17p',
    ),
    NCCN_MYELOMA,
  ],
  caveat: t(
    'Розбіжність: таблиця консенсусу пише β2-мікроглобулін «понад 5,5», а NCCN — «5,5 або більше». Креатинін у джерелі — менше 1,2 мг/дл, тобто 106 мкмоль/л.',
    'Discrepancy: the consensus table writes β2-microglobulin “above 5.5” and NCCN “5.5 or more”. Creatinine in the source is below 1.2 mg/dL, that is 106 µmol/L.',
  ),
}

// ── Frailty ──────────────────────────────────────────────────────────────────────────────────

const AGE_BANDS = measure(
  'ageYears',
  'Вік',
  'Age',
  YEARS,
  1,
  (v) => (v > 80 ? 2 : v > 75 ? 1 : 0),
  t('76–80 років — 1 бал; понад 80 — 2 бали', '76–80: 1 point; above 80: 2 points'),
)

const imwgFrailty = pointScore({
  id: 'imwg-frailty',
  title: t('Крихкість хворого на мієлому (IMWG)', 'Frailty in myeloma (IMWG)'),
  purpose: t(
    'Чи витримає літній хворий повні дози. Для хворих, яким не планують трансплантацію',
    'Will an older patient tolerate full doses. For patients not planned for transplantation',
  ),
  items: [
    AGE_BANDS,
    tick(
      'daily',
      1,
      'Потребує допомоги в щоденному самообслуговуванні',
      'Needs help with daily self-care',
      t(
        '4 бали або менше з 6 за шкалою Katz: миття, одягання, туалет, пересування, контроль сечі та калу, їжа',
        'Katz score 4 or less of 6: bathing, dressing, toilet, moving, continence, eating',
      ),
    ),
    tick(
      'household',
      1,
      'Потребує допомоги в побутових справах',
      'Needs help with household tasks',
      t(
        '5 балів або менше з 8 за шкалою Lawton: телефон, покупки, їжа, прибирання, прання, транспорт, ліки, гроші',
        'Lawton score 5 or less of 8: telephone, shopping, cooking, housekeeping, laundry, transport, medicines, money',
      ),
    ),
    tick(
      'charlson',
      1,
      'Індекс супутніх хвороб Charlson 2 або більше',
      'Charlson comorbidity index 2 or more',
    ),
  ],
  groups: [
    group(
      0,
      'Міцний',
      'Fit',
      'green',
      t('Три роки живуть 84% хворих.', 'Three-year survival 84%.'),
    ),
    group(
      1,
      'Проміжний',
      'Intermediate fitness',
      'yellow',
      t('Три роки живуть 76% хворих.', 'Three-year survival 76%.'),
    ),
    group(
      5,
      'Крихкий',
      'Frail',
      'red',
      t(
        'Три роки живуть 57% хворих. Почніть зі зменшених доз і простішої схеми.',
        'Three-year survival 57%. Start with reduced doses and a simpler regimen.',
      ),
    ),
  ],
  sources: [
    source(
      'Palumbo A et al. Geriatric assessment predicts survival and toxicities in elderly myeloma patients: an International Myeloma Working Group report. Blood 2015;125:2068–74',
      pmc(4375104),
      'Повний текст: чинники, групи, виживаність за 3 роки',
      'Full text: factors, groups, three-year survival',
    ),
  ],
})

const simplifiedFrailty = pointScore({
  id: 'simplified-frailty',
  title: t(
    'Крихкість хворого на мієлому (спрощена шкала)',
    'Frailty in myeloma (simplified scale)',
  ),
  purpose: t(
    'Замість опитувальників про самообслуговування використовує загальний стан за ECOG',
    'Uses ECOG performance status instead of the self-care questionnaires',
  ),
  items: [
    AGE_BANDS,
    tick(
      'charlson',
      1,
      'Індекс супутніх хвороб Charlson 2 або більше',
      'Charlson comorbidity index 2 or more',
    ),
    pick('ecog', 'Загальний стан за ECOG', 'ECOG performance status', [
      ['0', '0 — повністю активний', '0: fully active'],
      ['1', '1 — важка праця не під силу', '1: strenuous activity limited'],
      ['2', '2 або гірше — працювати не може', '2 or worse: unable to work'],
    ]),
  ],
  groups: [
    group(1, 'Не крихкий', 'Not frail', 'green'),
    group(
      5,
      'Крихкий',
      'Frail',
      'red',
      t(
        'Почніть зі зменшених доз і простішої схеми.',
        'Start with reduced doses and a simpler regimen.',
      ),
    ),
  ],
  sources: [
    source(
      'Facon T et al. A simplified frailty scale predicts outcomes in transplant-ineligible patients with newly diagnosed multiple myeloma. Leukemia 2020;34:224–33',
      pmc(7214253),
      'Повний текст: таблиця балів і межа 2',
      'Full text: the table of points and the limit of 2',
    ),
  ],
})

// ── Thrombosis on myeloma treatment ──────────────────────────────────────────────────────────

const DEXAMETHASONE_NOTE = t('Рахуйте сумарну дозу за місяць', 'Count the total monthly dose')

const impede = pointScore({
  id: 'impede-vte',
  title: t(
    'Ризик тромбозу при лікуванні мієломи (IMPEDE VTE)',
    'Thrombosis risk on myeloma treatment (IMPEDE VTE)',
  ),
  purpose: t(
    'Допомагає вибрати між аспірином та антикоагулянтом на початку лікування',
    'Helps to choose between aspirin and an anticoagulant at the start of treatment',
  ),
  items: [
    tick(
      'imid',
      4,
      'Отримує талідомід, леналідомід або помалідомід',
      'On thalidomide, lenalidomide or pomalidomide',
    ),
    tick('bmi', 1, 'Індекс маси тіла 25 кг/м² або більше', 'Body mass index 25 kg/m² or more'),
    tick(
      'fracture',
      4,
      'Перелом таза, кульшової або стегнової кістки',
      'Fracture of the pelvis, hip or femur',
    ),
    tick('erythropoietin', 1, 'Отримує еритропоетин', 'On an erythropoiesis-stimulating agent'),
    tick('doxorubicin', 3, 'Отримує доксорубіцин', 'On doxorubicin'),
    pick(
      'dexamethasone',
      'Дексаметазон',
      'Dexamethasone',
      [
        ['0', 'Не отримує', 'None'],
        ['2', '160 мг на місяць або менше', '160 mg a month or less'],
        ['4', 'Понад 160 мг на місяць', 'More than 160 mg a month'],
      ],
      DEXAMETHASONE_NOTE,
    ),
    tick('asian', -3, 'Азійське походження', 'Asian or Pacific Islander origin'),
    tick('previous', 5, 'Венозний тромбоз у минулому', 'Previous venous thrombosis'),
    tick('line', 2, 'Є центральний венозний катетер', 'Central venous catheter in place'),
    pick(
      'anticoagulant',
      'Що вже отримує для запобігання тромбозу',
      'Current prevention of thrombosis',
      [
        ['0', 'Нічого', 'Nothing'],
        [
          '-3',
          'Аспірин або низькомолекулярний гепарин у профілактичній дозі',
          'Aspirin or prophylactic low-molecular-weight heparin',
        ],
        [
          '-4',
          'Варфарин або низькомолекулярний гепарин у лікувальній дозі',
          'Warfarin or therapeutic low-molecular-weight heparin',
        ],
      ],
    ),
  ],
  groups: [
    group(
      3,
      'Низький',
      'Low',
      'green',
      t(
        'Тромбоз за 6 місяців у 3,3% хворих. NCCN радить аспірин.',
        'Thrombosis within 6 months in 3.3%. NCCN advises aspirin.',
      ),
    ),
    group(
      7,
      'Проміжний',
      'Intermediate',
      'orange',
      t(
        'Тромбоз за 6 місяців у 8,3% хворих. Від 4 балів NCCN радить антикоагулянт у профілактичній дозі.',
        'Thrombosis within 6 months in 8.3%. From 4 points NCCN advises a prophylactic anticoagulant.',
      ),
    ),
    group(
      24,
      'Високий',
      'High',
      'red',
      t(
        'Тромбоз за 6 місяців у 15,2% хворих. NCCN радить антикоагулянт.',
        'Thrombosis within 6 months in 15.2%. NCCN advises an anticoagulant.',
      ),
    ),
  ],
  sources: [
    source(
      'Sanfilippo KM et al. Predicting venous thromboembolism in multiple myeloma: development and validation of the IMPEDE VTE score. Am J Hematol 2019;94:1176–84',
      pmc(7058359),
      'Повний текст: бали й частота тромбозу за групами',
      'Full text: points and thrombosis rates by group',
    ),
    NCCN_MYELOMA,
  ],
  caveat: t(
    'Перед антикоагулянтом зважте ризик кровотечі, тромбоцити та роботу нирок.',
    'Before an anticoagulant weigh bleeding risk, platelets and kidney function.',
  ),
})

const saved = pointScore({
  id: 'saved-vte',
  title: t(
    'Ризик тромбозу на леналідоміді та подібних препаратах (SAVED)',
    'Thrombosis risk on lenalidomide and similar drugs (SAVED)',
  ),
  purpose: t(
    'Лише для хворих на мієлому, які отримують талідомід, леналідомід або помалідомід',
    'Only for myeloma treated with thalidomide, lenalidomide or pomalidomide',
  ),
  items: [
    tick('surgery', 2, 'Операція за останні 90 днів', 'Surgery within 90 days'),
    tick('asian', -3, 'Азійське походження', 'Asian origin'),
    tick('previous', 3, 'Венозний тромбоз у минулому', 'Previous venous thrombosis'),
    tick('age', 1, 'Вік 80 років або більше', 'Age 80 or more'),
    pick('dexamethasone', 'Дексаметазон за один цикл', 'Dexamethasone per cycle', [
      ['0', 'Немає або менше 120 мг', 'None or below 120 mg'],
      ['1', '120–160 мг', '120–160 mg'],
      ['2', 'Понад 160 мг', 'More than 160 mg'],
    ]),
  ],
  groups: [
    group(1, 'Низький', 'Low', 'green', t('NCCN радить аспірин.', 'NCCN advises aspirin.')),
    group(
      8,
      'Високий',
      'High',
      'red',
      t(
        'Тромбоз трапляється майже вдвічі частіше, ніж при низькому ризику. NCCN радить антикоагулянт у профілактичній дозі.',
        'Thrombosis is almost twice as frequent as at low risk. NCCN advises a prophylactic anticoagulant.',
      ),
    ),
  ],
  sources: [
    source(
      'Li A et al. Derivation and Validation of a Risk Assessment Model for Immunomodulatory Drug-Associated Thrombosis Among Patients With Multiple Myeloma. J Natl Compr Canc Netw 2019;17:840–7',
      pmc(7808759),
      'Повний текст, таблиця 3: бали й межа 2',
      'Full text, Table 3: points and the limit of 2',
    ),
    NCCN_MYELOMA,
  ],
})

// ── Spine ────────────────────────────────────────────────────────────────────────────────────

const sins = pointScore({
  id: 'sins',
  title: t(
    'Чи стійкий хребет, уражений пухлиною (SINS)',
    'Is the spine affected by tumour stable (SINS)',
  ),
  purpose: t(
    'Показує, кому потрібна консультація хірурга, перш ніж дозволити навантаження чи почати опромінення',
    'Shows who needs a surgeon before loading the spine or starting radiotherapy',
  ),
  items: [
    pick('location', 'Де розташоване вогнище', 'Location of the lesion', [
      [
        '3',
        'На межі відділів: потилиця–C2, C7–T2, T11–L1, L5–S1',
        'Junctional: occiput–C2, C7–T2, T11–L1, L5–S1',
      ],
      ['2', 'Рухомий відділ: C3–C6, L2–L4', 'Mobile: C3–C6, L2–L4'],
      ['1', 'Малорухомий відділ: T3–T10', 'Semi-rigid: T3–T10'],
      ['0', 'Нерухомий відділ: S2–S5', 'Rigid: S2–S5'],
    ]),
    pick('pain', 'Біль', 'Pain', [
      [
        '3',
        'Посилюється від руху чи навантаження і слабшає лежачи',
        'Worse on movement or loading, eased by lying down',
      ],
      ['1', 'Буває, але з рухом не пов’язаний', 'Occasional, not mechanical'],
      ['0', 'Немає', 'None'],
    ]),
    pick('bone', 'Вигляд кістки на томографії', 'Bone on CT', [
      ['2', 'Зруйнована (літичне вогнище)', 'Lytic'],
      ['1', 'Змішане вогнище', 'Mixed'],
      ['0', 'Ущільнена (склеротичне вогнище)', 'Blastic'],
    ]),
    pick('alignment', 'Вісь хребта', 'Spinal alignment', [
      ['4', 'Хребці зміщені', 'Subluxation or translation'],
      ['2', 'Нове викривлення (кіфоз або сколіоз)', 'New deformity (kyphosis or scoliosis)'],
      ['0', 'Нормальна', 'Normal'],
    ]),
    pick('collapse', 'Тіло хребця', 'Vertebral body', [
      ['3', 'Осіло більше ніж на 50%', 'Collapsed by more than 50%'],
      ['2', 'Осіло менше ніж на 50%', 'Collapsed by less than 50%'],
      ['1', 'Не осіло, але пухлина займає понад 50%', 'Not collapsed, more than 50% involved'],
      ['0', 'Нічого з переліченого', 'None of these'],
    ]),
    pick(
      'posterior',
      'Задні структури: дуговідросткові суглоби, ніжки дуги, реброво-хребцеві суглоби',
      'Posterior elements: facets, pedicles, costovertebral joints',
      [
        ['3', 'Уражені з обох боків', 'Involved on both sides'],
        ['1', 'Уражені з одного боку', 'Involved on one side'],
        ['0', 'Не уражені', 'Not involved'],
      ],
    ),
  ],
  groups: [
    group(6, 'Хребет стійкий', 'Stable', 'green'),
    group(
      12,
      'Можлива нестійкість',
      'Potentially unstable',
      'orange',
      t(
        'Від 7 балів потрібна консультація хірурга-вертебролога.',
        'From 7 points a spinal surgeon should be consulted.',
      ),
    ),
    group(
      18,
      'Хребет нестійкий',
      'Unstable',
      'red',
      t(
        'Потрібна термінова консультація хірурга-вертебролога. До неї обмежте навантаження на хребет.',
        'Needs urgent review by a spinal surgeon. Limit loading of the spine until then.',
      ),
    ),
  ],
  sources: [
    source(
      'Fisher CG et al. A novel classification system for spinal instability in neoplastic disease. Spine 2010;35:E1221–9',
      pubmed(20562730),
      'Першоджерело (резюме)',
      'The original publication (abstract)',
    ),
    source(
      'Serratrice N et al. Ten Years After SINS: Role of Surgery and Radiotherapy in the Management of Patients With Vertebral Metastases. Front Oncol 2022;12:802595',
      pmc(8829066),
      'Повний текст: шість ознак, бали, групи',
      'Full text: six items, points, groups',
    ),
  ],
  caveat: t(
    'Слабкість у ногах, порушення чутливості чи сечовипускання — ознаки стиснення спинного мозку. Це невідкладний стан незалежно від балів.',
    'Leg weakness, sensory loss or bladder trouble point to cord compression, an emergency whatever the score.',
  ),
})

// ── AL amyloidosis ───────────────────────────────────────────────────────────────────────────

const NG = t('нг/л', 'ng/L')

const mayo2012 = pointScore({
  id: 'al-mayo-2012',
  title: t('Стадія AL-амілоїдозу (Mayo 2012)', 'Stage of AL amyloidosis (Mayo 2012)'),
  purpose: t(
    'Прогноз за двома показниками серця й кількістю легких ланцюгів',
    'Prognosis by two cardiac markers and the light chain burden',
  ),
  items: [
    tick(
      'troponin',
      1,
      'Тропонін підвищений',
      'Raised troponin',
      t(
        'Тропонін T 0,025 мкг/л або більше; високочутливий тропонін T 40 нг/л або більше',
        'Troponin T 0.025 µg/L or more; high-sensitivity troponin T 40 ng/L or more',
      ),
    ),
    measure(
      'bnp',
      'N-кінцевий натрійуретичний пептид (NT-proBNP)',
      'NT-proBNP',
      NG,
      1,
      (v) => (v >= 1800 ? 1 : 0),
      t('1800 або більше — 1 бал', '1800 or more: 1 point'),
    ),
    measure(
      'chains',
      'Різниця між ураженим і неураженим вільним легким ланцюгом',
      'Difference between involved and uninvolved free light chains',
      MGL,
      1,
      (v) => (v >= 180 ? 1 : 0),
      t('180 або більше — 1 бал', '180 or more: 1 point'),
    ),
  ],
  groups: [
    group(
      0,
      'Стадія I',
      'Stage I',
      'green',
      t('Медіана виживаності 94 місяці.', 'Median survival 94 months.'),
    ),
    group(
      1,
      'Стадія II',
      'Stage II',
      'yellow',
      t('Медіана виживаності 40 місяців.', 'Median survival 40 months.'),
    ),
    group(
      2,
      'Стадія III',
      'Stage III',
      'orange',
      t('Медіана виживаності 14 місяців.', 'Median survival 14 months.'),
    ),
    group(
      3,
      'Стадія IV',
      'Stage IV',
      'red',
      t('Медіана виживаності 6 місяців.', 'Median survival 6 months.'),
    ),
  ],
  sources: [
    source(
      'Kumar S et al. Revised prognostic staging system for light chain amyloidosis incorporating cardiac biomarkers and serum free light chain measurements. J Clin Oncol 2012;30:989–95',
      pmc(3675680),
      'Резюме: три чинники, чотири стадії, виживаність',
      'Abstract: three factors, four stages, survival',
    ),
    source(
      'NCCN Guidelines: Systemic Light Chain Amyloidosis',
      'https://www.nccn.org/professionals/physician_gls/pdf/amyloidosis.pdf',
      'Межа для високочутливого тропоніну T',
      'The limit for high-sensitivity troponin T',
    ),
  ],
  caveat: t(
    'NT-proBNP і тропонін зростають також при нирковій недостатності та фібриляції передсердь. Виживаність отримано до сучасного лікування.',
    'NT-proBNP and troponin also rise in kidney failure and atrial fibrillation. The survival figures predate current treatment.',
  ),
})

const alIss: Score = {
  id: 'al-iss-2025',
  section: 'risk',
  title: t('Стадія AL-амілоїдозу (AL-ISS, 2025)', 'Stage of AL amyloidosis (AL-ISS, 2025)'),
  purpose: t(
    'Найновіша система: до показників крові додає роботу лівого шлуночка на ехокардіографії',
    'The newest system: adds left ventricular function on echocardiography to the blood markers',
  ),
  fields: [
    number('bnp', 'N-кінцевий натрійуретичний пептид (NT-proBNP)', 'NT-proBNP', NG),
    number('troponin', 'Високочутливий тропонін T', 'High-sensitivity troponin T', NG),
    select(
      'strain',
      'Поздовжня деформація лівого шлуночка',
      'Left ventricular longitudinal strain',
      [
        ['better', 'Краща за −9% (наприклад, −14%)', 'Better than −9% (such as −14%)'],
        ['worse', '−9% або слабша (наприклад, −6%)', '−9% or weaker (such as −6%)'],
        ['unknown', 'Не визначали', 'Not measured'],
      ],
    ),
  ],
  compute: (values): Outcome | null => {
    const bnp = num(values, 'bnp')
    const troponin = num(values, 'troponin')
    if (bnp === undefined || troponin === undefined || !values.strain) return null
    const raised = [bnp >= 332, troponin >= 50].filter(Boolean).length
    if (raised === 0)
      return verdict(
        'Стадія I',
        'Stage I',
        'green',
        t('Медіану виживаності не досягнуто.', 'Median survival not reached.'),
      )
    if (raised === 1)
      return verdict(
        'Стадія II',
        'Stage II',
        'yellow',
        t('Медіану виживаності не досягнуто.', 'Median survival not reached.'),
      )
    if (bnp < 8500)
      return verdict(
        'Стадія IIIA',
        'Stage IIIA',
        'orange',
        t('Медіана виживаності 67 місяців.', 'Median survival 67 months.'),
      )
    if (values.strain === 'unknown')
      return verdict(
        'Стадія IIIB або IIIC',
        'Stage IIIB or IIIC',
        'red',
        t(
          'Щоб розрізнити їх, потрібна ехокардіографія з визначенням поздовжньої деформації.',
          'Echocardiography with longitudinal strain is needed to tell them apart.',
        ),
      )
    return values.strain === 'better'
      ? verdict(
          'Стадія IIIB',
          'Stage IIIB',
          'red',
          t('Медіана виживаності 26 місяців.', 'Median survival 26 months.'),
        )
      : verdict(
          'Стадія IIIC',
          'Stage IIIC',
          'red',
          t('Медіана виживаності 7 місяців.', 'Median survival 7 months.'),
        )
  },
  sources: [
    source(
      'Khwaja J et al. New Validated Staging System for Light Chain (AL) Amyloidosis With Stage IIIC Defining Ultra-Poor Risk: AL International Staging System. J Clin Oncol 2026;44:311-320',
      pmc(12834270),
      'Повний текст: межі, стадії, виживаність',
      'Full text: limits, stages, survival',
    ),
  ],
}

export const PLASMA_CELL_SCORES: Score[] = [
  slimCrab,
  iss,
  durieSalmon,
  ims2025,
  mgus,
  smm,
  smmPoints,
  imwgFrailty,
  simplifiedFrailty,
  impede,
  saved,
  sins,
  mayo2012,
  alIss,
]
