import {
  YEARS,
  group,
  num,
  number,
  on,
  check,
  pick,
  pmc,
  pointScore,
  pubmed,
  source,
  t,
  tick,
  verdict,
} from './build'
import type { Score } from './types'

/* Polycythaemia vera, essential thrombocythaemia and myelofibrosis. */

const NCCN_MPN = source(
  'NCCN Guidelines: Myeloproliferative Neoplasms',
  'https://www.nccn.org/professionals/physician_gls/pdf/mpn.pdf',
  'Чинники, бали й групи',
  'Factors, points and groups',
)

const pvRisk: Score = {
  id: 'pv-risk',
  section: 'risk',
  title: t('Ризик тромбозу при істинній поліцитемії', 'Thrombosis risk in polycythaemia vera'),
  purpose: t(
    'Вирішує, чи досить кровопускань і аспірину, чи потрібні ще ліки, що знижують кількість клітин',
    'Decides whether phlebotomy and aspirin are enough or cytoreductive drugs are needed too',
  ),
  fields: [
    number('ageYears', 'Вік', 'Age', YEARS),
    check('thrombosis', 'Тромбоз будь-коли в минулому', 'Any previous thrombosis'),
  ],
  compute: (values) => {
    const age = num(values, 'ageYears')
    if (age === undefined) return null
    return age >= 60 || on(values, 'thrombosis')
      ? verdict(
          'Високий',
          'High',
          'red',
          t(
            'Вік 60 років або більше чи тромбоз у минулому. До кровопускань та аспірину додають циторедуктивне лікування.',
            'Age 60 or more, or previous thrombosis. Cytoreductive treatment is added to phlebotomy and aspirin.',
          ),
        )
      : verdict(
          'Низький',
          'Low',
          'green',
          t(
            'Кровопускання до гематокриту менше 45% і аспірин у низькій дозі, якщо немає протипоказань.',
            'Phlebotomy to a haematocrit below 45% and low-dose aspirin unless contraindicated.',
          ),
        )
  },
  sources: [
    source(
      'Marchioli R et al. Vascular and neoplastic risk in a large cohort of patients with polycythemia vera. J Clin Oncol 2005;23:2224–32',
      pubmed(15710945),
      'Резюме: вік і тромбоз у минулому як головні чинники',
      'Abstract: age and previous thrombosis as the main factors',
    ),
    NCCN_MPN,
  ],
}

