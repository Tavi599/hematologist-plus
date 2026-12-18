/**
 * Reading the antibiogram the EUCAST way: what S, I and R mean, the Area of Technical
 * Uncertainty, the resistances to expect without testing, the expert rules a laboratory applies
 * to Enterobacterales, staphylococci and enterococci, and the standard and high doses EUCAST
 * breakpoints assume (which is what "I — susceptible, increased exposure" relies on).
 *
 * Every point is cut out of the EUCAST document it names and written as our own terse point,
 * never copied. Rule numbers and grades (A–C) are EUCAST's own. The dose table is EUCAST's basis
 * for breakpoints, not a dosing guide — EUCAST says so itself, and the section says it first.
 * Where EUCAST differs from another source of this reference, a `discrepancy` point names both
 * sides and decides nothing.
 */

export interface EucastSource {
  short: string
  name: string
  url: string
  version?: string
  checkedOn: string
}

export type EucastTopic = 'meaning' | 'lab' | 'clinical' | 'dose' | 'caveat' | 'discrepancy'

export const EUCAST_TOPICS: EucastTopic[] = [
  'meaning',
  'lab',
  'clinical',
  'dose',
  'caveat',
  'discrepancy',
]

export interface EucastPoint {
  topic: EucastTopic
  text: string
  sources: EucastSource[]
}

export interface EucastSection {
  id: string
  title: string
  /** Drug cards in `data/drugs` the section names. */
  drugIds: string[]
  /** Class cards of `classes.ts` that hold related facts. */
  classIds: string[]
  points: EucastPoint[]
}

const CHECKED = '2026-12-18'
const FILES = 'https://www.eucast.org/fileadmin/eucast/pdf'

const SIR: EucastSource = {
  short: 'EUCAST, S/I/R',
  name: 'EUCAST: Definition of S, I and R',
  url: 'https://www.eucast.org/bacteria/clinical-breakpoints-and-interpretation/definition-of-s-i-and-r/',
  version: 'визначення 2019 року',
  checkedOn: CHECKED,
}

const ATU: EucastSource = {
  short: 'EUCAST, ATU',
  name: 'EUCAST: Area of Technical Uncertainty (ATU) in antimicrobial susceptibility testing',
  url: `${FILES}/guidance_documents/Area_of_Technical_Uncertainty_-_guidance_v2_2020.pdf`,
  version: '1 червня 2020',
  checkedOn: CHECKED,
}

const EXPECTED: EucastSource = {
  short: 'EUCAST, очікувані фенотипи',
  name: 'EUCAST: Expected Resistant Phenotypes',
  url: `${FILES}/expert_rules/Expected_Resistant_Phenotypes_v1.2_20230113.pdf`,
  version: 'v1.2, січень 2023',
  checkedOn: CHECKED,
}

const RULES_ENTERO: EucastSource = {
  short: 'EUCAST, правила Enterobacterales',
  name: 'EUCAST Expert Rules on Enterobacterales',
  url: `${FILES}/expert_rules/ExpertRules_V3.3_20240630_Enterobacterales.pdf`,
  version: 'v3.3, червень 2024',
  checkedOn: CHECKED,
}

const RULES_STAPH: EucastSource = {
  short: 'EUCAST, правила Staphylococcus',
  name: 'EUCAST Expert Rules: Staphylococcus spp.',
  url: `${FILES}/expert_rules/Staphylococcus_ExpertRules_20251109.pdf`,
  version: 'листопад 2025',
  checkedOn: CHECKED,
}

const RULES_ENTC: EucastSource = {
  short: 'EUCAST, правила Enterococcus',
  name: 'EUCAST Expert Rules: Enterococcus spp.',
  url: `${FILES}/expert_rules/Enterococcus_ExpertRules_20251109.pdf`,
  version: 'листопад 2025',
  checkedOn: CHECKED,
}

const DOSES: EucastSource = {
  short: 'EUCAST, дози для пограничних значень',
  name: 'EUCAST Clinical Breakpoint Tables: Dosages used to define breakpoints',
  url: `${FILES}/breakpoints/Dosages_v_16.0_Breakpoint_Tables.pdf`,
  version: 'v16.0, чинні з 1 січня 2026',
  checkedOn: CHECKED,
}

