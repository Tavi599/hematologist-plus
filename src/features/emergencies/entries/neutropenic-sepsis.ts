import { routes } from '../../../app/routes'
import { text, type Emergency } from '../types'

/**
 * Sepsis and septic shock in a neutropenic adult. The antibiotic of a stable febrile patient is
 * the febrile neutropenia page; here is only what changes once the patient is unstable.
 */
const entry: Emergency = {
  id: 'neutropenic-sepsis',
  group: 'infection',
  title: text(
    'Сепсис і септичний шок при нейтропенії',
    'Sepsis and septic shock in the neutropenic patient',
  ),
  summary: text(
    'Сепсис — це інфекція, через яку почали відмовляти органи. Без нейтрофілів запалення майже не дає ознак, тому хворий може бути без гарячки й без видимого вогнища, а стан погіршується за години. Антибіотик потрібен протягом першої години.',
    'Sepsis is an infection that has begun to make organs fail. Without neutrophils inflammation shows very little, so the patient may have no fever and no visible focus while getting worse within hours. The antibiotic is due within the first hour.',
  ),
  keywords: [
    'сепсис',
    'септичний шок',
    'нейтропенічний сепсис',
    'фебрильна нейтропенія',
    'гіпотензія',
    'норадреналін',
    'норепінефрин',
    'вазопресин',
    'лактат',
    'катетерна інфекція',
    'sepsis',
    'septic shock',
    'neutropenic sepsis',
    'norepinephrine',
    'vasopressor',
    'lactate',
    'SOFA',
    'NEWS',
  ],
  suspect: [
    {
      text: text(
        'Думайте про сепсис у кожного хворого після хіміотерапії, якому раптом стало гірше, навіть якщо аналізу крові ще немає. Нейтрофіли зазвичай найнижчі на 12–14-й день від початку курсу.',
        'Think of sepsis in anyone who suddenly gets worse after chemotherapy, even before the blood count is back. Neutrophils are usually at their lowest 12–14 days after the course began.',
      ),
      sources: ['utd-fn'],
    },
    {
      text: text(
        'Нормальна температура сепсису не виключає. Він буває і без гарячки, і з температурою нижче 36 °C, і такі випадки можуть перебігати гірше.',
        'A normal temperature does not rule sepsis out. It occurs without fever and with a temperature below 36 °C, and such cases may do worse.',
      ),
      sources: ['utd-fn', 'utd-def'],
    },
    {
      text: text(
        'Глюкокортикоїди приховують гарячку. Якщо хворий їх отримує, то тахікардія, часте дихання або низький тиск уже є підставою запідозрити інфекцію.',
        'Glucocorticoids hide fever. In a patient who takes them, a fast pulse, fast breathing or low blood pressure is already a reason to suspect infection.',
      ),
      sources: ['utd-overview'],
    },
    {
      text: text(
        'Ознаки того, що органам бракує крові: сплутаність або збудження, холодна чи мармурова шкіра, після натискання на палець колір повертається довше ніж за 3 секунди, сечі виділяється менше ніж 0,5 мл/кг за годину.',
        'Signs that the organs are short of blood: confusion or restlessness, cold or mottled skin, colour returning to a pressed fingertip in more than 3 seconds, urine output below 0.5 mL/kg per hour.',
      ),
      sources: ['utd-sepsis', 'utd-def'],
    },
    {
      text: text(
        'Озноб під час інфузії через центральний катетер або почервоніння навколо місця його введення вказують на інфекцію катетера.',
        'Chills during an infusion through the central line, or redness around its exit site, point to a line infection.',
      ),
      sources: ['utd-fn'],
    },
    {
      text: text(
        'Якщо у хворого з нейтропенією є ознаки інфекції, щодня перевіряйте, чи не розвивається в нього сепсис.',
        'A neutropenic patient with signs of infection is checked for sepsis every day.',
      ),
      grade: 'AIII',
      sources: ['agiho'],
    },
  ],
  criteria: [
    {
      text: text(
        'Про сепсис говорять, коли на тлі інфекції оцінка за шкалою органної недостатності SOFA зросла щонайменше на 2 бали.',
        'Sepsis means an infection during which the organ failure score, SOFA, has risen by at least 2 points.',
      ),
      sources: ['utd-def', 'agiho'],
    },
    {
      text: text(
        'Про септичний шок говорять, коли рідини введено достатньо, але середній артеріальний тиск не вдається утримати на рівні 65 мм рт. ст. без вазопресорів (препаратів, що звужують судини), а лактат перевищує 2 ммоль/л.',
        'Septic shock means that enough fluid has been given, yet a mean arterial pressure of 65 mmHg cannot be kept without vasopressors (drugs that narrow the vessels), and lactate is above 2 mmol/L.',
      ),
      sources: ['utd-def'],
    },
    {
      text: text(
        'Після хіміотерапії шкала SOFA неточна: тромбоцити, білірубін і креатинін могли змінитися через лікування або саму хворобу. Готового переліку для діагнозу немає, рішення приймає лікар біля ліжка.',
        'After chemotherapy SOFA is unreliable: platelets, bilirubin and creatinine may have changed because of the treatment or the disease itself. No checklist makes the diagnosis; the physician at the bedside decides.',
      ),
      sources: ['agiho'],
    },
    {
      text: text(
        'Щоб вчасно помітити сепсис у стаціонарі, рекомендують шкали раннього попередження (NEWS, NEWS2 або MEWS) чи критерії системної запальної відповіді (SIRS), а не скорочену шкалу qSOFA. Низький бал за qSOFA не дає підстав відкладати лікування.',
        'To notice sepsis in time in hospital, an early warning score (NEWS, NEWS2 or MEWS) or the systemic inflammatory response criteria (SIRS) are recommended rather than the shortened qSOFA. A low qSOFA is no reason to delay treatment.',
      ),
      sources: ['ssc', 'agiho'],
    },
    {
      text: text(
        'Шок вважають рефрактерним (стійким до лікування), якщо лактат лишається вищим за 2 ммоль/л або капіляри наповнюються повільно, рідина вже не допомагає, а норадреналіну (чи рівноцінної дози інших вазопресорів) потрібно понад 0,5 мкг/кг за хвилину.',
        'Shock is called refractory (resistant to treatment) when lactate stays above 2 mmol/L or capillary refill stays slow, fluid no longer helps, and more than 0.5 mcg/kg per minute of norepinephrine (or its equivalent in other vasopressors) is needed.',
      ),
      sources: ['utd-def'],
    },
  ],
  workup: [
    {
      text: text(
        'Візьміть щонайменше два набори гемокультур (аеробний і анаеробний флакони) з різних місць. Якщо набір беруть із катетера, другий обов’язково беруть із периферичної вени.',
        'Take at least two sets of blood cultures (aerobic and anaerobic bottles) from separate sites. If one set comes from the line, the second must come from a peripheral vein.',
      ),
      sources: ['utd-sepsis', 'utd-fn'],
    },
    {
      text: text(
        'Визначте лактат. Рівень понад 2 ммоль/л свідчить про тяжкість стану, а 4 ммоль/л і вище може означати шок, навіть якщо тиск ще тримається.',
        'Measure lactate. A level above 2 mmol/L reflects severity; 4 mmol/L or more may mean shock even while the blood pressure still holds.',
      ),
      sources: ['utd-sepsis', 'utd-def'],
    },
    {
      text: text(
        'Замовте загальний аналіз крові з формулою, електроліти, креатинін, печінкові проби, коагулограму та гази крові.',
        'Order a full blood count with differential, electrolytes, creatinine, liver tests, coagulation tests and blood gases.',
      ),
      sources: ['utd-sepsis'],
    },
    {
      text: text(
        'Візьміть аналіз сечі та посіви з місць, де підозрюєте інфекцію: сечі, мокротиння, рани, місця виходу катетера.',
        'Take urinalysis and cultures from every suspected site: urine, sputum, a wound, the catheter exit site.',
      ),
      sources: ['utd-sepsis'],
    },
    {
      text: text(
        'Зробіть знімок імовірного вогнища: рентгенографію або комп’ютерну томографію грудної клітки, за потреби — живота й таза.',
        'Image the likely focus: a chest radiograph or chest CT, and CT of the abdomen and pelvis when needed.',
      ),
      sources: ['utd-sepsis'],
    },
    {
      text: text(
        'Прокальцитонін і С-реактивний білок можуть підтримати діагноз, але нормальний результат інфекції не виключає. Не чекайте на них, щоб почати антибіотик.',
        'Procalcitonin and C-reactive protein may support the diagnosis, but a normal result does not rule infection out. Do not wait for them to start the antibiotic.',
      ),
      grade: 'BIIu–BIII',
      sources: ['agiho', 'ssc'],
    },
  ],
  algorithm: [
    {
      id: 'recognise',
      title: text(
        'Оцініть стан і покличте реаніматолога',
        'Assess the patient and call intensive care',
      ),
      timing: text('одразу', 'at once'),
      actions: [
        {
          text: text(
            'Виміряйте тиск, пульс, частоту дихання, сатурацію й температуру, оцініть свідомість. Натисніть на кінчик пальця на кілька секунд і порахуйте, за скільки повернеться колір: у нормі не довше ніж за 3 секунди. Під’єднайте монітор і почніть вимірювати кількість сечі.',
            'Measure blood pressure, pulse, breathing rate, oxygen saturation and temperature; check consciousness. Press a fingertip for several seconds and count how long the colour takes to return: normally no more than 3 seconds. Attach a monitor and start recording urine output.',
          ),
          sources: ['utd-sepsis'],
        },
        {
          text: text(
            'Якщо бракує кисню, дайте його та тримайте сатурацію в межах 90–96 %.',
            'Give oxygen if the patient lacks it and keep the saturation between 90 and 96%.',
          ),
          sources: ['utd-sepsis'],
        },
        {
          text: text(
            'Покличте реаніматолога рано, поки хворий ще у відділенні. Якщо картина неясна, хворого з нейтропенією слід перевести до реанімації, не чекаючи, поки йому погіршає.',
            'Bring in the intensivist early, while the patient is still on the ward. When the picture is unclear, a neutropenic patient should go to intensive care early rather than after getting worse.',
          ),
          grade: 'AIIht · AIIr',
          sources: ['agiho'],
        },
      ],
    },
    {
      id: 'cultures',
      title: text(
        'Забезпечте венозний доступ і візьміть кров на посів і лактат',
        'Get venous access, take blood for cultures and lactate',
      ),
      timing: text('у перші хвилини', 'in the first minutes'),
      actions: [
        {
          text: text(
            'Почніть із периферичної вени. Якщо її не вдається знайти, підійде внутрішньокістковий доступ. Встановлення центрального катетера не повинне затримувати ні рідину, ні антибіотик.',
            'Start with a peripheral vein; if none can be found, use intraosseous access. Placing a central line must not hold up the fluid or the antibiotic.',
          ),
          sources: ['utd-sepsis'],
        },
        {
          text: text(
            'Візьміть гемокультури до першої дози антибіотика: після неї збудника знаходять рідше. Решта обстежень може зачекати, антибіотик — ні.',
            'Take the blood cultures before the first antibiotic dose, because after it the organism is found less often. Other tests can wait; the antibiotic cannot.',
          ),
          sources: ['utd-sepsis', 'utd-fn'],
        },
      ],
    },
    {
      id: 'antibiotic',
      title: text(
        'Введіть антибіотик внутрішньовенно, починаючи з бета-лактаму',
        'Give the intravenous antibiotic, the beta-lactam first',
      ),
      timing: text(
        'за 30–60 хвилин, не пізніше першої години',
        'within 30–60 minutes, no later than the first hour',
      ),
      actions: [
        {
          text: text(
            'Нестабільним вважайте хворого з низьким тиском, частим пульсом чи диханням, холодною шкірою, малою кількістю сечі або сплутаністю. Йому потрібні бета-лактам, активний проти синьогнійної палички, і ванкоміцин; бета-лактам вводьте першим.',
            'Unstable means low blood pressure, a fast pulse or breathing, cool skin, little urine or confusion. Such a patient needs a beta-lactam active against Pseudomonas and vancomycin; give the beta-lactam first.',
          ),
          sources: ['utd-fn', 'utd-sepsis'],
        },
        {
          text: text(
            'Перша доза має бути повною, бо після великого об’єму рідини концентрація антибіотика в крові нижча. Наступні дози зменшують, якщо функція нирок знижена.',
            'Make the first dose a full one, because a large fluid volume lowers the antibiotic level in the blood. Later doses are reduced if kidney function is impaired.',
          ),
          sources: ['utd-sepsis', 'utd-fn'],
        },
        {
          text: text(
            'Перевірте, чи не висівали у хворого раніше стійких бактерій. Якщо були бактерії з бета-лактамазами розширеного спектра, призначте карбапенем; якщо стійкі до карбапенемів, одразу порадьтеся з інфекціоністом.',
            'Check whether resistant bacteria were ever grown from this patient. After extended-spectrum beta-lactamase producers give a carbapenem; after carbapenem-resistant bacteria consult an infectious disease specialist at once.',
          ),
          sources: ['utd-fn'],
        },
      ],
      branches: [
        {
          condition: text('Нирки працюють нормально', 'Kidney function is normal'),
          actions: [
            {
              text: text(
                'Перший варіант: цефепім 2 г кожні 8 годин або піперацилін/тазобактам 4,5 г кожні 6 годин, і до нього коротким курсом аміноглікозид: амікацин 15–20 мг/кг або тобраміцин 5–7 мг/кг раз на добу.',
                'First option: cefepime 2 g every 8 hours or piperacillin/tazobactam 4.5 g every 6 hours, plus a short course of an aminoglycoside: amikacin 15–20 mg/kg or tobramycin 5–7 mg/kg once a day.',
              ),
              sources: ['utd-fn'],
            },
            {
              text: text(
                'Другий варіант: карбапенем без аміноглікозиду — меропенем 1 г кожні 8 годин або іміпенем 500 мг кожні 6 годин.',
                'Second option: a carbapenem without an aminoglycoside, meropenem 1 g every 8 hours or imipenem 500 mg every 6 hours.',
              ),
              sources: ['utd-fn'],
            },
          ],
          next: 'fluids',
        },
        {
          condition: text('Функція нирок знижена', 'Kidney function is impaired'),
          actions: [
            {
              text: text(
                'Оберіть меропенем або іміпенем і зменште дозу відповідно до кліренсу креатиніну (для меропенему її порахує калькулятор). Так можна обійтися без аміноглікозиду, який шкодить ниркам.',
                'Choose meropenem or imipenem and reduce the dose to the creatinine clearance (the calculator does it for meropenem). This avoids an aminoglycoside, which harms the kidneys.',
              ),
              sources: ['utd-fn'],
            },
          ],
          next: 'fluids',
        },
        {
          condition: text(
            'Є ознаки грибкової інфекції або особливо високий ризик',
            'Signs of fungal infection, or a particularly high risk',
          ),
          actions: [
            {
              text: text(
                'Вузлики в легенях, некроз на піднебінні чи в пазухах, набряк навколо ока: додайте препарат, активний проти плісеневих грибів. Якщо хворий досі приймав для профілактики азол, активний проти плісені (вориконазол, позаконазол), перейдіть на ліпосомальний амфотерицин B.',
                'Lung nodules, necrosis of the palate or sinuses, swelling around the eye: add a drug active against moulds. If the patient has been on a mould-active azole (voriconazole, posaconazole) for prophylaxis, switch to liposomal amphotericin B.',
              ),
              sources: ['utd-fn'],
            },
            {
              text: text(
                'Нестабільному хворому з гострою лейкемією або після трансплантації, який отримував флуконазол, можна додати ехінокандин (наприклад, каспофунгін), доки немає результату посіву.',
                'In an unstable patient with acute leukaemia or after a transplant who was on fluconazole, an echinocandin (such as caspofungin) may be added until the cultures are back.',
              ),
              sources: ['utd-fn'],
            },
          ],
          next: 'fluids',
        },
      ],
    },
    {
      id: 'fluids',
      title: text('Вводьте рідину болюсами', 'Give fluid in boluses'),
      timing: text(
        'почати в першу годину, завершити за 3 години',
        'start within 1 hour, complete within 3 hours',
      ),
      actions: [
        {
          text: text(
            'При низькому тиску або ознаках поганого кровопостачання органів введіть 30 мл/кг збалансованого кристалоїду, наприклад розчину Рінгера лактатного. Якщо індекс маси тіла понад 30 кг/м², рахуйте на ідеальну або скориговану масу.',
            'With low blood pressure or signs of poor organ perfusion give 30 mL/kg of a balanced crystalloid such as Ringer’s lactate. With a body mass index above 30 kg/m² use ideal or adjusted body weight.',
          ),
          sources: ['utd-sepsis', 'ssc'],
        },
        {
          text: text(
            'Вводьте швидко, порціями приблизно по 500 мл. До і після кожної порції перевіряйте тиск, капілярне наповнення й легені.',
            'Give it fast, in portions of about 500 mL. Before and after each portion check the blood pressure, the capillary refill and the lungs.',
          ),
          sources: ['utd-sepsis'],
        },
      ],
      branches: [
        {
          condition: text(
            'Тиск відновився, шкіра потепліла, є сеча',
            'Pressure restored, skin warm, urine flowing',
          ),
          actions: [
            {
              text: text(
                'Припиніть болюси та шукайте вогнище інфекції.',
                'Stop the boluses and look for the source of infection.',
              ),
              sources: ['utd-sepsis'],
            },
          ],
          next: 'source',
        },
        {
          condition: text(
            'Середній артеріальний тиск лишається нижчим за 65 мм рт. ст.',
            'Mean arterial pressure stays below 65 mmHg',
          ),
          actions: [
            {
              text: text(
                'Почніть вводити норадреналін: він звужує судини й піднімає тиск. Якщо хворий у вкрай тяжкому стані, з мармуровою шкірою чи ціанозом, його можна вводити одночасно з рідиною.',
                'Start norepinephrine, which narrows the vessels and raises the pressure. If the patient is extremely unwell, with mottled skin or cyanosis, it may run together with the fluid.',
              ),
              sources: ['utd-sepsis'],
            },
          ],
          next: 'vasopressors',
        },
        {
          condition: text(
            'З’явився набряк легень або рідина не допомагає',
            'Pulmonary oedema appears, or fluid does not help',
          ),
          actions: [
            {
              text: text(
                'Зупиніть введення рідини та перейдіть до препаратів, що звужують судини. Після антрациклінів перевірте, чи немає серцевої недостатності.',
                'Stop the fluid and go on to drugs that narrow the vessels. After anthracyclines check for heart failure.',
              ),
              sources: ['utd-sepsis', 'agiho'],
            },
          ],
          next: 'vasopressors',
        },
      ],
    },
    {
      id: 'vasopressors',
      title: text(
        'Підтримайте тиск норадреналіном',
        'Support the blood pressure with norepinephrine',
      ),
      timing: text(
        'щойно рідини виявилося недостатньо',
        'as soon as fluid proves not to be enough',
      ),
      actions: [
        {
          text: text(
            'Почніть з 0,05–0,15 мкг/кг за хвилину (приблизно 5–15 мкг за хвилину) і підбирайте швидкість так, щоб середній артеріальний тиск був близько 65 мм рт. ст. Для хворого від 65 років радять 60–65 мм рт. ст.',
            'Start at 0.05–0.15 mcg/kg per minute (about 5–15 mcg per minute) and adjust the rate to a mean arterial pressure of about 65 mmHg. At 65 years or older, 60–65 mmHg is suggested.',
          ),
          sources: ['utd-vaso', 'ssc'],
        },
        {
          text: text(
            'Середній артеріальний тиск рахують так: до систолічного додайте два діастолічних і поділіть на 3. Наприклад, 90/50 мм рт. ст. дає приблизно 63.',
            'To get the mean arterial pressure, add twice the diastolic to the systolic and divide by 3. For example, 90/50 mmHg gives about 63.',
          ),
          sources: ['utd-sepsis'],
        },
        {
          text: text(
            'Не чекайте на центральний катетер: починайте в периферичну вену й часто оглядайте місце введення, бо препарат поза веною спричиняє некроз шкіри.',
            'Do not wait for a central line: start through a peripheral vein and check the site often, because the drug outside the vein causes skin necrosis.',
          ),
          sources: ['utd-vaso', 'ssc'],
        },
      ],
      branches: [
        {
          condition: text(
            'Дозу норадреналіну доводиться підвищувати',
            'The norepinephrine dose has to keep rising',
          ),
          actions: [
            {
              text: text(
                'Додайте вазопресин 0,03 одиниці за хвилину. Вводьте його в центральний катетер: якщо він потрапить під шкіру, місцевої протиотрути немає. Точної дози норадреналіну, за якої його слід додавати, не встановлено.',
                'Add vasopressin 0.03 units per minute. Give it through a central line: if it leaks under the skin there is no local antidote. The norepinephrine dose at which to add it has not been established.',
              ),
              sources: ['utd-vaso', 'utd-sepsis'],
            },
            {
              text: text(
                'Якщо цього замало або вазопресину немає, додайте адреналін 0,01–0,2 мкг/кг за хвилину.',
                'If that is not enough, or there is no vasopressin, add epinephrine 0.01–0.2 mcg/kg per minute.',
              ),
              sources: ['utd-vaso', 'ssc'],
            },
          ],
          next: 'refractory',
        },
        {
          condition: text(
            'Норадреналін протипоказаний або спричинив дуже швидкий ритм',
            'Norepinephrine is contraindicated or causes a very fast rhythm',
          ),
          actions: [
            {
              text: text(
                'Якщо норадреналін протипоказаний, його замінюють адреналіном. Якщо на ньому виник дуже швидкий ритм — фенілефрином (почати з 0,5–2 мкг/кг за хвилину) або вазопресином 0,03 одиниці за хвилину.',
                'If norepinephrine is contraindicated, epinephrine replaces it. If it causes a very fast rhythm, use phenylephrine (start at 0.5–2 mcg/kg per minute) or vasopressin 0.03 units per minute.',
              ),
              sources: ['utd-vaso'],
            },
          ],
          next: 'refractory',
        },
        {
          condition: text(
            'Вазопресор потрапив повз вену',
            'The vasopressor has leaked outside the vein',
          ),
          actions: [
            {
              text: text(
                'Зупиніть введення в цю вену й одразу продовжте препарат через інший доступ. Під шкіру введіть фентоламін 5–10 мг у 10 мл фізіологічного розчину, можна через той самий катетер, поки його не видалили.',
                'Stop the infusion into that vein and continue the drug through another access at once. Give phentolamine 5–10 mg in 10 mL of normal saline under the skin; the same catheter can be used before it is removed.',
              ),
              sources: ['utd-vaso'],
            },
            {
              text: text(
                'Якщо фентоламіну немає або він не допоміг, накладіть на 12 годин 2 % мазь нітрогліцерину, смужку 2,5 см. При вазопресині фентоламін не діє.',
                'If there is no phentolamine or it did not help, apply a 2.5 cm strip of 2% nitroglycerin ointment for 12 hours. Phentolamine does not work for vasopressin.',
              ),
              sources: ['utd-vaso'],
            },
          ],
          next: 'refractory',
        },
        {
          condition: text(
            'Серце скорочується слабко, органи досі погано кровопостачаються',
            'The heart pumps weakly and organ perfusion is still poor',
          ),
          actions: [
            {
              text: text(
                'Додайте до норадреналіну добутамін 2–5 мкг/кг за хвилину. Він може знизити тиск і спричинити аритмію.',
                'Add dobutamine 2–5 mcg/kg per minute to the norepinephrine. It can lower the blood pressure and cause arrhythmia.',
              ),
              sources: ['utd-vaso', 'ssc'],
            },
          ],
          next: 'refractory',
        },
        {
          condition: text('Тиск тримається', 'The pressure holds'),
          actions: [
            {
              text: text(
                'Не підвищуйте його понад цільовий рівень: користі це не додає, а шкода можлива.',
                'Do not push it above the target: this adds no benefit and may do harm.',
              ),
              sources: ['utd-sepsis'],
            },
          ],
          next: 'source',
        },
      ],
    },
    {
      id: 'refractory',
      title: text(
        'Якщо шок не минає, додайте гідрокортизон і перегляньте діагноз',
        'If shock persists, add hydrocortisone and rethink the diagnosis',
      ),
      timing: text(
        'коли систолічний тиск понад годину нижчий за 90 мм рт. ст. попри рідину й вазопресори',
        'when systolic pressure is below 90 mmHg for over an hour despite fluid and vasopressors',
      ),
      actions: [
        {
          text: text(
            'Радять додати гідрокортизон: 50 мг внутрішньовенно кожні 6 годин або 100 мг кожні 8 годин. Він прискорює вихід із шоку, а чи знижує смертність, відомо менш певно.',
            'Adding hydrocortisone is suggested: 50 mg intravenously every 6 hours or 100 mg every 8 hours. It speeds recovery from shock; whether it lowers mortality is less certain.',
          ),
          sources: ['utd-steroid', 'ssc'],
        },
        {
          text: text(
            'Хворий, який довго приймає глюкокортикоїди, може мати недостатність надниркових залоз. Не скасовуйте їх різко: рішення про дозу приймають індивідуально.',
            'A patient on long-term glucocorticoids may have adrenal insufficiency. Do not stop them abruptly; the dose is decided individually.',
          ),
          sources: ['utd-steroid', 'agiho'],
        },
        {
          text: text(
            'Перевірте ще раз: чи діє антибіотик на ймовірного збудника, чи не лишилося невидаленого вогнища, чи немає іншої причини шоку, як-от пневмотораксу після встановлення катетера або серцевої недостатності.',
            'Check again whether the antibiotic covers the likely organism, whether a focus has been left in place, and whether there is another cause of shock such as pneumothorax after line insertion or heart failure.',
          ),
          sources: ['utd-sepsis', 'agiho'],
        },
        {
          text: text(
            'Якщо стан і далі нестабільний, розгляньте протигрибковий препарат, навіть коли явних ознак грибкової інфекції немає.',
            'If the patient stays unstable, consider an antifungal even without clear signs of fungal infection.',
          ),
          grade: 'AIII',
          sources: ['agiho'],
        },
      ],
    },
    {
      id: 'source',
      title: text('Знайдіть вогнище та усуньте його', 'Find the source of infection and remove it'),
      timing: text('бажано протягом 6 годин', 'ideally within 6 hours'),
      actions: [
        {
          text: text(
            'Огляньте порожнину рота, шкіру, місце катетера, промежину й живіт. Гній, інфільтрат і навіть зміни в сечі можуть бути відсутні, бо немає нейтрофілів.',
            'Examine the mouth, skin, catheter site, perineum and abdomen. Pus, infiltrates and even urine changes may be missing because there are no neutrophils.',
          ),
          sources: ['utd-fn'],
        },
        {
          text: text(
            'Гнійник або емпієму слід дренувати якнайшвидше і найменш травматичним способом.',
            'An abscess or empyema has to be drained as soon as possible, by the least invasive route.',
          ),
          grade: 'AIIt',
          sources: ['agiho'],
        },
        {
          text: text(
            'Не відкладайте операцію через низькі показники крові: перелийте потрібні компоненти.',
            'Do not postpone surgery because of low counts: transfuse what is needed.',
          ),
          sources: ['agiho'],
        },
      ],
      branches: [
        {
          condition: text(
            'Імовірне джерело — центральний катетер, а хворий нестабільний',
            'The central line is the likely source and the patient is unstable',
          ),
          actions: [
            {
              text: text(
                'Забезпечте інший доступ і видаліть катетер. Не намагайтеся його зберегти й не міняйте по провіднику. Видалення потрібне також при інфекції тунелю або кишені порту.',
                'Secure other access and remove the line. Do not try to save it and do not exchange it over a guidewire. Removal is also needed when the tunnel or the port pocket is infected.',
              ),
              sources: ['utd-line', 'utd-sepsis', 'agiho'],
            },
          ],
          next: 'review',
        },
        {
          condition: text(
            'У крові золотистий стафілокок, синьогнійна паличка або кандида',
            'Blood grows Staphylococcus aureus, Pseudomonas or Candida',
          ),
          actions: [
            {
              text: text(
                'Якщо джерелом є катетер, видаліть його навіть у стабільного хворого: самі ліки таку інфекцію зазвичай не долають.',
                'If the line is the source, remove it even in a stable patient: drugs alone usually do not clear such an infection.',
              ),
              sources: ['utd-line'],
            },
          ],
          next: 'review',
        },
        {
          condition: text(
            'Біль у животі, пронос або виразки в роті',
            'Abdominal pain, diarrhoea or mouth ulcers',
          ),
          actions: [
            {
              text: text(
                'Якщо хворий отримує цефепім, додайте метронідазол 500 мг кожні 8 годин. До піперациліну/тазобактаму й карбапенемів він не потрібен, бо вони самі діють на анаероби.',
                'If the patient is on cefepime, add metronidazole 500 mg every 8 hours. Piperacillin/tazobactam and carbapenems do not need it, because they cover anaerobes themselves.',
              ),
              sources: ['utd-fn'],
            },
            {
              text: text(
                'При проносі або непрохідності кишки та нестабільному тиску почніть лікувати Clostridioides difficile, не чекаючи на аналіз.',
                'With diarrhoea or ileus and unstable blood pressure, start treating Clostridioides difficile without waiting for the test.',
              ),
              sources: ['utd-fn'],
            },
          ],
          next: 'review',
        },
      ],
    },
    {
      id: 'review',
      title: text(
        'Щодня переглядайте лікування та скасовуйте зайве',
        'Review the treatment daily and stop what is not needed',
      ),
      timing: text('щодня, особливо через 48 годин', 'daily, above all at 48 hours'),
      actions: [
        {
          text: text(
            'Скасуйте ванкоміцин через 48 годин, якщо в посівах немає збудника, який його потребує.',
            'Stop vancomycin at 48 hours if the cultures show no organism that needs it.',
          ),
          sources: ['utd-fn'],
        },
        {
          text: text(
            'Скасуйте аміноглікозид, щойно тиск стабілізувався або збудник виявився чутливим до бета-лактаму. Зазвичай це 1–3 дні.',
            'Stop the aminoglycoside once the blood pressure is stable or the organism proves sensitive to the beta-lactam. This usually takes 1–3 days.',
          ),
          sources: ['utd-fn', 'agiho'],
        },
        {
          text: text(
            'Гідрокортизон зазвичай дають 5–7 днів і припиняють без поступового зниження дози. Якщо шок повернувся, його можна призначити знову.',
            'Hydrocortisone is usually given for 5–7 days and stopped without tapering. If shock returns, it may be restarted.',
          ),
          sources: ['utd-steroid'],
        },
        {
          text: text(
            'Коли стан стабілізувався, продовжуйте за алгоритмом фебрильної нейтропенії (посилання внизу сторінки).',
            'Once the patient is stable, go on with the febrile neutropenia algorithm (link at the bottom of the page).',
          ),
          sources: ['fn-agiho'],
        },
      ],
    },
  ],
  drugs: [
    {
      name: text('Піперацилін/тазобактам', 'Piperacillin/tazobactam'),
      dose: text('4,5 г внутрішньовенно кожні 6 годин', '4.5 g intravenously every 6 hours'),
      note: text(
        'У нестабільного хворого — разом із ванкоміцином і коротким курсом аміноглікозиду. При зниженій функції нирок дозу зменшують.',
        'In an unstable patient, with vancomycin and a short course of an aminoglycoside. The dose is reduced in kidney impairment.',
      ),
      sources: ['utd-fn'],
      drugId: 'piperacillin-tazobactam',
      regimenId: 'fn-piperacillin-tazobactam',
    },
    {
      name: text('Цефепім', 'Cefepime'),
      dose: text('2 г внутрішньовенно кожні 8 годин', '2 g intravenously every 8 hours'),
      note: text(
        'Не діє на анаероби. При зниженій функції нирок дозу зменшують: надлишок препарату може спричинити сплутаність і марення.',
        'Does not cover anaerobes. The dose is reduced in kidney impairment, as excess drug may cause confusion and delirium.',
      ),
      sources: ['utd-fn', 'utd-sepsis'],
      drugId: 'cefepime',
      regimenId: 'fn-cefepime',
    },
    {
      name: text('Меропенем', 'Meropenem'),
      dose: text('1 г внутрішньовенно кожні 8 годин', '1 g intravenously every 8 hours'),
      note: text(
        '2 г кожні 8 годин — лише при ожирінні, інфекції центральної нервової системи, екстракорпоральній оксигенації крові або кліренсі креатиніну від 130 мл/хв. При зниженій функції нирок дозу зменшують.',
        '2 g every 8 hours only with obesity, central nervous system infection, extracorporeal oxygenation or a creatinine clearance of 130 mL/min or more. The dose is reduced in kidney impairment.',
      ),
      sources: ['utd-fn'],
      drugId: 'meropenem',
      regimenId: 'fn-meropenem',
    },
    {
      name: text('Іміпенем/циластатин', 'Imipenem/cilastatin'),
      dose: text(
        '500 мг (за іміпенемом) внутрішньовенно кожні 6 годин',
        '500 mg (as imipenem) intravenously every 6 hours',
      ),
      note: text(
        'При зниженій функції нирок дозу зменшують.',
        'The dose is reduced in kidney impairment.',
      ),
      sources: ['utd-fn'],
      drugId: 'imipenem-cilastatin',
    },
    {
      name: text('Ванкоміцин', 'Vancomycin'),
      dose: text(
        'Перша доза 20–35 мг/кг фактичної маси тіла, не більше 3000 мг; хворому в критичному стані ближче до верхньої межі. Далі зазвичай 15–20 мг/кг кожні 8–12 годин',
        'First dose 20–35 mg/kg of actual body weight, no more than 3000 mg, nearer the upper end in the critically ill. Then usually 15–20 mg/kg every 8–12 hours',
      ),
      note: text(
        'Наступні дози підбирають за рівнем у крові та функцією нирок. Якщо раніше висівали ентерокок, стійкий до ванкоміцину, а в крові грампозитивні коки, замість ванкоміцину дають лінезолід. Калькулятор рахує першу дозу за інструкцією, 25–30 мг/кг.',
        'Later doses follow the blood level and kidney function. If a vancomycin-resistant enterococcus was grown before and the blood now shows Gram-positive cocci, linezolid is given instead. The calculator uses the label’s first dose, 25–30 mg/kg.',
      ),
      sources: ['utd-fn'],
      drugId: 'vancomycin',
      regimenId: 'vancomycin-loading',
    },
    {
      name: text('Амікацин', 'Amikacin'),
      dose: text('15–20 мг/кг внутрішньовенно раз на добу', '15–20 mg/kg intravenously once a day'),
      note: text(
        'При зниженій функції нирок краще обрати карбапенем без аміноглікозиду. Якщо лікування триває понад 3 дні або нирки працюють нестабільно, дозу підбирають за рівнем у крові. Калькулятор рахує 15 мг/кг раз на добу, його можна перемкнути на 7,5 мг/кг кожні 12 годин.',
        'In kidney impairment a carbapenem without an aminoglycoside is preferred. If treatment lasts over 3 days or kidney function is unstable, dose by the blood level. The calculator gives 15 mg/kg once a day and can be switched to 7.5 mg/kg every 12 hours.',
      ),
      sources: ['utd-fn'],
      drugId: 'amikacin',
      regimenId: 'amikacin-fn',
    },
    {
      name: text('Тобраміцин', 'Tobramycin'),
      dose: text('5–7 мг/кг внутрішньовенно раз на добу', '5–7 mg/kg intravenously once a day'),
      note: text(
        'Заміна амікацину з тими самими застереженнями щодо нирок.',
        'An alternative to amikacin with the same kidney precautions.',
      ),
      sources: ['utd-fn'],
      drugId: 'tobramycin',
    },
    {
      name: text('Азтреонам', 'Aztreonam'),
      dose: text('2 г внутрішньовенно кожні 8 годин', '2 g intravenously every 8 hours'),
      note: text(
        'Лише якщо через алергію не можна ні цефепіму, ні карбапенемів. Обов’язково з ванкоміцином, а нестабільному хворому ще й з аміноглікозидом. Не давайте після реакції на цефтазидим.',
        'Only when allergy rules out both cefepime and carbapenems. Always with vancomycin, and in an unstable patient also with an aminoglycoside. Do not give after a reaction to ceftazidime.',
      ),
      sources: ['utd-fn'],
      drugId: 'aztreonam',
    },
    {
      name: text('Каспофунгін', 'Caspofungin'),
      dose: text(
        '70 мг внутрішньовенно в перший день, далі 50 мг раз на добу',
        '70 mg intravenously on day 1, then 50 mg once a day',
      ),
      note: text(
        'При підозрі на кандиду, стійку до флуконазолу.',
        'For suspected Candida resistant to fluconazole.',
      ),
      sources: ['utd-fn'],
      drugId: 'caspofungin',
      regimenId: 'fn-caspofungin',
    },
    {
      name: text('Амфотерицин B ліпосомальний', 'Liposomal amphotericin B'),
      dose: text('3–5 мг/кг внутрішньовенно раз на добу', '3–5 mg/kg intravenously once a day'),
      note: text(
        'При підозрі на плісеневі гриби, особливо якщо хворий отримував азол, активний проти плісені. Калькулятор рахує 3 мг/кг.',
        'For suspected mould, above all after a mould-active azole. The calculator uses 3 mg/kg.',
      ),
      sources: ['utd-fn'],
      drugId: 'amphotericin-b-liposomal',
      regimenId: 'fn-liposomal-amphotericin',
    },
    {
      name: text('Норадреналін (норепінефрин)', 'Norepinephrine (noradrenaline)'),
      dose: text(
        'Почати з 0,05–0,15 мкг/кг за хвилину; зазвичай достатньо 0,025–1 мкг/кг за хвилину',
        'Start at 0.05–0.15 mcg/kg per minute; the usual range is 0.025–1 mcg/kg per minute',
      ),
      note: text(
        'У периферичну вену — не більше 0,3 мкг/кг за хвилину і не довше 72 годин. На ампулах в Україні пишуть то сіль, то основу: 2 мг тартрату дорівнюють 1 мг основи. Перевірте це, перш ніж рахувати швидкість.',
        'Through a peripheral vein, no more than 0.3 mcg/kg per minute and no longer than 72 hours. Ukrainian ampoules state either the salt or the base: 2 mg of tartrate equals 1 mg of base. Check this before calculating the rate.',
      ),
      sources: ['utd-vaso', 'registry'],
    },
    {
      name: text('Вазопресин', 'Vasopressin'),
      dose: text(
        '0,03 одиниці за хвилину, без перерахунку на масу тіла; межі 0,01–0,04 одиниці за хвилину',
        '0.03 units per minute, not weight-based; range 0.01–0.04 units per minute',
      ),
      note: text(
        'Зазвичай як доповнення до норадреналіну. Понад 0,04 одиниці за хвилину можлива ішемія серця. Знижуйте повільно, по 0,01 одиниці кожні 30–60 хвилин, інакше тиск може впасти.',
        'Usually in addition to norepinephrine. Above 0.04 units per minute it can cause cardiac ischaemia. Lower it slowly, by 0.01 units every 30–60 minutes, or the pressure may drop.',
      ),
      sources: ['utd-vaso'],
    },
    {
      name: text('Адреналін (епінефрин)', 'Epinephrine (adrenaline)'),
      dose: text(
        'Почати з 0,01–0,2 мкг/кг за хвилину; зазвичай 0,01–0,5 мкг/кг за хвилину',
        'Start at 0.01–0.2 mcg/kg per minute; usual range 0.01–0.5 mcg/kg per minute',
      ),
      note: text(
        'Цей препарат сам підвищує лактат, тому на початку за лактатом не можна судити, чи допомагає лікування. Може спричинити аритмію та ішемію.',
        'It raises lactate by itself, so for a time lactate no longer shows whether treatment works. It can cause arrhythmia and ischaemia.',
      ),
      sources: ['utd-vaso'],
    },
    {
      name: text('Добутамін', 'Dobutamine'),
      dose: text(
        'Почати з 2–5 мкг/кг за хвилину; зазвичай 2–10, щонайбільше 20 мкг/кг за хвилину',
        'Start at 2–5 mcg/kg per minute; usually 2–10, at most 20 mcg/kg per minute',
      ),
      note: text(
        'Лише коли серце скорочується слабко, а об’єм рідини вже достатній.',
        'Only when the heart pumps weakly and enough fluid has been given.',
      ),
      sources: ['utd-vaso'],
    },
    {
      name: text('Гідрокортизон', 'Hydrocortisone'),
      dose: text(
        '50 мг внутрішньовенно кожні 6 годин або 100 мг кожні 8 годин, 5–7 днів',
        '50 mg intravenously every 6 hours or 100 mg every 8 hours, for 5–7 days',
      ),
      note: text(
        'Контролюйте глюкозу й натрій: обидва показники можуть зрости.',
        'Watch glucose and sodium; both may rise.',
      ),
      sources: ['utd-steroid'],
      drugId: 'hydrocortisone',
    },
    {
      name: text('Флудрокортизон', 'Fludrocortisone'),
      dose: text(
        '0,05–0,1 мг раз на добу через рот або зонд, 5–7 днів',
        '0.05–0.1 mg once a day by mouth or tube, for 5–7 days',
      ),
      note: text(
        'За бажанням, лише разом із гідрокортизоном: автори UpToDate віддають перевагу такому поєднанню, але багато лікарів дають тільки гідрокортизон.',
        'Optional, only with hydrocortisone: the UpToDate authors prefer the combination, but many clinicians give hydrocortisone alone.',
      ),
      sources: ['utd-steroid'],
    },
  ],
  escalate: [
    {
      text: text(
        'Переводьте до реанімації, якщо потрібні вазопресори або штучна вентиляція.',
        'Transfer to intensive care when vasopressors or mechanical ventilation are needed.',
      ),
      sources: ['utd-sepsis'],
    },
    {
      text: text(
        'Не затримуйте переведення: якщо реанімація потрібна, хворому бажано потрапити туди протягом 6 годин. Нейтропенія є доводом за раннє переведення, а не проти нього.',
        'Do not delay the transfer: a patient who needs intensive care should ideally be there within 6 hours. Neutropenia speaks for early transfer, not against it.',
      ),
      sources: ['ssc', 'agiho'],
    },
    {
      text: text(
        'Якщо шоку немає, але хворий не відповів швидко на рідину й антибіотик, спостерігайте за ним безперервно і переводьте за найменшого сумніву.',
        'If there is no shock but the patient has not responded quickly to fluid and the antibiotic, watch closely and transfer at the slightest doubt.',
      ),
      sources: ['utd-sepsis'],
    },
    {
      text: text(
        'Кличте хірурга або інтервенційного радіолога, якщо є що дренувати чи видалити: гнійник, емпієма, змертвілі тканини, інфікований катетер або імплант.',
        'Call a surgeon or an interventional radiologist when something can be drained or removed: an abscess, empyema, dead tissue, an infected line or implant.',
      ),
      sources: ['utd-sepsis', 'agiho'],
    },
    {
      text: text(
        'До переведення з’ясуйте бажання хворого й прогноз його хвороби. Якщо довготривале виживання реальне, пропонують інтенсивну терапію в повному обсязі.',
        'Before the transfer find out what the patient wants and what the prognosis of the disease is. If long-term survival is realistic, full intensive care is offered.',
      ),
      grade: 'AIII · AIIu',
      sources: ['agiho'],
    },
  ],
  avoid: [
    {
      text: text(
        'Не чекайте на гарячку, аналіз крові чи знімок, щоб почати антибіотик.',
        'Do not wait for a fever, a blood count or a scan before starting the antibiotic.',
      ),
      sources: ['utd-fn', 'utd-overview'],
    },
    {
      text: text(
        'Не призначайте філграстим чи інший фактор росту всім підряд. На виживання він не впливає, а під час відновлення нейтрофілів може погіршитися дихання аж до гострого респіраторного дистрес-синдрому.',
        'Do not give filgrastim or another growth factor routinely. It does not improve survival, and as neutrophils recover breathing may worsen, up to acute respiratory distress syndrome.',
      ),
      grade: 'DI–IIr · DIII',
      sources: ['agiho', 'utd-fn'],
    },
    {
      text: text(
        'Не вводьте розчинів крохмалю: вони збільшують смертність і потребу в діалізі. Дофамін не захищає нирки, а аритмій спричиняє більше, ніж норадреналін.',
        'Do not give starch solutions: they raise mortality and the need for dialysis. Dopamine does not protect the kidneys and causes more arrhythmia than norepinephrine.',
      ),
      sources: ['utd-sepsis', 'utd-vaso'],
    },
    {
      text: text(
        'Не вливайте рідину, доки лактат не стане нормальним: він підвищується не лише через нестачу об’єму.',
        'Do not keep giving fluid until lactate is normal: lack of volume is not the only thing that raises it.',
      ),
      sources: ['ssc', 'utd-sepsis'],
    },
    {
      text: text(
        'Радять не вводити бікарбонат лише для того, щоб підняти тиск. Його пропонують, коли pH 7,2 або нижчий і водночас є гостре ушкодження нирок 2–3 стадії.',
        'Giving bicarbonate just to raise the blood pressure is suggested against. It is suggested when pH is 7.2 or lower together with stage 2–3 acute kidney injury.',
      ),
      sources: ['ssc'],
    },
    {
      text: text(
        'Не використовуйте неінвазивну вентиляцію, якщо тиск кисню в артеріальній крові, поділений на його частку у вдихуваному повітрі (PaO₂/FiO₂), нижчий за 150 мм рт. ст.: зволікання з інтубацією збільшує смертність.',
        'Do not use non-invasive ventilation when the arterial oxygen pressure divided by the inspired oxygen fraction (PaO₂/FiO₂) is below 150 mmHg: a delayed intubation raises mortality.',
      ),
      grade: 'DIIt',
      sources: ['agiho'],
    },
  ],
  monitoring: [
    {
      text: text(
        'Часто перевіряйте тиск, пульс, дихання, свідомість і капілярне наповнення. Мета: середній артеріальний тиск близько 65 мм рт. ст., сечі щонайменше 0,5 мл/кг за годину, капіляри наповнюються за 3 секунди або швидше.',
        'Check blood pressure, pulse, breathing, consciousness and capillary refill often. Aim for a mean arterial pressure of about 65 mmHg, at least 0.5 mL/kg of urine per hour and capillary refill of 3 seconds or less.',
      ),
      sources: ['utd-sepsis'],
    },
    {
      text: text(
        'Повторюйте лактат приблизно кожні 6 годин, доки він явно не знизиться. Якщо він знову зростає, шукайте причину поганого кровопостачання.',
        'Repeat lactate about every 6 hours until it has clearly fallen. If it rises again, look for a cause of poor perfusion.',
      ),
      sources: ['utd-sepsis'],
    },
    {
      text: text(
        'Еритроцити переливайте, коли гемоглобін нижчий за 70 г/л. Винятки, коли переливають раніше: ішемія міокарда, тяжка гіпоксемія, гостра кровотеча.',
        'Transfuse red cells when haemoglobin falls below 70 g/L. Exceptions, when it is given earlier: myocardial ischaemia, severe hypoxaemia, acute bleeding.',
      ),
      sources: ['agiho', 'utd-sepsis'],
    },
    {
      text: text(
        'Тромбоцити для профілактики переливайте при рівні 10 × 10⁹/л або нижче, якщо інших чинників кровотечі немає. При сепсисі та перед інвазивною процедурою поріг визначають індивідуально.',
        'Give prophylactic platelets at 10 × 10⁹/L or lower when no other bleeding risk is present. In sepsis and before an invasive procedure the threshold is set individually.',
      ),
      grade: 'BI–IItr · AIII',
      sources: ['agiho'],
    },
    {
      text: text(
        'Якщо глюкоза досягла 10 ммоль/л (180 мг/дл), почніть інсулін. Під час лікування гідрокортизоном перевіряйте її частіше.',
        'Start insulin once glucose reaches 10 mmol/L (180 mg/dL). Check it more often during hydrocortisone.',
      ),
      sources: ['ssc', 'agiho'],
    },
    {
      text: text(
        'Коли нейтрофіли починають відновлюватися, стежте за диханням: у цей час легеневі симптоми можуть з’явитися або посилитися.',
        'Watch the breathing as neutrophils start to recover: lung symptoms may appear or worsen at that time.',
      ),
      sources: ['utd-fn', 'agiho'],
    },
  ],
  remarks: [
    {
      text: text(
        'Аміноглікозид. UpToDate додає його нестабільному хворому до цефепіму або піперациліну/тазобактаму. Німецька настанова каже лише, що його можна розглянути при септичному шоці, і нагадує про шкоду для нирок.',
        'Aminoglycoside. UpToDate adds it to cefepime or piperacillin/tazobactam in an unstable patient. The German guideline says only that it may be considered in septic shock and recalls the harm to the kidneys.',
      ),
      grade: 'AGIHO BIII',
      sources: ['utd-fn', 'agiho'],
    },
    {
      text: text(
        'Ванкоміцин. Сторінка фебрильної нейтропенії не радить додавати його без показань, і для стабільного хворого це правильно. Нестабільність UpToDate вважає окремим показанням; німецька настанова щодо сепсису про нього не згадує.',
        'Vancomycin. The febrile neutropenia page advises against adding it without a reason, which holds for a stable patient. UpToDate counts instability as a reason of its own; the German sepsis guideline does not mention it.',
      ),
      sources: ['utd-fn', 'fn-agiho', 'agiho'],
    },
    {
      text: text(
        'Перший бета-лактам. Німецька настанова для сепсису називає піперацилін/тазобактам, меропенем та іміпенем, але не цефепім. UpToDate вважає цефепім рівноцінним.',
        'First beta-lactam. For sepsis the German guideline names piperacillin/tazobactam, meropenem and imipenem but not cefepime. UpToDate treats cefepime as equal.',
      ),
      sources: ['agiho', 'utd-fn'],
    },
    {
      text: text(
        'Протигрибковий препарат. UpToDate зазвичай не додає його на початку, якщо немає ознак грибкової інфекції. Міжнародна настанова також радить не давати його всім. Німецька пропонує розглянути його при чинниках ризику або стійкій нестабільності.',
        'Antifungal. UpToDate usually does not add one at the start without signs of fungal infection, and the international guideline also suggests against giving it to everyone. The German one suggests considering it with risk factors or persistent instability.',
      ),
      sources: ['utd-fn', 'ssc', 'agiho'],
    },
    {
      text: text(
        'Тривалість антибіотика. Загальна стаття UpToDate про сепсис радить лікувати до відновлення нейтрофілів. Стаття про нейтропенічну гарячку й німецька настанова 2024 року дозволяють зупинитися раніше, якщо гарячка минула і хворий одужує.',
        'Length of the antibiotic. The general UpToDate sepsis topic treats until the neutrophils recover. Its neutropenic fever topic and the German guideline of 2024 allow stopping earlier once the fever has gone and the patient is recovering.',
      ),
      sources: ['utd-sepsis', 'utd-fn', 'fn-agiho'],
    },
    {
      text: text(
        'Імуноглобулін. Міжнародна настанова радить не призначати його при сепсисі. Німецька бачить лише слабкі підстави, але рекомендує його хворим із доведеним дефіцитом антитіл.',
        'Immunoglobulin. The international guideline suggests against it in sepsis. The German one sees only weak grounds but recommends it in patients with a proven antibody deficiency.',
      ),
      sources: ['ssc', 'agiho'],
    },
    {
      text: text(
        'Норадреналін, адреналін, вазопресин, добутамін, гідрокортизон для ін’єкцій і флудрокортизон у таблетках зареєстровані в Україні. Є й готовий розчин норадреналіну 10 мкг/мл, у 200 разів слабший за концентрат 2 мг/мл: не переплутайте флакони.',
        'Norepinephrine, epinephrine, vasopressin, dobutamine, injectable hydrocortisone and fludrocortisone tablets are registered in Ukraine. A ready-made norepinephrine solution of 10 mcg/mL also exists, 200 times weaker than the 2 mg/mL concentrate: do not mix the vials up.',
      ),
      sources: ['registry'],
    },
    {
      text: text(
        'Досліджень саме на хворих із нейтропенією майже немає. Рекомендації щодо рідини, вазопресорів і гідрокортизону перенесено із загальних настанов.',
        'There are almost no trials in neutropenic patients. The advice on fluid, vasopressors and hydrocortisone is carried over from general guidelines.',
      ),
      sources: ['agiho'],
    },
  ],
  links: [
    {
      label: text(
        'Фебрильна нейтропенія: ризик, перша лінія, що далі',
        'Febrile neutropenia: risk, first line, what next',
      ),
      to: '/diseases?section=febrile-neutropenia',
    },
    {
      label: text('Нейтропенічний ентероколіт', 'Neutropenic enterocolitis'),
      to: routes.emergency('neutropenic-enterocolitis'),
    },
  ],
  articles: ['moz', 'uptodate', 'other'],
  sources: [
    {
      id: 'utd-sepsis',
      name: 'UpToDate: Evaluation and management of suspected sepsis and septic shock in adults',
      url: 'https://www.uptodate.com/contents/evaluation-and-management-of-suspected-sepsis-and-septic-shock-in-adults',
      checkedOn: '2026-12-21',
      updatedOn: '2026-12-01',
    },
    {
      id: 'utd-fn',
      name: 'UpToDate: Treatment of neutropenic fever in adults with hematologic malignancies and hematopoietic cell transplant recipients (high-risk patients)',
      url: 'https://www.uptodate.com/contents/treatment-of-neutropenic-fever-in-adults-with-hematologic-malignancies-and-hematopoietic-cell-transplant-recipients-high-risk-patients',
      checkedOn: '2026-12-21',
      updatedOn: '2026-12-09',
    },
    {
      id: 'utd-def',
      name: 'UpToDate: Sepsis syndromes in adults: Epidemiology, definitions, clinical presentation, diagnosis, and prognosis',
      url: 'https://www.uptodate.com/contents/sepsis-syndromes-in-adults-epidemiology-definitions-clinical-presentation-diagnosis-and-prognosis',
      checkedOn: '2026-12-21',
      updatedOn: '2026-12-01',
    },
    {
      id: 'utd-vaso',
      name: 'UpToDate: Use of vasopressors and inotropes, with its adult dose table',
      url: 'https://www.uptodate.com/contents/use-of-vasopressors-and-inotropes',
      checkedOn: '2026-12-21',
      updatedOn: '2026-03-25',
    },
    {
      id: 'utd-steroid',
      name: 'UpToDate: Corticosteroid therapy for septic shock in adults',
      url: 'https://www.uptodate.com/contents/corticosteroid-therapy-for-septic-shock-in-adults',
      checkedOn: '2026-12-21',
      updatedOn: '2026-11-05',
    },
    {
      id: 'utd-line',
      name: 'UpToDate: Intravascular non-hemodialysis catheter-related infection: Treatment',
      url: 'https://www.uptodate.com/contents/intravascular-non-hemodialysis-catheter-related-infection-treatment',
      checkedOn: '2026-12-21',
      updatedOn: '2025-09-04',
    },
    {
      id: 'utd-overview',
      name: 'UpToDate: Overview of neutropenic fever syndromes',
      url: 'https://www.uptodate.com/contents/overview-of-neutropenic-fever-syndromes',
      checkedOn: '2026-12-21',
      updatedOn: '2026-04-02',
    },
    {
      id: 'ssc',
      name: 'Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2026 (SCCM/ESICM), adult recommendations',
      url: 'https://survivingsepsis.org/guidelines/adult-patients',
      checkedOn: '2026-12-21',
      updatedOn: '2026-03-23',
    },
    {
      id: 'agiho',
      name: 'Kochanek M et al. Management of sepsis in neutropenic cancer patients: 2018 guidelines from AGIHO and iCHOP (DGHO). Ann Hematol 2019;98:1051–69',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6469653/',
      checkedOn: '2026-12-21',
    },
    {
      id: 'fn-agiho',
      name: 'Sandherr M et al. 2024 update of the AGIHO guideline on fever of unknown origin in neutropenic adults. Lancet Reg Health Eur 2025;51:101214',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11836497/',
      checkedOn: '2026-10-11',
    },
    {
      id: 'registry',
      name: 'Державний реєстр лікарських засобів України, відкриті дані (reestr.csv)',
      url: 'https://data.gov.ua/dataset/reestr_likarskyh_zasobiv_moz',
      checkedOn: '2026-12-21',
    },
  ],
}

export default entry
