/**
 * Triazoles against haematological drugs: what the label of the partner drug (or of the azole)
 * says to do. The advice depends on how strongly the azole inhibits CYP3A4, so every row has a
 * strong side (itraconazole, voriconazole, posaconazole) and a moderate one (fluconazole,
 * isavuconazole). A side without an instruction in the sources says so; nothing is inferred.
 */

import type { SourceId } from './agents'

export interface AzoleInteraction {
  id: string
  partner: string
  /** Drug cards in `data/drugs`. */
  partnerIds: string[]
  /** What happens, when a source gives a number or a mechanism. */
  effect: string
  /** With a strong CYP3A4 inhibitor. */
  strong: string
  /** With a moderate CYP3A4 inhibitor. */
  moderate: string
  sources: SourceId[]
}

export const STRONG_AZOLES = 'ітраконазол, вориконазол, позаконазол'
export const MODERATE_AZOLES = 'флуконазол, ізавуконазол'

export const AZOLE_INTERACTIONS: AzoleInteraction[] = [
  {
    id: 'venetoclax',
    partner: 'Венетоклакс',
    partnerIds: ['venetoclax'],
    effect:
      'Рівень венетоклаксу зростає в рази: ризик лізису пухлини й нейтропенії. З позаконазолом 300 мг навіть 50–100 мг венетоклаксу дають AUC у 1,9–2,4 раза більшу, ніж 400 мг без нього',
    strong:
      'ХЛЛ: на початку й під час титрування протипоказано. ГМЛ, титрування: 10 → 20 → 50 → 100 мг (або менше) у дні 1–4. Стабільна доза: ≤ 100 мг або мінус щонайменше 75 %, якщо дозу вже змінювали',
    moderate:
      'Зменшити дозу щонайменше на 50 %. При ХЛЛ на початку й під час титрування уникати. Попередню дозу повернути через 2–3 дні після відміни азолу',
    sources: ['l-venetoclax', 'l-posaconazole-tab', 'l-voriconazole'],
  },
  {
    id: 'ibrutinib',
    partner: 'Ібрутиніб',
    partnerIds: ['ibrutinib'],
    effect: 'З вориконазолом AUC ібрутинібу зростає в 5,7 раза, Cmax — у 6,7 раза',
    strong: 'Уникати. Якщо не можна — 140 мг раз на добу або пауза до 7 днів',
    moderate:
      '280 мг раз на добу (розділ про дозування). У розділі взаємодій тієї ж інструкції є й 140 мг, але текст там суперечливий',
    sources: ['l-ibrutinib'],
  },
  {
    id: 'acalabrutinib',
    partner: 'Акалабрутиніб',
    partnerIds: ['acalabrutinib'],
    effect: 'Рівень акалабрутинібу й ризик токсичності зростають',
    strong:
      'Уникати. Якщо азол потрібен коротко (до 7 днів) — на цей час призупинити акалабрутиніб',
    moderate: 'Без зміни дози, уважно стежити за побічними ефектами',
    sources: ['ema-calquence'],
  },
  {
    id: 'zanubrutinib',
    partner: 'Занубрутиніб',
    partnerIds: ['zanubrutinib'],
    effect: 'З флуконазолом AUC занубрутинібу зростає в 1,88 раза',
    strong: '80 мг раз на добу',
    moderate: '160 мг раз на добу або 80 мг двічі на добу',
    sources: ['ema-brukinsa'],
  },
  {
    id: 'ruxolitinib',
    partner: 'Руксолітиніб',
    partnerIds: ['ruxolitinib'],
    effect:
      'AUC зростає на 91 % із кетоконазолом і на 232 % із флуконазолом: флуконазол гальмує відразу CYP2C9 і CYP3A4',
    strong:
      'Зменшити дозу приблизно на 50 %, приймати двічі на добу; аналіз крові частіше, наприклад двічі на тиждень',
    moderate:
      'Флуконазол: так само мінус приблизно 50 %; понад 200 мг флуконазолу на добу — уникати. Про ізавуконазол інструкція не каже',
    sources: ['l-ruxolitinib'],
  },
  {
    id: 'midostaurin',
    partner: 'Мідостаурин',
    partnerIds: ['midostaurin'],
    effect:
      'Одноразово з кетоконазолом AUC зростала в 10 разів; при тривалому прийомі з ітраконазолом мінімальна концентрація — у 2,09 раза',
    strong:
      'Обережно, особливо на початку або при відновленні лікування; розглянути інший протигрибковий; якщо заміни немає — уважно стежити за токсичністю. Числа для дози джерело не дає',
    moderate: 'Окремої поради в джерелі немає',
    sources: ['ema-rydapt'],
  },
  {
    id: 'gilteritinib',
    partner: 'Гілтеритиніб',
    partnerIds: ['gilteritinib'],
    effect:
      'З ітраконазолом AUC у 2,2 раза більша у здорових; у хворих на ГМЛ експозиція зростала приблизно в 1,5 раза',
    strong:
      'Розглянути інший протигрибковий; якщо заміни немає — уважно стежити за токсичністю. Числа для дози джерело не дає',
    moderate: 'Окремої поради в джерелі немає',
    sources: ['l-gilteritinib'],
  },
  {
    id: 'quizartinib',
    partner: 'Квізартиніб',
    partnerIds: ['quizartinib'],
    effect: 'Рівень квізартинібу зростає; обидва препарати можуть подовжувати QT',
    strong:
      'Замість 35,4 мг (індукція, консолідація) — 17,7 мг; замість 26,5 мг (підтримка, перші 2 тижні) — 17,7 мг; замість 53 мг (підтримка, далі) — 26,5 мг',
    moderate: 'Таблиця зміни дози стосується лише сильних інгібіторів',
    sources: ['ema-vanflyta', 'msd-antifungal'],
  },
  {
    id: 'ivosidenib',
    partner: 'Івосиденіб',
    partnerIds: ['ivosidenib'],
    effect: 'Рівень івосиденібу зростає, а з ним ризик подовження QT',
    strong:
      '250 мг раз на добу замість 500 мг; після відміни азолу повернути 500 мг не раніше ніж через 5 періодів напіввиведення азолу',
    moderate: 'Розглянути інший протигрибковий; якщо заміни немає — контролювати QT',
    sources: ['fda-tibsovo'],
  },
  {
    id: 'vincristine',
    partner: 'Вінкристин, вінбластин',
    partnerIds: ['vincristine', 'vinblastine'],
    effect: 'Рання й тяжча нейротоксичність',
    strong:
      'Позаконазол — лише якщо інших протигрибкових варіантів немає; з вориконазолом розглянути зменшення дози алкалоїду. За змоги взяти протигрибковий іншого класу',
    moderate:
      'Флуконазол теж може підвищувати рівень; з ізавуконазолом — стежити за токсичністю й за потреби зменшити дозу алкалоїду',
    sources: [
      'l-vincristine',
      'l-posaconazole-tab',
      'l-voriconazole',
      'l-fluconazole',
      'ema-cresemba',
    ],
  },
  {
    id: 'ciclosporin',
    partner: 'Циклоспорин',
    partnerIds: ['ciclosporin'],
    effect:
      'AUC: з вориконазолом +70 %, з флуконазолом 200 мг — у 1,8 раза, з ізавуконазолом +29 %; ризик нефротоксичності',
    strong:
      'Вориконазол: дозу циклоспорину зменшити вдвічі. Позаконазол: зменшити приблизно до 3/4 дози. Контроль рівня під час лікування й після відміни азолу',
    moderate:
      'Флуконазол: зменшувати за рівнем. Ізавуконазол: контроль рівня й корекція за потреби',
    sources: [
      'l-voriconazole',
      'l-posaconazole-tab',
      'l-fluconazole',
      'ema-cresemba',
      'l-ciclosporin',
    ],
  },
  {
    id: 'tacrolimus',
    partner: 'Такролімус',
    partnerIds: ['tacrolimus'],
    effect:
      'AUC: з вориконазолом +221 %, з позаконазолом +358 %, з ізавуконазолом +125 %; флуконазол підвищує рівень до 5 разів при прийомі всередину. Ризик ураження нирок, нейротоксичності, подовження QT',
    strong:
      'Вориконазол і позаконазол: дозу такролімусу зменшити приблизно до 1/3. Контроль рівня з перших днів і після відміни азолу. Інструкція такролімусу радить сильних інгібіторів уникати',
    moderate:
      'Флуконазол: зменшувати за рівнем. Ізавуконазол: контроль рівня й корекція за потреби',
    sources: [
      'l-voriconazole',
      'l-posaconazole-tab',
      'l-fluconazole',
      'ema-cresemba',
      'l-tacrolimus',
    ],
  },
  {
    id: 'sirolimus',
    partner: 'Сиролімус',
    partnerIds: ['sirolimus'],
    effect: 'AUC: з вориконазолом в 11 разів, з позаконазолом у 8,9 раза, з ізавуконазолом +84 %',
    strong:
      'Вориконазол: протипоказано. Позаконазол: уникати; якщо не можна — значно зменшити дозу сиролімусу на початку й часто контролювати рівень',
    moderate: 'Коригувати дозу за рівнем',
    sources: ['l-voriconazole', 'l-posaconazole-tab', 'l-fluconazole', 'ema-cresemba'],
  },
  {
    id: 'bosutinib',
    partner: 'Бозутиніб',
    partnerIds: ['bosutinib'],
    effect: 'З кетоконазолом Cmax бозутинібу зростає в 5,2 раза',
    strong: 'Уникати. Якщо азол потрібен — розглянути паузу або меншу дозу бозутинібу',
    moderate: 'Так само: уникати, інакше розглянути паузу або меншу дозу',
    sources: ['l-bosutinib'],
  },
  {
    id: 'nilotinib',
    partner: 'Нілотиніб',
    partnerIds: ['nilotinib'],
    effect: 'З кетоконазолом біодоступність зростає втричі; обидва подовжують QT',
    strong:
      'Уникати. Якщо азол потрібен — по можливості перервати нілотиніб, інакше уважно контролювати QT',
    moderate: 'Окремої поради в прочитаному тексті немає; флуконазол теж подовжує QT',
    sources: ['l-nilotinib', 'msd-antifungal'],
  },
  {
    id: 'dasatinib',
    partner: 'Дазатиніб',
    partnerIds: ['dasatinib'],
    effect: 'Рівень дазатинібу може зростати',
    strong: 'Одночасне застосування не рекомендоване',
    moderate: 'Окремої поради в прочитаному тексті немає',
    sources: ['l-dasatinib'],
  },
  {
    id: 'bortezomib',
    partner: 'Бортезоміб',
    partnerIds: ['bortezomib'],
    effect: 'З кетоконазолом AUC бортезомібу зростає в середньому на 35 %',
    strong: 'Уважно стежити за токсичністю; зміни дози інструкція не наводить',
    moderate: 'Окремої поради в прочитаному тексті немає',
    sources: ['l-bortezomib'],
  },
  {
    id: 'brentuximab',
    partner: 'Брентуксимаб ведотин',
    partnerIds: ['brentuximab-vedotin'],
    effect: 'З кетоконазолом експозиція MMAE зростає приблизно на 73 %',
    strong:
      'Вищий ризик нейтропенії — контроль крові, дозу міняти за таблицею нейтропенії в інструкції',
    moderate: 'Окремої поради в прочитаному тексті немає',
    sources: ['l-brentuximab'],
  },
  {
    id: 'cyclophosphamide',
    partner: 'Циклофосфамід',
    partnerIds: ['cyclophosphamide'],
    effect:
      'Флуконазол та ітраконазол гальмують активацію циклофосфаміду — ефект може бути слабшим; з флуконазолом описано підвищення білірубіну й креатиніну',
    strong: 'Конкретної поради щодо дози інструкція не дає',
    moderate:
      'Флуконазол: можна разом, пам’ятаючи про білірубін і креатинін. Ізавуконазол: стежити і за браком ефекту, і за токсичністю',
    sources: ['l-cyclophosphamide', 'l-fluconazole', 'ema-cresemba'],
  },
  {
    id: 'tretinoin',
    partner: 'Третиноїн (ATRA)',
    partnerIds: ['tretinoin'],
    effect:
      'Можливі псевдотумор мозку й гіперкальціємія; з флуконазолом описано випадок псевдотумору',
    strong: 'Вориконазол: коригувати дозу третиноїну під час лікування й після відміни азолу',
    moderate: 'Флуконазол: можна разом, стежачи за симптомами з боку ЦНС',
    sources: ['l-voriconazole', 'l-fluconazole'],
  },
]

export function azoleInteractionText(row: AzoleInteraction): string {
  return [row.partner, row.effect, row.strong, row.moderate].join(' ')
}

/** Azole names bring up the whole table: every row is about them. */
const HEAD = `${STRONG_AZOLES}, ${MODERATE_AZOLES}`

export function findAzoleInteractions(needle: string): AzoleInteraction[] {
  if (needle === '' || HEAD.includes(needle)) return AZOLE_INTERACTIONS
  return AZOLE_INTERACTIONS.filter((row) =>
    azoleInteractionText(row).toLowerCase().includes(needle),
  )
}