const IDSA_AMR: EucastSource = {
  short: 'IDSA 2026, резистентні',
  name: 'IDSA 2026 Guidance on the Treatment of Antimicrobial Resistant Gram-Negative Infections (Tamma PD et al.)',
  url: 'https://www.idsociety.org/practice-guideline/amr-guidance/',
  version: 'версія 5.0, doi 10.1093/cid/ciag481',
  checkedOn: '2026-11-22',
}

const p = (topic: EucastTopic, text: string, ...sources: EucastSource[]): EucastPoint => ({
  topic,
  text,
  sources,
})

export const EUCAST: EucastSection[] = [
  {
    id: 'sir',
    title: 'Що означають S, I і R в антибіотикограмі',
    drugIds: [],
    classIds: [],
    points: [
      p(
        'meaning',
        'S — «чутливий, стандартне дозування»: висока ймовірність успіху при стандартній дозі',
        SIR,
      ),
      p(
        'meaning',
        'I — «чутливий, підвищена експозиція» (з 2019 року, не «проміжний»): успіх імовірний, якщо експозицію збільшити — вищою дозою, частішим введенням, довшою інфузією, або якщо препарат концентрується у вогнищі (напр. у сечі)',
        SIR,
      ),
      p(
        'meaning',
        'R — «резистентний»: висока ймовірність неуспіху навіть при підвищеній експозиції',
        SIR,
      ),
      p(
        'clinical',
        'I — це категорія чутливості, а не резистентності: об’єднувати I з R як «нечутливі» некоректно. Для I застосовувати високе дозування з таблиці доз EUCAST (див. розділ «Дози, на яких ґрунтуються пограничні значення»)',
        SIR,
      ),
      p(
        'lab',
        'Прочерк «–» у таблицях EUCAST — препарат для цього збудника не тестувати; якщо результат потрібен, лабораторія видає R',
        SIR,
      ),
    ],
  },
  {
    id: 'atu',
    title: 'Зона технічної невизначеності (ATU)',
    drugIds: ['piperacillin-tazobactam', 'ciprofloxacin'],
    classIds: [],
    points: [
      p(
        'meaning',
        'ATU — не категорія чутливості, а попередження лабораторії: значення МІК чи зони потрапило туди, де відтворювано інтерпретувати результат не вдається; тест при цьому вважається виконаним правильно',
        ATU,
      ),
      p(
        'lab',
        'Обов’язкової дії немає. Варіанти: повторити тест (лише при підозрі на технічну помилку), зробити інший (МІК, ПЛР на mecA/mecC чи vanA/vanB), видати результат як «невизначений» з коментарем, видати R, якщо є добрі альтернативи, або обговорити з клініцистом',
        ATU,
      ),
      p(
        'clinical',
        'Приклади ATU: піперацилін/тазобактам для Enterobacterales у категорії I — ненадійний; ципрофлоксацин для Enterobacterales — щоб уникнути хибної чутливості; піперацилін/тазобактам для Pseudomonas при дискодифузії',
        ATU,
      ),
    ],
  },
  {
    id: 'expected-gn',
    title: 'Очікувана резистентність грамнегативних (без тестування)',
    drugIds: [
      'ampicillin',
      'ampicillin-sulbactam',
      'cefazolin',
      'ceftriaxone',
      'ertapenem',
      'tigecycline',
      'colistimethate',
      'polymyxin-b',
      'co-trimoxazole',
      'amikacin',
      'gentamicin',
      'meropenem',
      'imipenem-cilastatin',
    ],
    classIds: ['penicillins', 'cephalosporins', 'carbapenems', 'polypeptides'],
    points: [
      p(
        'lab',
        'Очікувана резистентність — >90% ізолятів виду резистентні; не тестувати, видавати R. «Чутливий» результат — привід перевірити ідентифікацію чи тест; клініцистам не радять цей препарат для цього виду',
        EXPECTED,
      ),
      p(
        'clinical',
        'Усі Enterobacterales: бензилпеніцилін, глікопептиди, ліпоглікопептиди, фузидова кислота, макроліди (з винятками), лінкозаміди, стрептограміни, рифампіцин, оксазолідинони',
        EXPECTED,
      ),
      p(
        'clinical',
        'Klebsiella pneumoniae, K. oxytoca: ампіцилін/амоксицилін, тикарцилін',
        EXPECTED,
      ),
      p(
        'clinical',
        'Enterobacter cloacae, Klebsiella aerogenes, Citrobacter freundii (індуцибельна AmpC): ампіцилін/амоксицилін, амоксицилін/клавуланат, ампіцилін/сульбактам, цефазолін, цефокситин',
        EXPECTED,
      ),
      p(
        'clinical',
        'Serratia marcescens: те саме, що в AmpC-видів, плюс цефуроксим, поліміксини, нітрофурантоїн. Proteus, Morganella, Providencia: поліміксини (колістин, поліміксин B), тетрацикліни, нітрофурантоїн (Morganella і Providencia — ще й ампіцилін, амоксицилін/клавуланат, цефазолін)',
        EXPECTED,
      ),
      p(
        'clinical',
        'P. aeruginosa: ампіцилін, амоксицилін/клавуланат, ампіцилін/сульбактам, цефотаксим/цефтріаксон, ертапенем, хлорамфенікол, триметоприм, тетрацикліни, тигециклін (з аміноглікозидів — канаміцин і неоміцин)',
        EXPECTED,
      ),
      p(
        'clinical',
        'Acinetobacter baumannii: ампіцилін, амоксицилін/клавуланат, цефотаксим/цефтріаксон, азтреонам, ертапенем, триметоприм, фосфоміцин, тетрациклін і доксициклін (міноциклін і тигециклін — меншою мірою). Може виглядати чутливим до ампіциліну/сульбактаму — за рахунок власної активності сульбактаму',
        EXPECTED,
      ),
      p(
        'clinical',
        'Stenotrophomonas maltophilia: ампіцилін, амоксицилін/клавуланат, ампіцилін/сульбактам, тикарцилін, піперацилін (± тазобактам), цефотаксим/цефтріаксон, азтреонам, усі карбапенеми, усі аміноглікозиди, триметоприм окремо, фосфоміцин, тетрациклін. Зазвичай чутлива до ко-тримоксазолу',
        EXPECTED,
      ),
      p(
        'clinical',
        'Burkholderia cepacia complex: пеніциліни (зокрема піперацилін/тазобактам), цефотаксим/цефтріаксон, азтреонам, ертапенем, ципрофлоксацин, хлорамфенікол, аміноглікозиди, триметоприм, фосфоміцин, поліміксини; деякі штами in vitro «чутливі» до бета-лактамів, але клінічно резистентні',
        EXPECTED,
      ),
    ],
  },
  {
    id: 'expected-gp',
    title: 'Очікувана резистентність грампозитивних (без тестування)',
    drugIds: ['vancomycin', 'teicoplanin', 'clindamycin', 'ceftazidime', 'gentamicin', 'aztreonam'],
    classIds: ['glycopeptides', 'aminoglycosides', 'cephalosporins'],
    points: [
      p(
        'clinical',
        'Усі грампозитивні: азтреонам, темоцилін, поліміксини (колістин, поліміксин B), налідиксова кислота',
        EXPECTED,
      ),
      p(
        'clinical',
        'Стафілококи: цефтазидим (S. aureus і всі коагулазонегативні); S. saprophyticus — ще фузидова кислота, фосфоміцин, новобіоцин; S. capitis — фосфоміцин',
        EXPECTED,
      ),
      p(
        'clinical',
        'Enterococcus faecalis: усі цефалоспорини, фузидова кислота, макроліди, кліндаміцин, квінупристин/дальфопристин, сульфаніламіди; низькорівнева резистентність до аміноглікозидів',
        EXPECTED,
      ),
      p(
        'clinical',
        'Enterococcus faecium: усі цефалоспорини, фузидова кислота, макроліди, сульфаніламіди; низькорівнева резистентність до аміноглікозидів і фермент AAC(6′)-I — синергізм з бета-лактамом чи глікопептидом зберігають лише гентаміцин, амікацин і стрептоміцин',
        EXPECTED,
      ),
      p(
        'clinical',
        'Синергізм аміноглікозиду з пеніциліном чи глікопептидом при ентерококах можливий, якщо штам чутливий до препарату клітинної стінки й не має високорівневої резистентності до аміноглікозидів',
        EXPECTED,
      ),
      p(
        'clinical',
        'E. gallinarum, E. casseliflavus: ще й ванкоміцин. Leuconostoc, Pediococcus, деякі Lactobacillus: ванкоміцин і тейкопланін. Listeria monocytogenes: цефалоспорини. Стрептококи: фузидова кислота, цефтазидим, низькорівнева резистентність до аміноглікозидів',
        EXPECTED,
      ),
    ],
  },
  {
    id: 'rules-entero',
    title: 'Експертні правила EUCAST: Enterobacterales',
    drugIds: [
      'ceftriaxone',
      'ceftazidime',
      'cefepime',
      'piperacillin-tazobactam',
      'ciprofloxacin',
      'levofloxacin',
      'tigecycline',
      'amikacin',
      'gentamicin',
    ],
    classIds: ['cephalosporins', 'fluoroquinolones', 'aminoglycosides'],
    points: [
      p(
        'lab',
        'Правило 3 (A): Enterobacter, K. aerogenes, C. freundii, Hafnia — навіть при чутливості до цефотаксиму, цефтріаксону, цефтазидиму чи піперациліну/тазобактаму лабораторія додає застереження проти монотерапії ними (і проти їх комбінації з аміноглікозидом) або не видає цих результатів',
        RULES_ENTERO,
      ),
      p(
        'clinical',
        'Причина — селекція дерепресованих AmpC-мутантів під час лікування; для цефепіму цей ризик відсутній або значно менший; комбінація з хінолоном, імовірно, захисна, але клінічна цінність невідома',
        RULES_ENTERO,
      ),
      p(
        'lab',
        'Правило 4 (A): Serratia, Morganella, Providencia — монотерапія цефалоспоринами 3-го покоління зрідка селекціонує резистентних мутантів. Правило 5 (C): для AmpC-видів цефуроксим та інші цефалоспорини 2-го покоління видавати R',
        RULES_ENTERO,
      ),
      p(
        'lab',
        'Правило 6 (A): E. coli, Klebsiella (крім K. aerogenes) резистентні до цефалоспорину 3–4-го покоління (найчастіше ESBL), але чутливі до піперациліну/тазобактаму чи амоксициліну/клавуланату — видавати як є',
        RULES_ENTERO,
      ),
      p(
        'lab',
        'Правило 7 (A): резистентні до одного цефалоспорину 3–4-го покоління й чутливі до іншого — видавати як є, з попередженням про непевний результат лікування поза сечовими інфекціями',
        RULES_ENTERO,
      ),
      p(
        'lab',
        'Правило 8 (B): резистентність до ципрофлоксацину — R до всіх фторхінолонів (крім Salmonella). Правило 9 (C): тигециклін для Serratia, Providencia, Proteus, Morganella — видавати R',
        RULES_ENTERO,
      ),
      p(
        'caveat',
        'Правило 10: пограничні значення для аміноглікозидів подано в дужках — аміноглікозиди застосовувати лише в комбінації з іншим активним препаратом; старі правила щодо аміноглікозидів вилучено',
        RULES_ENTERO,
      ),
      p(
        'discrepancy',
        'ESBL і піперацилін/тазобактам: EUCAST (правило 6) видає чутливість як є й зазначає, що за належного дозування такі комбінації можуть бути безпечними (хоча одна праця показала перевагу карбапенему); IDSA 2026 і EBMT не радять піперацилін/тазобактам при тяжкій ESBL-інфекції навіть при чутливості',
        RULES_ENTERO,
        IDSA_AMR,
      ),
    ],
  },
  {
    id: 'rules-staph',
    title: 'Експертні правила EUCAST: стафілококи',
    drugIds: ['vancomycin', 'linezolid', 'clindamycin', 'levofloxacin', 'cefazolin'],
    classIds: ['glycopeptides', 'oxazolidinones', 'clindamycin-macrolides'],
    points: [
      p(
        'lab',
        'Правило 1 (A): S. aureus з позитивним цефокситиновим скринінгом (MRSA) — R до всіх бета-лактамів, крім цефтароліну й цефтобіпролу (їх тестують окремо); з негативним (MSSA) — S до всіх антистафілококових бета-лактамів. Оксацилін для скринінгу EUCAST не радить',
        RULES_STAPH,
      ),
      p(
        'lab',
        'Правило 2 (C): S. aureus, резистентний до бензилпеніциліну чи з бета-лактамазою, — R до всіх пеніцилінів, крім ізоксазолілпеніцилінів (оксацилін, клоксацилін) і комбінацій з інгібіторами',
        RULES_STAPH,
      ),
      p(
        'lab',
        'Правило 3 (A): резистентний до еритроміцину й чутливий до кліндаміцину — тест на індуцибельну MLSB-резистентність; позитивний — кліндаміцин R (лікування може селекціонувати конститутивних мутантів), але можна зазначити, що при легших інфекціях шкіри кліндаміцин ще придатний',
        RULES_STAPH,
      ),
      p(
        'lab',
        'Правила 5–6 (C): негативний норфлоксациновий скринінг — ципрофлоксацин і левофлоксацин I, моксифлоксацин S; резистентність до левофлоксацину чи моксифлоксацину — R до всіх фторхінолонів',
        RULES_STAPH,
      ),
      p(
        'lab',
        'Правило 7 (C): чутливість до тетрацикліну переноситься на доксициклін, міноциклін і тигециклін; при резистентності тигециклін тестують окремо',
        RULES_STAPH,
      ),
      p(
        'lab',
        'Правила 8 (C): чутливість до ванкоміцину — можна видавати S до далбаванцину, оритаванцину, телаванцину; чутливість до лінезоліду — S до тедизоліду (резистентні до лінезоліду можуть бути чутливі до тедизоліду)',
        RULES_STAPH,
      ),
    ],
  },
  {
    id: 'rules-entc',
    title: 'Експертні правила EUCAST: ентерококи',
    drugIds: [
      'ampicillin',
      'gentamicin',
      'vancomycin',
      'teicoplanin',
      'clindamycin',
      'imipenem-cilastatin',
    ],
    classIds: ['glycopeptides', 'aminoglycosides', 'penicillins'],
    points: [
      p(
        'lab',
        'Правило 1 (C): резистентність до ампіциліну — R до уреїдопеніцилінів (піперацилін) та іміпенему. У E. faecalis чутливість до ампіциліну майже завжди означає чутливість до амоксициліну (± клавуланат); піперацилін краще тестувати окремо',
        RULES_ENTC,
      ),
      p(
        'lab',
        'Правило 2 (B): високорівнева резистентність до гентаміцину — комбінації з ним та іншими аміноглікозидами (крім стрептоміцину) вже не синергічні, тестують стрептоміцин; без неї — гентаміцин придатний для синергізму. Правило 3 (B): те саме для стрептоміцину',
        RULES_ENTC,
      ),
      p(
        'lab',
        'Правило 5 (B): резистентний до ванкоміцину, але чутливий до тейкопланіну — попередження про розвиток резистентності до тейкопланіну під час лікування; vanA при фенотипічній чутливості — R до обох; vanB — R до ванкоміцину з тим самим попередженням щодо тейкопланіну',
        RULES_ENTC,
      ),
      p(
        'lab',
        'Правило 6 (C): кліндаміцин для E. faecium — видавати R незалежно від тесту або не видавати; фторхінолони (правило 4) — оцінювати за норфлоксаціновим скринінгом лише при неускладненій сечовій інфекції',
        RULES_ENTC,
      ),
    ],
  },
  {
    id: 'doses',
    title: 'Дози, на яких ґрунтуються пограничні значення EUCAST',
    drugIds: [
      'piperacillin-tazobactam',
      'cefepime',
      'ceftazidime',
      'ceftriaxone',
      'meropenem',
      'imipenem-cilastatin',
      'aztreonam',
      'ceftazidime-avibactam',
      'aztreonam-avibactam',
      'ciprofloxacin',
      'levofloxacin',
      'amikacin',
      'gentamicin',
      'tobramycin',
      'vancomycin',
      'linezolid',
      'daptomycin',
      'colistimethate',
      'co-trimoxazole',
      'ampicillin',
      'ampicillin-sulbactam',
      'tigecycline',
    ],
    classIds: [],
    points: [
      p(
        'caveat',
        'Це не рекомендації з дозування: EUCAST прямо зазначає, що таблиця не замінює настанов, дози залежать від показання, а якщо місцева практика суттєво нижча — пограничні значення можуть бути невалідні. Потрібна, щоб розуміти, яка доза стоїть за S (стандартна) та I (висока)',
        DOSES,
      ),
      p(
        'dose',
        'Піперацилін/тазобактам 4/0,5 г: стандартно ×4 (30 хв) або ×3 подовженою 4-год інфузією; високо — ×4 подовженою 3-год інфузією. Нижча доза ×3 (30 хв) не підходить для збудників, резистентних до цефалоспоринів 3-го покоління',
        DOSES,
      ),
      p(
        'dose',
        'Цефепім: 1 г ×3 або 2 г ×2 / високо 2 г ×3 (тяжка P. aeruginosa — 2 г ×3 подовженою 4-год інфузією). Цефтазидим: 1 г ×3 / високо 2 г ×3 або 1 г ×6. Цефтріаксон: 2 г ×1 / високо 2 г ×2 або 4 г ×1',
        DOSES,
      ),
      p(
        'dose',
        'Меропенем: 1 г ×3 (30 хв) / високо 2 г ×3 тригодинною інфузією. Іміпенем: 0,5 г ×4 / високо 1 г ×4. Азтреонам: 1 г ×3 / високо 2 г ×4 (тяжка P. aeruginosa — 3-год інфузія)',
        DOSES,
      ),
      p(
        'dose',
        'Цефтазидим/авібактам 2/0,5 г ×3 протягом 2 год; азтреонам/авібактам — 2/0,67 г одноразово, далі 1,5/0,5 г ×4 протягом 3 год',
        DOSES,
      ),
      p(
        'dose',
        'Ципрофлоксацин: 0,5 г ×2 перорально або 0,4 г ×2 в/в / високо 0,75 г ×2 перорально або 0,4 г ×3 в/в. Левофлоксацин: 0,5 г ×1 / високо 0,5 г ×2',
        DOSES,
      ),
      p(
        'dose',
        'Аміноглікозиди одноразово на добу: амікацин 25–30 мг/кг, гентаміцин і тобраміцин 6–7 мг/кг (високої дози немає)',
        DOSES,
      ),
      p(
        'dose',
        'Ванкоміцин 0,5 г ×4, 1 г ×2 або 2 г/добу безперервною інфузією — за масою тіла під контролем рівня. Лінезолід 0,6 г ×2. Даптоміцин 4 мг/кг (ускладнена інфекція шкіри) або 6 мг/кг (з бактеріємією S. aureus); при ентерококах — окремий документ EUCAST',
        DOSES,
      ),
      p(
        'dose',
        'Колістин 4,5 млн МО ×2 з навантажувальною 9 млн МО. Ко-тримоксазол 0,16/0,8 г ×2 / високо 0,24/1,2 г ×2. Тигециклін 0,1 г навантажувально, далі 50 мг ×2',
        DOSES,
      ),
      p(
        'dose',
        'Ампіцилін 2 г ×3 / високо 2 г ×4. Ампіцилін/сульбактам (2 + 1 г) ×3 / високо ×4',
        DOSES,
      ),
      p(
        'caveat',
        'Для ендокардиту, інфекцій кісток і суглобів, абсцесів ЦНС та рідкісних механізмів (BORSA, ванкоміцин-варіабельні ентерококи, A. baumannii з KPC) EUCAST рекомендацій з дозування не дає — дивитися профільні настанови',
        DOSES,
      ),
    ],
  },
]

/** All the text of a point the search box looks through. */
function pointText(point: EucastPoint): string {
  return [point.text, ...point.sources.map((source) => source.short)].join(' ')
}

/**
 * The sections with only the points that contain the lower-cased query; a section whose title
 * matches stays whole. All of them for an empty query.
 */
export function findEucast(needle: string): EucastSection[] {
  if (needle === '') return EUCAST
  return EUCAST.flatMap((section) => {
    if (section.title.toLowerCase().includes(needle)) return [section]
    const points = section.points.filter((point) => pointText(point).toLowerCase().includes(needle))
    return points.length > 0 ? [{ ...section, points }] : []
  })
}
