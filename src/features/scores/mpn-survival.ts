import {
  G9,
  YEARS,
  group,
  measure,
  pick,
  pmc,
  pointScore,
  pubmed,
  source,
  t,
  tick,
  type Item,
} from './build'
import type { Score, Text2 } from './types'

/* Survival in polycythaemia vera, essential thrombocythaemia, myelofibrosis and mastocytosis. */

const NCCN_MPN = source(
  'NCCN Guidelines: Myeloproliferative Neoplasms, 3.2026',
  'https://www.nccn.org/professionals/physician_gls/pdf/mpn.pdf',
  'Бали, групи й медіани виживаності',
  'Points, groups and median survival',
)
const MIPSS_PAPER = source(
  'Tefferi A et al. Mutation-enhanced international prognostic systems for essential thrombocythaemia and polycythaemia vera. Br J Haematol 2020;189:291–302',
  pubmed(31945802),
  'Першоджерело (бібліографічний запис)',
  'The original publication (record)',
)
const AAA_PLUS_PAPER = source(
  'Tefferi A et al. Triple A Plus (AAA+) Survival Prediction Model for Essential Thrombocythemia: Analysis Involving 7308 Patients. Am J Hematol 2025;100:2017–27',
  pmc(12516648),
  'Повний текст: бали й групи моделей AAA та AAA+',
  'Full text: points and groups of the AAA and AAA+ models',
)
const NOT_FOR_TREATMENT = t(
  'Шкала показує довготривалий прогноз. Лікування добирають за ризиком тромбозу, а не за нею.',
  'The score shows the long-term outlook. Treatment is chosen by the risk of thrombosis, not by it.',
)

const median = (uk: string, en: string): Text2 =>
  t(`Медіана виживаності ${uk}.`, `Median survival ${en}.`)

const mipssPv = pointScore({
  id: 'mipss-pv',
  title: t(
    'Виживаність при істинній поліцитемії (MIPSS-PV)',
    'Survival in polycythaemia vera (MIPSS-PV)',
  ),
  purpose: t(
    'Прогноз за віком, лейкоцитами, тромбозом і мутацією SRSF2',
    'Outlook by age, white cells, thrombosis and the SRSF2 mutation',
  ),
  items: [
    tick('thrombosis', 1, 'Тромбоз у минулому', 'Previous thrombosis'),
    tick('wbc', 1, 'Лейкоцити 15×10⁹/л або більше', 'White cells 15×10⁹/L or more'),
    tick('age', 2, 'Вік понад 67 років', 'Age above 67'),
    tick('SRSF2', 3, 'Мутація SRSF2', 'SRSF2 mutation'),
  ],
  groups: [
    group(1, 'Низький', 'Low', 'green'),
    group(3, 'Проміжний', 'Intermediate', 'orange'),
    group(7, 'Високий', 'High', 'red'),
  ],
  sources: [MIPSS_PAPER, NCCN_MPN],
  caveat: NOT_FOR_TREATMENT,
})

const mipssEt = pointScore({
  id: 'mipss-et',
  title: t(
    'Виживаність при есенціальній тромбоцитемії (MIPSS-ET)',
    'Survival in essential thrombocythaemia (MIPSS-ET)',
  ),
  purpose: t(
    'Прогноз за віком, статтю, лейкоцитами й несприятливими мутаціями',
    'Outlook by age, sex, white cells and adverse mutations',
  ),
  items: [
    tick('male', 1, 'Чоловік', 'Male'),
    tick('wbc', 1, 'Лейкоцити 11×10⁹/л або більше', 'White cells 11×10⁹/L or more'),
    tick(
      'mutations',
      2,
      'Несприятлива мутація',
      'Adverse mutation',
      t('Хоча б одна з: SRSF2, SF3B1, U2AF1, TP53', 'Any of SRSF2, SF3B1, U2AF1, TP53'),
    ),
    tick('age', 4, 'Вік понад 60 років', 'Age above 60'),
  ],
  groups: [
    group(1, 'Низький', 'Low', 'green', median('34,4 року', '34.4 years')),
    group(5, 'Проміжний', 'Intermediate', 'orange', median('14,1 року', '14.1 years')),
    group(8, 'Високий', 'High', 'red', median('7,9 року', '7.9 years')),
  ],
  sources: [MIPSS_PAPER, NCCN_MPN],
  caveat: NOT_FOR_TREATMENT,
})

const ageItem = (over70: number): Item =>
  measure(
    'ageYears',
    'Вік',
    'Age',
    YEARS,
    1,
    (age) => (age > 70 ? over70 : age >= 50 ? 2 : 0),
    t(
      `50–70 років — 2 бали, понад 70 років — ${over70} балів`.replace('4 балів', '4 бали'),
      `50–70 years: 2 points, above 70: ${over70} points`,
    ),
  )
