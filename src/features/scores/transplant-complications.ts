import { UMOL, check, num, number, on, pmc, pubmed, select, source, t, verdict } from './build'
import type { Outcome, Score, Text2, Tone, Values } from './types'

/* Before and after allogeneic transplantation: the disease risk, the vessels, the liver, HLH. */

const ticked = (values: Values, keys: string[]): number =>
  keys.filter((key) => on(values, key)).length

// ── Refined Disease Risk Index ───────────────────────────────────────────────────────────────

const survival = (value: number): Text2 =>
  t(
    `Два роки після трансплантації живуть ${value}% хворих.`,
    `Two-year survival after transplantation is ${value}%.`,
  )

const DISEASE_RISK: Record<string, [string, string, Tone, Text2]> = {
  L: ['Низький', 'Low', 'green', survival(66)],
  I: ['Проміжний', 'Intermediate', 'yellow', survival(51)],
  H: ['Високий', 'High', 'orange', survival(33)],
  V: ['Дуже високий', 'Very high', 'red', survival(23)],
}

/** The first letter of the value is the risk group. */
const DISEASE_STATES: [string, string, string][] = [
  [
    'L-aml-fav',
    'Гостра мієлоїдна лейкемія, сприятлива цитогенетика: повна ремісія',
    'Acute myeloid leukaemia, favourable cytogenetics: complete remission',
  ],
  [
    'H-aml-fav',
    'Гостра мієлоїдна лейкемія, сприятлива цитогенетика: немає відповіді на індукцію або рецидив',
    'Acute myeloid leukaemia, favourable cytogenetics: induction failure or relapse',
  ],
  [
    'I-aml-int',
    'Гостра мієлоїдна лейкемія, проміжна цитогенетика: повна ремісія',
    'Acute myeloid leukaemia, intermediate cytogenetics: complete remission',
  ],
  [
    'H-aml-int',
    'Гостра мієлоїдна лейкемія, проміжна цитогенетика: немає відповіді на індукцію або рецидив',
    'Acute myeloid leukaemia, intermediate cytogenetics: induction failure or relapse',
  ],
  [
    'H-aml-adv',
    'Гостра мієлоїдна лейкемія, несприятлива цитогенетика: повна ремісія',
    'Acute myeloid leukaemia, adverse cytogenetics: complete remission',
  ],
  [
    'V-aml-adv',
    'Гостра мієлоїдна лейкемія, несприятлива цитогенетика: немає відповіді на індукцію або рецидив',
    'Acute myeloid leukaemia, adverse cytogenetics: induction failure or relapse',
  ],
  [
    'I-all-1',
    'Гостра лімфобластна лейкемія: перша повна ремісія',
    'Acute lymphoblastic leukaemia: first complete remission',
  ],
  [
    'H-all-2',
    'Гостра лімфобластна лейкемія: друга або третя повна ремісія',
    'Acute lymphoblastic leukaemia: second or third complete remission',
  ],
  [
    'V-all',
    'Гостра лімфобластна лейкемія: немає відповіді на індукцію або рецидив',
    'Acute lymphoblastic leukaemia: induction failure or relapse',
  ],
  [
    'L-cml',
    'Хронічна мієлоїдна лейкемія: хронічна фаза',
    'Chronic myeloid leukaemia: chronic phase',
  ],
  [
    'I-cml',
    'Хронічна мієлоїдна лейкемія: фаза акселерації',
    'Chronic myeloid leukaemia: accelerated phase',
  ],
  [
    'V-cml',
    'Хронічна мієлоїдна лейкемія: бластний криз',
    'Chronic myeloid leukaemia: blast crisis',
  ],
  [
    'I-mds-low-int',
    'Мієлодисплазія, бластів менше 5%, проміжна цитогенетика: будь-яка стадія',
    'Myelodysplasia, blasts below 5%, intermediate cytogenetics: any stage',
  ],
  [
    'I-mds-low-adv',
    'Мієлодисплазія, бластів менше 5%, несприятлива цитогенетика: рання стадія',
    'Myelodysplasia, blasts below 5%, adverse cytogenetics: early stage',
  ],
  [
    'H-mds-low-adv',
    'Мієлодисплазія, бластів менше 5%, несприятлива цитогенетика: немає відповіді на індукцію або рецидив',
    'Myelodysplasia, blasts below 5%, adverse cytogenetics: induction failure or relapse',
  ],
  [
    'I-mds-high-int',
    'Мієлодисплазія, бластів 5% або більше, проміжна цитогенетика: рання стадія',
    'Myelodysplasia, blasts 5% or more, intermediate cytogenetics: early stage',
  ],
  [
    'H-mds-high-int',
    'Мієлодисплазія, бластів 5% або більше, проміжна цитогенетика: немає відповіді на індукцію або рецидив',
    'Myelodysplasia, blasts 5% or more, intermediate cytogenetics: induction failure or relapse',
  ],
  [
    'H-mds-high-adv',
    'Мієлодисплазія, бластів 5% або більше, несприятлива цитогенетика: будь-яка стадія',
    'Myelodysplasia, blasts 5% or more, adverse cytogenetics: any stage',
  ],
  [
    'I-mpn',
    'Мієлопроліферативна хвороба: будь-яка стадія',
    'Myeloproliferative neoplasm: any stage',
  ],
  [
    'L-cll',
    'Хронічна лімфоцитарна лейкемія: повна або часткова ремісія',
    'Chronic lymphocytic leukaemia: complete or partial remission',
  ],
  [
    'I-cll',
    'Хронічна лімфоцитарна лейкемія: стабілізація або прогресія',
    'Chronic lymphocytic leukaemia: stable or progressive disease',
  ],
  ['L-hl', 'Лімфома Ходжкіна: повна ремісія', 'Hodgkin lymphoma: complete remission'],
  [
    'L-indolent',
    'Індолентна В-клітинна лімфома: повна або часткова ремісія',
    'Indolent B-cell lymphoma: complete or partial remission',
  ],
  ['L-mcl', 'Лімфома з клітин мантії: повна ремісія', 'Mantle cell lymphoma: complete remission'],
  ['I-mcl', 'Лімфома з клітин мантії: часткова ремісія', 'Mantle cell lymphoma: partial remission'],
  [
    'H-mcl',
    'Лімфома з клітин мантії: немає відповіді або рецидив',
    'Mantle cell lymphoma: induction failure or relapse',
  ],
  [
    'I-aggressive',
    'Агресивна В-клітинна лімфома: повна або часткова ремісія',
    'Aggressive B-cell lymphoma: complete or partial remission',
  ],
  [
    'V-aggressive',
    'Агресивна В-клітинна лімфома: немає відповіді або рецидив',
    'Aggressive B-cell lymphoma: induction failure or relapse',
  ],
  ['H-burkitt', 'Лімфома Беркітта: повна ремісія', 'Burkitt lymphoma: complete remission'],
  [
    'V-burkitt',
    'Лімфома Беркітта: часткова ремісія, немає відповіді або рецидив',
    'Burkitt lymphoma: partial remission, induction failure or relapse',
  ],
  [
    'I-tcell',
    'Т-клітинна лімфома: повна або часткова ремісія',
    'T-cell lymphoma: complete or partial remission',
  ],
  [
    'H-tcell',
    'Т-клітинна лімфома: немає відповіді або рецидив',
    'T-cell lymphoma: induction failure or relapse',
  ],
  [
    'I-myeloma',
    'Множинна мієлома: повна або часткова ремісія',
    'Multiple myeloma: complete or partial remission',
  ],
  [
    'H-myeloma',
    'Множинна мієлома: рецидив або рефрактерна хвороба',
    'Multiple myeloma: relapsed or refractory',
  ],
]

