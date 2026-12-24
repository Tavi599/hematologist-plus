import { routes } from '../../../app/routes'
import { text, type Emergency, type Point } from '../types'

const point = (uk: string, en: string, sources: string[], grade?: string): Point => ({
  text: text(uk, en),
  sources,
  ...(grade !== undefined && { grade }),
})

/**
 * Adrenaline strength: Ukrainian ampoules are labelled 1.82 mg/mL, which is the tartrate salt and
 * equals 1 mg/mL of adrenaline. Volumes below are for that 1 mg/mL. Never compute them from 1.82.
 */
const entry: Emergency = {
  id: 'transfusion-reactions',
  group: 'transfusion',
  title: text('Гострі реакції на переливання крові', 'Acute transfusion reactions'),
  summary: text(
    'Це будь-який новий симптом під час переливання еритроцитів, тромбоцитів чи плазми або протягом 24 годин після нього. Небезпечні реакції часто починаються так само, як безневинні: з гарячки чи ознобу. Тому за будь-якого нового симптому переливання спершу зупиняють, а потім з’ясовують причину.',
    'This is any new symptom during a transfusion of red cells, platelets or plasma, or within 24 hours after it. Dangerous reactions often begin just like harmless ones, with fever or chills. So with any new symptom the transfusion is stopped first and the cause is worked out next.',
  ),
  keywords: [
    'трансфузійна реакція',
    'посттрансфузійна реакція',
    'реакція на переливання',
    'гемотрансфузійна реакція',
    'гострий гемоліз',
    'гемотрансфузійний шок',
    'несумісна кров',
    'анафілаксія',
    'кропив’янка',
    'адреналін',
    'перевантаження рідиною',
    'TRALI',
    'TACO',
    'transfusion reaction',
    'haemolytic reaction',
    'hemolytic reaction',
    'febrile non-haemolytic reaction',
    'FNHTR',
    'AHTR',
    'septic transfusion reaction',
    'circulatory overload',
    'acute lung injury',
    'TA-GVHD',
  ],
  suspect: [
    point(
      'Гарячка, озноб або дрож, задишка, низький чи, навпаки, високий тиск, висип, свербіж, біль у попереку, грудях або вздовж вени, темна чи червона сеча. Зважайте й на раптову тривогу хворого, коли йому здається, що зараз станеться щось страшне: так може починатися тяжка реакція.',
      'Fever, chills or rigors, breathlessness, low or, on the contrary, high blood pressure, rash, itching, pain in the back, chest or along the vein, dark or red urine. Take sudden anxiety and a sense of doom seriously too: a severe reaction can begin this way.',
      ['utd', 'bsh'],
    ),
    point(
      'Багато найтяжчих реакцій виникає в перші 15 хвилин, тому на початку переливання будьте поруч із хворим.',
      'Many of the most severe reactions appear within the first 15 minutes, so stay near the patient at the start.',
      ['utd'],
    ),
    point(
      'Хворий під наркозом або непритомний не поскаржиться. Єдиними ознаками гемолізу в нього можуть бути кровоточивість із місць уколів або червона сеча.',
      'A patient under anaesthesia or unconscious cannot complain. Oozing from puncture sites or red urine may be the only signs of haemolysis.',
      ['utd'],
    ),
    point(
      'Найчастіші реакції легкі: алергічна буває при 1–3 % переливань тромбоцитів і плазми, гарячкова без гемолізу — приблизно при 1 % переливань. Перевантаження рідиною трапляється приблизно при 1 % переливань, але у США саме воно найчастіше призводить до смерті від переливання.',
      'The commonest reactions are mild: allergy follows 1–3% of platelet and plasma transfusions, and a febrile reaction without haemolysis about 1% of transfusions. Circulatory overload follows about 1% of transfusions, but in the United States it is the commonest cause of death from transfusion.',
      ['utd', 'utd-taco'],
    ),
  ],
  criteria: [
    point(
      'Гарячкою вважають температуру понад 38 °C, якщо вона піднялася більш ніж на 1 °C від початкової.',
      'Fever means a temperature above 38 °C that has risen by more than 1 °C from the starting value.',
      ['utd'],
    ),
    point(
      'Легка реакція за британською настановою: температура від 38 до 39 °C із підвищенням на 1–2 °C, або свербіж чи висип, і більше жодних ознак.',
      'A mild reaction in the British guideline: a temperature from 38 up to 39 °C with a rise of 1–2 °C, or itching or a rash, and no other features.',
      ['bsh'],
    ),
    point(
      'Гарячкова реакція середньої тяжкості: температура 39 °C і вище, або підвищення на 2 °C і більше, або озноб, дрож, біль у м’язах, нудота чи блювання. Якщо це не минає, думайте про гемоліз або бактерії в контейнері.',
      'A moderate febrile reaction: a temperature of 39 °C or more, a rise of 2 °C or more, or chills, rigors, muscle pain, nausea or vomiting. If this is sustained, think of haemolysis or bacteria in the bag.',
      ['bsh'],
      'BSH 1C',
    ),
    point(
      'Гостре перевантаження кровообігу (TACO) виникає під час переливання або протягом 12 годин після нього. Для діагнозу потрібні щонайменше три ознаки з чотирьох: гостра або наростаюча дихальна недостатність; набряк легень за оглядом чи знімком; підвищений натрійуретичний пептид (BNP або NT-proBNP); зміни кровообігу, яких не пояснити інакше, наприклад підвищений центральний венозний тиск.',
      'Transfusion-associated circulatory overload (TACO) appears during the transfusion or within 12 hours after it. The diagnosis needs at least three of four features: acute or worsening respiratory distress; pulmonary oedema on examination or imaging; a raised natriuretic peptide (BNP or NT-proBNP); cardiovascular changes with no other explanation, such as a raised central venous pressure.',
      ['utd-taco'],
    ),
    point(
      'Гостре ушкодження легень після переливання (TRALI) виникає під час переливання або протягом 6 годин після нього. Ознаки: насичення крові киснем 90 % або нижче на повітрі чи співвідношення PaO₂/FiO₂ менше ніж 300, затемнення в обох легенях і відсутність перевантаження серця, яке пояснювало б набряк.',
      'Transfusion-related acute lung injury (TRALI) appears during the transfusion or within 6 hours after it. The features are an oxygen saturation of 90% or less on room air or a PaO₂/FiO₂ ratio below 300, shadowing in both lungs, and no cardiac overload to explain the oedema.',
      ['utd-trali'],
    ),
    point(
      'Гіпотензивна реакція: систолічний тиск упав щонайменше на 30 мм рт. ст. і став 80 мм рт. ст. або нижчим, а інші причини виключено. UpToDate бере межу нижче 80. Зазвичай це стається в перші 10–15 хвилин, і тиск відновлюється, щойно переливання зупинили.',
      'A hypotensive reaction: the systolic pressure has fallen by at least 30 mmHg, to 80 mmHg or lower, with other causes excluded. UpToDate sets the limit at below 80. It usually happens in the first 10–15 minutes, and the pressure recovers once the transfusion is stopped.',
      ['bsh', 'utd'],
    ),
  ],
  workup: [
    point(
      'При помірній чи тяжкій реакції візьміть загальний аналіз крові, креатинін, калій і печінкові проби. Якщо є лише свербіж або кропив’янка, аналізи не потрібні.',
      'In a moderate or severe reaction take a full blood count, creatinine, potassium and liver tests. If there is only itching or hives, no tests are needed.',
      ['bsh', 'utd'],
    ),
    point(
      'При гарячці, болю, низькому тиску або темній сечі відправте до лікарняного банку крові контейнер разом із системою та нову пробу крові хворого. Кров беріть з іншої руки, щоб у пробірку не потрапило те, що переливали. Там повторять групу крові в пробах до і після переливання, пробу на сумісність і пошук антитіл та зроблять прямий антиглобуліновий тест (пробу Кумбса).',
      'With fever, pain, low blood pressure or dark urine send the hospital blood bank the bag with its giving set and a new blood sample from the patient. Take it from the other arm, so that the transfused fluid does not get into the tube. They will repeat the blood group on the samples from before and after the transfusion, the crossmatch and the antibody screen, and do a direct antiglobulin (Coombs) test.',
      ['utd', 'utd-ahtr', 'bsh'],
    ),
    point(
      'Від’ємна проба Кумбса гемолізу не виключає: якщо зруйнувалися майже всі перелиті еритроцити, антитіла вже немає на чому виявити.',
      'A negative Coombs test does not rule haemolysis out: if nearly all the transfused red cells have been destroyed, there is nothing left to carry the antibody.',
      ['utd-ahtr'],
    ),
    point(
      'Ознаки гемолізу: рожева чи коричнева плазма після центрифугування, гемоглобін у сечі, низький гаптоглобін, висока лактатдегідрогеназа, високий непрямий білірубін. Гемоглобін повторюйте, бо він може падати й далі.',
      'Signs of haemolysis: pink or brown plasma after spinning, haemoglobin in the urine, low haptoglobin, raised lactate dehydrogenase, raised indirect bilirubin. Repeat the haemoglobin, because it can go on falling.',
      ['utd-ahtr'],
    ),
    point(
      'Згортання крові: протромбіновий час, активований частковий тромбопластиновий час, фібриноген, D-димер, тромбоцити. Гострий гемоліз може спричинити дисеміноване внутрішньосудинне згортання.',
      'Coagulation: prothrombin time, activated partial thromboplastin time, fibrinogen, D-dimer, platelets. Acute haemolysis can cause disseminated intravascular coagulation.',
      ['utd-ahtr'],
    ),
    point(
      'При підозрі на бактерії в контейнері візьміть дві пари флаконів крові хворого на посів (аеробний і анаеробний у кожній), а контейнер відправте на мікроскопію з фарбуванням за Грамом і на посів.',
      'If bacteria in the bag are suspected, take two sets of blood cultures from the patient (an aerobic and an anaerobic bottle in each), and send the bag for a Gram stain and culture.',
      ['utd-sepsis'],
    ),
    point(
      'При задишці, яку не пояснює алергія, зробіть знімок легень. Натрійуретичний пептид (BNP або NT-proBNP) допомагає відрізнити перевантаження рідиною від ушкодження легень: при перевантаженні він підвищений.',
      'With breathlessness that allergy does not explain, do a chest X-ray. The natriuretic peptide (BNP or NT-proBNP) helps to tell circulatory overload from lung injury: in overload it is raised.',
      ['bsh', 'utd-taco', 'utd-trali'],
    ),
    point(
      'Після анафілаксії можна визначити триптазу в крові: одразу, через 1–2 години і через 24 години. Також перевірте імуноглобулін A, бо його нестача могла спричинити реакцію.',
      'After anaphylaxis the serum tryptase can be measured: at once, at 1–2 hours and at 24 hours. Check immunoglobulin A too, as its deficiency may have caused the reaction.',
      ['bsh', 'utd-allergy'],
    ),
  ],
  algorithm: [
    {
      id: 'stop',
      title: text(
        'Зупиніть переливання і збережіть доступ до вени',
        'Stop the transfusion and keep the vein open',
      ),
      timing: text('негайно, за будь-якого симптому', 'at once, for any symptom'),
      actions: [
        point(
          'Перекрийте систему й від’єднайте контейнер разом із нею. Нічого не викидайте: вони потрібні для дослідження.',
          'Clamp the line and disconnect the bag together with the giving set. Throw nothing away: both are needed for the investigation.',
          ['utd', 'bsh'],
        ),
        point(
          'Катетер у вені залиште. Під’єднайте до нього нову систему з 0,9 % натрію хлоридом.',
          'Leave the cannula in the vein. Connect a new giving set with 0.9% sodium chloride to it.',
          ['utd', 'bsh'],
          'BSH 1C',
        ),
        point(
          'Оцініть, чи вільні дихальні шляхи, як хворий дихає і який у нього кровообіг. Виміряйте температуру, пульс, частоту дихання, артеріальний тиск і насичення крові киснем. Далі стежте за діурезом.',
          'Assess the airway, breathing and circulation. Measure temperature, pulse, breathing rate, blood pressure and oxygen saturation. From then on watch the urine output.',
          ['bsh', 'utd', 'memo'],
        ),
        point(
          'Звірте прізвище хворого і його групу крові з етикеткою контейнера й документами. Огляньте контейнер: чи не змінився колір, чи немає бульбашок або згустків.',
          'Check the patient’s name and blood group against the label on the bag and the documents. Look at the bag for a change of colour, bubbles or clumps.',
          ['utd', 'bsh'],
        ),
        point(
          'Одразу зателефонуйте до лікарняного банку крові. Якщо контейнери переплутали, кров, призначену вашому хворому, просто зараз можуть переливати іншому.',
          'Phone the hospital blood bank at once. If two bags were swapped, the blood meant for your patient may be going into someone else right now.',
          ['utd', 'memo'],
        ),
        point(
          'Не чекайте результатів аналізів, щоб почати лікування.',
          'Do not wait for test results before treating.',
          ['bsh'],
          'BSH 1C',
        ),
        point(
          'Якщо тиск низький через масивну кровотечу, подумайте, чи не в ній причина: тоді продовжити переливання може означати врятувати життя.',
          'If the pressure is low during major bleeding, consider whether the bleeding is the cause: continuing the transfusion may then save the patient’s life.',
          ['bsh'],
          'BSH 1C',
        ),
      ],
    },
    {
      id: 'sort',
      title: text(
        'Визначте реакцію за головним симптомом',
        'Tell the reaction by its main symptom',
      ),
      timing: text('одразу біля ліжка', 'straight away at the bedside'),
      actions: [
        point(
          'Спершу шукайте те, від чого хворий може швидко загинути: анафілаксію, гемоліз, сепсис, ураження легень. Одразу дві реакції теж можливі.',
          'Look first for what can kill quickly: anaphylaxis, haemolysis, sepsis, lung injury. Two reactions at once are possible too.',
          ['utd', 'utd-trali'],
        ),
      ],
      branches: [
        {
          condition: text(
            'Набряк обличчя, губ чи язика, свистяче дихання або раптове падіння тиску',
            'Swelling of the face, lips or tongue, wheezing, or a sudden fall in blood pressure',
          ),
          actions: [
            point(
              'Думайте про анафілаксію. Гарячки при ній зазвичай немає, а висип може бути відсутній.',
              'Think of anaphylaxis. There is usually no fever, and a rash may be absent.',
              ['utd', 'utd-allergy'],
            ),
          ],
          next: 'anaphylaxis',
        },
        {
          condition: text(
            'Біль у попереку чи вздовж вени, темна сеча, кровоточивість або контейнер не того хворого',
            'Pain in the back or along the vein, dark urine, oozing, or the wrong bag',
          ),
          actions: [
            point(
              'Думайте про гострий гемоліз. Гарячка, біль у попереку й червона сеча рідко бувають усі разом, іноді є лише гарячка з ознобом.',
              'Think of acute haemolysis. Fever, back pain and red urine rarely come together; sometimes there is only fever with chills.',
              ['utd-ahtr'],
            ),
          ],
          next: 'haemolysis',
        },
        {
          condition: text(
            'Температура понад 39 °C або підвищення більш ніж на 2 °C, дрож, низький тиск',
            'Temperature above 39 °C or a rise of more than 2 °C, rigors, low blood pressure',
          ),
          actions: [
            point(
              'Думайте про бактерії в контейнері, особливо якщо переливали тромбоцити: їх зберігають за кімнатної температури, і бактерії там розмножуються. Водночас перевірте, чи немає гемолізу.',
              'Think of bacteria in the bag, above all with platelets: they are stored at room temperature, where bacteria multiply. Check for haemolysis at the same time.',
              ['utd-sepsis', 'utd'],
            ),
          ],
          next: 'sepsis',
        },
        {
          condition: text(
            'Головне — задишка або низьке насичення крові киснем',
            'Breathlessness or low oxygen saturation is the main problem',
          ),
          actions: [
            point(
              'Якщо немає ознак алергії, вибирайте між перевантаженням рідиною та ушкодженням легень. Пам’ятайте також про інфаркт міокарда й тромбоемболію легеневої артерії.',
              'Without signs of allergy the choice is between circulatory overload and lung injury. Bear in mind myocardial infarction and pulmonary embolism too.',
              ['utd', 'utd-trali'],
            ),
          ],
          next: 'lungs',
        },
        {
          condition: text(
            'Лише свербіж чи висип, лише помірна гарячка або лише низький тиск',
            'Only itching or a rash, only a moderate fever, or only low blood pressure',
          ),
          actions: [
            point(
              'Це може бути легка реакція, але такий висновок роблять, коли небезпечні причини виключено.',
              'This may be a mild reaction, but that conclusion is reached only once the dangerous causes are excluded.',
              ['utd'],
            ),
          ],
          next: 'mild',
        },
      ],
    },
    {
      id: 'anaphylaxis',
      title: text('Анафілаксія: адреналін у стегно', 'Anaphylaxis: adrenaline into the thigh'),
      timing: text('негайно', 'at once'),
      actions: [
        point(
          'Введіть адреналін у м’яз, у передньобокову поверхню середини стегна: 0,5 мг, тобто 0,5 мл розчину 1 мг/мл (1:1000). Це доза для дорослого з масою понад 50 кг. Якщо маса менша, рахуйте 0,01 мг/кг.',
          'Give adrenaline into the muscle of the anterolateral mid-thigh: 0.5 mg, that is 0.5 mL of the 1 mg/mL (1:1000) solution. This is the dose for an adult above 50 kg. For a lighter patient work out 0.01 mg/kg.',
          ['utd', 'utd-ana', 'bsh'],
          'BSH 1A',
        ),
        point(
          'Якщо не стало краще, повторюйте цю дозу кожні 5 хвилин. UpToDate дає проміжок 5–15 хвилин, а за потреби й коротший.',
          'If there is no improvement, repeat the dose every 5 minutes. UpToDate gives an interval of 5–15 minutes, or shorter if needed.',
          ['bsh', 'utd', 'utd-ana'],
        ),
        point(
          'Низькі тромбоцити чи погане згортання крові не є причиною відмовитися від уколу в м’яз: анафілаксія небезпечніша за гематому.',
          'Low platelets or poor clotting are no reason to withhold the injection into the muscle: anaphylaxis is more dangerous than a haematoma.',
          ['bsh', 'utd-allergy'],
          'BSH 1A',
        ),
        point(
          'Покладіть хворого й підніміть йому ноги, якщо тиск низький. Не саджайте його різко. Якщо ж набрякла гортань або важко дихати, лежати може бути гірше: дайте зручне положення.',
          'Lay the patient flat with the legs raised if the pressure is low. Do not sit them up suddenly. If the upper airway is swollen or breathing is hard, lying flat may make it worse: let them take the position that is easiest.',
          ['utd-ana'],
        ),
        point(
          'Дайте кисень. При низькому тиску швидко введіть у вену 1–2 л 0,9 % натрію хлориду, стежачи, чи не з’являється перевантаження. Британська настанова починає з 500–1000 мл.',
          'Give oxygen. With low blood pressure give 1–2 L of 0.9% sodium chloride quickly into a vein, watching for overload. The British guideline starts with 500–1000 mL.',
          ['utd-ana', 'bsh'],
        ),
        point(
          'Свистяче дихання, яке лишається після адреналіну, лікуйте інгаляціями сальбутамолу. Антигістамінні дають лише потім, від свербежу та висипу. Адреналіну вони не замінюють.',
          'Treat wheezing that persists after adrenaline with inhaled salbutamol. Antihistamines come only later, for itching and rash. They do not replace adrenaline.',
          ['bsh', 'utd'],
        ),
        point(
          'Цей контейнер більше не переливайте, навіть якщо симптоми минули. Коли стан стабілізується, перейдіть до кроку 8.',
          'Do not give this bag again, even if the symptoms have gone. Once the patient is stable, go on to step 8.',
          ['utd', 'utd-allergy'],
        ),
      ],
    },
    {
      id: 'haemolysis',
      title: text(
        'Гострий гемоліз: захистіть нирки й підтримайте тиск',
        'Acute haemolysis: protect the kidneys and support the pressure',
      ),
      timing: text('одразу, не чекаючи аналізів', 'at once, before the results'),
      actions: [
        point(
          'Почніть 0,9 % натрію хлорид у вену, зазвичай 100–200 мл/год. Мета — діурез понад 1 мл/кг на годину або 100–200 мл/год, щоб гемоглобін зі зруйнованих еритроцитів не ушкодив нирки.',
          'Start 0.9% sodium chloride into a vein, usually 100–200 mL/hour. The aim is a urine output above 1 mL/kg an hour, or 100–200 mL/hour, so that the haemoglobin from the destroyed red cells does not damage the kidneys.',
          ['utd-ahtr'],
        ),
        point(
          'Щоб підтримати діурез, часто додають фуросемід, особливо коли є ризик перевантаження рідиною. Вводьте його лише тоді, коли тиск достатній.',
          'Furosemide is often added to keep the urine flowing, above all when there is a risk of overload. Give it only while the pressure is adequate.',
          ['utd', 'utd-ahtr'],
        ),
        point(
          'Якщо тиск низький попри рідину, потрібні вазопресори, тож викличте реаніматолога.',
          'If the pressure stays low despite fluids, vasopressors are needed, so call intensive care.',
          ['utd-ahtr', 'bsh'],
        ),
        point(
          'Під’єднайте кардіомонітор і перевірте калій: зруйновані еритроцити віддають його в кров, і може виникнути небезпечна аритмія.',
          'Connect a cardiac monitor and check the potassium: destroyed red cells release it into the blood, and a dangerous arrhythmia can follow.',
          ['utd-ahtr'],
        ),
        point(
          'Якщо при дисемінованому внутрішньосудинному згортанні є кровотеча, переливайте потрібні компоненти крові, але лише після повторної перевірки групи й сумісності.',
          'If there is bleeding with disseminated intravascular coagulation, give the blood components that are needed, but only after the group and compatibility have been checked again.',
          ['utd-ahtr'],
        ),
        point(
          'Цей контейнер більше не переливайте за жодних умов. Коли стан стабілізується, перейдіть до кроку 8.',
          'Never give this bag again, under any conditions. Once the patient is stable, go on to step 8.',
          ['utd-ahtr', 'utd'],
        ),
      ],
      branches: [
        {
          condition: text(
            'Проба Кумбса від’ємна, а кров перегріли, змішали з несумісним розчином або зруйнували механічно',
            'Coombs test negative, and the blood was overheated, mixed with a wrong fluid or damaged mechanically',
          ),
          actions: [
            point(
              'Це гемоліз не через антитіла. Вводьте 0,9 % натрію хлорид 500 мл/год або стільки, скільки витримує хворий, доки сеча не звільниться від гемоглобіну.',
              'This is haemolysis without antibodies. Give 0.9% sodium chloride at 500 mL/hour, or as much as the patient tolerates, until the urine is clear of haemoglobin.',
              ['utd'],
            ),
          ],
          next: 'after',
        },
      ],
    },
    {
      id: 'sepsis',
      title: text(
        'Бактерії в контейнері: посіви й одразу антибіотики',
        'Bacteria in the bag: cultures, then antibiotics at once',
      ),
      timing: text('негайно після посівів', 'immediately after the cultures'),
      actions: [
        point(
          'Візьміть кров на посів і одразу після цього почніть антибіотики широкого спектра. Результатів не чекайте.',
          'Take blood cultures and start broad-spectrum antibiotics straight after them. Do not wait for the results.',
          ['utd-sepsis', 'bsh'],
        ),
        point(
          'UpToDate радить ванкоміцин разом із піперациліном/тазобактамом або цефепімом. Британська настанова — той антибіотик, яким у вашій лікарні лікують сепсис при нейтропенії. Дози ці джерела не наводять, вони є на сторінці про гарячку при нейтропенії.',
          'UpToDate advises vancomycin with piperacillin/tazobactam or cefepime. The British guideline advises the regimen your hospital uses for sepsis in neutropenia. These sources give no doses; they are on the page about fever in neutropenia.',
          ['utd-sepsis', 'bsh'],
        ),
        point(
          'Низький тиск лікуйте рідиною та вазопресорами разом із реаніматологом. Поки гемоліз не виключено, ведіть хворого так, ніби він теж є.',
          'Treat low blood pressure with fluids and vasopressors together with intensive care. Until haemolysis is excluded, manage the patient as if it were present too.',
          ['utd-sepsis', 'utd'],
        ),
        point(
          'Скажіть банку крові про свою підозру. Там мають вилучити всі інші компоненти від цього донора, щоб їх не перелили іншим хворим. Далі перейдіть до кроку 8.',
          'Tell the blood bank what you suspect. They must withdraw every other component from this donor, so that no other patient receives them. Then go on to step 8.',
          ['utd-sepsis', 'mozua'],
        ),
      ],
      branches: [
        {
          condition: text(
            'Симптомів немає, але пізніше повідомили про ріст бактерій у контейнері',
            'No symptoms, but growth from the bag is reported later',
          ),
          actions: [
            point(
              'Рішення індивідуальне, бо бактерії могли потрапити в пробу випадково. При нейтропенії стежте уважніше й візьміть посіви крові. Антибіотики можна почати, не чекаючи їхнього результату.',
              'The decision is individual, as the growth may come from contamination of the sample. In neutropenia watch more closely and take blood cultures. Antibiotics may be started before their result.',
              ['utd-sepsis'],
            ),
          ],
          next: 'after',
        },
      ],
    },
    {
      id: 'lungs',
      title: text(
        'Задишка: з’ясуйте, це надлишок рідини чи ушкодження легень',
        'Breathlessness: find out whether it is overload or lung injury',
      ),
      timing: text('одразу', 'at once'),
      actions: [
        point(
          'Дайте кисень. Якщо його замало, потрібна неінвазивна вентиляція, а в тяжких випадках — інтубація. Викличте реаніматолога рано: при ушкодженні легень штучна вентиляція потрібна 70–80 % хворих.',
          'Give oxygen. If it is not enough, non-invasive ventilation is needed, and in severe cases intubation. Call intensive care early: with lung injury 70–80% of patients need mechanical ventilation.',
          ['utd-trali', 'utd-taco'],
        ),
        point(
          'Перш ніж вводити діуретик, подивіться на тиск, температуру й шийні вени. При перевантаженні рідини в судинах забагато, тому діуретик допомагає. При ушкодженні легень антитіла донора активують нейтрофіли, судини легень стають проникними, а рідини в руслі, навпаки, часто бракує. Тоді діуретик лише знизить тиск.',
          'Before giving a diuretic look at the blood pressure, the temperature and the neck veins. In overload there is too much fluid in the vessels, so a diuretic helps. In lung injury the donor’s antibodies activate neutrophils and the lung vessels become leaky, while the circulation itself is often short of fluid. A diuretic then only lowers the pressure.',
          ['utd-trali', 'utd-taco'],
        ),
      ],
      branches: [
        {
          condition: text(
            'Перевантаження рідиною: високий тиск, набряклі шийні вени, гарячки зазвичай немає',
            'Circulatory overload: high blood pressure, distended neck veins, usually no fever',
          ),
          actions: [
            point(
              'Посадіть хворого й дайте кисень, якщо насичення нижче 90 %.',
              'Sit the patient up and give oxygen if the saturation is below 90%.',
              ['utd-taco'],
            ),
            point(
              'Введіть фуросемід у вену. Якщо хворий важко дихає і раніше не приймав діуретиків, UpToDate при набряку легень починає з 40–100 мг, а без дихальної недостатності — з 20–40 мг.',
              'Give furosemide into a vein. In pulmonary oedema UpToDate starts with 40–100 mg if the patient is in respiratory distress and has not been taking diuretics, and with 20–40 mg if there is no respiratory distress.',
              ['utd-taco', 'utd-hf'],
            ),
            point(
              'Частіше це буває в людей старших за 60 років, із хворобою серця чи нирок, із малою масою тіла або після швидкого переливання великого об’єму.',
              'It is more common in people over 60, with heart or kidney disease, with a low body weight, or after a large volume given fast.',
              ['utd-taco'],
            ),
          ],
          next: 'after',
        },
        {
          condition: text(
            'Ушкодження легень: низький тиск, гарячка, рожева піна, серце звичайного розміру',
            'Lung injury: low blood pressure, fever, pink froth, a heart of normal size',
          ),
          actions: [
            point(
              'Основа лікування — кисень і підтримка дихання. Низький тиск лікуйте рідиною та вазопресорами.',
              'Oxygen and breathing support are the mainstay. Treat low blood pressure with fluids and vasopressors.',
              ['utd-trali'],
            ),
            point(
              'Діуретиків зазвичай не давайте. Їх можна обережно спробувати, лише якщо кровообіг стабільний, а кисню в крові стійко бракує.',
              'Do not give diuretics as a rule. They can be tried with care only if the circulation is stable and the hypoxaemia persists.',
              ['utd-trali'],
            ),
            point(
              'Глюкокортикоїди як звичайний захід не радять.',
              'Glucocorticoids are not advised as a routine measure.',
              ['utd-trali'],
            ),
            point(
              'Цей контейнер більше не переливайте. Обов’язково повідомте банк крові: донора перевірять на антитіла, щоб його кров не зашкодила іншим.',
              'Do not give this bag again. Be sure to tell the blood bank: the donor will be tested for antibodies, so that their blood harms no one else.',
              ['utd-trali'],
            ),
          ],
          next: 'after',
        },
      ],
    },
    {
      id: 'mild',
      title: text(
        'Легка реакція: спершу переконайтеся, що вона справді легка',
        'Mild reaction: first make sure it really is mild',
      ),
      timing: text('пауза 15–30 хвилин', 'a pause of 15–30 minutes'),
      actions: [
        point(
          'Не відходьте від хворого й повторюйте вимірювання. Якщо з’явилися задишка, низький тиск, біль чи дрож, поверніться до кроку 2.',
          'Stay with the patient and repeat the measurements. If breathlessness, low blood pressure, pain or rigors appear, go back to step 2.',
          ['utd', 'bsh'],
        ),
      ],
      branches: [
        {
          condition: text('Лише кропив’янка або свербіж', 'Only hives or itching'),
          actions: [
            point(
              'Зробіть паузу на 15–30 хвилин. Від свербежу UpToDate дає дифенгідрамін (Димедрол) 25–50 мг всередину або у вену. За українською інструкцією у вену його вводять лише краплинно.',
              'Pause for 15–30 minutes. For the itching UpToDate gives diphenhydramine 25–50 mg by mouth or into a vein. The Ukrainian label allows the vein only as a drip.',
              ['utd', 'utd-allergy', 'dimedrol-label'],
            ),
            point(
              'Якщо свербіж і висип повністю минули, а інших симптомів немає, той самий контейнер можна переливати далі. Закінчити треба за 4 години від початку переливання.',
              'If the itching and rash have gone completely and there are no other symptoms, the same bag can be continued. It must be finished within 4 hours of the start.',
              ['utd', 'utd-allergy'],
            ),
          ],
          next: 'after',
        },
        {
          condition: text('Лише гарячка або озноб', 'Only fever or chills'),
          actions: [
            point(
              'Гарячкова реакція без гемолізу — це діагноз виключення. Доки банк крові не підтвердив, що помилки й гемолізу немає, вважайте, що гемоліз можливий: відправте аналізи й цей контейнер не переливайте.',
              'A febrile reaction without haemolysis is a diagnosis of exclusion. Until the blood bank confirms that there is no error and no haemolysis, take it that haemolysis is possible: send the tests and do not give this bag.',
              ['utd', 'utd-ahtr'],
            ),
            point(
              'Дайте парацетамол 500–1000 мг всередину. Перевірці на гемоліз він не заважає.',
              'Give paracetamol 500–1000 mg by mouth. It does not interfere with the tests for haemolysis.',
              ['bsh', 'utd'],
              'BSH 2C',
            ),
            point(
              'Якщо хворому лише жарко або мерзлякувато, а температура не піднялася більш ніж на 1 °C, спостерігайте 15–30 хвилин на 0,9 % натрію хлориді. Коли відчуття минуло, переливання можна повільно відновити.',
              'If the patient only feels warm or chilly and the temperature has not risen by more than 1 °C, observe for 15–30 minutes on 0.9% sodium chloride. Once the feeling has passed, the transfusion can be restarted slowly.',
              ['utd'],
            ),
          ],
          next: 'after',
        },
        {
          condition: text('Лише низький тиск', 'Only low blood pressure'),
          actions: [
            point(
              'Гіпотензивна реакція минає сама, щойно переливання зупинили, і особливих ліків зазвичай не потребує. Якщо тиск не відновився швидко, шукайте анафілаксію, гемоліз, сепсис, ушкодження легень або кровотечу.',
              'A hypotensive reaction passes by itself once the transfusion is stopped and usually needs no specific drugs. If the pressure does not recover quickly, look for anaphylaxis, haemolysis, sepsis, lung injury or bleeding.',
              ['utd', 'bsh'],
            ),
            point(
              'Запитайте, чи приймає хворий інгібітор ангіотензинперетворювального ферменту (наприклад, еналаприл або раміприл): він сповільнює розпад брадикініну, і така реакція стає ймовірнішою.',
              'Ask whether the patient takes an angiotensin-converting enzyme inhibitor (enalapril or ramipril, for example): it slows the breakdown of bradykinin and makes this reaction more likely.',
              ['utd', 'bsh'],
            ),
          ],
          next: 'after',
        },
      ],
    },
    {
      id: 'after',
      title: text(
        'Запишіть реакцію, повідомте й вирішіть, чи переливати далі',
        'Record and report the reaction, then decide on further blood',
      ),
      timing: text('того самого дня', 'the same day'),
      actions: [
        point(
          'Запишіть у медичну карту, коли почали переливання, коли з’явилися симптоми, коли його зупинили та які ліки хворий отримав. Ці відомості передайте разом із пробами.',
          'Record in the notes when the transfusion began, when the symptoms appeared, when it was stopped and which drugs the patient received. Send this information with the samples.',
          ['utd', 'utd-ahtr'],
        ),
        point(
          'За наказом МОЗ України № 2225 серйозну реакцію реєструють у карті стаціонарного хворого (форма 003/о) і повідомляють лікарняний банк крові. Банк крові того самого дня надсилає екстрене повідомлення до Держлікслужби й постачальника крові.',
          'Under order No. 2225 of the Ministry of Health of Ukraine a serious reaction is registered in the inpatient record (form 003/о) and the hospital blood bank is told. The blood bank sends an urgent notification to the State Service on Medicines and to the blood supplier the same day.',
          ['mozua'],
        ),
        point(
          'Якщо кров усе ще потрібна, вирішуйте разом із банком крові. Після гемолізу або нез’ясованої гарячки спершу повторюють групу, пошук антитіл і пробу на сумісність, а тоді беруть інший контейнер.',
          'If blood is still needed, decide together with the blood bank. After haemolysis or unexplained fever the group, antibody screen and crossmatch are repeated first, and then another bag is used.',
          ['utd', 'utd-ahtr'],
        ),
        point(
          'Після ушкодження легень можна переливати кров інших донорів, але не того, що спричинив реакцію. Після перевантаження переливайте меншими порціями й повільно, за потреби з діуретиком.',
          'After lung injury blood from other donors can be given, but not from the donor who caused it. After overload give smaller portions slowly, with a diuretic if needed.',
          ['utd-trali', 'utd-taco'],
        ),
        point(
          'Якщо після тяжкої алергії кров потрібна терміново, британська настанова допускає звичайні компоненти під безпосереднім наглядом, коли поруч усе готове для реанімації.',
          'If blood is needed urgently after a severe allergic reaction, the British guideline accepts standard components under direct observation with everything ready for resuscitation.',
          ['bsh'],
          'BSH 2C',
        ),
      ],
    },
  ],
  drugs: [
    {
      name: text('Адреналін (епінефрин) у м’яз', 'Adrenaline (epinephrine) into the muscle'),
      dose: text(
        '0,5 мг у м’яз стегна, тобто 0,5 мл розчину 1 мг/мл (1:1000), для дорослого з масою понад 50 кг. При меншій масі — 0,01 мг/кг. Не більше 0,5 мг за раз. За потреби повторюють кожні 5–15 хвилин.',
        '0.5 mg into the thigh muscle, that is 0.5 mL of the 1 mg/mL (1:1000) solution, for an adult above 50 kg. At a lower weight 0.01 mg/kg. No more than 0.5 mg at a time. Repeated every 5–15 minutes if needed.',
      ),
      note: text(
        'На українських ампулах по 1 мл написано 1,82 мг/мл. Це маса солі, епінефрину гідротартрату, і вона відповідає приблизно 1 мг адреналіну в 1 мл. Тож 0,5 мг — це пів ампули, 0,5 мл. Не перераховуйте об’єм із числа 1,82.',
        'Ukrainian 1 mL ampoules are labelled 1.82 mg/mL. That is the weight of the salt, epinephrine tartrate, and it corresponds to about 1 mg of adrenaline in 1 mL. So 0.5 mg is half an ampoule, 0.5 mL. Do not work the volume out from the figure 1.82.',
      ),
      sources: ['utd', 'utd-ana', 'bsh', 'adrenaline-label'],
    },
    {
      name: text(
        'Адреналін (епінефрин) у вену — лише для реаніматолога',
        'Adrenaline (epinephrine) into a vein: intensive care only',
      ),
      dose: text(
        'Насамперед інфузія: починають із 0,1 мкг/кг за хвилину. Болюс 0,05–0,1 мг, тобто 0,5–1 мл розчину 0,1 мг/мл (1:10 000), вводять повільно й лише тоді, коли серце от-от зупиниться, а інфузія ще не готова.',
        'An infusion comes first, started at 0.1 microgram/kg a minute. A bolus of 0.05–0.1 mg, that is 0.5–1 mL of the 0.1 mg/mL (1:10,000) solution, is given slowly and only when cardiac arrest is imminent and the infusion is not ready yet.',
      ),
      note: text(
        'Лише коли уколи в м’яз і рідина не допомогли, під кардіомонітором, і вводить лікар, який має такий досвід. Розчин 0,1 мг/мл удесятеро слабший за ампульний: одну ампулу 1 мл розводять до 10 мл.',
        'Only when injections into the muscle and fluids have failed, on a monitor and by a doctor experienced in it. The 0.1 mg/mL solution is ten times weaker than the ampoule: one 1 mL ampoule is made up to 10 mL.',
      ),
      sources: ['utd-ana', 'bsh'],
    },
    {
      name: text('Фуросемід при перевантаженні рідиною', 'Furosemide for circulatory overload'),
      dose: text(
        'У вену 40–100 мг, якщо є дихальна недостатність, або 20–40 мг, якщо її немає. Якщо хворий постійно приймає діуретик, вводять у 2–2,5 раза більше за його звичну дозу при дихальній недостатності та в 1,5–2 рази більше без неї.',
        'Into a vein, 40–100 mg with respiratory distress or 20–40 mg without it. In a patient already taking a diuretic, 2–2.5 times the usual dose with respiratory distress and 1.5–2 times without it.',
      ),
      note: text(
        'Дози взято з розділу UpToDate про гостру серцеву недостатність: розділ про перевантаження після переливання своєї дози для лікування не дає. Не вводьте при низькому тиску та при підозрі на ушкодження легень.',
        'The doses come from the UpToDate topic on acute heart failure: the topic on transfusion overload gives no treatment dose of its own. Do not give it with low blood pressure or suspected lung injury.',
      ),
      sources: ['utd-hf', 'utd-taco', 'utd-trali'],
      drugId: 'furosemide',
    },
    {
      name: text('Парацетамол', 'Paracetamol'),
      dose: text('500–1000 мг всередину.', '500–1000 mg by mouth.'),
      note: text(
        'Не замінюйте його аспірином: той порушує роботу тромбоцитів. Нестероїдні протизапальні засоби небезпечні при низьких тромбоцитах і поганій функції нирок.',
        'Do not replace it with aspirin, which impairs platelets. Non-steroidal anti-inflammatory drugs are risky with low platelets or poor kidney function.',
      ),
      sources: ['bsh', 'utd'],
      drugId: 'paracetamol',
    },
    {
      name: text('Дифенгідрамін (Димедрол)', 'Diphenhydramine'),
      dose: text(
        '25–50 мг всередину або у вену. За потреби повторюють через 15–30 хвилин, але не більше 100 мг за годину.',
        '25–50 mg by mouth or into a vein. Repeated after 15–30 minutes if needed, but no more than 100 mg in one hour.',
      ),
      note: text(
        'Українська інструкція дозволяє вводити його у вену лише краплинно: 20–50 мг у 100 мл 0,9 % натрію хлориду. Викликає сонливість, тож за кермо після нього не можна.',
        'The Ukrainian label allows it into a vein only as a drip: 20–50 mg in 100 mL of 0.9% sodium chloride. It causes drowsiness, so no driving afterwards.',
      ),
      sources: ['utd', 'dimedrol-label'],
      drugId: 'diphenhydramine',
    },
    {
      name: text(
        'Метилпреднізолон при кропив’янці, яка не минає',
        'Methylprednisolone for persistent hives',
      ),
      dose: text('125 мг у вену.', '125 mg into a vein.'),
      note: text(
        'UpToDate називає його для реакцій, які не минули після дифенгідраміну, і зазначає, що даних мало. Британська настанова радить не давати глюкокортикоїдів як звичайний захід. При анафілаксії адреналіну він не замінює.',
        'UpToDate names it for reactions that diphenhydramine has not settled and notes that the data are limited. The British guideline advises against routine glucocorticoids. In anaphylaxis it does not replace adrenaline.',
      ),
      sources: ['utd', 'bsh'],
      drugId: 'methylprednisolone',
    },
    {
      name: text('Фамотидин при кропив’янці, яка не минає', 'Famotidine for persistent hives'),
      dose: text('20 мг у вену.', '20 mg into a vein.'),
      note: text(
        'Його теж додають лише тоді, коли дифенгідраміну не вистачило.',
        'It too is added only when diphenhydramine was not enough.',
      ),
      sources: ['utd'],
      drugId: 'famotidine',
    },
    {
      name: text('Антибіотики при бактеріях у контейнері', 'Antibiotics for bacteria in the bag'),
      dose: null,
      note: text(
        'Ванкоміцин разом із піперациліном/тазобактамом або цефепімом. Дози дивіться на сторінці про гарячку при нейтропенії.',
        'Vancomycin with piperacillin/tazobactam or cefepime. See the page on fever in neutropenia for the doses.',
      ),
      sources: ['utd-sepsis', 'bsh'],
      drugId: 'piperacillin-tazobactam',
    },
  ],
  escalate: [
    point(
      'Викличте реаніматолога, якщо тиск не піднімається, хворому важко дихати, порушилася свідомість або анафілаксія не минає після адреналіну.',
      'Call intensive care if the pressure does not come up, breathing is difficult, consciousness is impaired, or anaphylaxis does not settle after adrenaline.',
      ['bsh', 'utd-ana', 'utd-trali'],
    ),
    point(
      'Покличте нефролога, якщо після гемолізу сечі стає мало або зростає калій.',
      'Call nephrology if the urine output falls or the potassium rises after haemolysis.',
      ['utd-ahtr'],
    ),
    point(
      'Після будь-якої серйозної реакції хворого з денного стаціонару часто доводиться госпіталізувати.',
      'After any serious reaction a day-hospital patient often has to be admitted.',
      ['utd'],
    ),
  ],
  avoid: [
    point(
      'Не відновлюйте переливання того самого контейнера, якщо підозрюєте гемоліз, анафілаксію, бактерії в контейнері або ушкодження легень.',
      'Do not resume the same bag if you suspect haemolysis, anaphylaxis, bacteria in the bag or lung injury.',
      ['utd'],
    ),
    point(
      'Не промивайте катетер через стару систему: разом із розчином хворий отримає ще кров, що лишилася в трубці.',
      'Do not flush the cannula through the old giving set: the patient would receive the blood left in the tubing.',
      ['utd', 'bsh'],
    ),
    point(
      'Не вводьте через систему для переливання ні розчину Рінгера лактату, ні глюкози. Кальцій у першому може спричинити згортання залишків крові, а глюкоза — їхній гемоліз.',
      'Do not run Ringer’s lactate or glucose through the transfusion line. The calcium in the first can clot the remaining blood, and glucose can haemolyse it.',
      ['utd-ahtr'],
    ),
    point(
      'Не списуйте гарячку на «звичайну реакцію», доки не перевірено документи й не виключено гемоліз.',
      'Do not put a fever down to “the usual reaction” until the documents have been checked and haemolysis excluded.',
      ['utd', 'utd-ahtr'],
    ),
    point(
      'Не давайте діуретик лише тому, що хворий задихається: при ушкодженні легень він може небезпечно знизити тиск.',
      'Do not give a diuretic just because the patient is breathless: in lung injury it can drop the pressure dangerously.',
      ['utd-trali'],
    ),
  ],
  monitoring: [
    point(
      'Гемоліз може виникнути й пізніше, від 24 годин до 28 днів, найчастіше за 1–2 тижні. Гемоглобін знову падає або не зростає, з’являються невисока гарячка й жовтяниця. Зробіть пробу Кумбса й пошук антитіл, стежте за гемоглобіном, а знайдене антитіло запишіть, щоб наступну кров добирали з його врахуванням.',
      'Haemolysis can also come later, from 24 hours to 28 days, most often at 1–2 weeks. The haemoglobin falls again or fails to rise, with a low fever and jaundice. Do a Coombs test and an antibody screen, follow the haemoglobin, and record the antibody found so that future blood is matched for it.',
      ['utd-ahtr'],
    ),
    point(
      'Гарячка, висип, пронос, зміни печінкових проб і падіння всіх клітин крові через 4–30 днів після переливання можуть означати, що лімфоцити донора атакують тканини хворого. Ця реакція «трансплантат проти хазяїна» майже завжди смертельна, тому найважливіше їй запобігти: хворим із групи ризику переливають лише опромінені компоненти. Видалення лейкоцитів фільтром їх не замінює.',
      'Fever, rash, diarrhoea, abnormal liver tests and a fall in all blood cells 4–30 days after a transfusion may mean that the donor’s lymphocytes are attacking the patient’s tissues. This graft-versus-host disease is almost always fatal, so it is prevented: patients at risk receive only irradiated components. Filtering out the white cells does not replace irradiation.',
      ['utd-gvhd'],
    ),
  ],
  prevention: [
    point(
      'Біля ліжка ще раз звірте особу хворого, групу крові й етикетку контейнера. Несумісну кров найчастіше переливають через те, що переплутали хворого, пробірку чи контейнер.',
      'At the bedside check once more the patient’s identity, the blood group and the label on the bag. Incompatible blood is most often given because the patient, the tube or the bag was mixed up.',
      ['utd-ahtr', 'utd-rbc'],
    ),
    point(
      'Перші 15 хвилин переливайте повільно: еритроцити 1–2 мл/хв, тромбоцити й плазму 2–5 мл/хв. Далі швидше, якщо хворий добре переносить. На один контейнер — не більше 4 годин.',
      'Go slowly for the first 15 minutes: red cells at 1–2 mL/min, platelets and plasma at 2–5 mL/min. Then faster if the patient tolerates it. No more than 4 hours for one bag.',
      ['utd-rbc', 'utd-taco'],
    ),
    point(
      'При ризику перевантаження переливайте по одному контейнеру, зі швидкістю близько 1 мл/кг на годину, і після кожного оглядайте хворого.',
      'At risk of overload give one bag at a time, at about 1 mL/kg an hour, and examine the patient after each.',
      ['utd-taco'],
    ),
    point(
      'Парацетамол чи антигістамінні перед кожним переливанням UpToDate давати не радить: доведеної користі немає. Якщо гарячка повторюється, британська настанова радить парацетамол за годину до переливання, а якщо це не допомогло — відмиті компоненти.',
      'UpToDate advises against paracetamol or antihistamines before every transfusion: there is no proven benefit. For recurrent fever the British guideline suggests paracetamol an hour beforehand and, if that fails, washed components.',
      ['utd-rbc', 'bsh'],
      'BSH 2C',
    ),
    point(
      'При повторних помірних або тяжких алергічних реакціях допомагають тромбоцити в додатковому розчині, відмиті компоненти й антигістамінний засіб перед переливанням.',
      'For repeated moderate or severe allergic reactions platelets in additive solution, washed components and an antihistamine beforehand can help.',
      ['bsh'],
      'BSH 2B–2C',
    ),
    point(
      'Попередьте хворого: якщо вдома з’являться гарячка, темна сеча, жовтяниця чи задишка, треба одразу зателефонувати до відділення.',
      'Tell the patient to phone the ward at once if fever, dark urine, jaundice or breathlessness appear at home.',
      ['utd-rbc', 'bsh'],
    ),
  ],
  remarks: [
    point(
      'Чи можна продовжити переливання при легкій гарячці, джерела відповідають по-різному. UpToDate радить зупинити його й діяти як при гемолізі, доки той не виключено. Британська настанова дозволяє продовжити під безпосереднім наглядом, якщо температура від 38 до 39 °C, піднялася на 1–2 °C і більше жодних ознак немає (2B). В алгоритмі — обережніший варіант.',
      'The sources differ on continuing the transfusion in a mild fever. UpToDate advises stopping and managing it as haemolysis until that is excluded. The British guideline allows it to go on under direct observation if the temperature is from 38 up to 39 °C, has risen by 1–2 °C and there are no other features (2B). The algorithm follows the more cautious course.',
      ['utd', 'bsh'],
    ),
    point(
      'При перевантаженні рідиною UpToDate допускає переливати той самий контейнер далі, якщо набряк легень усунено, кров усе ще потрібна й 4 години ще не минули.',
      'In circulatory overload UpToDate allows the same bag to be continued if the pulmonary oedema has been treated, the blood is still needed and the 4 hours are not over.',
      ['utd-taco'],
    ),
    point(
      'Доза адреналіну в розділах UpToDate різниться. У розділі про алергічні реакції на переливання — 0,3 мг для хворих із масою понад 30 кг. У загальному розділі про реакції та в розділі про анафілаксію — до 0,5 мг, як і в британській настанові.',
      'The adrenaline dose differs between UpToDate topics. The one on allergic transfusion reactions gives 0.3 mg for patients above 30 kg. The general topic on reactions and the one on anaphylaxis give up to 0.5 mg, as does the British guideline.',
      ['utd-allergy', 'utd', 'utd-ana', 'bsh'],
    ),
    point(
      'Те, що 1,82 мг солі відповідає 1 мг адреналіну, ми порахували за молярними масами. В інструкції цього прямо не написано, але її доза для дорослих, 0,3–0,5 мл у м’яз, із цим узгоджується. При анафілактичному шоці інструкція першим називає введення у вену. UpToDate й британська настанова радять починати з уколу в м’яз.',
      'That 1.82 mg of the salt equals 1 mg of adrenaline is our own calculation from the molar masses. The label does not state it, but its adult dose of 0.3–0.5 mL into the muscle agrees with it. For anaphylactic shock the label puts the intravenous route first. UpToDate and the British guideline start with the injection into the muscle.',
      ['adrenaline-label', 'utd-ana', 'bsh'],
    ),
    point(
      'При сильному дрожі UpToDate називає меперидин (петидин) 25–50 мг, не вказуючи шляху введення. В Україні його не зареєстровано. Зареєстровано тримеперидин (Промедол), але прочитані джерела дози для цього випадку не дають. Хлорфенаміну, який радить британська настанова, в Україні теж не зареєстровано.',
      'For severe rigors UpToDate names meperidine (pethidine) 25–50 mg without stating the route. It is not registered in Ukraine. Trimeperidine (Promedol) is, but the sources read give no dose for this use. Chlorphenamine, advised by the British guideline, is not registered in Ukraine either.',
      ['utd', 'bsh', 'register'],
    ),
    point(
      'Українська пам’ятка для лікарень (2025) при бактеріях у контейнері згадує нестероїдні протизапальні засоби, а при гемолізі — глюкокортикоїди, антигістамінні й обмінний плазмаферез. UpToDate і британська настанова такого лікування не радять, а перед протизапальними засобами застерігають при низьких тромбоцитах.',
      'The Ukrainian memo for hospitals (2025) mentions non-steroidal anti-inflammatory drugs for bacteria in the bag, and glucocorticoids, antihistamines and plasma exchange for haemolysis. UpToDate and the British guideline do not advise these, and they warn about anti-inflammatory drugs when platelets are low.',
      ['memo', 'utd', 'utd-ahtr', 'bsh'],
    ),
    point(
      'Прочитано не все. З розділу UpToDate про реакцію «трансплантат проти хазяїна» прочитано лише початок, із розділів про серцеву недостатність і анафілаксію — лише частини з дозами. У британській настанові не переглянуто рисунка 1 і додатків.',
      'Not everything was read. Of the UpToDate topic on graft-versus-host disease only the beginning was read, and of those on heart failure and anaphylaxis only the parts with doses. Figure 1 and the appendices of the British guideline were not seen.',
      ['utd-gvhd', 'utd-hf', 'utd-ana', 'bsh'],
    ),
  ],
  links: [
    {
      label: text(
        'Анафілаксія та інфузійні реакції на ліки',
        'Anaphylaxis and infusion reactions to drugs',
      ),
      to: routes.emergency('anaphylaxis-infusion-reactions'),
    },
    {
      label: text('Кому потрібні опромінені компоненти крові', 'Who needs irradiated components'),
      to: `${routes.diseases}?section=irradiated`,
    },
    {
      label: text('Гарячка при нейтропенії та сепсис', 'Fever in neutropenia and sepsis'),
      to: routes.emergency('neutropenic-sepsis'),
    },
    {
      label: text(
        'Дисеміноване внутрішньосудинне згортання',
        'Disseminated intravascular coagulation',
      ),
      to: routes.emergency('apl-coagulopathy'),
    },
    {
      label: text('Кровотеча при низьких тромбоцитах', 'Bleeding with low platelets'),
      to: routes.emergency('thrombocytopenic-bleeding'),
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
      id: 'utd',
      name: 'UpToDate: Approach to the patient with a suspected acute transfusion reaction',
      url: 'https://www.uptodate.com/contents/approach-to-the-patient-with-a-suspected-acute-transfusion-reaction',
      checkedOn: '2026-12-22',
      updatedOn: '2026-09-08',
    },
    {
      id: 'bsh',
      name: 'BSH 2023: Investigation and management of acute transfusion reactions (Br J Haematol 2023;201:832)',
      url: 'https://onlinelibrary.wiley.com/doi/full/10.1111/bjh.18789',
      checkedOn: '2026-12-22',
    },
    {
      id: 'utd-ahtr',
      name: 'UpToDate: Hemolytic transfusion reactions',
      url: 'https://www.uptodate.com/contents/hemolytic-transfusion-reactions',
      checkedOn: '2026-12-22',
      updatedOn: '2026-07-22',
    },
    {
      id: 'utd-sepsis',
      name: 'UpToDate: Transfusion-transmitted bacterial infection',
      url: 'https://www.uptodate.com/contents/transfusion-transmitted-bacterial-infection',
      checkedOn: '2026-12-22',
      updatedOn: '2026-05-07',
    },
    {
      id: 'utd-allergy',
      name: 'UpToDate: Allergic and anaphylactic transfusion reactions',
      url: 'https://www.uptodate.com/contents/allergic-and-anaphylactic-transfusion-reactions',
      checkedOn: '2026-12-22',
      updatedOn: '2026-09-04',
    },
    {
      id: 'utd-ana',
      name: 'UpToDate: Anaphylaxis: Emergency treatment',
      url: 'https://www.uptodate.com/contents/anaphylaxis-emergency-treatment',
      checkedOn: '2026-12-22',
      updatedOn: '2026-09-30',
    },
    {
      id: 'utd-taco',
      name: 'UpToDate: Transfusion-associated circulatory overload (TACO)',
      url: 'https://www.uptodate.com/contents/transfusion-associated-circulatory-overload-taco',
      checkedOn: '2026-12-22',
      updatedOn: '2026-09-28',
    },
    {
      id: 'utd-trali',
      name: 'UpToDate: Transfusion-related acute lung injury (TRALI)',
      url: 'https://www.uptodate.com/contents/transfusion-related-acute-lung-injury-trali',
      checkedOn: '2026-12-22',
      updatedOn: '2026-03-20',
    },
    {
      id: 'utd-hf',
      name: 'UpToDate: Heart failure: Management of acute decompensation and volume overload',
      url: 'https://www.uptodate.com/contents/heart-failure-management-of-acute-decompensation-and-volume-overload',
      checkedOn: '2026-12-22',
      updatedOn: '2026-12-16',
    },
    {
      id: 'utd-gvhd',
      name: 'UpToDate: Transfusion-associated graft-versus-host disease and post-transfusion purpura',
      url: 'https://www.uptodate.com/contents/transfusion-associated-graft-versus-host-disease-ta-gvhd-and-post-transfusion-purpura-ptp',
      checkedOn: '2026-12-22',
      updatedOn: '2026-07-14',
    },
    {
      id: 'utd-rbc',
      name: 'UpToDate: Practical aspects of red blood cell transfusion in adults',
      url: 'https://www.uptodate.com/contents/practical-aspects-of-red-blood-cell-transfusion-in-adults-storage-processing-modifications-and-infusion',
      checkedOn: '2026-12-22',
      updatedOn: '2026-07-29',
    },
    {
      id: 'mozua',
      name: 'Наказ МОЗ України від 09.12.2022 № 2225 (z0229-23)',
      url: 'https://zakon.rada.gov.ua/laws/show/z0229-23',
      checkedOn: '2026-12-22',
      updatedOn: '2023-11-10',
    },
    {
      id: 'memo',
      name: 'Український центр трансплант-координації: пам’ятка щодо серйозних несприятливих реакцій, версія 1.0, 2025',
      url: 'https://utcc.gov.ua/wp-content/uploads/2026/03/Pam-yatka-serjozni-nespryyatlyvi-reaktsiyi-v1-2025.pdf',
      checkedOn: '2026-12-22',
    },
    {
      id: 'adrenaline-label',
      name: 'Інструкції: Адреналін-Дарниця (UA/5272/01/01), Адреналін-Здоров’я (UA/4761/01/01), Державний реєстр лікарських засобів',
      url: 'https://data.gov.ua/dataset/fded13b8-4e2c-4c48-bf14-65d0e3106463',
      checkedOn: '2026-12-22',
    },
    {
      id: 'dimedrol-label',
      name: 'Інструкція: Димедрол-Дарниця, Державний реєстр лікарських засобів',
      url: 'https://data.gov.ua/dataset/fded13b8-4e2c-4c48-bf14-65d0e3106463',
      checkedOn: '2026-12-22',
    },
    {
      id: 'register',
      name: 'Державний реєстр лікарських засобів України',
      url: 'https://data.gov.ua/dataset/fded13b8-4e2c-4c48-bf14-65d0e3106463',
      checkedOn: '2026-12-22',
      updatedOn: '2026-12-22',
    },
  ],
}

export default entry
