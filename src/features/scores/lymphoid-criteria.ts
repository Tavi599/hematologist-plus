import { check, group, on, pmc, pointScore, pubmed, source, t, tick, verdict } from './build'
import type { Score, Text2, Values } from './types'

/* Criteria for CLL, Burkitt lymphoma, POEMS syndrome and the kidneys in AL amyloidosis. */

const ACTIVE_CLL = [
  'marrow',
  'autoimmune',
  'spleen',
  'nodes',
  'lymphocytes',
  'extranodal',
  'fatigue',
  'sweats',
  'weight',
  'fever',
]

const activeCll: Score = {
  id: 'cll-active-disease',
  section: 'risk',
  title: t(
    'Чи час лікувати хронічну лімфоцитарну лейкемію (iwCLL)',
    'Is it time to treat chronic lymphocytic leukaemia (iwCLL)',
  ),
  purpose: t(
    'Досить однієї ознаки активної хвороби. Без них за хворим спостерігають',
    'One sign of active disease is enough. Without any, the patient is observed',
  ),
  fields: [
    check(
      'marrow',
      'Анемія або тромбоцитопенія з’явилася чи наростає через лейкемію',
      'Anaemia or thrombocytopenia from the leukaemia, new or worsening',
      t(
        'Зазвичай гемоглобін менше 100 г/л або тромбоцити менше 100×10⁹/л',
        'Usually haemoglobin below 100 g/L or platelets below 100×10⁹/L',
      ),
    ),
    check(
      'autoimmune',
      'Автоімунна анемія або тромбоцитопенія не піддається власному лікуванню',
      'Autoimmune anaemia or thrombocytopenia that does not respond to its own treatment',
    ),
    check(
      'spleen',
      'Селезінка виступає на 6 см або більше, збільшується чи турбує хворого',
      'Spleen 6 cm or more below the costal margin, growing or symptomatic',
    ),
    check(
      'nodes',
      'Лімфовузли 10 см або більше, збільшуються чи турбують хворого',
      'Lymph nodes 10 cm or more, growing or symptomatic',
    ),
    check(
      'lymphocytes',
      'Лімфоцитів стало на 50% більше за 2 місяці або їхня кількість подвоїлася менш ніж за 6 місяців',
      'Lymphocytes up by more than 50% in 2 months, or doubled in less than 6 months',
      t(
        'Якщо на початку лімфоцитів менше 30×10⁹/л, спостерігайте довше: саме подвоєння тоді важить менше',
        'With fewer than 30×10⁹/L at the start, observe for longer: doubling alone then matters less',
      ),
    ),
    check(
      'extranodal',
      'Ураження іншого органа зі скаргами або порушенням функції',
      'Another organ involved, with symptoms or loss of function',
      t('Наприклад, шкіра, нирки, легені, хребет', 'For example skin, kidneys, lungs, spine'),
    ),
    check(
      'fatigue',
      'Виражена втома: хворий не може виконувати звичні справи',
      'Marked fatigue: unable to carry on usual activities',
      t('Загальний стан за ECOG 2 або гірше', 'ECOG performance status 2 or worse'),
    ),
    check(
      'sweats',
      'Нічна пітливість місяць або довше без інфекції',
      'Night sweats for a month or more without infection',
    ),
    check(
      'weight',
      'Схуднення на 10% або більше за 6 місяців',
      'Weight loss of 10% or more within 6 months',
    ),
    check(
      'fever',
      'Гарячка 2 тижні або довше без інфекції',
      'Fever for 2 weeks or more without infection',
    ),
  ],
  compute: (values) =>
    ACTIVE_CLL.some((key) => on(values, key))
      ? verdict(
          'Є показання до лікування',
          'Treatment is indicated',
          'orange',
          t(
            'Перед початком визначте делецію 17p, мутацію TP53 і стан гена IGHV.',
            'Before starting, test for del(17p), the TP53 mutation and IGHV status.',
          ),
        )
      : verdict(
          'Спостереження',
          'Observation',
          'green',
          t(
            'Раннє лікування хворих без ознак активної хвороби не продовжує життя.',
            'Early treatment without active disease does not prolong life.',
          ),
        ),
  sources: [
    source(
      'Hallek M et al. iwCLL guidelines for diagnosis, indications for treatment, response assessment, and supportive management of CLL. Blood 2018;131:2745–60',
      pubmed(29540348),
      'Першоджерело (бібліографічний запис)',
      'The original publication (record)',
    ),
    source(
      'UpToDate: Overview of the treatment of chronic lymphocytic leukemia (2026)',
      'https://www.uptodate.com/contents/overview-of-the-treatment-of-chronic-lymphocytic-leukemia',
      'Усі ознаки активної хвороби за iwCLL',
      'All the iwCLL signs of active disease',
    ),
    source(
      'NCCN Guidelines: Chronic Lymphocytic Leukemia / Small Lymphocytic Lymphoma',
      'https://www.nccn.org/professionals/physician_gls/pdf/cll.pdf',
      'Показання до лікування та обстеження перед ним',
      'Indications for treatment and tests before it',
    ),
  ],
  caveat: t(
    'Високий лейкоцитоз, низькі імуноглобуліни чи парапротеїн самі по собі не є показанням. Стабільні тромбоцити трохи нижче 100×10⁹/л теж не завжди вимагають лікування. Спершу виключіть інфекцію та інші причини цитопенії.',
    'A high white count, low immunoglobulins or a paraprotein alone are not indications. Stable platelets slightly below 100×10⁹/L do not always need treatment either. Exclude infection and other causes of cytopenia first.',
  ),
}

