import {
  G9,
  GL,
  UMOL,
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
import type { Outcome, Score, Text2, Tone, Values } from './types'

/* CAR T cells and allogeneic transplantation: toxicity, graft-versus-host disease, the liver. */

const ASTCT = source(
  'Lee DW et al. ASTCT Consensus Grading for Cytokine Release Syndrome and Neurologic Toxicity Associated with Immune Effector Cells. Biol Blood Marrow Transplant 2019;25:625–38',
  pmc(12180426),
  'Повний текст: таблиці ступенів і шкала ICE',
  'Full text: the grading tables and the ICE score',
)

const TONES: Tone[] = ['green', 'yellow', 'orange', 'red', 'red']

const crs: Score = {
  id: 'crs-astct',
  section: 'risk',
  title: t('Ступінь цитокінового синдрому (ASTCT)', 'Grade of cytokine release syndrome (ASTCT)'),
  purpose: t(
    'Після CAR-T або біспецифічних антитіл. Ступінь визначає найтяжча з ознак',
    'After CAR T cells or bispecific antibodies. The most severe finding sets the grade',
  ),
  fields: [
    check(
      'fever',
      'Температура 38 °C або вища без іншої причини',
      'Temperature 38 °C or higher with no other cause',
      t(
        'Позначте й тоді, коли гарячка була, але зникла після жарознижувальних, тоцилізумабу чи глюкокортикоїдів',
        'Tick also if fever was present but settled after antipyretics, tocilizumab or steroids',
      ),
    ),
    select('pressure', 'Артеріальний тиск', 'Blood pressure', [
      ['0', 'Нормальний', 'Normal'],
      ['2', 'Низький, але вазопресори не потрібні', 'Low, no vasopressor needed'],
      [
        '3',
        'Потрібен один вазопресор, з вазопресином чи без нього',
        'One vasopressor needed, with or without vasopressin',
      ],
      [
        '4',
        'Потрібно кілька вазопресорів, не рахуючи вазопресину',
        'Several vasopressors needed, not counting vasopressin',
      ],
    ]),
    select(
      'oxygen',
      'Кисень',
      'Oxygen',
      [
        ['0', 'Не потрібен', 'Not needed'],
        ['2', 'Через носову канюлю до 6 л/хв', 'Nasal cannula up to 6 L/min'],
        ['3', 'Високопотокова канюля або маска', 'High-flow cannula or a mask'],
        ['4', 'Вентиляція з позитивним тиском', 'Positive pressure ventilation'],
      ],
      t(
        'Вентиляція з позитивним тиском — це CPAP, BiPAP або апарат штучної вентиляції',
        'Positive pressure means CPAP, BiPAP or mechanical ventilation',
      ),
    ),
  ],
  compute: (values) => {
    if (typeof values.pressure !== 'string' || typeof values.oxygen !== 'string') return null
    if (!on(values, 'fever')) {
      return verdict(
        'Критеріїв синдрому немає',
        'Criteria not met',
        'gray',
        t(
          'Без гарячки цитокіновий синдром не діагностують. Шукайте іншу причину низького тиску чи нестачі кисню, насамперед сепсис.',
          'Without fever cytokine release syndrome is not diagnosed. Look for another cause of low pressure or hypoxia, sepsis first.',
        ),
      )
    }
    const grade = Math.max(1, Number(values.pressure), Number(values.oxygen))
    return verdict(
      `Ступінь ${grade}`,
      `Grade ${grade}`,
      TONES[grade]!,
      t(
        'Лікування за ступенями — у розділі «Невідкладні стани», картка про цитокіновий синдром. Паралельно виключайте інфекцію.',
        'Treatment by grade is in Emergencies, under cytokine release syndrome. Rule out infection at the same time.',
      ),
    )
  },
  sources: [ASTCT],
}

const CONFUSION = t('Ступінь за балами ICE', 'Grade by the ICE score')

const icans: Score = {
  id: 'icans-astct',
  section: 'risk',
  title: t(
    'Ступінь нейротоксичності після CAR-T (ICE та ICANS)',
    'Grade of neurotoxicity after CAR T cells (ICE and ICANS)',
  ),
  purpose: t(
    'Десять простих завдань хворому, потім огляд. Ступінь визначає найтяжча з ознак',
    'Ten simple tasks for the patient, then the examination. The most severe finding sets the grade',
  ),
  fields: [
    select(
      'orientation',
      'Назвати рік, місяць, місто й лікарню',
      'Name the year, month, city and hospital',
      [
        ['4', 'Усі чотири правильно', 'All four correct'],
        ['3', 'Три', 'Three'],
        ['2', 'Два', 'Two'],
        ['1', 'Одне', 'One'],
        ['0', 'Жодного', 'None'],
      ],
    ),
    select('naming', 'Назвати три предмети, на які показують', 'Name three objects pointed at', [
      ['3', 'Усі три', 'All three'],
      ['2', 'Два', 'Two'],
      ['1', 'Один', 'One'],
      ['0', 'Жодного', 'None'],
    ]),
    check(
      'command',
      'Виконує просту команду',
      'Follows a simple command',
      t('Наприклад, «покажіть два пальці»', 'Such as “show me two fingers”'),
    ),
    check('writing', 'Може написати просте речення', 'Can write a simple sentence'),
    check('counting', 'Рахує від 100 назад десятками', 'Counts back from 100 by tens'),
    select('consciousness', 'Свідомість', 'Level of consciousness', [
      ['0', 'Не змінена', 'Unaffected'],
      ['1', 'Сонливий, прокидається сам', 'Drowsy, wakes spontaneously'],
      ['2', 'Прокидається на голос', 'Wakes to voice'],
      ['3', 'Прокидається лише на дотик', 'Wakes only to touch'],
      [
        '4',
        'Не прокидається або лише на сильне подразнення; сопор чи кома',
        'Unarousable or only to vigorous stimuli; stupor or coma',
      ],
    ]),
    select('seizure', 'Судоми', 'Seizures', [
      ['0', 'Немає', 'None'],
      [
        '3',
        'Швидко минули або видно лише на електроенцефалограмі й минають від лікування',
        'Resolved rapidly, or seen only on EEG and resolved with treatment',
      ],
      [
        '4',
        'Тривали понад 5 хвилин або повторювалися без відновлення свідомості',
        'Lasted over 5 minutes, or repeated without return to baseline',
      ],
    ]),
    check(
      'motor',
      'Глибока слабкість однієї половини тіла або обох ніг',
      'Deep weakness of one side or of both legs',
    ),
    select(
      'oedema',
      'Набряк мозку',
      'Cerebral oedema',
      [
        ['0', 'Немає', 'None'],
        ['3', 'Обмежена ділянка на томографії', 'Focal on imaging'],
        ['4', 'Поширений набряк або його ознаки', 'Diffuse oedema or its signs'],
      ],
      t(
        'Ознаки: розгинальна чи згинальна поза, параліч відвідного нерва, набряк диска зорового нерва, високий тиск із повільним пульсом і порушенням дихання',
        'Signs: decerebrate or decorticate posturing, sixth nerve palsy, papilloedema, high blood pressure with slow pulse and irregular breathing',
      ),
    ),
  ],
  compute: (values) => {
    const picks = ['orientation', 'naming', 'consciousness', 'seizure', 'oedema'].map((key) =>
      typeof values[key] === 'string' ? Number(values[key]) : undefined,
    )
    if (picks.includes(undefined)) return null
    const [orientation, naming, consciousness, seizure, oedema] = picks as [
      number,
      number,
      number,
      number,
      number,
    ]
    const ice =
      orientation +
      naming +
      ['command', 'writing', 'counting'].filter((key) => on(values, key)).length
    // An awake patient who scores 0 (global aphasia) is grade 3; unarousable is grade 4.
    const byIce = ice === 10 ? 0 : ice >= 7 ? 1 : ice >= 3 ? 2 : 3
    const grade = Math.max(byIce, consciousness, seizure, oedema, on(values, 'motor') ? 4 : 0)
    return {
      value: { amount: ice, decimals: 0, label: t('Бали ICE з 10', 'ICE score out of 10') },
      ...(grade === 0
        ? verdict('Нейротоксичності немає', 'No neurotoxicity', 'green')
        : verdict(
            `Ступінь ${grade}`,
            `Grade ${grade}`,
            TONES[grade]!,
            t(
              `${CONFUSION.uk}: ${byIce}. Остаточний ступінь визначає найтяжча ознака, не спричинена чимось іншим.`,
              `${CONFUSION.en}: ${byIce}. The final grade follows the most severe finding not due to another cause.`,
            ),
          )),
    }
  },
  sources: [ASTCT],
  caveat: t(
    'Хворий при свідомості, який зовсім не говорить і має 0 балів ICE, — це ступінь 3. Для дітей до 12 років є інша шкала.',
    'An awake patient with global aphasia and an ICE score of 0 is grade 3. Children under 12 need a different scale.',
  ),
}

const carHematotox = pointScore({
  id: 'car-hematotox',
  title: t(
    'Ризик тривалої цитопенії після CAR-T (CAR-HEMATOTOX)',
    'Risk of prolonged cytopenia after CAR T cells (CAR-HEMATOTOX)',
  ),
  purpose: t(
    'Рахують за аналізами перед хіміотерапією, що готує до введення клітин',
    'Worked out from blood tests before lymphodepleting chemotherapy',
  ),
  items: [
    measure(
      'neutrophils',
      'Нейтрофіли',
      'Neutrophils',
      G9,
      0.1,
      (v) => (v < 1.2 ? 1 : 0),
      t('Менше 1,2 — 1 бал', 'Below 1.2: 1 point'),
    ),
    measure(
      'haemoglobin',
      'Гемоглобін',
      'Haemoglobin',
      GL,
      1,
      (v) => (v < 90 ? 1 : 0),
      t('Менше 90 — 1 бал', 'Below 90: 1 point'),
    ),
    measure(
      'platelets',
      'Тромбоцити',
      'Platelets',
      G9,
      1,
      (v) => (v < 75 ? 2 : v <= 175 ? 1 : 0),
      t('75–175 — 1 бал; менше 75 — 2 бали', '75–175: 1 point; below 75: 2 points'),
    ),
    measure(
      'crp',
      'С-реактивний білок',
      'C-reactive protein',
      t('мг/л', 'mg/L'),
      1,
      (v) => (v > 30 ? 1 : 0),
      t('Понад 30 — 1 бал', 'Above 30: 1 point'),
    ),
    measure(
      'ferritin',
      'Феритин',
      'Ferritin',
      t('мкг/л', 'µg/L'),
      1,
      (v) => (v > 2000 ? 2 : v >= 650 ? 1 : 0),
      t('650–2000 — 1 бал; понад 2000 — 2 бали', '650–2000: 1 point; above 2000: 2 points'),
    ),
  ],
  groups: [
    group(
      1,
      'Низький',
      'Low',
      'green',
      t(
        'Тяжка нейтропенія триває в середньому 5,5 дня.',
        'Severe neutropenia lasts a median of 5.5 days.',
      ),
    ),
    group(
      7,
      'Високий',
      'High',
      'red',
      t(
        'Тяжка нейтропенія триває в середньому 12 днів, тяжка тромбоцитопенія буває у 87% хворих. Заздалегідь сплануйте профілактику інфекцій, трансфузії та, якщо є, резерв власних стовбурових клітин.',
        'Severe neutropenia lasts a median of 12 days and severe thrombocytopenia occurs in 87%. Plan infection prevention, transfusions and any stored autologous stem cells in advance.',
      ),
    ),
  ],
  sources: [
    source(
      'Rejeski K et al. CAR-HEMATOTOX: a model for CAR T-cell-related hematologic toxicity in relapsed/refractory large B-cell lymphoma. Blood 2021;138:2499–513',
      pmc(8893508),
      'Повний текст: бали, межа 2, тривалість цитопенії',
      'Full text: points, the limit of 2, duration of cytopenia',
    ),
  ],
})

// ── Transplantation ──────────────────────────────────────────────────────────────────────────

const ebmt = pointScore({
  id: 'ebmt-risk',
  title: t(
    'Ризик алогенної трансплантації (EBMT, або Gratwohl)',
    'Risk of allogeneic transplantation (EBMT, or Gratwohl)',
  ),
  purpose: t(
    'П’ять ознак, відомих ще до трансплантації',
    'Five features known before transplantation',
  ),
  items: [
    pick('age', 'Вік хворого', 'Age of the patient', [
      ['0', 'Менше 20 років', 'Under 20'],
      ['1', '20–40 років', '20–40'],
      ['2', 'Понад 40 років', 'Over 40'],
    ]),
    pick(
      'stage',
      'Стадія хвороби',
      'Disease stage',
      [
        ['0', 'Рання', 'Early'],
        ['1', 'Проміжна', 'Intermediate'],
        ['2', 'Пізня', 'Late'],
      ],
      t(
        'Рання — перша повна ремісія гострої лейкемії або хронічна фаза; пізня — активна хвороба без відповіді; решта — проміжна. При хронічній мієлоїдній лейкемії: перша хронічна фаза — 0, фаза акселерації — 1, бластний криз або друга й пізніші хронічні фази — 2',
        'Early: first complete remission of acute leukaemia, or chronic phase; late: active disease without response; the rest is intermediate. In chronic myeloid leukaemia: first chronic phase 0, accelerated phase 1, blast crisis or a second or later chronic phase 2',
      ),
    ),
    tick(
      'interval',
      1,
      'Від діагнозу до трансплантації минуло понад 12 місяців',
      'More than 12 months from diagnosis to transplantation',
      t(
        'Не рахують, якщо трансплантацію роблять у першій повній ремісії',
        'Not counted for transplantation in first complete remission',
      ),
    ),
    tick('donor', 1, 'Донор — не сумісний брат чи сестра', 'Donor other than a matched sibling'),
    tick('sex', 1, 'Донор — жінка, хворий — чоловік', 'Female donor for a male patient'),
  ],
  notes: () => [
    t(
      'П’ять років живуть 71% хворих із сумою 0 і 24% хворих із сумою 6–7. Від ускладнень трансплантації при сумі 0 помирають 15%.',
      'Five-year survival is 71% with a total of 0 and 24% with 6–7. Transplant-related mortality is 15% with a total of 0.',
    ),
  ],
  sources: [
    source(
      'Gratwohl A et al. Risk score for outcome after allogeneic hematopoietic stem cell transplantation: a retrospective analysis. Cancer 2009;115:4715–26',
      pubmed(19642176),
      'Резюме: складники, виживаність при 0 та 6–7 балах',
      'Abstract: components, survival at 0 and 6–7 points',
    ),
    source(
      'Baleydier F et al. Is the adult EBMT risk score valid and relevant for hematopoietic stem cell transplantation in children acute leukemia?. Bone Marrow Transplant 2026;61:1361-1367',
      pmc(13652724),
      'Повний текст: бали за кожну ознаку',
      'Full text: the points of each feature',
    ),
  ],
  caveat: t(
    'Дані 1980–2005 років, тому сучасні результати кращі.',
    'The data are from 1980–2005, so present results are better.',
  ),
})

const easix: Score = {
  id: 'easix',
  section: 'risk',
  title: t('Ушкодження судин за аналізами крові (EASIX)', 'Vessel damage from blood tests (EASIX)'),
  purpose: t(
    'Лактатдегідрогеназа × креатинін ÷ тромбоцити. Що вище число, то більша смертність після алогенної трансплантації',
    'Lactate dehydrogenase × creatinine ÷ platelets. The higher, the greater the mortality after allogeneic transplantation',
  ),
  fields: [
    number('ldh', 'Лактатдегідрогеназа', 'Lactate dehydrogenase', t('Од/л', 'U/L')),
    number('creatinine', 'Креатинін', 'Creatinine', UMOL),
    number('platelets', 'Тромбоцити', 'Platelets', G9),
  ],
  compute: (values) => {
    const ldh = num(values, 'ldh')
    const creatinine = num(values, 'creatinine')
    const platelets = num(values, 'platelets')
    if (ldh === undefined || creatinine === undefined || !platelets) return null
    return {
      value: { amount: (ldh * (creatinine / 88.4)) / platelets, decimals: 2 },
      notes: [
        t(
          'Спільної межі «норма — патологія» немає. Порівнюйте показник у того самого хворого або з межею конкретного дослідження.',
          'There is no agreed cut-off. Compare the value in the same patient over time, or with the limit of a given study.',
        ),
      ],
    }
  },
  sources: [
    source(
      'Luft T et al. EASIX in patients with acute graft-versus-host disease: a retrospective cohort analysis. Lancet Haematol 2017;4:e414–e423',
      pubmed(28733186),
      'Резюме: зв’язок із виживаністю',
      'Abstract: association with survival',
    ),
    source(
      'Luft T et al. EASIX and mortality after allogeneic stem cell transplantation. Bone Marrow Transplant 2020;55:553–61',
      pmc(8082940),
      'Повний текст: формула та одиниці',
      'Full text: the formula and units',
    ),
  ],
  caveat: t(
    'Після мієлоаблативного кондиціонування показник ненадійний: тромбоцити низькі через саме лікування.',
    'Unreliable after myeloablative conditioning, when treatment itself lowers platelets.',
  ),
}

export function acuteGvhdGrade(values: Values): number | null {
  const [skin, liver, upper, lower] = ['skin', 'liver', 'upper', 'lower'].map((key) =>
    typeof values[key] === 'string' ? Number(values[key]) : undefined,
  )
  if (skin === undefined || liver === undefined || upper === undefined || lower === undefined)
    return null
  if (skin === 4 || liver === 4 || lower === 4) return 4
  if (liver >= 2 || lower >= 2) return 3
  if (skin === 3 || liver === 1 || upper === 1 || lower === 1) return 2
  return skin > 0 ? 1 : 0
}

const ACUTE_GRADES: [uk: string, en: string, tone: Tone, ...notes: Text2[]][] = [
  ['Ознак хвороби немає', 'No disease', 'green'],
  [
    'Ступінь I',
    'Grade I',
    'yellow',
    t(
      'Уражено лише шкіру. Часто досить місцевого лікування.',
      'Skin only. Topical treatment is often enough.',
    ),
  ],
  [
    'Ступінь II',
    'Grade II',
    'orange',
    t(
      'Зазвичай потрібні системні глюкокортикоїди.',
      'Systemic glucocorticoids are usually needed.',
    ),
  ],
  [
    'Ступінь III',
    'Grade III',
    'red',
    t(
      'Тяжка форма: потрібне негайне системне лікування.',
      'Severe: immediate systemic treatment is needed.',
    ),
  ],
  [
    'Ступінь IV',
    'Grade IV',
    'red',
    t(
      'Загрожує життю: потрібне негайне системне лікування.',
      'Life-threatening: immediate systemic treatment is needed.',
    ),
  ],
]

const acuteGvhd: Score = {
  id: 'agvhd-magic',
  section: 'risk',
  title: t(
    'Гостра реакція «трансплантат проти хазяїна» (MAGIC)',
    'Acute graft-versus-host disease (MAGIC)',
  ),
  purpose: t(
    'Спершу оцінюють кожен орган, потім загальний ступінь. Для дорослих',
    'Each organ is staged first, then the overall grade. For adults',
  ),
  fields: [
    select('skin', 'Шкіра (рахують лише активне почервоніння)', 'Skin (active redness only)', [
      ['0', '0 — висипу немає', '0: no rash'],
      ['1', '1 — висип менше ніж на 25% поверхні тіла', '1: rash on less than 25% of body surface'],
      ['2', '2 — висип на 25–50%', '2: rash on 25–50%'],
      ['3', '3 — висип понад 50%', '3: rash on more than 50%'],
      [
        '4',
        '4 — суцільне почервоніння з пухирями й відшаруванням понад 5% шкіри',
        '4: generalised erythroderma with bullae and desquamation above 5%',
      ],
    ]),
    select('liver', 'Печінка: білірубін, мкмоль/л', 'Liver: bilirubin, µmol/L', [
      ['0', '0 — менше 34', '0: below 34'],
      ['1', '1 — 34–51', '1: 34–51'],
      ['2', '2 — 52–103', '2: 52–103'],
      ['3', '3 — 104–257', '3: 104–257'],
      ['4', '4 — понад 257', '4: above 257'],
    ]),
    select('upper', 'Стравохід і шлунок', 'Upper gut', [
      [
        '0',
        '0 — нудоти, блювання й втрати апетиту немає або вони непостійні',
        '0: no or intermittent nausea, vomiting or anorexia',
      ],
      [
        '1',
        '1 — нудота, блювання або втрата апетиту не минають',
        '1: persistent nausea, vomiting or anorexia',
      ],
    ]),
    select('lower', 'Кишка: пронос за добу', 'Lower gut: diarrhoea per day', [
      ['0', '0 — менше 500 мл або менше 3 разів', '0: below 500 mL or fewer than 3 episodes'],
      ['1', '1 — 500–999 мл або 3–4 рази', '1: 500–999 mL or 3–4 episodes'],
      ['2', '2 — 1000–1500 мл або 5–7 разів', '2: 1000–1500 mL or 5–7 episodes'],
      ['3', '3 — понад 1500 мл або понад 7 разів', '3: above 1500 mL or more than 7 episodes'],
      [
        '4',
        '4 — сильний біль у животі, непрохідність або явна кров, за будь-якого об’єму',
        '4: severe abdominal pain, ileus or grossly bloody stool, at any volume',
      ],
    ]),
  ],
  compute: (values) => {
    const grade = acuteGvhdGrade(values)
    return grade === null ? null : verdict(...ACUTE_GRADES[grade]!)
  },
  sources: [
    source(
      'Harris AC et al. International, Multicenter Standardization of Acute Graft-versus-Host Disease Clinical Data Collection: A Report from the MAGIC. Biol Blood Marrow Transplant 2016;22:4–10',
      pmc(4706482),
      'Повний текст, таблиця 1: стадії органів і загальний ступінь. Білірубін переведено з мг/дл',
      'Full text, Table 1: organ stages and overall grade. Bilirubin converted from mg/dL',
    ),
  ],
  caveat: t(
    'Висип, пронос і жовтяниця мають й інші причини: інфекція, ліки, венооклюзійна хвороба печінки. За можливості підтвердьте діагноз біопсією. Лікування не призначають лише за ступенем: зважайте на стан хворого.',
    'Rash, diarrhoea and jaundice have other causes: infection, drugs, veno-occlusive disease. Confirm by biopsy when possible. Treatment does not follow from the grade alone: weigh the state of the patient.',
  ),
}

const CHRONIC_ORGANS = ['skin', 'mouth', 'eyes', 'gut', 'liver', 'joints', 'genitals']

const chronicGvhd: Score = {
  id: 'cgvhd-nih',
  section: 'risk',
  title: t(
    'Хронічна реакція «трансплантат проти хазяїна» (NIH 2014)',
    'Chronic graft-versus-host disease (NIH 2014)',
  ),
  purpose: t(
    'Кожен орган оцінюють від 0 (норма) до 3 (тяжке ураження), а з цих оцінок складається загальна тяжкість',
    'Each organ is scored from 0 (normal) to 3 (severe), and the scores give the overall severity',
  ),
  fields: [
    select(
      'skin',
      'Шкіра',
      'Skin',
      [
        ['0', '0 — не уражена', '0: not involved'],
        [
          '1',
          '1 — уражено 1–18% поверхні, ущільнень немає',
          '1: 1–18% of the surface, no sclerosis',
        ],
        [
          '2',
          '2 — уражено 19–50% або є поверхневі ущільнення, шкіру ще можна взяти в складку',
          '2: 19–50%, or superficial sclerosis that can still be pinched',
        ],
        [
          '3',
          '3 — понад 50%, глибокі ущільнення, шкіра не береться в складку, обмежені рухи або виразки',
          '3: above 50%, deep sclerosis, skin cannot be pinched, impaired mobility or ulcers',
        ],
      ],
      t(
        'Якщо площа і вигляд шкіри дають різні оцінки, беріть вищу',
        'If the area and the skin features disagree, take the higher score',
      ),
    ),
    select('mouth', 'Рот', 'Mouth', [
      ['0', '0 — скарг немає', '0: no symptoms'],
      [
        '1',
        '1 — легкі скарги, їсти майже не заважають',
        '1: mild, eating not significantly limited',
      ],
      ['2', '2 — помірні скарги, їсти частково важко', '2: moderate, eating partly limited'],
      ['3', '3 — тяжкі скарги, їсти дуже важко', '3: severe, eating greatly limited'],
    ]),
    select('eyes', 'Очі', 'Eyes', [
      ['0', '0 — скарг немає', '0: no symptoms'],
      [
        '1',
        '1 — легка сухість, зволожувальні краплі до 3 разів на день',
        '1: mild dryness, lubricant drops up to 3 times a day',
      ],
      [
        '2',
        '2 — помірна сухість, краплі понад 3 рази на день або закриті слізні точки, зір не погіршився',
        '2: moderate dryness, drops more than 3 times a day or punctal plugs, no new loss of vision',
      ],
      [
        '3',
        '3 — тяжка сухість, потрібні спеціальні окуляри, хворий не може працювати або втрачає зір',
        '3: severe dryness, special eyewear needed, unable to work or losing vision',
      ],
    ]),
    select(
      'gut',
      'Травний канал',
      'Gut',
      [
        ['0', '0 — скарг немає', '0: no symptoms'],
        ['1', '1 — скарги є, схуднення менше 5%', '1: symptoms, weight loss below 5%'],
        [
          '2',
          '2 — схуднення 5–15% або помірний пронос, що не заважає повсякденним справам',
          '2: weight loss 5–15%, or moderate diarrhoea not interfering with daily life',
        ],
        [
          '3',
          '3 — схуднення понад 15%, потрібне додаткове харчування, розширення стравоходу або тяжкий пронос',
          '3: weight loss above 15%, nutritional support, oesophageal dilation or severe diarrhoea',
        ],
      ],
      t('Схуднення рахують за останні 3 місяці', 'Weight loss over the last 3 months'),
    ),
    select('liver', 'Печінка', 'Liver', [
      [
        '0',
        '0 — білірубін у нормі, аланінамінотрансфераза і лужна фосфатаза менше 3 норм',
        '0: normal bilirubin, alanine aminotransferase and alkaline phosphatase below 3 times normal',
      ],
      [
        '1',
        '1 — білірубін у нормі, аланінамінотрансфераза 3–5 норм або лужна фосфатаза від 3 норм',
        '1: normal bilirubin, alanine aminotransferase 3–5 times normal or alkaline phosphatase 3 times or more',
      ],
      [
        '2',
        '2 — білірубін підвищений, але до 51 мкмоль/л, або аланінамінотрансфераза понад 5 норм',
        '2: bilirubin raised up to 51 µmol/L, or alanine aminotransferase above 5 times normal',
      ],
      ['3', '3 — білірубін понад 51 мкмоль/л', '3: bilirubin above 51 µmol/L'],
    ]),
    select('joints', 'Суглоби й фасції', 'Joints and fascia', [
      ['0', '0 — скарг немає', '0: no symptoms'],
      [
        '1',
        '1 — легка скутість рук чи ніг, повсякденним справам не заважає',
        '1: mild tightness of arms or legs, daily activities not affected',
      ],
      [
        '2',
        '2 — скутість або контрактури, рухи обмежені, повсякденні справи частково утруднені',
        '2: tightness or contractures, reduced movement, daily activities partly limited',
      ],
      [
        '3',
        '3 — контрактури, хворий не може сам одягнутися чи зав’язати шнурки',
        '3: contractures, unable to dress or tie shoes',
      ],
    ]),
    select(
      'genitals',
      'Статеві органи',
      'Genital tract',
      [
        ['0', '0 — змін немає', '0: no signs'],
        ['1', '1 — легкі зміни під час огляду', '1: mild signs on examination'],
        [
          '2',
          '2 — помірні зміни, огляд може бути болісним',
          '2: moderate signs, examination may be uncomfortable',
        ],
        ['3', '3 — тяжкі зміни', '3: severe signs'],
      ],
      t('Оцінює спеціаліст', 'Scored by a specialist'),
    ),
    select(
      'lungs',
      'Легені',
      'Lungs',
      [
        [
          '0',
          '0 — скарг немає, об’єм форсованого видиху 80% або більше',
          '0: no symptoms, forced expiratory volume 80% or more',
        ],
        [
          '1',
          '1 — задишка на одному поверсі сходів або 60–79%',
          '1: breathless after one flight of stairs, or 60–79%',
        ],
        [
          '2',
          '2 — задишка на рівному місці або 40–59%',
          '2: breathless on level ground, or 40–59%',
        ],
        [
          '3',
          '3 — задишка в спокої, потреба в кисні або 39% чи менше',
          '3: breathless at rest, on oxygen, or 39% or less',
        ],
      ],
      t(
        'Об’єм форсованого видиху за першу секунду, відсоток від належного. Якщо він розходиться зі скаргами, беріть за основу його',
        'Forced expiratory volume in one second, percent of predicted. If it disagrees with the symptoms, go by it',
      ),
    ),
  ],
  compute: (values) => {
    if (!values.lungs || CHRONIC_ORGANS.some((key) => !values[key])) return null
    const scores = CHRONIC_ORGANS.map((key) => Number(values[key]))
    const involved = scores.filter((score) => score > 0).length
    const worst = Math.max(...scores)
    const lungs = Number(values.lungs)
    if (worst === 3 || lungs >= 2) {
      return verdict(
        'Тяжка',
        'Severe',
        'red',
        t(
          'Хоча б один орган з оцінкою 3 або легені з оцінкою 2–3. Потрібне системне лікування.',
          'At least one organ scored 3, or lungs scored 2–3. Systemic treatment is needed.',
        ),
      )
    }
    if (worst === 2 || lungs === 1 || involved >= 3) {
      return verdict(
        'Помірна',
        'Moderate',
        'orange',
        t(
          'Три органи або більше з оцінкою 1, хоча б один з оцінкою 2 чи легені з оцінкою 1. Зазвичай потрібне системне лікування.',
          'Three or more organs scored 1, at least one scored 2, or lungs scored 1. Systemic treatment is usually needed.',
        ),
      )
    }
    return worst === 1
      ? verdict(
          'Легка',
          'Mild',
          'yellow',
          t(
            'Один-два органи з оцінкою 1, легені не уражені. Зазвичай досить місцевого лікування.',
            'One or two organs scored 1, lungs not involved. Topical treatment is usually enough.',
          ),
        )
      : verdict('Ознак хвороби немає', 'No disease', 'green')
  },
  sources: [
    source(
      'Jagasia MH et al. National Institutes of Health Consensus Development Project on Criteria for Clinical Trials in Chronic Graft-versus-Host Disease: 2014 Diagnosis and Staging. Biol Blood Marrow Transplant 2015;21:389–401',
      pmc(4329079),
      'Повний текст: правило легкої, помірної й тяжкої форми',
      'Full text: the rule for mild, moderate and severe disease',
    ),
    source(
      'UpToDate: Treatment of chronic graft-versus-host disease (2026)',
      'https://www.uptodate.com/contents/treatment-of-chronic-graft-versus-host-disease',
      'Те саме правило й підхід до лікування за тяжкістю',
      'The same rule and treatment by severity',
    ),
    source(
      'UpToDate: Organ scoring of chronic GVHD (2026)',
      'https://www.uptodate.com/contents/image?imageKey=HEME%2F69017',
      'Бланк NIH: ознаки кожної оцінки для кожного органа',
      'The NIH form: the signs of every score for every organ',
    ),
  ],
  caveat: t(
    'Не враховуйте зміни, які повністю пояснює інша причина. UpToDate додатково вважає помірною форму із загальним станом за ECOG 3 або гірше, а тяжкою — з тромбоцитами менше 100×10⁹/л.',
    'Leave out changes fully explained by another cause. UpToDate also counts an ECOG performance status of 3 or worse as moderate and platelets below 100×10⁹/L as severe.',
  ),
}

const VOD_SIGNS = ['liver', 'weight', 'ascites']

const vod: Score = {
  id: 'vod-ebmt',
  section: 'risk',
  title: t(
    'Венооклюзійна хвороба печінки після трансплантації (EBMT 2023)',
    'Veno-occlusive disease of the liver after transplantation (EBMT 2023)',
  ),
  purpose: t(
    'Визначає, наскільки певний діагноз: імовірний, клінічний чи доведений. Для дорослих',
    'Shows how certain the diagnosis is: probable, clinical or proven. For adults',
  ),
  fields: [
    check('bilirubin', 'Білірубін 34 мкмоль/л або більше', 'Bilirubin 34 µmol/L or more'),
    check('liver', 'Болюче збільшення печінки', 'Painful enlarged liver'),
    check('weight', 'Приріст маси тіла понад 5%', 'Weight gain above 5%'),
    check('ascites', 'Асцит', 'Ascites'),
    check(
      'ultrasound',
      'Характерні зміни на ультразвуковому дослідженні або еластографії',
      'Suggestive findings on ultrasound or elastography',
    ),
    check(
      'proven',
      'Підтверджено біопсією або градієнт тиску в печінкових венах 10 мм рт. ст. чи більше',
      'Proven by biopsy, or hepatic venous pressure gradient 10 mmHg or more',
    ),
  ],
  compute: (values): Outcome => {
    const act = t(
      'Не чекайте доведення: стан швидко гіршає. Почніть підтримувальне лікування і вирішіть питання про дефібротид.',
      'Do not wait for proof: the state can worsen fast. Start supportive care and decide on defibrotide.',
    )
    if (on(values, 'proven')) return verdict('Діагноз доведено', 'Proven', 'red', act)
    const signs = VOD_SIGNS.filter((key) => on(values, key)).length
    const bilirubin = on(values, 'bilirubin')
    if (bilirubin && signs >= 2)
      return verdict('Клінічний діагноз', 'Clinical diagnosis', 'red', act)
    const any = signs + (bilirubin ? 1 : 0) + (on(values, 'ultrasound') ? 1 : 0)
    return any >= 2
      ? verdict('Діагноз імовірний', 'Probable', 'orange', act)
      : verdict(
          'Критеріїв бракує',
          'Criteria not met',
          'gray',
          t(
            'Продовжуйте щодня зважувати хворого й визначати білірубін.',
            'Keep weighing the patient and measuring bilirubin daily.',
          ),
        )
  },
  sources: [
    source(
      'Mohty M et al. Diagnosis and severity criteria for sinusoidal obstruction syndrome/veno-occlusive disease in adult patients: a refined classification from the EBMT. Bone Marrow Transplant 2023;58:749–54',
      pubmed(37095231),
      'Першоджерело (резюме)',
      'The original publication (abstract)',
    ),
    source(
      'Ichikawa H et al. Utility of the refined EBMT diagnostic and severity criteria 2023 for sinusoidal obstruction syndrome/veno-occlusive disease. Bone Marrow Transplant 2024;59:518-525',
      pmc(10994840),
      'Повний текст, таблиця: критерії кожного рівня',
      'Full text, table: criteria of each level',
    ),
  ],
  caveat: t(
    'Для дітей критерії інші: у них хвороба часто починається без жовтяниці. Перш ніж ставити діагноз, виключіть інші причини змін печінки.',
    'Children have other criteria: their disease often starts without jaundice. Rule out other causes of the liver changes first.',
  ),
}

export const CELL_THERAPY_SCORES: Score[] = [
  crs,
  icans,
  carHematotox,
  ebmt,
  easix,
  acuteGvhd,
  chronicGvhd,
  vod,
]
