import {
  G9,
  GL,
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
import type { Score } from './types'

/* Clots, bleeding and the conditions behind a sudden fall in platelets; HLH; aplastic anaemia. */

const wellsDvt = pointScore({
  id: 'wells-dvt',
  title: t(
    'Ймовірність тромбозу глибоких вен (Wells)',
    'Probability of deep vein thrombosis (Wells)',
  ),
  purpose: t(
    'Допомагає вирішити, з чого почати: з аналізу на D-димер чи одразу з ультразвукового дослідження вен',
    'Helps to decide where to start: with a D-dimer test or directly with a vein ultrasound',
  ),
  items: [
    tick(
      'cancer',
      1,
      'Активне злоякісне захворювання',
      'Active cancer',
      t(
        'Лікування триває, було в останні 6 місяців або паліативне',
        'Treatment ongoing, within the past 6 months, or palliative',
      ),
    ),
    tick(
      'paralysis',
      1,
      'Параліч, слабкість або нещодавня гіпсова пов’язка на нозі',
      'Paralysis, weakness or recent plaster cast of the leg',
    ),
    tick(
      'bed',
      1,
      'Понад 3 дні в ліжку або велика операція за останні 12 тижнів',
      'In bed for more than 3 days, or major surgery within 12 weeks',
    ),
    tick('tenderness', 1, 'Болючість уздовж глибоких вен', 'Tenderness along the deep veins'),
    tick('wholeLeg', 1, 'Набрякла вся нога', 'Entire leg swollen'),
    tick(
      'calf',
      1,
      'Гомілка товща за здорову більше ніж на 3 см',
      'Calf more than 3 cm larger than the other',
      t(
        'Міряйте на 10 см нижче горбистості великогомілкової кістки',
        'Measure 10 cm below the tibial tuberosity',
      ),
    ),
    tick(
      'pitting',
      1,
      'Набряк з ямкою від натискання лише на хворій нозі',
      'Pitting oedema only in the symptomatic leg',
    ),
    tick(
      'collateral',
      1,
      'Розширені поверхневі вени, які не є варикозними',
      'Collateral superficial veins that are not varicose',
    ),
    tick('previous', 1, 'Тромбоз глибоких вен у минулому', 'Previous deep vein thrombosis'),
    tick(
      'alternative',
      -2,
      'Інший діагноз щонайменше так само ймовірний',
      'Another diagnosis is at least as likely',
    ),
  ],
  groups: [
    group(
      1,
      'Тромбоз малоймовірний',
      'Thrombosis unlikely',
      'green',
      t(
        'Почніть з D-димеру: якщо він у нормі, тромбоз можна виключити. При злоякісній хворобі D-димер часто підвищений і без тромбу.',
        'Start with D-dimer: a normal result can rule out thrombosis. In cancer D-dimer is often raised without a clot.',
      ),
    ),
    group(
      9,
      'Тромбоз імовірний',
      'Thrombosis likely',
      'red',
      t('Зробіть ультразвукове дослідження вен.', 'Do a vein ultrasound.'),
    ),
  ],
  sources: [
    source(
      'Wells PS et al. Evaluation of D-dimer in the diagnosis of suspected deep-vein thrombosis. N Engl J Med 2003;349:1227–35',
      pubmed(14507948),
      'Резюме: поділ на «імовірний» і «малоймовірний» та місце D-димеру',
      'Abstract: the likely/unlikely split and the place of D-dimer',
    ),
    source(
      'Al-Khafaji RA et al. Deep Venous Thrombosis in a Patient with a Moderate Pretest Probability and a Negative D-Dimer Test: A Review of the Diagnostic Algorithms. J Blood Med 2020;11:173-184',
      pmc(7266946),
      'Повний текст: усі ознаки, бали й межа 2',
      'Full text: every item, the points and the cut-off of 2',
    ),
  ],
})

const wellsPe = pointScore({
  id: 'wells-pe',
  title: t(
    'Ймовірність тромбоемболії легеневої артерії (Wells)',
    'Probability of pulmonary embolism (Wells)',
  ),
  purpose: t(
    'Допомагає вирішити, чи досить аналізу на D-димер, чи потрібна комп’ютерна томографія з контрастуванням легеневих артерій',
    'Helps to decide whether a D-dimer test is enough or CT pulmonary angiography is needed',
  ),
  items: [
    tick(
      'signs',
      3,
      'Ознаки тромбозу глибоких вен',
      'Clinical signs of deep vein thrombosis',
      t(
        'Щонайменше набряк ноги й болючість уздовж глибоких вен',
        'At least leg swelling and tenderness along the deep veins',
      ),
    ),
    tick(
      'likely',
      3,
      'Інший діагноз менш імовірний, ніж тромбоемболія',
      'Another diagnosis is less likely than embolism',
    ),
    tick('pulse', 1.5, 'Пульс понад 100 за хвилину', 'Heart rate above 100 per minute'),
    tick(
      'immobile',
      1.5,
      'Нерухомість або операція за останні 4 тижні',
      'Immobilisation or surgery in the past 4 weeks',
    ),
    tick(
      'previous',
      1.5,
      'Тромбоз глибоких вен або тромбоемболія в минулому',
      'Previous deep vein thrombosis or embolism',
    ),
    tick('haemoptysis', 1, 'Кровохаркання', 'Haemoptysis'),
    tick('cancer', 1, 'Злоякісне захворювання', 'Malignancy'),
  ],
  decimals: 1,
  groups: [
    group(
      4,
      'Тромбоемболія малоймовірна',
      'Embolism unlikely',
      'green',
      t(
        'До 4 балів: якщо D-димер у нормі, тромбоемболію можна виключити. У поділі на три групи менше 2 балів — низька ймовірність, 2–6 — помірна.',
        'Up to 4 points: a normal D-dimer can rule out embolism. In the three-group version below 2 is low and 2–6 moderate.',
      ),
    ),
    group(
      12.5,
      'Тромбоемболія ймовірна',
      'Embolism likely',
      'red',
      t(
        'Понад 4 бали: потрібна візуалізація легеневих артерій, D-димеру не досить. У поділі на три групи понад 6 балів — висока ймовірність.',
        'Above 4 points: image the pulmonary arteries, D-dimer is not enough. In the three-group version above 6 is high.',
      ),
    ),
  ],
  sources: [
    source(
      'Wells PS et al. Derivation of a simple clinical model to categorize patients probability of pulmonary embolism. Thromb Haemost 2000;83:416–20',
      pubmed(10744147),
      'Резюме: сім ознак, бали й межі',
      'Abstract: seven items, points and cut-offs',
    ),
  ],
  caveat: t(
    'Не для хворого з низьким тиском чи шоком: йому потрібна негайна допомога, а не підрахунок балів.',
    'Not for a patient with low blood pressure or shock, who needs immediate care rather than scoring.',
  ),
})

const fourTs = pointScore({
  id: '4ts',
  title: t(
    'Ймовірність гепариніндукованої тромбоцитопенії (4Ts)',
    'Probability of heparin-induced thrombocytopenia (4Ts)',
  ),
  purpose: t(
    'Чи могло зниження тромбоцитів бути спричинене гепарином. Оцінюють до аналізу на антитіла',
    'Could heparin have caused the fall in platelets. Assessed before testing for antibodies',
  ),
  items: [
    pick('fall', 'Наскільки знизилися тромбоцити', 'How far the platelets fell', [
      [
        '2',
        'Більше ніж на 50%, найнижче значення 20×10⁹/л або вище',
        'By more than 50%, lowest value 20×10⁹/L or above',
      ],
      [
        '1',
        'На 30–50% або найнижче значення 10–19×10⁹/л',
        'By 30–50%, or lowest value 10–19×10⁹/L',
      ],
      [
        '0',
        'Менше ніж на 30% або найнижче значення менше 10×10⁹/л',
        'By less than 30%, or lowest value below 10×10⁹/L',
      ],
    ]),
    pick('timing', 'Коли почалося зниження', 'When the fall began', [
      [
        '2',
        'Точно на 5–10-й день гепарину; або в перший день, якщо гепарин уже вводили за останні 30 днів',
        'Clearly on day 5–10 of heparin; or within 1 day if heparin was given in the past 30 days',
      ],
      [
        '1',
        'Схоже на 5–10-й день, але бракує аналізів; після 10-го дня; або в перший день, якщо гепарин був 30–100 днів тому',
        'Probably day 5–10 but counts are missing; after day 10; or within 1 day with heparin 30–100 days ago',
      ],
      ['0', 'До 4-го дня, а раніше гепарину не було', 'By day 4 without recent heparin'],
    ]),
    pick('thrombosis', 'Тромбоз чи інші наслідки', 'Thrombosis or other effects', [
      [
        '2',
        'Новий тромбоз, некроз шкіри в місці ін’єкцій або гостра загальна реакція на введення',
        'New thrombosis, skin necrosis at injection sites, or acute systemic reaction',
      ],
      [
        '1',
        'Тромбоз прогресує, повторився або лише підозрюється; запалення шкіри без некрозу',
        'Progressive, recurrent or suspected thrombosis; skin lesions without necrosis',
      ],
      ['0', 'Немає', 'None'],
    ]),
    pick('other', 'Інша причина зниження тромбоцитів', 'Another cause of the low platelets', [
      ['2', 'Не видно', 'None apparent'],
      ['1', 'Можлива', 'Possible'],
      ['0', 'Очевидна (наприклад, недавня хіміотерапія)', 'Definite (such as recent chemotherapy)'],
    ]),
  ],
  groups: [
    group(
      3,
      'Низька ймовірність',
      'Low probability',
      'green',
      t(
        'Хворобу підтверджують менше ніж в 1% таких хворих. Шукайте іншу причину.',
        'Confirmed in fewer than 1% of such patients. Look for another cause.',
      ),
    ),
    group(
      5,
      'Проміжна ймовірність',
      'Intermediate probability',
      'orange',
      t(
        'Підтверджують приблизно в 10%. Скасуйте гепарин, призначте інший антикоагулянт і зробіть аналіз на антитіла.',
        'Confirmed in about 10%. Stop heparin, give another anticoagulant and test for antibodies.',
      ),
    ),
    group(
      8,
      'Висока ймовірність',
      'High probability',
      'red',
      t(
        'Підтверджують приблизно в половини. Скасуйте весь гепарин, також і для промивання катетера, та одразу призначте інший антикоагулянт, не чекаючи аналізу.',
        'Confirmed in about half. Stop all heparin, including line flushes, and give another anticoagulant at once without waiting for the test.',
      ),
    ),
  ],
  sources: [
    source(
      'Lo GK et al. Evaluation of pretest clinical score (4 T’s) for the diagnosis of heparin-induced thrombocytopenia. J Thromb Haemost 2006;4:759–65',
      pubmed(16634744),
      'Першоджерело (резюме)',
      'The original publication (abstract)',
    ),
    source(
      'UpToDate: Clinical presentation and diagnosis of heparin-induced thrombocytopenia (2026)',
      'https://www.uptodate.com/contents/clinical-presentation-and-diagnosis-of-heparin-induced-thrombocytopenia',
      'Усі пункти, бали та ймовірність у групах',
      'All items, points and the probability in the groups',
    ),
  ],
  caveat: t(
    'Після хіміотерапії шкала ненадійна: тромбоцити знижуються і без гепарину. Якщо даних бракує, рахуйте на користь вищого бала.',
    'Unreliable after chemotherapy, when platelets fall without heparin. If data are missing, lean to the higher points.',
  ),
})

const isthDic = pointScore({
  id: 'isth-dic',
  title: t(
    'Дисеміноване внутрішньосудинне зсідання крові (ISTH 2025)',
    'Disseminated intravascular coagulation (ISTH 2025)',
  ),
  purpose: t(
    'Для хворого зі станом, що може його спричинити: сепсис, гостра промієлоцитарна лейкемія, поширена пухлина, травма',
    'For a patient with a condition that can cause it: sepsis, acute promyelocytic leukaemia, advanced cancer, trauma',
  ),
  items: [
    measure(
      'platelets',
      'Тромбоцити',
      'Platelets',
      G9,
      1,
      (v) => (v < 50 ? 2 : v < 100 ? 1 : 0),
      t('Менше 50 — 2 бали; від 50 до 100 — 1 бал', 'Below 50: 2 points; 50 to below 100: 1 point'),
    ),
    measure(
      'dimer',
      'D-димер: у скільки разів вищий за верхню межу норми',
      'D-dimer: times the upper limit of normal',
      t('разів', 'times'),
      0.1,
      (v) => (v > 7 ? 3 : v > 3 ? 2 : 0),
      t(
        'Понад 3 рази — 2 бали; понад 7 разів — 3 бали',
        'More than 3 times: 2 points; more than 7 times: 3 points',
      ),
    ),
    measure(
      'prothrombin',
      'Протромбіновий час: на скільки секунд довший за контроль',
      'Prothrombin time: seconds longer than control',
      t('с', 's'),
      0.1,
      (v) => (v >= 6 ? 2 : v >= 3 ? 1 : 0),
      t(
        'Від 3 до 6 секунд — 1 бал; 6 секунд або більше — 2 бали',
        '3 to below 6 seconds: 1 point; 6 seconds or more: 2 points',
      ),
    ),
    measure(
      'fibrinogen',
      'Фібриноген',
      'Fibrinogen',
      GL,
      0.1,
      (v) => (v < 1 ? 1 : 0),
      t('Менше 1 г/л — 1 бал', 'Below 1 g/L: 1 point'),
    ),
  ],
  groups: [
    group(
      4,
      'Критерії не виконано',
      'Criteria not met',
      'yellow',
      t(
        'Менше 5 балів. Стан швидко змінюється, тому повторіть аналізи, якщо підозра лишається.',
        'Below 5 points. The state changes quickly, so repeat the tests if you still suspect it.',
      ),
    ),
    group(
      8,
      'Явне внутрішньосудинне зсідання',
      'Overt intravascular coagulation',
      'red',
      t(
        '5 балів або більше. Лікуйте причину, підтримуйте тромбоцити й фібриноген при кровотечі чи високому її ризику.',
        '5 points or more. Treat the cause; support platelets and fibrinogen if there is bleeding or a high risk of it.',
      ),
    ),
  ],
  sources: [
    source(
      'Iba T et al. Updated definition and scoring of disseminated intravascular coagulation in 2025: communication from the ISTH. J Thromb Haemost 2025;23:2356–62',
      pubmed(40216223),
      'Межі, бали й сума 5',
      'Cut-offs, points and the total of 5',
    ),
  ],
  caveat: t(
    'При лейкемії шкала менш надійна: тромбоцити низькі через саму хворобу. При підозрі на гостру промієлоцитарну лейкемію починайте лікування, не чекаючи балів.',
    'Less reliable in leukaemia, where the disease itself lowers platelets. If acute promyelocytic leukaemia is suspected, start treatment without waiting for the score.',
  ),
})

const plasmic = pointScore({
  id: 'plasmic',
  title: t(
    'Ймовірність тромботичної тромбоцитопенічної пурпури (PLASMIC)',
    'Probability of thrombotic thrombocytopenic purpura (PLASMIC)',
  ),
  purpose: t(
    'Для хворого з низькими тромбоцитами й фрагментами еритроцитів у мазку: чи ймовірний тяжкий дефіцит ферменту ADAMTS13',
    'For low platelets with red cell fragments on the smear: is severe ADAMTS13 deficiency likely',
  ),
  items: [
    tick('platelets', 1, 'Тромбоцити менше 30×10⁹/л', 'Platelets below 30×10⁹/L'),
    tick(
      'haemolysis',
      1,
      'Є гемоліз',
      'Haemolysis present',
      t(
        'Досить одного: ретикулоцити понад 2,5%, гаптоглобін не визначається або непрямий білірубін понад 34,2 мкмоль/л',
        'Any one: reticulocytes above 2.5%, undetectable haptoglobin, or indirect bilirubin above 34.2 µmol/L',
      ),
    ),
    tick('noCancer', 1, 'Немає активного злоякісного захворювання', 'No active cancer'),
    tick(
      'noTransplant',
      1,
      'Не було трансплантації органа чи стовбурових клітин',
      'No organ or stem cell transplant',
    ),
    tick('mcv', 1, 'Середній об’єм еритроцита менше 90 фл', 'Mean corpuscular volume below 90 fL'),
    tick(
      'inr',
      1,
      'Міжнародне нормалізоване відношення менше 1,5',
      'International normalised ratio below 1.5',
    ),
    tick('creatinine', 1, 'Креатинін менше 177 мкмоль/л', 'Creatinine below 177 µmol/L'),
  ],
  groups: [
    group(
      4,
      'Низька ймовірність',
      'Low probability',
      'green',
      t(
        'Шукайте іншу причину: внутрішньосудинне зсідання, ліки, дефіцит вітаміну B12, злоякісну гіпертензію.',
        'Look for another cause: intravascular coagulation, drugs, vitamin B12 deficiency, malignant hypertension.',
      ),
    ),
    group(
      5,
      'Проміжна ймовірність',
      'Intermediate probability',
      'orange',
      t(
        'Візьміть кров на ADAMTS13 до переливання плазми. Рішення про плазмаферез ухвалюйте за станом хворого.',
        'Take blood for ADAMTS13 before giving plasma. Decide on plasma exchange by the clinical state.',
      ),
    ),
    group(
      7,
      'Висока ймовірність',
      'High probability',
      'red',
      t(
        'Візьміть кров на ADAMTS13 і починайте плазмаферез, не чекаючи відповіді.',
        'Take blood for ADAMTS13 and start plasma exchange without waiting for the result.',
      ),
    ),
  ],
  sources: [
    source(
      'Bendapudi PK et al. Derivation and external validation of the PLASMIC score. Lancet Haematol 2017;4:e157–e164',
      pubmed(28259520),
      'Резюме: сім ознак і групи',
      'Abstract: seven items and the groups',
    ),
    source(
      'Pramanik D et al. Successful Treatment of Refractory Thrombotic Thrombocytopenic Purpura (TTP) With Caplacizumab: A Case Report. Cureus 2023;15:e42423',
      pmc(10448709),
      'Повний текст: точні межі кожної ознаки',
      'Full text: the exact limits of each item',
    ),
  ],
  caveat: t(
    'Позначайте й ті пункти, що стверджують відсутність: вони теж дають бали.',
    'Tick the items that state an absence too: they also bring points.',
  ),
})

const hscore = pointScore({
  id: 'hscore',
  title: t(
    'Ймовірність гемофагоцитарного синдрому (HScore)',
    'Probability of haemophagocytic syndrome (HScore)',
  ),
  purpose: t(
    'Для дорослого з гарячкою, зниженням клітин крові й дуже високим феритином',
    'For an adult with fever, falling blood counts and very high ferritin',
  ),
  items: [
    tick(
      'immune',
      18,
      'Відомий імунодефіцит',
      'Known immunosuppression',
      t(
        'Вірус імунодефіциту людини або тривалий прийом глюкокортикоїдів, циклоспорину чи азатіоприну',
        'Human immunodeficiency virus, or long-term glucocorticoids, ciclosporin or azathioprine',
      ),
    ),
    measure(
      'temperature',
      'Найвища температура',
      'Highest temperature',
      t('°C', '°C'),
      0.1,
      (v) => (v < 38.4 ? 0 : v <= 39.4 ? 33 : 49),
      t('38,4–39,4 — 33 бали; вище 39,4 — 49 балів', '38.4–39.4: 33 points; above 39.4: 49 points'),
    ),
    pick('organs', 'Збільшення печінки й селезінки', 'Enlarged liver and spleen', [
      ['0', 'Немає', 'Neither'],
      ['23', 'Печінка або селезінка', 'Liver or spleen'],
      ['38', 'Печінка й селезінка', 'Both'],
    ]),
    pick(
      'lineages',
      'Скільки ростків крові знижено',
      'How many blood cell lines are low',
      [
        ['0', 'Жодного або один', 'None or one'],
        ['24', 'Два', 'Two'],
        ['34', 'Три', 'Three'],
      ],
      t(
        'Гемоглобін 92 г/л або менше, лейкоцити 5×10⁹/л або менше, тромбоцити 110×10⁹/л або менше',
        'Haemoglobin 92 g/L or less, white cells 5×10⁹/L or less, platelets 110×10⁹/L or less',
      ),
    ),
    measure(
      'ferritin',
      'Феритин',
      'Ferritin',
      t('мкг/л', 'µg/L'),
      1,
      (v) => (v < 2000 ? 0 : v <= 6000 ? 35 : 50),
      t(
        '2000–6000 — 35 балів; понад 6000 — 50 балів',
        '2000–6000: 35 points; above 6000: 50 points',
      ),
    ),
    measure(
      'triglycerides',
      'Тригліцериди',
      'Triglycerides',
      t('ммоль/л', 'mmol/L'),
      0.1,
      (v) => (v < 1.5 ? 0 : v <= 4 ? 44 : 64),
      t('1,5–4 — 44 бали; понад 4 — 64 бали', '1.5–4: 44 points; above 4: 64 points'),
    ),
    measure(
      'fibrinogen',
      'Фібриноген',
      'Fibrinogen',
      GL,
      0.1,
      (v) => (v <= 2.5 ? 30 : 0),
      t('2,5 або менше — 30 балів', '2.5 or less: 30 points'),
    ),
    measure(
      'ast',
      'Аспартатамінотрансфераза',
      'Aspartate aminotransferase',
      t('Од/л', 'U/L'),
      1,
      (v) => (v >= 30 ? 19 : 0),
      t('30 або більше — 19 балів', '30 or more: 19 points'),
    ),
    tick('marrow', 35, 'Гемофагоцитоз у кістковому мозку', 'Haemophagocytosis in the marrow'),
  ],
  groups: [
    group(90, 'Ймовірність менша за 1%', 'Probability below 1%', 'green'),
    group(
      169,
      'Нижче найкращої межі',
      'Below the best cut-off',
      'yellow',
      t(
        'Межа 169 балів найкраще розділяє хворих. Нижче від неї синдром менш імовірний, але якщо стан гіршає, перерахуйте за день-два.',
        'A cut-off of 169 separates patients best. Below it the syndrome is less likely, but if the patient worsens, recalculate in a day or two.',
      ),
    ),
    group(
      249,
      'Синдром імовірний',
      'Syndrome likely',
      'orange',
      t(
        'Понад 169 балів: чутливість 93%, специфічність 86%. Шукайте причину: лімфому, інфекцію, автоімунну хворобу.',
        'Above 169 points: sensitivity 93%, specificity 86%. Look for the trigger: lymphoma, infection, autoimmune disease.',
      ),
    ),
    group(
      337,
      'Ймовірність понад 99%',
      'Probability above 99%',
      'red',
      t(
        'Не відкладайте лікування. Одночасно шукайте причину: лімфому, інфекцію, автоімунну хворобу.',
        'Do not delay treatment. Look for the trigger at the same time: lymphoma, infection, autoimmune disease.',
      ),
    ),
  ],
  sources: [
    source(
      'Fardet L et al. Development and validation of the HScore. Arthritis Rheumatol 2014;66:2613–20',
      pubmed(24782338),
      'Резюме: ймовірність при 90 і 250 балах, межа 169',
      'Abstract: probability at 90 and 250 points, cut-off 169',
    ),
    source(
      'Mottaghipisheh H et al. Comparison of the clinical features and outcome of children with hemophagocytic lymphohistiocytosis (HLH) secondary to visceral leishmaniasis and primary HLH: a single-center study. BMC Infect Dis 2021;21:732',
      pmc(8330039),
      'Повний текст: бали за кожну ознаку',
      'Full text: the points of each item',
    ),
  ],
})

const hlh2024: Score = {
  id: 'hlh-2024',
  section: 'risk',
  title: t(
    'Критерії гемофагоцитарного лімфогістіоцитозу (HLH-2024)',
    'Criteria for haemophagocytic lymphohistiocytosis (HLH-2024)',
  ),
  purpose: t(
    'Діагноз ставлять, якщо виконано щонайменше п’ять критеріїв із семи',
    'The diagnosis is made when at least five of seven criteria are met',
  ),
  fields: [
    check('fever', 'Температура 38,5 °C або вища', 'Temperature 38.5 °C or higher'),
    check(
      'spleen',
      'Селезінка виступає з-під реберної дуги на 2 см або більше',
      'Spleen 2 cm or more below the costal margin',
    ),
    check(
      'cytopenia',
      'Знижено щонайменше два ростки крові',
      'At least two blood cell lines low',
      t(
        'Гемоглобін менше 90 г/л, тромбоцити менше 100×10⁹/л, нейтрофіли менше 1×10⁹/л',
        'Haemoglobin below 90 g/L, platelets below 100×10⁹/L, neutrophils below 1×10⁹/L',
      ),
    ),
    check(
      'lipids',
      'Тригліцериди 3 ммоль/л або більше чи фібриноген 1,5 г/л або менше',
      'Triglycerides 3 mmol/L or more, or fibrinogen 1.5 g/L or less',
    ),
    check('ferritin', 'Феритин 500 мкг/л або більше', 'Ferritin 500 µg/L or more'),
    check(
      'marrow',
      'Гемофагоцитоз у кістковому мозку, селезінці, лімфатичному вузлі чи печінці',
      'Haemophagocytosis in marrow, spleen, lymph node or liver',
    ),
    check(
      'cd25',
      'Розчинний рецептор інтерлейкіну-2 (sCD25) 2400 Од/мл або більше',
      'Soluble interleukin-2 receptor (sCD25) 2400 U/mL or more',
    ),
    check(
      'nk',
      'Активність природних кілерів низька або відсутня',
      'Natural killer cell activity low or absent',
      t(
        'Восьмий критерій попередньої версії 2004 року; у версії 2024 року його немає',
        'The eighth criterion of the 2004 version; dropped in 2024',
      ),
    ),
  ],
  compute: (values) => {
    const seven = ['fever', 'spleen', 'cytopenia', 'lipids', 'ferritin', 'marrow', 'cd25'].filter(
      (key) => on(values, key),
    ).length
    const eight = seven + (on(values, 'nk') ? 1 : 0)
    return {
      value: { amount: seven, decimals: 0, label: t('Критеріїв із 7', 'Criteria of 7') },
      group:
        seven >= 5
          ? { label: t('Критерії виконано', 'Criteria met'), tone: 'red' }
          : { label: t('Критерії не виконано', 'Criteria not met'), tone: 'yellow' },
      notes: [
        ...(seven < 5 && eight >= 5
          ? [
              t(
                'За версією 2004 року критерії виконано: п’ять із восьми разом з активністю природних кілерів.',
                'By the 2004 version the criteria are met: five of eight with natural killer activity.',
              ),
            ]
          : []),
        ...(seven < 5
          ? [
              t(
                'Не всі ознаки з’являються одразу. Якщо хворому гіршає, повторіть аналізи й не відкладайте лікування лише через брак одного критерію.',
                'Not all signs appear at once. If the patient worsens, repeat the tests and do not delay treatment for one missing criterion.',
              ),
            ]
          : []),
      ],
    }
  },
  sources: [
    source(
      'Henter JI et al. Diagnostic guidelines for familial hemophagocytic lymphohistiocytosis revisited. Blood 2024;144:2308–18',
      pubmed(39046779),
      'Першоджерело HLH-2024 (бібліографічний запис)',
      'The original of HLH-2024 (record only)',
    ),
    source(
      'UpToDate: Clinical features and diagnosis of hemophagocytic lymphohistiocytosis (2025)',
      'https://www.uptodate.com/contents/clinical-features-and-diagnosis-of-hemophagocytic-lymphohistiocytosis',
      'Усі критерії HLH-2024 і відмінність від HLH-2004',
      'All HLH-2024 criteria and the difference from HLH-2004',
    ),
  ],
  caveat: t(
    'Критерії створено для дітей зі спадковою формою. У дорослого з лімфомою частину ознак дає сама лімфома чи її лікування.',
    'Written for children with the familial form. In an adult with lymphoma some signs come from the lymphoma or its treatment.',
  ),
}

const aplastic: Score = {
  id: 'aplastic-camitta',
  section: 'risk',
  title: t('Тяжкість апластичної анемії (Camitta)', 'Severity of aplastic anaemia (Camitta)'),
  purpose: t(
    'Від тяжкості залежить, чи потрібні одразу трансплантація або імуносупресивна терапія',
    'Severity decides whether transplantation or immunosuppression is needed at once',
  ),
  fields: [
    select('marrow', 'Клітинність кісткового мозку', 'Marrow cellularity', [
      ['low', 'Менше 25%', 'Below 25%'],
      [
        'mid',
        '25–50%, кровотворних клітин менше 30%',
        '25–50% with fewer than 30% haematopoietic cells',
      ],
      ['other', 'Більша', 'Higher'],
    ]),
    number('neutrophils', 'Нейтрофіли', 'Neutrophils', G9, 0.01),
    number('platelets', 'Тромбоцити', 'Platelets', G9),
    number(
      'reticulocytes',
      'Ретикулоцити (автоматичний підрахунок)',
      'Reticulocytes (automated count)',
      G9,
    ),
  ],
  compute: (values) => {
    const neutrophils = num(values, 'neutrophils')
    const platelets = num(values, 'platelets')
    const reticulocytes = num(values, 'reticulocytes')
    if (
      !values.marrow ||
      neutrophils === undefined ||
      platelets === undefined ||
      reticulocytes === undefined
    )
      return null
    const low = [neutrophils < 0.5, platelets < 20, reticulocytes < 60].filter(Boolean).length
    if (values.marrow === 'other' || low < 2) {
      return verdict(
        'Критеріїв тяжкої форми немає',
        'Not severe',
        'yellow',
        t(
          'Якщо діагноз апластичної анемії підтверджено, це нетяжка форма. Для тяжкої потрібні бідний кістковий мозок і два з трьох: нейтрофіли менше 0,5, тромбоцити менше 20, ретикулоцити менше 60×10⁹/л.',
          'If aplastic anaemia is confirmed, this is the non-severe form. Severe disease needs a poor marrow and two of three: neutrophils below 0.5, platelets below 20, reticulocytes below 60×10⁹/L.',
        ),
      )
    }
    return neutrophils < 0.2
      ? verdict(
          'Дуже тяжка',
          'Very severe',
          'red',
          t(
            'Критерії тяжкої форми, а нейтрофілів менше 0,2×10⁹/л. Найбільша загроза — інфекція.',
            'Severe criteria with neutrophils below 0.2×10⁹/L. Infection is the main threat.',
          ),
        )
      : verdict('Тяжка', 'Severe', 'orange')
  },
  sources: [
    source(
      'Guidelines for the diagnosis and management of adult aplastic anaemia: A British Society for Haematology Guideline. Br J Haematol 2024',
      pubmed(38247114),
      'Бібліографічний запис; критерії звірено за відкритою статтею нижче',
      'Record only; the criteria were checked in the open article below',
    ),
    source(
      'Olivieri D et al. Allogeneic hematopoietic cell transplantation for aplastic anemia: a single institution experience across 6 decades. Blood Adv 2026;10:2661-2675',
      pmc(13100272),
      'Повний текст: клітинність, три показники крові, межа 0,2',
      'Full text: cellularity, three blood counts, the 0.2 limit',
    ),
  ],
  caveat: t(
    'Розбіжність: відкритий огляд друкує проміжну клітинність як 20–50%, тут ужито 25–50%, щоб діапазони не перекривалися. За ручного підрахунку ретикулоцитів давніша межа — 20×10⁹/л.',
    'Discrepancy: the open review prints the middle range as 20–50%; 25–50% is used here so that the ranges do not overlap. With a manual reticulocyte count the older limit is 20×10⁹/L.',
  ),
}

export const HAEMOSTASIS_SCORES: Score[] = [
  wellsDvt,
  wellsPe,
  fourTs,
  isthDic,
  plasmic,
  hscore,
  hlh2024,
  aplastic,
]