const neutrophils = measure(
  'neutrophils',
  'Нейтрофіли',
  'Neutrophils',
  G9,
  0.1,
  (value) => (value >= 8 ? 1 : 0),
  t('8×10⁹/л або більше — 1 бал', '8×10⁹/L or more: 1 point'),
)
const lymphocytes = measure(
  'lymphocytes',
  'Лімфоцити',
  'Lymphocytes',
  G9,
  0.1,
  (value) => (value < 1.7 ? 1 : 0),
  t('Менше 1,7×10⁹/л — 1 бал', 'Below 1.7×10⁹/L: 1 point'),
)

const tripleA = pointScore({
  id: 'aaa-et',
  title: t(
    'Виживаність при есенціальній тромбоцитемії (AAA)',
    'Survival in essential thrombocythaemia (AAA)',
  ),
  purpose: t(
    'Досить віку й загального аналізу крові, генетика не потрібна',
    'Needs only the age and a blood count, no genetics',
  ),
  items: [ageItem(4), neutrophils, lymphocytes],
  groups: [
    group(1, 'Низький', 'Low', 'green', median('47 років', '47 years')),
    group(3, 'Проміжний-1', 'Intermediate-1', 'yellow', median('20,7 року', '20.7 years')),
    group(4, 'Проміжний-2', 'Intermediate-2', 'orange', median('13,5 року', '13.5 years')),
    group(6, 'Високий', 'High', 'red', median('8 років', '8 years')),
  ],
  sources: [
    source(
      'Tefferi A et al. A globally applicable "triple A" risk model for essential thrombocythemia based on Age, Absolute neutrophil count, and Absolute lymphocyte count. Am J Hematol 2023;98:1829–37',
      pubmed(37665758),
      'Першоджерело (бібліографічний запис)',
      'The original publication (record)',
    ),
    AAA_PLUS_PAPER,
  ],
  caveat: NOT_FOR_TREATMENT,
})

const tripleAPlus = pointScore({
  id: 'aaa-plus-et',
  title: t(
    'Виживаність при есенціальній тромбоцитемії (AAA+, 2025)',
    'Survival in essential thrombocythaemia (AAA+, 2025)',
  ),
  purpose: t(
    'Доповнена модель AAA: ще моноцити, стать, гіпертензія й артеріальний тромбоз',
    'The AAA model with monocytes, sex, hypertension and arterial thrombosis added',
  ),
  items: [
    ageItem(8),
    neutrophils,
    lymphocytes,
    measure(
      'monocytes',
      'Моноцити',
      'Monocytes',
      G9,
      0.1,
      (value) => (value >= 0.5 ? 1 : 0),
      t('0,5×10⁹/л або більше — 1 бал', '0.5×10⁹/L or more: 1 point'),
    ),
    tick('male', 1, 'Чоловік', 'Male'),
    tick('hypertension', 1, 'Артеріальна гіпертензія', 'Arterial hypertension'),
    tick('arterial', 1, 'Артеріальний тромбоз', 'Arterial thrombosis'),
  ],
  groups: [
    group(1, 'Дуже низький', 'Ultra-low', 'green', median('42,7 року', '42.7 years')),
    group(4, 'Низький', 'Low', 'green', median('23 роки', '23 years')),
    group(5, 'Проміжний', 'Intermediate', 'orange', median('17,3 року', '17.3 years')),
    group(14, 'Високий', 'High', 'red', median('10,8 року', '10.8 years')),
  ],
  sources: [AAA_PLUS_PAPER],
  caveat: NOT_FOR_TREATMENT,
})