const ipset: Score = {
  id: 'ipset-thrombosis',
  section: 'risk',
  title: t(
    'Ризик тромбозу при есенціальній тромбоцитемії (переглянутий IPSET)',
    'Thrombosis risk in essential thrombocythaemia (revised IPSET)',
  ),
  purpose: t(
    'Чотири групи за віком, тромбозом у минулому й мутацією JAK2',
    'Four groups by age, previous thrombosis and the JAK2 mutation',
  ),
  fields: [
    number('ageYears', 'Вік', 'Age', YEARS),
    check('thrombosis', 'Тромбоз будь-коли в минулому', 'Any previous thrombosis'),
    check('jak2', 'Мутація JAK2 V617F', 'JAK2 V617F mutation'),
  ],
  compute: (values) => {
    const age = num(values, 'ageYears')
    if (age === undefined) return null
    const jak2 = on(values, 'jak2')
    if (on(values, 'thrombosis') || (age > 60 && jak2)) {
      return verdict(
        'Високий',
        'High',
        'red',
        t(
          'Тромбоз у минулому або вік понад 60 років разом з мутацією JAK2. Потрібне циторедуктивне лікування разом з антиагрегантом чи антикоагулянтом.',
          'Previous thrombosis, or age above 60 with the JAK2 mutation. Cytoreductive treatment is needed with an antiplatelet drug or anticoagulant.',
        ),
      )
    }
    if (age > 60) {
      return verdict(
        'Проміжний',
        'Intermediate',
        'orange',
        t(
          'Вік понад 60 років, мутації JAK2 й тромбозів немає. Тромбоз трапляється в 1,4% хворих на рік, з серцево-судинними чинниками ризику — в 1,6%.',
          'Age above 60, no JAK2 mutation or thrombosis. Thrombosis in 1.4% a year, 1.6% with cardiovascular risk factors.',
        ),
      )
    }
    return jak2
      ? verdict(
          'Низький',
          'Low',
          'yellow',
          t(
            'Тромбоз трапляється в 1,6% хворих на рік, з серцево-судинними чинниками ризику — в 2,6%.',
            'Thrombosis in 1.6% a year, 2.6% with cardiovascular risk factors.',
          ),
        )
      : verdict(
          'Дуже низький',
          'Very low',
          'green',
          t(
            'Тромбоз трапляється в 0,4% хворих на рік, з серцево-судинними чинниками ризику — в 1,1%. Часто досить спостереження.',
            'Thrombosis in 0.4% a year, 1.1% with cardiovascular risk factors. Observation is often enough.',
          ),
        )
  },
  sources: [
    source(
      'Barbui T et al. Practice-relevant revision of IPSET-thrombosis based on 1019 patients with WHO-defined essential thrombocythemia. Blood Cancer J 2015;5:e369',
      pmc(4670947),
      'Повний текст: чотири групи й частота тромбозів',
      'Full text: four groups and thrombosis rates',
    ),
    NCCN_MPN,
  ],
  caveat: t(
    'При тромбоцитах понад 1000×10⁹/л спершу виключіть набуту хворобу Віллебранда: аспірин може спричинити кровотечу.',
    'With platelets above 1000×10⁹/L first rule out acquired von Willebrand disease: aspirin may cause bleeding.',
  ),
}

const SYMPTOMS: [key: string, uk: string, en: string][] = [
  ['fatigue', 'Втома', 'Fatigue'],
  ['satiety', 'Швидке насичення під час їди', 'Filling up quickly when eating'],
  ['abdomen', 'Дискомфорт у животі', 'Abdominal discomfort'],
  ['inactivity', 'Мала активність', 'Inactivity'],
  ['concentration', 'Труднощі із зосередженням', 'Problems with concentration'],
  ['sweats', 'Нічна пітливість', 'Night sweats'],
  ['itching', 'Свербіж', 'Itching'],
  ['bones', 'Біль у кістках', 'Bone pain'],
  ['fever', 'Гарячка', 'Fever'],
  [
    'weight',
    'Ненавмисне схуднення за останні 6 місяців',
    'Unintentional weight loss in the past 6 months',
  ],
]

const tss: Score = {
  id: 'mpn-tss',
  section: 'risk',
  title: t(
    'Скарги при мієлопроліферативних новоутвореннях (MPN-SAF TSS, або MPN-10)',
    'Symptoms in myeloproliferative neoplasms (MPN-SAF TSS, or MPN-10)',
  ),
  purpose: t(
    'Хворий сам оцінює кожну скаргу від 0 (немає) до 10 (найгірша, яку можна уявити). Підходить і для мієлофіброзу',
    'The patient rates each symptom from 0 (absent) to 10 (worst imaginable). Suits myelofibrosis too',
  ),
  fields: SYMPTOMS.map(([key, uk, en]) => ({
    kind: 'number' as const,
    key,
    label: t(uk, en),
    min: 0,
    max: 10,
    step: 1,
  })),
  compute: (values) => {
    let sum = 0
    for (const [key] of SYMPTOMS) {
      const value = num(values, key)
      if (value === undefined) return null
      sum += value
    }
    return {
      value: { amount: sum, decimals: 0, label: t('Сума зі 100', 'Total out of 100') },
      notes: [
        t(
          'Чим більше, тим тяжчі скарги. Найкорисніше порівнювати суму в того самого хворого до лікування і під час нього.',
          'The higher, the worse the symptoms. Most useful for comparing the same patient before and during treatment.',
        ),
      ],
    }
  },
  sources: [
    source(
      'Emanuel RM et al. Myeloproliferative neoplasm symptom assessment form total symptom score. J Clin Oncol 2012;30:4098–103',
      pmc(4872304),
      'Повний текст: десять пунктів, від 0 до 10 кожен, найбільша сума 100',
      'Full text: ten items rated 0 to 10, maximum 100',
    ),
  ],
}

