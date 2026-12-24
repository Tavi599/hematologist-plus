import { routes } from '../../../app/routes'
import { text, type Emergency, type Point } from '../types'

const point = (uk: string, en: string, sources: string[], grade?: string): Point => ({
  text: text(uk, en),
  sources,
  ...(grade !== undefined && { grade }),
})

const entry: Emergency = {
  id: 'thrombocytopenic-bleeding',
  group: 'blood',
  title: text(
    'Тяжка кровотеча при низьких тромбоцитах',
    'Severe bleeding with a low platelet count',
  ),
  summary: text(
    'Тяжка або небезпечна для життя кровотеча в дорослого, у якого кістковий мозок не виробляє достатньо тромбоцитів: після хіміотерапії, при лейкемії, після трансплантації. Швидко підняти тромбоцити може лише їх переливання, тому його замовляють одразу, а решту причин кровотечі шукають і усувають паралельно.',
    'Severe or life-threatening bleeding in an adult whose marrow does not make enough platelets: after chemotherapy, in leukaemia, after transplantation. Only a transfusion raises the platelet count quickly, so it is ordered at once, while the other causes of bleeding are looked for and corrected in parallel.',
  ),
  keywords: [
    'тромбоцитопенія',
    'кровотеча',
    'крововилив',
    'тромбоконцентрат',
    'переливання тромбоцитів',
    'рефрактерність до тромбоцитів',
    'масивна трансфузія',
    'внутрішньомозковий крововилив',
    'транексамова кислота',
    'амінокапронова кислота',
    'кріопреципітат',
    'фібриноген',
    'протамін',
    'опромінені компоненти',
    'thrombocytopenia',
    'bleeding',
    'haemorrhage',
    'hemorrhage',
    'platelet transfusion',
    'platelet refractoriness',
    'massive transfusion',
    'intracranial haemorrhage',
    'CCI',
    'HLA',
  ],
  suspect: [
    point(
      'Будь-яка кровотеча, сильніша за дрібні крапкові висипання на шкірі, у хворого з гострою лейкемією або після трансплантації. Таким хворим тромбоцити переливають як лікування, а не чекають на поріг для профілактики.',
      'Any bleeding beyond pinpoint skin spots in a patient with acute leukaemia or after transplantation. These patients get platelets as treatment, without waiting for the prophylactic threshold.',
      ['utd-plt'],
    ),
    point(
      'Внутрішньочерепний крововилив: неврологічний дефіцит з’явився гостро й наростає, особливо якщо є сильний головний біль, блювання, дуже високий артеріальний тиск або пригнічення свідомості. Можливі судоми.',
      'Intracranial haemorrhage: a neurological deficit that starts acutely and worsens, above all with severe headache, vomiting, very high blood pressure or a falling level of consciousness. Seizures are possible.',
      ['utd-ich-dx'],
    ),
    point(
      'Крововилив у мозочок може не давати слабкості в кінцівках. Насторожують раптова неможливість ходити через втрату рівноваги, блювання й біль у потилиці.',
      'A cerebellar haemorrhage may cause no limb weakness. The clues are sudden inability to walk because of imbalance, vomiting and pain at the back of the head.',
      ['utd-ich-dx'],
    ),
  ],
  criteria: [
    point(
      'Ступінь 1 за шкалою ВООЗ: поодинокі крапкові висипання, кровоточивість у роті або носова кровотеча, коротша за 30 хвилин.',
      'WHO grade 1: sparse pinpoint spots, oozing in the mouth, or a nosebleed shorter than 30 minutes.',
      ['bsh'],
    ),
    point(
      'Ступінь 2: дьогтеподібний кал, блювання кров’ю, кровохаркання, видима кров у сечі, носова або ротова кровотеча понад 30 хвилин, поширені висипання, численні синці, крововилив у сітківку без погіршення зору. Кровообіг стабільний, еритроцити протягом доби не потрібні.',
      'Grade 2: black stools, vomiting or coughing up blood, visible blood in the urine, a nose or mouth bleed longer than 30 minutes, widespread spots, multiple bruises, a retinal haemorrhage without loss of vision. The circulation is stable and no red cells are needed within the day.',
      ['bsh'],
    ),
    point(
      'Ступінь 3: через кровотечу протягом доби знадобилися еритроцити, але кровообіг стабільний. Сюди ж належать помітна кров у порожнинних рідинах і крововилив у мозок, видимий на комп’ютерній томографії, але без неврологічних симптомів.',
      'Grade 3: the bleeding needs red cells within the day, but the circulation is stable. Grossly bloody cavity fluids and a brain haemorrhage seen on CT without neurological signs also belong here.',
      ['bsh'],
    ),
    point(
      'Ступінь 4: крововилив у мозок із неврологічними симптомами, крововилив у сітківку з погіршенням зору, а також будь-яка кровотеча з порушенням кровообігу: низький тиск або його зміна понад 30 мм рт. ст.',
      'Grade 4: a brain haemorrhage with neurological signs, a retinal haemorrhage with loss of vision, and any bleeding with an unstable circulation: low blood pressure or a change of more than 30 mmHg.',
      ['bsh'],
    ),
    point(
      'Масивною кровотечу вважають, коли за годину потрібно щонайменше 3 дози еритроцитів і вона триває, або щонайменше 10 доз за добу.',
      'Bleeding is treated as massive when it takes at least 3 units of red cells in an hour and goes on, or at least 10 units in a day.',
      ['utd-mt'],
    ),
  ],
  workup: [
    point(
      'Загальний аналіз крові з тромбоцитами. Гемоглобін на початку гострої кровотечі буває оманливо високим, бо знижується із запізненням. Тому судіть за пульсом, тиском і швидкістю кровотечі.',
      'Full blood count with platelets. Early in acute bleeding the haemoglobin can be misleadingly high, because it falls with a delay. Judge by the pulse, the blood pressure and the rate of bleeding.',
      ['utd-rbc', 'utd-mt'],
    ),
    point(
      'Протромбіновий час із міжнародним нормалізованим відношенням (МНВ), активований частковий тромбопластиновий час (АЧТЧ), фібриноген. Вони покажуть, чи бракує не лише тромбоцитів, а й факторів згортання.',
      'Prothrombin time with the international normalised ratio (INR), activated partial thromboplastin time (aPTT) and fibrinogen. They show whether clotting factors are lacking as well as platelets.',
      ['utd-mt', 'utd-dic'],
    ),
    point(
      'Креатинін: від нього залежить доза транексамової кислоти.',
      'Creatinine: it sets the dose of tranexamic acid.',
      ['smpc-txa'],
    ),
    point(
      'При будь-якому новому неврологічному симптомі зробіть комп’ютерну томографію голови без контрасту. Вона надійно показує свіжу кров. Виняток — тяжка анемія: тоді кров може не вирізнятися за щільністю.',
      'For any new neurological symptom do a CT of the head without contrast. It shows fresh blood reliably. The exception is severe anaemia, when the blood may not stand out in density.',
      ['utd-ich-dx'],
    ),
    point(
      'Запитайте й перевірте в листку призначень: антикоагулянти й час останньої дози, аспірин та інші антиагреганти, ібрутиніб.',
      'Ask, and check the drug chart: anticoagulants and the time of the last dose, aspirin and other antiplatelet drugs, ibrutinib.',
      ['utd-plt', 'utd-ich-ac'],
    ),
  ],
  algorithm: [
    {
      id: 'assess',
      title: text(
        'Оцініть кровотечу й приберіть те, що її підтримує',
        'Assess the bleeding and remove what feeds it',
      ),
      timing: text('негайно', 'at once'),
      actions: [
        point(
          'Виміряйте пульс і тиск, оцініть свідомість, знайдіть джерело й визначте ступінь кровотечі. Одразу замовте тромбоцити.',
          'Take the pulse and blood pressure, check the level of consciousness, find the source and grade the bleeding. Order platelets straight away.',
          ['utd-plt', 'bsh'],
        ),
        point(
          'Скасуйте антикоагулянти й антиагреганти. Перевірте, чи не лишилося в призначеннях профілактичного гепарину.',
          'Stop anticoagulants and antiplatelet drugs, and check that no prophylactic heparin is left on the chart.',
          ['utd-plt', 'utd-ich-ac'],
        ),
        point(
          'Шукайте джерело, яке можна зупинити місцево або хірургічно. Лікуйте гарячку, інфекцію й порушення згортання: вони теж підтримують кровотечу.',
          'Look for a source that can be controlled locally or surgically. Treat fever, infection and coagulopathy, which also keep the bleeding going.',
          ['utd-plt', 'bsh'],
        ),
      ],
      branches: [
        {
          condition: text('Є новий неврологічний симптом', 'There is a new neurological symptom'),
          actions: [
            point(
              'Негайно везіть хворого на комп’ютерну томографію голови без контрасту.',
              'Take the patient for CT of the head without contrast immediately.',
              ['utd-ich-dx'],
            ),
          ],
          next: 'brain',
        },
        {
          condition: text(
            'Кровообіг нестабільний або кровотеча дуже швидка',
            'The circulation is unstable or the bleeding is very fast',
          ),
          actions: [],
          next: 'massive',
        },
        {
          condition: text(
            'Кровотеча серйозна, але кровообіг стабільний',
            'The bleeding is serious but the circulation is stable',
          ),
          actions: [],
          next: 'platelets',
        },
      ],
    },
    {
      id: 'brain',
      title: text('Підозра на внутрішньочерепний крововилив', 'Suspected intracranial haemorrhage'),
      timing: text('негайно', 'at once'),
      actions: [
        point(
          'Паралельно з обстеженням переливайте тромбоцити й тримайте їх вище 100 × 10⁹/л. Випробувань саме для цього порога немає, його обрали через тяжкість наслідків.',
          'Transfuse platelets while the work-up goes on and keep them above 100 × 10⁹/L. No trial has tested this threshold; it was chosen because the consequences are so grave.',
          ['utd-plt', 'bsh'],
          'BSH 2C',
        ),
        point(
          'Покличте реаніматолога, невролога й нейрохірурга. Такого хворого ведуть у реанімації або інсультному відділенні.',
          'Call intensive care, a neurologist and a neurosurgeon. The patient belongs in an intensive care or stroke unit.',
          ['utd-ich'],
        ),
        point(
          'Підніміть голову на 30°. При температурі понад 38 °C дайте жарознижувальне. Для інфузій беріть лише ізотонічні розчини: гіпотонічні протипоказані, бо посилюють набряк мозку.',
          'Raise the head to 30°. Give an antipyretic above 38 °C. Use isotonic fluids only: hypotonic ones are contraindicated because they worsen brain oedema.',
          ['utd-ich'],
        ),
        point(
          'Знижуйте високий систолічний тиск. Якщо він 150–220 мм рт. ст. і хворий стабільний, ціль — 140, бажано за першу годину. Якщо понад 220, швидко знизьте його до менш як 220, а далі за кілька годин доведіть до 140–160. Нижче 130 не опускайте: це може зашкодити.',
          'Lower a high systolic pressure. At 150–220 mmHg in a stable patient the target is 140, ideally within the first hour. Above 220, bring it quickly under 220, then over some hours to 140–160. Do not go below 130: it may do harm.',
          ['utd-ich'],
        ),
      ],
      branches: [
        {
          condition: text(
            'Стан швидко погіршується або є ознаки вклинення мозку',
            'Rapid deterioration or signs of brain herniation',
          ),
          actions: [
            point(
              'Не чекайте на знімок: введіть через центральний катетер маніт 1 г/кг або 23,4 % натрію хлорид 15–30 мл і негайно покличте нейрохірурга.',
              'Do not wait for the scan: give mannitol 1 g/kg or 23.4% sodium chloride 15–30 mL through a central line and call the neurosurgeon at once.',
              ['utd-ich'],
            ),
            point(
              'При гострій промієлоцитарній лейкемії встановлення центрального катетера небезпечне через порушене згортання. Доступ для цих розчинів негайно узгодьте з реаніматологом.',
              'In acute promyelocytic leukaemia placing a central line is dangerous because of the coagulopathy. Agree the access for these solutions with intensive care at once.',
              ['eln-apl'],
            ),
          ],
          next: 'coagulation',
        },
        {
          condition: text(
            'Томографія підтвердила крововилив, і хворий отримував антикоагулянт',
            'CT confirms the haemorrhage, and the patient was on an anticoagulant',
          ),
          actions: [],
          next: 'reversal',
        },
        {
          condition: text(
            'Антикоагулянту не було, стан стабільний',
            'No anticoagulant, and the patient is stable',
          ),
          actions: [
            point(
              'Перевіряйте неврологічний стан щогодини. Якщо він погіршується, повторіть томографію.',
              'Check the neurological state hourly. If it worsens, repeat the CT.',
              ['utd-ich'],
            ),
          ],
          next: 'coagulation',
        },
      ],
    },
    {
      id: 'massive',
      title: text('Масивна кровотеча', 'Massive bleeding'),
      timing: text('негайно', 'at once'),
      actions: [
        point(
          'Покличте реаніматолога й того, хто може зупинити джерело: хірурга, ендоскопіста, інтервенційного радіолога. Запустіть протокол масивної трансфузії вашої лікарні.',
          'Call intensive care and whoever can control the source: a surgeon, an endoscopist, an interventional radiologist. Activate the massive transfusion protocol of your hospital.',
          ['utd-mt'],
        ),
        point(
          'Відновлюйте об’єм компонентами крові, а не великими об’ємами сольових розчинів: вони розводять фактори згортання. Плазму, тромбоцити й еритроцити переливайте у співвідношенні 1 : 1 : 1. На 6 доз еритроцитів ідуть 6 доз плазми й одна аферезна доза тромбоцитів.',
          'Replace volume with blood components, not with large volumes of saline, which dilutes the clotting factors. Give plasma, platelets and red cells in a 1 : 1 : 1 ratio: 6 units of red cells go with 6 units of plasma and one apheresis unit of platelets.',
          ['utd-mt'],
          'UpToDate 2C',
        ),
        point(
          'Коли переливати еритроцити, вирішуйте за пульсом, тиском і швидкістю кровотечі, а не за гемоглобіном. Якщо хворий стабільний, орієнтир — 70 г/л, а при хворобі серця чи судин — 80 г/л.',
          'Decide on red cells by the pulse, the blood pressure and the rate of bleeding, not by the haemoglobin. In a stable patient the guide is 70 g/L, or 80 g/L with cardiovascular disease.',
          ['utd-rbc', 'utd-mt'],
        ),
        point(
          'Якщо переливаєте понад 2 дози, грійте кров спеціальним приладом: переохолодження погіршує згортання.',
          'When giving more than 2 units, use a blood warmer: hypothermia worsens clotting.',
          ['utd-mt'],
        ),
        point(
          'Після кожних 5 доз еритроцитів повторюйте загальний аналіз крові, протромбіновий час, активований частковий тромбопластиновий час і фібриноген. Гази крові, електроліти й іонізований кальцій перевіряйте кожні 20–30 хвилин, поки триває реанімація.',
          'After every 5 units of red cells repeat the blood count, prothrombin time, activated partial thromboplastin time and fibrinogen. Check blood gases, electrolytes and ionised calcium every 20–30 minutes while resuscitation goes on.',
          ['utd-mt'],
        ),
        point(
          'Цитрат із донорської крові зв’язує кальцій. Якщо з’явилися симптоми гіпокальціємії, уведіть внутрішньовенно кальцію хлорид 10 %: 2–5 мл на кожну перелиту дозу, але не більше ніж 10 мл.',
          'The citrate in donor blood binds calcium. If symptoms of hypocalcaemia appear, give calcium chloride 10% IV: 2–5 mL for each unit transfused, but no more than 10 mL.',
          ['utd-mt'],
        ),
      ],
      branches: [
        {
          condition: text('Переливання розпочато', 'Transfusion is running'),
          actions: [],
          next: 'platelets',
        },
      ],
    },
    {
      id: 'platelets',
      title: text('Перелийте тромбоцити до потрібного рівня', 'Transfuse platelets to the target'),
      timing: text('одна доза за 20–30 хвилин', 'one dose over 20–30 minutes'),
      actions: [
        point(
          'Одна доросла доза — це одна аферезна доза (зібрана апаратом від одного донора) або 4–6 доз, виділених із цільної крові (приблизно одна на 10 кг маси тіла). Вона піднімає тромбоцити приблизно на 30 × 10⁹/л, а в тих, кому переливали багато разів, — менше.',
          'One adult dose is one apheresis unit (collected by machine from a single donor) or 4–6 units made from whole blood (about one per 10 kg of body weight). It raises the count by about 30 × 10⁹/L, less in patients who have had many transfusions.',
          ['utd-plt'],
        ),
        point(
          'Під час активної великої кровотечі дозу можна збільшити або переливати частіше. Мета — зупинити кровотечу, а не лише отримати потрібне число.',
          'In active major bleeding a larger dose or more frequent transfusions may be considered. The aim is to stop the bleeding, not just to reach a number.',
          ['utd-plt'],
        ),
        point(
          'Якщо є ризик перевантаження об’ємом, переливайте повільніше, але завершіть протягом 4 годин від видачі дози.',
          'If the patient is at risk of volume overload, run the transfusion more slowly, but finish within 4 hours of the unit being issued.',
          ['utd-plt'],
        ),
        point(
          'Замовляйте тромбоцити, з яких видалено лейкоцити (лейкодеплетовані), і за змоги тієї самої групи крові ABO: після сумісних тромбоцитів приріст більший. Чи потрібне опромінення, перевірте в розділі про профілактику.',
          'Order leucodepleted platelets (with white cells removed), of the same ABO group when possible: matched platelets give a better rise. Check in the section on prevention whether they must be irradiated.',
          ['utd-plt', 'utd-ref'],
        ),
      ],
      branches: [
        {
          condition: text(
            'Тяжка кровотеча поза головним мозком і оком',
            'Severe bleeding outside the brain and eye',
          ),
          actions: [
            point(
              'Тримайте тромбоцити вище 50 × 10⁹/л.',
              'Keep platelets above 50 × 10⁹/L.',
              ['utd-plt', 'bsh'],
              'BSH 1C',
            ),
          ],
          next: 'coagulation',
        },
        {
          condition: text('Крововилив в око', 'Bleeding in the eye'),
          actions: [
            point('Тримайте тромбоцити вище 100 × 10⁹/л.', 'Keep platelets above 100 × 10⁹/L.', [
              'utd-plt',
            ]),
          ],
          next: 'coagulation',
        },
        {
          condition: text(
            'Кровотеча не тяжка й життю не загрожує',
            'The bleeding is neither severe nor life-threatening',
          ),
          actions: [
            point(
              'Британська настанова радить розглянути переливання при тромбоцитах нижче 30 × 10⁹/л. UpToDate при гострій лейкемії та після трансплантації переливає при будь-якій кровотечі, сильнішій за крапкові висипання.',
              'The British guideline suggests considering a transfusion when platelets are below 30 × 10⁹/L. In acute leukaemia and after transplantation UpToDate transfuses for any bleeding beyond pinpoint spots.',
              ['bsh', 'utd-plt'],
              'BSH 2C',
            ),
          ],
          next: 'response',
        },
      ],
    },
    {
      id: 'coagulation',
      title: text('Виправте згортання крові', 'Correct the coagulopathy'),
      timing: text('щойно є аналізи', 'as soon as the tests are back'),
      actions: [
        point(
          'Плазму й фібриноген дають за показниками згортання. Якщо бракує лише тромбоцитів, фібриноген не допоможе.',
          'Plasma and fibrinogen are given for abnormal clotting tests. If only platelets are lacking, fibrinogen does not help.',
          ['utd-cryo', 'utd-dic'],
        ),
        point(
          'При дисемінованому внутрішньосудинному згортанні (ДВЗ) передусім лікуйте його причину. Не відмовляйте хворому, який кровоточить, у тромбоцитах і плазмі через побоювання «підживити» згортання. Гостра промієлоцитарна лейкемія — окрема ситуація: згортання порушене тяжко, і при будь-якій кровотечі тромбоцити переливають негайно.',
          'In disseminated intravascular coagulation (DIC), treat the cause first. Do not withhold platelets and plasma from a bleeding patient for fear of feeding the clotting. Acute promyelocytic leukaemia is a case apart: the coagulopathy is severe, and any bleeding calls for platelets immediately.',
          ['utd-dic', 'utd-plt'],
        ),
      ],
      branches: [
        {
          condition: text(
            'Фібриноген нижчий за 1 г/л (за британською настановою — за 1,5 г/л)',
            'Fibrinogen below 1 g/L (below 1.5 g/L in the British guideline)',
          ),
          actions: [
            point(
              'Перелийте 5–10 доз кріопреципітату або введіть концентрат фібриногену. Ціль — щонайменше 1 г/л, оптимально від 1,5 г/л.',
              'Give 5–10 units of cryoprecipitate or fibrinogen concentrate. The target is at least 1 g/L, and 1.5 g/L or more is optimal.',
              ['utd-cryo', 'utd-dic', 'bsh'],
              'BSH 1C',
            ),
          ],
          next: 'reversal',
        },
        {
          condition: text(
            'Протромбіновий або активований частковий тромбопластиновий час довший за норму більш ніж у 1,5 раза',
            'Prothrombin time or activated partial thromboplastin time more than 1.5 times normal',
          ),
          actions: [
            point(
              'Перелийте свіжозаморожену плазму 10–15 мл/кг. Це великий об’єм, тож стежте за ознаками перевантаження.',
              'Give fresh frozen plasma 10–15 mL/kg. That is a large volume, so watch for overload.',
              ['utd-plasma', 'utd-mt'],
            ),
          ],
          next: 'reversal',
        },
        {
          condition: text('Згортання в нормі', 'Clotting is normal'),
          actions: [],
          next: 'reversal',
        },
      ],
    },
    {
      id: 'reversal',
      title: text(
        'Якщо хворий отримував антикоагулянт, зупиніть його дію',
        'If the patient was on an anticoagulant, reverse it',
      ),
      timing: text('при загрозі життю — негайно', 'at once if life is at risk'),
      actions: [
        point(
          'Якщо антикоагулянту не було, переходьте до наступного кроку. Якщо був, оберіть засіб за препаратом і часом останньої дози. При підозрі на крововилив у мозок спершу підтвердьте його на томографії: ці засоби самі можуть спричинити тромбоз. Без знімка їх вводять, лише якщо хворий помирає, а томографія недоступна. Дози подано нижче, у переліку препаратів.',
          'If there was no anticoagulant, go to the next step. If there was, choose the agent by the drug and the time of its last dose. When a brain haemorrhage is suspected, confirm it on CT first: these agents can themselves cause thrombosis. Without a scan they are given only if the patient is dying and CT is not available. The doses are in the list of drugs below.',
          ['utd-ich-ac', 'utd-doac'],
        ),
      ],
      branches: [
        {
          condition: text(
            'Гепарин, еноксапарин чи інший низькомолекулярний гепарин',
            'Heparin, enoxaparin or another low-molecular-weight heparin',
          ),
          actions: [
            point(
              'Протаміну сульфат. Дію низькомолекулярних гепаринів він знімає лише частково, а проти фондапаринуксу не діє.',
              'Protamine sulfate. It reverses low-molecular-weight heparins only in part and does not work against fondaparinux.',
              ['utd-hep', 'utd-ich-ac'],
            ),
          ],
          next: 'antifibrinolytic',
        },
        {
          condition: text('Варфарин', 'Warfarin'),
          actions: [
            point(
              'Чотирифакторний концентрат протромбінового комплексу разом із вітаміном K₁ внутрішньовенно. Якщо концентрату немає, перелийте плазму 15–30 мл/кг, стежачи за перевантаженням. Міжнародне нормалізоване відношення перевірте через 30 хвилин.',
              'Four-factor prothrombin complex concentrate together with IV vitamin K₁. Without the concentrate, give plasma 15–30 mL/kg, watching for overload. Check the international normalised ratio after 30 minutes.',
              ['utd-ich-ac', 'utd-war'],
            ),
          ],
          next: 'antifibrinolytic',
        },
        {
          condition: text('Дабігатран', 'Dabigatran'),
          actions: [
            point(
              'Ідаруцизумаб, якщо кровотеча загрожує життю. Якщо його немає, дають концентрат протромбінового комплексу, бажано активований. Активоване вугілля допоможе, якщо останню дозу прийнято не більш як 2 години тому.',
              'Idarucizumab when the bleeding is life-threatening. If it is not available, a prothrombin complex concentrate is given, preferably an activated one. Activated charcoal helps if the last dose was taken within 2 hours.',
              ['utd-doac'],
            ),
          ],
          next: 'antifibrinolytic',
        },
        {
          condition: text(
            'Апіксабан, ривароксабан або едоксабан',
            'Apixaban, rivaroxaban or edoxaban',
          ),
          actions: [
            point(
              'Чотирифакторний концентрат протромбінового комплексу, якщо кровотеча загрожує життю. Активоване вугілля допоможе, якщо останню дозу прийнято не більш як 2 години тому. При крововиливі в мозок строк довший: апіксабан — до 6 годин, ривароксабан — до 6–8 годин, едоксабан — ті самі 2 години. Не давайте вугілля, якщо хворий блює або може вдихнути вміст шлунка.',
              'Four-factor prothrombin complex concentrate when the bleeding is life-threatening. Activated charcoal helps if the last dose was taken within 2 hours. In a brain haemorrhage the window is longer: up to 6 hours for apixaban, 6–8 hours for rivaroxaban, the same 2 hours for edoxaban. Do not give charcoal if the patient is vomiting or may aspirate.',
              ['utd-doac', 'utd-ich-ac'],
            ),
          ],
          next: 'antifibrinolytic',
        },
      ],
    },
    {
      id: 'antifibrinolytic',
      title: text(
        'Вирішіть, чи потрібна транексамова кислота',
        'Decide whether to give tranexamic acid',
      ),
      actions: [
        point(
          'Її часто додають до тромбоцитів, коли кровоточать слизові: ніс, рот, сечостатеві шляхи. Доказів, що при низьких тромбоцитах вона допомагає, немає, тому переливання вона не замінює.',
          'It is often added to platelets when mucous membranes bleed: the nose, mouth, urinary and genital tract. There is no proof that it helps when platelets are low, so it does not replace transfusion.',
          ['utd-ref', 'utd-plt'],
        ),
        point(
          'Спершу виключіть ДВЗ: при ньому транексамова й амінокапронова кислоти зазвичай протипоказані. Виняток — тяжка кровотеча, коли розчинення тромбів явно переважає. Це вирішують разом із гематологом.',
          'Rule out DIC first: in DIC tranexamic and aminocaproic acid are generally contraindicated. The exception is severe bleeding with clearly predominant fibrinolysis, decided together with a haematologist.',
          ['utd-dic', 'smpc-txa'],
        ),
        point(
          'Кров у сечі з нирок чи сечоводів: згустки, які не розчиняються, можуть перекрити сечові шляхи. Канадська інструкція взагалі забороняє транексамову кислоту при гематурії, британська вимагає обережності й нагляду.',
          'Blood in the urine from the kidneys or ureters: clots that do not dissolve can block the urinary tract. The Canadian label forbids tranexamic acid in haematuria altogether; the British one asks for caution and monitoring.',
          ['smpc-txa', 'lex-txa'],
        ),
        point(
          'Не давайте її при гострому тромбозі, судомах в анамнезі або субарахноїдальному крововиливі. При спонтанному крововиливі в мозок вона не поліпшила відновлення хворих.',
          'Do not give it in acute thrombosis, with a history of seizures or in subarachnoid haemorrhage. In spontaneous brain haemorrhage it did not improve recovery.',
          ['smpc-txa', 'lex-txa', 'utd-ich'],
        ),
      ],
      branches: [
        {
          condition: text(
            'Протипоказань немає, кровоточать слизові',
            'No contraindication, and mucous membranes are bleeding',
          ),
          actions: [
            point(
              'Транексамова кислота 1 г внутрішньовенно повільно, не швидше ніж за 10 хвилин, кожні 6–8 годин.',
              'Tranexamic acid 1 g IV slowly, over at least 10 minutes, every 6–8 hours.',
              ['smpc-txa', 'lex-txa'],
            ),
          ],
          next: 'response',
        },
        {
          condition: text(
            'Є протипоказання або кровотеча вже спиняється',
            'There is a contraindication, or the bleeding is already stopping',
          ),
          actions: [],
          next: 'response',
        },
      ],
    },
    {
      id: 'response',
      title: text('Перевірте, чи переливання спрацювало', 'Check whether the transfusion worked'),
      timing: text('через 10–60 хвилин і 24 години', 'at 10–60 minutes and 24 hours'),
      actions: [
        point(
          'Визначте кількість тромбоцитів через 10–60 хвилин після кінця переливання. Одна доза має додати близько 30 × 10⁹/л. Якщо після двох переливань приріст менший за 10 × 10⁹/л, підозрюйте рефрактерність, тобто нездатність переливання підняти тромбоцити.',
          'Count the platelets 10–60 minutes after the end of the transfusion. One dose should add about 30 × 10⁹/L. If the rise is below 10 × 10⁹/L after two transfusions, suspect refractoriness, that is, transfusions failing to raise the count.',
          ['utd-ref', 'utd-plt'],
        ),
        point(
          'Точніший показник — скоригований приріст (CCI). Приріст тромбоцитів (× 10⁹/л) помножте на площу поверхні тіла (м²) і поділіть на кількість перелитих тромбоцитів (× 10¹¹). Рефрактерність — це менше ніж 5 після двох переливань, сумісних за ABO.',
          'The corrected count increment (CCI) is more exact: multiply the rise in platelets (× 10⁹/L) by the body surface area (m²) and divide by the number of platelets transfused (× 10¹¹). Refractoriness is a value below 5 after two ABO-compatible transfusions.',
          ['cci', 'utd-ref'],
        ),
      ],
      branches: [
        {
          condition: text(
            'Одразу тромбоцити зростають, але за добу знову падають',
            'The count rises at first but falls back within a day',
          ),
          actions: [
            point(
              'Найімовірніше, тромбоцити швидко витрачаються: сепсис, гарячка, ДВЗ, велика селезінка, сама кровотеча, ліки (зокрема гепарин і амфотерицин). Це найчастіший варіант. Лікуйте причину; тромбоцити, підібрані за антигенами тканинної сумісності (HLA), тут не потрібні.',
              'The platelets are probably being used up: sepsis, fever, DIC, a large spleen, the bleeding itself, drugs (heparin and amphotericin among them). This is the commonest pattern. Treat the cause; platelets matched for tissue antigens (HLA) are not needed.',
              ['utd-ref', 'bsh'],
              'BSH 2C',
            ),
          ],
        },
        {
          condition: text(
            'Тромбоцити не зростають навіть одразу',
            'The count does not rise even at first',
          ),
          actions: [
            point(
              'Найімовірніше, є антитіла до донорських тромбоцитів. Замовте аналіз на антитіла до HLA класу I і просіть тромбоцити, підібрані за HLA, без відповідного антигену або сумісні за перехресною пробою. Проба готова за кілька годин, а пошук донора за HLA триває дні.',
              'Antibodies against donor platelets are likely. Test for HLA class I antibodies and ask for platelets that are HLA-matched, lack the antigen concerned or are crossmatch-compatible. A crossmatch takes hours; finding an HLA-matched donor takes days.',
              ['utd-ref', 'bsh'],
              'UpToDate 2C, BSH 2C',
            ),
            point(
              'Поки їх шукають, а кровотеча триває, переливайте найбільш сумісні з наявних, свіжі та за групою ABO. Навіть без приросту вони можуть допомагати. Якщо немає ні приросту, ні зменшення кровотечі, переливання можна припинити.',
              'While they are being found and the bleeding goes on, give the most compatible platelets available, fresh and ABO-matched. Even without a rise they may help. If there is neither a rise nor less bleeding, transfusions may be stopped.',
              ['utd-ref'],
            ),
          ],
        },
        {
          condition: text(
            'Кровотеча загрожує життю, і нічого не допомагає',
            'The bleeding is life-threatening and nothing works',
          ),
          actions: [
            point(
              'Як крайній засіб, поза показаннями, іноді застосовують рекомбінантний фактор VIIa. Він може спричинити тромбоз. Вирішують разом із гематологом.',
              'As a last resort, off label, recombinant factor VIIa is sometimes used. It can cause thrombosis. Decide together with a haematologist.',
              ['utd-ref', 'utd-plt'],
            ),
          ],
        },
      ],
    },
  ],
  drugs: [
    {
      name: text('Транексамова кислота', 'Tranexamic acid'),
      dose: text(
        '1 г (приблизно 15 мг/кг) внутрішньовенно повільно кожні 6–8 годин. Другий варіант: 1 г за 10 хвилин, потім 1 г за наступні 8 годин. Зазвичай не довше ніж 3 дні. Вводьте не швидше ніж 100 мг/хв.',
        '1 g (about 15 mg/kg) IV slowly every 6–8 hours. Alternatively 1 g over 10 minutes, then 1 g over the next 8 hours. Usually no longer than 3 days. No faster than 100 mg/min.',
      ),
      note: text(
        'Другий варіант і межа в 3 дні описані для критичної кровотечі при імунній тромбоцитопенії; окремої дози для тромбоцитопенії після хіміотерапії джерела не дають. Якщо нирки працюють погано: креатинін 120–249 мкмоль/л — 10 мг/кг кожні 12 годин, 250–500 — 10 мг/кг раз на добу, понад 500 — 5 мг/кг раз на добу. Протипоказання: гострий тромбоз, дисеміноване внутрішньосудинне згортання (ДВЗ; крім явного переважання фібринолізу з тяжкою кровотечею), судоми в анамнезі. Лише у вену: введення в спинномозковий канал протипоказане. Уникайте поєднання з концентратом протромбінового комплексу; з третиноїном теж не радять.',
        'The second option and the 3-day limit are described for critical bleeding in immune thrombocytopenia; the sources give no separate dose for thrombocytopenia after chemotherapy. In kidney impairment: creatinine 120–249 µmol/L, 10 mg/kg every 12 hours; 250–500, 10 mg/kg once a day; above 500, 5 mg/kg once a day. Contraindications: acute thrombosis, disseminated intravascular coagulation (DIC; unless fibrinolysis clearly predominates with severe bleeding), a history of seizures. Into a vein only: injection into the spinal canal is contraindicated. Avoid combining it with prothrombin complex concentrate; tretinoin is not advised with it either.',
      ),
      sources: ['smpc-txa', 'lex-txa'],
      drugId: 'tranexamic-acid',
    },
    {
      name: text('Амінокапронова кислота', 'Aminocaproic acid'),
      dose: text(
        '100 мг/кг (не більше ніж 5 г) внутрішньовенно за 30–60 хвилин, потім 1 г/год. Підтримувальна доза — 1–4 г кожні 4–12 годин усередину або внутрішньовенно. Найбільша добова доза — 24 г.',
        '100 mg/kg (no more than 5 g) IV over 30–60 minutes, then 1 g/hour. The maintenance dose is 1–4 g every 4–12 hours by mouth or IV. The highest daily dose is 24 g.',
      ),
      note: text(
        'Альтернатива транексамовій кислоті, а не доповнення до неї. Доза описана для кровотечі при тяжкій тромбоцитопенії, поза показаннями. Протипоказана при дисемінованому внутрішньосудинному згортанні. При кровотечі з верхніх сечових шляхів її не дають, хіба що користь більша за ризик. Швидко не вводьте: падає тиск і сповільнюється серце. Накопичується при нирковій недостатності. При тривалому застосуванні контролюйте креатинфосфокіназу.',
        'An alternative to tranexamic acid, not an addition. The dose is described for bleeding in severe thrombocytopenia, off label. Contraindicated in disseminated intravascular coagulation. Not given in bleeding from the upper urinary tract unless the benefit outweighs the risk. Do not inject it fast: the pressure falls and the heart slows. It accumulates in renal failure. With prolonged use check creatine kinase.',
      ),
      sources: ['lex-eaca'],
      drugId: 'aminocaproic-acid',
    },
    {
      name: text('Кріопреципітат', 'Cryoprecipitate'),
      dose: text(
        '5–10 доз. Десять доз піднімають фібриноген приблизно на 0,7–1 г/л у людини масою 70 кг.',
        '5–10 units. Ten units raise fibrinogen by about 0.7–1 g/L in a 70 kg person.',
      ),
      note: text(
        'Уточніть у службі крові, скільки одиничних доз об’єднано в одному пакеті: часто це 5.',
        'Ask the transfusion service how many single units are pooled in one bag: often it is 5.',
      ),
      sources: ['utd-cryo'],
    },
    {
      name: text('Концентрат фібриногену', 'Fibrinogen concentrate'),
      dose: text(
        'Доза в міліграмах = маса тіла (кг) × бажаний приріст фібриногену (мг/дл) ÷ 1,8 для Фібриги або ÷ 1,7 для RiaSTAP і Haemocomplettan. Щоб перевести г/л у мг/дл, помножте на 100. Якщо рівень фібриногену невідомий — 70 мг/кг.',
        'Dose in milligrams = body weight (kg) × desired rise in fibrinogen (mg/dL) ÷ 1.8 for Fibryga, or ÷ 1.7 for RiaSTAP and Haemocomplettan. To turn g/L into mg/dL, multiply by 100. If the fibrinogen level is not known, 70 mg/kg.',
      ),
      note: text(
        'Приклад: людині масою 70 кг треба підняти фібриноген із 0,8 до 1,5 г/л, тобто на 70 мг/дл. 70 × 70 ÷ 1,8 ≈ 2700 мг Фібриги.',
        'Example: a 70 kg person needs fibrinogen raised from 0.8 to 1.5 g/L, that is by 70 mg/dL. 70 × 70 ÷ 1.8 ≈ 2700 mg of Fibryga.',
      ),
      sources: ['utd-cryo'],
    },
    {
      name: text('Свіжозаморожена плазма', 'Fresh frozen plasma'),
      dose: text(
        '10–15 мл/кг, приблизно 3–5 доз. При кровотечі на варфарині без концентрату — 15–30 мл/кг. Швидкість 2–3 мл/кг за годину, а при серцевій недостатності чи перевантаженні об’ємом — 1 мл/кг за годину.',
        '10–15 mL/kg, about 3–5 units. For bleeding on warfarin without the concentrate, 15–30 mL/kg. The rate is 2–3 mL/kg an hour, or 1 mL/kg an hour in heart failure or volume overload.',
      ),
      note: text(
        'Ця швидкість не для масивної кровотечі: тоді плазму переливають разом з еритроцитами й тромбоцитами у співвідношенні 1 : 1 : 1.',
        'This rate is not for massive bleeding, when plasma runs together with red cells and platelets in a 1 : 1 : 1 ratio.',
      ),
      sources: ['utd-plasma', 'utd-mt', 'utd-war'],
    },
    {
      name: text('Протаміну сульфат', 'Protamine sulfate'),
      dose: text(
        'Гепарин: 1 мг на кожні 100 ОД, які ще лишилися в крові; якщо їх кількість невідома — 25–50 мг. Еноксапарин: 1 мг на 1 мг, якщо його ввели не більш як 8 годин тому, і 0,5 мг на 1 мг, якщо раніше. Дальтепарин, надропарин, тинзапарин: 1 мг на 100 анти-Xa ОД. Вводьте не швидше ніж 5 мг/хв і не більше ніж 50 мг за 10 хвилин.',
        'Heparin: 1 mg for every 100 units still in the blood; if that amount is unknown, 25–50 mg. Enoxaparin: 1 mg per 1 mg if given within the last 8 hours, 0.5 mg per 1 mg if earlier. Dalteparin, nadroparin, tinzaparin: 1 mg per 100 anti-Xa units. No faster than 5 mg/min and no more than 50 mg in 10 minutes.',
      ),
      note: text(
        'Половина гепарину зникає з крові за 30–60 хвилин за статтею UpToDate про гепарин і за 1–2 години за статтею про крововилив у мозок, тож рахуйте лише введене за останні години. Протамін може спричинити падіння тиску й алергічну реакцію; ризик більший при алергії на рибу та якщо протамін уже вводили.',
        'Half of the heparin leaves the blood in 30–60 minutes according to the UpToDate topic on heparin and in 1–2 hours according to the one on brain haemorrhage, so count only what was given in the last few hours. Protamine can cause a fall in blood pressure and an allergic reaction; the risk is higher with fish allergy and after earlier protamine.',
      ),
      sources: ['utd-hep', 'utd-ich-ac'],
    },
    {
      name: text(
        'Чотирифакторний концентрат протромбінового комплексу',
        'Four-factor prothrombin complex concentrate',
      ),
      dose: text(
        'Варфарин із крововиливом у мозок: 1500–2000 МО зі швидкістю 100 МО/хв. Або за міжнародним нормалізованим відношенням: 25 МО/кг при 2–4, 35 МО/кг при 4–6, 50 МО/кг при понад 6, щонайбільше 5000 МО. Варфарин з іншою кровотечею: 1000–2000 МО. Апіксабан, ривароксабан, едоксабан: 2000 МО або 25–50 МО/кг.',
        'Warfarin with a brain haemorrhage: 1500–2000 IU at 100 IU/min. Or by the international normalised ratio: 25 IU/kg for 2–4, 35 IU/kg for 4–6, 50 IU/kg above 6, at most 5000 IU. Warfarin with other bleeding: 1000–2000 IU. Apixaban, rivaroxaban, edoxaban: 2000 IU or 25–50 IU/kg.',
      ),
      note: text(
        'Дабігатран: спершу ідаруцизумаб; без нього активований концентрат 50–80 ОД/кг, а якщо немає і його — звичайний, 2000 МО або 25–50 МО/кг. Підвищує ризик тромбозу. При дисемінованому внутрішньосудинному згортанні автор теми UpToDate вважає його протипоказаним.',
        'Dabigatran: idarucizumab first; without it, an activated concentrate 50–80 units/kg, and failing that the ordinary one, 2000 IU or 25–50 IU/kg. It raises the risk of thrombosis. The author of the UpToDate topic considers it contraindicated in disseminated intravascular coagulation.',
      ),
      sources: ['utd-ich-ac', 'utd-war', 'utd-doac', 'utd-dic'],
    },
    {
      name: text('Вітамін K₁ (фітоменадіон)', 'Vitamin K₁ (phytomenadione)'),
      dose: text(
        '10 мг внутрішньовенно краплинно за 20–60 хвилин, не швидше ніж 1 мг/хв. За потреби повторюйте кожні 12 годин.',
        '10 mg by IV infusion over 20–60 minutes, no faster than 1 mg/min. Repeat every 12 hours if needed.',
      ),
      note: text('Лише проти варфарину.', 'For warfarin only.'),
      sources: ['utd-war', 'utd-ich-ac'],
    },
    {
      name: text('Ідаруцизумаб', 'Idarucizumab'),
      dose: text('5 г внутрішньовенно: два флакони по 2,5 г.', '5 g IV: two vials of 2.5 g.'),
      note: text(
        'Діє лише на дабігатран. Не поєднуйте з активованим концентратом протромбінового комплексу.',
        'It works against dabigatran only. Do not combine it with activated prothrombin complex concentrate.',
      ),
      sources: ['utd-doac'],
    },
    {
      name: text('Маніт', 'Mannitol'),
      dose: text(
        'При загрозі життю або вклиненні мозку: 1 г/кг внутрішньовенно болюсом через центральний катетер. При легших проявах замість цього 0,25–0,5 г/кг кожні 6 годин.',
        'When life is at risk or the brain is herniating: 1 g/kg as an IV bolus through a central line. In milder cases, 0.25–0.5 g/kg every 6 hours instead.',
      ),
      note: text(
        'Лише при підвищеному внутрішньочерепному тиску, разом із реаніматологом. Це дози для різних хворих: як продовжувати після болюсу, UpToDate не описує. Перед кожною наступною дозою перевірте осмоляльність та електроліти. При гострій промієлоцитарній лейкемії ставити центральний катетер небезпечно, тому доступ узгодьте з реаніматологом.',
        'Only for raised intracranial pressure, together with intensive care. These doses are for different patients: UpToDate does not describe how to continue after the bolus. Check osmolality and electrolytes before each further dose. In acute promyelocytic leukaemia placing a central line is dangerous, so agree the access with intensive care.',
      ),
      sources: ['utd-ich', 'eln-apl'],
    },
    {
      name: text('Гіпертонічний розчин натрію хлориду', 'Hypertonic saline'),
      dose: text(
        'При загрозі життю або вклиненні мозку: 23,4 % розчин 15–30 мл через центральний катетер кожні 6 годин. При легших проявах замість цього інфузія 3 % розчину, доки натрій не стане 145–155 ммоль/л.',
        'When life is at risk or the brain is herniating: 23.4% solution 15–30 mL through a central line every 6 hours. In milder cases, a 3% infusion instead until sodium reaches 145–155 mmol/L.',
      ),
      note: text(
        'Рівноцінна заміна маніту при підвищеному внутрішньочерепному тиску, разом із реаніматологом. Не переплутайте концентрації: 23,4 % розчин майже у 8 разів міцніший за 3 %.',
        'An equal alternative to mannitol for raised intracranial pressure, together with intensive care. Do not confuse the strengths: 23.4% is almost 8 times as concentrated as 3%.',
      ),
      sources: ['utd-ich'],
    },
    {
      name: text('Рекомбінантний фактор VIIa', 'Recombinant factor VIIa'),
      dose: null,
      note: text(
        'Для кровотечі при тромбоцитопенії після хіміотерапії прочитані джерела дози не дають, а застосування — поза показаннями.',
        'The sources read give no dose for bleeding in thrombocytopenia after chemotherapy, and the use is off label.',
      ),
      sources: ['utd-ref', 'utd-7a'],
    },
  ],
  escalate: [
    point(
      'Реаніматолога — при нестабільному кровообігу, масивній кровотечі, порушенні свідомості або крововиливі в мозок.',
      'Intensive care for an unstable circulation, massive bleeding, impaired consciousness or a brain haemorrhage.',
      ['utd-ich', 'utd-mt'],
    ),
    point(
      'Нейрохірурга — одразу, якщо крововилив у мозочок більший за 3 см, є стиснення стовбура мозку, гідроцефалія або стан погіршується.',
      'A neurosurgeon at once if a cerebellar haemorrhage is larger than 3 cm, or there is brainstem compression, hydrocephalus or deterioration.',
      ['utd-ich'],
    ),
    point(
      'Гематолога і службу крові — якщо тромбоцити після переливання не зростають: підбір сумісних тромбоцитів триває від кількох годин до кількох днів.',
      'A haematologist and the transfusion service if platelets do not rise after transfusion: finding compatible platelets takes from hours to days.',
      ['utd-ref'],
    ),
  ],
  avoid: [
    point(
      'Не робіть люмбальну пункцію, поки діє антикоагулянт.',
      'Do not do a lumbar puncture while an anticoagulant is acting.',
      ['utd-ich-ac'],
    ),
    point(
      'Не давайте транексамову чи амінокапронову кислоту «про всяк випадок»: спершу виключіть дисеміноване внутрішньосудинне згортання, тромбоз і кровотечу з верхніх сечових шляхів.',
      'Do not give tranexamic or aminocaproic acid just in case: first rule out disseminated intravascular coagulation, thrombosis and bleeding from the upper urinary tract.',
      ['utd-dic', 'smpc-txa', 'lex-eaca'],
    ),
    point(
      'Не розраховуйте в гострій ситуації на препарати, що стимулюють утворення тромбоцитів (ромиплостим, елтромбопаг): вони діють лише за кілька днів.',
      'Do not rely on drugs that stimulate platelet production (romiplostim, eltrombopag) in the acute phase: they take days to work.',
      ['utd-plt', 'utd-ref'],
    ),
    point(
      'При тромботичній тромбоцитопенічній пурпурі та гепарин-індукованій тромбоцитопенії переливайте тромбоцити лише при небезпечній для життя кровотечі.',
      'In thrombotic thrombocytopenic purpura and heparin-induced thrombocytopenia transfuse platelets only for life-threatening bleeding.',
      ['utd-plt', 'bsh'],
    ),
  ],
  monitoring: [
    point(
      'Найважливіший показник — чи спинилася кровотеча. Число тромбоцитів після переливання лише допомагає це оцінити.',
      'What matters most is whether the bleeding has stopped. The platelet count after transfusion only helps to judge it.',
      ['utd-plt'],
    ),
    point(
      'Коли кровотеча минула, окремо вирішіть, чи повертати антикоагулянт. При тромбоцитах нижче 25 × 10⁹/л його не дають, при 25–50 × 10⁹/л вирішують індивідуально, від 50 × 10⁹/л зазвичай можлива повна доза. Недавня велика кровотеча — додатковий ризик.',
      'Once the bleeding is over, decide separately whether to resume the anticoagulant. Below 25 × 10⁹/L it is withheld, at 25–50 × 10⁹/L the decision is individual, and from 50 × 10⁹/L the full dose is generally possible. Recent major bleeding is an added risk.',
      ['utd-ac'],
    ),
  ],
  prevention: [
    point(
      'Після хіміотерапії та алогенної трансплантації, якщо кровотечі немає, переливайте одну дозу тромбоцитів при рівні нижче 10 × 10⁹/л.',
      'After chemotherapy and allogeneic transplantation, in a patient who is not bleeding, give one dose of platelets when the count is below 10 × 10⁹/L.',
      ['utd-plt', 'aabb', 'bsh'],
      'UpToDate 2B, BSH 1B',
    ),
    point(
      'Після автологічної трансплантації та при апластичній анемії настанова AABB/ICTMG 2025 року пропонує не переливати тромбоцити профілактично.',
      'After autologous transplantation and in aplastic anaemia the 2025 AABB/ICTMG guideline suggests not giving prophylactic platelets.',
      ['aabb'],
    ),
    point(
      'Перед процедурами за AABB/ICTMG переливають, якщо тромбоцитів менше ніж: 10 × 10⁹/л для центрального катетера в місці, яке можна притиснути; 20 × 10⁹/л для люмбальної пункції; 50 × 10⁹/л для великої операції. Для операцій на мозку й задньому відділі ока британський орієнтир — 100 × 10⁹/л.',
      'Before procedures AABB/ICTMG transfuses below 10 × 10⁹/L for a central line at a compressible site, 20 × 10⁹/L for a lumbar puncture and 50 × 10⁹/L for major surgery. For surgery on the brain or the back of the eye the British guide is 100 × 10⁹/L.',
      ['aabb', 'bsh'],
    ),
    point(
      'Центральний катетер при пухлинах крові або після трансплантації: якщо протягом наступної доби, ймовірно, знову знадобляться тромбоцити, UpToDate вважає, що може бути доречним вищий поріг, наприклад переливати при рівні нижче 20 × 10⁹/л. Те саме стосується вен, які не можна притиснути рукою, як-от підключичної. Для яремної внутрішньої та стегнової вен звичайний поріг — 10 × 10⁹/л.',
      'Central line in blood cancers or after transplantation: if more platelets will probably be needed within the next day, UpToDate considers that a higher threshold may be appropriate, for example transfusing below 20 × 10⁹/L. The same goes for veins that cannot be pressed by hand, such as the subclavian. For the internal jugular and femoral veins the usual threshold is 10 × 10⁹/L.',
      ['utd-plt'],
    ),
    point(
      'Опромінені еритроцити й тромбоцити потрібні, зокрема, при лімфомі Ходжкіна, після флударабіну, кладрибіну, бендамустину чи пентостатину, після трансплантації, а також завжди для тромбоцитів, підібраних за антигенами тканинної сумісності (HLA). Опромінення запобігає реакції «трансплантат проти хазяїна» від переливання; видалення лейкоцитів його не замінює.',
      'Irradiated red cells and platelets are needed, among others, in Hodgkin lymphoma, after fludarabine, cladribine, bendamustine or pentostatin, after transplantation, and always for platelets matched for tissue antigens (HLA). Irradiation prevents transfusion-associated graft-versus-host disease; leucodepletion does not replace it.',
      ['bsh-irr', 'utd-hct', 'utd-ref'],
    ),
  ],
  remarks: [
    point(
      'Транексамова кислота. UpToDate пише, що її часто застосовують, але доказів при тромбоцитопенії немає. Огляд Cochrane 2026 року (8 досліджень, 1041 учасник) різниці не знайшов: для кровотеч 2-го ступеня й вище відносний ризик 0,89 (95 % довірчий інтервал 0,75–1,05). Ці дослідження вивчали профілактику, а не лікування кровотечі, яка вже почалася.',
      'Tranexamic acid. UpToDate says it is commonly used, but without evidence in thrombocytopenia. The 2026 Cochrane review (8 trials, 1041 participants) found no difference: relative risk of grade 2 or worse bleeding 0.89 (95% confidence interval 0.75–1.05). Those trials studied prevention, not treatment of bleeding already under way.',
      ['utd-ref', 'cochrane'],
    ),
    point(
      'Транексамова кислота разом із концентратом протромбінового комплексу. Тема UpToDate про прямі антикоагулянти допускає обидва засоби, а довідник Lexidrug радить уникати такого поєднання.',
      'Tranexamic acid together with prothrombin complex concentrate. The UpToDate topic on direct oral anticoagulants allows both, while Lexidrug advises avoiding the combination.',
      ['utd-doac', 'lex-txa'],
    ),
    point(
      'Джерела по-різному визначають, коли переливання не спрацювало: UpToDate вважає підозрілим приріст, менший за 10 × 10⁹/л, а британська настанова — менший за 5 × 10⁹/л через 10–60 хвилин, двічі поспіль.',
      'The cut-off for refractoriness differs: UpToDate suspects it when the rise is below 10 × 10⁹/L, the British guideline when it is below 5 × 10⁹/L at 10–60 minutes, twice in a row.',
      ['utd-ref', 'bsh'],
    ),
    point(
      'Фібриноген. UpToDate при масивній кровотечі та дисемінованому внутрішньосудинному згортанні називає межу 1 г/л, а в іншому місці теми про таке згортання — 0,5 г/л. Британська настанова при тяжкій кровотечі під час операції чи після травми — 1,5 г/л.',
      'Fibrinogen. For massive bleeding and disseminated intravascular coagulation UpToDate sets the limit at 1 g/L, and elsewhere in the topic on that coagulation at 0.5 g/L. The British guideline uses 1.5 g/L in severe bleeding around surgery or trauma.',
      ['utd-mt', 'utd-dic', 'bsh'],
    ),
    point(
      'Тромбоцити при масивній кровотечі. UpToDate називає 50 × 10⁹/л, але поки кровотеча активна, допускає вищий поріг — 100 × 10⁹/л. Британська настанова — 50 × 10⁹/л.',
      'Platelets in massive bleeding. UpToDate names 50 × 10⁹/L but allows a higher threshold of 100 × 10⁹/L while the haemorrhage is active. The British guideline says 50 × 10⁹/L.',
      ['utd-mt', 'bsh'],
    ),
    point(
      'Профілактика при гарячці чи сепсисі. UpToDate поріг 10 × 10⁹/л зазвичай не підвищує. Британська настанова дозволяє розглянути 10–20 × 10⁹/л, якщо є додаткові чинники ризику, наприклад сепсис.',
      'Prophylaxis in fever or sepsis. UpToDate generally does not raise the threshold of 10 × 10⁹/L. The British guideline allows 10–20 × 10⁹/L to be considered with extra risk factors such as sepsis.',
      ['utd-plt', 'bsh'],
    ),
    point(
      'Процедури. Британська настанова 2016 року обережніша за AABB/ICTMG: 40 × 10⁹/л для люмбальної пункції і 20 × 10⁹/л для центрального катетера.',
      'Procedures. The 2016 British guideline is more cautious than AABB/ICTMG: 40 × 10⁹/L for a lumbar puncture and 20 × 10⁹/L for a central line.',
      ['bsh', 'aabb'],
    ),
    point(
      'Крововилив у мозок без операції. AABB/ICTMG радить не переливати тромбоцити, якщо їх понад 100 × 10⁹/л. В одному абзаці UpToDate цю пораду надруковано з протилежним знаком, «менше ніж 100». Тут подано за рефератом самої настанови.',
      'Brain haemorrhage without surgery. AABB/ICTMG advises against platelets when the count is above 100 × 10⁹/L. One paragraph of UpToDate prints this advice with the opposite sign, “below 100”. This page follows the abstract of the guideline itself.',
      ['aabb', 'utd-plt'],
    ),
    point(
      'Україна. У Державному реєстрі (вивантаження від 21.12.2026) є протаміну сульфат, Канавіт (вітамін K₁), концентрат протромбінового комплексу (Октаплекс, Уман Комплекс), Праксбайнд (ідаруцизумаб), НовоСевен (фактор VIIa) і Фібрига (концентрат фібриногену). Вікасол — це менадіон, інша речовина, ніж вітамін K₁: дози вище його не стосуються. Андексанету альфа в реєстрі немає.',
      'Ukraine. The State Register (extract of 21 December 2026) lists protamine sulfate, Kanavit (vitamin K₁), prothrombin complex concentrate (Octaplex, Uman Complex), Praxbind (idarucizumab), NovoSeven (factor VIIa) and Fibryga (fibrinogen concentrate). Vikasol is menadione, a different substance from vitamin K₁: the doses above do not apply to it. Andexanet alfa is not registered.',
      ['register'],
    ),
  ],
  links: [
    {
      label: text(
        'Кровотеча при імунній тромбоцитопенії: лікування інше, дивіться гілку «Ургентні ситуації»',
        'Bleeding in immune thrombocytopenia: treated differently, see its branch on emergencies',
      ),
      to: routes.disease('immune-thrombocytopenia'),
    },
    {
      label: text(
        'Гостра промієлоцитарна лейкемія та дисеміноване внутрішньосудинне згортання: що робити одразу',
        'Acute promyelocytic leukaemia and disseminated intravascular coagulation: what to do at once',
      ),
      to: routes.emergency('apl-coagulopathy'),
    },
    {
      label: text('Гостра промієлоцитарна лейкемія', 'Acute promyelocytic leukaemia'),
      to: routes.disease('apl'),
    },
    {
      label: text(
        'Тромботична мікроангіопатія та тромботична тромбоцитопенічна пурпура',
        'Thrombotic microangiopathy and thrombotic thrombocytopenic purpura',
      ),
      to: routes.emergency('thrombotic-microangiopathy'),
    },
  ],
  articles: ['moz', 'uptodate', 'nccn', 'other'],
  sources: [
    {
      id: 'utd-plt',
      name: 'UpToDate: Platelet transfusion: Indications, ordering, and associated risks',
      url: 'https://www.uptodate.com/contents/platelet-transfusion-indications-ordering-and-associated-risks',
      updatedOn: '2026-12-07',
      checkedOn: '2026-12-22',
    },
    {
      id: 'utd-ref',
      name: 'UpToDate: Refractoriness to platelet transfusion',
      url: 'https://www.uptodate.com/contents/refractoriness-to-platelet-transfusion',
      updatedOn: '2026-03-09',
      checkedOn: '2026-12-21',
    },
    {
      id: 'utd-mt',
      name: 'UpToDate: Massive blood transfusion in adolescents and adults',
      url: 'https://www.uptodate.com/contents/massive-blood-transfusion-in-adolescents-and-adults',
      updatedOn: '2026-08-03',
      checkedOn: '2026-12-21',
    },
    {
      id: 'bsh',
      name: 'Estcourt LJ et al. Guidelines for the use of platelet transfusions (British Society for Haematology). Br J Haematol 2017;176:365–94',
      url: 'https://b-s-h.org.uk/guidelines/guidelines/use-of-platelet-transfusions',
      checkedOn: '2026-12-21',
    },
    {
      id: 'aabb',
      name: 'Metcalf RA et al. Platelet transfusion: 2025 AABB and ICTMG guidelines. JAMA 2025;334:606 (abstract)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/40440268/',
      checkedOn: '2026-12-21',
    },
    {
      id: 'utd-ich',
      name: 'UpToDate: Spontaneous intracerebral hemorrhage: Acute treatment and prognosis',
      url: 'https://www.uptodate.com/contents/spontaneous-intracerebral-hemorrhage-acute-treatment-and-prognosis',
      updatedOn: '2026-12-14',
      checkedOn: '2026-12-21',
    },
    {
      id: 'utd-ich-dx',
      name: 'UpToDate: Spontaneous intracerebral hemorrhage: Pathogenesis, clinical features, and diagnosis',
      url: 'https://www.uptodate.com/contents/spontaneous-intracerebral-hemorrhage-pathogenesis-clinical-features-and-diagnosis',
      updatedOn: '2026-05-19',
      checkedOn: '2026-12-21',
    },
    {
      id: 'utd-ich-ac',
      name: 'UpToDate: Hemostatic treatments for anticoagulated patients with intracranial hemorrhage',
      url: 'https://www.uptodate.com/contents/hemostatic-treatments-for-anticoagulated-patients-with-intracranial-hemorrhage',
      updatedOn: '2026-07-02',
      checkedOn: '2026-12-21',
    },
    {
      id: 'utd-dic',
      name: 'UpToDate: Evaluation and management of disseminated intravascular coagulation (DIC) in adults',
      url: 'https://www.uptodate.com/contents/evaluation-and-management-of-disseminated-intravascular-coagulation-dic-in-adults',
      updatedOn: '2026-11-02',
      checkedOn: '2026-12-21',
    },
    {
      id: 'utd-cryo',
      name: 'UpToDate: Cryoprecipitate and fibrinogen concentrate',
      url: 'https://www.uptodate.com/contents/cryoprecipitate-and-fibrinogen-concentrate',
      updatedOn: '2026-05-27',
      checkedOn: '2026-12-21',
    },
    {
      id: 'utd-plasma',
      name: 'UpToDate: Clinical use of plasma components',
      url: 'https://www.uptodate.com/contents/clinical-use-of-plasma-components',
      updatedOn: '2026-07-30',
      checkedOn: '2026-12-21',
    },
    {
      id: 'utd-rbc',
      name: 'UpToDate: Indications and hemoglobin thresholds for RBC transfusion in adults',
      url: 'https://www.uptodate.com/contents/indications-and-hemoglobin-thresholds-for-rbc-transfusion-in-adults',
      updatedOn: '2026-08-07',
      checkedOn: '2026-12-21',
    },
    {
      id: 'utd-doac',
      name: 'UpToDate: Management of bleeding in patients receiving direct oral anticoagulants',
      url: 'https://www.uptodate.com/contents/management-of-bleeding-in-patients-receiving-direct-oral-anticoagulants',
      updatedOn: '2026-09-01',
      checkedOn: '2026-12-21',
    },
    {
      id: 'utd-hep',
      name: 'UpToDate: Heparin and LMW heparin: Dosing and adverse effects',
      url: 'https://www.uptodate.com/contents/heparin-and-lmw-heparin-dosing-and-adverse-effects',
      updatedOn: '2026-12-07',
      checkedOn: '2026-12-21',
    },
    {
      id: 'utd-war',
      name: 'UpToDate: Management of warfarin-associated bleeding or supratherapeutic INR',
      url: 'https://www.uptodate.com/contents/management-of-warfarin-associated-bleeding-or-supratherapeutic-inr',
      updatedOn: '2026-08-03',
      checkedOn: '2026-12-21',
    },
    {
      id: 'utd-ac',
      name: 'UpToDate: Anticoagulation in individuals with thrombocytopenia',
      url: 'https://www.uptodate.com/contents/anticoagulation-in-individuals-with-thrombocytopenia',
      updatedOn: '2026-02-23',
      checkedOn: '2026-12-21',
    },
    {
      id: 'utd-hct',
      name: 'UpToDate: Hematopoietic support after hematopoietic cell transplantation',
      url: 'https://www.uptodate.com/contents/hematopoietic-support-after-hematopoietic-cell-transplantation',
      updatedOn: '2026-11-08',
      checkedOn: '2026-12-21',
    },
    {
      id: 'utd-7a',
      name: 'UpToDate: Recombinant factor VIIa: Administration and adverse effects',
      url: 'https://www.uptodate.com/contents/recombinant-factor-viia-administration-and-adverse-effects',
      updatedOn: '2026-10-08',
      checkedOn: '2026-12-21',
    },
    {
      id: 'lex-txa',
      name: 'UpToDate Lexidrug: Tranexamic acid: Drug information',
      url: 'https://www.uptodate.com/contents/tranexamic-acid-drug-information',
      checkedOn: '2026-12-21',
    },
    {
      id: 'lex-eaca',
      name: 'UpToDate Lexidrug: Aminocaproic acid: Drug information',
      url: 'https://www.uptodate.com/contents/aminocaproic-acid-drug-information',
      checkedOn: '2026-12-21',
    },
    {
      id: 'smpc-txa',
      name: 'Cyklokapron 100 mg/mL: summary of product characteristics (Pfizer, UK)',
      url: 'https://www.medicines.org.uk/emc/product/1077/smpc',
      updatedOn: '2026-12-01',
      checkedOn: '2026-12-21',
    },
    {
      id: 'cochrane',
      name: 'Champaneria R et al. Antifibrinolytics to prevent bleeding in haematological disorders. Cochrane Database Syst Rev 2026, CD009733 (abstract)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/41670018/',
      updatedOn: '2026-02-11',
      checkedOn: '2026-12-21',
    },
    {
      id: 'cci',
      name: 'Evaluation and management of platelet transfusion refractoriness (review, PMC9057673)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9057673',
      checkedOn: '2026-12-21',
    },
    {
      id: 'bsh-irr',
      name: 'Foukaneli T et al. Guidelines on the use of irradiated blood components (British Society for Haematology). Br J Haematol 2020;191:704–24',
      url: 'https://onlinelibrary.wiley.com/doi/full/10.1111/bjh.17015',
      checkedOn: '2026-10-11',
    },
    {
      id: 'eln-apl',
      name: 'ELN 2019: Management of acute promyelocytic leukemia, updated recommendations (Blood 2019;133:1630)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6509567/',
      checkedOn: '2026-12-22',
    },
    {
      id: 'register',
      name: 'Державний реєстр лікарських засобів України, відкриті дані (data.gov.ua)',
      url: 'https://data.gov.ua/dataset/fded13b8-4e2c-4c48-bf14-65d0e3106463',
      updatedOn: '2026-12-21',
      checkedOn: '2026-12-22',
    },
  ],
}

export default entry
