import {
  group,
  grouped,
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
} from './build'
import type { Score, Text2 } from './types'

const SEPSIS3 = source(
  'Singer M et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA 2016;315:801–10',
  pmc(4968574),
  'Повний текст: таблиця SOFA, три ознаки qSOFA, означення сепсису',
  'Full text: the SOFA table, the three qSOFA signs, the definition of sepsis',
)
const PER_MINUTE = t('за хвилину', 'per minute')
const MMHG = t('мм рт. ст.', 'mmHg')

const qsofa = pointScore({
  id: 'qsofa',
  title: t(
    'Швидка оцінка при підозрі на сепсис (qSOFA)',
    'Quick check for suspected sepsis (qSOFA)',
  ),
  purpose: t(
    'Три ознаки, які видно біля ліжка без аналізів. Допомагає помітити хворого з інфекцією, якому загрожує погіршення',
    'Three bedside signs that need no laboratory. Helps to notice a patient with infection who may get worse',
  ),
  items: [
    measure(
      'respiration',
      'Частота дихання',
      'Respiratory rate',
      PER_MINUTE,
      1,
      (v) => (v >= 22 ? 1 : 0),
      t('22 або більше — 1 бал', '22 or more: 1 point'),
    ),
    measure(
      'systolic',
      'Систолічний артеріальний тиск',
      'Systolic blood pressure',
      MMHG,
      1,
      (v) => (v <= 100 ? 1 : 0),
      t('100 або менше — 1 бал', '100 or less: 1 point'),
    ),
    tick(
      'mental',
      1,
      'Змінена свідомість',
      'Altered mental status',
      t('Менше ніж 15 балів за шкалою коми Глазго', 'Glasgow Coma Scale below 15'),
    ),
  ],
  groups: [
    group(
      1,
      'Менше двох ознак',
      'Fewer than two signs',
      'yellow',
      t(
        'Сепсису це не виключає. Якщо підозра лишається, оцініть органи за повною шкалою SOFA і стежте далі.',
        'This does not rule out sepsis. If you still suspect it, assess the organs with the full SOFA and keep watching.',
      ),
    ),
    group(
      3,
      'Високий ризик',
      'High risk',
      'red',
      t(
        'Дві ознаки або більше. Шукайте порушення роботи органів, почніть чи посильте лікування, подумайте про інтенсивну терапію.',
        'Two signs or more. Look for organ dysfunction, start or step up treatment, consider intensive care.',
      ),
    ),
  ],
  sources: [SEPSIS3],
  caveat: t(
    'При нейтропенії з гарячкою не чекайте балів: антибіотик потрібен одразу.',
    'In febrile neutropenia do not wait for points: antibiotics are needed at once.',
  ),
})

