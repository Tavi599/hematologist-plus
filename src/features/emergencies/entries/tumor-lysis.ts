import { text, type Emergency } from '../types'

const CHECKED = '2026-12-21'

const entry: Emergency = {
  id: 'tumor-lysis',
  group: 'metabolic',
  title: text('Синдром лізису пухлини', 'Tumour lysis syndrome'),
  summary: text(
    'Пухлинні клітини масово руйнуються і викидають у кров калій, фосфат і нуклеїнові кислоти, з яких утворюється сечова кислота. Високий калій може зупинити серце, низький кальцій — спричинити судоми, а сечова кислота й фосфат — ушкодити нирки. Найчастіше синдром розвивається після початку лікування, але буває й до нього.',
    'Tumour cells break down in large numbers and release potassium, phosphate and nucleic acids, which turn into uric acid. High potassium can stop the heart, low calcium can cause seizures, and uric acid and phosphate can injure the kidneys. It mostly follows the start of treatment, but can come before it.',
  ),
  keywords: [
    'СЛП',
    'TLS',
    'tumor lysis',
    'лізис пухлини',
    'розпад пухлини',
    'Cairo-Bishop',
    'гіперурикемія',
    'гіперкаліємія',
    'гіперфосфатемія',
    'гіпокальціємія',
    'сечова кислота',
    'расбуриказа',
    'алопуринол',
    'фебуксостат',
    'венетоклакс',
    'hyperuricemia',
    'hyperkalemia',
    'hyperphosphatemia',
    'hypocalcemia',
    'rasburicase',
    'allopurinol',
    'febuxostat',
    'G6PD',
  ],

  suspect: [
    {
      text: text(
        'Думайте про синдром лізису пухлини в кожного, хто щойно почав протипухлинне лікування. За визначенням Каїро–Бішопа зміни в аналізах з’являються в проміжку від 3 днів до початку лікування до 7 днів після нього.',
        'Think of tumour lysis in anyone who has just started anticancer treatment. By the Cairo–Bishop definition the laboratory changes appear between 3 days before and 7 days after it begins.',
      ),
      sources: ['utd-definition', 'bsh'],
    },
    {
      text: text(
        'Найбільший ризик — при лімфомі та лейкемії Беркітта, гострій лімфобластній лейкемії та інших пухлинах, що швидко ростуть, мають велику масу або дуже чутливі до лікування. Синдром описано і після самих лише глюкокортикоїдів, ритуксимабу, венетоклаксу, CAR-T-клітин, біспецифічних антитіл та променевої терапії.',
        'The risk is highest in Burkitt lymphoma and leukaemia, acute lymphoblastic leukaemia and other tumours that grow fast, are bulky or respond very well to treatment. It has also followed glucocorticoids alone, rituximab, venetoclax, CAR T cells, bispecific antibodies and radiotherapy.',
      ),
      sources: ['utd-definition', 'utd-treatment'],
    },
    {
      text: text(
        'При агресивній лімфомі чи гострій лейкемії нирки можуть відмовити ще до лікування. Тоді сечова кислота висока, а фосфат часто нормальний, тому нормальний фосфат не заперечує діагнозу.',
        'In aggressive lymphoma or acute leukaemia the kidneys can fail before any treatment. Uric acid is then high while phosphate is often normal, so a normal phosphate does not rule the diagnosis out.',
      ),
      sources: ['utd-definition'],
    },
    {
      text: text(
        'Скарги неспецифічні: нудота, блювання, пронос, втрата апетиту, млявість, кров у сечі. Судоми в м’язах, тетанія й епілептичний напад змушують думати про низький кальцій, а непритомність, аритмія чи раптова зупинка кровообігу — про небезпечні зміни калію або кальцію.',
        'The complaints are non-specific: nausea, vomiting, diarrhoea, loss of appetite, lethargy, blood in the urine. Muscle cramps, tetany and seizures should make you think of low calcium; syncope, arrhythmia or sudden cardiac arrest, of dangerous changes in potassium or calcium.',
      ),
      sources: ['utd-definition', 'utd-treatment'],
    },
    {
      text: text(
        'Ризик підвищують хвороба нирок, зневоднення, мала кількість сечі, а також висока сечова кислота чи фосфат ще до початку лікування.',
        'Kidney disease, dehydration, low urine output, and a high uric acid or phosphate before treatment all raise the risk.',
      ),
      sources: ['utd-definition'],
    },
  ],

  criteria: [
    {
      text: text(
        'Лабораторний синдром лізису пухлини — це щонайменше дві зміни з чотирьох: сечова кислота 476 мкмоль/л (8 мг/дл) або вище; калій 6,0 ммоль/л або вище; фосфат 1,45 ммоль/л (4,5 мг/дл) або вище; загальний кальцій 1,75 ммоль/л (7 мг/дл) або нижче. Замість порогового значення враховують і зміну на 25 % від вихідного рівня: зростання перших трьох показників або зниження кальцію.',
        'Laboratory tumour lysis syndrome means at least two of four changes: uric acid 476 µmol/L (8 mg/dL) or higher; potassium 6.0 mmol/L or higher; phosphate 1.45 mmol/L (4.5 mg/dL) or higher; total calcium 1.75 mmol/L (7 mg/dL) or lower. A 25% change from baseline counts as well: a rise in the first three or a fall in calcium.',
      ),
      sources: ['utd-treatment', 'utd-definition', 'bsh'],
    },
    {
      text: text(
        'Клінічний синдром лізису пухлини — це лабораторний синдром і щонайменше одна з таких подій: креатинін у 1,5 раза вищий за верхню межу норми або більше, аритмія чи раптова смерть, епілептичний напад. Подію не враховують, якщо її ймовірно спричинили ліки.',
        'Clinical tumour lysis syndrome is the laboratory syndrome plus at least one of these: creatinine 1.5 times the upper limit of normal or more, arrhythmia or sudden death, a seizure. An event does not count if a drug is the probable cause.',
      ),
      sources: ['utd-definition', 'bsh'],
    },
    {
      text: text(
        'Ступінь тяжкості за креатиніном відносно верхньої межі норми: 1-й — у 1,5 раза; 2-й — понад 1,5 і до 3 разів; 3-й — понад 3 і до 6 разів; 4-й — понад 6 разів. Аритмію та судоми оцінюють окремо; аритмія, що загрожує життю, відповідає 4-му ступеню.',
        'Severity by creatinine against the upper limit of normal: grade 1 — 1.5 times; grade 2 — above 1.5 and up to 3 times; grade 3 — above 3 and up to 6 times; grade 4 — above 6 times. Arrhythmia and seizures are graded separately; a life-threatening arrhythmia is grade 4.',
      ),
      sources: ['utd-treatment'],
    },
  ],

  workup: [
    {
      text: text(
        'Терміново визначте калій, фосфат, кальцій, сечову кислоту, креатинін, сечовину та лактатдегідрогеназу (ЛДГ).',
        'Urgently measure potassium, phosphate, calcium, uric acid, creatinine, urea and lactate dehydrogenase (LDH).',
      ),
      sources: ['utd-treatment', 'bsh'],
    },
    {
      text: text(
        'Якщо альбумін низький, загальний кальцій вводить в оману. Визначте іонізований кальцій, а якщо це неможливо, перерахуйте загальний кальцій на альбумін.',
        'When albumin is low, total calcium misleads. Measure ionised calcium, or correct total calcium for albumin if that is not possible.',
      ),
      sources: ['utd-hypocalcemia'],
    },
    {
      text: text(
        'Зніміть електрокардіограму (ЕКГ). При високому калії першими з’являються високі загострені зубці T, далі подовжується інтервал PR, розширюється комплекс QRS і може зникнути зубець P. Низький кальцій подовжує інтервал QT.',
        'Record an electrocardiogram (ECG). With high potassium tall peaked T waves come first, then the PR interval lengthens, the QRS complex widens and the P wave may disappear. Low calcium prolongs the QT interval.',
      ),
      sources: ['utd-hyperkalemia', 'utd-hypocalcemia'],
    },
    {
      text: text(
        'Почніть вимірювати діурез і з’ясуйте, чи немає перешкоди відтоку сечі: її треба усунути до того, як вливати великий об’єм рідини.',
        'Start measuring urine output and look for urinary obstruction: it has to be relieved before large volumes of fluid are given.',
      ),
      sources: ['utd-treatment'],
    },
    {
      text: text(
        'Візьміть кров на активність глюкозо-6-фосфатдегідрогенази до першої дози расбурикази. Якщо цього ферменту бракує, расбуриказа руйнує еритроцити. Найкраще зробити цей аналіз усім ще під час встановлення діагнозу; особливо він важливий людям африканського, середземноморського чи азійського походження та тим, у кого вже був гемоліз від ліків.',
        'Take blood for glucose-6-phosphate dehydrogenase activity before the first dose of rasburicase. If this enzyme is lacking, rasburicase destroys red cells. Ideally everyone is tested at diagnosis; it matters most in people of African, Mediterranean or Asian descent and after any drug-induced haemolysis.',
      ),
      sources: ['bsh', 'utd-treatment'],
    },
    {
      text: text(
        'Якщо хворий уже отримав расбуриказу, кров на сечову кислоту беріть у попередньо охолоджену пробірку з гепарином, одразу ставте її в лід із водою й попередьте лабораторію, що аналіз треба завершити за 4 години. Расбуриказа розщеплює сечову кислоту і в пробірці, тому без льоду результат буде хибно низьким.',
        'Once rasburicase has been given, take blood for uric acid into a pre-chilled heparin tube, put it straight into iced water and tell the laboratory that the assay must be finished within 4 hours. Rasburicase goes on breaking uric acid down in the tube, so without ice the result is falsely low.',
      ),
      sources: ['fasturtec', 'utd-treatment'],
    },
  ],

  algorithm: [
    {
      id: 'assess',
      title: text(
        'Підтвердьте синдром і підключіть монітор',
        'Confirm the syndrome, connect a monitor',
      ),
      timing: text('негайно', 'at once'),
      actions: [
        {
          text: text(
            'Візьміть аналізи та зніміть електрокардіограму (ЕКГ). Якщо калій високий, кальцій низький або порушена функція нирок, почніть безперервне спостереження за серцевим ритмом.',
            'Take the bloods and record an electrocardiogram (ECG). If potassium is high, calcium is low or kidney function is impaired, start continuous rhythm monitoring.',
          ),
          sources: ['utd-treatment'],
        },
        {
          text: text(
            'Припиніть надходження калію та фосфату: приберіть їх з інфузій і призначень, обмежте в харчуванні.',
            'Stop potassium and phosphate coming in: take them out of the infusions and prescriptions and limit them in the diet.',
          ),
          sources: ['utd-treatment', 'bsh'],
        },
        {
          text: text(
            'Перегляньте всі ліки. Нестероїдні протизапальні засоби, інгібітори ангіотензинперетворювального ферменту, сартани та калійзберігальні діуретики підвищують калій або шкодять ниркам.',
            'Go through all the medicines. Non-steroidal anti-inflammatory drugs, angiotensin-converting enzyme inhibitors, angiotensin receptor blockers and potassium-sparing diuretics raise potassium or harm the kidneys.',
          ),
          sources: ['bsh', 'utd-hyperkalemia'],
        },
        {
          text: text(
            'Якщо синдром уже клінічний, одразу зв’яжіться з нефрологом і відділенням інтенсивної терапії: може знадобитися діаліз.',
            'If the syndrome is already clinical, contact the nephrologist and the intensive care unit straight away: dialysis may be needed.',
          ),
          sources: ['utd-treatment', 'bsh'],
        },
      ],
    },
    {
      id: 'potassium',
      title: text('Знизьте калій', 'Bring potassium down'),
      timing: text('негайно', 'at once'),
      actions: [
        {
          text: text(
            'Почніть з калію, бо він може раптово зупинити серце. Поки пухлина розпадається, калій зростає швидко, тому діяти треба за нижчих цифр, ніж зазвичай.',
            'Start with potassium, because it can suddenly stop the heart. While the tumour is breaking down it climbs fast, so act at lower figures than usual.',
          ),
          sources: ['utd-treatment', 'utd-hyperkalemia'],
        },
      ],
      branches: [
        {
          condition: text(
            'Є зміни на електрокардіограмі, слабкість м’язів чи аритмія, або калій понад 6,5 ммоль/л',
            'Electrocardiogram changes, muscle weakness or arrhythmia, or potassium above 6.5 mmol/L',
          ),
          actions: [
            {
              text: text(
                'Якщо ЕКГ змінена через калій, введіть 1 г кальцію глюконату (10 мл 10 % розчину) внутрішньовенно за 2–3 хвилини під контролем монітора. Кальцій захищає серце, але калію не знижує; діє він 30–60 хвилин. Якщо зміни на ЕКГ не зникли, повторіть дозу через 5 хвилин. Частина експертів вводить кальцій усім, у кого калій понад 6,5 ммоль/л, навіть без змін на ЕКГ.',
                'If the ECG is changed by potassium, give 1 g of calcium gluconate (10 mL of a 10% solution) intravenously over 2–3 minutes on a monitor. Calcium protects the heart but does not lower potassium; it works for 30–60 minutes. If the ECG changes persist, repeat the dose after 5 minutes. Some experts give calcium to everyone with potassium above 6.5 mmol/L, even with a normal ECG.',
              ),
              sources: ['utd-hyperkalemia'],
            },
            {
              text: text(
                'Одразу після цього введіть внутрішньовенно 10 одиниць інсуліну короткої дії і 25 г глюкози. Калій почне знижуватися через 10–20 хвилин; загалом він знизиться на 0,5–1,2 ммоль/л, а дія триватиме 4–6 годин. Якщо глюкоза крові 13,9 ммоль/л або вища, вводьте інсулін без глюкози.',
                'Straight after it give 10 units of short-acting insulin and 25 g of glucose intravenously. Potassium starts to fall in 10–20 minutes; it falls by 0.5–1.2 mmol/L in all and the effect lasts 4–6 hours. If blood glucose is 13.9 mmol/L or higher, give insulin without glucose.',
              ),
              sources: ['utd-hyperkalemia'],
            },
            {
              text: text(
                'Ці ліки лише дають виграш у часі, бо калій залишається в організмі. Одночасно починайте його виводити: при тяжкому порушенні функції нирок потрібен гемодіаліз, а якщо нирки працюють — інфузія і фуросемід. Сам лише фуросемід недостатній.',
                'These drugs only buy time, because the potassium stays in the body. Start removing it in parallel: haemodialysis when kidney function is severely impaired, fluids and furosemide when the kidneys work. Furosemide alone is not enough.',
              ),
              sources: ['utd-hyperkalemia'],
            },
          ],
          next: 'fluids',
        },
        {
          condition: text(
            'Калій понад 5,5 ммоль/л, а функція нирок значно порушена',
            'Potassium above 5.5 mmol/L with markedly impaired kidneys',
          ),
          actions: [
            {
              text: text(
                'У частини таких хворих високий калій теж лікують як невідкладний стан, навіть якщо скарг немає, адже пухлина продовжує розпадатися і калій може швидко зрости. Обговоріть це з нефрологом зараз, разом із питанням про діаліз.',
                'In some of these patients high potassium is also treated as an emergency, even without symptoms, because the tumour goes on breaking down and potassium can climb fast. Discuss this with the nephrologist now, together with dialysis.',
              ),
              sources: ['utd-hyperkalemia', 'utd-dialysis'],
            },
          ],
          next: 'fluids',
        },
        {
          condition: text(
            'Калій нижчий, електрокардіограма без змін',
            'Potassium lower than that, electrocardiogram unchanged',
          ),
          actions: [
            {
              text: text(
                'Продовжуйте спостереження й повторюйте калій кожні 4–6 годин.',
                'Keep watching and repeat potassium every 4–6 hours.',
              ),
              sources: ['utd-treatment'],
            },
          ],
          next: 'fluids',
        },
      ],
    },
    {
      id: 'fluids',
      title: text('Почніть внутрішньовенну гідратацію', 'Start intravenous fluids'),
      timing: text('одразу', 'straight away'),
      actions: [
        {
          text: text(
            'Почніть із 3 л/м² на добу, якщо дозволяють нирки й серце. Рідина розбавляє сечову кислоту й фосфат і не дає їм випасти кристалами в нирках.',
            'Begin with 3 L/m² a day if the kidneys and the heart allow it. Fluid dilutes uric acid and phosphate and keeps them from crystallising in the kidneys.',
          ),
          grade: 'BSH 1B',
          sources: ['bsh', 'utd-treatment'],
        },
        {
          text: text(
            'Змінюйте швидкість так, щоб діурез був близько 100 мл/м² на годину (UpToDate: 80–100 мл/м², або 2 мл/кг на годину).',
            'Adjust the rate to keep urine output at about 100 mL/m² an hour (UpToDate: 80–100 mL/m², or 2 mL/kg an hour).',
          ),
          grade: 'BSH 1B',
          sources: ['bsh', 'utd-treatment'],
        },
        {
          text: text(
            'Беріть розчини без калію та кальцію. Якщо хворий зневоднений або має низький натрій, почніть з ізотонічного розчину, наприклад 0,9 % натрію хлориду.',
            'Use fluids without potassium or calcium. If the patient is dehydrated or has a low sodium, begin with an isotonic fluid such as 0.9% sodium chloride.',
          ),
          sources: ['utd-treatment'],
        },
        {
          text: text(
            'Стежте за набряками, масою тіла й диханням. Якщо сечі мало або рідина затримується, можна додати фуросемід: він збільшує діурез і виводить калій. Перед цим переконайтеся, що немає зневоднення й перешкоди відтоку сечі.',
            'Watch for oedema, weight gain and breathing trouble. If urine output is low or fluid is being retained, furosemide can be added: it increases urine output and removes potassium. First make sure there is neither dehydration nor obstruction.',
          ),
          sources: ['utd-treatment', 'bsh'],
        },
        {
          text: text(
            'Якщо при лейкемії лейкоцити дуже високі, а гемоглобін низький, вливайте рідину обережно: велика кількість рідини ще більше розбавить кров і посилить анемію.',
            'Be careful when a leukaemic white cell count is high and haemoglobin low: a lot of fluid dilutes the blood further and worsens the anaemia.',
          ),
          sources: ['bsh'],
        },
      ],
    },
    {
      id: 'uric-acid',
      title: text('Знизьте сечову кислоту', 'Lower uric acid'),
      timing: text('одразу', 'at once'),
      actions: [
        {
          text: text(
            'Расбуриказа розщеплює сечову кислоту, яка вже є в крові, і діє за кілька годин. Алопуринол лише зупиняє утворення нової й наявної не прибирає.',
            'Rasburicase breaks down the uric acid already in the blood and works within hours. Allopurinol only stops new uric acid forming and does not clear what is there.',
          ),
          sources: ['utd-treatment', 'fasturtec'],
        },
      ],
      branches: [
        {
          condition: text(
            'Расбурикази немає (так у нашому відділенні), є дефіцит ферменту або раніше була тяжка реакція на неї',
            'No rasburicase (as in our department), enzyme deficiency, or a past severe reaction to it',
          ),
          actions: [
            {
              text: text(
                'Призначте алопуринол або фебуксостат і продовжуйте гідратацію. Дози наведено нижче, у списку препаратів.',
                'Give allopurinol or febuxostat and continue the fluids. The doses are in the drug list below.',
              ),
              sources: ['utd-treatment', 'bsh'],
            },
            {
              text: text(
                'Ці препарати діють повільніше й не прибирають сечової кислоти, яка вже є в крові. Тому обговоріть діаліз раніше: гемодіаліз добре її виводить.',
                'These drugs act more slowly and do not clear the uric acid already in the blood. So talk about dialysis earlier: haemodialysis clears it well.',
              ),
              sources: ['utd-treatment', 'bsh'],
            },
          ],
          next: 'phosphate-calcium',
        },
        {
          condition: text(
            'Расбуриказа є, дефіциту глюкозо-6-фосфатдегідрогенази немає',
            'Rasburicase is at hand, no glucose-6-phosphate dehydrogenase deficiency',
          ),
          actions: [
            {
              text: text(
                'Введіть расбуриказу 0,2 мг/кг внутрішньовенно за 30 хвилин, не пізніше ніж за годину від призначення. Британське товариство гематологів радить повторювати цю дозу щодня; часто вистачає 3–5 днів, найбільше — 7. Тривалість визначають за сечовою кислотою та станом хворого.',
                'Give rasburicase 0.2 mg/kg intravenously over 30 minutes, within an hour of prescribing. The British Society for Haematology repeats this dose daily; 3–5 days are often enough, 7 is the maximum. Uric acid and the patient’s condition decide how long.',
              ),
              grade: 'BSH 1B',
              sources: ['bsh', 'fasturtec'],
            },
            {
              text: text(
                'Припиніть алопуринол, щойно почали расбуриказу. Повернути його можна через 24 години після останньої її дози.',
                'Stop allopurinol as soon as rasburicase is started. It can be resumed 24 hours after the last dose of rasburicase.',
              ),
              grade: 'BSH 2C',
              sources: ['bsh'],
            },
          ],
          next: 'phosphate-calcium',
        },
        {
          condition: text(
            'Расбуриказа є, але результату на дефіцит ферменту ще немає, а чекати небезпечно',
            'Rasburicase is at hand, the enzyme result is not back and waiting is dangerous',
          ),
          actions: [
            {
              text: text(
                'У дуже тяжкому стані расбуриказу можна ввести, не чекаючи результату. Рішення ухвалює старший лікар, який відповідає за хворого, зваживши користь і ризик.',
                'In a very unwell patient rasburicase may be given without waiting for the result. The senior doctor responsible for the patient decides, weighing benefit against risk.',
              ),
              grade: 'BSH 2C',
              sources: ['bsh'],
            },
            {
              text: text(
                'Якщо дефіцит ферменту ймовірний через походження хворого, UpToDate пропонує одну малу дозу: 0,02–0,05 мг/кг, не більше 3 мг, за 30 хвилин. Інший вибір — алопуринол або фебуксостат: вони безпечніші, але повільніші. Гемодіаліз має бути напоготові на випадок тяжкого гемолізу. Наступну дозу вводьте, лише якщо немає ознак гемолізу й метгемоглобінемії.',
                'If ancestry makes the deficiency likely, UpToDate offers one small dose: 0.02–0.05 mg/kg, no more than 3 mg, over 30 minutes. The other choice is allopurinol or febuxostat: safer but slower. Haemodialysis must be at hand in case of severe haemolysis. Give another dose only if there is no sign of haemolysis or methaemoglobinaemia.',
              ),
              sources: ['utd-treatment'],
            },
          ],
          next: 'phosphate-calcium',
        },
      ],
    },
    {
      id: 'phosphate-calcium',
      title: text(
        'Знизьте фосфат і вирішіть, чи потрібен кальцій',
        'Lower phosphate and decide whether calcium is needed',
      ),
      actions: [
        {
          text: text(
            'Високий фосфат знижують насамперед гідратацією. Препарати, що зв’язують фосфат у кишечнику, допомагають мало, бо він надходить із клітин пухлини, а не з їжі.',
            'High phosphate is lowered first of all with fluids. Drugs that bind phosphate in the gut help little, because it comes from tumour cells and not from food.',
          ),
          sources: ['bsh', 'utd-treatment'],
        },
        {
          text: text(
            'Кальцій знижується через високий фосфат. Введений кальцій сполучається з фосфатом і випадає в осад у нирках та серці, тому рішення вводити кальцій залежить від симптомів, а не лише від цифри в аналізі.',
            'Calcium falls because phosphate is high. Calcium that is given binds phosphate and precipitates in the kidneys and heart, so symptoms decide, not the figure alone.',
          ),
          sources: ['utd-treatment', 'utd-definition'],
        },
      ],
      branches: [
        {
          condition: text('Кальцій низький, симптомів немає', 'Calcium low, no symptoms'),
          actions: [
            {
              text: text(
                'Не вводьте кальцію. Знижуйте фосфат і повторюйте аналізи.',
                'Do not give calcium. Bring phosphate down and repeat the tests.',
              ),
              sources: ['utd-treatment', 'utd-hypocalcemia'],
            },
          ],
          next: 'dialysis',
        },
        {
          condition: text(
            'Тетанія, судоми або аритмія через низький кальцій',
            'Tetany, seizures or arrhythmia from low calcium',
          ),
          actions: [
            {
              text: text(
                'Введіть 1 г кальцію глюконату (10 мл 10 % розчину) внутрішньовенно у велику вену, не швидше за 50–100 мг на хвилину, тобто щонайменше за 10–20 хвилин, під контролем ЕКГ. При таких тяжких симптомах робіть це за будь-якого рівня фосфату.',
                'Give 1 g of calcium gluconate (10 mL of a 10% solution) intravenously into a large vein, no faster than 50–100 mg a minute, that is over at least 10–20 minutes, with ECG monitoring. With symptoms this severe do so whatever the phosphate is.',
              ),
              sources: ['utd-treatment', 'bsh'],
            },
            {
              text: text(
                'Якщо симптоми або зміни на ЕКГ не минули, дозу можна повторити через 5–10 хвилин. Мета — найменша доза, яка знімає симптоми, а не нормальний кальцій в аналізі.',
                'If symptoms or ECG changes persist, the dose may be repeated after 5–10 minutes. The aim is the smallest dose that relieves the symptoms, not a normal calcium on paper.',
              ),
              sources: ['utd-treatment'],
            },
          ],
          next: 'dialysis',
        },
      ],
    },
    {
      id: 'dialysis',
      title: text('Вирішіть, чи потрібен діаліз', 'Decide whether dialysis is needed'),
      timing: text('після кожних аналізів', 'after every set of results'),
      actions: [
        {
          text: text(
            'При лізисі пухлини діаліз починають раніше, ніж при інших ушкодженнях нирок: клітини руйнуються далі, і калій може підскочити непередбачувано, особливо коли сечі мало.',
            'In tumour lysis dialysis is started earlier than in other kidney injury: cells go on breaking down and potassium can jump unpredictably, above all when there is little urine.',
          ),
          grade: 'BSH 1B',
          sources: ['bsh', 'utd-treatment'],
        },
      ],
      branches: [
        {
          condition: text('Є показання до діалізу', 'Dialysis is indicated'),
          actions: [
            {
              text: text(
                'Телефонуйте нефрологу або до відділення інтенсивної терапії зараз, не чекаючи наступних аналізів. Показання перелічено нижче на цій сторінці.',
                'Call the nephrologist or the intensive care unit now, without waiting for the next results. The indications are listed further down this page.',
              ),
              sources: ['utd-dialysis', 'bsh'],
            },
          ],
          next: 'monitor',
        },
        {
          condition: text('Показань немає', 'Not indicated'),
          actions: [
            {
              text: text(
                'Продовжуйте гідратацію, знижуйте сечову кислоту й поверніться до цього питання після наступних аналізів.',
                'Continue the fluids, keep lowering uric acid, and come back to this question after the next results.',
              ),
              sources: ['bsh', 'utd-treatment'],
            },
          ],
          next: 'monitor',
        },
      ],
    },
    {
      id: 'monitor',
      title: text('Повторюйте аналізи, доки лізис не мине', 'Repeat the tests until lysis is over'),
      timing: text('кожні 4–6 годин', 'every 4–6 hours'),
      actions: [
        {
          text: text(
            'Кожні 4–6 годин перевіряйте калій, фосфат, кальцій, сечову кислоту, креатинін і діурез. Після кожних аналізів повертайтеся до кроків про калій, кальцій і діаліз.',
            'Every 4–6 hours check potassium, phosphate, calcium, uric acid, creatinine and urine output. After each set go back to the steps on potassium, calcium and dialysis.',
          ),
          sources: ['utd-treatment'],
        },
        {
          text: text(
            'Гідратацію припиняйте не раніше, ніж сечова кислота й фосфат нормалізуються, більша частина пухлини зникне, а хворий питиме сам і виділятиме достатньо сечі.',
            'Keep the fluids going until uric acid and phosphate are normal, most of the tumour mass has gone, and the patient passes enough urine on oral fluids.',
          ),
          sources: ['utd-treatment'],
        },
        {
          text: text(
            'Коли сечова кислота нормалізувалася, припиніть расбуриказу й перейдіть на алопуринол.',
            'When uric acid is normal, stop rasburicase and change to allopurinol.',
          ),
          sources: ['utd-treatment'],
        },
        {
          text: text(
            'Чітко передайте хворого черговій зміні: скажіть, що в нього лізис пухлини або високий ризик, і що саме робити далі.',
            'Hand the patient over clearly to the team on call: say that they have tumour lysis or are at high risk, and what has to be done next.',
          ),
          grade: 'BSH 2C',
          sources: ['bsh'],
        },
      ],
    },
  ],

  drugs: [
    {
      name: text('Расбуриказа', 'Rasburicase'),
      dose: text(
        'Лікування: 0,2 мг/кг внутрішньовенно за 30 хвилин один раз на добу, до 7 днів (в інструкції США — до 5 днів). Запобігання при високому ризику в дорослих: може вистачити однієї дози 3 мг; сечову кислоту перевіряють через 4–6 годин і, якщо вона досі висока, вводять наступну дозу.',
        'Treatment: 0.2 mg/kg intravenously over 30 minutes once a day for up to 7 days (up to 5 days in the US label). Prevention in high-risk adults: a single 3 mg dose may be enough; uric acid is checked after 4–6 hours and another dose given if it is still high.',
      ),
      note: text(
        'Флакони по 1,5 і 7,5 мг розчиняють доданим розчинником, не струшуючи, і доводять 0,9 % розчином натрію хлориду до 50 мл. Вводять окремою лінією або промивають її до і після. При порушенні функції нирок чи печінки дозу не змінюють. Не можна при дефіциті глюкозо-6-фосфатдегідрогенази та якщо расбуриказа вже спричиняла анафілаксію, гемоліз або метгемоглобінемію. Якщо така реакція виникла, припиніть препарат негайно й назавжди. При повторному курсі анафілаксія трапляється частіше.',
        'Dissolve the 1.5 and 7.5 mg vials in the solvent supplied, without shaking, and make up to 50 mL with 0.9% sodium chloride. Use a separate line or flush it before and after. No dose change in kidney or liver impairment. Contraindicated in glucose-6-phosphate dehydrogenase deficiency and after anaphylaxis, haemolysis or methaemoglobinaemia with rasburicase. If such a reaction occurs, stop the drug at once and for good. Anaphylaxis is more common on a repeat course.',
      ),
      sources: ['bsh', 'utd-treatment', 'fasturtec', 'elitek'],
      drugId: 'rasburicase',
    },
    {
      name: text('Алопуринол', 'Allopurinol'),
      dose: text(
        '100 мг/м² всередину кожні 8 годин, не більше 800 мг на добу (UpToDate), або 300 мг один раз на добу (Британське товариство гематологів). Почати за 24–48 годин до хіміотерапії, щонайпізніше за 12 годин.',
        '100 mg/m² by mouth every 8 hours, no more than 800 mg a day (UpToDate), or 300 mg once a day (British Society for Haematology). Start 24–48 hours before chemotherapy, 12 hours before at the latest.',
      ),
      note: text(
        'При кліренсі креатиніну 10–20 мл/хв — 200 мг на добу, 3–10 мл/хв — не більше 100 мг на добу, менше 3 мл/хв — не більше 100 мг на прийом із довшими інтервалами. Якщо сечова кислота до лікування вже 476 мкмоль/л або вища, джерела радять расбуриказу, а не алопуринол; якщо її немає, давайте алопуринол і раніше обговоріть діаліз. Дозу меркаптопурину чи азатіоприну зменшують до третини або чверті. Взаємодіє з циклофосфамідом, бендамустином, високими дозами метотрексату, амоксициліном, ампіциліном і діуретиками. При появі висипу припиніть: можлива тяжка реакція шкіри.',
        'Creatinine clearance 10–20 mL/min — 200 mg a day; 3–10 mL/min — no more than 100 mg a day; below 3 mL/min — no more than 100 mg a dose at longer intervals. If uric acid is already 476 µmol/L or higher before treatment, the sources advise rasburicase, not allopurinol; without it give allopurinol and discuss dialysis earlier. Cut mercaptopurine or azathioprine to a third or a quarter of the dose. Interacts with cyclophosphamide, bendamustine, high-dose methotrexate, amoxicillin, ampicillin and diuretics. Stop it if a rash appears: a severe skin reaction is possible.',
      ),
      sources: ['utd-treatment', 'bsh', 'allopurinol-label'],
      drugId: 'allopurinol',
    },
    {
      name: text('Фебуксостат', 'Febuxostat'),
      dose: text(
        '120 мг всередину один раз на добу: почати за 2 дні до хіміотерапії, приймати щонайменше 7 днів, за потреби до 9 (інструкція ЄС; ту саму дозу дає Британське товариство гематологів). UpToDate наводить 40 мг один раз на добу.',
        '120 mg by mouth once a day: start 2 days before chemotherapy, take for at least 7 days and up to 9 if needed (EU label; the British Society for Haematology gives the same dose). UpToDate gives 40 mg once a day.',
      ),
      note: text(
        'Заміна для тих, хто не переносить алопуринолу, коли расбуриказа протипоказана або її немає. Не поєднуйте з азатіоприном і меркаптопурином. Обережно при тяжких хворобах серця; під час запобігання лізису інструкція ЄС радить стежити за роботою серця. При легкому й помірному порушенні функції нирок дозу не змінюють; при кліренсі креатиніну до 30 мл/хв препарат вивчено недостатньо.',
        'A substitute for those who cannot take allopurinol when rasburicase is contraindicated or unavailable. Do not combine with azathioprine or mercaptopurine. Caution in major heart disease; when it is used to prevent lysis the EU label asks for cardiac monitoring. No dose change in mild or moderate kidney impairment; below 30 mL/min it has not been studied enough.',
      ),
      sources: ['febuxostat-label', 'bsh', 'utd-treatment'],
    },
    {
      name: text('Кальцію глюконат, 10 % розчин', 'Calcium gluconate, 10% solution'),
      dose: text(
        '1 г (10 мл) внутрішньовенно. При змінах на електрокардіограмі через високий калій — за 2–3 хвилини, повторити через 5 хвилин, якщо зміни не зникли. При тетанії, судомах чи аритмії через низький кальцій — не швидше за 50–100 мг на хвилину, повторити через 5–10 хвилин, якщо симптоми не минули.',
        '1 g (10 mL) intravenously. For electrocardiogram changes from high potassium — over 2–3 minutes, repeated after 5 minutes if they persist. For tetany, seizures or arrhythmia from low calcium — no faster than 50–100 mg a minute, repeated after 5–10 minutes if the symptoms persist.',
      ),
      note: text(
        'Лише під контролем монітора. Не змішуйте з натрію гідрокарбонатом і не вводьте тією самою лінією: випаде осад. Поза веною концентрований кальцій може спричинити некроз тканин, тому беріть велику вену.',
        'Only on a monitor. Never mix with sodium bicarbonate or run through the same line: it precipitates. Concentrated calcium outside the vein can cause tissue necrosis, so use a large one.',
      ),
      sources: ['utd-hyperkalemia', 'utd-treatment'],
    },
    {
      name: text('Інсулін короткої дії з глюкозою', 'Short-acting insulin with glucose'),
      dose: text(
        '10 одиниць внутрішньовенно болюсом і одразу 25 г глюкози (50 мл 50 % розчину; за розрахунком це 62,5 мл 40 %). Далі 10 % глюкоза 50–75 мл на годину.',
        '10 units as an intravenous bolus, then at once 25 g of glucose (50 mL of a 50% solution; by calculation 62.5 mL of 40%). Then 10% glucose at 50–75 mL an hour.',
      ),
      note: text(
        'Глюкозу крові вимірюйте щогодини протягом 5–6 годин: гіпоглікемія часто настає через годину й пізніше, особливо при хворих нирках. Калій перевірте через 1–2 години. Якщо калій не вдається вивести одразу, введення повторюють кожні 2–4 години.',
        'Measure blood glucose every hour for 5–6 hours: hypoglycaemia often comes an hour later or more, especially with diseased kidneys. Check potassium after 1–2 hours. If potassium cannot be removed straight away, the dose is repeated every 2–4 hours.',
      ),
      sources: ['utd-hyperkalemia'],
    },
    {
      name: text('Сальбутамол через небулайзер', 'Nebulised salbutamol'),
      dose: text(
        '10–20 мг у 4 мл 0,9 % розчину натрію хлориду, вдихати 10–20 хвилин.',
        '10–20 mg in 4 mL of saline, inhaled over 10–20 minutes.',
      ),
      note: text(
        'Лише на додачу до кальцію та інсуліну, не замість них. Найбільша дія — через 90 хвилин. Доза в 4–8 разів більша за звичну при бронхоспазмі. Уникайте при активній ішемічній хворобі серця.',
        'Only in addition to calcium and insulin, never instead. The peak effect is at 90 minutes. The dose is 4–8 times the usual one for bronchospasm. Avoid in active coronary disease.',
      ),
      sources: ['utd-hyperkalemia', 'utd-treatment'],
    },
    {
      name: text('Фуросемід', 'Furosemide'),
      dose: text(
        '40 мг внутрішньовенно кожні 12 годин або тривалою інфузією, якщо функція нирок збережена.',
        '40 mg intravenously every 12 hours, or as a continuous infusion, if kidney function is preserved.',
      ),
      note: text(
        'Спочатку відновіть об’єм рідини. Протипоказаний при зневодненні та перешкоді відтоку сечі. При порушеній функції нирок дозу добирають окремо.',
        'Restore the fluid volume first. Contraindicated in dehydration and urinary obstruction. In kidney impairment the dose is chosen individually.',
      ),
      sources: ['utd-hyperkalemia', 'utd-treatment'],
      drugId: 'furosemide',
    },
    {
      name: text('Натрію гідрокарбонат', 'Sodium bicarbonate'),
      dose: text(
        'Лише при метаболічному ацидозі: ізотонічний розчин, 150 ммоль в 1 л 5 % глюкози за 2–4 години.',
        'Only in metabolic acidosis: an isotonic solution, 150 mmol in 1 L of 5% glucose over 2–4 hours.',
      ),
      note: text(
        'Калій знижує слабко, тому не може бути єдиним засобом. Переконайтеся, що хворий перенесе такий об’єм рідини. Щоб олужнити сечу, його не призначають.',
        'It lowers potassium only weakly, so it cannot be the sole treatment. Make sure the patient can tolerate the volume. It is not given to alkalinise the urine.',
      ),
      sources: ['utd-hyperkalemia', 'utd-treatment'],
    },
    {
      name: text('Севеламер (зв’язує фосфат)', 'Sevelamer (phosphate binder)'),
      dose: text(
        '800–1600 мг всередину під час кожного прийому їжі, якщо фосфат 2,1 ммоль/л (6,5 мг/дл) або вищий.',
        '800–1600 mg by mouth with each meal when phosphate is 2.1 mmol/L (6.5 mg/dL) or higher.',
      ),
      note: text(
        'Зв’язує фосфат з їжі, тому не замінює гідратації та діалізу.',
        'It binds phosphate from food, so it does not replace fluids or dialysis.',
      ),
      sources: ['utd-treatment', 'bsh'],
    },
  ],

  escalate: [
    {
      text: text(
        'Терміновий діаліз потрібен, якщо калій понад 6,5 ммоль/л або швидко зростає, діуретики не допомагають при перевантаженні рідиною, pH нижчий за 7,1 попри лікування або є явні ознаки уремії: перикардит чи порушення свідомості.',
        'Dialysis is urgent if potassium is above 6.5 mmol/L or rising fast, diuretics fail in fluid overload, pH is below 7.1 despite treatment, or there are overt signs of uraemia: pericarditis or altered consciousness.',
      ),
      sources: ['utd-dialysis'],
    },
    {
      text: text(
        'Не чекайте на ці межі, якщо нирки ушкоджені й швидко не відновляться: поки пухлина розпадається, діаліз починають уже за калію понад 5,5 ммоль/л, а також за pH нижче 7,15 чи стійкої затримки рідини попри лікування.',
        'Do not wait for these limits if the kidneys are injured and will not recover soon: while the tumour is breaking down dialysis is started at a potassium above 5.5 mmol/L already, and at a pH below 7.15 or persistent fluid retention despite treatment.',
      ),
      sources: ['utd-dialysis'],
    },
    {
      text: text(
        'Рано обговоріть діаліз із нефрологом чи реаніматологом, якщо нирки ушкоджені або сечі стало значно менше, а висока сечова кислота, високий фосфат чи низький кальцій не піддаються лікуванню.',
        'Discuss dialysis early with a nephrologist or intensivist if the kidneys are injured or urine output has dropped markedly while high uric acid, high phosphate or low calcium does not respond to treatment.',
      ),
      sources: ['bsh'],
    },
    {
      text: text(
        'Добуток кальцію на фосфат 70 мг²/дл² або більше (за перерахунком близько 5,6 ммоль²/л²) теж може бути підставою для діалізу. Уже понад 60 мг²/дл² (близько 4,8 ммоль²/л²) зростає ризик, що фосфат кальцію випаде в нирках.',
        'A calcium–phosphate product of 70 mg²/dL² or more (about 5.6 mmol²/L² by conversion) can also be a reason for dialysis. Above 60 mg²/dL² (about 4.8 mmol²/L²) calcium phosphate is more likely to precipitate in the kidneys.',
      ),
      sources: ['utd-definition'],
    },
    {
      text: text(
        'Після гемодіалізу калій і фосфат часто знову зростають, бо надходять із клітин. Тому гемодіаліз нерідко повторюють кожні 12–24 години або обирають безперервний метод, зокрема коли гемодинаміка нестабільна.',
        'After haemodialysis potassium and phosphate often rise again as they leave the cells. Haemodialysis is therefore frequently repeated every 12–24 hours, or a continuous method is chosen, for example when haemodynamics are unstable.',
      ),
      sources: ['utd-treatment', 'utd-hyperkalemia', 'bsh'],
    },
    {
      text: text(
        'Починайте протипухлинне лікування у відділенні інтенсивної терапії або там, звідки туди можна швидко перевести, якщо в хворого лейкемія Беркітта чи поширена лімфома Беркітта, порушена функція нирок, є інші тяжкі хвороби або сечова кислота, калій чи фосфат підвищені ще до лікування.',
        'Start anticancer treatment in intensive care, or where a quick transfer there is possible, if the patient has Burkitt leukaemia or advanced Burkitt lymphoma, impaired kidneys, other serious illness, or a uric acid, potassium or phosphate that is high before treatment.',
      ),
      sources: ['utd-treatment'],
    },
  ],

  avoid: [
    {
      text: text(
        'Не вводьте кальцію лише через низьку цифру в аналізі: при високому фосфаті він випаде в осад у нирках і серці.',
        'Do not give calcium for a low figure alone: with high phosphate it precipitates in the kidneys and the heart.',
      ),
      sources: ['utd-treatment', 'utd-hypocalcemia'],
    },
    {
      text: text(
        'Не олужнюйте сечу. Користі не доведено, а в лужній сечі легше випадає фосфат кальцію; алкалоз до того ж підвищує ризик тетанії та аритмії. Гідрокарбонат залишають для тяжкого метаболічного ацидозу.',
        'Do not alkalinise the urine. No benefit has been shown, and calcium phosphate precipitates more easily in alkaline urine; alkalosis also raises the risk of tetany and arrhythmia. Bicarbonate is kept for severe metabolic acidosis.',
      ),
      sources: ['utd-treatment', 'bsh'],
    },
    {
      text: text(
        'Не вірте низькій сечовій кислоті після расбурикази, якщо пробірка не стояла в льоду.',
        'Do not trust a low uric acid after rasburicase if the tube was not kept on ice.',
      ),
      sources: ['utd-treatment', 'fasturtec', 'bsh'],
    },
    {
      text: text(
        'Не додавайте калію в інфузії. Розчин Гартмана і Плазма-Літ теж містять калій, тож будьте з ними обережні.',
        'Do not add potassium to the infusions. Hartmann’s solution and Plasma-Lyte contain potassium too, so be careful with them.',
      ),
      sources: ['bsh'],
    },
    {
      text: text(
        'Не лікуйте невідкладну гіперкаліємію самим лише кальцієм, гідрокарбонатом, сальбутамолом або фуросемідом: жодного з них окремо не досить.',
        'Do not treat a hyperkalaemic emergency with calcium, bicarbonate, salbutamol or furosemide alone: none of them is enough by itself.',
      ),
      sources: ['utd-hyperkalemia'],
    },
    {
      text: text(
        'Не проводьте лейкаферез заради запобігання лізису: доказів, що він знижує цей ризик, немає.',
        'Do not use leukapheresis to prevent tumour lysis: there is no evidence that it lowers this risk.',
      ),
      sources: ['bsh'],
    },
    {
      text: text(
        'Не вливайте великих об’ємів, доки не усунуто перешкоду відтоку сечі. При ушкоджених нирках або хворому серці, а надто при набряках, така інфузія може призвести до небезпечного перевантаження рідиною.',
        'Do not run in large volumes until urinary obstruction is relieved. With injured kidneys or a diseased heart, all the more with oedema, such infusion can cause dangerous fluid overload.',
      ),
      sources: ['utd-treatment'],
    },
  ],

  monitoring: [
    {
      text: text(
        'Високий ризик: аналізи й огляд кожні 4–6 годин від початку лікування. Інтервали збільшують, коли лактатдегідрогеназа (ЛДГ) і сечова кислота нормалізуються.',
        'High risk: bloods and review every 4–6 hours from the start of treatment. Intervals are lengthened as lactate dehydrogenase (LDH) and uric acid return to normal.',
      ),
      sources: ['utd-treatment'],
    },
    {
      text: text(
        'Середній ризик: зазвичай один або два рази на добу, доки ЛДГ і сечова кислота не нормалізуються.',
        'Intermediate risk: usually once or twice a day until LDH and uric acid are normal.',
      ),
      sources: ['utd-treatment'],
    },
    {
      text: text(
        'Низький ризик не означає нульового: синдром інколи розвивається і в таких хворих, тому аналізи до лікування потрібні всім.',
        'Low risk is not zero: the syndrome sometimes develops in these patients as well, so everyone needs baseline tests.',
      ),
      grade: 'BSH 2C',
      sources: ['bsh', 'utd-treatment'],
    },
    {
      text: text(
        'Після лікування високого калію перевірте його через 1–2 години, а глюкозу крові після інсуліну вимірюйте щогодини протягом 5–6 годин.',
        'After treating high potassium check it in 1–2 hours, and measure blood glucose every hour for 5–6 hours after insulin.',
      ),
      sources: ['utd-hyperkalemia'],
    },
    {
      text: text(
        'Під час і після введення расбурикази стежте за ознаками анафілаксії, гемолізу та метгемоглобінемії. Тяжкий гемоліз виникав у перші 2–4 дні лікування, тому в ці дні контролюйте гемоглобін.',
        'During and after rasburicase watch for anaphylaxis, haemolysis and methaemoglobinaemia. Severe haemolysis appeared within 2–4 days of the start, so check haemoglobin on those days.',
      ),
      sources: ['fasturtec', 'elitek'],
    },
  ],

  prevention: [
    {
      text: text(
        'Оцініть ризик перед кожною новою лінією лікування. Враховуйте хворобу, самого хворого й препарати.',
        'Assess the risk before every new line of treatment. Take into account the disease, the patient and the drugs.',
      ),
      grade: 'BSH 2B',
      sources: ['bsh'],
    },
    {
      text: text(
        'Високий ризик: лейкемія Беркітта; лімфома Беркітта й лімфобластна лімфома III–IV стадії або з лактатдегідрогеназою (ЛДГ) удвічі вищою за верхню межу норми чи більше; гостра лімфобластна лейкемія із лейкоцитами від 100 × 10⁹/л або з ЛДГ, удвічі вищою за верхню межу норми чи більше; гостра мієлоїдна лейкемія із лейкоцитами від 100 × 10⁹/л; агресивні лімфоми з великою масою пухлини та високою ЛДГ.',
        'High risk: Burkitt leukaemia; Burkitt and lymphoblastic lymphoma of stage III–IV or with lactate dehydrogenase (LDH) at least twice the upper limit of normal; acute lymphoblastic leukaemia with white cells from 100 × 10⁹/L or the same LDH; acute myeloid leukaemia with white cells from 100 × 10⁹/L; aggressive lymphomas with bulky disease and a high LDH.',
      ),
      sources: ['utd-treatment', 'utd-definition'],
    },
    {
      text: text(
        'Середній ризик: гостра мієлоїдна лейкемія із лейкоцитами 25–100 × 10⁹/л, а також із нижчими лейкоцитами, якщо ЛДГ удвічі вища за верхню межу норми чи більше; гостра лімфобластна лейкемія із лейкоцитами до 100 × 10⁹/л і нижчою ЛДГ; рання лімфома Беркітта або лімфобластна лімфома з нижчою ЛДГ; агресивні лімфоми з підвищеною ЛДГ без великої маси; плазмоклітинна лейкемія.',
        'Intermediate risk: acute myeloid leukaemia with white cells 25–100 × 10⁹/L, or fewer if LDH is at least twice the upper limit of normal; acute lymphoblastic leukaemia with white cells below 100 × 10⁹/L and a lower LDH; early Burkitt or lymphoblastic lymphoma with a lower LDH; aggressive lymphomas with raised LDH without bulk; plasma cell leukaemia.',
      ),
      sources: ['utd-treatment', 'utd-definition'],
    },
    {
      text: text(
        'Низький ризик: множинна мієлома, хронічна мієлоїдна лейкемія, лімфома Ходжкіна, індолентні лімфоми, гостра мієлоїдна лейкемія із лейкоцитами до 25 × 10⁹/л і ЛДГ менш ніж удвічі вищою за верхню межу норми.',
        'Low risk: multiple myeloma, chronic myeloid leukaemia, Hodgkin lymphoma, indolent lymphomas, acute myeloid leukaemia with white cells below 25 × 10⁹/L and LDH less than twice the upper limit of normal.',
      ),
      sources: ['utd-treatment', 'utd-definition'],
    },
    {
      text: text(
        'Вважайте середній ризик високим, якщо порушена функція нирок, пухлина уражає нирки або сечова кислота, калій чи фосфат вищі за норму ще до лікування.',
        'Treat intermediate risk as high if kidney function is impaired, the tumour involves the kidneys, or uric acid, potassium or phosphate is above normal before treatment.',
      ),
      sources: ['utd-treatment', 'utd-definition', 'bsh'],
    },
    {
      text: text(
        'Що робити при високому ризику: лікувати в стаціонарі, вливати внутрішньовенно 2–3 л/м² на добу й увести расбуриказу до хіміотерапії. Дорослому може вистачити 3 мг, далі дозу повторюють за рівнем сечової кислоти. У нашому відділенні расбурикази немає: до хіміотерапії дають алопуринол або фебуксостат.',
        'What to do at high risk: treat as an inpatient, give 2–3 L/m² of intravenous fluid a day and give rasburicase before chemotherapy. For an adult 3 mg may be enough; the dose is then repeated by uric acid. Our department has no rasburicase: allopurinol or febuxostat is given before chemotherapy.',
      ),
      grade: 'BSH 2C',
      sources: ['utd-treatment', 'bsh'],
    },
    {
      text: text(
        'Що робити при середньому ризику: забезпечити гідратацію й призначити алопуринол. UpToDate радить вводити рідину внутрішньовенно; за британською настановою частині хворих достатньо пити 2–3 л на добу, але це вирішують для кожного окремо.',
        'What to do at intermediate risk: fluids and allopurinol. UpToDate gives the fluid intravenously; by the British guideline drinking 2–3 L a day may be enough for some patients, but this is decided case by case.',
      ),
      grade: 'BSH 2C',
      sources: ['utd-treatment', 'bsh'],
    },
    {
      text: text(
        'Що робити при низькому ризику: пити 2–3 л на добу за день до лікування, у день його початку та наступного дня і контролювати аналізи. Британська настанова радить розглянути алопуринол на перші 7 днів першого циклу; за UpToDate він зазвичай не потрібен.',
        'What to do at low risk: drink 2–3 L a day on the day before treatment, the day it starts and the day after, and check the bloods. The British guideline says to consider allopurinol for the first 7 days of the first cycle; UpToDate generally does without it.',
      ),
      grade: 'BSH 2C',
      sources: ['bsh', 'utd-definition'],
    },
    {
      text: text(
        'Велику масу пухлини безпечніше зменшувати поступово. Передфаза глюкокортикоїдами може знизити ризик при дифузній великоклітинній лімфомі та гострій лімфобластній лейкемії. При гострій мієлоїдній лейкемії користі такої підготовки не показано.',
        'It is safer to reduce a large tumour mass step by step. A glucocorticoid prephase may lower the risk in diffuse large B-cell lymphoma and acute lymphoblastic leukaemia. In acute myeloid leukaemia no benefit has been shown.',
      ),
      grade: 'BSH 2C',
      sources: ['bsh'],
    },
    {
      text: text(
        'Венетоклакс при хронічній лімфоцитарній лейкемії: дозу підвищують щотижня — 20, 50, 100, 200, 400 мг на добу. До початку оцініть масу пухлини, зокрема на комп’ютерній томографії, і виправте відхилення в аналізах. Хворий п’є 1,5–2 л води щодня, починаючи за 2 дні до першої дози, а алопуринол починає за 2–3 дні.',
        'Venetoclax in chronic lymphocytic leukaemia: the dose goes up weekly — 20, 50, 100, 200, 400 mg a day. Before the start assess the tumour burden, including by CT, and correct any abnormal results. The patient drinks 1.5–2 L of water daily from 2 days before the first dose and starts allopurinol 2–3 days before it.',
      ),
      sources: ['venclyxto'],
    },
    {
      text: text(
        'Маса пухлини перед венетоклаксом: низька — усі лімфовузли менші за 5 см і лімфоцити до 25 × 10⁹/л; середня — вузол від 5 до 10 см або лімфоцити від 25 × 10⁹/л; висока — вузол від 10 см або поєднання лімфоцитів від 25 × 10⁹/л і вузла від 5 см.',
        'Tumour burden before venetoclax: low — all nodes under 5 cm and lymphocytes below 25 × 10⁹/L; medium — a node of 5 to 10 cm or lymphocytes from 25 × 10⁹/L; high — a node from 10 cm, or lymphocytes from 25 × 10⁹/L together with a node from 5 cm.',
      ),
      sources: ['venclyxto'],
    },
    {
      text: text(
        'Низька й середня маса пухлини: на перших дозах 20 і 50 мг беріть аналізи до прийому, через 6–8 і через 24 години. На наступних підвищеннях беріть їх до прийому, а якщо ризик зберігається, то й через 6–8 та 24 години. При середній масі подумайте про додаткову внутрішньовенну рідину, а якщо кліренс креатиніну нижчий за 80 мл/хв — про госпіталізацію.',
        'Low and medium burden: at the first 20 and 50 mg doses take bloods before the dose, at 6–8 and at 24 hours. At later increases take them before the dose, and at 6–8 and 24 hours too if the risk persists. At medium burden consider extra intravenous fluid, and admission if creatinine clearance is below 80 mL/min.',
      ),
      sources: ['venclyxto'],
    },
    {
      text: text(
        'Висока маса пухлини: перші дози 20 і 50 мг дають у стаціонарі, з аналізами до прийому та через 4, 8, 12 і 24 години. Крім пиття, вливають 150–200 мл на годину, якщо хворий це переносить. Якщо сечова кислота підвищена, розгляньте расбуриказу. На наступних підвищеннях аналізи беруть до прийому, через 6–8 і 24 години.',
        'High burden: the first 20 and 50 mg doses are given in hospital, with bloods before the dose and at 4, 8, 12 and 24 hours. Besides drinking, the patient gets 150–200 mL an hour intravenously as tolerated. If uric acid is raised, consider rasburicase. At later increases take bloods before the dose, at 6–8 and at 24 hours.',
      ),
      sources: ['venclyxto'],
    },
    {
      text: text(
        'Якщо при хронічній лімфоцитарній лейкемії на венетоклаксі з’явилися симптоми або лабораторні ознаки лізису, пропустіть дозу наступного дня. Коли аналізи виправилися за 24–48 годин після останньої дози, поверніться до тієї самої; якщо на це пішло більше 48 годин або синдром був клінічним, почніть знову з меншої.',
        'If symptoms or laboratory signs of lysis appear on venetoclax in chronic lymphocytic leukaemia, withhold the next day’s dose. If the results recover within 24–48 hours of the last dose, resume the same one; if it took more than 48 hours or the syndrome was clinical, restart at a lower dose.',
      ),
      sources: ['venclyxto'],
    },
    {
      text: text(
        'Венетоклакс при гострій мієлоїдній лейкемії: спершу знизьте лейкоцити до менш ніж 25 × 10⁹/л. Дозу підвищують за 3 дні — 100, 200, 400 мг. Аналізи беруть до прийому, через 6–8 годин після кожної нової дози та через 24 години після досягнення остаточної.',
        'Venetoclax in acute myeloid leukaemia: first bring white cells below 25 × 10⁹/L. The dose goes up over 3 days — 100, 200, 400 mg. Bloods are taken before the dose, 6–8 hours after each new dose and 24 hours after the final one is reached.',
      ),
      sources: ['venclyxto'],
    },
    {
      text: text(
        'Сильні інгібітори CYP3A, наприклад вориконазол чи позаконазол, підвищують рівень венетоклаксу й ризик лізису. При хронічній лімфоцитарній лейкемії їх не можна поєднувати, доки дозу підвищують. При гострій мієлоїдній лейкемії дозу венетоклаксу різко зменшують: 10, 20, 50 мг у перші три дні, далі не більше 100 мг.',
        'Strong CYP3A inhibitors such as voriconazole or posaconazole raise venetoclax levels and the risk of lysis. In chronic lymphocytic leukaemia they are contraindicated while the dose is going up. In acute myeloid leukaemia venetoclax is cut sharply: 10, 20, 50 mg on the first three days, then no more than 100 mg.',
      ),
      sources: ['venclyxto'],
    },
  ],

  remarks: [
    {
      text: text(
        'Расбурикази немає ні в Державному реєстрі лікарських засобів України (вивантаження від 21.12.2026), ні в нашому відділенні (станом на 23.12.2026). Без неї залишаються алопуринол, фебуксостат і ранній діаліз. Дозування расбурикази наведено на випадок, якщо її вдасться отримати: їй потрібен холодильник, а ввести її слід протягом години від призначення.',
        'Rasburicase is neither in the State Register of Medicines of Ukraine (download of 21.12.2026) nor in our department (as of 23.12.2026). Without it, allopurinol, febuxostat and early dialysis remain. Its doses are given in case it can be obtained: it needs a refrigerator and should be given within an hour of prescribing.',
      ),
      sources: ['register', 'bsh', 'utd-treatment'],
    },
    {
      text: text(
        'Доза расбурикази при синдромі, що вже розвинувся: британська настанова радить 0,2 мг/кг щодня і не радить менших доз, бо їх мало вивчено. UpToDate зазвичай радить одне введення, у дорослих часто 3 мг, а наступне — залежно від рівня сечової кислоти. За наведеними там даними 3 мг вистачало дорослим із сечовою кислотою до 12 мг/дл (близько 714 мкмоль/л).',
        'Rasburicase dose once the syndrome has developed: the British guideline recommends 0.2 mg/kg daily and does not recommend lower doses, as they are poorly studied. UpToDate generally gives one infusion, often 3 mg in adults, and repeats it by uric acid. In the data it cites, 3 mg was enough in adults with uric acid below 12 mg/dL (about 714 µmol/L).',
      ),
      sources: ['bsh', 'utd-treatment'],
    },
    {
      text: text(
        'Частота аналізів при встановленому синдромі: UpToDate — кожні 4–6 годин, британська настанова — кожні 6–12 годин і частіше при загрозі життю. Під час запобігання лізису при високому ризику британська настанова радить аналізи щонайменше двічі на добу, за потреби 3–4 рази. Тут скрізь узято коротший інтервал.',
        'How often to test in established lysis: UpToDate — every 4–6 hours, the British guideline — every 6–12 hours and more often when life is at risk. For prevention at high risk the British guideline asks for tests at least twice a day, up to 3–4 times if needed. The shorter interval is used throughout this page.',
      ),
      sources: ['utd-treatment', 'bsh'],
    },
    {
      text: text(
        'Кальцій при високому калії: стаття UpToDate про гіперкаліємію радить вводити 1 г за 2–3 хвилини при будь-яких відповідних змінах на електрокардіограмі. Таблиця в статті про лізис пухлини обмежує швидкість до 50–100 мг на хвилину і не вважає самих лише загострених зубців T підставою для введення.',
        'Calcium for high potassium: the UpToDate topic on hyperkalaemia gives 1 g over 2–3 minutes for any electrocardiogram change consistent with it. The table in the tumour lysis topic limits the rate to 50–100 mg a minute and does not count peaked T waves alone as a reason to give it.',
      ),
      sources: ['utd-hyperkalemia', 'utd-treatment'],
    },
    {
      text: text(
        'Скільки глюкози давати з інсуліном: стаття UpToDate про гіперкаліємію — 25 г і далі 10 % розчин, таблиця в статті про лізис пухлини — 100 мл 50 % розчину, тобто 50 г. Тут наведено перший варіант; за обох вимірюйте глюкозу крові.',
        'How much glucose to give with insulin: the UpToDate topic on hyperkalaemia says 25 g followed by a 10% solution, the table in the tumour lysis topic says 100 mL of a 50% solution, that is 50 g. The first is given here; with either, measure blood glucose.',
      ),
      sources: ['utd-hyperkalemia', 'utd-treatment'],
    },
    {
      text: text(
        'Високий ризик при агресивних лімфомах визначено по-різному навіть у межах UpToDate: велика маса пухлини і лактатдегідрогеназа (ЛДГ), вища за норму; велика маса і ЛДГ удвічі вища; велика маса або ЛДГ удвічі вища. Британська настанова зараховує сюди III–IV стадію, якщо ЛДГ удвічі вища за верхню межу норми або є вузол понад 10 см.',
        'High risk in aggressive lymphoma is defined differently even within UpToDate: bulk and lactate dehydrogenase (LDH) above normal; bulk and LDH at least twice normal; bulk or LDH at least twice normal. The British guideline puts here stage III–IV if LDH is at least twice the upper limit of normal or a node exceeds 10 cm.',
      ),
      sources: ['utd-definition', 'utd-treatment', 'bsh'],
    },
    {
      text: text(
        'При гострій мієлоїдній лейкемії з лейкоцитами до 100 × 10⁹/л британська настанова всіх відносить до середнього ризику, а UpToDate виділяє й групу низького.',
        'In acute myeloid leukaemia with white cells below 100 × 10⁹/L the British guideline places everyone at intermediate risk, while UpToDate also has a low-risk group.',
      ),
      sources: ['bsh', 'utd-treatment'],
    },
    {
      text: text(
        'Препаратів, що зв’язують калій у кишечнику (патиромер, циклосилікат натрію-цирконію), у реєстрі України немає, а полістиренсульфонат натрію зареєстровано лише як субстанцію. UpToDate радить полістиренсульфонат тільки в крайньому разі, бо він може спричинити некроз кишечника. Поки діаліз недоступний, калій стримують повторними введеннями інсуліну з глюкозою.',
        'Drugs that bind potassium in the gut (patiromer, sodium zirconium cyclosilicate) are not in the Ukrainian register, and sodium polystyrene sulfonate is registered only as a raw substance. UpToDate uses polystyrene sulfonate only as a last resort, because it can cause bowel necrosis. Until dialysis is available, potassium is held down with repeated insulin and glucose.',
      ),
      sources: ['register', 'utd-hyperkalemia'],
    },
    {
      text: text(
        'Фебуксостат зареєстрований в Україні в таблетках по 80 і 120 мг. Доза 40 мг, яку наводить UpToDate, — це половина таблетки 80 мг.',
        'Febuxostat is registered in Ukraine as 80 and 120 mg tablets. The 40 mg dose UpToDate gives is half an 80 mg tablet.',
      ),
      sources: ['register', 'utd-treatment'],
    },
  ],

  articles: ['moz', 'uptodate', 'nccn', 'other'],
  sources: [
    {
      id: 'utd-treatment',
      name: 'UpToDate: Tumor lysis syndrome: Prevention and treatment',
      url: 'https://www.uptodate.com/contents/tumor-lysis-syndrome-prevention-and-treatment',
      checkedOn: CHECKED,
      updatedOn: '2026-09-29',
    },
    {
      id: 'utd-definition',
      name: 'UpToDate: Tumor lysis syndrome: Pathogenesis, clinical manifestations, definition, etiology and risk factors',
      url: 'https://www.uptodate.com/contents/tumor-lysis-syndrome-pathogenesis-clinical-manifestations-definition-etiology-and-risk-factors',
      checkedOn: CHECKED,
      updatedOn: '2026-05-21',
    },
    {
      id: 'bsh',
      name: 'British Society for Haematology (BSH): updated guidelines for the diagnosis and management of tumour lysis syndrome (Br J Haematol 2025; 207: 1248–1258)',
      url: 'https://doi.org/10.1111/bjh.70092',
      checkedOn: CHECKED,
      updatedOn: '2025-09-03',
    },
    {
      id: 'utd-hyperkalemia',
      name: 'UpToDate: Treatment and prevention of hyperkalemia in adults',
      url: 'https://www.uptodate.com/contents/treatment-and-prevention-of-hyperkalemia-in-adults',
      checkedOn: CHECKED,
      updatedOn: '2026-11-03',
    },
    {
      id: 'utd-hypocalcemia',
      name: 'UpToDate: Treatment of hypocalcemia',
      url: 'https://www.uptodate.com/contents/treatment-of-hypocalcemia',
      checkedOn: CHECKED,
      updatedOn: '2026-04-29',
    },
    {
      id: 'utd-dialysis',
      name: 'UpToDate: Kidney replacement therapy (dialysis) in acute kidney injury in adults: Indications, timing, and dialysis dose',
      url: 'https://www.uptodate.com/contents/kidney-replacement-therapy-dialysis-in-acute-kidney-injury-in-adults-indications-timing-and-dialysis-dose',
      checkedOn: CHECKED,
      updatedOn: '2026-10-22',
    },
    {
      id: 'fasturtec',
      name: 'Fasturtec (rasburicase): summary of product characteristics, EMA',
      url: 'https://www.ema.europa.eu/en/documents/product-information/fasturtec-epar-product-information_en.pdf',
      checkedOn: CHECKED,
    },
    {
      id: 'elitek',
      name: 'Elitek (rasburicase): US prescribing information, DailyMed',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0ae10bc4-6b65-402f-9db5-2d7753054922',
      checkedOn: CHECKED,
      updatedOn: '2026-08-04',
    },
    {
      id: 'allopurinol-label',
      name: 'Allopurinol tablets: US prescribing information, DailyMed',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e3face45-f920-46a0-b707-6a66aa9735bd',
      checkedOn: CHECKED,
      updatedOn: '2026-12-18',
    },
    {
      id: 'febuxostat-label',
      name: 'Adenuric (febuxostat): summary of product characteristics, EMA',
      url: 'https://www.ema.europa.eu/en/documents/product-information/adenuric-epar-product-information_en.pdf',
      checkedOn: CHECKED,
    },
    {
      id: 'venclyxto',
      name: 'Venclyxto (venetoclax): summary of product characteristics, EMA',
      url: 'https://www.ema.europa.eu/en/documents/product-information/venclyxto-epar-product-information_en.pdf',
      checkedOn: CHECKED,
    },
    {
      id: 'register',
      name: 'Державний реєстр лікарських засобів України, відкриті дані (reestr.csv)',
      url: 'https://data.gov.ua/dataset/fded13b8-4e2c-4c48-bf14-65d0e3106463',
      checkedOn: CHECKED,
    },
  ],
}

export default entry
