import { routes } from '../../../app/routes'
import { text, type Emergency, type Point } from '../types'

const point = (uk: string, en: string, sources: string[], grade?: string): Point => ({
  text: text(uk, en),
  sources,
  ...(grade !== undefined && { grade }),
})

/**
 * Coagulopathy of suspected acute promyelocytic leukaemia first, and what differs when the
 * disseminated intravascular coagulation has another cause. Bleeding from a low platelet count as
 * such, and the care of a brain haemorrhage, are on the thrombocytopenic bleeding page.
 */
const entry: Emergency = {
  id: 'apl-coagulopathy',
  group: 'blood',
  title: text(
    'Гостра промієлоцитарна лейкемія та дисеміноване внутрішньосудинне згортання',
    'Acute promyelocytic leukaemia and disseminated intravascular coagulation',
  ),
  summary: text(
    'При гострій промієлоцитарній лейкемії кров водночас згортається в дрібних судинах і надмірно розчиняє згустки, тому хворий може загинути від крововиливу в мозок або легені ще до підтвердження діагнозу. Проте саму хворобу здебільшого вдається вилікувати. Третиноїн і переливання починають за першої ж підозри, а на результат генетичного аналізу чекають уже під час лікування.',
    'In acute promyelocytic leukaemia the blood clots in the small vessels and dissolves clots excessively at the same time, so the patient can die of a brain or lung haemorrhage before the diagnosis is confirmed. Yet the disease itself can usually be cured. Tretinoin and transfusions start at the first suspicion, and the genetic result is awaited during treatment.',
  ),
  keywords: [
    'ДВЗ',
    'ДВЗ-синдром',
    'дисеміноване внутрішньосудинне згортання',
    'гостра промієлоцитарна лейкемія',
    'ГПЛ',
    'промієлоцити',
    'третиноїн',
    'коагулопатія',
    'гіперфібриноліз',
    'фібриноген',
    'кріопреципітат',
    'D-димер',
    'шкала ISTH',
    'диференціаційний синдром',
    'аспарагіназа',
    'DIC',
    'APL',
    'AML-M3',
    'ATRA',
    'tretinoin',
    'coagulopathy',
    'fibrinogen',
    'cryoprecipitate',
    'ISTH score',
    'asparaginase',
    'PML::RARA',
  ],
  suspect: [
    point(
      'Синці, кровоточивість ясен, носові або рясні менструальні кровотечі у хворого, в якого знижені всі клітини крові. Особливо насторожує, коли кров сочиться з місць уколів і катетерів.',
      'Bruising, bleeding gums, nosebleeds or heavy periods in a patient whose blood counts are all low. Oozing from puncture and catheter sites is a particular warning.',
      ['utd-apl-dx', 'utd-dic'],
    ),
    point(
      'Низькі лейкоцити цієї лейкемії не виключають. При найчастішому, гіпергранулярному варіанті лейкоцитів часто мало, а пухлинних клітин у крові — лічені одиниці. Тому мазок треба переглянути уважно й цілеспрямовано.',
      'A low white cell count does not rule this leukaemia out. In the commonest, hypergranular form the count is often low and leukaemic cells in the blood are very few. So the film has to be searched carefully and on purpose.',
      ['utd-apl-dx'],
    ),
    point(
      'Типовий мазок: великі атипові промієлоцити, у яких густа фіолетова зернистість часто закриває ядро. Ядро складчасте, дволопатеве або схоже на гантель. У клітинах часто видно палички Ауера, інколи цілими пучками.',
      'The typical film: large atypical promyelocytes with dense violet granules that often hide the nucleus. The nucleus is folded, bilobed or dumb-bell shaped. Auer rods are frequent, sometimes in bundles.',
      ['utd-apl-dx'],
    ),
    point(
      'Приблизно в чверті випадків зернистості під мікроскопом не видно, а ядро дволопатеве. Такі клітини легко сплутати з моноцитами. Відрізнити допомагає мієлопероксидаза: у промієлоцитів реакція різко позитивна.',
      'In about a quarter of cases no granules are visible under the microscope and the nucleus is bilobed. Such cells are easily taken for monocytes. Myeloperoxidase helps: in promyelocytes it is strongly positive.',
      ['utd-apl-dx'],
    ),
    point(
      'Тяжке порушення згортання при щойно виявленій гострій лейкемії саме по собі є підставою запідозрити промієлоцитарну: низький фібриноген, високий D-димер, подовжений протромбіновий час.',
      'Severe coagulopathy in a newly found acute leukaemia is in itself a reason to suspect the promyelocytic type: low fibrinogen, high D-dimer, prolonged prothrombin time.',
      ['utd-apl-dx', 'utd-dic'],
    ),
    point(
      'Дисеміноване внутрішньосудинне згортання буває не лише при цій лейкемії. Думайте про нього, якщо хворий із сепсисом, іншою гострою лейкемією, поширеною пухлиною або після переливання несумісної крові починає кровоточити з кількох місць або має незрозумілий тромбоз.',
      'Disseminated intravascular coagulation is not limited to this leukaemia. Think of it when a patient with sepsis, another acute leukaemia, advanced cancer or an incompatible transfusion starts to bleed from several sites or has an unexplained thrombosis.',
      ['utd-dic'],
    ),
  ],
  criteria: [
    point(
      'Діагноз дисемінованого внутрішньосудинного згортання (ДВЗ) ставлять за сукупністю: є хвороба, яка його спричиняє, тромбоцити знижені, фактори згортання витрачені, D-димер високий, а іншого пояснення немає. Жоден аналіз окремо його не підтверджує й не виключає.',
      'Disseminated intravascular coagulation (DIC) is diagnosed from the whole picture: a disease that causes it, low platelets, consumed clotting factors, a high D-dimer, and no other explanation. No single test confirms it or rules it out.',
      ['utd-dic', 'bsh'],
    ),
    point(
      'Шкала Міжнародного товариства з тромбозу та гемостазу (ISTH) у редакції 2025 року. Рахуйте її лише тоді, коли є хвороба, здатна спричинити ДВЗ. Сума 5 балів і більше означає явне ДВЗ.',
      'The score of the International Society on Thrombosis and Haemostasis (ISTH), 2025 version. Use it only when there is a disease that can cause DIC. A total of 5 or more means overt DIC.',
      ['isth-2025', 'bsh'],
    ),
    point(
      'Тромбоцити: менше ніж 50 × 10⁹/л — 2 бали; 50 × 10⁹/л і більше, але менше ніж 100 × 10⁹/л — 1 бал.',
      'Platelets: below 50 × 10⁹/L, 2 points; from 50 to below 100 × 10⁹/L, 1 point.',
      ['isth-2025'],
    ),
    point(
      'D-димер: понад 7 верхніх меж норми вашої лабораторії — 3 бали; понад 3 верхні межі — 2 бали.',
      'D-dimer: more than 7 times the upper limit of your laboratory, 3 points; more than 3 times, 2 points.',
      ['isth-2025'],
    ),
    point(
      'Протромбіновий час: довший за норму на 6 секунд і більше — 2 бали; на 3 секунди й більше, але менше ніж на 6 — 1 бал.',
      'Prothrombin time: prolonged by 6 seconds or more, 2 points; by 3 seconds or more but less than 6, 1 point.',
      ['isth-2025'],
    ),
    point(
      'Фібриноген: менше ніж 1 г/л (100 мг/дл) — 1 бал.',
      'Fibrinogen: below 1 g/L (100 mg/dL), 1 point.',
      ['isth-2025'],
    ),
    point(
      'Приклад: тромбоцити 30 × 10⁹/л (2 бали), D-димер у 10 разів вищий за верхню межу норми (3 бали), протромбіновий час довший на 4 секунди (1 бал), фібриноген 0,8 г/л (1 бал). Разом 7 балів, тобто явне ДВЗ.',
      'Example: platelets 30 × 10⁹/L (2 points), D-dimer 10 times the upper limit (3 points), prothrombin time 4 seconds longer (1 point), fibrinogen 0.8 g/L (1 point). That makes 7 points, overt DIC.',
      ['isth-2025'],
    ),
    point(
      'При лейкемії шкала менш надійна, бо тромбоцити низькі вже через ураження кісткового мозку. Крім того, при гострій мієлоїдній лейкемії високий бал краще передбачав тромбоз, ніж велику кровотечу. Тому низький бал не заспокоює, і лікування не відкладають, доки порахують бали.',
      'In leukaemia the score is less reliable, because the platelets are already low from marrow involvement. In acute myeloid leukaemia, moreover, a high score predicted thrombosis better than major bleeding. So a low score is no reassurance, and treatment does not wait for the arithmetic.',
      ['isth-al'],
    ),
    point(
      'Нормальний фібриноген ДВЗ не виключає: при сепсисі й пухлинах печінка виробляє його більше, і нормальне число може приховувати значні втрати.',
      'A normal fibrinogen does not rule DIC out: in sepsis and cancer the liver makes more of it, and a normal figure can hide heavy consumption.',
      ['utd-dic', 'bsh'],
    ),
    point(
      'Група ризику при гострій промієлоцитарній лейкемії: лейкоцитів понад 10 × 10⁹/л на момент діагнозу — високий ризик. В одному з досліджень саме високі лейкоцити найкраще передбачали кровотечу.',
      'Risk group in acute promyelocytic leukaemia: a white cell count above 10 × 10⁹/L at diagnosis means high risk. In one study a high white cell count was the best predictor of bleeding.',
      ['utd-apl-dx', 'utd-apl', 'isth-al'],
    ),
  ],
  workup: [
    point(
      'Загальний аналіз крові. Мазок перегляньте того ж дня разом із гематологом або лікарем-лаборантом, який знає вигляд промієлоцитів: саме за мазком вирішують, чи починати третиноїн.',
      'Full blood count. Look at the film the same day with a haematologist or a laboratory physician who knows promyelocytes: the film is what decides whether tretinoin starts.',
      ['eln', 'utd-apl-dx'],
    ),
    point(
      'Згортання крові: протромбіновий час, активований частковий тромбопластиновий час, тромбіновий час, фібриноген, D-димер або інші продукти розпаду фібрину.',
      'Coagulation: prothrombin time, activated partial thromboplastin time, thrombin time, fibrinogen, and D-dimer or other fibrin degradation products.',
      ['eln'],
    ),
    point(
      'Група крові та резус-фактор і заявка на тромбоцити, кріопреципітат або концентрат фібриногену й плазму. Кріопреципітат розморожують близько 30 хвилин, тож замовте його заздалегідь.',
      'Blood group and an order for platelets, cryoprecipitate or fibrinogen concentrate, and plasma. Cryoprecipitate takes about 30 minutes to thaw, so order it ahead.',
      ['eln', 'utd-cryo'],
    ),
    point(
      'Терміновий аналіз на злитий ген PML::RARA. Найшвидше результат зазвичай дає флуоресцентна гібридизація (FISH), часто за добу. Одночасно надсилають матеріал на полімеразну ланцюгову реакцію (ПЛР): вона підтверджує діагноз і потрібна для подальшого спостереження.',
      'An urgent test for the PML::RARA fusion gene. Fluorescence in situ hybridisation (FISH) is usually the fastest, often within a day. Send material for the polymerase chain reaction (PCR) at the same time: it confirms the diagnosis and is needed for later follow-up.',
      ['utd-apl-dx', 'eln'],
    ),
    point(
      'Для генетичного аналізу краще брати кістковий мозок. Якщо через порушене згортання пункція небезпечна, за можливості поставте діагноз за периферичною кров’ю.',
      'Marrow is the better sample for the genetic test. If the coagulopathy makes the puncture risky, make the diagnosis from peripheral blood where possible.',
      ['eln', 'nccn'],
    ),
    point(
      'Креатинін, електроліти з магнієм і кальцієм, печінкові проби, сечова кислота, лактатдегідрогеназа. Від функції нирок і печінки залежить доза третиноїну.',
      'Creatinine, electrolytes with magnesium and calcium, liver tests, uric acid, lactate dehydrogenase. The tretinoin dose depends on the kidneys and the liver.',
      ['oxford'],
    ),
    point(
      'Тест на вагітність усім жінкам, які можуть завагітніти: третиноїн спричиняє тяжкі вади розвитку плода.',
      'A pregnancy test for every woman who could be pregnant: tretinoin causes severe fetal malformations.',
      ['label', 'oxford'],
    ),
    point(
      'Запишіть зріст і масу тіла: дозу третиноїну рахують на площу поверхні тіла.',
      'Record height and weight: tretinoin is dosed by body surface area.',
      ['oxford'],
    ),
  ],
  algorithm: [
    {
      id: 'recognise',
      title: text(
        'Запідозрили — ведіть як невідкладний стан',
        'Once suspected, treat it as an emergency',
      ),
      timing: text('негайно', 'at once'),
      actions: [
        point(
          'Госпіталізуйте хворого одразу, навіть якщо він почувається задовільно. У дослідженнях, які охоплювали всіх хворих, а не лише відібраних для випробувань, рано помирали 17–29 %.',
          'Admit the patient at once, even if they feel well enough. In studies that covered all patients, not only those selected for trials, 17–29% died early.',
          ['eln', 'utd-apl'],
          'ELN IV–C',
        ),
        point(
          'Негайно зв’яжіться з гематологом. Лікувати треба там, де є швидка генетична діагностика, компоненти крові, третиноїн, триоксид миш’яку й хіміотерапія.',
          'Contact a haematologist immediately. Treatment belongs where there is rapid genetic testing, blood components, tretinoin, arsenic trioxide and chemotherapy.',
          ['eln'],
          'ELN IV–C',
        ),
      ],
      branches: [
        {
          condition: text(
            'Мазок або клінічна картина схожі на гостру промієлоцитарну лейкемію',
            'The film or the clinical picture suggests acute promyelocytic leukaemia',
          ),
          actions: [],
          next: 'tretinoin',
        },
        {
          condition: text(
            'Є інша очевидна причина: сепсис, інша лейкемія, лікування аспарагіназою',
            'Another cause is evident: sepsis, another leukaemia, asparaginase treatment',
          ),
          actions: [],
          next: 'other',
        },
      ],
    },
    {
      id: 'tretinoin',
      title: text(
        'Дайте третиноїн, не чекаючи генетичного аналізу',
        'Give tretinoin without waiting for the genetic test',
      ),
      timing: text('щойно виникла підозра', 'as soon as it is suspected'),
      actions: [
        point(
          'Дайте першу дозу відразу: 22,5 мг/м² всередину, далі так само двічі на добу, тобто 45 мг/м² за добу. Третиноїн змушує пухлинні промієлоцити дозрівати, і порушення згортання минає швидше.',
          'Give the first dose straight away: 22.5 mg/m² by mouth, then the same twice a day, that is 45 mg/m² daily. Tretinoin makes the leukaemic promyelocytes mature, and the coagulopathy resolves sooner.',
          ['eln', 'utd-apl', 'label'],
          'ELN Ib–A',
        ),
        point(
          'Не чекайте на пункцію кісткового мозку, переведення до іншої лікарні чи ранковий обхід. Якщо діагноз не підтвердиться, третиноїн просто скасують.',
          'Do not wait for the marrow, a transfer or the morning round. If the diagnosis is not confirmed, tretinoin is simply stopped.',
          ['eln', 'utd-apl'],
        ),
        point(
          'Перший триместр вагітності — виняток: третиноїну уникають, якщо жінка хоче зберегти вагітність. Рішення негайно ухвалюють разом гематолог, акушер і сама жінка. У другому й третьому триместрах третиноїн можна давати.',
          'The first trimester of pregnancy is the exception: tretinoin is avoided if the woman wishes to continue the pregnancy. The haematologist, the obstetrician and the woman decide together without delay. In the second and third trimesters tretinoin can be used.',
          ['eln', 'utd-apl'],
          'ELN III–B',
        ),
      ],
    },
    {
      id: 'transfuse',
      title: text(
        'Одночасно почніть переливання й виправляйте згортання',
        'Start transfusions at the same time and correct the coagulation',
      ),
      timing: text(
        'одразу, далі щодня або кілька разів на добу',
        'at once, then daily or several times a day',
      ),
      actions: [
        point(
          'Фібриноген тримайте вищим за 1,5 г/л (150 мг/дл). Для цього перелийте кріопреципітат або введіть концентрат фібриногену. Європейська мережа з лейкемії (ELN) називає нижню межу 1–1,5 г/л, решта прочитаних настанов — 1,5 г/л або вище.',
          'Keep fibrinogen above 1.5 g/L (150 mg/dL), using cryoprecipitate or fibrinogen concentrate. European LeukemiaNet (ELN) gives a lower limit of 1–1.5 g/L; the other guidelines read give 1.5 g/L or higher.',
          ['eln', 'utd-apl', 'isth-al', 'nccn'],
          'ELN IIb–B',
        ),
        point(
          'Тромбоцити тримайте вищими за 30–50 × 10⁹/л, навіть коли кровотечі немає. Це вищий поріг, ніж при інших лейкеміях, бо ризик небезпечної кровотечі тут особливо високий.',
          'Keep platelets above 30–50 × 10⁹/L even without bleeding. The threshold is higher than in other leukaemias because the risk of dangerous bleeding is particularly high.',
          ['eln', 'isth-al'],
          'ELN IIb–B',
        ),
        point(
          'Міжнародне нормалізоване відношення (МНВ) тримайте нижчим за 1,5. Якщо воно вище, перелийте свіжозаморожену плазму. Це великий об’єм, тож стежте за задишкою й набряками.',
          'Keep the international normalised ratio (INR) below 1.5. If it is higher, give fresh frozen plasma. The volume is large, so watch for breathlessness and oedema.',
          ['eln', 'utd-dic'],
          'ELN IIb–B',
        ),
        point(
          'Після кожного переливання повторіть тромбоцити й показники згортання. Приріст може бути меншим за очікуваний, бо перелите теж швидко витрачається.',
          'Repeat the platelets and coagulation tests after each transfusion. The rise may be smaller than expected, because what is transfused is consumed quickly too.',
          ['bsh', 'utd-dic'],
        ),
      ],
      branches: [
        {
          condition: text('Кровотечі немає', 'No bleeding'),
          actions: [],
          next: 'count',
        },
        {
          condition: text('Є кровотеча', 'The patient is bleeding'),
          actions: [
            point(
              'Тримайте тромбоцити вищими за 50 × 10⁹/л. Не відмовляйте в переливанні через побоювання «підживити» згортання: доказів такої шкоди немає.',
              'Keep platelets above 50 × 10⁹/L. Do not withhold transfusion for fear of “feeding” the clotting: there is no evidence of that harm.',
              ['isth-al', 'utd-dic', 'bsh'],
            ),
            point(
              'Якщо кровотеча загрожує життю попри переливання, обговоріть транексамову кислоту з гематологом: ризик тромбозу разом із третиноїном може бути смертельним.',
              'If the bleeding threatens life despite transfusions, discuss tranexamic acid with a haematologist: with tretinoin the risk of thrombosis can be fatal.',
              ['utd-apl', 'label'],
            ),
          ],
          next: 'count',
        },
        {
          condition: text(
            'Головний біль, блювання, сонливість, судоми або слабкість у кінцівках',
            'Headache, vomiting, drowsiness, seizures or limb weakness',
          ),
          actions: [],
          next: 'brain',
        },
      ],
    },
    {
      id: 'brain',
      title: text(
        'Підозра на внутрішньочерепний крововилив: томографія й тромбоцити вище 100',
        'Suspected intracranial haemorrhage: CT, and platelets above 100',
      ),
      timing: text('негайно', 'at once'),
      actions: [
        point(
          'Негайно зробіть комп’ютерну томографію голови без контрасту. Крововиливи в мозок і легені — найчастіша причина смерті до початку лікування й незабаром після нього.',
          'Do a head CT without contrast immediately. Brain and lung haemorrhages are the commonest cause of death before treatment and shortly after it starts.',
          ['nccn', 'eln'],
        ),
        point(
          'Не чекайте на знімок: переливайте тромбоцити, щоб їх стало понад 100 × 10⁹/л, і поповнюйте фібриноген. Цей поріг усталений у практиці, але випробуваннями не перевірений.',
          'Do not wait for the scan: transfuse platelets to bring them above 100 × 10⁹/L and replace fibrinogen. The threshold is established practice, but no trial has tested it.',
          ['utd-plt', 'utd-apl'],
        ),
        point(
          'Викличте реаніматолога, невролога й нейрохірурга. Як вести артеріальний тиск і набряк мозку, описано на сторінці про тяжку кровотечу при низьких тромбоцитах.',
          'Call intensive care, a neurologist and a neurosurgeon. Blood pressure and brain oedema are covered on the page on severe bleeding with a low platelet count.',
          ['utd-ich'],
        ),
        point(
          'Люмбальну пункцію не робіть: при такому порушенні згортання вона надзвичайно небезпечна.',
          'Do not do a lumbar puncture: with this coagulopathy it is extremely hazardous.',
          ['eln'],
          'ELN IV–C',
        ),
        point(
          'Якщо хворий не може ковтати, третиноїн можна ввести через зонд. Вміст капсул змішують з оливковою олією і вводять одразу, бо препарат руйнується на світлі. Такий спосіб не передбачений інструкцією, тож залучіть клінічного фармацевта.',
          'If the patient cannot swallow, tretinoin can go down a feeding tube. The capsule contents are mixed with olive oil and given at once, because light destroys the drug. This route is off label, so involve a clinical pharmacist.',
          ['oxford'],
        ),
      ],
      branches: [
        {
          condition: text('Невідкладні заходи розпочато', 'Emergency measures are under way'),
          actions: [],
          next: 'count',
        },
      ],
    },
    {
      id: 'count',
      title: text(
        'Подивіться на лейкоцити: від них залежить, чи потрібна хіміотерапія зараз',
        'Look at the white cell count: it decides whether chemotherapy is needed now',
      ),
      timing: text('у день звернення, далі щодня', 'on the day of admission, then daily'),
      actions: [
        point(
          'Лейкаферезу, тобто апаратного видалення лейкоцитів, уникайте: він може спричинити смертельну кровотечу.',
          'Avoid leukapheresis, the removal of white cells by machine: it can precipitate a fatal haemorrhage.',
          ['eln', 'utd-apl'],
          'ELN III–B',
        ),
      ],
      branches: [
        {
          condition: text('10 × 10⁹/л або менше', '10 × 10⁹/L or less'),
          actions: [
            point(
              'Продовжуйте третиноїн. Триоксид миш’яку або хіміотерапію можна відкласти до генетичного підтвердження.',
              'Continue tretinoin. Arsenic trioxide or chemotherapy can wait for genetic confirmation.',
              ['eln'],
            ),
          ],
          next: 'confirm',
        },
        {
          condition: text('Понад 10 × 10⁹/л уже при зверненні', 'Above 10 × 10⁹/L at presentation'),
          actions: [
            point(
              'Почніть хіміотерапію без зволікання, навіть якщо генетичного аналізу ще немає. До третиноїну додають ідарубіцин або даунорубіцин, самі чи з цитарабіном.',
              'Start chemotherapy without delay, even if the genetic result is not back. Idarubicin or daunorubicin, alone or with cytarabine, is added to tretinoin.',
              ['eln'],
              'ELN IV–C',
            ),
            point(
              'Якщо планують третиноїн із триоксидом миш’яку, лейкоцити знижують ідарубіцином 12 мг/м² або гемтузумабом озогаміцином 6–9 мг/м².',
              'If tretinoin with arsenic trioxide is planned, the count is lowered with idarubicin 12 mg/m² or gemtuzumab ozogamicin 6–9 mg/m².',
              ['eln'],
              'ELN IV–C',
            ),
            point(
              'Обговоріть із гематологом профілактику диференціаційного синдрому глюкокортикоїдом. При таких лейкоцитах її радить американська настанова NCCN, а ELN допускає.',
              'Discuss glucocorticoid prophylaxis of differentiation syndrome with the haematologist. At this count the US guideline NCCN advises it and ELN allows it.',
              ['nccn', 'eln'],
            ),
          ],
          next: 'confirm',
        },
        {
          condition: text('Швидко зростають уже на третиноїні', 'Rising quickly on tretinoin'),
          actions: [
            point(
              'Це ознака дозрівання пухлинних клітин, а не перехід у групу високого ризику. При значному зростанні можна додати гідроксикарбамід, а при надзвичайно високих лейкоцитах — ідарубіцин 12 мг/м² або гемтузумаб озогаміцин 6–9 мг/м².',
              'This is a sign that the leukaemic cells are maturing, not a move into the high-risk group. For a marked rise hydroxycarbamide can be added; for an extreme count, idarubicin 12 mg/m² or gemtuzumab ozogamicin 6–9 mg/m².',
              ['eln'],
              'ELN IV–C',
            ),
            point(
              'Дайте гідроксикарбамід усередину: 500 мг 4 рази на добу при лейкоцитах 10–50 × 10⁹/л, 1 г 4 рази на добу при лейкоцитах понад 50 × 10⁹/л. Коли лейкоцитів стане 10 × 10⁹/л або менше, дозу поступово зменшують.',
              'Give hydroxycarbamide by mouth: 500 mg 4 times a day for a count of 10–50 × 10⁹/L, 1 g 4 times a day above 50 × 10⁹/L. Once the count is 10 × 10⁹/L or lower, taper the dose.',
              ['ema-ato', 'eviq'],
            ),
          ],
          next: 'confirm',
        },
      ],
    },
    {
      id: 'confirm',
      title: text(
        'Отримайте генетичний результат і визначтеся з подальшим лікуванням',
        'Get the genetic result and settle the further treatment',
      ),
      timing: text('щойно готовий результат', 'as soon as the result is back'),
      actions: [],
      branches: [
        {
          condition: text('PML::RARA знайдено', 'PML::RARA is found'),
          actions: [
            point(
              'Продовжуйте третиноїн і додайте основне лікування за групою ризику. Один третиноїн дає лише коротку ремісію. Триоксид миш’яку дають тільки після підтвердження PML::RARA.',
              'Continue tretinoin and add the definitive treatment for the risk group. Tretinoin alone gives only a short remission. Arsenic trioxide is given only once PML::RARA is confirmed.',
              ['eln', 'utd-apl'],
            ),
            point(
              'У нашому відділенні триоксиду миш’яку немає. Якщо його немає, а лейкоцитів при зверненні було 10 × 10⁹/л або менше, NCCN радить третиноїн з ідарубіцином (схема AIDA) або третиноїн із гемтузумабом озогаміцином. Коли схема з триоксидом миш’яку для хворого краща, обговоріть із гематологом переведення туди, де він є.',
              'Our department has no arsenic trioxide. Without it, for a presenting count of 10 × 10⁹/L or less, NCCN advises tretinoin with idarubicin (the AIDA regimen) or tretinoin with gemtuzumab ozogamicin. When an arsenic-based regimen is the better choice, discuss transfer to a centre that has it with the haematologist.',
              ['nccn'],
            ),
          ],
          next: 'follow',
        },
        {
          condition: text('Діагноз не підтвердився', 'The diagnosis is not confirmed'),
          actions: [
            point(
              'Спершу з’ясуйте з гематологом і лабораторією, чи це не рідкісний варіант, де ген RARA злитий з іншим геном: частина таких лейкемій теж чутлива до третиноїну. Якщо ні, скасуйте третиноїн і лікуйте ту лейкемію, яку встановлено.',
              'First ask the haematologist and the laboratory whether this is a rare variant in which RARA is fused to another gene: some of these leukaemias respond to tretinoin too. If not, stop tretinoin and treat the leukaemia that has been established.',
              ['eln', 'utd-apl'],
            ),
          ],
          next: 'other',
        },
      ],
    },
    {
      id: 'other',
      title: text(
        'Якщо причина інша — лікуйте саме її',
        'If the cause is another one, treat that cause',
      ),
      timing: text('без зволікання', 'without delay'),
      actions: [
        point(
          'Дисеміноване внутрішньосудинне згортання (ДВЗ) минає лише тоді, коли усунено його причину. Переливання тільки виграють час.',
          'Disseminated intravascular coagulation (DIC) resolves only when its cause is removed. Transfusions merely buy time.',
          ['utd-dic', 'bsh'],
          'BSH C, IV',
        ),
        point(
          'Поза гострою лейкемією компоненти крові переливають не заради цифр в аналізі, а коли є серйозна кровотеча, високий ризик кровотечі або попереду інвазивна процедура. Тоді тромбоцити переливають, якщо їх менше ніж 50 × 10⁹/л.',
          'Outside acute leukaemia, blood components are given not for the laboratory figures but for serious bleeding, a high risk of bleeding or an invasive procedure ahead. Platelets are then transfused when below 50 × 10⁹/L.',
          ['utd-dic', 'bsh'],
          'BSH C, IV',
        ),
        point(
          'При серйозній кровотечі й фібриногені нижче 1 г/л дайте кріопреципітат або концентрат фібриногену. Якщо фібриноген вищий, а протромбіновий чи тромбопластиновий час і далі значно подовжений, перелийте свіжозаморожену плазму. Мета — зупинити кровотечу, а не довести аналізи до норми.',
          'With serious bleeding and fibrinogen below 1 g/L give cryoprecipitate or fibrinogen concentrate. If fibrinogen is higher but the prothrombin or thromboplastin time stays markedly prolonged, give fresh frozen plasma. The aim is to stop the bleeding, not to normalise the tests.',
          ['utd-dic', 'utd-cryo'],
        ),
        point(
          'Подумайте, чи немає ще й хвороби печінки або нестачі вітаміну K. При нестачі вітаміну K його вводять.',
          'Ask whether liver disease or vitamin K deficiency adds to the problem. If vitamin K is lacking, give it.',
          ['isth-al'],
        ),
      ],
      branches: [
        {
          condition: text('Сепсис', 'Sepsis'),
          actions: [
            point(
              'Почніть антибіотики й усуньте вогнище інфекції, наприклад дренуйте абсцес. Далі дійте за сторінкою про сепсис при нейтропенії.',
              'Start antibiotics and deal with the source of infection, for example by draining an abscess. Then follow the page on sepsis in neutropenia.',
              ['bsh', 'utd-dic'],
            ),
          ],
          next: 'follow',
        },
        {
          condition: text('Інша гостра лейкемія', 'Another acute leukaemia'),
          actions: [
            point(
              'Не відкладайте хіміотерапію через ДВЗ: здебільшого саме вона швидко його припиняє, хоча в перші дні кровоточивість може посилитися.',
              'Do not put chemotherapy off because of DIC: it is usually what stops it quickly, although bleeding may worsen in the first days.',
              ['isth-al'],
            ),
            point(
              'Без кровотечі переливайте тромбоцити, якщо їх менше ніж 20 × 10⁹/л, а при значній кровотечі — за вищого порогу. Фібриноген поповнюйте, якщо він нижчий за 1,5 г/л.',
              'Without bleeding transfuse platelets when below 20 × 10⁹/L, and at a higher threshold with significant bleeding. Replace fibrinogen when it is below 1.5 g/L.',
              ['isth-al'],
            ),
          ],
          next: 'follow',
        },
        {
          condition: text('Лікування аспарагіназою', 'Asparaginase treatment'),
          actions: [
            point(
              'Тут фібриноген низький тому, що печінка його менше виробляє. Без кровотечі поповнюйте його, лише якщо він нижчий за 0,5 г/л; при кровотечі тримайте вищим.',
              'Here fibrinogen is low because the liver makes less of it. Without bleeding replace it only below 0.5 g/L; with bleeding aim higher.',
              ['isth-al'],
            ),
            point(
              'Не вводьте концентрат фібриногену лише заради цифри. У дослідженні 784 дорослих тяжких кровотеч у хворих із таким низьким фібриногеном не було, а венозні тромбози після концентрату траплялися вдвічі частіше.',
              'Do not give fibrinogen concentrate just for the figure. In a study of 784 adults there was no severe bleeding among patients with fibrinogen this low, while venous thrombosis was twice as frequent after the concentrate.',
              ['isth-al'],
            ),
          ],
          next: 'follow',
        },
      ],
    },
    {
      id: 'follow',
      title: text(
        'Щодня перевіряйте згортання й не пропустіть диференціаційний синдром',
        'Check the coagulation daily and do not miss differentiation syndrome',
      ),
      timing: text('щодня', 'daily'),
      actions: [
        point(
          'При гострій промієлоцитарній лейкемії не припиняйте переливань, доки не зникнуть і кровоточивість, і відхилення в аналізах. На третиноїні згортання зазвичай налагоджується за тиждень.',
          'In acute promyelocytic leukaemia do not stop transfusions until both the bleeding tendency and the laboratory changes are gone. On tretinoin the coagulation usually settles within a week.',
          ['eln', 'isth-al'],
          'ELN IIb–B',
        ),
        point(
          'При іншій причині показники поліпшуються за кілька днів після того, як її усунено. Якщо цього не сталося, перевірте, чи справді причину усунено.',
          'With another cause the tests improve within a few days once it has been removed. If they do not, check whether the cause has really been dealt with.',
          ['utd-dic'],
        ),
        point(
          'Задишка, гарячка без зрозумілої причини, набряки, швидке збільшення маси тіла або падіння тиску після початку третиноїну можуть означати диференціаційний синдром. Він можливий уже з першого дня.',
          'Breathlessness, unexplained fever, oedema, fast weight gain or a drop in blood pressure after tretinoin was started may mean differentiation syndrome. It can appear from the very first day.',
          ['utd-ds'],
        ),
        point(
          'За першої ж підозри дайте дексаметазон 10 мг внутрішньовенно й повторюйте кожні 12 годин щонайменше 3 дні. Не чекайте на результати обстеження, але паралельно шукайте інфекцію.',
          'At the first suspicion give dexamethasone 10 mg intravenously and repeat it every 12 hours for at least 3 days. Do not wait for test results, but look for infection in parallel.',
          ['eln', 'utd-ds', 'utd-apl'],
          'ELN IIa–B',
        ),
      ],
    },
  ],
  drugs: [
    {
      name: text('Третиноїн', 'Tretinoin'),
      dose: text(
        '22,5 мг/м² всередину двічі на добу, тобто 45 мг/м² за добу. Капсули по 10 мг, тож дозу округлюють до найближчих 10 мг.',
        '22.5 mg/m² by mouth twice a day, that is 45 mg/m² daily. The capsules are 10 mg, so the dose is rounded to the nearest 10 mg.',
      ),
      note: text(
        'Капсули ковтають цілими під час їди або одразу після неї. При швидкості клубочкової фільтрації нижче 50 мл/хв оксфордський протокол зменшує дозу до 25 мг/м² за добу у два прийоми; таку саму дозу він наводить для тяжкої печінкової недостатності, але рішення ухвалює гематолог. Якщо білірубін, трансамінази або лужна фосфатаза перевищують 5 верхніх меж норми, третиноїн тимчасово не дають. Протипоказаний при алергії на ретиноїди. Обережно при алергії на сою чи арахіс. Не поєднуйте з транексамовою кислотою, тетрациклінами й вітаміном A, уникайте сильних інгібіторів та індукторів CYP3A.',
        'Swallow the capsules whole with or after food. With a glomerular filtration rate below 50 mL/min the Oxford protocol lowers the dose to 25 mg/m² a day in two doses; it gives the same dose for severe hepatic impairment, but the haematologist decides. If bilirubin, transaminases or alkaline phosphatase exceed 5 times the upper limit of normal, tretinoin is withheld temporarily. Contraindicated in allergy to retinoids. Caution with soya or peanut allergy. Do not combine with tranexamic acid, tetracyclines or vitamin A; avoid strong CYP3A inhibitors and inducers.',
      ),
      sources: ['label', 'utd-apl', 'oxford'],
      drugId: 'tretinoin',
      regimenId: 'atra-emergency',
    },
    {
      name: text('Тромбоцити', 'Platelets'),
      dose: text(
        'Одна аферезна доза на добу або 1–2 дози, виділені з цільної крові, на кожні 10 кг маси тіла. Якщо ціль не досягнуто, повторіть.',
        'One apheresis unit a day, or 1–2 whole-blood-derived units per 10 kg of body weight. Repeat if the target is not reached.',
      ),
      note: text(
        'Дозу наведено для дисемінованого внутрішньосудинного згортання загалом. При гострій промієлоцитарній лейкемії переливають щодня, а за потреби й частіше, доки не досягнуто цілі.',
        'The dose is for disseminated intravascular coagulation in general. In acute promyelocytic leukaemia platelets are given daily, or more often if needed, until the target is reached.',
      ),
      sources: ['utd-dic', 'eln'],
    },
    {
      name: text('Кріопреципітат', 'Cryoprecipitate'),
      dose: text(
        '5–10 одиничних доз. Десять доз піднімають фібриноген приблизно на 0,7–1 г/л у людини масою 70 кг. Швидкість зазвичай 2–5 мл/хв.',
        '5–10 single units. Ten units raise fibrinogen by about 0.7–1 g/L in a 70 kg person. The usual rate is 2–5 mL/min.',
      ),
      note: text(
        'Спитайте в службі крові, скільки одиничних доз в одному пакеті. Розморожений кріопреципітат переливають протягом 6 годин, а об’єднаний із кількох доз — протягом 4 годин.',
        'Ask the transfusion service how many single units are in one bag. Thawed cryoprecipitate is transfused within 6 hours, or within 4 hours if pooled.',
      ),
      sources: ['utd-cryo'],
    },
    {
      name: text('Концентрат фібриногену', 'Fibrinogen concentrate'),
      dose: text(
        'Для Фібриги: доза в міліграмах = маса тіла (кг) × бажаний приріст фібриногену (мг/дл) ÷ 1,8. Щоб перевести г/л у мг/дл, помножте на 100. Якщо рівень фібриногену невідомий — 70 мг/кг.',
        'For Fibryga: dose in milligrams = body weight (kg) × desired rise in fibrinogen (mg/dL) ÷ 1.8. To turn g/L into mg/dL, multiply by 100. If the fibrinogen level is not known, 70 mg/kg.',
      ),
      note: text(
        'Приклад: хворому масою 70 кг треба підняти фібриноген із 0,8 до 1,6 г/л, тобто на 80 мг/дл. 70 × 80 ÷ 1,8 ≈ 3100 мг. Підвищує ризик тромбозу, тому оксфордський протокол радить не піднімати фібриноген вище норми.',
        'Example: a 70 kg patient needs fibrinogen raised from 0.8 to 1.6 g/L, that is by 80 mg/dL. 70 × 80 ÷ 1.8 ≈ 3100 mg. It raises the risk of thrombosis, so the Oxford protocol advises against pushing fibrinogen above normal.',
      ),
      sources: ['utd-cryo', 'oxford'],
    },
    {
      name: text('Свіжозаморожена плазма', 'Fresh frozen plasma'),
      dose: text(
        '10–15 мл/кг, приблизно 3–5 доз, зі швидкістю 2–3 мл/кг за годину. Британська настанова починає з 15 мл/кг.',
        '10–15 mL/kg, about 3–5 units, at 2–3 mL/kg an hour. The British guideline starts with 15 mL/kg.',
      ),
      note: text(
        'Швидкість указана для людини зі здоровим серцем і без перевантаження рідиною. Фібриногену в плазмі небагато, тому при низькому фібриногені краще кріопреципітат або концентрат.',
        'The rate is for a person with a normal heart and no volume overload. Plasma holds little fibrinogen for its volume, so with low fibrinogen cryoprecipitate or concentrate is better.',
      ),
      sources: ['utd-plasma', 'bsh', 'utd-dic'],
    },
    {
      name: text('Ідарубіцин, щоб знизити лейкоцити', 'Idarubicin to lower the count'),
      dose: text(
        '12 мг/м² внутрішньовенно, 1–2 введення, якщо основним лікуванням буде третиноїн із триоксидом миш’яку.',
        '12 mg/m² intravenously, 1–2 doses, when tretinoin with arsenic trioxide is to be the main treatment.',
      ),
      note: text(
        'Призначає гематолог. Якщо основним лікуванням буде третиноїн з ідарубіцином, дози й дні візьміть у схемі AIDA в калькуляторі.',
        'Prescribed by the haematologist. If tretinoin with idarubicin is to be the main treatment, take the doses and days from the AIDA regimen in the calculator.',
      ),
      sources: ['eln'],
      drugId: 'idarubicin',
    },
    {
      name: text('Гемтузумаб озогаміцин', 'Gemtuzumab ozogamicin'),
      dose: text('6–9 мг/м² внутрішньовенно, 1–2 введення.', '6–9 mg/m² intravenously, 1–2 doses.'),
      note: text(
        'Альтернатива ідарубіцину, коли треба знизити лейкоцити. За ELN, таке застосування не передбачене інструкцією.',
        'An alternative to idarubicin for lowering the count. ELN notes that this use is off label.',
      ),
      sources: ['eln'],
      drugId: 'gemtuzumab-ozogamicin',
    },
    {
      name: text('Гідроксикарбамід', 'Hydroxycarbamide'),
      dose: text(
        'Якщо лейкоцити значно зросли вже на третиноїні чи триоксиді миш’яку, всередину: 500 мг 4 рази на добу при лейкоцитах 10–50 × 10⁹/л, 1 г 4 рази на добу при лейкоцитах понад 50 × 10⁹/л.',
        'When the count has risen markedly on tretinoin or arsenic trioxide, by mouth: 500 mg 4 times a day for a count of 10–50 × 10⁹/L, 1 g 4 times a day above 50 × 10⁹/L.',
      ),
      note: text(
        'Дозу поступово зменшують, коли лейкоцитів стане 10 × 10⁹/л або менше. ELN 2019 називає 2 г на добу без поділу за рівнем лейкоцитів. Коли лейкоцити високі вже при зверненні, у схемах із триоксидом миш’яку застосовували 2–4 г на добу.',
        'The dose is tapered once the count is 10 × 10⁹/L or lower. ELN 2019 names 2 g a day whatever the count. When the count is high at presentation, 2–4 g a day has been used in arsenic-based regimens.',
      ),
      sources: ['ema-ato', 'eviq', 'eln'],
      drugId: 'hydroxycarbamide',
    },
    {
      name: text(
        'Дексаметазон при диференціаційному синдромі',
        'Dexamethasone for differentiation syndrome',
      ),
      dose: text(
        '10 мг внутрішньовенно кожні 12 годин щонайменше 3 дні й доки не минуть симптоми, далі дозу поступово знижують.',
        '10 mg intravenously every 12 hours for at least 3 days and until the symptoms resolve, then tapered.',
      ),
      note: text(
        'Якщо за 24 години істотно не полегшало, UpToDate допускає введення кожні 6 годин і радить ще раз пошукати іншу причину.',
        'If there is no substantial improvement in 24 hours, UpToDate allows dosing every 6 hours and advises looking for another cause again.',
      ),
      sources: ['utd-ds', 'utd-apl', 'eln'],
      drugId: 'dexamethasone',
    },
    {
      name: text('Транексамова кислота', 'Tranexamic acid'),
      dose: text(
        '1 г кожні 8 годин — лише при тяжкій кровотечі, коли явно переважає розчинення згустків.',
        '1 g every 8 hours, only for severe bleeding when the dissolving of clots clearly predominates.',
      ),
      note: text(
        'Це приклад дози з британської настанови для дисемінованого внутрішньосудинного згортання. Способу введення настанова не вказує. Для профілактики не дають. Разом із третиноїном описано смертельні тромбози, тож рішення ухвалює гематолог.',
        'This is the example dose of the British guideline for disseminated intravascular coagulation. The guideline does not state the route. Not for prophylaxis. Fatal thrombosis has been described with tretinoin, so the decision is the haematologist’s.',
      ),
      sources: ['bsh', 'label'],
      drugId: 'tranexamic-acid',
    },
    {
      name: text(
        'Нефракціонований гепарин при явному тромбозі',
        'Unfractionated heparin for overt thrombosis',
      ),
      dose: text(
        'Британська настанова: 10 ОД/кг за годину безперервною інфузією, коли переважає тромбоз, але ризик кровотечі теж високий.',
        'British guideline: 10 units/kg an hour as a continuous infusion when thrombosis predominates but the bleeding risk is high too.',
      ),
      note: text(
        'Не для профілактики й не для лікування самого порушення згортання при гострій промієлоцитарній лейкемії. При тяжкому тромбозі ELN допускає його з великою обережністю. Якщо обрано низькомолекулярний гепарин, дозу зменшують за тромбоцитами: нижче 70 × 10⁹/л — до 70–80 %, нижче 50 × 10⁹/л — до 50 %, нижче 30 × 10⁹/л його скасовують.',
        'Not for prophylaxis, and not for the coagulopathy of acute promyelocytic leukaemia itself. In severe thrombosis ELN allows it with great caution. If a low-molecular-weight heparin is chosen, the dose follows the platelets: below 70 × 10⁹/L, 70–80%; below 50 × 10⁹/L, 50%; below 30 × 10⁹/L, stop.',
      ),
      sources: ['bsh', 'eln'],
    },
  ],
  escalate: [
    point(
      'Гематолога кличте одразу, щойно запідозрили гостру промієлоцитарну лейкемію, у будь-який час доби.',
      'Call the haematologist as soon as acute promyelocytic leukaemia is suspected, at any hour.',
      ['eln'],
    ),
    point(
      'Реаніматолога, невролога й нейрохірурга — при будь-якому новому неврологічному симптомі.',
      'Intensive care, a neurologist and a neurosurgeon for any new neurological symptom.',
      ['utd-ich'],
    ),
    point(
      'Реаніматолога — при кровохарканні, наростанні задишки чи падінні насичення крові киснем. Це може бути легенева кровотеча або диференціаційний синдром.',
      'Intensive care for coughing up blood, increasing breathlessness or falling oxygen saturation. It may be lung haemorrhage or differentiation syndrome.',
      ['eln', 'utd-ds'],
    ),
    point(
      'Службу крові попередьте одразу: компоненти будуть потрібні щодня, а інколи кілька разів на добу.',
      'Warn the transfusion service straight away: components will be needed daily, sometimes several times a day.',
      ['eln'],
    ),
    point(
      'Якщо у вашій лікарні немає третиноїну, компонентів крові або швидкої генетичної діагностики, негайно домовляйтеся про переведення. Переливання до цього часу не припиняйте.',
      'If your hospital lacks tretinoin, blood components or rapid genetic testing, arrange a transfer at once. Keep transfusing until then.',
      ['eln'],
    ),
  ],
  avoid: [
    point(
      'Не чекайте на генетичне підтвердження, щоб почати третиноїн і переливання.',
      'Do not wait for genetic confirmation to start tretinoin and transfusions.',
      ['eln', 'utd-apl'],
      'ELN Ib–A',
    ),
    point(
      'Не робіть лейкаферез, навіть коли лейкоцитів дуже багато.',
      'Do not use leukapheresis, even with a very high white cell count.',
      ['eln', 'utd-apl'],
      'ELN III–B',
    ),
    point(
      'Не ставте центральний венозний катетер, не робіть люмбальної пункції й бронхоскопії, доки згортання порушене. Вводьте ліки через периферичну вену. Якщо катетер уже стоїть і в ньому виник тромб, катетер видаляють якнайшвидше.',
      'Do not place a central venous line or do a lumbar puncture or bronchoscopy while the coagulopathy is active. Use a peripheral vein. If a line is already in and clots, it is removed as soon as possible.',
      ['eln', 'utd-apl'],
      'ELN IV–C',
    ),
    point(
      'Не призначайте гепарин для профілактики чи лікування самого порушення згортання при гострій промієлоцитарній лейкемії: користі не доведено.',
      'Do not give heparin to prevent or treat the coagulopathy itself in acute promyelocytic leukaemia: no benefit has been proven.',
      ['utd-apl', 'eln', 'isth-al'],
      'UpToDate 2C',
    ),
    point(
      'Не давайте транексамову чи амінокапронову кислоту «про всяк випадок». Вони не дають розчинятися згусткам, які вже закупорюють дрібні судини, а разом із третиноїном можуть спричинити смертельний тромбоз.',
      'Do not give tranexamic or aminocaproic acid “just in case”. They keep the clots that already block small vessels from dissolving, and with tretinoin they can cause a fatal thrombosis.',
      ['label', 'bsh', 'utd-dic'],
      'ELN IV–C',
    ),
    point(
      'Не вводьте як звичайний захід рекомбінантний фактор VIIa: є лише окремі повідомлення про його застосування.',
      'Do not use recombinant factor VIIa as a routine measure: only isolated reports of its use exist.',
      ['isth-al', 'eln'],
    ),
    point(
      'Не давайте триоксид миш’яку, доки PML::RARA не підтверджено.',
      'Do not give arsenic trioxide until PML::RARA is confirmed.',
      ['eln'],
      'ELN IIb–B',
    ),
    point(
      'Не вводьте гранулоцитарні колонієстимулювальні фактори під час індукції.',
      'Do not give granulocyte growth factors during induction.',
      ['nccn'],
    ),
  ],
  monitoring: [
    point(
      'Тромбоцити, протромбіновий, тромбопластиновий і тромбіновий час, фібриноген та D-димер перевіряйте щонайменше раз на добу. У перші дні або при кровотечі — двічі на добу й частіше.',
      'Check platelets, prothrombin, thromboplastin and thrombin times, fibrinogen and D-dimer at least once a day. In the first days, or with bleeding, twice a day and more often.',
      ['eln', 'oxford', 'utd-dic'],
      'ELN IIb–B',
    ),
    point(
      'При дисемінованому внутрішньосудинному згортанні з іншої причини бали за шкалою перераховуйте щодня, якщо їх 5 і більше, або через 1–2 дні, якщо менше.',
      'In disseminated intravascular coagulation from another cause repeat the score daily if it is 5 or more, or in 1–2 days if it is lower.',
      ['bsh'],
    ),
    point(
      'Щодня розпитуйте про головний біль і порушення зору, перевіряйте свідомість, шукайте нові синці й кровоточивість із місць уколів.',
      'Every day ask about headache and visual disturbance, check consciousness, and look for new bruises and oozing from puncture sites.',
      ['utd-dic', 'utd-apl-dx'],
    ),
    point(
      'Щодня зважуйте хворого, рахуйте баланс рідини, вимірюйте температуру й насичення крові киснем: так раніше помітите диференціаційний синдром. Лейкоцити, креатинін та електроліти теж перевіряйте щодня.',
      'Every day weigh the patient, count the fluid balance, and measure temperature and oxygen saturation: differentiation syndrome is noticed sooner this way. Check white cells, creatinine and electrolytes daily too.',
      ['utd-ds', 'utd-apl'],
    ),
    point(
      'Сильний головний біль із порушенням зору на третиноїні, коли томографія не показала крововиливу, може означати підвищений внутрішньочерепний тиск через сам препарат. Терміново покажіть хворого офтальмологу, щоб оглянути очне дно.',
      'A severe headache with visual disturbance on tretinoin, when CT shows no haemorrhage, may be raised intracranial pressure caused by the drug itself. Have the optic discs examined urgently.',
      ['utd-ds', 'utd-apl', 'label'],
    ),
  ],
  remarks: [
    point(
      'Доза гідроксикарбаміду, коли лейкоцити зростають на лікуванні. Європейська інструкція до триоксиду миш’яку та eviQ ділять її за рівнем лейкоцитів: 2 г на добу при 10–50 × 10⁹/л і 4 г на добу при понад 50 × 10⁹/л. ELN 2019 називає 2 г на добу для всіх. При 10 × 10⁹/л і нижче інструкція радить поступово зменшувати дозу, а eviQ — скасувати препарат, щойно лейкоцитів менше ніж 10 × 10⁹/л.',
      'Hydroxycarbamide dose for a count rising on treatment. The European label of arsenic trioxide and eviQ divide it by the count: 2 g a day at 10–50 × 10⁹/L and 4 g a day above 50 × 10⁹/L. ELN 2019 names 2 g a day for all. At 10 × 10⁹/L or lower the label tapers the dose; eviQ stops the drug below 10 × 10⁹/L.',
      ['ema-ato', 'eviq', 'eln'],
    ),
    point(
      'Поріг для тромбоцитів при гострій промієлоцитарній лейкемії джерела називають різний. ELN: вище 30–50 × 10⁹/л. ISTH: переливати, якщо менше ніж 30. NCCN та оксфордський протокол: не менше ніж 50. UpToDate: вище 20–30 для профілактики, 30–50 при явній кровотечі, а поки згортання активне — по змозі вище 50.',
      'The platelet threshold in acute promyelocytic leukaemia differs between sources. ELN: above 30–50 × 10⁹/L. ISTH: transfuse below 30. NCCN and the Oxford protocol: at least 50. UpToDate: above 20–30 for prevention, 30–50 with overt bleeding, and above 50 if possible while the coagulopathy is active.',
      ['eln', 'isth-al', 'nccn', 'oxford', 'utd-apl'],
    ),
    point(
      'Фібриноген. ELN: вище 1–1,5 г/л. UpToDate, NCCN: вище 1,5 г/л. ISTH: поповнювати, якщо нижчий за 1,5 г/л. Оксфордський протокол: приблизно 2 г/л, але не вище норми. При кровотечі з інших причин UpToDate називає межу 1 г/л, а в іншому місці тієї самої теми — 0,5 г/л.',
      'Fibrinogen. ELN: above 1–1.5 g/L. UpToDate and NCCN: above 1.5 g/L. ISTH: replace below 1.5 g/L. Oxford protocol: about 2 g/L, but not above normal. For bleeding from other causes UpToDate sets 1 g/L, and elsewhere in the same topic 0.5 g/L.',
      ['eln', 'utd-apl', 'nccn', 'isth-al', 'oxford', 'utd-dic'],
    ),
    point(
      'Коли додавати хіміотерапію. ELN: при лейкоцитах понад 10 × 10⁹/л. Оксфордський протокол, за яким складено схему в калькуляторі, радить розглянути її вже при лейкоцитах понад 5 × 10⁹/л.',
      'When to add chemotherapy. ELN: above 10 × 10⁹/L. The Oxford protocol, which the regimen in the calculator follows, considers it already above 5 × 10⁹/L.',
      ['eln', 'oxford'],
    ),
    point(
      'Чи припиняти третиноїн при диференціаційному синдромі. ELN та UpToDate: тимчасово й лише при тяжкому перебігу. Оксфордський протокол: тимчасово припинити вже за підозри.',
      'Whether to stop tretinoin in differentiation syndrome. ELN and UpToDate: temporarily, and only when severe. The Oxford protocol: pause it as soon as the syndrome is suspected.',
      ['eln', 'utd-apl', 'oxford'],
    ),
    point(
      'Лейкаферез. ELN та UpToDate радять його не робити. NCCN теж не рекомендує його як звичайний захід, але допускає з обережністю, коли лейкостаз загрожує життю, а інше не допомогло.',
      'Leukapheresis. ELN and UpToDate advise against it. NCCN does not recommend it routinely either, but allows it with caution when leukostasis threatens life and nothing else has worked.',
      ['eln', 'utd-apl', 'nccn'],
    ),
    point(
      'Транексамова кислота. UpToDate допускає її при цій лейкемії лише при кровотечі, що загрожує життю. ELN не радить застосовувати рутинно. Американська інструкція до третиноїну радить уникати такого поєднання. Британська настанова вважає, що місце для неї тут є дуже рідко.',
      'Tranexamic acid. UpToDate allows it in this leukaemia only for life-threatening bleeding. ELN advises against routine use. The US tretinoin label advises avoiding the combination. The British guideline sees a place for it here only very rarely.',
      ['utd-apl', 'eln', 'label', 'bsh'],
    ),
    point(
      'Концентрат протромбінового комплексу при дисемінованому внутрішньосудинному згортанні. Автор теми UpToDate вважає його протипоказаним через ризик тромбозу. Британська настанова 2009 року дозволяє розглянути його при кровотечі, якщо плазму не можна перелити через перевантаження рідиною.',
      'Prothrombin complex concentrate in disseminated intravascular coagulation. The author of the UpToDate topic considers it contraindicated because of thrombosis. The 2009 British guideline allows it to be considered in bleeding when fluid overload rules plasma out.',
      ['utd-dic', 'bsh'],
    ),
    point(
      'Гепарин для профілактики тромбозу. Британська настанова радить його хворим у критичному стані з дисемінованим внутрішньосудинним згортанням, які не кровоточать. Гострої промієлоцитарної лейкемії ця порада не стосується: тут ELN, ISTH та UpToDate проти рутинного застосування.',
      'Heparin to prevent thrombosis. The British guideline advises it for critically ill patients with disseminated intravascular coagulation who are not bleeding. That does not carry over to acute promyelocytic leukaemia, where ELN, ISTH and UpToDate are against routine use.',
      ['bsh', 'eln', 'isth-al', 'utd-apl'],
    ),
    point(
      'Шкала ISTH. До 2025 року D-димер оцінювали як «помірно» або «значно» підвищений, без чисел. Межі в 3 і 7 верхніх меж норми додано в редакції 2025 року, і автори застерігають, що різні лабораторні методи дають різні значення.',
      'The ISTH score. Until 2025 D-dimer was graded as a “moderate” or “strong” increase, without figures. The limits of 3 and 7 times the upper limit of normal came with the 2025 version, and its authors warn that assays differ.',
      ['isth-2025', 'bsh'],
    ),
    point(
      'Україна. У Державному реєстрі на 22.12.2026 капсул третиноїну немає, є лише лосьйон від акне, тому запас у відділенні варто перевірити заздалегідь. Триоксиду миш’яку немає ні в реєстрі, ні в нашому відділенні (станом на 23.12.2026). Концентрат фібриногену Фібрига зареєстрований, з 11.09.2026 безстроково.',
      'Ukraine. On 22 December 2026 the State Register lists no tretinoin capsules, only an acne lotion, so check the department’s stock ahead of time. Arsenic trioxide is neither registered nor available in our department (as of 23 December 2026). The fibrinogen concentrate Fibryga is registered, since 11 September 2026 without an end date.',
      ['register'],
    ),
  ],
  links: [
    {
      label: text(
        'Тяжка кровотеча при низьких тромбоцитах: крововилив у мозок, масивна кровотеча',
        'Severe bleeding with a low platelet count: brain haemorrhage, massive bleeding',
      ),
      to: routes.emergency('thrombocytopenic-bleeding'),
    },
    {
      label: text('Гіперлейкоцитоз і лейкостаз', 'Hyperleukocytosis and leukostasis'),
      to: routes.emergency('leukostasis'),
    },
    {
      label: text(
        'Сепсис і септичний шок при нейтропенії',
        'Sepsis and septic shock in the neutropenic patient',
      ),
      to: routes.emergency('neutropenic-sepsis'),
    },
    {
      label: text('Синдром лізису пухлини', 'Tumour lysis syndrome'),
      to: routes.emergency('tumor-lysis'),
    },
    {
      label: text(
        'Гостра промієлоцитарна лейкемія: схеми лікування',
        'Acute promyelocytic leukaemia: treatment regimens',
      ),
      to: routes.disease('apl'),
    },
    {
      label: text('Диференціаційний синдром', 'Differentiation syndrome'),
      to: routes.emergency('differentiation-syndrome'),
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
      id: 'utd-apl',
      name: 'UpToDate: Initial treatment of acute promyelocytic leukemia in adults',
      url: 'https://www.uptodate.com/contents/initial-treatment-of-acute-promyelocytic-leukemia-in-adults',
      checkedOn: '2026-12-22',
      updatedOn: '2024-11-20',
    },
    {
      id: 'utd-apl-dx',
      name: 'UpToDate: Clinical manifestations, pathologic features, and diagnosis of acute promyelocytic leukemia in adults',
      url: 'https://www.uptodate.com/contents/clinical-manifestations-pathologic-features-and-diagnosis-of-acute-promyelocytic-leukemia-in-adults',
      checkedOn: '2026-12-22',
      updatedOn: '2026-11-12',
    },
    {
      id: 'utd-dic',
      name: 'UpToDate: Evaluation and management of disseminated intravascular coagulation (DIC) in adults',
      url: 'https://www.uptodate.com/contents/evaluation-and-management-of-disseminated-intravascular-coagulation-dic-in-adults',
      checkedOn: '2026-12-22',
      updatedOn: '2026-11-02',
    },
    {
      id: 'eln',
      name: 'ELN 2019: Management of acute promyelocytic leukemia, updated recommendations (Blood 2019;133:1630)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6509567/',
      checkedOn: '2026-12-22',
    },
    {
      id: 'ema-ato',
      name: 'EMA product information: Trisenox (arsenic trioxide)',
      url: 'https://www.ema.europa.eu/en/documents/product-information/trisenox-epar-product-information_en.pdf',
      checkedOn: '2026-12-23',
    },
    {
      id: 'eviq',
      name: 'eviQ 1941: Acute promyelocytic leukaemia, standard risk induction, version 4 (archived copy of 5 December 2025)',
      url: 'https://web.archive.org/web/20251205083225/https://www.eviq.org.au/haematology-and-bmt/leukaemias/acute-promyelocytic-leukaemia/1941-standard-risk-chemotherapy-free-induction',
      checkedOn: '2026-12-23',
    },
    {
      id: 'isth-al',
      name: 'ISTH SSC 2020: Management of hemostatic complications in acute leukemia (J Thromb Haemost 2020;18:3174)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7909744/',
      checkedOn: '2026-12-22',
    },
    {
      id: 'isth-2025',
      name: 'ISTH SSC 2025: Updated definition and scoring of disseminated intravascular coagulation (J Thromb Haemost 2025;23:2356)',
      url: 'https://www.jthjournal.org/article/S1538-7836(25)00220-X/fulltext',
      checkedOn: '2026-12-22',
    },
    {
      id: 'bsh',
      name: 'British Committee for Standards in Haematology 2009: Diagnosis and management of disseminated intravascular coagulation (Br J Haematol 2009;145:24)',
      url: 'https://onlinelibrary.wiley.com/doi/full/10.1111/j.1365-2141.2009.07600.x',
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
      id: 'oxford',
      name: 'NSSG Oxford Haematology: ML.31 Emergency ATRA, version 2.1 (September 2026)',
      url: 'https://nssg.oxford-haematology.org.uk/myeloid/protocols/ML-31-ATRA.pdf',
      checkedOn: '2026-12-22',
    },
    {
      id: 'label',
      name: 'FDA label: Tretinoin capsules (Major Pharmaceuticals)',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=045258e2-5efb-4147-bf74-4c43af04dccc',
      checkedOn: '2026-12-22',
      updatedOn: '2026-05-26',
    },
    {
      id: 'utd-ds',
      name: 'UpToDate: Differentiation syndrome associated with treatment of acute leukemia',
      url: 'https://www.uptodate.com/contents/differentiation-syndrome-associated-with-treatment-of-acute-leukemia',
      checkedOn: '2026-12-22',
      updatedOn: '2025-11-19',
    },
    {
      id: 'utd-cryo',
      name: 'UpToDate: Cryoprecipitate and fibrinogen concentrate',
      url: 'https://www.uptodate.com/contents/cryoprecipitate-and-fibrinogen-concentrate',
      checkedOn: '2026-12-22',
      updatedOn: '2026-05-27',
    },
    {
      id: 'utd-plasma',
      name: 'UpToDate: Clinical use of plasma components',
      url: 'https://www.uptodate.com/contents/clinical-use-of-plasma-components',
      checkedOn: '2026-12-22',
      updatedOn: '2026-07-30',
    },
    {
      id: 'utd-plt',
      name: 'UpToDate: Platelet transfusion: Indications, ordering, and associated risks',
      url: 'https://www.uptodate.com/contents/platelet-transfusion-indications-ordering-and-associated-risks',
      checkedOn: '2026-12-22',
      updatedOn: '2026-12-07',
    },
    {
      id: 'utd-ich',
      name: 'UpToDate: Spontaneous intracerebral hemorrhage: Acute treatment and prognosis',
      url: 'https://www.uptodate.com/contents/spontaneous-intracerebral-hemorrhage-acute-treatment-and-prognosis',
      checkedOn: '2026-12-22',
      updatedOn: '2026-12-14',
    },
    {
      id: 'register',
      name: 'Державний реєстр лікарських засобів України, вивантаження drlz.com.ua від 22.12.2026',
      url: 'https://data.gov.ua/dataset/fded13b8-4e2c-4c48-bf14-65d0e3106463',
      checkedOn: '2026-12-22',
    },
  ],
}

export default entry
