/**
 * Antifungal and antiviral drugs as a reference of short, checkable facts: class → drug → fact,
 * built the same way as the antibacterial reference. The facts are cut out of the MSD Manual
 * Professional (Ukrainian edition) pages named in each class, of the supportive-care pages of NCCN
 * guidelines, of the official labels (State Register, EMA, FDA) and of open guidelines (ECIL,
 * AGIHO, ECMM), written as our own terse points. Doses and organ corrections come from the labels
 * and carry the label as `src`; a drug whose sources give no number says «без розрахунку».
 * These numbers are a reference for the reader and feed no calculation.
 *
 * A drug that has a card in `data/drugs` carries its `drugId` and shows its availability from
 * the catalog. A drug without a card says what the State Register holds for it (`register`).
 * Where a value differs from what the catalog already holds, the difference is listed in
 * `DISCREPANCIES`; neither side is rewritten.
 */

import type { Topic } from '../antibacterials/classes'

export type { Topic }

export interface Source {
  /** Short tag shown next to a fact that comes from this source rather than the class's first. */
  tag: string
  label: string
  url: string
  checkedOn: string
}

const MSD = 'https://www.msdmanuals.com/uk/professional'
const MSD_READ = '2026-11-21'
const NCCN_URL = 'https://www.nccn.org/guidelines/category_1'
/** The NCCN files are the local copies the user supplied (CLAUDE.md lists their permission). */
const NCCN_READ = '2026-11-21'

/** The day the labels, SmPCs and open guidelines behind the doses were read. */
const LABEL_READ = '2026-12-25'

