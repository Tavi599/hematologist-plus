import { text, type Emergency } from '../types'

const entry: Emergency = {
  id: 'extravasation',
  group: 'therapy',
  title: text('Екстравазація протипухлинного препарату', 'Extravasation of an anticancer drug'),
  summary: text(
    'Препарат вийшов із вени в навколишні тканини. Антрацикліни та алкалоїди барвінку можуть спричинити некроз, причому виразка іноді з’являється лише через кілька днів чи тижнів. Антидоти діють тільки в перші хвилини або години, тому діяти треба за самої підозри.',
    'The drug has leaked from the vein into the surrounding tissue. Anthracyclines and vinca alkaloids can cause necrosis, and the ulcer sometimes appears only days or weeks later. Antidotes work only within the first minutes or hours, so act on suspicion alone.',
  ),
  keywords: [
    'екстравазація',
    'паравазація',
    'препарат потрапив під шкіру',
    'некроз',
    'везикант',
    'антидот',
    'дексразоксан',
    'димексид',
    'диметилсульфоксид',
    'гіалуронідаза',
    'лідаза',
    'натрію тіосульфат',
    'доксорубіцин',
    'вінкристин',
    'extravasation',
    'vesicant',
    'irritant',
    'dexrazoxane',
    'DMSO',
    'hyaluronidase',
    'sodium thiosulfate',
  ],
  suspect: [
    {
      text: text(
        'Під час введення хворий відчуває біль, печіння, поколювання або просто незвичне відчуття біля катетера.',
        'During the infusion the patient feels pain, burning, tingling or simply something unusual near the cannula.',
      ),
      sources: ['ons-algorithm', 'wm'],
    },
    {
      text: text(
        'Біля місця введення є набряк, почервоніння або збліднення шкіри. Пухирі та ущільнення з’являються пізніше, тож їхня відсутність нічого не виключає.',
        'There is swelling, redness or blanching around the site. Blisters and induration come later, so their absence rules nothing out.',
      ),
      sources: ['ons-algorithm', 'wm'],
    },
    {
      text: text(
        'Кров не повертається в катетер, інфузія сповільнилася, поршень шприца йде туго або рідина підтікає біля катетера.',
        'There is no blood return, the infusion has slowed, the syringe plunger meets resistance or fluid leaks around the cannula.',
      ),
      sources: ['wm'],
    },
    {
      text: text(
        'Схожа, але безпечніша реакція — почервоніння вздовж вени зі свербежем: з’являється раптово, минає за 30–90 хвилин, набряку зазвичай немає, а кров у катетер повертається. Якщо є сумнів, дійте як при екстравазації.',
        'A similar but less dangerous reaction is an itchy red streak along the vein: it comes suddenly, fades within 30–90 minutes, usually without swelling, and blood return is kept. If in doubt, act as for extravasation.',
      ),
      sources: ['wm'],
    },
  ],
  criteria: [
    {
      text: text(
        'Найнебезпечніші (везиканти), зв’язуються з ДНК: доксорубіцин, даунорубіцин, епірубіцин, ідарубіцин, цисплатин у концентрації 0,5 мг/мл і вище, дактиноміцин, мітоміцин. Вони довго лишаються в тканинах і поглиблюють ушкодження.',
        'Most dangerous (vesicants), DNA-binding: doxorubicin, daunorubicin, epirubicin, idarubicin, cisplatin at 0.5 mg/mL or more, dactinomycin, mitomycin. They stay in the tissue and keep deepening the injury.',
      ),
      sources: ['ons-guide', 'wm'],
    },
    {
      text: text(
        'Найнебезпечніші, що не зв’язуються з ДНК: вінкристин, вінбластин, вінорелбін.',
        'Most dangerous, not DNA-binding: vincristine, vinblastine, vinorelbine.',
      ),
      sources: ['ons-guide'],
    },
    {
      text: text(
        'Подразнюють, але можуть спричинити й некроз: бендамустин, кармустин, етопозид, мітоксантрон, карбоплатин, цисплатин у меншій концентрації, оксаліплатин, паклітаксел, доцетаксел.',
        'Irritants that can also cause necrosis: bendamustine, carmustine, etoposide, mitoxantrone, carboplatin, cisplatin at lower concentrations, oxaliplatin, paclitaxel, docetaxel.',
      ),
      sources: ['ons-guide'],
    },
    {
      text: text(
        'Дакарбазин в американській інструкції описано як препарат, що може спричинити ушкодження тканин і сильний біль; британська настанова відносить його до везикантів.',
        'The US label says dacarbazine may cause tissue damage and severe pain; the UK guideline lists it among vesicants.',
      ),
      sources: ['dacarbazine', 'wm'],
    },
    {
      text: text(
        'Полатузумаб ведотин і брентуксимаб ведотин не названо в настанові 2025 року, але інструкції попереджають про пухирі та запалення шкіри, а для полатузумабу — також про некроз і виразки, що виникали через години або тижні.',
        'Polatuzumab vedotin and brentuximab vedotin are not named in the 2025 guideline, but their labels warn of blistering and skin inflammation, and for polatuzumab also of necrosis and ulcers appearing hours to weeks later.',
      ),
      sources: ['polatuzumab', 'brentuximab'],
    },
    {
      text: text(
        'Зазвичай не спричиняють некрозу: блеоміцин, бортезоміб, кладрибін, циклофосфамід, цитарабін, флударабін, гемцитабін, аспарагіназа, триоксид миш’яку й моноклональні антитіла. Проте великий об’єм чи висока концентрація будь-якого препарату може зашкодити.',
        'Usually do not cause necrosis: bleomycin, bortezomib, cladribine, cyclophosphamide, cytarabine, fludarabine, gemcitabine, asparaginase, arsenic trioxide and monoclonal antibodies. Still, a large volume or high concentration of any drug can do harm.',
      ),
      sources: ['wm'],
    },
  ],
  workup: [
    {
      text: text(
        'Запишіть препарат, його концентрацію, час початку, приблизний об’єм під шкірою, вид і місце катетера.',
        'Record the drug, its concentration, the time it started, the estimated volume under the skin, and the type and site of the access.',
      ),
      sources: ['ons-algorithm', 'wm'],
    },
    {
      text: text(
        'Виміряйте довжину й ширину ділянки, обведіть її маркером і за згоди хворого сфотографуйте. Так буде видно, чи вона росте.',
        'Measure the length and width of the area, outline it with a marker and, with consent, photograph it. This shows whether it is growing.',
      ),
      sources: ['ons-algorithm', 'wm'],
    },
    {
      text: text(
        'Перевірте рухи в суглобах вище й нижче, чутливість і наповнення капілярів.',
        'Check movement in the joints above and below, sensation and capillary refill.',
      ),
      sources: ['ons-algorithm'],
    },
    {
      text: text(
        'Перед дексразоксаном потрібні креатинін і кліренс креатиніну, печінкові проби, загальний аналіз крові, а жінкам — виключити вагітність.',
        'Before dexrazoxane check creatinine and creatinine clearance, liver tests and blood count, and rule out pregnancy in women.',
      ),
      sources: ['savene'],
    },
  ],
  algorithm: [
    {
      id: 'stop',
      title: text(
        'Зупиніть введення, катетер не виймайте',
        'Stop the infusion, leave the cannula in',
      ),
      timing: text('одразу', 'at once'),
      actions: [
        {
          text: text(
            'Зупиніть інфузію та від’єднайте систему. Не промивайте катетер: так ви заженете препарат глибше в тканини.',
            'Stop the infusion and disconnect the line. Do not flush the cannula: that pushes more drug into the tissue.',
          ),
          sources: ['ons-algorithm', 'wm'],
        },
        {
          text: text(
            'Через той самий катетер повільно відсмокчіть шприцом усе, що вдасться. Не тисніть на набряклу ділянку.',
            'Through the same cannula, slowly aspirate as much as you can. Do not press on the swollen area.',
          ),
          sources: ['ons-algorithm', 'wm'],
        },
        {
          text: text(
            'Обведіть ділянку маркером і лише тоді вийміть периферичний катетер або голку порту.',
            'Outline the area with a marker and only then remove the peripheral cannula or the port needle.',
          ),
          sources: ['ons-algorithm', 'wm'],
        },
        {
          text: text(
            'Підніміть руку й дайте знеболювальне, якщо болить. Покличте лікаря, який відповідає за хіміотерапію.',
            'Raise the arm and give pain relief if needed. Call the physician responsible for the chemotherapy.',
          ),
          sources: ['ons-algorithm', 'wm'],
        },
      ],
      branches: [
        {
          condition: text(
            'Доксорубіцин, даунорубіцин, епірубіцин, ідарубіцин',
            'Doxorubicin, daunorubicin, epirubicin, idarubicin',
          ),
          actions: [],
          next: 'anthracycline',
        },
        {
          condition: text(
            'Вінкристин, вінбластин, вінорелбін, паклітаксел, доцетаксел',
            'Vincristine, vinblastine, vinorelbine, paclitaxel, docetaxel',
          ),
          actions: [],
          next: 'vinca',
        },
        {
          condition: text('Інший препарат', 'Another drug'),
          actions: [],
          next: 'other',
        },
      ],
    },
    {
      id: 'anthracycline',
      title: text('Антрациклін: холод і один антидот', 'Anthracycline: cold and one antidote'),
      timing: text(
        'димексид — у перші 10–25 хвилин, дексразоксан — до 6 годин',
        'DMSO within 10–25 minutes, dexrazoxane within 6 hours',
      ),
      actions: [
        {
          text: text(
            'Прикладіть сухий холод на 15–20 хвилин. Повторюйте 3–4 рази на добу протягом 48–72 годин. Холод звужує судини й не дає препарату розтікатися.',
            'Apply dry cold for 15–20 minutes. Repeat 3–4 times a day for 48–72 hours. Cold narrows the vessels and keeps the drug from spreading.',
          ),
          grade: 'умовна / conditional',
          sources: ['ons-algorithm', 'ons-guide'],
        },
        {
          text: text(
            'Якщо є дексразоксан, його вводять у вену іншої руки протягом 6 годин. За 15 хвилин до інфузії приберіть холод, щоб кров вільно надходила до ділянки.',
            'If dexrazoxane is available, give it into a vein of the other arm within 6 hours. Remove the cold 15 minutes before the infusion so that blood reaches the area.',
          ),
          grade: 'сильна / strong',
          sources: ['ons-guide', 'savene'],
        },
        {
          text: text(
            'Якщо дексразоксану немає або він протипоказаний, нанесіть димексид (диметилсульфоксид) на суху шкіру, на площу вдвічі більшу за уражену. Не накривайте пов’язкою.',
            'If dexrazoxane is unavailable or contraindicated, apply dimethyl sulfoxide (DMSO) to dry skin over an area twice the size of the injury. Do not cover it.',
          ),
          sources: ['ons-algorithm', 'ons-guide'],
        },
      ],
    },
    {
      id: 'vinca',
      title: text(
        'Алкалоїд барвінку або таксан: тепло й гіалуронідаза',
        'Vinca alkaloid or taxane: warmth and hyaluronidase',
      ),
      timing: text('протягом перших 2–4 годин', 'within the first 2–4 hours'),
      actions: [
        {
          text: text(
            'Прикладіть сухе тепло на 15–20 хвилин, 3–4 рази на добу протягом 48–72 годин. Мета тут — розсіяти препарат, а не втримати його на місці, тому холод не підходить.',
            'Apply dry warmth for 15–20 minutes, 3–4 times a day for 48–72 hours. The aim here is to disperse the drug, not to hold it in place, so do not use cold.',
          ),
          grade: 'умовна / conditional',
          sources: ['ons-algorithm', 'wm'],
        },
        {
          text: text(
            'Обколіть ділянку гіалуронідазою по краю, щоразу новою голкою. Вона розпушує сполучну тканину, і препарат швидше всмоктується.',
            'Inject hyaluronidase around the edge of the area, with a new needle each time. It loosens the connective tissue so that the drug is absorbed faster.',
          ),
          sources: ['ons-algorithm', 'ons-guide'],
        },
        {
          text: text(
            'Для паклітакселу й доцетакселу тепло застосовують лише разом із гіалуронідазою. Якщо її немає, прикладайте холод.',
            'For paclitaxel and docetaxel, warmth is used only together with hyaluronidase. Without it, apply cold.',
          ),
          sources: ['ons-algorithm'],
        },
      ],
    },
    {
      id: 'other',
      title: text('Інші препарати', 'Other drugs'),
      actions: [
        {
          text: text(
            'Бендамустин: холод, розгляньте натрію тіосульфат. Препарат споріднений із мехлоретаміном, для якого цей антидот застосовували раніше.',
            'Bendamustine: cold, and consider sodium thiosulfate. The drug is related to mechlorethamine, for which this antidote was used before.',
          ),
          sources: ['ons-guide', 'ons-algorithm'],
        },
        {
          text: text(
            'Цисплатин: холод. Натрію тіосульфат вводять, якщо під шкіру потрапило понад 20 мл розчину з концентрацією понад 0,5 мг/мл.',
            'Cisplatin: cold. Sodium thiosulfate is given when more than 20 mL of a solution above 0.5 mg/mL has leaked.',
          ),
          sources: ['ons-guide', 'ons-algorithm'],
        },
        {
          text: text(
            'Мітоксантрон: холод і димексид. Дексразоксан зареєстровано лише для антрациклінів.',
            'Mitoxantrone: cold and DMSO. Dexrazoxane is licensed only for anthracyclines.',
          ),
          sources: ['ons-guide', 'savene'],
        },
        {
          text: text(
            'Етопозид і оксаліплатин: тепло. Після оксаліплатину холод може спровокувати біль і оніміння.',
            'Etoposide and oxaliplatin: warmth. After oxaliplatin, cold can provoke pain and numbness.',
          ),
          sources: ['ons-algorithm', 'wm'],
        },
        {
          text: text(
            'Кармустин, карбоплатин, дакарбазин та інші алкілувальні засоби: холод. Для антиметаболітів настанова 2025 року теж називає холод.',
            'Carmustine, carboplatin, dacarbazine and other alkylating agents: cold. The 2025 guideline names cold for antimetabolites too.',
          ),
          sources: ['ons-algorithm'],
        },
        {
          text: text(
            'Полатузумаб ведотин або брентуксимаб ведотин: зупиніть введення й лікуйте за симптомами; антидоту інструкції не називають. Полатузумаб за легких симптомів можна довести до кінця в іншу руку, через надійний доступ.',
            'Polatuzumab vedotin or brentuximab vedotin: stop the infusion and treat the symptoms; the labels name no antidote. With mild symptoms the rest of the polatuzumab dose may be given into the other arm through secure access.',
          ),
          sources: ['polatuzumab', 'brentuximab'],
        },
      ],
    },
    {
      id: 'follow',
      title: text('Запишіть і призначте повторні огляди', 'Document and plan the reviews'),
      timing: text('перший огляд — наступного дня', 'first review the next day'),
      actions: [
        {
          text: text(
            'Почніть спостерігати протягом доби. Після препарату, що зв’язується з ДНК, оглядайте щонайменше 3 тижні: ушкодження часто проявляється із запізненням.',
            'Start follow-up within a day. After a DNA-binding drug, keep reviewing for at least 3 weeks: the injury is often delayed.',
          ),
          sources: ['ons-algorithm'],
        },
        {
          text: text(
            'Поясніть хворому: тримати руку піднятою, місце — чистим і сухим, не мастити нічим без призначення, не носити тісного одягу. Негайно звертатися, якщо болить дужче, з’явилися пухирі або температура понад 38 °C.',
            'Tell the patient to keep the arm raised and the site clean and dry, to apply nothing that was not prescribed and to avoid tight clothing. They should come back at once for worse pain, blisters or a temperature above 38 °C.',
          ),
          sources: ['ons-algorithm'],
        },
      ],
    },
  ],
  drugs: [
    {
      name: text('Дексразоксан', 'Dexrazoxane'),
      dose: text(
        '1000 мг/м² у день 1 і день 2 (не більше 2000 мг), 500 мг/м² у день 3 (не більше 1000 мг). Інфузія 1–2 години у велику вену іншої кінцівки, щодня в той самий час ± 3 години. Перша доза — до 6 годин після екстравазації.',
        '1000 mg/m² on days 1 and 2 (maximum 2000 mg), 500 mg/m² on day 3 (maximum 1000 mg). Infuse over 1–2 hours into a large vein of another limb, at the same time each day ± 3 hours. First dose within 6 hours of the extravasation.',
      ),
      note: text(
        'Лише для доксорубіцину, даунорубіцину, епірубіцину, ідарубіцину. При кліренсі креатиніну менше ніж 40 мл/хв — половина дози. Не поєднувати з димексидом. Протипоказаний при годуванні груддю та жінкам без контрацепції. Додатково пригнічує кістковий мозок, найнижчі показники на 11–12-й день. При порушеній функції печінки не рекомендований.',
        'Only for doxorubicin, daunorubicin, epirubicin, idarubicin. Half the dose when creatinine clearance is below 40 mL/min. Not together with DMSO. Contraindicated in breast-feeding and in women without contraception. Adds to marrow suppression, nadir on days 11–12. Not recommended in hepatic impairment.',
      ),
      sources: ['savene', 'ons-guide'],
      drugId: 'dexrazoxane',
    },
    {
      name: text('Диметилсульфоксид (димексид) 50–99 %', 'Dimethyl sulfoxide (DMSO) 50–99%'),
      dose: text(
        'Тонким шаром на шкіру кожні 8 годин протягом 7 днів, на площу вдвічі більшу за уражену. Почати в перші 10–25 хвилин.',
        'A thin layer on the skin every 8 hours for 7 days, over twice the injured area. Start within the first 10–25 minutes.',
      ),
      note: text(
        'Для антрациклінів, коли немає дексразоксану, для мітоксантрону й мітоміцину. Суха шкіра, без пов’язки. Якщо з’явилися пухирі, припинити.',
        'For anthracyclines when there is no dexrazoxane, for mitoxantrone and mitomycin. Dry skin, no dressing. Stop if blisters appear.',
      ),
      sources: ['ons-guide', 'wm'],
    },
    {
      name: text('Гіалуронідаза', 'Hyaluronidase'),
      dose: text(
        '150 одиниць в 1 мл: п’ять підшкірних ін’єкцій по 0,2 мл навколо ділянки, щоразу новою голкою. Протягом 2–4 годин.',
        '150 units in 1 mL: five subcutaneous injections of 0.2 mL around the area, a new needle each time. Within 2–4 hours.',
      ),
      note: text(
        'Для вінкристину, вінбластину, вінорелбіну, паклітакселу й доцетакселу. При великій ділянці можуть знадобитися повторні ін’єкції. Одиниці української лідази звірте з її інструкцією.',
        'For vincristine, vinblastine, vinorelbine, paclitaxel and docetaxel. A large area may need repeated injections. Check the units of the Ukrainian product (Lidaza) against its label.',
      ),
      sources: ['ons-algorithm', 'ons-guide'],
    },
    {
      name: text(
        'Натрію тіосульфат, 1/6-молярний розчин',
        'Sodium thiosulfate, 1/6 molar solution',
      ),
      dose: text(
        'До 1 мл підшкірно, по 0,1 мл навколо ділянки, щоразу новою голкою. Приготування: 4 мл 10 % розчину + 6 мл стерильної води або 1,6 мл 25 % розчину + 8,4 мл води.',
        'Up to 1 mL subcutaneously, 0.1 mL at a time around the area, a new needle each time. To prepare: 4 mL of 10% solution + 6 mL sterile water, or 1.6 mL of 25% solution + 8.4 mL water.',
      ),
      note: text(
        'Для бендамустину та великого об’єму концентрованого цисплатину. Після введення — холод на 6–12 годин.',
        'For bendamustine and a large volume of concentrated cisplatin. Cold for 6–12 hours afterwards.',
      ),
      sources: ['ons-guide', 'ons-algorithm'],
    },
  ],
  escalate: [
    {
      text: text(
        'Препарат витік із центрального катетера або порту: одразу запросіть хірурга, не обмежуйтеся компресами.',
        'The leak is from a central line or port: call a surgeon at once and do not rely on compresses alone.',
      ),
      grade: 'умовна / conditional',
      sources: ['ons-guide'],
    },
    {
      text: text(
        'Витік антрациклін або інший препарат, що зв’язується з ДНК, об’єм великий чи є набряк із болем та ущільненням: таким хворим рання консультація хірурга корисніша.',
        'An anthracycline or another DNA-binding drug has leaked, the volume is large, or there is swelling with pain and induration: these patients gain most from an early surgical opinion.',
      ),
      sources: ['ons-algorithm', 'ons-guide'],
    },
    {
      text: text(
        'Виразка, некроз або біль понад 10 днів: потрібен хірург, щоб вирішити, чи видаляти змертвілі тканини.',
        'An ulcer, necrosis or pain for more than 10 days: a surgeon should decide on debridement.',
      ),
      sources: ['wm'],
    },
  ],
  avoid: [
    {
      text: text('Не промивайте катетер.', 'Do not flush the cannula.'),
      sources: ['ons-algorithm'],
    },
    {
      text: text(
        'Не поєднуйте димексид із дексразоксаном.',
        'Do not combine DMSO with dexrazoxane.',
      ),
      sources: ['savene', 'ons-guide'],
    },
    {
      text: text(
        'Не прикладайте холод після вінкристину та оксаліплатину, а тепло — після антрациклінів.',
        'Do not apply cold after vincristine or oxaliplatin, nor warmth after anthracyclines.',
      ),
      sources: ['ons-algorithm', 'wm'],
    },
    {
      text: text(
        'Не заспокоюйтеся тим, що в перший день шкіра майже не змінена.',
        'Do not be reassured by skin that looks almost normal on the first day.',
      ),
      sources: ['ons-algorithm', 'wm'],
    },
  ],
  monitoring: [
    {
      text: text(
        'На кожному огляді вимірюйте ділянку, оцінюйте біль, рухи в сусідніх суглобах, чутливість, пухирі та виразки.',
        'At every review measure the area and assess pain, movement in the nearby joints, sensation, blisters and ulcers.',
      ),
      sources: ['ons-algorithm'],
    },
    {
      text: text(
        'Після дексразоксану контролюйте загальний аналіз крові та печінкові проби.',
        'After dexrazoxane monitor the blood count and liver tests.',
      ),
      sources: ['savene'],
    },
  ],
  prevention: [
    {
      text: text(
        'Ставте новий катетер у велику пряму вену передпліччя. Уникайте ліктьового згину, тильного боку кисті, суглобів і руки з лімфостазом.',
        'Place a new cannula in a large straight forearm vein. Avoid the elbow crease, the back of the hand, joints and an arm with lymphoedema.',
      ),
      sources: ['wm'],
    },
    {
      text: text(
        'Якщо вену проколото невдало, наступний прокол робіть вище за попередній. Металевих голок-метеликів для хіміотерапії не використовуйте.',
        'After a failed attempt, puncture above the previous site. Do not use steel butterfly needles for chemotherapy.',
      ),
      sources: ['wm'],
    },
    {
      text: text(
        'Перед введенням і під час нього перевіряйте, чи повертається кров. Місце проколу має бути видно під прозорою наліпкою.',
        'Check blood return before and during the infusion. Keep the puncture site visible under a clear dressing.',
      ),
      sources: ['wm'],
    },
    {
      text: text(
        'Для інфузії везиканта тривалістю 12–24 години потрібен центральний катетер.',
        'An infusion of a vesicant lasting 12–24 hours calls for a central line.',
      ),
      sources: ['wm'],
    },
  ],
  remarks: [
    {
      text: text(
        'Дексразоксану в Державному реєстрі України немає. Реально доступний шлях при антрациклінах — холод і димексид у перші хвилини, тому тримайте його в маніпуляційній. Зареєстровано гель 50 % і рідину для зовнішнього застосування; концентрацію рідини дивіться на упаковці.',
        'Dexrazoxane is not in the State Register of Ukraine. The realistic option for anthracyclines is cold plus DMSO in the first minutes, so keep it in the treatment room. A 50% gel and a liquid for external use are registered; see the pack for the strength of the liquid.',
      ),
      sources: ['register', 'ons-guide'],
    },
    {
      text: text(
        'Лідаза в Україні випускається по 64 одиниці, а доза в настанові розрахована на 150 одиниць. Чи однакові ці одиниці, прочитані джерела не кажуть, тож звіряйтеся з інструкцією або фармацевтом.',
        'Lidaza in Ukraine comes as 64 units, while the guideline dose is 150 units. The sources read do not say whether the units are the same, so check the label or ask a pharmacist.',
      ),
      sources: ['register', 'ons-guide'],
    },
    {
      text: text(
        'Британська настанова 2017 року відрізняється: компреси по 20 хвилин 4 рази на добу лише 1–2 дні; гіалуронідаза краще протягом години; після карбоплатину та цисплатину в першу добу тепло з гіалуронідазою, а не холод; при менше ніж 3 мл антрацикліну — димексид, при більшому об’ємі — дексразоксан. Вище подано новішу настанову 2025 року.',
        'The 2017 UK guideline differs: compresses for 20 minutes 4 times a day for only 1–2 days; hyaluronidase preferably within an hour; after carboplatin or cisplatin, warmth with hyaluronidase rather than cold on the first day; DMSO for under 3 mL of anthracycline and dexrazoxane for more. The steps above follow the newer 2025 guideline.',
      ),
      sources: ['wm', 'ons-guide'],
    },
    {
      text: text(
        'Докази для всіх цих заходів дуже слабкі. Антидоти рекомендовано сильно, бо шкода від них мала, а наслідки некрозу тяжкі.',
        'The evidence for all these measures is very weak. Antidotes are strongly recommended because their harm is small and necrosis is serious.',
      ),
      sources: ['ons-guide'],
    },
  ],
  sources: [
    {
      id: 'ons-guide',
      name: 'ONS/ASCO: Management of Antineoplastic Extravasation, pocket guide (JCO Oncol Pract 2025, doi 10.1200/OP-25-00579)',
      url: 'https://www.guidelinecentral.com/guideline/4768499/pocket-guide/4768683/',
      checkedOn: '2026-12-25',
      updatedOn: '2026-09-30',
    },
    {
      id: 'ons-algorithm',
      name: 'ONS/ASCO: Algorithm on the Management of Antineoplastic Extravasation in Adults (March 2026)',
      url: 'https://www.ons.org/sites/default/files/2026-03/ons-asco-extravasation-guideline-algorithm-3-2026.pdf',
      checkedOn: '2026-12-25',
    },
    {
      id: 'savene',
      name: 'EMC SmPC: Savene (dexrazoxane), 4.2–4.5',
      url: 'https://www.medicines.org.uk/emc/product/100135/smpc',
      checkedOn: '2026-12-25',
    },
    {
      id: 'wm',
      name: 'NHS West Midlands: Management of Extravasation of a Systemic Anti-Cancer Therapy (2017, review due 2019)',
      url: 'https://www.england.nhs.uk/midlands/wp-content/uploads/sites/46/2019/05/management-extravasation-of-a-systemic-anti-cancer-therapy-including-cytotoxic-agents.pdf',
      checkedOn: '2026-12-25',
      updatedOn: '2017-07-19',
    },
    {
      id: 'polatuzumab',
      name: 'FDA label: POLIVY (polatuzumab vedotin), 5.8 Infusion Site Extravasation Injury',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=20a16ab2-f338-4abb-9dcd-254bd949a2bc',
      checkedOn: '2026-12-25',
      updatedOn: '2026-08-24',
    },
    {
      id: 'brentuximab',
      name: 'EMC SmPC: Adcetris (brentuximab vedotin), 4.4 and 4.8',
      url: 'https://www.medicines.org.uk/emc/product/2859/smpc',
      checkedOn: '2026-12-25',
    },
    {
      id: 'dacarbazine',
      name: 'FDA label: Dacarbazine for injection, Precautions',
      url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b6b97e41-5f15-498c-abfb-d8443ea4d216',
      checkedOn: '2026-12-25',
      updatedOn: '2022-10-20',
    },
    {
      id: 'register',
      name: 'Державний реєстр лікарських засобів України (відкриті дані), зріз від 24.12.2026',
      url: 'https://data.gov.ua/dataset/fded13b8-4e2c-4c48-bf14-65d0e3106463',
      checkedOn: '2026-12-25',
    },
  ],
}

export default entry