const diseaseRisk: Score = {
  id: 'disease-risk-index',
  section: 'risk',
  title: t(
    'Ризик самої хвороби перед алогенною трансплантацією (уточнений DRI)',
    'Disease risk before allogeneic transplantation (refined DRI)',
  ),
  purpose: t(
    'Прогноз за діагнозом, цитогенетикою і станом хвороби на день трансплантації',
    'Outlook by diagnosis, cytogenetics and disease status at transplantation',
  ),
  fields: [
    select(
      'state',
      'Хвороба та її стан',
      'Disease and its status',
      DISEASE_STATES,
      t(
        'Гостра мієлоїдна лейкемія: сприятлива цитогенетика — t(8;21), inv(16), t(15;17); несприятлива — 4 або більше хромосомних змін; решта — проміжна. Мієлодисплазія: несприятлива — зміни хромосоми 7 або 4 чи більше змін; решта — проміжна',
        'Acute myeloid leukaemia: favourable is t(8;21), inv(16), t(15;17); adverse is 4 or more abnormalities; the rest is intermediate. Myelodysplasia: adverse is abnormal chromosome 7, or 4 or more abnormalities; the rest is intermediate',
      ),
    ),
  ],
  compute: (values) => {
    const entry = typeof values.state === 'string' ? DISEASE_RISK[values.state[0] ?? ''] : undefined
    return entry ? verdict(...entry) : null
  },
  sources: [
    source(
      'Armand P et al. Validation and refinement of the Disease Risk Index for allogeneic stem cell transplantation. Blood 2014;123:3664–71',
      pubmed(24744269),
      'Першоджерело (резюме): 13 131 хворий',
      'The original publication (abstract): 13,131 patients',
    ),
    source(
      'UpToDate: Allogeneic hematopoietic cell transplantation — indications, eligibility, and prognosis (2026)',
      'https://www.uptodate.com/contents/allogeneic-hematopoietic-cell-transplantation-indications-eligibility-and-prognosis',
      'Повна таблиця: хвороби, стан, групи й виживаність',
      'The full table: diseases, status, groups and survival',
    ),
  ],
  caveat: t(
    'Індекс описує лише хворобу. Стан хворого оцінює HCT-CI, а разом вони дають повнішу картину. Для лімфоми Ходжкіна без повної ремісії та індолентної лімфоми без відповіді в таблиці UpToDate групи немає. Виживаність — за даними 2008–2010 років.',
    'The index describes only the disease. HCT-CI rates the patient; the two complete each other. The UpToDate table gives no group for Hodgkin lymphoma short of complete remission or for indolent lymphoma without response. Survival is from 2008–2010.',
  ),
}

