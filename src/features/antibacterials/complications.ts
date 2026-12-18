/**
 * Infectious complications by site in haematology patients: catheter-related bloodstream
 * infection, neutropenic enterocolitis, C. difficile infection, lung infiltrates in neutropenia,
 * and skin and soft-tissue infection in neutropenia. For each: how to confirm it, what to give,
 * what not to do, source control, and how long.
 *
 * Every point is cut out of the sources it names — the AGIHO/DGHO guidelines (catheter-related
 * infection 2020, gastrointestinal complications 2017, lung infiltrates 2015, fever of unknown
 * origin 2024), the IDSA 2014 skin and soft-tissue guideline and the IDSA/SHEA 2021 C. difficile
 * focused update — and written as our own terse points, never as copied text. Grades are the
 * sources' own (AGIHO: ESCMID A–D / I–III; IDSA: strong/weak, quality). A dose appears only where
 * a source states it, as a `dose` point with that source; where sources differ, a `discrepancy`
 * point names each side and decides nothing.
 *
 * Oral mucositis has no section: no openly readable guideline text on it was found.
 */

import type { NotInCatalog } from './resistance'

export interface ComplicationSource {
  /** Short label shown after every point. */
  short: string
  name: string
  url: string
  /** Journal, year or DOI. */
  version?: string
  checkedOn: string
}

export type ComplicationTopic =
  'diagnosis' | 'therapy' | 'avoid' | 'source' | 'duration' | 'dose' | 'discrepancy'

export const COMPLICATION_TOPICS: ComplicationTopic[] = [
  'diagnosis',
  'therapy',
  'avoid',
  'source',
  'duration',
  'dose',
  'discrepancy',
]

export interface ComplicationPoint {
  topic: ComplicationTopic
  text: string
  sources: ComplicationSource[]
}

export interface ComplicationSection {
  id: string
  title: string
  /** Drug cards in `data/drugs` the section names. */
  drugIds: string[]
  notInCatalog: NotInCatalog[]
  /** Class cards of `classes.ts` that hold related facts. */
  classIds: string[]
  points: ComplicationPoint[]
}

const CHECKED = '2026-12-18'
const PMC = 'https://pmc.ncbi.nlm.nih.gov/articles'

const AGIHO_CVC: ComplicationSource = {
  short: 'AGIHO 2020, катетер',
  name: 'AGIHO/DGHO: Central venous catheter-related infections in hematology and oncology: 2020 updated guidelines on diagnosis, management, and prevention (Böll B et al.)',
  url: `${PMC}/PMC7782365/`,
  version: 'Ann Hematol 2021;100:239–59, doi 10.1007/s00277-020-04286-x',
  checkedOn: CHECKED,
}

const AGIHO_GI: ComplicationSource = {
  short: 'AGIHO 2017, ШКТ',
  name: 'AGIHO/DGHO: Diagnosis and management of gastrointestinal complications in adult cancer patients: 2017 updated evidence-based guidelines (Schmidt-Hieber M et al.)',
  url: `${PMC}/PMC5748412/`,
  version: 'Ann Hematol 2018;97:31–49, doi 10.1007/s00277-017-3183-7',
  checkedOn: CHECKED,
}

const AGIHO_LUNG: ComplicationSource = {
  short: 'AGIHO 2015, легені',
  name: 'AGIHO/DGHO: Diagnosis and antimicrobial therapy of lung infiltrates in febrile neutropenic patients (allogeneic SCT excluded): updated guidelines (Maschmeyer G et al.)',
  url: `${PMC}/PMC4269340/`,
  version: 'Ann Oncol 2015;26:21–33, doi 10.1093/annonc/mdu192',
  checkedOn: CHECKED,
}

const AGIHO_FUO: ComplicationSource = {
  short: 'AGIHO 2024, FUO',
  name: 'AGIHO/DGHO: 2024 update of the guideline on diagnosis and empirical treatment of fever of unknown origin (FUO) in adult neutropenic patients (Sandherr M et al.)',
  url: `${PMC}/PMC11836497/`,
  version: 'Lancet Reg Health Eur 2025;51:101214, doi 10.1016/j.lanepe.2025.101214',
  checkedOn: CHECKED,
}

