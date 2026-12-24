import {
  G9,
  GL,
  HEIGHT,
  SEX,
  UMOL,
  WEIGHT,
  group,
  measure,
  num,
  number,
  pick,
  pmc,
  pointScore,
  pubmed,
  select,
  source,
  t,
} from './build'
import type { Score } from './types'

const childPugh = pointScore({
  id: 'child-pugh',
  section: 'general',
  title: t('Тяжкість цирозу печінки (Child-Pugh)', 'Severity of cirrhosis (Child-Pugh)'),
  purpose: t(
    'Показує, наскільки цироз порушив роботу печінки. Клас часто вказують в інструкціях до протипухлинних препаратів',
    'Shows how far cirrhosis has impaired the liver. Drug labels often adjust doses by the class',
  ),
  items: [
    pick('ascites', 'Асцит', 'Ascites', [
      ['1', 'Немає', 'Absent'],
      ['2', 'Невеликий', 'Slight'],
      ['3', 'Помірний або більший', 'Moderate or more'],
    ]),
    measure(
      'bilirubin',
      'Загальний білірубін',
      'Total bilirubin',
      UMOL,
      1,
      (v) => (v < 34.2 ? 1 : v <= 51.3 ? 2 : 3),
      t(
        'Менше 34,2 — 1 бал; 34,2–51,3 — 2 бали; понад 51,3 — 3 бали',
        'Below 34.2: 1 point; 34.2–51.3: 2 points; above 51.3: 3 points',
      ),
    ),
    measure(
      'albumin',
      'Альбумін',
      'Albumin',
      GL,
      1,
      (v) => (v > 35 ? 1 : v >= 28 ? 2 : 3),
      t(
        'Понад 35 — 1 бал; 28–35 — 2 бали; менше 28 — 3 бали',
        'Above 35: 1 point; 28–35: 2 points; below 28: 3 points',
      ),
    ),
    measure(
      'inr',
      'Міжнародне нормалізоване відношення (МНВ)',
      'International normalised ratio (INR)',
      undefined,
      0.1,
      (v) => (v < 1.7 ? 1 : v <= 2.3 ? 2 : 3),
      t(
        'Менше 1,7 — 1 бал; 1,7–2,3 — 2 бали; понад 2,3 — 3 бали',
        'Below 1.7: 1 point; 1.7–2.3: 2 points; above 2.3: 3 points',
      ),
    ),
    pick('encephalopathy', 'Печінкова енцефалопатія', 'Hepatic encephalopathy', [
      ['1', 'Немає', 'None'],
      ['2', 'Ступінь 1–2', 'Grade 1–2'],
      ['3', 'Ступінь 3–4', 'Grade 3–4'],
    ]),
  ],
  groups: [
    group(
      6,
      'Клас A',
      'Class A',
      'green',
      t(
        'Робота печінки компенсована. Виживаність за 1 рік 100%, за 2 роки 85%.',
        'Well-compensated disease. One-year survival 100%, two-year 85%.',
      ),
    ),
    group(
      9,
      'Клас B',
      'Class B',
      'orange',
      t(
        'Робота печінки суттєво порушена. Виживаність за 1 рік 80%, за 2 роки 60%.',
        'Significant functional compromise. One-year survival 80%, two-year 60%.',
      ),
    ),
    group(
      15,
      'Клас C',
      'Class C',
      'red',
      t(
        'Печінка декомпенсована. Виживаність за 1 рік 45%, за 2 роки 35%.',
        'Decompensated disease. One-year survival 45%, two-year 35%.',
      ),
    ),
  ],
  sources: [
    source(
      'UpToDate: Child-Pugh classification of severity of cirrhosis (Graphic 78401, 2026)',
      'https://www.uptodate.com/contents/image?imageKey=GAST%2F78401',
      'Усі межі й бали, класи та виживаність',
      'All cut-offs and points, the classes and survival',
    ),
    source(
      'Pugh RN et al. Transection of the oesophagus for bleeding oesophageal varices. Br J Surg 1973;60:646–9',
      pubmed(4541913),
      'Першоджерело шкали (лише бібліографічний запис)',
      'The original publication (record only)',
    ),
  ],
  caveat: t(
    'Шкалу створено для хворих на цироз. При лейкемії чи лімфомі білірубін, альбумін і зсідання крові можуть змінюватися з інших причин, тому без цирозу клас нічого не означає.',
    'Built for cirrhosis. In leukaemia or lymphoma, bilirubin, albumin and clotting may change for other reasons, so without cirrhosis the class has no meaning.',
  ),
})

