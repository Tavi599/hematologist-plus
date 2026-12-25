import { number, num, on, check, source, t } from './build'
import type { Score, Text2, Tone, Values } from './types'

/*
 * What a patient has already received of a drug whose harm adds up over a lifetime. The factors
 * turn mg/m² of each anthracycline into the doxorubicin dose of the same cardiac risk.
 */

const MGM2 = t('мг/м²', 'mg/m²')

/** ESC 2022, table 5: dose × factor = doxorubicin equivalent. */
export const ANTHRACYCLINE_FACTORS = {
  doxorubicin: 1,
  epirubicin: 0.8,
  daunorubicin: 0.6,
  mitoxantrone: 10.5,
  idarubicin: 5,
} as const

const ANTHRACYCLINES: { key: keyof typeof ANTHRACYCLINE_FACTORS; name: Text2 }[] = [
  { key: 'doxorubicin', name: t('Доксорубіцин', 'Doxorubicin') },
  { key: 'daunorubicin', name: t('Даунорубіцин', 'Daunorubicin') },
  { key: 'idarubicin', name: t('Ідарубіцин', 'Idarubicin') },
  { key: 'mitoxantrone', name: t('Мітоксантрон', 'Mitoxantrone') },
  { key: 'epirubicin', name: t('Епірубіцин', 'Epirubicin') },
]

/** Doxorubicin equivalent of everything entered, mg/m². */
export function doxorubicinEquivalent(values: Values, prefix = ''): number {
  return ANTHRACYCLINES.reduce(
    (sum, { key }) => sum + (num(values, prefix + key) ?? 0) * ANTHRACYCLINE_FACTORS[key],
    0,
  )
}

const comma = (value: number) => String(Math.round(value)).replace('.', ',')

const anthracyclines: Score = {
  id: 'anthracycline-cumulative',
  section: 'general',
  title: t('Накопичена доза антрациклінів', 'Cumulative anthracycline dose'),
  purpose: t(
    'Складає всі попередні курси в доксорубіциновому еквіваленті й показує, скільки лишилося до межі',
    'Adds up all previous courses as doxorubicin equivalent and shows what is left before the limit',
  ),
  fields: [
    ...ANTHRACYCLINES.map(({ key, name }) =>
      number(
        key,
        `${name.uk}: сума за життя`,
        `${name.en}: lifetime total`,
        MGM2,
        1,
        key === 'doxorubicin'
          ? t(
              'Мг/м² за всі курси разом. Наприклад, 6 курсів R-CHOP — 300',
              'mg/m² over all courses. For example, 6 courses of R-CHOP make 300',
            )
          : undefined,
      ),
    ),
    number(
      'planned',
      'Заплановано ще, у доксорубіциновому еквіваленті',
      'Still planned, as doxorubicin equivalent',
      MGM2,
    ),
    check(
      'mediastinal',
      'Опромінювали середостіння',
      'Previous mediastinal radiotherapy',
      t('Межа нижча: 400 замість 550 мг/м²', 'The limit is lower: 400 instead of 550 mg/m²'),
    ),
  ],
  compute: (values) => {
    const entered = [...ANTHRACYCLINES.map(({ key }) => key), 'planned'].some(
      (key) => num(values, key) !== undefined,
    )
    if (!entered) return null
    const received = doxorubicinEquivalent(values)
    const amount = received + (num(values, 'planned') ?? 0)
    const limit = on(values, 'mediastinal') ? 400 : 550
    const left = limit - amount
    const [label, tone]: [Text2, Tone] =
      amount >= limit
        ? [t('Межу досягнуто', 'Limit reached'), 'red']
        : amount >= 250
          ? [t('Підвищений ризик для серця', 'Higher cardiac risk'), 'orange']
          : [t('Менше ніж 250 мг/м²', 'Below 250 mg/m²'), 'green']
    return {
      value: {
        amount,
        decimals: 0,
        unit: MGM2,
        label: t('Доксорубіциновий еквівалент', 'Doxorubicin equivalent'),
      },
      group: { label, tone },
      notes: [
        left > 0
          ? t(
              `До межі ${limit} мг/м² лишилося ${comma(left)} мг/м² доксорубіцину. Це приблизно ${comma(left / 0.6)} мг/м² даунорубіцину, ${comma(left / 5)} мг/м² ідарубіцину або ${comma(left / 10.5)} мг/м² мітоксантрону.`,
              `${comma(left)} mg/m² of doxorubicin is left before the limit of ${limit} mg/m². That is about ${comma(left / 0.6)} mg/m² of daunorubicin, ${comma(left / 5)} mg/m² of idarubicin or ${comma(left / 10.5)} mg/m² of mitoxantrone.`,
            )
          : t(
              `Сума не менша за межу ${limit} мг/м². Новий антрациклін можливий лише за окремим рішенням, якщо користь переважає ризик.`,
              `The total is at or above the limit of ${limit} mg/m². Another anthracycline is possible only as a separate decision, when the benefit outweighs the risk.`,
            ),
        ...(amount >= 250
          ? [
              t(
                'Від 250 мг/м² Європейське товариство кардіологів вважає ризик вищим: перед наступним курсом перевірте фракцію викиду.',
                'From 250 mg/m² the European Society of Cardiology regards the risk as higher: check the ejection fraction before the next course.',
              ),
            ]
          : []),
      ],
    }
  },
  sources: [
    source(
      '2022 ESC Guidelines on cardio-oncology. Eur Heart J 2022;43:4229–361',
      'https://academic.oup.com/eurheartj/article/43/41/4229/6673995',
      'Таблиця 5 (коефіцієнти) і поріг 250 мг/м² у розділі 4.1',
      'Table 5 (the factors) and the 250 mg/m² threshold in section 4.1',
    ),
    source(
      'FDA label: doxorubicin hydrochloride liposome injection, Boxed Warning, 5.1',
      'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=55889588-c5f1-d9bc-e063-6294a90a5791',
      'Кардіоміопатія в 11 % при 450–550 мг/м²; враховувати інші антрацикліни й мітоксантрон',
      'Cardiomyopathy in 11% at 450–550 mg/m²; count other anthracyclines and mitoxantrone',
    ),
    source(
      'FDA label: VYXEOS, 5.3',
      'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7ea701ce-e7d3-4349-a9c2-642a501d45c8',
      'Даунорубіцин: 550 мг/м², після опромінення середостіння 400 мг/м²',
      'Daunorubicin: 550 mg/m², after mediastinal radiotherapy 400 mg/m²',
    ),
    source(
      'FDA label: Idamycin PFS, 5',
      'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0a5a6d93-cc1e-4d7f-8da1-446c134503b3',
      'Ідарубіцин: серцева недостатність частіша при сумі понад 90 мг/м²',
      'Idarubicin: heart failure is more frequent above a total of 90 mg/m²',
    ),
  ],
  caveat: t(
    'Безпечної дози немає: ушкодження можливе й нижче межі, особливо після 65 років або при хворобі серця. Коефіцієнти отримано переважно в людей, які перехворіли на рак у дитинстві, а для ідарубіцину — за протипухлинною дією, а не за впливом на серце. Власна межа ідарубіцину (90 мг/м²) за цим перерахунком відповідає 450 мг/м² доксорубіцину, тож якщо хворий отримував переважно його, орієнтуйтеся на меншу межу. Для даунорубіцину інструкція називає межу 550 мг/м² самого препарату, без перерахунку: перевірте й її.',
    'No dose is safe: damage is possible below the limit, especially after 65 or with heart disease. The factors come mostly from survivors of childhood cancer, and the idarubicin one from anticancer effect, not from cardiac toxicity. Idarubicin’s own limit (90 mg/m²) equals 450 mg/m² of doxorubicin by this conversion, so use the lower limit if it was the main drug. For daunorubicin the label sets 550 mg/m² of the drug itself, without conversion: check that too.',
  ),
}