export const SOURCES = {
  'msd-antifungal': {
    tag: 'MSD',
    label: 'MSD: Протигрибкові препарати (ост. оновлення лют. 2026)',
    url: `${MSD}/infectious-diseases/fungi/antifungal-medications`,
    checkedOn: MSD_READ,
  },
  'msd-herpes-overview': {
    tag: 'MSD',
    label: 'MSD: Огляд герпесвірусних інфекцій, таблиця препаратів (січ. 2026)',
    url: `${MSD}/infectious-diseases/herpesviruses/overview-of-herpesvirus-infections`,
    checkedOn: MSD_READ,
  },
  'msd-cmv': {
    tag: 'MSD',
    label: 'MSD: Цитомегаловірусна інфекція (січ. 2026)',
    url: `${MSD}/infectious-diseases/herpesviruses/cytomegalovirus-cmv-infection`,
    checkedOn: MSD_READ,
  },
  'msd-hsv': {
    tag: 'MSD',
    label: 'MSD: Інфекції вірусом простого герпесу (січ. 2026)',
    url: `${MSD}/infectious-diseases/herpesviruses/herpes-simplex-virus-hsv-infections`,
    checkedOn: MSD_READ,
  },
  'msd-zoster': {
    tag: 'MSD',
    label: 'MSD: Оперізувальний герпес (трав. 2026)',
    url: `${MSD}/infectious-diseases/herpesviruses/herpes-zoster`,
    checkedOn: MSD_READ,
  },
  'msd-hbv': {
    tag: 'MSD',
    label: 'MSD: Хронічний гепатит B (бер. 2026)',
    url: `${MSD}/hepatic-and-biliary-disorders/hepatitis/hepatitis-b-chronic`,
    checkedOn: MSD_READ,
  },
  'msd-influenza': {
    tag: 'MSD',
    label: 'MSD: Грип (вер. 2025)',
    url: `${MSD}/infectious-diseases/respiratory-viruses/influenza`,
    checkedOn: MSD_READ,
  },
  'nccn-bcell': {
    tag: 'NCCN B-Cell',
    label: 'NCCN B-Cell Lymphomas 4.2026 (20.05.2026), NHODG-B 2 of 5: реактивація вірусів',
    url: NCCN_URL,
    checkedOn: NCCN_READ,
  },
  'nccn-cll': {
    tag: 'NCCN CLL',
    label: 'NCCN CLL/SLL 1.2027 (20.08.2026), CSLL-C 1 of 5: супровідна терапія',
    url: NCCN_URL,
    checkedOn: NCCN_READ,
  },
  'nccn-mm': {
    tag: 'NCCN MM',
    label: 'NCCN Multiple Myeloma 1.2027 (09.09.2026), MYEL-K 2 of 2: вірусні й грибкові інфекції',
    url: NCCN_URL,
    checkedOn: NCCN_READ,
  },
  'nccn-aml': {
    tag: 'NCCN AML',
    label: 'NCCN AML 5.2026 (15.07.2026), AML-F і обговорення (венетоклакс)',
    url: NCCN_URL,
    checkedOn: NCCN_READ,
  },
  'l-fluconazole': {
    tag: 'Дифлюкан',
    label: 'Інструкція: Дифлюкан, капсули (UA/5970/02/02)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/87398EB0022CA78A42258DCD0045289F',
    checkedOn: LABEL_READ,
  },
  'l-itraconazole': {
    tag: 'Орунгал',
    label: 'Інструкція: Орунгал, капсули (UA/2415/02/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/21FEAFA34AF1DDC642258CC2002BD467',
    checkedOn: LABEL_READ,
  },
  'l-voriconazole': {
    tag: 'Вориконазол Зентіва',
    label: 'Інструкція: Вориконазол Зентіва, для інфузій (UA/15524/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/192576176EF683BD42258E5E00472554',
    checkedOn: LABEL_READ,
  },
  'l-voriconazole-tab': {
    tag: 'Вориконазол Аккорд',
    label: 'Інструкція: Вориконазол Аккорд, таблетки (UA/20312/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/EDD25DEC7A3E80F8C2258EC200723FA3',
    checkedOn: LABEL_READ,
  },
  'l-posaconazole-tab': {
    tag: 'Посотеро',
    label: 'Інструкція: Посотеро, гастрорезистентні таблетки 100 мг (UA/20548/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/61D214A16D6B603B42258CAF004138D4',
    checkedOn: LABEL_READ,
  },
  'l-posaconazole-susp': {
    tag: 'Ноксафіл',
    label: 'Інструкція: Ноксафіл, оральна суспензія (UA/9269/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/A70A9D4432D5087B42258DB1006AEA76',
    checkedOn: LABEL_READ,
  },
  'ema-noxafil': {
    tag: 'EMA Noxafil',
    label: 'EMA: Noxafil, характеристика препарату (англ.)',
    url: 'https://www.ema.europa.eu/en/documents/product-information/noxafil-epar-product-information_en.pdf',
    checkedOn: LABEL_READ,
  },
  'ema-cresemba': {
    tag: 'EMA Cresemba',
    label: 'EMA: Cresemba, характеристика препарату (англ.)',
    url: 'https://www.ema.europa.eu/en/documents/product-information/cresemba-epar-product-information_en.pdf',
    checkedOn: LABEL_READ,
  },
  'l-caspofungin': {
    tag: 'Каспофунгін Зентіва',
    label: 'Інструкція: Каспофунгін Зентіва (UA/20274/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/8DDEFF4BAE47184642258E0D0041F755',
    checkedOn: LABEL_READ,
  },
  'l-micafungin': {
    tag: 'Мікафунгін-Віста',
    label: 'Інструкція: Мікафунгін-Віста (UA/19972)',
    url: 'https://www.drlz.com.ua/lz/mikafunhin-vista-ua-19972-01-02/instruktsiia',
    checkedOn: LABEL_READ,
  },
  'l-anidulafungin': {
    tag: 'Анідулафунгін Ромфарм',
    label: 'Інструкція: Анідулафунгін Ромфарм (UA/20202/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/44618552E6744DA142258DCD0044C2E0',
    checkedOn: LABEL_READ,
  },
  'l-ambilip': {
    tag: 'Амбіліп',
    label: 'Інструкція: Амбіліп, ліпосомальний (UA/18341/01/01), скан',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/1E0905B3BB3A60AC42258E660051419D/$file/UA183410101_F3B3.pdf',
    checkedOn: LABEL_READ,
  },
  'l-amfolip': {
    tag: 'Амфоліп',
    label: 'Інструкція: Амфоліп, ліпідний комплекс (UA/5704/01/01)',
    url: 'https://www.drlz.com.ua/lz/amfolip-ua-5704-01-01/instruktsiia',
    checkedOn: LABEL_READ,
  },
  'fda-flucytosine': {
    tag: 'FDA',
    label: 'FDA: Flucytosine capsules, інструкція (англ.)',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01d874f9-e073-4092-94ad-da361551d4bf',
    checkedOn: LABEL_READ,
  },
  'l-aciclovir': {
    tag: 'Зовіракс',
    label: 'Інструкція: Зовіракс, таблетки (UA/8281/03/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/29720E43FF83D54E42258DB4006F8D44',
    checkedOn: LABEL_READ,
  },
  'l-aciclovir-iv': {
    tag: 'Віролекс',
    label: 'Інструкція: Віролекс, для інфузій (UA/2526/03/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/6D6B0C69DF0D0535C22585F8002D7236',
    checkedOn: LABEL_READ,
  },
  'l-valaciclovir': {
    tag: 'Вальтрекс',
    label: 'Інструкція: Вальтрекс (UA/7835/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/720DCC5C734350C042258D08003077CD',
    checkedOn: LABEL_READ,
  },
  'l-famciclovir': {
    tag: 'Фамвір',
    label: 'Інструкція: Фамвір (UA/9236/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/164D81D78DE9B34C42258C1800326B59',
    checkedOn: LABEL_READ,
  },
  'agiho-hsv': {
    tag: 'AGIHO',
    label: 'AGIHO: герпесвірусні інфекції (ВПГ, ВЗВ) при пухлинах, 2022 (англ.)',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8810475/',
    checkedOn: LABEL_READ,
  },
  'l-ganciclovir': {
    tag: 'Тамовір',
    label: 'Інструкція: Тамовір (UA/17832/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/2CAD09B0E77048C842258B80002A53E4',
    checkedOn: LABEL_READ,
  },
  'l-valganciclovir': {
    tag: 'Ганцил',
    label: 'Інструкція: Ганцил (UA/18575/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/FCC975484776F8F542258DB4006E2BC0',
    checkedOn: LABEL_READ,
  },
  'l-letermovir': {
    tag: 'Превиміс',
    label: 'Інструкція: Превиміс, для інфузій (UA/19269/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/1E26D23F7CA4852142258D8E0037A70E',
    checkedOn: LABEL_READ,
  },
  'fda-foscarnet': {
    tag: 'FDA',
    label: 'FDA: Foscarnet sodium, інструкція (англ.)',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=29743168-6dd7-4ee0-bc02-10dbcf2b7896',
    checkedOn: LABEL_READ,
  },
  'fda-cidofovir': {
    tag: 'FDA',
    label: 'FDA: Cidofovir, інструкція (англ.)',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=44966a7e-d777-40fb-956f-d0f31f737848',
    checkedOn: LABEL_READ,
  },
  'fda-livtencity': {
    tag: 'FDA',
    label: 'FDA: Livtencity (марибавір), інструкція (англ.)',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c94fc2c5-e840-4f18-b7d8-d5eacb26d3a0',
    checkedOn: LABEL_READ,
  },
  'l-entecavir': {
    tag: 'Ентекавір',
    label: 'Інструкція: Ентекавір (UA/17761/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/8F309FE66708F7C842258CC2002CFA21',
    checkedOn: LABEL_READ,
  },
  'l-tdf': {
    tag: 'Віреад',
    label: 'Інструкція: Віреад (UA/8274/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/5BA0ACF454A9266842258E0D00435D2A',
    checkedOn: LABEL_READ,
  },
  'l-taf': {
    tag: 'Тафнат',
    label: 'Інструкція: Тафнат (UA/19131/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/9551C419FB44DBEE42258E6F003D8347',
    checkedOn: LABEL_READ,
  },
  'l-oseltamivir': {
    tag: 'Озельтамівір',
    label: 'Інструкція: Озельтамівір (UA/21325/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/04B24C4C8CBD3C7642258E1E0039F798',
    checkedOn: LABEL_READ,
  },
  'l-baloxavir': {
    tag: 'Ксофлуза',
    label: 'Інструкція: Ксофлуза (UA/18056/01/02)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/648138CA38C1D0E942258CC700386806',
    checkedOn: LABEL_READ,
  },
  'l-zanamivir': {
    tag: 'Реленца',
    label: 'Інструкція: Реленца (UA/5370/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/D5D1C0597131C6C442258C42003DBFBE',
    checkedOn: LABEL_READ,
  },
  'l-velpanat': {
    tag: 'Велпанат',
    label: 'Інструкція: Велпанат (UA/19285/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/00949FFB3EDCC86942258DA1004B1285',
    checkedOn: LABEL_READ,
  },
  'l-ribavirin': {
    tag: 'Рибавірин-Астрафарм',
    label: 'Інструкція: Рибавірин-Астрафарм (UA/8369/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/DEF19147B94FF78342258E2C0035775E',
    checkedOn: LABEL_READ,
  },
  'ecil-rsv': {
    tag: 'ECIL-4',
    label: 'ECIL-4: РСВ та інші респіраторні віруси, 2013 (англ.)',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3526251/',
    checkedOn: LABEL_READ,
  },
  'ema-paxlovid': {
    tag: 'EMA Paxlovid',
    label: 'EMA: Paxlovid, характеристика препарату (англ.)',
    url: 'https://www.ema.europa.eu/en/documents/product-information/paxlovid-epar-product-information_en.pdf',
    checkedOn: LABEL_READ,
  },
  'l-remdesivir': {
    tag: 'Ковіфор',
    label: 'Інструкція: Ковіфор (UA/18752/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/9A6C274015E12FD242258E0500482DC7',
    checkedOn: LABEL_READ,
  },
  'ema-veklury': {
    tag: 'EMA Veklury',
    label: 'EMA: Veklury, характеристика препарату (англ.)',
    url: 'https://www.ema.europa.eu/en/documents/product-information/veklury-epar-product-information_en.pdf',
    checkedOn: LABEL_READ,
  },
  'ecil-covid': {
    tag: 'ECIL-10',
    label: 'ECIL-10: COVID-19 при гемобластозах і ТГСК, 2025 (англ.)',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12380621/',
    checkedOn: LABEL_READ,
  },
  'agiho-ifd': {
    tag: 'AGIHO',
    label: 'AGIHO: лікування інвазивних мікозів при пухлинах, Mycoses 2020 (англ.)',
    url: 'https://www.dgho.de/arbeitskreise/a-g/agiho/leitlinien/mykosen-antimykotika-therapie-ifd-agiho-ruhnke-rev-mycoses2020-1.pdf',
    checkedOn: LABEL_READ,
  },
  'l-venetoclax': {
    tag: 'Венклексто',
    label: 'Інструкція: Венклексто (UA/16667/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/45F7BCCF1E6233F042258E7C003BA227',
    checkedOn: LABEL_READ,
  },
  'l-ibrutinib': {
    tag: 'Імбрувіка',
    label: 'Інструкція: Імбрувіка (UA/14220/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/480C60FE52303F0242258D3F00514DD1',
    checkedOn: LABEL_READ,
  },
  'ema-calquence': {
    tag: 'EMA Calquence',
    label: 'EMA: Calquence, характеристика препарату (англ.)',
    url: 'https://www.ema.europa.eu/en/documents/product-information/calquence-epar-product-information_en.pdf',
    checkedOn: LABEL_READ,
  },
  'ema-brukinsa': {
    tag: 'EMA Brukinsa',
    label: 'EMA: Brukinsa, характеристика препарату (англ.)',
    url: 'https://www.ema.europa.eu/en/documents/product-information/brukinsa-epar-product-information_en.pdf',
    checkedOn: LABEL_READ,
  },
  'l-ruxolitinib': {
    tag: 'Джакаві',
    label: 'Інструкція: Джакаві (UA/13456/01/02)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/7B802874E708008542258E6F003A6FEB',
    checkedOn: LABEL_READ,
  },
  'ema-rydapt': {
    tag: 'EMA Rydapt',
    label: 'EMA: Rydapt, характеристика препарату (англ.)',
    url: 'https://www.ema.europa.eu/en/documents/product-information/rydapt-epar-product-information_en.pdf',
    checkedOn: LABEL_READ,
  },
  'l-gilteritinib': {
    tag: 'Ксоспата',
    label: 'Інструкція: Ксоспата (UA/20118/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/00F2DC5CAD88C14742258DA1004B2763',
    checkedOn: LABEL_READ,
  },
  'ema-vanflyta': {
    tag: 'EMA Vanflyta',
    label: 'EMA: Vanflyta, характеристика препарату (англ.)',
    url: 'https://www.ema.europa.eu/en/documents/product-information/vanflyta-epar-product-information_en.pdf',
    checkedOn: LABEL_READ,
  },
  'fda-tibsovo': {
    tag: 'FDA',
    label: 'FDA: Tibsovo, інструкція (англ.)',
    url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=65d254c0-67ad-42c4-b972-ad463b755b2d',
    checkedOn: LABEL_READ,
  },
  'l-vincristine': {
    tag: 'Вінкристин-Тева',
    label: 'Інструкція: Вінкристин-Тева (UA/6278/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/47AF69BF7497A443C2258ED40042BB1B',
    checkedOn: LABEL_READ,
  },
  'l-ciclosporin': {
    tag: 'Сандімун Неорал',
    label: 'Інструкція: Сандімун Неорал (UA/3165/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/5E7091118193083442258E1F004AC9E8',
    checkedOn: LABEL_READ,
  },
  'l-tacrolimus': {
    tag: 'Програф',
    label: 'Інструкція: Програф (UA/4994/02/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/02A90158101313E842258E050068E16D',
    checkedOn: LABEL_READ,
  },
  'l-bosutinib': {
    tag: 'Бозуліф',
    label: 'Інструкція: Бозуліф (UA/17245/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/AEE3EA879445BE01C2258DBD0040B477',
    checkedOn: LABEL_READ,
  },
  'l-nilotinib': {
    tag: 'Тасигна',
    label: 'Інструкція: Тасигна (UA/8979/01/02)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/DA0864CA682C500042258D8E003A5A41',
    checkedOn: LABEL_READ,
  },
  'l-dasatinib': {
    tag: 'Дазатиніб',
    label: 'Інструкція: Дазатиніб (UA/21344/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/32BB35326C0BDB2D42258E2000396125',
    checkedOn: LABEL_READ,
  },
  'l-bortezomib': {
    tag: 'Бортезоміб',
    label: 'Інструкція: Бортезоміб (UA/16094/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/FB16601CD11F07EF42258CC2002CD542',
    checkedOn: LABEL_READ,
  },
  'l-cyclophosphamide': {
    tag: 'Ендоксан',
    label: 'Інструкція: Ендоксан (UA/0027/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/2BF2607B3F1C067142258E4800462672',
    checkedOn: LABEL_READ,
  },
  'l-brentuximab': {
    tag: 'Адцетрис',
    label: 'Інструкція: Адцетрис (UA/13286/01/01)',
    url: 'https://www.drlz.com.ua/ibp/lz_www.nsf/id/343F9EA79D62DA2642258E0D00453C2C',
    checkedOn: LABEL_READ,
  },
  'ecil-ifd': {
    tag: 'ECIL-6',
    label: 'ECIL-6: лікування кандидозу, аспергільозу, мукормікозу, Haematologica 2017 (англ.)',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5394968/',
    checkedOn: LABEL_READ,
  },
  'ecil-prophylaxis': {
    tag: 'ECIL',
    label: 'ECIL: первинна протигрибкова профілактика, Leukemia 2025 (англ.)',
    url: 'https://www.nature.com/articles/s41375-025-02586-7',
    checkedOn: LABEL_READ,
  },
  'ecmm-mucor': {
    tag: 'ECMM',
    label: 'ECMM/MSG ERC: глобальна настанова з мукормікозу, 2019 (англ.)',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8559573/',
    checkedOn: LABEL_READ,
  },
  'ecil-cmv': {
    tag: 'ECIL-7',
    label: 'ECIL-7: ЦМВ при гемобластозах і після ТГСК, Lancet Infect Dis 2019 (англ.)',
    url: 'https://www.bhs.be/files/BHS-Educational-Courses/Courses-2021-2023/4/CMV-ECIL-8_LancetID_2019.pdf',
    checkedOn: LABEL_READ,
  },
  'ecil-adv': {
    tag: 'ECIL-4',
    label: 'ECIL-4: аденовірус, 2011 (англ., слайди)',
    url: 'https://ebmt.org/sites/default/files/migration_legacy_files/document/ECIL%204%202011%20Adenovirus.pdf',
    checkedOn: LABEL_READ,
  },
  'ecil-bk': {
    tag: 'ECIL-6',
    label: 'ECIL-6: BK-вірус і геморагічний цистит, 2015 (англ., слайди)',
    url: 'https://www.ebmt.org/sites/default/files/migration_legacy_files/document/ECIL%206-BK-virus-08-12-2015-Cesaro-S-et-al%20final.pdf',
    checkedOn: LABEL_READ,
  },
  'ecil-pcp': {
    tag: 'ECIL-6',
    label: 'ECIL-6: лікування пневмоцистної пневмонії, 2015 (англ., слайди)',
    url: 'https://ebmt.org/sites/default/files/migration_legacy_files/document/ECIL%206-PcP-Treatment%20-27-11-2015-Maschmeyer-et-al.pdf',
    checkedOn: LABEL_READ,
  },
} as const satisfies Record<string, Source>

export type SourceId = keyof typeof SOURCES