const correctedCountIncrement: Score = {
  id: 'cci',
  section: 'general',
  title: t(
    'Чи спрацювала трансфузія тромбоцитів (скоригований приріст)',
    'Did the platelet transfusion work (corrected count increment)',
  ),
  purpose: t(
    'Приріст тромбоцитів з поправкою на розмір тіла й кількість перелитих клітин',
    'The rise in platelets adjusted for body size and the number of platelets given',
  ),
  fields: [
    number('before', 'Тромбоцити до трансфузії', 'Platelets before transfusion', G9),
    number(
      'after',
      'Тромбоцити через 10–60 хвилин після трансфузії',
      'Platelets 10–60 minutes after transfusion',
      G9,
    ),
    number('bsa', 'Площа поверхні тіла', 'Body surface area', t('м²', 'm²'), 0.01),
    number(
      'dose',
      'Скільки тромбоцитів перелито',
      'Platelets transfused',
      t('×10¹¹', '×10¹¹'),
      0.1,
      t('Число вказано на етикетці компонента', 'The number is on the label of the component'),
    ),
  ],
  compute: (values) => {
    const before = num(values, 'before')
    const after = num(values, 'after')
    const bsa = num(values, 'bsa')
    const dose = num(values, 'dose')
    if (before === undefined || after === undefined || !bsa || !dose) return null
    const amount = ((after - before) * bsa) / dose
    return {
      value: { amount, decimals: 1, unit: G9 },
      group:
        amount < 5
          ? { label: t('Недостатній приріст', 'Poor increment'), tone: 'red' }
          : amount <= 10
            ? { label: t('Проміжний приріст', 'Borderline increment'), tone: 'yellow' }
            : { label: t('Добрий приріст', 'Good increment'), tone: 'green' },
      notes:
        amount < 5
          ? [
              t(
                'Один такий результат ще не доводить рефрактерності. Її підозрюють, коли приріст менший за 5 після двох трансфузій поспіль. Тоді шукають антитіла до антигенів HLA, а також гарячку, сепсис, кровотечу, збільшену селезінку й дію ліків.',
                'One such result does not prove refractoriness. Suspect it when the increment is below 5 after two transfusions in a row. Then look for HLA antibodies, and for fever, sepsis, bleeding, a large spleen and drugs.',
              ),
            ]
          : [],
    }
  },
  sources: [
    source(
      'Griffith AJ et al. Educational Case: Platelet refractoriness. Acad Pathol 2022;9:100015',
      pmc(9115717),
      'Повний текст: формула, час забору крові, межі 5 і 10',
      'Full text: the formula, timing of the sample, limits 5 and 10',
    ),
  ],
  caveat: t(
    'Частина центрів вважає недостатнім приріст, менший за 7,5 через 10–60 хвилин.',
    'Some centres call an increment below 7.5 at 10–60 minutes poor.',
  ),
}

