import {
  G9,
  GL,
  PERCENT,
  check,
  group,
  grouped,
  num,
  number,
  on,
  pick,
  pmc,
  pointScore,
  pubmed,
  select,
  source,
  t,
  tick,
  verdict,
} from './build'
import type { Outcome, Score, Text2, Values } from './types'

/* Acute myeloid and promyelocytic leukaemia, MDS by IPSS-M, chronic myelomonocytic leukaemia. */

// ── ELN 2022 ─────────────────────────────────────────────────────────────────────────────────

const ELN_UNCLEAR = (uk: string, en: string): Outcome =>
  verdict(
    'Рекомендація не визначає групу',
    'The recommendation does not name a group',
    'gray',
    t(uk, en),
  )

export function eln2022Outcome(values: Values): Outcome {
  const favourableNote = t(
    'Якщо мінімальна залишкова хвороба зникає, трансплантацію в першій ремісії зазвичай не планують.',
    'If measurable residual disease clears, transplantation in first remission is usually not planned.',
  )
  const intermediateNote = t(
    'Рішення про трансплантацію в першій ремісії залежить від мінімальної залишкової хвороби, донора і супутніх хвороб.',
    'Transplantation in first remission depends on measurable residual disease, the donor and comorbidity.',
  )
  const adverseNote = t(
    'Якщо хворий придатний, трансплантацію планують уже з моменту діагнозу: почніть пошук донора.',
    'For a fit patient transplantation is planned from diagnosis: start the donor search.',
  )
  const favourable = verdict('Сприятливий', 'Favourable', 'green', favourableNote)
  const intermediate = verdict('Проміжний', 'Intermediate', 'yellow', intermediateNote)
  const adverse = verdict('Несприятливий', 'Adverse', 'red', adverseNote)

  const tp53 = on(values, 'tp53')
  const genes = on(values, 'mdsGenes')
  const badKaryotype = on(values, 'rearrangement') || on(values, 'karyotype')

  if (on(values, 'cbf')) {
    return tp53
      ? ELN_UNCLEAR(
          'Поєднання t(8;21) чи inv(16) з мутацією TP53 у таблиці не описане. Обговоріть хворого з трансплантаційним центром.',
          'The table does not describe t(8;21) or inv(16) together with a TP53 mutation. Discuss the patient with a transplant centre.',
        )
      : favourable
  }
  if (badKaryotype) {
    return on(values, 'cebpa')
      ? ELN_UNCLEAR(
          'Поєднання мутації CEBPA з несприятливим каріотипом у таблиці не описане.',
          'The table does not describe a CEBPA mutation with an adverse karyotype.',
        )
      : adverse
  }
  if (on(values, 't911')) return intermediate
  const npm1 = on(values, 'npm1')
  const flt3 = on(values, 'flt3')
  if (tp53) {
    return npm1 || on(values, 'cebpa')
      ? ELN_UNCLEAR(
          'Поєднання мутації NPM1 чи CEBPA з мутацією TP53 у таблиці не описане. Сама мутація TP53 означає несприятливий прогноз.',
          'The table does not describe NPM1 or CEBPA together with TP53. A TP53 mutation alone is adverse.',
        )
      : adverse
  }
  if (on(values, 'cebpa')) return favourable
  if (npm1 && !flt3) return favourable
  if (npm1 && genes) {
    return ELN_UNCLEAR(
      'NPM1 з FLT3-ITD — проміжний ризик, а гени, пов’язані з мієлодисплазією, — несприятливий. Що переважає при їх поєднанні, таблиця не уточнює.',
      'NPM1 with FLT3-ITD is intermediate and myelodysplasia-related genes are adverse. The table does not say which prevails when both are present.',
    )
  }
  if (npm1) return intermediate
  if (genes) return adverse
  return {
    ...intermediate,
    notes: [
      ...intermediate.notes,
      ...(flt3
        ? []
        : [
            t(
              'Без жодної позначки ця група правильна лише тоді, коли каріотип і генетичну панель справді виконано й описаних змін не знайдено.',
              'With nothing ticked this group holds only if the karyotype and gene panel were actually done and showed none of these changes.',
            ),
          ]),
    ],
  }
}