export interface Fact {
  topic: Topic
  text: string
  /** Matters for a haematology patient: marrow, kidney, interaction with chemo or immunosuppressants. */
  heme?: boolean
  /** Where the fact comes from, when not from the first source of its class. */
  src?: SourceId
}

/** What the State Register holds for a drug the catalog has no card for. */
export interface RegisterEntry {
  /** `current`: a current registration exists; `none`: no current registration found. */
  status: 'current' | 'none'
  note: string
  /** When it was looked up on another day than `REGISTER_CHECKED_ON`. */
  checkedOn?: string
}

export interface AfavDrug {
  name: string
  /** Id of the drug card in `data/drugs`, when there is one. */
  drugId?: string
  /** Only for a drug without a card: what the State Register holds. */
  register?: RegisterEntry
  facts: Fact[]
}

export type Group = 'antifungal' | 'antiviral'

export interface AfavClass {
  id: string
  group: Group
  title: string
  sources: SourceId[]
  facts: Fact[]
  drugs: AfavDrug[]
}

/** The day the drugs without a catalog card were looked up in the State Register API. */
export const REGISTER_CHECKED_ON = '2026-11-21'
export const REGISTER_URL = 'https://www.drlz.com.ua/'

const f = (topic: Topic, text: string, heme = false, src?: SourceId): Fact => ({
  topic,
  text,
  ...(heme ? { heme } : {}),
  ...(src ? { src } : {}),
})

/** A dose fact for a drug the source names without any number. */
const noDose = (what = 'MSD доз не наводить') => f('dose', `Без розрахунку — ${what}`)

