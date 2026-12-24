import {
  UMOL,
  check,
  group,
  number,
  num,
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
import type { Outcome, Score, Text2, Values } from './types'

/* Complications any inpatient may have: kidneys, consciousness, tumour lysis, clots, bleeding. */

const ticked = (values: Values, keys: string[]): number =>
  keys.filter((key) => on(values, key)).length

const glasgow = pointScore({
  id: 'glasgow',
  title: t('Шкала коми Глазго', 'Glasgow Coma Scale'),
  purpose: t(
    'Глибина порушення свідомості. Враховують найкращу відповідь у кожному рядку',
    'Depth of impaired consciousness. The best response on each line counts',
  ),
  items: [
    pick('eyes', 'Розплющування очей', 'Eye opening', [
      ['4', 'Самостійно', 'Spontaneous'],
      ['3', 'На звернення', 'To speech'],
      ['2', 'На біль', 'To pain'],
      ['1', 'Немає', 'None'],
    ]),
    pick('speech', 'Мова', 'Best verbal response', [
      ['5', 'Орієнтований, відповідає правильно', 'Oriented'],
      ['4', 'Сплутана мова', 'Confused'],
      ['3', 'Окремі недоречні слова', 'Inappropriate words'],
      ['2', 'Нерозбірливі звуки', 'Incomprehensible sounds'],
      ['1', 'Немає', 'None'],
    ]),
    pick('movement', 'Рухи', 'Best motor response', [
      ['6', 'Виконує команди', 'Obeys commands'],
      ['5', 'Цілеспрямовано відштовхує джерело болю', 'Localises pain'],
      ['4', 'Відсмикує кінцівку від болю', 'Withdraws from pain'],
      ['3', 'Згинає кінцівки у відповідь на біль', 'Flexion to pain'],
      ['2', 'Розгинає кінцівки у відповідь на біль', 'Extension to pain'],
      ['1', 'Немає', 'None'],
    ]),
  ],
  notes: () => [
    t(
      'Найбільше 15 балів — ясна свідомість, найменше 3 — реакцій немає. Записуйте й суму, і кожен рядок окремо: так видно, що саме змінилося.',
      'The highest total, 15, is full consciousness; the lowest, 3, is no response. Record each line as well as the total, so that a change can be traced.',
    ),
  ],
  sources: [
    source(
      'UpToDate: Subarachnoid hemorrhage grading scales — Glasgow Coma Scale (2026)',
      'https://www.uptodate.com/contents/subarachnoid-hemorrhage-grading-scales',
      'Бали за кожну відповідь',
      'Points for each response',
    ),
  ],
  caveat: t(
    'Седативні препарати та інтубація занижують оцінку. Після CAR-T нейротоксичність оцінюють за ICE та ICANS.',
    'Sedation and intubation lower the score. After CAR T cells, neurotoxicity is graded by ICE and ICANS.',
  ),
})

const KIDNEY_STAGES: [string, string, 'yellow' | 'orange' | 'red'][] = [
  ['Стадія 1', 'Stage 1', 'yellow'],
  ['Стадія 2', 'Stage 2', 'orange'],
  ['Стадія 3', 'Stage 3', 'red'],
]

/** The KDIGO stage, 0 when there is no acute injury, null while a creatinine is missing. */
export function kidneyStage(values: Values): number | null {
  const before = num(values, 'before')
  const now = num(values, 'now')
  if (!before || now === undefined || !values.urine) return null
  const ratio = now / before
  // 0.3 mg/dL is 26.5 µmol/L, 4 mg/dL is 354 µmol/L.
  const injury = ratio >= 1.5 || (on(values, 'fast') && now - before >= 26.5)
  let byCreatinine = injury ? 1 : 0
  if (ratio >= 2) byCreatinine = 2
  if (ratio >= 3 || (injury && now >= 354) || on(values, 'dialysis')) byCreatinine = 3
  return Math.max(byCreatinine, Number(values.urine))
}

const kdigo: Score = {
  id: 'kdigo-aki',
  section: 'risk',
  title: t('Гостре ураження нирок (KDIGO)', 'Acute kidney injury (KDIGO)'),
  purpose: t(
    'Стадія за креатиніном і сечею. Враховують гірший із двох показників',
    'Stage by creatinine and urine output. The worse of the two counts',
  ),
  fields: [
    number(
      'before',
      'Звичайний креатинін хворого',
      'Usual creatinine of the patient',
      UMOL,
      1,
      t('Останній до погіршення', 'The last one before the decline'),
    ),
    number('now', 'Креатинін тепер', 'Creatinine now', UMOL),
    check(
      'fast',
      'Креатинін зріс за останні 48 годин',
      'Creatinine rose within the last 48 hours',
      t(
        'Тоді досить зростання на 26,5 мкмоль/л. Інакше потрібне зростання у 1,5 раза за 7 днів',
        'Then a rise of 26.5 µmol/L is enough. Otherwise a 1.5-fold rise within 7 days is needed',
      ),
    ),
    check('dialysis', 'Розпочато діаліз', 'Dialysis has been started'),
    select('urine', 'Сеча', 'Urine output', [
      ['0', '0,5 мл/кг за годину або більше', '0.5 mL/kg per hour or more'],
      [
        '1',
        'Менше 0,5 мл/кг за годину впродовж 6–12 годин',
        'Below 0.5 mL/kg per hour for 6–12 hours',
      ],
      [
        '2',
        'Менше 0,5 мл/кг за годину впродовж 12 годин або довше',
        'Below 0.5 mL/kg per hour for 12 hours or longer',
      ],
      [
        '3',
        'Менше 0,3 мл/кг за годину впродовж доби або сечі немає 12 годин',
        'Below 0.3 mL/kg per hour for 24 hours, or no urine for 12 hours',
      ],
    ]),
  ],
  compute: (values) => {
    const stage = kidneyStage(values)
    if (stage === null) return null
    if (stage === 0) return verdict('Гострого ураження немає', 'No acute kidney injury', 'green')
    return verdict(
      ...KIDNEY_STAGES[stage - 1]!,
      t(
        'Шукайте причину: лізис пухлини, зневоднення, сепсис, обструкція, токсичні ліки, легкі ланцюги. Перегляньте дози препаратів, що виводяться нирками.',
        'Look for the cause: tumour lysis, dehydration, sepsis, obstruction, toxic drugs, light chains. Review the doses of drugs cleared by the kidneys.',
      ),
    )
  },
  sources: [
    source(
      'Machado GD et al. Redefining urine output thresholds for acute kidney injury criteria in critically ill patients: a derivation and validation study. Crit Care 2024;28:272',
      pmc(11321122),
      'Повний текст, розділ методів: стадії KDIGO за креатиніном і сечею. Креатинін переведено з мг/дл',
      'Full text, methods: the KDIGO stages by creatinine and urine. Creatinine converted from mg/dL',
    ),
  ],
  caveat: t(
    'Формули кліренсу креатиніну не працюють, поки креатинін швидко змінюється.',
    'Creatinine clearance formulas do not hold while the creatinine is changing fast.',
  ),
}

const LAB_LYSIS = ['urate', 'potassium', 'phosphate', 'calcium']
const quarter = (rise: boolean): Text2 =>
  rise
    ? t('Або зростання на 25% від початкового', 'Or a 25% rise from baseline')
    : t('Або зниження на 25% від початкового', 'Or a 25% fall from baseline')

const lysis: Score = {
  id: 'tls-definition',
  section: 'risk',
  title: t(
    'Чи є синдром лізису пухлини (критерії Cairo — Bishop)',
    'Is it tumour lysis syndrome (Cairo–Bishop criteria)',
  ),
  purpose: t(
    'Відрізняє лабораторний синдром від клінічного і визначає ступінь. Для дорослих',
    'Tells laboratory from clinical syndrome and grades it. For adults',
  ),
  fields: [
    check(
      'urate',
      'Сечова кислота 476 мкмоль/л або більше',
      'Uric acid 476 µmol/L or more',
      quarter(true),
    ),
    check(
      'potassium',
      'Калій 6,0 ммоль/л або більше',
      'Potassium 6.0 mmol/L or more',
      quarter(true),
    ),
    check(
      'phosphate',
      'Фосфор 1,45 ммоль/л або більше',
      'Phosphorus 1.45 mmol/L or more',
      quarter(true),
    ),
    check(
      'calcium',
      'Кальцій 1,75 ммоль/л або менше',
      'Calcium 1.75 mmol/L or less',
      quarter(false),
    ),
    select(
      'creatinine',
      'Креатинін порівняно з верхньою межею норми',
      'Creatinine against the upper limit of normal',
      [
        ['0', 'Менше ніж у 1,5 раза', 'Below 1.5 times'],
        ['1', 'У 1,5 раза', '1.5 times'],
        ['2', 'Понад 1,5 і до 3 разів', 'Above 1.5 and up to 3 times'],
        ['3', 'Понад 3 і до 6 разів', 'Above 3 and up to 6 times'],
        ['4', 'Понад 6 разів', 'Above 6 times'],
      ],
    ),
    select('rhythm', 'Порушення ритму серця', 'Cardiac arrhythmia', [
      ['0', 'Немає', 'None'],
      ['1', 'Є, але лікування не потребує', 'Present, no treatment needed'],
      ['2', 'Потрібне лікування, але не термінове', 'Treatment needed, not urgent'],
      [
        '3',
        'Є скарги, ліки допомагають не повністю або потрібен дефібрилятор',
        'Symptomatic, not fully controlled by drugs, or controlled with a device',
      ],
      [
        '4',
        'Загрожує життю: шок, непритомність, гіпотензія, серцева недостатність',
        'Life-threatening: shock, syncope, hypotension, heart failure',
      ],
    ]),
    select('seizure', 'Судоми', 'Seizures', [
      ['0', 'Немає', 'None'],
      [
        '2',
        'Один короткий генералізований напад або рідкі вогнищеві',
        'One brief generalised seizure, or infrequent focal ones',
      ],
      [
        '3',
        'З порушенням свідомості або повторюються попри лікування',
        'With altered consciousness, or recurring despite treatment',
      ],
      ['4', 'Тривалі, повторні, епілептичний статус', 'Prolonged, repetitive, status epilepticus'],
    ]),
  ],
  compute: (values): Outcome | null => {
    if (!values.creatinine || !values.rhythm || !values.seizure) return null
    const found = ticked(values, LAB_LYSIS)
    if (found < 2) {
      return verdict(
        'Критеріїв бракує',
        'Criteria not met',
        'gray',
        t(
          `Змінено показників: ${found}, потрібно щонайменше 2. Якщо ризик високий, повторюйте аналізи.`,
          `Changed values: ${found}, at least 2 are needed. If the risk is high, keep repeating the tests.`,
        ),
      )
    }
    const grade = Math.max(...['creatinine', 'rhythm', 'seizure'].map((key) => Number(values[key])))
    return grade === 0
      ? verdict(
          'Лабораторний синдром',
          'Laboratory syndrome',
          'orange',
          t(
            'Аналізи вже змінені, але нирки, серце й мозок не постраждали. Лікування починають тепер, не чекаючи ускладнень.',
            'The tests have changed, but kidneys, heart and brain are spared. Treatment starts now, before complications.',
          ),
        )
      : verdict(
          `Клінічний синдром, ступінь ${grade}`,
          `Clinical syndrome, grade ${grade}`,
          'red',
          t(
            'Є ураження нирок, аритмія або судоми. Ступінь визначає найтяжче з них. Це невідкладний стан.',
            'There is kidney injury, arrhythmia or seizures. The worst of them sets the grade. This is an emergency.',
          ),
        )
  },
  sources: [
    source(
      'Coiffier B et al. Guidelines for the management of pediatric and adult tumor lysis syndrome: an evidence-based review. J Clin Oncol 2008;26:2767–78',
      pubmed(18509186),
      'Першоджерело таблиць (бібліографічний запис)',
      'The source of the tables (record)',
    ),
    source(
      'UpToDate: Tumor lysis syndrome — definition, etiology and risk factors (2026)',
      'https://www.uptodate.com/contents/tumor-lysis-syndrome-pathogenesis-clinical-manifestations-definition-etiology-and-risk-factors',
      'Обидві таблиці: лабораторні межі й ступені',
      'Both tables: laboratory limits and grades',
    ),
  ],
  caveat: t(
    'Зміни враховують від 3 днів до початку хіміотерапії і до 7 днів після нього. Дехто з експертів вимагає, щоб два показники змінилися одночасно, і відносить до клінічного синдрому будь-яку гіпокальціємію зі скаргами. Для дітей межа фосфору інша — 2,1 ммоль/л.',
    'Changes count from 3 days before to 7 days after chemotherapy starts. Some experts require two values to change at the same time and count any symptomatic hypocalcaemia as clinical syndrome. The phosphorus limit for children is 2.1 mmol/L.',
  ),
}

const DIFFERENTIATION = [
  'fever',
  'weight',
  'hypotension',
  'dyspnoea',
  'opacities',
  'effusion',
  'kidney',
]

const differentiation: Score = {
  id: 'differentiation-syndrome',
  section: 'risk',
  title: t('Диференціювальний синдром', 'Differentiation syndrome'),
  purpose: t(
    'Під час лікування третиноїном, триоксидом миш’яку, інгібіторами IDH, FLT3 або меніну',
    'During treatment with tretinoin, arsenic trioxide, or IDH, FLT3 or menin inhibitors',
  ),
  fields: [
    check('fever', 'Температура 38 °C або вище', 'Temperature 38 °C or higher'),
    check('weight', 'Маса тіла зросла більш ніж на 5 кг', 'Weight gain above 5 kg'),
    check('hypotension', 'Артеріальна гіпотензія', 'Hypotension'),
    check('dyspnoea', 'Задишка', 'Dyspnoea'),
    check('opacities', 'Затемнення в легенях на знімку', 'Lung opacities on imaging'),
    check(
      'effusion',
      'Рідина в плевральній порожнині або перикарді',
      'Pleural or pericardial effusion',
    ),
    check('kidney', 'Гостра ниркова недостатність', 'Acute kidney failure'),
  ],
  compute: (values) => {
    const found = ticked(values, DIFFERENTIATION)
    if (found === 0) return verdict('Ознак немає', 'No signs', 'green')
    const start = t(
      'Глюкокортикоїд починають за першої підозри, навіть якщо ознака одна. Водночас шукайте інфекцію та інші причини.',
      'A glucocorticoid is started at the first suspicion, even with a single sign. Look for infection and other causes meanwhile.',
    )
    if (found < 3) return verdict('Підозра: 1–2 ознаки', 'Suspected: 1–2 signs', 'yellow', start)
    if (found === 3) return verdict('Помірний', 'Moderate', 'orange', start)
    return verdict(
      'Тяжкий',
      'Severe',
      'red',
      start,
      t(
        'Препарат, який спричинив синдром, тимчасово відміняють, поки не минуть тяжкі прояви. Інгібітори IDH і FLT3 виводяться повільно, тому їх відміна діє слабше.',
        'The causative drug is withheld until the severe signs resolve. IDH and FLT3 inhibitors are cleared slowly, so stopping them helps less.',
      ),
    )
  },
  sources: [
    source(
      'Montesinos P et al. Differentiation syndrome in patients with acute promyelocytic leukemia treated with all-trans retinoic acid and anthracycline chemotherapy. Blood 2009;113:775–83',
      pubmed(18945964),
      'Першоджерело (бібліографічний запис)',
      'The original publication (record)',
    ),
    source(
      'UpToDate: Differentiation syndrome associated with treatment of acute leukemia (2026)',
      'https://www.uptodate.com/contents/differentiation-syndrome-associated-with-treatment-of-acute-leukemia',
      'Сім ознак, тяжкість за їх кількістю, коли відміняти препарат',
      'The seven signs, severity by their number, when to withhold the drug',
    ),
  ],
  caveat: t(
    'Єдиних затверджених критеріїв немає. Ті самі ознаки дають пневмонія, сепсис, серцева недостатність і легенева кровотеча, і вони можуть поєднуватися з цим синдромом.',
    'There are no formally agreed criteria. Pneumonia, sepsis, heart failure and pulmonary haemorrhage give the same signs and may coexist.',
  ),
}

const padua = pointScore({
  id: 'padua',
  title: t(
    'Чи потрібна профілактика тромбозу в стаціонарі (Padua)',
    'Thrombosis prophylaxis in hospital (Padua)',
  ),
  purpose: t(
    'Ризик венозного тромбозу в госпіталізованого нехірургічного хворого',
    'Risk of venous thrombosis in a medical inpatient',
  ),
  items: [
    tick(
      'cancer',
      3,
      'Активне онкологічне захворювання або хіміотерапія',
      'Active cancer or chemotherapy',
    ),
    tick('previous', 3, 'Венозний тромбоз у минулому', 'Previous venous thrombosis'),
    tick('immobile', 3, 'Обмежена рухливість', 'Reduced mobility'),
    tick('thrombophilia', 3, 'Відома тромбофілія', 'Known thrombophilia'),
    tick('surgery', 2, 'Нещодавня травма або операція', 'Recent trauma or surgery'),
    tick('age', 1, 'Вік 70 років або більше', 'Age 70 or more'),
    tick('heart', 1, 'Серцева або дихальна недостатність', 'Heart or respiratory failure'),
    tick(
      'infarction',
      1,
      'Гострий інфаркт міокарда або ішемічний інсульт',
      'Acute myocardial infarction or ischaemic stroke',
    ),
    tick(
      'infection',
      1,
      'Гостра інфекція або ревматологічне захворювання',
      'Acute infection or rheumatological disorder',
    ),
    tick('obesity', 1, 'Індекс маси тіла 30 кг/м² або більше', 'Body mass index 30 kg/m² or more'),
    tick('steroids', 1, 'Приймає глюкокортикоїди', 'Taking glucocorticoids'),
  ],
  groups: [
    group(3, 'Низький ризик', 'Low risk', 'green'),
    group(
      20,
      'Високий ризик',
      'High risk',
      'red',
      t(
        '4 бали або більше. Розгляньте профілактику гепарином, якщо немає кровотечі й тромбоцити дозволяють.',
        '4 points or more. Consider heparin prophylaxis if there is no bleeding and the platelets allow it.',
      ),
    ),
  ],
  sources: [
    source(
      'Barbar S et al. A risk assessment model for the identification of hospitalized medical patients at risk for venous thromboembolism: the Padua Prediction Score. J Thromb Haemost 2010;8:2450–7',
      pubmed(20738765),
      'Першоджерело (бібліографічний запис)',
      'The original publication (record)',
    ),
    source(
      'Yang Y et al. Ontology-based venous thromboembolism risk assessment model developing from medical records. BMC Med Inform Decis Mak 2019;19:151',
      pmc(6686216),
      'Повний текст, таблиця 1: усі бали шкали Padua',
      'Full text, Table 1: all the Padua points',
    ),
  ],
  caveat: t(
    'Шкала не враховує тромбоцитів. Саме вони найчастіше обмежують профілактику в гематологічного хворого.',
    'The score ignores the platelet count, which most often limits prophylaxis in a haematology patient.',
  ),
})

const vteBleed = pointScore({
  id: 'vte-bleed',
  title: t(
    'Ризик кровотечі на антикоагулянтах (VTE-BLEED)',
    'Bleeding risk on anticoagulants (VTE-BLEED)',
  ),
  purpose: t(
    'Для хворого з венозним тромбозом, який уже 30 днів стабільно отримує лікування',
    'For a patient with venous thrombosis on stable treatment for 30 days',
  ),
  items: [
    tick('cancer', 2, 'Активне онкологічне захворювання', 'Active cancer'),
    tick(
      'hypertension',
      1,
      'Чоловік з неконтрольованою гіпертензією',
      'Male with uncontrolled hypertension',
    ),
    tick('anaemia', 1.5, 'Анемія', 'Anaemia'),
    tick('bleeding', 1.5, 'Кровотеча в минулому', 'History of bleeding'),
    tick('kidney', 1.5, 'Кліренс креатиніну 30–60 мл/хв', 'Creatinine clearance 30–60 mL/min'),
    tick('age', 1.5, 'Вік 60 років або більше', 'Age 60 or more'),
  ],
  decimals: 1,
  groups: [
    group(
      1.5,
      'Низький ризик',
      'Low risk',
      'green',
      t(
        'Велика кровотеча за 6 місяців — у 2,8% хворих.',
        'Major bleeding within 6 months in 2.8%.',
      ),
    ),
    group(
      9,
      'Підвищений ризик',
      'Elevated risk',
      'red',
      t(
        '2 бали або більше: велика кровотеча за 6 місяців — у 12,6% хворих. Це привід усунути те, що можна змінити, а не відмовлятися від антикоагулянту.',
        '2 points or more: major bleeding within 6 months in 12.6%. A reason to correct what can be corrected, not to withhold the anticoagulant.',
      ),
    ),
  ],
  sources: [
    source(
      'Klok FA et al. Prediction of bleeding events in patients with venous thromboembolism on stable anticoagulation treatment. Eur Respir J 2016;48:1369–76',
      pubmed(27471209),
      'Першоджерело (бібліографічний запис)',
      'The original publication (record)',
    ),
    source(
      'UpToDate: VTE-BLEED score calculator (2026)',
      'https://www.uptodate.com/contents/calculator-vte-bleed-score-for-risk-of-bleeding-among-adults-receiving-long-term-anticoagulation',
      'Бали, межа 2 і частота кровотеч',
      'Points, the cut-off of 2 and bleeding rates',
    ),
    source(
      'Xi S et al. Comparison of Performances among Four Bleeding-Prediction Scores in Elderly Cancer Patients with Venous Thromboembolism. Hamostaseologie 2023;43:281–8',
      pmc(10446890),
      'Повний текст: точність шкали в літніх онкологічних хворих',
      'Full text: accuracy in elderly cancer patients',
    ),
  ],
  caveat: t(
    'Будь-який активний рак одразу дає 2 бали, тож в онкогематології шкала майже завжди показує підвищений ризик. У літніх онкологічних хворих її точність низька. Тромбоцитів вона не враховує.',
    'Active cancer alone gives 2 points, so in haemato-oncology the score is almost always raised. Its accuracy in elderly cancer patients is poor. It ignores platelets.',
  ),
})

const bleedingSeverity: Score = {
  id: 'itp-bleeding',
  section: 'risk',
  title: t(
    'Тяжкість кровотечі при імунній тромбоцитопенії',
    'Severity of bleeding in immune thrombocytopenia',
  ),
  purpose: t(
    'Лікування залежить від кровотечі, а не лише від числа тромбоцитів',
    'Treatment depends on the bleeding, not only on the platelet count',
  ),
  fields: [
    check(
      'site',
      'Кровотеча в небезпечному місці',
      'Bleeding at a critical site',
      t(
        'У мозок, спинномозковий канал, око, заочеревинний простір, перикард або м’яз',
        'Brain, spinal canal, eye, retroperitoneum, pericardium or muscle',
      ),
    ),
    check(
      'unstable',
      'Нестабільна гемодинаміка, порушене дихання чи неврологічні прояви через кровотечу',
      'Haemodynamic instability, or respiratory or neurological compromise from bleeding',
    ),
    check('drop', 'Гемоглобін знизився на 20 г/л або більше', 'Haemoglobin fell by 20 g/L or more'),
    check(
      'transfusion',
      'Потрібно 2 дози еритроцитів або більше',
      'Needs 2 or more units of red cells',
    ),
    check(
      'minor',
      'Лише шкірна або незначна кровотеча зі слизових',
      'Only skin or minor mucosal bleeding',
    ),
  ],
  compute: (values) => {
    if (on(values, 'site') || on(values, 'unstable'))
      return verdict(
        'Критична',
        'Critical',
        'red',
        t(
          'Загрожує життю. Лікують негайно, у стаціонарі, часто у відділенні інтенсивної терапії, кількома засобами одразу.',
          'Life-threatening. Treat at once in hospital, often in intensive care, with several measures together.',
        ),
      )
    if (on(values, 'drop') || on(values, 'transfusion'))
      return verdict(
        'Тяжка',
        'Severe',
        'orange',
        t(
          'Лікують у стаціонарі. UpToDate радить глюкокортикоїд разом із ритуксимабом або агоністом рецептора тромбопоетину.',
          'Treat in hospital. UpToDate suggests a glucocorticoid with either rituximab or a thrombopoietin receptor agonist.',
        ),
      )
    return on(values, 'minor')
      ? verdict('Незначна', 'Minor', 'yellow')
      : verdict('Кровотечі немає', 'No bleeding', 'green')
  },
  sources: [
    source(
      'UpToDate: Initial treatment and treatment of bleeding in adults with ITP (2026)',
      'https://www.uptodate.com/contents/initial-treatment-and-treatment-of-bleeding-in-adults-with-immune-thrombocytopenia-itp',
      'Означення критичної, тяжкої та незначної кровотечі',
      'Definitions of critical, severe and minor bleeding',
    ),
  ],
  caveat: t(
    'Найбільший ризик — при тромбоцитах менше 10×10⁹/л, після попередньої кровотечі та у віці понад 60 років. Явна шлунково-кишкова кровотеча при дуже низьких тромбоцитах вважається тяжкою, навіть якщо гемоглобін ще не знизився.',
    'The risk is highest with platelets below 10×10⁹/L, after previous bleeding and above 60 years. Overt gastrointestinal bleeding with very low platelets counts as severe even before haemoglobin falls.',
  ),
}

export const ACUTE_SCORES: Score[] = [
  glasgow,
  kdigo,
  lysis,
  differentiation,
  padua,
  vteBleed,
  bleedingSeverity,
]
