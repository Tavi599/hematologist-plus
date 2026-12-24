import { routes } from '../../../app/routes'
import { text, type Emergency } from '../types'

const CHECKED = '2026-12-22'

const entry: Emergency = {
  id: 'superior-vena-cava-syndrome',
  group: 'mass-effect',
  title: text(
    'Синдром верхньої порожнистої вени та велика пухлина середостіння',
    'Superior vena cava syndrome and a large mediastinal mass',
  ),
  summary: text(
    'Пухлина або тромб перекриває верхню порожнисту вену, і кров від голови, шиї та рук погано відтікає до серця. Велика пухлина середостіння може водночас стискати трахею й серце. Більшість хворих стабільні, і є час узяти біопсію. Але стридор, сплутаність або низький тиск загрожують життю, а такого хворого небезпечно класти на спину й глибоко седувати.',
    'A tumour or a clot blocks the superior vena cava, and blood drains poorly from the head, neck and arms. A large mediastinal mass can compress the trachea and the heart as well. Most patients are stable and there is time for a biopsy. Stridor, confusion or low blood pressure threaten life, though, and laying such a patient flat or sedating them deeply is dangerous.',
  ),
  keywords: [
    'синдром верхньої порожнистої вени',
    'СВПВ',
    'кава-синдром',
    'пухлина середостіння',
    'медіастинальна маса',
    'стридор',
    'стиснення трахеї',
    'набряк обличчя',
    'тампонада перикарда',
    'тромбоз катетера',
    'катетер-асоційований тромбоз',
    'тромбоз підключичної вени',
    'superior vena cava syndrome',
    'SVC syndrome',
    'SVCS',
    'mediastinal mass',
    'airway compression',
    'stridor',
    'cardiac tamponade',
    'catheter-related thrombosis',
  ],
  suspect: [
    {
      text: text(
        'Набрякають обличчя й шия, іноді руки. Хворий відчуває, що голова ніби налита, і це посилюється, коли він нахиляється вперед або лягає. На шиї та грудній стінці видно розширені вени, обличчя може бути почервонілим або синюшним.',
        'The face and neck swell, sometimes the arms. The head feels full, and more so on bending forward or lying down. Distended veins show on the neck and chest wall; the face may be flushed or cyanotic.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Часті задишка й кашель. Бувають захриплість, утруднене ковтання, біль у грудях. Захриплість може означати, що набрякли голосові зв’язки.',
        'Breathlessness and cough are common. Hoarseness, difficulty swallowing and chest pain occur. Hoarseness can mean that the vocal cords are swollen.',
      ),
      sources: ['utd', 'utd-anaesthesia'],
    },
    {
      text: text(
        'Стиснення трахеї легко сплутати з астмою, хронічною обструктивною хворобою легень або пневмонією. Задишка при навантаженні зазвичай означає, що просвіт трахеї вужчий за 8 мм, а стридор, тобто гучний свистячий вдих, з’являється, коли він вужчий за 5 мм.',
        'Compression of the trachea is easily mistaken for asthma, chronic obstructive pulmonary disease or pneumonia. Breathlessness on exertion usually means a tracheal lumen under 8 mm; stridor, a loud harsh breath in, means less than 5 mm.',
      ),
      sources: ['utd-airway'],
    },
    {
      text: text(
        'Головний біль, сплутаність, порушення зору чи слуху можуть бути ознаками набряку мозку.',
        'Headache, confusion, disturbed vision or hearing can be signs of cerebral oedema.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Злоякісні пухлини спричиняють 60–85 % випадків, і приблизно в 60 % таких хворих про пухлину ще не знали. Найчастіше це рак легені, а неходжкінські лімфоми дають 10–15 %. Серед лімфом синдром характерний для первинної медіастинальної В-великоклітинної та лімфобластної, а при лімфомі Ходжкіна він рідкісний, навіть коли збільшені вузли середостіння.',
        'Cancer causes 60–85% of cases, and in about 60% of these the tumour was not known before. Lung cancer is the most common; non-Hodgkin lymphomas make up 10–15%. Among lymphomas the syndrome is typical of primary mediastinal large B-cell and lymphoblastic lymphoma, and rare in Hodgkin lymphoma even with enlarged mediastinal nodes.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Про лімфобластну лімфому або лейкемію думайте насамперед у підлітка чи молодого чоловіка з великою пухлиною переднього середостіння й плевральним випотом. Вона може стискати вену й трахею та давати випіт у перикарді аж до тампонади.',
        'Think of lymphoblastic lymphoma or leukaemia first of all in a teenage boy or young man with a bulky anterior mediastinal mass and a pleural effusion. It can compress the vein and the trachea and cause a pericardial effusion, up to tamponade.',
      ),
      sources: ['utd-lbl'],
    },
    {
      text: text(
        'Якщо у хворого стоїть центральний катетер або порт, причиною може бути тромб навколо нього. Типово набрякає й болить одна рука, з’являються розширені підшкірні вени, з катетера не вдається набрати кров. Часто симптомів немає зовсім.',
        'In a patient with a central line or port the cause can be a clot around it. Typically one arm swells and aches, superficial veins widen and blood cannot be drawn from the line. Often there are no symptoms at all.',
      ),
      sources: ['utd-catheter'],
    },
  ],
  criteria: [
    {
      text: text(
        'Загроза життю (4-й ступінь): виражений набряк мозку зі сплутаністю або пригніченням свідомості; виражений набряк гортані зі стридором; виражені порушення кровообігу — непритомність без причини, низький тиск, ниркова недостатність. Достатньо однієї з цих ознак.',
        'Life-threatening (grade 4): significant cerebral oedema with confusion or obtundation; significant laryngeal oedema with stridor; significant haemodynamic compromise with syncope for no reason, low blood pressure or kidney failure. Any one of these is enough.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Тяжкий (3-й ступінь): легкий або помірний набряк мозку з головним болем чи запамороченням, легкий або помірний набряк гортані чи знижений серцевий резерв, наприклад непритомність після нахилу.',
        'Severe (grade 3): mild or moderate cerebral oedema with headache or dizziness, mild or moderate laryngeal oedema, or reduced cardiac reserve, such as syncope after bending.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Помірний (2-й ступінь): набряк заважає функції — трохи утруднене ковтання, кашель, обмежені рухи голови, щелепи чи повік, порушення зору через набряк ока.',
        'Moderate (grade 2): the swelling impairs function: mild difficulty swallowing, cough, limited movement of the head, jaw or eyelids, disturbed vision from swelling around the eye.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Легкий (1-й ступінь): набряк голови або шиї, розширені вени, синюшність чи почервоніння обличчя. Нульовий ступінь — симптомів немає, звуження видно лише на знімках.',
        'Mild (grade 1): swelling of the head or neck, distended veins, cyanosis or flushing. Grade 0 has no symptoms, and the narrowing is seen on imaging only.',
      ),
      sources: ['utd'],
    },
  ],
  workup: [
    {
      text: text(
        'Комп’ютерна томографія грудної клітки з контрастом у вену — перше дослідження при тяжких і загрозливих симптомах. Вона показує, де перекрито вену, чи є тромб, чим стиснуто вену і чи не звужена трахея. Якщо дихання може зупинитися, спершу забезпечте прохідність дихальних шляхів, а потім везіть на томографію.',
        'Chest CT with intravenous contrast is the first study when symptoms are severe or life-threatening. It shows where the vein is blocked, whether there is a clot, what compresses the vein and whether the trachea is narrowed. If breathing may fail, secure the airway first and scan afterwards.',
      ),
      sources: ['utd', 'utd-airway'],
    },
    {
      text: text(
        'Якщо йод протипоказаний або немає венозного доступу для контрасту, зробіть магнітно-резонансну венографію.',
        'If iodine is contraindicated or there is no venous access for contrast, do MR venography.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Якщо симптоми легкі, стоїть катетер або набрякла рука, почніть з ультразвукового дослідження вен руки та підключичної вени. Саму верхню порожнисту вену ультразвук не показує, тож якщо підозра лишається, зробіть томографію. D-димер тут не допоможе ні підтвердити, ні виключити тромбоз.',
        'If symptoms are mild and there is a line or a swollen arm, start with an ultrasound of the arm and subclavian veins. Ultrasound cannot show the superior vena cava itself, so go on to CT if the suspicion stays. D-dimer neither confirms nor excludes thrombosis here.',
      ),
      sources: ['utd', 'utd-catheter'],
    },
    {
      text: text(
        'При задишці, тахікардії, низькому тиску або розширених шийних венах терміново зробіть ехокардіографію: набряклі шийні вени бувають і при тампонаді перикарда.',
        'With breathlessness, a fast heart rate, low blood pressure or distended neck veins get an urgent echocardiogram: distended neck veins are a sign of pericardial tamponade too.',
      ),
      sources: ['utd-tamponade'],
    },
    {
      text: text(
        'Загальний аналіз крові з мазком. Якщо підозрюєте лімфобластну лімфому або лейкемію, одразу надішліть кров чи кістковий мозок на імунофенотипування: діагноз іноді можна поставити без біопсії середостіння.',
        'Full blood count with a film. If lymphoblastic lymphoma or leukaemia is suspected, send blood or marrow for immunophenotyping at once: the diagnosis can sometimes be made without a mediastinal biopsy.',
      ),
      sources: ['utd', 'utd-lbl'],
    },
    {
      text: text(
        'Протромбіновий час і активований частковий тромбопластиновий час — перед біопсією, стентуванням та антикоагулянтами.',
        'Prothrombin time and activated partial thromboplastin time, before a biopsy, stenting or anticoagulants.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Лактатдегідрогеназа, сечова кислота, кальцій, калій, фосфат, креатинін. Високі лактатдегідрогеназа, сечова кислота й кальцій роблять лімфому ймовірнішою, а разом ці аналізи покажуть, чи не почався лізис пухлини.',
        'Lactate dehydrogenase, uric acid, calcium, potassium, phosphate, creatinine. High lactate dehydrogenase, uric acid and calcium make lymphoma more likely, and together the tests show whether tumour lysis has begun.',
      ),
      sources: ['utd', 'utd-pmbl'],
    },
    {
      text: text(
        'Альфа-фетопротеїн і бета-субодиниця хоріонічного гонадотропіну — до початку лікування, щоб не пропустити герміногенну пухлину. У чоловіків огляньте калитку.',
        'Alpha-fetoprotein and beta-hCG before treatment starts, so as not to miss a germ cell tumour. In men examine the scrotum.',
      ),
      sources: ['utd', 'utd-mass'],
    },
  ],
  algorithm: [
    {
      id: 'assess',
      title: text(
        'Посадіть хворого й оцініть загрозу для життя',
        'Sit the patient up and judge the threat to life',
      ),
      timing: text('негайно', 'at once'),
      actions: [
        {
          text: text(
            'Не кладіть хворого на спину. Підніміть голову ліжка якомога вище або посадіть його так, як йому найлегше дихати: лежачи набряк голови й шиї наростає, а пухлина може сильніше притиснути трахею, великі судини й серце.',
            'Do not lay the patient flat. Raise the head of the bed as high as they tolerate, or let them sit the way they breathe best: lying down makes the head and neck swell more, and the mass can press harder on the trachea, the great vessels and the heart.',
          ),
          sources: ['utd', 'utd-anaesthesia'],
        },
        {
          text: text(
            'За потреби дайте кисень через носові канюлі або маску.',
            'Give oxygen by nasal cannulae or a face mask as needed.',
          ),
          sources: ['utd-airway', 'apm'],
        },
        {
          text: text(
            'Запитайте, як довго хворий може лежати на спині та в якому положенні йому легшає. Запишіть це й передайте всім, хто везтиме його на томографію чи біопсію.',
            'Ask how long the patient can lie flat and which position brings relief. Write it down and tell everyone who will take them to the scanner or for a biopsy.',
          ),
          sources: ['utd-anaesthesia'],
        },
        {
          text: text(
            'Краплинні вливання ставте не в набряклу руку, а насамперед у вену ноги. Не робіть внутрішньом’язових уколів у руки: ліки погано всмоктуються. Набряклу руку підніміть.',
            'Run infusions into a leg vein first of all, not into the swollen arm. Give no intramuscular injections in the arms: drugs are absorbed poorly. Raise the swollen arm.',
          ),
          sources: ['utd', 'utd-anaesthesia'],
        },
      ],
      branches: [
        {
          condition: text(
            'Є стридор, сплутаність чи сонливість, непритомність або низький тиск',
            'Stridor, confusion or drowsiness, syncope or low blood pressure',
          ),
          actions: [],
          next: 'rescue',
        },
        {
          condition: text('Жодної з цих ознак немає', 'None of these signs'),
          actions: [
            {
              text: text(
                'Одразу опромінювати не треба: якщо хворий стабільний, а обстеження не затягується, більшості безпечно спершу встановити діагноз.',
                'There is no need for immediate radiotherapy: when the patient is stable and the tests move quickly, it is safe for most to reach a diagnosis first.',
              ),
              sources: ['utd'],
            },
          ],
          next: 'cause',
        },
      ],
    },
    {
      id: 'rescue',
      title: text(
        'Загроза життю: забезпечте дихання й кровообіг, потім відкрийте вену',
        'Life at risk: secure breathing and circulation, then open the vein',
      ),
      timing: text('негайно', 'at once'),
      actions: [
        {
          text: text(
            'Викличте реаніматолога, найдосвідченішого анестезіолога, торакального хірурга та ендоваскулярного хірурга. Якщо в лікарні немає ендоваскулярної допомоги, домовляйтеся про термінове переведення.',
            'Call intensive care, the most experienced anaesthetist, a thoracic surgeon and an endovascular specialist. If the hospital has no endovascular service, arrange an urgent transfer.',
          ),
          sources: ['utd', 'utd-airway', 'utd-anaesthesia'],
        },
        {
          text: text(
            'Коли дихання забезпечено, зробіть томографію з контрастом, якщо її ще не було. Першим лікуванням радять ендоваскулярне втручання, зазвичай стент у верхню порожнисту вену, а не хіміотерапію чи опромінення. При 4-му ступені це невідкладне втручання, при 3-му — термінове. Стент вдається поставити у 95–100 % хворих, і понад 90 % з них стає легше.',
            'Once breathing is secured, do a contrast CT if there is none yet. The first treatment recommended is an endovascular intervention, usually a stent in the superior vena cava, rather than chemotherapy or radiotherapy. It is an emergency in grade 4 and urgent in grade 3. Stenting succeeds in 95–100% of patients, and symptoms ease in more than 90%.',
          ),
          grade: 'UpToDate 1B',
          sources: ['utd'],
        },
      ],
      branches: [
        {
          condition: text(
            'Стридор або звужена трахея на томографії',
            'Stridor, or a narrowed trachea on CT',
          ),
          actions: [
            {
              text: text(
                'Інтубувати має досвідчена бригада, найбезпечніше — хворого при свідомості, сидячи, гнучким бронхоскопом, поки він дихає сам. Поруч мають бути жорсткий бронхоскоп і людина, яка ним володіє.',
                'Intubation is for an experienced team, most safely with the patient awake and sitting, over a flexible bronchoscope, while they breathe on their own. A rigid bronchoscope and someone who can use it must be at hand.',
              ),
              sources: ['utd-anaesthesia', 'utd-mass', 'utd-airway'],
            },
            {
              text: text(
                'Не розраховуйте на трахеостомію: якщо трахею стиснуто нижче, у грудній клітці, вона мало допоможе.',
                'Do not count on a tracheostomy: when the trachea is compressed lower down, inside the chest, it helps little.',
              ),
              sources: ['utd-airway'],
            },
            {
              text: text(
                'Якщо стент поставити не можна й доводиться невідкладно опромінювати через тяжке стиснення дихальних шляхів, радять короткий курс глюкокортикоїдів у високій дозі, щоб набряк від опромінення не закрив просвіт. Доказів мало, і дози джерело не називає.',
                'If a stent is not possible and emergency radiotherapy is needed for severe airway obstruction, a short course of high-dose glucocorticoids is suggested, so that oedema from the radiation does not close the airway. The evidence is scant and the source names no dose.',
              ),
              sources: ['utd'],
            },
          ],
          next: 'tissue',
        },
        {
          condition: text('Є тампонада перикарда', 'Pericardial tamponade'),
          actions: [
            {
              text: text(
                'Терміново дренуйте перикард: пункцією під контролем ехокардіографії або хірургічно. Рідину надішліть на цитологію, бо з неї можна встановити діагноз.',
                'Drain the pericardium urgently, by echo-guided pericardiocentesis or surgically. Send the fluid for cytology, as it can give the diagnosis.',
              ),
              sources: ['utd-pericardial', 'utd-tamponade'],
            },
            {
              text: text(
                'Поки готуються до дренування, вводьте рідину у вену, щоб підтримати наповнення серця. По змозі уникайте штучної вентиляції з позитивним тиском: вона ще більше зменшує наповнення серця.',
                'While drainage is prepared, give intravenous fluid to keep the heart filling. Avoid positive-pressure ventilation if possible: it reduces filling further.',
              ),
              sources: ['utd-pericardial', 'utd-tamponade'],
            },
          ],
          next: 'tissue',
        },
        {
          condition: text('У верхній порожнистій вені є тромб', 'A clot in the superior vena cava'),
          actions: [
            {
              text: text(
                'Якщо ризик кровотечі не надмірний, почніть антикоагулянт. Великий тромб видаляють механічно або розчиняють через катетер під час того самого втручання, а коли ризик кровотечі високий — лише механічно.',
                'Start an anticoagulant unless the bleeding risk is prohibitive. A large clot is removed mechanically or dissolved through a catheter during the same intervention, and only mechanically when the bleeding risk is high.',
              ),
              sources: ['utd', 'utd-endovenous'],
            },
          ],
          next: 'tissue',
        },
      ],
    },
    {
      id: 'cause',
      title: text(
        'Зробіть томографію: пухлина це, тромб чи обоє',
        'Scan the chest: is it tumour, clot or both',
      ),
      timing: text('якомога швидше', 'as soon as possible'),
      actions: [
        {
          text: text(
            'Якщо хворий задихається лежачи, не вмовляйте його потерпіти заради знімка. Покличте анестезіолога й вирішуйте разом, як безпечно зробити дослідження.',
            'If the patient gets breathless lying down, do not talk them into bearing it for the sake of the scan. Call an anaesthetist and decide together how to scan safely.',
          ),
          sources: ['utd-anaesthesia', 'utd-airway'],
        },
      ],
      branches: [
        {
          condition: text(
            'Є тяжкі симптоми: головний біль чи запаморочення, ознаки набряку гортані, непритомність після нахилу',
            'Severe symptoms: headache or dizziness, signs of laryngeal oedema, syncope after bending',
          ),
          actions: [
            {
              text: text(
                'Це 3-й ступінь: терміново організуйте ендоваскулярне втручання, не чекаючи на результат біопсії.',
                'This is grade 3: arrange an urgent endovascular intervention without waiting for the biopsy result.',
              ),
              grade: 'UpToDate 1B',
              sources: ['utd'],
            },
          ],
          next: 'rescue',
        },
        {
          condition: text('Пухлина, діагноз ще не встановлено', 'A tumour without a diagnosis yet'),
          actions: [],
          next: 'tissue',
        },
        {
          condition: text(
            'Тромб навколо катетера, пухлини, що стискає вену, немає',
            'A clot around a catheter, no tumour compressing the vein',
          ),
          actions: [],
          next: 'catheter',
        },
      ],
    },
    {
      id: 'tissue',
      title: text(
        'Отримайте тканину до глюкокортикоїдів і опромінення',
        'Get tissue before glucocorticoids and radiotherapy',
      ),
      timing: text(
        'щойно хворий стабільний, без зволікання',
        'as soon as the patient is stable, without delay',
      ),
      actions: [
        {
          text: text(
            'Поки лімфому лише підозрюють, глюкокортикоїдів не давайте: вони руйнують лімфоїдні клітини, і біопсія може нічого не показати. Опромінення до біопсії теж заважає: в одному дослідженні після нього діагноз не вдалося встановити у 8 з 19 хворих.',
            'While lymphoma is only suspected, do not give glucocorticoids: they destroy lymphoid cells and the biopsy may show nothing. Radiotherapy before the biopsy interferes too: in one report no diagnosis could be made afterwards in 8 of 19 patients.',
          ),
          sources: ['utd', 'utd-pmbl', 'apm'],
        },
        {
          text: text(
            'Починайте з найменш травматичного: цитологія плевральної рідини, біопсія доступного вузла, наприклад надключичного, при підозрі на лімфому — кістковий мозок. Так діагноз ставлять щонайбільше двом третинам хворих. Якщо цього замало, далі йдуть бронхоскопія, медіастиноскопія чи торакоскопія.',
            'Start with the least invasive route: cytology of pleural fluid, biopsy of an accessible node such as a supraclavicular one, bone marrow when lymphoma is suspected. This gives the diagnosis in up to two thirds of patients. If it does not, bronchoscopy, mediastinoscopy or thoracoscopy follow.',
          ),
          sources: ['utd'],
        },
        {
          text: text(
            'Для лімфоми тонкоголкової аспірації замало. Найкраще взяти вузол цілком або великий фрагмент пухлини. Якщо це небезпечно, зробіть товстоголкову біопсію під місцевим знеболенням: британська настанова радить голку 14G і щонайменше два стовпчики тканини.',
            'Fine-needle aspiration is not enough for lymphoma. A whole node or a large piece of the tumour is best. If that is unsafe, take a core biopsy under local anaesthesia: the British guideline advises a 14G needle and at least two cores.',
          ),
          sources: ['utd-mass', 'bsh', 'utd-anaesthesia'],
        },
        {
          text: text(
            'Якщо трахею стиснуто або є випіт у перикарді, будь-яка процедура небезпечніша. Тоді безпечніше спершу поставити стент, а біопсію взяти після нього.',
            'If the trachea is compressed or there is a pericardial effusion, any procedure is riskier. It is then safer to stent first and take the biopsy afterwards.',
          ),
          sources: ['utd'],
        },
      ],
      branches: [
        {
          condition: text(
            'Для біопсії потрібні седація або загальна анестезія',
            'The biopsy needs sedation or general anaesthesia',
          ),
          actions: [],
          next: 'anaesthesia',
        },
        {
          condition: text('Діагноз встановлено', 'The diagnosis is made'),
          actions: [],
          next: 'treat',
        },
      ],
    },
    {
      id: 'anaesthesia',
      title: text(
        'Готуйте анестезію так, ніби трахея й кровообіг можуть відмовити',
        'Prepare anaesthesia as if the airway and circulation may fail',
      ),
      timing: text('до будь-якої седації', 'before any sedation'),
      actions: [
        {
          text: text(
            'Не седуйте такого хворого в палаті. При великій пухлині середостіння глибока седація й загальна анестезія підвищують ризик зупинки дихання та серця. Найбільший він у хворих із задишкою або стисненою трахеєю.',
            'Do not sedate such a patient on the ward. With a large mediastinal mass heavy sedation and general anaesthesia raise the risk of respiratory and cardiac arrest. The risk is greatest with breathlessness or a compressed trachea.',
          ),
          sources: ['utd-pmbl', 'utd-anaesthesia'],
        },
        {
          text: text(
            'До початку анестезії поставте два широкі катетери у вени ніг або один широкий у стегнову вену. Верхня порожниста вена може бути повністю перекрита, і ліки, введені в руку, вчасно не дійдуть до серця.',
            'Before anaesthesia place two large-bore cannulae in leg veins or one large-bore line in a femoral vein. The superior vena cava may be fully blocked, and drugs given into an arm will not reach the heart in time.',
          ),
          sources: ['utd-anaesthesia'],
        },
        {
          text: text(
            'Анестезію починають у положенні, в якому хворому найлегше, зазвичай сидячи або на боці, і в присутності хірурга. При синдромі верхньої порожнистої вени анестезіологи часто зберігають самостійне дихання, бо вентиляція з позитивним тиском зменшує приплив крові до серця. Якщо стан різко погіршав, допомогти може зміна положення тіла.',
            'Anaesthesia is started in the position that is easiest for the patient, usually sitting or on the side, with the surgeon in the room. In superior vena cava syndrome anaesthetists often keep the patient breathing spontaneously, as positive-pressure ventilation lowers the return of blood to the heart. If the patient suddenly deteriorates, changing the position can help.',
          ),
          sources: ['utd-anaesthesia'],
        },
        {
          text: text(
            'Якщо ризик дуже високий, стегнові судини для штучного кровообігу або екстракорпоральної оксигенації канюлюють до анестезії. Апарат «напоготові» зазвичай не рятує: щоб його під’єднати, потрібно щонайменше 10 хвилин.',
            'When the risk is very high, the femoral vessels are cannulated for bypass or extracorporeal oxygenation before anaesthesia. A machine on standby usually does not save the patient: connecting it takes at least 10 minutes.',
          ),
          sources: ['utd-anaesthesia', 'utd-mass'],
        },
      ],
      branches: [
        {
          condition: text('Діагноз встановлено', 'The diagnosis is made'),
          actions: [],
          next: 'treat',
        },
      ],
    },
    {
      id: 'treat',
      title: text('Лікуйте відповідно до типу пухлини', 'Treat according to the type of tumour'),
      timing: text('щойно є діагноз', 'as soon as there is a diagnosis'),
      actions: [
        {
          text: text(
            'До першого введення оцініть ризик синдрому лізису пухлини й почніть його запобігання. При первинній медіастинальній лімфомі лізис трапляється нечасто. Як оцінити ризик при інших пухлинах, зокрема при лімфобластній лімфомі, і що робити, описано на окремій сторінці про цей синдром.',
            'Before the first dose assess the risk of tumour lysis syndrome and start preventing it. In primary mediastinal lymphoma lysis is uncommon. The separate page on the syndrome explains how to judge the risk in other tumours, lymphoblastic lymphoma among them, and what to do.',
          ),
          sources: ['utd-pmbl'],
        },
        {
          text: text(
            'Поки вена перекрита, хіміотерапію вводьте у вену тилу стопи, а препарати, що спричиняють некроз тканин, наприклад антрацикліни, — лише через центральний катетер у стегновій вені.',
            'While the vein is still blocked, give chemotherapy into a vein on the back of the foot, and drugs that cause tissue necrosis, such as anthracyclines, only through a central line in the femoral vein.',
          ),
          sources: ['utd'],
        },
      ],
      branches: [
        {
          condition: text(
            'Лімфома, дрібноклітинний рак легені або герміногенна пухлина',
            'Lymphoma, small cell lung cancer or a germ cell tumour',
          ),
          actions: [
            {
              text: text(
                'Якщо тяжких симптомів немає, почніть хіміотерапію, а не опромінення чи стент. Зазвичай стає легше за 1–2 тижні. Якщо симптоми тримаються кілька тижнів, розгляньте стент або інше лікування.',
                'Without severe symptoms start chemotherapy rather than radiotherapy or a stent. Relief usually comes within 1–2 weeks. If symptoms persist for several weeks, consider a stent or another treatment.',
              ),
              grade: 'UpToDate 2C',
              sources: ['utd'],
            },
            {
              text: text(
                'Глюкокортикоїди після підтвердження лімфоми вже доречні: вони входять до багатьох схем і самі можуть зменшити стиснення вени.',
                'Once lymphoma is confirmed, glucocorticoids are appropriate: they are part of many regimens and can relieve the compression themselves.',
              ),
              sources: ['utd', 'bsh'],
            },
          ],
        },
        {
          condition: text('Недрібноклітинний рак легені', 'Non-small cell lung cancer'),
          actions: [
            {
              text: text(
                'Спершу стент, щоб зняти симптоми, потім опромінення саме або разом з іншим лікуванням. Глюкокортикоїди тут не показані.',
                'A stent first, to relieve the symptoms, then radiotherapy, alone or combined with other treatment. Glucocorticoids are not indicated.',
              ),
              grade: 'UpToDate 2C',
              sources: ['utd'],
            },
          ],
        },
        {
          condition: text(
            'Пухлина чутлива до опромінення, але погано відповідає на хіміотерапію, або це рецидив',
            'A tumour sensitive to radiation but not to chemotherapy, or a relapse',
          ),
          actions: [
            {
              text: text(
                'Опромінення підходить, якщо цю ділянку ще не опромінювали. Полегшення може настати вже за 3 доби, але іноді його чекають до 4 тижнів, і приблизно п’ятій частині хворих опромінення не допомагає. Якщо чекати не можна або лікування вже було багато, розгляньте стент.',
                'Radiotherapy suits an area not irradiated before. Relief can come within 3 days but may take up to 4 weeks, and about a fifth of patients get none. If there is no time to wait, or the patient has been heavily treated, consider a stent.',
              ),
              sources: ['utd'],
            },
          ],
        },
      ],
    },
    {
      id: 'catheter',
      title: text(
        'Тромб навколо катетера: почніть антикоагулянт, катетер одразу не видаляйте',
        'Clot around a catheter: start an anticoagulant, do not pull the line at once',
      ),
      timing: text('після підтвердження тромбозу', 'once thrombosis is confirmed'),
      actions: [
        {
          text: text(
            'При тромбозі пахвової, підключичної або ближчих до серця вен дайте антикоагулянт у лікувальній дозі, якщо немає протипоказань. При пухлині підходить і низькомолекулярний гепарин, наприклад еноксапарин, і прямий пероральний антикоагулянт, наприклад апіксабан.',
            'For thrombosis of the axillary, subclavian or more central veins give an anticoagulant at the treatment dose unless contraindicated. In cancer both low-molecular-weight heparin, such as enoxaparin, and a direct oral anticoagulant, such as apixaban, are suitable.',
          ),
          sources: ['utd-catheter', 'utd-vte'],
        },
        {
          text: text(
            'Лікуйте щонайменше 3 місяці й доти, доки катетер стоїть. Якщо катетер видалили, продовжуйте щонайменше 3 місяці після видалення.',
            'Treat for at least 3 months and for as long as the line stays in. If the line has been removed, go on for at least 3 months afterwards.',
          ),
          sources: ['utd-catheter', 'itac'],
        },
        {
          text: text(
            'Перед початком перевірте тромбоцити. При 50 × 10⁹/л і більше зазвичай дають повну дозу. При 25–50 × 10⁹/л і тромбозі, пов’язаному з катетером, дозу зменшують удвічі. Нижче 25 × 10⁹/л антикоагулянт тимчасово не дають і повертаються до нього, коли тромбоцити зростуть.',
            'Check the platelets first. At 50 × 10⁹/L or more the full dose is usually given. At 25–50 × 10⁹/L the dose is halved for a catheter-related clot. Below 25 × 10⁹/L the anticoagulant is withheld for the time being and reconsidered when the platelets rise.',
          ),
          sources: ['utd-platelets'],
        },
      ],
      branches: [
        {
          condition: text(
            'Катетер потрібен, працює, стоїть правильно й не інфікований',
            'The line is needed, works, is well placed and not infected',
          ),
          actions: [
            {
              text: text(
                'Залиште катетер і лікуйте антикоагулянтом. Якщо симптоми попри це наростають, видаліть його й повторіть ультразвукове дослідження.',
                'Leave the line in and treat with an anticoagulant. If symptoms worsen despite this, remove it and repeat the ultrasound.',
              ),
              sources: ['utd-catheter', 'itac'],
            },
          ],
        },
        {
          condition: text(
            'Катетер не потрібен, не працює, змістився або інфікований',
            'The line is not needed, does not work, has moved or is infected',
          ),
          actions: [
            {
              text: text(
                'Видаліть катетер. Чи варто перед цим кілька днів давати антикоагулянт, щоб не відірвався тромб, невідомо: досліджень немає.',
                'Remove the line. Whether a few days of anticoagulant beforehand prevent the clot from breaking off is unknown: there are no studies.',
              ),
              sources: ['utd-catheter'],
            },
          ],
        },
        {
          condition: text('Антикоагулянт протипоказаний', 'Anticoagulants are contraindicated'),
          actions: [
            {
              text: text(
                'Здебільшого радять видалити катетер, щоб тромб не ріс. Якщо тромб дуже великий, окремо обговоріть його механічне видалення.',
                'In most cases removing the line is recommended, so that the clot does not grow. If the clot is massive, discuss removing it mechanically, case by case.',
              ),
              sources: ['utd-catheter'],
            },
          ],
        },
        {
          condition: text(
            'Виражені симптоми тривають менше ніж 14 днів, а антикоагулянт не допоміг',
            'Marked symptoms for under 14 days, and the anticoagulant has not helped',
          ),
          actions: [
            {
              text: text(
                'Обговоріть розчинення тромба через катетер. Більшості воно не потрібне. Його розглядають, лише якщо водночас низький ризик кровотечі, добрий довгостроковий прогноз і хворому потрібна повна сила руки.',
                'Discuss dissolving the clot through a catheter. Most patients do not need it. It is considered only if the bleeding risk is low, the long-term outlook is good and the patient needs vigorous use of the arm, all at once.',
              ),
              sources: ['utd-catheter'],
            },
          ],
        },
      ],
    },
  ],
  drugs: [
    {
      name: text('Еноксапарин', 'Enoxaparin'),
      dose: text(
        '1 мг/кг підшкірно кожні 12 годин. При тромбоцитах 25–50 × 10⁹/л і тромбозі, пов’язаному з катетером, — 0,5 мг/кг кожні 12 годин.',
        '1 mg/kg subcutaneously every 12 hours. With platelets 25–50 × 10⁹/L and a catheter-related clot, 0.5 mg/kg every 12 hours.',
      ),
      note: text(
        'Зручніший за апіксабан, коли хворий не може ковтати або невдовзі буде біопсія. Якщо кліренс креатиніну нижчий за 30 мл/хв, на початку лікування надають перевагу нефракціонованому гепарину у вену. При кліренсі 10 мл/хв і нижче та на гемодіалізі еноксапарин не використовують. Не вводьте його в набряклу руку.',
        'More convenient than apixaban when the patient cannot swallow or a biopsy is close. With creatinine clearance below 30 mL/min intravenous unfractionated heparin is preferred to begin with. At 10 mL/min or less, or on haemodialysis, enoxaparin is not used. Do not inject into the swollen arm.',
      ),
      sources: ['utd-vte-start', 'utd-platelets', 'utd-vte'],
      drugId: 'enoxaparin',
    },
    {
      name: text('Апіксабан', 'Apixaban'),
      dose: text(
        '10 мг всередину двічі на добу 7 днів, далі 5 мг двічі на добу.',
        '10 mg by mouth twice a day for 7 days, then 5 mg twice a day.',
      ),
      note: text(
        'Для стабільного хворого, який може ковтати. Якщо кліренс креатиніну нижчий за 30 мл/хв, починають із нефракціонованого гепарину у вену, а не з 10 мг апіксабану.',
        'For a stable patient who can swallow. With creatinine clearance below 30 mL/min start with intravenous unfractionated heparin, not with apixaban 10 mg.',
      ),
      sources: ['utd-vte', 'utd-vte-start'],
      drugId: 'apixaban',
    },
    {
      name: text(
        'Нефракціонований гепарин під час стентування',
        'Unfractionated heparin during stenting',
      ),
      dose: text(
        'Якщо тромба немає — 3000–5000 ОД у вену одноразово перед встановленням стента. Якщо тромб є — 80 ОД/кг у вену.',
        'Without a clot, 3000–5000 units intravenously once before the stent is placed. With a clot, 80 units/kg intravenously.',
      ),
      note: text(
        'Дозу обирає ендоваскулярний хірург. Гепарину надають перевагу і тоді, коли хворий нестабільний, має тяжку ниркову недостатність або антикоагулянт може знадобитися швидко зупинити. Тривалу інфузію UpToDate починає так: 80 ОД/кг одноразово, не більше 10 000 ОД, далі 18 ОД/кг за годину, не більше 2000 ОД за годину. Через 6 годин після початку й після кожної зміни швидкості перевіряють анти-Xa, ціль 0,3–0,7 МО/мл. Якщо в лікарні є свій протокол, працюйте за ним.',
        'The endovascular specialist chooses the dose. Heparin is also preferred when the patient is unstable, has severe kidney failure or may need the anticoagulant stopped quickly. UpToDate starts a continuous infusion with 80 units/kg once, no more than 10,000 units, then 18 units/kg an hour, no more than 2000 units an hour. Anti-Xa is checked 6 hours after the start and after every change of rate, with a target of 0.3–0.7 IU/mL. If the hospital has its own protocol, follow that.',
      ),
      sources: ['utd-endovenous', 'utd', 'utd-vte', 'utd-vte-start'],
    },
    {
      name: text('Алтеплаза через катетер у тромб', 'Alteplase through a catheter into the clot'),
      dose: text(
        'Починають з 1 мг/год і вводять 12–48 годин залежно від розміру тромба.',
        'Started at 1 mg/hour and run for 12–48 hours depending on the size of the clot.',
      ),
      note: text(
        'Лише в ендоваскулярного хірурга й під наглядом. Кожні 6–8 годин перевіряють фібриноген, гемоглобін, гематокрит і активований частковий тромбопластиновий час. Фібриноген нижчий за 1,5 г/л (150 мг/дл) або впав більш ніж удвічі — швидкість зменшують удвічі. Нижчий за 1 г/л (100 мг/дл) — інфузію зупиняють на годину й перевіряють знову.',
        'Only by an endovascular specialist and under close watch. Fibrinogen, haemoglobin, haematocrit and activated partial thromboplastin time are checked every 6–8 hours. Fibrinogen below 1.5 g/L (150 mg/dL) or down by more than half: halve the rate. Below 1 g/L (100 mg/dL): stop for an hour and check again.',
      ),
      sources: ['utd-endovenous'],
    },
    {
      name: text(
        'Алтеплаза в закупорений просвіт катетера',
        'Alteplase into a blocked catheter lumen',
      ),
      dose: text(
        '2 мг (1 мг/мл) у просвіт катетера на 30–120 хвилин для дорослого з масою від 30 кг. За потреби повторюють один раз.',
        '2 mg (1 mg/mL) into the lumen for 30–120 minutes in an adult of 30 kg or more. Repeated once if needed.',
      ),
      note: text(
        'Це відновлює прохідність катетера, а не лікує тромбоз вени.',
        'This reopens the catheter; it does not treat the clot in the vein.',
      ),
      sources: ['utd-catheter'],
    },
    {
      name: text('Клопідогрель після стентування', 'Clopidogrel after stenting'),
      dose: text(
        '300 мг всередину одноразово одразу після встановлення стента, далі 75 мг один раз на добу 90 днів.',
        '300 mg by mouth once straight after the stent, then 75 mg once a day for 90 days.',
      ),
      note: text(
        'Якщо тромба не було, додають ацетилсаліцилову кислоту 81 мг на добу. Якщо тромб був, разом із клопідогрелем дають антикоагулянт у повній дозі, а ацетилсаліцилову кислоту — вже після клопідогрелю. Трьох препаратів одночасно уникають. При тромбоцитах нижче 50 × 10⁹/л антиагреганти до антикоагулянта зазвичай не додають.',
        'If there was no clot, aspirin 81 mg a day is added. If there was one, clopidogrel is combined with a full-dose anticoagulant, and aspirin follows after clopidogrel. All three together are avoided. With platelets below 50 × 10⁹/L antiplatelet drugs are generally not added to an anticoagulant.',
      ),
      sources: ['utd-endovenous', 'utd-platelets'],
      drugId: 'clopidogrel',
    },
    {
      name: text('Дексаметазон', 'Dexamethasone'),
      dose: null,
      note: text(
        'Джерела говорять лише про «короткий курс у високій дозі» при невідкладному опроміненні стиснених дихальних шляхів. Після підтвердження лімфоми дозу бере обрана схема хіміотерапії.',
        'The sources speak only of a short high-dose course when compressed airways are irradiated as an emergency. Once lymphoma is confirmed, the chosen regimen sets the dose.',
      ),
      sources: ['utd'],
      drugId: 'dexamethasone',
    },
    {
      name: text('Метилпреднізолон', 'Methylprednisolone'),
      dose: null,
      note: text(
        'Показання ті самі, що й для дексаметазону. Якому глюкокортикоїду надати перевагу, джерела не кажуть.',
        'The indications are the same as for dexamethasone. The sources do not say which glucocorticoid to prefer.',
      ),
      sources: ['utd'],
      drugId: 'methylprednisolone',
    },
  ],
  escalate: [
    {
      text: text(
        'Реаніматолог і анестезіолог — негайно, якщо є стридор, задишка у спокої, сплутаність, сонливість, непритомність або низький тиск.',
        'Intensive care and an anaesthetist at once for stridor, breathlessness at rest, confusion, drowsiness, syncope or low blood pressure.',
      ),
      sources: ['utd', 'utd-airway'],
    },
    {
      text: text(
        'Ендоваскулярний хірург — при 3-му й 4-му ступенях, при тромбі у верхній порожнистій вені та коли симптоми не минають на лікуванні. Якщо його немає в лікарні, терміново домовляйтеся про переведення.',
        'An endovascular specialist for grades 3 and 4, for a clot in the superior vena cava and when symptoms persist on treatment. If there is none in the hospital, arrange an urgent transfer.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Кардіолог або кардіохірург — негайно при підозрі на тампонаду перикарда. Тахікардія через тампонаду вже є підставою для термінового дренування, навіть якщо тиск іще нормальний.',
        'A cardiologist or cardiac surgeon at once for suspected tamponade. A fast heart rate caused by tamponade already calls for urgent drainage, even while the blood pressure is normal.',
      ),
      sources: ['utd-tamponade'],
    },
    {
      text: text(
        'Торакальний хірург — для біопсії, жорсткої бронхоскопії та присутності на початку анестезії.',
        'A thoracic surgeon for the biopsy, for rigid bronchoscopy and to be present when anaesthesia starts.',
      ),
      sources: ['utd', 'utd-anaesthesia'],
    },
    {
      text: text(
        'Радіотерапевт — невідкладно, якщо дихальні шляхи тяжко стиснуто, а стент поставити неможливо.',
        'A radiation oncologist as an emergency when the airway is severely compressed and a stent is not possible.',
      ),
      sources: ['utd'],
    },
  ],
  avoid: [
    {
      text: text(
        'Не вкладайте хворого на спину «на хвилинку» для огляду, пункції чи знімка, якщо лежачи йому гірше.',
        'Do not lay the patient flat "just for a minute" for an examination, a puncture or a scan if lying down makes them worse.',
      ),
      sources: ['utd-anaesthesia'],
    },
    {
      text: text(
        'Не призначайте глюкокортикоїди «про всяк випадок» стабільному хворому без біопсії: можна втратити діагноз лімфоми.',
        'Do not give glucocorticoids "just in case" to a stable patient without a biopsy: the diagnosis of lymphoma can be lost.',
      ),
      sources: ['utd', 'apm'],
    },
    {
      text: text(
        'Не заспокоюйте задишку седативними засобами: глибока седація при такій пухлині може зупинити дихання.',
        'Do not treat breathlessness with sedatives: heavy sedation with such a mass can stop the breathing.',
      ),
      sources: ['utd-pmbl'],
    },
    {
      text: text(
        'Не вводьте у вену ураженої руки препарати, що спричиняють некроз тканин. Інші ліки можна вводити в її прохідну вену, якщо іншого доступу немає.',
        'Do not give drugs that cause tissue necrosis into a vein of the affected arm. Other drugs can go into a patent vein there if there is no other access.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Не перевантажуйте хворого рідиною, але й не зневоднюйте його сечогінними. Сечогінні дають за потреби; чи справді вони зменшують набряк при цьому синдромі, не доведено.',
        'Do not overload the patient with fluid, and do not dry them out with diuretics either. Diuretics are given as needed; whether they really reduce the swelling here is unproven.',
      ),
      sources: ['utd', 'cureus'],
    },
    {
      text: text(
        'Не видаляйте робочий і потрібний катетер лише через те, що навколо нього знайшли тромб.',
        'Do not remove a working line that is still needed just because a clot was found around it.',
      ),
      sources: ['utd-catheter', 'itac'],
    },
  ],
  monitoring: [
    {
      text: text(
        'Часто перевіряйте частоту дихання, насичення крові киснем, голос, свідомість, пульс і тиск. Новий стридор, сплутаність або низький тиск означають 4-й ступінь: одразу кличте реаніматолога.',
        'Check the breathing rate, oxygen saturation, voice, consciousness, pulse and blood pressure often. New stridor, confusion or low blood pressure mean grade 4: call intensive care at once.',
      ),
      sources: ['utd'],
    },
    {
      text: text(
        'Після стента симптоми зазвичай минають за 0–72 години. Якщо цього не сталося або набряк повернувся, шукайте тромб у стенті чи його зміщення.',
        'After a stent symptoms usually settle within 0–72 hours. If they do not, or the swelling returns, look for a clot in the stent or its displacement.',
      ),
      sources: ['cureus', 'utd'],
    },
    {
      text: text(
        'Після стентування стежте за кровотечею, болем у грудях, задишкою й тиском: рідко, але можливі розрив вени й тампонада. Після опромінення середостіння ризик розриву вищий.',
        'After stenting watch for bleeding, chest pain, breathlessness and the blood pressure: rupture of the vein and tamponade are rare but possible. Earlier radiotherapy to the mediastinum raises the risk of rupture.',
      ),
      sources: ['utd-endovenous', 'utd'],
    },
    {
      text: text(
        'Після дренування перикарда тримайте хворого на моніторі щонайменше 24–48 годин і повторіть ехокардіографію: рідина може накопичитися знову.',
        'After pericardial drainage keep the patient on a monitor for at least 24–48 hours and repeat the echocardiogram: the fluid can come back.',
      ),
      sources: ['utd-tamponade'],
    },
  ],
  prevention: [
    {
      text: text(
        'При первинній медіастинальній В-великоклітинній лімфомі британська настанова радить профілактичну дозу антикоагулянта, якщо тромбоцитів понад 50 × 10⁹/л: у дослідженні 156 хворих тромбози були у 28 %. Лікувальну дозу дають, коли тромбоз доведено. При самому лише стисненні вени її не призначають усім підряд, а вирішують окремо для кожного хворого.',
        'In primary mediastinal large B-cell lymphoma the British guideline recommends a prophylactic anticoagulant when platelets are above 50 × 10⁹/L: in a study of 156 patients 28% had thrombosis. The treatment dose is for proven thrombosis. For compression of the vein alone it is not given routinely but decided patient by patient.',
      ),
      grade: 'BSH 1C',
      sources: ['bsh'],
    },
    {
      text: text(
        'Сам лише центральний катетер не є підставою призначати антикоагулянт для профілактики. Ризик менший, якщо катетер стоїть у правій яремній вені, а його кінчик — на межі верхньої порожнистої вени й правого передсердя.',
        'A central line alone is not a reason to give a prophylactic anticoagulant. The risk is lower with a line in the right jugular vein and its tip where the superior vena cava meets the right atrium.',
      ),
      sources: ['itac', 'utd-catheter'],
    },
  ],
  remarks: [
    {
      text: text(
        'Стент чи балон. Стаття UpToDate про злоякісні пухлини зазвичай говорить про стент, а стаття про втручання на центральних венах радить спершу розширити вену балоном і ставити стент, лише якщо цього замало: стент може зміститися, а вена — розірватися. Обирає ендоваскулярний хірург.',
        'Stent or balloon. The UpToDate topic on malignancy usually speaks of a stent, while the one on central vein interventions advises balloon angioplasty first and a stent only if that is not enough: a stent can move and the vein can rupture. The endovascular specialist chooses.',
      ),
      sources: ['utd', 'utd-endovenous'],
    },
    {
      text: text(
        'Настанов на основі доказів саме щодо синдрому верхньої порожнистої вени немає. Порядок дій тут узято з UpToDate і звірено з двома оглядами (2022 і 2024 років) та настановами щодо лімфоми й тромбозу.',
        'There are no evidence-based guidelines on superior vena cava syndrome itself. The order of steps comes from UpToDate and was checked against two reviews (2022 and 2024) and guidelines on lymphoma and thrombosis.',
      ),
      sources: ['utd', 'cureus', 'apm'],
    },
    {
      text: text(
        'Глюкокортикоїди до біопсії. UpToDate та огляд 2024 року радять не давати їх, доки лімфому не підтверджено. Британська настанова щодо первинної медіастинальної лімфоми додає: якщо стан невідкладний, з глюкокортикоїдами не зволікають. Дози для такої ситуації жодне з прочитаних джерел не називає.',
        'Glucocorticoids before the biopsy. UpToDate and the 2024 review advise against them until lymphoma is confirmed. The British guideline on primary mediastinal lymphoma adds that they should not be withheld in a clinical emergency. None of the sources read gives a dose for this situation.',
      ),
      sources: ['utd', 'apm', 'bsh'],
    },
    {
      text: text(
        'Яка біопсія потрібна. Одна стаття UpToDate надає перевагу хірургічній біопсії, бо при первинній медіастинальній лімфомі товстоголкова часто захоплює лише фіброзну тканину. Британська настанова вважає, що товстоголкової часто достатньо.',
        'Which biopsy. One UpToDate topic prefers a surgical biopsy, because in primary mediastinal lymphoma a core often holds only fibrous tissue. The British guideline considers a core biopsy often adequate.',
      ),
      sources: ['utd-pmbl', 'utd-mass', 'bsh'],
    },
    {
      text: text(
        'Міорелаксанти й вентиляція з позитивним тиском. Традиційно їх уникають, але доказів, що вони погіршують стиснення трахеї, мало. У дослідженні 17 хворих просвіт трахеї під анестезією не зменшився, а огляд 2023 року вважає вентиляцію з довгим видихом прийнятною. Рішення за анестезіологом.',
        'Muscle relaxants and positive-pressure ventilation. They are traditionally avoided, but there is little evidence that they worsen compression of the trachea. In a study of 17 patients the airway did not narrow under anaesthesia, and a 2023 review considers ventilation with a long expiration acceptable. The anaesthetist decides.',
      ),
      sources: ['utd-anaesthesia', 'sarkiss'],
    },
    {
      text: text(
        'Який антикоагулянт обрати. Для тромбозу при пухлині UpToDate загалом надає перевагу апіксабану та подібним препаратам. Для тромбозу, пов’язаного з катетером, інша стаття UpToDate вважає прийнятними обидва варіанти, а міжнародна настанова 2022 року пропонує низькомолекулярний гепарин.',
        'Which anticoagulant. For cancer-related thrombosis in general UpToDate prefers apixaban and similar drugs. For catheter-related thrombosis another UpToDate topic accepts both options, and the 2022 international guideline suggests low-molecular-weight heparin.',
      ),
      sources: ['utd-vte', 'utd-catheter', 'itac'],
    },
    {
      text: text(
        'Нижня межа тромбоцитів для антикоагулянта: в одній статті UpToDate це 20 × 10⁹/л, в іншій — приблизно 25 × 10⁹/л. Тут узято обережнішу.',
        'The lowest platelet count for an anticoagulant is 20 × 10⁹/L in one UpToDate topic and about 25 × 10⁹/L in another. The more cautious one is used here.',
      ),
      sources: ['utd-vte', 'utd-platelets'],
    },
    {
      text: text(
        'В Україні алтеплаза зареєстрована лише у флаконах по 50 мг, а флаконів по 2 мг для катетерів немає. Урокінази в реєстрі немає взагалі. Нефракціонований гепарин для ін’єкцій зареєстрований. Дані Державного реєстру станом на 22.12.2026.',
        'In Ukraine alteplase is registered only in 50 mg vials; the 2 mg vials for catheters are not. Urokinase is not in the register at all. Unfractionated heparin for injection is registered. State Register data as of 22.12.2026.',
      ),
      sources: ['register'],
    },
  ],
  links: [
    {
      label: text('Синдром лізису пухлини', 'Tumour lysis syndrome'),
      to: routes.emergency('tumor-lysis'),
    },
    {
      label: text(
        'Первинна медіастинальна В-великоклітинна лімфома',
        'Primary mediastinal large B-cell lymphoma',
      ),
      to: routes.disease('primary-mediastinal-b-cell-lymphoma'),
    },
    {
      label: text('Лімфобластна лімфома', 'Lymphoblastic lymphoma'),
      to: routes.disease('lymphoblastic-lymphoma'),
    },
    {
      label: text('Гостра лімфобластна лейкемія', 'Acute lymphoblastic leukaemia'),
      to: routes.disease('acute-lymphoblastic-leukemia'),
    },
  ],
  articles: ['moz', 'uptodate', 'nccn', 'other'],
  sources: [
    {
      id: 'utd',
      name: 'UpToDate: Malignancy-related superior vena cava syndrome',
      url: 'https://www.uptodate.com/contents/malignancy-related-superior-vena-cava-syndrome',
      checkedOn: CHECKED,
      updatedOn: '2025-03-04',
    },
    {
      id: 'utd-anaesthesia',
      name: 'UpToDate: Anesthesia for patients with an anterior mediastinal mass',
      url: 'https://www.uptodate.com/contents/anesthesia-for-patients-with-an-anterior-mediastinal-mass',
      checkedOn: CHECKED,
      updatedOn: '2026-07-10',
    },
    {
      id: 'utd-catheter',
      name: 'UpToDate: Catheter-related upper extremity venous thrombosis in adults',
      url: 'https://www.uptodate.com/contents/catheter-related-upper-extremity-venous-thrombosis-in-adults',
      checkedOn: CHECKED,
      updatedOn: '2026-04-22',
    },
    {
      id: 'utd-mass',
      name: 'UpToDate: Approach to the adult patient with a mediastinal mass',
      url: 'https://www.uptodate.com/contents/approach-to-the-adult-patient-with-a-mediastinal-mass',
      checkedOn: CHECKED,
      updatedOn: '2026-01-27',
    },
    {
      id: 'utd-pmbl',
      name: 'UpToDate: Primary mediastinal large B cell lymphoma',
      url: 'https://www.uptodate.com/contents/primary-mediastinal-large-b-cell-lymphoma',
      checkedOn: CHECKED,
      updatedOn: '2026-11-19',
    },
    {
      id: 'utd-lbl',
      name: 'UpToDate: Clinical manifestations, pathologic features, and diagnosis of precursor T cell acute lymphoblastic leukemia/lymphoma',
      url: 'https://www.uptodate.com/contents/clinical-manifestations-pathologic-features-and-diagnosis-of-precursor-t-cell-acute-lymphoblastic-leukemia-lymphoma',
      checkedOn: CHECKED,
      updatedOn: '2025-08-18',
    },
    {
      id: 'utd-airway',
      name: 'UpToDate: Clinical presentation, diagnostic evaluation, and management of malignant central airway obstruction in adults',
      url: 'https://www.uptodate.com/contents/clinical-presentation-diagnostic-evaluation-and-management-of-malignant-central-airway-obstruction-in-adults',
      checkedOn: CHECKED,
      updatedOn: '2026-05-04',
    },
    {
      id: 'utd-tamponade',
      name: 'UpToDate: Cardiac tamponade',
      url: 'https://www.uptodate.com/contents/cardiac-tamponade',
      checkedOn: CHECKED,
      updatedOn: '2026-03-17',
    },
    {
      id: 'utd-pericardial',
      name: 'UpToDate: Pericardial disease associated with cancer: Management',
      url: 'https://www.uptodate.com/contents/pericardial-disease-associated-with-cancer-management',
      checkedOn: CHECKED,
      updatedOn: '2026-07-31',
    },
    {
      id: 'utd-endovenous',
      name: 'UpToDate: Endovenous intervention for thoracic central venous obstruction',
      url: 'https://www.uptodate.com/contents/endovenous-intervention-for-thoracic-central-venous-obstruction',
      checkedOn: CHECKED,
      updatedOn: '2026-05-29',
    },
    {
      id: 'utd-vte',
      name: 'UpToDate: Anticoagulation therapy for venous thromboembolism (lower extremity venous thrombosis and pulmonary embolism) in adult patients with malignancy',
      url: 'https://www.uptodate.com/contents/anticoagulation-therapy-for-venous-thromboembolism-lower-extremity-venous-thrombosis-and-pulmonary-embolism-in-adult-patients-with-malignancy',
      checkedOn: CHECKED,
      updatedOn: '2026-11-17',
    },
    {
      id: 'utd-vte-start',
      name: 'UpToDate: Venous thromboembolism: Initiation of anticoagulation',
      url: 'https://www.uptodate.com/contents/venous-thromboembolism-initiation-of-anticoagulation',
      checkedOn: CHECKED,
      updatedOn: '2026-11-18',
    },
    {
      id: 'utd-platelets',
      name: 'UpToDate: Anticoagulation in individuals with thrombocytopenia',
      url: 'https://www.uptodate.com/contents/anticoagulation-in-individuals-with-thrombocytopenia',
      checkedOn: CHECKED,
      updatedOn: '2026-02-23',
    },
    {
      id: 'bsh',
      name: 'BSH: The diagnosis and management of primary mediastinal B-cell lymphoma (Br J Haematol 2026)',
      url: 'https://onlinelibrary.wiley.com/doi/full/10.1111/bjh.70768',
      checkedOn: CHECKED,
      updatedOn: '2026-08-23',
    },
    {
      id: 'itac',
      name: 'ITAC: 2022 international clinical practice guidelines for venous thromboembolism in patients with cancer (Lancet Oncol 2022)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9236567/',
      checkedOn: CHECKED,
      updatedOn: '2022-07-01',
    },
    {
      id: 'apm',
      name: 'Chow R. et al. Management of malignant superior vena cava syndrome (Ann Palliat Med 2024)',
      url: 'https://apm.amegroups.org/article/view/123283/html',
      checkedOn: CHECKED,
      updatedOn: '2024-04-07',
    },
    {
      id: 'cureus',
      name: 'Patriarcheas V. et al. Malignant superior vena cava syndrome: state of the art (Cureus 2022)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8727327/',
      checkedOn: CHECKED,
      updatedOn: '2022-01-04',
    },
    {
      id: 'sarkiss',
      name: 'Sarkiss M., Jimenez C.A. The evolution of anesthesia management of patients with anterior mediastinal mass (Mediastinum 2023)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10226893/',
      checkedOn: CHECKED,
      updatedOn: '2023-03-06',
    },
    {
      id: 'register',
      name: 'Державний реєстр лікарських засобів України, відкриті дані (reestr.csv)',
      url: 'https://data.gov.ua/dataset/fded13b8-4e2c-4c48-bf14-65d0e3106463',
      checkedOn: CHECKED,
    },
  ],
}

export default entry