const dipssPlus = pointScore({
  id: 'dipss-plus',
  title: t(
    'Прогноз первинного мієлофіброзу (DIPSS-plus)',
    'Prognosis of primary myelofibrosis (DIPSS-plus)',
  ),
  purpose: t(
    'До групи DIPSS додає каріотип, тромбоцити й потребу в трансфузіях. Для хворих без генетичної панелі',
    'Adds the karyotype, platelets and transfusion need to the DIPSS group. For patients without a gene panel',
  ),
  items: [
    pick(
      'dipss',
      'Група за DIPSS',
      'DIPSS group',
      [
        ['0', 'Низька', 'Low'],
        ['1', 'Проміжна-1', 'Intermediate-1'],
        ['2', 'Проміжна-2', 'Intermediate-2'],
        ['3', 'Висока', 'High'],
      ],
      t('Спершу порахуйте шкалу DIPSS', 'Work out DIPSS first'),
    ),
    tick('platelets', 1, 'Тромбоцити менше 100×10⁹/л', 'Platelets below 100×10⁹/L'),
    tick('transfusion', 1, 'Потреба в трансфузіях еритроцитів', 'Need for red cell transfusion'),
    tick(
      'karyotype',
      1,
      'Несприятливий каріотип',
      'Unfavourable karyotype',
      t(
        'Складний каріотип або одна-дві зміни, серед яких +8, −7/7q−, i(17q), −5/5q−, 12p−, inv(3) чи перебудова 11q23',
        'Complex karyotype, or one or two changes including +8, −7/7q−, i(17q), −5/5q−, 12p−, inv(3) or an 11q23 rearrangement',
      ),
    ),
  ],
  groups: [
    group(
      0,
      'Низький',
      'Low',
      'green',
      t('Медіана виживаності 185 місяців.', 'Median survival 185 months.'),
    ),
    group(
      1,
      'Проміжний-1',
      'Intermediate-1',
      'yellow',
      t('Медіана виживаності 78 місяців.', 'Median survival 78 months.'),
    ),
    group(
      3,
      'Проміжний-2',
      'Intermediate-2',
      'orange',
      t(
        'Медіана виживаності 35 місяців. Від 2 балів NCCN зараховує хворого до вищого ризику: обговоріть трансплантацію.',
        'Median survival 35 months. From 2 points NCCN counts the patient as higher risk: discuss transplantation.',
      ),
    ),
    group(
      6,
      'Високий',
      'High',
      'red',
      t(
        'Медіана виживаності 16 місяців. Обговоріть трансплантацію.',
        'Median survival 16 months. Discuss transplantation.',
      ),
    ),
  ],
  sources: [
    source(
      'Gangat N et al. DIPSS plus: a refined Dynamic International Prognostic Scoring System for primary myelofibrosis. J Clin Oncol 2011;29:392–7',
      pubmed(21149668),
      'Резюме: чинники й медіани виживаності',
      'Abstract: factors and median survival',
    ),
    NCCN_MPN,
  ],
})