// ── Transplant-associated thrombotic microangiopathy ─────────────────────────────────────────

const JODELE = ['anaemia', 'platelets', 'ldh', 'schistocytes', 'pressure', 'complement', 'protein']
const HIGH_RISK = ['ldhTwice', 'protein', 'complement', 'organ', 'gvhd', 'infection']

const microangiopathy: Score = {
  id: 'ta-tma',
  section: 'risk',
  title: t(
    'Тромботична мікроангіопатія після трансплантації',
    'Transplant-associated thrombotic microangiopathy',
  ),
  purpose: t(
    'Діагноз за зміненими критеріями Jodele і поділ на стандартний та високий ризик',
    'Diagnosis by the modified Jodele criteria, then standard or high risk',
  ),
  fields: [
    check('biopsy', 'Підтверджено біопсією нирки або кишки', 'Proven by kidney or gut biopsy'),
    check(
      'anaemia',
      'Анемія',
      'Anaemia',
      t(
        'Гемоглобін знизився на 10 г/л, хворий знову потребує еритроцитів або й далі потребує їх, хоча нейтрофіли вже відновилися',
        'Haemoglobin fell by 10 g/L, red cells are needed again, or still needed although neutrophils have engrafted',
      ),
    ),
    check(
      'platelets',
      'Тромбоцитопенія',
      'Thrombocytopenia',
      t(
        'Тромбоцити не відновлюються, знизилися наполовину після відновлення або трансфузії погано допомагають',
        'Platelets do not engraft, have halved after engraftment, or respond poorly to transfusion',
      ),
    ),
    check('ldh', 'Лактатдегідрогеназа вище норми', 'Lactate dehydrogenase above normal'),
    check('schistocytes', 'Шистоцити в мазку крові', 'Schistocytes on the blood film'),
    check(
      'pressure',
      'Артеріальний тиск 140/90 мм рт. ст. або вище',
      'Blood pressure 140/90 mmHg or higher',
      t(
        'Досить верхнього або нижнього показника',
        'Either the systolic or the diastolic value is enough',
      ),
    ),
    check(
      'complement',
      'Комплекс комплементу sC5b-9 вище норми',
      'Complement complex sC5b-9 above normal',
      t('Аналіз доступний не всюди', 'The test is not available everywhere'),
    ),
    check(
      'protein',
      'Білок до креатиніну в разовій сечі 1 мг/мг або більше',
      'Spot urine protein-to-creatinine ratio 1 mg/mg or more',
    ),
    check(
      'ldhTwice',
      'Лактатдегідрогеназа вдвічі вище норми або більше',
      'Lactate dehydrogenase twice normal or more',
    ),
    check(
      'organ',
      'Через мікроангіопатію постраждав орган',
      'Organ dysfunction caused by the microangiopathy',
      t(
        'Нирки, легені, серце, мозок, кишка або рідина в порожнинах. Перша стадія гострого ураження нирок сюди не входить',
        'Kidneys, lungs, heart, brain, gut or serositis. Stage 1 acute kidney injury does not count',
      ),
    ),
    check(
      'gvhd',
      'Гостра реакція «трансплантат проти хазяїна» II–IV ступеня',
      'Acute graft-versus-host disease grade II–IV',
    ),
    check(
      'infection',
      'Системна бактеріальна або вірусна інфекція',
      'Systemic bacterial or viral infection',
    ),
  ],
  compute: (values) => {
    // A value twice normal is also above normal.
    const found = ticked(values, JODELE) + (on(values, 'ldhTwice') && !on(values, 'ldh') ? 1 : 0)
    if (!on(values, 'biopsy') && found < 4) {
      return verdict(
        'Критеріїв бракує',
        'Criteria not met',
        'gray',
        t(
          `Є ${found} із 7 ознак, потрібно щонайменше 4. Якщо підозра лишається, повторіть аналізи.`,
          `${found} of 7 features present, at least 4 are needed. Repeat the tests if suspicion remains.`,
        ),
      )
    }
    return ticked(values, HIGH_RISK) > 0
      ? verdict(
          'Діагноз відповідає критеріям, високий ризик',
          'Criteria met, high risk',
          'red',
          t(
            'Є хоча б одна ознака високого ризику. Розгляньте лікування, спрямоване на мікроангіопатію.',
            'At least one high-risk feature. Consider treatment directed at the microangiopathy.',
          ),
        )
      : verdict(
          'Діагноз відповідає критеріям, стандартний ризик',
          'Criteria met, standard risk',
          'orange',
          t(
            'Ознак високого ризику немає. Можна пильно спостерігати й часто повторювати аналізи.',
            'No high-risk features. Close observation with frequent tests is acceptable.',
          ),
        )
  },
  sources: [
    source(
      'Schoettler ML et al. Harmonizing Definitions for Diagnostic Criteria and Prognostic Assessment of Transplantation-Associated Thrombotic Microangiopathy. Transplant Cell Ther 2023;29:151–63',
      pmc(10119629),
      'Повний текст, таблиці 2, 4 і 5: критерії, ризик, ураження органів',
      'Full text, Tables 2, 4 and 5: criteria, risk, organ dysfunction',
    ),
  ],
  caveat: t(
    'Щонайменше 4 з 7 ознак мають підтвердитися двічі поспіль упродовж 14 днів. Спершу виключіть інші причини анемії, зокрема автоімунний гемоліз. Критерії перевірено переважно на дітях і молодих дорослих.',
    'At least 4 of 7 features must be present at two consecutive time points within 14 days. Exclude other causes of anaemia first, such as autoimmune haemolysis. The criteria were tested mostly in children and young adults.',
  ),
}