const alive = (progression: number, overall: number): Text2 =>
  t(
    `Три роки без прогресії живуть ${progression}% хворих, загалом живуть ${overall}%.`,
    `Three-year progression-free survival ${progression}%, overall survival ${overall}%.`,
  )

const burkitt = pointScore({
  id: 'bl-ipi',
  title: t('Прогноз при лімфомі Беркітта (BL-IPI)', 'Outlook in Burkitt lymphoma (BL-IPI)'),
  purpose: t(
    'Для дорослих перед початком лікування. Кожен чинник важить однаково',
    'For adults before treatment. Every factor weighs the same',
  ),
  items: [
    tick('age', 1, 'Вік 40 років або більше', 'Age 40 or more'),
    tick('ecog', 1, 'Загальний стан за ECOG 2 або гірше', 'ECOG performance status 2 or worse'),
    tick(
      'ldh',
      1,
      'Лактатдегідрогеназа понад 3 норми',
      'Lactate dehydrogenase above 3 times normal',
    ),
    tick('cns', 1, 'Ураження центральної нервової системи', 'Central nervous system involvement'),
  ],
  groups: [
    group(0, 'Низький', 'Low', 'green', alive(92, 96)),
    group(1, 'Проміжний', 'Intermediate', 'orange', alive(72, 76)),
    group(4, 'Високий', 'High', 'red', alive(53, 59)),
  ],
  sources: [
    source(
      'Olszewski AJ et al. Burkitt Lymphoma International Prognostic Index. J Clin Oncol 2021;39:1129–38',
      pubmed(33502927),
      'Резюме: чинники, групи й виживаність',
      'Abstract: factors, groups and survival',
    ),
    source(
      'NCCN Guidelines: B-Cell Lymphomas, 4.2026',
      'https://www.nccn.org/professionals/physician_gls/pdf/b-cell.pdf',
      'Чинники, виживаність і перевірка на інших хворих',
      'Factors, survival and validation',
    ),
  ],
  caveat: t(
    'Межа лактатдегідрогенази тут вища, ніж у звичайному IPI: 3 норми, а не 1.',
    'The lactate dehydrogenase limit is higher than in the usual IPI: 3 times normal, not 1.',
  ),
})

const POEMS_MAJOR = ['castleman', 'bone', 'vegf']
const POEMS_MINOR = ['organs', 'fluid', 'endocrine', 'skin', 'papilloedema', 'platelets']

