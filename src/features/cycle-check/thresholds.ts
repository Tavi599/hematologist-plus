/**
 * Blood counts a regimen asks for on the first day of a cycle, and what its protocol does when
 * they are lower. Every threshold is read from the regimen's own Oxford (NSSG, Thames Valley)
 * protocol; the wording is ours. A regimen with no protocol of its own here has no entry: the
 * thresholds of a similar one are never lent to it.
 */
import type { Text2 } from '../irradiated/indications'

const t = (uk: string, en: string): Text2 => ({ uk, en })

/** Strongest first in effect: hold the cycle, give it at a lower dose, give it with a caution. */
export type CountVerdict = 'delay' | 'reduce' | 'caution'

export interface CountBand {
  /** The band holds below this count, ×10⁹/L… */
  below: number
  /** …or at it too, where the protocol writes «> 75» rather than «≥ 75». */
  orEqual?: true
  verdict: CountVerdict
  text: Text2
}

export interface CycleRule {
  id: string
  regimenIds: string[]
  /** Lowest band first: the first one the count falls into is the answer. */
  anc: CountBand[]
  platelets: CountBand[]
  /** What the protocol adds that the two counts do not decide. */
  notes?: Text2[]
  /** The protocol excepts low counts caused by the disease in the marrow. */
  marrowException?: true
  /** The protocol starts the first cycle whatever the counts are. */
  firstCycleAnyCounts?: true
  /** Cycles the rule is written for; without it, every cycle. */
  cycles?: { from: number; to: number | null }
  source: { name: string; url: string }
}

const NSSG = 'https://nssg.oxford-haematology.org.uk'
const lymphoma = (file: string) => ({
  name: `NSSG ${file.split('-').slice(0, 2).join('.')}`,
  url: `${NSSG}/lymphoma/documents/lymphoma-chemo-protocols/${file}.pdf`,
})
const myeloma = (file: string) => ({
  name: `NSSG ${file.split('-').slice(0, 2).join('.')}`,
  url: `${NSSG}/myeloma/pdf-protocols/${file}.pdf`,
})
const myeloid = (file: string) => ({
  name: `NSSG ${file.split('-').slice(0, 2).join('.')}`,
  url: `${NSSG}/myeloid/protocols/${file}.pdf`,
})

const WEEK = t('Відкласти цикл на тиждень', 'Delay the cycle by a week')
const CONSIDER_WEEK = t(
  'Розглянути відкладення циклу на тиждень',
  'Consider delaying the cycle by a week',
)
const NOT_START = t(
  'Новий цикл не починати, доки показник не відновиться',
  'Do not start a new cycle until the count recovers',
)
const FIT_ONLY = t(
  'Якщо хворий почувається добре, вводити повні дози; якщо погано, відкласти на тиждень',
  'Fit and well: full doses; unwell: delay by a week',
)
const NON_HAEM_1 = t(
  'Негематологічна токсичність має зменшитися до 1 ступеня або до вихідного стану',
  'Non-haematological toxicity must settle to grade 1 or to the baseline',
)
const LEN_MARROW = t(
  'Якщо показники низькі через саму мієлому, протокол радить розглянути філграстим і переливання тромбоцитів',
  'When the myeloma itself lowers the counts, the protocol advises considering G-CSF and platelet support',
)
const BORTEZOMIB_70 = t(
  'Перевіряти аналіз крові перед кожною дозою бортезомібу і вводити його лише після результату',
  'Check the blood count before every dose of bortezomib and give it only with the result in hand',
)
const BORTEZOMIB_25 = t(
  'Дозу бортезомібу пропустити. Якщо тромбоцити низькі через ураження кісткового мозку, розглянути введення з переливанням тромбоцитів',
  'Omit the dose of bortezomib. When the marrow disease is the cause, consider giving it with platelet support',
)

