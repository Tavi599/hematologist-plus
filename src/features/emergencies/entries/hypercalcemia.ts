import { routes } from '../../../app/routes'
import { text, type Emergency } from '../types'

const entry: Emergency = {
  id: 'hypercalcemia',
  group: 'metabolic',
  title: text('Гіперкальціємія при пухлинах', 'Hypercalcaemia of malignancy'),
  summary: text(
    'Пухлина змушує кістки віддавати кальцій або посилює його всмоктування в кишці, і рівень кальцію в крові зростає. Хворий втрачає багато рідини із сечею, зневоднюється, нирки виводять кальцій дедалі гірше, і його рівень зростає ще більше. Тяжка гіперкальціємія призводить до сплутаності, коми й ниркової недостатності, тому лікування починають, не чекаючи, доки з’ясують причину.',
    'The tumour makes the bones release calcium, or makes the gut absorb more of it, and the calcium level in the blood rises. The patient loses a lot of fluid in the urine and becomes dehydrated, the kidneys clear calcium less and less well, and the level climbs further. Severe hypercalcaemia leads to confusion, coma and kidney failure, so treatment starts before the cause is known.',
  ),
  keywords: [
    'гіперкальціємія',
    'гіперкальціємічний криз',
    'кальцій',
    'високий кальцій',
    'іонізований кальцій',
    'скоригований кальцій',
    'псевдогіперкальціємія',
    'золедронова кислота',
    'памідронат',
    'кальцитонін',
    'деносумаб',
    'бісфосфонати',
    'PTHrP',
    'кальцитріол',
    'hypercalcaemia',
    'hypercalcemia',
    'hypercalcemia of malignancy',
    'calcium',
    'zoledronic acid',
    'calcitonin',
    'bisphosphonate',
  ],
  suspect: [
    {
      text: text(
        'Хворий багато п’є й часто мочиться, втратив апетит, його нудить, є закреп, наростає слабкість. Окремо ці скарги нічого не доводять, але разом при мієломі чи лімфомі вони є приводом визначити кальцій.',
        'The patient drinks and passes a lot of urine, has lost their appetite, feels sick, is constipated and increasingly weak. None of these proves anything alone, but together, in myeloma or lymphoma, they are a reason to measure calcium.',
      ),
      sources: ['utd-clin', 'utd-mm'],
    },
    {
      text: text(
        'Сонливість, сплутаність, оглушення або кома. Вони ймовірніші в літніх людей і тоді, коли кальцій зростає швидко.',
        'Drowsiness, confusion, stupor or coma. They are more likely in older people and when the calcium rises quickly.',
      ),
      sources: ['utd-clin'],
    },
    {
      text: text(
        'Ознаки зневоднення й підвищений креатинін. Високий кальцій звужує судини нирок і змушує їх втрачати сіль та воду, тому фільтрація падає. При кальції 3–3,75 ммоль/л це ще оборотно.',
        'Signs of dehydration and a raised creatinine. High calcium narrows the kidney vessels and makes the kidneys lose salt and water, so filtration falls. At calcium levels of 3–3.75 mmol/L this is still reversible.',
      ),
      sources: ['utd-clin'],
    },
    {
      text: text(
        'На електрокардіограмі вкорочується інтервал QT. При тяжкій гіперкальціємії описано аритмії, а також підйом сегмента ST, схожий на інфаркт міокарда.',
        'The QT interval on the electrocardiogram is shortened. In severe hypercalcaemia arrhythmias have been described, and so has ST elevation that looks like a myocardial infarction.',
      ),
      sources: ['utd-clin'],
    },
    {
      text: text(
        'При мієломі кальцій вивільняється з кісток, які руйнують остеокласти. При лімфомі Ходжкіна майже завжди, а при неходжкінських лімфомах приблизно в третині випадків причиною є кальцитріол, активна форма вітаміну D, яку виробляють клітини пухлини або макрофаги. Частина неходжкінських лімфом, зокрема Т-клітинна лейкемія/лімфома дорослих, виділяє білок, подібний до паратиреоїдного гормону (PTHrP).',
        'In myeloma the calcium comes from bone broken down by osteoclasts. In almost all cases in Hodgkin lymphoma, and in about a third in non-Hodgkin lymphomas, the cause is calcitriol, the active form of vitamin D, made by the tumour cells or by macrophages. Some non-Hodgkin lymphomas, adult T-cell leukaemia/lymphoma among them, secrete parathyroid hormone-related protein (PTHrP).',
      ),
      sources: ['utd-mech'],
    },
  ],
  criteria: [
    {
      text: text(
        'Легка гіперкальціємія: кальцій, скоригований за альбуміном, вищий за норму, але менший ніж 3 ммоль/л (12 мг/дл).',
        'Mild: albumin-corrected calcium above normal but below 3 mmol/L (12 mg/dL).',
      ),
      sources: ['utd', 'es'],
    },
    {
      text: text(
        'Помірна: 3–3,5 ммоль/л (12–14 мг/дл). Якщо кальцій підвищений давно, хворий може добре це переносити. Якщо він зріс до цих значень швидко, свідомість може помітно порушитися, і тоді лікують як тяжку гіперкальціємію.',
        'Moderate: 3–3.5 mmol/L (12–14 mg/dL). A patient whose calcium has been high for a long time may tolerate it well. After a rapid rise to this level consciousness may be clearly affected, and then it is treated as severe.',
      ),
      sources: ['utd', 'es'],
    },
    {
      text: text(
        'Тяжка: понад 3,5 ммоль/л (14 мг/дл). Її лікують активно, навіть якщо симптомів немає.',
        'Severe: above 3.5 mmol/L (14 mg/dL). It is treated actively even without symptoms.',
      ),
      sources: ['utd', 'es'],
    },
    {
      text: text(
        'За іонізованим кальцієм, якщо норма лабораторії 1,2–1,4 ммоль/л: легка — 1,4–2 ммоль/л, помірна — 2–2,5 ммоль/л, тяжка — 2,5–3 ммоль/л. Якщо норма у вашій лабораторії інша, ці межі теж будуть іншими.',
        'By ionised calcium, when the laboratory’s normal range is 1.2–1.4 mmol/L: mild 1.4–2 mmol/L, moderate 2–2.5 mmol/L, severe 2.5–3 mmol/L. If your laboratory has another normal range, these limits differ too.',
      ),
      sources: ['utd'],
    },
  ],
  workup: [
    {
      text: text(
        'Загальний кальцій разом з альбуміном, повторно, щоб підтвердити результат. Скоригований кальцій (ммоль/л) = виміряний кальцій + 0,02 × (40 − альбумін у г/л). Наприклад, при кальції 2,9 ммоль/л та альбуміні 25 г/л скоригований кальцій становить 3,2 ммоль/л.',
        'Total calcium together with albumin, repeated to confirm the result. Corrected calcium (mmol/L) = measured calcium + 0.02 × (40 − albumin in g/L). For example, with calcium 2.9 mmol/L and albumin 25 g/L the corrected calcium is 3.2 mmol/L.',
      ),
      sources: ['utd-dx', 'bondronat'],
    },
    {
      text: text(
        'Іонізований кальцій, якщо альбумін не в нормі, а лабораторія надійно виконує цей аналіз. Він точніший за формулу, бо показує саме активний кальцій. Низький альбумін може приховати справжню гіперкальціємію: загальний кальцій тоді виглядає нормальним.',
        'Ionised calcium when albumin is abnormal and the laboratory measures it reliably. It is more accurate than the formula, because it shows the active calcium itself. A low albumin can hide true hypercalcaemia: total calcium then looks normal.',
      ),
      sources: ['utd-dx', 'utd'],
    },
    {
      text: text(
        'При мієломі без симптомів гіперкальціємії обов’язково визначте іонізований кальцій до початку лікування. Зрідка моноклональний білок сам зв’язує кальцій: загальний кальцій високий, а іонізований нормальний. Це псевдогіперкальціємія, і формула з альбуміном її не розпізнає, бо кальцій зв’язаний не з альбуміном.',
        'In myeloma without symptoms of hypercalcaemia, always measure ionised calcium before treating. Rarely the monoclonal protein itself binds calcium: total calcium is high while ionised calcium is normal. This is pseudohypercalcaemia, and the albumin formula does not detect it, because the calcium is not bound to albumin.',
      ),
      sources: ['utd-mm', 'utd-dx'],
    },
    {
      text: text(
        'Креатинін і кліренс креатиніну: від них залежать вибір препарату, його доза та швидкість введення. Також калій, магній і фосфат, бо під час лікування вони можуть знизитися.',
        'Creatinine and creatinine clearance: they decide the drug, its dose and the rate of infusion. Also potassium, magnesium and phosphate, because they can fall during treatment.',
      ),
      sources: ['es', 'utd', 'pamidronate'],
    },
    {
      text: text(
        'Електрокардіограма: шукайте вкорочений інтервал QT та аритмію.',
        'Electrocardiogram: look for a short QT interval and arrhythmia.',
      ),
      sources: ['utd-clin'],
    },
    {
      text: text(
        'Паратиреоїдний гормон (ПТГ), узятий одночасно з кальцієм, навіть якщо пухлина вже відома: первинний гіперпаратиреоз у хворих на рак трапляється частіше, ніж у решти людей. Підвищений ПТГ або ПТГ у верхній половині норми при високому кальції вказує саме на нього. ПТГ нижче 20 пг/мл свідчить про іншу причину, найчастіше пухлину.',
        'Parathyroid hormone (PTH), taken together with calcium, even when the tumour is already known: primary hyperparathyroidism is more common in people with cancer than in others. A raised PTH, or one in the upper half of normal, with a high calcium points to it. A PTH below 20 pg/mL points to another cause, most often a tumour.',
      ),
      sources: ['utd-dx', 'utd-mech'],
    },
    {
      text: text(
        'Якщо ПТГ низький, а причина не очевидна: білок, подібний до паратиреоїдного гормону (PTHrP), 1,25-дигідроксивітамін D (кальцитріол) і 25-гідроксивітамін D. Високий кальцитріол буває при лімфомі та гранулематозних хворобах, високий PTHrP — при пухлині, яка виділяє цей білок, а дуже високий 25-гідроксивітамін D свідчить про передозування вітаміну D.',
        'If PTH is low and the cause is not obvious: parathyroid hormone-related protein (PTHrP), 1,25-dihydroxyvitamin D (calcitriol) and 25-hydroxyvitamin D. Calcitriol is high in lymphoma and granulomatous disease, PTHrP in a tumour that secretes it, and a very high 25-hydroxyvitamin D means vitamin D intoxication.',
      ),
      sources: ['utd-dx', 'utd-mech'],
    },
    {
      text: text(
        '25-гідроксивітамін D потрібен і тоді, коли причина відома: якщо його бракує, після золедронової кислоти або деносумабу кальцій частіше падає нижче норми.',
        '25-hydroxyvitamin D is needed even when the cause is known: if it is low, calcium more often falls below normal after zoledronic acid or denosumab.',
      ),
      sources: ['utd', 'es'],
    },
    {
      text: text(
        'Якщо пухлину ще не знайдено, шукайте мієлому: електрофорез білків сироватки й сечі та вільні легкі ланцюги в сироватці. Якщо вони нічого не показали, визначте тиреотропний гормон і вітамін A.',
        'If no tumour has been found yet, look for myeloma: serum and urine protein electrophoresis and serum free light chains. If they show nothing, measure thyroid-stimulating hormone and vitamin A.',
      ),
      sources: ['utd-dx'],
    },
  ],
  algorithm: [
    {
      id: 'confirm',
      title: text(
        'Підтвердьте гіперкальціємію й оцініть, наскільки вона тяжка',
        'Confirm the hypercalcaemia and judge how severe it is',
      ),
      timing: text('одразу', 'at once'),
      actions: [
        {
          text: text(
            'Перерахуйте кальцій за альбуміном або визначте іонізований кальцій. Оцініть свідомість, ознаки зневоднення, діурез, роботу серця й нирок.',
            'Correct the calcium for albumin or measure ionised calcium. Assess consciousness, dehydration, urine output, heart and kidney function.',
          ),
          sources: ['utd', 'utd-dx'],
        },
        {
          text: text(
            'Скасуйте все, що підвищує кальцій: тіазидні діуретики, препарати літію, кальцій, вітамін D, вітамін A і полівітаміни з кальцієм.',
            'Stop everything that raises calcium: thiazide diuretics, lithium, calcium, vitamin D, vitamin A and multivitamins with calcium.',
          ),
          sources: ['utd', 'utd-dx'],
        },
        {
          text: text(
            'Якщо є симптоми або кальцій понад 3,5 ммоль/л, візьміть кров на аналізи й починайте лікувати, не чекаючи результатів про причину.',
            'If there are symptoms or calcium is above 3.5 mmol/L, take the blood samples and start treatment without waiting for the results on the cause.',
          ),
          sources: ['utd-dx'],
        },
      ],
      branches: [
        {
          condition: text(
            'Кальцій до 3,5 ммоль/л, зріс давно, симптомів немає або вони незначні',
            'Calcium up to 3.5 mmol/L, long-standing, with no or only mild symptoms',
          ),
          actions: [
            {
              text: text(
                'Негайне зниження кальцію може бути непотрібним.',
                'Lowering the calcium immediately may not be needed.',
              ),
              sources: ['utd'],
            },
          ],
          next: 'mild',
        },
        {
          condition: text(
            'Кальцій понад 3,5 ммоль/л, або є сонливість чи оглушення, або кальцій швидко зріс понад 3 ммоль/л і погіршилася свідомість',
            'Calcium above 3.5 mmol/L, or drowsiness or stupor, or a rapid rise above 3 mmol/L with impaired consciousness',
          ),
          actions: [
            {
              text: text(
                'Потрібне активне лікування: рідина у вену, кальцитонін і бісфосфонат. Їх призначають разом, бо вони діють із різною швидкістю.',
                'Active treatment is needed: intravenous fluid, calcitonin and a bisphosphonate. They are prescribed together because they act at different speeds.',
              ),
              sources: ['utd'],
            },
          ],
          next: 'fluids',
        },
      ],
    },
    {
      id: 'mild',
      title: text(
        'Немає симптомів: приберіть те, що підвищує кальцій, і лікуйте пухлину',
        'No symptoms: remove what raises calcium and treat the tumour',
      ),
      actions: [
        {
          text: text(
            'Порадьте пити щонайменше 6–8 склянок води на день, не залежуватися в ліжку й отримувати з їжею не більше ніж 1000 мг кальцію на добу. Зневоднення й нерухомість підвищують кальцій.',
            'Advise at least 6–8 glasses of water a day, no prolonged bed rest and no more than 1000 mg of calcium a day in the diet. Dehydration and immobility raise calcium.',
          ),
          sources: ['utd'],
        },
        {
          text: text(
            'Далі лікування залежить від причини. Endocrine Society рекомендує бісфосфонат у вену або деносумаб усім дорослим із гіперкальціємією, спричиненою пухлиною, тому при активній мієломі чи лімфомі обговоріть і цей крок.',
            'What follows depends on the cause. The Endocrine Society recommends an intravenous bisphosphonate or denosumab for all adults with hypercalcaemia of malignancy, so in active myeloma or lymphoma discuss this step too.',
          ),
          grade: 'Endocrine Society 1⊕OOO',
          sources: ['utd', 'es'],
        },
        {
          text: text(
            'Якщо з’явилися сонливість чи сплутаність або кальцій швидко зростає, переходьте до кроку 3.',
            'If drowsiness or confusion appears, or the calcium rises quickly, go on to step 3.',
          ),
          sources: ['utd'],
        },
      ],
    },
    {
      id: 'fluids',
      title: text(
        'Відновіть об’єм рідини розчином натрію хлориду 0,9 %',
        'Restore the fluid volume with 0.9% sodium chloride',
      ),
      timing: text('негайно, протягом 24–48 годин', 'at once, over 24–48 hours'),
      actions: [
        {
          text: text(
            'Якщо немає набряків, вводьте у вену розчин натрію хлориду 0,9 % спочатку зі швидкістю 200–300 мл/год. Далі добирайте швидкість так, щоб діурез був 100–150 мл/год. Більшість хворих із тяжкою гіперкальціємією дуже зневоднені, а без рідини нирки не виводять кальцій.',
            'If there is no oedema, give 0.9% sodium chloride intravenously, at first at 200–300 mL/h. Then adjust the rate to keep the urine output at 100–150 mL/h. Most patients with severe hypercalcaemia are very dehydrated, and without fluid the kidneys do not clear calcium.',
          ),
          sources: ['utd'],
        },
        {
          text: text(
            'Швидкість залежить від віку, роботи серця й нирок. Регулярно перевіряйте, чи немає перевантаження: задишки, хрипів у легенях, набряків.',
            'The rate depends on age, heart and kidney function. Check regularly for overload: breathlessness, crackles in the lungs, oedema.',
          ),
          sources: ['utd', 'es'],
        },
        {
          text: text(
            'Не давайте фуросемід усім підряд, щоб «вимити кальцій»: він знову зневоднює і знижує калій та магній. Його призначають обережно, лише при порушеній функції нирок або серцевій недостатності, щоб не допустити перевантаження, і тільки після того, як об’єм рідини відновлено.',
            'Do not give furosemide routinely to “wash the calcium out”: it dehydrates the patient again and lowers potassium and magnesium. It is used with care only in impaired kidney function or heart failure, to prevent overload, and only after the fluid volume has been restored.',
          ),
          grade: 'UpToDate 2C',
          sources: ['utd', 'es', 'zoledronate'],
        },
        {
          text: text(
            'Сама рідина за першу добу знижує кальцій лише на 0,25–0,375 ммоль/л і рідко повертає його до норми, тому одночасно готуйте наступні кроки.',
            'Fluid alone lowers calcium by only 0.25–0.375 mmol/L over the first 24 hours and rarely brings it back to normal, so prepare the next steps at the same time.',
          ),
          sources: ['es', 'utd'],
        },
      ],
      branches: [
        {
          condition: text(
            'Рідину вводити небезпечно через ниркову або серцеву недостатність',
            'Fluid cannot be given safely because of kidney or heart failure',
          ),
          actions: [
            {
              text: text(
                'Одразу кличте нефролога, щоб вирішити питання про гемодіаліз.',
                'Call a nephrologist at once to decide on haemodialysis.',
              ),
              sources: ['utd'],
            },
          ],
          next: 'refractory',
        },
      ],
    },
    {
      id: 'calcitonin',
      title: text(
        'Додайте кальцитонін, якщо він є, щоб швидко знизити кальцій',
        'Add calcitonin, if you have it, to bring the calcium down quickly',
      ),
      timing: text('одночасно з рідиною', 'together with the fluids'),
      actions: [
        {
          text: text(
            'Хворому із симптомами й кальцієм понад 3,5 ммоль/л введіть кальцитонін лосося 4 МО/кг підшкірно або внутрішньом’язово. Кальцій почне знижуватися за 4–6 годин, щонайбільше на 0,3–0,5 ммоль/л.',
            'In a patient with symptoms and calcium above 3.5 mmol/L give salmon calcitonin 4 IU/kg subcutaneously or intramuscularly. Calcium starts to fall within 4–6 hours, by 0.3–0.5 mmol/L at most.',
          ),
          grade: 'UpToDate 2C',
          sources: ['utd'],
        },
        {
          text: text(
            'Через 4–6 годин повторіть аналіз на кальцій. Якщо він знизився, продовжуйте ту саму дозу кожні 12 годин. Якщо знизився недостатньо, дозу можна збільшити до 8 МО/кг кожні 6–12 годин. Загалом кальцитонін дають 24–48 годин, бо далі він перестає діяти.',
            'Repeat the calcium 4–6 hours later. If it has fallen, continue the same dose every 12 hours. If the fall is not enough, the dose may be raised to 8 IU/kg every 6–12 hours. Calcitonin is given for 24–48 hours in all, because after that it stops working.',
          ),
          sources: ['utd'],
        },
        {
          text: text(
            'Якщо кальцитоніну немає, не відкладайте решту лікування: рідину й бісфосфонат застосовують і без нього. В Україні препарат зараз не зареєстрований.',
            'If there is no calcitonin, do not put the rest of the treatment off: fluids and a bisphosphonate are used without it too. The drug is not registered in Ukraine at present.',
          ),
          sources: ['utd', 'register'],
        },
      ],
    },
    {
      id: 'antiresorptive',
      title: text(
        'Зупиніть руйнування кісток: золедронова кислота або деносумаб',
        'Stop the bone breakdown: zoledronic acid or denosumab',
      ),
      timing: text('призначайте разом із рідиною', 'prescribe with the fluids'),
      actions: [
        {
          text: text(
            'Це головне лікування, бо саме воно утримує кальцій тижнями. Бісфосфонат починає діяти на 2–4-й день, тому призначайте його на самому початку, разом із рідиною, а не тоді, коли рідина вже не допомогла.',
            'This is the main treatment, because it is what holds the calcium down for weeks. A bisphosphonate takes effect on days 2–4, so prescribe it at the very start, along with the fluids, not after fluids have failed.',
          ),
          grade: 'Endocrine Society 1⊕OOO',
          sources: ['utd', 'es'],
        },
        {
          text: text(
            'Перед введенням перевірте креатинін, огляньте рот і починайте інфузію, щойно зневоднення усунено. Некроз щелепи пов’язаний із повторними введеннями, тому при разовій інфузії через гостру гіперкальціємію цей ризик може мати менше значення.',
            'Before giving it check the creatinine, look into the mouth, and start the infusion once dehydration is corrected. Osteonecrosis of the jaw is linked to repeated doses, so for a single infusion in acute hypercalcaemia this risk may matter less.',
          ),
          sources: ['utd', 'es', 'zoledronate'],
        },
      ],
      branches: [
        {
          condition: text('Функція нирок не порушена', 'Kidney function is normal'),
          actions: [
            {
              text: text(
                'Золедронова кислота 4 мг у вену не швидше ніж за 15 хвилин. Вона ефективніша за памідронат: кальцій нормалізується у 87–88 % хворих проти 70 %.',
                'Zoledronic acid 4 mg intravenously over no less than 15 minutes. It works better than pamidronate: calcium returns to normal in 87–88% of patients against 70%.',
              ),
              grade: 'UpToDate 2B',
              sources: ['utd', 'zoledronate'],
            },
          ],
          next: 'steroids',
        },
        {
          condition: text(
            'Функція нирок знижена, але креатинін менший ніж 400 мкмоль/л (4,5 мг/дл)',
            'Kidney function is reduced, but creatinine is below 400 µmol/L (4.5 mg/dL)',
          ),
          actions: [
            {
              text: text(
                'Бісфосфонат можливий, але обережно. Спершу введіть достатньо рідини, потім золедронову кислоту 2–4 мг повільніше, за 30–60 хвилин: що швидша інфузія, то більша шкода для ниркових канальців.',
                'A bisphosphonate is possible, but with caution. First give enough fluid, then zoledronic acid 2–4 mg more slowly, over 30–60 minutes: the faster the infusion, the greater the harm to the kidney tubules.',
              ),
              sources: ['utd'],
            },
            {
              text: text(
                'Якщо кліренс креатиніну нижчий за 30 мл/хв, безпечніше обрати деносумаб, навіть коли креатинін ще менший ніж 400 мкмоль/л. Endocrine Society при такому кліренсі вважає золедронову кислоту й памідронат протипоказаними.',
                'If creatinine clearance is below 30 mL/min, denosumab is the safer choice, even while creatinine is still below 400 µmol/L. At that clearance the Endocrine Society considers zoledronic acid and pamidronate contraindicated.',
              ),
              sources: ['es'],
            },
            {
              text: text(
                'Інший варіант — деносумаб: він не шкодить ниркам. Endocrine Society при нирковій недостатності віддає перевагу йому.',
                'The other option is denosumab: it does not harm the kidneys. The Endocrine Society favours it in renal insufficiency.',
              ),
              sources: ['es', 'utd-mmbone'],
            },
          ],
          next: 'steroids',
        },
        {
          condition: text(
            'Креатинін 400 мкмоль/л (4,5 мг/дл) або вищий, або є алергія на бісфосфонати',
            'Creatinine 400 µmol/L (4.5 mg/dL) or higher, or allergy to bisphosphonates',
          ),
          actions: [
            {
              text: text(
                'Деносумаб 60 мг підшкірно, одночасно з рідиною та кальцитоніном. Ниркам він не шкодить, але при їхній недостатності кальцій може надто впасти, тому часто його перевіряйте.',
                'Denosumab 60 mg subcutaneously, together with fluids and calcitonin. It does not harm the kidneys, but when they are failing the calcium may fall too far, so check it often.',
              ),
              sources: ['utd'],
            },
            {
              text: text(
                'Пам’ятайте, що ниркову недостатність могла спричинити сама гостра гіперкальціємія. Тоді відмова від бісфосфонату може бути невиправданою.',
                'Remember that the kidney failure may itself be caused by the acute hypercalcaemia. In that case withholding a bisphosphonate may be unwarranted.',
              ),
              sources: ['utd'],
            },
          ],
          next: 'steroids',
        },
      ],
    },
    {
      id: 'steroids',
      title: text(
        'При лімфомі та мієломі вирішіть, чи потрібен глюкокортикоїд',
        'In lymphoma and myeloma decide whether a glucocorticoid is needed',
      ),
      actions: [],
      branches: [
        {
          condition: text('Лімфома, високий кальцитріол', 'Lymphoma with a high calcitriol'),
          actions: [
            {
              text: text(
                'Дайте преднізон 20–40 мг на добу всередину й обмежте кальцій у їжі. Глюкокортикоїд гальмує утворення кальцитріолу та всмоктування кальцію в кишці, і за 2–5 днів кальцій знижується. Якщо причиною є PTHrP, такого ефекту зазвичай немає.',
                'Give prednisone 20–40 mg a day by mouth and restrict calcium in the diet. The glucocorticoid slows the production of calcitriol and the absorption of calcium in the gut, and calcium falls within 2–5 days. When PTHrP is the cause there is usually no such effect.',
              ),
              sources: ['utd', 'utd-mech'],
            },
            {
              text: text(
                'Якщо на глюкокортикоїді гіперкальціємія залишається тяжкою або із симптомами, додайте бісфосфонат у вену чи деносумаб, коли їх ще не вводили.',
                'If hypercalcaemia stays severe or symptomatic on the glucocorticoid, add an intravenous bisphosphonate or denosumab, unless already given.',
              ),
              grade: 'Endocrine Society 2⊕OOO',
              sources: ['es'],
            },
          ],
          next: 'refractory',
        },
        {
          condition: text(
            'Мієлома із симптомами гіперкальціємії',
            'Myeloma with symptoms of hypercalcaemia',
          ),
          actions: [
            {
              text: text(
                'Глюкокортикоїд входить до невідкладного лікування разом із рідиною та бісфосфонатом. Окремої дози для гіперкальціємії при мієломі прочитані джерела не дають.',
                'A glucocorticoid is part of the immediate treatment, together with fluids and a bisphosphonate. The sources read give no separate dose for hypercalcaemia in myeloma.',
              ),
              sources: ['utd-mm', 'nccn-mm'],
            },
          ],
          next: 'refractory',
        },
      ],
    },
    {
      id: 'refractory',
      title: text(
        'Перевірте, чи діє лікування, і вирішіть питання про діаліз',
        'Check whether the treatment works and decide on dialysis',
      ),
      timing: text(
        'перше помітне зниження — за 12–48 годин',
        'the first clear fall comes within 12–48 hours',
      ),
      actions: [
        {
          text: text(
            'Рідина разом із кальцитоніном мають суттєво знизити кальцій за 12–48 годин, бісфосфонат — на 2–4-й день. Повний ефект золедронової кислоти може розвинутися лише за 7 днів.',
            'Fluids with calcitonin should lower the calcium substantially within 12–48 hours, the bisphosphonate on days 2–4. The full effect of zoledronic acid may take 7 days.',
          ),
          sources: ['utd', 'zoledronate'],
        },
      ],
      branches: [
        {
          condition: text(
            'Кальцій 4,5–5 ммоль/л (18–20 мг/дл) і неврологічні симптоми, тиск і пульс стабільні',
            'Calcium 4.5–5 mmol/L (18–20 mg/dL) with neurological symptoms, blood pressure and pulse stable',
          ),
          actions: [
            {
              text: text(
                'Обговоріть із нефрологом гемодіаліз із низьким вмістом кальцію в діалізному розчині або зовсім без нього.',
                'Discuss with a nephrologist haemodialysis with little or no calcium in the dialysis fluid.',
              ),
              sources: ['utd'],
            },
          ],
          next: 'after',
        },
        {
          condition: text(
            'Тяжка гіперкальціємія з нирковою або серцевою недостатністю, через яку не можна вводити рідину',
            'Severe hypercalcaemia with kidney or heart failure that rules fluids out',
          ),
          actions: [
            {
              text: text(
                'Це теж показання до гемодіалізу. Перитонеальний діаліз також ефективний, але діє повільніше.',
                'This too is an indication for haemodialysis. Peritoneal dialysis also works, but more slowly.',
              ),
              sources: ['utd'],
            },
          ],
          next: 'after',
        },
        {
          condition: text(
            'Кальцій не знизився після золедронової кислоти або знову зріс',
            'Calcium has not fallen after zoledronic acid, or has risen again',
          ),
          actions: [
            {
              text: text(
                'Введіть деносумаб 120 мг підшкірно. Якщо приблизно за 2–7 днів покращення мінімальне, введіть ще 120 мг. Якщо причина залишається, далі його вводять щомісяця.',
                'Give denosumab 120 mg subcutaneously. If there is minimal improvement after about 2–7 days, give another 120 mg. If the cause persists, it is then given monthly.',
              ),
              grade: 'Endocrine Society 2⊕OOO',
              sources: ['utd', 'es'],
            },
            {
              text: text(
                'Золедронову кислоту 4 мг можна ввести повторно, але не раніше ніж через 7 днів після першої дози й після контролю креатиніну.',
                'Zoledronic acid 4 mg can be repeated, but no sooner than 7 days after the first dose and after checking the creatinine.',
              ),
              sources: ['zoledronate', 'es'],
            },
          ],
          next: 'after',
        },
        {
          condition: text('Кальцій знижується', 'Calcium is falling'),
          actions: [
            {
              text: text(
                'Продовжуйте контроль, щоб не пропустити падіння кальцію нижче норми.',
                'Keep monitoring, so as not to miss a fall below normal.',
              ),
              sources: ['utd', 'es'],
            },
          ],
          next: 'after',
        },
      ],
    },
    {
      id: 'after',
      title: text(
        'Лікуйте пухлину, інакше гіперкальціємія повернеться',
        'Treat the tumour, or the hypercalcaemia will return',
      ),
      actions: [
        {
          text: text(
            'Бісфосфонат лише дає час. Якнайшвидше почніть або змініть лікування мієломи чи лімфоми: протипухлинні препарати можна давати одночасно з бісфосфонатом чи деносумабом.',
            'A bisphosphonate only buys time. Start or change the treatment of the myeloma or lymphoma as soon as possible: anticancer drugs can be given together with a bisphosphonate or denosumab.',
          ),
          sources: ['utd', 'es'],
        },
        {
          text: text(
            'При мієломі поява гіперкальціємії на тлі лікування означає клінічний рецидив і є показанням до нової лінії терапії.',
            'In myeloma, hypercalcaemia that appears during treatment means a clinical relapse and is an indication for a new line of therapy.',
          ),
          sources: ['utd-mm'],
        },
      ],
    },
  ],
  drugs: [
    {
      name: text('Натрію хлорид 0,9 %', 'Sodium chloride 0.9%'),
      dose: text(
        'У вену, початкова швидкість 200–300 мл/год, далі за діурезом: ціль 100–150 мл/год. Тривалість 24–48 годин',
        'Intravenously, starting at 200–300 mL/h, then by urine output: target 100–150 mL/h. For 24–48 hours',
      ),
      note: text(
        'Обережно при серцевій і нирковій недостатності та в літніх хворих. Діє одразу, але лише поки триває інфузія.',
        'Caution in heart and kidney failure and in older patients. Works at once, but only while the infusion runs.',
      ),
      sources: ['utd', 'es'],
    },
    {
      name: text('Кальцитонін лосося', 'Salmon calcitonin'),
      dose: text(
        '4 МО/кг підшкірно або внутрішньом’язово кожні 12 годин. Якщо ефекту замало — до 8 МО/кг кожні 6–12 годин. Загалом 24–48 годин',
        '4 IU/kg subcutaneously or intramuscularly every 12 hours. If the effect is too small, up to 8 IU/kg every 6–12 hours. For 24–48 hours in all',
      ),
      note: text(
        'Діє за 4–6 годин. Назальний спрей при гіперкальціємії не допомагає. Можливі нудота й, рідко, алергія; при підозрі на неї інструкція радить спершу зробити шкірну пробу. Якщо об’єм ін’єкції понад 2 мл, краще вводити внутрішньом’язово в кілька місць. В Україні не зареєстрований.',
        'Works within 4–6 hours. The nasal spray does not help in hypercalcaemia. Nausea and, rarely, allergy can occur; if allergy is suspected, the label advises considering a skin test first. If the volume exceeds 2 mL, intramuscular injection at several sites is preferable. Not registered in Ukraine.',
      ),
      sources: ['utd', 'miacalcin', 'register'],
    },
    {
      name: text('Золедронова кислота', 'Zoledronic acid'),
      dose: text(
        '4 мг у вену одноразово, у 100 мл натрію хлориду 0,9 % або глюкози 5 %, не швидше ніж за 15 хвилин. При порушеній функції нирок 2–4 мг за 30–60 хвилин',
        '4 mg intravenously once, in 100 mL of 0.9% sodium chloride or 5% glucose, over no less than 15 minutes. In impaired kidney function 2–4 mg over 30–60 minutes',
      ),
      note: text(
        'Діє на 2–4-й день, ефект триває в середньому 32–43 дні. При креатиніні від 400 мкмоль/л (4,5 мг/дл) UpToDate вважає її протипоказаною, а інструкція допускає лише після зважування ризику й користі. Endocrine Society вважає її протипоказаною вже при кліренсі креатиніну нижче 30 мл/хв. Повторна доза — не раніше ніж через 7 днів. Не змішуйте з розчинами, що містять кальцій, зокрема з лактатним розчином Рінгера, і вводьте окремою системою. Обережно разом з аміноглікозидами, петльовими діуретиками й кальцитоніном: кальцій може надто впасти.',
        'Works on days 2–4; the effect lasts a median of 32–43 days. With creatinine of 400 µmol/L (4.5 mg/dL) or higher UpToDate considers it contraindicated; the label allows it only after weighing risk against benefit. The Endocrine Society already considers it contraindicated when creatinine clearance is below 30 mL/min. Do not repeat sooner than 7 days. Do not mix with solutions that contain calcium, such as lactated Ringer’s, and use a separate line. Caution with aminoglycosides, loop diuretics and calcitonin: calcium may fall too far.',
      ),
      sources: ['utd', 'zoledronate', 'es'],
      drugId: 'zoledronic-acid',
    },
    {
      name: text('Памідронат', 'Pamidronate'),
      dose: text(
        '60–90 мг у вену одноразово за 2 години. При скоригованому кальції понад 13,5 мг/дл (близько 3,4 ммоль/л) — 90 мг. При порушеній функції нирок 30–45 мг за 4 години',
        '60–90 mg intravenously once over 2 hours. With corrected calcium above 13.5 mg/dL (about 3.4 mmol/L), 90 mg. In impaired kidney function 30–45 mg over 4 hours',
      ),
      note: text(
        'Запасний варіант, якщо немає золедронової кислоти. Кальцій починає знижуватися за 1–2 дні. Повторна доза — не раніше ніж через 7 днів. При кліренсі креатиніну нижче 30 мл/хв Endocrine Society вважає його протипоказаним. В Україні не зареєстрований.',
        'A fallback when there is no zoledronic acid. Calcium starts to fall within 1–2 days. Do not repeat sooner than 7 days. The Endocrine Society considers it contraindicated when creatinine clearance is below 30 mL/min. Not registered in Ukraine.',
      ),
      sources: ['utd', 'pamidronate', 'es', 'register'],
    },
    {
      name: text('Ібандронова кислота', 'Ibandronic acid'),
      dose: text(
        'Скоригований кальцій 3 ммоль/л або вищий: 4 мг одноразово. Нижчий за 3 ммоль/л: 2 мг. У вену в 500 мл натрію хлориду 0,9 % або глюкози 5 % за 2 години',
        'Corrected calcium 3 mmol/L or higher: 4 mg once. Below 3 mmol/L: 2 mg. Intravenously in 500 mL of 0.9% sodium chloride or 5% glucose over 2 hours',
      ),
      note: text(
        'Застосовують рідше, ніж золедронову кислоту. За ефективністю подібна до памідронату. Перед введенням хворий має отримати достатньо рідини. При порушеній функції нирок UpToDate наводить 2 мг за 1 годину.',
        'Used less often than zoledronic acid. Similar to pamidronate in efficacy. The patient must be adequately hydrated first. In impaired kidney function UpToDate gives 2 mg over 1 hour.',
      ),
      sources: ['bondronat', 'utd'],
      drugId: 'ibandronic-acid',
    },
    {
      name: text('Деносумаб', 'Denosumab'),
      dose: text(
        'Якщо бісфосфонат протипоказаний: 60 мг підшкірно. Якщо золедронова кислота не допомогла: 120 мг підшкірно, за потреби ще 120 мг приблизно через 2–7 днів, далі щомісяця',
        'If a bisphosphonate is contraindicated: 60 mg subcutaneously. If zoledronic acid has failed: 120 mg subcutaneously, another 120 mg after about 2–7 days if needed, then monthly',
      ),
      note: text(
        'Нирки його не виводять, тому дозу за кліренсом не розраховують. При кліренсі креатиніну нижче 30 мл/хв і на діалізі є високий ризик тяжкої гіпокальціємії. Після скасування руйнування кісток може різко посилитися, тому при мієломі тоді вводять щонайменше одну дозу бісфосфонату у вену.',
        'It is not cleared by the kidneys, so there is no dose calculation by clearance. With creatinine clearance below 30 mL/min and on dialysis the risk of severe hypocalcaemia is high. After it is stopped, bone breakdown can rebound, so in myeloma at least one dose of an intravenous bisphosphonate is then given.',
      ),
      sources: ['utd', 'xgeva', 'utd-mmbone'],
      drugId: 'denosumab',
    },
    {
      name: text('Преднізон', 'Prednisone'),
      dose: text(
        '20–40 мг на добу всередину при гіперкальціємії через високий кальцитріол',
        '20–40 mg a day by mouth in hypercalcaemia due to high calcitriol',
      ),
      note: text(
        'Діє за 2–5 днів. Може підвищити глюкозу крові й артеріальний тиск, спричинити сплутаність.',
        'Works within 2–5 days. Can raise blood glucose and blood pressure and cause confusion.',
      ),
      sources: ['utd', 'es'],
    },
    {
      name: text('Гідрокортизон', 'Hydrocortisone'),
      dose: text(
        '200–400 мг на добу у вену протягом 3–5 днів',
        '200–400 mg a day intravenously for 3–5 days',
      ),
      note: text(
        'Варіант із таблиці Endocrine Society для гіперкальціємії при лімфомі. Діє за 2–5 днів.',
        'An option from the Endocrine Society table for hypercalcaemia in lymphoma. Works within 2–5 days.',
      ),
      sources: ['es'],
      drugId: 'hydrocortisone',
    },
    {
      name: text('Дексаметазон', 'Dexamethasone'),
      dose: null,
      note: text(
        'При мієломі джерела радять глюкокортикоїд, але дози саме для гіперкальціємії не наводять.',
        'In myeloma the sources advise a glucocorticoid but give no dose for hypercalcaemia itself.',
      ),
      sources: ['utd-mm', 'nccn-mm'],
      drugId: 'dexamethasone',
    },
    {
      name: text('Фуросемід', 'Furosemide'),
      dose: text(
        'У вену від 160 мг на добу до 100 мг на годину або всередину 40–60 мг на добу',
        'Intravenously from 160 mg a day to 100 mg an hour, or 40–60 mg a day by mouth',
      ),
      note: text(
        'Лише при перевантаженні рідиною або його загрозі й лише після відновлення об’єму. Дози наведено за таблицею Endocrine Society; UpToDate дози не дає.',
        'Only in fluid overload or a threat of it, and only after the volume has been restored. The doses are from the Endocrine Society table; UpToDate gives none.',
      ),
      sources: ['es', 'utd'],
      drugId: 'furosemide',
    },
    {
      name: text(
        'Кальцію глюконат, якщо кальцій упав надто низько',
        'Calcium gluconate, if calcium has fallen too low',
      ),
      dose: text(
        '1–2 г у вену в 50 мл глюкози 5 % або натрію хлориду 0,9 % за 10–20 хвилин. За потреби повторити через 10–60 хвилин',
        '1–2 g intravenously in 50 mL of 5% glucose or 0.9% sodium chloride over 10–20 minutes. Repeat after 10–60 minutes if needed',
      ),
      note: text(
        'Швидше вводити не можна: серце може зупинитися. Ефект триває 2–3 години, тому при стійкій гіпокальціємії далі потрібна повільна інфузія.',
        'It must not be given faster: the heart may stop. The effect lasts 2–3 hours, so persistent hypocalcaemia then needs a slow infusion.',
      ),
      sources: ['utd-hypo'],
    },
  ],
  escalate: [
    {
      text: text(
        'Нефролога й відділення діалізу кличте, якщо кальцій 4,5–5 ммоль/л (18–20 мг/дл) і є неврологічні симптоми або якщо через ниркову чи серцеву недостатність не можна вводити рідину.',
        'Call nephrology and the dialysis unit if calcium is 4.5–5 mmol/L (18–20 mg/dL) with neurological symptoms, or if kidney or heart failure rules fluids out.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Якщо пухлину щойно виявили або стався рецидив, одразу залучіть лікаря, який вестиме протипухлинне лікування: без такого лікування гіперкальціємія повернеться.',
        'With a newly found tumour or a relapse, involve at once the physician who will lead the anticancer treatment: without it the hypercalcaemia will return.',
      ),
      sources: ['es', 'utd'],
    },
    {
      text: text(
        'Стоматолога або щелепно-лицевого хірурга кличте, якщо після бісфосфонату чи деносумабу болить щелепа, хитається зуб, оголилася кістка або рана в роті не гоїться.',
        'Call a dentist or an oral surgeon if, after a bisphosphonate or denosumab, the jaw hurts, a tooth is loose, bone is exposed or a sore in the mouth does not heal.',
      ),
      sources: ['xgeva', 'zoledronate', 'utd-onj'],
    },
  ],
  avoid: [
    {
      text: text(
        'Не лікуйте лише за загальним кальцієм, не поглянувши на альбумін, а при мієломі без симптомів — без іонізованого кальцію.',
        'Do not treat on total calcium alone without looking at albumin and, in myeloma without symptoms, without ionised calcium.',
      ),
      sources: ['utd-dx', 'utd-mm'],
    },
    {
      text: text(
        'Не давайте фуросемід, доки хворий зневоднений: гіперкальціємія від цього посилиться.',
        'Do not give furosemide while the patient is dehydrated: it makes the hypercalcaemia worse.',
      ),
      sources: ['es', 'utd'],
    },
    {
      text: text(
        'Не вводьте золедронову кислоту швидше ніж за 15 хвилин і не перевищуйте 4 мг. Доза 8 мг діяла не краще, а нирки шкодила частіше.',
        'Do not give zoledronic acid faster than over 15 minutes or above 4 mg. The 8 mg dose worked no better and harmed the kidneys more often.',
      ),
      sources: ['utd', 'zoledronate'],
    },
    {
      text: text(
        'Не призначайте нестероїдних протизапальних засобів, аміноглікозидів і без крайньої потреби не вводьте йодовмісного контрасту: разом із високим кальцієм і бісфосфонатом вони шкодять ниркам, особливо при мієломі.',
        'Avoid non-steroidal anti-inflammatory drugs and aminoglycosides, and iodinated contrast unless essential: together with high calcium and a bisphosphonate they harm the kidneys, above all in myeloma.',
      ),
      sources: ['utd-mm', 'utd-risk'],
    },
    {
      text: text(
        'Не розраховуйте на сам кальцитонін: через дві доби він перестає діяти, і без бісфосфонату чи деносумабу кальцій знову зросте.',
        'Do not rely on calcitonin alone: after two days it stops working, and without a bisphosphonate or denosumab the calcium will rise again.',
      ),
      sources: ['utd'],
    },
  ],
  monitoring: [
    {
      text: text(
        'Кальцій перевірте через 4–6 годин після першої дози кальцитоніну. Після бісфосфонату чи деносумабу ретельно стежте за кальцієм, калієм, магнієм, фосфатом і креатиніном. Низькі магній і фосфат поповнюйте.',
        'Check calcium 4–6 hours after the first dose of calcitonin. After a bisphosphonate or denosumab follow calcium, potassium, magnesium, phosphate and creatinine closely. Replace magnesium and phosphate when they are low.',
      ),
      sources: ['utd', 'pamidronate', 'es'],
    },
    {
      text: text(
        'Стежте за ознаками гіпокальціємії: поколювання навколо рота й у пальцях, судоми м’язів, подовжений інтервал QT. Найбільший ризик мають хворі з нирковою недостатністю або дефіцитом вітаміну D і ті, хто отримав деносумаб.',
        'Watch for signs of hypocalcaemia: tingling around the mouth and in the fingers, muscle cramps, a prolonged QT interval. The risk is highest in kidney failure, in vitamin D deficiency and after denosumab.',
      ),
      sources: ['utd-hypo', 'utd-risk', 'utd'],
    },
    {
      text: text(
        'Кальцій у вену вводьте, якщо гіпокальціємія дає симптоми або подовжився інтервал QT. Без симптомів його радять, коли скоригований кальцій гостро впав до 1,9 ммоль/л (7,5 мг/дл) або нижче. Перевірте магній: доки він низький, кальцій підняти важко.',
        'Give intravenous calcium if hypocalcaemia causes symptoms or the QT interval is prolonged. Without symptoms it is suggested when corrected calcium has fallen acutely to 1.9 mmol/L (7.5 mg/dL) or lower. Check magnesium: while it is low, calcium is hard to raise.',
      ),
      sources: ['utd-hypo'],
    },
    {
      text: text(
        'Після деносумабу кальцій може впасти не одразу. Хворим на гемодіалізі його перевіряють на кожному сеансі протягом перших двох тижнів, а потім щотижня, щонайменше до 30 днів після першої дози.',
        'After denosumab the calcium may fall with a delay. In patients on haemodialysis it is checked at every session for the first two weeks, then weekly, until at least 30 days after the first dose.',
      ),
      sources: ['utd-risk'],
    },
    {
      text: text(
        'Після першої інфузії бісфосфонату в 15–30 % хворих буває гарячка, ломота в тілі й біль у кістках. Зазвичай це минає за кілька днів. Давайте парацетамол, а не нестероїдні протизапальні засоби, бо вони шкодять ниркам.',
        'After the first bisphosphonate infusion 15–30% of patients have fever, aches and bone pain. It usually passes within several days. Give paracetamol rather than non-steroidal anti-inflammatory drugs, which harm the kidneys.',
      ),
      sources: ['utd-risk'],
    },
  ],
  prevention: [
    {
      text: text(
        'При мієломі з ураженням кісток бісфосфонат у вену або деносумаб вводять регулярно, зазвичай кожні 4 тижні. Це зменшує кількість переломів і запобігає новим епізодам гіперкальціємії.',
        'In myeloma with bone disease an intravenous bisphosphonate or denosumab is given regularly, usually every 4 weeks. It reduces fractures and prevents new episodes of hypercalcaemia.',
      ),
      sources: ['utd-mmbone', 'utd'],
    },
    {
      text: text(
        'Перед регулярним лікуванням направте хворого до стоматолога: осередки інфекції треба вилікувати, а місця, де вона може виникнути, усунути. Під час лікування хворий ретельно доглядає за зубами й по змозі уникає видалення зубів та імплантів.',
        'Before regular treatment send the patient to a dentist: active infection should be treated and sites at high risk of it removed. During treatment the patient takes careful care of their teeth and avoids extractions and implants where possible.',
      ),
      sources: ['utd-mmbone', 'zoledronate', 'xgeva'],
    },
    {
      text: text(
        'Якщо 25-гідроксивітамін D нижчий за 20 нг/мл, обережно поповнюйте його, наприклад 400–800 МО вітаміну D на добу. Надлишку кальцію й вітаміну D уникайте, бо гіперкальціємія може повернутися.',
        'If 25-hydroxyvitamin D is below 20 ng/mL, replace it cautiously, for example with 400–800 IU of vitamin D a day. Avoid excess calcium and vitamin D, because the hypercalcaemia may return.',
      ),
      sources: ['utd'],
    },
  ],
  remarks: [
    {
      text: text(
        'У Державному реєстрі лікарських засобів України немає ані кальцитоніну для ін’єкцій, ані памідронату. Зареєстровані золедронова кислота, ібандронова кислота для інфузій і деносумаб. Тому на практиці лікування складається з рідини та золедронової кислоти, а при тяжкому ураженні нирок — з рідини та деносумабу.',
        'The State Register of Medicines of Ukraine contains neither calcitonin for injection nor pamidronate. Zoledronic acid, ibandronic acid for infusion and denosumab are registered. In practice, then, treatment consists of fluids and zoledronic acid or, in severe kidney impairment, of fluids and denosumab.',
      ),
      sources: ['register'],
    },
    {
      text: text(
        'Що давати першим, джерела вирішують по-різному. UpToDate надає перевагу бісфосфонату у вену (2C), Endocrine Society — деносумабу (2⊕OOO). Прямих рандомізованих порівнянь при гіперкальціємії немає, а у спостережних дослідженнях ефект подібний. В інструкції до Xgeva показання вужче: гіперкальціємія, яка не піддалася бісфосфонатам.',
        'The sources differ on what to give first. UpToDate prefers an intravenous bisphosphonate (2C), the Endocrine Society denosumab (2⊕OOO). There are no head-to-head randomised trials in hypercalcaemia, and in observational studies the effect is similar. The Xgeva label is narrower: hypercalcaemia refractory to bisphosphonates.',
      ),
      sources: ['utd', 'es', 'xgeva'],
    },
    {
      text: text(
        'Доза деносумабу теж різниться. UpToDate дає 60 мг, коли бісфосфонат протипоказаний, і 120 мг, коли він не допоміг. Endocrine Society та інструкція до Xgeva наводять 120 мг із повторенням через 1 і 2 тижні, а далі щомісяця (за інструкцією — кожні 4 тижні). При фільтрації нижче 30 мл/хв Endocrine Society радить розглянути меншу дозу.',
        'The dose of denosumab differs too. UpToDate gives 60 mg when a bisphosphonate is contraindicated and 120 mg when it has failed. The Endocrine Society and the Xgeva label give 120 mg, repeated 1 and 2 weeks later and then monthly (every 4 weeks in the label). With a filtration rate below 30 mL/min the Endocrine Society advises considering a lower dose.',
      ),
      sources: ['utd', 'es', 'xgeva'],
    },
    {
      text: text(
        'Золедронова кислота при порушеній функції нирок. Інструкція FDA при гіперкальціємії не змінює дозу 4 мг, доки креатинін менший ніж 400 мкмоль/л (4,5 мг/дл). UpToDate радить 2–4 мг за 30–60 хвилин. Endocrine Society при кліренсі креатиніну 30–60 мл/хв радить 3 мг за 30 хвилин, а нижче 30 мл/хв вважає її протипоказаною. NCCN при тяжкому порушенні функції нирок у хворих на мієлому її не рекомендує. Дози 3,5, 3,3 і 3 мг за кліренсом в інструкції стосуються регулярного лікування мієломи й метастазів.',
        'Zoledronic acid in impaired kidney function. In hypercalcaemia the FDA label keeps the 4 mg dose as long as creatinine is below 400 µmol/L (4.5 mg/dL). UpToDate advises 2–4 mg over 30–60 minutes. The Endocrine Society advises 3 mg over 30 minutes at a creatinine clearance of 30–60 mL/min and considers it contraindicated below 30 mL/min. NCCN does not recommend it in myeloma with severe renal impairment. The 3.5, 3.3 and 3 mg doses by clearance in the label are for the regular treatment of myeloma and metastases.',
      ),
      sources: ['zoledronate', 'utd', 'es', 'nccn-mm'],
    },
    {
      text: text(
        'Endocrine Society пропонує інтенсивніше вводити рідину: спершу 1–2 л болюсно, потім 200–500 мл/год. Ціль діурезу та сама, 100–150 мл/год. В інструкції до золедронової кислоти ціль — близько 2 л сечі на добу.',
        'The Endocrine Society gives fluids more intensively: a bolus of 1–2 L first, then 200–500 mL/h. The urine target is the same, 100–150 mL/h. The zoledronic acid label aims at about 2 L of urine a day.',
      ),
      sources: ['es', 'utd', 'zoledronate'],
    },
    {
      text: text(
        'Кальцитонін: UpToDate обмежує лікування 24–48 годинами, Endocrine Society — 48–72 годинами. Інструкція до Miacalcin збільшує дозу повільніше: через 1–2 дні до 8 МО/кг кожні 12 годин, а ще через 2 дні — кожні 6 годин.',
        'Calcitonin: UpToDate limits it to 24–48 hours, the Endocrine Society to 48–72 hours. The Miacalcin label raises the dose more slowly: after 1–2 days to 8 IU/kg every 12 hours, and after 2 more days to every 6 hours.',
      ),
      sources: ['utd', 'es', 'miacalcin'],
    },
    {
      text: text(
        'Глюкокортикоїди: UpToDate дає преднізон 20–40 мг на добу, Endocrine Society — 60 мг на добу протягом 10 днів або 10–20 мг на добу протягом 7 днів. У каталозі програми є преднізолон, а не преднізон.',
        'Glucocorticoids: UpToDate gives prednisone 20–40 mg a day, the Endocrine Society 60 mg a day for 10 days or 10–20 mg a day for 7 days. The app’s catalog has prednisolone, not prednisone.',
      ),
      sources: ['utd', 'es'],
    },
    {
      text: text(
        'Формули поправки на альбумін неточні, особливо в тяжкохворих і при пізніх стадіях хвороби нирок, тож за сумніву надійніший іонізований кальцій. Інструкція до ібандронової кислоти називає тяжкою гіперкальціємію вже від 3 ммоль/л, тоді як UpToDate та Endocrine Society — понад 3,5 ммоль/л.',
        'The albumin correction formulas are inaccurate, above all in critically ill patients and in advanced kidney disease, so when in doubt ionised calcium is more reliable. The ibandronic acid label calls hypercalcaemia severe from 3 mmol/L, whereas UpToDate and the Endocrine Society do so above 3.5 mmol/L.',
      ),
      sources: ['utd-hypo', 'utd-dx', 'bondronat', 'utd', 'es'],
    },
    {
      text: text(
        'Межу 25-гідроксивітаміну D в UpToDate надруковано як 20 нг/дл. Тут стоїть 20 нг/мл, бо в тих самих одиницях, нг/мл, UpToDate наводить цей показник в інших статтях.',
        'UpToDate prints the 25-hydroxyvitamin D threshold as 20 ng/dL. It stands here as 20 ng/mL, because UpToDate gives this test in ng/mL in its other topics.',
      ),
      sources: ['utd', 'utd-dx'],
    },
  ],
  links: [
    {
      label: text('Множинна мієлома', 'Multiple myeloma'),
      to: routes.disease('multiple-myeloma'),
    },
    {
      label: text('Лімфома Ходжкіна', 'Hodgkin lymphoma'),
      to: routes.disease('hodgkin-lymphoma'),
    },
    {
      label: text('Т-клітинна лейкемія/лімфома дорослих', 'Adult T-cell leukaemia/lymphoma'),
      to: routes.disease('atll'),
    },
  ],
  articles: ['moz', 'uptodate', 'nccn', 'other'],
  sources: [
    {
      id: 'utd',
      name: 'UpToDate: Treatment of hypercalcemia',
      url: 'https://www.uptodate.com/contents/treatment-of-hypercalcemia',
      checkedOn: '2026-12-22',
      updatedOn: '2026-10-29',
    },
    {
      id: 'utd-mech',
      name: 'UpToDate: Hypercalcemia of malignancy: Mechanisms',
      url: 'https://www.uptodate.com/contents/hypercalcemia-of-malignancy-mechanisms',
      checkedOn: '2026-12-22',
      updatedOn: '2026-01-28',
    },
    {
      id: 'utd-clin',
      name: 'UpToDate: Clinical manifestations of hypercalcemia',
      url: 'https://www.uptodate.com/contents/clinical-manifestations-of-hypercalcemia',
      checkedOn: '2026-12-22',
      updatedOn: '2026-07-30',
    },
    {
      id: 'utd-dx',
      name: 'UpToDate: Diagnostic approach to hypercalcemia',
      url: 'https://www.uptodate.com/contents/diagnostic-approach-to-hypercalcemia',
      checkedOn: '2026-12-22',
      updatedOn: '2025-03-19',
    },
    {
      id: 'utd-mm',
      name: 'UpToDate: Multiple myeloma: Overview of management',
      url: 'https://www.uptodate.com/contents/multiple-myeloma-overview-of-management',
      checkedOn: '2026-12-22',
      updatedOn: '2026-11-25',
    },
    {
      id: 'utd-mmbone',
      name: 'UpToDate: Multiple myeloma: The use of osteoclast inhibitors',
      url: 'https://www.uptodate.com/contents/multiple-myeloma-the-use-of-osteoclast-inhibitors',
      checkedOn: '2026-12-22',
      updatedOn: '2025-06-10',
    },
    {
      id: 'utd-risk',
      name: 'UpToDate: Risks of therapy with bone antiresorptive agents in patients with advanced malignancy',
      url: 'https://www.uptodate.com/contents/risks-of-therapy-with-bone-antiresorptive-agents-in-patients-with-advanced-malignancy',
      checkedOn: '2026-12-22',
      updatedOn: '2025-10-27',
    },
    {
      id: 'utd-onj',
      name: 'UpToDate: Medication-related osteonecrosis of the jaw in patients with cancer',
      url: 'https://www.uptodate.com/contents/medication-related-osteonecrosis-of-the-jaw-in-patients-with-cancer',
      checkedOn: '2026-12-22',
      updatedOn: '2025-09-08',
    },
    {
      id: 'utd-hypo',
      name: 'UpToDate: Treatment of hypocalcemia',
      url: 'https://www.uptodate.com/contents/treatment-of-hypocalcemia',
      checkedOn: '2026-12-22',
      updatedOn: '2026-04-29',
    },
    {
      id: 'es',
      name: 'Endocrine Society: Treatment of Hypercalcemia of Malignancy in Adults (J Clin Endocrinol Metab 2023;108:507)',
      url: 'https://academic.oup.com/jcem/article/108/3/507/6916871',
      checkedOn: '2026-12-22',
      updatedOn: '2022-12-21',
    },
    {
      id: 'nccn-mm',
      name: 'NCCN Multiple Myeloma 1.2027',
      url: 'https://www.nccn.org/professionals/physician_gls/pdf/myeloma.pdf',
      checkedOn: '2026-12-22',
      updatedOn: '2026-09-09',
    },
    {
      id: 'zoledronate',
      name: 'FDA label: zoledronic acid injection 4 mg/5 mL',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=20cd29cc-cef5-48c4-adfe-6b3dfee0ab61',
      checkedOn: '2026-12-22',
      updatedOn: '2023-10-18',
    },
    {
      id: 'xgeva',
      name: 'FDA label: Xgeva (denosumab)',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=628f0998-1206-4001-aeee-18133aa9f3bf',
      checkedOn: '2026-12-22',
      updatedOn: '2026-06-23',
    },
    {
      id: 'miacalcin',
      name: 'FDA label: Miacalcin (calcitonin salmon) injection',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=89cd4f46-b88a-4c10-b25c-47352280dc4e',
      checkedOn: '2026-12-22',
      updatedOn: '2024-04-15',
    },
    {
      id: 'pamidronate',
      name: 'FDA label: pamidronate disodium injection',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9b6a9a3b-71c9-4dcb-b857-5d1de25c3a23',
      checkedOn: '2026-12-22',
      updatedOn: '2026-05-14',
    },
    {
      id: 'bondronat',
      name: 'EMA product information: Bondronat (ibandronic acid)',
      url: 'https://www.ema.europa.eu/en/documents/product-information/bondronat-epar-product-information_en.pdf',
      checkedOn: '2026-12-22',
    },
    {
      id: 'register',
      name: 'Державний реєстр лікарських засобів України, відкриті дані (reestr.csv)',
      url: 'https://data.gov.ua/dataset/reestr_likarskyh_zasobiv_moz',
      checkedOn: '2026-12-22',
    },
  ],
}

export default entry