const gipss = pointScore({
  id: 'gipss',
  title: t(
    'Первинний мієлофіброз лише за генетикою (GIPSS)',
    'Primary myelofibrosis by genetics alone (GIPSS)',
  ),
  purpose: t(
    'Прогноз за каріотипом і мутаціями, без віку, скарг та аналізу крові',
    'Outlook by karyotype and mutations, without age, symptoms or blood count',
  ),
  items: [
    pick('karyotype', 'Каріотип', 'Karyotype', [
      [
        '0',
        'Сприятливий: нормальний або лише 20q−, 13q−, +9, зміни хромосоми 1 чи статевих хромосом',
        'Favourable: normal, or only 20q−, 13q−, +9, chromosome 1 or sex chromosome changes',
      ],
      ['1', 'Несприятливий: будь-які інші зміни', 'Unfavourable: any other changes'],
      [
        '2',
        'Дуже високого ризику: −7, i(17q), inv(3), зміни 12p чи 11q, інші трисомії крім 8 і 9',
        'Very high risk: −7, i(17q), inv(3), 12p or 11q changes, other trisomies except 8 and 9',
      ],
    ]),
    tick(
      'noCalr',
      1,
      'Немає мутації CALR типу 1 або подібної до нього',
      'No type 1 or type 1-like CALR mutation',
    ),
    tick('ASXL1', 1, 'Мутація ASXL1', 'ASXL1 mutation'),
    tick('SRSF2', 1, 'Мутація SRSF2', 'SRSF2 mutation'),
    tick('U2AF1', 1, 'Мутація U2AF1 Q157', 'U2AF1 Q157 mutation'),
  ],
  groups: [
    group(
      0,
      'Низький',
      'Low',
      'green',
      t(
        'Медіана виживаності 26,4 року; п’ять років живуть 94%.',
        'Median survival 26.4 years; 94% alive at five years.',
      ),
    ),
    group(
      1,
      'Проміжний-1',
      'Intermediate-1',
      'yellow',
      t(
        'Медіана виживаності 8 років; п’ять років живуть 73%.',
        'Median survival 8 years; 73% alive at five years.',
      ),
    ),
    group(
      2,
      'Проміжний-2',
      'Intermediate-2',
      'orange',
      t(
        'Медіана виживаності 4,2 року; п’ять років живуть 40%.',
        'Median survival 4.2 years; 40% alive at five years.',
      ),
    ),
    group(
      6,
      'Високий',
      'High',
      'red',
      t(
        'Медіана виживаності 2 роки; п’ять років живуть 14%.',
        'Median survival 2 years; 14% alive at five years.',
      ),
    ),
  ],
  sources: [
    source(
      'Tefferi A et al. GIPSS: genetically inspired prognostic scoring system for primary myelofibrosis. Leukemia 2018;32:1631–42',
      pmc(6035151),
      'Повний текст: бали, групи й виживаність. Групи каріотипу — ті самі, що в MIPSS70-plus 2.0',
      'Full text: points, groups and survival. Karyotype groups are those of MIPSS70-plus 2.0',
    ),
  ],
  caveat: t(
    'Потрібні і каріотип, і панель мутацій. Якщо чогось із них немає, рахуйте DIPSS або DIPSS-plus.',
    'Both the karyotype and a mutation panel are needed. If either is missing, use DIPSS or DIPSS-plus.',
  ),
})

const mars = pointScore({
  id: 'mars-mastocytosis',
  title: t(
    'Прогноз при поширеному системному мастоцитозі (MARS)',
    'Outlook in advanced systemic mastocytosis (MARS)',
  ),
  purpose: t(
    'Для агресивного мастоцитозу, мастоцитозу з іншою хворобою крові та лейкемії з мастоцитів',
    'For aggressive mastocytosis, mastocytosis with another blood neoplasm and mast cell leukaemia',
  ),
  items: [
    tick('age', 1, 'Вік понад 60 років', 'Age above 60'),
    tick('haemoglobin', 1, 'Гемоглобін менше 100 г/л', 'Haemoglobin below 100 g/L'),
    tick('platelets', 1, 'Тромбоцити менше 100×10⁹/л', 'Platelets below 100×10⁹/L'),
    pick('genes', 'Мутації SRSF2, ASXL1, RUNX1', 'SRSF2, ASXL1, RUNX1 mutations', [
      ['0', 'Жодного гена', 'None'],
      ['1', 'Один ген', 'One gene'],
      ['2', 'Два або три гени', 'Two or three genes'],
    ]),
  ],
  groups: [
    group(
      1,
      'Низький',
      'Low',
      'green',
      t('Медіани виживаності не досягнуто.', 'Median survival not reached.'),
    ),
    group(2, 'Проміжний', 'Intermediate', 'orange', median('3,9 року', '3.9 years')),
    group(5, 'Високий', 'High', 'red', median('1,9 року', '1.9 years')),
  ],
  sources: [
    source(
      'Jawhar M et al. MARS: Mutation-Adjusted Risk Score for Advanced Systemic Mastocytosis. J Clin Oncol 2019;37:2846–56',
      pmc(6823885),
      'Повний текст: бали, групи й виживаність',
      'Full text: points, groups and survival',
    ),
  ],
  caveat: t(
    'Не для непоширених форм мастоцитозу. Для хворих, які отримують інгібітори KIT, у 2026 році опубліковано оновлену шкалу MARS-R; тут її немає.',
    'Not for non-advanced mastocytosis. A revised score, MARS-R, was published in 2026 for patients on KIT inhibitors; it is not included here.',
  ),
})

export const MPN_SURVIVAL_SCORES: Score[] = [mipssPv, mipssEt, tripleA, tripleAPlus, gipss, mars]
