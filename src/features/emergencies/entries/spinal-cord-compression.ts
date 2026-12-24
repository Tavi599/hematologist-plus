import { routes } from '../../../app/routes'
import { text, type Emergency } from '../types'

const entry: Emergency = {
  id: 'spinal-cord-compression',
  group: 'mass-effect',
  title: text('Здавлення спинного мозку пухлиною', 'Malignant spinal cord compression'),
  summary: text(
    'Пухлина проростає в хребтовий канал і тисне на спинний мозок або на корінці кінського хвоста. Спершу болить спина, потім слабшають ноги, німіє тіло, порушується сечовипускання. Рахунок іде на години: хворий, який ще ходить, найімовірніше ходитиме й після лікування, а втрачена хода повертається далеко не завжди.',
    'Tumour grows into the spinal canal and presses on the spinal cord or on the roots of the cauda equina. Back pain comes first, then leg weakness, numbness and trouble passing urine. Hours count: a patient who can still walk will most likely walk after treatment, while lost walking often does not come back.',
  ),
  keywords: [
    'здавлення спинного мозку',
    'компресія спинного мозку',
    'епідуральна компресія',
    'кінський хвіст',
    'синдром кінського хвоста',
    'біль у спині',
    'парапарез',
    'параплегія',
    'затримка сечі',
    'нестабільність хребта',
    'плазмоцитома',
    'SINS',
    'MSCC',
    'ESCC',
    'spinal cord compression',
    'cauda equina',
    'epidural compression',
    'paraparesis',
    'vertebral fracture',
  ],
  suspect: [
    {
      text: text(
        'Біль у спині в хворого на мієлому, лімфому чи іншу пухлину. Він є у 80–95 % хворих на момент діагнозу і в середньому на сім тижнів випереджає решту неврологічних симптомів. Якщо почати лікування вже тоді, шанси зберегти рух найкращі.',
        'Back pain in a patient with myeloma, lymphoma or another cancer. It is present in 80–95% of patients at diagnosis and comes on average seven weeks before the other neurological symptoms. Treatment started at that stage gives the best chance of keeping movement.',
      ),
      sources: ['utd-dx'],
    },
    {
      text: text(
        'Насторожує біль, який не вщухає й наростає, будить уночі, сильніший лежачи, посилюється від кашлю, чхання чи натужування, оперізує грудну клітку або віддає в ногу. Біль у грудному відділі підозріліший за біль у попереку, бо доброякісні причини частіше бувають у шийному й поперековому відділах.',
        'Warning features: pain that does not let up and keeps growing, wakes the patient at night, is worse lying down, worsens on coughing, sneezing or straining, wraps around the chest or shoots into a leg. Thoracic pain is more suspicious than low back pain, because benign causes sit more often in the neck and lumbar spine.',
      ),
      sources: ['utd-dx', 'nice'],
    },
    {
      text: text(
        'Біль, який виникає лише від рухів, сидіння чи стояння, означає, що хребет може бути нестабільним. Раптове різке посилення болю буває при переломі хребця.',
        'Pain that comes only with movement, sitting or standing means the spine may be unstable. A sudden sharp worsening may be a vertebral fracture.',
      ),
      sources: ['utd-dx'],
    },
    {
      text: text(
        'Слабкість у ногах, хитка хода, оніміння чи поколювання. Слабкість — це вже пізня ознака: далі хворий перестає ходити, а потім настає параліч. Хитка хода разом із болем у спині підозріла навіть тоді, коли чутливість не порушена.',
        'Leg weakness, unsteady gait, numbness or tingling. Weakness is already a late sign: next the patient stops walking, then comes paralysis. An unsteady gait with back pain is suspicious even when sensation is normal.',
      ),
      sources: ['utd-dx'],
    },
    {
      text: text(
        'Затримка сечі, нетримання сечі або калу, закреп. Зазвичай це пізні ознаки, і найчастіше буває затримка сечі. Якщо здавлено нижній кінець спинного мозку, вони можуть з’явитися рано, майже без слабкості в ногах.',
        'Urinary retention, urinary or faecal incontinence, constipation. These are usually late signs, and retention is the commonest. When the lowest end of the cord is compressed, they may come early, with almost no leg weakness.',
      ),
      sources: ['utd-dx', 'bsh'],
    },
    {
      text: text(
        'Кінський хвіст здавлюється, коли пухлина розташована нижче кінця спинного мозку, тобто нижче першого поперекового хребця. Тоді болять одна або обидві ноги, слабкість нерівномірна, рефлекси зникають, німіють промежина й сідниці.',
        'The cauda equina is compressed when the tumour lies below the end of the cord, that is below the first lumbar vertebra. Then one or both legs hurt, the weakness is patchy, reflexes are lost, and the perineum and buttocks go numb.',
      ),
      sources: ['utd-dx'],
    },
    {
      text: text(
        'При мієломі здавлення буває приблизно у 5 % хворих, і нерідко саме з нього хвороба й починається. Лімфома може прорости в канал через отвори між хребцями, не руйнуючи кістки.',
        'In myeloma, compression happens in about 5% of patients, and it is not rarely the first sign of the disease. Lymphoma can enter the canal through the openings between the vertebrae without destroying bone.',
      ),
      sources: ['bsh', 'utd-dx', 'utd-nhl'],
    },
  ],
  criteria: [
    {
      text: text(
        'Діагноз ставлять за магнітно-резонансною томографією: видно пухлину, яка вдавлює оболонку спинного мозку. Скарг при цьому може ще не бути.',
        'The diagnosis is made on magnetic resonance imaging: tumour is seen indenting the sac around the cord. There may be no symptoms yet.',
      ),
      sources: ['utd-dx'],
    },
    {
      text: text(
        'Ступінь 1, легкий: пухлина вийшла в канал, але спинного мозку не зміщує. Ступінь 2, тяжкий: вона зміщує або стискає спинний мозок, проте спинномозкову рідину навколо нього ще видно. Ступінь 3, тяжкий: спинний мозок стиснуто так, що рідини навколо нього вже не видно.',
        'Grade 1, low: tumour has entered the canal but does not displace the cord. Grade 2, high: it displaces or compresses the cord, yet cerebrospinal fluid is still seen around it. Grade 3, high: the cord is squeezed so that no fluid is seen around it.',
      ),
      sources: ['utd-dx', 'utd-tx'],
    },
    {
      text: text(
        'Стабільність хребта оцінюють за шкалою SINS (Spine Instability Neoplastic Score). Бали додають за шістьма ознаками: місце ураження (0–3), біль від рухів і навантаження (0–3), характер руйнування кістки (0–2), зміщення або деформація (0–4), просідання хребця (0–3), ураження суглобів і ніжок хребця (0–3).',
        'Spinal stability is scored with SINS (Spine Instability Neoplastic Score). Points are added for six features: site (0–3), pain on movement and loading (0–3), type of bone destruction (0–2), displacement or deformity (0–4), vertebral collapse (0–3), involvement of the facet joints and pedicles (0–3).',
      ),
      sources: ['utd-dx'],
    },
    {
      text: text(
        'SINS 0–6 — хребет стабільний. 7–12 — може стати нестабільним. 13–18 — нестабільний. Від 7 балів потрібна консультація спінального хірурга. Якщо болить від рухів, вважайте хребет нестабільним, хоч би що показали знімки, доки не доведено протилежне.',
        'SINS 0–6: the spine is stable. 7–12: it may become unstable. 13–18: it is unstable. From 7 points a spinal surgeon must be consulted. If movement hurts, treat the spine as unstable whatever the images show, until proved otherwise.',
      ),
      sources: ['utd-dx', 'utd-tx'],
    },
  ],
  workup: [
    {
      text: text(
        'Магнітно-резонансна томографія всього хребта, без контрасту і з контрастом: якнайшвидше й не пізніше ніж за 24 години. Одного болючого відділу мало: приблизно в третини хворих вогнищ у каналі кілька, а місце здавлення може бути на кілька хребців вище, ніж здається при огляді.',
        'Magnetic resonance imaging of the whole spine, without and with contrast: as soon as possible and within 24 hours. The painful part alone is not enough: about a third of patients have several deposits in the canal, and the compression may lie several vertebrae higher than the examination suggests.',
      ),
      sources: ['utd-dx', 'nice'],
    },
    {
      text: text(
        'Якщо магнітно-резонансна томографія протипоказана або недоступна, терміново зробіть комп’ютерну томографію хребта. Комп’ютерну томографію з контрастом у спинномозковий канал роблять лише там, де поруч є нейрохірург, бо після неї зрідка настає погіршення.',
        'If magnetic resonance imaging is contraindicated or unavailable, do an urgent computed tomography of the spine. Computed tomography with contrast injected into the spinal canal is done only where a neurosurgeon is at hand, because patients occasionally get worse after it.',
      ),
      sources: ['nice', 'bsh', 'utd-dx'],
    },
    {
      text: text(
        'Після сечовипускання перевірте ультразвуком, скільки сечі лишилося в міхурі. Так можна помітити затримку сечі, на яку хворий не скаржиться.',
        'After the patient passes urine, check with ultrasound how much is left in the bladder. This picks up retention the patient does not complain of.',
      ),
      sources: ['utd-dx', 'utd-tx'],
    },
    {
      text: text(
        'Загальний аналіз крові, кальцій, креатинін, глюкоза. Від тромбоцитів залежить, чи можна давати еноксапарин, від креатиніну — його доза, а глюкоза зростатиме на дексаметазоні.',
        'Full blood count, calcium, creatinine, glucose. Platelets decide whether enoxaparin is possible, creatinine decides its dose, and glucose will rise on dexamethasone.',
      ),
      sources: ['utd-mm', 'utd-vte', 'nice'],
    },
    {
      text: text(
        'Якщо діагнозу ще немає, а знімки схожі на мієлому, візьміть кров на електрофорез з імунофіксацією, вільні легкі ланцюги й кількість імуноглобулінів. Результат може підказати діагноз ще до біопсії.',
        'If there is no diagnosis yet and the images look like myeloma, send blood for electrophoresis with immunofixation, free light chains and immunoglobulin levels. The result may point to the diagnosis before the biopsy does.',
      ),
      sources: ['utd-mm'],
    },
    {
      text: text(
        'Комп’ютерна томографія грудної клітки, живота й таза з контрастом або позитронно-емісійна томографія. Вона показує поширення пухлини і місце, звідки найлегше взяти біопсію.',
        'Computed tomography of the chest, abdomen and pelvis with contrast, or positron emission tomography. It shows how far the tumour has spread and where a biopsy is easiest.',
      ),
      sources: ['utd-dx', 'utd-tx'],
    },
    {
      text: text(
        'Подумайте й про інші причини: епідуральний абсцес при гарячці чи інфекції, епідуральну гематому при порушеному згортанні крові або на антикоагулянтах, килу диска, перелом через остеопороз. Їх зазвичай видно на магнітно-резонансній томографії, але абсцес інколи доводиться підтверджувати біопсією.',
        'Think of other causes too: epidural abscess with fever or infection, epidural haematoma with a clotting disorder or on anticoagulants, a slipped disc, an osteoporotic fracture. Magnetic resonance imaging usually shows them, but an abscess sometimes has to be confirmed by biopsy.',
      ),
      sources: ['utd-dx'],
    },
  ],
  algorithm: [
    {
      id: 'recognise',
      title: text(
        'Запідозріть здавлення й одразу огляньте хворого',
        'Suspect compression and examine the patient at once',
      ),
      timing: text('негайно', 'at once'),
      actions: [
        {
          text: text(
            'Якщо у хворого з пухлиною болить спина і є слабкість, оніміння або порушення сечовипускання, це невідкладний стан. Одразу повідомте гематолога, спінального хірурга чи нейрохірурга та променевого терапевта.',
            'If a patient with cancer has back pain with weakness, numbness or trouble passing urine, this is an emergency. Tell the haematologist, the spinal surgeon or neurosurgeon and the radiation oncologist at once.',
          ),
          sources: ['nice', 'bsh'],
        },
        {
          text: text(
            'Перевірте силу. Попросіть лежачи підняти кожну ногу, зігнути коліно, потягнути стопу на себе. При здавленні спинного мозку саме ці рухи слабшають першими, зазвичай з обох боків. Запишіть, чи може хворий підняти ногу над ліжком: якщо ні, прогноз гірший.',
            'Test strength. Ask the patient, lying down, to lift each leg, bend the knee and pull the foot up. In cord compression these movements weaken first, usually on both sides. Write down whether the leg can be lifted off the bed: if not, the outlook is worse.',
          ),
          sources: ['utd-dx', 'utd-tx'],
        },
        {
          text: text(
            'Попросіть встати й пройтися, інакше легку слабкість і хиткість можна пропустити. Не робіть цього, якщо слабкість велика або рухи спричиняють сильний біль.',
            'Ask the patient to stand and walk, or mild weakness and unsteadiness may be missed. Do not do this if the weakness is marked or movement causes severe pain.',
          ),
          sources: ['utd-dx'],
        },
        {
          text: text(
            'Перевірте чутливість голкою від стоп догори і знайдіть межу, вище якої хворий відчуває нормально. Окремо перевірте промежину. Здавлення зазвичай на 1–5 хребців вище за цю межу.',
            'Test pinprick from the feet upwards and find the level above which it feels normal. Test the perineum separately. The compression usually lies 1–5 vertebrae above that level.',
          ),
          sources: ['utd-dx'],
        },
        {
          text: text(
            'Перевірте рефлекси. Жваві рефлекси на ногах і розгинання великого пальця при подразненні підошви вказують на спинний мозок, а втрачені рефлекси — на кінський хвіст.',
            'Test the reflexes. Brisk leg reflexes and an upgoing big toe on stroking the sole point to the cord; lost reflexes point to the cauda equina.',
          ),
          sources: ['utd-dx'],
        },
        {
          text: text(
            'Запишіть час огляду, силу в ногах, чи ходить хворий і коли перестав ходити. Від цього залежать терміновість і прогноз.',
            'Record the time of the examination, leg strength, whether the patient walks and when walking was lost. Urgency and outlook depend on it.',
          ),
          sources: ['utd-tx', 'nice'],
        },
      ],
    },
    {
      id: 'protect',
      title: text(
        'Знеболте й вирішіть, чи потрібен суворий постільний режим',
        'Relieve pain and decide whether strict bed rest is needed',
      ),
      timing: text('негайно, ще до томографії', 'at once, before imaging'),
      actions: [
        {
          text: text(
            'Знеболюйте одразу, не чекаючи обстежень. Препарат і дозу добирайте за силою болю. Багатьом хворим потрібен опіоїд, інакше вони не витримають огляду й томографії.',
            'Give pain relief at once, without waiting for tests. Choose the drug and dose by how bad the pain is. Many patients need an opioid, or they cannot bear the examination and the scan.',
          ),
          sources: ['nice', 'utd-tx'],
        },
      ],
      branches: [
        {
          condition: text(
            'Є слабкість, оніміння чи інші неврологічні ознаки, і хребет може бути нестабільним',
            'There is weakness, numbness or another neurological sign, and the spine may be unstable',
          ),
          actions: [
            {
              text: text(
                'Знерухомте хворого без зволікання, зокрема на час перевезення. Він має лежати на спині рівно або з трохи піднятим узголів’ям, щоб хребет не ніс ваги тіла.',
                'Immobilise the patient without delay, including during transfer. The patient lies on the back, flat or with the head slightly raised, so that the spine does not bear weight.',
              ),
              sources: ['nice', 'utd-tx'],
            },
            {
              text: text(
                'За 24 години отримайте пораду спеціаліста щодо стабільності хребта, щоб не тримати хворого лежачи довше, ніж треба.',
                'Get specialist advice on spinal stability within 24 hours, so that the patient is not kept lying longer than needed.',
              ),
              sources: ['nice'],
            },
          ],
          next: 'steroids',
        },
        {
          condition: text(
            'Неврологічних ознак немає, але рухи спричиняють помірний або сильний біль',
            'There are no neurological signs, but movement causes moderate or severe pain',
          ),
          actions: [
            {
              text: text(
                'Знерухомлення слід розглянути і тут. UpToDate радить вважати такий хребет нестабільним, доки не доведено протилежне.',
                'Immobilisation should be considered here too. UpToDate advises treating such a spine as unstable until proved otherwise.',
              ),
              sources: ['nice', 'utd-tx'],
            },
          ],
          next: 'steroids',
        },
        {
          condition: text('Ознак нестабільності немає', 'There are no signs of instability'),
          actions: [
            {
              text: text(
                'Укладати хворого в ліжко зазвичай не потрібно. Якщо хребет не є явно нестабільним, рухи не погіршать неврологічного стану.',
                'There is usually no need to confine the patient to bed. Unless the spine is grossly unstable, movement will not worsen the neurological state.',
              ),
              sources: ['utd-tx'],
            },
          ],
          next: 'steroids',
        },
      ],
    },
    {
      id: 'steroids',
      title: text(
        'Вирішіть, чи давати дексаметазон уже зараз',
        'Decide whether to give dexamethasone now',
      ),
      timing: text(
        'при неврологічних ознаках якнайшвидше',
        'as soon as possible if there are neurological signs',
      ),
      actions: [
        {
          text: text(
            'Дексаметазон зменшує набряк спинного мозку і за кілька годин полегшує біль, а клітини лімфоми й мієломи ще й убиває. Він дає час до опромінення чи операції, але не замінює їх. Через ту саму протипухлинну дію він може завадити біопсії, якщо діагнозу ще немає.',
            'Dexamethasone reduces swelling of the cord and eases pain within hours, and it also kills lymphoma and myeloma cells. It buys time until radiotherapy or surgery but does not replace them. The same anti-tumour action can spoil a biopsy if there is no diagnosis yet.',
          ),
          sources: ['utd-tx', 'nice', 'utd-nhl'],
        },
      ],
      branches: [
        {
          condition: text(
            'Є слабкість, оніміння або порушення сечовипускання',
            'There is weakness, numbness or trouble passing urine',
          ),
          actions: [
            {
              text: text(
                'Уведіть дексаметазон 10 мг у вену, далі давайте 16 мг на добу всередину, поділивши на кілька прийомів. NICE радить почати одразу з 16 мг всередину або рівноцінної дози у вену, а далі по 16 мг на добу до операції чи опромінення.',
                'Give dexamethasone 10 mg intravenously, then 16 mg a day by mouth in divided doses. NICE advises starting straight away with 16 mg by mouth, or the equivalent dose by injection, and then 16 mg a day until surgery or radiotherapy.',
              ),
              grade: 'UpToDate 2C',
              sources: ['utd-tx', 'nice'],
            },
            {
              text: text(
                'Якщо діагнозу ще немає, а підозра на лімфому чи мієлому є, порадьтеся з гематологом, перш ніж уводити, але негайно, телефоном. Зберегти рух і чутливість важливіше, ніж отримати ідеальну біопсію.',
                'If there is no diagnosis yet and lymphoma or myeloma is suspected, speak to the haematologist before giving it, but immediately, by phone. Keeping movement and sensation matters more than a perfect biopsy.',
              ),
              sources: ['nice', 'utd-dx'],
            },
          ],
          next: 'mri',
        },
        {
          condition: text(
            'Діагноз пухлини крові підтверджено',
            'A blood cancer has been confirmed',
          ),
          actions: [
            {
              text: text(
                'Якщо це не мієлома, дайте 16 мг дексаметазону всередину або рівноцінну дозу у вену якнайшвидше, навіть якщо неврологічних ознак немає. Подальші дози узгодьте з гематологом.',
                'If it is not myeloma, give 16 mg of dexamethasone by mouth, or the equivalent dose by injection, as soon as possible, even without neurological signs. Agree further doses with the haematologist.',
              ),
              sources: ['nice'],
            },
            {
              text: text(
                'При мієломі в нашому відділенні дають вищу дозу: 40 мг на добу 4 дні, щойно запідозрили здавлення. Так радить і британська настанова 2011 року. Дозу погодьте з гематологом.',
                'In myeloma our department gives a higher dose: 40 mg a day for 4 days as soon as compression is suspected. The 2011 British guideline advises the same. Agree the dose with the haematologist.',
              ),
              sources: ['bsh'],
            },
          ],
          next: 'mri',
        },
        {
          condition: text(
            'Неврологічних ознак немає, але є сильний біль від здавлення',
            'There are no neurological signs, but there is severe pain from the compression',
          ),
          actions: [
            {
              text: text(
                'UpToDate пропонує ту саму схему, що й при неврологічних ознаках: дексаметазон 10 мг у вену, далі 16 мг на добу всередину за кілька прийомів. NICE дозволяє це розглянути. При підтвердженій мієломі дозу беріть із попередньої гілки. Якщо діагнозу ще немає, а лімфома чи мієлома можлива, спершу порадьтеся з гематологом.',
                'UpToDate suggests the same regimen as with neurological signs: dexamethasone 10 mg intravenously, then 16 mg a day by mouth in divided doses. NICE allows it to be considered. In confirmed myeloma use the dose from the branch above. If there is no diagnosis yet and lymphoma or myeloma is possible, speak to the haematologist first.',
              ),
              grade: 'UpToDate 2C',
              sources: ['utd-tx', 'nice'],
            },
          ],
          next: 'mri',
        },
        {
          condition: text(
            'Лімфому чи мієлому лише підозрюють, неврологічних ознак немає',
            'Lymphoma or myeloma is only suspected, and there are no neurological signs',
          ),
          actions: [
            {
              text: text(
                'Не давайте дексаметазону, доки не порадитеся з гематологом. По змозі спершу візьміть біопсію: після глюкокортикоїдів пухлина може зменшитися, і діагноз не вдасться поставити.',
                'Do not give dexamethasone until you have spoken to the haematologist. Take the biopsy first if at all possible: after glucocorticoids the tumour may shrink and the diagnosis may be lost.',
              ),
              sources: ['nice', 'utd-nhl'],
            },
          ],
          next: 'mri',
        },
      ],
    },
    {
      id: 'mri',
      title: text('Зробіть томографію всього хребта', 'Image the whole spine'),
      timing: text('якнайшвидше, до 24 годин', 'as soon as possible, within 24 hours'),
      actions: [
        {
          text: text(
            'Організуйте магнітно-резонансну томографію всього хребта. Якщо у вашій лікарні її немає, переведіть хворого туди, де є. Уночі її роблять тоді, коли від результату залежить негайне лікування.',
            'Arrange magnetic resonance imaging of the whole spine. If your hospital has none, transfer the patient to one that does. It is done at night when immediate treatment depends on the result.',
          ),
          sources: ['nice', 'utd-dx'],
        },
        {
          text: text(
            'Якщо хворий не може лежати через біль, спершу краще знеболте. Доза дексаметазону теж може зняти біль настільки, що обстеження вдасться. Інколи потрібен наркоз.',
            'If pain keeps the patient from lying still, improve the pain relief first. A dose of dexamethasone may also ease the pain enough for the scan. Sometimes general anaesthesia is needed.',
          ),
          sources: ['utd-dx'],
        },
        {
          text: text(
            'Якщо здавлення не підтвердилося й метастазів у хребті немає, дексаметазон скасуйте. Після такого короткого курсу дозу поступово знижувати не треба.',
            'If compression and spinal tumour are ruled out, stop dexamethasone. After such a short course the dose need not be tapered.',
          ),
          sources: ['nice'],
        },
      ],
    },
    {
      id: 'decide',
      title: text(
        'Разом із хірургом оцініть стабільність хребта і причину здавлення',
        'Assess spinal stability and the cause of compression with the surgeon',
      ),
      timing: text('щойно готові знімки', 'as soon as the images are ready'),
      actions: [
        {
          text: text(
            'Порахуйте бали за шкалою SINS і покажіть знімки спінальному хірургу, якщо їх 7 або більше чи якщо болить від рухів.',
            'Work out the SINS score and show the images to a spinal surgeon if it is 7 or more, or if movement hurts.',
          ),
          sources: ['utd-tx'],
        },
        {
          text: text(
            'З’ясуйте, що саме тисне на спинний мозок: м’яка пухлина чи уламок кістки. М’яку пухлину при мієломі й лімфомі опромінюють, а уламок кістки опромінення не прибере, тут потрібна операція.',
            'Find out what presses on the cord: soft tumour or a bone fragment. Soft tumour in myeloma and lymphoma is irradiated; radiotherapy will not remove a bone fragment, and that needs surgery.',
          ),
          sources: ['bsh', 'imwg', 'emn'],
        },
      ],
      branches: [
        {
          condition: text('Діагноз пухлини вже відомий', 'The cancer diagnosis is already known'),
          actions: [
            {
              text: text(
                'Якщо вогнище виглядає типово, біопсія зазвичай не потрібна. Одразу переходьте до лікування.',
                'If the lesion looks typical, a biopsy is usually not needed. Go straight to treatment.',
              ),
              sources: ['utd-dx'],
            },
          ],
          next: 'treat',
        },
        {
          condition: text(
            'Це перший прояв хвороби, діагнозу немає',
            'This is the first sign of the disease, with no diagnosis',
          ),
          actions: [
            {
              text: text(
                'Потрібна тканина пухлини, бо мієлому й лімфому здебільшого лікують без операції на хребті.',
                'Tumour tissue is needed, because myeloma and lymphoma are mostly treated without spinal surgery.',
              ),
              sources: ['utd-dx', 'utd-tx'],
            },
          ],
          next: 'biopsy',
        },
      ],
    },
    {
      id: 'biopsy',
      title: text(
        'Якщо діагнозу немає, отримайте тканину, не втрачаючи часу',
        'If there is no diagnosis, get tissue without losing time',
      ),
      timing: text('терміново', 'urgently'),
      actions: [
        {
          text: text(
            'Беріть тканину там, де найлегше: з лімфовузла, м’якої пухлини або хребця. Потрібна біопсія товстою голкою, а краще цілий лімфовузол. Для діагнозу лімфоми пункції тонкою голкою недостатньо.',
            'Take tissue where it is easiest: a lymph node, a soft-tissue mass or the vertebra. A core needle biopsy is needed, or better a whole lymph node. Fine needle aspiration is not enough to diagnose lymphoma.',
          ),
          sources: ['utd-tx', 'utd-nhl'],
        },
        {
          text: text(
            'Попередьте патоморфолога, що відповідь потрібна терміново.',
            'Warn the pathologist that the answer is needed urgently.',
          ),
          sources: ['utd-dx'],
        },
      ],
      branches: [
        {
          condition: text(
            'Слабкість чи інші неврологічні ознаки значні або наростають',
            'Weakness or other neurological signs are marked or getting worse',
          ),
          actions: [
            {
              text: text(
                'Не чекайте на діагноз. UpToDate радить терміново звільнити спинний мозок хірургічно, а тканину взяти під час операції. Такі хворі можуть швидко втратити рух навіть на високих дозах дексаметазону.',
                'Do not wait for the diagnosis. UpToDate advises urgent surgical decompression, with tissue taken during the operation. Such patients can quickly lose movement even on high-dose dexamethasone.',
              ),
              sources: ['utd-dx', 'utd-tx'],
            },
          ],
          next: 'treat',
        },
        {
          condition: text(
            'Здавлення тяжке (ступінь 2–3), але неврологічних ознак немає, і дуже схоже на лімфому чи мієлому',
            'Compression is severe (grade 2–3) but there are no neurological signs, and it looks very much like lymphoma or myeloma',
          ),
          actions: [
            {
              text: text(
                'Обговоріть із хірургом і рентгенологом термінову біопсію товстою голкою. Якщо діагноз підтвердиться, хворий може уникнути непотрібної операції.',
                'Discuss an urgent core needle biopsy with the surgeon and the radiologist. If the diagnosis is confirmed, the patient may be spared an unnecessary operation.',
              ),
              sources: ['utd-dx'],
            },
          ],
          next: 'treat',
        },
        {
          condition: text(
            'Здавлення легке (ступінь 1), неврологічний стан стабільний',
            'Compression is mild (grade 1) and the neurological state is stable',
          ),
          actions: [
            {
              text: text(
                'Спершу біопсія, потім остаточний вибір лікування.',
                'Biopsy first, then the final choice of treatment.',
              ),
              sources: ['utd-dx', 'nice'],
            },
          ],
          next: 'treat',
        },
      ],
    },
    {
      id: 'treat',
      title: text(
        'Почніть лікування, яке звільнить спинний мозок',
        'Start the treatment that frees the cord',
      ),
      timing: text(
        'опромінення — до 24 годин після рішення',
        'radiotherapy within 24 hours of the decision',
      ),
      actions: [
        {
          text: text(
            'Мієлома й лімфома дуже чутливі до опромінення. Тому, на відміну від багатьох інших пухлин, операція потрібна не всім, навіть коли здавлення тяжке.',
            'Myeloma and lymphoma are very sensitive to radiation. So, unlike in many other cancers, not everyone needs surgery, even when compression is severe.',
          ),
          sources: ['utd-tx'],
        },
      ],
      branches: [
        {
          condition: text(
            'Мієлома або лімфома, хребет стабільний, уламків кістки в каналі немає',
            'Myeloma or lymphoma, a stable spine, no bone fragments in the canal',
          ),
          actions: [
            {
              text: text(
                'Терміново почніть опромінення. Коли прогноз добрий, UpToDate радить 30 Гр за 10 сеансів, британська настанова щодо мієломи — так само. Довший курс надійніше стримує пухлину.',
                'Start radiotherapy urgently. When the outlook is good, UpToDate advises 30 Gy in 10 fractions, and so does the British myeloma guideline. A longer course controls the tumour more reliably.',
              ),
              grade: 'UpToDate 2C, BSH B',
              sources: ['utd-tx', 'bsh', 'nice'],
            },
            {
              text: text(
                'Якщо очікувана тривалість життя не більша за 3–6 місяців, радять короткий курс: до 5 сеансів, наприклад 5 разів по 4 Гр. Коли вона не більша за 3 місяці, можна обмежитися одним сеансом 8 Гр.',
                'If life expectancy is no more than 3–6 months, a short course is advised: up to 5 fractions, for example 4 Gy five times. If it is no more than 3 months, a single 8 Gy fraction can be enough.',
              ),
              grade: 'UpToDate 2B',
              sources: ['utd-tx'],
            },
            {
              text: text(
                'NICE не радить термінового опромінення, якщо повний параліч триває вже 2 тижні або довше, а біль добре знято, а також якщо загальний прогноз поганий.',
                'NICE does not advise urgent radiotherapy when paralysis has been complete for 2 weeks or longer and pain is well controlled, or when the overall outlook is poor.',
              ),
              sources: ['nice'],
            },
            {
              text: text(
                'Одночасно готуйте лікування самої хвороби. При мієломі його не відкладають через опромінення. При лімфомі інколи починають саме з хіміотерапії, бо пухлина швидко на неї відповідає, але це вирішують для кожного хворого окремо.',
                'Prepare treatment of the disease itself at the same time. In myeloma it is not delayed because of radiotherapy. In lymphoma chemotherapy is sometimes given first, because the tumour responds to it fast, but this is decided patient by patient.',
              ),
              sources: ['nccn', 'bsh', 'utd-tx'],
            },
            {
              text: text(
                'Якщо плануєте збирати стовбурові клітини, скажіть про це променевому терапевту: опромінення хребта може погіршити збір.',
                'If stem cell collection is planned, tell the radiation oncologist: irradiating the spine may make the collection poorer.',
              ),
              sources: ['nice'],
            },
          ],
          next: 'care',
        },
        {
          condition: text(
            'Хребет нестабільний або на спинний мозок тисне уламок кістки',
            'The spine is unstable, or a bone fragment presses on the cord',
          ),
          actions: [
            {
              text: text(
                'Нестабільний хребет треба закріпити, хоч би яка була пухлина: опромінення не зніме болю від нестабільності. Якщо тисне уламок кістки, хірург ще й звільняє від нього спинний мозок. Коли хворий відновиться після операції, це місце опромінюють.',
                'An unstable spine has to be fixed whatever the tumour: radiotherapy will not relieve pain from instability. If a bone fragment presses on the cord, the surgeon also frees the cord. The site is irradiated once the patient has recovered from surgery.',
              ),
              sources: ['utd-tx', 'bsh', 'imwg', 'nice'],
            },
            {
              text: text(
                'Якщо неврологічні ознаки вже є, оперують якнайшвидше. Якщо ліки не знімають болю від рухів, хребет закріплюють навіть тоді, коли параліч уже, ймовірно, незворотний.',
                'If there are already neurological signs, surgery is done as soon as possible. If drugs do not control the pain on movement, the spine is fixed even when the paralysis is probably irreversible.',
              ),
              sources: ['nice'],
            },
            {
              text: text(
                'Якщо операція неможлива, хребет фіксують корсетом або іншою зовнішньою опорою.',
                'If surgery is not possible, the spine is held with a brace or another external support.',
              ),
              sources: ['nice', 'utd-tx'],
            },
          ],
          next: 'care',
        },
        {
          condition: text(
            'Це місце вже опромінювали, або під час опромінення стає гірше',
            'This site has been irradiated before, or the patient gets worse during radiotherapy',
          ),
          actions: [
            {
              text: text(
                'Терміново обговоріть із хірургом операцію, а з променевим терапевтом — повторне опромінення, краще стереотаксичне, тобто точно спрямоване високою дозою.',
                'Discuss surgery with the surgeon urgently, and repeat radiotherapy with the radiation oncologist, preferably stereotactic, that is a precisely aimed high dose.',
              ),
              sources: ['utd-tx'],
            },
          ],
          next: 'care',
        },
      ],
    },
    {
      id: 'care',
      title: text(
        'Запобігайте тромбозу, затримці сечі, закрепу й пролежням',
        'Prevent thrombosis, urinary retention, constipation and pressure sores',
      ),
      timing: text('з першого дня', 'from day one'),
      actions: [
        {
          text: text(
            'Якщо хворий не ходить і не кровоточить, призначте профілактику тромбозу, наприклад еноксапарин 40 мг підшкірно раз на добу. Якщо найближчим часом планують операцію, біопсію хребта чи люмбальну пункцію, препарату не давайте й узгодьте час із хірургом.',
            'If the patient does not walk and is not bleeding, start thrombosis prevention, for example enoxaparin 40 mg subcutaneously once a day. If surgery, a spinal biopsy or a lumbar puncture is planned soon, hold it and agree the timing with the surgeon.',
          ),
          sources: ['utd-tx', 'utd-medvte', 'utd-vte'],
        },
        {
          text: text(
            'Якщо тромбоцитів менше ніж 50 × 10⁹/л або є інша причина не давати антикоагулянт, використовуйте компресійні панчохи чи пневматичну компресію ніг.',
            'If platelets are below 50 × 10⁹/L or there is another reason not to give an anticoagulant, use compression stockings or pneumatic compression of the legs.',
          ),
          sources: ['utd-vte', 'utd-tx'],
        },
        {
          text: text(
            'При затримці сечі поставте сечовий катетер.',
            'Put in a urinary catheter if there is retention.',
          ),
          sources: ['utd-tx'],
        },
        {
          text: text(
            'Одразу призначте проносне для профілактики. Закреп спричиняють і саме здавлення, і нерухомість, і опіоїди. Стежте за животом: дексаметазон може приховати ознаки перфорації кишки.',
            'Start a preventive laxative at once. The compression itself, immobility and opioids all cause constipation. Watch the abdomen: dexamethasone can hide the signs of bowel perforation.',
          ),
          sources: ['utd-tx'],
        },
        {
          text: text(
            'Поки хворий отримує дексаметазон, давайте інгібітор протонної помпи, наприклад омепразол, і контролюйте глюкозу крові.',
            'While the patient is on dexamethasone, give a proton pump inhibitor such as omeprazole and check blood glucose.',
          ),
          sources: ['nice'],
        },
        {
          text: text(
            'Дбайте про шкіру, щоб не було пролежнів, і залучіть фізичного терапевта від самого початку.',
            'Look after the skin to prevent pressure sores and involve a physiotherapist from the very start.',
          ),
          sources: ['nice'],
        },
      ],
    },
  ],
  drugs: [
    {
      name: text('Дексаметазон, звичайна доза', 'Dexamethasone, standard dose'),
      dose: text(
        '10 мг у вену одноразово, далі 16 мг на добу всередину за кілька прийомів. За NICE — одразу 16 мг всередину або рівноцінна доза у вену, далі 16 мг на добу.',
        '10 mg intravenously once, then 16 mg a day by mouth in divided doses. NICE: 16 mg by mouth straight away, or the equivalent by injection, then 16 mg a day.',
      ),
      note: text(
        'Коли почалося опромінення або минула операція, дозу поступово знижують до повного скасування, наприклад удвічі кожні 3 дні. Контролюйте глюкозу і давайте інгібітор протонної помпи.',
        'Once radiotherapy has started or surgery is over, taper the dose to a stop, for example by half every 3 days. Check glucose and give a proton pump inhibitor.',
      ),
      sources: ['utd-tx', 'nice'],
      drugId: 'dexamethasone',
    },
    {
      name: text('Дексаметазон, висока доза при мієломі', 'Dexamethasone, high dose in myeloma'),
      dose: text('40 мг на добу 4 дні.', '40 mg a day for 4 days.'),
      note: text(
        'Так радить британська настанова 2011 року. Дозу погоджує гематолог, бо вона є водночас початком лікування мієломи.',
        'This is the advice of the 2011 British guideline. The haematologist agrees the dose, because it is also the start of myeloma treatment.',
      ),
      sources: ['bsh'],
      drugId: 'dexamethasone',
    },
    {
      name: text('Морфін', 'Morphine'),
      dose: text(
        '5–10 мг всередину кожні 3–4 години, якщо хворий раніше не отримував опіоїдів.',
        '5–10 mg by mouth every 3–4 hours in a patient who has not been on opioids.',
      ),
      note: text(
        'Обережно, якщо нирки працюють погано, що при мієломі буває часто: продукти розпаду морфіну накопичуються. Тоді перевагу може мати фентаніл. Разом з опіоїдом завжди призначайте проносне.',
        'Use with care when the kidneys work poorly, as they often do in myeloma: morphine breakdown products build up. Fentanyl may then be preferred. Always give a laxative with an opioid.',
      ),
      sources: ['utd-opioid', 'utd-tx'],
    },
    {
      name: text('Еноксапарин для профілактики тромбозу', 'Enoxaparin to prevent thrombosis'),
      dose: text('40 мг підшкірно раз на добу.', '40 mg subcutaneously once a day.'),
      note: text(
        'При кліренсі креатиніну нижче 30 мл/хв — 30 мг раз на добу. Не давайте при кровотечі, при тромбоцитах нижче 50 × 10⁹/л і безпосередньо перед операцією, біопсією хребта чи люмбальною пункцією: гематома в хребтовому каналі сама може спричинити параліч.',
        'With a creatinine clearance below 30 mL/min, 30 mg once a day. Do not give it during bleeding, with platelets below 50 × 10⁹/L, or right before surgery, a spinal biopsy or a lumbar puncture: a haematoma in the spinal canal can itself cause paralysis.',
      ),
      sources: ['utd-medvte', 'utd-enox', 'utd-vte'],
      drugId: 'enoxaparin',
    },
  ],
  escalate: [
    {
      text: text(
        'Спінального хірурга або нейрохірурга викликайте негайно, якщо хребет може бути нестабільним, у каналі видно уламок кістки, слабкість наростає, діагноз невідомий або під час опромінення стає гірше.',
        'Call the spinal surgeon or neurosurgeon at once if the spine may be unstable, a bone fragment is seen in the canal, weakness is increasing, the diagnosis is unknown, or the patient gets worse during radiotherapy.',
      ),
      sources: ['utd-tx', 'bsh', 'nice'],
    },
    {
      text: text(
        'Променевого терапевта повідомте ще до результату томографії. Опромінення має початися якнайшвидше, до 24 годин після рішення, і у вихідні теж.',
        'Tell the radiation oncologist before the scan result is back. Radiotherapy must start as soon as possible, within 24 hours of the decision, weekends included.',
      ),
      sources: ['nice', 'bsh'],
    },
    {
      text: text(
        'Якщо у вашій лікарні немає томографії, спінальної хірургії чи променевої терапії, домовляйтеся про переведення одразу. На час перевезення знерухомте хворого, якщо хребет може бути нестабільним.',
        'If your hospital has no imaging, spinal surgery or radiotherapy, arrange a transfer at once. Immobilise the patient for the journey if the spine may be unstable.',
      ),
      sources: ['nice', 'utd-dx'],
    },
    {
      text: text(
        'Коли біль не вдається зняти, покличте фахівця зі знеболення або паліативної допомоги.',
        'If the pain cannot be controlled, call a pain or palliative care specialist.',
      ),
      sources: ['nice'],
    },
  ],
  avoid: [
    {
      text: text(
        'Не чекайте слабкості в ногах, щоб призначити томографію. Коли вона з’явиться, частину функції вже може бути втрачено назавжди.',
        'Do not wait for leg weakness before ordering the scan. By the time it appears, some function may be lost for good.',
      ),
      sources: ['utd-dx', 'utd-tx'],
    },
    {
      text: text(
        'Не покладайтеся на звичайну рентгенографію: вона не підтверджує й не виключає здавлення.',
        'Do not rely on plain X-rays: they neither confirm nor rule out compression.',
      ),
      sources: ['nice', 'utd-dx'],
    },
    {
      text: text(
        'Не обмежуйтеся томографією лише того відділу, де болить.',
        'Do not image only the part that hurts.',
      ),
      sources: ['utd-dx'],
    },
    {
      text: text(
        'Не давайте дексаметазону при самій лише підозрі на лімфому чи мієлому, якщо неврологічних ознак немає і гематолог цього не погодив.',
        'Do not give dexamethasone on mere suspicion of lymphoma or myeloma when there are no neurological signs and the haematologist has not agreed.',
      ),
      sources: ['nice', 'utd-nhl'],
    },
    {
      text: text(
        'Не вводьте дуже високих доз дексаметазону, як-от 96 мг. Користі вони не додали, а тяжких ускладнень було більше: проривна виразка шлунка, психоз, смерть від інфекції.',
        'Do not give very high doses of dexamethasone, such as 96 mg. They brought no extra benefit but more serious harm: perforated stomach ulcer, psychosis, death from infection.',
      ),
      sources: ['utd-tx'],
    },
    {
      text: text(
        'При мієломі не знеболюйте нестероїдними протизапальними препаратами: вони шкодять ниркам.',
        'In myeloma do not use non-steroidal anti-inflammatory drugs for pain: they harm the kidneys.',
      ),
      sources: ['utd-mm-tx'],
    },
    {
      text: text(
        'Не вводьте цемент у хребець (вертебропластика, кіфопластика), якщо здавлення тяжке або уламок кістки зміщений у канал: здавлення може посилитися.',
        'Do not inject cement into the vertebra (vertebroplasty, kyphoplasty) if compression is severe or a bone fragment has moved into the canal: it may make the compression worse.',
      ),
      sources: ['utd-tx'],
    },
  ],
  monitoring: [
    {
      text: text(
        'Регулярно перевіряйте силу в ногах, чутливість, сечовипускання й біль. Якщо стає гірше, негайно кличте хірурга.',
        'Check leg strength, sensation, bladder and pain regularly. If they get worse, call the surgeon at once.',
      ),
      sources: ['utd-tx', 'nice'],
    },
    {
      text: text(
        'Коли хребет визнали стабільним, піднімайте хворого поступово: спершу сидіння, потім стояння. Якщо посилилися біль чи неврологічні ознаки, поверніть його в положення, де вони зменшуються, і оцініть стабільність знову.',
        'Once the spine is judged stable, get the patient up in stages: sitting first, then standing. If pain or neurological signs increase, return to the position that eases them and reassess stability.',
      ),
      sources: ['nice'],
    },
    {
      text: text(
        'Прогноз залежить насамперед від того, чи ходить хворий до лікування. З тих, хто ходить, цю здатність зберігають 67–82 %. З тих, хто не ходить через слабкість, знову ходить приблизно третина, а після повного паралічу — 2–6 %.',
        'The outlook depends above all on whether the patient walks before treatment. Of those who walk, 67–82% keep walking. Of those who cannot walk because of weakness, about a third walk again; after complete paralysis, 2–6%.',
      ),
      sources: ['utd-tx'],
    },
    {
      text: text(
        'Ці цифри стосуються всіх пухлин разом. При мієломі й лімфомі шанси кращі, навіть якщо хворий уже не ходить. Гірший прогноз, коли він не ходить понад 48 годин або слабкість розвинулася швидше ніж за тиждень.',
        'These figures are for all cancers together. In myeloma and lymphoma the chances are better, even if the patient no longer walks. The outlook is worse when walking has been lost for more than 48 hours or weakness developed in under a week.',
      ),
      sources: ['utd-tx'],
    },
  ],
  prevention: [
    {
      text: text(
        'Поясніть хворому на мієлому чи лімфому та його рідним, з чим треба звертатися негайно: новий або сильніший біль у спині, слабкість чи оніміння в ногах, хитка хода, порушення сечовипускання.',
        'Explain to a patient with myeloma or lymphoma and the family what needs help at once: new or worse back pain, leg weakness or numbness, unsteady walking, trouble passing urine.',
      ),
      sources: ['utd-tx', 'nice'],
    },
    {
      text: text(
        'При мієломі з ураженням хребта призначають бісфосфонати, наприклад золедронову кислоту: вони зменшують біль і ризик перелому хребців.',
        'In myeloma with spinal involvement bisphosphonates such as zoledronic acid are given: they reduce pain and the risk of vertebral fracture.',
      ),
      sources: ['nice', 'imwg'],
    },
  ],
  remarks: [
    {
      text: text(
        'Доза дексаметазону. UpToDate: 10 мг у вену, далі 16 мг на добу. NICE 2023: 16 мг, далі 16 мг на добу. Британська настанова щодо мієломи 2011 року: 40 мг на добу 4 дні. Новіша британська настанова 2021 року здавлення спинного мозку не розглядає. Прямих порівнянь цих доз джерела не наводять. У нашому відділенні дають 16 мг на добу, а при мієломі — 40 мг на добу 4 дні (підтверджено 23.12.2026).',
        'Dexamethasone dose. UpToDate: 10 mg intravenously, then 16 mg a day. NICE 2023: 16 mg, then 16 mg a day. The 2011 British myeloma guideline: 40 mg a day for 4 days. The newer British guideline of 2021 does not cover cord compression. The sources give no direct comparison of these doses. Our department gives 16 mg a day, and in myeloma 40 mg a day for 4 days (confirmed on 23 December 2026).',
      ),
      sources: ['utd-tx', 'nice', 'bsh', 'bsh-2021'],
    },
    {
      text: text(
        'Дексаметазон до діагнозу. NICE радить його всім, хто має неврологічні ознаки, і не робить винятку для невідомого діагнозу. Але в поясненні до настанови сказано, що при непідтвердженій пухлині крові глюкокортикоїдів слід уникати й спершу питати гематолога. Тому в алгоритмі стоїть негайна розмова з гематологом.',
        'Dexamethasone before the diagnosis. NICE offers it to everyone with neurological signs and makes no exception for an unknown diagnosis. Yet its rationale says that glucocorticoids should be avoided in an unconfirmed blood cancer and the haematologist asked first. That is why the algorithm asks for an immediate call to the haematologist.',
      ),
      sources: ['nice'],
    },
    {
      text: text(
        'Дексаметазон без неврологічних ознак. NICE радить його при кожній підтвердженій пухлині крові з ураженням хребта. UpToDate зазвичай не починає його, якщо вогнище в каналі мале, а неврологічних порушень при огляді немає.',
        'Dexamethasone without neurological signs. NICE offers it in every confirmed blood cancer with spinal involvement. UpToDate does not routinely start it when the lesion in the canal is small and the neurological examination is normal.',
      ),
      sources: ['nice', 'utd-tx'],
    },
    {
      text: text(
        'Доза опромінення. UpToDate і британська настанова 2011 року радять при мієломі 30 Гр за 10 сеансів. NICE радить усім один сеанс 8 Гр, а кілька сеансів — коли ризик побічних дій високий. NCCN при мієломі зазвичай віддає перевагу 20–25 Гр за 8–10 сеансів, а 30 Гр лишає для тяжкого здавлення із симптомами. IMWG називає дозу до 30 Гр.',
        'Radiotherapy dose. UpToDate and the 2011 British guideline advise 30 Gy in 10 fractions in myeloma. NICE advises a single 8 Gy fraction for all, and several fractions when the risk of side effects is high. NCCN generally prefers 20–25 Gy in 8–10 fractions in myeloma and keeps 30 Gy for severe symptomatic compression. IMWG gives a dose of up to 30 Gy.',
      ),
      sources: ['utd-tx', 'bsh', 'nice', 'nccn', 'imwg'],
    },
    {
      text: text(
        'Опромінення чи операція при мієломі. Порівняльних рандомізованих досліджень немає. В одному огляді історій хвороби після самого опромінення ходили 88 % із 238 хворих, яким хірург не бачив потреби в операції, а з 69, які не ходили, знову пішли 64 %. В іншому, де було 247 хворих із тяжким здавленням, після операції неврологічний стан рідше погіршувався впродовж 2 років.',
        'Radiotherapy or surgery in myeloma. There are no randomised comparisons. In one retrospective series 88% of 238 patients whom the surgeon saw no need to operate on walked after radiotherapy alone, and 64% of the 69 who could not walk did so again. In another, of 247 patients with severe compression, neurological state worsened less often within 2 years after surgery.',
      ),
      sources: ['imwg', 'rades', 'zijlstra'],
    },
    {
      text: text(
        'Томографія, коли магнітно-резонансна неможлива. UpToDate одразу називає комп’ютерну томографію з контрастом у спинномозковий канал. NICE радить почати зі звичайної комп’ютерної томографії, а контраст у канал уводити рідко, коли даних замало.',
        'Imaging when magnetic resonance is impossible. UpToDate goes straight to computed tomography with contrast in the spinal canal. NICE starts with ordinary computed tomography and uses contrast in the canal only rarely, when more information is needed.',
      ),
      sources: ['utd-dx', 'nice'],
    },
    {
      text: text(
        'Еноксапарин при кліренсі креатиніну нижче 30 мл/хв. Американська доза — 30 мг раз на добу, канадська інструкція допускає 20 або 30 мг. Шприци в каталозі препаратів містять 20 і 40 мг.',
        'Enoxaparin with a creatinine clearance below 30 mL/min. The American dose is 30 mg once a day; the Canadian label allows 20 or 30 mg. The syringes in the drug catalogue hold 20 and 40 mg.',
      ),
      sources: ['utd-enox'],
    },
    {
      text: text(
        'Морфін у таблетках по 5 і 10 мг та в ампулах по 10 мг/мл зареєстровано в Україні, але в каталозі препаратів застосунку його немає.',
        'Morphine tablets of 5 and 10 mg and 10 mg/mL ampoules are registered in Ukraine, but the drug catalogue of this app does not have it.',
      ),
      sources: ['register'],
    },
  ],
  links: [
    {
      label: text('Множинна мієлома', 'Multiple myeloma'),
      to: routes.disease('multiple-myeloma'),
    },
    {
      label: text('Дифузна В-великоклітинна лімфома', 'Diffuse large B-cell lymphoma'),
      to: routes.disease('dlbcl'),
    },
    {
      label: text('Лімфома Ходжкіна', 'Hodgkin lymphoma'),
      to: routes.disease('hodgkin-lymphoma'),
    },
    {
      label: text('Синдром лізису пухлини', 'Tumour lysis syndrome'),
      to: routes.emergency('tumor-lysis'),
    },
  ],
  articles: ['moz', 'uptodate', 'nccn', 'other'],
  sources: [
    {
      id: 'utd-dx',
      name: 'UpToDate: Clinical features and diagnosis of neoplastic epidural spinal cord compression',
      url: 'https://www.uptodate.com/contents/clinical-features-and-diagnosis-of-neoplastic-epidural-spinal-cord-compression',
      checkedOn: '2026-12-22',
      updatedOn: '2026-10-20',
    },
    {
      id: 'utd-tx',
      name: 'UpToDate: Treatment and prognosis of neoplastic epidural spinal cord compression',
      url: 'https://www.uptodate.com/contents/treatment-and-prognosis-of-neoplastic-epidural-spinal-cord-compression',
      checkedOn: '2026-12-22',
      updatedOn: '2025-01-23',
    },
    {
      id: 'nice',
      name: 'NICE NG234: Spinal metastases and metastatic spinal cord compression (2023)',
      url: 'https://www.nice.org.uk/guidance/ng234/chapter/recommendations',
      checkedOn: '2026-12-22',
      updatedOn: '2023-09-06',
    },
    {
      id: 'bsh',
      name: 'BCSH/UKMF 2011: Guidelines for the diagnosis and management of multiple myeloma (Br J Haematol 2011)',
      url: 'https://onlinelibrary.wiley.com/doi/10.1111/j.1365-2141.2011.08573.x',
      checkedOn: '2026-12-22',
    },
    {
      id: 'bsh-2021',
      name: 'BSH/UKMF 2021: Guidelines on the diagnosis, investigation and initial treatment of myeloma (Br J Haematol 2021;193:245)',
      url: 'https://onlinelibrary.wiley.com/doi/10.1111/bjh.17410',
      checkedOn: '2026-12-22',
      updatedOn: '2021-03-21',
    },
    {
      id: 'imwg',
      name: 'IMWG 2021: Treatment of multiple myeloma-related bone disease (Lancet Oncol 2021;22:e119)',
      url: 'https://doi.org/10.1016/S1470-2045(20)30559-3',
      checkedOn: '2026-12-22',
    },
    {
      id: 'emn',
      name: 'European Myeloma Network 2015: Management of multiple myeloma-related complications (Haematologica 2015;100:1254)',
      url: 'https://haematologica.org/article/view/7519',
      checkedOn: '2026-12-22',
    },
    {
      id: 'nccn',
      name: 'NCCN Multiple Myeloma 1.2027',
      url: 'https://www.nccn.org/professionals/physician_gls/pdf/myeloma.pdf',
      checkedOn: '2026-12-22',
      updatedOn: '2026-09-09',
    },
    {
      id: 'utd-nhl',
      name: 'UpToDate: Clinical presentation and initial evaluation of non-Hodgkin lymphoma',
      url: 'https://www.uptodate.com/contents/clinical-presentation-and-initial-evaluation-of-non-hodgkin-lymphoma',
      checkedOn: '2026-12-22',
      updatedOn: '2026-08-18',
    },
    {
      id: 'utd-mm',
      name: 'UpToDate: Multiple myeloma: Clinical features, laboratory manifestations, and diagnosis',
      url: 'https://www.uptodate.com/contents/multiple-myeloma-clinical-features-laboratory-manifestations-and-diagnosis',
      checkedOn: '2026-12-22',
      updatedOn: '2026-12-10',
    },
    {
      id: 'utd-mm-tx',
      name: 'UpToDate: Multiple myeloma: Initial treatment',
      url: 'https://www.uptodate.com/contents/multiple-myeloma-initial-treatment',
      checkedOn: '2026-12-22',
      updatedOn: '2026-12-10',
    },
    {
      id: 'utd-opioid',
      name: 'UpToDate: Cancer pain management with opioids: Optimizing analgesia',
      url: 'https://www.uptodate.com/contents/cancer-pain-management-with-opioids-optimizing-analgesia',
      checkedOn: '2026-12-22',
      updatedOn: '2026-09-10',
    },
    {
      id: 'utd-vte',
      name: 'UpToDate: Risk and prevention of venous thromboembolism in adults with cancer',
      url: 'https://www.uptodate.com/contents/risk-and-prevention-of-venous-thromboembolism-in-adults-with-cancer',
      checkedOn: '2026-12-22',
      updatedOn: '2026-11-06',
    },
    {
      id: 'utd-medvte',
      name: 'UpToDate: Prevention of venous thromboembolic disease in acutely ill hospitalized medical adults',
      url: 'https://www.uptodate.com/contents/prevention-of-venous-thromboembolic-disease-in-acutely-ill-hospitalized-medical-adults',
      checkedOn: '2026-12-22',
      updatedOn: '2026-03-12',
    },
    {
      id: 'utd-enox',
      name: 'UpToDate: Enoxaparin: Drug information',
      url: 'https://www.uptodate.com/contents/enoxaparin-including-biosimilars-available-in-canada-drug-information',
      checkedOn: '2026-12-22',
    },
    {
      id: 'register',
      name: 'Державний реєстр лікарських засобів України (поточний файл reestr.csv із drlz.com.ua)',
      url: 'https://data.gov.ua/dataset/fded13b8-4e2c-4c48-bf14-65d0e3106463',
      checkedOn: '2026-12-22',
    },
    {
      id: 'rades',
      name: 'Rades et al. 2016: Radiotherapy alone for malignant spinal cord compression from myeloma (Radiol Oncol 2016;50:337)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5024659/',
      checkedOn: '2026-12-22',
    },
    {
      id: 'zijlstra',
      name: 'Zijlstra et al. 2025: Radiotherapy vs surgery in myeloma with high-grade spinal cord compression (Global Spine J 2025)',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11877594/',
      checkedOn: '2026-12-22',
    },
  ],
}

export default entry