const eln2022: Score = {
  id: 'eln-2022',
  section: 'risk',
  title: t(
    'Генетичний ризик гострої мієлоїдної лейкемії (ELN 2022)',
    'Genetic risk in acute myeloid leukaemia (ELN 2022)',
  ),
  purpose: t(
    'Для хворих, які отримують інтенсивну хіміотерапію. Визначають за каріотипом і мутаціями на момент діагнозу',
    'For patients treated with intensive chemotherapy. Set by the karyotype and mutations at diagnosis',
  ),
  fields: [
    check(
      'cbf',
      't(8;21) або inv(16), t(16;16)',
      't(8;21), or inv(16) or t(16;16)',
      t(
        'Злиття RUNX1::RUNX1T1 або CBFB::MYH11. Мутації KIT чи FLT3 групу не змінюють',
        'RUNX1::RUNX1T1 or CBFB::MYH11 fusion. KIT or FLT3 mutations do not change the group',
      ),
    ),
    check('npm1', 'Мутація NPM1', 'NPM1 mutation'),
    check(
      'flt3',
      'Внутрішня тандемна дуплікація FLT3 (FLT3-ITD)',
      'FLT3 internal tandem duplication (FLT3-ITD)',
      t('Частка мутантного алеля більше не має значення', 'The allelic ratio no longer matters'),
    ),
    check(
      'cebpa',
      'Мутація CEBPA в ділянці bZIP без зсуву рамки зчитування',
      'In-frame CEBPA mutation in the bZIP region',
    ),
    check(
      't911',
      't(9;11) — злиття MLLT3::KMT2A',
      't(9;11), MLLT3::KMT2A fusion',
      t(
        'Важливіше за поодинокі несприятливі мутації генів',
        'Takes precedence over rare concurrent adverse gene mutations',
      ),
    ),
    check(
      'rearrangement',
      'Несприятлива перебудова',
      'Adverse rearrangement',
      t(
        't(6;9); інші перебудови KMT2A (11q23.3); t(9;22); t(8;16); inv(3) або t(3;3); інші перебудови MECOM (3q26.2)',
        't(6;9); other KMT2A (11q23.3) rearrangements; t(9;22); t(8;16); inv(3) or t(3;3); other MECOM (3q26.2) rearrangements',
      ),
    ),
    check(
      'karyotype',
      'Несприятливий каріотип',
      'Adverse karyotype',
      t(
        'Втрата хромосоми 5 або її довгого плеча; втрата хромосоми 7; втрата хромосоми 17 або зміни її короткого плеча; складний каріотип (три або більше не пов’язаних змін, крім гіпердиплоїдного лише з трисоміями); моносомний каріотип',
        'Loss of chromosome 5 or its long arm; loss of 7; loss of 17 or abnormal 17p; complex karyotype (three or more unrelated changes, except hyperdiploid with trisomies only); monosomal karyotype',
      ),
    ),
    check(
      'mdsGenes',
      'Мутація гена, пов’язаного з мієлодисплазією',
      'Myelodysplasia-related gene mutation',
      t(
        'ASXL1, BCOR, EZH2, RUNX1, SF3B1, SRSF2, STAG2, U2AF1 або ZRSR2. Не погіршує групу, якщо є сприятлива ознака',
        'ASXL1, BCOR, EZH2, RUNX1, SF3B1, SRSF2, STAG2, U2AF1 or ZRSR2. Does not worsen a favourable subtype',
      ),
    ),
    check(
      'tp53',
      'Мутація TP53 з часткою алеля 10% або більше',
      'TP53 mutation with allele fraction 10% or more',
    ),
  ],
  compute: eln2022Outcome,
  sources: [
    source(
      'Döhner H et al. Diagnosis and management of AML in adults: 2022 ELN recommendations. Blood 2022;140:1345–77',
      pubmed(35797463),
      'Таблиця генетичного ризику за відтворенням у NCCN AML 5.2026 (AML-A)',
      'The genetic risk table as reproduced in NCCN AML 5.2026 (AML-A)',
    ),
  ],
  caveat: t(
    'Не для гострої промієлоцитарної лейкемії. Для хворих на азацитидині з венетоклаксом групи 2022 року розрізняють прогноз погано: для них є класифікація ELN 2024. Після лікування групу переглядають за мінімальною залишковою хворобою.',
    'Not for acute promyelocytic leukaemia. For azacitidine with venetoclax the 2022 groups separate outcomes poorly: use ELN 2024. After treatment the group is revised by measurable residual disease.',
  ),
}

// ── ELN 2024, less intensive treatment ───────────────────────────────────────────────────────