const fridericia: Score = {
  id: 'qtc-fridericia',
  section: 'general',
  title: t('Скоригований інтервал QT (Fridericia)', 'Corrected QT interval (Fridericia)'),
  purpose: t(
    'Поправка інтервалу QT на частоту серцевих скорочень: QT, поділений на кубічний корінь з інтервалу RR у секундах',
    'The QT interval adjusted for the heart rate: QT divided by the cube root of the RR interval in seconds',
  ),
  fields: [
    number('qt', 'Інтервал QT', 'QT interval', t('мс', 'ms')),
    number('rate', 'Частота серцевих скорочень', 'Heart rate', t('за хвилину', 'per minute')),
  ],
  compute: (values) => {
    const qt = num(values, 'qt')
    const rate = num(values, 'rate')
    if (!qt || !rate) return null
    return {
      value: { amount: qt / Math.cbrt(60 / rate), decimals: 0, unit: t('мс', 'ms') },
      notes: [
        t(
          'Коли призупиняти ліки, що подовжують QT, дивіться в інструкції до конкретного препарату: межі різні. Завжди перевірте калій і магній.',
          'When to hold a drug that prolongs QT is set by its own label: the limits differ. Always check potassium and magnesium.',
        ),
      ],
    }
  },
  sources: [
    source(
      'Fridericia LS. The duration of systole in an electrocardiogram in normal humans and in patients with heart disease (1920). Ann Noninvasive Electrocardiol 2003;8:343–51',
      pubmed(14516292),
      'Першоджерело (бібліографічний запис)',
      'The original publication (record only)',
    ),
    source(
      'Tamr Agha MK et al. QTc interval on 24-hour holter monitor: To trust or not to trust?. Ann Noninvasive Electrocardiol 2022;27:e12899',
      pmc(8739593),
      'Повний текст: формула з кубічним коренем інтервалу RR',
      'Full text: the formula with the cube root of RR',
    ),
  ],
}

const idealWeight: Score = {
  id: 'ideal-weight',
  section: 'general',
  title: t('Ідеальна і скоригована маса тіла (Devine)', 'Ideal and adjusted body weight (Devine)'),
  purpose: t(
    'Для препаратів, які при ожирінні дозують не за фактичною масою, наприклад для імуноглобуліну чи аміноглікозидів',
    'For drugs not dosed by actual weight in obesity, such as immunoglobulin or aminoglycosides',
  ),
  fields: [SEX, HEIGHT, WEIGHT],
  compute: (values) => {
    const height = num(values, 'heightCm')
    const weight = num(values, 'weightKg')
    if (!height || !weight || (values.sex !== 'male' && values.sex !== 'female')) return null
    if (height < 152.4) {
      return {
        notes: [
          t(
            'Формула Devine починається зі зросту 152,4 см (5 футів); для нижчих людей її не визначено.',
            'The Devine formula starts at 152.4 cm (5 feet); it is not defined for shorter people.',
          ),
        ],
      }
    }
    const ideal = (values.sex === 'male' ? 50 : 45.5) + (2.3 * (height - 152.4)) / 2.54
    const adjusted = ideal + 0.4 * (weight - ideal)
    return {
      value: { amount: ideal, decimals: 1, unit: t('кг', 'kg'), label: t('Ідеальна', 'Ideal') },
      notes:
        weight > ideal
          ? [
              t(
                `Скоригована маса: ${adjusted.toFixed(1).replace('.', ',')} кг (ідеальна маса плюс 0,4 різниці між фактичною та ідеальною).`,
                `Adjusted weight: ${adjusted.toFixed(1)} kg (ideal weight plus 0.4 of the difference between actual and ideal).`,
              ),
            ]
          : [
              t(
                'Фактична маса не перевищує ідеальної, тому коригувати її не треба.',
                'Actual weight does not exceed the ideal, so no adjustment is needed.',
              ),
            ],
    }
  },
  sources: [
    source(
      'Champagne JN et al. The impact of institutional measures on optimal use of intravenous immunoglobulin. Transfusion 2024;64:2286-2295',
      pmc(11637295),
      'Повний текст: 50 кг чоловікам і 45,5 кг жінкам плюс 2,3 кг на кожен дюйм понад 5 футів',
      'Full text: 50 kg for men and 45.5 kg for women plus 2.3 kg per inch over 5 feet',
    ),
  ],
  caveat: t(
    'Дозу хіміотерапії не рахують за ідеальною масою, якщо цього прямо не вимагає протокол.',
    'Chemotherapy is not dosed by ideal weight unless the protocol says so.',
  ),
}