const sofa = pointScore({
  id: 'sofa',
  title: t('Ушкодження органів при сепсисі (SOFA)', 'Organ dysfunction in sepsis (SOFA)'),
  purpose: t(
    'Оцінює шість систем від 0 до 4 балів. Сепсис — це інфекція, через яку сума зросла на 2 бали або більше',
    'Rates six systems from 0 to 4. Sepsis is infection that raises the total by 2 points or more',
  ),
  items: [
    pick(
      'lungs',
      'Дихання: співвідношення PaO₂/FiO₂',
      'Breathing: PaO₂/FiO₂ ratio',
      [
        ['0', '400 або більше', '400 or more'],
        ['1', 'Менше 400', 'Below 400'],
        ['2', 'Менше 300', 'Below 300'],
        ['3', 'Менше 200 на дихальній підтримці', 'Below 200 with respiratory support'],
        ['4', 'Менше 100 на дихальній підтримці', 'Below 100 with respiratory support'],
      ],
      t(
        'Тиск кисню в артеріальній крові (мм рт. ст.), поділений на частку кисню у вдихуваному повітрі. Приклад: 80 : 0,4 = 200',
        'Arterial oxygen pressure (mmHg) divided by the fraction of inspired oxygen. Example: 80 : 0.4 = 200',
      ),
    ),
    pick('platelets', 'Тромбоцити, ×10⁹/л', 'Platelets, ×10⁹/L', [
      ['0', '150 або більше', '150 or more'],
      ['1', 'Менше 150', 'Below 150'],
      ['2', 'Менше 100', 'Below 100'],
      ['3', 'Менше 50', 'Below 50'],
      ['4', 'Менше 20', 'Below 20'],
    ]),
    pick('bilirubin', 'Білірубін, мкмоль/л', 'Bilirubin, µmol/L', [
      ['0', 'Менше 20', 'Below 20'],
      ['1', '20–32', '20–32'],
      ['2', '33–101', '33–101'],
      ['3', '102–204', '102–204'],
      ['4', 'Понад 204', 'Above 204'],
    ]),
    pick(
      'circulation',
      'Кровообіг',
      'Circulation',
      [
        [
          '0',
          'Середній артеріальний тиск 70 мм рт. ст. або більше',
          'Mean arterial pressure 70 mmHg or more',
        ],
        [
          '1',
          'Середній артеріальний тиск менше 70 мм рт. ст.',
          'Mean arterial pressure below 70 mmHg',
        ],
        [
          '2',
          'Дофамін менше 5 або добутамін у будь-якій дозі',
          'Dopamine below 5, or dobutamine at any dose',
        ],
        [
          '3',
          'Дофамін 5,1–15 або адреналін чи норадреналін до 0,1',
          'Dopamine 5.1–15, or adrenaline or noradrenaline up to 0.1',
        ],
        [
          '4',
          'Дофамін понад 15 або адреналін чи норадреналін понад 0,1',
          'Dopamine above 15, or adrenaline or noradrenaline above 0.1',
        ],
      ],
      t(
        'Дози в мкг/кг за хвилину, якщо їх вводять щонайменше годину',
        'Doses in µg/kg per minute, given for at least one hour',
      ),
    ),
    pick('coma', 'Свідомість: шкала коми Глазго', 'Consciousness: Glasgow Coma Scale', [
      ['0', '15', '15'],
      ['1', '13–14', '13–14'],
      ['2', '10–12', '10–12'],
      ['3', '6–9', '6–9'],
      ['4', 'Менше 6', 'Below 6'],
    ]),
    pick('kidneys', 'Нирки: креатинін або добова сеча', 'Kidneys: creatinine or daily urine', [
      ['0', 'Креатинін менше 110 мкмоль/л', 'Creatinine below 110 µmol/L'],
      ['1', 'Креатинін 110–170 мкмоль/л', 'Creatinine 110–170 µmol/L'],
      ['2', 'Креатинін 171–299 мкмоль/л', 'Creatinine 171–299 µmol/L'],
      [
        '3',
        'Креатинін 300–440 мкмоль/л або сечі менше 500 мл',
        'Creatinine 300–440 µmol/L or urine below 500 mL',
      ],
      [
        '4',
        'Креатинін понад 440 мкмоль/л або сечі менше 200 мл',
        'Creatinine above 440 µmol/L or urine below 200 mL',
      ],
    ]),
  ],
  groups: [
    group(1, 'Менше 2 балів', 'Below 2 points', 'green'),
    group(
      24,
      '2 бали або більше',
      '2 points or more',
      'red',
      t(
        'Якщо до цієї інфекції органи працювали нормально, це сепсис. Лікарняна смертність при ньому перевищує 10%.',
        'If the organs worked normally before this infection, this is sepsis. In-hospital mortality exceeds 10%.',
      ),
    ),
  ],
  sources: [SEPSIS3],
  caveat: t(
    'Рахуйте приріст від звичайного стану хворого. При лейкемії чи після хіміотерапії низькі тромбоцити дають бали й без сепсису. У 2025 році опубліковано оновлену SOFA-2 з іншими межами; тут наведено шкалу, на якій побудовано означення Sepsis-3.',
    'Count the rise from the patient’s usual state. In leukaemia or after chemotherapy low platelets score without sepsis. An updated SOFA-2 with other limits was published in 2025; this is the version the Sepsis-3 definition rests on.',
  ),
})