const eln2024: Score = {
  id: 'eln-2024',
  section: 'risk',
  title: t(
    'Генетичний ризик при менш інтенсивному лікуванні (ELN 2024)',
    'Genetic risk with less intensive treatment (ELN 2024)',
  ),
  purpose: t(
    'Для хворих на гостру мієлоїдну лейкемію, які отримують азацитидин чи децитабін, самі або з венетоклаксом чи івосиденібом',
    'For acute myeloid leukaemia treated with azacitidine or decitabine, alone or with venetoclax or ivosidenib',
  ),
  fields: [
    check('npm1', 'Мутація NPM1', 'NPM1 mutation'),
    check('idh2', 'Мутація IDH2', 'IDH2 mutation'),
    check('idh1', 'Мутація IDH1', 'IDH1 mutation'),
    check(
      'ivosidenib',
      'Лікування азацитидином з івосиденібом',
      'Treated with azacitidine and ivosidenib',
      t(
        'Мутація IDH1 сприятлива лише при цьому лікуванні',
        'An IDH1 mutation is favourable only with this treatment',
      ),
    ),
    check('ddx41', 'Мутація DDX41', 'DDX41 mutation'),
    check('signal', 'FLT3-ITD або мутація NRAS чи KRAS', 'FLT3-ITD, or an NRAS or KRAS mutation'),
    check('tp53', 'Мутація TP53', 'TP53 mutation'),
  ],
  compute: (values) => {
    const tp53 = on(values, 'tp53')
    const favourable =
      on(values, 'ddx41') ||
      (!tp53 &&
        ((on(values, 'idh1') && on(values, 'ivosidenib')) ||
          (!on(values, 'signal') && (on(values, 'npm1') || on(values, 'idh2')))))
    if (favourable) {
      return verdict(
        'Сприятливий',
        'Favourable',
        'green',
        t(
          'Медіана загальної виживаності понад 24 місяці.',
          'Median overall survival above 24 months.',
        ),
      )
    }
    return tp53
      ? verdict(
          'Несприятливий',
          'Adverse',
          'red',
          t(
            'Медіана загальної виживаності 5–8 місяців. Обговоріть клінічне дослідження.',
            'Median overall survival 5–8 months. Discuss a clinical trial.',
          ),
        )
      : verdict(
          'Проміжний',
          'Intermediate',
          'yellow',
          t(
            'Сюди належать мутації FLT3-ITD, NRAS чи KRAS без мутації TP53 та всі інші зміни.',
            'Covers FLT3-ITD, NRAS or KRAS without a TP53 mutation, and all other changes.',
          ),
        )
  },
  sources: [
    source(
      'Döhner H et al. Genetic risk classification for adults with AML receiving less-intensive therapies: the 2024 ELN recommendations. Blood 2024;144:2169–73',
      pubmed(39133932),
      'Резюме; таблицю груп звірено за відкритим оглядом нижче',
      'Abstract; the groups were checked in the open review below',
    ),
    source(
      'Sun J et al. Unveiling prognosis in patients with acute myeloid leukemia treated with hypomethylating agents and venetoclax through novel risk stratification. Leuk Res Rep 2025;24:100550',
      pmc(12554138),
      'Повний текст: таблиця мутацій за групами, виноски, медіани виживаності',
      'Full text: the table of mutations by group, footnotes, median survival',
    ),
  ],
  caveat: t(
    'Не застосовують до низьких доз цитарабіну з венетоклаксом і до хворих, які вже отримували азацитидин чи децитабін.',
    'Not for low-dose cytarabine with venetoclax, nor for patients already treated with azacitidine or decitabine.',
  ),
}

// ── Fitness for intensive chemotherapy ───────────────────────────────────────────────────────

const FITNESS: [key: string, uk: string, en: string, hint?: Text2][] = [
  ['age', 'Вік понад 75 років', 'Older than 75 years'],
  [
    'heart',
    'Серцева недостатність або кардіоміопатія з фракцією викиду 50% або менше',
    'Heart failure, or cardiomyopathy with an ejection fraction of 50% or less',
  ],
  [
    'lungs',
    'Тяжка хвороба легень',
    'Severe lung disease',
    t(
      'Дифузійна здатність легень або об’єм форсованого видиху за першу секунду 65% або менше, задишка в спокої, потреба в кисні, пухлина плеври чи неконтрольована пухлина легень',
      'Diffusing capacity or forced expiratory volume in one second 65% or less, dyspnoea at rest, need for oxygen, pleural tumour or uncontrolled lung tumour',
    ),
  ],
  [
    'kidneys',
    'Діаліз у хворого, старшого за 60 років, або неконтрольований рак нирки',
    'Dialysis in a patient over 60, or uncontrolled kidney cancer',
  ],
  [
    'liver',
    'Тяжка хвороба печінки',
    'Severe liver disease',
    t(
      'Цироз класу B чи C за Child-Pugh; хвороба печінки з трансаміназами понад 3 норми у хворого, старшого за 60 років; рак жовчних шляхів чи неконтрольований рак печінки; гострий вірусний гепатит',
      'Child-Pugh B or C cirrhosis; liver disease with transaminases above 3 times normal in a patient over 60; biliary or uncontrolled liver cancer; acute viral hepatitis',
    ),
  ],
  [
    'infection',
    'Активна інфекція, що не піддається лікуванню',
    'Active infection resistant to treatment',
  ],
  [
    'mind',
    'Психічна хвороба чи когнітивні порушення, що потребують стаціонару або постійного догляду',
    'Mental illness or cognitive impairment needing inpatient or constant care',
  ],
  [
    'ecog',
    'Загальний стан за ECOG 3 або гірше, не пов’язаний з лейкемією',
    'ECOG performance status 3 or worse, not due to leukaemia',
  ],
  [
    'other',
    'Інша супутня хвороба, яку лікар вважає несумісною з інтенсивною хіміотерапією',
    'Another comorbidity the physician judges incompatible with intensive chemotherapy',
  ],
]

