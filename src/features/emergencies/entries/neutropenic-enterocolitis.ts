import { routes } from '../../../app/routes'
import { text, type Emergency } from '../types'

/**
 * Neutropenic enterocolitis (typhlitis) in an adult. Shock is the page on neutropenic sepsis; here
 * is what the bowel itself adds: imaging, anaerobic cover, bowel rest, the surgeon.
 */
const entry: Emergency = {
  id: 'neutropenic-enterocolitis',
  group: 'infection',
  title: text('Нейтропенічний ентероколіт (тифліт)', 'Neutropenic enterocolitis (typhlitis)'),
  summary: text(
    'Хіміотерапія пошкоджує слизову кишки, а без нейтрофілів бактерії й гриби проникають у її стінку і спричиняють некроз. Кишка може перфорувати, а інфекція — перейти в сепсис. Тому при болю в животі на тлі нейтропенії антибіотик вводять одразу, а комп’ютерну томографію роблять рано.',
    'Chemotherapy damages the bowel lining, and without neutrophils bacteria and fungi invade the bowel wall and cause necrosis. The bowel may perforate and the infection may turn into sepsis. So in a neutropenic patient with abdominal pain the antibiotic is given at once and computed tomography is done early.',
  ),
  keywords: [
    'нейтропенічний ентероколіт',
    'некротичний ентероколіт',
    'тифліт',
    'ілеоцекальний синдром',
    'біль у животі',
    'пронос',
    'перфорація кишки',
    'потовщення стінки кишки',
    'фебрильна нейтропенія',
    'neutropenic enterocolitis',
    'necrotizing enterocolitis',
    'typhlitis',
    'ileocecal syndrome',
    'abdominal pain',
    'bowel perforation',
    'NEC',
  ],
  suspect: [
    {
      text: text(
        'Думайте про ентероколіт у кожного хворого, який має менше ніж 0,5 × 10⁹/л нейтрофілів, гарячку й біль у животі. Болить часто праворуч унизу, бо найчастіше уражена сліпа кишка, але біль може бути будь-де: він залежить від того, яка ділянка кишки запалена.',
        'Think of enterocolitis in anyone with fewer than 0.5 × 10⁹/L neutrophils, fever and abdominal pain. The pain is often in the right lower abdomen, because the caecum is affected most often, but it may be anywhere: it depends on which part of the bowel is inflamed.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Відсутність гарячки діагнозу не виключає. У великому італійському дослідженні її не було на початку 43 % епізодів: хворі мали лише біль у животі, пронос або те й інше.',
        'No fever does not rule it out. In a large Italian study 43% of episodes began without fever: the patients had only abdominal pain, diarrhoea or both.',
      ),
      sources: ['utd-aml', 'pisa'],
    },
    {
      text: text(
        'Без нейтрофілів ознаки запалення слабкі: живіт може бути майже м’яким і безболісним навіть тоді, коли в ньому вже розвивається тяжкий процес. Спокійний живіт під час огляду не є підставою відкласти знімок.',
        'Without neutrophils the signs of inflammation are faint: the abdomen may be almost soft and painless even when a serious process is under way. A quiet abdomen on examination is no reason to put off imaging.',
      ),
      sources: ['utd-dx'],
    },
    {
      text: text(
        'Глюкокортикоїди приховують гарячку. Якщо хворий їх отримує, підставою запідозрити інфекцію є вже частий пульс, часте дихання або низький тиск.',
        'Glucocorticoids hide fever. In a patient who takes them, a fast pulse, fast breathing or low blood pressure is already a reason to suspect infection.',
      ),
      sources: ['utd-overview'],
    },
    {
      text: text(
        'Можуть також бути здуття, переймистий біль, нудота, блювання, водянистий або кривавий пронос, кров із прямої кишки. Нерідко одночасно є виразки в роті й біль у горлі, бо слизова уражена всюди. Паралітична непрохідність кишки можлива, але нечаста.',
        'There may also be bloating, cramps, nausea, vomiting, watery or bloody diarrhoea and blood from the rectum. Mouth ulcers and a sore throat often come along, because the lining is damaged everywhere. Paralytic ileus is possible but uncommon.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Симптоми найчастіше з’являються на третьому тижні після хіміотерапії, типово близько 17-го дня, коли нейтрофілів найменше.',
        'Symptoms most often appear in the third week after chemotherapy, typically around day 17, when neutrophils are at their lowest.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Ризик найвищий під час індукції гострої мієлоїдної лейкемії (особливо за схемою «7 + 3») і після аутологічної трансплантації з кондиціонуванням BEAM. Його збільшують високі дози глюкокортикоїдів, старший вік у хворих після трансплантації та вже перенесений ентероколіт.',
        'The risk is highest during induction for acute myeloid leukaemia (above all with “7 + 3”) and after an autologous transplant with BEAM conditioning. High-dose glucocorticoids, older age after a transplant and a previous enterocolitis add to it.',
      ),
      sources: ['lausanne'],
    },
    {
      text: text(
        'Напружений живіт із симптомами подразнення очеревини або шок означають, що кишка могла перфорувати.',
        'A rigid abdomen with signs of peritoneal irritation, or shock, means that the bowel may have perforated.',
      ),
      sources: ['utd'],
    },
  ],
  criteria: [
    {
      text: text(
        'Діагноз ставлять, коли у хворого з нейтропенією є гарячка й біль у животі, а на комп’ютерній томограмі чи ультразвуковому дослідженні стінка кишки товща за 4 мм на відрізку, довшому за 30 мм. Інші причини треба виключити.',
        'The diagnosis is made when a neutropenic patient has fever and abdominal pain, and computed tomography or ultrasound shows a bowel wall thicker than 4 mm over more than 30 mm of length. Other causes have to be excluded.',
      ),
      sources: ['agiho-gi', 'lausanne'],
    },
    {
      text: text(
        'Стінка, товща за 10 мм, є ознакою гіршого прогнозу: такі хворі помирають частіше.',
        'A wall thicker than 10 mm is a sign of a worse outlook: more of these patients die.',
      ),
      sources: ['wses', 'pisa'],
    },
    {
      text: text(
        'Газ у стінці кишки (пневматоз), набряк брижі й розширені петлі підтверджують діагноз. Вільний газ у черевній порожнині означає перфорацію, а гнійник змушує її запідозрити.',
        'Gas in the bowel wall (pneumatosis), swelling of the mesentery and dilated loops support the diagnosis. Free gas in the abdominal cavity means perforation, and an abscess raises the suspicion of one.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Апендицит дуже схожий, але лікують його інакше. Гостра кровотеча з кишки свідчить радше про ентероколіт. Розрізнити їх зазвичай допомагає комп’ютерна томографія.',
        'Appendicitis looks very similar but is treated differently. Acute bleeding from the bowel points rather to enterocolitis. Computed tomography usually tells them apart.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Коліт через Clostridioides difficile треба виключити в кожного: за симптомами його важко відрізнити, і обидві хвороби можуть бути одночасно.',
        'Clostridioides difficile colitis has to be excluded in everyone: the symptoms hardly differ, and both diseases may be present at once.',
      ),
      sources: ['swab', 'utd'],
    },
    {
      text: text(
        'Після алогенної трансплантації подумайте про реакцію «трансплантат проти хазяїна»: вона зазвичай виникає вже після приживлення, часто разом із висипом або ураженням печінки, тоді як ентероколіт — до приживлення. Цитомегаловірусний коліт теж найімовірніший після трансплантації.',
        'After an allogeneic transplant think of graft-versus-host disease: it usually comes after engraftment, often with a rash or liver involvement, while enterocolitis comes before engraftment. Cytomegalovirus colitis is also most likely after a transplant.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Ішемічний коліт частіше буває в старших хворих і вражає переважно ліву половину товстої кишки. Можливі також норовірусна інфекція, гостре розширення товстої кишки без перешкоди (синдром Огілві), запалення жовчного міхура чи жовчних проток.',
        'Ischaemic colitis is more common in older patients and mostly affects the left side of the colon. Norovirus infection, acute dilatation of the colon without an obstruction (Ogilvie’s syndrome) and inflammation of the gallbladder or bile ducts are also possible.',
      ),
      sources: ['utd'],
    },
  ],
  workup: [
    {
      text: text(
        'Візьміть щонайменше два набори гемокультур із різних місць до першої дози антибіотика. Бактерії або гриби в крові при ентероколіті трапляються часто.',
        'Take at least two sets of blood cultures from separate sites before the first antibiotic dose. Bacteria or fungi in the blood are common in enterocolitis.',
      ),
      sources: ['utd', 'utd-fn'],
    },
    {
      text: text(
        'Надішліть кал на посів і на токсин Clostridioides difficile. Достатньо одного зразка неоформленого калу.',
        'Send stool for culture and for Clostridioides difficile toxin. One sample of unformed stool is enough.',
      ),
      sources: ['utd', 'agiho-gi'],
    },
    {
      text: text(
        'Замовте комп’ютерну томографію живота й таза. Контраст бажано дати і внутрішньовенно, і через рот. Якщо хворий блює, обходяться без контрасту через рот; якщо знижена функція нирок, зазвичай не вводять внутрішньовенного.',
        'Order computed tomography of the abdomen and pelvis. Contrast is best given both intravenously and by mouth. If the patient is vomiting, oral contrast is left out; if kidney function is impaired, intravenous contrast is usually avoided.',
      ),
      sources: ['utd', 'utd-dx'],
    },
    {
      text: text(
        'Якщо томографія недоступна або хворого небезпечно перевозити, зробіть ультразвукове дослідження кишки біля ліжка. Потрібен лікар, який уміє оцінювати стінку кишки. Нормальний результат діагнозу не виключає.',
        'If computed tomography is not available or moving the patient is unsafe, do a bowel ultrasound at the bedside. It takes someone trained to assess the bowel wall. A normal result does not rule the diagnosis out.',
      ),
      sources: ['pisa-ct', 'utd'],
    },
    {
      text: text(
        'Звичайна рентгенограма живота придатна лише для пошуку вільного газу. Сам ентероколіт вона пропускає майже в половині випадків.',
        'A plain abdominal radiograph is useful only to look for free gas. It misses enterocolitis itself in almost half of the cases.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Визначте загальний аналіз крові, електроліти, креатинін, печінкові проби, лактат і коагулограму. Порушення згортання треба знайти й виправити, бо кишка може кровити.',
        'Check the full blood count, electrolytes, creatinine, liver tests, lactate and coagulation. A clotting disorder has to be found and corrected, because the bowel may bleed.',
      ),
      sources: ['utd-sepsis', 'xia'],
    },
    {
      text: text(
        'Після алогенної трансплантації або при рецидиві гострої лейкемії перевірте також на цитомегаловірус.',
        'After an allogeneic transplant or in relapsed acute leukaemia, test for cytomegalovirus as well.',
      ),
      sources: ['lausanne', 'utd'],
    },
  ],
  algorithm: [
    {
      id: 'assess',
      title: text(
        'Оцініть стан і припиніть годування через рот',
        'Assess the patient and stop oral feeding',
      ),
      timing: text('одразу', 'at once'),
      actions: [
        {
          text: text(
            'Виміряйте тиск, пульс, частоту дихання, сатурацію й температуру, оцініть свідомість. Обережно пропальпуйте весь живіт і огляньте шкіру навколо відхідника. Пальцевого дослідження прямої кишки не робіть.',
            'Measure blood pressure, pulse, breathing rate, oxygen saturation and temperature; check consciousness. Palpate the whole abdomen gently and look at the skin around the anus. Do not do a digital rectal examination.',
          ),
          sources: ['utd-sepsis', 'utd-dx'],
        },
        {
          text: text(
            'Не давайте їсти, щоб кишка мала спокій, і почніть вводити рідину внутрішньовенно.',
            'Give nothing to eat, so that the bowel can rest, and start intravenous fluid.',
          ),
          sources: ['utd'],
        },
      ],
      branches: [
        {
          condition: text(
            'Низький тиск, сплутаність, холодна шкіра або мало сечі',
            'Low blood pressure, confusion, cool skin or little urine',
          ),
          actions: [
            {
              text: text(
                'Лікуйте як септичний шок: рідина болюсами, вазопресори, реаніматолог. Докладно це, а також коли додати аміноглікозид, описано на сторінці про сепсис при нейтропенії (посилання внизу). Одразу кличте хірурга, бо причиною може бути перфорація.',
                'Treat as septic shock: fluid boluses, vasopressors, intensive care. The page on sepsis in neutropenia has the details, including when to add an aminoglycoside (link below). Call the surgeon at once, as perforation may be the cause.',
              ),
              sources: ['utd-sepsis', 'utd'],
            },
          ],
          next: 'antibiotic',
        },
        {
          condition: text('Стан стабільний', 'The patient is stable'),
          actions: [
            {
              text: text(
                'Візьміть посіви й переходьте до антибіотика.',
                'Take the cultures and go on to the antibiotic.',
              ),
              sources: ['utd-fn'],
            },
          ],
          next: 'antibiotic',
        },
      ],
    },
    {
      id: 'antibiotic',
      title: text(
        'Введіть антибіотик, який діє на синьогнійну паличку й анаероби',
        'Give an antibiotic that covers Pseudomonas and anaerobes',
      ),
      timing: text('за 30–60 хвилин', 'within 30–60 minutes'),
      actions: [
        {
          text: text(
            'Почніть одразу після забору гемокультур. Не чекайте на томографію чи аналіз калу.',
            'Start as soon as the blood cultures are taken. Do not wait for the scan or the stool test.',
          ),
          sources: ['utd-fn'],
        },
        {
          text: text(
            'Перший варіант: цефепім 2 г внутрішньовенно кожні 8 годин разом із метронідазолом 500 мг внутрішньовенно кожні 8 годин. Без метронідазолу цефепіму замало, бо на анаероби він не діє.',
            'First option: cefepime 2 g intravenously every 8 hours together with metronidazole 500 mg intravenously every 8 hours. Cefepime without metronidazole is not enough, as it does not cover anaerobes.',
          ),
          grade: '2C',
          sources: ['utd', 'utd-fn'],
        },
        {
          text: text(
            'Другий варіант: сам піперацилін/тазобактам 4,5 г внутрішньовенно кожні 6 годин. Метронідазол до нього не потрібен.',
            'Second option: piperacillin/tazobactam alone, 4.5 g intravenously every 6 hours. It does not need metronidazole.',
          ),
          grade: '2C',
          sources: ['utd', 'utd-fn'],
        },
      ],
      branches: [
        {
          condition: text(
            'Алергія на ці препарати або раніше висівали стійкі до них бактерії',
            'Allergy to these drugs, or resistant bacteria grown before',
          ),
          actions: [
            {
              text: text(
                'Призначте меропенем 1 г кожні 8 годин або іміпенем 500 мг кожні 6 годин внутрішньовенно. Це вибір і тоді, коли раніше висівали бактерії з бета-лактамазами розширеного спектра. Метронідазол до карбапенемів не додають.',
                'Give meropenem 1 g every 8 hours or imipenem 500 mg every 6 hours intravenously. This is also the choice when extended-spectrum beta-lactamase producers were grown before. Metronidazole is not added to a carbapenem.',
              ),
              sources: ['utd', 'utd-fn'],
            },
          ],
          next: 'image',
        },
        {
          condition: text(
            'Аналіз на Clostridioides difficile ще не готовий',
            'The Clostridioides difficile result is still pending',
          ),
          actions: [
            {
              text: text(
                'Додайте ванкоміцин через рот по 125 мг 4 рази на добу й скасуйте його, якщо інфекцію виключено. Ванкоміцин із вени на цю бактерію в кишці не діє, тому потрібен саме прийом через рот.',
                'Add vancomycin by mouth, 125 mg 4 times a day, and stop it once the infection is excluded. Vancomycin given into a vein does not act on this organism in the bowel, so it has to be taken by mouth.',
              ),
              sources: ['utd', 'utd-cdi'],
            },
            {
              text: text(
                'Якщо є шок, непрохідність кишки або різко розширена товста кишка, дозу ванкоміцину через рот чи зонд збільшують до 500 мг 4 рази на добу й дають разом із метронідазолом внутрішньовенно по 500 мг кожні 8 годин.',
                'With shock, ileus or a grossly dilated colon, the dose of vancomycin by mouth or tube is raised to 500 mg 4 times a day and combined with intravenous metronidazole 500 mg every 8 hours.',
              ),
              sources: ['utd-cdi'],
            },
            {
              text: text(
                'Якщо інфекцію підтверджено, а шоку, непрохідності й різко розширеної кишки немає, UpToDate першим пропонує фідаксоміцин 200 мг через рот 2 рази на добу 10 днів: рецидивів після нього менше. Ванкоміцин через рот — добра заміна.',
                'Once the infection is confirmed, without shock, ileus or a grossly dilated colon, UpToDate puts fidaxomicin first, 200 mg by mouth twice a day for 10 days: fewer relapses follow it. Vancomycin by mouth is a good alternative.',
              ),
              sources: ['utd-cdi', 'agiho-gi'],
            },
          ],
          next: 'image',
        },
        {
          condition: text(
            'Шок або вже є показання до операції',
            'Shock, or surgery is already indicated',
          ),
          actions: [
            {
              text: text(
                'Одразу додайте препарат проти ентерококів — зазвичай ванкоміцин внутрішньовенно. Якщо раніше висівали Enterococcus faecium, замість нього дають даптоміцин, доки не буде результату посіву.',
                'Add cover for enterococci straight away, usually intravenous vancomycin. If Enterococcus faecium was grown before, daptomycin is given instead until the culture result is back.',
              ),
              grade: '2C',
              sources: ['utd'],
            },
            {
              text: text(
                'Одразу додайте й протигрибковий препарат. Якщо хворий не отримував профілактики або приймав флуконазол, це ехінокандин, наприклад каспофунгін. Якщо приймав вориконазол, позаконазол чи ізавуконазол, це ліпосомальний амфотерицин B.',
                'Add an antifungal straight away as well. If the patient had no prophylaxis or was on fluconazole, this is an echinocandin such as caspofungin. After voriconazole, posaconazole or isavuconazole it is liposomal amphotericin B.',
              ),
              grade: '2C',
              sources: ['utd'],
            },
          ],
          next: 'image',
        },
      ],
    },
    {
      id: 'image',
      title: text(
        'Зробіть томографію живота й покличте хірурга',
        'Scan the abdomen and call the surgeon',
      ),
      timing: text('щойно введено антибіотик', 'once the antibiotic is in'),
      actions: [
        {
          text: text(
            'Попросіть рентгенолога виміряти товщину стінки кишки й довжину ураженого відрізка та відповісти, чи є вільний газ, гнійник, газ у стінці та ознаки апендициту.',
            'Ask the radiologist to measure the bowel wall and the length of the affected segment, and to say whether there is free gas, an abscess, gas in the wall or signs of appendicitis.',
          ),
          sources: ['agiho-gi', 'utd'],
        },
        {
          text: text(
            'Хірург має оглянути хворого на початку хвороби, навіть якщо операція поки не потрібна.',
            'The surgeon should see the patient early in the illness, even if no operation is needed yet.',
          ),
          grade: 'BIII',
          sources: ['agiho-gi', 'idsa'],
        },
      ],
      branches: [
        {
          condition: text(
            'Вільний газ у животі, невпинна кровотеча або апендицит',
            'Free gas in the abdomen, bleeding that does not stop, or appendicitis',
          ),
          actions: [
            {
              text: text('Потрібна операція.', 'Surgery is needed.'),
              sources: ['utd'],
            },
          ],
          next: 'surgery',
        },
        {
          condition: text(
            'Гнійник, але показань до операції немає',
            'An abscess, but no indication for surgery',
          ),
          actions: [
            {
              text: text(
                'Гнійник дренують через шкіру. Пам’ятайте, що він може бути наслідком перфорації.',
                'The abscess is drained through the skin. Remember that a perforation may be behind it.',
              ),
              sources: ['utd'],
            },
          ],
          next: 'support',
        },
        {
          condition: text(
            'Стінка кишки потовщена, ускладнень немає',
            'Thickened bowel wall, no complications',
          ),
          actions: [
            {
              text: text(
                'Лікуйте без операції: більшість хворих одужує на антибіотиках.',
                'Treat without surgery: most patients recover on antibiotics.',
              ),
              sources: ['wses', 'agiho-gi'],
            },
          ],
          next: 'support',
        },
      ],
    },
    {
      id: 'support',
      title: text(
        'Дайте кишці спокій і підтримайте хворого',
        'Rest the bowel and support the patient',
      ),
      timing: text('з першої години', 'from the first hour'),
      actions: [
        {
          text: text(
            'Продовжуйте рідину внутрішньовенно, відновлюйте втрати з проносом і блюванням, виправляйте електроліти. За потреби хворого годують внутрішньовенно (парентеральне харчування).',
            'Keep giving intravenous fluid, replace what is lost with diarrhoea and vomiting, and correct the electrolytes. When needed, the patient is fed intravenously (parenteral nutrition).',
          ),
          sources: ['utd'],
        },
        {
          text: text(
            'При непрохідності кишки може знадобитися назогастральний зонд, щоб відсмоктувати вміст шлунка.',
            'With ileus a nasogastric tube may be needed to drain the stomach.',
          ),
          sources: ['utd'],
        },
        {
          text: text(
            'Тромбоцити для профілактики переливайте, коли їх менше ніж 10 × 10⁹/л; сама гарячка чи інфекція цього порога не змінює. При значній кровотечі тримайте їх вище 50 × 10⁹/л. Стільки ж потрібно перед великою операцією.',
            'Give prophylactic platelets below 10 × 10⁹/L; fever or infection alone does not change this threshold. With significant bleeding keep them above 50 × 10⁹/L. The same level is needed before major surgery.',
          ),
          sources: ['utd-plt'],
        },
        {
          text: text(
            'Еритроцити переливайте, коли гемоглобін нижчий за 70 г/л, а при гострій кровотечі — раніше. Якщо згортання порушене, виправте його.',
            'Transfuse red cells when haemoglobin is below 70 g/L, and earlier in acute bleeding. Correct any clotting disorder.',
          ),
          sources: ['agiho-sepsis', 'utd'],
        },
        {
          text: text(
            'Знеболюйте, але опіоїдів по можливості уникайте: вони гальмують кишку й можуть приховати ознаки перфорації. Якщо без них не обійтися, частіше оглядайте живіт.',
            'Treat the pain, but avoid opioids where possible: they slow the bowel and may hide the signs of perforation. If they cannot be avoided, examine the abdomen more often.',
          ),
          sources: ['agiho-gi', 'utd'],
        },
      ],
      branches: [
        {
          condition: text(
            'Стан тяжкий: нейтрофілів менше ніж 0,1 × 10⁹/л, низький тиск, відмова органів або грибкова інфекція',
            'Severe illness: neutrophils below 0.1 × 10⁹/L, low blood pressure, organ failure or fungal infection',
          ),
          actions: [
            {
              text: text(
                'Розгляньте філграстим: швидше відновлення нейтрофілів може допомогти кишці загоїтися, хоча доказів мало. При гострій мієлоїдній лейкемії його уникають, особливо поза ремісією, бо він може стимулювати лейкемічні клітини.',
                'Consider filgrastim: a faster neutrophil recovery may help the bowel to heal, although the evidence is thin. In acute myeloid leukaemia it is avoided, above all outside remission, because it may stimulate the leukaemic cells.',
              ),
              sources: ['utd'],
            },
          ],
          next: 'review',
        },
      ],
    },
    {
      id: 'surgery',
      title: text('Оперуйте, якщо є показання', 'Operate when there is an indication'),
      timing: text('негайно при перфорації', 'at once if perforated'),
      actions: [
        {
          text: text(
            'Показання: вільний газ у черевній порожнині; кровотеча, яка триває після корекції згортання й переливання тромбоцитів; погіршення під час пильного спостереження; інша хірургічна хвороба, наприклад апендицит.',
            'Indications: free gas in the abdominal cavity; bleeding that goes on after clotting and platelets have been corrected; getting worse under close observation; another surgical disease such as appendicitis.',
          ),
          sources: ['utd'],
        },
        {
          text: text(
            'Некроз кишки (ішемія) та сепсис, який не вдається стримати ліками, теж є приводом для операції.',
            'Dead (ischaemic) bowel and sepsis that drugs cannot control are also reasons to operate.',
          ),
          sources: ['idsa', 'wses'],
        },
        {
          text: text(
            'Низькі нейтрофіли й тромбоцити збільшують ризик операції, але за наявності цих показань її не скасовують. Перелийте потрібні компоненти крові й почніть препарати проти ентерококів і грибів, якщо ще не почали.',
            'Low neutrophils and platelets make surgery riskier, but with these indications they do not rule it out. Transfuse what is needed and start cover for enterococci and fungi if it has not been started.',
          ),
          sources: ['utd', 'agiho-sepsis'],
        },
        {
          text: text(
            'Хірург має видалити всю змертвілу кишку. Зовні вона може виглядати лише набряклою, хоча слизова вже некротизована, а залишений некроз призводить до смерті.',
            'The surgeon has to remove all dead bowel. From outside it may look merely swollen although the lining is already necrotic, and necrosis left behind is fatal.',
          ),
          sources: ['utd'],
        },
      ],
    },
    {
      id: 'review',
      title: text('Через 3 доби оцініть, чи допомагає лікування', 'Judge the response at 3 days'),
      timing: text('за 72 години від початку', '72 hours after the start'),
      actions: [
        {
          text: text(
            'Оглядайте живіт щодня, а в тяжкого хворого кілька разів на добу, бажано разом із тим самим хірургом. Погіршення під час спостереження саме є показанням до операції.',
            'Examine the abdomen every day, and several times a day in a severely ill patient, ideally with the same surgeon. Getting worse under observation is in itself an indication for surgery.',
          ),
          sources: ['utd'],
        },
      ],
      branches: [
        {
          condition: text(
            'Стало гірше попри 3 доби лікування',
            'Worse despite 3 days of treatment',
          ),
          actions: [
            {
              text: text(
                'Повторіть томографію, бажано з внутрішньовенним контрастом, а при гарячці — і гемокультури. Додайте ванкоміцин внутрішньовенно та протигрибковий препарат, якщо їх ще немає, і знову покличте хірурга.',
                'Repeat the scan, ideally with intravenous contrast, and the blood cultures if there is fever. Add intravenous vancomycin and an antifungal if they are not yet running, and call the surgeon again.',
              ),
              grade: '2C',
              sources: ['utd'],
            },
          ],
          next: 'surgery',
        },
        {
          condition: text(
            'Гарячка чи біль тривають, але не посилюються',
            'Fever or pain persists but is not getting worse',
          ),
          actions: [
            {
              text: text(
                'Можна не змінювати лікування і далі пильно спостерігати. У частини хворих гарячка тримається, доки не відновляться нейтрофіли, хоч би який антибіотик вони отримували.',
                'It is reasonable to leave the treatment as it is and keep watching closely. In some patients the fever lasts until the neutrophils recover, whatever the antibiotic.',
              ),
              sources: ['utd'],
            },
          ],
        },
        {
          condition: text(
            '48 годин без гарячки, тиск стабільний, живіт болить менше',
            '48 hours without fever, stable pressure, less abdominal pain',
          ),
          actions: [
            {
              text: text(
                'Продовжуйте антибіотик і готуйтеся поступово спрощувати лікування.',
                'Go on with the antibiotic and prepare to simplify the treatment step by step.',
              ),
              sources: ['utd'],
            },
          ],
          next: 'recovery',
        },
      ],
    },
    {
      id: 'recovery',
      title: text(
        'Поверніть харчування та завершіть антибіотик',
        'Resume feeding and complete the antibiotic',
      ),
      timing: text('коли симптоми минають', 'as symptoms settle'),
      actions: [
        {
          text: text(
            'Їжу повертайте поступово, коли минули біль, блювання й пронос: спершу рідку, потім звичайну. Якщо біль або здуття повернулися, зупиніть годування й огляньте хворого знову. Перевіреного порогу для дорослих немає.',
            'Bring food back gradually once pain, vomiting and diarrhoea have gone: liquids first, then normal food. If pain or bloating returns, stop feeding and examine the patient again. There is no tested threshold for adults.',
          ),
          sources: ['nutrition', 'agiho-sepsis'],
        },
        {
          text: text(
            'Доки нейтрофілів менше ніж 0,5 × 10⁹/л, краще не звужувати спектр антибіотика. Якщо хворий добре відповів або відновлення нейтрофілів не очікують, звузити його можна й раніше, насамперед у того, хто не мав стійких бактерій і не отримував профілактики фторхінолоном.',
            'While neutrophils are below 0.5 × 10⁹/L it is better not to narrow the antibiotic. After a good response, or when recovery is not expected, it may be narrowed earlier, above all in a patient without previous resistant bacteria or fluoroquinolone prophylaxis.',
          ),
          sources: ['utd'],
        },
        {
          text: text(
            'Коли нейтрофілів щонайменше 0,5 × 10⁹/л два дні поспіль, зазвичай переходять на вужчий препарат, активний проти кишкових бактерій і анаеробів, наприклад цефтріаксон із метронідазолом або ампіцилін/сульбактам. Протигрибковий препарат і ванкоміцин тоді скасовують. Якщо щось висіяли з крові, антибіотик має діяти на цю бактерію.',
            'Once neutrophils have been at least 0.5 × 10⁹/L for two days in a row, treatment is usually switched to a narrower drug active against gut bacteria and anaerobes, such as ceftriaxone with metronidazole or ampicillin/sulbactam. The antifungal and vancomycin are stopped then. If the blood grew an organism, the antibiotic must cover it.',
          ),
          sources: ['utd'],
        },
        {
          text: text(
            'На таблетки переходять, коли живіт майже або зовсім не турбує, виразки в роті загоїлися, хворий нормально їсть, а нейтрофіли бажано вже відновилися.',
            'The switch to tablets is made when abdominal symptoms have gone or nearly gone, the mouth ulcers have healed, the patient eats normally and, ideally, the neutrophils have recovered.',
          ),
          sources: ['utd'],
        },
        {
          text: text(
            'Загалом антибіотик дають ще 14 днів після відновлення нейтрофілів. Якщо відновлення не очікують — щонайменше 14 днів і доки не минуть усі симптоми.',
            'Overall the antibiotic is continued for 14 days after the neutrophils recover. If recovery is not expected, it is given for at least 14 days and until all symptoms have gone.',
          ),
          sources: ['utd'],
        },
        {
          text: text(
            'Наступний курс хіміотерапії відкладіть до повного одужання, а після операції — до загоєння рани. Під час наступних курсів ентероколіт може повторитися, тому попередьте про це хворого й наступну зміну.',
            'Put off the next course of chemotherapy until recovery is complete and, after surgery, until the wound has healed. Enterocolitis may come back during later courses, so warn the patient and the next team.',
          ),
          sources: ['utd'],
        },
      ],
      branches: [
        {
          condition: text(
            'Був гнійник чи перфорація, одужання повільне або симптоми повернулися',
            'There was an abscess or perforation, recovery is slow, or symptoms came back',
          ),
          actions: [
            {
              text: text(
                'Перш ніж скасувати антибіотик, повторіть томографію з внутрішньовенним контрастом. Якщо гнійник чи дефект стінки лишається, лікування подовжують разом з інфекціоністом.',
                'Repeat the scan with intravenous contrast before stopping the antibiotic. If an abscess or a leak remains, treatment is prolonged together with an infectious disease specialist.',
              ),
              sources: ['utd'],
            },
          ],
        },
      ],
    },
  ],
  drugs: [
    {
      name: text('Цефепім', 'Cefepime'),
      dose: text('2 г внутрішньовенно кожні 8 годин', '2 g intravenously every 8 hours'),
      note: text(
        'Тільки разом із метронідазолом. При зниженій функції нирок дозу зменшують.',
        'Only together with metronidazole. The dose is reduced in kidney impairment.',
      ),
      sources: ['utd', 'utd-fn'],
      drugId: 'cefepime',
      regimenId: 'fn-cefepime',
    },
    {
      name: text('Метронідазол', 'Metronidazole'),
      dose: text('500 мг внутрішньовенно кожні 8 годин', '500 mg intravenously every 8 hours'),
      note: text(
        'До піперациліну/тазобактаму й карбапенемів не потрібен. Через нирки дозу не зменшують. За інструкцією курс зазвичай не довший за 10 днів; якщо потрібно довше, стежте за онімінням пальців та іншими неврологічними симптомами. Доза в таблетках така сама.',
        'Not needed with piperacillin/tazobactam or a carbapenem. No reduction for the kidneys. The label normally limits a course to 10 days; if longer is needed, watch for numb fingers and other neurological symptoms. The tablet dose is the same.',
      ),
      sources: ['utd', 'utd-fn', 'smpc-metro'],
      drugId: 'metronidazole',
      regimenId: 'metronidazole-iv',
    },
    {
      name: text('Піперацилін/тазобактам', 'Piperacillin/tazobactam'),
      dose: text('4,5 г внутрішньовенно кожні 6 годин', '4.5 g intravenously every 6 hours'),
      note: text(
        'Сам діє на анаероби. При зниженій функції нирок дозу зменшують.',
        'Covers anaerobes by itself. The dose is reduced in kidney impairment.',
      ),
      sources: ['utd', 'utd-fn'],
      drugId: 'piperacillin-tazobactam',
      regimenId: 'fn-piperacillin-tazobactam',
    },
    {
      name: text('Меропенем', 'Meropenem'),
      dose: text('1 г внутрішньовенно кожні 8 годин', '1 g intravenously every 8 hours'),
      note: text(
        'Коли перші два варіанти не підходять через алергію або стійкі бактерії. При зниженій функції нирок дозу зменшують.',
        'When allergy or resistant bacteria rule out the first two options. The dose is reduced in kidney impairment.',
      ),
      sources: ['utd', 'utd-fn'],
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
        'Заміна меропенему. При зниженій функції нирок дозу зменшують.',
        'An alternative to meropenem. The dose is reduced in kidney impairment.',
      ),
      sources: ['utd', 'utd-fn'],
      drugId: 'imipenem-cilastatin',
    },
    {
      name: text('Ванкоміцин через рот', 'Vancomycin by mouth'),
      dose: text(
        '125 мг 4 рази на добу; при шоці, непрохідності або різко розширеній товстій кишці 500 мг 4 рази на добу',
        '125 mg 4 times a day; with shock, ileus or a grossly dilated colon 500 mg 4 times a day',
      ),
      note: text(
        'Лише проти Clostridioides difficile: доки чекаєте на аналіз або якщо інфекцію підтверджено. Тоді курс триває 10 днів, а якщо інші антибіотики потрібні довше — до їх завершення і ще тиждень.',
        'Only against Clostridioides difficile: while the test is pending or once it is confirmed. The course is then 10 days or, if other antibiotics are needed for longer, until they end plus one week.',
      ),
      sources: ['utd', 'utd-cdi'],
      drugId: 'vancomycin',
    },
    {
      name: text('Фідаксоміцин', 'Fidaxomicin'),
      dose: text(
        '200 мг через рот 2 рази на добу 10 днів',
        '200 mg by mouth twice a day for 10 days',
      ),
      note: text(
        'Лише при підтвердженій інфекції Clostridioides difficile. При шоці, непрохідності або різко розширеній товстій кишці його не застосовують: там потрібен ванкоміцин через рот із метронідазолом внутрішньовенно.',
        'Only for confirmed Clostridioides difficile infection. Not used with shock, ileus or a grossly dilated colon: these need vancomycin by mouth with intravenous metronidazole.',
      ),
      sources: ['utd-cdi', 'agiho-gi'],
    },
    {
      name: text('Ванкоміцин внутрішньовенно', 'Intravenous vancomycin'),
      dose: text(
        'Перша доза 20–35 мг/кг фактичної маси тіла, не більше 3000 мг; далі приблизно 15–20 мг/кг, інтервал залежить від функції нирок',
        'First dose 20–35 mg/kg of actual body weight, no more than 3000 mg; then about 15–20 mg/kg at an interval set by kidney function',
      ),
      note: text(
        'Проти ентерококів: у тяжкого хворого або якщо стало гірше за 3 доби. У критичному стані перша доза 25 мг/кг. Наступні підбирають за рівнем у крові.',
        'Against enterococci: in severe illness, or when things get worse over 3 days. In the critically ill the first dose is 25 mg/kg. Later doses follow the blood level.',
      ),
      sources: ['utd', 'utd-vanco'],
      drugId: 'vancomycin',
      regimenId: 'vancomycin-loading',
    },
    {
      name: text('Даптоміцин', 'Daptomycin'),
      dose: text('10–12 мг/кг внутрішньовенно раз на добу', '10–12 mg/kg intravenously once a day'),
      note: text(
        'Замість ванкоміцину, якщо раніше висівали Enterococcus faecium, стійкий до ванкоміцину. Це більше, ніж в інструкції (4–6 мг/кг за іншими показаннями): для ентерококів менших доз замало. При кліренсі креатиніну нижче 30 мл/хв інтервал збільшують.',
        'Instead of vancomycin when vancomycin-resistant Enterococcus faecium was grown before. This is above the label (4–6 mg/kg for other indications): lower doses are not enough for enterococci. Below a creatinine clearance of 30 mL/min the interval is extended.',
      ),
      sources: ['utd', 'utd-entero', 'smpc-dapto'],
      drugId: 'daptomycin',
    },
    {
      name: text('Каспофунгін', 'Caspofungin'),
      dose: text(
        '70 мг внутрішньовенно в перший день, далі 50 мг раз на добу',
        '70 mg intravenously on day 1, then 50 mg once a day',
      ),
      note: text(
        'Якщо хворий не отримував протигрибкової профілактики або приймав флуконазол.',
        'If the patient had no antifungal prophylaxis or was on fluconazole.',
      ),
      sources: ['utd', 'utd-fn'],
      drugId: 'caspofungin',
      regimenId: 'fn-caspofungin',
    },
    {
      name: text('Амфотерицин B ліпосомальний', 'Liposomal amphotericin B'),
      dose: text('3–5 мг/кг внутрішньовенно раз на добу', '3–5 mg/kg intravenously once a day'),
      note: text(
        'Якщо хворий приймав вориконазол, позаконазол або ізавуконазол. Калькулятор рахує 3 мг/кг.',
        'If the patient was on voriconazole, posaconazole or isavuconazole. The calculator uses 3 mg/kg.',
      ),
      sources: ['utd', 'utd-fn'],
      drugId: 'amphotericin-b-liposomal',
      regimenId: 'fn-liposomal-amphotericin',
    },
    {
      name: text('Філграстим', 'Filgrastim'),
      dose: text('5 мкг/кг підшкірно раз на добу', '5 mcg/kg subcutaneously once a day'),
      note: text(
        'Лише при тяжкому перебігу, рішення індивідуальне. Це звичайна доза після хіміотерапії: окремої для ентероколіту джерела не наводять. При гострій мієлоїдній лейкемії уникають.',
        'Only in severe illness, decided case by case. This is the usual dose after chemotherapy: the sources give none specific to enterocolitis. Avoided in acute myeloid leukaemia.',
      ),
      sources: ['utd', 'utd-gcsf', 'smpc-filgrastim'],
      drugId: 'filgrastim',
    },
    {
      name: text('Ципрофлоксацин у таблетках', 'Ciprofloxacin tablets'),
      dose: text(
        '750 мг кожні 12 годин разом із метронідазолом 500 мг кожні 8 годин',
        '750 mg every 12 hours together with metronidazole 500 mg every 8 hours',
      ),
      note: text(
        'Для завершення курсу вдома чи у відділенні, коли симптоми минули. Замість нього можна левофлоксацин 750 мг раз на добу, а замість метронідазолу — амоксицилін/клавуланат 875 мг кожні 12 годин. Не найкращий вибір після профілактики фторхінолоном.',
        'To finish the course once symptoms have gone. Levofloxacin 750 mg once a day may replace it, and amoxicillin/clavulanate 875 mg every 12 hours may replace metronidazole. Not the best choice after fluoroquinolone prophylaxis.',
      ),
      sources: ['utd'],
      drugId: 'ciprofloxacin',
    },
    {
      name: text('Амоксицилін/клавуланат у таблетках', 'Amoxicillin/clavulanate tablets'),
      dose: text(
        '875 мг (за амоксициліном) кожні 12 годин',
        '875 mg (as amoxicillin) every 12 hours',
      ),
      note: text(
        'Для завершення курсу після профілактики фторхінолоном. На синьогнійну паличку не діє, тому лише коли нейтрофіли вже відновилися.',
        'To finish the course after fluoroquinolone prophylaxis. It does not cover Pseudomonas, so only once the neutrophils have recovered.',
      ),
      sources: ['utd'],
      drugId: 'amoxicillin-clavulanate',
    },
  ],
  escalate: [
    {
      text: text(
        'Хірурга кличте в кожному випадку на початку хвороби, а негайно — при напруженому животі, вільному газі, значній кровотечі з кишки або шоці.',
        'Call the surgeon early in every case, and immediately with a rigid abdomen, free gas, heavy bowel bleeding or shock.',
      ),
      sources: ['agiho-gi', 'utd'],
    },
    {
      text: text(
        'Реаніматолога кличте при низькому тиску, сплутаності, частому диханні або зростанні лактату. Нейтропенія є доводом за раннє переведення, а не проти нього.',
        'Call intensive care for low blood pressure, confusion, fast breathing or rising lactate. Neutropenia speaks for early transfer, not against it.',
      ),
      sources: ['agiho-sepsis', 'utd-sepsis'],
    },
    {
      text: text(
        'Інтервенційного радіолога залучайте, якщо є гнійник, який можна дренувати через шкіру.',
        'Involve an interventional radiologist when there is an abscess that can be drained through the skin.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'З інфекціоністом порадьтеся, якщо раніше висівали стійких бактерій, якщо стало гірше попри лікування або якщо гнійник чи дефект стінки не зникає.',
        'Consult an infectious disease specialist when resistant bacteria were grown before, when things get worse on treatment, or when an abscess or leak persists.',
      ),
      sources: ['utd'],
    },
  ],
  avoid: [
    {
      text: text(
        'Не робіть колоноскопії та іригоскопії: повітря чи барій під тиском можуть розірвати ослаблену стінку сліпої кишки. Біопсію теж відкладають через ризик перфорації й кровотечі.',
        'Do not do a colonoscopy or a barium enema: air or barium under pressure can tear the weakened wall of the caecum. Biopsy is put off too, because of perforation and bleeding.',
      ),
      sources: ['utd', 'agiho-gi', 'idsa'],
    },
    {
      text: text(
        'Не призначайте клізм і свічок, не вимірюйте температуру в прямій кишці. Навіть дрібна травма слизової відкриває бактеріям шлях у кров, а клізма може спричинити перфорацію.',
        'No enemas, no suppositories, no rectal temperature. Even a small injury of the lining lets bacteria into the blood, and an enema may cause a perforation.',
      ),
      sources: ['utd', 'utd-dx'],
    },
    {
      text: text(
        'Не давайте лопераміду чи інших засобів проти проносу. Вони можуть спричинити або посилити непрохідність кишки й приховати погіршення.',
        'Do not give loperamide or other antidiarrhoeal drugs. They can cause or worsen ileus and hide a deterioration.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Уникайте препаратів з антихолінергічною дією, наприклад атропіну чи гіосцину від спазмів, та зайвих опіоїдів. Причина та сама: вони гальмують кишку.',
        'Avoid drugs with an anticholinergic action, such as atropine or hyoscine for cramps, and needless opioids. The reason is the same: they slow the bowel.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Не залишайте цефепім без метронідазолу. Не призначайте в таблетках кліндаміцину: після нього частіше виникає коліт через Clostridioides difficile.',
        'Do not leave cefepime without metronidazole. Do not use clindamycin tablets: Clostridioides difficile colitis is more frequent after it.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Не переливайте гранулоцитів усім підряд: їхня роль при ентероколіті не з’ясована.',
        'Do not give granulocyte transfusions routinely: their role in enterocolitis is not established.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Не заспокоюйтеся, коли нейтрофіли почали зростати: стан може погіршитися і після їх відновлення.',
        'Do not relax once neutrophils begin to rise: patients may also get worse after recovery.',
      ),
      sources: ['utd'],
    },
  ],
  monitoring: [
    {
      text: text(
        'Кілька разів на день перевіряйте тиск, пульс, дихання й температуру, оцінюйте біль, здуття та кількість випорожнень, шукайте в них кров. Рахуйте введену й виділену рідину.',
        'Several times a day check blood pressure, pulse, breathing and temperature, assess pain, bloating and the number of stools, and look for blood in them. Record fluid in and out.',
      ),
      sources: ['utd', 'utd-sepsis'],
    },
    {
      text: text(
        'Щодня контролюйте загальний аналіз крові, електроліти й креатинін. Дози антибіотиків, крім метронідазолу, змінюйте відповідно до функції нирок.',
        'Check the full blood count, electrolytes and creatinine daily. Adjust the antibiotic doses, except metronidazole, to kidney function.',
      ),
      sources: ['utd', 'utd-sepsis'],
    },
    {
      text: text(
        'Якщо є досвідчений фахівець, за товщиною стінки кишки можна стежити ультразвуком біля ліжка. В італійському дослідженні біль минав приблизно за добу лікування, а стінка ставала нормальною за 4–9 днів.',
        'With an experienced operator the bowel wall can be followed by bedside ultrasound. In the Italian study pain settled after about a day of treatment, and the wall returned to normal in 4–9 days.',
      ),
      sources: ['pisa', 'pisa-ct'],
    },
  ],
  remarks: [
    {
      text: text(
        'Перший антибіотик. UpToDate віддає перевагу цефепіму з метронідазолом. Німецька настанова називає піперацилін/тазобактам, іміпенем або меропенем і зауважує, що користі від додавання до них метронідазолу чи ванкоміцину ніхто не вивчав. Американська (IDSA) і нідерландська настанови приймають усі ці варіанти. Порівняльних досліджень немає.',
        'First antibiotic. UpToDate prefers cefepime with metronidazole. The German guideline names piperacillin/tazobactam, imipenem or meropenem and notes that nobody has studied whether adding metronidazole or vancomycin to them helps. The American (IDSA) and Dutch guidelines accept all of these. There are no comparative trials.',
      ),
      grade: 'AGIHO BIII · CIII',
      sources: ['utd', 'agiho-gi', 'idsa', 'swab'],
    },
    {
      text: text(
        'Протигрибковий препарат. UpToDate додає його лише тяжкохворим або при погіршенні за 3 доби. Американська настанова не бачить підстав давати його всім, хірургічна (WSES) радить додавати, якщо гарячка не минає на антибіотиках. Німецька пропонує обговорити його, якщо він ще не призначений.',
        'Antifungal. UpToDate adds it only in severe illness or on worsening over 3 days. The American guideline sees no grounds for giving it to everyone; the surgical one (WSES) suggests adding it when fever persists on antibiotics. The German one says it may be discussed if not already given.',
      ),
      sources: ['utd', 'idsa', 'wses', 'agiho-gi'],
    },
    {
      text: text(
        'Харчування. UpToDate й хірургічна настанова радять повний спокій кишки. Німецька настанова щодо кишкових ускладнень говорить про щадну дієту, а щодо сепсису — радить при тяжкому ентероколіті призупинити годування в кишку або принаймні бути обережними. Їжу через рот дорослому можна розглядати лише при легкому перебігу, якщо лікування вже допомагає.',
        'Feeding. UpToDate and the surgical guideline advise complete bowel rest. The German guideline on bowel complications speaks of a bland diet, while the one on sepsis advises pausing enteral feeding in severe enterocolitis, or at least caution. In adults oral food may be considered only in mild illness that is already responding to treatment.',
      ),
      grade: 'AGIHO BIII · AIII',
      sources: ['utd', 'wses', 'agiho-gi', 'agiho-sepsis', 'nutrition'],
    },
    {
      text: text(
        'Коли знову годувати. Критерії є лише в описі трьох дітей з Ефіопії: симптоми минули, нейтрофілів від 0,5 × 10⁹/л, стінка кишки тонша за 7 мм. Для дорослих це не перевіряли.',
        'When to feed again. The only criteria come from a report on three children in Ethiopia: symptoms gone, neutrophils at least 0.5 × 10⁹/L, bowel wall thinner than 7 mm. They have not been tested in adults.',
      ),
      sources: ['nutrition'],
    },
    {
      text: text(
        'Знеболення. Німецька настанова рекомендує дієве знеболення, UpToDate радить уникати опіоїдів. Конкретного препарату не називає жодне з цих джерел.',
        'Pain relief. The German guideline calls for effective pain treatment, UpToDate advises avoiding opioids. Neither names a particular drug.',
      ),
      sources: ['agiho-gi', 'utd'],
    },
    {
      text: text(
        'Томографія чи ультразвук. UpToDate надає перевагу томографії: вона пропускає 15 % випадків, ультразвук — 23 %. Дослідники з Пізи, навпаки, радять починати з ультразвуку, бо у 65 хворих результати збіглися майже повністю. Але там його виконував один досвідчений фахівець.',
        'Computed tomography or ultrasound. UpToDate prefers computed tomography: it misses 15% of cases, ultrasound 23%. The Pisa group instead advises starting with ultrasound, because the two agreed almost completely in 65 patients. There, however, it was done by one experienced operator.',
      ),
      sources: ['utd', 'pisa-ct'],
    },
    {
      text: text(
        'Товщина стінки. Німецька настанова й більшість досліджень беруть за межу 4 мм, хірургічна настанова — 5 мм.',
        'Wall thickness. The German guideline and most studies use 4 mm as the limit, the surgical guideline 5 mm.',
      ),
      sources: ['agiho-gi', 'lausanne', 'wses'],
    },
    {
      text: text(
        'Звуження й тривалість. UpToDate дозволяє в окремих хворих звузити антибіотик ще до відновлення нейтрофілів, нідерландська настанова цього не радить. UpToDate лікує ще 14 днів після відновлення, німецька настанова — доки не минуть симптоми й нейтропенія.',
        'Narrowing and duration. UpToDate allows the antibiotic to be narrowed before neutrophil recovery in selected patients; the Dutch guideline advises against it. UpToDate treats for 14 days after recovery, the German guideline until symptoms and neutropenia have resolved.',
      ),
      sources: ['utd', 'swab', 'agiho-gi'],
    },
    {
      text: text(
        'Ентерокок, стійкий до ванкоміцину. Тут UpToDate називає даптоміцин, а для нейтропенічної гарячки загалом, коли в крові знайшли грампозитивні коки, — лінезолід. Саме лінезолід указано на сторінці про сепсис.',
        'Vancomycin-resistant enterococcus. Here UpToDate names daptomycin, while for neutropenic fever in general, once the blood shows Gram-positive cocci, it names linezolid. Linezolid is what the sepsis page gives.',
      ),
      sources: ['utd', 'utd-fn'],
    },
    {
      text: text(
        'Підтверджена інфекція Clostridioides difficile. UpToDate віддає перевагу фідаксоміцину (2C), а ванкоміцин через рот вважає доброю заміною. Німецька настанова ставить обидва препарати нарівні.',
        'Confirmed Clostridioides difficile infection. UpToDate prefers fidaxomicin (2C) and calls vancomycin by mouth a good alternative. The German guideline ranks the two equally.',
      ),
      sources: ['utd-cdi', 'agiho-gi'],
    },
    {
      text: text(
        'Ванкоміцин у клізмі. При інфекції Clostridioides difficile з непрохідністю кишки UpToDate радить вводити ванкоміцин і в пряму кишку. Але при нейтропенічному ентероколіті та сама UpToDate вважає клізми загалом протипоказаними. Вирішуйте разом із хірургом та інфекціоністом.',
        'Vancomycin enema. For Clostridioides difficile infection with ileus UpToDate also gives vancomycin rectally. Yet in neutropenic enterocolitis the same UpToDate considers enemas generally contraindicated. Decide together with the surgeon and an infectious disease specialist.',
      ),
      sources: ['utd-cdi', 'utd'],
    },
    {
      text: text(
        'Філграстим. UpToDate дає його лише тяжкохворим і не дає при гострій мієлоїдній лейкемії. Німецька настанова допускає його застосування, але визнає, що доказів немає.',
        'Filgrastim. UpToDate gives it only in severe illness and not in acute myeloid leukaemia. The German guideline allows it to be considered but admits there is no evidence.',
      ),
      grade: 'AGIHO BIII',
      sources: ['utd', 'agiho-gi'],
    },
    {
      text: text(
        'Прогноз. Раніше помирала половина хворих і більше. У сучасних дослідженнях із ранньою діагностикою смертність значно нижча: 9,4 % у Пізі та 6,5 % під час індукції гострої мієлоїдної лейкемії в Лозанні.',
        'Outlook. In the past half of the patients or more died. In recent studies with early diagnosis mortality is far lower: 9.4% in Pisa and 6.5% during induction for acute myeloid leukaemia in Lausanne.',
      ),
      sources: ['utd', 'pisa', 'lausanne'],
    },
  ],
  links: [
    {
      label: text(
        'Сепсис і септичний шок при нейтропенії',
        'Sepsis and septic shock in the neutropenic patient',
      ),
      to: routes.emergency('neutropenic-sepsis'),
    },
    {
      label: text(
        'Фебрильна нейтропенія: ризик, перша лінія, що далі',
        'Febrile neutropenia: risk, first line, what next',
      ),
      to: '/diseases?section=febrile-neutropenia',
    },
    {
      label: text(
        'Тяжка кровотеча при низьких тромбоцитах: крововилив у мозок, масивна кровотеча',
        'Severe bleeding with a low platelet count: brain haemorrhage, massive bleeding',
      ),
      to: routes.emergency('thrombocytopenic-bleeding'),
    },
  ],
  articles: ['moz', 'uptodate', 'other'],
  sources: [
    {
      id: 'utd',
      name: 'UpToDate: Neutropenic enterocolitis (typhlitis)',
      url: 'https://www.uptodate.com/contents/neutropenic-enterocolitis-typhlitis',
      checkedOn: '2026-12-22',
      updatedOn: '2026-02-27',
    },
    {
      id: 'utd-fn',
      name: 'UpToDate: Treatment of neutropenic fever in adults with hematologic malignancies and hematopoietic cell transplant recipients (high-risk patients)',
      url: 'https://www.uptodate.com/contents/treatment-of-neutropenic-fever-in-adults-with-hematologic-malignancies-and-hematopoietic-cell-transplant-recipients-high-risk-patients',
      checkedOn: '2026-12-22',
      updatedOn: '2026-12-09',
    },
    {
      id: 'utd-dx',
      name: 'UpToDate: Diagnostic approach to the adult cancer patient with neutropenic fever',
      url: 'https://www.uptodate.com/contents/diagnostic-approach-to-the-adult-cancer-patient-with-neutropenic-fever',
      checkedOn: '2026-12-22',
      updatedOn: '2026-11-02',
    },
    {
      id: 'utd-overview',
      name: 'UpToDate: Overview of neutropenic fever syndromes',
      url: 'https://www.uptodate.com/contents/overview-of-neutropenic-fever-syndromes',
      checkedOn: '2026-12-22',
      updatedOn: '2026-04-02',
    },
    {
      id: 'utd-aml',
      name: 'UpToDate: Acute myeloid leukemia: Overview of complications',
      url: 'https://www.uptodate.com/contents/acute-myeloid-leukemia-overview-of-complications',
      checkedOn: '2026-12-22',
      updatedOn: '2026-01-14',
    },
    {
      id: 'utd-cdi',
      name: 'UpToDate: Clostridioides difficile infection in adults: Treatment and prevention',
      url: 'https://www.uptodate.com/contents/clostridioides-difficile-infection-in-adults-treatment-and-prevention',
      checkedOn: '2026-12-22',
      updatedOn: '2026-09-10',
    },
    {
      id: 'utd-entero',
      name: 'UpToDate: Treatment of enterococcal infections',
      url: 'https://www.uptodate.com/contents/treatment-of-enterococcal-infections',
      checkedOn: '2026-12-22',
      updatedOn: '2026-08-10',
    },
    {
      id: 'utd-vanco',
      name: 'UpToDate: Vancomycin: Parenteral dosing, monitoring, and adverse effects in adults',
      url: 'https://www.uptodate.com/contents/vancomycin-parenteral-dosing-monitoring-and-adverse-effects-in-adults',
      checkedOn: '2026-12-22',
      updatedOn: '2025-11-14',
    },
    {
      id: 'utd-gcsf',
      name: 'UpToDate: Use of granulocyte colony stimulating factors in adult patients with chemotherapy-induced neutropenia',
      url: 'https://www.uptodate.com/contents/use-of-granulocyte-colony-stimulating-factors-in-adult-patients-with-chemotherapy-induced-neutropenia-and-conditions-other-than-acute-leukemia-myelodysplastic-syndrome-and-hematopoietic-cell-transplantation',
      checkedOn: '2026-12-22',
      updatedOn: '2026-03-27',
    },
    {
      id: 'utd-plt',
      name: 'UpToDate: Platelet transfusion: Indications, ordering, and associated risks',
      url: 'https://www.uptodate.com/contents/platelet-transfusion-indications-ordering-and-associated-risks',
      checkedOn: '2026-12-22',
      updatedOn: '2026-12-07',
    },
    {
      id: 'utd-sepsis',
      name: 'UpToDate: Evaluation and management of suspected sepsis and septic shock in adults',
      url: 'https://www.uptodate.com/contents/evaluation-and-management-of-suspected-sepsis-and-septic-shock-in-adults',
      checkedOn: '2026-12-21',
      updatedOn: '2026-12-01',
    },
    {
      id: 'agiho-gi',
      name: 'Schmidt-Hieber M et al. Diagnosis and management of gastrointestinal complications in adult cancer patients: 2017 updated guidelines of AGIHO (DGHO). Ann Hematol 2018;97:31–49',
      url: 'https://link.springer.com/article/10.1007/s00277-017-3183-7',
      checkedOn: '2026-12-22',
    },
    {
      id: 'agiho-sepsis',
      name: 'Kochanek M et al. Management of sepsis in neutropenic cancer patients: 2018 guidelines from AGIHO and iCHOP (DGHO). Ann Hematol 2019;98:1051–69',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6469653/',
      checkedOn: '2026-12-22',
    },
    {
      id: 'idsa',
      name: 'Freifeld AG et al. Antimicrobial agents in neutropenic patients with cancer: 2010 update by IDSA. Clin Infect Dis 2011;52:e56–93 (the passages on enterocolitis)',
      url: 'https://academic.oup.com/cid/article/52/4/e56/382256',
      checkedOn: '2026-12-22',
    },
    {
      id: 'swab',
      name: 'Dutch Working Party on Antibiotic Policy (SWAB): Diagnosis and management of febrile neutropenia in patients with cancer. Infect Dis Ther 2022',
      url: 'https://link.springer.com/article/10.1007/s40121-022-00700-1',
      checkedOn: '2026-12-22',
      updatedOn: '2022-10-14',
    },
    {
      id: 'wses',
      name: 'Acute abdomen in the immunocompromised patient: WSES, SIS-E, WSIS, AAST and GAIS guidelines. World J Emerg Surg 2021;16:40',
      url: 'https://link.springer.com/article/10.1186/s13017-021-00380-1',
      checkedOn: '2026-12-22',
    },
    {
      id: 'lausanne',
      name: 'Brunel AS et al. Neutropenic enterocolitis in onco-hematological patients according to chemotherapy regimen (178 episodes). Clin Infect Dis 2026;82:e296',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13017227/',
      checkedOn: '2026-12-22',
    },
    {
      id: 'pisa',
      name: 'Early diagnosis of neutropenic enterocolitis by bedside ultrasound in hematological malignancies: a prospective study (117 episodes). J Clin Med 2021',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8468879/',
      checkedOn: '2026-12-22',
    },
    {
      id: 'pisa-ct',
      name: 'Bedside ultrasound versus computed tomography in adult neutropenic patients with acute abdominal symptoms (65 patients). Diagnostics 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13360007/',
      checkedOn: '2026-12-22',
    },
    {
      id: 'xia',
      name: 'Xia R, Zhang X. Neutropenic enterocolitis: a clinico-pathological review. World J Gastrointest Pathophysiol 2019;10:36',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6829094/',
      checkedOn: '2026-12-22',
    },
    {
      id: 'nutrition',
      name: 'The nutritional management of typhlitis in a limited-resource setting: a case series (3 children). Case Rep Oncol 2026',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13225812/',
      checkedOn: '2026-12-22',
    },
    {
      id: 'smpc-metro',
      name: 'Metronidazole 500 mg/100 ml solution for infusion (B. Braun): summary of product characteristics, emc',
      url: 'https://www.medicines.org.uk/emc/product/15157/smpc',
      checkedOn: '2026-12-22',
    },
    {
      id: 'smpc-dapto',
      name: 'Cubicin (daptomycin): EMA product information',
      url: 'https://www.ema.europa.eu/en/documents/product-information/cubicin-epar-product-information_en.pdf',
      checkedOn: '2026-12-22',
    },
    {
      id: 'smpc-filgrastim',
      name: 'Nivestim (filgrastim): EMA product information',
      url: 'https://www.ema.europa.eu/en/documents/product-information/nivestim-epar-product-information_en.pdf',
      checkedOn: '2026-12-22',
    },
  ],
}

export default entry