const news2Notes = (
  points: number,
  single: boolean,
): { outcome: ReturnType<typeof grouped>; note?: Text2 } => ({
  outcome: grouped(points, [
    group(
      4,
      'Низький ризик',
      'Low risk',
      'green',
      t('Продовжуйте спостереження в палаті.', 'Continue observation on the ward.'),
    ),
    group(
      6,
      'Середній ризик',
      'Medium risk',
      'orange',
      t(
        'Потрібен терміновий огляд лікаря, який вміє лікувати гостре погіршення.',
        'Needs urgent review by a clinician skilled in acute illness.',
      ),
    ),
    group(
      20,
      'Високий ризик',
      'High risk',
      'red',
      t(
        'Потрібна негайна оцінка командою з досвідом інтенсивної терапії.',
        'Needs emergency assessment by a team with critical care skills.',
      ),
    ),
  ]),
  ...(single && points < 5
    ? {
        note: t(
          'Один показник дав одразу 3 бали. Навіть при невеликій сумі це привід для термінового огляду лікаря.',
          'One measurement alone scored 3. Even with a low total this calls for urgent review by a doctor.',
        ),
      }
    : {}),
})

const news2: Score = {
  id: 'news2',
  section: 'risk',
  title: t('Раннє виявлення погіршення (NEWS2)', 'Early warning of deterioration (NEWS2)'),
  purpose: t(
    'Перетворює звичайні вимірювання біля ліжка на бали, щоб вчасно помітити погіршення',
    'Turns routine bedside measurements into points, to notice deterioration in time',
  ),
  fields: [
    number('respiration', 'Частота дихання', 'Respiratory rate', PER_MINUTE),
    number('saturation', 'Насичення крові киснем', 'Oxygen saturation', t('%', '%')),
    select('scale', 'Яке насичення для хворого цільове', 'Which saturation is the target', [
      ['1', '96% або більше (більшість хворих)', '96% or more (most patients)'],
      [
        '2',
        '88–92% (дихальна недостатність із затримкою вуглекислого газу)',
        '88–92% (respiratory failure with carbon dioxide retention)',
      ],
    ]),
    select('oxygen', 'Чим дихає хворий', 'What the patient breathes', [
      ['0', 'Повітрям (0)', 'Air (0)'],
      ['2', 'Отримує кисень (+2)', 'On oxygen (+2)'],
    ]),
    number('systolic', 'Систолічний артеріальний тиск', 'Systolic blood pressure', MMHG),
    number('pulse', 'Пульс', 'Pulse', PER_MINUTE),
    number('temperature', 'Температура', 'Temperature', t('°C', '°C'), 0.1),
    {
      kind: 'check',
      key: 'notAlert',
      label: t('Свідомість змінена (+3)', 'Not fully alert (+3)'),
      hint: t(
        'Нова сплутаність, реагує лише на голос чи біль або не реагує',
        'New confusion, responds only to voice or pain, or unresponsive',
      ),
    },
  ],
  compute: (values) => {
    const rr = num(values, 'respiration')
    const spo2 = num(values, 'saturation')
    const sbp = num(values, 'systolic')
    const pulse = num(values, 'pulse')
    const temp = num(values, 'temperature')
    if (
      rr === undefined ||
      spo2 === undefined ||
      sbp === undefined ||
      pulse === undefined ||
      temp === undefined ||
      !values.scale ||
      !values.oxygen
    )
      return null
    const oxygen = values.oxygen === '2'
    const saturation =
      values.scale === '1'
        ? spo2 <= 91
          ? 3
          : spo2 <= 93
            ? 2
            : spo2 <= 95
              ? 1
              : 0
        : spo2 <= 83
          ? 3
          : spo2 <= 85
            ? 2
            : spo2 <= 87
              ? 1
              : spo2 <= 92 || !oxygen
                ? 0
                : spo2 <= 94
                  ? 1
                  : spo2 <= 96
                    ? 2
                    : 3
    const parts = [
      rr <= 8 ? 3 : rr <= 11 ? 1 : rr <= 20 ? 0 : rr <= 24 ? 2 : 3,
      saturation,
      oxygen ? 2 : 0,
      sbp <= 90 ? 3 : sbp <= 100 ? 2 : sbp <= 110 ? 1 : sbp <= 219 ? 0 : 3,
      pulse <= 40 ? 3 : pulse <= 50 ? 1 : pulse <= 90 ? 0 : pulse <= 110 ? 1 : pulse <= 130 ? 2 : 3,
      temp <= 35 ? 3 : temp <= 36 ? 1 : temp <= 38 ? 0 : temp <= 39 ? 1 : 2,
      on(values, 'notAlert') ? 3 : 0,
    ]
    const { outcome, note } = news2Notes(
      parts.reduce((sum, part) => sum + part, 0),
      parts.includes(3),
    )
    return note ? { ...outcome, notes: [...outcome.notes, note] } : outcome
  },
  sources: [
    source(
      'Verma A et al. National Early Warning Score 2 is superior to quick Sequential Organ Failure Assessment in predicting mortality in sepsis patients presenting to the emergency department in India: A prospective observational study. Int J Crit Illn Inj Sci 2023;13:26-31',
      pmc(10167809),
      'Повний текст: усі межі, дві шкали насичення, групи 0–4, 5–6, від 7',
      'Full text: all limits, both saturation scales, groups 0–4, 5–6, 7 and above',
    ),
  ],
  caveat: t(
    'Для дорослих від 16 років; не для вагітних. Шкала не замінює правила: гарячка при нейтропенії — невідкладний стан за будь-якої суми.',
    'For adults from 16 years; not in pregnancy. It does not replace the rule that fever in neutropenia is an emergency at any total.',
  ),
}