const ferrara: Score = {
  id: 'ferrara-fitness',
  section: 'risk',
  title: t(
    'Чи придатний хворий до інтенсивної хіміотерапії (критерії Ferrara)',
    'Is the patient fit for intensive chemotherapy (Ferrara criteria)',
  ),
  purpose: t(
    'Для дорослих із гострою мієлоїдною лейкемією. Досить одного критерію, щоб інтенсивне лікування вважати надто небезпечним',
    'For adults with acute myeloid leukaemia. One criterion is enough to consider intensive treatment too dangerous',
  ),
  fields: FITNESS.map(([key, uk, en, hint]) => check(key, uk, en, hint)),
  compute: (values) =>
    FITNESS.some(([key]) => on(values, key))
      ? verdict(
          'Непридатний до інтенсивної хіміотерапії',
          'Unfit for intensive chemotherapy',
          'orange',
          t(
            'Розгляньте менш інтенсивне лікування, наприклад азацитидин з венетоклаксом. Оборотну причину, як-от інфекцію, спершу лікуйте й оцініть ще раз.',
            'Consider less intensive treatment such as azacitidine with venetoclax. Treat a reversible cause such as infection first and reassess.',
          ),
        )
      : verdict(
          'Критеріїв непридатності немає',
          'No criterion of unfitness',
          'green',
          t(
            'Це не означає, що інтенсивне лікування найкраще: врахуйте генетичний ризик і бажання хворого.',
            'This does not make intensive treatment the best choice: weigh genetic risk and the patient’s wishes.',
          ),
        ),
  sources: [
    source(
      'Ferrara F et al. Consensus-based definition of unfitness to intensive and non-intensive chemotherapy in acute myeloid leukemia. Leukemia 2013;27:997–9',
      pubmed(23653072),
      'Першоджерело (бібліографічний запис)',
      'The original publication (record only)',
    ),
    source(
      'Visani G et al. Treatment options for acute myeloid leukemia patients aged <60 years. Front Oncol 2022;12:897220',
      pmc(9581198),
      'Повний текст, таблиця 1: дев’ять критеріїв',
      'Full text, Table 1: nine criteria',
    ),
  ],
  caveat: t(
    'Це домовленість експертів, а не точний тест: єдиного перевіреного означення придатності немає. Сам вік без інших причин не повинен вирішувати все.',
    'This is expert consensus, not an exact test: no definition of fitness has been validated. Age alone should not settle the question.',
  ),
}

// ── Acute promyelocytic leukaemia ────────────────────────────────────────────────────────────

const sanz: Score = {
  id: 'apl-sanz',
  section: 'risk',
  title: t(
    'Ризик рецидиву гострої промієлоцитарної лейкемії (Sanz)',
    'Relapse risk in acute promyelocytic leukaemia (Sanz)',
  ),
  purpose: t(
    'За лейкоцитами й тромбоцитами до початку лікування. Від групи залежить, чи потрібна хіміотерапія',
    'By the white cells and platelets before treatment. The group decides whether chemotherapy is needed',
  ),
  fields: [
    number('wbc', 'Лейкоцити до лікування', 'White cells before treatment', G9, 0.1),
    number('platelets', 'Тромбоцити до лікування', 'Platelets before treatment', G9),
  ],
  compute: (values) => {
    const wbc = num(values, 'wbc')
    const platelets = num(values, 'platelets')
    if (wbc === undefined || platelets === undefined) return null
    if (wbc > 10) {
      return verdict(
        'Високий',
        'High',
        'red',
        t(
          'Лейкоцити понад 10×10⁹/л. Зростає й загроза ранньої смерті від кровотечі та синдрому диференціювання.',
          'White cells above 10×10⁹/L. Early death from bleeding and differentiation syndrome are also more likely.',
        ),
      )
    }
    const merged = t(
      'Сучасні настанови об’єднують низьку й проміжну групи: лейкоцити 10×10⁹/л або менше — низький ризик.',
      'Current guidelines merge the low and intermediate groups: white cells of 10×10⁹/L or less are low risk.',
    )
    return platelets > 40
      ? verdict('Низький', 'Low', 'green', merged)
      : verdict('Проміжний', 'Intermediate', 'yellow', merged)
  },
  sources: [
    source(
      'Sanz MA et al. Definition of relapse risk and role of nonanthracycline drugs for consolidation in patients with acute promyelocytic leukemia. Blood 2000;96:1247–53',
      pubmed(10942364),
      'Резюме: межі 10 і 40, три групи',
      'Abstract: limits 10 and 40, three groups',
    ),
    source(
      'NCCN Guidelines: Acute Myeloid Leukemia, 5.2026',
      'https://www.nccn.org/professionals/physician_gls/pdf/aml.pdf',
      'Поділ на низький і високий ризик за лейкоцитами 10×10⁹/л',
      'Low and high risk split at white cells of 10×10⁹/L',
    ),
  ],
  caveat: t(
    'Третиноїн починайте вже при підозрі на хворобу, не чекаючи генетичного підтвердження й підрахунку ризику.',
    'Start tretinoin on suspicion, without waiting for genetic confirmation or the risk group.',
  ),
}