// ── Severity of veno-occlusive disease ───────────────────────────────────────────────────────

/**
 * The EBMT 2023 severity, 1 mild to 4 very severe. The grade needs two criteria of its own; with
 * two such grades the higher counts. 0 when no grade has two; null while something is missing.
 */
export function vodSeverity(values: Values): number | null {
  const bilirubin = num(values, 'bilirubin')
  if (bilirubin === undefined) return null
  const chosen = ['time', 'liverTests', 'weight', 'creatinine'].map((key) => values[key])
  if (chosen.some((value) => !value)) return null
  if (on(values, 'organs')) return 4
  const grades = chosen.map(Number)
  if (bilirubin >= 136) grades.push(4)
  else if (bilirubin >= 85) grades.push(3)
  else if (bilirubin >= 51) grades.push(2)
  else if (bilirubin >= 34) grades.push(1)
  if (on(values, 'doubling')) grades.push(3)
  const grade = [4, 3, 2, 1].find((level) => grades.filter((value) => value === level).length >= 2)
  if (!grade) return 0
  return grade <= 2 && on(values, 'riskFactors') ? grade + 1 : grade
}

const VOD_GRADES: [string, string, Tone, Text2][] = [
  [
    'Правило не дає ступеня',
    'The rule gives no grade',
    'gray',
    t(
      'Жоден ступінь не набрав двох ознак. Зважайте на найтяжчу з них і на те, як швидко змінюється стан.',
      'No grade has two criteria. Go by the most severe finding and by the pace of change.',
    ),
  ],
  [
    'Легкий',
    'Mild',
    'yellow',
    t(
      'Щодня переглядайте оцінку: стан може швидко погіршитися.',
      'Reassess daily: the state can worsen fast.',
    ),
  ],
  [
    'Помірний',
    'Moderate',
    'orange',
    t(
      'Щодня переглядайте оцінку: стан може швидко погіршитися.',
      'Reassess daily: the state can worsen fast.',
    ),
  ],
  [
    'Тяжкий',
    'Severe',
    'red',
    t(
      'Потрібне негайне лікування. Вирішіть питання про дефібротид.',
      'Treatment is needed at once. Decide on defibrotide.',
    ),
  ],
  [
    'Дуже тяжкий',
    'Very severe',
    'red',
    t(
      'Потрібні негайне лікування й нагляд у відділенні інтенсивної терапії. Вирішіть питання про дефібротид.',
      'Treatment at once and intensive care monitoring are needed. Decide on defibrotide.',
    ),
  ],
]