const cisne = pointScore({
  id: 'cisne',
  title: t(
    'Прихований ризик при фебрильній нейтропенії (CISNE)',
    'Hidden risk in febrile neutropenia (CISNE)',
  ),
  purpose: t(
    'Для хворих із солідною пухлиною, які на вигляд стабільні: чи не загрожують їм тяжкі ускладнення',
    'For patients with a solid tumour who look stable: are serious complications likely',
  ),
  items: [
    tick('ecog', 2, 'Загальний стан за ECOG 2 або гірше', 'ECOG performance status 2 or worse'),
    tick('glucose', 2, 'Стресова гіперглікемія', 'Stress-induced hyperglycaemia'),
    tick(
      'copd',
      1,
      'Хронічне обструктивне захворювання легень',
      'Chronic obstructive pulmonary disease',
    ),
    tick('cardiac', 1, 'Хронічна серцево-судинна хвороба', 'Chronic cardiovascular disease'),
    tick('mucositis', 1, 'Мукозит 2 ступеня або тяжчий', 'Mucositis grade 2 or worse'),
    tick('monocytes', 1, 'Моноцити менше 0,2×10⁹/л', 'Monocytes below 0.2×10⁹/L'),
  ],
  groups: [
    group(0, 'Низький', 'Low', 'green'),
    group(2, 'Проміжний', 'Intermediate', 'yellow'),
    group(
      8,
      'Високий',
      'High',
      'red',
      t(
        'Від 3 балів тяжкі ускладнення ймовірні: лікуйте в стаціонарі, навіть якщо хворий почувається добре.',
        'From 3 points serious complications are likely: treat in hospital even if the patient feels well.',
      ),
    ),
  ],
  sources: [
    source(
      'Carmona-Bayonas A et al. Prediction of serious complications in patients with seemingly stable febrile neutropenia: validation of CISNE. J Clin Oncol 2015;33:465–71',
      pubmed(25559804),
      'Першоджерело; бали звірено за відкритою статтею нижче',
      'The original; points checked in the open article below',
    ),
    source(
      'Moon H et al. Validation of the Clinical Index of Stable Febrile Neutropenia (CISNE) model in febrile neutropenia patients visiting the emergency department. Can it guide emergency physicians to a reasonable decision on outpatient vs. inpatient treatment?. PLoS One 2018;13:e0210019',
      pmc(6312365),
      'Повний текст: шість ознак, бали, групи 0, 1–2, від 3',
      'Full text: six items, points, groups 0, 1–2, 3 and above',
    ),
  ],
  caveat: t(
    'Не для хворих на гостру лейкемію, після трансплантації чи з явно тяжким станом: їм потрібен стаціонар без підрахунку. Прочитані джерела не наводять точної межі глюкози для стресової гіперглікемії.',
    'Not for acute leukaemia, after transplantation, or in a clearly ill patient: they need hospital care without scoring. The sources read do not give an exact glucose limit for stress hyperglycaemia.',
  ),
})