const hold = (below: number, text: Text2 = NOT_START): CountBand => ({
  below,
  verdict: 'delay',
  text,
})
/** «Start when the count is above N»: at N itself the cycle still waits. */
const holdAt = (below: number, text: Text2 = NOT_START): CountBand => ({
  ...hold(below, text),
  orEqual: true,
})
const reduce = (below: number, text: Text2): CountBand => ({ below, verdict: 'reduce', text })
const caution = (below: number, text: Text2): CountBand => ({ below, verdict: 'caution', text })

const CHOP_75 = t(
  'Циклофосфамід і доксорубіцин: 75% дози',
  'Cyclophosphamide and doxorubicin: 75% of the dose',
)

export const CYCLE_RULES: CycleRule[] = [
  {
    id: 'chop-21',
    regimenIds: ['r-chop-21', 'chop-21'],
    anc: [hold(0.5, CONSIDER_WEEK), caution(1, FIT_ONLY)],
    platelets: [
      hold(50, CONSIDER_WEEK),
      reduce(
        75,
        t(
          'Розглянути 75% дози циклофосфаміду й доксорубіцину',
          'Consider 75% of the cyclophosphamide and doxorubicin dose',
        ),
      ),
    ],
    source: lymphoma('L-80-r-chop-21'),
  },
  {
    id: 'mini-chop',
    regimenIds: ['r-mini-chop'],
    anc: [hold(0.5, WEEK), caution(1, FIT_ONLY)],
    platelets: [hold(50, WEEK), reduce(75, CHOP_75)],
    source: lymphoma('L-83-r-mini-chop'),
  },
  {
    id: 'chop-14',
    regimenIds: ['r-chop-14'],
    anc: [hold(1, WEEK)],
    platelets: [hold(50, WEEK), reduce(75, CHOP_75)],
    source: lymphoma('L-48-chop-14-plus-minus-ritux'),
  },
  {
    id: 'pola-r-chp',
    regimenIds: ['pola-r-chp-cycle-1', 'pola-r-chp'],
    anc: [
      hold(
        1,
        t(
          'Відкласти не більше ніж на 14 днів, розглянути філграстим. Відновлення до 1,0 за 7 днів: попередні дози; за 8 днів і довше: розглянути зниження дози доксорубіцину, циклофосфаміду чи обох',
          'Delay by 14 days at most, consider G-CSF. Recovery to 1.0 within 7 days: the previous doses; in 8 days or more: consider a lower dose of doxorubicin, cyclophosphamide or both',
        ),
      ),
    ],
    platelets: [
      hold(
        50,
        t(
          'Відкласти не більше ніж на 14 днів. Відновлення до 75 за 7 днів: попередні дози; за 8 днів і довше: розглянути зниження дози доксорубіцину, циклофосфаміду чи обох',
          'Delay by 14 days at most. Recovery to 75 within 7 days: the previous doses; in 8 days or more: consider a lower dose of doxorubicin, cyclophosphamide or both',
        ),
      ),
      caution(
        75,
        t(
          'Протокол прямо не описує цей проміжок: він відкладає при 3–4 ступені (нижче 50) і чекає відновлення до 75',
          'The protocol does not describe this range: it delays at grade 3-4 (below 50) and waits for 75',
        ),
      ),
    ],
    source: lymphoma('L-144-pola-r-chp'),
  },
  {
    id: 'da-epoch',
    regimenIds: ['da-epoch-r', 'da-epoch'],
    anc: [
      holdAt(
        1,
        t(
          'Аналіз крові щодня до відновлення, за потреби філграстим',
          'Repeat the count daily until it recovers, with G-CSF as needed',
        ),
      ),
    ],
    platelets: [
      holdAt(
        75,
        t('Аналіз крові щодня до відновлення', 'Repeat the count daily until it recovers'),
      ),
    ],
    notes: [
      t(
        'Рівень дози наступного циклу визначають за найнижчими нейтрофілами й тромбоцитами попереднього',
        'The dose level of the next cycle follows the nadir of neutrophils and platelets of the last one',
      ),
    ],
    source: lymphoma('L-66-da-epoch-r-etoposide'),
  },
  {
    id: 'codox-m-ivac',
    regimenIds: ['r-codox-m', 'r-ivac'],
    anc: [holdAt(1)],
    platelets: [holdAt(75)],
    notes: [
      t(
        'Показники мають утриматися 24 години після скасування філграстиму',
        'The counts must hold for 24 hours after G-CSF is stopped',
      ),
      t(
        'Інші токсичні прояви 3–4 ступеня: чекати зменшення до 2 ступеня',
        'Other grade 3-4 toxicity: wait until it settles to grade 2',
      ),
    ],
    source: lymphoma('L-49-r-codox-m-r-ivac'),
  },
  {
    id: 'abvd',
    regimenIds: ['abvd', 'avd'],
    anc: [],
    platelets: [
      caution(50, t('Обговорити із завідувачем відділення', 'Discuss with the consultant')),
    ],
    notes: [
      t(
        'Протокол вводить повні дози вчасно за будь-якої кількості нейтрофілів. Поки в схемі є блеоміцин, філграстим не призначають',
        'The protocol gives full doses on time whatever the neutrophil count. No G-CSF while bleomycin is part of the course',
      ),
      t(
        'Хворому, який погано почувається, введення відкладають на тиждень; при сепсисі з нейтропенією рішення ухвалює завідувач відділення',
        'An unwell patient waits a week; neutropenic sepsis is for the consultant to decide on',
      ),
    ],
    source: lymphoma('L-8-abvd'),
  },
  {
    id: 'bv-avd',
    regimenIds: ['bv-avd'],
    anc: [],
    platelets: [
      caution(50, t('Обговорити із завідувачем відділення', 'Discuss with the consultant')),
    ],
    notes: [
      t(
        'Хворому, який погано почувається, введення відкладають на тиждень; при сепсисі з нейтропенією рішення ухвалює завідувач відділення',
        'An unwell patient waits a week; neutropenic sepsis is for the consultant to decide on',
      ),
    ],
    source: lymphoma('L-154-bv-avd'),
  },
  {
    id: 'beacopdac',
    regimenIds: ['beacopdac-escalated'],
    anc: [],
    platelets: [holdAt(80)],
    notes: [
      t(
        'Протокол зважає на лейкоцити, а не на нейтрофіли: починати, коли їх понад 2,5 ×10⁹/л',
        'The protocol goes by the white cells, not the neutrophils: start above 2.5 ×10⁹/L',
      ),
    ],
    cycles: { from: 2, to: null },
    source: lymphoma('L-95-beacopdac-14-or-beacopdac-escalated'),
  },
  {
    id: 'chlvpp',
    regimenIds: ['chlvpp'],
    anc: [hold(1.5, t('Відкласти на 1–2 тижні', 'Delay by 1-2 weeks'))],
    platelets: [hold(100, t('Відкласти на 1–2 тижні', 'Delay by 1-2 weeks'))],
    source: lymphoma('L-79-chlvpp'),
  },
  {
    id: 'brentuximab-mono',
    regimenIds: ['brentuximab-mono'],
    anc: [
      hold(
        1,
        t(
          'Зачекати, доки нейтрофілів стане щонайменше 1,0 або до вихідного рівня; далі та сама доза',
          'Wait until the neutrophils are at least 1.0 or back to the baseline; then the same dose',
        ),
      ),
    ],
    platelets: [],
    source: lymphoma('L-9-brentuximab-vedotin'),
  },
  {
    id: 'bv-chp',
    regimenIds: ['bv-chp'],
    anc: [hold(1, WEEK)],
    platelets: [
      hold(50, WEEK),
      reduce(
        75,
        t(
          'Брентуксимаб у повній дозі, циклофосфамід і доксорубіцин: 75%',
          'Brentuximab in full, cyclophosphamide and doxorubicin at 75%',
        ),
      ),
    ],
    source: lymphoma('L-127-brentuximab-with-chp'),
  },
  {
    id: 'br',
    regimenIds: ['br'],
    anc: [hold(1, CONSIDER_WEEK)],
    platelets: [hold(75, CONSIDER_WEEK)],
    notes: [
      t(
        'Інші токсичні прояви 3–4 ступеня: чекати зменшення до 2 ступеня',
        'Other grade 3-4 toxicity: wait until it settles to grade 2',
      ),
    ],
    source: lymphoma('L-45-bendamustine-r-nhl'),
  },
  {
    id: 'br-cll',
    regimenIds: ['br-cll'],
    anc: [hold(1, CONSIDER_WEEK)],
    platelets: [hold(100, CONSIDER_WEEK)],
    source: lymphoma('L-44-bendamustine-70-r-cll'),
  },
  {
    id: 'o-b',
    regimenIds: ['o-b-cycle-1', 'o-b'],
    anc: [hold(1)],
    platelets: [hold(100)],
    marrowException: true,
    source: lymphoma('L-91-obinutuzumab-and-bendamustine'),
  },
  {
    id: 'br-acala',
    regimenIds: ['br-acala'],
    anc: [
      hold(
        1,
        t(
          'Відкласти на тиждень, розглянути філграстим. Після відновлення бендамустин 70 мг/м²',
          'Delay by a week, consider G-CSF. After recovery bendamustine 70 mg/m²',
        ),
      ),
    ],
    platelets: [
      hold(
        50,
        t(
          'Відкласти на тиждень. Коли тромбоцитів стане 75 або до вихідного рівня, бендамустин 70 мг/м²',
          'Delay by a week. Once the platelets reach 75 or the baseline, bendamustine 70 mg/m²',
        ),
      ),
    ],
    source: lymphoma('L-157-r-benda-acala'),
  },
  {
    id: 'chlorambucil',
    regimenIds: ['chlorambucil-mono', 'r-chlorambucil-cycle-1', 'r-chlorambucil'],
    anc: [hold(1)],
    platelets: [hold(100)],
    marrowException: true,
    source: lymphoma('L-26-chlorambucil'),
  },
  {
    id: 'r-cvp',
    regimenIds: ['r-cvp'],
    anc: [
      reduce(
        0.5,
        t('Циклофосфамід не вводити, вінкристин 100%', 'Omit cyclophosphamide, vincristine 100%'),
      ),
      reduce(1, t('Циклофосфамід 50%, вінкристин 100%', 'Cyclophosphamide 50%, vincristine 100%')),
      reduce(
        1.5,
        t('Циклофосфамід 75%, вінкристин 100%', 'Cyclophosphamide 75%, vincristine 100%'),
      ),
    ],
    platelets: [
      reduce(
        50,
        t('Циклофосфамід не вводити, вінкристин 100%', 'Omit cyclophosphamide, vincristine 100%'),
      ),
      reduce(
        100,
        t('Циклофосфамід 50%, вінкристин 100%', 'Cyclophosphamide 50%, vincristine 100%'),
      ),
    ],
    notes: [
      t(
        'Якщо знижені обидва показники, дозу визначає тяжчий із них',
        'When both counts are low, the worse one sets the dose',
      ),
    ],
    source: lymphoma('L-82-r-cvp'),
  },
  {
    id: 'gdp',
    regimenIds: ['r-gdp', 'gdp'],
    anc: [
      hold(
        1,
        t(
          'Відкласти на тиждень. Якщо тоді нейтрофілів щонайменше 0,5, вводити повні дози разом із філграстимом; якщо менше, аналіз кожні 3 дні',
          'Delay by a week. If the neutrophils are then at least 0.5, give full doses with G-CSF; if lower, repeat the count every 3 days',
        ),
      ),
    ],
    platelets: [
      hold(
        75,
        t(
          'Відкласти на тиждень. Якщо тоді тромбоцитів щонайменше 50, вводити повні дози, за потреби з переливанням; якщо менше, аналіз кожні 3 дні',
          'Delay by a week. If the platelets are then at least 50, give full doses, with transfusion as needed; if lower, repeat the count every 3 days',
        ),
      ),
    ],
    notes: [
      t(
        'Якщо показники, ймовірно, низькі через ураження кісткового мозку, протокол лікує після тижня відкладення попри них; рішення ухвалюють із завідувачем відділення',
        'When the marrow disease is the likely cause, the protocol treats after a week of delay despite the counts; decided with the consultant',
      ),
    ],
    source: lymphoma('L-62-r-gdp'),
  },
  {
    id: 'ice',
    regimenIds: ['r-ice', 'ice'],
    anc: [hold(1)],
    platelets: [hold(50)],
    source: lymphoma('L-24-r-ice'),
  },
  {
    id: 'eshap',
    regimenIds: ['r-eshap', 'eshap'],
    anc: [hold(1)],
    platelets: [hold(75)],
    source: lymphoma('L-35-e-shap-and-r-eshap'),
  },
  {
    id: 'dhaox',
    regimenIds: ['r-dhaox', 'dhaox'],
    anc: [
      hold(1, t('Відкласти на тиждень або до відновлення', 'Delay by a week or until recovery')),
    ],
    platelets: [
      hold(100, t('Відкласти на тиждень або до відновлення', 'Delay by a week or until recovery')),
    ],
    source: lymphoma('L-133-r-dhaox'),
  },
  {
    id: 'gem-ox',
    regimenIds: ['r-gem-ox', 'gem-ox'],
    anc: [
      hold(
        1,
        t(
          'Відкласти на тиждень або до відновлення. На наступні цикли розглянути філграстим і гемцитабін 750 мг/м²',
          'Delay by a week or until recovery. For the next cycles consider G-CSF and gemcitabine 750 mg/m²',
        ),
      ),
    ],
    platelets: [
      hold(
        100,
        t(
          'Відкласти на тиждень або до відновлення. На наступні цикли розглянути гемцитабін 750 мг/м²',
          'Delay by a week or until recovery. For the next cycles consider gemcitabine 750 mg/m²',
        ),
      ),
    ],
    source: lymphoma('L-100-r-gem-ox'),
  },
  {
    id: 'r-bac',
    regimenIds: ['r-bac'],
    anc: [
      hold(
        1,
        t(
          'Відкласти на тиждень; розглянути зменшення бендамустину й цитарабіну на 25%',
          'Delay by a week; consider 25% less bendamustine and cytarabine',
        ),
      ),
    ],
    platelets: [
      hold(
        100,
        t(
          'Відкласти на тиждень; розглянути зменшення бендамустину й цитарабіну на 25%',
          'Delay by a week; consider 25% less bendamustine and cytarabine',
        ),
      ),
    ],
    marrowException: true,
    source: lymphoma('L-19-r-bac'),
  },
  {
    id: 'r-gcvp',
    regimenIds: ['r-gcvp'],
    anc: [
      hold(
        0.5,
        t(
          'Зачекати, доки нейтрофілів стане 1,0, а тромбоцитів 75, тоді повна доза',
          'Wait until the neutrophils reach 1.0 and the platelets 75, then the full dose',
        ),
      ),
      reduce(1, t('75% дози', '75% of the dose')),
    ],
    platelets: [
      hold(
        50,
        t(
          'Зачекати, доки нейтрофілів стане 1,0, а тромбоцитів 75, тоді повна доза',
          'Wait until the neutrophils reach 1.0 and the platelets 75, then the full dose',
        ),
      ),
      reduce(75, t('75% дози', '75% of the dose')),
    ],
    source: lymphoma('L-31-r-gcvp'),
  },
  {
    id: 'r2',
    regimenIds: ['r2-cycle-1', 'r2'],
    anc: [hold(1)],
    platelets: [hold(50)],
    marrowException: true,
    source: lymphoma('L-122-rituximab-lenalidomide'),
  },
  {
    id: 'vcd',
    regimenIds: ['vcd'],
    anc: [hold(1)],
    platelets: [hold(70)],
    notes: [
      NON_HAEM_1,
      t(
        'У наступні дні бортезомібу: дозу пропустити, якщо тромбоцитів 30 і менше або нейтрофілів 0,75 і менше',
        'On the later bortezomib days: omit the dose at platelets of 30 or lower or neutrophils of 0.75 or lower',
      ),
    ],
    source: myeloma('MM-12-cy-bor-dex'),
  },
  {
    id: 'vrd',
    regimenIds: ['vrd'],
    anc: [hold(0.5, t('Леналідомід не давати', 'Do not give lenalidomide'))],
    platelets: [
      hold(25, BORTEZOMIB_25),
      hold(
        30,
        t(
          'Леналідомід не давати; бортезоміб лише після аналізу крові перед кожною дозою',
          'Do not give lenalidomide; bortezomib only with a blood count before every dose',
        ),
      ),
      caution(70, BORTEZOMIB_70),
    ],
    notes: [LEN_MARROW],
    source: myeloma('MM-6-bortezomib-len-dex'),
  },
  {
    id: 'vtd',
    regimenIds: ['vtd'],
    anc: [],
    platelets: [hold(25, BORTEZOMIB_25), caution(70, BORTEZOMIB_70)],
    source: myeloma('MM-8-bortezomib-thal-dex-28d'),
  },
  {
    id: 'bortezomib-mono',
    regimenIds: ['bortezomib-mono'],
    anc: [],
    platelets: [hold(25, BORTEZOMIB_25), caution(70, BORTEZOMIB_70)],
    source: myeloma('MM-4-bortezomib-21d'),
  },
  {
    id: 'rd',
    regimenIds: ['rd'],
    anc: [hold(1)],
    platelets: [hold(30)],
    notes: [LEN_MARROW],
    source: myeloma('MM-18-lenalidomide-dex'),
  },
  {
    id: 'crd',
    regimenIds: ['crd'],
    anc: [
      hold(
        0.5,
        t(
          'Не давати ні леналідомід, ні циклофосфамід',
          'Give neither lenalidomide nor cyclophosphamide',
        ),
      ),
      hold(1, t('Циклофосфамід відкласти до відновлення', 'Hold cyclophosphamide until recovery')),
    ],
    platelets: [
      hold(
        30,
        t(
          'Не давати ні леналідомід, ні циклофосфамід',
          'Give neither lenalidomide nor cyclophosphamide',
        ),
      ),
      hold(50, t('Циклофосфамід відкласти до відновлення', 'Hold cyclophosphamide until recovery')),
    ],
    notes: [LEN_MARROW],
    source: myeloma('MM-17-lena-cyclop-dex'),
  },
  {
    id: 'ird',
    regimenIds: ['ird'],
    anc: [hold(1)],
    platelets: [hold(75)],
    notes: [NON_HAEM_1],
    source: myeloma('MM-33-ixazomib-with-lenalidomide-and-dexamethasone'),
  },
  {
    id: 'krd',
    regimenIds: ['krd-cycle-1', 'krd'],
    anc: [hold(1, t('Обговорити із завідувачем відділення', 'Discuss with the consultant'))],
    platelets: [hold(75, t('Обговорити із завідувачем відділення', 'Discuss with the consultant'))],
    notes: [LEN_MARROW],
    source: myeloma('MM-34-car-len-dex'),
  },
  {
    id: 'kd',
    regimenIds: ['kd-cycle-1', 'kd'],
    anc: [hold(1)],
    platelets: [hold(50)],
    notes: [NON_HAEM_1],
    source: myeloma('MM-39-carfilzomib-and-dexamethasone'),
  },
  {
    id: 'kcd',
    regimenIds: ['kcd'],
    anc: [hold(1)],
    platelets: [hold(50)],
    notes: [NON_HAEM_1],
    source: myeloma('MM-28-cyclophosphamide-carfilzomib-dexamethasone'),
  },
  {
    id: 'pom-dex',
    regimenIds: ['pom-dex'],
    anc: [hold(1)],
    platelets: [hold(50)],
    source: myeloma('MM-22-pomalidomide-dex'),
  },
  {
    id: 'pvd',
    regimenIds: ['pvd-cycle-1-8', 'pvd'],
    anc: [hold(1)],
    platelets: [hold(50), caution(70, BORTEZOMIB_70)],
    source: myeloma('MM-49-pvd-21-day-cycle'),
  },
  {
    id: 'dpd',
    regimenIds: ['dpd-cycle-1-2', 'dpd-cycle-3-6', 'dpd'],
    anc: [hold(1)],
    platelets: [hold(50)],
    source: myeloma('MM-51-daratumumab-with-pomalidomide-and-dexamethasone'),
  },
  {
    id: 'd-rd',
    regimenIds: ['d-rd-cycle-1-2', 'd-rd-cycle-3-6', 'd-rd'],
    anc: [hold(1)],
    platelets: [hold(50)],
    notes: [LEN_MARROW],
    source: myeloma('MM-38-dara-len-dex'),
  },
  {
    id: 'd-vtd',
    regimenIds: ['d-vtd-cycle-1-2', 'd-vtd'],
    anc: [hold(1)],
    platelets: [hold(70)],
    notes: [NON_HAEM_1],
    source: myeloma('MM-56-d-vtd'),
  },
  {
    id: 'dvrd',
    regimenIds: ['dvrd-cycle-1-2', 'dvrd-cycle-3-8'],
    anc: [hold(1)],
    platelets: [hold(70)],
    notes: [t('Гемоглобін має бути щонайменше 75 г/л', 'Haemoglobin must be at least 75 g/L')],
    source: myeloma('MM-72-dvrd'),
  },
  {
    id: 'dvrd-late',
    regimenIds: ['dvrd'],
    anc: [hold(1)],
    platelets: [hold(50)],
    notes: [t('Гемоглобін має бути щонайменше 75 г/л', 'Haemoglobin must be at least 75 g/L')],
    source: myeloma('MM-72-dvrd'),
  },
  {
    id: 'lenalidomide-maintenance',
    regimenIds: ['lenalidomide-maintenance'],
    anc: [hold(1)],
    platelets: [hold(75)],
    source: myeloma('MM-59-lenalidomide-maintenance'),
  },
  {
    id: 'mp',
    regimenIds: ['mp'],
    anc: [holdAt(1)],
    platelets: [holdAt(75)],
    marrowException: true,
    source: myeloma('MM-20-melphalan-pred'),
  },
  {
    id: 'vtd-pace',
    regimenIds: ['vtd-pace', 'vtd-pace-carboplatin', 'dt-pace'],
    anc: [holdAt(1)],
    platelets: [holdAt(70)],
    marrowException: true,
    source: myeloma('MM-50-vtdpace-dtpace'),
  },
  {
    id: 'azacitidine',
    regimenIds: ['azacitidine-mono'],
    anc: [
      holdAt(
        1,
        t(
          'Зачекати відновлення. Якщо воно тривало до 14 днів, доза та сама; якщо довше, 50%',
          'Wait for recovery. Within 14 days the dose stays; after longer it is 50%',
        ),
      ),
    ],
    platelets: [
      holdAt(
        50,
        t(
          'Зачекати відновлення. Якщо воно тривало до 14 днів, доза та сама; якщо довше, 50%',
          'Wait for recovery. Within 14 days the dose stays; after longer it is 50%',
        ),
      ),
    ],
    notes: [
      t(
        'Ці пороги діють, якщо до першого циклу лейкоцитів було щонайменше 3, нейтрофілів 1,5, а тромбоцитів 75. Якщо було менше, порівнюють із вихідним рівнем: цикл відкладають, коли показник упав більш ніж наполовину й немає ознак диференціювання клітин',
        'These thresholds hold when before cycle 1 the white cells were at least 3, neutrophils 1.5 and platelets 75. From a lower baseline the counts are compared with it: the cycle waits when a count fell by more than half with no sign of cell differentiation',
      ),
    ],
    firstCycleAnyCounts: true,
    source: myeloid('ML-38-azacitidine-subcutaneous'),
  },
  {
    id: 'aza-ven',
    regimenIds: ['aza-ven'],
    anc: [
      hold(
        1,
        t(
          'Відкласти до відновлення. До ремісії завідувач відділення може прийняти поріг 0,5; після ремісії поріг 1,0. Філграстим лише тоді, коли в кістковому мозку немає бластів',
          'Delay until recovery. Before remission the consultant may accept 0.5; in remission the threshold is 1.0. G-CSF only once the marrow is clear of blasts',
        ),
      ),
    ],
    platelets: [
      hold(50, t('Відкласти до відновлення', 'Delay until recovery')),
      hold(
        75,
        t(
          'У ремісії відкласти до 75; до ремісії протокол приймає 50',
          'In remission delay until 75; before remission the protocol accepts 50',
        ),
      ),
    ],
    source: myeloid('ML-84-azacitidine-and-venetoclax-covid-19'),
  },
  {
    id: 'hd-ara-c',
    regimenIds: ['hd-ara-c'],
    anc: [hold(1)],
    platelets: [hold(100)],
    source: myeloid('ML-4-cytarabine-ara-c-3g-m2'),
  },
  {
    id: 'ldac',
    regimenIds: ['ldac'],
    anc: [hold(1)],
    platelets: [hold(100)],
    notes: [
      t(
        'Якщо показники низькі через саму лейкемію, лікар може продовжити й за нижчих',
        'When the leukaemia itself lowers the counts, the physician may go on below these',
      ),
    ],
    firstCycleAnyCounts: true,
    source: myeloid('ML-30-low-dose-ara-c'),
  },
  {
    id: 'flag-ida',
    regimenIds: ['flag-ida'],
    anc: [holdAt(1)],
    platelets: [holdAt(100)],
    firstCycleAnyCounts: true,
    source: myeloid('ML-54-flag-ida'),
  },
  {
    id: 'inotuzumab',
    regimenIds: ['inotuzumab-remission'],
    anc: [hold(1)],
    platelets: [hold(50)],
    notes: [
      t(
        'Якщо показники низькі через залишкову лейкемію, рішення ухвалює завідувач відділення',
        'When residual leukaemia lowers the counts, the consultant decides',
      ),
    ],
    source: myeloid('ML-82-inotuzumab-ozogamicin'),
  },
  {
    id: 'lenalidomide-mds',
    regimenIds: ['lenalidomide-mds'],
    anc: [hold(0.5)],
    platelets: [hold(25)],
    source: myeloid('ML-39-lenalidomide-mds'),
  },
  {
    id: 'all-consolidation',
    regimenIds: ['all-consolidation', 'all-consolidation-3'],
    anc: [holdAt(0.75)],
    platelets: [holdAt(75)],
    source: myeloid('ML-45-all-consolidation'),
  },
  {
    id: 'all-intensification',
    regimenIds: ['all-intensification'],
    anc: [hold(0.5)],
    platelets: [holdAt(50)],
    notes: [
      t(
        'Білірубін має бути нижчим за 86 мкмоль/л перед першою дозою метотрексату й нижчим за 50 перед другою; функція нирок нормальна',
        'Bilirubin must be below 86 µmol/L before the first methotrexate dose and below 50 before the second; renal function normal',
      ),
    ],
    source: myeloid('ML-49-all-intensification-cns-prophylaxis'),
  },
  {
    id: 'apl-ato-consolidation',
    regimenIds: ['apl17-consolidation-1-3', 'apl17-consolidation-4'],
    anc: [holdAt(1.5)],
    platelets: [holdAt(100)],
    source: myeloid('ML-35-atra-with-arsenic-trioxide'),
  },
]
