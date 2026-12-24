import { routes } from '../../../app/routes'
import { text, type Emergency, type Point } from '../types'

const point = (uk: string, en: string, sources: string[], grade?: string): Point => ({
  text: text(uk, en),
  sources,
  ...(grade !== undefined && { grade }),
})

/**
 * Differentiation syndrome of both leukaemias: the steroid is the same everywhere, but when to
 * interrupt the causing drug differs from drug to drug, so that step forks by drug. Transfusion
 * targets are on the acute promyelocytic leukaemia page, leukostasis on its own.
 */
const entry: Emergency = {
  id: 'differentiation-syndrome',
  group: 'therapy',
  title: text('Диференціаційний синдром', 'Differentiation syndrome'),
  summary: text(
    'Деякі ліки змушують лейкемічні клітини дозрівати. Дозрілі клітини виділяють запальні речовини й проникають у тканини, а рідина виходить із судин у легені, плевру та перикард. Без лікування синдром може швидко призвести до смерті. Дексаметазон дають за першої ж підозри, не чекаючи підтвердження: більшості хворих істотно легшає за 12–24 години.',
    'Some drugs make leukaemic cells mature. The maturing cells release inflammatory substances and move into the tissues, and fluid leaks from the vessels into the lungs, pleura and pericardium. Untreated, the syndrome can kill quickly. Dexamethasone is given at the first suspicion, without waiting for confirmation: most patients are much better within 12–24 hours.',
  ),
  keywords: [
    'диференціаційний синдром',
    'синдром диференціювання',
    'синдром ретиноєвої кислоти',
    'третиноїн',
    'триоксид миш’яку',
    'івосиденіб',
    'енасиденіб',
    'олутасиденіб',
    'гілтеритиніб',
    'квізартиніб',
    'ревуменіб',
    'зифтоменіб',
    'інгібітори IDH',
    'інгібітори меніну',
    'критерії Montesinos',
    'дексаметазон',
    'differentiation syndrome',
    'retinoic acid syndrome',
    'ATRA syndrome',
    'ATRA',
    'ATO',
    'IDH inhibitors',
    'menin inhibitors',
    'FLT3 inhibitors',
    'Montesinos criteria',
  ],
  suspect: [
    point(
      'Думайте про цей синдром, якщо хворий на гостру лейкемію приймає один із препаратів, названих нижче, і в нього з’явилася хоча б одна з ознак: гарячка без зрозумілої причини, задишка, падіння тиску, швидке збільшення маси тіла, набряки, затемнення в легенях, рідина в плеврі чи перикарді, погіршення функції нирок.',
      'Think of this syndrome when a patient with acute leukaemia is taking one of the drugs named below and develops even one of these signs: unexplained fever, breathlessness, a drop in blood pressure, fast weight gain, oedema, lung shadowing, pleural or pericardial fluid, worsening kidney function.',
      ['utd-ds'],
    ),
    point(
      'Третиноїн і триоксид миш’яку при гострій промієлоцитарній лейкемії. Синдром виникає приблизно в кожного четвертого, зазвичай на 7–12-й день, але можливий уже в перший день і навіть на сьомому тижні. Найчастіше він починається на першому тижні або на третьому й пізніше. Тяжкий перебіг зазвичай починається раніше: у середньому на 6-й день.',
      'Tretinoin and arsenic trioxide in acute promyelocytic leukaemia. About one patient in four develops the syndrome, usually on days 7–12, but it can appear on the very first day and as late as the seventh week. It most often starts in the first week, or in the third week and later. Severe cases tend to start earlier, at a median of day 6.',
      ['utd-ds', 'montesinos'],
    ),
    point(
      'Інгібітори IDH1 та IDH2 при гострій мієлоїдній лейкемії: івосиденіб, олутасиденіб, енасиденіб. Синдром виникає приблизно в 10–25 % хворих, у середньому на 18–30-й день лікування. Він можливий із першого дня і значно пізніше: на івосиденібі до 3 місяців, на енасиденібі до 5 місяців, на олутасиденібі до 18 місяців.',
      'IDH1 and IDH2 inhibitors in acute myeloid leukaemia: ivosidenib, olutasidenib, enasidenib. The syndrome develops in about 10–25% of patients, at a median of 18–30 days into treatment. It can appear from the first day and much later: up to 3 months on ivosidenib, 5 months on enasidenib and 18 months on olutasidenib.',
      ['utd-ds', 'fda-ivo', 'fda-ena', 'fda-olu'],
    ),
    point(
      'Інгібітори меніну: ревуменіб і зифтоменіб. Синдром виникає приблизно в кожного четвертого. На ревуменібі він починається в середньому на 9-й день (від 3-го до 41-го), на зифтоменібі — на 15-й (від 3-го до 46-го).',
      'Menin inhibitors: revumenib and ziftomenib. About one patient in four develops the syndrome. It starts at a median of day 9 on revumenib (range 3–41) and day 15 on ziftomenib (range 3–46).',
      ['fda-rev', 'fda-zif'],
    ),
    point(
      'Інгібітори FLT3: гілтеритиніб і квізартиніб. Синдром рідкісний, приблизно 3–5 % хворих. На гілтеритинібі він траплявся від 1-го до 82-го дня. Тут частіше буває висип, зокрема гострий фебрильний нейтрофільний дерматоз (синдром Світа).',
      'FLT3 inhibitors: gilteritinib and quizartinib. The syndrome is uncommon, about 3–5% of patients. On gilteritinib it has occurred between day 1 and day 82. A rash is more likely here, including acute febrile neutrophilic dermatosis (Sweet syndrome).',
      ['fda-gil', 'fda-qui', 'issa'],
    ),
    point(
      'Лейкоцити на початку синдрому часто високі або швидко зростають, але він буває і при нормальній їх кількості. Швидке подвоєння лейкоцитів на триоксиді миш’яку може випереджати симптоми.',
      'The white cell count is often high or rising fast when the syndrome starts, but it also occurs with a normal count. On arsenic trioxide a rapid doubling of the count can come before the symptoms.',
      ['utd-ds'],
    ),
    point(
      'Під час консолідації чи підтримувального лікування гострої промієлоцитарної лейкемії синдрому не описано, бо для нього потрібні лейкемічні клітини. Якщо схожі симптоми з’явилися в ремісії, шукайте іншу причину. При рецидиві синдром знову можливий.',
      'The syndrome has not been reported during consolidation or maintenance of acute promyelocytic leukaemia, because it needs leukaemic cells to be present. If similar symptoms appear in remission, look for another cause. In relapse the syndrome is possible again.',
      ['utd-ds'],
    ),
  ],
  criteria: [
    point(
      'Аналізу, який підтвердив би синдром, немає. Діагноз ставлять за клінічною картиною. Критерії Montesinos враховують шість ознак: задишка; гарячка без зрозумілої причини; збільшення маси тіла понад 5 кг; падіння тиску без зрозумілої причини; гостра ниркова недостатність; затемнення в легенях або рідина в плеврі чи перикарді на знімку.',
      'No test confirms the syndrome; the diagnosis is clinical. The Montesinos criteria count six signs: breathlessness; unexplained fever; weight gain of more than 5 kg; unexplained hypotension; acute kidney failure; lung infiltrates or a pleural or pericardial effusion on imaging.',
      ['montesinos'],
    ),
    point(
      'Помірний синдром за Montesinos — 2 або 3 ознаки.',
      'Moderate syndrome by Montesinos: 2 or 3 signs.',
      ['montesinos'],
    ),
    point(
      'Тяжкий синдром за Montesinos — 4 ознаки або більше. У дослідженні, з якого взято ці критерії, під час індукції померли 26 % таких хворих проти 7 % серед тих, хто синдрому не мав.',
      'Severe syndrome by Montesinos: 4 signs or more. In the study these criteria come from, 26% of such patients died during induction, against 7% of those without the syndrome.',
      ['montesinos'],
    ),
    point(
      'Одна ознака за цими критеріями ще не дає діагнозу, але її вже досить, щоб почати дексаметазон. Остаточний діагноз ставлять тоді, коли іншої причини не знайдено, а на дексаметазоні хворому швидко полегшало.',
      'By these criteria one sign does not make the diagnosis, but it is enough to start dexamethasone. The diagnosis is settled when no other cause is found and the patient improves quickly on dexamethasone.',
      ['montesinos', 'utd-ds'],
    ),
    point(
      'Критерії створено для гострої промієлоцитарної лейкемії на третиноїні з хіміотерапією. Для інгібіторів IDH, FLT3 і меніну їх окремо не перевіряли, проте користуються тими самими.',
      'The criteria were made for acute promyelocytic leukaemia treated with tretinoin and chemotherapy. They have not been validated for IDH, FLT3 and menin inhibitors, but the same ones are used.',
      ['issa'],
    ),
  ],
  workup: [
    point(
      'Візьміть аналізи одразу, але дексаметазон введіть, не чекаючи результатів.',
      'Take the tests at once, but give dexamethasone without waiting for the results.',
      ['utd-ds'],
      'UpToDate 1B',
    ),
    point(
      'Загальний аналіз крові з лейкоцитарною формулою, протромбіновий час і активований частковий тромбопластиновий час. При гострій промієлоцитарній лейкемії додайте фібриноген і D-димер.',
      'Full blood count with differential, prothrombin time and activated partial thromboplastin time. In acute promyelocytic leukaemia add fibrinogen and D-dimer.',
      ['utd-ds', 'utd-apl'],
    ),
    point(
      'Креатинін, сечовина, електроліти, трансамінази.',
      'Creatinine, urea, electrolytes, transaminases.',
      ['utd-ds'],
    ),
    point(
      'Насичення крові киснем пульсоксиметром або газовий склад артеріальної крові.',
      'Oxygen saturation by pulse oximetry, or arterial blood gases.',
      ['utd-ds'],
    ),
    point(
      'Посіви крові та інші дослідження на інфекцію: посів мокротиння, мазок із носа на віруси, аналізи на бактерійні та грибкові збудники.',
      'Blood cultures and other tests for infection: sputum culture, a nasal swab for viruses, tests for bacterial and fungal pathogens.',
      ['utd-ds'],
    ),
    point(
      'Рентгенографія або комп’ютерна томографія легень. Нормальний знімок не виключає синдрому: спочатку він чистий приблизно у 40 % хворих.',
      'Chest radiograph or CT. A normal film does not rule the syndrome out: at presentation it is clear in about 40% of patients.',
      ['utd-ds', 'montesinos-2011'],
    ),
    point(
      'При задишці, набряках або низькому тиску зробіть електрокардіограму й ехокардіографію та визначте натрійуретичний пептид. Так можна побачити серцеву недостатність, аритмію чи рідину в перикарді.',
      'With breathlessness, oedema or low blood pressure do an ECG and an echocardiogram and measure natriuretic peptide. They show heart failure, arrhythmia or pericardial fluid.',
      ['utd-ds'],
    ),
    point(
      'Зважте хворого, порівняйте з масою до лікування й почніть рахувати баланс рідини.',
      'Weigh the patient, compare with the weight before treatment, and start a fluid balance chart.',
      ['utd-ds'],
    ),
  ],
  algorithm: [
    {
      id: 'steroid',
      title: text(
        'За першої ж підозри введіть дексаметазон',
        'Give dexamethasone at the first suspicion',
      ),
      timing: text('негайно', 'at once'),
      actions: [
        point(
          'Досить однієї ознаки, яку нема чим пояснити. Введіть дексаметазон 10 мг внутрішньовенно й повторюйте кожні 12 годин. UpToDate допускає таку саму дозу всередину.',
          'One sign with no other explanation is enough. Give dexamethasone 10 mg intravenously and repeat it every 12 hours. UpToDate also allows the same dose by mouth.',
          ['utd-ds', 'eln-apl'],
          'UpToDate 1B, ELN IIa–B',
        ),
        point(
          'Не відкладайте першу дозу до знімка легень, посівів чи консультації. Без лікування стан може погіршитися дуже швидко, а короткий курс дексаметазону рідко дає тяжкі ускладнення.',
          'Do not put the first dose off until imaging, cultures or a consultation. Without treatment the patient can get worse very fast, while a short course of dexamethasone rarely causes severe harm.',
          ['utd-ds'],
        ),
        point(
          'Повідомте гематолога. Хворого, який лікується вдома, госпіталізуйте, якщо є ознаки ураження легень або нирок.',
          'Tell the haematologist. A patient treated at home should be admitted if the lungs or kidneys are affected.',
          ['fda-ena'],
        ),
      ],
    },
    {
      id: 'support',
      title: text(
        'Підтримайте дихання й кровообіг і водночас шукайте іншу причину',
        'Support breathing and circulation, and look for another cause meanwhile',
      ),
      timing: text('одночасно з дексаметазоном', 'together with dexamethasone'),
      actions: [
        point(
          'Дайте кисень, якщо насичення знижене. Постійно стежте за тиском, пульсом, диханням і діурезом.',
          'Give oxygen if the saturation is low. Watch blood pressure, pulse, breathing and urine output continuously.',
          ['utd-ds', 'fda-ivo'],
        ),
        point(
          'При гарячці, нейтропенії або наростанні затемнень у легенях одразу почніть антибіотики широкого спектра. Відрізнити синдром від пневмонії чи сепсису за першими аналізами й знімком неможливо, до того ж вони можуть бути одночасно.',
          'With fever, neutropenia or growing lung shadowing start broad-spectrum antibiotics at once. The first tests and imaging cannot tell the syndrome from pneumonia or sepsis, and they can occur together.',
          ['utd-ds'],
        ),
        point(
          'Перевірте, чи немає іншого пояснення: перевантаження рідиною після переливань, серцевої недостатності, тромбоемболії легеневої артерії, легеневої кровотечі, алергії на ліки. Тромбоемболію підозрюйте, коли кисню бракує більше, ніж можна пояснити знімком, або коли набрякла одна нога.',
          'Check for another explanation: fluid overload after transfusions, heart failure, pulmonary embolism, pulmonary haemorrhage, drug allergy. Suspect embolism when oxygenation is worse than the imaging explains, or when one leg is swollen.',
          ['utd-ds'],
        ),
        point(
          'Якщо лейкоцити дуже високі, причиною задишки може бути лейкостаз. Знижувати їх треба одночасно з уведенням дексаметазону.',
          'If the white cell count is very high, the breathlessness may come from leukostasis. The count has to be lowered while dexamethasone is being given.',
          ['issa', 'utd-compl'],
        ),
      ],
      branches: [
        {
          condition: text(
            'Маса тіла зросла або є задишка, а тиск нормальний',
            'Weight gain or breathlessness with a normal blood pressure',
          ),
          actions: [
            point(
              'Обережно дайте сечогінний засіб, наприклад фуросемід, зважаючи на тиск і функцію нирок. При тяжкому синдромі сечогінних потребували майже 9 хворих із 10, при помірному — двоє з трьох. Часом вони швидко полегшують стан.',
              'Give a diuretic such as furosemide with caution, guided by blood pressure and kidney function. Almost 9 patients in 10 with the severe syndrome needed diuretics, and two in three with the moderate one. Sometimes they bring quick relief.',
              ['utd-ds', 'montesinos', 'oxford'],
            ),
          ],
          next: 'causing-drug',
        },
        {
          condition: text(
            'Тиск низький або нирки погано працюють через низький тиск',
            'Low blood pressure, or kidneys failing because of it',
          ),
          actions: [
            point(
              'Сечогінних не давайте. Вводьте рідину внутрішньовенно, а за потреби — вазопресори. Рідина при цьому синдромі виходить із судин у тканини, тому в самих судинах її може бракувати навіть при набряках.',
              'Do not give diuretics. Give intravenous fluids and, if needed, vasopressors. In this syndrome fluid leaks out of the vessels, so the circulation can be short of it even when there is oedema.',
              ['utd-ds'],
            ),
            point(
              'Якщо тиск одразу не піднявся після введення рідини, шукайте іншу причину, насамперед сепсис, і кличте реаніматолога.',
              'If the pressure does not respond to fluids straight away, look for another cause, sepsis first of all, and call intensive care.',
              ['utd-ds'],
            ),
          ],
          next: 'causing-drug',
        },
      ],
    },
    {
      id: 'causing-drug',
      title: text(
        'Вирішіть, чи переривати препарат, який спричинив синдром',
        'Decide whether to interrupt the drug that caused the syndrome',
      ),
      timing: text('того самого дня, разом із гематологом', 'the same day, with the haematologist'),
      actions: [
        point(
          'Більшості хворих UpToDate радить продовжувати лікування лейкемії на тлі дексаметазону. Тимчасово його переривають при тяжкому перебігу: потрібна вентиляція легень, потрібні вазопресори або гостро відмовляють нирки. Проте для олутасиденібу й зифтоменібу інструкції вимагають перерви вже за підозри.',
          'For most patients UpToDate suggests continuing the leukaemia treatment under dexamethasone. It is interrupted for a while when the course is severe: ventilation or vasopressors are needed, or the kidneys fail acutely. For olutasidenib and ziftomenib, however, the labels require a pause as soon as the syndrome is suspected.',
          ['utd-ds', 'fda-olu', 'fda-zif'],
          'UpToDate 2C',
        ),
      ],
      branches: [
        {
          condition: text('Третиноїн, триоксид миш’яку', 'Tretinoin, arsenic trioxide'),
          actions: [
            point(
              'Припиніть тимчасово лише при тяжкому синдромі або якщо за 24–48 годин на дексаметазоні не полегшало. Коли синдром минув, відновіть і продовжуйте до повної ремісії.',
              'Interrupt only when the syndrome is severe, or when 24–48 hours of dexamethasone have not helped. Once the syndrome has resolved, restart and continue until complete remission.',
              ['eln-apl', 'utd-ds'],
              'ELN IIa–B, UpToDate 2C',
            ),
            point(
              'Дозу після перерви узгодьте з гематологом. Американська та європейська інструкції до триоксиду миш’яку радять почати з половини дози, а через тиждень без симптомів повернутися до повної. Оксфордський протокол радить половину дози третиноїну перші 4 дні.',
              'Agree the dose after the pause with the haematologist. The US and EU arsenic trioxide labels advise restarting at half the dose and going back to the full dose after a week without symptoms. The Oxford protocol advises half the tretinoin dose for the first 4 days.',
              ['fda-ato', 'ema-ato', 'oxford'],
            ),
          ],
          next: 'count',
        },
        {
          condition: text(
            'Івосиденіб, енасиденіб, гілтеритиніб',
            'Ivosidenib, enasidenib, gilteritinib',
          ),
          actions: [
            point(
              'Перервіть, якщо тяжкі симптоми тримаються понад 48 годин від початку дексаметазону. Для енасиденібу йдеться про потребу в інтубації чи вентиляції легень або про порушення функції нирок.',
              'Interrupt if severe symptoms last more than 48 hours after dexamethasone was started. For enasidenib this means the need for intubation or ventilation, or kidney dysfunction.',
              ['fda-ivo', 'fda-ena', 'fda-gil'],
            ),
            point(
              'Швидкого ефекту від перерви не чекайте: ці препарати виводяться з організму багато днів. Рятує саме дексаметазон.',
              'Do not expect a quick effect from the pause: these drugs take many days to leave the body. It is dexamethasone that works.',
              ['utd-ds', 'issa'],
            ),
            point(
              'Відновіть, коли симптоми стануть помірними або легкими (ступінь 2 або нижчий).',
              'Resume when the symptoms are down to moderate or mild (grade 2 or lower).',
              ['fda-ivo', 'fda-ena', 'fda-gil'],
            ),
          ],
          next: 'count',
        },
        {
          condition: text('Ревуменіб', 'Revumenib'),
          actions: [
            point(
              'Перервіть, якщо тяжкі симптоми тримаються понад 48 годин від початку дексаметазону. Якщо є загроза життю, наприклад потрібна вентиляція легень, перервіть одразу. Препарат виводиться швидко, за години, тому перерва тут справді допомагає.',
              'Interrupt if severe symptoms last more than 48 hours after dexamethasone was started. If life is threatened, for example ventilation is needed, interrupt at once. The drug leaves the body within hours, so a pause does help here.',
              ['fda-rev', 'utd-ds'],
            ),
            point(
              'Відновіть у тій самій дозі, коли симптоми стануть легкими (ступінь 1 або нижчий).',
              'Resume at the same dose when the symptoms are mild (grade 1 or lower).',
              ['fda-rev'],
            ),
          ],
          next: 'count',
        },
        {
          condition: text('Олутасиденіб, зифтоменіб', 'Olutasidenib, ziftomenib'),
          actions: [
            point(
              'За інструкцією перервіть одразу, щойно виникла підозра, навіть якщо перебіг не тяжкий.',
              'By the label, interrupt as soon as the syndrome is suspected, even when it is not severe.',
              ['fda-olu', 'fda-zif'],
            ),
            point(
              'Зифтоменіб відновіть у тій самій дозі, коли симптоми стануть помірними або легкими (ступінь 2 або нижчий).',
              'Resume ziftomenib at the same dose when the symptoms are down to moderate or mild (grade 2 or lower).',
              ['fda-zif'],
            ),
            point(
              'Олутасиденіб відновіть по 150 мг двічі на добу, коли синдром минув. Якщо він повторився, після одужання дайте 150 мг один раз на добу щонайменше 7 днів, а потім можна повернутися до двох разів.',
              'Resume olutasidenib at 150 mg twice a day once the syndrome has resolved. If it recurs, restart after recovery at 150 mg once a day for at least 7 days; then twice a day is possible again.',
              ['fda-olu'],
            ),
          ],
          next: 'count',
        },
        {
          condition: text('Квізартиніб', 'Quizartinib'),
          actions: [
            point(
              'Інструкції не кажуть, коли його переривати через цей синдром. За UpToDate, при тяжкому перебігу перерву можна розглянути, але швидко вона не допоможе, бо препарат виводиться повільно.',
              'The labels do not say when to interrupt it for this syndrome. By UpToDate a pause can be considered in a severe course, but it will not help quickly, because the drug is cleared slowly.',
              ['utd-ds', 'fda-qui', 'ema-qui'],
            ),
          ],
          next: 'count',
        },
      ],
    },
    {
      id: 'count',
      title: text(
        'Якщо лейкоцити високі або швидко зростають, знижуйте їх',
        'If the white cell count is high or climbing, bring it down',
      ),
      timing: text('того самого дня', 'the same day'),
      actions: [
        point(
          'Одного дексаметазону тут не досить: він сам може ще підняти лейкоцити. Група авторів із досвідом такого лікування радить знижувати їх, коли вони перевищили 25 × 10⁹/л, а при гострій промієлоцитарній лейкемії — 10 × 10⁹/л.',
          'Dexamethasone alone is not enough here: it can push the count up further. A group of experienced authors advises lowering the count once it is above 25 × 10⁹/L, or above 10 × 10⁹/L in acute promyelocytic leukaemia.',
          ['issa'],
        ),
      ],
      branches: [
        {
          condition: text('Гостра промієлоцитарна лейкемія', 'Acute promyelocytic leukaemia'),
          actions: [
            point(
              'Дайте гідроксикарбамід усередину: 500 мг 4 рази на добу при лейкоцитах 10–50 × 10⁹/л, 1 г 4 рази на добу при лейкоцитах понад 50 × 10⁹/л. ELN називає 2 г на добу без поділу за рівнем лейкоцитів. При надзвичайно високих лейкоцитах гематолог може призначити ідарубіцин 12 мг/м² або гемтузумаб озогаміцин 6–9 мг/м².',
              'Give hydroxycarbamide by mouth: 500 mg 4 times a day for a count of 10–50 × 10⁹/L, 1 g 4 times a day above 50 × 10⁹/L. ELN names 2 g a day whatever the count. For an extreme count the haematologist may prescribe idarubicin 12 mg/m² or gemtuzumab ozogamicin 6–9 mg/m².',
              ['ema-ato', 'eviq', 'eln-apl'],
              'ELN IV–C',
            ),
            point(
              'Не робіть лейкаферез, тобто апаратне видалення лейкоцитів із крові: він може посилити кровоточивість.',
              'Do not use leukapheresis (removing white cells from the blood by machine): it can make the bleeding tendency worse.',
              ['utd-apl'],
            ),
          ],
          next: 'response',
        },
        {
          condition: text('Гостра мієлоїдна лейкемія', 'Acute myeloid leukaemia'),
          actions: [
            point(
              'Дайте гідроксикарбамід. Інструкції до інгібіторів IDH і меніну дози не наводять, а ELN 2022 називає до 50–60 мг/кг на добу для зниження лейкоцитів загалом. Зменшуйте дозу лише тоді, коли лейкоцити знизилися.',
              'Give hydroxycarbamide. The labels of the IDH and menin inhibitors state no dose; ELN 2022 gives up to 50–60 mg/kg a day for lowering the count in general. Taper it only when the count has come down.',
              ['eln-aml', 'fda-ivo', 'fda-olu', 'fda-rev', 'fda-zif'],
            ),
            point(
              'Лейкаферез додають, якщо є клінічна потреба, наприклад симптоми лейкостазу.',
              'Leukapheresis is added when clinically needed, for example for symptoms of leukostasis.',
              ['fda-ivo', 'fda-rev', 'fda-zif'],
            ),
            point(
              'Якщо гідроксикарбамід не допомагає, перервіть івосиденіб або енасиденіб, доки лейкоцити не знизяться. Зифтоменіб переривають, якщо вони не під контролем за 48 годин.',
              'If hydroxycarbamide does not work, interrupt ivosidenib or enasidenib until the count is down. Ziftomenib is interrupted if the count is not controlled within 48 hours.',
              ['fda-ivo', 'fda-ena', 'fda-zif'],
            ),
          ],
          next: 'response',
        },
        {
          condition: text('Лейкоцити не зростають', 'The count is not rising'),
          actions: [],
          next: 'response',
        },
      ],
    },
    {
      id: 'response',
      title: text('Через добу оцініть, чи полегшало', 'After a day, judge whether it has helped'),
      timing: text('через 24 години', 'at 24 hours'),
      actions: [],
      branches: [
        {
          condition: text('Істотно полегшало', 'Clearly better'),
          actions: [
            point(
              'Швидке поліпшення на дексаметазоні саме по собі свідчить на користь диференціаційного синдрому. Продовжуйте 10 мг кожні 12 годин.',
              'A quick response to dexamethasone is itself strong evidence for differentiation syndrome. Continue 10 mg every 12 hours.',
              ['utd-ds'],
            ),
          ],
          next: 'taper',
        },
        {
          condition: text('Не полегшало або стало гірше', 'No better, or worse'),
          actions: [
            point(
              'Дексаметазон 10 мг можна вводити частіше, кожні 6 годин.',
              'Dexamethasone 10 mg can be given more often, every 6 hours.',
              ['utd-ds'],
            ),
            point(
              'Ще раз шукайте іншу причину, насамперед інфекцію, серцеву недостатність, тромбоемболію та легеневу кровотечу. Зробіть комп’ютерну томографію легень, якщо її ще не було. Хворому, якого інтубують, може знадобитися бронхоскопія з промиванням бронхів, але без біопсії.',
              'Look for another cause again, first of all infection, heart failure, embolism and pulmonary haemorrhage. Do a chest CT if there has not been one. A patient who is being intubated may need bronchoscopy with lavage, but without a biopsy.',
              ['utd-ds'],
            ),
            point(
              'Якщо за 24–48 годин на частіших введеннях не полегшало, припиніть тимчасово третиноїн і триоксид миш’яку, а дексаметазон продовжуйте в повній дозі. Інгібітори IDH за алгоритмом UpToDate переривати не обов’язково: вони виводяться повільно. Покличте реаніматолога.',
              'If there is no improvement within 24–48 hours on the more frequent doses, stop tretinoin and arsenic trioxide for the time being and continue full-dose dexamethasone. By the UpToDate algorithm interrupting IDH inhibitors is optional, because they are cleared slowly. Call intensive care.',
              ['utd-ds'],
            ),
          ],
          next: 'causing-drug',
        },
      ],
    },
    {
      id: 'taper',
      title: text(
        'Скасовуйте дексаметазон поступово й лише після зникнення симптомів',
        'Taper dexamethasone, and only after the symptoms are gone',
      ),
      timing: text('не раніше ніж через 3 дні', 'not before 3 days'),
      actions: [
        point(
          'Повну дозу дають щонайменше 3 дні й доти, доки не минуть гарячка, задишка та нестача кисню. Далі дозу зменшують, наприклад удвічі кожні 2–3 дні. Якщо препарат, який спричинив синдром, довелося перервати, зменшувати дозу починають, коли поліпшення тримається щонайменше 72 години.',
          'The full dose is given for at least 3 days and until fever, breathlessness and hypoxaemia have gone. Then it is reduced, for example by half every 2–3 days. If the causing drug had to be interrupted, the taper starts once the improvement has lasted at least 72 hours.',
          ['utd-ds'],
        ),
        point(
          'Під час зменшення дози й після скасування щодня питайте про задишку й гарячку та зважуйте хворого, бо синдром може повернутися. Тоді знову дайте дексаметазон 10 мг внутрішньовенно кожні 6–12 годин до повного зникнення симптомів і ще раз перевірте інші причини.',
          'While the dose is falling and after it is stopped, ask about breathlessness and fever and weigh the patient daily, because the syndrome can return. If it does, give dexamethasone 10 mg intravenously every 6–12 hours again until the symptoms have fully resolved, and check for other causes once more.',
          ['utd-ds'],
        ),
      ],
    },
  ],
  drugs: [
    {
      name: text('Дексаметазон', 'Dexamethasone'),
      dose: text(
        '10 мг внутрішньовенно кожні 12 годин, щонайменше 3 дні й до зникнення симптомів. Якщо за 24 години істотно не полегшало, можна кожні 6 годин.',
        '10 mg intravenously every 12 hours, for at least 3 days and until the symptoms resolve. If there is no substantial improvement in 24 hours, every 6 hours is possible.',
      ),
      note: text(
        '10 мг — це 2,5 мл розчину 4 мг/мл. Перевіряйте глюкозу крові й тиск. Можливі також безсоння, зміни настрою, виразка шлунка та інфекції. Протипоказань, через які варто було б зволікати з першою дозою, джерела не називають.',
        '10 mg is 2.5 mL of the 4 mg/mL solution. Check blood glucose and blood pressure. Insomnia, mood changes, peptic ulcer and infections are also possible. The sources name no contraindication that would justify delaying the first dose.',
      ),
      sources: ['utd-ds', 'eln-apl', 'montesinos-2011', 'register'],
      drugId: 'dexamethasone',
    },
    {
      name: text('Фуросемід', 'Furosemide'),
      dose: null,
      note: text(
        'Дають при збільшенні маси тіла, набряках або задишці, якщо дозволяють тиск і нирки. Дозу підбирають за діурезом і масою тіла. Стежте за калієм і магнієм: їх нестача небезпечна на триоксиді миш’яку, івосиденібі, гілтеритинібі, квізартинібі та інгібіторах меніну, бо ці препарати подовжують інтервал QT.',
        'Given for weight gain, oedema or breathlessness when blood pressure and kidneys allow. The dose is adjusted to urine output and weight. Watch potassium and magnesium: a deficit is dangerous on arsenic trioxide, ivosidenib, gilteritinib, quizartinib and the menin inhibitors, because these drugs prolong the QT interval.',
      ),
      sources: ['utd-ds', 'oxford', 'eln-aml', 'fda-ato', 'fda-rev', 'fda-zif', 'fda-qui'],
      drugId: 'furosemide',
    },
    {
      name: text('Гідроксикарбамід', 'Hydroxycarbamide'),
      dose: text(
        'Гостра промієлоцитарна лейкемія, всередину: 500 мг 4 рази на добу при лейкоцитах 10–50 × 10⁹/л, 1 г 4 рази на добу при лейкоцитах понад 50 × 10⁹/л. Гостра мієлоїдна лейкемія: до 50–60 мг/кг на добу всередину.',
        'Acute promyelocytic leukaemia, by mouth: 500 mg 4 times a day for a count of 10–50 × 10⁹/L, 1 g 4 times a day above 50 × 10⁹/L. Acute myeloid leukaemia: up to 50–60 mg/kg a day by mouth.',
      ),
      note: text(
        'При гострій промієлоцитарній лейкемії дозу зменшують, коли лейкоцити опустилися до 10 × 10⁹/л або нижче. Доза для гострої мієлоїдної лейкемії взята з ELN 2022 і стосується високих лейкоцитів загалом, а не саме диференціаційного синдрому. Препарат діє не одразу.',
        'In acute promyelocytic leukaemia the dose is reduced once the count is 10 × 10⁹/L or lower. The dose for acute myeloid leukaemia comes from ELN 2022 and is for a high count in general, not specifically for differentiation syndrome. The drug does not act at once.',
      ),
      sources: ['ema-ato', 'eviq', 'eln-apl', 'eln-aml'],
      drugId: 'hydroxycarbamide',
    },
    {
      name: text(
        'Ідарубіцин при гострій промієлоцитарній лейкемії',
        'Idarubicin in acute promyelocytic leukaemia',
      ),
      dose: text('12 мг/м² внутрішньовенно, 1–2 введення.', '12 mg/m² intravenously, 1–2 doses.'),
      note: text(
        'Призначає гематолог при надзвичайно високих лейкоцитах. Якщо хворий уже лікується за схемою AIDA, ідарубіцин у ній є: додаткову дозу поза схемою не вводьте без рішення гематолога.',
        'Prescribed by the haematologist for an extreme count. If the patient is already on the AIDA regimen, it contains idarubicin: give no extra dose outside the regimen without the haematologist’s decision.',
      ),
      sources: ['eln-apl', 'oxford'],
      drugId: 'idarubicin',
    },
    {
      name: text(
        'Гемтузумаб озогаміцин при гострій промієлоцитарній лейкемії',
        'Gemtuzumab ozogamicin in acute promyelocytic leukaemia',
      ),
      dose: text('6–9 мг/м² внутрішньовенно, 1–2 введення.', '6–9 mg/m² intravenously, 1–2 doses.'),
      note: text(
        'Альтернатива ідарубіцину. За ELN, таке застосування не передбачене інструкцією.',
        'An alternative to idarubicin. ELN notes that this use is off label.',
      ),
      sources: ['eln-apl'],
      drugId: 'gemtuzumab-ozogamicin',
    },
    {
      name: text('Преднізолон для профілактики', 'Prednisolone for prophylaxis'),
      dose: text(
        '0,5 мг/кг на добу всередину з першого дня третиноїну з триоксидом миш’яку.',
        '0.5 mg/kg a day by mouth from day 1 of tretinoin with arsenic trioxide.',
      ),
      note: text(
        'Це не лікування: якщо синдром розвинувся, преднізолон замінюють на дексаметазон 10 мг кожні 12 годин. Скільки тривати профілактиці, джерела кажуть по-різному, див. «Розбіжності й доступність». Американські джерела називають преднізон, його доза така сама.',
        'This is not treatment: if the syndrome develops, prednisolone is replaced with dexamethasone 10 mg every 12 hours. The sources differ on how long prophylaxis lasts, see “Discrepancies and availability”. The US sources name prednisone, the dose of which is the same.',
      ),
      sources: ['nccn', 'fda-ato', 'eviq'],
      drugId: 'prednisolone',
      regimenId: 'atra-ato-induction',
    },
  ],
  escalate: [
    point(
      'Реаніматолога кличте, якщо насичення крові киснем падає попри кисень, наростає задишка або хворий виснажується. При тяжкому синдромі вентиляції легень потребував приблизно кожен четвертий, при помірному — 8 %.',
      'Call intensive care if the saturation falls despite oxygen, breathlessness grows or the patient is tiring. About one patient in four with the severe syndrome needed mechanical ventilation, and 8% with the moderate one.',
      ['utd-ds', 'montesinos'],
    ),
    point(
      'Реаніматолога кличте і тоді, коли тиск не піднімається після введення рідини.',
      'Call intensive care also when the blood pressure does not respond to fluids.',
      ['utd-ds'],
    ),
    point(
      'Нефролога кличте, якщо креатинін зростає, діурез падає або рідину не вдається вивести сечогінними. Нирковозамісна терапія, хоча б короткочасна, була потрібна приблизно 12 % хворих із тяжким синдромом і 1 % із помірним.',
      'Call a nephrologist if creatinine rises, urine output falls or diuretics fail to remove the fluid. About 12% of patients with the severe syndrome and 1% with the moderate one needed renal replacement therapy, at least for a short time.',
      ['utd-ds', 'montesinos'],
    ),
    point(
      'Кардіолога кличте при рідині в перикарді з низьким тиском, аритмії або ознаках серцевої недостатності.',
      'Call a cardiologist for pericardial fluid with low blood pressure, arrhythmia or signs of heart failure.',
      ['utd-ds'],
    ),
    point(
      'Головний біль або погіршення зору на третиноїні чи триоксиді миш’яку — привід терміново оглянути очне дно. Це може бути підвищення внутрішньочерепного тиску, інше ускладнення цих препаратів. Зробіть і томографію голови.',
      'Headache or failing vision on tretinoin or arsenic trioxide calls for an urgent look at the optic discs. It may be raised intracranial pressure, another complication of these drugs. Image the head as well.',
      ['utd-ds', 'utd-apl'],
    ),
  ],
  avoid: [
    point(
      'Не чекайте, доки набереться кілька критеріїв або з’являться зміни на знімку. Смертність знизилася приблизно до 1 % саме тоді, коли дексаметазон почали давати одразу.',
      'Do not wait for several criteria or for changes on imaging. Mortality fell to about 1% precisely when dexamethasone began to be given at once.',
      ['utd-ds'],
    ),
    point(
      'Не припиняйте препарат, який лікує лейкемію, назавжди через цей синдром. Після одужання його здебільшого відновлюють.',
      'Do not stop the drug that treats the leukaemia for good because of this syndrome. After recovery it is usually restarted.',
      ['utd-ds', 'issa'],
    ),
    point(
      'Не розраховуйте на саму лише перерву в прийомі препарату: без дексаметазону вона не лікує.',
      'Do not rely on pausing the drug alone: without dexamethasone it is not a treatment.',
      ['utd-ds', 'issa'],
    ),
    point(
      'Не скасовуйте дексаметазон різко або завчасно: симптоми можуть повернутися.',
      'Do not stop dexamethasone abruptly or too early: the symptoms can come back.',
      ['fda-ivo', 'fda-gil', 'utd-ds'],
    ),
    point(
      'Не робіть без крайньої потреби плевральну пункцію, біопсію легень чи нирки. Згортання порушене, і ризик кровотечі високий.',
      'Avoid pleural puncture and lung or kidney biopsy unless essential. Coagulation is impaired and the risk of bleeding is high.',
      ['utd-ds'],
    ),
    point(
      'Не приймайте зростання лейкоцитів на третиноїні, інгібіторах IDH чи меніну одразу за прогресування лейкемії. Клітини, що дозрівають, теж піднімають лейкоцити, іноді переважно за рахунок моноцитів.',
      'Do not take a rising count on tretinoin, IDH or menin inhibitors for leukaemia progression straight away. Maturing cells raise the count too, sometimes mostly with monocytes.',
      ['issa', 'eln-apl'],
    ),
  ],
  monitoring: [
    point(
      'Щодня зважуйте хворого й рахуйте баланс рідини. За тиском, диханням, температурою й насиченням крові киснем стежте, доки не минуть симптоми.',
      'Weigh the patient and count the fluid balance daily. Keep monitoring blood pressure, breathing, temperature and oxygen saturation until the symptoms are gone.',
      ['utd-ds', 'fda-ivo'],
    ),
    point(
      'Щодня перевіряйте загальний аналіз крові, креатинін, електроліти й глюкозу. При гострій промієлоцитарній лейкемії щодня контролюйте й згортання.',
      'Check the full blood count, creatinine, electrolytes and glucose daily. In acute promyelocytic leukaemia check the coagulation daily too.',
      ['utd-apl'],
    ),
    point(
      'При гострій промієлоцитарній лейкемії й далі виправляйте згортання за тими самими цілями. Якщо хворий перевантажений рідиною, замість плазми краще дати кріопреципітат або концентрат фібриногену: їхній об’єм менший.',
      'In acute promyelocytic leukaemia keep correcting the coagulation to the same targets. If the patient is overloaded with fluid, cryoprecipitate or fibrinogen concentrate is better than plasma: the volume is smaller.',
      ['utd-ds'],
    ),
    point(
      'Після виписки на івосиденібі чи гілтеритинібі перевіряйте аналізи крові щонайменше раз на тиждень у перший місяць і раз на 2 тижні в другий, на олутасиденібі — щотижня перші 2 місяці. На енасиденібі — щонайменше раз на 2 тижні перші 3 місяці.',
      'After discharge on ivosidenib or gilteritinib check the blood tests at least weekly in the first month and every 2 weeks in the second; on olutasidenib weekly for the first 2 months; on enasidenib at least every 2 weeks for the first 3 months.',
      ['fda-ivo', 'fda-gil', 'fda-olu', 'fda-ena'],
    ),
  ],
  prevention: [
    point(
      'Інгібітори IDH, FLT3 і меніну: глюкокортикоїд для профілактики не дають. Синдром може виникнути й через місяці, а тривалий прийом підвищував би ризик інфекцій.',
      'IDH, FLT3 and menin inhibitors: no glucocorticoid prophylaxis. The syndrome can appear months later, and prolonged use would raise the risk of infection.',
      ['utd-ds', 'issa'],
      'UpToDate 2C',
    ),
    point(
      'Перед початком ревуменібу або зифтоменібу знизьте лейкоцити до рівня, нижчого за 25 × 10⁹/л. Високі лейкоцити варто знизити й перед іншими препаратами цих груп.',
      'Before starting revumenib or ziftomenib bring the count below 25 × 10⁹/L. A high count should also be lowered before the other drugs of these groups.',
      ['fda-rev', 'fda-zif', 'issa'],
    ),
    point(
      'Гостра промієлоцитарна лейкемія: чи давати глюкокортикоїд профілактично, вирішує гематолог, бо джерела розходяться. Найчастіше його дають при лейкоцитах понад 5–10 × 10⁹/л, при їх зростанні на лікуванні та в схемах третиноїну з триоксидом миш’яку.',
      'Acute promyelocytic leukaemia: the haematologist decides on glucocorticoid prophylaxis, because the sources disagree. It is given most often when the count is above 5–10 × 10⁹/L, when it rises on treatment, and in regimens of tretinoin with arsenic trioxide.',
      ['eln-apl', 'nccn', 'utd-ds'],
      'ELN IV–C',
    ),
    point(
      'Поясніть хворому, який приймає ці ліки вдома: при задишці, гарячці, набряках або швидкому збільшенні маси тіла треба телефонувати лікарю того самого дня, не чекаючи планового візиту.',
      'Explain to a patient who takes these drugs at home: with breathlessness, fever, swelling or fast weight gain they should call the doctor the same day and not wait for the planned visit.',
      ['ema-ivo'],
    ),
  ],
  remarks: [
    point(
      'Скільки ознак потрібно для діагнозу. Montesinos: 2–3 ознаки — помірний синдром, 4 і більше — тяжкий. UpToDate: 1–2 ознаки — невизначений випадок, 3 — помірний, 4 і більше — тяжкий. Issa та співавтори при гострій мієлоїдній лейкемії вважають достатньою й одну ознаку. На перший крок це не впливає: усі ці джерела дають дексаметазон за першої ж ознаки.',
      'How many signs make the diagnosis. Montesinos: 2–3 signs are moderate, 4 or more severe. UpToDate: 1–2 signs are indeterminate, 3 moderate, 4 or more severe. Issa and co-authors accept a single sign in acute myeloid leukaemia. The first step does not change: all of them give dexamethasone at the first sign.',
      ['montesinos', 'utd-ds', 'issa'],
    ),
    point(
      'Профілактика при гострій промієлоцитарній лейкемії. UpToDate радить не давати глюкокортикоїд усім підряд (2C). ELN допускає його (IV–C). NCCN радить при лейкоцитах понад 10 × 10⁹/л і всім на третиноїні з триоксидом миш’яку: преднізон 0,5 мг/кг з першого дня або дексаметазон 10 мг кожні 12 годин. За даними іспанських досліджень, профілактика зменшує частоту синдрому, але не смертність від нього.',
      'Prophylaxis in acute promyelocytic leukaemia. UpToDate suggests not giving a glucocorticoid routinely (2C). ELN allows it (IV–C). NCCN advises it when the count is above 10 × 10⁹/L and for everyone on tretinoin with arsenic trioxide: prednisone 0.5 mg/kg from day 1, or dexamethasone 10 mg every 12 hours. In the Spanish trials prophylaxis lowered the frequency of the syndrome but not the mortality from it.',
      ['utd-ds', 'eln-apl', 'nccn', 'montesinos-2011'],
    ),
    point(
      'Скільки тривати профілактиці. NCCN: оптимальний термін невідомий. Американська та європейська інструкції до триоксиду миш’яку: до кінця індукції. Протокол eviQ, за яким складено схему третиноїну з триоксидом миш’яку в калькуляторі: щонайменше 21 день і доти, доки лейкоцити не досягнуть піку й не почнуть знижуватися. У схемі AIDA в калькуляторі профілактики немає, тож про неї треба подумати окремо, якщо лейкоцити високі.',
      'How long prophylaxis lasts. NCCN: the optimal duration is unknown. The US and EU arsenic trioxide labels: to the end of induction. The eviQ protocol, which the calculator’s tretinoin with arsenic trioxide regimen follows: at least 21 days and until the count has peaked and started to fall. The AIDA regimen in the calculator has no prophylaxis, so it needs separate thought when the count is high.',
      ['nccn', 'fda-ato', 'ema-ato', 'eviq', 'eln-apl'],
    ),
    point(
      'Чи додавати хіміотерапію при синдромі на триоксиді миш’яку. Європейська інструкція радить не поєднувати її з глюкокортикоїдом, бо такого досвіду немає. ELN при надзвичайно високих лейкоцитах допускає ідарубіцин або гемтузумаб озогаміцин, NCCN — у складних випадках.',
      'Whether to add chemotherapy when the syndrome develops on arsenic trioxide. The EU label advises against combining it with a glucocorticoid, as there is no experience of doing so. ELN allows idarubicin or gemtuzumab ozogamicin for an extreme count, NCCN in difficult cases.',
      ['ema-ato', 'eln-apl', 'nccn'],
    ),
    point(
      'Коли переривати третиноїн і триоксид миш’яку. ELN та UpToDate: лише при тяжкому перебігу. Американська та європейська інструкції до триоксиду миш’яку: переривати його вже за підозри. Американська додає: третиноїн — якщо симптоми тяжкі. Інструкція до третиноїну: розглянути перерву при помірному й тяжкому синдромі. Оксфордський протокол AIDA: переривати третиноїн уже за підозри. NCCN: розглянути перерву в прийомі третиноїну, доки не мине нестача кисню.',
      'When to interrupt tretinoin and arsenic trioxide. ELN and UpToDate: only when severe. The US and EU arsenic trioxide labels: pause it as soon as the syndrome is suspected. The US label adds: and tretinoin if the symptoms are severe. The tretinoin label: consider a pause in moderate and severe syndrome. The Oxford AIDA protocol: pause tretinoin on suspicion. NCCN: consider a pause in tretinoin until the hypoxia resolves.',
      ['eln-apl', 'utd-ds', 'fda-ato', 'ema-ato', 'fda-atra', 'oxford', 'nccn'],
    ),
    point(
      'Олутасиденіб. UpToDate зараховує його до препаратів, які переривати майже немає сенсу через повільне виведення. Американська інструкція вимагає перерви вже за підозри. У алгоритмі наведено вимогу інструкції.',
      'Olutasidenib. UpToDate counts it among the drugs that there is little point in interrupting because they are cleared slowly. The US label requires a pause on suspicion. The algorithm follows the label.',
      ['utd-ds', 'fda-olu'],
    ),
    point(
      'Як довго давати дексаметазон. UpToDate та інструкції: щонайменше 3 дні й до зникнення симптомів, далі поступово знижувати. NCCN при гострій промієлоцитарній лейкемії: 3–5 днів, далі знижувати протягом 2 тижнів. ELN: можна припинити, коли синдром минув.',
      'How long to give dexamethasone. UpToDate and the labels: at least 3 days and until the symptoms resolve, then taper. NCCN in acute promyelocytic leukaemia: 3–5 days, then taper over 2 weeks. ELN: it can be stopped once the syndrome has resolved.',
      ['utd-ds', 'nccn', 'eln-apl', 'fda-gil'],
    ),
    point(
      'Від якого рівня знижувати лейкоцити при гострій мієлоїдній лейкемії. Інструкції дають різні межі. Івосиденіб: понад 25 × 10⁹/л або приріст понад 15 × 10⁹/л. Енасиденіб: понад 30 × 10⁹/л. Зифтоменіб: подвоєння за перші 2 тижні або приріст на 10 × 10⁹/л.',
      'The count at which to treat in acute myeloid leukaemia. The labels set different limits. Ivosidenib: above 25 × 10⁹/L or a rise of more than 15 × 10⁹/L. Enasidenib: above 30 × 10⁹/L. Ziftomenib: doubling within the first 2 weeks or a rise of 10 × 10⁹/L.',
      ['fda-ivo', 'fda-ena', 'fda-zif'],
    ),
    point(
      'Доступність в Україні. У Державному реєстрі є гілтеритиніб, дексаметазон і гідроксикарбамід. Капсул третиноїну, триоксиду миш’яку, івосиденібу, енасиденібу, олутасиденібу, квізартинібу, ревуменібу та зифтоменібу в ньому немає. Триоксиду миш’яку немає і в нашому відділенні (станом на 23.12.2026), тож поради щодо нього стосуються хворих, які отримували його в іншому закладі.',
      'Availability in Ukraine. The State Register lists gilteritinib, dexamethasone and hydroxycarbamide. It has no tretinoin capsules, arsenic trioxide, ivosidenib, enasidenib, olutasidenib, quizartinib, revumenib or ziftomenib. Our department has no arsenic trioxide either (as of 23 December 2026), so the advice on it is for patients treated with it elsewhere.',
      ['register'],
    ),
  ],
  links: [
    {
      label: text(
        'Гостра промієлоцитарна лейкемія та порушення згортання: цілі переливань',
        'Acute promyelocytic leukaemia and its coagulopathy: transfusion targets',
      ),
      to: routes.emergency('apl-coagulopathy'),
    },
    {
      label: text('Гіперлейкоцитоз і лейкостаз', 'Hyperleukocytosis and leukostasis'),
      to: routes.emergency('leukostasis'),
    },
    {
      label: text(
        'Сепсис і септичний шок при нейтропенії: антибіотики, вазопресори',
        'Sepsis and septic shock in the neutropenic patient: antibiotics, vasopressors',
      ),
      to: routes.emergency('neutropenic-sepsis'),
    },
    {
      label: text(
        'Гостра промієлоцитарна лейкемія: схеми лікування',
        'Acute promyelocytic leukaemia: treatment regimens',
      ),
      to: routes.disease('apl'),
    },
    {
      label: text(
        'Гостра мієлоїдна лейкемія: схеми лікування',
        'Acute myeloid leukaemia: treatment regimens',
      ),
      to: routes.disease('aml'),
    },
  ],
  articles: ['moz', 'uptodate', 'nccn', 'other'],
  sources: [
    {
      id: 'utd-ds',
      name: 'UpToDate: Differentiation syndrome associated with treatment of acute leukemia',
      url: 'https://www.uptodate.com/contents/differentiation-syndrome-associated-with-treatment-of-acute-leukemia',
      checkedOn: '2026-12-22',
      updatedOn: '2025-11-19',
    },
    {
      id: 'utd-apl',
      name: 'UpToDate: Initial treatment of acute promyelocytic leukemia in adults',
      url: 'https://www.uptodate.com/contents/initial-treatment-of-acute-promyelocytic-leukemia-in-adults',
      checkedOn: '2026-12-22',
      updatedOn: '2024-11-20',
    },
    {
      id: 'utd-compl',
      name: 'UpToDate: Acute myeloid leukemia: Overview of complications',
      url: 'https://www.uptodate.com/contents/acute-myeloid-leukemia-overview-of-complications',
      checkedOn: '2026-12-22',
      updatedOn: '2026-01-14',
    },
    {
      id: 'eln-apl',
      name: 'ELN 2019: Management of acute promyelocytic leukemia, updated recommendations (Blood 2019;133:1630)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6509567/',
      checkedOn: '2026-12-22',
    },
    {
      id: 'eln-aml',
      name: 'ELN 2022: Diagnosis and management of AML in adults (Blood 2022;140:1345)',
      url: 'https://ddd.uab.cat/record/280875',
      checkedOn: '2026-12-22',
    },
    {
      id: 'nccn',
      name: 'NCCN Acute Myeloid Leukemia 5.2026',
      url: 'https://www.nccn.org/professionals/physician_gls/pdf/aml.pdf',
      checkedOn: '2026-12-22',
      updatedOn: '2026-07-15',
    },
    {
      id: 'montesinos',
      name: 'Montesinos et al. 2009: Differentiation syndrome in acute promyelocytic leukemia (Blood 2009;113:775)',
      url: 'https://repub.eur.nl/pub/19339',
      checkedOn: '2026-12-22',
    },
    {
      id: 'montesinos-2011',
      name: 'Montesinos, Sanz 2011: The differentiation syndrome, experience of the PETHEMA group (Mediterr J Hematol Infect Dis 2011;3:e2011059)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3248336/',
      checkedOn: '2026-12-22',
    },
    {
      id: 'issa',
      name: 'Issa, Stein, DiNardo 2025: How I treat acute myeloid leukemia with differentiation therapy (Blood 2025;145:1251)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11952016/',
      checkedOn: '2026-12-22',
    },
    {
      id: 'oxford',
      name: 'NSSG Oxford Haematology: ML.87 AIDA, version 2.0 (September 2026)',
      url: 'https://nssg.oxford-haematology.org.uk/myeloid/protocols/ML-87-aida-atra-plus-idarubicin.pdf',
      checkedOn: '2026-12-22',
    },
    {
      id: 'eviq',
      name: 'eviQ 1941: Acute promyelocytic leukaemia, standard risk induction, version 4 (archived copy of 5 December 2025)',
      url: 'https://web.archive.org/web/20251205083225/https://www.eviq.org.au/haematology-and-bmt/leukaemias/acute-promyelocytic-leukaemia/1941-standard-risk-chemotherapy-free-induction',
      checkedOn: '2026-12-22',
    },
    {
      id: 'fda-atra',
      name: 'FDA label: Tretinoin capsules (Major Pharmaceuticals)',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=045258e2-5efb-4147-bf74-4c43af04dccc',
      checkedOn: '2026-12-22',
      updatedOn: '2026-05-26',
    },
    {
      id: 'fda-ato',
      name: 'FDA label: Trisenox (arsenic trioxide)',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=101fc347-d0ad-4aee-8b06-9feb187fd741',
      checkedOn: '2026-12-22',
      updatedOn: '2022-06-30',
    },
    {
      id: 'ema-ato',
      name: 'EMA product information: Trisenox (arsenic trioxide)',
      url: 'https://www.ema.europa.eu/en/documents/product-information/trisenox-epar-product-information_en.pdf',
      checkedOn: '2026-12-22',
    },
    {
      id: 'fda-ivo',
      name: 'FDA label: Tibsovo (ivosidenib)',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=65d254c0-67ad-42c4-b972-ad463b755b2d',
      checkedOn: '2026-12-22',
      updatedOn: '2025-12-22',
    },
    {
      id: 'ema-ivo',
      name: 'EMA product information: Tibsovo (ivosidenib)',
      url: 'https://www.ema.europa.eu/en/documents/product-information/tibsovo-epar-product-information_en.pdf',
      checkedOn: '2026-12-22',
    },
    {
      id: 'fda-ena',
      name: 'FDA label: Idhifa (enasidenib)',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a5b4cdf0-3fa8-4c6c-80f6-8d8a00e3a5b6',
      checkedOn: '2026-12-22',
      updatedOn: '2025-01-16',
    },
    {
      id: 'fda-olu',
      name: 'FDA label: Rezlidhia (olutasidenib)',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4a0c7c8b-b95f-455d-9600-b7351e4397fe',
      checkedOn: '2026-12-22',
      updatedOn: '2025-11-05',
    },
    {
      id: 'fda-gil',
      name: 'FDA label: Xospata (gilteritinib)',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b5ff59aa-9c0d-49a8-9053-1f179b482383',
      checkedOn: '2026-12-22',
      updatedOn: '2026-10-01',
    },
    {
      id: 'fda-qui',
      name: 'FDA label: Vanflyta (quizartinib)',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=29cdbcfe-497d-4e78-bb7b-2d4acafe8e86',
      checkedOn: '2026-12-22',
      updatedOn: '2026-04-16',
    },
    {
      id: 'ema-qui',
      name: 'EMA product information: Vanflyta (quizartinib)',
      url: 'https://www.ema.europa.eu/en/documents/product-information/vanflyta-epar-product-information_en.pdf',
      checkedOn: '2026-12-22',
    },
    {
      id: 'fda-rev',
      name: 'FDA label: Revuforj (revumenib)',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6eb3cdbc-0e74-477d-82d6-3bb172d3f63f',
      checkedOn: '2026-12-22',
      updatedOn: '2026-02-04',
    },
    {
      id: 'fda-zif',
      name: 'FDA label: Komzifti (ziftomenib)',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b650f696-3391-4274-8b55-a5f5e9d04769',
      checkedOn: '2026-12-22',
      updatedOn: '2025-12-09',
    },
    {
      id: 'register',
      name: 'Державний реєстр лікарських засобів України, вивантаження data.gov.ua, прочитане 22.12.2026',
      url: 'https://data.gov.ua/dataset/fded13b8-4e2c-4c48-bf14-65d0e3106463',
      checkedOn: '2026-12-22',
    },
  ],
}

export default entry
