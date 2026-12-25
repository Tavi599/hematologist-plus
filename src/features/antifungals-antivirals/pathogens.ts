/**
 * Treatment by pathogen in haematology patients: first line, alternative, what else to do, what
 * to avoid and how long. Every point is cut out of the open guidelines it names (ECIL, AGIHO,
 * ECMM) and written as our own terse point; grades are the sources' own. Where the sources
 * disagree, a `discrepancy` point names both sides and decides nothing.
 */

import type { SourceId } from './agents'

export type PathogenTopic =
  | 'first'
  | 'alternative'
  | 'salvage'
  | 'support'
  | 'avoid'
  | 'duration'
  | 'monitoring'
  | 'prevention'
  | 'discrepancy'

export const PATHOGEN_TOPICS: PathogenTopic[] = [
  'first',
  'alternative',
  'salvage',
  'support',
  'avoid',
  'duration',
  'monitoring',
  'prevention',
  'discrepancy',
]

export interface PathogenPoint {
  topic: PathogenTopic
  text: string
  src: SourceId
}

export interface PathogenSection {
  id: string
  group: 'fungal' | 'viral'
  title: string
  /** Class cards of `agents.ts` with the doses of the drugs named here. */
  classIds: string[]
  points: PathogenPoint[]
}

const p = (topic: PathogenTopic, text: string, src: SourceId): PathogenPoint => ({
  topic,
  text,
  src,
})