const mipss70plus = pointScore({
  id: 'mipss70-plus',
  title: t(
    'Прогноз первинного мієлофіброзу з генетикою (MIPSS70+ версія 2.0)',
    'Prognosis of primary myelofibrosis with genetics (MIPSS70+ version 2.0)',
  ),
  purpose: t(
    'Поєднує кров, скарги, мутації та каріотип. Допомагає вирішити питання про трансплантацію',
    'Combines blood counts, symptoms, mutations and karyotype. Helps to decide on transplantation',
  ),
  items: [
    pick('anaemia', 'Гемоглобін', 'Haemoglobin', [
      [
        '0',
        'Чоловік: 110 г/л або більше; жінка: 100 г/л або більше',
        'Man: 110 g/L or more; woman: 100 g/L or more',
      ],
      ['1', 'Чоловік: 90–109 г/л; жінка: 80–99 г/л', 'Man: 90–109 g/L; woman: 80–99 g/L'],
      ['2', 'Чоловік: менше 90 г/л; жінка: менше 80 г/л', 'Man: below 90 g/L; woman: below 80 g/L'],
    ]),
    tick('blasts', 1, 'Бласти в крові 2% або більше', 'Blood blasts 2% or more'),
    tick(
      'symptoms',
      2,
      'Загальні симптоми',
      'Constitutional symptoms',
      t(
        'Схуднення, нічна пітливість або гарячка без іншої причини',
        'Weight loss, night sweats or unexplained fever',
      ),
    ),
    tick(
      'noCalr',
      2,
      'Немає мутації CALR 1 типу або подібної до неї',
      'No type 1 or type 1-like CALR mutation',
    ),
    pick(
      'hmr',
      'Мутації високого ризику',
      'High-risk mutations',
      [
        ['0', 'Немає', 'None'],
        ['2', 'Одна', 'One'],
        ['3', 'Дві або більше', 'Two or more'],
      ],
      t(
        'ASXL1, EZH2, SRSF2, U2AF1 (Q157), IDH1 або IDH2',
        'ASXL1, EZH2, SRSF2, U2AF1 (Q157), IDH1 or IDH2',
      ),
    ),
    pick('karyotype', 'Каріотип', 'Karyotype', [
      [
        '0',
        'Сприятливий: нормальний або лише 20q−, 13q−, +9, зміни хромосоми 1 чи статевих хромосом',
        'Favourable: normal, or only 20q−, 13q−, +9, chromosome 1 or sex chromosome changes',
      ],
      ['3', 'Несприятливий: будь-які інші зміни', 'Unfavourable: any other changes'],
      [
        '4',
        'Дуже високого ризику: −7, i(17q), inv(3), зміни 12p чи 11q, інші трисомії крім 8 і 9',
        'Very high risk: −7, i(17q), inv(3), 12p or 11q changes, other trisomies except 8 and 9',
      ],
    ]),
  ],
  groups: [
    group(0, 'Дуже низький', 'Very low', 'green'),
    group(2, 'Низький', 'Low', 'green'),
    group(
      4,
      'Проміжний',
      'Intermediate',
      'yellow',
      t(
        'NCCN вважає 4 бали або більше вищим ризиком: тоді обговорюють трансплантацію.',
        'NCCN counts 4 points or more as higher risk, when transplantation is discussed.',
      ),
    ),
    group(
      8,
      'Високий',
      'High',
      'orange',
      t(
        'Обговоріть алогенну трансплантацію, якщо хворий до неї придатний.',
        'Discuss allogeneic transplantation if the patient is fit for it.',
      ),
    ),
    group(
      14,
      'Дуже високий',
      'Very high',
      'red',
      t(
        'Обговоріть алогенну трансплантацію, якщо хворий до неї придатний.',
        'Discuss allogeneic transplantation if the patient is fit for it.',
      ),
    ),
  ],
  sources: [
    source(
      'Tefferi A et al. MIPSS70+ Version 2.0: Mutation and Karyotype-Enhanced International Prognostic Scoring System for Primary Myelofibrosis. J Clin Oncol 2018;36:1769–70',
      pubmed(29708808),
      'Першоджерело (бібліографічний запис)',
      'The original publication (record only)',
    ),
    NCCN_MPN,
  ],
})