const bleomycin: Score = {
  id: 'bleomycin-cumulative',
  section: 'general',
  title: t('Накопичена доза блеоміцину', 'Cumulative bleomycin dose'),
  purpose: t(
    'Показує, скільки блеоміцину хворий уже отримав і скільки лишилося до 400 000 МО',
    'Shows how much bleomycin the patient has had and what is left before 400 000 IU',
  ),
  fields: [
    number(
      'perDose',
      'Одна доза',
      'One dose',
      t('МО', 'IU'),
      1000,
      t('Абсолютна, не на м²', 'Absolute, not per m²'),
    ),
    number('doses', 'Скільки доз уже введено', 'Doses already given'),
    number('plannedDoses', 'Скільки доз іще заплановано', 'Doses still planned'),
  ],
  compute: (values) => {
    const perDose = num(values, 'perDose')
    const doses = num(values, 'doses')
    if (perDose === undefined || doses === undefined) return null
    const amount = perDose * (doses + (num(values, 'plannedDoses') ?? 0))
    const over = amount > 400_000
    return {
      value: { amount, decimals: 0, unit: t('МО', 'IU') },
      group: over
        ? { label: t('Понад 400 000 МО', 'Above 400 000 IU'), tone: 'red' }
        : { label: t('До 400 000 МО', 'Up to 400 000 IU'), tone: 'green' },
      notes: over
        ? [
            t(
              'Вище цієї суми ушкодження легень трапляється частіше.',
              'Above this total, lung damage is more frequent.',
            ),
          ]
        : [
            t(
              `Лишилося ${Math.round(400_000 - amount)} МО.`,
              `${Math.round(400_000 - amount)} IU left.`,
            ),
          ],
    }
  },
  sources: [
    source(
      'FDA label: Bleomycin for injection, Boxed Warning, Adverse Reactions',
      'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=b5806c40-12ce-48e3-8abd-9f8997ef4428',
      'Ризик вищий при сумі понад 400 одиниць і після 70 років (1 одиниця США = 1000 МО)',
      'Risk is higher above a total of 400 units and after 70 (1 US unit = 1000 IU)',
    ),
  ],
  caveat: t(
    'Пневмоніт можливий і після малих доз, також у молодих. Сухий кашель, задишка або крепітація — привід зупинити блеоміцин незалежно від суми.',
    'Pneumonitis is possible after low doses and in the young. A dry cough, breathlessness or crackles are a reason to stop bleomycin whatever the total.',
  ),
}

export const CUMULATIVE_SCORES: Score[] = [anthracyclines, bleomycin]