const IDSA_SSTI: ComplicationSource = {
  short: 'IDSA 2014, шкіра',
  name: 'IDSA: Practice Guidelines for the Diagnosis and Management of Skin and Soft Tissue Infections: 2014 Update (Stevens DL et al.), executive summary',
  url: 'https://academic.oup.com/cid/article/59/2/147/442347',
  version: 'Clin Infect Dis 2014;59:147–59, doi 10.1093/cid/ciu444',
  checkedOn: CHECKED,
}

const IDSA_CDI: ComplicationSource = {
  short: 'IDSA/SHEA 2021, C. difficile',
  name: 'IDSA/SHEA: 2021 Focused Update Guidelines on Management of Clostridioides difficile Infection in Adults (Johnson S et al.)',
  url: 'https://academic.oup.com/cid/article/73/5/e1029/6298219',
  version: 'Clin Infect Dis 2021;73:e1029–44, doi 10.1093/cid/ciab549',
  checkedOn: CHECKED,
}

const IDSA_AMR: ComplicationSource = {
  short: 'IDSA 2026, резистентні',
  name: 'IDSA 2026 Guidance on the Treatment of Antimicrobial Resistant Gram-Negative Infections (Tamma PD et al.)',
  url: 'https://www.idsociety.org/practice-guideline/amr-guidance/',
  version: 'версія 5.0, doi 10.1093/cid/ciag481',
  checkedOn: '2026-11-22',
}

const p = (
  topic: ComplicationTopic,
  text: string,
  ...sources: ComplicationSource[]
): ComplicationPoint => ({ topic, text, sources })

const unregistered = (name: string): NotInCatalog => ({ name, status: 'unregistered' })