// ── IPSS-M ───────────────────────────────────────────────────────────────────────────────────

/** Weights and means of Bernard 2022, as in the authors' own code (papaemmelab/ipssm). */
const IPSSM_GENES: [key: string, beta: number, mean: number][] = [
  ['FLT3', 0.798, 0.0108],
  ['MLL_PTD', 0.798, 0.0247],
  ['NPM1', 0.43, 0.0112],
  ['RUNX1', 0.423, 0.126],
  ['NRAS', 0.417, 0.0362],
  ['ETV6', 0.391, 0.0216],
  ['IDH2', 0.379, 0.0429],
  ['CBL', 0.295, 0.0473],
  ['EZH2', 0.27, 0.0588],
  ['U2AF1', 0.247, 0.0866],
  ['SRSF2', 0.239, 0.158],
  ['DNMT3A', 0.221, 0.161],
  ['ASXL1', 0.213, 0.252],
  ['KRAS', 0.202, 0.0271],
]

const IPSSM_GROUPS = [
  group(
    -1.5,
    'Дуже низький',
    'Very low',
    'green',
    t(
      'Медіана виживаності без лейкемії 9,7 року, загальної 10,6 року; лейкемія за перший рік 0%.',
      'Median leukaemia-free survival 9.7 years, overall 10.6 years; leukaemia within one year 0%.',
    ),
  ),
  group(
    -0.5,
    'Низький',
    'Low',
    'green',
    t(
      'Медіана виживаності без лейкемії 5,9 року, загальної 6 років; лейкемія за перший рік 1,7%.',
      'Median leukaemia-free survival 5.9 years, overall 6 years; leukaemia within one year 1.7%.',
    ),
  ),
  group(
    0,
    'Помірно низький',
    'Moderate low',
    'yellow',
    t(
      'Медіана виживаності без лейкемії 4,5 року, загальної 4,6 року; лейкемія за перший рік 4,9%.',
      'Median leukaemia-free survival 4.5 years, overall 4.6 years; leukaemia within one year 4.9%.',
    ),
  ),
  group(
    0.5,
    'Помірно високий',
    'Moderate high',
    'orange',
    t(
      'Медіана виживаності без лейкемії 2,3 року, загальної 2,8 року; лейкемія за перший рік 9,5%.',
      'Median leukaemia-free survival 2.3 years, overall 2.8 years; leukaemia within one year 9.5%.',
    ),
  ),
  group(
    1.5,
    'Високий',
    'High',
    'red',
    t(
      'Медіана виживаності без лейкемії 1,5 року, загальної 1,7 року; лейкемія за перший рік 14,3%.',
      'Median leukaemia-free survival 1.5 years, overall 1.7 years; leukaemia within one year 14.3%.',
    ),
  ),
  group(
    Infinity,
    'Дуже високий',
    'Very high',
    'red',
    t(
      'Медіана виживаності без лейкемії 0,8 року, загальної 1 рік; лейкемія за перший рік 28,2%.',
      'Median leukaemia-free survival 0.8 years, overall 1 year; leukaemia within one year 28.2%.',
    ),
  ),
]