const g8 = pointScore({
  id: 'g8',
  title: t(
    'Чи потрібна повна геріатрична оцінка (G8)',
    'Is a full geriatric assessment needed (G8)',
  ),
  purpose: t(
    'Вісім коротких запитань літньому хворому перед протипухлинним лікуванням',
    'Eight short questions for an older patient before cancer treatment',
  ),
  items: [
    pick(
      'intake',
      'Чи став хворий менше їсти за останні 3 місяці',
      'Has food intake fallen over the past 3 months',
      [
        ['0', 'Значно менше', 'Severe decrease'],
        ['1', 'Помірно менше', 'Moderate decrease'],
        ['2', 'Ні, їсть як звичайно', 'No decrease'],
      ],
    ),
    pick('weightLoss', 'Чи схуд за останні 3 місяці', 'Weight loss over the past 3 months', [
      ['0', 'Більше ніж на 3 кг', 'More than 3 kg'],
      ['1', 'Не знає', 'Does not know'],
      ['2', 'На 1–3 кг', '1–3 kg'],
      ['3', 'Не схуд', 'No weight loss'],
    ]),
    pick('mobility', 'Рухливість', 'Mobility', [
      ['0', 'Прикутий до ліжка чи крісла', 'Bed or chair bound'],
      ['1', 'Встає, але не виходить з дому', 'Gets up but does not go out'],
      ['2', 'Виходить з дому', 'Goes out'],
    ]),
    pick('mind', 'Нервово-психічні порушення', 'Neuropsychological problems', [
      ['0', 'Тяжка деменція або депресія', 'Severe dementia or depression'],
      ['1', 'Легка деменція або депресія', 'Mild dementia or depression'],
      ['2', 'Немає', 'None'],
    ]),
    measure(
      'bmi',
      'Індекс маси тіла',
      'Body mass index',
      t('кг/м²', 'kg/m²'),
      0.1,
      (v) => (v < 19 ? 0 : v < 21 ? 1 : v < 23 ? 2 : 3),
      t(
        'Менше 19 — 0; 19–20,9 — 1; 21–22,9 — 2; від 23 — 3 бали',
        'Below 19: 0; 19–20.9: 1; 21–22.9: 2; from 23: 3 points',
      ),
    ),
    pick('drugs', 'Скільки ліків приймає щодня за рецептом', 'Prescription drugs taken each day', [
      ['0', 'Більше трьох', 'More than three'],
      ['1', 'Три або менше', 'Three or fewer'],
    ]),
    pick(
      'peers',
      'Як хворий оцінює своє здоров’я порівняно з ровесниками',
      'How the patient rates own health against peers',
      [
        ['0', 'Гірше', 'Not as good'],
        ['0.5', 'Не знає', 'Does not know'],
        ['1', 'Таке саме', 'As good'],
        ['2', 'Краще', 'Better'],
      ],
    ),
    pick('age', 'Вік', 'Age', [
      ['0', 'Понад 85 років', 'Over 85'],
      ['1', '80–85 років', '80–85'],
      ['2', 'Менше 80 років', 'Under 80'],
    ]),
  ],
  decimals: 1,
  groups: [
    group(
      14,
      'Потрібна повна геріатрична оцінка',
      'Full geriatric assessment needed',
      'orange',
      t(
        '14 балів або менше. Тест знаходить 85% хворих із порушеннями, але часто спрацьовує й у міцних людей (специфічність 65%), тому сам не є причиною відмовити в лікуванні.',
        '14 points or fewer. The test finds 85% of patients with impairments but is often positive in fit people (specificity 65%), so it is no reason by itself to withhold treatment.',
      ),
    ),
    group(17, 'Прихованої крихкості не видно', 'No sign of hidden frailty', 'green'),
  ],
  sources: [
    source(
      'Bellera CA et al. Screening older cancer patients: first evaluation of the G-8 geriatric screening tool. Ann Oncol 2012;23:2166–72',
      pubmed(22250183),
      'Резюме: вісім запитань, межа 14, чутливість 85% і специфічність 65%',
      'Abstract: eight items, cut-off 14, sensitivity 85% and specificity 65%',
    ),
    source(
      'Bouzan J et al. Item analysis of G8 screening in uro-oncologic geriatric patients. Int Urol Nephrol 2023;55:1441-1446',
      pmc(10185629),
      'Повний текст: зміст пунктів і бали за вік, ліки та самооцінку',
      'Full text: the items and the points for age, drugs and self-rating',
    ),
  ],
})

export const CRITICAL_SCORES: Score[] = [qsofa, sofa, news2, cisne, g8]