export const PATHOGENS: PathogenSection[] = [
  {
    id: 'candidaemia',
    group: 'fungal',
    title: 'Кандидемія та інвазивний кандидоз',
    classIds: ['echinocandins', 'azoles', 'polyenes'],
    points: [
      p(
        'first',
        'До визначення виду — ехінокандин: каспофунгін, мікафунгін або анідулафунгін (при гемобластозах A II)',
        'ecil-ifd',
      ),
      p('alternative', 'Ліпосомальний амфотерицин B — якщо ехінокандини протипоказані', 'ecil-ifd'),
      p(
        'alternative',
        'C. parapsilosis: доречніший флуконазол; якщо на ехінокандині вже є клінічна й мікробіологічна відповідь, його можна продовжити',
        'ecil-ifd',
      ),
      p(
        'alternative',
        'Перехід на флуконазол: стабільний хворий, чутливий вид, після 5 днів в/в лікування. C. krusei — перорально вориконазол',
        'ecil-ifd',
      ),
      p('support', 'Видалити центральний катетер якнайраніше, коли це можливо (A II)', 'agiho-ifd'),
      p(
        'support',
        'Огляд очного дна та УЗД печінки, селезінки й нирок — під час і після відновлення нейтрофілів',
        'agiho-ifd',
      ),
      p(
        'duration',
        'Щонайменше 14 днів після першої негативної гемокультури і зникнення симптомів (B I); при ураженні органів — довше',
        'agiho-ifd',
      ),
      p(
        'monitoring',
        'Гарячка тримається після відновлення нейтрофілів — подумати про хронічний дисемінований (гепатолієнальний) кандидоз',
        'agiho-ifd',
      ),
      p(
        'alternative',
        'Хронічний дисемінований кандидоз: тривалий флуконазол 400–800 мг на добу, якщо штам чутливий',
        'agiho-ifd',
      ),
    ],
  },
  {
    id: 'aspergillosis',
    group: 'fungal',
    title: 'Інвазивний аспергільоз',
    classIds: ['azoles', 'polyenes', 'echinocandins'],
    points: [
      p('first', 'Вориконазол або ізавуконазол (обидва A I)', 'ecil-ifd'),
      p(
        'alternative',
        'Ліпосомальний амфотерицин B 3 мг/кг на добу (A II) — коли азол не підходить',
        'agiho-ifd',
      ),
      p(
        'salvage',
        'Ліпосомальний амфотерицин B, каспофунгін, позаконазол або вориконазол (B II); краще змінити клас препарату (C III)',
        'agiho-ifd',
      ),
      p(
        'support',
        'Поодинокі вогнища — резекція разом із протигрибковим лікуванням (A II)',
        'agiho-ifd',
      ),
      p('avoid', 'Звичайний (дезоксихолатний) амфотерицин B не застосовувати', 'ecil-ifd'),
      p(
        'duration',
        'До кінця нейтропенії й до зникнення вогнищ або рубцевих змін, це може тривати до 12 тижнів (B III); відповідь оцінювали щонайменше через 6 тижнів',
        'agiho-ifd',
      ),
      p(
        'monitoring',
        'Прорив на профілактиці вориконазолом чи позаконазолом: ECIL рекомендації не дає, бо досліджень немає',
        'ecil-ifd',
      ),
      p(
        'discrepancy',
        'Вориконазол + анідулафунгін на старті: AGIHO — B II, для відібраних хворих високого ризику; ECIL-6 — C I, рутинно не радить',
        'agiho-ifd',
      ),
    ],
  },
  {
    id: 'mucormycosis',
    group: 'fungal',
    title: 'Мукормікоз',
    classIds: ['polyenes', 'azoles'],
    points: [
      p(
        'first',
        'Негайно: хірургічне видалення уражених тканин і ліпосомальний амфотерицин B 5–10 мг/кг на добу',
        'ecmm-mucor',
      ),
      p(
        'first',
        'Повна доза з першого дня, без поступового нарощування; при ураженні ЦНС — 10 мг/кг на добу',
        'ecmm-mucor',
      ),
      p(
        'alternative',
        'Ізавуконазол: 200 мг тричі на добу в дні 1–2, далі 200 мг на добу (B II)',
        'ecmm-mucor',
      ),
      p(
        'alternative',
        'Позаконазол, таблетки або в/в: 300 мг двічі в день 1, далі 300 мг на добу (B II); суспензія слабша (C II)',
        'ecmm-mucor',
      ),
      p(
        'alternative',
        'Ліпідний комплекс амфотерицину B 5 мг/кг на добу — якщо ЦНС не уражена (B II)',
        'ecmm-mucor',
      ),
      p(
        'salvage',
        'Перейти на інший клас: ізавуконазол або позаконазол після амфотерицину B і навпаки',
        'ecmm-mucor',
      ),
      p(
        'monitoring',
        'При значному погіршенні функції нирок дозу амфотерицину B можна зменшити, але менше 5 мг/кг на добу — слабка рекомендація',
        'ecmm-mucor',
      ),
      p(
        'duration',
        'Точний строк невідомий, зазвичай тижні або місяці: до відновлення імунітету, зникнення симптомів і суттєвого поліпшення на КТ чи МРТ',
        'ecmm-mucor',
      ),
    ],
  },
  {
    id: 'cryptococcosis',
    group: 'fungal',
    title: 'Криптококоз ЦНС',
    classIds: ['polyenes', 'flucytosine', 'azoles'],
    points: [
      p(
        'first',
        'Індукція: ліпосомальний амфотерицин B 3–5 мг/кг на добу + флуцитозин 25 мг/кг 4 рази на добу, щонайменше 2–6 тижнів (A II)',
        'agiho-ifd',
      ),
      p(
        'first',
        'Далі флуконазол: консолідація 400–800 мг на добу 2 тижні, потім підтримка 200 мг на добу щонайменше рік (B I)',
        'agiho-ifd',
      ),
      p(
        'alternative',
        'Флуцитозину немає (в Україні не зареєстрований): ліпосомальний амфотерицин B + флуконазол 800 мг на добу або вориконазол (B II)',
        'agiho-ifd',
      ),
      p(
        'salvage',
        'Ліпосомальний амфотерицин B сам, ліпідний комплекс або вориконазол (B II); позаконазол, ізавуконазол (B III)',
        'agiho-ifd',
      ),
      p('avoid', 'Ехінокандини на криптокок не діють', 'agiho-ifd'),
    ],
  },
  {
    id: 'fusariosis',
    group: 'fungal',
    title: 'Фузаріоз',
    classIds: ['polyenes', 'azoles'],
    points: [
      p('first', 'Ліпосомальний амфотерицин B або вориконазол (B II)', 'agiho-ifd'),
      p(
        'alternative',
        'Дуже тяжкий стан: обидва разом (B III); запасні — позаконазол або ліпідний комплекс амфотерицину B (B III)',
        'agiho-ifd',
      ),
    ],
  },
  {
    id: 'pneumocystis',
    group: 'fungal',
    title: 'Пневмоцистна пневмонія',
    classIds: [],
    points: [
      p('avoid', 'Примахін при дефіциті Г6ФД — ризик гемолізу', 'ecil-pcp'),
      p(
        'first',
        'Ко-тримоксазол: триметоприм 15–20 мг/кг + сульфаметоксазол 75–100 мг/кг на добу (A II)',
        'ecil-pcp',
      ),
      p(
        'alternative',
        'Примахін 30 мг на добу + кліндаміцин 600 мг тричі на добу; пентамідин в/в 4 мг/кг на добу; атоваквон 750 мг 2–3 рази на добу (усі C II)',
        'ecil-pcp',
      ),
      p(
        'monitoring',
        'Оцінити на 8-й день: немає поліпшення — повторити бронхоскопію з БАЛ, шукати коінфекцію',
        'ecil-pcp',
      ),
      p('salvage', 'Примахін + кліндаміцин або пентамідин в/в 4 мг/кг на добу', 'ecil-pcp'),
      p(
        'avoid',
        'Кортикостероїди при дихальній недостатності без ВІЛ — не рутинно, рішення індивідуальне (B II)',
        'ecil-pcp',
      ),
      p('duration', 'Звичайно 3 тижні; при легкому перебігу щонайменше 2 тижні', 'ecil-pcp'),
      p('prevention', 'Після лікування — вторинна профілактика (A II)', 'ecil-pcp'),
    ],
  },
  {
    id: 'cmv',
    group: 'viral',
    title: 'ЦМВ після алогенної ТГСК та при гемобластозах',
    classIds: ['cmv'],
    points: [
      p(
        'first',
        'Превентивно (вірус у крові без хвороби): ганцикловір або фоскарнет; валганцикловір — крім тяжкої РТПХ кишки',
        'ecil-cmv',
      ),
      p(
        'first',
        'ЦМВ-хвороба: ганцикловір в/в (A II); фоскарнет — при токсичності чи резистентності (A III)',
        'ecil-cmv',
      ),
      p(
        'salvage',
        'Змінити ганцикловір на фоскарнет або навпаки; цидофовір 5 мг/кг на тиждень — друга або третя лінія (B II)',
        'ecil-cmv',
      ),
      p(
        'support',
        'По змозі зменшити імуносупресію; імуноглобулін можна розглянути лише при ЦМВ-пневмонії (C III)',
        'ecil-cmv',
      ),
      p(
        'duration',
        'Превентивне лікування — щонайменше 2 тижні й щонайменше один негативний тест; якщо вірус ще є — підтримка раз на добу',
        'ecil-cmv',
      ),
      p(
        'monitoring',
        'Ріст навантаження в перші 2 тижні ще не означає невдачі й не вимагає заміни препарату',
        'ecil-cmv',
      ),
      p(
        'monitoring',
        'Рефрактерність: ріст понад 1 log₁₀ після щонайменше 2 тижнів належного лікування — перевірити резистентність',
        'ecil-cmv',
      ),
      p(
        'discrepancy',
        'Марибавір: ECIL-7 (2019) рекомендації ще не давала; пізніше його схвалено при рефрактерній ЦМВ-інфекції після трансплантації (400 мг двічі на добу). В Україні не зареєстрований',
        'fda-livtencity',
      ),
    ],
  },
  {
    id: 'hsv-vzv',
    group: 'viral',
    title: 'ВПГ і ВЗВ',
    classIds: ['hsv-vzv'],
    points: [
      p(
        'first',
        'Локальна реактивація ВПГ, коли потрібне в/в лікування: ацикловір 5 мг/кг тричі на добу',
        'agiho-hsv',
      ),
      p(
        'first',
        'Дисемінована, церебральна чи вісцеральна інфекція ВПГ або ВЗВ, а також оперізувальний герпес в/в: ацикловір 10 мг/кг тричі на добу',
        'agiho-hsv',
      ),
      p(
        'duration',
        'Зазвичай 7–10 днів; дисемінована, церебральна й вісцеральна — щонайменше 14 днів',
        'agiho-hsv',
      ),
      p(
        'monitoring',
        'На пероральному лікуванні — часті огляди: поширення по шкірі, ознаки ураження ЦНС чи органів вимагають переходу на в/в ацикловір',
        'agiho-hsv',
      ),
      p(
        'salvage',
        'ВПГ, стійкий до ацикловіру: фоскарнет 40 мг/кг кожні 8 або 12 год',
        'fda-foscarnet',
      ),
      p(
        'avoid',
        'Бривудин: не схвалений при імунодефіциті, протипоказаний із 5-фторурацилом і капецитабіном (смертельна мієлотоксичність)',
        'agiho-hsv',
      ),
      p(
        'prevention',
        'Ацикловір 400 мг двічі на добу перорально; валацикловір — альтернатива (B I)',
        'agiho-hsv',
      ),
    ],
  },
  {
    id: 'adenovirus',
    group: 'viral',
    title: 'Аденовірус після алогенної ТГСК',
    classIds: ['cmv', 'rsv'],
    points: [
      p('support', 'Насамперед зменшити імуносупресію, коли це можливо (A II)', 'ecil-adv'),
      p(
        'first',
        'Цидофовір в/в (B III): найчастіше 5 мг/кг раз на тиждень 2–3 дози, далі раз на 2 тижні, з пробенецидом і гіпергідратацією. В Україні не зареєстрований',
        'ecil-adv',
      ),
      p(
        'alternative',
        'Імуноглобулін в/в — розглянути (B III); вірусоспецифічні Т-клітини, якщо доступні (B III)',
        'ecil-adv',
      ),
      p(
        'alternative',
        'Рибавірин загалом не рекомендований; можна розглянути при типі C, особливо зі зниженою функцією нирок (C III)',
        'ecil-adv',
      ),
      p('monitoring', 'Контролювати вірусне навантаження під час лікування', 'ecil-adv'),
      p('prevention', 'Противірусна профілактика не рекомендована', 'ecil-adv'),
    ],
  },
  {
    id: 'bk',
    group: 'viral',
    title: 'BK-вірус: геморагічний цистит після ТГСК',
    classIds: ['cmv'],
    points: [
      p(
        'first',
        'Підтримувальне лікування: знеболення, гідратація, тромбоцити з вищим порогом переливання (A III)',
        'ecil-bk',
      ),
      p(
        'alternative',
        'Гіпербарична оксигенація або фібриновий клей через цистоскоп — де доступно (C III)',
        'ecil-bk',
      ),
      p(
        'alternative',
        'Цидофовір в/в — слабка рекомендація (C), дози ECIL не радить: у дослідженнях 3–5 мг/кг із пробенецидом або 0,5–1,5 мг/кг без нього',
        'ecil-bk',
      ),
      p(
        'avoid',
        'Ципрофлоксацин для профілактики не рекомендований: на цистит не впливає',
        'ecil-bk',
      ),
      p('avoid', 'Безсимптомних реципієнтів на BK рутинно не обстежувати', 'ecil-bk'),
    ],
  },
  {
    id: 'covid',
    group: 'viral',
    title: 'COVID-19',
    classIds: ['covid'],
    points: [
      p(
        'first',
        'Легкий і помірний перебіг: нірматрелвір/ритонавір (A II) або ремдесивір (B II), якомога раніше',
        'ecil-covid',
      ),
      p('first', 'Потреба в кисні або критичний стан: ремдесивір (A II)', 'ecil-covid'),
      p(
        'alternative',
        'Дуже тяжкий імунодефіцит: поєднання двох противірусних або довше лікування',
        'ecil-covid',
      ),
      p(
        'support',
        'Стероїди — лише при потребі в кисні, доведеному запаленні й без коінфекції: дексаметазон 6 мг на добу 10 днів або метилпреднізолон 0,5–1 мг/кг на добу 3–7 днів (B II)',
        'ecil-covid',
      ),
      p(
        'support',
        'Критичний стан, запалення наростає попри стероїди: тоцилізумаб, сарилумаб або барицитиніб (B II)',
        'ecil-covid',
      ),
      p('avoid', 'Стероїди при легкому й помірному перебігу (D II)', 'ecil-covid'),
    ],
  },
  {
    id: 'rsv',
    group: 'viral',
    title: 'РСВ',
    classIds: ['rsv'],
    points: [
      p(
        'first',
        'Рибавірин в інгаляціях: 2 г за 2 год кожні 8 год або 6 г за 18 год на добу, 7–10 днів (B II); форм для інгаляцій в Україні немає',
        'ecil-rsv',
      ),
      p(
        'alternative',
        'Рибавірин перорально (B III) або в/в (C III): 10–30 мг/кг на добу за 3 прийоми',
        'ecil-rsv',
      ),
      p(
        'support',
        'Після алогенної ТГСК при ураженні нижніх дихальних шляхів або високому ризику — можна додати імуноглобулін в/в',
        'ecil-rsv',
      ),
      p('monitoring', 'Гемоліз, функція печінки й нирок', 'ecil-rsv'),
    ],
  },
]

export function pathogenText(section: PathogenSection): string {
  return [section.title, ...section.points.map((point) => point.text)].join(' ')
}

/** Sections about the query: a title match keeps the section whole, otherwise only its points. */
export function findPathogens(needle: string): PathogenSection[] {
  if (needle === '') return PATHOGENS
  return PATHOGENS.flatMap((section) => {
    if (section.title.toLowerCase().includes(needle)) return [section]
    const points = section.points.filter((point) => point.text.toLowerCase().includes(needle))
    return points.length > 0 ? [{ ...section, points }] : []
  })
}
