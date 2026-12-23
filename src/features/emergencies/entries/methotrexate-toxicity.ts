import { routes } from '../../../app/routes'
import { text, type Emergency, type Point } from '../types'

const point = (uk: string, en: string, sources: string[], grade?: string): Point => ({
  text: text(uk, en),
  sources,
  ...(grade !== undefined && { grade }),
})

/**
 * Slow clearance of high-dose methotrexate with kidney injury, and an accidental overdose into the
 * cerebrospinal fluid. Every hour here is counted from the START of the methotrexate infusion.
 */
const entry: Emergency = {
  id: 'methotrexate-toxicity',
  group: 'therapy',
  title: text(
    'Сповільнене виведення метотрексату й гостре ураження нирок',
    'Delayed methotrexate clearance and acute kidney injury',
  ),
  summary: text(
    'Метотрексат у високих дозах (від 500 мг/м²) виводиться майже лише нирками. Якщо він випадає кристалами в ниркових канальцях, нирки працюють гірше, препарат затримується в крові й починає руйнувати кістковий мозок і слизові оболонки. Рахунок іде на години: дозу кальцію фолінату підвищують одразу, а глюкарпідазу найкраще ввести в перші 48–60 годин від початку інфузії метотрексату.',
    'High-dose methotrexate (500 mg/m² or more) leaves the body almost entirely through the kidneys. If it crystallises in the renal tubules, the kidneys work less well, the drug stays in the blood and starts to destroy the marrow and mucous membranes. Hours count: the calcium folinate dose is raised at once, and glucarpidase is best given within 48–60 hours of the start of the methotrexate infusion.',
  ),
  keywords: [
    'метотрексат',
    'високодозовий метотрексат',
    'токсичність метотрексату',
    'затримка виведення метотрексату',
    'рівень метотрексату',
    'кальцію фолінат',
    'лейковорин',
    'фолінова кислота',
    'глюкарпідаза',
    'залуження сечі',
    'гостре ураження нирок',
    'мукозит',
    'інтратекальне передозування',
    'methotrexate',
    'HDMTX',
    'MTX',
    'delayed methotrexate elimination',
    'leucovorin',
    'folinic acid',
    'calcium folinate',
    'glucarpidase',
    'Voraxaze',
    'urine alkalinisation',
    'crystal nephropathy',
    'intrathecal overdose',
  ],
  suspect: [
    point(
      'У перші 24–36 годин після початку інфузії зростає креатинін. Сечі при цьому зазвичай не меншає, тому нормальний діурез не означає, що нирки здорові.',
      'Creatinine rises within the first 24–36 hours of the start of the infusion. The urine output usually does not fall, so a normal output does not mean the kidneys are well.',
      ['ramsey', 'european', 'utd-crystal'],
    ),
    point(
      'Рівень метотрексату в крові вищий, ніж очікують на цю годину. Часто це видно раніше, ніж зросте креатинін.',
      'The methotrexate level is higher than expected for the hour. This often shows before the creatinine rises.',
      ['ramsey'],
    ),
    point(
      'Маса тіла швидко зростає, сечі меншає або рідини входить більше, ніж виходить: це теж може бути першою ознакою ураження нирок.',
      'Weight climbs quickly, urine output falls or more fluid goes in than comes out: this too can be the first sign of kidney injury.',
      ['european'],
    ),
    point(
      'Найбільший ризик мають хворі, у яких нирки були уражені ще до лікування, а також ті, хто зневоднений або має кислу сечу (pH нижче 7).',
      'The risk is highest when the kidneys were impaired before treatment, and in patients who are dehydrated or have acid urine (pH below 7).',
      ['utd', 'european', 'utd-crystal'],
    ),
    point(
      'Рідина в плевральній або черевній порожнині накопичує метотрексат і потім повільно віддає його в кров. У такого хворого рівень може лишатися підвищеним довше ніж 72 години.',
      'Fluid in the pleural or abdominal cavity stores methotrexate and then slowly gives it back to the blood. In such a patient the level may stay raised for longer than 72 hours.',
      ['utd'],
    ),
    point(
      'Ризик підвищують також старший вік, надмірна маса тіла, виснаження, гарячка чи інфекція, синдром лізису пухлини, цукровий діабет, низький альбумін і синдром Дауна.',
      'Older age, excess weight, frailty, fever or infection, tumour lysis syndrome, diabetes, low albumin and Down syndrome raise the risk as well.',
      ['european', 'utd'],
    ),
    point(
      'Перегляньте всі ліки хворого. Виведення метотрексату сповільнюють нестероїдні протизапальні препарати й аспірин, пеніциліни, сульфаніламіди й триметоприм, інгібітори протонної помпи, ципрофлоксацин, фенітоїн, пробенецид, аміодарон, іматиніб і дазатиніб.',
      'Go through all the patient’s drugs. Methotrexate clearance is slowed by non-steroidal anti-inflammatory drugs and aspirin, penicillins, sulfonamides and trimethoprim, proton pump inhibitors, ciprofloxacin, phenytoin, probenecid, amiodarone, imatinib and dasatinib.',
      ['utd', 'european'],
    ),
  ],
  criteria: [
    point(
      'Усі години на цій сторінці рахують від початку інфузії метотрексату, а не від її кінця.',
      'Every hour on this page is counted from the start of the methotrexate infusion, not from its end.',
      ['utd', 'ramsey'],
    ),
    point(
      'Нормальне виведення: близько 10 мкмоль/л за 24 години, близько 1 мкмоль/л за 48 годин і менше ніж 0,2 мкмоль/л за 72 години. Ці числа отримано для 4-годинної інфузії 12–15 г/м².',
      'Normal clearance: about 10 µmol/L at 24 hours, about 1 µmol/L at 48 hours and below 0.2 µmol/L at 72 hours. These figures come from a 4-hour infusion of 12–15 g/m².',
      ['utd', 'fda-folinate'],
    ),
    point(
      'Сповільнене виведення за європейським консенсусом: 10 мкмоль/л або більше за 24 години після короткої інфузії, 1 мкмоль/л або більше за 42 чи 48 годин, 0,3 мкмоль/л або більше за 72 години.',
      'Delayed clearance by the European consensus: 10 µmol/L or more at 24 hours after a short infusion, 1 µmol/L or more at 42 or 48 hours, 0.3 µmol/L or more at 72 hours.',
      ['european'],
    ),
    point(
      'Якщо інфузія триває 24 години, рівень за 24 години показує лише її кінець і закономірно високий. Насторожує значення понад 120 мкмоль/л або креатинін, що зріс на 50 % і більше: тоді рівень перевіряють ще й за 36, 42 і 48 годин.',
      'When the infusion lasts 24 hours, the 24-hour level only shows the end of the infusion and is naturally high. A value above 120 µmol/L, or a creatinine up by 50% or more, is the warning: the level is then checked at 36, 42 and 48 hours as well.',
      ['utd', 'ramsey'],
    ),
    point(
      'Якщо креатинін за 24–36 годин зріс більш ніж на 50 % від початкового, виведення, найімовірніше, сповільнене: при нормальному виведенні так майже не буває (специфічність 99 %). Але цю ознаку має лише третина хворих із затримкою (чутливість 32 %), тому нормальний креатинін її не виключає.',
      'A creatinine up by more than 50% from baseline within 24–36 hours makes delayed clearance likely: it hardly ever happens with normal clearance (specificity 99%). But only a third of patients with a delay show it (sensitivity 32%), so a normal creatinine does not rule the delay out.',
      ['ramsey'],
    ),
    point(
      'Про глюкарпідазу думають, коли креатинін вищий за початковий, а метотрексату понад 30 мкмоль/л за 36 годин, понад 10 мкмоль/л за 42 години або понад 5 мкмоль/л за 48 годин. Після інфузії до 6 годин є ще одна межа: понад 50 мкмоль/л за 24 години. Після інфузії тривалістю 36–42 години дивляться лише на рівень за 48 годин: понад 5 мкмоль/л.',
      'Glucarpidase is considered when the creatinine is above baseline and methotrexate is above 30 µmol/L at 36 hours, above 10 µmol/L at 42 hours or above 5 µmol/L at 48 hours. After an infusion of up to 6 hours there is one more limit: above 50 µmol/L at 24 hours. After a 36–42 hour infusion only the 48-hour level counts: above 5 µmol/L.',
      ['utd', 'ramsey', 'ema'],
    ),
    point(
      'Для коротких інфузій менших доз європейська інструкція дає окремі орієнтири. Після 3–3,5 г/м² це 20 мкмоль/л за 24 години або 5 мкмоль/л за 48 годин. Після 5 г/м² — 10 мкмоль/л за 36 годин або 6 мкмоль/л за 48 годин.',
      'For short infusions of lower doses the European label gives separate guide values. After 3–3.5 g/m² they are 20 µmol/L at 24 hours or 5 µmol/L at 48 hours. After 5 g/m² they are 10 µmol/L at 36 hours or 6 µmol/L at 48 hours.',
      ['ema'],
    ),
  ],
  workup: [
    point(
      'Рівень метотрексату в крові: зазвичай за 24, 48 і 72 години від початку інфузії, а при затримці частіше. Якщо лабораторія дає відповідь у мкг/мл, помножте її на 2,2, щоб отримати мкмоль/л.',
      'Methotrexate level: usually at 24, 48 and 72 hours from the start of the infusion, more often when there is a delay. If the laboratory reports µg/mL, multiply by 2.2 to get µmol/L.',
      ['utd', 'ramsey'],
    ),
    point(
      'Кров на метотрексат не беріть із того просвіту центрального катетера, через який його вводили: залишки препарату хибно завищать результат.',
      'Do not take the methotrexate sample from the central line lumen that carried the infusion: traces of the drug make the result falsely high.',
      ['ramsey'],
    ),
    point(
      'Креатинін і електроліти щонайменше раз на добу. Порівнюйте креатинін із тим, що був до інфузії. Якщо підозрюєте затримку, контролюйте частіше й за можливості додайте цистатин C.',
      'Creatinine and electrolytes at least once a day. Compare the creatinine with the value before the infusion. If a delay is suspected, check more often and add cystatin C where available.',
      ['utd', 'european'],
    ),
    point(
      'pH сечі та її об’єм щонайменше кожні 2–4 години.',
      'Urine pH and volume at least every 2–4 hours.',
      ['utd'],
    ),
    point(
      'Маса тіла й баланс рідини: на тлі великого об’єму інфузій легко пропустити перевантаження.',
      'Body weight and fluid balance: with large infusion volumes, overload is easy to miss.',
      ['european', 'howard'],
    ),
    point(
      'Загальний аналіз крові, аланінамінотрансфераза, аспартатамінотрансфераза й білірубін: метотрексат, що затримався, пригнічує кровотворення та ушкоджує печінку.',
      'Full blood count, alanine and aspartate aminotransferase and bilirubin: methotrexate that lingers suppresses the marrow and damages the liver.',
      ['howard', 'fda-mtx'],
    ),
    point(
      'Перед натрію гідрокарбонатом при ураженні нирок визначте кальцій, гідрокарбонат сироватки і pH артеріальної крові: від них залежить, чи можна його вводити.',
      'Before giving sodium bicarbonate in kidney injury, check calcium, serum bicarbonate and arterial pH: they decide whether it may be given.',
      ['utd-crystal'],
    ),
  ],
  algorithm: [
    {
      id: 'recognise',
      title: text(
        'Переконайтеся, що затримка справжня, і покличте на допомогу',
        'Make sure the delay is real and call for help',
      ),
      timing: text('щойно прийшов результат', 'as soon as the result is in'),
      actions: [
        point(
          'Порахуйте, скільки годин минуло від початку інфузії метотрексату, і порівняйте рівень із очікуваним для цієї години. Якщо метотрексату багато, а креатинін нормальний, повторіть аналіз із нового зразка крові.',
          'Work out how many hours have passed since the methotrexate infusion started and compare the level with the one expected at that hour. If the level is high but the creatinine is normal, repeat the test on a new blood sample.',
          ['ramsey'],
        ),
        point(
          'Сайт MTXPK.org будує очікувану криву виведення за даними хворого, креатиніном і рівнями метотрексату. UpToDate радить користуватися ним, коли вирішують питання про глюкарпідазу.',
          'The site MTXPK.org draws the expected clearance curve from the patient’s data, creatinine and methotrexate levels. UpToDate agrees with using it when deciding on glucarpidase.',
          ['utd', 'european'],
        ),
        point(
          'Одразу з’ясуйте, чи можна дістати глюкарпідазу: її рідко мають у запасі, а чекати на неї доводиться щонайменше добу.',
          'Find out at once whether glucarpidase can be obtained: it is rarely in stock and takes at least a day to arrive.',
          ['utd', 'ramsey'],
        ),
      ],
      branches: [
        {
          condition: text(
            'Метотрексат вводили у вену у високій дозі',
            'Methotrexate was given intravenously at a high dose',
          ),
          actions: [
            point(
              'Не чекайте наступного аналізу. Захист нирок і підвищення дози кальцію фолінату починають одночасно.',
              'Do not wait for the next test. Protecting the kidneys and raising the calcium folinate dose start together.',
              ['howard'],
            ),
          ],
          next: 'kidneys',
        },
        {
          condition: text(
            'Помилково завелику дозу ввели в спинномозковий канал',
            'Too large a dose was injected into the spinal canal by mistake',
          ),
          actions: [
            point(
              'Це інша невідкладна ситуація, і діяти треба негайно.',
              'This is a different emergency, and it has to be acted on at once.',
              ['utd-neuro'],
            ),
          ],
          next: 'intrathecal',
        },
      ],
    },
    {
      id: 'kidneys',
      title: text(
        'Допоможіть ниркам вивести метотрексат',
        'Help the kidneys clear the methotrexate',
      ),
      timing: text('негайно', 'at once'),
      actions: [
        point(
          'Збільште внутрішньовенну інфузію до найбільшого об’єму, який хворий переносить: не менше ніж 3 л/м² на добу. Перед цим переконайтеся, що сеча виділяється. Стежте за диханням, насиченням крові киснем і масою тіла, щоб не пропустити набряк легень.',
          'Raise the intravenous fluids to the largest volume the patient tolerates: at least 3 L/m² a day. First make sure that urine is being passed. Watch breathing, oxygen saturation and weight so as not to miss pulmonary oedema.',
          ['howard', 'utd'],
        ),
        point(
          'Тримайте pH сечі не нижче ніж 7: у лужній сечі метотрексат розчиняється приблизно вдесятеро краще і не випадає кристалами. Для цього в інфузійний розчин додають натрію гідрокарбонат.',
          'Keep the urine pH at 7 or above: methotrexate dissolves about ten times better in alkaline urine and does not form crystals. Sodium bicarbonate is added to the infusion fluid for this.',
          ['utd', 'utd-crystal'],
        ),
        point(
          'Коли нирки вже уражені, натрію гідрокарбонат пропонують вводити, лише якщо сеча виділяється, кальцій не знижений, pH артеріальної крові менший за 7,5, гідрокарбонат сироватки менший за 30 ммоль/л і немає показань до діалізу. Мета — pH сечі не нижче ніж 7,1.',
          'Once the kidneys are injured, sodium bicarbonate is suggested only if urine is being passed, calcium is not low, arterial pH is below 7.5, serum bicarbonate is below 30 mmol/L and there is no indication for dialysis. The target is a urine pH of 7.1 or more.',
          ['utd-crystal'],
          'UpToDate 2C',
        ),
        point(
          'Скасуйте нестероїдні протизапальні препарати, пеніциліни (зокрема піперацилін із тазобактамом), інгібітори протонної помпи й ко-тримоксазол. По змозі замініть і решту ліків, що сповільнюють виведення метотрексату або шкодять ниркам.',
          'Stop non-steroidal anti-inflammatory drugs, penicillins (piperacillin with tazobactam included), proton pump inhibitors and co-trimoxazole. Where possible replace the other drugs that slow methotrexate clearance or harm the kidneys.',
          ['utd', 'european', 'fda-mtx'],
        ),
        point(
          'Якщо потрібен антибіотик, європейський консенсус вважає розумним вибрати такий, що не шкодить ниркам і не сповільнює виведення метотрексату, наприклад карбапенем.',
          'If an antibiotic is needed, the European consensus finds it reasonable to choose one that neither harms the kidneys nor slows methotrexate clearance, for example a carbapenem.',
          ['european'],
        ),
      ],
    },
    {
      id: 'folinate',
      title: text(
        'Підвищте дозу кальцію фолінату за рівнем метотрексату',
        'Raise the calcium folinate dose according to the methotrexate level',
      ),
      timing: text('негайно, не чекаючи глюкарпідази', 'at once, do not wait for glucarpidase'),
      actions: [
        point(
          'Кальцію фолінат (лейковорин) обходить блок, який створив метотрексат, і рятує здорові клітини. Обидва препарати змагаються за вхід у клітину, тому чим більше метотрексату в крові, тим більша потрібна доза фолінату.',
          'Calcium folinate (leucovorin) bypasses the block made by methotrexate and rescues healthy cells. The two drugs compete to enter the cell, so the more methotrexate there is in the blood, the more folinate is needed.',
          ['utd', 'ramsey'],
        ),
        point(
          'Спершу відкрийте протокол, за яким лікують хворого. Якщо в ньому є власна таблиця доз фолінату, користуйтеся нею. Дози нижче — загальні орієнтири на випадок, коли такої таблиці немає.',
          'First open the protocol the patient is treated by. If it has its own table of folinate doses, use that table. The doses below are general guidance for when there is none.',
          ['utd'],
        ),
        point(
          'Підвищені дози вводьте лише у вену: з кишки більше ніж 25–40 мг за раз повноцінно не всмоктується.',
          'Give the raised doses only intravenously: the gut does not fully absorb more than 25–40 mg at a time.',
          ['utd', 'ramsey'],
        ),
      ],
      branches: [
        {
          condition: text(
            'Виведення нормальне: близько 10 мкмоль/л за 24 години, 1 за 48 годин, менше ніж 0,2 за 72 години',
            'Normal clearance: about 10 µmol/L at 24 hours, 1 at 48 hours, below 0.2 at 72 hours',
          ),
          actions: [
            point(
              'Звичайна доза: 15 мг кожні 6 годин, усього 10 доз, починаючи з 24-ї години.',
              'The usual dose: 15 mg every 6 hours, 10 doses in all, starting at hour 24.',
              ['utd', 'fda-folinate'],
            ),
          ],
          next: 'until-safe',
        },
        {
          condition: text(
            'Метотрексат затримався наприкінці: понад 0,2 мкмоль/л за 72 години й понад 0,05 за 96 годин',
            'Late delay: above 0.2 µmol/L at 72 hours and above 0.05 at 96 hours',
          ),
          actions: [
            point(
              'Не припиняйте фолінат: 15 мг кожні 6 годин, доки метотрексату не стане менше ніж 0,05 мкмоль/л.',
              'Do not stop folinate: 15 mg every 6 hours until methotrexate is below 0.05 µmol/L.',
              ['utd', 'fda-folinate'],
            ),
          ],
          next: 'until-safe',
        },
        {
          condition: text(
            'За 48 годин від 1 до 5 мкмоль/л, а креатинін за першу добу не подвоївся',
            'Between 1 and 5 µmol/L at 48 hours, and creatinine did not double in the first day',
          ),
          actions: [
            point(
              'За українською інструкцією: 100 мг/м² у вену кожні 6 годин, а якщо метотрексату 2 мкмоль/л або більше — 200 мг/м² кожні 6 годин. Так вводять ще 48 годин або доки рівень не стане меншим за 0,05 мкмоль/л.',
              'By the Ukrainian label: 100 mg/m² intravenously every 6 hours, or 200 mg/m² every 6 hours if methotrexate is 2 µmol/L or more. This continues for another 48 hours or until the level is below 0.05 µmol/L.',
              ['ua-folinate'],
            ),
          ],
          next: 'decide',
        },
        {
          condition: text(
            'Рання затримка: від 50 мкмоль/л за 24 години після короткої інфузії, від 30 за 36 годин, від 5 за 48 годин, або креатинін за 24 години подвоївся',
            'Early delay: 50 µmol/L or more at 24 hours after a short infusion, 30 or more at 36 hours, 5 or more at 48 hours, or creatinine doubled at 24 hours',
          ),
          actions: [
            point(
              '150 мг у вену кожні 3 години, доки метотрексату не стане менше ніж 1 мкмоль/л. Потім 15 мг у вену кожні 3 години, доки не стане менше ніж 0,05 мкмоль/л.',
              '150 mg intravenously every 3 hours until methotrexate is below 1 µmol/L. Then 15 mg intravenously every 3 hours until it is below 0.05 µmol/L.',
              ['utd', 'fda-folinate'],
            ),
          ],
          next: 'decide',
        },
      ],
    },
    {
      id: 'decide',
      title: text('Вирішіть, чи потрібна глюкарпідаза', 'Decide whether glucarpidase is needed'),
      timing: text('до 48–60-ї години від початку', 'before hour 48–60 from the start'),
      actions: [
        point(
          'Глюкарпідаза — фермент, який розщеплює метотрексат у крові без участі нирок. За 15 хвилин його рівень падає більш ніж на 95 %. Після 60-ї години вона теж знижує рівень, але тяжких ускладнень може вже не відвернути.',
          'Glucarpidase is an enzyme that breaks methotrexate down in the blood without the kidneys. Within 15 minutes the level falls by more than 95%. After hour 60 it still lowers the level, but may no longer prevent severe complications.',
          ['ramsey', 'ema'],
        ),
        point(
          'Вона може бути показана, коли креатинін зріс, а метотрексату більше за межу: 50 мкмоль/л за 24 години (після інфузії до 6 годин), 30 за 36 годин, 10 за 42 години або 5 за 48 годин.',
          'It may be indicated when the creatinine has risen and methotrexate is above the limit: 50 µmol/L at 24 hours (after an infusion of up to 6 hours), 30 at 36 hours, 10 at 42 hours or 5 at 48 hours.',
          ['utd', 'ramsey', 'european'],
        ),
        point(
          'Не вводьте її, якщо метотрексат виводиться так, як очікували: препарат тоді не встигне подіяти на пухлину.',
          'Do not give it when methotrexate is clearing as expected: the drug would not have time to act on the tumour.',
          ['fda-glucarpidase'],
        ),
      ],
      branches: [
        {
          condition: text('Показана, і її можна дістати', 'Indicated and obtainable'),
          actions: [
            point(
              'Замовте її негайно. До введення далі давайте фолінат у підвищеній дозі.',
              'Order it at once. Until it is given, continue folinate at the raised dose.',
              ['ramsey', 'european'],
            ),
          ],
          next: 'glucarpidase',
        },
        {
          condition: text('Показана, але її немає', 'Indicated but not available'),
          actions: [
            point(
              'Основою лікування стають великі дози кальцію фолінату й посилена інфузія рідини.',
              'Large doses of calcium folinate and intensified fluids become the mainstay.',
              ['ramsey', 'european'],
            ),
          ],
          next: 'without-glucarpidase',
        },
        {
          condition: text('Межі не досягнуто', 'The limit is not reached'),
          actions: [
            point(
              'Продовжуйте рідину, залуження сечі й фолінат. Рівень метотрексату і креатинін перевіряйте щонайменше щодня.',
              'Continue fluids, urine alkalinisation and folinate. Check the methotrexate level and creatinine at least daily.',
              ['utd', 'european'],
            ),
          ],
          next: 'until-safe',
        },
      ],
    },
    {
      id: 'glucarpidase',
      title: text(
        'Введіть глюкарпідазу окремо від фолінату, з проміжком 2 години',
        'Give glucarpidase and keep it apart from folinate',
      ),
      timing: text('найкраще до 48–60-ї години', 'best before hour 48–60'),
      actions: [
        point(
          'Зупиніть кальцію фолінат щонайменше за 2 години до глюкарпідази: фермент розщеплює і його.',
          'Stop calcium folinate at least 2 hours before glucarpidase: the enzyme breaks it down too.',
          ['utd', 'european', 'ema'],
        ),
        point(
          'Введіть 50 одиниць на кілограм маси тіла у вену за 5 хвилин, один раз. Якщо повної дози немає, введіть скільки є: менша кількість теж може подіяти.',
          'Give 50 units per kilogram of body weight intravenously over 5 minutes, once. If the full dose is not available, give what there is: a smaller amount may work too.',
          ['utd', 'ramsey', 'ema'],
        ),
        point(
          'Поверніться до фолінату не раніше ніж за 2 години після глюкарпідази. Перші 48 годин давайте ту саму дозу, що й до неї: фермент не проникає в клітини, а метотрексат там лишається.',
          'Go back to folinate no sooner than 2 hours after glucarpidase. For the first 48 hours give the same dose as before it: the enzyme does not enter cells, and methotrexate stays there.',
          ['fda-glucarpidase', 'ramsey', 'ema'],
        ),
        point(
          'Наступні 48 годин не вірте звичайному імуноаналізу: він плутає метотрексат із неактивним продуктом його розпаду й показує хибно високий рівень. Точний результат дає лише хроматографія.',
          'For the next 48 hours do not trust the ordinary immunoassay: it mistakes the inactive breakdown product for methotrexate and reads falsely high. Only chromatography gives a true result.',
          ['utd', 'fda-glucarpidase', 'ema'],
        ),
        point(
          'Приблизно за дві доби рівень може знову трохи зрости, бо метотрексат повертається з тканин у кров. Тому його перевіряють і далі. Повторну дозу глюкарпідази в перші 48 годин не рекомендують: вона діє слабше.',
          'About two days later the level may rise a little again as methotrexate returns from the tissues to the blood, so it is checked further. A repeat dose of glucarpidase within the first 48 hours is not recommended: it works less well.',
          ['ramsey', 'european'],
        ),
      ],
    },
    {
      id: 'without-glucarpidase',
      title: text(
        'Якщо глюкарпідази немає: великі дози фолінату, діаліз — за рішенням нефролога',
        'No glucarpidase: large folinate doses, dialysis by the nephrologist’s decision',
      ),
      timing: text('без зволікання', 'without delay'),
      actions: [
        point(
          'Продовжуйте рідину, залуження сечі й фолінат у підвищеній дозі. В одному описі 13 хворих із рівнем понад 100 мкмоль/л за 24 години й понад 10 мкмоль/л за 48 годин усі одужали без глюкарпідази, але пригнічення кровотворення, запалення слизових і діарея були тяжкими.',
          'Continue fluids, urine alkalinisation and folinate at the raised dose. In one report all 13 patients with levels above 100 µmol/L at 24 hours and above 10 µmol/L at 48 hours recovered without glucarpidase, but marrow suppression, mucositis and diarrhoea were prominent.',
          ['utd'],
        ),
        point(
          'Діаліз обговоріть із нефрологом. Його можна розглянути для окремих хворих, наприклад коли ниркова недостатність тяжка й сечі немає. Потрібен діалізатор із високою проникністю (high-flux): він знижував рівень у середньому на 76 % приблизно за 4 години.',
          'Discuss dialysis with a nephrologist. It may be considered for selected patients, for example with severe kidney failure and no urine. A high-flux dialyser is needed: it lowered the level by a median of 76% in about 4 hours.',
          ['european', 'utd'],
        ),
        point(
          'Після діалізу рівень метотрексату знову зростає, іноді вище, ніж був. Тому його перевіряють повторно й за потреби повторюють діаліз. Діаліз вимиває і фолінат, отже після сеансу введіть його знову.',
          'After dialysis the methotrexate level climbs back, sometimes above where it was. So it is checked again and dialysis is repeated if needed. Dialysis removes folinate too, so give another dose after the session.',
          ['howard', 'european'],
        ),
        point(
          'Перитонеальний діаліз метотрексат не виводить. Для активованого вугілля й холестираміну доказів недостатньо.',
          'Peritoneal dialysis does not remove methotrexate. For activated charcoal and cholestyramine the evidence is insufficient.',
          ['utd', 'european'],
        ),
      ],
    },
    {
      id: 'until-safe',
      title: text(
        'Не припиняйте лікування, доки рівень не стане безпечним',
        'Do not stop treatment until the level is safe',
      ),
      timing: text('щодня', 'every day'),
      actions: [
        point(
          'Рідину й залуження сечі продовжуйте, доки метотрексату не стане менше ніж 0,1 мкмоль/л. Фолінат припиняють, коли рівень нижчий за 0,05–0,1 мкмоль/л або за межу, яку задає протокол лікування.',
          'Continue fluids and urine alkalinisation until methotrexate is below 0.1 µmol/L. Folinate is stopped when the level is below 0.05–0.1 µmol/L, or below the limit set by the treatment protocol.',
          ['utd', 'ramsey'],
        ),
        point(
          'Після глюкарпідази одного низького результату замало. Американська інструкція радить давати фолінат, доки рівень не тримається нижче межі щонайменше 3 доби.',
          'After glucarpidase one low result is not enough. The American label advises giving folinate until the level has stayed below the limit for at least 3 days.',
          ['fda-glucarpidase'],
        ),
        point(
          'При ураженні нирок метотрексат може затримуватися на два-три тижні. Креатинін зазвичай найвищий у перший тиждень і повертається майже до початкового за один-три тижні.',
          'With kidney injury methotrexate can linger for two to three weeks. Creatinine usually peaks in the first week and comes back close to baseline in one to three weeks.',
          ['utd', 'utd-crystal'],
        ),
        point(
          'Виписати хворого можна, коли метотрексату менше ніж 0,1 мкмоль/л, нирки й електроліти стабільні, немає затримки рідини й самопочуття добре.',
          'The patient can go home when methotrexate is below 0.1 µmol/L, kidney function and electrolytes are stable, there is no fluid retention and the patient feels well.',
          ['european'],
        ),
      ],
    },
    {
      id: 'intrathecal',
      title: text(
        'Помилкове передозування в спинномозковий канал',
        'Accidental overdose into the spinal canal',
      ),
      timing: text('негайно', 'at once'),
      actions: [
        point(
          'Звичайна доза — 10–12 мг. Помилка, особливо понад 500 мг, може спричинити судоми, ураження спинного й головного мозку та смерть. Іноді симптомів немає, але це не привід чекати.',
          'The usual dose is 10–12 mg. An error, above 500 mg in particular, can cause seizures, damage to the spinal cord and brain, and death. Sometimes there are no symptoms, but that is no reason to wait.',
          ['utd-neuro', 'fda-mtx'],
        ),
        point(
          'Негайно зробіть люмбальну пункцію, щоб швидко випустити ліквор, і викличте нейрохірурга. Далі метотрексат вимивають: ліквор заміщують або промивають лікворні шляхи від шлуночка мозку до поперекового рівня. Об’ємів і швидкості прочитані джерела не наводять.',
          'Do a lumbar puncture at once to drain cerebrospinal fluid quickly, and call a neurosurgeon. The methotrexate is then washed out: the fluid is exchanged, or the pathway is perfused from a brain ventricle to the lumbar level. The sources read give no volumes or rates.',
          ['utd-neuro', 'ua-mtx'],
        ),
        point(
          'Кальцію фолінат вводьте лише у вену, у спинномозковий канал — ніколи: це може вбити хворого. У семи хворих, які отримали 155–600 мг метотрексату, давали 100 мг фолінату у вену кожні 6 годин, 4 дози, і дексаметазон 4 мг кожні 6 годин, 4 дози.',
          'Give calcium folinate only intravenously, never into the spinal canal: that can kill the patient. Seven patients who had received 155–600 mg of methotrexate were given folinate 100 mg intravenously every 6 hours for 4 doses and dexamethasone 4 mg every 6 hours for 4 doses.',
          ['utd-neuro', 'ua-folinate', 'fda-folinate'],
        ),
        point(
          'Тим самим хворим у спинномозковий канал вводили глюкарпідазу: 2000 одиниць у 12 мл 0,9 % натрію хлориду за 5 хвилин. Усі семеро одужали, але у двох погіршилася пам’ять. Це застосування поза інструкцією.',
          'The same patients were given glucarpidase into the spinal canal: 2000 units in 12 mL of 0.9% sodium chloride over 5 minutes. All seven recovered, though two had memory loss. This use is off label.',
          ['utd-neuro'],
        ),
        point(
          'Одночасно забезпечте діурез і залуження сечі: метотрексат із ліквору потрапляє в кров і виводиться нирками.',
          'At the same time keep up the urine flow and alkalinise the urine: methotrexate passes from the cerebrospinal fluid into the blood and leaves through the kidneys.',
          ['utd-neuro', 'utd', 'ua-mtx'],
        ),
      ],
    },
  ],
  drugs: [
    {
      name: text('Кальцію фолінат (лейковорин)', 'Calcium folinate (leucovorin)'),
      dose: text(
        'Рання затримка або креатинін подвоївся: 150 мг у вену кожні 3 години до рівня менше ніж 1 мкмоль/л, потім 15 мг кожні 3 години до рівня менше ніж 0,05 мкмоль/л. За українською інструкцією доза залежить від рівня за 48 годин: від 0,5 мкмоль/л — 15 мг/м², від 1 — 100 мг/м², від 2 — 200 мг/м², кожні 6 годин.',
        'Early delay or doubled creatinine: 150 mg intravenously every 3 hours until below 1 µmol/L, then 15 mg every 3 hours until below 0.05 µmol/L. By the Ukrainian label the dose follows the 48-hour level: from 0.5 µmol/L 15 mg/m², from 1 100 mg/m², from 2 200 mg/m², every 6 hours.',
      ),
      note: text(
        'Не швидше ніж 160 мг за хвилину, бо препарат містить кальцій. Дози понад 200–500 мг вводять за 1–2 години. У спинномозковий канал — ніколи. Фолінат може знижувати концентрацію фенітоїну й фенобарбіталу, і судоми почастішають.',
        'No faster than 160 mg a minute, because of the calcium it contains. Doses above 200–500 mg run over 1–2 hours. Never into the spinal canal. Folinate can lower phenytoin and phenobarbital levels, and seizures may become more frequent.',
      ),
      sources: ['utd', 'fda-folinate', 'ua-folinate', 'ramsey'],
      drugId: 'calcium-folinate',
    },
    {
      name: text('Натрію левофолінат', 'Sodium levofolinate'),
      dose: text(
        'Половина дози кальцію фолінату в міліграмах, з тим самим інтервалом.',
        'Half the calcium folinate dose in milligrams, at the same interval.',
      ),
      note: text(
        'Містить лише активну половину молекул фолінату, тому доза вдвічі менша. У ньому немає кальцію, тож велику дозу можна ввести швидко. В Україні зареєстрований (Левофолік, 50 мг/мл).',
        'It holds only the active half of the folinate molecules, hence half the dose. It contains no calcium, so a large dose can be given quickly. Registered in Ukraine (Levofolic, 50 mg/mL).',
      ),
      sources: ['ramsey', 'utd', 'register'],
    },
    {
      name: text('Глюкарпідаза', 'Glucarpidase'),
      dose: text(
        '50 одиниць/кг у вену за 5 хвилин, один раз.',
        '50 units/kg intravenously over 5 minutes, once.',
      ),
      note: text(
        'Флакон на 1000 одиниць розчиняють в 1 мл 0,9 % натрію хлориду, більше не розводять і вводять одразу; катетер промивають до і після. Для ниркової недостатності дозу не змінюють. Можливі припливи, поколювання шкіри, нудота, зрідка тяжка алергія. В Україні не зареєстрована.',
        'A 1000-unit vial is dissolved in 1 mL of 0.9% sodium chloride, not diluted further and given at once; the line is flushed before and after. No dose change in kidney failure. Flushing, tingling and nausea are possible, severe allergy is rare. Not registered in Ukraine.',
      ),
      sources: ['ema', 'fda-glucarpidase', 'register'],
      drugId: 'glucarpidase',
    },
    {
      name: text('Натрію гідрокарбонат', 'Sodium bicarbonate'),
      dose: text(
        'Для профілактики: 100–150 ммоль на кожен літр 5 % глюкози, 125–150 мл на годину. Коли нирки вже уражені: розчин 140 ммоль/л, 125 мл на годину, разом із петльовим діуретиком. Швидкість змінюють за pH сечі.',
        'For prevention: 100–150 mmol in each litre of 5% glucose, 125–150 mL an hour. Once the kidneys are injured: a 140 mmol/L solution at 125 mL an hour, with a loop diuretic. The rate is adjusted to the urine pH.',
      ),
      note: text(
        'У 100 мл 4 % розчину близько 48 ммоль (пораховано за молярною масою). Зупиніть, якщо за 12 годин pH сечі не досяг мети або з’явилися перевантаження рідиною, симптоми нестачі кальцію, pH артеріальної крові понад 7,5 чи гідрокарбонат понад 30 ммоль/л.',
        '100 mL of a 4% solution holds about 48 mmol (worked out from the molar mass). Stop if the urine pH has not reached the target in 12 hours, or if fluid overload, symptoms of low calcium, an arterial pH above 7.5 or a bicarbonate above 30 mmol/L appears.',
      ),
      sources: ['utd', 'utd-crystal', 'register'],
    },
    {
      name: text('Ацетазоламід', 'Acetazolamide'),
      dose: text('250–500 мг усередину 4 рази на добу.', '250–500 mg by mouth 4 times a day.'),
      note: text(
        'Допоміжний засіб, коли кров уже лужна, а сеча лишається кислою: він залужує сечу, не підвищуючи pH крові.',
        'An add-on when the blood is already alkaline but the urine stays acid: it alkalinises the urine without raising the blood pH.',
      ),
      sources: ['howard', 'european'],
    },
    {
      name: text('Фуросемід', 'Furosemide'),
      dose: null,
      note: text(
        'Показаний при затримці рідини, а також може допомогти вимити кристали, коли нирки вже уражені. Давайте його, лише якщо хворий не зневоднений, і відшкодовуйте втрачену рідину. Він може підкислити сечу, тому стежте за її pH.',
        'Used for fluid retention, and it may help flush out crystals once the kidneys are injured. Give it only if the patient is not dehydrated, and replace the fluid lost. It can make the urine acid, so watch the urine pH.',
      ),
      sources: ['utd-crystal', 'european'],
      drugId: 'furosemide',
    },
  ],
  escalate: [
    point(
      'Нефролога кличте одразу, щойно після метотрексату зріс креатинін або рівень вищий за очікуваний. Удвох вирішуйте питання про глюкарпідазу й діаліз.',
      'Call a nephrologist as soon as creatinine rises after methotrexate or the level is above the expected one. Decide on glucarpidase and dialysis together.',
      ['ramsey', 'european'],
    ),
    point(
      'Терміново обговоріть із нефрологом діаліз, якщо ниркова недостатність тяжка, сечі мало чи немає зовсім або порушився баланс електролітів.',
      'Discuss dialysis with the nephrologist urgently if the kidney failure is severe, there is little or no urine, or the electrolytes are out of balance.',
      ['european'],
    ),
    point(
      'Реаніматолога кличте при судомах, порушенні свідомості, наростанні задишки, сепсисі або тяжкому запаленні слизових, коли хворий не може ковтати.',
      'Call intensive care for seizures, impaired consciousness, worsening breathlessness, sepsis, or mucositis so severe that the patient cannot swallow.',
      ['howard', 'fda-mtx'],
    ),
    point(
      'Нейрохірурга кличте негайно, якщо завелику дозу метотрексату ввели в спинномозковий канал: може знадобитися катетер у шлуночку мозку.',
      'Call a neurosurgeon at once if too large a dose of methotrexate went into the spinal canal: a catheter in a brain ventricle may be needed.',
      ['utd-neuro'],
    ),
  ],
  avoid: [
    point(
      'Не вводьте кальцію фолінат у спинномозковий канал за жодних обставин: описано смерть хворого.',
      'Never inject calcium folinate into the spinal canal under any circumstances: a death has been reported.',
      ['ua-folinate', 'fda-folinate', 'ramsey'],
    ),
    point(
      'Під час планового курсу не починайте фолінат раніше ніж за 24 години від початку інфузії: він послабить дію на пухлину. Але й не відкладайте його довше ніж на 42–48 годин, навіть якщо інфузія затягнулася: тоді зростає ризик тяжкої токсичності.',
      'In a planned course do not start folinate earlier than 24 hours from the start of the infusion: it would weaken the effect on the tumour. But do not put it off beyond 42–48 hours either, even if the infusion has run late: the risk of severe toxicity then rises.',
      ['european', 'ramsey'],
    ),
    point(
      'Не заспокоюйтеся через те, що сечі багато: ураження нирок метотрексатом зазвичай минає без зменшення діурезу.',
      'Do not be reassured by a good urine output: methotrexate kidney injury usually runs without a fall in it.',
      ['utd', 'ramsey'],
    ),
    point(
      'Не вводьте фолінат упродовж 2 годин до глюкарпідази й 2 годин після неї: він забирає фермент на себе, а сам руйнується.',
      'Do not give folinate within 2 hours before or 2 hours after glucarpidase: it takes up the enzyme and is itself destroyed.',
      ['utd', 'ema', 'fda-glucarpidase'],
    ),
    point(
      'Не робіть досліджень із йодовмісним контрастом, доки триває лікування метотрексатом: контраст додатково шкодить ниркам.',
      'Do not do imaging with iodinated contrast during methotrexate treatment: the contrast adds to the kidney damage.',
      ['european'],
    ),
    point(
      'Не продовжуйте великі дози фолінату без потреби, коли метотрексат уже вивівся: надлишок може послабити дію наступного курсу.',
      'Do not carry on with large folinate doses needlessly once methotrexate has cleared: the excess may weaken the next course.',
      ['ramsey', 'ua-folinate'],
    ),
  ],
  monitoring: [
    point(
      'Рівень метотрексату, креатинін і електроліти — щонайменше щодня, доки рівень не стане безпечним. pH сечі й діурез — щонайменше кожні 2–4 години.',
      'Methotrexate level, creatinine and electrolytes at least daily until the level is safe. Urine pH and output at least every 2–4 hours.',
      ['utd', 'european'],
    ),
    point(
      'Поки при ураженні нирок вводите натрію гідрокарбонат, перевіряйте pH артеріальної крові й кальцій приблизно кожні 8 годин.',
      'While sodium bicarbonate is running in kidney injury, check arterial pH and calcium about every 8 hours.',
      ['utd-crystal'],
    ),
    point(
      'Щодня оглядайте рот. Запалення слизових буває тяжким, коли фолінат запізнився або метотрексат довго затримується. Четвертий ступінь — окрема невідкладна ситуація: приєднується інфекція, і хворий може потребувати внутрішньовенного харчування.',
      'Look into the mouth every day. Mucositis can be severe when folinate came late or methotrexate lingers. Grade 4 is an emergency in itself: infection sets in and the patient may need intravenous feeding.',
      ['utd', 'howard'],
    ),
    point(
      'Стежте за нейтрофілами й тромбоцитами: при затримці метотрексату вони можуть упасти дуже низько. Гарячку при нейтропенії та низькі тромбоцити лікують як завжди.',
      'Watch the neutrophils and platelets: when methotrexate lingers they can fall very low. Febrile neutropenia and low platelets are treated as usual.',
      ['howard'],
    ),
    point(
      'Печінкові трансамінази зростають у 60–80 % хворих, іноді у 20 разів, і зазвичай самі нормалізуються за один-два тижні.',
      'Liver transaminases rise in 60–80% of patients, sometimes 20-fold, and usually settle by themselves in one to two weeks.',
      ['utd'],
    ),
    point(
      'У першу добу можливі сонливість, сплутаність і судоми, які зазвичай минають безслідно. Через 2–14 днів після введення може раптово виникнути картина, схожа на інсульт; вона триває від 15 хвилин до 72 годин. Якщо симптоми не слабшають за 24 години, зробіть магнітно-резонансну томографію мозку. Стандартного лікування немає.',
      'In the first day there may be drowsiness, confusion and seizures, which usually pass without a trace. A stroke-like picture may appear suddenly 2–14 days after the dose; it lasts from 15 minutes to 72 hours. If symptoms do not ease within 24 hours, do an MRI of the brain. There is no standard treatment.',
      ['utd-neuro', 'howard'],
    ),
  ],
  prevention: [
    point(
      'Перед кожною дозою перевірте креатинін. По змозі випустіть рідину з плевральної та черевної порожнин. Не починайте метотрексат при інфекції, гарячці чи блюванні.',
      'Check the creatinine before every dose. Drain pleural and abdominal fluid if feasible. Do not start methotrexate during infection, fever or vomiting.',
      ['utd', 'european'],
    ),
    point(
      'Заздалегідь скасуйте ліки, що сповільнюють виведення. Напроксен діє довго, тому таким хворим дають заміну щонайменше з попереднього дня і доти, доки метотрексат не виведеться.',
      'Stop the drugs that slow clearance in advance. Naproxen acts for a long time, so such patients get a substitute from at least the day before until methotrexate has cleared.',
      ['howard'],
    ),
    point(
      'Почніть інфузію рідини за 4–12 годин до метотрексату: 2,5–3,5 л/м² на добу з натрію гідрокарбонатом. Метотрексат вводьте лише тоді, коли pH сечі досяг 7.',
      'Start fluids 4–12 hours before methotrexate: 2.5–3.5 L/m² a day with sodium bicarbonate. Give methotrexate only once the urine pH has reached 7.',
      ['utd', 'european'],
    ),
    point(
      'Під час інфузії підтримуйте діурез понад 100 мл/м² на годину і pH сечі не нижче ніж 7.',
      'During the infusion keep the urine output above 100 mL/m² an hour and the urine pH at 7 or above.',
      ['european'],
    ),
    point(
      'Чи вводити метотрексат знову: наступну дозу відкладають, доки креатинін не повернеться до початкового. Після цього лікування здебільшого можна безпечно продовжити, навіть якщо довелося вводити глюкарпідазу. З 13 дітей, яким його повторили, 12 отримали знижену дозу (33–75 % попередньої), і глюкарпідаза більше нікому не знадобилася.',
      'Whether to give methotrexate again: the next dose is held until the creatinine is back to baseline. After that treatment can generally be resumed safely, even if glucarpidase was needed. Of 13 children who were rechallenged, 12 had a reduced dose (33–75% of the previous one), and none needed glucarpidase again.',
      ['utd', 'ramsey'],
    ),
    point(
      'Якщо перед наступним курсом аланінамінотрансфераза ще 180 Од/л або вища, дозу зменшують або відкладають.',
      'If alanine aminotransferase is still 180 U/L or higher before the next course, the dose is reduced or delayed.',
      ['utd'],
    ),
    point(
      'Після затримки виведення в наступних курсах фолінат дають на 24 години довше: 14 доз за 84 години замість 10 доз за 60 годин.',
      'After delayed clearance, folinate is given for 24 hours longer in later courses: 14 doses over 84 hours instead of 10 doses over 60 hours.',
      ['fda-folinate'],
    ),
  ],
  remarks: [
    point(
      'Великі дози фолінату: консенсус 2018 року наводить номограму, за якою при дуже високому рівні дози значно більші, ніж у кроці 3. Приблизно з 72-ї години від початку інфузії вона дає 1000 мг/м² кожні 6 годин, якщо метотрексату понад 50 мкмоль/л, і 100 мг/м² кожні 3 години при 5–50 мкмоль/л. Раніше межі вищі, їх визначають за самим графіком. Яку схему взяти, вирішуйте з гематологом за протоколом лікування.',
      'Large folinate doses: the 2018 consensus gives a nomogram whose doses at very high levels are far larger than in step 3. From about hour 72 after the start of the infusion it gives 1000 mg/m² every 6 hours when methotrexate is above 50 µmol/L, and 100 mg/m² every 3 hours at 5–50 µmol/L. Earlier the limits are higher and are read off the graph itself. Decide with the haematologist, by the treatment protocol, which scheme to use.',
      ['ramsey'],
    ),
    point(
      'Глюкарпідаза й креатинін: консенсус 2018 року розглядає її, коли креатинін зріс, а рівень метотрексату вищий за межу. Європейському консенсусу 2024 року досить самого рівня, особливо якщо функція нирок порушена. Він називає ще одну підставу: рівень на два стандартні відхилення вищий за очікуваний середній, наприклад за сайтом MTXPK.org.',
      'Glucarpidase and creatinine: the 2018 consensus considers it when creatinine has risen and the methotrexate level is above the limit. For the European consensus of 2024 the level alone is enough, especially if kidney function is impaired. It names one more ground: a level two standard deviations above the expected mean, for example by the MTXPK.org site.',
      ['ramsey', 'european'],
    ),
    point(
      'Леветирацетам часто дають при судомах, але він може заважати виведенню метотрексату. Дані суперечливі. Якщо препарати доводиться давати разом, уважно стежте за рівнем метотрексату.',
      'Levetiracetam is often given for seizures, yet it may interfere with methotrexate clearance. The data conflict. If the two have to be given together, follow the methotrexate level closely.',
      ['utd', 'howard'],
    ),
    point(
      'Глюкарпідаза: у Державному реєстрі України (витяг від 22.12.2026) її немає. Європейський консенсус радить заздалегідь домовитися про постачання, щоб отримати препарат за добу, а краще за 12 годин.',
      'Glucarpidase is not in the State Register of Ukraine (extract of 22 December 2026). The European consensus advises arranging supply in advance, so that the drug can be had within a day and ideally within 12 hours.',
      ['register', 'european'],
    ),
    point(
      'Кальцію фолінат: джерела розходяться в дозах. Таблиця UpToDate з американської інструкції дає 150 мг кожні 3 години. Нова американська інструкція 2026 року в окремому розділі про сповільнене виведення дає 100 мг/м² кожні 3 години, якщо креатинін зріс на 50 %, рівень за 24 години понад 5 мкмоль/л або за 48 годин понад 0,9 мкмоль/л. Українська — від 15 до 200 мг/м² кожні 6 годин; вона ж дозволяє припинити фолінат, якщо за 48 годин метотрексату менше ніж 0,5 мкмоль/л, тоді як решта джерел радить чекати значно нижчого рівня. Дехто при рівні понад 5 мкмоль/л рахує дозу так: рівень у мкмоль/л помножити на масу тіла в кілограмах. UpToDate зазначає, що перевагу вищих доз не доведено.',
      'Calcium folinate: the sources disagree on the dose. The UpToDate table, taken from an American label, gives 150 mg every 3 hours. The new American label of 2026, in a separate section on impaired elimination, gives 100 mg/m² every 3 hours if creatinine is up by 50%, the 24-hour level is above 5 µmol/L or the 48-hour level above 0.9 µmol/L. The Ukrainian one gives 15 to 200 mg/m² every 6 hours; it also allows folinate to be stopped if methotrexate is below 0.5 µmol/L at 48 hours, while the other sources wait for a much lower level. Above 5 µmol/L some work the dose out as the level in µmol/L times the body weight in kilograms. UpToDate notes that higher-dose schemes have not been shown to work better.',
      ['utd', 'fda-folinate', 'ua-folinate', 'ramsey'],
    ),
    point(
      'Схеми цього застосунку припиняють фолінат при різних рівнях: нижче ніж 0,1 мкмоль/л, а в інтенсифікації гострої лімфобластної лейкемії контролюють метотрексат до рівня нижче ніж 0,2 мкмоль/л. Обидві межі допускає консенсус 2018 року, американська інструкція вимагає 0,05 мкмоль/л. У цій же схемі фолінат починають на 42-й годині: це в межах консенсусу 2018 року (24–42 години), але пізніше, ніж радить UpToDate (24–36 годин).',
      'The regimens in this app stop folinate at different levels: below 0.1 µmol/L, while in the intensification of acute lymphoblastic leukaemia methotrexate is followed to below 0.2 µmol/L. The 2018 consensus allows both limits; the American label asks for 0.05 µmol/L. In that same regimen folinate starts at hour 42: within the 2018 consensus (24–42 hours) but later than UpToDate advises (24–36 hours).',
      ['ramsey', 'utd', 'fda-folinate'],
    ),
    point(
      'Діаліз: джерела розходяться. Міжнародна група EXTRIP (прочитано резюме статті й рекомендації на сайті групи) не радить його навіть без глюкарпідази, а разом із нею або замість неї прямо рекомендує не робити; якість доказів дуже низька. UpToDate допускає його тимчасово, поки чекають на глюкарпідазу. Консенсус 2018 року вважає, що за дуже високого рівня й відсутності глюкарпідази можлива користь переважає ризик.',
      'Dialysis: the sources disagree. The international EXTRIP group (the abstract and the recommendations on its site were read) suggests against it even without glucarpidase, and recommends against it alongside or instead of glucarpidase; the evidence is of very low quality. UpToDate allows it as a stopgap while glucarpidase is awaited. The 2018 consensus holds that with very high levels and no glucarpidase the possible benefit outweighs the risk.',
      ['extrip', 'utd', 'utd-crystal', 'ramsey'],
    ),
    point(
      'Ко-тримоксазол: UpToDate й інструкції радять уникати його поруч із високими дозами метотрексату. Консенсус 2018 року зазначає, що на виведення метотрексату він, імовірно, не впливає. Коли виведення вже сповільнене, безпечніше його не давати.',
      'Co-trimoxazole: UpToDate and the labels advise avoiding it around high-dose methotrexate. The 2018 consensus notes that it does not seem to affect methotrexate clearance. Once clearance is delayed, it is safer not to give it.',
      ['utd', 'fda-mtx', 'ua-mtx', 'ramsey'],
    ),
    point(
      'Петльові діуретики: UpToDate пропонує їх при вже наявному ураженні нирок кристалами, якщо хворий не зневоднений (2C). Європейський консенсус обмежує їх затримкою рідини й тяжкою нирковою недостатністю, бо вони підкислюють сечу.',
      'Loop diuretics: UpToDate suggests them in established crystal kidney injury if the patient is not dehydrated (2C). The European consensus limits them to fluid retention and severe kidney failure, because they make the urine acid.',
      ['utd-crystal', 'european'],
    ),
    point(
      'Очікувані рівні: у тексті UpToDate наведено значно вищі звичайні значення (30–300 мкмоль/л за 24 години, 3–30 за 48 годин), ніж у його ж таблиці (близько 10 і 1). Тут використано таблицю, бо за нею підбирають дозу фолінату, і вона збігається з американською інструкцією.',
      'Expected levels: the UpToDate text gives much higher usual values (30–300 µmol/L at 24 hours, 3–30 at 48 hours) than its own table (about 10 and 1). The table is used here, because the folinate dose is chosen by it and it matches the American label.',
      ['utd', 'fda-folinate'],
    ),
    point(
      'Скільки давати фолінат після глюкарпідази: UpToDate і консенсус 2018 року — щонайменше 48 годин, американська інструкція — доки рівень не тримається нижче межі 3 доби, європейський консенсус — доки метотрексат не перестане визначатися.',
      'How long to give folinate after glucarpidase: UpToDate and the 2018 consensus say at least 48 hours, the American label until the level has stayed below the limit for 3 days, the European consensus until methotrexate is undetectable.',
      ['utd', 'ramsey', 'fda-glucarpidase', 'european'],
    ),
    point(
      'Глюкарпідаза в спинномозковий канал: спеціальної форми немає, а виробник більше не постачає її для окремих хворих. На практиці лишаються видалення ліквору, фолінат у вену й дексаметазон.',
      'Glucarpidase into the spinal canal: there is no dedicated formulation, and the maker no longer supplies it for single patients. In practice what remains is removing cerebrospinal fluid, intravenous folinate and dexamethasone.',
      ['utd-neuro'],
    ),
  ],
  links: [
    {
      label: text('Сепсис і септичний шок при нейтропенії', 'Neutropenic sepsis and septic shock'),
      to: routes.emergency('neutropenic-sepsis'),
    },
    {
      label: text(
        'Тяжка кровотеча при низьких тромбоцитах',
        'Severe bleeding with a low platelet count',
      ),
      to: routes.emergency('thrombocytopenic-bleeding'),
    },
    {
      label: text('Синдром лізису пухлини', 'Tumour lysis syndrome'),
      to: routes.emergency('tumor-lysis'),
    },
  ],
  articles: ['uptodate', 'nccn', 'other'],
  sources: [
    {
      id: 'utd',
      name: 'UpToDate: Therapeutic use and toxicity of high-dose methotrexate',
      url: 'https://www.uptodate.com/contents/therapeutic-use-and-toxicity-of-high-dose-methotrexate',
      checkedOn: '2026-12-22',
      updatedOn: '2026-10-07',
    },
    {
      id: 'utd-crystal',
      name: 'UpToDate: Crystalline-induced acute kidney injury',
      url: 'https://www.uptodate.com/contents/crystalline-induced-acute-kidney-injury',
      checkedOn: '2026-12-22',
      updatedOn: '2026-07-15',
    },
    {
      id: 'utd-neuro',
      name: 'UpToDate: Overview of neurologic complications of conventional non-platinum cancer chemotherapy',
      url: 'https://www.uptodate.com/contents/overview-of-neurologic-complications-of-conventional-non-platinum-cancer-chemotherapy',
      checkedOn: '2026-12-22',
      updatedOn: '2026-07-29',
    },
    {
      id: 'ramsey',
      name: 'Consensus guideline for use of glucarpidase, 2018 (Ramsey et al., Oncologist 2018;23:52)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5759822/',
      checkedOn: '2026-12-22',
    },
    {
      id: 'european',
      name: 'European consensus on delayed methotrexate elimination, 2024 (Bielack et al., J Cancer Res Clin Oncol 2024)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11446969/',
      checkedOn: '2026-12-22',
    },
    {
      id: 'howard',
      name: 'Preventing and managing toxicities of high-dose methotrexate (Howard et al., Oncologist 2016)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5153332/',
      checkedOn: '2026-12-22',
    },
    {
      id: 'extrip',
      name: 'EXTRIP 2022: Extracorporeal treatment for methotrexate poisoning (CJASN 2022), abstract and recommendations',
      url: 'https://www.extrip-workgroup.org/methotrexate',
      checkedOn: '2026-12-22',
    },
    {
      id: 'ema',
      name: 'EMA: Voraxaze (glucarpidase), summary of product characteristics',
      url: 'https://www.ema.europa.eu/en/documents/product-information/voraxaze-epar-product-information_en.pdf',
      checkedOn: '2026-12-22',
    },
    {
      id: 'fda-glucarpidase',
      name: 'FDA label: Voraxaze (glucarpidase)',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=acaef5a6-b740-40e3-8ffe-74a75c74745c',
      checkedOn: '2026-12-22',
      updatedOn: '2024-11-27',
    },
    {
      id: 'fda-folinate',
      name: 'FDA label: Vykoura (leucovorin calcium) injection',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d122b875-435e-4e00-b945-7a0546df95c2',
      checkedOn: '2026-12-22',
      updatedOn: '2026-12-09',
    },
    {
      id: 'fda-mtx',
      name: 'FDA label: Methotrexate injection',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=346ec9ce-dc98-4a55-b55e-d3af11f2d703',
      checkedOn: '2026-12-22',
      updatedOn: '2025-07-15',
    },
    {
      id: 'ua-folinate',
      name: 'Інструкція для медичного застосування «Кальціумфолінат «Ебеве»», UA/1638/01/01',
      url: 'https://compendium.com.ua/dec/266576/',
      checkedOn: '2026-12-22',
    },
    {
      id: 'ua-mtx',
      name: 'Інструкція для медичного застосування «Метотрексат «Ебеве»», UA/0513/02/01',
      url: 'https://compendium.com.ua/dec/260743/',
      checkedOn: '2026-12-22',
    },
    {
      id: 'register',
      name: 'Державний реєстр лікарських засобів України, витяг від 22.12.2026',
      url: 'https://www.drlz.com.ua/ibp/zvity.nsf/all/zvit/$file/reestr.csv',
      checkedOn: '2026-12-22',
    },
  ],
}

export default entry
