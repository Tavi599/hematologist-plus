import { routes } from '../../../app/routes'
import { text, type Emergency, type Point } from '../types'

const point = (uk: string, en: string, sources: string[], grade?: string): Point => ({
  text: text(uk, en),
  sources,
  ...(grade !== undefined && { grade }),
})

/**
 * Cytokine release syndrome and neurotoxicity (ICANS) after bispecific antibodies first, because
 * that is what a Ukrainian department gives; CAR-T differs where the sources say so. Vasopressor
 * and antibiotic doses are on the neutropenic sepsis page and are not repeated here.
 */
const entry: Emergency = {
  id: 'cytokine-release-syndrome',
  group: 'therapy',
  title: text(
    'Синдром вивільнення цитокінів і нейротоксичність після біспецифічних антитіл та CAR-T',
    'Cytokine release syndrome and neurotoxicity after bispecific antibodies and CAR-T cells',
  ),
  summary: text(
    'Біспецифічні антитіла та CAR-T-клітини змушують Т-лімфоцити хворого атакувати пухлину. Активовані лімфоцити викидають у кров цитокіни, і з’являється гарячка, а в тяжких випадках падає тиск і бракує кисню. Окремо або водночас може постраждати мозок: хворий плутається, погано говорить і пише. Найчастіше це стається після перших доз. Сепсис виглядає так само, тому його шукають і лікують паралельно. Синдром вивільнення цитокінів лікують дексаметазоном і тоцилізумабом, а нейротоксичність — дексаметазоном.',
    'Bispecific antibodies and CAR-T cells make the patient’s T lymphocytes attack the tumour. The activated lymphocytes release cytokines into the blood, which causes fever and, in severe cases, low blood pressure and lack of oxygen. The brain may suffer separately or at the same time: the patient becomes confused and has trouble speaking and writing. This happens mostly after the first doses. Sepsis looks the same, so it is sought and treated in parallel. Cytokine release syndrome is treated with dexamethasone and tocilizumab, neurotoxicity with dexamethasone.',
  ),
  keywords: [
    'синдром вивільнення цитокінів',
    'цитокіновий шторм',
    'СВЦ',
    'нейротоксичність',
    'біспецифічні антитіла',
    'блінатумомаб',
    'епкоритамаб',
    'глофітамаб',
    'мосунетузумаб',
    'тоцилізумаб',
    'дексаметазон',
    'анакінра',
    'шкала ICE',
    'набряк мозку',
    'судоми',
    'CRS',
    'ICANS',
    'IEC-HS',
    'CAR-T',
    'ASTCT',
    'bispecific',
    'tocilizumab',
    'cytokine storm',
  ],
  suspect: [
    point(
      'Температура 38 °C або вища в перші дні після біспецифічного антитіла чи CAR-T. З гарячки синдром і починається. Далі можуть приєднатися озноб, слабкість, біль голови, прискорений пульс, низький тиск і нестача кисню.',
      'A temperature of 38 °C or higher in the first days after a bispecific antibody or CAR-T cells. The syndrome begins with fever. Chills, weakness, headache, a fast pulse, low blood pressure and lack of oxygen may follow.',
      ['utd-crs', 'tepkinly', 'lunsumio'],
    ),
    point(
      'Низький тиск або нестача кисню без гарячки теж не виключають синдрому, бо дексаметазон і парацетамол перед уведенням її приховують. Після мосунетузумабу так було у 3 % хворих.',
      'Low blood pressure or lack of oxygen without fever does not exclude the syndrome, because the dexamethasone and paracetamol given beforehand hide it. This happened in 3% of patients after mosunetuzumab.',
      ['lunsumio', 'blood-panel'],
    ),
    point(
      'Перші ознаки нейротоксичності легко пропустити: хворий неуважний, довго добирає слова, змінився почерк, тремтять руки. Далі можливі сплутаність, сонливість, судоми й кома.',
      'The first signs of neurotoxicity are easy to miss: the patient is inattentive, searches for words, the handwriting has changed, the hands tremble. Confusion, drowsiness, seizures and coma may follow.',
      ['utd-icans', 'blood-panel'],
    ),
    point(
      'Епкоритамаб: найчастіше після першої повної дози 48 мг. Медіана часу до початку після неї — 19 годин при двох підготовчих дозах (схема для дифузної великоклітинної лімфоми) і 61 година при трьох (схема для фолікулярної лімфоми). Після будь-якої дози синдром можливий протягом 1–12 діб.',
      'Epcoritamab: most often after the first full dose of 48 mg. The median time to onset after it is 19 hours with two step-up doses (the diffuse large B-cell lymphoma schedule) and 61 hours with three (the follicular lymphoma schedule). After any dose the syndrome may appear within 1–12 days.',
      ['tepkinly'],
    ),
    point(
      'Глофітамаб: найчастіше після першої дози 2,5 мг, медіана — 13 годин від початку інфузії (від 5 до 51 години). Після доз 10 і 30 мг — приблизно через 27–28 годин.',
      'Glofitamab: most often after the first dose of 2.5 mg, at a median of 13 hours from the start of the infusion (from 5 to 51 hours). After the 10 and 30 mg doses it is about 27–28 hours.',
      ['columvi'],
    ),
    point(
      'Мосунетузумаб внутрішньовенно: медіана 5 годин після першої дози, 28 годин після другої і 25 годин після третьої. Найчастіше синдром виникає після третьої дози, тобто першої дози 60 мг на 15-й день.',
      'Intravenous mosunetuzumab: a median of 5 hours after the first dose, 28 hours after the second and 25 hours after the third. The syndrome is most frequent after the third dose, the first 60 mg on day 15.',
      ['lunsumio'],
    ),
    point(
      'Блінатумомаб: медіана 2 доби від початку безперервної інфузії. Нейротоксичність тут трапляється значно частіше, ніж після епкоритамабу, глофітамабу чи мосунетузумабу, і здебільшого в перші два-три тижні.',
      'Blinatumomab: a median of 2 days from the start of the continuous infusion. Neurotoxicity is much more frequent here than with epcoritamab, glofitamab or mosunetuzumab and appears mostly in the first two to three weeks.',
      ['blincyto', 'utd-icans'],
    ),
    point(
      'CAR-T: синдром вивільнення цитокінів зазвичай починається на 2–3-тю добу, але можливий від першої до чотирнадцятої. Нейротоксичність з’являється на 3–10-ту добу, часто через 2–4 дні після початку гарячки, а інколи й тоді, коли гарячка вже минула або її не було.',
      'CAR-T cells: cytokine release syndrome usually starts on day 2–3 but is possible from day 1 to day 14. Neurotoxicity appears on days 3–10, often 2–4 days after the fever began, and sometimes when the fever has already gone or never occurred.',
      ['utd-crs', 'utd-icans'],
    ),
  ],
  criteria: [
    point(
      'Синдром вивільнення цитокінів, ступінь 1: лише температура 38 °C або вища, яку не можна пояснити іншою причиною. Тиск і насичення крові киснем нормальні.',
      'Cytokine release syndrome, grade 1: only a temperature of 38 °C or higher that nothing else explains. Blood pressure and oxygen saturation are normal.',
      ['asco', 'astct-2026'],
    ),
    point(
      'Ступінь 2: гарячка і низький тиск, для якого не потрібні вазопресори, та/або нестача кисню, якій зараджує носова канюля з потоком до 6 л/хв.',
      'Grade 2: fever with low blood pressure that needs no vasopressor and/or lack of oxygen corrected by a nasal cannula at up to 6 L/min.',
      ['asco', 'astct-2026'],
    ),
    point(
      'Ступінь 3: гарячка і потреба в одному вазопресорі (вазопресин додатково до нього ступеня не змінює) та/або в кисні з потоком понад 6 л/хв, через лицеву маску, маску з резервуаром чи маску Вентурі.',
      'Grade 3: fever with a need for one vasopressor (vasopressin added to it does not change the grade) and/or oxygen at more than 6 L/min, by face mask, reservoir mask or Venturi mask.',
      ['asco', 'utd-crs', 'astct-2026'],
    ),
    point(
      'Ступінь 4: гарячка і потреба у двох або більше вазопресорах, не рахуючи вазопресину, та/або в диханні з позитивним тиском: неінвазивна вентиляція, інтубація.',
      'Grade 4: fever with a need for two or more vasopressors, not counting vasopressin, and/or positive-pressure breathing: non-invasive ventilation or intubation.',
      ['asco', 'astct-2026'],
    ),
    point(
      'Ступінь визначає тяжча з двох ознак, тиск або кисень. Якщо хворий уже отримав жарознижувальне, дексаметазон чи тоцилізумаб, гарячки для визначення ступеня не вимагають.',
      'The worse of the two signs, blood pressure or oxygen, sets the grade. If the patient has already had an antipyretic, dexamethasone or tocilizumab, fever is not required for grading.',
      ['asco', 'utd-crs'],
    ),
    point(
      'Шкала ICE перевіряє мислення біля ліжка, максимум 10 балів. Спитайте рік, місяць, місто й лікарню: по 1 балу за кожну відповідь. Покажіть три предмети, наприклад годинник, ручку й ґудзик: по 1 балу за кожну назву. Попросіть виконати просту команду, скажімо, показати два пальці: 1 бал. Попросіть написати звичайне речення: 1 бал. Попросіть полічити від 100 назад десятками: 1 бал.',
      'The ICE score tests thinking at the bedside, 10 points at most. Ask the year, the month, the city and the hospital: 1 point for each answer. Show three objects, such as a clock, a pen and a button: 1 point for each name. Ask the patient to follow a simple command, for example to show two fingers: 1 point. Ask for an ordinary written sentence: 1 point. Ask the patient to count backwards from 100 by tens: 1 point.',
      ['asco', 'tepkinly'],
    ),
    point(
      'Нейротоксичність, ступінь 1: 7–9 балів ICE або хворий сонливий, але прокидається сам. Ступінь 2: 3–6 балів або прокидається на голос.',
      'Neurotoxicity, grade 1: ICE 7–9, or the patient is drowsy but wakes spontaneously. Grade 2: ICE 3–6, or the patient wakes to a voice.',
      ['tepkinly', 'asco'],
    ),
    point(
      'Ступінь 3: 0–2 бали, або прокидається лише від дотику, або були судоми, які швидко минули, або на томограмі є обмежений набряк мозку. Якщо хворий при тямі, але зовсім не говорить і не розуміє мови, 0 балів відповідають ступеню 3.',
      'Grade 3: ICE 0–2, or the patient wakes only to touch, or a seizure occurred and resolved quickly, or imaging shows local brain oedema. An awake patient who cannot speak or understand speech at all and scores 0 is grade 3.',
      ['tepkinly', 'asco'],
    ),
    point(
      'Ступінь 4: хворого не вдається розбудити або потрібні сильні чи повторні подразники; судоми тривають понад 5 хвилин чи повторюються без повернення свідомості; є глибока слабкість руки й ноги з одного боку або обох ніг; є ознаки дифузного набряку мозку.',
      'Grade 4: the patient cannot be woken or needs vigorous or repeated stimuli; a seizure lasts more than 5 minutes or seizures repeat without recovery of consciousness; there is deep weakness of the arm and leg on one side or of both legs; there are signs of diffuse brain oedema.',
      ['tepkinly', 'asco'],
    ),
    point(
      'Ступінь нейротоксичності визначає найтяжча ознака, яку не можна пояснити чимось іншим, наприклад снодійним. Самі лише біль голови, тремор і посмикування м’язів ступеня не змінюють, але їх теж треба оцінити й лікувати.',
      'The worst sign that has no other explanation, such as a sedative, sets the grade of neurotoxicity. Headache, tremor and muscle jerks alone do not change the grade, but they too need assessment and treatment.',
      ['asco', 'tepkinly'],
    ),
  ],
  workup: [
    point(
      'Діагноз ставлять за клінікою: немає аналізу, який підтвердив би синдром або відрізнив його від сепсису. Не чекайте результатів, щоб почати лікування.',
      'The diagnosis is clinical: no test confirms the syndrome or tells it from sepsis. Do not wait for results before starting treatment.',
      ['utd-crs'],
    ),
    point(
      'Візьміть посіви крові й сечі та зробіть рентгенограму грудної клітки кожному, хто гарячкує.',
      'Take blood and urine cultures and a chest radiograph in everyone with fever.',
      ['asco', 'utd-crs'],
    ),
    point(
      'Здайте загальний аналіз крові з формулою, електроліти, магній, фосфор, креатинін, печінкові проби, сечову кислоту, лактатдегідрогеназу, лактат, протромбіновий час, активований частковий тромбопластиновий час, фібриноген і D-димер. Часто знижуються фосфор, калій і натрій.',
      'Send a full blood count with differential, electrolytes, magnesium, phosphate, creatinine, liver tests, uric acid, lactate dehydrogenase, lactate, prothrombin time, activated partial thromboplastin time, fibrinogen and D-dimer. Phosphate, potassium and sodium often fall.',
      ['utd-crs', 'asco'],
    ),
    point(
      'Визначте C-реактивний білок і феритин, щоб стежити за перебігом. C-реактивний білок відстає від стану хворого щонайменше на 12 годин, а після тоцилізумабу взагалі перестає відбивати запалення.',
      'Measure C-reactive protein and ferritin to follow the course. C-reactive protein lags behind the patient’s condition by at least 12 hours, and after tocilizumab it no longer reflects inflammation.',
      ['utd-crs', 'asco'],
    ),
    point(
      'Від ступеня 2 синдрому вивільнення цитокінів безперервно стежте за ритмом серця й насиченням крові киснем. При тяжкому перебігу зробіть ехокардіографію, бо цитокіни можуть послабити серце.',
      'From grade 2 cytokine release syndrome monitor heart rhythm and oxygen saturation continuously. In a severe course obtain an echocardiogram, because the heart may be weakened.',
      ['asco'],
    ),
    point(
      'Подумайте й про інші причини: прогресування хвороби, лізис пухлини, серцеву недостатність, тромбоемболію легеневої артерії, алергію та гемофагоцитарний синдром.',
      'Consider other causes too: disease progression, tumour lysis, heart failure, pulmonary embolism, allergy and haemophagocytic syndrome.',
      ['utd-crs'],
    ),
    point(
      'При нейротоксичності від ступеня 2 зробіть магнітно-резонансну томографію мозку, а якщо вона недоступна — комп’ютерну. Якщо стан швидко погіршується або з’явилася слабкість з одного боку, починайте з комп’ютерної томографії без контрасту: вона швидша й покаже крововилив.',
      'In neurotoxicity of grade 2 or higher obtain magnetic resonance imaging of the brain, or computed tomography if it is unavailable. If the patient worsens fast or has one-sided weakness, start with computed tomography without contrast, which is faster and shows bleeding.',
      ['asco', 'utd-icans'],
    ),
    point(
      'Зробіть електроенцефалографію, якщо порушення свідомості нічим не пояснюється: судоми можуть тривати й без посмикувань.',
      'Obtain an electroencephalogram if the altered consciousness is unexplained: seizures may continue without any jerking.',
      ['utd-icans', 'asco'],
    ),
  ],
  algorithm: [
    {
      id: 'stop',
      title: text('Зупиніть уведення й оцініть стан', 'Stop the drug and assess the patient'),
      timing: text('негайно', 'at once'),
      actions: [
        point(
          'Якщо гарячка почалася під час інфузії глофітамабу чи мосунетузумабу, зупиніть її.',
          'If fever begins during an infusion of glofitamab or mosunetuzumab, stop the infusion.',
          ['columvi', 'lunsumio', 'blood-panel'],
        ),
        point(
          'Блінатумомаб зупиніть при синдромі вивільнення цитокінів ступеня 3–4 і при нейротоксичності будь-якого ступеня. Не промивайте лінію, якою він ішов: разом із промивним розчином хворий швидко отримає залишок препарату, тобто надмірну дозу.',
          'Stop blinatumomab in cytokine release syndrome of grade 3–4 and in neurotoxicity of any grade. Do not flush the line it ran through: the flush would push in the remaining drug quickly, which is an overdose.',
          ['blincyto'],
        ),
        point(
          'Епкоритамаб уводять під шкіру, тож зупиняти нічого. Наступну дозу відкладіть, доки синдром не минув.',
          'Epcoritamab is given under the skin, so there is nothing to stop. Hold the next dose until the syndrome has resolved.',
          ['tepkinly'],
        ),
        point(
          'Виміряйте температуру, тиск, пульс, частоту дихання й насичення крові киснем. Оцініть мислення за шкалою ICE. Визначте ступінь обох синдромів окремо: вони можуть бути водночас.',
          'Measure temperature, blood pressure, pulse, respiratory rate and oxygen saturation. Assess thinking with the ICE score. Grade each syndrome separately, because both may be present.',
          ['asco', 'blood-panel'],
        ),
        point(
          'Перевірте, чи є в лікарні тоцилізумаб. Для хворого, який отримує епкоритамаб, має бути щонайменше одна доза й можливість дістати другу протягом 8 годин.',
          'Check that the hospital has tocilizumab. For a patient on epcoritamab there must be at least one dose and access to a second within 8 hours.',
          ['tepkinly'],
        ),
      ],
    },
    {
      id: 'infection',
      title: text(
        'Шукайте інфекцію й не відкладайте антибіотиків',
        'Look for infection and do not delay antibiotics',
      ),
      timing: text('одночасно з першим кроком', 'together with the first step'),
      actions: [
        point(
          'Візьміть посіви крові й сечі та зробіть рентгенограму грудної клітки. За першими аналізами й знімком відрізнити інфекцію від синдрому вивільнення цитокінів неможливо.',
          'Take blood and urine cultures and obtain a chest radiograph. The first tests and films cannot tell infection from cytokine release syndrome.',
          ['utd-crs', 'asco'],
        ),
      ],
      branches: [
        {
          condition: text('Є нейтропенія', 'The patient is neutropenic'),
          actions: [
            point(
              'Почніть антибіотики широкого спектра, не чекаючи результатів посівів. Вибір препаратів і дози — на сторінці про сепсис при нейтропенії, посилання внизу.',
              'Start broad-spectrum antibiotics without waiting for the cultures. The choice of drugs and the doses are on the neutropenic sepsis page, linked below.',
              ['utd-crs'],
            ),
          ],
          next: 'crs',
        },
        {
          condition: text(
            'Нейтропенії немає, але потрібні вазопресори або багато кисню',
            'No neutropenia, but vasopressors or high-flow oxygen are needed',
          ),
          actions: [
            point(
              'Обстежте хворого щодо сепсису й розгляньте антибіотики ще до результатів посівів.',
              'Evaluate the patient for sepsis and consider antibiotics before the cultures are back.',
              ['blood-panel'],
            ),
          ],
          next: 'crs',
        },
      ],
    },
    {
      id: 'crs',
      title: text(
        'Лікуйте синдром вивільнення цитокінів за ступенем',
        'Treat cytokine release syndrome by grade',
      ),
      timing: text('щойно визначено ступінь', 'as soon as it is graded'),
      actions: [
        point(
          'Кожному дайте парацетамол 650–1000 мг. Повторити можна не раніше ніж через 6–8 годин. Забезпечте достатньо рідини.',
          'Give everyone paracetamol 650–1000 mg. It may be repeated no sooner than after 6–8 hours. Ensure enough fluid.',
          ['blood-panel', 'tepkinly'],
        ),
      ],
      branches: [
        {
          condition: text('Ступінь 1: лише гарячка', 'Grade 1: fever only'),
          actions: [
            point(
              'Вимірюйте температуру кожні 1–2 години. Якщо гарячка повертається раніше ніж через 6–8 годин після парацетамолу, розгляньте дексаметазон 10 мг один раз, а якщо вона триває — щодня.',
              'Take the temperature every 1–2 hours. If fever returns sooner than 6–8 hours after paracetamol, consider dexamethasone 10 mg once, and daily if it persists.',
              ['blood-panel'],
            ),
            point(
              'Розгляньте тоцилізумаб, якщо гарячка тримається понад 48 годин попри дексаметазон. Після епкоритамабу про нього думають уже через 24 години без покращення, а в літніх і за великої пухлинної маси — одразу.',
              'Consider tocilizumab if fever lasts more than 48 hours despite dexamethasone. After epcoritamab it is considered after only 24 hours without improvement, and at the outset in older patients or with a high tumour burden.',
              ['blood-panel', 'tepkinly'],
            ),
          ],
        },
        {
          condition: text(
            'Ступінь 2: низький тиск або потрібен кисень до 6 л/хв',
            'Grade 2: low blood pressure or oxygen up to 6 L/min',
          ),
          actions: [
            point(
              'Госпіталізуйте хворого. Введіть болюс рідини внутрішньовенно, дайте кисень.',
              'Admit the patient. Give an intravenous fluid bolus and oxygen.',
              ['blood-panel', 'asco'],
            ),
            point(
              'Після біспецифічного антитіла введіть дексаметазон 10 мг і повторюйте кожні 12 годин. Якщо через 4–6 годин стан не покращився або хворий нестабільний, додайте тоцилізумаб 8 мг/кг. Після епкоритамабу інструкція рекомендує тоцилізумаб уже на цьому ступені.',
              'After a bispecific antibody give dexamethasone 10 mg and repeat it every 12 hours. If there is no improvement in 4–6 hours or the patient is unstable, add tocilizumab 8 mg/kg. After epcoritamab the label recommends tocilizumab already at this grade.',
              ['blood-panel', 'tepkinly'],
            ),
            point(
              'Після CAR-T починайте з тоцилізумабу. Якщо тиск лишається низьким після двох болюсів рідини й однієї-двох доз тоцилізумабу, можна додати дексаметазон 10 мг кожні 12 годин на 1–2 введення.',
              'After CAR-T cells start with tocilizumab. If the pressure stays low after two fluid boluses and one or two doses of tocilizumab, dexamethasone 10 mg every 12 hours for 1–2 doses may be added.',
              ['asco'],
            ),
          ],
        },
        {
          condition: text(
            'Ступінь 3: вазопресор або кисень понад 6 л/хв',
            'Grade 3: a vasopressor or oxygen above 6 L/min',
          ),
          actions: [
            point(
              'Викличте реаніматолога. Введіть дексаметазон 10 мг внутрішньовенно, повторюйте кожні 6 годин і одразу дайте тоцилізумаб 8 мг/кг. Коли стан покращиться до ступеня 1, дексаметазон поступово знижуйте.',
              'Call the intensive care physician. Give dexamethasone 10 mg intravenously, repeat it every 6 hours, and give tocilizumab 8 mg/kg straight away. Once the patient improves to grade 1, taper the dexamethasone.',
              ['blood-panel', 'lunsumio', 'asco'],
            ),
          ],
          next: 'refractory',
        },
        {
          condition: text(
            'Ступінь 4: кілька вазопресорів або вентиляція',
            'Grade 4: several vasopressors or ventilation',
          ),
          actions: [
            point(
              'Лікуйте у відділенні інтенсивної терапії. Після біспецифічного антитіла введіть дексаметазон 20 мг внутрішньовенно кожні 6 годин разом із тоцилізумабом. Самого антитіла більше не вводьте.',
              'Treat in intensive care. After a bispecific antibody give dexamethasone 20 mg intravenously every 6 hours together with tocilizumab. Do not give the antibody again.',
              ['blood-panel', 'tepkinly', 'columvi'],
            ),
            point(
              'Після CAR-T введіть тоцилізумаб і метилпреднізолон 500 мг внутрішньовенно кожні 12 годин 3 дні. Потім 250 мг кожні 12 годин 2 дні, 125 мг кожні 12 годин 2 дні й далі 60 мг кожні 12 годин, доки не покращиться до ступеня 1.',
              'After CAR-T cells give tocilizumab and methylprednisolone 500 mg intravenously every 12 hours for 3 days. Then 250 mg every 12 hours for 2 days, 125 mg every 12 hours for 2 days, and 60 mg every 12 hours until improvement to grade 1.',
              ['asco'],
            ),
          ],
          next: 'refractory',
        },
      ],
    },
    {
      id: 'icans',
      title: text(
        'Нейротоксичність лікуйте дексаметазоном',
        'Treat neurotoxicity with dexamethasone',
      ),
      timing: text('від першої ознаки', 'from the first sign'),
      actions: [
        point(
          'Не давайте тоцилізумабу, якщо гарячки, низького тиску й нестачі кисню немає. Він майже не проникає в мозок, ознак нейротоксичності не усуває і може підвищити рівень інтерлейкіну-6 у спинномозковій рідині, а отже, погіршити стан.',
          'Do not give tocilizumab if there is no fever, low blood pressure or lack of oxygen. It hardly enters the brain, does not relieve neurotoxicity and may raise interleukin-6 in the cerebrospinal fluid, which can make the patient worse.',
          ['utd-icans', 'asco', 'tepkinly'],
        ),
        point(
          'Підніміть узголів’я ліжка й перевірте, чи безпечно хворий ковтає: інакше їжа й рідина потраплять у легені. Покличте невролога. Повторюйте шкалу ICE щонайменше двічі на добу.',
          'Raise the head of the bed and check that the patient swallows safely, otherwise food and fluid will reach the lungs. Call a neurologist. Repeat the ICE score at least twice a day.',
          ['asco', 'utd-icans'],
        ),
        point(
          'Розгляньте леветирацетам для запобігання судомам; звичайна початкова доза — 500 мг двічі на добу.',
          'Consider levetiracetam to prevent seizures; the usual starting dose is 500 mg twice a day.',
          ['utd-icans', 'columvi', 'tepkinly'],
        ),
      ],
      branches: [
        {
          condition: text('Ступінь 1: 7–9 балів ICE', 'Grade 1: ICE score 7–9'),
          actions: [
            point(
              'Спостерігайте; можна розглянути одну дозу дексаметазону 10 мг. Після епкоритамабу інструкція радить лікувати вже цей ступінь: 10 мг внутрішньовенно кожні 12 годин.',
              'Observe; a single dose of dexamethasone 10 mg can be considered. After epcoritamab the label advises treating even this grade: 10 mg intravenously every 12 hours.',
              ['blood-panel', 'lunsumio', 'tepkinly'],
            ),
          ],
        },
        {
          condition: text('Ступінь 2: 3–6 балів ICE', 'Grade 2: ICE score 3–6'),
          actions: [
            point(
              'Госпіталізуйте хворого. Введіть дексаметазон 10 мг внутрішньовенно. Після глофітамабу й мосунетузумабу повторюйте кожні 6 годин, після епкоритамабу — по 10–20 мг кожні 12 годин.',
              'Admit the patient. Give dexamethasone 10 mg intravenously. After glofitamab and mosunetuzumab repeat it every 6 hours; after epcoritamab give 10–20 mg every 12 hours.',
              ['columvi', 'lunsumio', 'tepkinly', 'blood-panel'],
            ),
            point(
              'Після блінатумомабу хворому від 45 кг дексаметазон дають по 8 мг до 3 разів на добу, не більше 24 мг за добу, до 2 днів або доки ознаки не минуть.',
              'After blinatumomab a patient of 45 kg or more receives dexamethasone 8 mg up to 3 times a day, no more than 24 mg daily, for up to 2 days or until the signs resolve.',
              ['blincyto'],
            ),
          ],
        },
        {
          condition: text(
            'Ступінь 3–4: 0–2 бали ICE, судоми або кома',
            'Grade 3–4: ICE score 0–2, seizures or coma',
          ),
          actions: [
            point(
              'Переведіть хворого до інтенсивної терапії. Введіть дексаметазон 10 мг внутрішньовенно, далі кожні 6 годин, доки не покращиться до ступеня 1, а тоді знижуйте. Після епкоритамабу інструкція допускає 10–20 мг, після блінатумомабу — 8 мг тричі на добу.',
              'Move the patient to intensive care. Give dexamethasone 10 mg intravenously, then every 6 hours until improvement to grade 1, then taper. The label allows 10–20 mg after epcoritamab and gives 8 mg three times a day after blinatumomab.',
              ['blood-panel', 'columvi', 'lunsumio', 'tepkinly', 'blincyto'],
            ),
            point(
              'При ступені 4 можна замість цього ввести метилпреднізолон 1000 мг на добу внутрішньовенно 3 дні. Після CAR-T саме його й рекомендують: 1000 мг 1–2 рази на добу 3 дні.',
              'At grade 4 methylprednisolone 1000 mg a day intravenously for 3 days can be given instead. After CAR-T cells this is the recommended drug: 1000 mg once or twice a day for 3 days.',
              ['columvi', 'lunsumio', 'blincyto', 'asco'],
            ),
          ],
          next: 'brain',
        },
        {
          condition: text(
            'Нейротоксичність разом із синдромом вивільнення цитокінів',
            'Neurotoxicity together with cytokine release syndrome',
          ),
          actions: [
            point(
              'Дексаметазон потрібен через нейротоксичність, а тоцилізумаб — лише через синдром вивільнення цитокінів. Якщо є тільки гарячка, а нейротоксичність ступеня 2 або вище, важливіший дексаметазон.',
              'Dexamethasone is given for the neurotoxicity, tocilizumab only for the cytokine release syndrome. If there is fever alone but neurotoxicity of grade 2 or higher, dexamethasone comes first.',
              ['asco'],
            ),
            point(
              'Після епкоритамабу інструкція радить за змоги вибрати замість тоцилізумабу анакінру або силтуксимаб.',
              'After epcoritamab the label advises choosing anakinra or siltuximab instead of tocilizumab where possible.',
              ['tepkinly'],
            ),
          ],
        },
      ],
    },
    {
      id: 'brain',
      title: text('Зупиніть судоми й лікуйте набряк мозку', 'Stop seizures and treat brain oedema'),
      timing: text('судоми понад 5 хвилин — негайно', 'seizure over 5 minutes: at once'),
      actions: [
        point(
          'Підтримуйте прохідність дихальних шляхів, дайте кисень, поставте два венозні катетери, перевірте глюкозу й натрій крові.',
          'Keep the airway open, give oxygen, place two venous lines, and check blood glucose and sodium.',
          ['utd-status', 'asco'],
        ),
      ],
      branches: [
        {
          condition: text('Судоми не минають або повторюються', 'Seizures continue or repeat'),
          actions: [
            point(
              'Введіть лоразепам 4 мг внутрішньовенно, не швидше 2 мг за хвилину, і повторіть, якщо через 3–5 хвилин судоми тривають. Немає лоразепаму — діазепам 0,15 мг/кг внутрішньовенно, не більше 10 мг за раз. Немає вени — мідазолам 10 мг у м’яз хворому, який важить понад 40 кг.',
              'Give lorazepam 4 mg intravenously, no faster than 2 mg per minute, and repeat it if the seizure continues after 3–5 minutes. If there is no lorazepam, give diazepam 0.15 mg/kg intravenously, no more than 10 mg per dose. Without a vein, give midazolam 10 mg into the muscle to a patient over 40 kg.',
              ['utd-status'],
            ),
            point(
              'Одразу після цього введіть леветирацетам 60 мг/кг внутрішньовенно за 15 хвилин, не більше 4500 мг, навіть якщо судоми вже припинилися: бензодіазепін діє недовго.',
              'Immediately afterwards give levetiracetam 60 mg/kg intravenously over 15 minutes, no more than 4500 mg, even if the seizure has stopped, because the benzodiazepine wears off soon.',
              ['utd-status'],
            ),
            point(
              'Якщо судоми тривають близько 10 хвилин або хворий погано дихає, потрібна інтубація.',
              'If the seizure lasts about 10 minutes or breathing is inadequate, the patient needs intubation.',
              ['utd-status'],
            ),
          ],
        },
        {
          condition: text('Є ознаки набряку мозку', 'There are signs of brain oedema'),
          actions: [
            point(
              'Це швидке пригнічення свідомості, набряк дисків зорових нервів, розгинання чи згинання кінцівок у відповідь на біль або поєднання високого тиску, рідкого пульсу й неправильного дихання. Негайно кличте реаніматолога й зробіть комп’ютерну томографію.',
              'These are a rapid fall in consciousness, swelling of the optic discs, extension or flexion of the limbs in response to pain, or high blood pressure with a slow pulse and irregular breathing. Call intensive care at once and obtain computed tomography.',
              ['tepkinly', 'utd-icans'],
            ),
            point(
              'Підніміть голову на 30 градусів і тримайте шию прямо, щоб кров вільно відтікала. Введіть маніт 1 г/кг болюсом, далі за потреби по 0,25–0,5 г/кг кожні 6–8 годин. Продовжуйте високі дози глюкокортикоїду, як при ступені 4.',
              'Raise the head to 30 degrees and keep the neck straight so that blood drains freely. Give mannitol 1 g/kg as a bolus, then 0.25–0.5 g/kg every 6–8 hours if needed. Continue the high-dose glucocorticoid as for grade 4.',
              ['utd-icp', 'utd-icans', 'asco'],
            ),
          ],
        },
      ],
    },
    {
      id: 'refractory',
      title: text(
        'Немає покращення — перегляньте діагноз',
        'No improvement: reconsider the diagnosis',
      ),
      timing: text('через 8–24 години', 'after 8–24 hours'),
      actions: [
        point(
          'Знову пошукайте інфекцію, прогресування хвороби й гемофагоцитарний синдром.',
          'Look again for infection, disease progression and haemophagocytic syndrome.',
          ['utd-crs', 'blood-panel'],
        ),
        point(
          'Тоцилізумаб можна повторити не раніше ніж через 8 годин. Після біспецифічних антитіл не давайте понад 2 дози на один епізод і понад 3 дози за 6 тижнів.',
          'Tocilizumab can be repeated after at least 8 hours. After bispecific antibodies give no more than 2 doses per episode and no more than 3 doses in 6 weeks.',
          ['blood-panel', 'lunsumio'],
        ),
        point(
          'Якщо не допомогли ні дексаметазон, ні тоцилізумаб, введіть метилпреднізолон 1000 мг на добу внутрішньовенно й разом з реаніматологом розгляньте анакінру або силтуксимаб. Досвіду з ними мало.',
          'If neither dexamethasone nor tocilizumab has helped, give methylprednisolone 1000 mg a day intravenously and, together with intensive care, consider anakinra or siltuximab. Experience with them is limited.',
          ['tepkinly', 'lunsumio', 'blood-panel', 'asco'],
        ),
        point(
          'При нейротоксичності ступеня 3–4, яка не минає понад 24 години, розгляньте анакінру 100 мг кожні 12 годин, доки ознаки не зникнуть. Повторіть томографію.',
          'In neurotoxicity of grade 3–4 lasting more than 24 hours, consider anakinra 100 mg every 12 hours until the signs resolve. Repeat the imaging.',
          ['blood-panel', 'asco'],
        ),
      ],
      branches: [
        {
          condition: text(
            'Феритин стрімко росте, падають клітини крові й фібриноген',
            'Ferritin soars while blood counts and fibrinogen fall',
          ),
          actions: [
            point(
              'Це схоже на гемофагоцитарний синдром, спричинений імунною терапією. Феритин при ньому понад 5 верхніх меж норми або швидко росте. Часто трансамінази перевищують 5 верхніх меж норми, а фібриноген нижчий за 1,5 г/л. Типово він починається тоді, коли синдром вивільнення цитокінів уже минає.',
              'This suggests a haemophagocytic syndrome caused by the immune therapy. Ferritin is above 5 times the upper limit of normal or rises fast. Transaminases often exceed 5 times the upper limit and fibrinogen is below 1.5 g/L. It typically begins when cytokine release syndrome is already resolving.',
              ['astct-2026'],
            ),
            point(
              'Припиніть уводити біспецифічне антитіло, покличте гематолога й почніть глюкокортикоїд з анакінрою. Якщо не допоможе, гематолог вирішує про руксолітиніб або етопозид. При фібриногені нижче 1,5 г/л розгляньте його поповнення.',
              'Stop the bispecific antibody, call the haematologist and start a glucocorticoid with anakinra. If that fails, the haematologist decides on ruxolitinib or etoposide. With fibrinogen below 1.5 g/L consider replacing it.',
              ['iechs-review', 'asco', 'tepkinly'],
            ),
          ],
        },
      ],
    },
    {
      id: 'resume',
      title: text(
        'Вирішіть, чи можна вводити препарат знову',
        'Decide whether the drug can be given again',
      ),
      timing: text('коли всі ознаки минули', 'when all signs have resolved'),
      actions: [
        point(
          'Глофітамаб і мосунетузумаб: наступну інфузію проводять, коли ознак синдрому вивільнення цитокінів немає щонайменше 72 години. Після ступеня 3 мосунетузумаб уводять у стаціонарі вдвічі повільніше.',
          'Glofitamab and mosunetuzumab: the next infusion is given when there have been no signs of cytokine release syndrome for at least 72 hours. After grade 3, mosunetuzumab is given in hospital at half the rate.',
          ['columvi', 'lunsumio'],
        ),
        point(
          'Блінатумомаб після ступеня 3 синдрому вивільнення цитокінів або нейротоксичності ступеня 2–3: коли все минуло, почніть з 9 мкг на добу, а через 7 днів без рецидиву поверніться до 28 мкг. Після нейротоксичності за 1–3 години до поновлення дайте до 20 мг дексаметазону. Дози для хворих від 45 кг.',
          'Blinatumomab after grade 3 cytokine release syndrome or grade 2–3 neurotoxicity: once everything has resolved, restart at 9 mcg a day and return to 28 mcg after 7 days without recurrence. After neurotoxicity give up to 20 mg of dexamethasone 1–3 hours before restarting. The doses are for patients of 45 kg or more.',
          ['blincyto'],
        ),
        point(
          'Якщо між дозами минуло більше часу, ніж дозволяє інструкція, підготовчі дози повторюють. Точні проміжки подивіться в інструкції саме цього препарату.',
          'If the gap between doses is longer than the label allows, the step-up doses are repeated. Look up the exact intervals in the label of that drug.',
          ['columvi', 'lunsumio', 'blood-panel'],
        ),
      ],
      branches: [
        {
          condition: text(
            'Синдром вивільнення цитокінів був ступеня 4',
            'Cytokine release syndrome was grade 4',
          ),
          actions: [
            point(
              'Більше ніколи не вводьте жодного з чотирьох препаратів. Епкоритамаб скасовують назавжди ще й тоді, коли ступінь 3 тривав понад 72 години або повторився більш ніж двічі, а глофітамаб — якщо ступінь 3 виник і після наступної інфузії.',
              'Never give any of the four drugs again. Epcoritamab is also stopped for good if grade 3 lasted more than 72 hours or occurred more than twice, and glofitamab if grade 3 recurs at a subsequent infusion.',
              ['tepkinly', 'columvi', 'lunsumio', 'blincyto'],
            ),
          ],
        },
        {
          condition: text(
            'Нейротоксичність була ступеня 3 або 4',
            'Neurotoxicity was grade 3 or 4',
          ),
          actions: [
            point(
              'Після ступеня 4 скасуйте препарат назавжди. Епкоритамаб скасовують уже після ступеня 3. Блінатумомаб — після ступеня 3, якщо він виник на дозі 9 мкг на добу чи тривав понад 7 днів, а також після більш ніж одного нападу судом.',
              'After grade 4 stop the drug for good. Epcoritamab is stopped already after grade 3. Blinatumomab is stopped after grade 3 if it arose at 9 mcg a day or lasted more than 7 days, and after more than one seizure.',
              ['tepkinly', 'columvi', 'lunsumio', 'blincyto'],
            ),
            point(
              'Постійне скасування глофітамабу розгляньте, якщо ступінь 3 не минає за 7 днів, а мосунетузумабу — якщо ступінь 3 повторився.',
              'Consider stopping glofitamab for good if grade 3 does not improve within 7 days, and mosunetuzumab if grade 3 recurs.',
              ['columvi', 'lunsumio'],
            ),
          ],
        },
      ],
    },
  ],
  drugs: [
    {
      name: text('Тоцилізумаб', 'Tocilizumab'),
      dose: text(
        '8 мг/кг внутрішньовенно за 60 хвилин, не більше 800 мг за одне введення. Повторити можна не раніше ніж через 8 годин.',
        '8 mg/kg intravenously over 60 minutes, no more than 800 mg per infusion. It can be repeated after at least 8 hours.',
      ),
      note: text(
        'Доза для хворих від 30 кг. Розведіть до 100 мл розчином натрію хлориду 0,9 %. Після біспецифічних антитіл — до 2 доз на епізод і до 3 за 6 тижнів, після CAR-T — до 4 доз загалом. Блокує інтерлейкін-6. Ізольовану нейротоксичність не лікує. За інструкцією, протипоказаний при активній тяжкій інфекції, тому посіви й антибіотики не можна відкладати. Після нього C-реактивний білок уже не відбиває перебігу запалення.',
        'The dose is for patients of 30 kg or more. Dilute to 100 mL with 0.9% sodium chloride. After bispecific antibodies up to 2 doses per episode and 3 in 6 weeks; after CAR-T cells up to 4 doses in total. It blocks interleukin-6. It does not treat isolated neurotoxicity. The label contraindicates it in active severe infection, so cultures and antibiotics must not be delayed. After it C-reactive protein no longer reflects the course of the inflammation.',
      ),
      sources: ['roactemra', 'blood-panel', 'asco', 'utd-crs'],
      drugId: 'tocilizumab',
    },
    {
      name: text('Дексаметазон', 'Dexamethasone'),
      dose: text(
        '10 мг внутрішньовенно кожні 12 годин при ступені 2 синдрому вивільнення цитокінів, кожні 6 годин при ступені 3 і 20 мг кожні 6 годин при ступені 4. При нейротоксичності ступеня 3–4 — 10 мг кожні 6 годин.',
        '10 mg intravenously every 12 hours for grade 2 cytokine release syndrome, every 6 hours for grade 3, and 20 mg every 6 hours for grade 4. For neurotoxicity of grade 3–4, 10 mg every 6 hours.',
      ),
      note: text(
        'Добре проникає в мозок. Коли стан покращився до ступеня 1, дозу поступово знижують: UpToDate радить зменшувати її на 25–50 % кожні 24–48 годин. Якщо знизити надто швидко, нейротоксичність може повернутися. Після блінатумомабу інструкція обмежує дозу 24 мг на добу. Подумайте про профілактику грибкових інфекцій.',
        'It enters the brain well. After improvement to grade 1 the dose is tapered: UpToDate advises lowering it by 25–50% every 24–48 hours. If tapered too fast, neurotoxicity may return. After blinatumomab the label limits the dose to 24 mg a day. Consider antifungal prophylaxis.',
      ),
      sources: ['blood-panel', 'utd-icans', 'blincyto', 'asco', 'iechs-review'],
      drugId: 'dexamethasone',
    },
    {
      name: text('Метилпреднізолон', 'Methylprednisolone'),
      dose: text(
        '1000 мг на добу внутрішньовенно, якщо не допомогли дексаметазон і тоцилізумаб або нейротоксичність сягнула ступеня 4.',
        '1000 mg a day intravenously if dexamethasone and tocilizumab have failed or neurotoxicity has reached grade 4.',
      ),
      note: text(
        'При нейротоксичності ступеня 4 — 3 дні, далі знижують. Після CAR-T ASCO при синдромі вивільнення цитокінів ступеня 4 починає з 500 мг кожні 12 годин.',
        'For grade 4 neurotoxicity 3 days, then a taper. After CAR-T cells ASCO starts with 500 mg every 12 hours for grade 4 cytokine release syndrome.',
      ),
      sources: ['tepkinly', 'columvi', 'lunsumio', 'asco'],
      drugId: 'methylprednisolone',
    },
    {
      name: text('Парацетамол', 'Paracetamol'),
      dose: text(
        '650–1000 мг усередину, не частіше ніж кожні 6–8 годин. При ступенях 3–4 — 1000 мг внутрішньовенно до 3–4 разів на добу, якщо безпечно.',
        '650–1000 mg by mouth, no more often than every 6–8 hours. At grades 3–4, 1000 mg intravenously up to 3–4 times a day when safe.',
      ),
      note: text(
        'Зважайте на печінкові проби: під час синдрому трансамінази нерідко підвищені.',
        'Watch the liver tests: transaminases are often raised during the syndrome.',
      ),
      sources: ['blood-panel', 'roactemra'],
      drugId: 'paracetamol',
    },
    {
      name: text('Анакінра', 'Anakinra'),
      dose: text(
        '100 мг кожні 12 годин при нейротоксичності ступеня 3–4, яка триває понад 24 години, до її зникнення.',
        '100 mg every 12 hours for neurotoxicity of grade 3–4 lasting more than 24 hours, until it resolves.',
      ),
      note: text(
        'Блокує рецептор інтерлейкіну-1. Способу введення експертна група не вказує, а в Україні зареєстровано шприци для підшкірного введення. При гемофагоцитарному синдромі після CAR-T настанова EBMT/EHA називає 100 мг 2–4 рази на добу підшкірно або внутрішньовенно, але лише як думку експертів. Для синдрому вивільнення цитокінів усталеної дози немає. Це застосування поза інструкцією.',
        'It blocks the interleukin-1 receptor. The expert panel does not state the route; the syringes registered in Ukraine are for injection under the skin. For haemophagocytic syndrome after CAR-T cells the EBMT/EHA guideline names 100 mg 2–4 times a day under the skin or intravenously, but only as expert opinion. There is no established dose for cytokine release syndrome. This is off-label use.',
      ),
      sources: ['blood-panel', 'iechs-review', 'ebmt', 'register'],
      drugId: 'anakinra',
    },
    {
      name: text('Силтуксимаб', 'Siltuximab'),
      dose: null,
      note: text(
        'Згадується як запасний препарат, якщо тоцилізумаб і глюкокортикоїд не допомогли, але прочитані джерела дози не наводять. UpToDate зазначає, що користь після тоцилізумабу не доведена.',
        'It is mentioned as a reserve drug when tocilizumab and a glucocorticoid have failed, but the sources read give no dose. UpToDate notes that a benefit after tocilizumab is unproven.',
      ),
      sources: ['tepkinly', 'blood-panel', 'utd-crs'],
    },
    {
      name: text('Лоразепам', 'Lorazepam'),
      dose: text(
        '4 мг внутрішньовенно, не швидше 2 мг за хвилину. Якщо через 3–5 хвилин судоми тривають, повторіть.',
        '4 mg intravenously, no faster than 2 mg per minute. Repeat if the seizure continues after 3–5 minutes.',
      ),
      note: text(
        'Інший варіант — 0,1 мг/кг. Немає лоразепаму — діазепам 0,15 мг/кг внутрішньовенно, до 10 мг за раз. Немає вени — мідазолам 10 мг у м’яз. Усі ці препарати пригнічують дихання й можуть знизити тиск, тож майте під рукою мішок для ручної вентиляції.',
        'The alternative is 0.1 mg/kg. Without lorazepam use diazepam 0.15 mg/kg intravenously, up to 10 mg per dose. Without a vein use midazolam 10 mg into the muscle. All of them depress breathing and may lower the pressure, so keep a bag for manual ventilation at hand.',
      ),
      sources: ['utd-status'],
    },
    {
      name: text('Леветирацетам', 'Levetiracetam'),
      dose: text(
        'Для профілактики 500 мг двічі на добу. Якщо судоми не минають — 60 мг/кг внутрішньовенно за 15 хвилин, не більше 4500 мг.',
        'For prevention 500 mg twice a day. For continuing seizures 60 mg/kg intravenously over 15 minutes, no more than 4500 mg.',
      ),
      note: text(
        'Його обирають тому, що він мало взаємодіє з іншими ліками й менше шкодить серцю та печінці.',
        'It is preferred because it interacts little with other drugs and is less harmful to the heart and liver.',
      ),
      sources: ['utd-icans', 'utd-status'],
    },
    {
      name: text('Маніт', 'Mannitol'),
      dose: text(
        '1 г/кг внутрішньовенно болюсом, далі за потреби 0,25–0,5 г/кг кожні 6–8 годин.',
        '1 g/kg intravenously as a bolus, then 0.25–0.5 g/kg every 6–8 hours if needed.',
      ),
      note: text(
        'Дозу взято з розділу про високий внутрішньочерепний тиск загалом. В Україні розчин 15 %, тому 1 г/кг — це приблизно 6,7 мл/кг. Діє за лічені хвилини. Може знизити тиск і зашкодити ниркам. Обережно при нирковій недостатності; насторожують натрій понад 150 ммоль/л і осмолярність понад 320 мОсм.',
        'The dose comes from the topic on raised intracranial pressure in general. The Ukrainian solution is 15%, so 1 g/kg is about 6.7 mL/kg. It acts within minutes. It may lower the blood pressure and harm the kidneys. Use with care in renal failure; sodium above 150 mmol/L and osmolality above 320 mOsm are warning signs.',
      ),
      sources: ['utd-icp', 'register'],
    },
  ],
  escalate: [
    point(
      'Синдром вивільнення цитокінів ступеня 3 або 4, тобто потрібні вазопресори чи понад 6 л/хв кисню. Частина хворих зі ступенем 2 теж потребує інтенсивної терапії.',
      'Cytokine release syndrome of grade 3 or 4, meaning vasopressors or more than 6 L/min of oxygen. Some patients with grade 2 need intensive care as well.',
      ['utd-crs', 'asco', 'blood-panel'],
    ),
    point(
      'Нейротоксичність ступеня 3 або 4, судоми чи швидке погіршення свідомості. Хворому в комі може бути потрібна інтубація, щоб захистити дихальні шляхи.',
      'Neurotoxicity of grade 3 or 4, seizures or a rapid fall in consciousness. A comatose patient may need intubation to protect the airway.',
      ['asco', 'utd-icans', 'blood-panel'],
    ),
    point(
      'Нейротоксичність ступеня 2 разом із синдромом вивільнення цитокінів ступеня 2 або вище: розгляньте переведення.',
      'Neurotoxicity of grade 2 together with cytokine release syndrome of grade 2 or higher: consider a transfer.',
      ['asco'],
    ),
    point(
      'Підозра на гемофагоцитарний синдром: негайно кличте гематолога.',
      'Suspected haemophagocytic syndrome: call the haematologist at once.',
      ['astct-2026', 'iechs-review'],
    ),
  ],
  avoid: [
    point(
      'Не пояснюйте гарячку самим лише антитілом, доки не виключено інфекцію, а надто при нейтропенії.',
      'Do not blame the antibody alone for the fever until infection has been excluded, above all in neutropenia.',
      ['utd-crs', 'asco'],
    ),
    point(
      'Не лікуйте тоцилізумабом нейротоксичність без синдрому вивільнення цитокінів.',
      'Do not treat neurotoxicity without cytokine release syndrome with tocilizumab.',
      ['asco', 'utd-icans', 'tepkinly'],
    ),
    point(
      'Не робіть люмбальної пункції при ступені 3–4, доки не виключили набряк мозку на томограмі й не перевірили тромбоцити та згортання: можливі вклинення мозку й кровотеча.',
      'Do not perform a lumbar puncture at grade 3–4 until imaging has excluded brain oedema and platelets and clotting have been checked: herniation and bleeding are possible.',
      ['utd-icans'],
    ),
    point(
      'Не застосовуйте гранулоцитарно-макрофагального колонієстимулювального фактора (ГМ-КСФ) при нейтропенії під час синдрому. Гранулоцитарний фактор (Г-КСФ) розглянути можна.',
      'Do not use granulocyte-macrophage colony-stimulating factor (GM-CSF) for neutropenia during the syndrome. Granulocyte factor (G-CSF) may be considered.',
      ['asco'],
    ),
    point(
      'Не дозволяйте хворому з ознаками нейротоксичності сідати за кермо чи працювати з небезпечними механізмами.',
      'Do not let a patient with signs of neurotoxicity drive or operate dangerous machinery.',
      ['blood-panel'],
    ),
  ],
  monitoring: [
    point(
      'При гарячці міряйте температуру кожні 1–2 години, а за змоги й тиск, пульс і насичення крові киснем. Діяти треба негайно, якщо систолічний тиск нижчий за 90 мм рт. ст. і впав більш ніж на 10 від звичного, насичення нижче 90 %, з’явилися слабкість, запаморочення чи сплутаність.',
      'In fever take the temperature every 1–2 hours and, where possible, blood pressure, pulse and oxygen saturation. Act at once if systolic pressure is below 90 mmHg and more than 10 below the usual value, saturation is below 90%, or weakness, dizziness or confusion appears.',
      ['blood-panel'],
    ),
    point(
      'Шкалу ICE й силу в руках і ногах перевіряйте щонайменше двічі на добу. Щоразу порівнюйте почерк із попереднім записом: проба письма допомагає помітити початок нейротоксичності.',
      'Check the ICE score and limb strength at least twice a day. Compare the handwriting with the previous sample each time: a writing test helps to notice the onset of neurotoxicity.',
      ['asco', 'utd-icans', 'blincyto'],
    ),
    point(
      'Аналізи крові при тяжкому перебігу повторюйте щонайменше раз на добу. Синдром минув, коли немає гарячки, а кисень і вазопресори більше не потрібні.',
      'In a severe course repeat the blood tests at least daily. The syndrome has resolved when there is no fever and neither oxygen nor vasopressors are needed.',
      ['utd-crs'],
    ),
    point(
      'Під час зниження дексаметазону пильнуйте, чи не повертається нейротоксичність.',
      'While dexamethasone is being tapered, watch for the return of neurotoxicity.',
      ['asco'],
    ),
  ],
  prevention: [
    point(
      'Не пропускайте підготовчих доз: їх нарощують саме для того, щоб лімфоцити активувалися поступово. Епкоритамаб — 0,16 мг, 0,8 мг і 48 мг з тижневим інтервалом, а при фолікулярній лімфомі перед 48 мг додають ще 3 мг. Глофітамаб — 2,5, 10 і 30 мг після обінутузумабу. Мосунетузумаб внутрішньовенно — 1, 2 і 60 мг. Блінатумомаб при рецидиві — 9, потім 28 мкг на добу.',
      'Do not skip the step-up doses: they are raised precisely so that the lymphocytes are activated gradually. Epcoritamab: 0.16 mg, 0.8 mg and 48 mg a week apart, with 3 mg added before 48 mg in follicular lymphoma. Glofitamab: 2.5, 10 and 30 mg after obinutuzumab. Intravenous mosunetuzumab: 1, 2 and 60 mg. Blinatumomab in relapse: 9, then 28 mcg a day.',
      ['tepkinly', 'columvi', 'lunsumio', 'blincyto'],
    ),
    point(
      'Перед епкоритамабом у першому циклі: за 30–120 хвилин дексаметазон 15 мг, дифенгідрамін 50 мг і парацетамол 650–1000 мг, а дексаметазон ще й три наступні дні. Рідини 2–3 л за добу до ін’єкції й стільки само за добу після, а перед уведенням 500 мл ізотонічного розчину внутрішньовенно. Препарати від високого тиску за 24 години до ін’єкції не дають.',
      'Before epcoritamab in cycle 1: dexamethasone 15 mg, diphenhydramine 50 mg and paracetamol 650–1000 mg 30–120 minutes ahead, and dexamethasone for the next three days as well. Fluid 2–3 L in the 24 hours before and the same in the 24 hours after, with 500 mL of isotonic solution intravenously before the dose. Antihypertensive drugs are held for 24 hours before the injection.',
      ['tepkinly'],
    ),
    point(
      'Перед глофітамабом (перші чотири введення) і мосунетузумабом (цикли 1–2): дексаметазон 20 мг внутрішньовенно щонайменше за годину, а парацетамол і дифенгідрамін щонайменше за 30 хвилин до інфузії.',
      'Before glofitamab (the first four infusions) and mosunetuzumab (cycles 1–2): dexamethasone 20 mg intravenously at least one hour ahead, and paracetamol and diphenhydramine at least 30 minutes before the infusion.',
      ['columvi', 'lunsumio'],
    ),
    point(
      'Перед кожним циклом блінатумомабу при рецидиві: дексаметазон 20 мг внутрішньовенно за годину, парацетамол перші 48 годин. Якщо в кістковому мозку від 50 % бластів або в крові їх понад 15 × 10⁹/л, спершу проводять передфазу дексаметазоном, не більше 24 мг на добу.',
      'Before each cycle of blinatumomab in relapse: dexamethasone 20 mg intravenously one hour ahead and paracetamol for the first 48 hours. If the marrow has 50% blasts or more or the blood more than 15 × 10⁹/L, a dexamethasone pre-phase of no more than 24 mg a day comes first.',
      ['blincyto'],
    ),
    point(
      'Після першої дози глофітамабу хворий лишається під наглядом щонайменше 10 годин від кінця інфузії, а в поєднанні з гемцитабіном і оксаліплатином — 4 години.',
      'After the first dose of glofitamab the patient stays under observation for at least 10 hours from the end of the infusion, or 4 hours when it is combined with gemcitabine and oxaliplatin.',
      ['columvi'],
    ),
    point(
      'Поясніть хворому й рідним, за яких ознак негайно телефонувати: температура 38 °C, запаморочення, задишка, сплутаність, зміна мови чи почерку. Не вводьте препарату під час активної інфекції.',
      'Explain to the patient and family which signs mean an immediate call: a temperature of 38 °C, dizziness, breathlessness, confusion, a change in speech or handwriting. Do not give the drug during an active infection.',
      ['blood-panel', 'tepkinly'],
    ),
  ],
  remarks: [
    point(
      'Синдром ступеня 4 після CAR-T: ASCO разом із тоцилізумабом починає з метилпреднізолону 500 мг кожні 12 годин, і саме цю схему наведено в кроці. EBMT/EHA починає з дексаметазону 20 мг кожні 6 годин 3 дні, а метилпреднізолон 1000 мг на добу дає, якщо дексаметазон не допоміг.',
      'Grade 4 syndrome after CAR-T cells: together with tocilizumab ASCO starts with methylprednisolone 500 mg every 12 hours, and this is the scheme in the step. EBMT/EHA starts with dexamethasone 20 mg every 6 hours for 3 days and gives methylprednisolone 1000 mg a day if dexamethasone has not helped.',
      ['asco', 'ebmt'],
    ),
    point(
      'Джерела розходяться в тому, що дати першим після біспецифічного антитіла. UpToDate при тяжкому синдромі починає з глюкокортикоїду, а тоцилізумаб додає, якщо відповідь недостатня. Інструкції й експертна група при ступені 3–4 дають обидва препарати разом. При ступені 2 інструкція епкоритамабу рекомендує тоцилізумаб, а інструкція глофітамабу — глюкокортикоїд, тоді як тоцилізумаб радить лише розглянути.',
      'The sources differ on what to give first after a bispecific antibody. UpToDate starts severe cases with a glucocorticoid and adds tocilizumab if the response is inadequate. The labels and the expert panel give both together at grade 3–4. At grade 2 the epcoritamab label recommends tocilizumab, while the glofitamab label gives a glucocorticoid and says tocilizumab may be considered.',
      ['utd-crs', 'tepkinly', 'columvi', 'blood-panel'],
    ),
    point(
      'Межі для тоцилізумабу теж різні. UpToDate, інструкція тоцилізумабу й ASCO допускають 4 дози загалом (ASCO — не більше 3 за добу). Інструкція мосунетузумабу й експертна група обмежують 2 дозами на епізод і 3 за 6 тижнів, глофітамабу — 3 за 6 тижнів, епкоритамабу — 2 за добу.',
      'The limits for tocilizumab differ as well. UpToDate, the tocilizumab label and ASCO allow 4 doses in total (ASCO no more than 3 a day). The mosunetuzumab label and the expert panel limit it to 2 doses per episode and 3 in 6 weeks, the glofitamab label to 3 in 6 weeks, the epcoritamab label to 2 a day.',
      ['utd-crs', 'roactemra', 'asco', 'lunsumio', 'blood-panel', 'columvi', 'tepkinly'],
    ),
    point(
      'Якщо гарячка почалася під час інфузії, інструкції глофітамабу (ступінь 1) і мосунетузумабу (ступені 1–2) дозволяють продовжити її того самого дня, коли ознаки минуть: глофітамаб повільніше, мосунетузумаб при ступені 2 удвічі повільніше. Експертна група радить того дня інфузії не поновлювати.',
      'If fever begins during an infusion, the labels of glofitamab (grade 1) and mosunetuzumab (grades 1–2) allow it to be restarted the same day once the signs resolve: glofitamab at a slower rate, mosunetuzumab at half the rate for grade 2. The expert panel advises not restarting it that day.',
      ['columvi', 'lunsumio', 'blood-panel'],
    ),
    point(
      'Коли нейротоксичність поєднана із синдромом вивільнення цитокінів, інструкція глофітамабу дає тоцилізумаб і дексаметазон, а епкоритамабу радить за змоги обрати анакінру або силтуксимаб. UpToDate вважає ці два препарати при нейротоксичності дослідницькими.',
      'When neurotoxicity coincides with cytokine release syndrome, the glofitamab label gives tocilizumab and dexamethasone, while the epcoritamab label advises anakinra or siltuximab where possible. UpToDate regards both of these drugs as investigational in neurotoxicity.',
      ['columvi', 'tepkinly', 'utd-icans'],
    ),
    point(
      'UpToDate пропонує оцінювати нейротоксичність біспецифічних антитіл за загальною шкалою побічних явищ CTCAE. Європейські інструкції й експертна група користуються шкалою ICE, тому тут наведено саме її.',
      'UpToDate suggests grading the neurotoxicity of bispecific antibodies with the general adverse event scale CTCAE. The European labels and the expert panel use the ICE score, so it is the one given here.',
      ['utd-icans', 'tepkinly', 'columvi', 'blood-panel'],
    ),
    point(
      'Люмбальну пункцію ASCO рекомендує при нейротоксичності від ступеня 3, а UpToDate — лише вибірково, бо при набряку мозку вона небезпечна.',
      'ASCO recommends a lumbar puncture in neurotoxicity of grade 3 or higher; UpToDate only selectively, because it is dangerous in brain oedema.',
      ['asco', 'utd-icans'],
    ),
    point(
      'Щодо гемофагоцитарного синдрому думки теж розходяться. ASCO 2021 року при ураженні органів від ступеня 3 починає з антагоніста інтерлейкіну-6 і глюкокортикоїду, а анакінру додає через 48 годин. Новіший огляд ставить анакінру з глюкокортикоїдом на перше місце.',
      'Opinions on haemophagocytic syndrome differ too. ASCO in 2021 started with an interleukin-6 antagonist and a glucocorticoid for organ toxicity of grade 3 or higher and added anakinra after 48 hours. A newer review puts anakinra with a glucocorticoid first.',
      ['asco', 'iechs-review'],
    ),
    point(
      'У вересні 2026 року ASTCT оновило шкалу. Повного тексту прочитати не вдалося, лише відкритий стислий виклад: ступені збережено, а з ознак четвертого ступеня нейротоксичності вилучено двобічний параліч шостого черепного нерва. Про однобічний виклад не каже. Ступені нейротоксичності й шкалу ICE тут подано за європейськими інструкціями та ASCO, які спираються на версію 2019 року. Настанови ASCO та EBMT/EHA стосуються лише CAR-T.',
      'In September 2026 ASTCT updated the scale. Its full text could not be read, only the open summary: the grades are kept, and bilateral sixth cranial nerve palsy has been removed from the signs of grade 4 neurotoxicity. The summary does not mention a one-sided palsy. The neurotoxicity grades and the ICE score here follow the European labels and ASCO, which rest on the 2019 version. The ASCO and EBMT/EHA guidelines cover CAR-T cells only.',
      ['astct-2026', 'tepkinly', 'asco', 'ebmt'],
    ),
    point(
      'В Україні зареєстровано епкоритамаб, тоцилізумаб для внутрішньовенного введення (Актемра, Автозма), анакінру, лоразепам, діазепам і мідазолам в ампулах, леветирацетам для інфузій і маніт 15 %. Блінатумомабу, глофітамабу, мосунетузумабу й силтуксимабу в реєстрі немає. У Європі тоцилізумаб схвалено для синдрому, спричиненого CAR-T, а після біспецифічних антитіл його дають поза показаннями з його інструкції.',
      'Registered in Ukraine are epcoritamab, intravenous tocilizumab (Actemra, Avtozma), anakinra, lorazepam, diazepam and midazolam in ampoules, levetiracetam for infusion and 15% mannitol. Blinatumomab, glofitamab, mosunetuzumab and siltuximab are not in the register. In Europe tocilizumab is approved for the syndrome caused by CAR-T cells; after bispecific antibodies it is given outside the indications of its own label.',
      ['register', 'roactemra'],
    ),
    point(
      'Теклістамаб, елранатамаб і талкветамаб спричиняють ті самі синдроми. Їхніх інструкцій для цієї сторінки не читали, тож час початку, премедикацію й правила скасування дивіться в них.',
      'Teclistamab, elranatamab and talquetamab cause the same syndromes. Their labels were not read for this page, so look there for the time of onset, premedication and stopping rules.',
      ['utd-icans', 'utd-crs'],
    ),
  ],
  links: [
    {
      label: text(
        'Сепсис і септичний шок при нейтропенії: антибіотики й норадреналін',
        'Sepsis and septic shock in the neutropenic patient: antibiotics and norepinephrine',
      ),
      to: routes.emergency('neutropenic-sepsis'),
    },
    {
      label: text(
        'Анафілаксія та інфузійні реакції на протипухлинні препарати',
        'Anaphylaxis and infusion reactions to cancer drugs',
      ),
      to: routes.emergency('anaphylaxis-infusion-reactions'),
    },
    {
      label: text('Синдром лізису пухлини', 'Tumour lysis syndrome'),
      to: routes.emergency('tumor-lysis'),
    },
    {
      label: text('Гемофагоцитарний лімфогістіоцитоз', 'Haemophagocytic lymphohistiocytosis'),
      to: routes.disease('hlh'),
    },
  ],
  articles: ['uptodate', 'nccn', 'other'],
  sources: [
    {
      id: 'utd-crs',
      name: 'UpToDate: Cytokine release syndrome (CRS)',
      url: 'https://www.uptodate.com/contents/cytokine-release-syndrome-crs',
      checkedOn: '2026-12-22',
      updatedOn: '2026-11-18',
    },
    {
      id: 'utd-icans',
      name: 'UpToDate: Immune effector cell-associated neurotoxicity syndrome (ICANS) and other neurologic toxicities of CAR-T cell and related therapies',
      url: 'https://www.uptodate.com/contents/immune-effector-cell-associated-neurotoxicity-syndrome-icans-and-other-neurologic-toxicities-of-car-t-cell-and-related-therapies',
      checkedOn: '2026-12-22',
      updatedOn: '2026-09-09',
    },
    {
      id: 'utd-status',
      name: 'UpToDate: Convulsive status epilepticus in adults: Management',
      url: 'https://www.uptodate.com/contents/convulsive-status-epilepticus-in-adults-management',
      checkedOn: '2026-12-22',
      updatedOn: '2026-11-25',
    },
    {
      id: 'utd-icp',
      name: 'UpToDate: Evaluation and management of elevated intracranial pressure in adults',
      url: 'https://www.uptodate.com/contents/evaluation-and-management-of-elevated-intracranial-pressure-in-adults',
      checkedOn: '2026-12-22',
      updatedOn: '2024-11-13',
    },
    {
      id: 'astct-2026',
      name: 'ASTCT consensus grading, 2026 update (Transplant Cell Ther 2026;32:1189), open summary at Guideline Central only',
      url: 'https://www.guidelinecentral.com/guideline/5262629/',
      checkedOn: '2026-12-22',
      updatedOn: '2026-09-17',
    },
    {
      id: 'blood-panel',
      name: 'Consensus recommendations on the management of toxicity associated with CD3×CD20 bispecific antibody therapy (Blood 2024;143:1565)',
      url: 'https://ashpublications.org/blood/article/143/16/1565/514709/Consensus-recommendations-on-the-management-of',
      checkedOn: '2026-12-22',
    },
    {
      id: 'asco',
      name: 'ASCO guideline: immune-related adverse events of CAR T-cell therapy (J Clin Oncol 2021)',
      url: 'https://ascopubs.org/doi/full/10.1200/JCO.21.01992',
      checkedOn: '2026-12-22',
      updatedOn: '2021-11-01',
    },
    {
      id: 'ebmt',
      name: 'EBMT, JACIE and EHA: management of adults and children receiving CAR T-cell therapy, 2021 recommendations (Ann Oncol 2022;33:259)',
      url: 'https://doi.org/10.1016/j.annonc.2021.12.003',
      checkedOn: '2026-12-23',
    },
    {
      id: 'tepkinly',
      name: 'EMA: Tepkinly (epcoritamab), summary of product characteristics',
      url: 'https://www.ema.europa.eu/en/documents/product-information/tepkinly-epar-product-information_en.pdf',
      checkedOn: '2026-12-22',
    },
    {
      id: 'columvi',
      name: 'EMA: Columvi (glofitamab), summary of product characteristics',
      url: 'https://www.ema.europa.eu/en/documents/product-information/columvi-epar-product-information_en.pdf',
      checkedOn: '2026-12-22',
    },
    {
      id: 'lunsumio',
      name: 'EMA: Lunsumio (mosunetuzumab), summary of product characteristics',
      url: 'https://www.ema.europa.eu/en/documents/product-information/lunsumio-epar-product-information_en.pdf',
      checkedOn: '2026-12-22',
    },
    {
      id: 'blincyto',
      name: 'EMA: Blincyto (blinatumomab), summary of product characteristics',
      url: 'https://www.ema.europa.eu/en/documents/product-information/blincyto-epar-product-information_en.pdf',
      checkedOn: '2026-12-22',
    },
    {
      id: 'roactemra',
      name: 'EMA: RoActemra (tocilizumab), summary of product characteristics',
      url: 'https://www.ema.europa.eu/en/documents/product-information/roactemra-epar-product-information_en.pdf',
      checkedOn: '2026-12-22',
    },
    {
      id: 'iechs-review',
      name: 'Haemophagocytic syndrome after CAR-T cells: case report and literature review (PMC12661470)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12661470/',
      checkedOn: '2026-12-22',
    },
    {
      id: 'register',
      name: 'State Register of Medicinal Products of Ukraine (open data)',
      url: 'https://data.gov.ua/dataset/fded13b8-4e2c-4c48-bf14-65d0e3106463',
      checkedOn: '2026-12-22',
    },
  ],
}

export default entry