const poems: Score = {
  id: 'poems-criteria',
  section: 'risk',
  title: t('Критерії синдрому POEMS', 'Criteria of POEMS syndrome'),
  purpose: t(
    'Обидві обов’язкові ознаки, ще одна велика й хоча б одна мала',
    'Both mandatory criteria, one more major and at least one minor',
  ),
  fields: [
    check(
      'neuropathy',
      'Полінейропатія, зазвичай демієлінізувальна (обов’язкова ознака)',
      'Polyneuropathy, typically demyelinating (mandatory)',
    ),
    check(
      'clone',
      'Моноклональні плазматичні клітини, майже завжди лямбда (обов’язкова ознака)',
      'Monoclonal plasma cell disorder, almost always lambda (mandatory)',
    ),
    check('castleman', 'Хвороба Кастлемана (велика ознака)', 'Castleman disease (major)'),
    check(
      'bone',
      'Склеротичні вогнища в кістках (велика ознака)',
      'Sclerotic bone lesions (major)',
    ),
    check(
      'vegf',
      'Підвищений судинний ендотеліальний фактор росту (велика ознака)',
      'Raised vascular endothelial growth factor (major)',
    ),
    check(
      'organs',
      'Збільшені печінка, селезінка або лімфовузли',
      'Enlarged liver, spleen or lymph nodes',
    ),
    check('fluid', 'Набряки, плевральний випіт або асцит', 'Oedema, pleural effusion or ascites'),
    check(
      'endocrine',
      'Ендокринні порушення',
      'Endocrine disorder',
      t(
        'Наднирники, гіпофіз, щитоподібна, статеві, прищитоподібні залози, підшлункова',
        'Adrenal, pituitary, thyroid, gonadal, parathyroid, pancreatic',
      ),
    ),
    check(
      'skin',
      'Зміни шкіри',
      'Skin changes',
      t(
        'Потемніння, надмірний ріст волосся, гемангіоми, синюшність кінцівок, почервоніння, білі нігті',
        'Hyperpigmentation, hypertrichosis, haemangiomas, acrocyanosis, flushing, white nails',
      ),
    ),
    check('papilloedema', 'Набряк диска зорового нерва', 'Papilloedema'),
    check('platelets', 'Тромбоцитоз або поліцитемія', 'Thrombocytosis or polycythaemia'),
  ],
  compute: (values: Values) => {
    const both = on(values, 'neuropathy') && on(values, 'clone')
    const major = POEMS_MAJOR.some((key) => on(values, key))
    const minor = POEMS_MINOR.some((key) => on(values, key))
    if (both && major && minor) return verdict('Критеріям відповідає', 'Criteria met', 'red')
    const missing: Text2[] = []
    if (!both)
      missing.push(
        t(
          'Потрібні обидві обов’язкові ознаки: полінейропатія і моноклональні плазматичні клітини.',
          'Both mandatory criteria are needed: polyneuropathy and a monoclonal plasma cell disorder.',
        ),
      )
    if (!major)
      missing.push(t('Бракує ще однієї великої ознаки.', 'One more major criterion is missing.'))
    if (!minor)
      missing.push(t('Бракує хоча б однієї малої ознаки.', 'A minor criterion is missing.'))
    return verdict('Критеріїв бракує', 'Criteria not met', 'gray', ...missing)
  },
  sources: [
    source(
      'Dispenzieri A. POEMS Syndrome: 2026 Update on Diagnosis, Risk-Stratification, and Management. Am J Hematol 2026;101:2632–51',
      pmc(13540325),
      'Повний текст, таблиця 1: критерії діагнозу',
      'Full text, Table 1: diagnostic criteria',
    ),
  ],
  caveat: t(
    'Парапротеїну зазвичай мало, тому синдром легко пропустити. Подумайте про нього, якщо хронічна демієлінізувальна полінейропатія не відповідає на лікування, особливо при тромбоцитозі чи набряках. Лише цукрового діабету чи хвороби щитоподібної залози для малої ознаки недостатньо: вони надто поширені.',
    'The paraprotein is usually small, so the syndrome is easily missed. Think of it when chronic demyelinating polyneuropathy fails treatment, above all with thrombocytosis or oedema. Diabetes or thyroid disease alone does not meet the minor criterion: both are too common.',
  ),
}

const dialysis = (value: number): Text2 =>
  t(
    `Діаліз упродовж 2 років знадобився ${value}% хворих.`,
    `Dialysis was needed within 2 years in ${value}%.`,
  )

const alKidney = pointScore({
  id: 'al-renal',
  title: t('Стадія ураження нирок при AL-амілоїдозі', 'Renal stage in AL amyloidosis'),
  purpose: t('Показує ризик діалізу', 'Shows the risk of dialysis'),
  items: [
    tick(
      'filtration',
      1,
      'Швидкість клубочкової фільтрації менше 50 мл/хв/1,73 м²',
      'Glomerular filtration rate below 50 mL/min/1.73 m²',
    ),
    tick('protein', 1, 'Білок у добовій сечі понад 5 г', 'Urine protein above 5 g per 24 hours'),
  ],
  groups: [
    group(0, 'Стадія I', 'Stage I', 'green', dialysis(1)),
    group(1, 'Стадія II', 'Stage II', 'orange', dialysis(12)),
    group(2, 'Стадія III', 'Stage III', 'red', dialysis(48)),
  ],
  sources: [
    source(
      'Palladini G et al. A staging system for renal outcome and early markers of renal response to chemotherapy in AL amyloidosis. Blood 2014;124:2325–32',
      pubmed(25115890),
      'Першоджерело (бібліографічний запис)',
      'The original publication (record)',
    ),
    source(
      'Milani P et al. Light Chain Amyloidosis. Mediterr J Hematol Infect Dis 2018;10:e2018022',
      pmc(5841939),
      'Повний текст, таблиця: межі, стадії й частота діалізу',
      'Full text, table: limits, stages and dialysis rates',
    ),
  ],
  caveat: t(
    'Виживаність при AL-амілоїдозі визначає передусім серце, а не нирки: оцініть і серцеву стадію.',
    'Survival in AL amyloidosis depends on the heart first, not the kidneys: stage the heart too.',
  ),
})

export const LYMPHOID_CRITERIA_SCORES: Score[] = [activeCll, burkitt, poems, alKidney]
