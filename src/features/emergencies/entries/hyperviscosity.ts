import { routes } from '../../../app/routes'
import { text, type Emergency, type Point } from '../types'

const point = (uk: string, en: string, sources: string[], grade?: string): Point => ({
  text: text(uk, en),
  sources,
  ...(grade !== undefined && { grade }),
})

/**
 * Hyperviscosity from a monoclonal protein only. Blood thickened by cells is on the leukostasis
 * page. Viscosity is given in centipoise: 1 cP = 1 mPa·s, and the sources treat the value relative
 * to water as interchangeable with it.
 */
const entry: Emergency = {
  id: 'hyperviscosity',
  group: 'blood',
  title: text(
    'Синдром гіперв’язкості при моноклональному білку',
    'Hyperviscosity syndrome from a monoclonal protein',
  ),
  summary: text(
    'Пухлинні клітини виробляють стільки моноклонального імуноглобуліну, що плазма густішає і кров ледве тече дрібними судинами. Хворий кровить зі слизових, гірше бачить, стає сонливим, а без лікування може втратити зір, перенести інсульт або впасти в кому. Допомагає терміновий плазмаферез, і рішення про нього приймають за симптомами, не чекаючи аналізу на в’язкість.',
    'The malignant cells make so much monoclonal immunoglobulin that the plasma thickens and blood barely moves through the small vessels. The patient bleeds from the mucosa, sees worse and becomes drowsy; untreated, loss of sight, stroke or coma can follow. Urgent plasma exchange helps, and it is decided on by the symptoms, without waiting for the viscosity result.',
  ),
  keywords: [
    'гіперв’язкість',
    'гіпервʼязкість',
    "гіперв'язкість",
    'синдром гіперв’язкості',
    'в’язкість сироватки',
    'в’язкість плазми',
    'макроглобулінемія Вальденстрема',
    'множинна мієлома',
    'моноклональний білок',
    'парапротеїн',
    'IgM',
    'плазмаферез',
    'плазмообмін',
    'кровопускання',
    'ексфузія',
    'кріоглобулінемія',
    'холодові аглютиніни',
    'сплеск IgM',
    'ритуксимаб',
    'hyperviscosity',
    'HVS',
    'Waldenström',
    'Waldenstrom',
    'myeloma',
    'paraprotein',
    'plasma exchange',
    'plasmapheresis',
    'venesection',
    'phlebotomy',
    'cryoglobulinaemia',
    'cold agglutinins',
    'IgM flare',
  ],
  suspect: [
    point(
      'Кровотеча зі слизових: з носа, часто з обох ніздрів, або з ясен. Її не вдається спинити притисканням чи припіканням, і хворий повертається з нею знову й знову. Можлива й кровотеча зі шлунка або кишок.',
      'Bleeding from the mucosa: from the nose, often from both nostrils, or from the gums. Pressure or cautery does not stop it, and the patient comes back with it again and again. Bleeding from the stomach or bowel is possible too.',
      ['utd-wm-dx', 'gertz'],
    ),
    point(
      'Порушення зору: розмитість, двоїння, втрата зору. Крововиливи в сітківку бувають і тоді, коли на зір хворий ще не скаржиться.',
      'Disturbed vision: blurring, double vision, loss of sight. Retinal haemorrhages can be present before the patient notices anything wrong with the eyes.',
      ['utd-wm-dx', 'gertz'],
    ),
    point(
      'Неврологічні симптоми: головний біль, запаморочення, шум у вухах, раптова глухота, хитка хода, ністагм. У тяжких випадках — сплутаність, сонливість, судоми, інсульт, кома.',
      'Neurological symptoms: headache, dizziness, ringing in the ears, sudden deafness, unsteady gait, nystagmus. In severe cases confusion, drowsiness, seizures, stroke, coma.',
      ['utd-wm-dx', 'asfa'],
    ),
    point(
      'Задишка й інші ознаки серцевої недостатності. Об’єм плазми при гіперв’язкості збільшений, і серцю важче, особливо коли є ще й анемія.',
      'Breathlessness and other signs of heart failure. The plasma volume is expanded in hyperviscosity, which strains the heart, all the more when there is anaemia as well.',
      ['utd-wm-dx', 'bcsh-mm'],
    ),
    point(
      'Найчастіше це хворий на макроглобулінемію Вальденстрема: гіперв’язкість буває у 10–30 % із них. При множинній мієломі вона рідкісна, у 2–6 %, і зазвичай пов’язана з білком IgA або IgG3.',
      'Most often the patient has Waldenström macroglobulinaemia, where 10–30% develop hyperviscosity. In multiple myeloma it is rare, 2–6%, and usually comes with an IgA or IgG3 protein.',
      ['asfa', 'utd-wm-dx'],
    ),
    point(
      'Симптоми можуть з’явитися вже після початку лікування. Ритуксимаб здатен тимчасово підвищити IgM, а разом із ним і в’язкість.',
      'Symptoms can also appear after treatment has started. Rituximab can raise IgM for a time, and the viscosity with it.',
      ['utd-wm-tx', 'asfa'],
    ),
  ],
  criteria: [
    point(
      'Діагноз клінічний: характерні симптоми або зміни на очному дні у хворого з моноклональним білком. Вимірювання в’язкості його підтверджує, але лікування починають і без цього результату.',
      'The diagnosis is clinical: typical symptoms or changes in the fundus in a patient with a monoclonal protein. A viscosity measurement confirms it, but treatment starts without that result.',
      ['bsh-wm', 'utd-wm-tx', 'gertz'],
    ),
    point(
      'В’язкість сироватки вимірюють у сантипуазах (сП), це те саме, що мілліпаскаль-секунди (мПа·с). Деякі лабораторії пишуть, у скільки разів сироватка в’язкіша за воду; ці числа близькі, і їх можна порівнювати напряму. Норма — близько 1,5 сП, або 1,4–1,8 відносно води.',
      'Serum viscosity is measured in centipoise (cP), the same as millipascal-seconds (mPa·s). Some laboratories report how many times more viscous serum is than water; the figures are close and can be compared directly. Normal is about 1.5 cP, or 1.4–1.8 relative to water.',
      ['utd-wm-dx', 'utd-lab', 'asfa'],
    ),
    point(
      'Зазвичай симптоми починаються, коли в’язкість перевищує 4 сП, а при 6–7 сП вони є в більшості хворих. Проте нижчий результат гіперв’язкості не виключає: в одному дослідженні приблизно половина з 85 хворих із симптомами мала менше ніж 4 сП. Тому британська настанова радить думати про неї вже понад 3 сП.',
      'Symptoms usually begin once viscosity exceeds 4 cP, and at 6–7 cP most patients have them. A lower result does not rule hyperviscosity out, though: in one study about half of 85 symptomatic patients were below 4 cP. The British guideline therefore says to consider it above 3 cP.',
      ['utd-wm-dx', 'utd-lab', 'bsh-wm'],
    ),
    point(
      'IgM: гіперв’язкість можлива, коли його понад 40 г/л (4 г/дл), а нижче ніж 30 г/л трапляється рідко. Молекула IgM дуже велика, тому згущує плазму вже в помірній кількості.',
      'IgM: hyperviscosity is possible above 40 g/L (4 g/dL) and rare below 30 g/L. The IgM molecule is very large, so it thickens plasma even in moderate amounts.',
      ['asfa', 'bsh-wm', 'gertz'],
    ),
    point(
      'IgA: зазвичай 60–70 г/л. IgG3: близько 40 г/л, бо його молекули злипаються. Інші підтипи IgG згущують плазму лише в дуже великій кількості, часто понад 100 г/л.',
      'IgA: usually 60–70 g/L. IgG3: about 40 g/L, because its molecules clump together. Other IgG subtypes thicken plasma only in very large amounts, often above 100 g/L.',
      ['asfa', 'gertz', 'weaver'],
    ),
    point(
      'Симптоми важать більше за числа. У кожного хворого свій поріг в’язкості, за яким з’являються симптоми. Він залежить від властивостей білка, гематокриту, стану судин і серця, але в того самого хворого здебільшого повторюється.',
      'Symptoms count for more than numbers. Every patient has their own viscosity threshold at which symptoms appear. It depends on the properties of the protein, the haematocrit, the vessels and the heart, but in the same patient it is generally reproducible.',
      ['utd-lab', 'gertz', 'asfa'],
    ),
    point(
      'Залежність нелінійна. Поки IgM мало, додаткові 10–20 г/л майже не змінюють в’язкості, а при 40–50 г/л такий самий приріст різко її підвищує.',
      'The relationship is not linear. While IgM is low, another 10–20 g/L barely changes the viscosity; at 40–50 g/L the same rise increases it sharply.',
      ['utd-wm-dx', 'utd-lab'],
    ),
  ],
  workup: [
    point(
      'Очне дно огляньте в кожного хворого з підозрою на гіперв’язкість. Типова картина: вени сітківки розширені, звивисті й перетягнуті, як низка сосисок, є крововиливи у формі полум’я, може бути набряк диска зорового нерва. Найтяжче ускладнення — тромбоз центральної вени сітківки.',
      'Examine the fundus in every patient with suspected hyperviscosity. The typical picture: retinal veins that are dilated, tortuous and pinched like a string of sausages, flame-shaped haemorrhages and sometimes papilloedema. The gravest complication is central retinal vein thrombosis.',
      ['utd-wm-dx', 'utd-wm-tx', 'gertz'],
    ),
    point(
      'Візьміть кров на в’язкість сироватки або плазми до першого плазмаферезу, але результату не чекайте. Він підтвердить діагноз і стане точкою відліку для оцінки лікування.',
      'Take blood for serum or plasma viscosity before the first plasma exchange, but do not wait for the result. It will confirm the diagnosis and give a baseline to judge treatment by.',
      ['gertz', 'utd-lab', 'bcsh-mm'],
    ),
    point(
      'Електрофорез білків сироватки з імунофіксацією та кількісне визначення IgM, IgG і IgA — теж до плазмаферезу.',
      'Serum protein electrophoresis with immunofixation and quantitative IgM, IgG and IgA, also before the exchange.',
      ['utd-wm-tx', 'utd-apheresis'],
    ),
    point(
      'Загальний аналіз крові з мазком. Еритроцити, складені в мазку стовпчиками, як монети, підказують, що білка багато.',
      'Full blood count with a film. Red cells stacked like coins on the film hint at a large amount of protein.',
      ['utd-wm-dx'],
    ),
    point(
      'Креатинін, електроліти, іонізований кальцій, печінкові проби, лактатдегідрогеназа.',
      'Creatinine, electrolytes, ionised calcium, liver tests, lactate dehydrogenase.',
      ['utd-wm-tx', 'utd-apheresis'],
    ),
    point(
      'Згортання крові: протромбіновий час, активований частковий тромбопластиновий час, фібриноген. Якщо хворий кровить або має незвичні синці, перевірте й фактор Віллебранда: коли IgM високий, його може бракувати.',
      'Coagulation: prothrombin time, activated partial thromboplastin time, fibrinogen. If the patient bleeds or bruises unusually, test von Willebrand factor too: it can be deficient when IgM is high.',
      ['utd-wm-tx', 'utd-apheresis-comp', 'asfa'],
    ),
    point(
      'При сплутаності, сонливості або комі виключіть внутрішньочерепну кровотечу томографією голови. Якщо симптоми не відповідають рівню IgM, подумайте про ураження самої нервової системи лімфомою (синдром Бінга — Ніла): тоді потрібні магнітно-резонансна томографія й аналіз ліквору.',
      'With confusion, drowsiness or coma, exclude intracranial bleeding with a head scan. If the symptoms do not fit the IgM level, think of lymphoma in the nervous system itself (Bing–Neel syndrome): that calls for magnetic resonance imaging and a cerebrospinal fluid test.',
      ['utd-wm-tx', 'utd-wm-dx', 'nccn-wm'],
    ),
    point(
      'Якщо пальці на холоді біліють чи синіють, є пурпура, виразки або некроз шкіри, перевірте кріоглобуліни, тобто білки, що випадають в осад на холоді. Кров беруть у нагріту до 37 °C пробірку без антикоагулянту і тримають теплою, доки відділять сироватку, інакше результат буде хибно негативним.',
      'If the fingers turn white or blue in the cold, or there is purpura, ulcers or skin necrosis, test for cryoglobulins, proteins that precipitate in the cold. The blood goes into a tube prewarmed to 37 °C without anticoagulant and is kept warm until the serum has been separated, or the result will be falsely negative.',
      ['utd-cryo', 'utd-wm-tx'],
    ),
    point(
      'При анемії з гемолізом перевірте холодові аглютиніни: це антитіла, найчастіше IgM, які на холоді склеюють еритроцити. Цей зразок теж тримають при 37–40 °C, доки згусток не стягнеться й сироватку не відділять.',
      'In anaemia with haemolysis test for cold agglutinins: antibodies, mostly IgM, that clump red cells in the cold. This sample too is kept at 37–40 °C until the clot has retracted and the serum has been removed.',
      ['utd-cad', 'utd-wm-tx'],
    ),
    point(
      'Не всім результатам можна вірити. Гемоглобін виглядає нижчим, ніж є насправді, бо плазми більше. Моноклональний білок заважає аналізатору: найчастіше хибно низький холестерин ліпопротеїнів високої щільності, хибно високий білірубін і неправильний фосфат. Спотворитися можуть і натрій, хлорид, кальцій, креатинін, сечовина, глюкоза, залізо, альбумін та C-реактивний білок.',
      'Not every result can be trusted. Haemoglobin looks lower than it really is, because there is more plasma. The monoclonal protein disturbs the analyser: most often high-density lipoprotein cholesterol is falsely low, bilirubin falsely high and phosphate wrong. Sodium, chloride, calcium, creatinine, urea, glucose, iron, albumin and C-reactive protein can be distorted too.',
      ['utd-wm-dx', 'utd-lab'],
    ),
    point(
      'Кількісний аналіз IgM (нефелометрія) часто показує на 10–30 г/л більше, ніж електрофорез. Тому порівнюйте лише результати, отримані тим самим методом у тій самій лабораторії. Холодові білки теж заважають, тож за підозри на них зразок перед вимірюванням нагрівають.',
      'The quantitative IgM test (nephelometry) often reads 10–30 g/L higher than electrophoresis. So compare only results obtained by the same method in the same laboratory. Cold-reacting proteins interfere too, so the sample is warmed before measurement if they are suspected.',
      ['utd-wm-dx', 'utd-lab', 'utd-wm-tx'],
    ),
  ],
  algorithm: [
    {
      id: 'decide',
      title: text(
        'Вирішіть за симптомами, а не за числом',
        'Decide by the symptoms, not by the number',
      ),
      timing: text('негайно', 'at once'),
      actions: [
        point(
          'Запитайте про кровотечі, зір, головний біль і запаморочення, оцініть свідомість і огляньте очне дно. Якщо картина типова, діагноз достатньо ймовірний, щоб діяти.',
          'Ask about bleeding, vision, headache and dizziness, assess consciousness and look at the fundus. If the picture is typical, the diagnosis is likely enough to act on.',
          ['utd-wm-tx', 'gertz'],
        ),
      ],
      branches: [
        {
          condition: text(
            'Є симптоми або зміни на очному дні',
            'Symptoms or changes in the fundus',
          ),
          actions: [
            point(
              'Це невідкладний стан. Готуйте плазмаферез, хоч би якою була в’язкість. При ступорі чи комі без внутрішньочерепної кровотечі його роблять екстрено.',
              'This is an emergency. Prepare for plasma exchange whatever the viscosity is. In stupor or coma without intracranial bleeding it is done as an emergency.',
              ['utd-wm-tx', 'utd-mm', 'gertz'],
            ),
          ],
          next: 'protect',
        },
        {
          condition: text(
            'Білка багато, але ні симптомів, ні змін на очному дні немає',
            'A high protein level, but no symptoms and a normal fundus',
          ),
          actions: [
            point(
              'Терміновий плазмаферез не потрібен навіть при підвищеній в’язкості. Стежте за симптомами й очним дном. Якщо планують ритуксимаб, врахуйте ризик сплеску IgM.',
              'Urgent plasma exchange is not needed, even if the viscosity is raised. Watch for symptoms and check the fundus. If rituximab is planned, allow for the risk of an IgM flare.',
              ['gertz', 'utd-wm-tx'],
            ),
            point(
              'Макроглобулінемію Вальденстрема без симптомів зазвичай не лікують, а спостерігають. Проте NCCN вважає показанням до лікування IgM понад 60 г/л навіть без симптомів.',
              'Waldenström macroglobulinaemia without symptoms is usually observed, not treated. NCCN, however, takes IgM above 60 g/L as an indication for treatment even without symptoms.',
              ['utd-wm-tx', 'gertz', 'nccn-wm'],
            ),
          ],
        },
      ],
    },
    {
      id: 'protect',
      title: text(
        'Не згущуйте кров і викличте команду плазмаферезу',
        'Do not thicken the blood, and call the apheresis team',
      ),
      timing: text('одразу, до плазмаферезу', 'straight away, before the exchange'),
      actions: [
        point(
          'По змозі не переливайте еритроцити до плазмаферезу. Додаткові еритроцити роблять кров ще в’язкішою і можуть спричинити або посилити серцеву недостатність. До того ж частина анемії тут несправжня: кров просто розведена збільшеним об’ємом плазми. Якщо переливання потрібне, робіть його після плазмаферезу.',
          'Avoid transfusing red cells before the exchange if possible. Extra red cells make the blood more viscous still and can bring on or worsen heart failure. Besides, part of the anaemia is not real but dilution by the expanded plasma volume. If a transfusion is needed, give it after the exchange.',
          ['utd-wm-tx', 'nccn-wm', 'gertz'],
        ),
        point(
          'Не переливайте до плазмаферезу й зайвих тромбоцитів: огляд 2020 року радить уникати надмірних переливань і еритроцитів, і тромбоцитів.',
          'Avoid unnecessary platelets before the exchange as well: a 2020 review advises against excessive transfusion of both red cells and platelets.',
          ['weaver'],
        ),
        point(
          'Зв’яжіться з відділенням, де роблять плазмаферез, і візьміть усі потрібні аналізи. Домовтеся про судинний доступ: підійдуть дві міцні периферичні вени або жорсткий двопросвітний центральний катетер, як для діалізу.',
          'Contact the unit that performs plasma exchange and take all the blood tests needed. Arrange vascular access: two sturdy peripheral veins or a rigid double-lumen central catheter of the dialysis type.',
          ['utd-apheresis'],
        ),
        point(
          'Запитайте, чи не приймає хворий інгібітор ангіотензинперетворювального ферменту, наприклад еналаприл. Разом з альбуміном він зрідка спричиняє припливи й різке падіння тиску, тому його радять не давати за 24–48 годин до плазмаферезу, якщо хворий може без нього обійтися.',
          'Ask whether the patient takes an angiotensin-converting enzyme inhibitor, such as enalapril. Together with albumin it occasionally causes flushing and a sharp fall in blood pressure, so the advice is to withhold it for 24–48 hours before the exchange if the patient can do without it.',
          ['utd-apheresis-comp'],
        ),
        point(
          'Якщо відомо про кріоглобуліни або холодові аглютиніни, тримайте хворого в теплі, не вливайте холодних розчинів і попередьте команду плазмаферезу.',
          'If cryoglobulins or cold agglutinins are known, keep the patient warm, give no cold infusions and tell the apheresis team.',
          ['utd-cad', 'asfa', 'nccn-wm'],
        ),
      ],
      branches: [
        {
          condition: text('Плазмаферез доступний', 'Plasma exchange is available'),
          actions: [
            point(
              'Починайте, не чекаючи результату в’язкості.',
              'Start without waiting for the viscosity result.',
              ['gertz', 'bcsh-mm'],
            ),
          ],
          next: 'exchange',
        },
        {
          condition: text(
            'Плазмаферезу зараз немає, а симптоми є',
            'No plasma exchange at hand, and the patient has symptoms',
          ),
          actions: [
            point(
              'Організовуйте переведення туди, де його роблять, а тим часом розгляньте кровопускання із заміщенням.',
              'Arrange transfer to a centre that does it, and meanwhile consider venesection with replacement.',
              ['bcsh-mm'],
            ),
          ],
          next: 'bridge',
        },
      ],
    },
    {
      id: 'bridge',
      title: text(
        'Немає плазмаферезу: кровопускання із заміщенням фізіологічним розчином',
        'No plasma exchange: venesection with saline replacement',
      ),
      timing: text('доки чекають на плазмаферез', 'while waiting for the exchange'),
      actions: [
        point(
          'Можна випустити частину крові й одночасно влити такий самий об’єм 0,9 % натрію хлориду, щоб об’єм крові не змінився. Це лише спосіб виграти час, а не заміна плазмаферезу. Об’єму кровопускання настанова не називає, тож узгодьте його з черговим гематологом.',
          'Some blood can be let while the same volume of 0.9% sodium chloride is given, so that the blood volume stays the same. This only buys time and does not replace plasma exchange. The guideline names no volume to remove, so agree it with the haematologist on call.',
          ['bcsh-mm'],
          'BCSH C, IV',
        ),
        point(
          'Якщо без переливання еритроцитів не обійтися, робіть його як обмінне: водночас забирайте кров хворого.',
          'If a red cell transfusion cannot be avoided, give it as an exchange transfusion, removing the patient’s own blood at the same time.',
          ['bcsh-mm'],
        ),
      ],
      branches: [
        {
          condition: text('Плазмаферез став доступним', 'Plasma exchange has become available'),
          actions: [
            point(
              'Одразу переходьте до нього: лише він швидко прибирає білок із крові.',
              'Move on to it at once: only this clears the protein from the blood quickly.',
              ['utd-wm-tx'],
            ),
          ],
          next: 'exchange',
        },
      ],
    },
    {
      id: 'exchange',
      title: text('Проведіть плазмаферез', 'Perform plasma exchange'),
      timing: text('терміново, далі щодня за потреби', 'urgently, then daily as needed'),
      actions: [
        point(
          'За один сеанс замінюють увесь об’єм плазми, у дорослого це 3–4 л. Апарат відділяє плазму разом із моноклональним білком, а клітини крові повертає хворому із заміщувальним розчином. Американське товариство аферезу допускає 1–1,5 об’єму плазми за сеанс.',
          'One session replaces the whole plasma volume, 3–4 L in an adult. The machine separates off the plasma with the monoclonal protein and returns the blood cells with a replacement fluid. The American Society for Apheresis allows 1–1.5 plasma volumes a session.',
          ['utd-wm-tx', 'asfa'],
          'ASFA I, 1B',
        ),
        point(
          'Об’єм плазми в літрах приблизно дорівнює 0,07 × маса тіла в кілограмах × (1 − гематокрит). Для хворого 70 кг із гематокритом 0,30 це близько 3,4 л. При гіперв’язкості справжній об’єм може бути більшим за розрахований.',
          'The plasma volume in litres is roughly 0.07 × body weight in kilograms × (1 − haematocrit). For a 70 kg patient with a haematocrit of 0.30 that is about 3.4 L. In hyperviscosity the true volume may be larger than calculated.',
          ['utd-apheresis', 'utd-wm-tx'],
        ),
        point(
          'Заміщуйте 5 % розчином альбуміну, а не плазмою. Альбумін можна поєднати з 0,9 % натрію хлоридом, але альбуміну має бути щонайменше половина об’єму.',
          'Replace with 5% albumin rather than plasma. Albumin can be combined with 0.9% sodium chloride, but albumin should make up at least half of the volume.',
          ['utd-wm-tx', 'utd-apheresis'],
        ),
        point(
          'Виняток — активна кровотеча або високий її ризик. Альбумін не повертає факторів згортання, тому один або кілька літрів заміщувальної рідини можна дати донорською плазмою, саме наприкінці сеансу. При холодових аглютинінах плазми не дають.',
          'The exception is active bleeding or a high risk of it. Albumin does not return clotting factors, so one or several litres of the replacement can be donor plasma, given at the end of the session. With cold agglutinins plasma is not used.',
          ['utd-apheresis-comp', 'utd-cad'],
        ),
        point(
          'Якщо хворого поколює навколо рота чи в пальцях, сповільніть обмін: це перша ознака нестачі кальцію через цитрат. Дозу кальцію наведено нижче, у списку препаратів.',
          'If the patient feels tingling around the mouth or in the fingers, slow the exchange: it is the first sign of low calcium from the citrate. The calcium dose is given below, in the list of drugs.',
          ['utd-apheresis-comp'],
        ),
        point(
          'Повторюйте щодня, доки минуть симптоми або нормалізується в’язкість. Американське товариство аферезу допускає сеанси щодня або через день, зазвичай їх потрібно 1–3.',
          'Repeat daily until the symptoms resolve or the viscosity is normal. The American Society for Apheresis allows sessions daily or every other day; 1–3 are usually needed.',
          ['utd-wm-tx', 'asfa'],
        ),
      ],
      branches: [
        {
          condition: text('Білок IgM', 'An IgM protein'),
          actions: [
            point(
              'Близько 75–80 % IgM перебуває в судинах, тому він видаляється швидко. Зазвичай вистачає 1–2 сеансів: один сеанс знижує IgM на 30–50 %.',
              'About 75–80% of IgM stays inside the vessels, so it is cleared quickly. One or two sessions are usually enough: a single one lowers IgM by 30–50%.',
              ['asfa', 'utd-wm-tx', 'utd-apheresis'],
            ),
          ],
          next: 'disease',
        },
        {
          condition: text('Білок IgG', 'An IgG protein'),
          actions: [
            point(
              'У судинах лише 45–65 % IgG, решта в тканинах і після сеансу повертається в кров. Тому може знадобитися 4–5 сеансів.',
              'Only 45–65% of IgG is inside the vessels; the rest is in the tissues and moves back into the blood after a session. So 4–5 sessions may be needed.',
              ['asfa', 'utd-apheresis'],
            ),
            point(
              'Наприкінці сеансу або невдовзі після нього рідина може різко переміститися між судинами й тканинами. Стежте за тиском; можна додатково влити кристалоїд або колоїд.',
              'At the end of a session or soon after it, fluid can shift markedly between the vessels and the tissues. Watch the blood pressure; extra crystalloid or colloid can be considered.',
              ['asfa'],
            ),
          ],
          next: 'disease',
        },
        {
          condition: text(
            'Є кріоглобуліни або холодові аглютиніни',
            'Cryoglobulins or cold agglutinins are present',
          ),
          actions: [
            point(
              'Щоб кріоглобулін не випав в осад у трубках апарата, зігрійте кімнату, магістралі й заміщувальний розчин і користуйтеся підігрівачем крові.',
              'To keep the cryoglobulin from precipitating in the tubing, warm the room, the lines and the replacement fluid, and use a blood warmer.',
              ['asfa', 'nccn-wm'],
            ),
            point(
              'При холодових аглютинінах приміщення й контур апарата може знадобитися тримати при 37 °C. Якщо хворому переливають кров, її підігрівають, але не вище ніж 40 °C, бо еритроцити зруйнуються.',
              'With cold agglutinins the room and the circuit may need to be kept at 37 °C. If blood is transfused, it is warmed, but not above 40 °C, or the red cells will be destroyed.',
              ['asfa', 'utd-cad'],
            ),
            point(
              'Плазмою при холодових аглютинінах не заміщують: вона додає комплемент і може посилити гемоліз.',
              'With cold agglutinins plasma is not used as the replacement: it adds complement and can worsen haemolysis.',
              ['utd-cad'],
            ),
          ],
          next: 'disease',
        },
      ],
    },
    {
      id: 'disease',
      title: text(
        'Якнайшвидше почніть лікувати саму хворобу',
        'Start treating the disease itself as soon as possible',
      ),
      timing: text('одразу після плазмаферезу', 'right after plasma exchange'),
      actions: [
        point(
          'Плазмаферез прибирає білок, але не клітини, які його виробляють. Без протипухлинного лікування IgM за 3–5 тижнів повернеться до вихідного рівня, а з ним і симптоми.',
          'Plasma exchange removes the protein, not the cells that make it. Without treatment of the tumour IgM returns to its starting level in 3–5 weeks, and the symptoms with it.',
          ['asfa', 'utd-wm-tx'],
        ),
        point(
          'Ліки, особливо ритуксимаб та інші моноклональні антитіла, вводьте після сеансу, а не перед ним: плазмаферез вимиває їх із крові.',
          'Give drugs, above all rituximab and other monoclonal antibodies, after a session and not before it: plasma exchange washes them out of the blood.',
          ['utd-apheresis-comp'],
        ),
      ],
      branches: [
        {
          condition: text(
            'Макроглобулінемія Вальденстрема, IgM понад 40 г/л',
            'Waldenström macroglobulinaemia, IgM above 40 g/L',
          ),
          actions: [
            point(
              'Не починайте з ритуксимабу. Є два способи уникнути сплеску IgM: зробити плазмаферез перед ритуксимабом, щоб IgM став нижчим за 40 г/л, або почати комбіноване лікування без ритуксимабу й додати його пізніше. UpToDate пропускає його в першому циклі, Американське товариство аферезу — у перших 1–3 циклах, доки IgM не стане нижчим за 40 г/л.',
              'Do not start with rituximab. There are two ways to avoid an IgM flare: exchange plasma before rituximab to bring IgM below 40 g/L, or start the combination without rituximab and add it later. UpToDate leaves it out of the first cycle, the American Society for Apheresis out of the first 1–3 cycles, until IgM is below 40 g/L.',
              ['utd-wm-tx', 'asfa', 'bsh-wm', 'nccn-wm'],
              'ASFA I, 1C',
            ),
            point(
              'При тяжких симптомах UpToDate радить інтенсивніші схеми, які діють швидше: бендамустин із ритуксимабом або бортезоміб, дексаметазон і ритуксимаб. Схема з дексаметазоном, ритуксимабом і циклофосфамідом діє повільніше.',
              'For severe symptoms UpToDate offers more intense regimens that act sooner: bendamustine with rituximab, or bortezomib, dexamethasone and rituximab. Dexamethasone, rituximab and cyclophosphamide work more slowly.',
              ['utd-wm-tx'],
            ),
          ],
          next: 'watch',
        },
        {
          condition: text(
            'Макроглобулінемія Вальденстрема, IgM до 40 г/л',
            'Waldenström macroglobulinaemia, IgM up to 40 g/L',
          ),
          actions: [
            point(
              'Гіперв’язкість сама є показанням до лікування хвороби. Ритуксимаб дають у складі комбінації: сам по собі він менш дієвий і частіше спричиняє сплеск IgM. Сплеск можливий і за нижчого IgM, тому після введення стежте за хворим.',
              'Hyperviscosity is in itself an indication to treat the disease. Rituximab is given as part of a combination: alone it is less effective and causes an IgM flare more often. A flare is possible at lower IgM too, so watch the patient after the dose.',
              ['utd-wm-tx', 'bsh-wm'],
            ),
          ],
          next: 'watch',
        },
        {
          condition: text('Множинна мієлома', 'Multiple myeloma'),
          actions: [
            point(
              'Плазмаферез тут лише доповнює протипухлинне лікування.',
              'Here plasma exchange only supplements treatment of the tumour.',
              ['nccn-mm', 'bcsh-mm'],
            ),
            point(
              'Протипухлинне лікування треба почати негайно. Найшвидше білок знижують комбінації з трьох препаратів, один з яких бортезоміб.',
              'Treatment of the tumour must start promptly. The protein falls fastest with three-drug combinations that include bortezomib.',
              ['bcsh-mm', 'gertz'],
            ),
          ],
          next: 'watch',
        },
      ],
    },
    {
      id: 'watch',
      title: text(
        'Стежте, чи не повертається гіперв’язкість',
        'Watch for hyperviscosity coming back',
      ),
      timing: text('під час перших циклів лікування', 'during the first treatment cycles'),
      actions: [
        point(
          'Протягом перших 1–2 циклів із ритуксимабом регулярно перевіряйте IgM, симптоми і, якщо доступно, в’язкість. Після самого лише ритуксимабу IgM різко зростав приблизно у половини хворих, у середньому за 4 тижні, а загалом у проміжку від 1 до 8 тижнів.',
          'Through the first 1–2 cycles with rituximab check IgM, the symptoms and, if available, the viscosity regularly. After rituximab alone IgM rose abruptly in about half of the patients, at a mean of 4 weeks and anywhere from 1 to 8 weeks.',
          ['utd-wm-tx', 'bsh-wm'],
        ),
        point(
          'Якщо симптоми повернулися, знову робіть терміновий плазмаферез. Американська настанова NCCN радить подумати про нього й тоді, коли під час лікування з ритуксимабом IgM досяг 40 г/л.',
          'If the symptoms return, exchange plasma urgently again. The US guideline NCCN also advises considering it when IgM reaches 40 g/L during treatment with rituximab.',
          ['utd-wm-tx', 'nccn-wm'],
        ),
        point(
          'Сплеск IgM після ритуксимабу ще не означає, що хвороба прогресує. Він може триматися місяцями й потребувати плазмаферезу.',
          'An IgM flare after rituximab does not mean that the disease is progressing. It can last for months and may call for plasma exchange.',
          ['nccn-wm', 'utd-wm-tx'],
        ),
        point(
          'Поки протипухлинне лікування ще не подіяло, стан можна підтримувати плазмаферезом раз на 1–4 тижні, орієнтуючись на симптоми й очне дно.',
          'Until treatment of the tumour takes effect, the patient can be kept stable with plasma exchange every 1–4 weeks, guided by the symptoms and the fundus.',
          ['asfa'],
        ),
      ],
    },
  ],
  drugs: [
    {
      name: text('Альбумін 5 % для заміщення плазми', 'Albumin 5% to replace the plasma'),
      dose: text(
        'Стільки, скільки видаляють плазми: 3–4 л за сеанс у дорослого. У поєднанні з 0,9 % натрію хлоридом альбуміну має бути щонайменше половина об’єму.',
        'As much as the plasma removed: 3–4 L a session in an adult. In combination with 0.9% sodium chloride, albumin makes up at least half of the volume.',
      ),
      note: text(
        'Концентрований альбумін нерозведеним не використовують: UpToDate прямо застерігає щодо 25 %, його спершу розводять до 5 % в аптеці. Великий об’єм альбуміну зв’язує кальцій. Факторів згортання й імуноглобулінів він не містить, тому після кількох сеансів їх може бракувати.',
        'Concentrated albumin is not used undiluted: UpToDate warns expressly about 25%, which the pharmacy must first dilute to 5%. A large volume of albumin binds calcium. It contains no clotting factors or immunoglobulins, so these may run short after several sessions.',
      ),
      sources: ['utd-wm-tx', 'utd-apheresis', 'utd-apheresis-comp'],
    },
    {
      name: text(
        'Кальцію глюконат 10 % під час плазмаферезу',
        'Calcium gluconate 10% during plasma exchange',
      ),
      dose: text(
        '10 мл 10 % розчину (1 г) на кожен літр заміщувального розчину, тривалою інфузією у вену.',
        '10 mL of the 10% solution (1 g) for every litre of replacement fluid, as a continuous intravenous infusion.',
      ),
      note: text(
        'Цитрат, який не дає крові згорнутися в апараті, зв’язує кальцій. Перші ознаки нестачі — поколювання навколо рота й у пальцях, далі судоми м’язів, падіння тиску, аритмія. Доза стосується заміщення альбуміном або фізіологічним розчином, не плазмою. Під час інфузії кальцію може знадобитися кардіомоніторинг.',
        'Citrate, which keeps blood from clotting in the machine, binds calcium. The first signs of a shortage are tingling around the mouth and in the fingers, then cramps, low blood pressure and arrhythmia. The dose applies to replacement with albumin or saline, not plasma. Cardiac monitoring may be needed while calcium is infused.',
      ),
      sources: ['utd-apheresis-comp'],
    },
    {
      name: text('Натрію хлорид 0,9 % при кровопусканні', 'Sodium chloride 0.9% with venesection'),
      dose: null,
      note: text(
        'Вливають стільки, скільки забрали крові. Скільки саме забирати, прочитані джерела не кажуть.',
        'Give as much as the blood removed. The sources read do not say how much to remove.',
      ),
      sources: ['bcsh-mm'],
    },
    {
      name: text(
        'Бендамустин із ритуксимабом при макроглобулінемії Вальденстрема',
        'Bendamustine with rituximab for Waldenström macroglobulinaemia',
      ),
      dose: text(
        'Бендамустин 90 мг/м² у вену за 30–60 хвилин у дні 1 і 2, ритуксимаб 375 мг/м² у вену в день 1. Цикл 4 тижні, 4–6 циклів.',
        'Bendamustine 90 mg/m² intravenously over 30–60 minutes on days 1 and 2, rituximab 375 mg/m² intravenously on day 1. A 4-week cycle, 4–6 cycles.',
      ),
      note: text(
        'Якщо IgM понад 40 г/л, вимкніть ритуксимаб у калькуляторі для першого циклу або зробіть перед ним плазмаферез. Літнім хворим і при порушенні функції нирок дозу бендамустину зменшують. До початку лікування перевірте гепатит B: ритуксимаб може його активувати.',
        'With IgM above 40 g/L switch rituximab off in the calculator for the first cycle, or exchange plasma before it. The bendamustine dose is lowered in older patients and in kidney impairment. Test for hepatitis B before treatment: rituximab can reactivate it.',
      ),
      sources: ['utd-wm-tx'],
      drugId: 'bendamustine',
      regimenId: 'br',
    },
    {
      name: text(
        'Бортезоміб, дексаметазон і ритуксимаб при макроглобулінемії Вальденстрема',
        'Bortezomib, dexamethasone and rituximab for Waldenström macroglobulinaemia',
      ),
      dose: text(
        'Дози й розклад рахує калькулятор.',
        'The calculator works out the doses and the schedule.',
      ),
      note: text(
        'Діє швидко, але може ушкодити периферичні нерви, тому UpToDate зазвичай лишає цю схему для рецидиву. З ритуксимабом при високому IgM те саме правило.',
        'Acts quickly but can damage the peripheral nerves, so UpToDate usually keeps it for relapse. The same rule applies to rituximab when IgM is high.',
      ),
      sources: ['utd-wm-tx', 'gertz'],
      drugId: 'bortezomib',
      regimenId: 'bdr-wm',
    },
    {
      name: text(
        'Ібрутиніб при макроглобулінемії Вальденстрема',
        'Ibrutinib for Waldenström macroglobulinaemia',
      ),
      dose: text(
        '420 мг всередину раз на добу, доки хвороба не почне прогресувати або не з’являться неприйнятні побічні дії.',
        '420 mg by mouth once a day until progression or unacceptable toxicity.',
      ),
      note: text(
        'Для літніх хворих і тих, кому хіміотерапія не підходить. Швидко знижує IgM. Підвищує кровоточивість, тому при тяжкій кровотечі або прийомі антикоагулянтів його зазвичай уникають, так само як при аритмії в анамнезі. Після раптової перерви IgM може різко зрости.',
        'For older patients and those unsuited to chemotherapy. It lowers IgM quickly. It increases bleeding, so it is generally avoided in severe bleeding or on anticoagulants, and with a history of arrhythmia. IgM can rise sharply after an interruption.',
      ),
      sources: ['utd-wm-tx', 'gertz', 'bsh-wm'],
      drugId: 'ibrutinib',
      regimenId: 'ibrutinib-mono',
    },
    {
      name: text(
        'Бортезоміб, циклофосфамід і дексаметазон при множинній мієломі',
        'Bortezomib, cyclophosphamide and dexamethasone for multiple myeloma',
      ),
      dose: text(
        'Дози й розклад рахує калькулятор.',
        'The calculator works out the doses and the schedule.',
      ),
      note: text(
        'Приклад комбінації з трьох препаратів із бортезомібом; саме такі комбінації найшвидше знижують білок. Яку з них обрати, вирішує гематолог.',
        'An example of a three-drug combination with bortezomib, the kind that lowers the protein fastest. The haematologist decides which one to use.',
      ),
      sources: ['gertz'],
      drugId: 'bortezomib',
      regimenId: 'vcd',
    },
  ],
  escalate: [
    point(
      'Команду плазмаферезу або центр, де його роблять, викликайте одразу, щойно є симптоми.',
      'Call the apheresis team, or a centre that has one, as soon as there are symptoms.',
      ['utd-wm-tx', 'bcsh-mm'],
    ),
    point(
      'Викличте реаніматолога при ступорі, комі, судомах, тяжкій кровотечі або серцевій недостатності. Огляд медицини невідкладних станів радить госпіталізувати кожного хворого з гіперв’язкістю і подумати про відділення інтенсивної терапії.',
      'Call intensive care for stupor, coma, seizures, severe bleeding or heart failure. An emergency medicine review advises admitting every patient with hyperviscosity and considering an intensive care unit.',
      ['utd-wm-tx', 'asfa', 'klemencic'],
    ),
    point(
      'Терміново покличте офтальмолога, якщо зір погіршився або на очному дні є крововиливи чи тромбоз. Наслідки венозного тромбозу можуть лишитися назавжди.',
      'Call an ophthalmologist urgently if vision has worsened or the fundus shows haemorrhages or thrombosis. The damage from venous thrombosis can be permanent.',
      ['gertz', 'utd-wm-tx'],
    ),
  ],
  avoid: [
    point(
      'Не відкладайте плазмаферез через те, що результату в’язкості ще немає або він нижчий, ніж очікували.',
      'Do not put plasma exchange off because the viscosity result is not back or is lower than expected.',
      ['utd-wm-tx', 'gertz', 'bcsh-mm'],
    ),
    point(
      'Не переливайте еритроцити до плазмаферезу лише через низький гемоглобін.',
      'Do not transfuse red cells before the exchange for a low haemoglobin alone.',
      ['utd-wm-tx', 'nccn-wm'],
    ),
    point(
      'Не призначайте плазмаферез хворому без симптомів лише через високий IgM чи в’язкість. Виняток — підготовка до ритуксимабу.',
      'Do not order plasma exchange in a patient without symptoms for a high IgM or viscosity alone. Preparation for rituximab is the exception.',
      ['gertz', 'asfa'],
    ),
    point(
      'Не давайте сам лише ритуксимаб, коли IgM понад 40 г/л: сплеск IgM може спричинити гіперв’язкість.',
      'Do not give rituximab alone when IgM is above 40 g/L: the IgM flare can bring on hyperviscosity.',
      ['utd-wm-tx'],
    ),
    point(
      'Не заспокоюйтеся, коли після плазмаферезу стало краще. Без лікування самої хвороби гіперв’язкість повернеться.',
      'Do not relax when the patient improves after plasma exchange. Without treatment of the disease itself hyperviscosity will return.',
      ['utd-wm-tx', 'asfa'],
    ),
    point(
      'Не переривайте раптово ібрутиніб чи інший інгібітор тирозинкінази Брутона без потреби: у частини хворих після цього IgM різко зростає.',
      'Do not interrupt ibrutinib or another Bruton tyrosine kinase inhibitor abruptly without need: in some patients IgM then rises sharply.',
      ['utd-wm-tx', 'bsh-wm'],
    ),
  ],
  monitoring: [
    point(
      'До і після кожного сеансу визначайте в’язкість та робіть електрофорез білків. За цими результатами й за симптомами вирішують, чи потрібен наступний сеанс.',
      'Measure the viscosity and run protein electrophoresis before and after every session. These results and the symptoms decide whether another one is needed.',
      ['utd-lab', 'asfa'],
    ),
    point(
      'Під час сеансу стежте за тиском і ознаками нестачі кальцію. Якщо хворий сплутаний і не може поскаржитися, перевіряйте іонізований кальцій.',
      'During a session watch the blood pressure and look for signs of low calcium. If the patient is confused and cannot complain, check the ionised calcium.',
      ['utd-apheresis-comp'],
    ),
    point(
      'Якщо планують більш ніж два сеанси поспіль, оцініть ризик кровотечі, зокрема фібриноген і тромбоцити: альбумін не повертає факторів згортання. Стежте й за калієм, він може знизитися.',
      'If more than two sessions in a row are planned, assess the bleeding risk, including fibrinogen and platelets: albumin does not return clotting factors. Watch the potassium too, as it can fall.',
      ['utd-apheresis-comp'],
    ),
    point(
      'Повторно огляньте очне дно. Коли IgM знижується приблизно вдвічі, зміни на сітківці зазвичай зменшуються.',
      'Look at the fundus again. When IgM falls by about half, the retinal changes usually improve.',
      ['gertz', 'asfa'],
    ),
  ],
  prevention: [
    point(
      'При макроглобулінемії Вальденстрема оглядайте очне дно, якщо IgM від 30 г/л, навіть коли скарг немає.',
      'In Waldenström macroglobulinaemia examine the fundus if IgM is 30 g/L or more, even without complaints.',
      ['utd-wm-tx', 'nccn-wm'],
    ),
    point(
      'Визначайте в’язкість, коли моноклонального IgM понад 40 г/л або моноклонального IgA чи IgG понад 60 г/л, навіть без симптомів.',
      'Measure the viscosity when monoclonal IgM is above 40 g/L, or monoclonal IgA or IgG above 60 g/L, even without symptoms.',
      ['utd-lab'],
    ),
    point(
      'Перед кожним лікуванням із ритуксимабом перевіряйте IgM. Якщо його понад 40 г/л, спершу зробіть плазмаферез або відкладіть ритуксимаб.',
      'Check IgM before any treatment with rituximab. If it is above 40 g/L, exchange plasma first or defer rituximab.',
      ['bsh-wm', 'utd-wm-tx', 'asfa'],
      'BSH C1',
    ),
    point(
      'Поясніть хворому, що кровотеча з носа чи ясен, розмитий зір, головний біль і запаморочення — привід звернутися негайно, особливо в перші тижні після ритуксимабу.',
      'Explain to the patient that a nosebleed or bleeding gums, blurred vision, headache and dizziness are reasons to come at once, above all in the first weeks after rituximab.',
      ['utd-wm-tx'],
    ),
  ],
  remarks: [
    point(
      'Чим заміщувати плазму, джерела кажуть по-різному. Розділ UpToDate про хворобу Вальденстрема радить альбумін, а не плазму. Американське товариство аферезу (ASFA, 2026) допускає альбумін або плазму. Британська настанова щодо мієломи 2011 року називає фізіологічний розчин. Розділ UpToDate про аферез зауважує, що фізіологічний розчин може бути доречним при гіперв’язкості, але сам по собі часто спричиняє набряки й падіння тиску.',
      'The sources differ on what replaces the plasma. The UpToDate topic on Waldenström disease advises albumin rather than plasma. The American Society for Apheresis (ASFA, 2026) allows albumin or plasma. The British myeloma guideline of 2011 names saline. The UpToDate topic on apheresis notes that saline may suit hyperviscosity but on its own tends to cause oedema and low blood pressure.',
      ['utd-wm-tx', 'asfa', 'bcsh-mm', 'utd-apheresis'],
    ),
    point(
      'Рівні імуноглобулінів, за яких з’являються симптоми, теж різні. ASFA 2026: IgM понад 40 г/л, IgA 60–70 г/л, IgG3 40 г/л. Британська настанова 2011 року: IgM від 30 г/л, IgA 40 г/л, IgG 60 г/л. Огляд у журналі Blood (2018): IgM близько 50 г/л, IgA від 70 г/л, IgG часто понад 100 г/л. Жоден рівень не є чіткою межею. Коли вимірювати в’язкість при мієломі, розділи UpToDate теж пишуть по-різному: понад 50 г/л моноклонального білка в розділі про мієлому і понад 60 г/л у розділі про лабораторні методи.',
      'The immunoglobulin levels at which symptoms appear differ as well. ASFA 2026: IgM above 40 g/L, IgA 60–70 g/L, IgG3 40 g/L. The British guideline of 2011: IgM from 30 g/L, IgA 40 g/L, IgG 60 g/L. A review in Blood (2018): IgM about 50 g/L, IgA from 70 g/L, IgG often above 100 g/L. None of these is a sharp cut-off. UpToDate topics also differ on when to measure viscosity in myeloma: above 50 g/L of monoclonal protein in the myeloma topic, above 60 g/L in the laboratory one.',
      ['asfa', 'bcsh-mm', 'gertz', 'utd-mm-dx', 'utd-lab'],
    ),
    point(
      'Плазмаферез перед ритуксимабом радять ASFA, UpToDate, NCCN і британська настанова, якщо IgM понад 40 г/л (NCCN — від 40 г/л). ASFA додає ще одну підставу: в’язкість понад 3,5 сП. У дослідженні схеми BDR (бортезоміб, дексаметазон, ритуксимаб) 2009 року поріг був вищим: IgM від 50 г/л або в’язкість від 3,5 сП. Автор огляду в Blood зауважує, що користь такої профілактики порівняно з ретельним наглядом не доведено.',
      'Plasma exchange before rituximab is advised by ASFA, UpToDate, NCCN and the British guideline when IgM is above 40 g/L (NCCN: 40 g/L or more). ASFA adds another ground, a viscosity above 3.5 cP. The 2009 trial of BDR (bortezomib, dexamethasone, rituximab) used a higher threshold: IgM of 50 g/L or more, or a viscosity of 3.5 cP or more. The author of the Blood review notes that the benefit of this prophylaxis over close monitoring is unproven.',
      ['asfa', 'utd-wm-tx', 'nccn-wm', 'bsh-wm', 'treon-bdr', 'gertz'],
    ),
    point(
      'Частоту сплеску IgM після ритуксимабу оцінюють по-різному: приблизно половина хворих за UpToDate (ритуксимаб сам по собі), 40–50 % за NCCN, 30–70 % за ASFA, 22 % в огляді Blood.',
      'Estimates of how often IgM flares after rituximab vary: about half of patients in UpToDate (rituximab alone), 40–50% in NCCN, 30–70% in ASFA, 22% in the Blood review.',
      ['utd-wm-tx', 'nccn-wm', 'asfa', 'gertz'],
    ),
    point(
      'Застереження щодо переливання еритроцитів спирається на міркування, а не на дослідження: автор огляду в Blood прямо пише, що наукових доказів немає, і говорить про хворих зі стабільним кровообігом. Як діяти при масивній кровотечі до плазмаферезу, прочитані джерела окремо не пояснюють.',
      'The caution about red cell transfusion rests on reasoning, not trials: the author of the Blood review says plainly that there is no scientific proof, and speaks of haemodynamically stable patients. The sources read do not say separately what to do in massive bleeding before the exchange.',
      ['gertz', 'utd-wm-tx'],
    ),
    point(
      'Кровопускання із заміщенням описано лише в британській настанові щодо мієломи 2011 року, доказовість низька. У прочитаних розділах UpToDate, ASFA і NCCN про нього не згадано.',
      'Venesection with replacement is described only in the British myeloma guideline of 2011, on weak evidence. The UpToDate, ASFA and NCCN sections read do not mention it.',
      ['bcsh-mm', 'utd-wm-tx', 'asfa', 'nccn-wm'],
    ),
    point(
      'Огляд медицини невідкладних станів радить внутрішньовенні рідини, щоб знизити в’язкість, але без дози. UpToDate про це не пише, зате нагадує, що об’єм плазми вже збільшений і є ризик серцевої недостатності.',
      'An emergency medicine review advises intravenous fluids to lower the viscosity but gives no dose. UpToDate does not mention this, but points out that the plasma volume is already expanded and heart failure is a risk.',
      ['klemencic', 'utd-wm-tx'],
    ),
    point(
      'Доступність в Україні за Державним реєстром на 22.12.2026. Альбумін 5 % зареєстровано (Альбунорм 5 %), розчин кальцію глюконату 10 % та ібрутиніб теж. Занубрутинібу, якому UpToDate надає перевагу перед ібрутинібом, у реєстрі не знайдено.',
      'Availability in Ukraine by the State Register as of 22.12.2026. Albumin 5% is registered (Albunorm 5%), as are calcium gluconate 10% solution and ibrutinib. Zanubrutinib, which UpToDate prefers to ibrutinib, was not found in the register.',
      ['register', 'utd-wm-tx'],
    ),
    point(
      'UpToDate посилається на настанову ASFA 2023 року. Тут використано новішу, десяту редакцію 2026 року; редакцію 2023 року не прочитано.',
      'UpToDate refers to the ASFA guideline of 2023. The newer tenth edition of 2026 is used here; the 2023 edition was not read.',
      ['utd-wm-tx', 'asfa'],
    ),
  ],
  links: [
    {
      label: text('Макроглобулінемія Вальденстрема', 'Waldenström macroglobulinaemia'),
      to: routes.disease('waldenstrom'),
    },
    {
      label: text('Множинна мієлома', 'Multiple myeloma'),
      to: routes.disease('multiple-myeloma'),
    },
    {
      label: text(
        'Гіперлейкоцитоз і лейкостаз: кров згущують клітини, а не білок',
        'Hyperleukocytosis and leukostasis: blood thickened by cells, not protein',
      ),
      to: routes.emergency('leukostasis'),
    },
  ],
  articles: ['uptodate', 'nccn', 'other'],
  sources: [
    {
      id: 'utd-wm-tx',
      name: 'UpToDate: Treatment and prognosis of Waldenström macroglobulinemia',
      url: 'https://www.uptodate.com/contents/treatment-and-prognosis-of-waldenstrom-macroglobulinemia',
      checkedOn: '2026-12-22',
      updatedOn: '2026-12-10',
    },
    {
      id: 'utd-wm-dx',
      name: 'UpToDate: Epidemiology, pathogenesis, clinical manifestations, and diagnosis of Waldenström macroglobulinemia',
      url: 'https://www.uptodate.com/contents/epidemiology-pathogenesis-clinical-manifestations-and-diagnosis-of-waldenstrom-macroglobulinemia',
      checkedOn: '2026-12-22',
      updatedOn: '2026-05-13',
    },
    {
      id: 'utd-apheresis',
      name: 'UpToDate: Therapeutic apheresis (plasma exchange or cytapheresis): Indications and technology',
      url: 'https://www.uptodate.com/contents/therapeutic-apheresis-plasma-exchange-or-cytapheresis-indications-and-technology',
      checkedOn: '2026-12-22',
      updatedOn: '2026-07-21',
    },
    {
      id: 'utd-apheresis-comp',
      name: 'UpToDate: Therapeutic apheresis (plasma exchange or cytapheresis): Complications',
      url: 'https://www.uptodate.com/contents/therapeutic-apheresis-plasma-exchange-or-cytapheresis-complications',
      checkedOn: '2026-12-22',
      updatedOn: '2026-09-28',
    },
    {
      id: 'utd-lab',
      name: 'UpToDate: Laboratory methods for analyzing monoclonal proteins',
      url: 'https://www.uptodate.com/contents/laboratory-methods-for-analyzing-monoclonal-proteins',
      checkedOn: '2026-12-22',
      updatedOn: '2026-08-26',
    },
    {
      id: 'utd-mm',
      name: 'UpToDate: Multiple myeloma: Overview of management',
      url: 'https://www.uptodate.com/contents/multiple-myeloma-overview-of-management',
      checkedOn: '2026-12-22',
      updatedOn: '2026-11-25',
    },
    {
      id: 'utd-mm-dx',
      name: 'UpToDate: Multiple myeloma: Clinical features, laboratory manifestations, and diagnosis',
      url: 'https://www.uptodate.com/contents/multiple-myeloma-clinical-features-laboratory-manifestations-and-diagnosis',
      checkedOn: '2026-12-22',
      updatedOn: '2026-12-10',
    },
    {
      id: 'utd-cryo',
      name: 'UpToDate: Overview of cryoglobulins and cryoglobulinemia',
      url: 'https://www.uptodate.com/contents/overview-of-cryoglobulins-and-cryoglobulinemia',
      checkedOn: '2026-12-22',
      updatedOn: '2026-06-25',
    },
    {
      id: 'utd-cad',
      name: 'UpToDate: Cold agglutinin disease',
      url: 'https://www.uptodate.com/contents/cold-agglutinin-disease',
      checkedOn: '2026-12-22',
      updatedOn: '2026-12-03',
    },
    {
      id: 'asfa',
      name: 'ASFA 2026: Guidelines on the Use of Therapeutic Apheresis, Tenth Special Issue (J Clin Apher 2026;41:e70141)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13580465/',
      checkedOn: '2026-12-22',
      updatedOn: '2026-09-16',
    },
    {
      id: 'bsh-wm',
      name: 'BSH 2022: Diagnosis and management of Waldenström macroglobulinaemia',
      url: 'https://onlinelibrary.wiley.com/doi/full/10.1111/bjh.18036',
      checkedOn: '2026-12-22',
    },
    {
      id: 'nccn-wm',
      name: 'NCCN Waldenström Macroglobulinemia/Lymphoplasmacytic Lymphoma 1.2027',
      url: 'https://www.nccn.org/professionals/physician_gls/pdf/waldenstroms.pdf',
      checkedOn: '2026-12-22',
      updatedOn: '2026-08-11',
    },
    {
      id: 'nccn-mm',
      name: 'NCCN Multiple Myeloma 1.2027',
      url: 'https://www.nccn.org/professionals/physician_gls/pdf/myeloma.pdf',
      checkedOn: '2026-12-22',
      updatedOn: '2026-09-09',
    },
    {
      id: 'bcsh-mm',
      name: 'BCSH/UKMF 2011: Guidelines for the diagnosis and management of multiple myeloma (Br J Haematol 2011;154:32)',
      url: 'https://onlinelibrary.wiley.com/doi/full/10.1111/j.1365-2141.2011.08573.x',
      checkedOn: '2026-12-22',
    },
    {
      id: 'treon-bdr',
      name: 'Treon S.P. et al. Bortezomib, dexamethasone and rituximab in Waldenström macroglobulinemia, WMCTG 05-180 (J Clin Oncol 2009;27:3830)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2727288/',
      checkedOn: '2026-12-22',
    },
    {
      id: 'gertz',
      name: 'Gertz M.A. Acute hyperviscosity: syndromes and management (Blood 2018;132:1379)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6161773/',
      checkedOn: '2026-12-22',
    },
    {
      id: 'weaver',
      name: 'Weaver A. et al. Hyperviscosity syndrome in paraprotein secreting conditions (Front Oncol 2020;10:815)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7248405/',
      checkedOn: '2026-12-22',
    },
    {
      id: 'klemencic',
      name: 'Klemencic S., Perkins J. Diagnosis and management of oncologic emergencies (West J Emerg Med 2019;20:316)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6404710/',
      checkedOn: '2026-12-22',
    },
    {
      id: 'register',
      name: 'Державний реєстр лікарських засобів України, вивантаження drlz.com.ua від 22.12.2026',
      url: 'https://data.gov.ua/dataset/fded13b8-4e2c-4c48-bf14-65d0e3106463',
      checkedOn: '2026-12-22',
      updatedOn: '2026-12-22',
    },
  ],
}

export default entry