export const COMPLICATIONS: ComplicationSection[] = [
  {
    id: 'crbsi',
    title: 'Катетер-асоційована інфекція кровотоку (ЦВК, порт)',
    drugIds: [
      'piperacillin-tazobactam',
      'imipenem-cilastatin',
      'meropenem',
      'vancomycin',
      'teicoplanin',
      'linezolid',
      'daptomycin',
      'co-trimoxazole',
      'levofloxacin',
      'caspofungin',
      'amphotericin-b-liposomal',
      'fluconazole',
    ],
    notInCatalog: [],
    classIds: ['glycopeptides', 'oxazolidinones'],
    points: [
      p(
        'diagnosis',
        'До видалення катетера: пара флаконів (аеробний + анаеробний) з периферичної вени і пара з ЦВК (AIIt); з багатопросвітного катетера — окремо з кожного просвіту (BII)',
        AGIHO_CVC,
      ),
      p(
        'diagnosis',
        'Різниця часу до позитивності (культура з ЦВК стає позитивною >2 год раніше за периферичну) підтверджує інфекцію катетера (AIIt) — але не для S. aureus і Candida: там вона не підходить ні для діагнозу, ні для рішення зберегти катетер (DIIt)',
        AGIHO_CVC,
      ),
      p(
        'diagnosis',
        'Після видалення — посів кінчика катетера (AIIt); мазки зі шкіри навколо виходу не рекомендовані (DIII); у пацієнтів з раком не користуватися визначенням CLABSI (CDC), а градацією «достовірна / ймовірна / можлива» інфекція катетера (DII/AII)',
        AGIHO_CVC,
      ),
      p(
        'therapy',
        'Системні антибіотики — одразу після посівів; для пацієнтів з глибокою нейтропенією високого ризику емпірично піперацилін/тазобактам, іміпенем або меропенем з урахуванням тяжкості, колонізації резистентними й місцевої резистентності',
        AGIHO_CVC,
      ),
      p(
        'therapy',
        'Після результатів — звузити за чутливістю (AII); глікопептид — лише для MRSA, метицилін-резистентних коагулазонегативних стафілококів чи ампіцилін-резистентних ентерококів',
        AGIHO_CVC,
      ),
      p(
        'avoid',
        'Емпіричний глікопептид до мікробіологічного підтвердження грампозитивної інфекції катетера (DI); заміна катетера по провіднику замість видалення (DIII)',
        AGIHO_CVC,
      ),
      p(
        'source',
        'Видаляти катетер завжди, коли можливо (AIIt); обов’язково — при інфекції тунелю чи кишені порту (BIII), при S. aureus і Candida — рано (AIIt), при грамнегативних — протягом 48–72 год (BIIt)',
        AGIHO_CVC,
      ),
      p(
        'source',
        'Рано видаляти при погіршенні, сепсисі/шоку, ендокардиті, септичному тромбозі, абсцесі, остеомієліті (BIII) і при бактеріємії, що триває >72 год на адекватній терапії',
        AGIHO_CVC,
      ),
      p(
        'source',
        'Коагулазонегативні стафілококи чи Corynebacterium jeikeium у стабільного пацієнта — катетер можна спершу зберегти (BIIt); антибіотиковий «замок» — варіант для імплантованого катетера, який дуже потрібен, разом із системною терапією (BIII), гірше працює при S. aureus і Candida',
        AGIHO_CVC,
      ),
      p(
        'duration',
        'Неускладнена інфекція — щонайменше 7 днів, рахуючи день першого стерильного посіву крові першим (AII); в імунокомпрометованих — щонайменше 2 тижні (BIII)',
        AGIHO_CVC,
      ),
      p(
        'duration',
        'MSSA — щонайменше 2 тижні з раннім видаленням (AII); MRSA (глікопептид, лінезолід чи даптоміцин) — ≥2 тижні, при ускладненнях 4–6 тижнів; P. aeruginosa — ≥2 тижні; S. maltophilia — ко-тримоксазол ≥2 тижні (при алергії левофлоксацин)',
        AGIHO_CVC,
      ),
      p(
        'duration',
        'Коагулазонегативні стафілококи й ентерококи при триваючій нейтропенії — 5–7 днів після нормалізації температури; Candida — ≥2 тижні від першого стерильного посіву з видаленням катетера; після завершення — контрольні посіви крові (AII)',
        AGIHO_CVC,
      ),
      p(
        'diagnosis',
        'Коагулазонегативні стафілококи та інші шкірні коменсали лише в одному з двох флаконів зазвичай розцінюють як контамінацію',
        AGIHO_FUO,
      ),
    ],
  },
  {
    id: 'nec',
    title: 'Нейтропенічний ентероколіт (тифліт)',
    drugIds: [
      'piperacillin-tazobactam',
      'imipenem-cilastatin',
      'meropenem',
      'metronidazole',
      'vancomycin',
    ],
    notInCatalog: [],
    classIds: ['carbapenems', 'metronidazole'],
    points: [
      p(
        'diagnosis',
        'Критерії: лихоманка, біль у животі й потовщення кишкової стінки >4 мм (поперечний зріз) на протязі >30 мм (поздовжній) за УЗД чи КТ; головний чинник ризику — високі дози цитарабіну з антрациклінами',
        AGIHO_GI,
      ),
      p(
        'diagnosis',
        'Візуалізація — для підтвердження й виключення перфорації; посіви крові (найчастіше Enterobacterales), посів калу й токсин C. difficile; ендоскопію з біопсією не робити через ризик перфорації',
        AGIHO_GI,
      ),
      p(
        'therapy',
        'Консервативно: щадна дієта, гідратація, адекватне знеболення (BIII); антибіотики — піперацилін/тазобактам, іміпенем/циластатин або меропенем (BIII)',
        AGIHO_GI,
      ),
      p(
        'therapy',
        'Емпіричну протигрибкову терапію можна обговорити, якщо її ще не призначено з приводу персистуючої фебрильної нейтропенії (BIII)',
        AGIHO_GI,
      ),
      p(
        'avoid',
        'Додавати метронідазол чи ванкоміцин до цих режимів — досліджень користі немає (CIII)',
        AGIHO_GI,
      ),
      p(
        'source',
        'Хірурга залучати рано, але оперувати нейтропенічного чи тромбоцитопенічного пацієнта лише в тяжких випадках, напр. при перфорації (BIII)',
        AGIHO_GI,
      ),
      p('duration', 'До зникнення клінічних ознак і виходу з нейтропенії', AGIHO_GI),
    ],
  },
  {
    id: 'cdi',
    title: 'Інфекція Clostridioides difficile',
    drugIds: ['vancomycin', 'metronidazole', 'teicoplanin', 'tigecycline'],
    notInCatalog: [
      unregistered('фідаксоміцин'),
      unregistered('безлотоксумаб'),
      {
        name: 'рифаксимін',
        status: 'registered',
        registration: 'UA/9360/01/01 Альфа Нормікс',
      },
    ],
    classIds: ['glycopeptides', 'metronidazole'],
    points: [
      p(
        'diagnosis',
        'Один зразок неоформленого калу на початку епізоду, повторно не досліджувати; двоетапний алгоритм (GDH-імуноферментний чи NAAT, далі токсин A/B); при нейтропенії й тяжкому коліті ендоскопія протипоказана',
        AGIHO_GI,
      ),
      p(
        'diagnosis',
        'Ознаки тяжкості: лейкоцити >15×10⁹/л, креатинін >50% від вихідного, лактат ≥5 ммоль/л, альбумін <30 г/л, ознаки коліту; імунодефіцит теж відносить до групи тяжкого перебігу — пацієнти, що отримують протипухлинне лікування, рідко бувають «нетяжкими»',
        AGIHO_GI,
      ),
      p(
        'therapy',
        'Перший епізод: фідаксоміцин краще за стандартний курс ванкоміцину (умовна рекомендація, помірна достовірність); ванкоміцин — прийнятна альтернатива, якщо фідаксоміцину немає',
        IDSA_CDI,
      ),
      p(
        'therapy',
        'Перший рецидив: фідаксоміцин (стандартно чи подовжено-пульсово); альтернатива — ванкоміцин зі зниженням дози й пульсами. Повторні рецидиви: ще й ванкоміцин з подальшим рифаксиміном або трансплантація фекальної мікробіоти після ≥2 рецидивів',
        IDSA_CDI,
      ),
      p(
        'therapy',
        'Відмінити антибіотики, що не потрібні для лікування C. difficile (AII), хоча при фебрильній нейтропенії це не завжди можливо; спектр — не ширший за потрібний (BIII); при тяжкому перебігу й високій підозрі можна почати емпірично (BIII)',
        AGIHO_GI,
      ),
      p(
        'avoid',
        'Метронідазол при тяжкому перебігу (DI); антиперистальтичні засоби, зокрема опіати (DIIu); трансплантацію фекальної мікробіоти — по змозі не під час нейтропенії',
        AGIHO_GI,
      ),
      p('avoid', 'Фідаксоміцин при фульмінантному перебігу — даних немає', IDSA_CDI),
      p(
        'source',
        'При ускладненому перебігу — рання хірургічна оцінка; оперувати нейтропенічного чи тромбоцитопенічного пацієнта лише у вибраних випадках (BIII)',
        AGIHO_GI,
      ),
      p('duration', 'Стандартний курс — 10 днів', AGIHO_GI, IDSA_CDI),
      p(
        'dose',
        'Ванкоміцин 125 мг перорально 4 рази на добу 10 днів; фідаксоміцин 200 мг перорально 2 рази на добу 10 днів',
        AGIHO_GI,
        IDSA_CDI,
      ),
      p(
        'dose',
        'Фідаксоміцин подовжено-пульсово: 200 мг 2 рази на добу 5 днів, далі 200 мг через день 20 днів',
        IDSA_CDI,
      ),
      p(
        'dose',
        'Ванкоміцин зі зниженням дози, напр.: 125 мг 4 рази на добу 10–14 днів, 2 рази на добу 7 днів, 1 раз на добу 7 днів, далі кожні 2–3 дні 2–8 тижнів; при повторних рецидивах — 125 мг 4 рази на добу 10 днів, далі рифаксимін 400 мг 3 рази на добу 20 днів',
        IDSA_CDI,
      ),
      p(
        'dose',
        'Перорально неможливо: метронідазол 500 мг в/в 3 рази на добу 10 днів (AIIu); при тяжкому перебігу ще й ванкоміцин 500 мг у товсту кишку кожні 4–12 год та/або 500 мг 4 рази на добу через назогастральний зонд (CIII)',
        AGIHO_GI,
      ),
      p(
        'dose',
        'Фульмінантний перебіг (гіпотензія чи шок, ілеус, мегаколон): ванкоміцин 500 мг 4 рази на добу перорально чи через зонд, при ілеусі — ще й ректально; метронідазол 500 мг в/в кожні 8 год (рекомендація 2017 року, оновленням не змінена)',
        IDSA_CDI,
      ),
      p(
        'dose',
        'Безлотоксумаб 10 мг/кг в/в одноразово — як доповнення до антибіотиків для профілактики рецидиву',
        AGIHO_GI,
        IDSA_CDI,
      ),
      p(
        'discrepancy',
        'AGIHO 2017: ванкоміцин і фідаксоміцин рівноцінні (AI), метронідазол 400 мг 3 рази на добу допустимий при нетяжкому перебігу (BIIt); IDSA/SHEA 2021: перевага фідаксоміцину, метронідазол — лише при нетяжкому перебігу, коли інших немає',
        AGIHO_GI,
        IDSA_CDI,
      ),
    ],
  },
  {
    id: 'lung',
    title: 'Легеневі інфільтрати при фебрильній нейтропенії',
    drugIds: [
      'voriconazole',
      'amphotericin-b-liposomal',
      'posaconazole',
      'co-trimoxazole',
      'clindamycin',
      'pentamidine',
      'piperacillin-tazobactam',
      'ceftazidime',
      'imipenem-cilastatin',
      'meropenem',
      'cefepime',
      'amikacin',
      'gentamicin',
      'tobramycin',
      'ciprofloxacin',
    ],
    notInCatalog: [
      {
        name: 'ганцикловір в/в',
        status: 'registered',
        registration: 'напр. UA/10598/01/01 Цимевен',
      },
      unregistered('фоскарнет'),
      unregistered('примахін'),
    ],
    classIds: ['sulfonamides', 'aminoglycosides', 'clindamycin-macrolides'],
    points: [
      p(
        'diagnosis',
        'Метод вибору — мультизрізова чи високороздільна КТ легень (AII), не пізніше 24 год від появи показання (AII); звичайна рентгенографія при нейтропенії малочутлива й не рекомендована (DI)',
        AGIHO_LUNG,
        AGIHO_FUO,
      ),
      p(
        'diagnosis',
        'Лихоманка без вогнища, що не минає за 72–96 год першої лінії: повторний огляд, КТ органів грудної клітки (і пазух, якщо є симптоми) та мікробіологія (AII)',
        AGIHO_LUNG,
      ),
      p(
        'diagnosis',
        'Інфільтрати, підозрілі на грибкову інфекцію, — бронхоальвеолярний лаваж обов’язковий (AI); без легеневих симптомів на широкому спектрі він рідко змінює лікування',
        AGIHO_FUO,
      ),
      p(
        'diagnosis',
        'ЖБАЛ: віруси (CMV, грип, парагрип, РСВ та ін.), кількісна ПЛР на Pneumocystis (>1450 копій/мл — підстава лікувати), галактоманан (хибнопозитивний при деяких бета-лактамах, зокрема піперацилін/тазобактамі); антиген Legionella в сечі; ентерококи й коагулазонегативні стафілококи — не збудники інфільтратів',
        AGIHO_LUNG,
      ),
      p(
        'therapy',
        'Інфільтрати, не типові для пневмоцистної чи часткової бактеріальної пневмонії, — протиплісенева терапія (AII): вориконазол або ліпосомальний амфотерицин B (AII); на профілактиці позаконазолом чи вориконазолом — перейти на ліпосомальний амфотерицин B (CIII)',
        AGIHO_LUNG,
      ),
      p(
        'therapy',
        'Підозра на пневмоцистну пневмонію (характер інфільтратів і нове підвищення ЛДГ) — лікувати ще до бронхоскопії (BII); препарат вибору — високі дози ко-тримоксазолу (AII), при непереносимості чи неефективності — кліндаміцин + примахін (BII); після лікування — вторинна профілактика (AII) ко-тримоксазолом або щомісячним інгаляційним пентамідином (BII)',
        AGIHO_LUNG,
      ),
      p(
        'therapy',
        'Пневмонія P. aeruginosa: антисинегнійний бета-лактам — піперацилін(/тазобактам), цефтазидим, іміпенем, меропенем чи цефепім (AI); + аміноглікозид, якщо місцева резистентність до бета-лактамів висока (BII); без аміноглікозиду — + ципрофлоксацин (BII)',
        AGIHO_LUNG,
      ),
      p(
        'therapy',
        'Пневмонія S. maltophilia — ко-тримоксазол (AII) у дозі, як для пневмоцистної пневмонії (BIII); CMV-пневмонія — ганцикловір чи фоскарнет в/в (AII)',
        AGIHO_LUNG,
      ),
      p(
        'avoid',
        'Емпірично (без переконливої мікробіологічної знахідки) у тяжко нейтропенічних госпіталізованих — противірусні, макроліди, аміноглікозиди чи фторхінолони (DII)',
        AGIHO_LUNG,
      ),
      p(
        'duration',
        'Відповідь оцінювати щодня (AII); повторна КТ — не раніше 7 днів лікування (BII), без покращення — саме на 7-й день; лихоманка, прогресування інфільтратів і ріст запальних маркерів після 7 днів — повторна діагностика й зміна режиму (AIII)',
        AGIHO_LUNG,
      ),
      p(
        'discrepancy',
        'S. maltophilia: AGIHO 2015 — ко-тримоксазол препарат вибору (AII); IDSA 2026 — перевага цефідероколу, ко-тримоксазол лише в комбінації (див. блок «Цільова терапія за типом резистентності»)',
        AGIHO_LUNG,
        IDSA_AMR,
      ),
    ],
  },
  {
    id: 'ssti',
    title: 'Інфекції шкіри й м’яких тканин при нейтропенії',
    drugIds: [
      'vancomycin',
      'cefepime',
      'meropenem',
      'imipenem-cilastatin',
      'piperacillin-tazobactam',
      'linezolid',
      'daptomycin',
      'aciclovir',
    ],
    notInCatalog: [unregistered('цефтаролін')],
    classIds: ['glycopeptides', 'oxazolidinones'],
    points: [
      p(
        'diagnosis',
        'Щодня оглядати шкіру, слизові, перианальну ділянку, місця пункцій і виходу ЦВК, приносові пазухи (AIII)',
        AGIHO_FUO,
      ),
      p(
        'diagnosis',
        'Широкий диференційний ряд: медикаментозний висип, лейкемічна інфільтрація, реакція на хіміо- чи променеву терапію, синдром Світа, васкуліт, РТПХ; рано — аспірація чи біопсія для гістології, забарвлень і посівів (сильна)',
        IDSA_SSTI,
      ),
      p(
        'therapy',
        'Перший епізод: госпіталізація; ванкоміцин + антисинегнійний препарат (цефепім, карбапенем або піперацилін/тазобактам) (сильна, висока); далі — за чутливістю',
        IDSA_SSTI,
      ),
      p(
        'therapy',
        'Підозра чи підтвердження шкірного або дисемінованого HSV/VZV — ацикловір в/в (сильна, помірна)',
        IDSA_SSTI,
      ),
      p(
        'therapy',
        'Персистуючий чи повторний епізод: додати протигрибковий препарат (сильна, висока); якщо ще не було — ванкоміцин чи інший грампозитивний (лінезолід, даптоміцин, цефтаролін); покрити резистентні бактерії, якщо пацієнт уже на антибіотиках',
        IDSA_SSTI,
      ),
      p('avoid', 'Рутинно Г-КСФ, ГМ-КСФ чи трансфузії гранулоцитів (слабка)', IDSA_SSTI),
      p(
        'source',
        'Абсцес дренувати після відновлення кровотворення; при прогресуючому полімікробному некротизуючому фасциїті чи міонекрозі — оперувати (сильна, низька)',
        IDSA_SSTI,
      ),
      p('duration', 'Більшість бактеріальних інфекцій — 7–14 днів (сильна, помірна)', IDSA_SSTI),
      p(
        'discrepancy',
        'IDSA 2014 при нейтропенічній інфекції шкіри починає одразу з ванкоміцину; AGIHO (катетер 2020, FUO 2024) не радить емпіричний глікопептид до підтвердження грампозитивного збудника (DI)',
        IDSA_SSTI,
        AGIHO_CVC,
      ),
    ],
  },
]

/** All the text of a point the search box looks through. */
function pointText(point: ComplicationPoint): string {
  return [point.text, ...point.sources.map((source) => source.short)].join(' ')
}

/**
 * The sections with only the points that contain the lower-cased query; a section whose title or
 * absent agents match stays whole. All of them for an empty query.
 */
export function findComplications(needle: string): ComplicationSection[] {
  if (needle === '') return COMPLICATIONS
  return COMPLICATIONS.flatMap((section) => {
    const head = [section.title, ...section.notInCatalog.map((item) => item.name)].join(' ')
    if (head.toLowerCase().includes(needle)) return [section]
    const points = section.points.filter((point) => pointText(point).toLowerCase().includes(needle))
    return points.length > 0 ? [{ ...section, points }] : []
  })
}