export function ipssmPoints(values: Values): number | null {
  const haemoglobin = num(values, 'haemoglobin')
  const platelets = num(values, 'platelets')
  const blasts = num(values, 'blasts')
  const cytogenetics = values.cytogenetics
  const residual = values.residual
  if (
    haemoglobin === undefined ||
    platelets === undefined ||
    blasts === undefined ||
    typeof cytogenetics !== 'string' ||
    typeof residual !== 'string' ||
    typeof values.tp53 !== 'string'
  )
    return null
  const sf3b1 = on(values, 'SF3B1')
  const with5q = sf3b1 && on(values, 'isolated5q')
  const alone =
    sf3b1 &&
    !with5q &&
    !on(values, 'SRSF2') &&
    !on(values, 'RUNX1') &&
    !on(values, 'NRAS') &&
    !on(values, 'sf3b1Partners')
  const terms: [value: number, beta: number, mean: number][] = [
    [Math.min(Math.max(haemoglobin / 10, 4), 20), -0.171, 9.87],
    [Math.min(platelets, 250) / 100, -0.222, 1.41],
    [Math.min(blasts, 20) / 5, 0.352, 0.922],
    [Number(cytogenetics), 0.287, 1.39],
    [values.tp53 === 'multi' ? 1 : 0, 1.18, 0.071],
    [with5q ? 1 : 0, 0.504, 0.0166],
    [alone ? 1 : 0, -0.0794, 0.186],
    [Number(residual), 0.231, 0.388],
    ...IPSSM_GENES.map(([key, beta, mean]): [number, number, number] => [
      on(values, key) ? 1 : 0,
      beta,
      mean,
    ]),
  ]
  const sum = terms.reduce((acc, [value, beta, mean]) => acc + (value - mean) * beta, 0)
  return Math.round((sum / Math.LN2) * 100) / 100
}

const ipssm: Score = {
  id: 'ipss-m',
  section: 'risk',
  title: t(
    'Молекулярний прогноз при мієлодиспластичному синдромі (IPSS-M)',
    'Molecular prognosis in myelodysplastic syndrome (IPSS-M)',
  ),
  purpose: t(
    'Найточніша з прогностичних шкал: до крові, бластів і каріотипу додає мутації генів',
    'The most precise of the prognostic scores: adds gene mutations to blood counts, blasts and karyotype',
  ),
  fields: [
    number('haemoglobin', 'Гемоглобін', 'Haemoglobin', GL),
    number('platelets', 'Тромбоцити', 'Platelets', G9),
    number('blasts', 'Бласти в кістковому мозку', 'Marrow blasts', PERCENT, 0.1),
    select('cytogenetics', 'Група каріотипу за IPSS-R', 'IPSS-R cytogenetic group', [
      ['0', 'Дуже добра: лише −Y або del(11q)', 'Very good: only −Y or del(11q)'],
      [
        '1',
        'Добра: нормальний, del(5q), del(12p), del(20q) або дві зміни з del(5q)',
        'Good: normal, del(5q), del(12p), del(20q), or two changes including del(5q)',
      ],
      [
        '2',
        'Проміжна: del(7q), +8, +19, i(17q) та інші одна-дві зміни',
        'Intermediate: del(7q), +8, +19, i(17q) and other one or two changes',
      ],
      [
        '3',
        'Погана: −7, inv(3) чи t(3q), дві зміни з −7 або del(7q), три зміни',
        'Poor: −7, inv(3) or t(3q), two changes including −7 or del(7q), three changes',
      ],
      ['4', 'Дуже погана: понад три зміни', 'Very poor: more than three changes'],
    ]),
    select(
      'tp53',
      'Ген TP53',
      'TP53 gene',
      [
        [
          'none',
          'Мутації немає або одна без втрати другої копії',
          'No mutation, or one without loss of the other copy',
        ],
        ['multi', 'Уражено обидві копії', 'Both copies affected'],
      ],
      t(
        'Обидві копії: дві мутації або більше; або одна мутація з часткою алеля понад 55% чи з втратою 17p або хромосоми 17',
        'Both copies: two or more mutations; or one with an allele fraction above 55% or with loss of 17p or chromosome 17',
      ),
    ),
    ...IPSSM_GENES.map(([key]) =>
      key === 'MLL_PTD'
        ? check(
            key,
            'Часткова тандемна дуплікація KMT2A (MLL-PTD)',
            'KMT2A partial tandem duplication (MLL-PTD)',
          )
        : key === 'FLT3'
          ? check(key, 'Мутація FLT3 (ITD або TKD)', 'FLT3 mutation (ITD or TKD)')
          : check(key, `Мутація ${key}`, `${key} mutation`),
    ),
    check('SF3B1', 'Мутація SF3B1', 'SF3B1 mutation'),
    check(
      'isolated5q',
      'Разом із SF3B1 є del(5q)',
      'del(5q) together with SF3B1',
      t(
        'Позначте, лише якщо немає втрати 7 чи 7q і каріотип не складний',
        'Tick only without loss of 7 or 7q and without a complex karyotype',
      ),
    ),
    check(
      'sf3b1Partners',
      'Разом із SF3B1 є мутація BCOR, BCORL1 або STAG2',
      'BCOR, BCORL1 or STAG2 mutation together with SF3B1',
    ),
    select(
      'residual',
      'Скільки з решти генів мутовано',
      'How many of the remaining genes are mutated',
      [
        ['0', 'Жодного', 'None'],
        ['1', 'Один', 'One'],
        ['2', 'Два або більше', 'Two or more'],
      ],
      t(
        'BCOR, BCORL1, CEBPA, ETNK1, GATA2, GNB1, IDH1, NF1, PHF6, PPM1D, PRPF8, PTPN11, SETBP1, STAG2, WT1',
        'BCOR, BCORL1, CEBPA, ETNK1, GATA2, GNB1, IDH1, NF1, PHF6, PPM1D, PRPF8, PTPN11, SETBP1, STAG2, WT1',
      ),
    ),
  ],
  compute: (values) => {
    const points = ipssmPoints(values)
    return points === null ? null : grouped(points, IPSSM_GROUPS, 2)
  },
  sources: [
    source(
      'Bernard E et al. Molecular International Prognostic Scoring System for Myelodysplastic Syndromes. NEJM Evid 2022;1:EVIDoa2200008',
      pubmed(38319256),
      'Ваги, середні значення й межі груп — з офіційного коду авторів; виживаність за NCCN MDS',
      'Weights, means and group limits from the authors’ own code; survival from NCCN MDS',
    ),
    source(
      'Код авторів: papaemmelab/ipssm',
      'https://github.com/papaemmelab/ipssm',
      'Формула; результат звірено з трьома прикладами авторів',
      'The formula; the result matches the authors’ three examples',
    ),
  ],
  caveat: t(
    'Незроблений ген тут рахується як немутований, тому неповна панель занижує ризик. Офіційний калькулятор mds-risk-model.com показує для неї діапазон від найкращого до найгіршого.',
    'A gene that was not tested counts as unmutated here, so an incomplete panel understates the risk. The official calculator at mds-risk-model.com gives a best-to-worst range for it.',
  ),
}