export const CLASSES: AfavClass[] = [
  // ───────────────────────────── Antifungals ─────────────────────────────
  {
    id: 'antifungal-principles',
    group: 'antifungal',
    title: 'Протигрибкові: загальне',
    sources: ['msd-antifungal', 'nccn-aml', 'nccn-mm', 'ecil-prophylaxis'],
    facts: [
      f(
        'choice',
        'ГМЛ (без алогенної ТГСК), первинна профілактика: позаконазол, таблетки 300 мг на добу (у день 1 — двічі), A I; флуконазол 400 мг на добу — B I, плісняву не покриває',
        true,
        'ecil-prophylaxis',
      ),
      f('choice', 'Системні: амфотерицин B (і ліпідні форми), тріазоли, ехінокандини, флуцитозин'),
      f(
        'choice',
        'Амфотерицин B історично «золотий стандарт»; тепер при багатьох інвазивних мікозах першою лінією часто є азоли й ехінокандини',
      ),
      f(
        'choice',
        'Профілактика при нейтропенії: посаконазол знижував частоту грибкових інфекцій порівняно з флуконазолом та ітраконазолом; інші азоли, ехінокандини чи амфотерицин B можуть дати рівноцінний результат',
        true,
        'nccn-aml',
      ),
      f(
        'choice',
        'Мієлома: дріжджі — флуконазол; плісняві — азол; почати при АЧН < 500 (або на розсуд лікаря) і продовжувати до відновлення нейтрофілів; при високому ризику інфекцій (CAR-T, біспецифічні антитіла, тоцилізумаб, тривалі високі дози стероїдів) — розглянути тривалу профілактику азолом проти плісняви',
        true,
        'nccn-mm',
      ),
      f(
        'interaction',
        'Взаємодії в усіх тріазолів часті — перед призначенням переглянути весь перелік ліків; найменше взаємодій у флуконазолу',
        true,
      ),
      f(
        'interaction',
        'Венетоклакс — субстрат CYP3A4: при сильних і помірних інгібіторах CYP3A4 (найчастіше азоли) дозу венетоклаксу коригують; радять консультацію фармацевта й інструкцію венетоклаксу',
        true,
        'nccn-aml',
      ),
      f('special', 'Вагітність: системних азолів уникати в I триместрі (ризик вроджених вад)'),
    ],
    drugs: [],
  },
  {
    id: 'azoles',
    group: 'antifungal',
    title: 'Азоли (тріазоли)',
    sources: [
      'msd-antifungal',
      'nccn-mm',
      'l-fluconazole',
      'l-itraconazole',
      'l-voriconazole',
      'l-voriconazole-tab',
      'l-posaconazole-tab',
      'l-posaconazole-susp',
      'ema-noxafil',
      'ema-cresemba',
      'agiho-ifd',
    ],
    facts: [
      f('mechanism', 'Блокують синтез ергостерину — компонента мембрани гриба'),
      f('route', 'Перорально або в/в'),
      f(
        'adverse',
        'QT: флуконазол, ітраконазол, вориконазол, позаконазол подовжують; ізавуконазол укорочує (без доказів кардіального ризику)',
        true,
      ),
    ],
    drugs: [
      {
        name: 'Флуконазол',
        drugId: 'fluconazole',
        facts: [
          f(
            'dose',
            'Кандидемія, інвазивний кандидоз: 800 мг у день 1, далі 400 мг 1 раз на добу; ще 2 тижні після першої негативної гемокультури й зникнення симптомів',
            true,
            'l-fluconazole',
          ),
          f(
            'dose',
            'Криптококовий менінгіт: 400 мг у день 1, далі 200–400 мг на добу щонайменше 6–8 тижнів (при загрозі життю — до 800 мг на добу); підтримка 200 мг на добу',
            true,
            'l-fluconazole',
          ),
          f(
            'dose',
            'Кандидоз ротоглотки: 200–400 мг у день 1, далі 100–200 мг на добу 7–21 день; стравоходу — так само, 14–30 днів; кандидурія — 200–400 мг на добу 7–21 день',
            false,
            'l-fluconazole',
          ),
          f(
            'dose',
            'Профілактика при тривалій нейтропенії: 200–400 мг на добу; почати за кілька днів до очікуваної нейтропенії, продовжити 7 днів після підйому нейтрофілів > 1000/мкл',
            true,
            'l-fluconazole',
          ),
          f(
            'renal',
            'КК ≤ 50 мл/хв без діалізу: перша доза повна, далі 50 % дози; гемодіаліз — 100 % дози після кожного сеансу',
            true,
            'l-fluconazole',
          ),
          f(
            'hepatic',
            'При порушенні функції печінки — з обережністю, чисел інструкція не дає',
            false,
            'l-fluconazole',
          ),

          f(
            'spectrum',
            'Кандидоз слизових і системний; криптококовий і кокцидіоїдний менінгіт; одна з перших ліній при кандидемії в пацієнтів без нейтропенії',
          ),
          f('gaps', 'Pichia kudriavzevii (Candida krusei) природно стійка', true),
          f(
            'mechanism',
            'Водорозчинний, майже повністю всмоктується, виводиться переважно незміненим із сечею; T½ > 24 год — одне введення на добу; у ліквор ≥ 70 % сироваткового рівня',
          ),
          f('dose', 'Профілактика дріжджів при мієломі: 400 мг перорально щодня', true, 'nccn-mm'),
          f(
            'adverse',
            'Найчастіше: ШКТ, гепатит, подовження QT, висип; рідко тяжкі — некроз печінки, синдром Стівенса–Джонсона, анафілаксія, алопеція',
          ),
          f(
            'interaction',
            'Підвищує рівні блокаторів кальцієвих каналів, циклоспорину, такролімусу, рифабутину, фенітоїну, пероральних антикоагулянтів варфаринового типу; рифампін знижує рівень флуконазолу',
            true,
          ),
        ],
      },
      {
        name: 'Ітраконазол',
        register: {
          status: 'current',
          note: 'капсули 100 мг (Орунгал, Ітракон, Спораксол, Фуніт, Ітрунгар, Інтракок та ін.), таблетки 100 мг (Есзол)',
        },
        facts: [
          f(
            'spectrum',
            'Препарат вибору при легкому й помірному гістоплазмозі, бластомікозі, паракокцидіоїдомікозі; хронічний легеневий аспергільоз, кокцидіоїдомікоз, дерматомікози',
          ),
          f(
            'mechanism',
            'Ліпофільний, сильно зв’язується з білками: низькі рівні в плазмі, високі в тканинах; у сечі й лікворі — мізерні',
          ),
          f(
            'dose',
            'Капсули, одразу після їди. Аспергільоз: 200 мг на добу, при інвазивному чи дисемінованому — 200 мг двічі на добу',
            true,
            'l-itraconazole',
          ),
          f(
            'dose',
            'Кандидоз: 100–200 мг на добу, при інвазивному — 200 мг двічі; криптококоз без менінгіту — 200 мг на добу, менінгіт — 200 мг двічі',
            false,
            'l-itraconazole',
          ),
          f(
            'dose',
            'Профілактика при нейтропенії: 200 мг на добу; при поганому всмоктуванні контролювати рівень і за потреби підняти до 200 мг двічі',
            true,
            'l-itraconazole',
          ),
          f(
            'renal',
            'Даних обмаль, експозиція може бути нижчою — обережно',
            false,
            'l-itraconazole',
          ),
          f(
            'hepatic',
            'Даних обмаль — обережно, з контролем функції печінки',
            false,
            'l-itraconazole',
          ),
          f(
            'contraindication',
            'Серцева недостатність, зокрема в анамнезі, — крім інфекцій, що загрожують життю',
            true,
            'l-itraconazole',
          ),
          f(
            'route',
            'Капсули: кислі напої (кола, кислий сік) чи жирна їжа поліпшують всмоктування; антациди, H2-блокатори, ІПП погіршують. SUBA-ітраконазол не потребує кислоти, приймається з їжею й дозується інакше',
          ),
          f(
            'adverse',
            'Найчастіше ШКТ; у високих дозах — гіпокаліємія, артеріальна гіпертензія, подовження QT, набряки; гепатит, галюцинації; попередження FDA (boxed) про серцеву недостатність',
          ),
          f(
            'interaction',
            'Знижують рівень: рифампін, рифабутин, фенітоїн, карбамазепін. Підвищує рівні циклоспорину, статинів (рабдоміоліз), такролімусу, варфарину, дигоксину — при цих комбінаціях рекомендовано ТЛМ',
            true,
          ),
        ],
      },
      {
        name: 'Вориконазол',
        drugId: 'voriconazole',
        facts: [
          f(
            'spectrum',
            'Препарат вибору при інвазивному аспергільозі; Scedosporium apiospermum, Fusarium; кандидозний езофагіт; ширший за флуконазол спектр проти Candida',
            true,
          ),
          f(
            'dose',
            'В/в: 6 мг/кг кожні 12 год у перші 24 год, далі 4 мг/кг двічі на добу; якщо не переноситься — 3 мг/кг двічі. Швидкість до 3 мг/кг/год',
            true,
            'l-voriconazole',
          ),
          f(
            'dose',
            'Перорально, маса ≥ 40 кг: 400 мг кожні 12 год у перші 24 год, далі 200 мг двічі на добу, при недостатній відповіді — 300 мг двічі',
            true,
            'l-voriconazole',
          ),
          f(
            'dose',
            'Перорально, маса < 40 кг: 200 мг кожні 12 год у перші 24 год, далі 100 мг двічі на добу, за потреби 150 мг двічі',
            false,
            'l-voriconazole',
          ),
          f(
            'dose',
            'Профілактика після ТГСК: ті самі дози, від дня трансплантації до 100 днів; довше, до 180 днів, — лише якщо триває імуносупресія чи є РТПХ',
            true,
            'l-voriconazole',
          ),
          f(
            'dose',
            'Довше 6 місяців — лише після ретельної оцінки користі й ризику',
            false,
            'l-voriconazole',
          ),
          f(
            'route',
            'Таблетки — щонайменше за 1 год до або через 1 год після їди',
            false,
            'l-voriconazole-tab',
          ),
          f(
            'renal',
            'Перорально корекції немає. В/в при КК < 50 мл/хв накопичується розчинник (циклодекстрин) — переважніше перорально; гемодіаліз дози не змінює',
            true,
            'l-voriconazole',
          ),
          f(
            'hepatic',
            'Цироз, Чайлд-П’ю A–B: навантажувальна доза звичайна, підтримувальну зменшити вдвічі',
            true,
            'l-voriconazole',
          ),
          f(
            'monitoring',
            'Цільова мінімальна концентрація за AGIHO — 2–5 мг/л, вимірювати через 2–5 днів від початку (MSD дає ширший діапазон — див. вище)',
            true,
            'agiho-ifd',
          ),
          f(
            'monitoring',
            'Фармакокінетика мінлива — контролювати рівень: мінімальна концентрація > 1 і < 5,5 мкг/мл',
            true,
          ),
          f(
            'adverse',
            'Гепатотоксичність (контроль обов’язковий), порушення зору (часто), галюцинації, фотосенсибілізація, подовження QT, набряки, висип',
          ),
          f(
            'interaction',
            'Численні взаємодії, особливо з імуносупресантами після трансплантації; летермовір знижує рівень вориконазолу',
            true,
          ),
        ],
      },
      {
        name: 'Позаконазол',
        drugId: 'posaconazole',
        facts: [
          f(
            'spectrum',
            'Дріжджі й плісняві: аспергільоз, гістоплазмоз, мукормікоз (багато видів), інші опортуністичні плісняві',
          ),
          f(
            'indication',
            'Профілактика інвазивних мікозів при нейтропенії й у реципієнтів трансплантації кісткового мозку',
            true,
          ),
          f(
            'route',
            'Таблетки з відстроченим вивільненням — переважна форма (краща біодоступність); таблетки, суспензія з відстроченим вивільненням і звичайна суспензія не взаємозамінні (різні дози); є в/в форма',
            true,
          ),
          f(
            'dose',
            'Гастрорезистентні таблетки (і в/в форма): 300 мг двічі в день 1, далі 300 мг 1 раз на добу — і для профілактики, і для лікування',
            true,
            'l-posaconazole-tab',
          ),
          f('dose', 'Інвазивний аспергільоз — загалом 6–12 тижнів', true, 'l-posaconazole-tab'),
          f(
            'dose',
            'Суспензія: лікування — 200 мг 4 рази на добу або 400 мг двічі з їжею; профілактика — 200 мг 3 рази на добу з їжею. Таблетки й суспензію не замінювати мг на мг',
            true,
            'l-posaconazole-susp',
          ),
          f(
            'dose',
            'Профілактика при ГМЛ/МДС: почати за кілька днів до очікуваної нейтропенії, продовжити 7 днів після підйому нейтрофілів > 500/мкл',
            true,
            'l-posaconazole-tab',
          ),
          f(
            'renal',
            'Перорально корекції немає. В/в при КК < 50 мл/хв накопичується розчинник (циклодекстрин) — переважніше перорально',
            true,
            'ema-noxafil',
          ),
          f(
            'hepatic',
            'Корекції немає, але даних мало й експозиція вища — обережно',
            false,
            'ema-noxafil',
          ),
          f(
            'monitoring',
            'Мінімальна концентрація: ≥ 0,7 мкг/мл для профілактики, ≥ 1,0 мкг/мл для лікування; > 2,0 мкг/мл може підвищувати ризик побічних ефектів (поріг токсичності чітко не встановлено)',
            true,
          ),
          f('adverse', 'Подовження QT, гепатит, ШКТ, висип'),
          f('interaction', 'Багато взаємодій: рифабутин, рифампін, статини, імуносупресанти', true),
        ],
      },
      {
        name: 'Ізавуконазол (ізавуконазонію сульфат)',
        register: { status: 'none', note: 'чинної реєстрації немає (Кресемба не знайдено)' },
        facts: [
          f('spectrum', 'Аспергільоз, мукормікоз'),
          f(
            'mechanism',
            'Пролік (ізавуконазонію сульфат) швидко перетворюється на водорозчинний ізавуконазол; 372 мг ізавуконазонію сульфату = 200 мг ізавуконазолу',
          ),
          f('route', 'В/в і капсули'),
          f(
            'dose',
            '200 мг кожні 8 год — 6 введень (перші 48 год), далі 200 мг 1 раз на добу, перша підтримувальна доза через 12–24 год після останньої навантажувальної; в/в і перорально однаково',
            true,
            'ema-cresemba',
          ),
          f('dose', 'Довше 6 місяців — зважити користь і ризик', false, 'ema-cresemba'),
          f(
            'renal',
            'Корекції немає, зокрема при термінальній нирковій недостатності',
            true,
            'ema-cresemba',
          ),
          f(
            'hepatic',
            'Чайлд-П’ю A–B — без корекції; C — не вивчено, лише якщо користь переважає ризик',
            false,
            'ema-cresemba',
          ),
          f(
            'contraindication',
            'Сімейний синдром короткого QT; сильні й помірні індуктори CYP3A4 (рифампіцин, рифабутин, карбамазепін, фенітоїн, фенобарбітал, ефавіренз, звіробій)',
            true,
            'ema-cresemba',
          ),
          f('monitoring', 'ТЛМ зазвичай не потрібен'),
          f('adverse', 'Нудота, блювання, гепатит, укорочення QT, інфузійні реакції'),
          f(
            'interaction',
            'Взаємодій багато, але слабших, ніж в ітраконазолу, вориконазолу й позаконазолу',
            true,
          ),
        ],
      },
    ],
  },
  {
    id: 'echinocandins',
    group: 'antifungal',
    title: 'Ехінокандини',
    sources: ['msd-antifungal', 'l-caspofungin', 'l-micafungin', 'l-anidulafungin'],
    facts: [
      f('mechanism', 'Водорозчинні ліпопептиди, гальмують глюкансинтазу клітинної стінки гриба'),
      f(
        'spectrum',
        'Фунгіцидні проти більшості клінічно важливих Candida; проти Aspergillus — фунгістатичні',
      ),
      f(
        'indication',
        'Інвазивний кандидоз, зокрема кандидемія; ефективність препаратів класу подібна',
      ),
      f('gaps', 'Погано проникають у ліквор і сечу'),
      f('route', 'Лише в/в форма'),
      f('resistance', 'Перехресна резистентність з іншими класами мінімальна'),
      f('adverse', 'Побічні ефекти класу: гепатит, висип'),
    ],
    drugs: [
      {
        name: 'Каспофунгін',
        drugId: 'caspofungin',
        facts: [
          f(
            'dose',
            '70 мг у день 1, далі 50 мг 1 раз на добу; при масі > 80 кг — 70 мг на добу',
            true,
            'l-caspofungin',
          ),
          f(
            'dose',
            'Інвазивний кандидоз: щонайменше 14 днів після останньої позитивної культури. Емпірично при нейтропенії: до 72 год після її завершення; якщо мікоз знайдено — щонайменше 14 днів і ще 7 днів після зникнення нейтропенії й симптомів',
            true,
            'l-caspofungin',
          ),
          f(
            'dose',
            'Разом з індукторами (рифампіцин, дексаметазон, фенітоїн, карбамазепін, ефавіренз, невірапін) розглянути 70 мг на добу',
            true,
            'l-caspofungin',
          ),
          f('renal', 'Корекції немає', false, 'l-caspofungin'),
          f(
            'hepatic',
            'Чайлд-П’ю 7–9: після 70 мг у день 1 — 35 мг на добу; тяжка недостатність — клінічного досвіду немає',
            true,
            'l-caspofungin',
          ),
          f(
            'hepatic',
            'Тяжка печінкова недостатність — потрібна корекція дози (на скільки — MSD не каже)',
          ),
          f('adverse', 'Флебіт, головний біль, ШКТ, висип'),
        ],
      },
      {
        name: 'Мікафунгін',
        register: {
          status: 'current',
          note: 'порошок/ліофілізат 50 і 100 мг (Мікафунгін, Мікафунгін-Віста, Мікафунгін-Тева, Мікаліоф Ромфарм)',
        },
        facts: [
          f(
            'dose',
            'Маса > 40 кг: інвазивний кандидоз 100 мг на добу (при недостатній відповіді 200 мг), кандидоз стравоходу 150 мг, профілактика 50 мг',
            true,
            'l-micafungin',
          ),
          f(
            'dose',
            'Маса ≤ 40 кг: інвазивний кандидоз 2 мг/кг на добу (до 4 мг/кг), кандидоз стравоходу 3 мг/кг, профілактика 1 мг/кг',
            false,
            'l-micafungin',
          ),
          f(
            'dose',
            'Інвазивний кандидоз — щонайменше 14 днів і ще тиждень після двох негативних гемокультур; профілактика — щонайменше тиждень після відновлення нейтрофілів',
            true,
            'l-micafungin',
          ),
          f('renal', 'Корекції немає', false, 'l-micafungin'),
          f(
            'hepatic',
            'Легка й помірна недостатність — без корекції; тяжка — не рекомендовано (даних немає). При стійкому підйомі АЛТ/АСТ радять відмінити',
            true,
            'l-micafungin',
          ),
          f(
            'adverse',
            'Флебіт, гепатит, висип, головний біль, нудота, гострий внутрішньосудинний гемоліз',
          ),
        ],
      },
      {
        name: 'Анідулафунгін',
        register: {
          status: 'current',
          note: 'порошок/ліофілізат 100 мг (Анідулафунгін, Анідулафунгін Ромфарм)',
        },
        facts: [
          f(
            'dose',
            '200 мг у день 1, далі 100 мг 1 раз на добу; щонайменше 14 днів після негативної культури; понад 35 днів — даних недостатньо',
            true,
            'l-anidulafungin',
          ),
          f(
            'renal',
            'Корекції немає, зокрема на діалізі; вводити незалежно від сеансу',
            false,
            'l-anidulafungin',
          ),
          f(
            'hepatic',
            'Печінкою не метаболізується (повільна спонтанна деградація) — при печінковій недостатності корекція не потрібна',
          ),
          f('interaction', 'Найменше взаємодій серед ехінокандинів'),
          f('adverse', 'Гепатит, діарея, гіпокаліємія, інфузійні реакції'),
        ],
      },
    ],
  },
  {
    id: 'polyenes',
    group: 'antifungal',
    title: 'Амфотерицин B',
    sources: ['msd-antifungal', 'l-ambilip', 'l-amfolip', 'agiho-ifd'],
    facts: [
      f(
        'spectrum',
        'Більшість грибкових інфекцій; ефективний при інфекціях ЦНС (криптококовий менінгіт), попри слабке проникнення в ліквор',
      ),
      f(
        'renal',
        'Нирками значуще не виводиться й при погіршенні їх функції не накопичується; головний ризик — нефротоксичність',
        true,
      ),
    ],
    drugs: [
      {
        name: 'Амфотерицин B звичайний (дезоксихолат)',
        register: {
          status: 'none',
          note: 'чинної реєстрації звичайної (дезоксихолатної) форми немає; зареєстровано лише ліпідні: Амбіліп (ліпосомальний), Амфотин-Ліп 50 (ліпідний комплекс), Амфоліп (суспензія 5 мг/мл)',
        },
        facts: [
          noDose(),
          f(
            'route',
            'Розводити лише 5 % глюкозою (солі спричиняють осад); інфузія зазвичай 2–3 год, у деяких пацієнтів 20–60 хв; швидка інфузія переваг не дає. Периферичні вени — хімічний тромбофлебіт, краще ЦВК',
          ),
          f(
            'renal',
            'Гостру нефротоксичність зменшує в/в гідратація: 500 мл 0,9 % NaCl до і після інфузії; постійне ураження нирок можливе після тривалого лікування в сумарній дозі > 4 г',
            true,
          ),
          f(
            'monitoring',
            'Креатинін і сечовина — перед лікуванням і регулярно під час нього',
            true,
          ),
          f(
            'adverse',
            'Найчастіше: нефротоксичність, гіпокаліємія, гіпомагніємія, мієлосупресія; анемія (пригнічує відповідь на еритропоетин); гепатотоксичність незвичайна',
            true,
          ),
          f(
            'adverse',
            'Інфузійні реакції (озноб, гарячка, нудота, блювання, головний біль, іноді гіпотензія) — під час і кілька годин після; заздалегідь — парацетамол чи НПЗП; якщо не допомагає — гідрокортизон 25–50 мг або дифенгідрамін 25 мг у флакон чи окремим в/в болюсом; при тривалій терапії гідрокортизон часто вдається поступово відмінити',
          ),
        ],
      },
      {
        name: 'Амфотерицин B ліпосомальний',
        drugId: 'amphotericin-b-liposomal',
        facts: [
          f(
            'choice',
            'Ліпідні форми переважніші за звичайну: рідше інфузійні реакції й ниркова недостатність',
            true,
          ),
          f(
            'dose',
            'Амбіліп: емпірично 3 мг/кг на добу; Aspergillus, Candida, Cryptococcus — 3–5 мг/кг на добу',
            true,
            'l-ambilip',
          ),
          f(
            'dose',
            'AGIHO: 3 мг/кг на добу при аспергільозі й кандидозі; мукормікоз — вищі дози, див. «Лікування за збудником»',
            true,
            'agiho-ifd',
          ),
          f(
            'route',
            'Амбіліп розводити водою для ін’єкцій (12 мл на флакон — 4 мг/мл), далі до 1–2 мг/мл; фізіологічний розчин не додавати',
            true,
            'l-ambilip',
          ),
          f(
            'dose',
            'Амфоліп — ліпідний комплекс, не ліпосомальний: 5 мг/кг на добу щонайменше 14 днів, 2,5 мг/кг/год у 5 % глюкозі; спершу пробна доза 1 мг за 15 хв',
            true,
            'l-amfolip',
          ),
          f(
            'interaction',
            'Гіпокаліємію посилюють кортикостероїди й діуретики; нефротоксичність — інші нефротоксичні препарати й цитостатики',
            true,
            'l-ambilip',
          ),
        ],
      },
    ],
  },
  {
    id: 'flucytosine',
    group: 'antifungal',
    title: 'Флуцитозин',
    sources: ['msd-antifungal', 'fda-flucytosine', 'agiho-ifd'],
    facts: [],
    drugs: [
      {
        name: 'Флуцитозин',
        register: {
          status: 'none',
          note: 'чинної реєстрації немає (Анкотил — реєстрацію припинено 2016)',
        },
        facts: [
          f(
            'mechanism',
            'Аналог нуклеїнової кислоти; водорозчинний, добре всмоктується перорально',
          ),
          f(
            'indication',
            'Криптококоз; дисемінований кандидоз, зокрема ендокардит — разом з амфотерицином B; з тріазолами — при криптококовому менінгіті й деяких інших мікозах',
          ),
          f(
            'resistance',
            'Резистентність часта — майже завжди лише в комбінації, зазвичай з амфотерицином B',
          ),
          f('dose', '50–150 мг/кг на добу, поділено кожні 6 год', false, 'fda-flucytosine'),
          f(
            'dose',
            'Криптококоз ЦНС: 25 мг/кг 4 рази на добу разом із ліпосомальним амфотерицином B',
            true,
            'agiho-ifd',
          ),
          f(
            'renal',
            'При підвищеному креатиніні чи сечовині починати з нижньої межі дози',
            true,
            'fda-flucytosine',
          ),
          f(
            'monitoring',
            'Пік (через 2 год після прийому) 40–80 мкг/мл — за ним коригують дозу; загальний аналіз крові, функція нирок і печінки — двічі на тиждень',
            true,
          ),
          f(
            'renal',
            'Виводиться переважно нирками; рівень зростає, якщо разом з амфотерицином B розвивається нефротоксичність',
            true,
          ),
          f(
            'adverse',
            'Мієлосупресія (тромбоцитопенія, лейкопенія), пропорційна рівню в сироватці; гепатотоксичність, ентероколіт',
            true,
          ),
        ],
      },
    ],
  },

  // ───────────────────────────── Antivirals ─────────────────────────────
  {
    id: 'hsv-vzv',
    group: 'antiviral',
    title: 'Проти ВПГ і ВЗВ: ацикловір, валацикловір, фамцикловір',
    sources: [
      'msd-herpes-overview',
      'msd-hsv',
      'msd-zoster',
      'nccn-mm',
      'nccn-cll',
      'l-aciclovir',
      'l-aciclovir-iv',
      'l-valaciclovir',
      'l-famciclovir',
      'agiho-hsv',
    ],
    facts: [
      f(
        'indication',
        'Профілактика ВПГ/ВЗВ при мієломі: ацикловір чи валацикловір — на тлі інгібіторів протеасом або моноклональних антитіл і щонайменше 3 міс після (або за практикою закладу); після аутоТГСК — 1 рік; CAR-T — щонайменше 1 рік, краще безстроково; біспецифічні антитіла — безстроково, незалежно від вакцинації',
        true,
        'nccn-mm',
      ),
      f(
        'indication',
        'ХЛЛ: профілактика герпесвірусів ацикловіром чи аналогом — під час і після лікування інгібіторами PI3K, пуриновими аналогами, бендамустином, алемтузумабом; при іБТК — розглянути профілактику ВЗВ у пацієнтів з підвищеним ризиком',
        true,
        'nccn-cll',
      ),
      f(
        'resistance',
        'Резистентний ВПГ рідкісний, майже лише в імунокомпрометованих; штами, стійкі до ацикловіру, стійкі й до валацикловіру, фамцикловіру, пенцикловіру; тоді може допомогти фоскарнет',
        true,
        'msd-hsv',
      ),
      f(
        'special',
        'Оперізувальний герпес: противірусні звичайно 7–10 днів; в імунокомпрометованих — можна довше, до підсихання висипу (думка експертів)',
        true,
        'msd-zoster',
      ),
    ],
    drugs: [
      {
        name: 'Ацикловір',
        drugId: 'aciclovir',
        facts: [
          f(
            'dose',
            'В/в: ВПГ — 5 мг/кг кожні 8 год; герпетичний енцефаліт або ВЗВ при імунодефіциті — 10 мг/кг кожні 8 год. Інфузія не швидше ніж за 1 год; при ожирінні — на ідеальну масу',
            true,
            'l-aciclovir-iv',
          ),
          f(
            'dose',
            'Перорально: ВПГ — 200 мг 5 разів на добу 5 днів (тяжкий імунодефіцит — по 400 мг); оперізувальний герпес — 800 мг 5 разів на добу 7 днів',
            true,
            'l-aciclovir',
          ),
          f(
            'dose',
            'Профілактика ВПГ при імунодефіциті: 200 мг 4 рази на добу (тяжкий — по 400 мг) за інструкцією; AGIHO — 400 мг двічі на добу',
            true,
            'l-aciclovir',
          ),
          f(
            'renal',
            'В/в: КК 25–50 — та сама доза кожні 12 год; 10–25 — кожні 24 год; < 10 або гемодіаліз — 2,5–5 мг/кг кожні 24 год',
            true,
            'l-aciclovir-iv',
          ),
          f(
            'renal',
            'Перорально: КК < 10 — ВПГ 200 мг двічі, ВЗВ 800 мг двічі на добу; КК 10–25 — ВЗВ 800 мг тричі',
            true,
            'l-aciclovir',
          ),

          f('spectrum', 'За силою дії: ВПГ-1, ВПГ-2, ВЗВ, ВЕБ; на ЦМВ — мінімально'),
          f('route', 'Перорально; в/в — коли потрібен вищий рівень (герпетичний енцефаліт)'),
          f(
            'dose',
            'Профілактика ВПГ/ВЗВ при мієломі: 400–800 мг перорально двічі на добу',
            true,
            'nccn-mm',
          ),
          f(
            'dose',
            'Крем при рецидивному легкому локальному ВПГ в імунокомпетентних: 5 разів на добу 4 дні',
            false,
            'msd-hsv',
          ),
          f(
            'adverse',
            'Перорально — рідко; в/в — рідко ниркова токсичність (кристали в канальцях); при нирковій недостатності — нейротоксичність (сплутаність, судоми, кома); в імунокомпрометованих — ТТП/ГУС',
            true,
          ),
        ],
      },
      {
        name: 'Валацикловір',
        drugId: 'valaciclovir',
        facts: [
          f(
            'dose',
            'Оперізувальний герпес: 1 г тричі на добу 7 днів; ВПГ — 500 мг двічі на добу; профілактика ВПГ при імунодефіциті — 500 мг двічі',
            true,
            'l-valaciclovir',
          ),
          f(
            'renal',
            'Оперізувальний герпес: КК 30–49 — 1 г двічі; 10–29 — 1 г раз; < 10 — 500 мг раз на добу. ВПГ, лікування й профілактика при імунодефіциті: КК < 30 — 500 мг раз на добу',
            true,
            'l-valaciclovir',
          ),

          f('mechanism', 'Пролік ацикловіру; біодоступність перорально в 3–5 разів вища'),
          f(
            'dose',
            'Профілактика ВПГ/ВЗВ при мієломі: 500 мг перорально 1–2 рази на добу',
            true,
            'nccn-mm',
          ),
          f(
            'dose',
            'Рецидивний чи тяжкий герпес губ: 2 г перорально кожні 12 год, 1 день',
            false,
            'msd-hsv',
          ),
          f(
            'adverse',
            'Як в ацикловіру; ТТП/ГУС у частини пацієнтів із розвиненим ВІЛ і реципієнтів трансплантатів, які отримували дози, вищі за нині рекомендовані — у цих групах з обережністю',
            true,
          ),
        ],
      },
      {
        name: 'Фамцикловір',
        register: {
          status: 'current',
          note: 'таблетки 125, 250, 500 мг (Фамвір, Віракса, Віростат)',
          checkedOn: '2026-12-24',
        },
        facts: [
          f('mechanism', 'Пролік пенцикловіру', false, 'l-famciclovir'),
          f(
            'dose',
            'Оперізувальний герпес: 500 мг тричі на добу 7 днів, при імунодефіциті — 10 днів',
            true,
            'l-famciclovir',
          ),
          f(
            'dose',
            'Рецидив генітального герпесу при імунодефіциті: 500 мг двічі на добу 7 днів',
            true,
            'l-famciclovir',
          ),
          f(
            'renal',
            'Оперізувальний герпес: КК 40–59 — 500 мг двічі; 20–39 — 500 мг раз; < 20 — 250 мг раз на добу; гемодіаліз — 250 мг після сеансу',
            true,
            'l-famciclovir',
          ),
          f(
            'hepatic',
            'Легка й помірна недостатність — без корекції; тяжка — даних немає',
            false,
            'l-famciclovir',
          ),
          f(
            'resistance',
            'ВПГ, стійкий до ацикловіру, стійкий і до фамцикловіру — заміною не допоможе',
            true,
            'msd-hsv',
          ),
        ],
      },
    ],
  },
  {
    id: 'cmv',
    group: 'antiviral',
    title: 'Проти ЦМВ: ганцикловір, валганцикловір, фоскарнет, цидофовір, летермовір, марибавір',
    sources: [
      'msd-cmv',
      'msd-herpes-overview',
      'nccn-cll',
      'nccn-mm',
      'l-ganciclovir',
      'l-valganciclovir',
      'l-letermovir',
      'fda-foscarnet',
      'fda-cidofovir',
      'fda-livtencity',
    ],
    facts: [
      f(
        'choice',
        'Лікування: валганцикловір перорально й ганцикловір в/в — звичайно перша лінія (в/в — при тяжкому перебігу); фоскарнет і цидофовір — друга лінія (резистентність чи непереносимість ганцикловіру), обмежує нефротоксичність',
        true,
      ),
      f(
        'indication',
        'Профілактика або превентивна терапія (моніторинг вірусного навантаження й лікування за ознаками інфекції) запобігає ЦМВ-хворобі після трансплантації солідних органів і ГСК; препарати — ганцикловір, валганцикловір, фоскарнет. Порогів навантаження й тривалості MSD не дає',
        true,
      ),
      f(
        'special',
        'Для елімінації вірусу в трансплантованих звичайно потрібне зменшення імуносупресії',
        true,
      ),
      f(
        'monitoring',
        'ХЛЛ: високий ризик реактивації ЦМВ на інгібіторах PI3K чи алемтузумабі; ПЛР на ЦМВ щонайменше кожні 4 тижні; ганцикловір (перорально чи в/в) превентивно — при віремії або лише при зростанні навантаження; може знадобитися інфекціоніст',
        true,
        'nccn-cll',
      ),
      f(
        'monitoring',
        'Мієлома: навантаження ЦМВ (ПЛР) лише при підозрі на ЦМВ-хворобу (коліт, пневмоніт, гепатит), нез’ясованій гарячці чи цитопенії або високому ризику; рутинний моніторинг не рекомендований',
        true,
        'nccn-mm',
      ),
    ],
    drugs: [
      {
        name: 'Ганцикловір',
        register: {
          status: 'current',
          note: 'ліофілізат для інфузій 500 мг (Цимевен, Тамовір, Ганцикловір-Фармекс); гель очний (Вірган)',
        },
        facts: [
          f(
            'dose',
            'Індукція: 5 мг/кг в/в кожні 12 год 14–21 день, превентивно 7–14 днів; інфузія 1 год',
            true,
            'l-ganciclovir',
          ),
          f(
            'dose',
            'Підтримка й профілактика: 5 мг/кг раз на добу щодня або 6 мг/кг 5 днів на тиждень',
            true,
            'l-ganciclovir',
          ),
          f(
            'renal',
            'Індукція: КК 50–69 — 2,5 мг/кг кожні 12 год; 25–49 — 2,5 мг/кг на добу; 10–24 — 1,25 мг/кг на добу; < 10 — 1,25 мг/кг тричі на тиждень після гемодіалізу',
            true,
            'l-ganciclovir',
          ),
          f(
            'renal',
            'Підтримка: КК 50–69 — 2,5 мг/кг на добу; 25–49 — 1,25; 10–24 — 0,625; < 10 — 0,625 мг/кг тричі на тиждень після гемодіалізу',
            true,
            'l-ganciclovir',
          ),
          f(
            'contraindication',
            'Нейтрофіли < 500/мкл, тромбоцити < 25 000/мкл або гемоглобін < 80 г/л — не починати',
            true,
            'l-ganciclovir',
          ),

          f(
            'spectrum',
            'Усі герпесвіруси, зокрема ЦМВ; ВПГ, стійкий до ацикловіру, перехресно стійкий і до ганцикловіру',
          ),
          f(
            'route',
            'Найчастіше в/в; інтравітреально при ЦМВ-ретиніті; перорально біодоступність лише 6–9 %',
          ),
          f(
            'adverse',
            'Насамперед мієлосупресія, особливо нейтропенія; при < 500/мкл — Г-КСФ чи ГМ-КСФ, відміна або зменшення дози ганцикловіру',
            true,
          ),
        ],
      },
      {
        name: 'Валганцикловір',
        drugId: 'valganciclovir',
        facts: [
          f('mechanism', 'Пролік ганцикловіру; біодоступніший за пероральний ганцикловір'),
          f(
            'indication',
            'Перша лінія при ЦМВ-хворобі; індукція й підтримка при ЦМВ-ретиніті; профілактика й превентивна терапія після трансплантації',
            true,
            'msd-cmv',
          ),
          f(
            'dose',
            'ЦМВ-ретиніт: 900 мг двічі на добу 21 день, далі 900 мг раз на добу; профілактика після трансплантації солідних органів — 900 мг раз на добу; з їжею',
            true,
            'l-valganciclovir',
          ),
          f(
            'renal',
            'Індукція: КК 40–59 — 450 мг двічі; 25–39 — 450 мг раз на добу; 10–24 — 450 мг через день; < 10 — не рекомендовано',
            true,
            'l-valganciclovir',
          ),
          f(
            'renal',
            'Підтримка: КК 40–59 — 450 мг на добу; 25–39 — 450 мг через день; 10–24 — 450 мг двічі на тиждень; < 10 — не рекомендовано',
            true,
            'l-valganciclovir',
          ),
          f('hepatic', 'Не вивчено', false, 'l-valganciclovir'),
          f('adverse', 'Як у ганцикловіру — мієлосупресія, особливо нейтропенія', true),
        ],
      },
      {
        name: 'Фоскарнет',
        register: { status: 'none', note: 'чинної реєстрації немає' },
        facts: [
          f(
            'spectrum',
            'ВЕБ, ВГЛ-8 (KSHV), ВГЛ-6; ВПГ і ВЗВ, зокрема стійкі до ацикловіру; ЦМВ, зокрема стійкий до ганцикловіру',
          ),
          f('route', 'В/в або інтравітреально'),
          f(
            'dose',
            'ЦМВ (ретиніт), індукція: 90 мг/кг кожні 12 год або 60 мг/кг кожні 8 год 2–3 тижні; підтримка 90–120 мг/кг на добу',
            true,
            'fda-foscarnet',
          ),
          f(
            'dose',
            'ВПГ, стійкий до ацикловіру: 40 мг/кг кожні 8 або 12 год 2–3 тижні або до загоєння',
            true,
            'fda-foscarnet',
          ),
          f(
            'dose',
            'Лише помпою, не швидше 1 мг/кг/хв; гідратація 750–1000 мл перед першою інфузією, далі 750–1000 мл на дозу 90–120 мг/кг і 500 мл на 40–60 мг/кг',
            true,
            'fda-foscarnet',
          ),
          f(
            'renal',
            'Дозу рахують за КК у мл/хв/кг за таблицею інструкції; < 0,4 мл/хв/кг — припинити; на гемодіалізі не рекомендовано',
            true,
            'fda-foscarnet',
          ),
          f(
            'adverse',
            'Без достатньої гідратації ниркова токсичність — до третини пацієнтів; порушення електролітів (гіпокальціємія, гіпомагніємія, гіперфосфатемія, гіпокаліємія); виразки статевих органів (оборотні)',
            true,
          ),
        ],
      },
      {
        name: 'Цидофовір',
        register: { status: 'none', note: 'чинної реєстрації немає' },
        facts: [
          f(
            'spectrum',
            'In vitro: ВПГ, ВЗВ, ЦМВ, ВЕБ, KSHV, аденовірус, ВПЛ, поксвіруси, поліомавіруси JC і BK',
          ),
          f('route', 'В/в (переважно при ЦМВ); інтравітреально при ЦМВ-ретиніті'),
          f(
            'dose',
            'ЦМВ-ретиніт: 5 мг/кг в/в за 1 год раз на тиждень двічі, далі 5 мг/кг раз на 2 тижні',
            false,
            'fda-cidofovir',
          ),
          f(
            'dose',
            'Пробенецид 2 г за 3 год до інфузії та по 1 г через 2 і 8 год після неї; щонайменше 1 л 0,9 % NaCl з кожною інфузією',
            true,
            'fda-cidofovir',
          ),
          f(
            'renal',
            'Протипоказано: креатинін > 1,5 мг/дл (≈ 133 мкмоль/л), КК ≤ 55 мл/хв або білок сечі ≥ 100 мг/дл. Під час лікування: приріст креатиніну 0,3–0,4 мг/дл — 3 мг/кг; ≥ 0,5 мг/дл — відмінити',
            true,
            'fda-cidofovir',
          ),
          f(
            'adverse',
            'Значна нефротоксичність (синдром Фанконі: протеїнурія, глюкозурія, втрата бікарбонату); з кожною дозою — пробенецид і гідратація; побічні дії пробенециду (висип, головний біль, гарячка) можуть завадити',
            true,
          ),
        ],
      },
      {
        name: 'Летермовір',
        drugId: 'letermovir',
        facts: [
          f(
            'indication',
            'Профілактика ЦМВ у реципієнтів трансплантації кісткового мозку й нирки; для лікування активної ЦМВ-хвороби не схвалений',
            true,
          ),
          f('route', 'В/в або перорально'),
          f(
            'dose',
            '480 мг раз на добу перорально або в/в; разом із циклоспорином — 240 мг раз на добу',
            true,
            'l-letermovir',
          ),
          f(
            'dose',
            'Почати між днем 0 і днем 28 після алогенної ТГСК, продовжувати до дня 100; довше — при високому ризику пізньої реактивації, понад 200 днів не вивчено',
            true,
            'l-letermovir',
          ),
          f(
            'renal',
            'Корекції немає; при термінальній недостатності даних немає',
            false,
            'l-letermovir',
          ),
          f(
            'hepatic',
            'Не рекомендовано при тяжкій (Чайлд-П’ю C), а також при помірній печінковій разом із помірною чи тяжкою нирковою недостатністю',
            true,
            'l-letermovir',
          ),
          f(
            'interaction',
            'Підвищує рівні циклоспорину, такролімусу, сиролімусу; знижує рівень вориконазолу',
            true,
          ),
          f(
            'adverse',
            'Нудота, блювання, діарея, набряки, кашель, головний біль, втома, біль у животі',
          ),
        ],
      },
      {
        name: 'Марибавір',
        register: { status: 'none', note: 'чинної реєстрації немає (Лівтенсіті не знайдено)' },
        facts: [
          f('mechanism', 'Пригнічує вірусну кіназу UL97, порушує дозрівання вірусу'),
          f(
            'indication',
            'Рефрактерна чи резистентна ЦМВ-інфекція після трансплантації, зокрема стійка до ганцикловіру',
            true,
            'msd-cmv',
          ),
          f('route', 'Перорально'),
          f('dose', '400 мг двічі на добу незалежно від їжі', true, 'fda-livtencity'),
          f(
            'dose',
            'З карбамазепіном або рифабутином — 800 мг двічі; з фенітоїном або фенобарбіталом — 1200 мг двічі на добу',
            false,
            'fda-livtencity',
          ),
          f('interaction', 'Не поєднувати з ганцикловіром чи валганцикловіром', true),
          f('adverse', 'Дисгевзія, діарея, нудота, блювання; профіль безпеки сприятливий'),
        ],
      },
    ],
  },
  {
    id: 'hbv',
    group: 'antiviral',
    title: 'Проти HBV: профілактика реактивації (ентекавір, тенофовір)',
    sources: ['msd-hbv', 'nccn-bcell', 'nccn-cll', 'l-entecavir', 'l-tdf', 'l-taf'],
    facts: [
      f(
        'indication',
        'Анти-CD20 хіміоімунотерапія несе ризик реактивації HBV: HBsAg і анти-HBc — усім перед анти-CD20; кількісна ДНК HBV і анти-HBs — лише якщо один зі скринінгових тестів позитивний',
        true,
        'nccn-bcell',
      ),
      f(
        'indication',
        'HBsAg+ на протилімфомній терапії — противірусна профілактика ентекавіром; ПЛР+ (активна хвороба) — це вже лікування, не профілактика. Анти-HBc+ — профілактика переважніша; при супутньому високому рівні анти-HBs можна обмежитися серійним контролем ДНК HBV',
        true,
        'nccn-bcell',
      ),
      f(
        'special',
        'Пацієнти на ВВІГ можуть бути анти-HBc+ через сам імуноглобулін',
        true,
        'nccn-bcell',
      ),
      f(
        'choice',
        'Ентекавір — переважний; ламівудину уникати (резистентність); адефовір, телбівудин, тенофовір — прийнятні альтернативи',
        true,
        'nccn-bcell',
      ),
      f(
        'monitoring',
        'ДНК HBV (ПЛР) щомісяця під час лікування і кожні 3 міс після; якщо навантаження не знижується або стає позитивним — гепатолог і відміна анти-CD20',
        true,
        'nccn-bcell',
      ),
      f(
        'special',
        'Профілактику продовжувати до 12 міс після завершення протипухлинного лікування; тривалість при активному HBV — з гепатологом',
        true,
        'nccn-bcell',
      ),
      f(
        'monitoring',
        'ХЛЛ: те саме — HBsAg і анти-HBc усім перед лікуванням; HBsAg+ — профілактика (ентекавір переважний); ДНК HBV щомісяця і кожні 3 міс після; до 12 міс після лікування',
        true,
        'nccn-cll',
      ),
      f(
        'special',
        'Перед лікуванням ХГВ — тест на ВІЛ і HCV; пероральні аналоги можна давати й при декомпенсованій хворобі печінки',
      ),
    ],
    drugs: [
      {
        name: 'Ентекавір',
        drugId: 'entecavir',
        facts: [
          f(
            'dose',
            'За інструкцією 1 мг на добу натще — при резистентності до ламівудину або декомпенсованій хворобі печінки',
            true,
            'l-entecavir',
          ),
          f(
            'renal',
            'Доза 0,5 мг: КК 30–49 — раз на 48 год; 10–29 — раз на 72 год; < 10 або діаліз — раз на 5–7 днів (після сеансу)',
            true,
            'l-entecavir',
          ),
          f(
            'renal',
            'Замість 1 мг (резистентність до ламівудину, декомпенсація): КК 30–49 — 0,5 мг щодня; 10–29 — 0,5 мг раз на 48 год; < 10 або діаліз — 0,5 мг раз на 72 год',
            false,
            'l-entecavir',
          ),

          f(
            'mechanism',
            'Нуклеозидний аналог; перша лінія при ХГВ, висока противірусна активність, резистентність рідкісна',
          ),
          f(
            'dose',
            '0,5 мг перорально 1 раз на добу; якщо раніше приймав нуклеозидний аналог — 1 мг 1 раз на добу',
          ),
          f('adverse', 'Серйозні — рідко; безпечність у вагітності не встановлена'),
        ],
      },
      {
        name: 'Тенофовір (TDF і TAF)',
        register: {
          status: 'current',
          note: 'тенофовіру дизопроксилу фумарат 300 мг (Віреад, Віркіл, Тенохоп та ін.); тенофовіру алафенамід 25 мг (Тафнат, Тафнекст)',
        },
        facts: [
          f(
            'dose',
            'TDF: 1 таблетка (300 мг фумарату = 245 мг тенофовіру дизопроксилу) раз на добу з їжею',
            true,
            'l-tdf',
          ),
          f('dose', 'TAF: 25 мг раз на добу з їжею', true, 'l-taf'),
          f(
            'renal',
            'TDF: КК 30–49 — раз на 48 год; < 30 — раз на 72–96 год, якщо іншого вибору немає; гемодіаліз — раз на 7 днів після сеансу',
            true,
            'l-tdf',
          ),
          f(
            'renal',
            'TAF: КК ≥ 15 — без корекції; гемодіаліз — без корекції, у дні діалізу після сеансу; КК < 15 без діалізу — рекомендацій немає',
            true,
            'l-taf',
          ),

          f(
            'mechanism',
            'Нуклеотидний аналог; найпотужніший пероральний препарат при ХГВ, резистентність мінімальна; перша лінія',
          ),
          f(
            'adverse',
            'TDF: нефропатія, синдром Фанконі, остеомаляція; TAF безпечніший при ризику ураження нирок чи остеопенії',
            true,
          ),
          f(
            'monitoring',
            'TDF при ризику ниркової недостатності — КК, фосфат сироватки, глюкоза й білок у сечі щонайменше раз на рік; денситометрія при переломах чи ризику остеопенії. TAF — креатинін, фосфор, КК, глюкоза й білок у сечі до і під час терапії',
            true,
          ),
        ],
      },
    ],
  },
  {
    id: 'influenza',
    group: 'antiviral',
    title: 'Проти грипу: осельтамівір, балоксавір, занамівір',
    sources: ['msd-influenza', 'l-oseltamivir', 'l-baloxavir', 'l-zanamivir'],
    facts: [
      f(
        'choice',
        'Лікують насамперед тяжких хворих, групи високого ризику й усіх госпіталізованих; ефективність — при старті в перші 1–2 доби від появи симптомів',
        true,
      ),
      f(
        'mechanism',
        'Інгібітори нейрамінідази (осельтамівір, занамівір, перамівір) заважають виходу вірусу з клітини; балоксавір — інгібітор ендонуклеази',
      ),
    ],
    drugs: [
      {
        name: 'Осельтамівір',
        register: {
          status: 'current',
          note: 'капсули 30, 45, 75 мг (Таміфлю, Натфлу, Сельтавір, Флукап, Агріппа та ін.), таблетки 75 мг (Азельта), порошок для оральної суспензії 6 мг/мл (Флукап)',
        },
        facts: [
          f('spectrum', 'Грип A і B'),
          f('route', 'Перорально; пацієнтам > 12 років, нижчі дози — з 2 тижнів життя'),
          f(
            'dose',
            'Лікування: 75 мг двічі на добу 5 днів; при імунодефіциті — 10 днів',
            true,
            'l-oseltamivir',
          ),
          f(
            'dose',
            'Профілактика після контакту: 75 мг раз на добу 10 днів; під час спалаху — до 6 тижнів, при імунодефіциті — до 12 тижнів',
            true,
            'l-oseltamivir',
          ),
          f(
            'renal',
            'Лікування: КК 30–60 — 30 мг двічі; 10–30 — 30 мг раз на добу; гемодіаліз — 30 мг після сеансу; ≤ 10 без діалізу — не рекомендовано',
            true,
            'l-oseltamivir',
          ),
          f(
            'renal',
            'Профілактика: КК 30–60 — 30 мг раз на добу; 10–30 — 30 мг через день; гемодіаліз — 30 мг після кожного другого сеансу',
            true,
            'l-oseltamivir',
          ),
          f('adverse', 'Іноді нудота й блювання'),
        ],
      },
      {
        name: 'Балоксавіру марбоксил',
        register: {
          status: 'current',
          note: 'таблетки 40 мг (Ксофлуза)',
          checkedOn: '2026-12-24',
        },
        facts: [
          f(
            'dose',
            'Одноразово в перші 48 год: маса 40–< 80 кг — 40 мг, ≥ 80 кг — 80 мг',
            true,
            'l-baloxavir',
          ),
          f(
            'interaction',
            'Не приймати разом із полівалентними катіонами: антациди, проносні, добавки заліза, цинку, селену, кальцію, магнію',
            true,
            'l-baloxavir',
          ),
          f('renal', 'Корекції немає', false, 'l-baloxavir'),
          f(
            'hepatic',
            'Легка й помірна недостатність — без корекції; тяжка — даних немає',
            false,
            'l-baloxavir',
          ),
        ],
      },
      {
        name: 'Занамівір',
        register: {
          status: 'current',
          note: 'порошок для інгаляцій 5 мг/доза (Реленца)',
          checkedOn: '2026-12-24',
        },
        facts: [
          f('dose', 'Лікування: 2 інгаляції по 5 мг двічі на добу 5 днів', false, 'l-zanamivir'),
          f(
            'dose',
            'Профілактика: 2 інгаляції по 5 мг раз на добу 10 днів, під час спалаху — до 1 місяця',
            false,
            'l-zanamivir',
          ),
          f('renal', 'Корекції немає', false, 'l-zanamivir'),
          f('hepatic', 'Корекції немає', false, 'l-zanamivir'),
        ],
      },
    ],
  },
  {
    id: 'covid',
    group: 'antiviral',
    title: 'COVID-19: нірматрелвір + ритонавір, ремдесивір',
    sources: ['ecil-covid', 'ema-paxlovid', 'l-remdesivir', 'ema-veklury'],
    facts: [
      f(
        'choice',
        'Легкий і помірний перебіг при гемобластозі: лікувати рано — нірматрелвір/ритонавір (A II) або ремдесивір (B II)',
        true,
        'ecil-covid',
      ),
      f(
        'choice',
        'Дуже тяжкий імунодефіцит або невідкладна хіміотерапія чи клітинна терапія: можна поєднати два противірусні або подовжити лікування (C II)',
        true,
        'ecil-covid',
      ),
      f(
        'contraindication',
        'Кортикостероїди при легкому й помірному перебігу не застосовувати (D II)',
        true,
        'ecil-covid',
      ),
    ],
    drugs: [
      {
        name: 'Нірматрелвір + ритонавір',
        register: {
          status: 'current',
          note: 'таблетки 150 мг + 100 мг у наборі (Паксловід)',
          checkedOn: '2026-12-24',
        },
        facts: [
          f(
            'dose',
            '300 мг + 100 мг кожні 12 год 5 днів; почати в перші 5 днів від появи симптомів',
            true,
            'ema-paxlovid',
          ),
          f('dose', 'Тяжкий імунодефіцит: даних мало, можливі 10 днів', true, 'ema-paxlovid'),
          f(
            'renal',
            'рШКФ 30–59: 150 мг + 100 мг кожні 12 год; < 30 (і гемодіаліз): 300 мг + 100 мг раз у день 1, далі 150 мг + 100 мг раз на добу, у дні діалізу — після сеансу',
            true,
            'ema-paxlovid',
          ),
          f('hepatic', 'Чайлд-П’ю A–B — без корекції; C — не застосовувати', true, 'ema-paxlovid'),
          f(
            'interaction',
            'Ритонавір — сильний інгібітор CYP3A4: венетоклакс протипоказаний на початку й під час титрування, далі ≤ 100 мг (або мінус щонайменше 75 %); ібрутиніб уникати або 140 мг',
            true,
            'ema-paxlovid',
          ),
          f(
            'interaction',
            'Циклоспорин, такролімус, сиролімус, еверолімус: рівні зростають — лише з частим контролем концентрації',
            true,
            'ema-paxlovid',
          ),
        ],
      },
      {
        name: 'Ремдесивір',
        register: {
          status: 'current',
          note: 'ліофілізат 100 мг (Ковіфор)',
          checkedOn: '2026-12-24',
        },
        facts: [
          f('dose', '200 мг в/в у день 1, далі 100 мг на добу', true, 'l-remdesivir'),
          f(
            'dose',
            'Пневмонія з потребою в кисні: 5–10 днів; без кисню, але з ризиком прогресування: 3 дні, почати в перші 7 днів від появи симптомів',
            true,
            'ema-veklury',
          ),
          f(
            'renal',
            'Ковіфор: при ШКФ < 30 протипоказано. EMA (Veklury): корекції не треба навіть на діалізі, але даних при тяжкій недостатності мало',
            true,
            'l-remdesivir',
          ),
          f(
            'hepatic',
            'EMA: корекції немає (A–C), даних при тяжкій мало. Ковіфор: не вивчено, лише якщо користь переважає ризик',
            false,
            'ema-veklury',
          ),
          f(
            'interaction',
            'Не поєднувати з хлорохіном і гідроксихлорохіном',
            false,
            'l-remdesivir',
          ),
          f(
            'choice',
            'Значущих взаємодій майже немає — зручніший за нірматрелвір/ритонавір на венетоклаксі, інгібіторах BTK чи кальциневрину',
            true,
            'ecil-covid',
          ),
        ],
      },
    ],
  },
  {
    id: 'rsv',
    group: 'antiviral',
    title: 'РСВ та інші віруси: рибавірин',
    sources: ['ecil-rsv', 'l-ribavirin'],
    facts: [],
    drugs: [
      {
        name: 'Рибавірин',
        register: {
          status: 'current',
          note: 'капсули 200 мг (Рибавірин-Астрафарм, Рибавірин-Фармекс, Лівел); форм для інгаляцій і в/в немає',
          checkedOn: '2026-12-24',
        },
        facts: [
          f(
            'indication',
            'Зареєстрований лише при гепатиті C; при РСВ — поза інструкцією, доказів мало',
            true,
            'l-ribavirin',
          ),
          f(
            'dose',
            'РСВ перорально (B III) або в/в (C III): 10–30 мг/кг на добу за 3 прийоми, не більше 10 мг/кг кожні 8 год',
            true,
            'ecil-rsv',
          ),
          f(
            'dose',
            'Схема ECIL: день 1 — 600 мг, далі 200 мг кожні 8 год; день 2 — 400 мг кожні 8 год; з дня 3 — до 10 мг/кг кожні 8 год',
            true,
            'ecil-rsv',
          ),
          f(
            'renal',
            'РСВ: КК 30–50 — не більше 200 мг кожні 8 год; 10–30 — рекомендації немає',
            true,
            'ecil-rsv',
          ),
          f('renal', 'Інструкція: КК < 50 мл/хв — протипоказання', true, 'l-ribavirin'),
          f(
            'hepatic',
            'Декомпенсований цироз і тяжка печінкова недостатність — протипоказання за інструкцією',
            false,
            'l-ribavirin',
          ),
          f(
            'monitoring',
            'Гемоліз — стежити за гемоглобіном; функція печінки й нирок',
            true,
            'ecil-rsv',
          ),
          f(
            'contraindication',
            'Вагітність (тератогенний); таласемія, серпоподібноклітинна анемія; тяжка хвороба серця',
            true,
            'l-ribavirin',
          ),
        ],
      },
    ],
  },
  {
    id: 'hcv',
    group: 'antiviral',
    title: 'Гепатит C: софосбувір + велпатасвір',
    sources: ['l-velpanat'],
    facts: [],
    drugs: [
      {
        name: 'Софосбувір + велпатасвір',
        register: {
          status: 'current',
          note: 'таблетки 400 мг + 100 мг (Велпанат, Софген-В, Майхеп ALL)',
          checkedOn: '2026-12-24',
        },
        facts: [
          f(
            'dose',
            '1 таблетка раз на добу 12 тижнів, усі генотипи, без цирозу чи з компенсованим цирозом',
            true,
            'l-velpanat',
          ),
          f(
            'dose',
            'Декомпенсований цироз: 12 тижнів разом із рибавірином (доза за масою і класом цирозу — в інструкції)',
            false,
            'l-velpanat',
          ),
          f(
            'special',
            'До початку перевірити HBV: можлива реактивація, були летальні випадки',
            true,
            'l-velpanat',
          ),
          f(
            'interaction',
            'ІПП не рекомендовані; якщо без них не можна — таблетку з їжею за 4 год до ІПП у дозі, що відповідає омепразолу до 20 мг',
            true,
            'l-velpanat',
          ),
          f(
            'interaction',
            'Аміодарон: ризик тяжкої брадикардії — лише якщо немає альтернатив, під наглядом',
            true,
            'l-velpanat',
          ),
          f(
            'renal',
            'рШКФ < 30 або гемодіаліз: за цією інструкцією не оцінено',
            false,
            'l-velpanat',
          ),
        ],
      },
    ],
  },
]