const ganzoni: Score = {
  id: 'ganzoni',
  section: 'general',
  title: t('Загальний дефіцит заліза (Ganzoni)', 'Total iron deficit (Ganzoni)'),
  purpose: t(
    'Скільки заліза потрібно, щоб відновити гемоглобін і запаси, перед внутрішньовенним введенням',
    'How much iron is needed to restore haemoglobin and stores, before intravenous iron',
  ),
  fields: [
    WEIGHT,
    number('haemoglobin', 'Гемоглобін', 'Haemoglobin', GL),
    select('target', 'Цільовий гемоглобін', 'Target haemoglobin', [
      ['150', '150 г/л (так у первинній формулі)', '150 g/L (as in the original formula)'],
      ['130', '130 г/л', '130 g/L'],
    ]),
  ],
  compute: (values) => {
    const weight = num(values, 'weightKg')
    const haemoglobin = num(values, 'haemoglobin')
    const target = Number(values.target)
    if (!weight || haemoglobin === undefined || !target) return null
    const stores = weight >= 35 ? 500 : 15 * weight
    const deficit = Math.max(0, (weight * (target - haemoglobin) * 2.4) / 10)
    return {
      value: { amount: deficit + stores, decimals: 0, unit: t('мг', 'mg') },
      notes: [
        t(
          `З них ${Math.round(stores)} мг — на відновлення запасів. Найбільша разова доза залежить від препарату: дивіться його інструкцію.`,
          `Of these, ${Math.round(stores)} mg is for the stores. The largest single dose depends on the product: see its label.`,
        ),
      ],
    }
  },
  sources: [
    source(
      'Ganzoni AM. Intravenous iron-dextran: therapeutic and experimental possibilities. Schweiz Med Wochenschr 1970;100:301–3',
      pubmed(5413918),
      'Першоджерело (бібліографічний запис)',
      'The original publication (record only)',
    ),
    source(
      'Koch TA et al. Intravenous Iron Therapy in Patients with Iron Deficiency Anemia: Dosing Considerations. Anemia 2015;2015:763576',
      pmc(4518169),
      'Повний текст: коефіцієнт 2,4, запаси 500 мг від 35 кг або 15 мг/кг при меншій масі',
      'Full text: factor 2.4, stores 500 mg from 35 kg or 15 mg/kg below',
    ),
  ],
}

const plasmaVolume: Score = {
  id: 'plasma-volume',
  section: 'general',
  title: t('Об’єм плазми для плазмаферезу (Kaplan)', 'Plasma volume for plasma exchange (Kaplan)'),
  purpose: t(
    'Скільки плазми циркулює у хворого: 0,065 × маса × (1 − гематокрит)',
    'How much plasma the patient has: 0.065 × weight × (1 − haematocrit)',
  ),
  fields: [WEIGHT, number('haematocrit', 'Гематокрит', 'Haematocrit', t('%', '%'))],
  compute: (values) => {
    const weight = num(values, 'weightKg')
    const haematocrit = num(values, 'haematocrit')
    if (!weight || haematocrit === undefined || haematocrit >= 100) return null
    const amount = 0.065 * weight * (1 - haematocrit / 100)
    return {
      value: { amount, decimals: 1, unit: t('л', 'L') },
      notes: [
        t(
          `Півтора об’єму плазми — ${(amount * 1.5).toFixed(1).replace('.', ',')} л. Скільки об’ємів заміняти, залежить від хвороби.`,
          `One and a half plasma volumes: ${(amount * 1.5).toFixed(1)} L. How many volumes to exchange depends on the disease.`,
        ),
      ],
    }
  },
  sources: [
    source(
      'Kaplan AA. A simple and accurate method for prescribing plasma exchange. ASAIO Trans 1990;36:M597–9',
      pubmed(2252761),
      'Резюме: формула',
      'Abstract: the formula',
    ),
  ],
}

export const EVERYDAY_SCORES: Score[] = [
  childPugh,
  correctedCountIncrement,
  fridericia,
  idealWeight,
  ganzoni,
  plasmaVolume,
]