// ── Chronic myelomonocytic leukaemia ─────────────────────────────────────────────────────────

const cpssMol: Score = {
  id: 'cpss-mol',
  section: 'risk',
  title: t(
    'Прогноз хронічної мієломоноцитарної лейкемії (CPSS-Mol)',
    'Prognosis of chronic myelomonocytic leukaemia (CPSS-Mol)',
  ),
  purpose: t(
    'Спочатку з каріотипу й чотирьох генів складають генетичну групу, потім додають показники крові й кісткового мозку',
    'First a genetic group from the karyotype and four genes, then blood and marrow findings are added',
  ),
  fields: [
    pick('karyotype', 'Каріотип', 'Karyotype', [
      ['0', 'Нормальний або лише втрата Y', 'Normal, or loss of Y only'],
      ['1', 'Інші зміни', 'Other changes'],
      [
        '2',
        'Трисомія 8, зміни хромосоми 7 або складний (три або більше змін)',
        'Trisomy 8, chromosome 7 changes, or complex (three or more)',
      ],
    ]).field,
    tick('ASXL1', 1, 'Мутація ASXL1', 'ASXL1 mutation').field,
    tick('NRAS', 1, 'Мутація NRAS', 'NRAS mutation').field,
    tick('SETBP1', 1, 'Мутація SETBP1', 'SETBP1 mutation').field,
    tick('RUNX1', 2, 'Мутація RUNX1', 'RUNX1 mutation').field,
    check('wbc', 'Лейкоцити 13×10⁹/л або більше', 'White cells 13×10⁹/L or more'),
    check('blasts', 'Бласти в кістковому мозку 5% або більше', 'Marrow blasts 5% or more'),
    check(
      'transfusion',
      'Залежність від трансфузій еритроцитів',
      'Red cell transfusion dependence',
      t(
        'Щонайменше одна доза кожні 8 тижнів протягом 4 місяців. Замість цього можна врахувати гемоглобін менше 90 г/л у чоловіка чи менше 80 г/л у жінки',
        'At least one unit every 8 weeks over 4 months. Haemoglobin below 90 g/L in men or below 80 g/L in women may be used instead',
      ),
    ),
  ],
  compute: (values) => {
    if (typeof values.karyotype !== 'string') return null
    const genetic =
      Number(values.karyotype) +
      ['ASXL1', 'NRAS', 'SETBP1'].filter((key) => on(values, key)).length +
      (on(values, 'RUNX1') ? 2 : 0)
    const geneticPoints = Math.min(genetic, 3)
    const points =
      geneticPoints + ['wbc', 'blasts', 'transfusion'].filter((key) => on(values, key)).length
    const outcome = grouped(points, [
      group(
        0,
        'Низький',
        'Low',
        'green',
        t(
          'Медіану виживаності не досягнуто; лейкемія за 4 роки 0%.',
          'Median survival not reached; leukaemia within 4 years 0%.',
        ),
      ),
      group(
        1,
        'Проміжний-1',
        'Intermediate-1',
        'yellow',
        t(
          'Медіана виживаності 68 місяців; лейкемія за 4 роки 8%.',
          'Median survival 68 months; leukaemia within 4 years 8%.',
        ),
      ),
      group(
        3,
        'Проміжний-2',
        'Intermediate-2',
        'orange',
        t(
          'Медіана виживаності 30 місяців; лейкемія за 4 роки 24%.',
          'Median survival 30 months; leukaemia within 4 years 24%.',
        ),
      ),
      group(
        6,
        'Високий',
        'High',
        'red',
        t(
          'Медіана виживаності 18 місяців; лейкемія за 4 роки 48%.',
          'Median survival 18 months; leukaemia within 4 years 48%.',
        ),
      ),
    ])
    return {
      ...outcome,
      notes: [
        ...outcome.notes,
        t(
          `Генетична частина: сума ${genetic}, до загального рахунку входить ${geneticPoints}.`,
          `Genetic part: sum ${genetic}, of which ${geneticPoints} counts towards the total.`,
        ),
      ],
    }
  },
  sources: [
    source(
      'Elena C et al. Integrating clinical features and genetic lesions in the risk assessment of patients with chronic myelomonocytic leukemia. Blood 2016;128:1408–17',
      pubmed(27385790),
      'Резюме: складники й результати крайніх груп',
      'Abstract: the components and outcomes of the extreme groups',
    ),
    source(
      'UpToDate: Chronic myelomonocytic leukemia: Management and prognosis (2026)',
      'https://www.uptodate.com/contents/chronic-myelomonocytic-leukemia-management-and-prognosis',
      'Бали за кожен чинник і межі груп',
      'Points of each factor and the group limits',
    ),
  ],
}

