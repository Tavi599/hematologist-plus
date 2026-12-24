import { routes } from '../../../app/routes'
import { text, type Emergency, type Point } from '../types'

const point = (uk: string, en: string, sources: string[], grade?: string): Point => ({
  text: text(uk, en),
  sources,
  ...(grade !== undefined && { grade }),
})

/**
 * Suspected thrombotic microangiopathy in an adult. The path is built around immune thrombotic
 * thrombocytopenic purpura, because it kills within days and is treated before it is proven; the
 * other causes are the last step.
 */
const entry: Emergency = {
  id: 'thrombotic-microangiopathy',
  group: 'blood',
  title: text(
    'Тромботична мікроангіопатія та тромботична тромбоцитопенічна пурпура',
    'Thrombotic microangiopathy and thrombotic thrombocytopenic purpura',
  ),
  summary: text(
    'Анемія й низькі тромбоцити з уламками еритроцитів у мазку означають, що в дрібних судинах утворюються тромби. Найнебезпечніша причина — імунна тромботична тромбоцитопенічна пурпура: без лікування помирають до 90 % хворих. Тому кров на ADAMTS13 беруть одразу, а плазмаферез і глюкокортикоїд починають, не чекаючи результату.',
    'Anaemia and a low platelet count with red cell fragments on the film mean that clots are forming in the small vessels. The most dangerous cause is immune thrombotic thrombocytopenic purpura: untreated, up to 90% of patients die. So the ADAMTS13 sample is taken at once, and plasma exchange and a glucocorticoid are started without waiting for the result.',
  ),
  keywords: [
    'ТТП',
    'ТМА',
    'ГУС',
    'хвороба Мошковіца',
    'тромботична тромбоцитопенічна пурпура',
    'гемолітико-уремічний синдром',
    'мікроангіопатична гемолітична анемія',
    'шистоцити',
    'шизоцити',
    'фрагменти еритроцитів',
    'плазмообмін',
    'плазмаферез',
    'каплацизумаб',
    'екулізумаб',
    'равулізумаб',
    'гемоліз',
    'TTP',
    'TMA',
    'HUS',
    'aHUS',
    'HELLP',
    'ADAMTS13',
    'PLASMIC',
    'schistocytes',
    'plasma exchange',
    'caplacizumab',
    'eculizumab',
    'ravulizumab',
    'haemolysis',
    'hemolysis',
  ],
  suspect: [
    point(
      'Анемія й тромбоцитопенія з’явилися разом, а іншого пояснення їм немає. Цього досить, щоб того самого дня подивитися мазок крові й перевірити, чи є гемоліз.',
      'Anaemia and thrombocytopenia have appeared together and nothing else explains them. That is enough to look at the blood film and test for haemolysis the same day.',
      ['utd-dx', 'bsh'],
    ),
    point(
      'При імунній тромботичній тромбоцитопенічній пурпурі (ТТП) гемоглобін зазвичай нижчий за 100 г/л, а тромбоцитів менше ніж 30 × 10⁹/л. Хворий кілька днів скаржиться на слабкість, синці, нудоту, блювання, біль у животі або пронос.',
      'In immune thrombotic thrombocytopenic purpura (TTP) haemoglobin is usually below 100 g/L and platelets below 30 × 10⁹/L. For several days the patient has had weakness, bruises, nausea, vomiting, abdominal pain or diarrhoea.',
      ['utd-ttp-dx', 'utd-dx'],
    ),
    point(
      'Неврологічні ознаки можуть минати й повертатися: сплутаність, головний біль, порушення мови, слабкість у кінцівці, судоми, кома. Приблизно в третини хворих на ТТП їх немає зовсім, тож нормальний огляд діагнозу не виключає.',
      'Neurological signs can come and go: confusion, headache, trouble speaking, weakness in a limb, seizures, coma. About a third of patients with TTP have none at all, so a normal examination does not rule it out.',
      ['utd-dx'],
    ),
    point(
      'Не чекайте на класичну п’ятірку ознак: анемію, тромбоцитопенію, гарячку, неврологічні розлади й ураження нирок. Усі разом вони бувають приблизно в 5 % хворих на ТТП.',
      'Do not wait for the classic five signs: anaemia, thrombocytopenia, fever, neurological changes and kidney injury. All of them together are seen in about 5% of patients with TTP.',
      ['utd-ttp-dx'],
    ),
    point(
      'Біль у грудях, задишка, порушення ритму або підвищений тропонін: тромби в дрібних судинах серця. При ТТП це ознака високого ризику смерті.',
      'Chest pain, breathlessness, an arrhythmia or a raised troponin: clots in the small vessels of the heart. In TTP this marks a high risk of death.',
      ['bsh', 'utd-ttp-dx'],
    ),
    point(
      'Хворий, який уже переніс ТТП, має тромбоцити нижче 100 × 10⁹/л: його негайно госпіталізують. За будь-якого нового симптому загальний аналіз крові роблять того самого дня.',
      'A patient who has had TTP before now has platelets below 100 × 10⁹/L: admit at once. With any new symptom the blood count is done the same day.',
      ['utd-relapse'],
    ),
    point(
      'Креатинін швидко росте або зникає сеча. Для ТТП це нетипово. Думайте про гемолітико-уремічний синдром, ураження комплементом, ліки, дуже високий артеріальний тиск.',
      'Creatinine is rising fast or urine output has stopped. This is unusual for TTP. Think of haemolytic uraemic syndrome, complement-mediated disease, a drug or very high blood pressure.',
      ['utd-dx', 'bsh'],
    ),
    point(
      'Висока гарячка з ознобом більше схожа на сепсис, ніж на ТТП. Лікуйте його, але мазок однаково перегляньте.',
      'High fever with chills points to sepsis rather than TTP. Treat the sepsis, but still look at the film.',
      ['utd-dx'],
    ),
  ],
  criteria: [
    point(
      'Шкала PLASMIC показує, наскільки ймовірний тяжкий дефіцит ADAMTS13. Цей фермент розрізає великі молекули фактора Віллебранда, а без нього на них налипають тромбоцити. Шкалу рахують лише тоді, коли в мазку є уламки еритроцитів.',
      'The PLASMIC score shows how likely a severe ADAMTS13 deficiency is. This enzyme cuts the large von Willebrand factor molecules; without it platelets stick to them. The score is used only when the film shows red cell fragments.',
      ['utd-ttp-dx'],
    ),
    point(
      'За кожну відповідь «так» дають 1 бал. 1) Тромбоцитів менше ніж 30 × 10⁹/л. 2) Є гемоліз: ретикулоцитів понад 2,5 %, або гаптоглобін не визначається, або непрямий білірубін понад 34 мкмоль/л (2 мг/дл). 3) Немає активного раку. 4) Не було трансплантації органа чи стовбурових клітин. 5) Середній об’єм еритроцита менший за 90 фл. 6) Міжнародне нормалізоване відношення нижче 1,5. 7) Креатинін нижчий за 177 мкмоль/л (2 мг/дл).',
      'Each “yes” scores 1 point. 1) Platelets below 30 × 10⁹/L. 2) Haemolysis: reticulocytes above 2.5%, or undetectable haptoglobin, or indirect bilirubin above 34 µmol/L (2 mg/dL). 3) No active cancer. 4) No solid organ or stem cell transplant. 5) Mean red cell volume below 90 fL. 6) International normalised ratio below 1.5. 7) Creatinine below 177 µmol/L (2 mg/dL).',
      ['utd-ttp-dx'],
    ),
    point(
      'Сума 0–4 означає низьку ймовірність, 5 — проміжну, 6–7 — високу. При 5 балах і більше лікування починають одразу. При 0–4 балах тяжкий дефіцит усе ж знаходили в частини хворих, до 4 %.',
      'A total of 0–4 means a low probability, 5 intermediate, 6–7 high. With 5 points or more treatment starts at once. With 0–4 points a severe deficiency was still found in some patients, up to 4%.',
      ['utd-ttp-dx', 'utd-dx'],
    ),
    point(
      'Приклад. Жінка 38 років без раку й трансплантацій. Тромбоцити 12 × 10⁹/л (1 бал), ретикулоцити 6 % (1), раку немає (1), трансплантації не було (1), середній об’єм еритроцита 93 фл (0), міжнародне нормалізоване відношення 1,1 (1), креатинін 95 мкмоль/л (1). Разом 6 балів: імовірність висока, готуйте плазмаферез.',
      'Example. A woman of 38 with no cancer and no transplant. Platelets 12 × 10⁹/L (1 point), reticulocytes 6% (1), no cancer (1), no transplant (1), mean red cell volume 93 fL (0), international normalised ratio 1.1 (1), creatinine 95 µmol/L (1). The total is 6: the probability is high, so prepare for plasma exchange.',
      ['utd-ttp-dx'],
    ),
    point(
      'Шкала гірше виявляє тромботичну тромбоцитопенічну пурпуру (ТТП) у людей після 60 років і на самому початку рецидиву. Якщо клінічна картина переконлива, лікуйте й при нижчому балі.',
      'The score misses more thrombotic thrombocytopenic purpura (TTP) in people over 60 and in very early relapse. If the clinical picture is convincing, treat at a lower score too.',
      ['utd-dx', 'utd-ttp-dx'],
    ),
    point(
      'Активність ADAMTS13 нижча за 10 % за відповідної картини підтверджує ТТП. При 10–20 % хворого з високою підозрою лікують як ТТП. Активність 21–60 % буває при сепсисі й раку, а понад 60 % вказує на іншу причину.',
      'ADAMTS13 activity below 10% in the right setting confirms TTP. At 10–20% a patient with high suspicion is treated as TTP. Activity of 21–60% is seen in sepsis and cancer, and above 60% points to another cause.',
      ['utd-ttp-dx'],
    ),
  ],
  workup: [
    point(
      'Пробірка на активність ADAMTS13 та антитіла (інгібітор) до нього. Її беруть до переливання плазми й до плазмаферезу, бо донорська плазма містить цей фермент. Якщо момент пропущено, однаково візьміть: після першого сеансу низька активність зазвичай ще видна.',
      'A sample for ADAMTS13 activity and its antibodies (inhibitor). Take it before any plasma is given and before plasma exchange, because donor plasma contains the enzyme. If the moment was missed, take it anyway: after the first session the low activity can usually still be seen.',
      ['utd-ttp-dx', 'bsh'],
      'BSH 1A',
    ),
    point(
      'Мазок крові, який негайно дивиться гематолог або досвідчений лаборант. Шукайте шистоцити: уламки еритроцитів у формі шолома, трикутника чи півмісяця. Якщо їх немає, а підозра сильна, повторіть мазок через 12–24 години.',
      'A blood film, read at once by a haematologist or an experienced laboratory colleague. Look for schistocytes: red cell fragments shaped like a helmet, a triangle or a crescent. If there are none but suspicion is strong, repeat the film in 12–24 hours.',
      ['utd-dx'],
    ),
    point(
      'Загальний аналіз крові з ретикулоцитами, лактатдегідрогеназа (ЛДГ), загальний і прямий білірубін, гаптоглобін. На гемоліз вказують високі ЛДГ і непрямий білірубін, багато ретикулоцитів і низький гаптоглобін.',
      'Full blood count with reticulocytes, lactate dehydrogenase (LDH), total and direct bilirubin, haptoglobin. High LDH and indirect bilirubin, many reticulocytes and a low haptoglobin point to haemolysis.',
      ['utd-dx', 'bsh'],
    ),
    point(
      'Прямий антиглобуліновий тест (проба Кумбса). При тромботичній мікроангіопатії він зазвичай негативний, бо еритроцити рве механічно, а не руйнують антитіла. Позитивний тест схиляє до автоімунного гемолізу, але мікроангіопатії не виключає.',
      'Direct antiglobulin (Coombs) test. In thrombotic microangiopathy it is usually negative, because red cells are torn mechanically and not destroyed by antibodies. A positive test favours autoimmune haemolysis but does not rule microangiopathy out.',
      ['utd-dx'],
    ),
    point(
      'Протромбіновий час, активований частковий тромбопластиновий час, фібриноген і D-димер. При тромботичній тромбоцитопенічній пурпурі (ТТП) вони нормальні або майже нормальні. Подовжене згортання з низьким фібриногеном вказує на дисеміноване внутрішньосудинне згортання.',
      'Prothrombin time, activated partial thromboplastin time, fibrinogen and D-dimer. In thrombotic thrombocytopenic purpura (TTP) they are normal or nearly so. Prolonged clotting times with a low fibrinogen point to disseminated intravascular coagulation.',
      ['utd-dx'],
    ),
    point(
      'Тропонін та електрокардіограма всім, навіть без болю в грудях: серце при ТТП часто вражене безсимптомно. Якщо тропонін підвищений, повторюйте його й зробіть ехокардіографію.',
      'Troponin and an electrocardiogram for everyone, even without chest pain: in TTP the heart is often involved without symptoms. If troponin is raised, repeat it and get an echocardiogram.',
      ['bsh', 'isth-2025'],
    ),
    point(
      'Креатинін, сечовина, електроліти, печінкові проби, аналіз сечі, група крові зі скринінгом антитіл. Якщо уражені нирки, вимірюйте, скільки хворий виділяє сечі.',
      'Creatinine, urea, electrolytes, liver tests, urinalysis, blood group with antibody screen. Measure urine output if the kidneys are involved.',
      ['utd-dx', 'bcsh-2012'],
    ),
    point(
      'Вірус імунодефіциту людини, гепатити B і C, автоантитіла, тест на вагітність. Гепатит B перевіряють до переливання плазми й до ритуксимабу: ритуксимаб може знову активувати вірус.',
      'Human immunodeficiency virus, hepatitis B and C, autoantibodies, a pregnancy test. Hepatitis B is checked before plasma and before rituximab, which can reactivate the virus.',
      ['bsh', 'utd-ttp-tx'],
      'BSH 1A',
    ),
    point(
      'При сильному болю в животі з проносом, надто кривавим: посів калу на кишкову паличку, що утворює шига-токсин, і тест на сам токсин. Попередьте лабораторію, бо потрібне спеціальне середовище. При гарячці візьміть посіви крові.',
      'With severe abdominal pain and diarrhoea, above all if bloody: stool culture for Shiga toxin-producing Escherichia coli and a test for the toxin itself. Tell the laboratory, because special media are needed. With fever take blood cultures.',
      ['utd-dx', 'utd-ttp-dx'],
    ),
    point(
      'Вітамін B12. Його тяжка нестача теж може дати уламки еритроцитів, низькі тромбоцити й дуже високу ЛДГ. На неї вказують краплеподібні еритроцити в мазку й нижчий бал за шкалою PLASMIC.',
      'Vitamin B12. Severe deficiency can also produce red cell fragments, low platelets and a very high LDH. Teardrop cells on the film and a lower PLASMIC score point to it.',
      ['utd-dx'],
    ),
    point(
      'Комп’ютерна або магнітно-резонансна томографія голови, якщо є вогнищева неврологічна ознака, судоми чи кома. При ТТП вона часто нормальна. Плазмаферез через неї не відкладають.',
      'Computed tomography or magnetic resonance imaging of the head for a focal neurological sign, seizure or coma. In TTP it is often normal. Plasma exchange is not delayed for it.',
      ['utd-ttp-dx', 'bsh'],
    ),
    point(
      'Розпитайте про ліки за останні тижні й місяці, про хінін і тонік із хініном, трансплантацію, рак, вагітність, кривавий пронос, схожі епізоди в родині.',
      'Ask about drugs taken over the past weeks and months, about quinine and tonic water, transplantation, cancer, pregnancy, bloody diarrhoea and similar episodes in the family.',
      ['utd-dx', 'utd-drug'],
    ),
  ],
  algorithm: [
    {
      id: 'recognise',
      title: text(
        'Підтвердьте, що еритроцити руйнуються в дрібних судинах',
        'Confirm that red cells are being torn in the small vessels',
      ),
      timing: text('Одразу, того самого дня', 'At once, the same day'),
      actions: [
        point(
          'Попросіть негайно переглянути мазок і зробіть аналізи на гемоліз та згортання. Тромбоцитопенія, шистоцити й гемоліз за негативної проби Кумбса й нормального згортання дають підставу діяти як при тромботичній тромбоцитопенічній пурпурі (ТТП).',
          'Have the film read at once and send the haemolysis and clotting tests. Thrombocytopenia, schistocytes and haemolysis with a negative Coombs test and normal clotting are reason to act as for thrombotic thrombocytopenic purpura (TTP).',
          ['utd-dx'],
        ),
        point(
          'Одночасно подзвоніть гематологові й туди, де роблять плазмаферез. Доки хворого перевозять, минають години, а вони тут вирішальні.',
          'At the same time call the haematologist and the unit that performs plasma exchange. Transfer takes hours, and here they are decisive.',
          ['bsh'],
        ),
      ],
      branches: [
        {
          condition: text(
            'Є шистоцити й гемоліз, згортання нормальне або майже нормальне',
            'Schistocytes and haemolysis, clotting normal or nearly so',
          ),
          actions: [
            point(
              'Візьміть кров на ADAMTS13 і порахуйте шкалу PLASMIC.',
              'Take the ADAMTS13 sample and work out the PLASMIC score.',
              ['utd-dx', 'bsh'],
            ),
          ],
          next: 'sample',
        },
        {
          condition: text(
            'Згортання подовжене, фібриноген низький',
            'Clotting prolonged, fibrinogen low',
          ),
          actions: [
            point(
              'Імовірніше дисеміноване внутрішньосудинне згортання. Шукайте його причину: сепсис, гостру промієлоцитарну лейкемію, поширений рак. Лікують насамперед її.',
              'Disseminated intravascular coagulation is more likely. Look for its cause: sepsis, acute promyelocytic leukaemia, advanced cancer. That cause is what is treated first.',
              ['utd-dx'],
            ),
          ],
        },
        {
          condition: text(
            'Шистоцитів немає, але підозра лишається сильною',
            'No schistocytes, but suspicion stays strong',
          ),
          actions: [
            point(
              'Повторіть мазок через 12–24 години й тим часом перевірте інші причини низьких тромбоцитів.',
              'Repeat the film in 12–24 hours and meanwhile check for other causes of a low platelet count.',
              ['utd-dx'],
            ),
          ],
        },
      ],
    },
    {
      id: 'sample',
      title: text(
        'Візьміть кров на ADAMTS13 і оцініть імовірність',
        'Take the ADAMTS13 sample and judge the probability',
      ),
      timing: text('До першої дози плазми', 'Before the first plasma is given'),
      actions: [
        point(
          'Спершу наберіть пробірку на активність ADAMTS13 та антитіла, потім починайте плазму. Результату не чекайте.',
          'First draw the sample for ADAMTS13 activity and antibodies, then start plasma. Do not wait for the result.',
          ['bsh', 'isth-2020'],
          'BSH 1A',
        ),
        point(
          'Порахуйте шкалу PLASMIC і перевірте, чи немає явної іншої причини: ліків, трансплантації, раку, вагітності, дуже високого тиску, кривавого проносу.',
          'Work out the PLASMIC score and check for an obvious other cause: a drug, a transplant, cancer, pregnancy, very high blood pressure, bloody diarrhoea.',
          ['utd-dx'],
        ),
      ],
      branches: [
        {
          condition: text(
            '5 балів і більше, або ця хвороба вже була, або клінічна картина переконлива',
            '5 points or more, or an earlier episode, or a convincing clinical picture',
          ),
          actions: [
            point(
              'Лікуйте як імунну ТТП: плазмаферез і глюкокортикоїд одразу.',
              'Treat as immune TTP: plasma exchange and a glucocorticoid at once.',
              ['utd-ttp-tx'],
            ),
          ],
          next: 'exchange',
        },
        {
          condition: text(
            'Менше ніж 5 балів, стан стабільний, інша причина ймовірніша',
            'Fewer than 5 points, stable, another cause more likely',
          ),
          actions: [
            point(
              'Плазмаферез можна відкласти до результату ADAMTS13. Тим часом лікуйте ймовірну причину. Якщо стан критичний або гіршає, не чекайте, а негайно вирішуйте з гематологом.',
              'Plasma exchange may wait for the ADAMTS13 result. Meanwhile treat the likely cause. If the patient is critically ill or getting worse, do not wait: decide with the haematologist at once.',
              ['utd-dx'],
            ),
          ],
          next: 'other',
        },
      ],
    },
    {
      id: 'exchange',
      title: text('Почніть плазмаферез', 'Start plasma exchange'),
      timing: text(
        'Бажано протягом 4 годин від підозри, найпізніше протягом 8 годин',
        'Ideally within 4 hours of suspicion, within 8 hours at the latest',
      ),
      actions: [
        point(
          'Апарат забирає плазму хворого й замінює її донорською. Так видаляють антитіла й повертають ADAMTS13. Британська настанова радить починати з 1,5 об’єму плазми щодня й перейти на 1 об’єм, коли стан стабілізується. UpToDate радить 1 об’єм, приблизно 40 мл/кг.',
          'The machine removes the patient’s plasma and replaces it with donor plasma. This takes away the antibodies and restores ADAMTS13. The British guideline starts with 1.5 plasma volumes a day and goes down to 1 volume once the patient is stable. UpToDate advises 1 volume, about 40 mL/kg.',
          ['bsh', 'utd-ttp-tx'],
          'BSH 1A; UpToDate 1B',
        ),
        point(
          'Поставте двопросвітний катетер великого діаметра в яремну або стегнову вену, краще не в підключичну. Тромбоцити перед цим не переливають: у досвідчених руках процедура безпечна за будь-якої їх кількості.',
          'Place a large-bore double-lumen catheter in the jugular or femoral vein, preferably not the subclavian. Platelets are not given beforehand: in experienced hands the procedure is safe at any count.',
          ['isth-2025', 'utd-ttp-tx', 'bsh'],
        ),
        point(
          'Якщо плазмаферез затримується (UpToDate називає понад 6 годин), переливайте донорську плазму 10–15 мл/кг, а якщо хворий витримує об’єм, то більше. Це лише місток: з плазмаферезом через 6 місяців були живі 78 % хворих, із самою плазмою — 63 %.',
          'If plasma exchange is delayed (UpToDate says by more than 6 hours), infuse donor plasma 10–15 mL/kg, or more if the patient tolerates the volume. It is only a bridge: at 6 months 78% of patients were alive with exchange and 63% with plasma infusion alone.',
          ['utd-ttp-tx', 'bsh'],
        ),
        point(
          'Стежте за перевантаженням рідиною під час переливання плазми, надто якщо серце вже уражене.',
          'Watch for fluid overload while plasma is running, above all if the heart is already involved.',
          ['bcsh-2012'],
        ),
      ],
      branches: [
        {
          condition: text(
            'У лікарні немає плазмаферезу',
            'The hospital does not perform plasma exchange',
          ),
          actions: [
            point(
              'Переводьте хворого негайно: тут важить кожна година. Глюкокортикоїд введіть ще до дороги. Якщо затримка неминуча, почніть переливати плазму, але виїзд через неї не відкладайте. Якщо є неврологічні ознаки, обговоріть з анестезіологом інтубацію перед транспортуванням.',
              'Transfer the patient at once, as a time-critical case. Give the glucocorticoid before the journey. If delay is unavoidable, start plasma, but do not hold up departure for it. If there are neurological signs, discuss intubation before transport with the anaesthetist.',
              ['bsh', 'utd-ttp-tx'],
              'BSH 1B',
            ),
          ],
          next: 'steroid',
        },
        {
          condition: text('Плазмаферез розпочато', 'Plasma exchange has started'),
          actions: [
            point(
              'Повторюйте його щодня. Ритуксимаб і підшкірний каплацизумаб вводьте після сеансу, інакше плазмаферез вимиє їх.',
              'Repeat it daily. Give rituximab and subcutaneous caplacizumab after the session, otherwise the exchange washes them out.',
              ['utd-ttp-tx', 'bsh'],
            ),
          ],
          next: 'steroid',
        },
      ],
    },
    {
      id: 'steroid',
      title: text('Введіть глюкокортикоїд', 'Give a glucocorticoid'),
      timing: text(
        'Одразу, разом із початком плазмаферезу',
        'At once, together with the start of plasma exchange',
      ),
      actions: [
        point(
          'Він гальмує утворення антитіл до ADAMTS13. Якщо плазмаферез затримується, глюкокортикоїд вводять, не чекаючи на нього.',
          'It slows down the antibodies against ADAMTS13. If plasma exchange is delayed, the glucocorticoid is given without waiting for it.',
          ['utd-ttp-tx', 'isth-2020'],
        ),
        point(
          'Захищайте шлунок інгібітором протонної помпи всередину, доки хворий отримує глюкокортикоїд.',
          'Protect the stomach with an oral proton pump inhibitor while the patient is on the glucocorticoid.',
          ['bcsh-2012'],
        ),
      ],
      branches: [
        {
          condition: text(
            'Неврологічні ознаки, підвищений тропонін або критичний стан',
            'Neurological signs, a raised troponin or critical illness',
          ),
          actions: [
            point(
              'Метилпреднізолон 1000 мг у вену раз на добу 3 дні, далі преднізолон 1 мг/кг на добу. Повідомте відділення інтенсивної терапії.',
              'Methylprednisolone 1000 mg intravenously once a day for 3 days, then prednisolone 1 mg/kg a day. Tell intensive care.',
              ['utd-ttp-tx', 'bsh'],
              'BSH 1B; UpToDate 2C',
            ),
          ],
          next: 'result',
        },
        {
          condition: text(
            'Немає ознак ураження мозку й серця',
            'No sign of brain or heart involvement',
          ),
          actions: [
            point(
              'Преднізолон 1 мг/кг на добу всередину. Якщо тромбоцити не ростуть 3–4 дні, перейдіть на метилпреднізолон 1000 мг у вену раз на добу.',
              'Prednisolone 1 mg/kg a day by mouth. If platelets do not rise in 3–4 days, change to methylprednisolone 1000 mg intravenously once a day.',
              ['utd-ttp-tx'],
              'UpToDate 2C',
            ),
          ],
          next: 'result',
        },
      ],
    },
    {
      id: 'result',
      title: text(
        'Додайте ритуксимаб і каплацизумаб за результатом ADAMTS13',
        'Add rituximab and caplacizumab according to the ADAMTS13 result',
      ),
      timing: text(
        'Щойно є результат, найкраще протягом 72 годин',
        'As soon as the result is back, ideally within 72 hours',
      ),
      actions: [
        point(
          'Каплацизумаб не дає тромбоцитам прилипати до фактора Віллебранда. Їх кількість зазвичай покращується за 3–4 дні, але причини хвороби він не лікує. Причину, тобто антитіла, прибирають глюкокортикоїд і ритуксимаб.',
          'Caplacizumab stops platelets sticking to von Willebrand factor. The count usually improves within 3–4 days, but the drug does not treat the cause. The cause, the antibodies, is dealt with by the glucocorticoid and rituximab.',
          ['utd-ttp-tx', 'utd-relapse'],
        ),
        point(
          'Якщо ймовірність ТТП висока, а результат буде протягом 72 годин, каплацизумаб можна почати й до нього (рекомендація умовна). Якщо ADAMTS13 визначити ніде, Міжнародне товариство з тромбозу та гемостазу радить каплацизумаб не застосовувати.',
          'If the probability of TTP is high and the result is due within 72 hours, caplacizumab may be started before it (a conditional recommendation). Where ADAMTS13 cannot be measured, the International Society on Thrombosis and Haemostasis advises against using caplacizumab.',
          ['isth-2020'],
          'ISTH 2020',
        ),
      ],
      branches: [
        {
          condition: text('Активність ADAMTS13 нижча за 10 %', 'ADAMTS13 activity below 10%'),
          actions: [
            point(
              'ТТП підтверджено. Введіть ритуксимаб одразу після сеансу плазмаферезу, щоб наступний сеанс якнайменше його вимив. Британська настанова радить зробити це в перші 3 дні від госпіталізації.',
              'TTP is confirmed. Give rituximab straight after a plasma exchange session so that the next one washes out as little of it as possible. The British guideline wants this within 3 days of admission.',
              ['utd-ttp-tx', 'bsh'],
              'BSH 1B; UpToDate 2C',
            ),
            point(
              'Додайте каплацизумаб, якщо він є. Найбільше підстав для нього при неврологічних ознаках, високому тропоніні або критичному стані.',
              'Add caplacizumab if it is available. The case for it is strongest with neurological signs, a high troponin or critical illness.',
              ['utd-ttp-tx', 'bsh', 'isth-2025'],
              'BSH 1A; UpToDate 2B',
            ),
          ],
          next: 'follow',
        },
        {
          condition: text('Активність ADAMTS13 10–20 %', 'ADAMTS13 activity 10–20%'),
          actions: [
            point(
              'Якщо картина схожа на ТТП, продовжуйте її лікувати й паралельно шукайте іншу причину. Рішення про каплацизумаб ухвалює гематолог.',
              'If the picture fits TTP, go on treating it and look for another cause in parallel. The haematologist decides on caplacizumab.',
              ['utd-ttp-dx', 'isth-2020'],
            ),
          ],
          next: 'follow',
        },
        {
          condition: text('Активність ADAMTS13 вища за 20 %', 'ADAMTS13 activity above 20%'),
          actions: [
            point(
              'ТТП малоймовірна. Припиніть каплацизумаб, якщо його почали, і шукайте іншу мікроангіопатію, насамперед ураження комплементом і гемолітико-уремічний синдром.',
              'TTP is unlikely. Stop caplacizumab if it was started and look for another microangiopathy, above all complement-mediated disease and haemolytic uraemic syndrome.',
              ['isth-2020', 'bsh'],
            ),
          ],
          next: 'other',
        },
      ],
    },
    {
      id: 'follow',
      title: text(
        'Оцінюйте відповідь щодня й вчасно зупиніть плазмаферез',
        'Judge the response daily and stop plasma exchange in time',
      ),
      timing: text(
        'Щодня, доки триває плазмаферез, далі за планом гематолога',
        'Daily while plasma exchange goes on, then on the haematologist’s plan',
      ),
      actions: [
        point(
          'Неврологічні симптоми слабшають, а лактатдегідрогеназа (ЛДГ) знижується зазвичай уже приблизно за добу. Тромбоцити починають рости через 2–3 дні. З каплацизумабом тромбоцити ростуть швидше, а хвороба може бути ще активною, тому дивіться й на ADAMTS13.',
          'Neurological symptoms and lactate dehydrogenase (LDH) usually improve within about a day, and platelets start to rise after 2–3 days. With caplacizumab platelets rise faster while the disease may still be active, so follow ADAMTS13 as well.',
          ['utd-ttp-tx', 'utd-relapse'],
        ),
        point(
          'Клінічна відповідь — це тромбоцити 150 × 10⁹/л і більше, ЛДГ менше ніж 1,5 верхньої межі норми й жодного нового ураження органів.',
          'A clinical response means platelets of 150 × 10⁹/L or more, LDH below 1.5 times the upper limit of normal and no new organ injury.',
          ['utd-relapse'],
        ),
      ],
      branches: [
        {
          condition: text(
            'Тромбоцити 150 × 10⁹/л і більше щонайменше 2 дні',
            'Platelets 150 × 10⁹/L or more for at least 2 days',
          ),
          actions: [
            point(
              'Припиніть плазмаферез одразу, без поступового зменшення. Зазвичай до цього потрібно 7–10 сеансів. Катетер залиште ще на кілька днів: загострення найчастіше буває в перший тиждень.',
              'Stop plasma exchange at once, without tapering. It usually takes 7–10 sessions to get here. Keep the catheter for a few more days: an exacerbation is most common in the first week.',
              ['utd-ttp-tx'],
            ),
            point(
              'Каплацизумаб вводьте далі під шкіру щодня ще 30 днів, а глюкокортикоїд зменшуйте за 2–3 тижні, коли ADAMTS13 перевищить 20–30 %.',
              'Go on with caplacizumab under the skin daily for another 30 days, and taper the glucocorticoid over 2–3 weeks once ADAMTS13 is above 20–30%.',
              ['cablivi', 'utd-ttp-tx'],
            ),
          ],
        },
        {
          condition: text(
            'Тромбоцити знову нижчі за 150 × 10⁹/л протягом 30 днів після плазмаферезу або каплацизумабу',
            'Platelets fall below 150 × 10⁹/L again within 30 days of stopping plasma exchange or caplacizumab',
          ),
          actions: [
            point(
              'Це загострення. Поверніться до щоденного плазмаферезу й викличте гематолога. Якщо таке сталося пізніше, після ремісії, і ADAMTS13 нижчий за 10 %, це рецидив: його лікують з першого кроку так само терміново.',
              'This is an exacerbation. Go back to daily plasma exchange and call the haematologist. If it happens later, after remission, with ADAMTS13 below 10%, it is a relapse and is treated from the first step with the same urgency.',
              ['utd-relapse'],
            ),
          ],
          next: 'refractory',
        },
        {
          condition: text(
            'Тромбоцити не ростуть або з’являється нове ураження органів',
            'Platelets do not rise, or new organ injury appears',
          ),
          actions: [
            point(
              'Перегляньте діагноз і посильте лікування разом із гематологом.',
              'Review the diagnosis and step up treatment together with the haematologist.',
              ['utd-relapse', 'bsh'],
            ),
          ],
          next: 'refractory',
        },
      ],
    },
    {
      id: 'refractory',
      title: text(
        'Якщо відповіді немає, перевірте діагноз і посильте лікування',
        'If there is no response, recheck the diagnosis and step up treatment',
      ),
      timing: text(
        'Коли за кілька днів лікування не допомагає або стан гіршає',
        'When several days of treatment bring no response or the patient gets worse',
      ),
      actions: [
        point(
          'Спершу шукайте інше пояснення низьким тромбоцитам: інфекцію катетера, ліки (ванкоміцин, піперацилін), іншу мікроангіопатію.',
          'First look for another explanation of the low platelets: a catheter infection, a drug (vancomycin, piperacillin), another microangiopathy.',
          ['utd-relapse'],
        ),
        point(
          'Продовжуйте або відновіть щоденний плазмаферез. Додайте каплацизумаб і ритуксимаб, якщо хворий їх ще не отримує, і метилпреднізолон 1000 мг у вену раз на добу 3 дні.',
          'Continue or restart daily plasma exchange. Add caplacizumab and rituximab if the patient is not on them yet, and methylprednisolone 1000 mg intravenously once a day for 3 days.',
          ['utd-relapse'],
        ),
        point(
          'Якщо хвороба загрожує життю, британська настанова допускає частіші сеанси або більший об’єм, наприклад двічі на добу. UpToDate інтенсивніший плазмаферез не радить.',
          'In life-threatening disease the British guideline allows more frequent sessions or a larger volume, for example twice a day. UpToDate advises against intensifying plasma exchange.',
          ['bsh', 'utd-relapse'],
          'BSH 1B; UpToDate 2C',
        ),
        point(
          'Далі гематолог обирає серед циклофосфаміду, бортезомібу, циклоспорину, мофетилу мікофенолату, даратумумабу, вінкристину й видалення селезінки. Доказів для кожного з них мало.',
          'After that the haematologist chooses among cyclophosphamide, bortezomib, ciclosporin, mycophenolate mofetil, daratumumab, vincristine and removal of the spleen. The evidence for each is thin.',
          ['utd-relapse', 'isth-2025'],
        ),
      ],
    },
    {
      id: 'other',
      title: text(
        'Лікуйте іншу мікроангіопатію за її причиною',
        'Treat another microangiopathy by its cause',
      ),
      timing: text(
        'Коли тромботична тромбоцитопенічна пурпура малоймовірна або інша причина очевидна',
        'When thrombotic thrombocytopenic purpura is unlikely or another cause is obvious',
      ),
      actions: [
        point(
          'Підтримувальне лікування однакове: еритроцити при тяжкій анемії або її симптомах, контроль тиску, діаліз за звичайними показаннями. Змінюється те, що усуває причину.',
          'Supportive care is the same: red cells for severe or symptomatic anaemia, blood pressure control, dialysis for the usual indications. What changes is the treatment of the cause.',
          ['utd-dx', 'utd-hus'],
        ),
      ],
      branches: [
        {
          condition: text(
            'Гостре тяжке ураження нирок, ADAMTS13 вище 10 %, шига-токсину немає',
            'Severe acute kidney injury, ADAMTS13 above 10%, no Shiga toxin',
          ),
          actions: [
            point(
              'Імовірна мікроангіопатія, яку спричинив комплемент (атиповий гемолітико-уремічний синдром). Екулізумаб або равулізумаб вводять якнайшвидше, бажано за 24–48 годин, щоб урятувати нирки. Якщо їх немає, роблять плазмаферез.',
              'Complement-mediated microangiopathy (atypical haemolytic uraemic syndrome) is likely. Eculizumab or ravulizumab is given as soon as possible, preferably within 24–48 hours, to save the kidneys. If neither is available, plasma exchange is done.',
              ['utd-dx', 'utd-hus', 'bsh'],
              'BSH 1A; UpToDate 1B',
            ),
            point(
              'Нормальні C3 і C4 цього діагнозу не виключають. Візьміть кров на антитіла до фактора H і гени комплементу, але лікування через них не відкладайте.',
              'Normal C3 and C4 do not rule this out. Take blood for factor H antibodies and complement genes, but do not delay treatment for them.',
              ['utd-hus'],
            ),
            point(
              'Щепіть від менінгокока (вакцини проти ACWY і проти B). Якщо чекати не можна, щепіть одразу й давайте антибіотик для профілактики. За інструкцією його дають, доки не мине 2 тижні після щеплення, а британська настанова — весь час лікування.',
              'Vaccinate against meningococcus (ACWY and B vaccines). If treatment cannot wait, vaccinate at once and give a prophylactic antibiotic. The label wants it until 2 weeks after vaccination, the British guideline for the whole of treatment.',
              ['ultomiris', 'soliris', 'bsh'],
            ),
          ],
        },
        {
          condition: text(
            'Кривавий пронос або шига-токсин у калі',
            'Bloody diarrhoea or Shiga toxin in the stool',
          ),
          actions: [
            point(
              'Гемолітико-уремічний синдром, спричинений кишковою паличкою. Лікування підтримувальне: рідина без перевантаження, діаліз за потреби. Плазмаферез не роблять.',
              'Haemolytic uraemic syndrome caused by Escherichia coli. Treatment is supportive: fluids without overload, dialysis if needed. Plasma exchange is not done.',
              ['utd-hus'],
            ),
            point(
              'Не давайте антибіотиків від самої кишкової інфекції, засобів, що зупиняють пронос, аспірину й нестероїдних протизапальних. Про випадок повідомте епідеміологічну службу.',
              'Do not give antibiotics for the bowel infection itself, antidiarrhoeal drugs, aspirin or non-steroidal anti-inflammatory drugs. Report the case to the public health service.',
              ['utd-hus'],
            ),
          ],
        },
        {
          condition: text(
            'Хворий отримує підозрілі ліки: хінін, гемцитабін, мітоміцин, карфілзоміб, такролімус, циклоспорин',
            'The patient is on a suspect drug: quinine, gemcitabine, mitomycin, carfilzomib, tacrolimus, ciclosporin',
          ),
          actions: [
            point(
              'Припиніть препарат: це головне лікування. Тромбоцити починають відновлюватися за кілька днів, а нирки повільніше й не завжди повністю. Якщо причина певна, плазмаферез не потрібен.',
              'Stop the drug: this is the main treatment. Platelets start to recover within several days, the kidneys more slowly and not always completely. If the cause is certain, plasma exchange is not needed.',
              ['utd-drug'],
            ),
            point(
              'Хінін та інші ліки, на які відповідає імунна система, діють раптово: за години з’являються озноб, біль у животі, зникає сеча. Їх забороняють довічно. Хіміопрепарати й інгібітори кальциневрину шкодять залежно від дози, за тижні чи місяці, часом уже після скасування.',
              'Quinine and other drugs that act through the immune system strike suddenly: chills, abdominal pain and loss of urine output come within hours. They are banned for life. Chemotherapy drugs and calcineurin inhibitors do harm according to dose, over weeks or months, sometimes after they have been stopped.',
              ['utd-drug'],
            ),
            point(
              'Якщо мікроангіопатія після скасування тяжка й не минає, обговоріть екулізумаб.',
              'If the microangiopathy is severe and persists after the drug is stopped, discuss eculizumab.',
              ['utd-drug'],
            ),
          ],
        },
        {
          condition: text(
            'Після трансплантації стовбурових клітин',
            'After stem cell transplantation',
          ),
          actions: [
            point(
              'Насторожують висока ЛДГ, тиск, для якого мало двох препаратів, білок у сечі й раптом більша потреба в переливаннях. Діагноз ставлять за біопсією або коли двічі поспіль протягом 14 днів є щонайменше 4 із 7 ознак: анемія, тромбоцитопенія, висока ЛДГ, шистоцити, високий артеріальний тиск, високий sC5b-9 (показник активації комплементу), білок у сечі.',
              'Clues are a high LDH, blood pressure that two drugs do not control, protein in the urine and a sudden rise in transfusion needs. The diagnosis rests on biopsy, or on at least 4 of 7 features at two consecutive time points within 14 days: anaemia, thrombocytopenia, high LDH, schistocytes, hypertension, high sC5b-9 (a marker of complement activation), protein in the urine.',
              ['utd-hct', 'tma-hct'],
            ),
            point(
              'Британська настанова плазмаферезу тут не радить. Лікуйте тиск, інфекцію та реакцію «трансплантат проти хазяїна». Не скасовуйте інгібітор кальциневрину самостійно: спершу визначте його рівень і порадьтеся з трансплантологом, бо реакція може загостритися. При ураженні кількох органів розглядають екулізумаб.',
              'The British guideline advises against plasma exchange here. Treat blood pressure, infection and graft-versus-host disease. Do not stop the calcineurin inhibitor on your own: check its level and talk to the transplant physician first, because graft-versus-host disease may flare. Eculizumab is considered when several organs are involved.',
              ['utd-hct', 'bsh'],
              'BSH 1C',
            ),
          ],
        },
        {
          condition: text(
            'Поширений рак, біль у спині, задишка',
            'Advanced cancer, back pain, breathlessness',
          ),
          actions: [
            point(
              'Уламки еритроцитів може давати метастатичний рак, зокрема ще не виявлений. Шукайте його, у тому числі в кістковому мозку. Плазмаферез не допомагає, лікують пухлину.',
              'Metastatic cancer, even one not yet found, can produce red cell fragments. Look for it, including in the bone marrow. Plasma exchange does not help; the tumour is what is treated.',
              ['utd-dx', 'bsh'],
              'BSH 1C',
            ),
          ],
        },
        {
          condition: text(
            'Вагітність або перші дні після пологів',
            'Pregnancy or the first days after delivery',
          ),
          actions: [
            point(
              'Викличте акушера одразу. При синдромі HELLP (гемоліз, високі печінкові ферменти, низькі тромбоцити) лікування — це пологи. АЛТ або АСТ щонайменше вдвічі вищі за верхню межу норми, тромбоцити нижчі за 100 × 10⁹/л, але рідко нижчі за 30 × 10⁹/л.',
              'Call the obstetrician at once. In HELLP syndrome (haemolysis, elevated liver enzymes, low platelets) the treatment is delivery. ALT or AST is at least twice the upper limit, and platelets are below 100 × 10⁹/L but seldom below 30 × 10⁹/L.',
              ['utd-hellp', 'utd-dx'],
            ),
            point(
              'Якщо через 3 дні після пологів не краще, думайте про ТТП або ураження комплементом: пологи їх не лікують. При ТТП плазмаферез і глюкокортикоїд потрібні вагітній так само терміново, а каплацизумабу уникають. Тяжкий дефіцит ADAMTS13 без антитіл може бути вродженим, тоді вводять плазму.',
              'If there is no improvement 3 days after delivery, think of TTP or complement-mediated disease: delivery does not cure them. In TTP a pregnant woman needs plasma exchange and a glucocorticoid just as urgently, while caplacizumab is avoided. A severe ADAMTS13 deficiency without antibodies may be congenital, and then plasma is infused.',
              ['utd-preg', 'utd-ttp-tx', 'bsh', 'cablivi'],
            ),
          ],
        },
        {
          condition: text(
            'Вітамін B12 низький, у мазку краплеподібні еритроцити',
            'Low vitamin B12, teardrop cells on the film',
          ),
          actions: [
            point(
              'Це нестача вітаміну B12, яка лише схожа на мікроангіопатію. Лікують вітаміном B12, плазмаферез не потрібен.',
              'This is vitamin B12 deficiency that only looks like microangiopathy. It is treated with vitamin B12; plasma exchange is not needed.',
              ['utd-dx'],
            ),
          ],
        },
        {
          condition: text('Дуже високий артеріальний тиск', 'Very high blood pressure'),
          actions: [
            point(
              'Тиск на кшталт 220/100 мм рт. ст. і вище сам рве еритроцити й шкодить ниркам. Головне лікування — знизити його. При ТТП такий тиск буває рідко.',
              'Pressure of the order of 220/100 mmHg and above tears red cells and damages the kidneys by itself. The main treatment is to bring it down. In TTP such pressure is rare.',
              ['utd-dx', 'utd-ttp-dx'],
            ),
          ],
        },
      ],
    },
  ],
  drugs: [
    {
      name: text('Донорська плазма для плазмаферезу', 'Donor plasma for plasma exchange'),
      dose: text(
        '1–1,5 об’єму плазми хворого за сеанс, тобто 40–60 мл/кг, щодня. Для хворого масою 70 кг це 2,8–4,2 л.',
        '1–1.5 of the patient’s plasma volumes per session, that is 40–60 mL/kg, daily. For a 70 kg patient this is 2.8–4.2 L.',
      ),
      note: text(
        'Підходить будь-яка плазма, придатна для переливання. З плазмою, збідненою на кріопреципітат, стежать за фібриногеном. При алергії на плазму UpToDate дає перед сеансом дифенгідрамін 50 мг і гідрокортизон 100 мг у вену.',
        'Any plasma product suitable for transfusion will do. With cryoprecipitate-poor plasma fibrinogen is monitored. For allergy to plasma UpToDate gives diphenhydramine 50 mg and hydrocortisone 100 mg intravenously before the session.',
      ),
      sources: ['isth-2025', 'utd-ttp-tx'],
    },
    {
      name: text(
        'Донорська плазма як місток до плазмаферезу',
        'Donor plasma as a bridge to plasma exchange',
      ),
      dose: text(
        '10–15 мл/кг у вену, більше, якщо хворий витримує об’єм.',
        '10–15 mL/kg intravenously, more if the patient tolerates the volume.',
      ),
      note: text(
        'Лише тоді, коли плазмаферез затримується. Переведення хворого через неї не відкладають.',
        'Only when plasma exchange is delayed. It must not hold up the transfer.',
      ),
      sources: ['utd-ttp-tx', 'bsh'],
    },
    {
      name: text('Метилпреднізолон', 'Methylprednisolone'),
      dose: text(
        '1000 мг у вену раз на добу 3 дні при ураженні мозку або серця чи коли відповіді немає. Інший варіант — 125 мг у вену 2–4 рази на добу.',
        '1000 mg intravenously once a day for 3 days when the brain or heart is involved or there is no response. The alternative is 125 mg intravenously 2–4 times a day.',
      ),
      sources: ['utd-ttp-tx', 'bsh', 'isth-2025'],
      drugId: 'methylprednisolone',
    },
    {
      name: text('Преднізолон', 'Prednisolone'),
      dose: text('1 мг/кг всередину раз на добу.', '1 mg/kg by mouth once a day.'),
      note: text(
        'Зменшувати починають, коли ADAMTS13 перевищить 20–30 %, і скасовують за 2–3 тижні. UpToDate називає преднізон, британська настанова преднізолон, доза та сама.',
        'Tapering starts once ADAMTS13 is above 20–30% and takes 2–3 weeks. UpToDate names prednisone and the British guideline prednisolone, at the same dose.',
      ),
      sources: ['utd-ttp-tx', 'bsh'],
      drugId: 'prednisolone',
    },
    {
      name: text('Ритуксимаб', 'Rituximab'),
      dose: text(
        '375 мг/м² у вену раз на тиждень, 4 введення.',
        '375 mg/m² intravenously once a week, 4 infusions.',
      ),
      note: text(
        'Вводять одразу після плазмаферезу. Британська настанова під час щоденних сеансів скорочує проміжок до 3–4 днів. Перед першою дозою перевірте гепатит B. У калькуляторі схеми ритуксимабу для тромботичної тромбоцитопенічної пурпури немає.',
        'It is given straight after plasma exchange. During daily sessions the British guideline shortens the interval to 3–4 days. Check hepatitis B before the first dose. The calculator has no rituximab course for thrombotic thrombocytopenic purpura.',
      ),
      sources: ['utd-ttp-tx', 'bsh'],
      drugId: 'rituximab',
    },
    {
      name: text('Каплацизумаб', 'Caplacizumab'),
      dose: text(
        'Перший день: 10 мг у вену щонайменше за 15 хвилин до плазмаферезу, після сеансу 10 мг під шкіру живота. Далі 10 мг під шкіру щодня після кожного сеансу й ще 30 днів після останнього.',
        'First day: 10 mg intravenously at least 15 minutes before plasma exchange, then 10 mg under the skin of the abdomen after the session. After that 10 mg under the skin daily after each session and for 30 days after the last one.',
      ),
      note: text(
        'Європейська інструкція дозволяє його дорослим разом із плазмаферезом та імуносупресією. Дозу при хворобах нирок не змінюють; при тяжкій хворобі печінки зважують ризик кровотечі. Найчастіше кровоточать ніс і ясна. При значній кровотечі його припиняють і за потреби вводять концентрат фактора Віллебранда. Антиагреганти й антикоагулянти в лікувальній дозі підвищують ризик кровотечі. За 7 днів до планової операції припиняють. Вагітним уникають.',
        'The European label allows it for adults together with plasma exchange and immunosuppression. No dose change in kidney disease; in severe liver disease weigh the bleeding risk. Nosebleeds and bleeding gums are the most common. For significant bleeding it is stopped and von Willebrand factor concentrate is given if needed. Antiplatelet drugs and full-dose anticoagulants raise the bleeding risk. Stop it 7 days before planned surgery. Avoid in pregnancy.',
      ),
      sources: ['cablivi', 'utd-ttp-tx'],
    },
    {
      name: text('Фолієва кислота', 'Folic acid'),
      dose: text('5 мг всередину раз на добу.', '5 mg by mouth once a day.'),
      note: text(
        'Потрібна, доки триває активний гемоліз, бо кістковий мозок швидко утворює нові еритроцити. Дозу дає британська настанова 2012 року; у версії 2023 року фолієвої кислоти вже немає.',
        'It is needed while haemolysis is active, because the marrow is making new red cells fast. The dose comes from the 2012 British guideline; the 2023 version no longer mentions folic acid.',
      ),
      sources: ['bcsh-2012'],
      drugId: 'folic-acid',
    },
    {
      name: text(
        'Низькомолекулярний гепарин для профілактики тромбозу',
        'Low-molecular-weight heparin to prevent thrombosis',
      ),
      dose: null,
      note: text(
        'Починають, коли тромбоцитів стане понад 50 × 10⁹/л і немає кровотечі, навіть якщо хворий отримує каплацизумаб. Дози прочитані настанови не називають: візьміть профілактичну з інструкції до препарату з огляду на масу тіла й функцію нирок.',
        'It starts once platelets are above 50 × 10⁹/L and there is no bleeding, even if the patient is on caplacizumab. The guidelines read give no dose: use the prophylactic one from the product label, allowing for body weight and kidney function.',
      ),
      sources: ['bsh', 'isth-2025'],
      drugId: 'enoxaparin',
    },
    {
      name: text(
        'Екулізумаб при ураженні комплементом',
        'Eculizumab for complement-mediated disease',
      ),
      dose: text(
        '900 мг у вену раз на тиждень 4 тижні, на п’ятому тижні 1200 мг, далі 1200 мг кожні 2 тижні. Введення триває 25–45 хвилин.',
        '900 mg intravenously once a week for 4 weeks, 1200 mg in week 5, then 1200 mg every 2 weeks. Each infusion takes 25–45 minutes.',
      ),
      note: text(
        'Не для тромботичної тромбоцитопенічної пурпури. Плазмаферез вимиває препарат, тому після сеансу потрібна додаткова доза: 600 мг протягом години після нього. Щеплення від менінгокока обов’язкове, а доки після нього не мине 2 тижні, дають антибіотик.',
        'Not for thrombotic thrombocytopenic purpura. Plasma exchange washes the drug out, so an extra dose is needed after a session: 600 mg within an hour of it. Meningococcal vaccination is mandatory, and an antibiotic is given until 2 weeks have passed since it.',
      ),
      sources: ['utd-hus', 'soliris'],
    },
    {
      name: text(
        'Равулізумаб при ураженні комплементом',
        'Ravulizumab for complement-mediated disease',
      ),
      dose: text(
        'Перша доза у вену за масою тіла: 40–59 кг — 2400 мг, 60–99 кг — 2700 мг, від 100 кг — 3000 мг. Через 2 тижні й далі кожні 8 тижнів: 3000, 3300 або 3600 мг відповідно.',
        'First intravenous dose by body weight: 40–59 kg, 2400 mg; 60–99 kg, 2700 mg; 100 kg and over, 3000 mg. Two weeks later and then every 8 weeks: 3000, 3300 or 3600 mg respectively.',
      ),
      note: text(
        'Не для тромботичної тромбоцитопенічної пурпури. Щеплення від менінгокока роблять щонайменше за 2 тижні до першої дози. Якщо чекати не можна, антибіотик дають, доки не мине 2 тижні після щеплення. Для вагітних даних немає.',
        'Not for thrombotic thrombocytopenic purpura. Meningococcal vaccination is done at least 2 weeks before the first dose. If treatment cannot wait, an antibiotic is given until 2 weeks after vaccination. There are no data in pregnancy.',
      ),
      sources: ['ultomiris', 'utd-hus'],
      drugId: 'ravulizumab',
    },
    {
      name: text(
        'Циклофосфамід, якщо відповіді немає',
        'Cyclophosphamide, if there is no response',
      ),
      dose: text(
        '500 мг у вену за 2 години, одноразово.',
        '500 mg intravenously over 2 hours, single dose.',
      ),
      note: text(
        'Лише за рішенням гематолога, коли плазмаферез, глюкокортикоїд, ритуксимаб і каплацизумаб не допомогли.',
        'Only on the haematologist’s decision, when plasma exchange, a glucocorticoid, rituximab and caplacizumab have failed.',
      ),
      sources: ['isth-2025'],
      drugId: 'cyclophosphamide',
    },
    {
      name: text('Циклоспорин, якщо відповіді немає', 'Ciclosporin, if there is no response'),
      dose: text(
        '300 мг на добу всередину або 2–3 мг/кг на добу у вену за два введення.',
        '300 mg a day by mouth, or 2–3 mg/kg a day intravenously in two doses.',
      ),
      note: text(
        'Лише за рішенням гематолога. Циклоспорин і сам може спричинити мікроангіопатію.',
        'Only on the haematologist’s decision. Ciclosporin can cause microangiopathy itself.',
      ),
      sources: ['isth-2025', 'utd-drug'],
      drugId: 'ciclosporin',
    },
    {
      name: text('Вінкристин, якщо відповіді немає', 'Vincristine, if there is no response'),
      dose: text('2 мг у вену одноразово.', '2 mg intravenously, single dose.'),
      note: text(
        'Лише за рішенням гематолога. Вводять тільки у вену й повільно. Повторні дози шкодять нервам і кістковому мозку, тому зазвичай обмежуються однією.',
        'Only on the haematologist’s decision. Give it intravenously only, and slowly. Repeat doses harm the nerves and the marrow, so one is usually the limit.',
      ),
      sources: ['isth-2025'],
      drugId: 'vincristine',
    },
  ],
  escalate: [
    point(
      'Гематолога й відділення плазмаферезу викликайте вже за підозри, не чекаючи ADAMTS13.',
      'Call the haematologist and the plasma exchange unit on suspicion, without waiting for ADAMTS13.',
      ['bsh'],
    ),
    point(
      'Інтенсивна терапія потрібна при сплутаності, судомах, вогнищевому дефіциті, комі, підвищеному тропоніні чи порушенні ритму. Хворого на тромботичну тромбоцитопенічну пурпуру лікують там, де таку допомогу можуть надати одразу.',
      'Intensive care is needed for confusion, seizures, a focal deficit, coma, a raised troponin or an arrhythmia. A patient with thrombotic thrombocytopenic purpura is treated where such care is available at once.',
      ['isth-2025', 'bsh'],
    ),
    point(
      'Нефролога викликайте, коли росте креатинін або мало сечі: можливі ураження комплементом і потреба в діалізі.',
      'Call the nephrologist when creatinine rises or urine output falls: complement-mediated disease and the need for dialysis are possible.',
      ['utd-hus'],
    ),
    point(
      'Акушера кличте до кожної вагітної й до жінки в перший тиждень після пологів.',
      'Call the obstetrician for every pregnant woman and for a woman in the first week after delivery.',
      ['utd-hellp'],
    ),
  ],
  avoid: [
    point(
      'Не переливайте тромбоцити лише через низьке число: при тромботичній тромбоцитопенічній пурпурі (ТТП) вони можуть живити нові тромби. Небезпечна кровотеча або процедура з високим ризиком кровотечі — інша річ, тоді тромбоцити переливають, і перед процедурою це роблять безпосередньо перед нею.',
      'Do not transfuse platelets for a low number alone: in thrombotic thrombocytopenic purpura (TTP) they may feed new clots. Dangerous bleeding or a procedure with a high bleeding risk is different: then platelets are given, and for a procedure immediately before it.',
      ['utd-ttp-tx', 'bsh', 'isth-2025'],
      'BSH 1B',
    ),
    point(
      'Не відкладайте плазмаферез заради результату ADAMTS13, томографії чи консультацій.',
      'Do not delay plasma exchange for the ADAMTS13 result, a scan or consultations.',
      ['bsh', 'isth-2020'],
    ),
    point(
      'Не замінюйте плазмаферез переливанням плазми, якщо його можна зробити.',
      'Do not replace plasma exchange with plasma infusion when exchange is possible.',
      ['utd-ttp-tx', 'bsh'],
    ),
    point(
      'Не вважайте це імунною тромбоцитопенією, доки не подивилися мазок. Приблизно кожному п’ятому хворому на ТТП спершу помилково ставили саме її.',
      'Do not call it immune thrombocytopenia before seeing the film. About one in five patients with TTP was first misdiagnosed with it.',
      ['utd-dx'],
    ),
    point(
      'Не давайте аспірину разом із каплацизумабом і не призначайте антиагрегантів, коли тромбоцитів менше ніж 50 × 10⁹/л: зростає ризик кровотечі.',
      'Do not give aspirin together with caplacizumab, and no antiplatelet drugs with platelets below 50 × 10⁹/L: the bleeding risk rises.',
      ['bsh', 'isth-2025'],
    ),
    point(
      'Не заспокоюйтеся, що тромбоцити нормальні на каплацизумабі: антитіла ще можуть бути. Не скасовуйте його, доки ADAMTS13 нижчий за 20 %, без гематолога.',
      'Do not be reassured by normal platelets on caplacizumab: the antibodies may still be there. Do not stop it while ADAMTS13 is below 20% without the haematologist.',
      ['utd-relapse', 'bsh'],
    ),
  ],
  monitoring: [
    point(
      'Щодня: загальний аналіз крові, лактатдегідрогеназа, білірубін, креатинін, неврологічний огляд. Якщо тропонін був високий, повторюйте його та електрокардіограму.',
      'Daily: full blood count, lactate dehydrogenase, bilirubin, creatinine, neurological examination. If troponin was high, repeat it and the electrocardiogram.',
      ['utd-dx', 'isth-2025'],
    ),
    point(
      'Еритроцити переливайте при гемоглобіні нижче 70 г/л, а при ураженні серця чи тяжких симптомах і за вищого рівня.',
      'Transfuse red cells below a haemoglobin of 70 g/L, and at a higher level when the heart is involved or symptoms are severe.',
      ['utd-hus', 'bcsh-2012'],
    ),
    point(
      'Під час плазмаферезу стежте за алергією на плазму й за катетером. Серйозні ускладнення бувають приблизно в чверті хворих, найчастіше це інфекція й тромбоз катетера.',
      'During plasma exchange watch for allergy to plasma and check the catheter. Serious complications affect about a quarter of patients, mostly catheter infection and thrombosis.',
      ['utd-ttp-tx'],
    ),
    point(
      'ADAMTS13 після останнього сеансу перевіряйте раз на тиждень протягом першого місяця, далі рідше за планом гематолога. Каплацизумаб UpToDate припиняє, коли активність двічі поспіль не нижча за 20 %.',
      'After the last session check ADAMTS13 once a week for the first month, then less often on the haematologist’s plan. UpToDate stops caplacizumab when activity is 20% or more twice in a row.',
      ['utd-relapse'],
    ),
    point(
      'Доки тромбоцитів мало або є кровотеча, тромбозу запобігають компресією ніг. Коли їх стане понад 50 × 10⁹/л, додайте низькомолекулярний гепарин.',
      'While platelets are low or there is bleeding, thrombosis is prevented by leg compression. Once they are above 50 × 10⁹/L, add low-molecular-weight heparin.',
      ['isth-2025', 'bsh'],
      'BSH 1B',
    ),
  ],
  prevention: [
    point(
      'Клінічна ремісія означає, що відповідь тримається 30 днів після плазмаферезу й каплацизумабу або що ADAMTS13 відновився. Рецидив — тромбоцити знову нижчі за 150 × 10⁹/л після ремісії, а ADAMTS13 нижчий за 10 %.',
      'Clinical remission means that the response has held for 30 days after plasma exchange and caplacizumab, or that ADAMTS13 has recovered. A relapse means platelets below 150 × 10⁹/L again after remission with ADAMTS13 below 10%.',
      ['utd-relapse'],
    ),
    point(
      'Якщо в ремісії ADAMTS13 падає нижче 20 %, гематолог вводить ритуксимаб 375 мг/м² на випередження, поки тромбоцити ще нормальні.',
      'If ADAMTS13 falls below 20% in remission, the haematologist gives rituximab 375 mg/m² pre-emptively, while platelets are still normal.',
      ['utd-relapse', 'isth-2025'],
      'UpToDate 2C',
    ),
    point(
      'Дайте хворому картку з діагнозом. Поясніть, що при синцях, сплутаності, гарячці чи слабкості треба того самого дня здати загальний аналіз крові.',
      'Give the patient a card stating the diagnosis. Explain that bruises, confusion, fever or weakness call for a blood count the same day.',
      ['utd-relapse'],
    ),
    point(
      'Жінкам після тромботичної тромбоцитопенічної пурпури радять контрацепцію без естрогенів, а перед вагітністю й щепленням перевіряють ADAMTS13.',
      'Women who have had thrombotic thrombocytopenic purpura are advised to use oestrogen-free contraception, and ADAMTS13 is checked before pregnancy and vaccination.',
      ['isth-2025', 'utd-relapse'],
    ),
  ],
  remarks: [
    point(
      'Україна. У Державному реєстрі на 22.12.2026 немає каплацизумабу, екулізумабу й рекомбінантного ADAMTS13. Равулізумаб (Ультоміріс) зареєстрований до 13.05.2031. Без каплацизумабу лікують плазмаферезом, глюкокортикоїдом і ритуксимабом. Де поблизу роблять плазмаферез і аналіз на ADAMTS13, варто з’ясувати заздалегідь.',
      'Ukraine. On 22 December 2026 the State Register lists no caplacizumab, eculizumab or recombinant ADAMTS13. Ravulizumab (Ultomiris) is registered until 13 May 2031. Without caplacizumab treatment rests on plasma exchange, a glucocorticoid and rituximab. Find out ahead of time where plasma exchange and the ADAMTS13 test are available nearby.',
      ['register'],
    ),
    point(
      'Об’єм плазмаферезу. UpToDate: 1 об’єм плазми, приблизно 40 мл/кг. Міжнародне товариство з тромбозу та гемостазу (ISTH, 2025): 1–1,5 об’єму, 40–60 мл/кг. Британська настанова (BSH, 2023): почати з 1,5 об’єму.',
      'Volume of plasma exchange. UpToDate: 1 plasma volume, about 40 mL/kg. International Society on Thrombosis and Haemostasis (ISTH, 2025): 1–1.5 volumes, 40–60 mL/kg. British guideline (BSH, 2023): start with 1.5 volumes.',
      ['utd-ttp-tx', 'isth-2025', 'bsh'],
    ),
    point(
      'Кому каплацизумаб. BSH радить його після підтвердження тромботичної тромбоцитопенічної пурпури (ТТП), рівень 1A. ISTH дає умовну рекомендацію. UpToDate радить передусім при тяжкому перебігу, а решті вважає його необов’язковим. У дослідженні HERCULES загострень було 12 % проти 38 % без нього, великих кровотеч на ньому було близько 4 %.',
      'Who gets caplacizumab. BSH recommends it once thrombotic thrombocytopenic purpura (TTP) is confirmed, grade 1A. ISTH makes a conditional recommendation. UpToDate advises it mainly in severe disease and regards it as optional in the rest. In the HERCULES trial exacerbations were 12% against 38% without it; major bleeding on it is about 4%.',
      ['bsh', 'isth-2025', 'utd-ttp-tx'],
    ),
    point(
      'Коли зупинити каплацизумаб. Інструкція: через 30 днів після останнього плазмаферезу. UpToDate орієнтується на ADAMTS13 і часто припиняє раніше. BSH продовжує довше, якщо ADAMTS13 ще нижчий за 20 %.',
      'When to stop caplacizumab. The label: 30 days after the last plasma exchange. UpToDate goes by ADAMTS13 and often stops earlier. BSH continues longer if ADAMTS13 is still below 20%.',
      ['cablivi', 'utd-relapse', 'bsh'],
    ),
    point(
      'Гепарин для профілактики. BSH та ISTH починають його при тромбоцитах понад 50 × 10⁹/л. UpToDate обирає механічні засоби, коли тромбоцитів менше ніж 30 × 10⁹/л або є кровотеча.',
      'Prophylactic heparin. BSH and ISTH start it with platelets above 50 × 10⁹/L. UpToDate prefers mechanical methods when platelets are below 30 × 10⁹/L or there is bleeding.',
      ['bsh', 'isth-2025', 'utd-ttp-tx'],
    ),
    point(
      'Аспірин. Настанова 2012 року радила 75 мг на добу при тромбоцитах понад 50 × 10⁹/л. Настанова 2023 року радить уникати його разом із каплацизумабом.',
      'Aspirin. The 2012 guideline advised 75 mg a day with platelets above 50 × 10⁹/L. The 2023 guideline advises avoiding it together with caplacizumab.',
      ['bcsh-2012', 'bsh'],
    ),
    point(
      'Екулізумаб при ТТП, яка не відповідає на лікування. UpToDate радить його не застосовувати. ISTH допускає лише в окремих ретельно відібраних випадках.',
      'Eculizumab in TTP that does not respond. UpToDate advises against it. ISTH allows it only in single, carefully chosen cases.',
      ['utd-ttp-tx', 'isth-2025'],
    ),
    point(
      'Тромбоцити. Наскільки вони шкодять при ТТП, достеменно невідомо. У дослідженні 2026 року, яке наводить UpToDate, за 30 днів померли 30 % хворих, яким їх переливали, і 14 % решти, але тяжчим хворим тромбоцити переливають частіше.',
      'Platelets. How much harm they do in TTP is not known for certain. In a 2026 study cited by UpToDate 30% of transfused patients and 14% of the others died within 30 days, but sicker patients are transfused more often.',
      ['utd-ttp-tx'],
    ),
  ],
  links: [
    {
      label: text(
        'Гостра промієлоцитарна лейкемія та дисеміноване внутрішньосудинне згортання: що робити одразу',
        'Acute promyelocytic leukaemia and disseminated intravascular coagulation: what to do at once',
      ),
      to: routes.emergency('apl-coagulopathy'),
    },
    {
      label: text(
        'Тяжка кровотеча при низьких тромбоцитах: крововилив у мозок, масивна кровотеча',
        'Severe bleeding with a low platelet count: brain haemorrhage, massive bleeding',
      ),
      to: routes.emergency('thrombocytopenic-bleeding'),
    },
    {
      label: text(
        'Реакції на переливання крові та плазми',
        'Reactions to transfusion of blood and plasma',
      ),
      to: routes.emergency('transfusion-reactions'),
    },
    {
      label: text('Імунна тромбоцитопенія', 'Immune thrombocytopenia'),
      to: routes.disease('immune-thrombocytopenia'),
    },
  ],
  articles: ['moz', 'uptodate', 'other'],
  sources: [
    {
      id: 'utd-dx',
      name: 'UpToDate: Diagnostic approach to suspected TTP, HUS, or other thrombotic microangiopathy (TMA)',
      url: 'https://www.uptodate.com/contents/diagnostic-approach-to-suspected-ttp-hus-or-other-thrombotic-microangiopathy-tma',
      checkedOn: '2026-12-22',
      updatedOn: '2026-11-20',
    },
    {
      id: 'utd-ttp-dx',
      name: 'UpToDate: Diagnosis of immune TTP',
      url: 'https://www.uptodate.com/contents/diagnosis-of-immune-ttp',
      checkedOn: '2026-12-22',
      updatedOn: '2026-08-27',
    },
    {
      id: 'utd-ttp-tx',
      name: 'UpToDate: Immune TTP: Initial treatment',
      url: 'https://www.uptodate.com/contents/immune-ttp-initial-treatment',
      checkedOn: '2026-12-22',
      updatedOn: '2026-12-08',
    },
    {
      id: 'utd-relapse',
      name: 'UpToDate: Immune TTP: Management after recovery and treatment of refractory or relapsed disease',
      url: 'https://www.uptodate.com/contents/immune-ttp-management-after-recovery-and-treatment-of-refractory-or-relapsed-disease',
      checkedOn: '2026-12-22',
      updatedOn: '2025-07-01',
    },
    {
      id: 'bsh',
      name: 'BSH 2023: Diagnosis and management of TTP and thrombotic microangiopathies (Br J Haematol 2023;203:546)',
      url: 'https://discovery.ucl.ac.uk/id/eprint/10178475/',
      checkedOn: '2026-12-22',
    },
    {
      id: 'isth-2025',
      name: 'ISTH 2025: Focused update of the TTP guidelines and good practice statements (J Thromb Haemost 2025;23:3711)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC13470878/',
      checkedOn: '2026-12-22',
    },
    {
      id: 'isth-2020',
      name: 'ISTH 2020: Guidelines for the diagnosis of thrombotic thrombocytopenic purpura',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8146131/',
      checkedOn: '2026-12-22',
    },
    {
      id: 'bcsh-2012',
      name: 'British Committee for Standards in Haematology 2012: Diagnosis and management of TTP and other thrombotic microangiopathies',
      url: 'https://www.thebloodproject.com/wp-content/uploads/2022/01/BSH_TTP.pdf',
      checkedOn: '2026-12-22',
    },
    {
      id: 'cablivi',
      name: 'EMA: Cablivi (caplacizumab), product information',
      url: 'https://www.ema.europa.eu/en/documents/product-information/cablivi-epar-product-information_en.pdf',
      checkedOn: '2026-12-22',
    },
    {
      id: 'utd-hus',
      name: 'UpToDate: Thrombotic microangiopathies (TMAs) with acute kidney injury (AKI) in adults: CM-TMA and ST-HUS',
      url: 'https://www.uptodate.com/contents/thrombotic-microangiopathies-tmas-with-acute-kidney-injury-aki-in-adults-cm-tma-and-st-hus',
      checkedOn: '2026-12-22',
      updatedOn: '2026-09-15',
    },
    {
      id: 'soliris',
      name: 'EMA: Soliris (eculizumab), product information',
      url: 'https://www.ema.europa.eu/en/documents/product-information/soliris-epar-product-information_en.pdf',
      checkedOn: '2026-12-22',
    },
    {
      id: 'ultomiris',
      name: 'EMA: Ultomiris (ravulizumab), product information',
      url: 'https://www.ema.europa.eu/en/documents/product-information/ultomiris-epar-product-information_en.pdf',
      checkedOn: '2026-12-22',
    },
    {
      id: 'utd-drug',
      name: 'UpToDate: Drug-induced thrombotic microangiopathy (DITMA)',
      url: 'https://www.uptodate.com/contents/drug-induced-thrombotic-microangiopathy-ditma',
      checkedOn: '2026-12-22',
      updatedOn: '2026-12-07',
    },
    {
      id: 'utd-hct',
      name: 'UpToDate: Kidney disease following hematopoietic cell transplantation',
      url: 'https://www.uptodate.com/contents/kidney-disease-following-hematopoietic-cell-transplantation',
      checkedOn: '2026-12-22',
      updatedOn: '2026-11-16',
    },
    {
      id: 'tma-hct',
      name: 'Harmonization Panel 2023: Diagnostic and prognostic criteria for transplantation-associated thrombotic microangiopathy',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10119629/',
      checkedOn: '2026-12-22',
    },
    {
      id: 'utd-hellp',
      name: 'UpToDate: HELLP syndrome (hemolysis, elevated liver enzymes, and low platelets)',
      url: 'https://www.uptodate.com/contents/hellp-syndrome-hemolysis-elevated-liver-enzymes-and-low-platelets',
      checkedOn: '2026-12-22',
      updatedOn: '2025-05-21',
    },
    {
      id: 'utd-preg',
      name: 'UpToDate: Thrombocytopenia in pregnancy',
      url: 'https://www.uptodate.com/contents/thrombocytopenia-in-pregnancy',
      checkedOn: '2026-12-22',
      updatedOn: '2026-12-02',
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