const mysec: Score = {
  id: 'mysec-pm',
  section: 'risk',
  title: t(
    'Прогноз мієлофіброзу після істинної поліцитемії чи есенціальної тромбоцитемії (MYSEC-PM)',
    'Prognosis of myelofibrosis after polycythaemia vera or essential thrombocythaemia (MYSEC-PM)',
  ),
  purpose: t(
    'Для вторинного мієлофіброзу; шкали DIPSS і MIPSS створено для первинного',
    'For secondary myelofibrosis; DIPSS and MIPSS were built for the primary form',
  ),
  fields: [
    number('ageYears', 'Вік', 'Age', YEARS, 1, t('0,15 бала за кожен рік', '0.15 points per year')),
    tick('haemoglobin', 2, 'Гемоглобін менше 110 г/л', 'Haemoglobin below 110 g/L').field,
    tick('platelets', 1, 'Тромбоцити менше 150×10⁹/л', 'Platelets below 150×10⁹/L').field,
    tick('blasts', 2, 'Бласти в крові 3% або більше', 'Blood blasts 3% or more').field,
    tick('noCalr', 2, 'Немає мутації CALR', 'No CALR mutation').field,
    tick(
      'symptoms',
      1,
      'Загальні симптоми',
      'Constitutional symptoms',
      t(
        'Схуднення, нічна пітливість або гарячка без іншої причини',
        'Weight loss, night sweats or unexplained fever',
      ),
    ).field,
  ],
  compute: (values) => {
    const age = num(values, 'ageYears')
    if (age === undefined) return null
    const points =
      0.15 * age +
      2 * ['haemoglobin', 'blasts', 'noCalr'].filter((key) => on(values, key)).length +
      ['platelets', 'symptoms'].filter((key) => on(values, key)).length
    const rounded = Math.round(points * 100) / 100
    const value = { amount: rounded, decimals: 2, label: t('Бали', 'Points') }
    if (rounded < 11)
      return {
        value,
        ...verdict(
          'Низький',
          'Low',
          'green',
          t('Медіану виживаності не досягнуто.', 'Median survival not reached.'),
        ),
      }
    if (rounded < 14)
      return {
        value,
        ...verdict(
          'Проміжний-1',
          'Intermediate-1',
          'yellow',
          t('Медіана виживаності 9,3 року.', 'Median survival 9.3 years.'),
        ),
      }
    if (rounded < 16)
      return {
        value,
        ...verdict(
          'Проміжний-2',
          'Intermediate-2',
          'orange',
          t(
            'Медіана виживаності 4,4 року. Обговоріть трансплантацію.',
            'Median survival 4.4 years. Discuss transplantation.',
          ),
        ),
      }
    return {
      value,
      ...verdict(
        'Високий',
        'High',
        'red',
        t(
          'Медіана виживаності 2 роки. Обговоріть трансплантацію.',
          'Median survival 2 years. Discuss transplantation.',
        ),
      ),
    }
  },
  sources: [
    source(
      'Passamonti F et al. A clinical-molecular prognostic model to predict survival in patients with post polycythemia vera and post essential thrombocythemia myelofibrosis. Leukemia 2017;31:2726–31',
      pubmed(28561069),
      'Резюме: чинники, чотири групи, виживаність',
      'Abstract: factors, four groups, survival',
    ),
    NCCN_MPN,
  ],
  caveat: t(
    'Розбіжність: у резюме першоджерела 2 бали дає відсутність будь-якої мутації CALR, а NCCN пише про відсутність мутації CALR 1 типу. Тут — за першоджерелом.',
    'Discrepancy: the original abstract gives 2 points for no CALR mutation at all, while NCCN writes no type 1 CALR mutation. The original is used here.',
  ),
}

export const MYELOPROLIFERATIVE_SCORES: Score[] = [
  pvRisk,
  ipset,
  tss,
  dipssPlus,
  mipss70plus,
  mysec,
]