const vodGrade: Score = {
  id: 'vod-severity',
  section: 'risk',
  title: t(
    'Тяжкість венооклюзійної хвороби печінки (EBMT 2023)',
    'Severity of veno-occlusive disease of the liver (EBMT 2023)',
  ),
  purpose: t('Коли діагноз уже поставлено. Для дорослих', 'Once the diagnosis is made. For adults'),
  fields: [
    select('time', 'Скільки минуло від першої ознаки', 'Time since the first sign', [
      ['1', 'Понад 7 днів', 'More than 7 days'],
      ['2', '5–7 днів', '5–7 days'],
      ['3', '4 дні або менше', '4 days or less'],
    ]),
    number('bilirubin', 'Білірубін', 'Bilirubin', UMOL),
    check('doubling', 'Білірубін подвоївся за 48 годин', 'Bilirubin doubled within 48 hours'),
    select('liverTests', 'Трансамінази', 'Transaminases', [
      ['1', 'До 2 норм', 'Up to 2 times normal'],
      ['2', 'Понад 2 і до 5 норм', 'Above 2 and up to 5 times normal'],
      ['3', 'Понад 5 і до 8 норм', 'Above 5 and up to 8 times normal'],
      ['4', 'Понад 8 норм', 'Above 8 times normal'],
    ]),
    select('weight', 'Приріст маси тіла', 'Weight gain', [
      ['none', 'Менше 5%', 'Below 5%'],
      ['3', 'Від 5% до 10%', 'From 5% to 10%'],
      ['4', '10% або більше', '10% or more'],
    ]),
    select(
      'creatinine',
      'Креатинін порівняно з днем трансплантації',
      'Creatinine against the day of transplantation',
      [
        ['1', 'Не змінився', 'Unchanged'],
        ['2', 'Зріс менше ніж у 1,5 раза', 'Up less than 1.5 times'],
        ['3', 'Зріс у 1,5–2 рази', 'Up 1.5 to 2 times'],
        ['4', 'Зріс удвічі або більше', 'Doubled or more'],
      ],
    ),
    check(
      'organs',
      'Поліорганна недостатність',
      'Multiple organ dysfunction',
      t(
        'Два органи або більше з оцінкою за SOFA 2 або вище. Печінка часто вже одна з них. Тромбоцити рахують лише тоді, коли їхня оцінка зросла на 2 бали',
        'Two or more organs with a SOFA score of 2 or above. The liver is often one of them. Platelets count only if their score rose by 2',
      ),
    ),
    check(
      'riskFactors',
      'Є два чинники ризику цієї хвороби або більше',
      'Two or more risk factors for this disease',
      t(
        'Тоді легкий і помірний ступені підвищують на один',
        'Mild and moderate disease then moves up one grade',
      ),
    ),
  ],
  compute: (values): Outcome | null => {
    const grade = vodSeverity(values)
    return grade === null ? null : verdict(...VOD_GRADES[grade]!)
  },
  sources: [
    source(
      'Mohty M et al. Diagnosis and severity criteria for sinusoidal obstruction syndrome/veno-occlusive disease in adult patients: a refined classification from the EBMT. Bone Marrow Transplant 2023;58:749–54',
      pubmed(37095231),
      'Першоджерело (резюме)',
      'The original publication (abstract)',
    ),
    source(
      'Almalki L et al. Kidney Injury in Adults After Hematopoietic Stem Cell Transplantation. Cancers (Basel) 2026;18',
      pmc(13762435),
      'Повний текст, таблиця: ступені тяжкості EBMT 2023 та правило двох ознак',
      'Full text, table: the EBMT 2023 severity grades and the rule of two criteria',
    ),
  ],
  caveat: t(
    'Ступінь ставлять, коли йому відповідають щонайменше дві ознаки; якщо таких ступенів кілька, беруть тяжчий. Для дітей критерії інші.',
    'A grade needs at least two of its criteria; if several grades qualify, the more severe one counts. Children have other criteria.',
  ),
}