/** An item of the catalog set against what a source says; neither side is rewritten. */
export interface Discrepancy {
  id: string
  drugIds: string[]
  topic: string
  catalog: { text: string; source: string }
  other: { text: string; src: SourceId }
}

export const DISCREPANCIES: Discrepancy[] = [
  {
    id: 'caspofungin-hepatic',
    drugIds: ['caspofungin'],
    topic: 'Каспофунгін: печінкова недостатність',
    catalog: {
      text: 'Помірна (Чайлд-П’ю 7–9): 35 мг на добу після навантажувальних 70 мг; тяжка — досвіду немає.',
      source: 'data/drugs/caspofungin.json (cautions) за FDA label CANCIDAS 2.1–2.5, ред. 5/2022',
    },
    other: {
      text: 'Корекції дози потребує тяжка печінкова недостатність (без чисел).',
      src: 'msd-antifungal',
    },
  },
  {
    id: 'valaciclovir-prophylaxis',
    drugIds: ['valaciclovir'],
    topic: 'Валацикловір: профілактика оперізувального герпесу',
    catalog: {
      text: '1 г раз на добу (або ацикловір 400 мг двічі) — обов’язкова профілактика при бортезомібі.',
      source: 'data/regimens/bdr-wm.json (опис дослідження WMCTG/EMN)',
    },
    other: {
      text: 'Валацикловір 500 мг перорально 1–2 рази на добу (або ацикловір 400–800 мг двічі на добу).',
      src: 'nccn-mm',
    },
  },
  {
    id: 'aciclovir-prophylaxis',
    drugIds: ['aciclovir'],
    topic: 'Ацикловір: профілактична доза',
    catalog: {
      text: 'У 20 схемах (AIDA, Aza-Ven, LDAC-Ven, Ven-Obi, CHOP-21, GDP, O-CVP, кладрибін, DRC та ін.) призначено 400 мг двічі на добу; у примітці до них: «у протоколі — ацикловір 200 мг тричі на добу».',
      source: 'data/regimens/*.json, рядок aciclovir (notes)',
    },
    other: {
      text: '400–800 мг перорально двічі на добу (мієлома).',
      src: 'nccn-mm',
    },
  },
  {
    id: 'fluconazole-prophylaxis',
    drugIds: ['fluconazole'],
    topic: 'Флуконазол: профілактична доза при мієломі',
    catalog: {
      text: 'Протокол Rd радить розглянути профілактичний флуконазол 50 мг на добу.',
      source: 'data/regimens/rd.json (опис протоколу)',
    },
    other: {
      text: 'Дріжджі: флуконазол 400 мг перорально щодня; почати при АЧН < 500 (або на розсуд лікаря) до відновлення нейтрофілів.',
      src: 'nccn-mm',
    },
  },
]