const mayoCmml = pointScore({
  id: 'mayo-cmml',
  title: t(
    'Прогноз хронічної мієломоноцитарної лейкемії (модель Mayo)',
    'Prognosis of chronic myelomonocytic leukaemia (Mayo model)',
  ),
  purpose: t(
    'Простіша модель: чотири показники крові й одна мутація',
    'A simpler model: four blood findings and one mutation',
  ),
  items: [
    tick('monocytes', 1, 'Моноцити понад 10×10⁹/л', 'Monocytes above 10×10⁹/L'),
    tick('immature', 1, 'Незрілі мієлоїдні клітини в крові', 'Circulating immature myeloid cells'),
    tick('haemoglobin', 1, 'Гемоглобін менше 100 г/л', 'Haemoglobin below 100 g/L'),
    tick('platelets', 1, 'Тромбоцити менше 100×10⁹/л', 'Platelets below 100×10⁹/L'),
    tick(
      'ASXL1',
      1,
      'Мутація ASXL1, що обриває білок',
      'Truncating ASXL1 mutation',
      t('Нонсенс-мутація або зсув рамки зчитування', 'Nonsense or frameshift'),
    ),
  ],
  groups: [
    group(
      0,
      'Низький',
      'Low',
      'green',
      t('Медіана виживаності 97 місяців.', 'Median survival 97 months.'),
    ),
    group(
      1,
      'Проміжний-1',
      'Intermediate-1',
      'yellow',
      t('Медіана виживаності 59 місяців.', 'Median survival 59 months.'),
    ),
    group(
      2,
      'Проміжний-2',
      'Intermediate-2',
      'orange',
      t('Медіана виживаності 31 місяць.', 'Median survival 31 months.'),
    ),
    group(
      5,
      'Високий',
      'High',
      'red',
      t('Медіана виживаності 16 місяців.', 'Median survival 16 months.'),
    ),
  ],
  sources: [
    source(
      'Patnaik MM et al. ASXL1 and SETBP1 mutations and their prognostic contribution in chronic myelomonocytic leukemia: a two-center study. Leukemia 2014;28:2206–12',
      pubmed(24695057),
      'Першоджерело (бібліографічний запис)',
      'The original publication (record only)',
    ),
    source(
      'UpToDate: Chronic myelomonocytic leukemia: Management and prognosis (2026)',
      'https://www.uptodate.com/contents/chronic-myelomonocytic-leukemia-management-and-prognosis',
      'П’ять чинників, групи й виживаність',
      'Five factors, the groups and survival',
    ),
  ],
})

export const LEUKAEMIA_SCORES: Score[] = [eln2022, eln2024, ferrara, sanz, ipssm, cpssMol, mayoCmml]