// ── HLH-like syndrome after CAR T cells ──────────────────────────────────────────────────────

const IEC_SIGNS = ['cytopenia', 'fibrinogen', 'transaminases']

const iecHs: Score = {
  id: 'iec-hs',
  section: 'risk',
  title: t(
    'Гемофагоцитарний синдром після CAR-T (IEC-HS)',
    'HLH-like syndrome after CAR T cells (IEC-HS)',
  ),
  purpose: t(
    'Коли цитокіновий синдром уже минає, а стан і аналізи знову погіршуються',
    'When cytokine release is settling but the patient and the tests worsen again',
  ),
  fields: [
    check(
      'ferritin',
      'Феритин понад 2 норми, удвічі вищий, ніж у день введення клітин, або швидко зростає',
      'Ferritin above twice normal or twice the value on the infusion day, or rising fast',
      t('Обов’язкова умова', 'A required criterion'),
    ),
    check(
      'timing',
      'Погіршення почалося, коли цитокіновий синдром минав або вже минув',
      'Worsening began as cytokine release was resolving or had resolved',
    ),
    check('cytopenia', 'Нова або глибша цитопенія', 'New or deeper cytopenia'),
    check(
      'fibrinogen',
      'Фібриноген менше 1,5 г/л або нижче норми',
      'Fibrinogen below 1.5 g/L or below normal',
    ),
    check(
      'transaminases',
      'Трансамінази понад 5 норм або вп’ятеро вищі за початкові',
      'Transaminases above 5 times normal, or 5 times an abnormal baseline',
    ),
    check(
      'phagocytosis',
      'Гемофагоцитоз у кістковому мозку чи іншій тканині',
      'Haemophagocytosis in marrow or other tissue',
    ),
    select('grade', 'Наскільки тяжкий стан', 'How severe it is', [
      [
        '1',
        'Скарг немає або вони легкі, лікування не потрібне',
        'No or mild symptoms, no treatment needed',
      ],
      ['2', 'Легкі або помірні прояви, лікування потрібне', 'Mild to moderate, treatment needed'],
      [
        '3',
        'Тяжкі прояви: кровотеча з трансфузіями, гостре ураження нирок, гіпотензія, дихальні розлади',
        'Severe: bleeding with transfusions, acute kidney injury, hypotension, respiratory distress',
      ],
      [
        '4',
        'Загроза життю: небезпечна кровотеча чи гіпотензія, інтубація, діаліз',
        'Life-threatening: bleeding or hypotension, intubation, dialysis',
      ],
    ]),
  ],
  compute: (values) => {
    if (!values.grade) return null
    if (!on(values, 'ferritin'))
      return verdict(
        'Критеріїв бракує',
        'Criteria not met',
        'gray',
        t(
          'Без високого феритину цей діагноз не ставлять. Повторюйте феритин щодня, якщо стан гіршає.',
          'The diagnosis is not made without a raised ferritin. Repeat it daily if the patient worsens.',
        ),
      )
    const signs = ticked(values, IEC_SIGNS) + (on(values, 'phagocytosis') ? 1 : 0)
    if (signs === 0)
      return verdict(
        'Самого феритину недостатньо',
        'Ferritin alone is not enough',
        'yellow',
        t(
          'Перевірте фібриноген, трансамінази й загальний аналіз крові та повторіть їх наступного дня.',
          'Check fibrinogen, transaminases and blood count, and repeat them the next day.',
        ),
      )
    const grade = String(values.grade)
    const timing = on(values, 'timing')
      ? t('Такий час початку типовий для IEC-HS.', 'This timing is typical of IEC-HS.')
      : t(
          'Цитокіновий синдром ще триває: такі самі зміни дає і він. Стежте за аналізами далі.',
          'Cytokine release is still active and gives the same changes. Keep following the tests.',
        )
    return verdict(
      `Підозра на IEC-HS, ступінь ${grade}`,
      `IEC-HS suspected, grade ${grade}`,
      Number(grade) >= 3 ? 'red' : 'orange',
      timing,
    )
  },
  sources: [
    source(
      'Hines MR et al. Immune Effector Cell-Associated Hemophagocytic Lymphohistiocytosis-Like Syndrome. Transplant Cell Ther 2023;29:438.e1–438.e16',
      pmc(10330221),
      'Повний текст: означення й обов’язковість високого феритину',
      'Full text: the definition and raised ferritin as a prerequisite',
    ),
    source(
      'Zhang Y et al. Chimeric antigen receptor T-cell therapies related to IEC-HS: Diagnosis, high-risk factors, and management. Chin Med J (Engl) 2026;139:1464–83',
      pmc(13186127),
      'Повний текст: таблиці ознак і ступенів ASTCT',
      'Full text: tables of the ASTCT features and grades',
    ),
  ],
  caveat: t(
    'Консенсус не називає точної кількості ознак, потрібної для діагнозу: остаточно вирішує лікар. Виключіть сепсис і прогресію хвороби. Шкалу HScore для цього стану не створювали.',
    'The consensus sets no exact number of features for the diagnosis: the physician decides. Exclude sepsis and disease progression. HScore was not built for this condition.',
  ),
}

export const TRANSPLANT_COMPLICATION_SCORES: Score[] = [
  diseaseRisk,
  microangiopathy,
  vodGrade,
  iecHs,
]
